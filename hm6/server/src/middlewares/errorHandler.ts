
import { Request, Response } from 'express';
import { ValidationError } from '../errors/ValidationError';
import { NewspostsServiceError } from '../errors/NewspostsServiceError';
import { logger } from '../logger';

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
): void {
  const isDevelopment = process.env.NODE_ENV === 'development';

  if (error instanceof ValidationError) {
    logger.warn(`${error.name}: ${error.message}`);

    res.status(400).json({
      message: error.message,
      ...(isDevelopment ? { details: error.details, stack: error.stack } : {}),
    });
    return;
  }

  if (error instanceof NewspostsServiceError) {
    logger.error(`${error.name}: ${error.message}\n${error.stack ?? ''}`);

    res.status(500).json({
      message: error.message,
      ...(isDevelopment ? { stack: error.stack } : {}),
    });
    return;
  }

  const unknownError = error instanceof Error
    ? error
    : new Error('Unknown internal server error');

  logger.error(`${unknownError.name}: ${unknownError.message}\n${unknownError.stack ?? ''}`);

  res.status(500).json({
    message: unknownError.message,
    ...(isDevelopment ? { stack: unknownError.stack } : {}),
  });
}