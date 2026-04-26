import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../entities/User';
import { Newspost } from '../entities/Newspost';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USER || 'zbey',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'news_service',
  synchronize: false,
  logging: false,
  entities: [User, Newspost],
  migrations: ['src/migrations/*.ts'],
});