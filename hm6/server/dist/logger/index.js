"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const path_1 = __importDefault(require("path"));
const winston_1 = __importDefault(require("winston"));
const winston_daily_rotate_file_1 = __importDefault(require("winston-daily-rotate-file"));
const logsDir = path_1.default.resolve(process.cwd(), 'logs');
const consoleFormat = winston_1.default.format.combine(winston_1.default.format.timestamp(), winston_1.default.format.printf(({ level, message, timestamp }) => {
    return `${timestamp} [${level.toUpperCase()}] ${message}`;
}));
const dailyAppTransport = new winston_daily_rotate_file_1.default({
    dirname: logsDir,
    filename: 'application-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    level: 'info',
});
const errorRotateTransport = new winston_daily_rotate_file_1.default({
    dirname: logsDir,
    filename: 'error-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    level: 'error',
    maxSize: '1m',
});
exports.logger = winston_1.default.createLogger({
    level: 'info',
    format: consoleFormat,
    transports: [
        new winston_1.default.transports.Console(),
        dailyAppTransport,
        errorRotateTransport,
    ],
});
