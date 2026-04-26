"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const User_1 = require("../entities/User");
const Newspost_1 = require("../entities/Newspost");
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 5432),
    username: process.env.DB_USER || 'zbey',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'news_service',
    synchronize: false,
    logging: false,
    entities: [User_1.User, Newspost_1.Newspost],
    migrations: ['src/migrations/*.ts'],
});
