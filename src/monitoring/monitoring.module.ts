import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';

import { CheckLog } from './log.entity';
import { MonitoringService } from './monitoring.service';
import { ServicesModule } from '../services/services.module';
import { MonitoringController } from './monitoring.controller';


@Module({
  imports: [TypeOrmModule.forFeature([CheckLog]), ServicesModule, HttpModule, ScheduleModule.forRoot()],
  providers: [MonitoringService], 
  controllers: [MonitoringController],
  exports: [MonitoringService],
})
export class MonitoringModule {}
