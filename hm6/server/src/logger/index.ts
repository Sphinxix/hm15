
import path from 'path';
import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';

const logsDir = path.resolve(process.cwd(), 'logs');

const consoleFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.printf(({ level, message, timestamp }) => {
    return `${timestamp} [${level.toUpperCase()}] ${message}`;
  }),
);

const dailyAppTransport = new DailyRotateFile({
  dirname: logsDir,
  filename: 'application-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  level: 'info',
});

const errorRotateTransport = new DailyRotateFile({
  dirname: logsDir,
  filename: 'error-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  level: 'error',
  maxSize: '1m',
});

export const logger = winston.createLogger({
  level: 'info',
  format: consoleFormat,
  transports: [
    new winston.transports.Console(),
    dailyAppTransport,
    errorRotateTransport,
  ],
});