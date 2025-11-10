import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CheckLog } from '../monitoring/log.entity';

@Entity('services')
export class Service {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  baseUrl: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'int', default: 5 })
  checkIntervalMinutes: number;

  @Column({ type: 'timestamp', nullable: true })
  lastCheckedAt?: Date;

  @Column({ type: 'float', nullable: true })
  lastResponseTimeMs?: number;

  @Column({ nullable: true })
  lastStatus?: 'OK' | 'DOWN';

  @OneToMany(() => CheckLog, (log) => log.service)
  logs: CheckLog[];
}
