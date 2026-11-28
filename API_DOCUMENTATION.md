# 📚 API Documentation

## Base URL
```
http://localhost:3000/api/v1
```

## Interactive Documentation
Access Swagger UI for interactive API testing:
```
http://localhost:3000/api-docs
```

---

## 🔐 Authentication

All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Test Accounts
| Role | Email | Password |
|------|-------|----------|
| Super Admin | superadmin@example.com | 123 |
| Tenant Admin (Acme) | admin@acme.test | 123 |
| Tenant User (Acme) | user@acme.test | 123 |

---

## 📋 API Endpoints

### Authentication

#### POST `/auth/login`
Login with email and password

**Request:**
```json
{
  "email": "admin@acme.test",
  "password": "123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "uuid",
      "name": "Acme Admin",
      "email": "admin@acme.test",
      "role": "TENANT_ADMIN",
      "isActive": true
    }
  }
}
```

**cURL:**
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@acme.test","password":"123"}'
```

---

#### POST `/auth/refresh`
Refresh access token using refresh token

**Request:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "new-access-token",
    "refreshToken": "new-refresh-token"
  }
}
```

---

#### POST `/auth/logout`
Logout and revoke refresh token

**Headers:**
```
Authorization: Bearer <access-token>
```

**Request:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Logout successful",
  "data": null
}
```

---

#### GET `/auth/me`
Get current authenticated user

**Headers:**
```
Authorization: Bearer <access-token>
```

**Response:**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "id": "uuid",
    "name": "Acme Admin",
    "email": "admin@acme.test",
    "role": "TENANT_ADMIN",
    "isActive": true
  }
}
```

---

## 👑 Super Admin Endpoints

### Tenants Management

#### GET `/admin/tenants`
List all tenants (Super Admin only)

**Headers:**
```
Authorization: Bearer <access-token>
```

**Response:**
```json
{
  "success": true,
  "message": "Tenants retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "name": "Acme Corporation",
      "slug": "acme",
      "status": "ACTIVE",
      "createdAt": "2026-01-01T00:00:00.000Z",
      "memberCount": 2,
      "subscription": {
        "plan": "FREE",
        "status": "ACTIVE"
      }
    }
  ]
}
```

---

#### POST `/admin/tenants`
Create a new tenant

**Headers:**
```
Authorization: Bearer <access-token>
```

**Request:**
```json
{
  "name": "New Company",
  "slug": "new-company"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Tenant created successfully",
  "data": {
    "id": "uuid",
    "name": "New Company",
    "slug": "new-company",
    "status": "ACTIVE"
  }
}
```

---

#### GET `/admin/tenants/:id`
Get tenant details by ID

**Headers:**
```
Authorization: Bearer <access-token>
```

**Response:**
```json
{
  "success": true,
  "message": "Tenant retrieved successfully",
  "data": {
    "id": "uuid",
    "name": "Acme Corporation",
    "slug": "acme",
    "status": "ACTIVE",
    "subscription": {...},
    "memberships": [...],
    "projects": [...]
  }
}
```

---

#### PATCH `/admin/tenants/:id/status`
Update tenant status (ACTIVE/SUSPENDED)

**Headers:**
```
Authorization: Bearer <access-token>
```

**Request:**
```json
{
  "status": "SUSPENDED"
}
```

---

### Users Management

#### GET `/admin/users`
List all users (Super Admin only)

**Headers:**
```
Authorization: Bearer <access-token>
```

**Response:**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "TENANT_USER",
      "isActive": true,
      "memberships": [...]
    }
  ]
}
```

---

### Features Management

#### GET `/admin/features`
List all features

**Headers:**
```
Authorization: Bearer <access-token>
```

**Response:**
```json
{
  "success": true,
  "message": "Features retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "key": "DASHBOARD",
      "name": "Dashboard",
      "description": "Access to main dashboard",
      "isActive": true
    }
  ]
}
```

---

### Subscription Plans Management

#### GET `/admin/plans`
List all subscription plans

**Headers:**
```
Authorization: Bearer <access-token>
```

**Response:**
```json
{
  "success": true,
  "message": "Plans retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "name": "Pro",
      "description": "Advanced features",
      "price": 49.99,
      "billingInterval": "MONTHLY",
      "isActive": true,
      "features": [...]
    }
  ]
}
```

---

## 🏢 Tenant Endpoints

### Projects Management

#### GET `/tenant/projects`
List tenant projects

**Headers:**
```
Authorization: Bearer <access-token>
X-Tenant-ID: <tenant-uuid>
```

**Response:**
```json
{
  "success": true,
  "message": "Projects retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "name": "Website Redesign",
      "description": "Complete overhaul",
      "createdBy": {
        "id": "uuid",
        "name": "John Doe"
      },
      "createdAt": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

**cURL:**
```bash
curl -X GET http://localhost:3000/api/v1/tenant/projects \
  -H "Authorization: Bearer <token>" \
  -H "X-Tenant-ID: <tenant-id>"
```

---

#### POST `/tenant/projects`
Create a new project

**Headers:**
```
Authorization: Bearer <access-token>
X-Tenant-ID: <tenant-uuid>
```

**Request:**
```json
{
  "name": "New Project",
  "description": "Project description"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Project created successfully",
  "data": {
    "id": "uuid",
    "name": "New Project",
    "description": "Project description"
  }
}
```

---

#### GET `/tenant/projects/:id`
Get project details

**Headers:**
```
Authorization: Bearer <access-token>
X-Tenant-ID: <tenant-uuid>
```

---

#### PUT `/tenant/projects/:id`
Update project

**Headers:**
```
Authorization: Bearer <access-token>
X-Tenant-ID: <tenant-uuid>
```

**Request:**
```json
{
  "name": "Updated Project Name",
  "description": "Updated description"
}
```

---

#### DELETE `/tenant/projects/:id`
Delete project

**Headers:**
```
Authorization: Bearer <access-token>
X-Tenant-ID: <tenant-uuid>
```

---

### Membership Management

#### GET `/tenant/memberships`
List tenant members

**Headers:**
```
Authorization: Bearer <access-token>
X-Tenant-ID: <tenant-uuid>
```

**Response:**
```json
{
  "success": true,
  "message": "Memberships retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "user": {
        "id": "uuid",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "role": "TENANT_USER",
      "status": "ACTIVE"
    }
  ]
}
```

---

#### POST `/tenant/memberships`
Add a member to tenant

**Headers:**
```
Authorization: Bearer <access-token>
X-Tenant-ID: <tenant-uuid>
```

**Request:**
```json
{
  "userId": "user-uuid",
  "role": "TENANT_USER"
}
```

---

### Subscription Management

#### GET `/tenant/subscription`
Get tenant subscription details

**Headers:**
```
Authorization: Bearer <access-token>
X-Tenant-ID: <tenant-uuid>
```

**Response:**
```json
{
  "success": true,
  "message": "Subscription retrieved successfully",
  "data": {
    "plan": {
      "name": "Pro",
      "price": 49.99
    },
    "status": "ACTIVE",
    "startDate": "2026-01-01T00:00:00.000Z",
    "features": [
      {
        "key": "DASHBOARD",
        "name": "Dashboard",
        "enabled": true
      }
    ]
  }
}
```

---

#### GET `/tenant/features`
Get tenant enabled features

**Headers:**
```
Authorization: Bearer <access-token>
X-Tenant-ID: <tenant-uuid>
```

**Response:**
```json
{
  "success": true,
  "message": "Features retrieved successfully",
  "data": [
    {
      "key": "DASHBOARD",
      "name": "Dashboard",
      "description": "Access to main dashboard",
      "enabled": true
    }
  ]
}
```

---

## 🔒 Headers Reference

### Required Headers

| Header | Description | Example |
|--------|-------------|---------|
| `Authorization` | JWT Bearer token | `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` |
| `X-Tenant-ID` | Tenant UUID (for tenant endpoints) | `123e4567-e89b-12d3-a456-426614174000` |
| `Content-Type` | Request content type | `application/json` |

### Optional Headers

| Header | Description | Example |
|--------|-------------|---------|
| `X-Tenant-Slug` | Tenant slug | `acme` |

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Invalid request",
  "error": {
    "code": "BAD_REQUEST"
  }
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Unauthorized",
  "error": {
    "code": "UNAUTHORIZED"
  }
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Forbidden - Insufficient permissions",
  "error": {
    "code": "FORBIDDEN"
  }
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found",
  "error": {
    "code": "NOT_FOUND"
  }
}
```

### 422 Validation Error
```json
{
  "success": false,
  "message": "Validation failed",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "field": "email",
        "message": "Invalid email address"
      }
    ]
  }
}
```

### 429 Too Many Requests
```json
{
  "message": "Too many requests, please try again later"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "error": {
    "code": "INTERNAL_ERROR"
  }
}
```

---

## 🧪 Testing with cURL

### Complete Flow Example

```bash
# 1. Login
TOKEN=$(curl -s -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@acme.test","password":"123"}' \
  | jq -r '.data.accessToken')

# 2. Get current user
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer $TOKEN"

# 3. Get tenant projects (replace TENANT_ID)
curl -X GET http://localhost:3000/api/v1/tenant/projects \
  -H "Authorization: Bearer $TOKEN" \
  -H "X-Tenant-ID: YOUR-TENANT-ID"

# 4. Create a project
curl -X POST http://localhost:3000/api/v1/tenant/projects \
  -H "Authorization: Bearer $TOKEN" \
  -H "X-Tenant-ID: YOUR-TENANT-ID" \
  -H "Content-Type: application/json" \
  -d '{"name":"My Project","description":"Test project"}'
```

---

## 📱 Postman Collection

Import this into Postman:

**Base URL Variable:**
```
{{baseUrl}} = http://localhost:3000/api/v1
```

**Environment Variables:**
```
accessToken = (auto-updated after login)
tenantId = (your tenant UUID)
```

---

## 🔧 Rate Limiting

Authentication endpoints are rate-limited:
- **Window:** 15 minutes
- **Max Requests:** 5 per window

Rate limit headers:
```
RateLimit-Limit: 5
RateLimit-Remaining: 4
RateLimit-Reset: 900
```

---

## 📚 Additional Resources

- **Swagger UI:** http://localhost:3000/api-docs
- **Health Check:** http://localhost:3000/health
- **Frontend:** http://localhost:3001

---

**Last Updated:** 2026-11-27
