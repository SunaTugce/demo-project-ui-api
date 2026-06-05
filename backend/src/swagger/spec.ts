const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Test Automation Practice API',
    version: '1.0.0',
    description: `Welcome to the Test Automation Practice API Documentation.

This API allows you to manage users, notes, and files for practicing API test automation.

## Features
- User registration and authentication (JWT)
- Notes CRUD operations with categories
- File upload and download
- Dynamic data generation
- HTTP status codes testing

## Authorization
1. Register a new user or use the demo account: \`test@example.com\` / \`Password123!\`
2. Login to get a JWT token
3. Include the token in the \`x-auth-token\` header for protected routes

## Base URL
\`http://localhost:3001/api\`
`,
    contact: {
      name: 'Test Automation Practice',
      url: 'http://localhost:3000'
    }
  },
  servers: [
    { url: 'http://localhost:3001/api', description: 'Local Development' }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'apiKey',
        name: 'x-auth-token',
        in: 'header',
        description: 'JWT token obtained from login endpoint'
      }
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', example: '550e8400-e29b-41d4-a716-446655440000' },
          name: { type: 'string', example: 'John Doe' },
          email: { type: 'string', example: 'john@example.com' },
          phone: { type: 'string', example: '+1234567890' },
          company: { type: 'string', example: 'Acme Corp' }
        }
      },
      Note: {
        type: 'object',
        properties: {
          id: { type: 'string', example: '550e8400-e29b-41d4-a716-446655440000' },
          user_id: { type: 'string' },
          title: { type: 'string', example: 'My Note' },
          description: { type: 'string', example: 'Note content here' },
          category: { type: 'string', enum: ['Home', 'Work', 'Personal'], example: 'Work' },
          completed: { type: 'integer', enum: [0, 1], example: 0 },
          created_at: { type: 'string', format: 'date-time' },
          updated_at: { type: 'string', format: 'date-time' }
        }
      },
      Error: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          status: { type: 'integer', example: 400 },
          message: { type: 'string', example: 'Error description' }
        }
      }
    }
  },
  paths: {
    '/health-check': {
      get: {
        tags: ['Health'],
        summary: 'Check API health',
        responses: {
          '200': {
            description: 'API is healthy',
            content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, status: { type: 'integer' }, message: { type: 'string' }, data: { type: 'object' } } } } }
          }
        }
      }
    },
    '/users/register': {
      post: {
        tags: ['Users'],
        summary: 'Register a new user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password'],
                properties: {
                  name: { type: 'string', example: 'John Doe' },
                  email: { type: 'string', format: 'email', example: 'john@example.com' },
                  password: { type: 'string', minLength: 6, example: 'MyPassword123' }
                }
              }
            }
          }
        },
        responses: {
          '201': { description: 'User created successfully' },
          '400': { description: 'Validation error' },
          '409': { description: 'Email already exists' }
        }
      }
    },
    '/users/login': {
      post: {
        tags: ['Users'],
        summary: 'Login to get auth token',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', example: 'test@example.com' },
                  password: { type: 'string', example: 'Password123!' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Login successful, returns JWT token' },
          '401': { description: 'Invalid credentials' }
        }
      }
    },
    '/users/profile': {
      get: {
        tags: ['Users'],
        summary: 'Get user profile',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': { description: 'Profile retrieved' },
          '401': { description: 'Unauthorized' }
        }
      },
      patch: {
        tags: ['Users'],
        summary: 'Update user profile',
        security: [{ bearerAuth: [] }],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Jane Doe' },
                  phone: { type: 'string', example: '+1234567890' },
                  company: { type: 'string', example: 'Acme Corp' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Profile updated' },
          '401': { description: 'Unauthorized' }
        }
      }
    },
    '/users/forgot-password': {
      post: {
        tags: ['Users'],
        summary: 'Request password reset token',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object', required: ['email'], properties: { email: { type: 'string', example: 'test@example.com' } } } } }
        },
        responses: {
          '200': { description: 'Reset token returned (for testing purposes)' },
          '404': { description: 'Email not found' }
        }
      }
    },
    '/users/change-password': {
      post: {
        tags: ['Users'],
        summary: 'Change user password',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object', required: ['currentPassword', 'newPassword'], properties: { currentPassword: { type: 'string' }, newPassword: { type: 'string', minLength: 6 } } } } }
        },
        responses: {
          '200': { description: 'Password changed' },
          '400': { description: 'Invalid current password' },
          '401': { description: 'Unauthorized' }
        }
      }
    },
    '/users/logout': {
      delete: {
        tags: ['Users'],
        summary: 'Logout user',
        security: [{ bearerAuth: [] }],
        responses: { '200': { description: 'Logged out' } }
      }
    },
    '/users/delete-account': {
      delete: {
        tags: ['Users'],
        summary: 'Delete user account',
        security: [{ bearerAuth: [] }],
        responses: { '200': { description: 'Account deleted' } }
      }
    },
    '/notes': {
      post: {
        tags: ['Notes'],
        summary: 'Create a new note',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['title'],
                properties: {
                  title: { type: 'string', example: 'My new note' },
                  description: { type: 'string', example: 'Note description here' },
                  category: { type: 'string', enum: ['Home', 'Work', 'Personal'], example: 'Work' }
                }
              }
            }
          }
        },
        responses: {
          '201': { description: 'Note created' },
          '400': { description: 'Validation error' },
          '401': { description: 'Unauthorized' }
        }
      },
      get: {
        tags: ['Notes'],
        summary: 'Get all notes',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'category', in: 'query', schema: { type: 'string', enum: ['Home', 'Work', 'Personal'] }, description: 'Filter by category' }
        ],
        responses: {
          '200': { description: 'Notes retrieved' },
          '401': { description: 'Unauthorized' }
        }
      }
    },
    '/notes/{id}': {
      get: {
        tags: ['Notes'],
        summary: 'Get a note by ID',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { '200': { description: 'Note retrieved' }, '404': { description: 'Not found' } }
      },
      put: {
        tags: ['Notes'],
        summary: 'Update a note',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          content: { 'application/json': { schema: { type: 'object', properties: { title: { type: 'string' }, description: { type: 'string' }, category: { type: 'string', enum: ['Home', 'Work', 'Personal'] }, completed: { type: 'boolean' } } } } }
        },
        responses: { '200': { description: 'Note updated' }, '404': { description: 'Not found' } }
      },
      patch: {
        tags: ['Notes'],
        summary: 'Update note completed status',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object', required: ['completed'], properties: { completed: { type: 'boolean' } } } } }
        },
        responses: { '200': { description: 'Status updated' }, '404': { description: 'Not found' } }
      },
      delete: {
        tags: ['Notes'],
        summary: 'Delete a note',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { '200': { description: 'Note deleted' }, '404': { description: 'Not found' } }
      }
    },
    '/files/upload': {
      post: {
        tags: ['Files'],
        summary: 'Upload a file',
        requestBody: {
          required: true,
          content: { 'multipart/form-data': { schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } } }
        },
        responses: { '201': { description: 'File uploaded' }, '400': { description: 'No file provided' } }
      }
    },
    '/files/download/{filename}': {
      get: {
        tags: ['Files'],
        summary: 'Download a file',
        parameters: [{ name: 'filename', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { '200': { description: 'File download' }, '404': { description: 'File not found' } }
      }
    },
    '/files/download-secure/{filename}': {
      get: {
        tags: ['Files'],
        summary: 'Download a file (requires authentication)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'filename', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { '200': { description: 'File download' }, '401': { description: 'Unauthorized' }, '404': { description: 'File not found' } }
      }
    },
    '/status-codes/{code}': {
      get: {
        tags: ['Practice'],
        summary: 'Get a specific HTTP status code response',
        parameters: [{ name: 'code', in: 'path', required: true, schema: { type: 'integer', example: 200 } }],
        responses: { '200': { description: 'Returns the specified status code' } }
      }
    },
    '/random-number': {
      get: {
        tags: ['Practice'],
        summary: 'Get a random number',
        parameters: [
          { name: 'min', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'max', in: 'query', schema: { type: 'integer', default: 100 } }
        ],
        responses: { '200': { description: 'Random number generated' } }
      }
    },
    '/my-ip': {
      get: {
        tags: ['Practice'],
        summary: 'Get your IP address',
        responses: { '200': { description: 'IP address returned' } }
      }
    },
    '/dynamic-data': {
      get: {
        tags: ['Practice'],
        summary: 'Get dynamic random data',
        parameters: [
          { name: 'count', in: 'query', schema: { type: 'integer', default: 10, maximum: 100 } },
          { name: 'delay', in: 'query', schema: { type: 'integer', default: 0, maximum: 10000 }, description: 'Response delay in ms' }
        ],
        responses: { '200': { description: 'Dynamic data returned' } }
      }
    }
  },
  tags: [
    { name: 'Health', description: 'Health check endpoints' },
    { name: 'Users', description: 'User management and authentication' },
    { name: 'Notes', description: 'Notes CRUD operations' },
    { name: 'Files', description: 'File upload and download' },
    { name: 'Practice', description: 'Practice/utility endpoints' }
  ]
};

export default swaggerSpec;
