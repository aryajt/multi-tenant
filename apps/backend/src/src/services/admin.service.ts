import { SubscriptionPlan, Feature, BillingInterval } from '@prisma/client';
import { prisma } from '../config/database';
import { AppError } from '../errors/AppError';

export class AdminService {
  // Subscription Plan Management
  async createPlan(data: {
    name: string;
    description?: string;
    price: number;
    billingInterval: BillingInterval;
    isActive?: boolean;
  }): Promise<SubscriptionPlan> {
    return prisma.subscriptionPlan.create({
      data,
    });
  }

  async getAllPlans(): Promise<SubscriptionPlan[]> {
    return prisma.subscriptionPlan.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async getPlanById(id: string): Promise<SubscriptionPlan> {
    const plan = await prisma.subscriptionPlan.findUnique({
      where: { id },
      include: {
        planFeatures: {
          include: {
            feature: true,
          },
        },
      },
    });

    if (!plan) {
      throw AppError.notFound('Plan not found', 'PLAN_NOT_FOUND');
    }

    return plan;
  }

  async updatePlan(
    id: string,
    data: {
      name?: string;
      description?: string | null;
      price?: number;
      billingInterval?: BillingInterval;
      isActive?: boolean;
    }
  ): Promise<SubscriptionPlan> {
    await this.getPlanById(id);

    return prisma.subscriptionPlan.update({
      where: { id },
      data,
    });
  }

  async deletePlan(id: string): Promise<void> {
    await this.getPlanById(id);

    // Check if plan is in use
    const subscriptionCount = await prisma.subscription.count({
      where: { planId: id },
    });

    if (subscriptionCount > 0) {
      throw AppError.conflict('Cannot delete plan with active subscriptions', 'PLAN_IN_USE');
    }

    await prisma.subscriptionPlan.delete({
      where: { id },
    });
  }

  // Feature Management
  async createFeature(data: { key: string; name: string; description?: string; isActive?: boolean }): Promise<Feature> {
    // Check if feature key already exists
    const existing = await prisma.feature.findUnique({
      where: { key: data.key },
    });

    if (existing) {
      throw AppError.conflict('Feature key already exists', 'FEATURE_KEY_EXISTS');
    }

    return prisma.feature.create({
      data,
    });
  }

  async getAllFeatures(): Promise<Feature[]> {
    return prisma.feature.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async getFeatureById(id: string): Promise<Feature> {
    const feature = await prisma.feature.findUnique({
      where: { id },
    });

    if (!feature) {
      throw AppError.notFound('Feature not found', 'FEATURE_NOT_FOUND');
    }

    return feature;
  }

  async updateFeature(
    id: string,
    data: {
      name?: string;
      description?: string | null;
      isActive?: boolean;
    }
  ): Promise<Feature> {
    await this.getFeatureById(id);

    return prisma.feature.update({
      where: { id },
      data,
    });
  }

  // Plan Feature Management
  async updatePlanFeatures(
    planId: string,
    features: Array<{ featureId: string; enabled: boolean }>
  ): Promise<void> {
    await this.getPlanById(planId);

    // Use transaction to update all plan features atomically
    await prisma.$transaction(async (tx) => {
      for (const { featureId, enabled } of features) {
        // Verify feature exists
        const feature = await tx.feature.findUnique({
          where: { id: featureId },
        });

        if (!feature) {
          throw AppError.notFound(`Feature ${featureId} not found`, 'FEATURE_NOT_FOUND');
        }

        // Upsert plan feature
        await tx.planFeature.upsert({
          where: {
            planId_featureId: {
              planId,
              featureId,
            },
          },
          create: {
            planId,
            featureId,
            enabled,
          },
          update: {
            enabled,
          },
        });
      }
    });
  }
}
