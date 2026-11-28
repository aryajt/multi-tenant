import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

export const requireSuperAdmin = (req: Request, _res: Response, next: NextFunction): void => {
  if (!req.user) {
    throw AppError.unauthorized('User not authenticated', 'NOT_AUTHENTICATED');
  }

  if (req.user.role !== 'SUPER_ADMIN') {
    throw AppError.forbidden('Super Admin access required', 'SUPER_ADMIN_REQUIRED');
  }

  next();
};
