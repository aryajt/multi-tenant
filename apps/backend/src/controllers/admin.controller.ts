import { Request, Response, NextFunction } from 'express';
import { TenantService } from '../services/tenant.service';
import { AdminService } from '../services/admin.service';
import { SubscriptionService } from '../services/subscription.service';
import { sendSuccess } from '../utils/response';

export class AdminController {
  private tenantService: TenantService;
  private adminService: AdminService;
  private subscriptionService: SubscriptionService;

  constructor() {
    this.tenantService = new TenantService();
    this.adminService = new AdminService();
    this.subscriptionService = new SubscriptionService();
  }

  // Tenant Management
  createTenant = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { name, slug, email } = req.body;
      const tenant = await this.tenantService.createTenant(name, slug, email);

      sendSuccess(res, 201, 'Tenant created successfully with admin user. Default password: Admin@123', tenant);
    } catch (error) {
      next(error);
    }
  };

  getAllTenants = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;

      const result = await this.tenantService.getAllTenants(page, limit);

      sendSuccess(res, 200, 'Tenants retrieved successfully', result);
    } catch (error) {
      next(error);
    }
  };

  getTenantById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id as string;
      const tenant = await this.tenantService.getTenantById(id);

      sendSuccess(res, 200, 'Tenant retrieved successfully', tenant);
    } catch (error) {
      next(error);
    }
  };

  updateTenant = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id as string;
      const data = req.body;
      const tenant = await this.tenantService.updateTenant(id, data);

      sendSuccess(res, 200, 'Tenant updated successfully', tenant);
    } catch (error) {
      next(error);
    }
  };

  updateTenantStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id as string;
      const { status } = req.body;
      const tenant = await this.tenantService.updateTenantStatus(id, status);

      sendSuccess(res, 200, 'Tenant status updated successfully', tenant);
    } catch (error) {
      next(error);
    }
  };

  // Plan Management
  createPlan = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const plan = await this.adminService.createPlan(req.body);

      sendSuccess(res, 201, 'Plan created successfully', plan);
    } catch (error) {
      next(error);
    }
  };

  getAllPlans = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const plans = await this.adminService.getAllPlans();

      sendSuccess(res, 200, 'Plans retrieved successfully', plans);
    } catch (error) {
      next(error);
    }
  };

  getPlanById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id as string;
      const plan = await this.adminService.getPlanById(id);

      sendSuccess(res, 200, 'Plan retrieved successfully', plan);
    } catch (error) {
      next(error);
    }
  };

  updatePlan = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id as string;
      const plan = await this.adminService.updatePlan(id, req.body);

      sendSuccess(res, 200, 'Plan updated successfully', plan);
    } catch (error) {
      next(error);
    }
  };

  deletePlan = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id as string;
      await this.adminService.deletePlan(id);

      sendSuccess(res, 200, 'Plan deleted successfully', null);
    } catch (error) {
      next(error);
    }
  };

  // Feature Management
  createFeature = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const feature = await this.adminService.createFeature(req.body);

      sendSuccess(res, 201, 'Feature created successfully', feature);
    } catch (error) {
      next(error);
    }
  };

  getAllFeatures = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const features = await this.adminService.getAllFeatures();

      sendSuccess(res, 200, 'Features retrieved successfully', features);
    } catch (error) {
      next(error);
    }
  };

  updateFeature = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id as string;
      const feature = await this.adminService.updateFeature(id, req.body);

      sendSuccess(res, 200, 'Feature updated successfully', feature);
    } catch (error) {
      next(error);
    }
  };

  // Plan Features Management
  updatePlanFeatures = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const planId = req.params.planId as string;
      const { features } = req.body;
      await this.adminService.updatePlanFeatures(planId, features);

      sendSuccess(res, 200, 'Plan features updated successfully', null);
    } catch (error) {
      next(error);
    }
  };

  // Subscription Management
  createSubscription = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const tenantId = req.params.tenantId as string;
      const { planId, status, startDate, endDate } = req.body;

      const subscription = await this.subscriptionService.createSubscription(
        tenantId,
        planId,
        status,
        startDate ? new Date(startDate) : undefined,
        endDate ? new Date(endDate) : null
      );

      sendSuccess(res, 201, 'Subscription created successfully', subscription);
    } catch (error) {
      next(error);
    }
  };

  getTenantSubscription = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const tenantId = req.params.tenantId as string;
      const subscription = await this.subscriptionService.getSubscription(tenantId);

      sendSuccess(res, 200, 'Subscription retrieved successfully', subscription);
    } catch (error) {
      next(error);
    }
  };

  updateTenantSubscription = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const tenantId = req.params.tenantId as string;
      const { planId, status, endDate } = req.body;

      const subscription = await this.subscriptionService.updateSubscription(tenantId, {
        planId,
        status,
        endDate: endDate ? new Date(endDate) : undefined,
      });

      sendSuccess(res, 200, 'Subscription updated successfully', subscription);
    } catch (error) {
      next(error);
    }
  };
}
