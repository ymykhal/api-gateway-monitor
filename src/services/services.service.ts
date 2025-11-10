import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly repo: Repository<Service>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  findAllActive() {
    return this.repo.findBy({ isActive: true });
  }

  async create(dto: CreateServiceDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  async remove(id: number) {
    // soft delete: isActive = false
    await this.repo.update({ id }, { isActive: false });
    return this.findOne(id);
  }

  async updateCheckInfo(
    id: number,
    lastCheckedAt: Date, lastResponseTimeMs: number, lastStatus: 'OK' | 'DOWN',) {
    await this.repo.update({ id }, { lastCheckedAt, lastResponseTimeMs, lastStatus });
  }
}
