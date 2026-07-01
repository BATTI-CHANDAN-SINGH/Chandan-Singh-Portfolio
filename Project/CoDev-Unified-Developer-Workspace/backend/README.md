# Backend Microservices

This directory contains all backend microservices for the unified workspace. Each service is independently deployable and responsible for a specific domain.

## Services Overview

### 1. Gateway Service (API Gateway)
**Port**: 3001
**Purpose**: Central entry point for all API requests, routing, load balancing, and middleware

```typescript
// Routes all requests to appropriate services
GET  /api/auth/*      → auth-service
GET  /api/chat/*      → chat-service
GET  /api/projects/*  → project-service
GET  /api/calendar/*  → calendar-service
```

### 2. Auth Service
**Port**: 3101
**Purpose**: User authentication, authorization, JWT token management, and password management

**Key Endpoints**:
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh token
- `POST /auth/logout` - Logout
- `GET /auth/profile` - Get current user profile

### 3. Chat Service
**Port**: 3102
**Purpose**: Real-time messaging, room management, message history, WebSocket connections

**Key Endpoints**:
- `POST /chat/rooms` - Create chat room
- `GET /chat/rooms` - List rooms
- `WebSocket /chat/ws/:roomId` - Real-time messaging
- `GET /chat/messages/:roomId` - Get message history

### 4. Project Service
**Port**: 3103
**Purpose**: Project management, task tracking, and project collaboration

**Key Endpoints**:
- `POST /projects` - Create project
- `GET /projects` - List projects
- `PUT /projects/:id` - Update project
- `DELETE /projects/:id` - Delete project
- `POST /projects/:id/tasks` - Add task

### 5. Calendar Service
**Port**: 3104
**Purpose**: Event management, scheduling, calendar synchronization

**Key Endpoints**:
- `POST /calendar/events` - Create event
- `GET /calendar/events` - List events
- `PUT /calendar/events/:id` - Update event
- `DELETE /calendar/events/:id` - Delete event

### 6. Notification Service
**Port**: 3105
**Purpose**: Multi-channel notifications (email, push, SMS)

**Key Endpoints**:
- `POST /notifications/email` - Send email
- `POST /notifications/push` - Send push notification
- `POST /notifications/sms` - Send SMS

## Service Structure

Each service follows this structure:

```
service-name/
├── src/
│   ├── app.ts              # Express/Fastify app initialization
│   ├── controllers/        # Route handlers
│   ├── services/           # Business logic
│   ├── models/             # Database models
│   ├── routes/             # Route definitions
│   ├── middleware/         # Custom middleware
│   ├── types/              # TypeScript types
│   └── config/             # Configuration
├── package.json
├── tsconfig.json
└── README.md
```

## Technology Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js / Fastify
- **Language**: TypeScript
- **Database**: PostgreSQL (primary), MongoDB (secondary)
- **ORM**: TypeORM / Prisma
- **Authentication**: JWT (jsonwebtoken)
- **Real-time**: Socket.io, ws
- **Validation**: Zod, Joi

## Getting Started

### Run a Single Service

```bash
cd backend/auth-service
pnpm install
pnpm dev
```

### Run All Services

```bash
pnpm dev
# or
turbo run dev --filter=./backend/*
```

### Environment Variables

Create `.env` file in each service:

```env
NODE_ENV=development
PORT=3101
DATABASE_URL=postgresql://user:password@localhost:5432/auth_db
JWT_SECRET=your_secret_key
REDIS_URL=redis://localhost:6379
```

## API Documentation

Each service has its own API documentation. See `docs/api-docs/` for comprehensive OpenAPI/Swagger documentation.

### Example: Auth Service

```bash
# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'

# Get Profile (requires auth header)
curl -X GET http://localhost:3001/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Service Communication

Services communicate with each other via:

1. **HTTP/REST**: Synchronous inter-service calls
2. **Message Queue**: Asynchronous events (Redis, RabbitMQ)
3. **gRPC**: High-performance service-to-service communication

### Example: Chat Service calling User Service

```typescript
// chat-service/src/services/chatService.ts
import axios from 'axios';

const userServiceURL = process.env.USER_SERVICE_URL || 'http://localhost:3101';

export async function getUserInfo(userId: string) {
  const response = await axios.get(
    `${userServiceURL}/api/users/${userId}`,
    { headers: { 'Authorization': process.env.INTERNAL_SERVICE_TOKEN } }
  );
  return response.data;
}
```

## Database Connections

### PostgreSQL (Primary)

```env
DATABASE_URL=postgresql://user:password@localhost:5432/codev_db
```

Each service has its own schema or database for data isolation:
- `auth_db` - Auth service
- `projects_db` - Project service
- `calendar_db` - Calendar service

### MongoDB (Secondary)

```env
MONGODB_URI=mongodb://localhost:27017/codev
```

Used for flexible data structures:
- `chat_messages` - Chat history
- `activity_logs` - User activity logs

## Deployment

### Docker

Each service includes a Dockerfile:

```bash
docker build -t codev-auth-service:1.0.0 .
docker run -p 3101:3101 codev-auth-service:1.0.0
```

### Docker Compose

```bash
docker-compose up -d
# Starts all services with dependencies
```

### Kubernetes

Kubernetes manifests are in `infrastructure/kubernetes/backend/`

```bash
kubectl apply -f infrastructure/kubernetes/backend/
```

## Testing

Each service includes unit and integration tests:

```bash
pnpm test              # Run tests
pnpm test:watch       # Watch mode
pnpm test:coverage    # Coverage report
```

## Monitoring & Logging

- **Logs**: Winston (structured logging)
- **Metrics**: Prometheus
- **Tracing**: OpenTelemetry
- **Health Check**: `GET /health`

```bash
# Check service health
curl http://localhost:3101/health
```

## Security

- **Authentication**: JWT tokens
- **Authorization**: Role-based access control (RBAC)
- **Encryption**: HTTPS/TLS
- **Rate Limiting**: Token bucket algorithm
- **CORS**: Configured per service
- **Input Validation**: Zod/Joi schemas

## Performance Optimization

1. **Caching**: Redis for frequently accessed data
2. **Database Indexing**: Proper indexes on frequently queried fields
3. **Connection Pooling**: HikariCP for connection management
4. **Compression**: gzip response compression
5. **Load Balancing**: Distributed across multiple instances

## Troubleshooting

### Service Won't Start
```bash
# Check port availability
netstat -ano | findstr :3101

# Check environment variables
echo $DATABASE_URL
```

### Database Connection Failed
```bash
# Test PostgreSQL connection
psql postgresql://user:password@localhost:5432/db

# Check connection string format
# postgresql://[user]:[password]@[host]:[port]/[database]
```

### Service Communication Issues
```bash
# Test inter-service connectivity
curl http://auth-service:3101/health
```

## Contributing

1. Follow the service structure
2. Write TypeScript for all code
3. Add proper error handling and logging
4. Include unit tests for business logic
5. Update README when adding new endpoints

## Related Documentation

- [API Documentation](../docs/api-docs/)
- [Architecture Guide](../docs/architecture/)
- [Database Schema](../databases/)
- [Integration Guides](../integrations/)

---

For more information, see the [CoDev Unified Developer Workspace README](../README.md)
