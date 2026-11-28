/**
 * Status-related validators
 */

import { z } from 'zod';

export const updateTenantStatusSchema = z.object({
  status: z.enum(['ACTIVE', 'SUSPENDED', 'TRIAL']),
});

export const updateProjectStatusSchema = z.object({
  status: z.enum(['ACTIVE', 'ARCHIVED']),
});

export type UpdateTenantStatusInput = z.infer<typeof updateTenantStatusSchema>;
export type UpdateProjectStatusInput = z.infer<typeof updateProjectStatusSchema>;
