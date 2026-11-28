import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { authenticate } from '../middlewares/authenticate.middleware';
import { requireSuperAdmin } from '../middlewares/requireSuperAdmin.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createTenantSchema,
  updateTenantSchema,
  updateTenantStatusSchema,
} from '../validators/tenant.validator';
import { createPlanSchema, updatePlanSchema } from '../validators/plan.validator';
import { createFeatureSchema, updateFeatureSchema, updatePlanFeaturesSchema } from '../validators/feature.validator';
import { createSubscriptionSchema, updateSubscriptionSchema } from '../validators/subscription.validator';

const router = Router();
const adminController = new AdminController();

// Apply authentication and super admin check to all admin routes
router.use(authenticate, requireSuperAdmin);

// Tenant Management
router.post('/tenants', validate(createTenantSchema), adminController.createTenant);
router.get('/tenants', adminController.getAllTenants);
router.get('/tenants/:id', adminController.getTenantById);
router.patch('/tenants/:id', validate(updateTenantSchema), adminController.updateTenant);
router.patch('/tenants/:id/status', validate(updateTenantStatusSchema), adminController.updateTenantStatus);

// Plan Management
router.post('/plans', validate(createPlanSchema), adminController.createPlan);
router.get('/plans', adminController.getAllPlans);
router.get('/plans/:id', adminController.getPlanById);
router.patch('/plans/:id', validate(updatePlanSchema), adminController.updatePlan);
router.delete('/plans/:id', adminController.deletePlan);

// Feature Management
router.post('/features', validate(createFeatureSchema), adminController.createFeature);
router.get('/features', adminController.getAllFeatures);
router.patch('/features/:id', validate(updateFeatureSchema), adminController.updateFeature);

// Plan Features Management
router.put('/plans/:planId/features', validate(updatePlanFeaturesSchema), adminController.updatePlanFeatures);

// Subscription Management
router.post('/tenants/:tenantId/subscription', validate(createSubscriptionSchema), adminController.createSubscription);
router.get('/tenants/:tenantId/subscription', adminController.getTenantSubscription);
router.patch('/tenants/:tenantId/subscription', validate(updateSubscriptionSchema), adminController.updateTenantSubscription);

export default router;
