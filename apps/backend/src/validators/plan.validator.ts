import { z } from 'zod';
import { BillingInterval } from '@prisma/client';

export const createPlanSchema = z.object({
  name: z.string().min(1, 'Plan name is required').max(255),
  description: z.string().max(1000).optional(),
  price: z.number().min(0, 'Price must be non-negative'),
  billingInterval: z.nativeEnum(BillingInterval),
  isActive: z.boolean().default(true),
});

export const updatePlanSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  description: z.string().max(1000).optional().nullable(),
  price: z.number().min(0).optional(),
  billingInterval: z.nativeEnum(BillingInterval).optional(),
  isActive: z.boolean().optional(),
});

export type CreatePlanInput = z.infer<typeof createPlanSchema>;
export type UpdatePlanInput = z.infer<typeof updatePlanSchema>;
