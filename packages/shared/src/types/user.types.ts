/**
 * User-related types shared between backend and frontend
 */

import type { Subscription } from './subscription.types';

export type UserRole = 'SUPER_ADMIN' | 'TENANT_ADMIN' | 'TENANT_USER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  tenantId?: string;
  tenant?: Tenant;
  createdAt: string;
  updatedAt: string;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  email?: string;
  status: TenantStatus;
  createdAt: string;
  updatedAt: string;
  subscription?: Subscription;
  _count?: {
    users: number;
    projects: number;
  };
}

export type TenantStatus = 'ACTIVE' | 'SUSPENDED' | 'TRIAL';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse extends AuthTokens {
  user: User;
}

export interface RefreshTokenResponse extends AuthTokens {}
