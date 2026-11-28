import apiClient from './client';
import type {
  ApiResponse,
  Tenant,
  Plan,
  Feature,
  Subscription,
  Project,
  User,
  TenantDashboard,
} from 'shared';

// ==================== AUTH ====================
export * from './auth';

// ==================== ADMIN - TENANTS ====================
export const getTenants = async (page = 1, limit = 20): Promise<{
  tenants: Tenant[];
  total: number;
  page: number;
  totalPages: number;
}> => {
  const { data } = await apiClient.get<ApiResponse<{
    tenants: Tenant[];
    total: number;
    page: number;
    totalPages: number;
  }>>(
    `/api/v1/admin/tenants?page=${page}&limit=${limit}`
  );
  return data.data;
};

export const getTenant = async (id: string): Promise<Tenant> => {
  const { data } = await apiClient.get<ApiResponse<Tenant>>(`/api/v1/admin/tenants/${id}`);
  return data.data;
};

export const createTenant = async (input: { name: string; slug: string; email?: string }): Promise<Tenant> => {
  const { data } = await apiClient.post<ApiResponse<Tenant>>('/api/v1/admin/tenants', input);
  return data.data;
};

export const updateTenant = async (id: string, input: Partial<{ name: string; slug: string; email: string }>): Promise<Tenant> => {
  const { data } = await apiClient.patch<ApiResponse<Tenant>>(`/api/v1/admin/tenants/${id}`, input);
  return data.data;
};

export const updateTenantStatus = async (id: string, status: 'ACTIVE' | 'SUSPENDED'): Promise<Tenant> => {
  const { data } = await apiClient.patch<ApiResponse<Tenant>>(`/api/v1/admin/tenants/${id}/status`, { status });
  return data.data;
};

// ==================== ADMIN - PLANS ====================
export const getPlans = async (): Promise<Plan[]> => {
  const { data } = await apiClient.get<ApiResponse<Plan[]>>('/api/v1/admin/plans');
  return data.data;
};

export const getPlan = async (id: string): Promise<Plan> => {
  const { data } = await apiClient.get<ApiResponse<Plan>>(`/api/v1/admin/plans/${id}`);
  return data.data;
};

export const createPlan = async (input: {
  name: string;
  description?: string;
  price: number;
  billingInterval: 'MONTHLY' | 'YEARLY';
  isActive?: boolean;
}): Promise<Plan> => {
  const { data } = await apiClient.post<ApiResponse<Plan>>('/api/v1/admin/plans', input);
  return data.data;
};

export const updatePlan = async (
  id: string,
  input: Partial<{
    name: string;
    description: string | null;
    price: number;
    billingInterval: 'MONTHLY' | 'YEARLY';
    isActive: boolean;
  }>
): Promise<Plan> => {
  const { data } = await apiClient.patch<ApiResponse<Plan>>(`/api/v1/admin/plans/${id}`, input);
  return data.data;
};

export const deletePlan = async (id: string): Promise<void> => {
  await apiClient.delete(`/api/v1/admin/plans/${id}`);
};

// ==================== ADMIN - FEATURES ====================
export const getFeatures = async (): Promise<Feature[]> => {
  const { data } = await apiClient.get<ApiResponse<Feature[]>>('/api/v1/admin/features');
  return data.data;
};

export const createFeature = async (input: {
  key: string;
  name: string;
  description?: string;
  isActive?: boolean;
}): Promise<Feature> => {
  const { data } = await apiClient.post<ApiResponse<Feature>>('/api/v1/admin/features', input);
  return data.data;
};

export const updateFeature = async (
  id: string,
  input: Partial<{
    name: string;
    description: string | null;
    isActive: boolean;
  }>
): Promise<Feature> => {
  const { data } = await apiClient.patch<ApiResponse<Feature>>(`/api/v1/admin/features/${id}`, input);
  return data.data;
};

// ==================== ADMIN - PLAN FEATURES ====================
export const updatePlanFeatures = async (
  planId: string,
  features: Array<{ featureId: string; enabled: boolean }>
): Promise<void> => {
  await apiClient.put(`/api/v1/admin/plans/${planId}/features`, { features });
};

// ==================== ADMIN - SUBSCRIPTIONS ====================
export const createSubscription = async (
  tenantId: string,
  input: {
    planId: string;
    status?: 'ACTIVE' | 'TRIALING' | 'EXPIRED' | 'CANCELLED';
    startDate?: string;
    endDate?: string | null;
  }
): Promise<Subscription> => {
  const { data } = await apiClient.post<ApiResponse<Subscription>>(
    `/api/v1/admin/tenants/${tenantId}/subscription`,
    input
  );
  return data.data;
};

export const getTenantSubscription = async (tenantId: string): Promise<Subscription> => {
  const { data } = await apiClient.get<ApiResponse<Subscription>>(`/api/v1/admin/tenants/${tenantId}/subscription`);
  return data.data;
};

export const updateTenantSubscription = async (
  tenantId: string,
  input: Partial<{
    planId: string;
    status: 'ACTIVE' | 'TRIALING' | 'EXPIRED' | 'CANCELLED';
    endDate: string | null;
  }>
): Promise<Subscription> => {
  const { data } = await apiClient.patch<ApiResponse<Subscription>>(
    `/api/v1/admin/tenants/${tenantId}/subscription`,
    input
  );
  return data.data;
};

// ==================== TENANT - DASHBOARD ====================
export const getTenantDashboard = async (): Promise<TenantDashboard> => {
  const { data} = await apiClient.get<ApiResponse<TenantDashboard>>('/api/v1/tenant/dashboard');
  return data.data;
};

// ==================== TENANT - FEATURES ====================
export const getTenantFeatures = async (): Promise<Feature[]> => {
  const { data } = await apiClient.get<ApiResponse<Feature[]>>('/api/v1/tenant/features');
  return data.data;
};

// ==================== TENANT - SUBSCRIPTION ====================
export const getMySubscription = async (): Promise<Subscription> => {
  const { data } = await apiClient.get<ApiResponse<Subscription>>('/api/v1/tenant/subscription');
  return data.data;
};

// ==================== TENANT - PROJECTS ====================
export const getTenantProjects = async (page = 1, limit = 20): Promise<Project[]> => {
  const { data} = await apiClient.get<ApiResponse<Project[]>>(
    `/api/v1/tenant/projects?page=${page}&limit=${limit}`
  );
  return data.data;
};

export const getTenantProject = async (id: string): Promise<Project> => {
  const { data } = await apiClient.get<ApiResponse<Project>>(`/api/v1/tenant/projects/${id}`);
  return data.data;
};

export const createTenantProject = async (input: { name: string; description?: string; status?: 'ACTIVE' | 'ARCHIVED' }): Promise<Project> => {
  const { data } = await apiClient.post<ApiResponse<Project>>('/api/v1/tenant/projects', input);
  return data.data;
};

export const updateTenantProject = async (id: string, input: Partial<{ name: string; description: string | null; status: 'ACTIVE' | 'ARCHIVED' }>): Promise<Project> => {
  const { data } = await apiClient.patch<ApiResponse<Project>>(`/api/v1/tenant/projects/${id}`, input);
  return data.data;
};

export const deleteTenantProject = async (id: string): Promise<void> => {
  await apiClient.delete(`/api/v1/tenant/projects/${id}`);
};

// ==================== TENANT - USERS ====================
export const getTenantUsers = async (): Promise<User[]> => {
  const { data } = await apiClient.get<ApiResponse<User[]>>('/api/v1/tenant/users');
  return data.data;
};

export const createTenantUser = async (input: {
  name: string;
  email: string;
  password: string;
  role?: 'TENANT_ADMIN' | 'TENANT_USER';
}): Promise<User> => {
  const { data } = await apiClient.post<ApiResponse<User>>('/api/v1/tenant/users', input);
  return data.data;
};

export const updateTenantUser = async (
  id: string,
  input: Partial<{
    name: string;
    role: 'TENANT_ADMIN' | 'TENANT_USER';
    isActive: boolean;
  }>
): Promise<User> => {
  const { data } = await apiClient.patch<ApiResponse<User>>(`/api/v1/tenant/users/${id}`, input);
  return data.data;
};

export const deleteTenantUser = async (id: string): Promise<void> => {
  await apiClient.delete(`/api/v1/tenant/users/${id}`);
};

// ==================== GROUPED EXPORTS ====================
export const adminApi = {
  // Tenants
  getAllTenants: getTenants,
  getTenant,
  createTenant,
  updateTenant,
  updateTenantStatus,

  // Plans
  getAllPlans: getPlans,
  getPlan,
  createPlan,
  updatePlan,

  // Features
  getAllFeatures: getFeatures,
  createFeature,
  updateFeature,

  // Subscriptions
  getTenantSubscription,
  updateTenantSubscription,
};

export const tenantApi = {
  getDashboard: getTenantDashboard,
  getProjects: getTenantProjects,
  getProject: getTenantProject,
  createProject: createTenantProject,
  updateProject: updateTenantProject,
  deleteProject: deleteTenantProject,
  getTenantUsers,
  getSubscription: () => getTenantSubscription('current'),
  getFeatures: getTenantFeatures,
};
