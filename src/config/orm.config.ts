import { registerAs } from '@nestjs/config';
import { DataSourceOptions } from 'typeorm';
import { ENTITES } from './entities.config';

export default registerAs(
  'database',
  (): DataSourceOptions => ({
    type: 'postgres',
    host: process.env.DB_HOST ?? 'localhost',
    port: parseInt(process.env.DB_PORT ?? '5432', 10),
    username: process.env.DB_USER ?? 'postgres',
    password: process.env.DB_PASS ?? 'postgres',
    database: process.env.DB_NAME ?? 'api_monitor',
    entities: [...ENTITES],
    synchronize: true,
  }),
);
