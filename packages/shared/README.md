# @monorepo/shared

Shared types, constants, validators, and utilities for the Multi-Tenant SaaS platform.

## Structure

```
shared/
├── src/
│   ├── types/              # TypeScript type definitions
│   │   ├── user.types.ts
│   │   ├── subscription.types.ts
│   │   ├── project.types.ts
│   │   └── api.types.ts
│   │
│   ├── constants/          # Shared constants
│   │   ├── features.ts     # Feature flags
│   │   ├── roles.ts        # User roles
│   │   └── status.ts       # Status enums
│   │
│   ├── validators/         # Zod validation schemas
│   │   ├── auth.validators.ts
│   │   ├── tenant.validators.ts
│   │   └── project.validators.ts
│   │
│   ├── utils/              # Utility functions
│   │   ├── string.utils.ts
│   │   └── date.utils.ts
│   │
│   └── index.ts            # Main entry point
│
└── package.json
```

## Usage

### In Backend

```typescript
import { 
  User, 
  FEATURES, 
  loginSchema,
  slugify 
} from 'shared';

// Use types
const user: User = { ... };

// Use constants
if (hasFeature(FEATURES.PROJECTS)) { ... }

// Use validators
const result = loginSchema.parse(input);

// Use utils
const slug = slugify(name);
```

### In Frontend

```typescript
import { 
  ApiResponse, 
  ROLES,
  formatDate 
} from 'shared';

// Use types
const response: ApiResponse<User> = await api.getUser();

// Use constants
if (user.role === ROLES.SUPER_ADMIN) { ... }

// Use utils
const formatted = formatDate(user.createdAt);
```

## Features

### Types
- **User Types:** User, Tenant, Role definitions
- **Subscription Types:** Plan, Feature, Subscription
- **Project Types:** Project, ProjectStatus
- **API Types:** ApiResponse, ApiError, PaginatedResponse

### Constants
- **Features:** Feature flag keys (DASHBOARD, PROJECTS, etc.)
- **Roles:** User roles (SUPER_ADMIN, TENANT_ADMIN, TENANT_USER)
- **Status:** Status enums for tenants, projects, subscriptions
- **API:** API version, pagination defaults, header names

### Validators (Zod)
- **Auth:** Login, register, refresh token schemas
- **Tenant:** Create/update tenant schemas
- **Project:** Create/update project schemas

### Utilities
- **String Utils:** slugify, capitalize, truncate
- **Date Utils:** formatDate, daysUntil, isPast

## Development

```bash
# Type check
pnpm --filter shared type-check

# Build (if needed)
pnpm --filter shared build
```

## Why Shared Package?

1. **Single Source of Truth:** Types and constants defined once
2. **Type Safety:** Backend and frontend stay in sync
3. **Consistency:** Same validation rules everywhere
4. **DRY Principle:** No duplicate code
5. **Easy Updates:** Change once, reflects everywhere
