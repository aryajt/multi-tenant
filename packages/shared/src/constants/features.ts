/**
 * Feature keys used across the application
 * These are the actual feature flags that control access
 */

export const FEATURES = {
  DASHBOARD: 'DASHBOARD',
  PROJECTS: 'PROJECTS',
  CUSTOMERS: 'CUSTOMERS',
  REPORTS: 'REPORTS',
  ANALYTICS: 'ANALYTICS',
  TEAM_MANAGEMENT: 'TEAM_MANAGEMENT',
} as const;

export type FeatureKey = typeof FEATURES[keyof typeof FEATURES];

export const FEATURE_DESCRIPTIONS: Record<FeatureKey, string> = {
  [FEATURES.DASHBOARD]: 'Access to main dashboard',
  [FEATURES.PROJECTS]: 'Create and manage projects',
  [FEATURES.CUSTOMERS]: 'Customer management',
  [FEATURES.REPORTS]: 'Generate and view reports',
  [FEATURES.ANALYTICS]: 'Advanced analytics and insights',
  [FEATURES.TEAM_MANAGEMENT]: 'Team member management',
};
