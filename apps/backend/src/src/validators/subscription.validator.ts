import { z } from 'zod';
import { SubscriptionStatus } from '@prisma/client';

export const createSubscriptionSchema = z.object({
  planId: z.string().uuid('Invalid plan ID'),
  status: z.nativeEnum(SubscriptionStatus).default('TRIALING'),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional().nullable(),
});

export const updateSubscriptionSchema = z.object({
  planId: z.string().uuid('Invalid plan ID').optional(),
  status: z.nativeEnum(SubscriptionStatus).optional(),
  endDate: z.string().datetime().optional().nullable(),
});

export type CreateSubscriptionInput = z.infer<typeof createSubscriptionSchema>;
export type UpdateSubscriptionInput = z.infer<typeof updateSubscriptionSchema>;
