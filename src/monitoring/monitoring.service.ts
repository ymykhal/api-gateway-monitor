import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan } from 'typeorm';

import { Cron, CronExpression } from '@nestjs/schedule';
import axios from 'axios';
import { Repository } from 'typeorm';

import { CheckLog } from './log.entity';
import { ServicesService } from 'src/services/services.service';
import { Service } from 'src/services/service.entity';
import { ServiceSummaryDto } from './dto/service-summary.dto';
type PingResult = {
  isAlive: boolean;
  responseTime: number;
  error?: string;
};

@Injectable()
export class MonitoringService {
  constructor(
    @InjectRepository(CheckLog)
    private readonly logRepo: Repository<CheckLog>,
    private readonly httpService: HttpService,
    private readonly servicesService: ServicesService,
  ) {}

  async pingService(url: string): Promise<PingResult> {
    const start = Date.now();

    try {
      const response = await this.httpService.axiosRef.head(url, { timeout: 5000 });
      const isAlive = response.status < 500 && response.status !== 404;
      return { isAlive, responseTime: Date.now() - start };
    } catch (err) {
      const error = axios.isAxiosError(err) ? err.code ?? err.message : 'Unknown';
      return { isAlive: false, responseTime: Date.now() - start, error };
    }
  }

  async logCheckStatus(service: Service, result: PingResult): Promise<void> {
    const { isAlive, responseTime, error } = result;

    const log = this.logRepo.create({
      serviceId: service.id,
      checkedAt: new Date(),
      responseTimeMs: responseTime,
      status: isAlive ? 'OK' : 'DOWN',
      errorMessage: error,
    });

    await this.logRepo.save(log);
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async handleCron(): Promise<void> {
    const services = await this.servicesService.findAllActive();

    const dateNow = new Date();

    for (const service of services) {
      try {
        const lastChecked = service.lastCheckedAt ?? new Date(0);
        const intervalMs = service.checkIntervalMinutes * 60_000;

        if (dateNow.getTime() - lastChecked.getTime() < intervalMs) {
          continue;
        }

        const result = await this.pingService(service.baseUrl);
        const { isAlive, responseTime } = result;

        service.lastResponseTimeMs = responseTime;
        service.lastStatus = isAlive ? 'OK' : 'DOWN';

        await this.logCheckStatus(service, result);
        await this.servicesService.updateCheckInfo(
          service.id,
          dateNow,
          service.lastResponseTimeMs,
          service.lastStatus,
        );
      } catch (err) {
        // TODO: log with a proper logger
        console.error(`Error while checking service ${service.id}:`, err);
      }
    }
  }

  async getSummary(hours = 24): Promise<ServiceSummaryDto[]> {
    const since = new Date(Date.now() - hours * 60 * 60 * 1000);

    const [services, logs] = await Promise.all([
      this.servicesService.findAllActive(),
      this.logRepo.find({
        where: { checkedAt: MoreThan(since) },
      }),
    ]);

    const logsByService = new Map<number, CheckLog[]>();
    
    for (const log of logs) {
      const arr = logsByService.get(log.serviceId) ?? [];
      arr.push(log);
      logsByService.set(log.serviceId, arr);
    }

    const result: ServiceSummaryDto[] = [];

    for (const service of services) {
      const serviceLogs = logsByService.get(service.id) ?? [];

      const checksLast24h = serviceLogs.length;

      let uptimePercentLast24h: number | null = null;
      if (checksLast24h > 0) {
        const okCount = serviceLogs.filter((l) => l.status === 'OK').length;
        uptimePercentLast24h = +(okCount * 100 / checksLast24h).toFixed(1);
      }

      result.push({
        serviceId: service.id,
        name: service.name,
        baseUrl: service.baseUrl,
        lastStatus: (service.lastStatus as any) ?? null,
        lastResponseTimeMs: service.lastResponseTimeMs ?? null,
        lastCheckedAt: service.lastCheckedAt ?? null,
        checksLast24h,
        uptimePercentLast24h,
      });
    }

    return result;
  }
}
