import { Router } from 'express';
import { TenantController } from '../controllers/tenant.controller';
import { authenticate } from '../middlewares/authenticate.middleware';
import { resolveTenant } from '../middlewares/resolveTenant.middleware';
import { requireTenantRole } from '../middlewares/requireTenantRole.middleware';
import { requireFeature } from '../middlewares/requireFeature.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createUserSchema, updateUserSchema } from '../validators/user.validator';
import { createProjectSchema, updateProjectSchema } from '../validators/project.validator';
import { FEATURES } from '../constants/features';

const router = Router();
const tenantController = new TenantController();

// Apply authentication and tenant resolution to all tenant routes
router.use(authenticate, resolveTenant);

// Dashboard - accessible to all tenant members
router.get('/dashboard', tenantController.getDashboard);

// User Management - only tenant admins
router.post(
  '/users',
  requireTenantRole(['TENANT_ADMIN']),
  validate(createUserSchema),
  tenantController.createUser
);
router.get('/users', requireTenantRole(['TENANT_ADMIN']), tenantController.getUsers);
router.patch(
  '/users/:id',
  requireTenantRole(['TENANT_ADMIN']),
  validate(updateUserSchema),
  tenantController.updateUser
);
router.delete('/users/:id', requireTenantRole(['TENANT_ADMIN']), tenantController.deleteUser);

// Project Management - requires PROJECTS feature
router.post(
  '/projects',
  requireFeature(FEATURES.PROJECTS),
  validate(createProjectSchema),
  tenantController.createProject
);
router.get('/projects', requireFeature(FEATURES.PROJECTS), tenantController.getProjects);
router.get('/projects/:id', requireFeature(FEATURES.PROJECTS), tenantController.getProjectById);
router.patch(
  '/projects/:id',
  requireFeature(FEATURES.PROJECTS),
  validate(updateProjectSchema),
  tenantController.updateProject
);
router.delete('/projects/:id', requireFeature(FEATURES.PROJECTS), tenantController.deleteProject);

// Subscription and Features - accessible to all tenant members
router.get('/subscription', tenantController.getSubscription);
router.get('/features', tenantController.getFeatures);

export default router;
