/**
 * Subscription and plan-related types
 */

export type BillingInterval = 'MONTHLY' | 'YEARLY';
export type SubscriptionStatus = 'ACTIVE' | 'TRIALING' | 'EXPIRED' | 'CANCELLED';

export interface Plan {
  id: string;
  name: string;
  description?: string;
  price: number;
  billingInterval: BillingInterval;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  features?: PlanFeature[];
  _count?: {
    subscriptions: number;
  };
}

export interface Feature {
  id: string;
  key: string;
  name: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  _count?: {
    plans: number;
  };
}

export interface PlanFeature {
  id: string;
  planId: string;
  featureId: string;
  enabled: boolean;
  feature?: Feature;
}

export interface Subscription {
  id: string;
  tenantId: string;
  planId: string;
  status: SubscriptionStatus;
  startDate: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
  plan: Plan;
}
