import { Request, Response, NextFunction } from 'express';
import { TenantService } from '../services/tenant.service';
import { UserService } from '../services/user.service';
import { ProjectService } from '../services/project.service';
import { SubscriptionService } from '../services/subscription.service';
import { sendSuccess } from '../utils/response';
import { AppError } from '../errors/AppError';

export class TenantController {
  private tenantService: TenantService;
  private userService: UserService;
  private projectService: ProjectService;
  private subscriptionService: SubscriptionService;

  constructor() {
    this.tenantService = new TenantService();
    this.userService = new UserService();
    this.projectService = new ProjectService();
    this.subscriptionService = new SubscriptionService();
  }

  // Dashboard
  getDashboard = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const dashboard = await this.tenantService.getTenantDashboard(req.tenant.id);

      sendSuccess(res, 200, 'Dashboard retrieved successfully', dashboard);
    } catch (error) {
      next(error);
    }
  };

  // User Management
  createUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const user = await this.userService.createTenantUser(req.tenant.id, req.body);

      sendSuccess(res, 201, 'User created successfully', user);
    } catch (error) {
      next(error);
    }
  };

  getUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const users = await this.userService.getTenantUsers(req.tenant.id);

      sendSuccess(res, 200, 'Users retrieved successfully', users);
    } catch (error) {
      next(error);
    }
  };

  updateUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const id = req.params.id as string;
      const user = await this.userService.updateTenantUser(id, req.tenant.id, req.body);

      sendSuccess(res, 200, 'User updated successfully', user);
    } catch (error) {
      next(error);
    }
  };

  deleteUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const id = req.params.id as string;
      await this.userService.deleteTenantUser(id, req.tenant.id);

      sendSuccess(res, 200, 'User deleted successfully', null);
    } catch (error) {
      next(error);
    }
  };

  // Project Management
  createProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant || !req.user) {
        throw AppError.badRequest('Tenant context and user authentication required', 'CONTEXT_REQUIRED');
      }

      const { name, description } = req.body;
      const project = await this.projectService.createProject(req.tenant.id, req.user.id, name, description);

      sendSuccess(res, 201, 'Project created successfully', project);
    } catch (error) {
      next(error);
    }
  };

  getProjects = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;

      const result = await this.projectService.getAllProjects(req.tenant.id, page, limit);

      sendSuccess(res, 200, 'Projects retrieved successfully', result);
    } catch (error) {
      next(error);
    }
  };

  getProjectById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const id = req.params.id as string;
      const project = await this.projectService.getProjectById(id, req.tenant.id);

      sendSuccess(res, 200, 'Project retrieved successfully', project);
    } catch (error) {
      next(error);
    }
  };

  updateProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const id = req.params.id as string;
      const project = await this.projectService.updateProject(id, req.tenant.id, req.body);

      sendSuccess(res, 200, 'Project updated successfully', project);
    } catch (error) {
      next(error);
    }
  };

  deleteProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const id = req.params.id as string;
      await this.projectService.deleteProject(id, req.tenant.id);

      sendSuccess(res, 200, 'Project deleted successfully', null);
    } catch (error) {
      next(error);
    }
  };

  // Subscription and Features
  getSubscription = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const subscription = await this.subscriptionService.getSubscription(req.tenant.id);

      sendSuccess(res, 200, 'Subscription retrieved successfully', subscription);
    } catch (error) {
      next(error);
    }
  };

  getFeatures = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.tenant) {
        throw AppError.badRequest('Tenant context required', 'TENANT_CONTEXT_REQUIRED');
      }

      const features = await this.subscriptionService.getTenantFeatures(req.tenant.id);

      sendSuccess(res, 200, 'Features retrieved successfully', features);
    } catch (error) {
      next(error);
    }
  };
}
