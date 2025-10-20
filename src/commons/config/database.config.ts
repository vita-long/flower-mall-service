import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { join } from 'path';

export const databaseConfig = (): TypeOrmModuleOptions => ({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || '123456',
  database: process.env.DB_DATABASE || 'flower-mall',
  entities: [join(__dirname, '/../entities', '*.entity.{ts,js}')],
  synchronize: process.env.NODE_ENV !== 'production', // 生产环境关闭自动同步
  logging: process.env.NODE_ENV !== 'production', // 开发环境开启日志
  extra: {
    connectionLimit: 10, // 连接池大小
    connectTimeout: 10000, // 连接超时时间
    waitForConnections: true, // 等待连接超时时间
  },
});
