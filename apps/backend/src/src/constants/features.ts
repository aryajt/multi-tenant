export const FEATURE_KEYS = {
  DASHBOARD: 'DASHBOARD',
  PROJECTS: 'PROJECTS',
  CUSTOMERS: 'CUSTOMERS',
  REPORTS: 'REPORTS',
  ANALYTICS: 'ANALYTICS',
  TEAM_MANAGEMENT: 'TEAM_MANAGEMENT',
} as const;

export type FeatureKey = (typeof FEATURE_KEYS)[keyof typeof FEATURE_KEYS];

export const FEATURES = [
  {
    key: FEATURE_KEYS.DASHBOARD,
    name: 'Dashboard',
    description: 'Access to dashboard overview and metrics',
  },
  {
    key: FEATURE_KEYS.PROJECTS,
    name: 'Projects',
    description: 'Create and manage projects',
  },
  {
    key: FEATURE_KEYS.CUSTOMERS,
    name: 'Customers',
    description: 'Manage customer relationships',
  },
  {
    key: FEATURE_KEYS.REPORTS,
    name: 'Reports',
    description: 'Generate and view reports',
  },
  {
    key: FEATURE_KEYS.ANALYTICS,
    name: 'Analytics',
    description: 'Advanced analytics and insights',
  },
  {
    key: FEATURE_KEYS.TEAM_MANAGEMENT,
    name: 'Team Management',
    description: 'Manage team members and permissions',
  },
] as const;
