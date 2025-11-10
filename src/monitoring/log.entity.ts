import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Service } from '../services/service.entity';

@Entity('check_logs')
export class CheckLog {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Service, (service) => service.logs, {
    onDelete: 'CASCADE',
  })
  service: Service;

  @Column()
  serviceId: number;

  @Column({ type: 'timestamp' })
  checkedAt: Date;

  @Column({ type: 'float' })
  responseTimeMs: number;

  @Column()
  status: 'OK' | 'DOWN';

  @Column({ type: 'int', nullable: true })
  statusCode?: number;

  @Column({ nullable: true })
  errorMessage?: string;
}
