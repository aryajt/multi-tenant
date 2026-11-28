import swaggerJsdoc from 'swagger-jsdoc';
import { config } from '../config/env';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Multi-Tenant SaaS API',
      version: '1.0.0',
      description: 'Production-grade Multi-Tenant SaaS Core Application Backend API',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token (without "Bearer" prefix)',
        },
      },
      schemas: {
        // Common Responses
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            message: {
              type: 'string',
              example: 'Error message',
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'ERROR_CODE',
                },
                details: {
                  type: 'object',
                },
              },
            },
          },
        },
        Success: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
              example: 'Operation successful',
            },
            data: {
              type: 'object',
            },
          },
        },

        // User Schemas
        User: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              example: '123e4567-e89b-12d3-a456-426614174000',
            },
            name: {
              type: 'string',
              example: 'John Doe',
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'john@example.com',
            },
            role: {
              type: 'string',
              enum: ['SUPER_ADMIN', 'TENANT_ADMIN', 'TENANT_USER'],
              example: 'TENANT_USER',
            },
            isActive: {
              type: 'boolean',
              example: true,
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },

        // Auth Schemas
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'admin@acme.test',
            },
            password: {
              type: 'string',
              example: '123',
            },
          },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
              example: 'Login successful',
            },
            data: {
              type: 'object',
              properties: {
                accessToken: {
                  type: 'string',
                  example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                },
                refreshToken: {
                  type: 'string',
                  example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                },
                user: {
                  $ref: '#/components/schemas/User',
                },
              },
            },
          },
        },
        RefreshTokenRequest: {
          type: 'object',
          required: ['refreshToken'],
          properties: {
            refreshToken: {
              type: 'string',
              example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            },
          },
        },

        // Tenant Schemas
        Tenant: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            name: {
              type: 'string',
              example: 'Acme Corporation',
            },
            slug: {
              type: 'string',
              example: 'acme',
            },
            status: {
              type: 'string',
              enum: ['ACTIVE', 'SUSPENDED'],
              example: 'ACTIVE',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        CreateTenantRequest: {
          type: 'object',
          required: ['name', 'slug'],
          properties: {
            name: {
              type: 'string',
              example: 'New Company',
            },
            slug: {
              type: 'string',
              example: 'new-company',
            },
          },
        },

        // Subscription Schemas
        SubscriptionPlan: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            name: {
              type: 'string',
              example: 'Pro',
            },
            description: {
              type: 'string',
              example: 'Advanced features for growing teams',
            },
            price: {
              type: 'number',
              example: 49.99,
            },
            billingInterval: {
              type: 'string',
              enum: ['MONTHLY', 'YEARLY'],
              example: 'MONTHLY',
            },
            isActive: {
              type: 'boolean',
              example: true,
            },
          },
        },

        // Feature Schemas
        Feature: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            key: {
              type: 'string',
              example: 'DASHBOARD',
            },
            name: {
              type: 'string',
              example: 'Dashboard',
            },
            description: {
              type: 'string',
              example: 'Access to main dashboard',
            },
            isActive: {
              type: 'boolean',
              example: true,
            },
          },
        },

        // Project Schemas
        Project: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            tenantId: {
              type: 'string',
              format: 'uuid',
            },
            name: {
              type: 'string',
              example: 'Website Redesign',
            },
            description: {
              type: 'string',
              example: 'Complete overhaul of company website',
            },
            createdById: {
              type: 'string',
              format: 'uuid',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        CreateProjectRequest: {
          type: 'object',
          required: ['name'],
          properties: {
            name: {
              type: 'string',
              example: 'New Project',
            },
            description: {
              type: 'string',
              example: 'Project description',
            },
          },
        },
      },
    },
    tags: [
      {
        name: 'Authentication',
        description: 'Authentication endpoints',
      },
      {
        name: 'Admin - Tenants',
        description: 'Super Admin tenant management',
      },
      {
        name: 'Admin - Plans',
        description: 'Super Admin subscription plan management',
      },
      {
        name: 'Admin - Features',
        description: 'Super Admin feature management',
      },
      {
        name: 'Admin - Subscriptions',
        description: 'Super Admin subscription management',
      },
      {
        name: 'Tenant - Dashboard',
        description: 'Tenant dashboard',
      },
      {
        name: 'Tenant - Users',
        description: 'Tenant user management',
      },
      {
        name: 'Tenant - Projects',
        description: 'Tenant project management',
      },
      {
        name: 'Tenant - Subscription',
        description: 'Tenant subscription and features',
      },
    ],
  },
  apis: ['./src/routes/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
