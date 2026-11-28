import { z } from 'zod';
import { TenantStatus } from '@prisma/client';

export const createTenantSchema = z.object({
  name: z.string().min(1, 'Tenant name is required').max(255),
  slug: z
    .string()
    .min(1, 'Tenant slug is required')
    .max(255)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
});

export const updateTenantSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  slug: z
    .string()
    .min(1)
    .max(255)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens')
    .optional(),
});

export const updateTenantStatusSchema = z.object({
  status: z.nativeEnum(TenantStatus),
});

export type CreateTenantInput = z.infer<typeof createTenantSchema>;
export type UpdateTenantInput = z.infer<typeof updateTenantSchema>;
export type UpdateTenantStatusInput = z.infer<typeof updateTenantStatusSchema>;
