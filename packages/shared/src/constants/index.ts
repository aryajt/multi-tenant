/**
 * Shared constants index
 */

export * from './features';
export * from './roles';
export * from './status';

// API constants
export const API_VERSION = 'v1';
export const API_PREFIX = `/api/${API_VERSION}`;

// Pagination defaults
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 100;

// JWT constants
export const ACCESS_TOKEN_EXPIRY = '15m';
export const REFRESH_TOKEN_EXPIRY = '7d';

// Header names
export const TENANT_ID_HEADER = 'X-Tenant-ID';
export const AUTHORIZATION_HEADER = 'Authorization';
