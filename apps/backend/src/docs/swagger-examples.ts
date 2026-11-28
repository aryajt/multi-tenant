/**
 * Swagger API Examples and Documentation
 * 
 * This file contains reusable documentation blocks for Swagger
 */

export const swaggerExamples = {
  // Authentication Examples
  auth: {
    loginSuccess: {
      success: true,
      message: 'Login successful',
      data: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        user: {
          id: '123e4567-e89b-12d3-a456-426614174000',
          name: 'John Doe',
          email: 'john@example.com',
          role: 'TENANT_ADMIN',
          isActive: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      },
    },
    loginError: {
      success: false,
      message: 'Invalid credentials',
      error: {
        code: 'UNAUTHORIZED',
      },
    },
  },

  // Tenant Examples
  tenant: {
    list: {
      success: true,
      message: 'Tenants retrieved successfully',
      data: [
        {
          id: '123e4567-e89b-12d3-a456-426614174000',
          name: 'Acme Corporation',
          slug: 'acme',
          status: 'ACTIVE',
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      ],
    },
  },

  // Project Examples
  project: {
    list: {
      success: true,
      message: 'Projects retrieved successfully',
      data: [
        {
          id: '123e4567-e89b-12d3-a456-426614174000',
          tenantId: '456e7890-e89b-12d3-a456-426614174000',
          name: 'Website Redesign',
          description: 'Complete overhaul of company website',
          createdById: '789e0123-e89b-12d3-a456-426614174000',
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      ],
    },
  },

  // Error Examples
  errors: {
    unauthorized: {
      success: false,
      message: 'Unauthorized',
      error: {
        code: 'UNAUTHORIZED',
      },
    },
    forbidden: {
      success: false,
      message: 'Forbidden',
      error: {
        code: 'FORBIDDEN',
      },
    },
    notFound: {
      success: false,
      message: 'Resource not found',
      error: {
        code: 'NOT_FOUND',
      },
    },
    validationError: {
      success: false,
      message: 'Validation failed',
      error: {
        code: 'VALIDATION_ERROR',
        details: [
          {
            field: 'email',
            message: 'Invalid email address',
          },
        ],
      },
    },
  },
};

/**
 * Common Swagger Response Objects
 */
export const swaggerResponses = {
  // Success Responses
  200: {
    description: 'Successful operation',
    content: {
      'application/json': {
        schema: {
          $ref: '#/components/schemas/Success',
        },
      },
    },
  },
  201: {
    description: 'Resource created successfully',
    content: {
      'application/json': {
        schema: {
          $ref: '#/components/schemas/Success',
        },
      },
    },
  },

  // Error Responses
  400: {
    description: 'Bad Request - Invalid input',
    content: {
      'application/json': {
        schema: {
          $ref: '#/components/schemas/Error',
        },
        example: swaggerExamples.errors.validationError,
      },
    },
  },
  401: {
    description: 'Unauthorized - Authentication required',
    content: {
      'application/json': {
        schema: {
          $ref: '#/components/schemas/Error',
        },
        example: swaggerExamples.errors.unauthorized,
      },
    },
  },
  403: {
    description: 'Forbidden - Insufficient permissions',
    content: {
      'application/json': {
        schema: {
          $ref: '#/components/schemas/Error',
        },
        example: swaggerExamples.errors.forbidden,
      },
    },
  },
  404: {
    description: 'Not Found - Resource does not exist',
    content: {
      'application/json': {
        schema: {
          $ref: '#/components/schemas/Error',
        },
        example: swaggerExamples.errors.notFound,
      },
    },
  },
  422: {
    description: 'Unprocessable Entity - Validation error',
    content: {
      'application/json': {
        schema: {
          $ref: '#/components/schemas/Error',
        },
        example: swaggerExamples.errors.validationError,
      },
    },
  },
  429: {
    description: 'Too Many Requests - Rate limit exceeded',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Too many requests, please try again later',
            },
          },
        },
      },
    },
  },
  500: {
    description: 'Internal Server Error',
    content: {
      'application/json': {
        schema: {
          $ref: '#/components/schemas/Error',
        },
      },
    },
  },
};

/**
 * Common Swagger Parameters
 */
export const swaggerParameters = {
  tenantId: {
    name: 'X-Tenant-ID',
    in: 'header',
    description: 'Tenant ID (UUID)',
    required: true,
    schema: {
      type: 'string',
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
    },
  },
  tenantSlug: {
    name: 'X-Tenant-Slug',
    in: 'header',
    description: 'Tenant slug',
    required: false,
    schema: {
      type: 'string',
      example: 'acme',
    },
  },
  id: {
    name: 'id',
    in: 'path',
    description: 'Resource ID (UUID)',
    required: true,
    schema: {
      type: 'string',
      format: 'uuid',
    },
  },
};
