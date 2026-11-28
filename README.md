# 🚀 Multi-Tenant SaaS Platform

> A production-ready, enterprise-grade Multi-Tenant SaaS platform with modern architecture, advanced security, and comprehensive API documentation.

**Technical Test Project** - Built to demonstrate full-stack development capabilities with real-world architecture patterns.

---

## 📋 Overview

This platform enables multiple organizations (tenants) to use a single system with complete data isolation. Each tenant has their own users, projects, and subscription plans while sharing the same infrastructure.

### Key Features

#### 🏢 Multi-Tenancy Architecture
- Complete data isolation between tenants
- Users can belong to multiple organizations
- Tenant-specific dashboards and resources
- Automatic tenant context resolution

#### 👥 Role-Based Access Control (RBAC)
- **Super Admin**: Platform-wide management and monitoring
- **Tenant Admin**: Organization-level management
- **Tenant User**: Standard user access with feature restrictions

#### 💳 Subscription Management
- Three subscription tiers: **FREE**, **PRO**, **ENTERPRISE**
- Feature-based access control per plan
- Subscription status tracking (Active, Trial, Expired, Cancelled)
- Automatic feature enablement based on subscription

#### 🔐 Security & Authentication
- JWT-based authentication (Access + Refresh tokens)
- Rate limiting on authentication endpoints (5 requests per 15 minutes)
- Comprehensive audit logging for all sensitive operations
- CORS protection with configurable origins
- Security headers via Helmet.js
- Password hashing with bcrypt

#### 📊 Feature Flag System
- Modular feature flags architecture
- Plan-based feature enablement
- Available features: Dashboard, Projects, Customers, Reports, Analytics, Team Management
- Runtime feature checking middleware

---

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js 18+ with Express.js
- **Database**: MySQL with Prisma ORM
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: Zod schemas
- **API Documentation**: Swagger/OpenAPI 3.0 ⭐
- **Logging**: Pino (structured logging)
- **Security**: Helmet, bcrypt, express-rate-limit

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios with interceptors
- **UI Components**: Shadcn/ui
- **State Management**: React Context API

### Monorepo Architecture
- **Package Manager**: pnpm (fast, efficient)
- **Workspace**: pnpm workspaces
- **Shared Package**: Common types, constants, validators, and utilities
- **TypeScript**: Strict mode enabled across all packages

---

## 📁 Project Structure

```
.
├── apps/
│   ├── backend/                    # Express API Server
│   │   ├── prisma/                 # Database Schema & Migrations
│   │   │   ├── schema.prisma       # Prisma schema definition
│   │   │   ├── seed.ts             # Database seeding script
│   │   │   └── migrations/         # Migration history
│   │   └── src/
│   │       ├── controllers/        # Request handlers (HTTP layer)
│   │       ├── services/           # Business logic layer
│   │       ├── repositories/       # Data access layer
│   │       ├── routes/             # API route definitions
│   │       ├── middlewares/        # Express middlewares
│   │       ├── validators/         # Zod validation schemas
│   │       ├── docs/               # Swagger configuration ⭐
│   │       │   ├── swagger.ts      # OpenAPI specification
│   │       │   └── swagger-examples.ts
│   │       ├── config/             # Configuration files
│   │       ├── errors/             # Custom error classes
│   │       └── utils/              # Utility functions
│   │
│   └── frontend/                   # React Application
│       └── src/
│           ├── components/         # Reusable UI components
│           ├── pages/              # Page components
│           ├── contexts/           # React Context providers
│           ├── hooks/              # Custom React hooks
│           └── lib/                # Utilities and helpers
│
├── packages/
│   └── shared/                     # Shared Code
│       └── src/
│           ├── types/              # Shared TypeScript types
│           ├── constants/          # Constants & enums
│           ├── validators/         # Shared Zod schemas
│           └── utils/              # Shared utility functions
│
├── .editorconfig                   # Editor configuration
├── .gitignore                      # Git ignore rules
├── pnpm-workspace.yaml             # Workspace configuration
├── package.json                    # Root package.json
├── README.md                       # This file
├── API_DOCUMENTATION.md            # Detailed API docs with examples
├── DEPLOYMENT.md                   # Deployment guide (Railway)
└── CONTRIBUTING.md                 # Contribution guidelines
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **pnpm** 8.x or higher (`npm install -g pnpm`)
- **MySQL** 8.x or higher (via XAMPP, Docker, or standalone)

### Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd "test task"
```

#### 2. Install Dependencies
```bash
pnpm install
```

This will install dependencies for all workspaces (backend, frontend, shared).

#### 3. Configure Environment Variables
```bash
cd apps/backend
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# Database
DATABASE_URL="mysql://root:@localhost:3306/multitenant_saas"

# JWT Secrets
JWT_ACCESS_SECRET="your-super-secret-access-key-change-in-production"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production"
JWT_ACCESS_EXPIRY="15m"
JWT_REFRESH_EXPIRY="7d"

# Server
PORT=3000
NODE_ENV=development

# CORS (comma-separated)
CORS_ORIGIN="http://localhost:5175"
```

#### 4. Run Database Migrations
```bash
# From project root
pnpm db:migrate
```

This creates all necessary database tables.

#### 5. Seed the Database
```bash
pnpm db:seed
```

This populates the database with:
- Sample users (Super Admin, Tenant Admins, Tenant Users)
- Two demo tenants (Acme Corporation, Beta Industries)
- Subscription plans (FREE, PRO, ENTERPRISE)
- Features and plan-feature mappings
- Sample projects

---

## 🏃 Running the Application

### Development Mode

**Run both frontend and backend concurrently:**
```bash
pnpm dev
```

**Run individually:**
```bash
# Backend only (port 3000)
pnpm dev:backend

# Frontend only (port 5175)
pnpm dev:frontend
```

### Production Build

```bash
# Build all applications
pnpm build

# Build individually
pnpm build:backend
pnpm build:frontend
```

### Run Production Build

```bash
# Backend
cd apps/backend
pnpm start
```

---

## 🌐 Application URLs

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:5175 | React application UI |
| **Backend API** | http://localhost:3000 | Express REST API |
| **📚 Swagger UI** | http://localhost:3000/api-docs | Interactive API documentation ⭐ |
| **Health Check** | http://localhost:3000/health | Server health status |

---

## 🔑 Test Accounts

After seeding the database, use these credentials:

| Role | Email | Password | Description |
|------|-------|----------|-------------|
| **Super Admin** | superadmin@example.com | 123 | Full platform access |
| **Tenant Admin** | admin@acme.test | 123 | Acme Corporation admin |
| **Tenant User** | user@acme.test | 123 | Acme Corporation user |
| **Tenant Admin** | admin@beta.test | 123 | Beta Industries admin |
| **Tenant User** | user@beta.test | 123 | Beta Industries user |

> ⚠️ **Security Note**: Change these passwords in production!

---

## 📚 API Documentation

### Interactive Swagger UI

This project includes **complete OpenAPI 3.0 documentation** with interactive testing capabilities.

**Access Swagger UI:**
```
http://localhost:3000/api-docs
```

### Swagger Features

✅ **Fully Documented** - All endpoints documented with JSDoc annotations  
✅ **Interactive Testing** - Send requests directly from your browser  
✅ **JWT Authentication** - Built-in Bearer token support  
✅ **Request/Response Schemas** - Detailed schema definitions  
✅ **Real Examples** - Practical examples for every endpoint  
✅ **Organized by Tags** - Logical grouping by feature modules  

### How to Use Swagger UI

1. **Open Swagger UI**: Navigate to http://localhost:3000/api-docs
2. **Authenticate**:
   - Execute `/auth/login` endpoint with test credentials
   - Copy the `accessToken` from response
   - Click the **Authorize** button at the top
   - Enter the token (without "Bearer" prefix)
   - Click "Authorize" and "Close"
3. **Test Endpoints**: Now you can test any authenticated endpoint
4. **Tenant Operations**: For tenant endpoints, also provide `X-Tenant-ID` header

### API Endpoint Categories

#### 🔐 Authentication
- `POST /api/v1/auth/login` - User login with email/password
- `POST /api/v1/auth/refresh` - Refresh access token
- `POST /api/v1/auth/logout` - User logout (revoke refresh token)
- `GET /api/v1/auth/me` - Get current authenticated user

#### 👑 Super Admin - Tenant Management
- `GET /api/v1/admin/tenants` - List all tenants
- `POST /api/v1/admin/tenants` - Create new tenant
- `GET /api/v1/admin/tenants/:id` - Get tenant details
- `PATCH /api/v1/admin/tenants/:id/status` - Update tenant status (ACTIVE/SUSPENDED)

#### 👑 Super Admin - User Management
- `GET /api/v1/admin/users` - List all platform users
- `GET /api/v1/admin/users/:id` - Get user details

#### 👑 Super Admin - Feature Management
- `GET /api/v1/admin/features` - List all features
- `GET /api/v1/admin/plans` - List subscription plans

#### 🏢 Tenant - Project Management
- `GET /api/v1/tenant/projects` - List tenant projects
- `POST /api/v1/tenant/projects` - Create new project
- `GET /api/v1/tenant/projects/:id` - Get project details
- `PUT /api/v1/tenant/projects/:id` - Update project
- `DELETE /api/v1/tenant/projects/:id` - Delete project

#### 🏢 Tenant - Membership Management
- `GET /api/v1/tenant/memberships` - List tenant members
- `POST /api/v1/tenant/memberships` - Add member to tenant

#### 🏢 Tenant - Subscription & Features
- `GET /api/v1/tenant/subscription` - Get tenant subscription details
- `GET /api/v1/tenant/features` - List enabled features for tenant

### Additional Documentation

For detailed examples, cURL commands, and Postman collection:
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference with examples

---

## 🗄️ Database Schema

### Entity Relationship Overview

```
┌──────────────────┐
│      Users       │  ← Platform users
├──────────────────┤
│ id (UUID)        │
│ email (unique)   │
│ password (hash)  │
│ name             │
│ role             │  → SUPER_ADMIN | TENANT_ADMIN | TENANT_USER
│ isActive         │
└──────────────────┘
         │
         │ 1:N
         ▼
┌───────────────────┐
│ TenantMemberships │  ← User-Tenant relationships
├───────────────────┤
│ userId (FK)       │
│ tenantId (FK)     │
│ role              │  → TENANT_ADMIN | TENANT_USER
│ status            │  → ACTIVE | SUSPENDED | INVITED
└───────────────────┘
         │
         │ N:1
         ▼
┌──────────────────┐
│     Tenants      │  ← Organizations
├──────────────────┤
│ id (UUID)        │
│ name             │
│ slug (unique)    │
│ status           │  → ACTIVE | SUSPENDED
└──────────────────┘
         │
         │ 1:1
         ▼
┌──────────────────┐
│  Subscriptions   │  ← Active subscriptions
├──────────────────┤
│ tenantId (FK)    │
│ planId (FK)      │
│ status           │
│ startDate        │
│ endDate          │
└──────────────────┘
         │
         │ N:1
         ▼
┌───────────────────┐
│ SubscriptionPlans │  ← Subscription tiers
├───────────────────┤
│ id                │
│ name              │  → FREE | PRO | ENTERPRISE
│ price             │
│ billingInterval   │  → MONTHLY | YEARLY
└───────────────────┘
         │
         │ N:M (via PlanFeatures)
         ▼
┌──────────────────┐
│    Features      │  ← Available features
├──────────────────┤
│ id               │
│ key (unique)     │  → DASHBOARD, PROJECTS, etc.
│ name             │
│ description      │
└──────────────────┘
```

### Core Entities

- **Users**: Platform users with authentication credentials and roles
- **Tenants**: Organizations/companies using the platform
- **TenantMemberships**: Many-to-many relationship between users and tenants
- **SubscriptionPlans**: Available subscription tiers (FREE, PRO, ENTERPRISE)
- **Features**: Application features (Dashboard, Projects, Reports, etc.)
- **PlanFeatures**: Which features are available in which plans
- **Subscriptions**: Active subscription for each tenant
- **TenantProjects**: Projects belonging to each tenant
- **AuditLogs**: Security audit trail for all sensitive operations
- **RefreshTokens**: JWT refresh token storage and validation

---

## 🔒 Security Features

### Authentication & Authorization
✅ **Dual-Token JWT System**
- Access Token: Short-lived (15 minutes) for API requests
- Refresh Token: Long-lived (7 days) for token renewal
- Refresh token rotation on use

✅ **Password Security**
- bcrypt hashing with automatic salt generation
- Minimum password requirements (extendable)

✅ **Role-Based Access Control**
- Three-tier role system (Super Admin, Tenant Admin, Tenant User)
- Middleware-based permission checking
- Tenant context isolation

### API Protection
✅ **Rate Limiting**
- Authentication endpoints: 5 requests per 15 minutes per IP
- Prevents brute force attacks
- Customizable per endpoint

✅ **CORS Configuration**
- Configurable allowed origins
- Credentials support
- Pre-flight request handling

✅ **Security Headers** (via Helmet.js)
- Content Security Policy
- X-Frame-Options
- X-Content-Type-Options
- Strict-Transport-Security

✅ **Input Validation**
- Zod schema validation on all inputs
- Type-safe request handling
- Detailed validation error messages

### Data Protection
✅ **SQL Injection Prevention**
- Prisma ORM with parameterized queries
- No raw SQL queries in application code

✅ **Data Isolation**
- Automatic tenant context enforcement
- Tenant ID required for all data operations
- Cross-tenant data access prevention

✅ **Audit Logging**
- All sensitive operations logged
- User, action, timestamp, and IP address recorded
- Queryable audit trail

---

## 📦 Available Scripts

### Development
```bash
pnpm dev              # Run both frontend & backend
pnpm dev:backend      # Run backend only (port 3000)
pnpm dev:frontend     # Run frontend only (port 5175)
```

### Building
```bash
pnpm build            # Build all applications
pnpm build:backend    # Build backend (TypeScript → JavaScript)
pnpm build:frontend   # Build frontend (Vite production build)
```

### Database Management
```bash
pnpm db:migrate       # Run Prisma migrations
pnpm db:seed          # Seed database with test data
pnpm db:reset         # Reset database and re-seed
pnpm db:studio        # Open Prisma Studio (GUI)
```

### Code Quality
```bash
pnpm lint             # Lint all code with ESLint
pnpm format           # Format code with Prettier
pnpm type-check       # TypeScript type checking
```

### Testing
```bash
pnpm test             # Run all tests
pnpm test:watch       # Run tests in watch mode
pnpm test:coverage    # Generate coverage report
```

---

## 🏗️ Architecture & Design Patterns

### Monorepo Benefits
- **Code Sharing**: TypeScript types, validators, and utilities shared between frontend/backend
- **Type Safety**: End-to-end type safety from database to UI
- **Unified Dependencies**: Single source of truth for package versions
- **Atomic Changes**: Update shared code and consumers together

### Layered Architecture
```
┌─────────────────┐
│   Controllers   │  ← HTTP layer (request/response handling)
└────────┬────────┘
         │
┌────────▼────────┐
│    Services     │  ← Business logic layer
└────────┬────────┘
         │
┌────────▼────────┐
│  Repositories   │  ← Data access layer (Prisma)
└────────┬────────┘
         │
┌────────▼────────┐
│    Database     │  ← MySQL
└─────────────────┘
```

### Data Isolation Pattern
```typescript
// Every tenant query is automatically scoped
async getTenantProjects(tenantId: string) {
  return prisma.tenantProject.findMany({
    where: { tenantId } // Required - enforced by middleware
  });
}
```

### Feature Flag System
```typescript
// Declarative feature checking
@requireFeature('PROJECTS')
async createProject(req: Request, res: Response) {
  // Only accessible if tenant's plan includes PROJECTS feature
}
```

### Middleware Pipeline
```
Request → Authentication → Tenant Resolution → Feature Check → Controller → Response
```

---

## 🧪 Testing the API

### Using cURL

```bash
# 1. Login and get tokens
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@acme.test",
    "password": "123"
  }'

# Save the accessToken and tenantId from response

# 2. Get current user info
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"

# 3. List tenant projects
curl -X GET http://localhost:3000/api/v1/tenant/projects \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "X-Tenant-ID: YOUR_TENANT_ID"

# 4. Create a new project
curl -X POST http://localhost:3000/api/v1/tenant/projects \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "X-Tenant-ID: YOUR_TENANT_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Project",
    "description": "Project created via cURL"
  }'
```

### Using Postman

Create a Postman Collection with these environment variables:

```
{{baseUrl}} = http://localhost:3000/api/v1
{{accessToken}} = (auto-filled from login response)
{{tenantId}} = (your tenant UUID)
```

**Pre-request Script** (Collection level):
```javascript
// Auto-login if token expired
if (!pm.environment.get("accessToken")) {
  // Add login logic here
}
```

---

## 🚀 Deployment

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for detailed deployment instructions including:
- Railway deployment
- Environment variables configuration
- Database setup
- Domain configuration

---

## 🛠️ Development Guide

### Working with Prisma

```bash
# Modify schema
# 1. Edit apps/backend/prisma/schema.prisma
# 2. Create and apply migration
pnpm db:migrate

# View database with GUI
pnpm db:studio
```

### Adding a New API Endpoint

1. **Define Route** (with Swagger JSDoc):
```typescript
/**
 * @swagger
 * /api/v1/resource:
 *   get:
 *     tags: [Resource]
 *     summary: Get resources
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/resource', authenticate, controller.getResources);
```

2. **Create Controller**:
```typescript
export const getResources = async (req: Request, res: Response) => {
  const data = await resourceService.getAll();
  res.json({ success: true, data });
};
```

3. **Implement Service**:
```typescript
export const getAll = async () => {
  return resourceRepository.findAll();
};
```

4. **Create Repository** (if needed):
```typescript
export const findAll = async () => {
  return prisma.resource.findMany();
};
```

### Using the Shared Package

```typescript
// Import from shared package
import { UserRole, ApiResponse } from 'shared';
import { userValidator } from 'shared';

// Use in both frontend and backend
const role: UserRole = 'TENANT_ADMIN';
```

---

## 📂 Important Files

```
📄 README.md                      # This file - main documentation
📄 API_DOCUMENTATION.md           # Detailed API reference with examples
📄 DEPLOYMENT.md                  # Deployment guide for Railway
📄 CONTRIBUTING.md                # Contribution guidelines

🔧 .env.example                   # Environment variables template
🔧 pnpm-workspace.yaml            # Monorepo configuration
🔧 apps/backend/prisma/schema.prisma  # Database schema

📁 apps/backend/src/docs/         # Swagger configuration and examples
📁 apps/backend/src/middlewares/  # Authentication, validation, etc.
📁 packages/shared/src/           # Shared code between apps
```

---

## 📝 License

This project is for **evaluation purposes** as part of a technical assessment.

---

## 🤝 Contributing

See **[CONTRIBUTING.md](./CONTRIBUTING.md)** for contribution guidelines.

---

## 📞 Support & Questions

For technical questions or issues:
- Check the **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** for detailed examples
- Review Swagger UI at http://localhost:3000/api-docs
- Check database with `pnpm db:studio`

---

**Last Updated**: November 2026  
**Version**: 1.0.0  
**Status**: ✅ Ready for Review

