// src/monitoring/monitoring.controller.ts
import { Controller, Get, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { MonitoringService } from './monitoring.service';
import { ServiceSummaryDto } from './dto/service-summary.dto';

@ApiTags('monitoring')
@Controller('monitoring')
export class MonitoringController {
  constructor(private readonly monitoringService: MonitoringService) {}

  @Get('summary')
  @ApiQuery({
    name: 'hours',
    required: false,
    description: 'Look-back window in hours (default: 24)',
    example: 24,
  })
  getSummary(@Query('hours') hours?: string): Promise<ServiceSummaryDto[]> {
    const value = hours ? parseInt(hours, 10) || 24 : 24;
    return this.monitoringService.getSummary(value);
  }
}
