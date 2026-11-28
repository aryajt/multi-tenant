export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public code: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message: string, code = 'BAD_REQUEST', details?: unknown): AppError {
    return new AppError(400, message, code, details);
  }

  static unauthorized(message = 'Unauthorized', code = 'UNAUTHORIZED', details?: unknown): AppError {
    return new AppError(401, message, code, details);
  }

  static forbidden(message = 'Access denied', code = 'FORBIDDEN', details?: unknown): AppError {
    return new AppError(403, message, code, details);
  }

  static notFound(message = 'Resource not found', code = 'NOT_FOUND', details?: unknown): AppError {
    return new AppError(404, message, code, details);
  }

  static conflict(message: string, code = 'CONFLICT', details?: unknown): AppError {
    return new AppError(409, message, code, details);
  }

  static unprocessableEntity(message: string, code = 'VALIDATION_ERROR', details?: unknown): AppError {
    return new AppError(422, message, code, details);
  }

  static tooManyRequests(message = 'Too many requests', code = 'RATE_LIMIT_EXCEEDED', details?: unknown): AppError {
    return new AppError(429, message, code, details);
  }

  static internal(message = 'Internal server error', code = 'INTERNAL_ERROR', details?: unknown): AppError {
    return new AppError(500, message, code, details);
  }
}
