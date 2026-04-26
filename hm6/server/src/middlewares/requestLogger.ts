
import { NextFunction, Request, Response } from 'express';
import { logger } from '../logger';

export function requestLogger(req: Request, _res: Response, next: NextFunction): void {
  const body = req.body && Object.keys(req.body).length > 0
    ? ` body=${JSON.stringify(req.body)}`
    : '';

  logger.info(`${req.method} ${req.originalUrl}${body}`);
  next();
}