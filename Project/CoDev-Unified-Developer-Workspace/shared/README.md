# Shared Libraries & Utilities

This directory contains shared code, utilities, and common configurations used across all services in the unified workspace.

## Contents

### Constants
Global constants used across the application:

```typescript
// shared/constants/index.ts
export const API_ENDPOINTS = {
  AUTH: '/api/auth',
  CHAT: '/api/chat',
  PROJECTS: '/api/projects',
  CALENDAR: '/api/calendar'
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100
};
```

### Interfaces
Shared TypeScript interfaces:

```typescript
// shared/interfaces/user.ts
export interface IUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: Date;
}

export interface IAuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}
```

### DTO (Data Transfer Objects)
Request and response schemas:

```typescript
// shared/dto/auth.dto.ts
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: IUser;
  token: IAuthToken;
}

export interface CreateProjectRequest {
  name: string;
  description: string;
  teamId: string;
}
```

### Utils
Utility functions used across services:

```typescript
// shared/utils/validation.ts
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidUUID(uuid: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(uuid);
}

// shared/utils/date.ts
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

// shared/utils/string.ts
export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-');
}
```

### Logger
Structured logging utility:

```typescript
// shared/logger/logger.ts
export const logger = {
  info: (message: string, data?: any) => console.log(message, data),
  error: (message: string, error?: Error) => console.error(message, error),
  warn: (message: string, data?: any) => console.warn(message, data),
  debug: (message: string, data?: any) => console.debug(message, data)
};

// Usage in services
import { logger } from '@shared/logger';

logger.info('User logged in', { userId: user.id });
logger.error('Database connection failed', error);
```

### Validators
Input validation schemas (using Zod or Joi):

```typescript
// shared/validators/user.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be at least 8 characters')
});

export const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).max(100),
  password: z.string().min(8)
});

// Usage in services
const data = loginSchema.parse(req.body);
```

## Using Shared Code

### In TypeScript Services

```typescript
// backend/auth-service/src/controllers/auth.ts
import { IUser, LoginRequest, LoginResponse } from '@shared/dto';
import { loginSchema } from '@shared/validators/user';
import { logger } from '@shared/logger';
import { isValidEmail } from '@shared/utils/validation';

export async function login(req: Request): Promise<LoginResponse> {
  const data = loginSchema.parse(req.body);
  
  logger.info('Login attempt', { email: data.email });
  
  if (!isValidEmail(data.email)) {
    throw new Error('Invalid email');
  }
  
  // ... rest of login logic
}
```

### In Frontend

```typescript
// frontend/src/services/api.ts
import { LoginRequest, LoginResponse } from '@shared/dto';
import { API_ENDPOINTS } from '@shared/constants';

export const authService = {
  login: (data: LoginRequest): Promise<LoginResponse> =>
    axios.post(`${API_ENDPOINTS.AUTH}/login`, data)
};
```

### In Python Services

```python
# ai-services/fastapi-server/app/api/auth.py
from pydantic import BaseModel
from shared.validators import validate_email

class LoginRequest(BaseModel):
    email: str
    password: str

@app.post("/login")
async def login(request: LoginRequest):
    if not validate_email(request.email):
        raise ValueError("Invalid email")
    # ... rest of logic
```

## Directory Structure

```
shared/
├── constants/
│   ├── index.ts
│   ├── api.ts
│   ├── errors.ts
│   └── messages.ts
│
├── interfaces/
│   ├── index.ts
│   ├── user.ts
│   ├── project.ts
│   ├── chat.ts
│   ├── calendar.ts
│   └── api.ts
│
├── dto/
│   ├── index.ts
│   ├── auth.dto.ts
│   ├── user.dto.ts
│   ├── project.dto.ts
│   ├── chat.dto.ts
│   └── request.dto.ts
│
├── utils/
│   ├── index.ts
│   ├── validation.ts
│   ├── date.ts
│   ├── string.ts
│   ├── array.ts
│   ├── crypto.ts
│   └── http.ts
│
├── logger/
│   ├── index.ts
│   └── logger.ts
│
├── validators/
│   ├── index.ts
│   ├── user.ts
│   ├── project.ts
│   ├── email.ts
│   └── password.ts
│
├── package.json
├── tsconfig.json
└── README.md
```

## Common Patterns

### Error Handling

```typescript
// shared/interfaces/error.ts
export interface ApiError {
  code: string;
  message: string;
  statusCode: number;
}

export class AppError extends Error implements ApiError {
  constructor(
    public code: string,
    public message: string,
    public statusCode: number = 500
  ) {
    super(message);
  }
}
```

### Response Wrapper

```typescript
// shared/utils/response.ts
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  timestamp: string;
}

export function successResponse<T>(data: T): ApiResponse<T> {
  return {
    success: true,
    data,
    timestamp: new Date().toISOString()
  };
}

export function errorResponse(code: string, message: string): ApiResponse<null> {
  return {
    success: false,
    error: { code, message },
    timestamp: new Date().toISOString()
  };
}
```

### Pagination

```typescript
// shared/dto/pagination.ts
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
```

## Best Practices

1. **DRY (Don't Repeat Yourself)**: Extract common logic to shared utilities
2. **Type Safety**: Use TypeScript interfaces for all data structures
3. **Validation**: Validate inputs at the service boundary
4. **Logging**: Log important events and errors
5. **Constants**: Centralize magic strings and numbers
6. **Versioning**: Version your DTOs for backward compatibility

## Adding New Shared Code

1. Identify code used in multiple places
2. Create a new file in the appropriate directory
3. Export from the directory's `index.ts`
4. Update the shared `package.json` if needed
5. Document usage in this README

### Example: Adding a New Utility

```typescript
// shared/utils/crypto.ts
import crypto from 'crypto';

export function hashPassword(password: string): string {
  return crypto
    .createHash('sha256')
    .update(password)
    .digest('hex');
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

// Export from index
// shared/utils/index.ts
export * from './crypto';
```

Then use in services:

```typescript
import { hashPassword, verifyPassword } from '@shared/utils';

const hashedPassword = hashPassword(userPassword);
const isValid = verifyPassword(inputPassword, storedHash);
```

## Dependencies

```json
{
  "dependencies": {
    "zod": "^3.22.0",
    "typescript": "^5.9.0"
  }
}
```

## TypeScript Configuration

Shared code uses a base TypeScript config with proper path aliases:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@shared/*": ["./*"]
    }
  }
}
```

## Testing Shared Code

All shared utilities should be well-tested:

```bash
cd shared
pnpm test
```

Example test:

```typescript
// shared/utils/__tests__/validation.test.ts
import { isValidEmail } from '../validation';

describe('isValidEmail', () => {
  it('should validate correct emails', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
  });

  it('should reject invalid emails', () => {
    expect(isValidEmail('invalid')).toBe(false);
  });
});
```

## Troubleshooting

### Import Issues

If imports from shared don't work, ensure:
1. Path alias is configured in `tsconfig.json`
2. Package is listed in `pnpm-workspace.yaml`
3. Run `pnpm install` after adding new shared code

### Circular Dependencies

Avoid circular imports by:
1. Separating interfaces from implementations
2. Using index files for exports
3. Organizing by domain

---

For more information, see the [CoDev Unified Developer Workspace README](../README.md)
