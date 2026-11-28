/**
 * API response types
 */

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiError {
  success: false;
  message: string;
  error: {
    code: string;
    details?: unknown;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

export interface TenantDashboard {
  tenant: import('./user.types').Tenant;
  stats: {
    totalUsers: number;
    totalProjects: number;
    activeProjects: number;
    activeSubscription: boolean;
  };
  subscription?: import('./subscription.types').Subscription;
  features?: import('./subscription.types').Feature[];
  recentProjects?: import('./project.types').Project[];
  recentActivity?: any[];
}
