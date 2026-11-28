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
        },
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            message: {
              type: 'string',
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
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
            },
            data: {
              type: 'object',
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
