import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';
import { prisma } from '../config/database';

export const resolveTenant = async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      throw AppError.unauthorized('User not authenticated', 'NOT_AUTHENTICATED');
    }

    // Get tenant identifier from headers
    const tenantId = req.headers['x-tenant-id'] as string | undefined;
    const tenantSlug = req.headers['x-tenant-slug'] as string | undefined;

    if (!tenantId && !tenantSlug) {
      throw AppError.badRequest('Tenant identifier required (X-Tenant-ID or X-Tenant-Slug)', 'TENANT_IDENTIFIER_REQUIRED');
    }

    // Find tenant and verify membership
    const membership = await prisma.tenantMembership.findFirst({
      where: {
        userId: req.user.id,
        status: 'ACTIVE',
        tenant: tenantId
          ? { id: tenantId, status: 'ACTIVE' }
          : { slug: tenantSlug, status: 'ACTIVE' },
      },
      include: {
        tenant: {
          select: {
            id: true,
            slug: true,
            status: true,
          },
        },
      },
    });

    if (!membership) {
      throw AppError.forbidden('No active membership in this tenant', 'NO_TENANT_MEMBERSHIP');
    }

    if (membership.tenant.status !== 'ACTIVE') {
      throw AppError.forbidden('Tenant is not active', 'TENANT_SUSPENDED');
    }

    req.tenant = {
      id: membership.tenant.id,
      slug: membership.tenant.slug,
      membershipRole: membership.role,
    };

    next();
  } catch (error) {
    next(error);
  }
};
