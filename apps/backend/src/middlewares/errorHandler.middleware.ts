import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';
import { logger } from '../utils/logger';
import { sendError } from '../utils/response';
import { config } from '../config/env';

export const errorHandler = (err: Error, req: Request, res: Response, _next: NextFunction): Response => {
  if (err instanceof AppError) {
    logger.warn(
      {
        error: err.message,
        code: err.code,
        statusCode: err.statusCode,
        path: req.path,
        method: req.method,
      },
      'Application error'
    );

    return sendError(res, err.statusCode, err.message, err.code, err.details);
  }

  // Log unexpected errors with full details
  logger.error(
    {
      error: err.message,
      stack: err.stack,
      path: req.path,
      method: req.method,
    },
    'Unexpected error'
  );

  // Don't expose internal error details in production
  const message = config.nodeEnv === 'production' ? 'Internal server error' : err.message;
  const details = config.nodeEnv === 'production' ? undefined : { stack: err.stack };

  return sendError(res, 500, message, 'INTERNAL_ERROR', details);
};
