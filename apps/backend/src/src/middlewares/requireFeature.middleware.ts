import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';
import { prisma } from '../config/database';

export const requireFeature = (featureKey: string) => {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      // Get tenant's current subscription
      const subscription = await prisma.subscription.findUnique({
        where: {
          tenantId: req.tenant.id,
        },
        include: {
          plan: {
            include: {
              planFeatures: {
                include: {
                  feature: true,
                },
              },
            },
          },
        },
      });

      if (!subscription) {
        throw AppError.forbidden('No active subscription', 'NO_SUBSCRIPTION');
      }

      // Check subscription status
      if (subscription.status !== 'ACTIVE' && subscription.status !== 'TRIALING') {
        throw AppError.forbidden('Subscription is not active', 'SUBSCRIPTION_INACTIVE');
      }

      // Check if subscription has expired
      if (subscription.endDate && new Date(subscription.endDate) < new Date()) {
        throw AppError.forbidden('Subscription has expired', 'SUBSCRIPTION_EXPIRED');
      }

      // Find the feature in the plan
      const planFeature = subscription.plan.planFeatures.find(
        (pf) => pf.feature.key === featureKey && pf.feature.isActive
      );

      if (!planFeature || !planFeature.enabled) {
        throw AppError.forbidden('Feature not available in your plan', 'FEATURE_NOT_AVAILABLE');
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
