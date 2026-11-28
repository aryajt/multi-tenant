import { Request, Response, NextFunction } from 'express';
import { UserRole } from '@prisma/client';
import { AppError } from '../errors/AppError';

export const requireTenantRole = (allowedRoles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.tenant) {
      throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
    }

    if (!allowedRoles.includes(req.tenant.membershipRole)) {
      throw AppError.forbidden('Insufficient permissions', 'INSUFFICIENT_PERMISSIONS');
    }

    next();
  };
};
