import { Subscription, SubscriptionStatus, SubscriptionPlan, Feature } from '@prisma/client';
import { prisma } from '../config/database';
import { AppError } from '../errors/AppError';

export class SubscriptionService {
  async createSubscription(
    tenantId: string,
    planId: string,
    status: SubscriptionStatus = 'TRIALING',
    startDate?: Date,
    endDate?: Date | null
  ): Promise<Subscription> {
    // Check if tenant already has a subscription
    const existing = await prisma.subscription.findUnique({
      where: { tenantId },
    });

    if (existing) {
      throw AppError.conflict('Tenant already has a subscription', 'SUBSCRIPTION_EXISTS');
    }

    // Verify plan exists
    const plan = await prisma.subscriptionPlan.findUnique({
      where: { id: planId },
    });

    if (!plan) {
      throw AppError.notFound('Subscription plan not found', 'PLAN_NOT_FOUND');
    }

    return prisma.subscription.create({
      data: {
        tenantId,
        planId,
        status,
        startDate: startDate || new Date(),
        endDate,
      },
      include: {
        plan: true,
      },
    });
  }

  async getSubscription(tenantId: string): Promise<Subscription & { plan: SubscriptionPlan }> {
    const subscription = await prisma.subscription.findUnique({
      where: { tenantId },
      include: { plan: true },
    });

    if (!subscription) {
      throw AppError.notFound('Subscription not found', 'SUBSCRIPTION_NOT_FOUND');
    }

    return subscription;
  }

  async updateSubscription(
    tenantId: string,
    data: {
      planId?: string;
      status?: SubscriptionStatus;
      endDate?: Date | null;
    }
  ): Promise<Subscription> {
    // Verify subscription exists
    await this.getSubscription(tenantId);

    // If changing plan, verify new plan exists
    if (data.planId) {
      const plan = await prisma.subscriptionPlan.findUnique({
        where: { id: data.planId },
      });

      if (!plan) {
        throw AppError.notFound('Subscription plan not found', 'PLAN_NOT_FOUND');
      }
    }

    return prisma.subscription.update({
      where: { tenantId },
      data,
      include: { plan: true },
    });
  }

  async getTenantFeatures(tenantId: string): Promise<Feature[]> {
    const subscription = await this.getSubscription(tenantId);

    // Check if subscription is active
    if (subscription.status !== 'ACTIVE' && subscription.status !== 'TRIALING') {
      return [];
    }

    // Check if subscription has expired
    if (subscription.endDate && new Date(subscription.endDate) < new Date()) {
      return [];
    }

    // Get enabled features for the plan
    const planFeatures = await prisma.planFeature.findMany({
      where: {
        planId: subscription.planId,
        enabled: true,
        feature: {
          isActive: true,
        },
      },
      include: {
        feature: true,
      },
    });

    return planFeatures.map((pf) => pf.feature);
  }

  async hasFeature(tenantId: string, featureKey: string): Promise<boolean> {
    const features = await this.getTenantFeatures(tenantId);
    return features.some((f) => f.key === featureKey);
  }
}
