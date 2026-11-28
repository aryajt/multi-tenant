import { z } from 'zod';

export const createFeatureSchema = z.object({
  key: z
    .string()
    .min(1, 'Feature key is required')
    .max(255)
    .regex(/^[A-Z_]+$/, 'Feature key must contain only uppercase letters and underscores'),
  name: z.string().min(1, 'Feature name is required').max(255),
  description: z.string().max(1000).optional(),
  isActive: z.boolean().default(true),
});

export const updateFeatureSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  description: z.string().max(1000).optional().nullable(),
  isActive: z.boolean().optional(),
});

export const updatePlanFeaturesSchema = z.object({
  features: z.array(
    z.object({
      featureId: z.string().uuid('Invalid feature ID'),
      enabled: z.boolean(),
    })
  ),
});

export type CreateFeatureInput = z.infer<typeof createFeatureSchema>;
export type UpdateFeatureInput = z.infer<typeof updateFeatureSchema>;
export type UpdatePlanFeaturesInput = z.infer<typeof updatePlanFeaturesSchema>;
