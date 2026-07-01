# Documentation

This directory contains all project documentation including architecture guides, API documentation, system diagrams, and user guides.

## Contents

### Architecture Documentation
**Location**: `architecture/`

Comprehensive guides on the system architecture and design decisions.

**Files**:
- `ARCHITECTURE.md` - High-level system architecture
- `MICROSERVICES.md` - Microservices design patterns
- `DATA_FLOW.md` - Data flow between services
- `DESIGN_DECISIONS.md` - Key architectural decisions

**Key Topics**:
1. **System Architecture**
   - Monorepo structure
   - Service boundaries
   - Communication patterns
   - Deployment architecture

2. **Technology Choices**
   - Why Next.js for frontend
   - Why microservices for backend
   - Why Python for AI services
   - Database selections

3. **Patterns & Practices**
   - Service-to-service communication
   - Authentication & authorization
   - Error handling
   - Logging & monitoring

### API Documentation
**Location**: `api-docs/`

Complete API reference documentation for all services.

**Files**:
- `GATEWAY_API.md` - Gateway service API
- `AUTH_API.md` - Authentication service
- `CHAT_API.md` - Chat service
- `PROJECTS_API.md` - Projects service
- `CALENDAR_API.md` - Calendar service
- `AI_SERVICE_API.md` - AI service
- `openapi.json` - OpenAPI 3.0 specification

**API Reference Example**:

```markdown
## Get User Profile
**Endpoint**: `GET /api/auth/profile`
**Authentication**: Required (Bearer token)
**Rate Limit**: 100 requests per minute

### Request Headers
```
Authorization: Bearer <token>
Accept: application/json
```

### Response
```json
{
  "id": "user-123",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "user",
  "createdAt": "2026-01-15T10:30:00Z"
}
```

### Error Responses
- 401 Unauthorized - Invalid or expired token
- 404 Not Found - User not found
- 500 Internal Server Error - Server error
```

### Diagrams
**Location**: `diagrams/`

Visual representations of the system.

**Files**:
- `SYSTEM_DIAGRAM.md` - Overall system architecture
- `DATA_MODELS.md` - Database schemas and relationships
- `DEPLOYMENT_DIAGRAM.md` - Kubernetes deployment
- `SEQUENCE_DIAGRAMS.md` - Key workflows
- `DEPLOYMENT.pdf` - Deployment architecture diagram

**Example Diagrams**:

```
System Architecture:

┌─────────────────────────────────────────────┐
│         Frontend (Next.js)                  │
│         Port: 3000                          │
└────────────────┬────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────┐
│      API Gateway (Express)                  │
│      Port: 3001                             │
└────┬──────┬─────────┬──────────┬────────────┘
     │      │         │          │
     ▼      ▼         ▼          ▼
┌────────┐ ┌─────┐ ┌────────┐ ┌──────────┐
│ Auth   │ │Chat │ │Projects│ │Calendar  │
│Service │ │Svc  │ │Service │ │Service   │
│:3101   │ │:3102│ │:3103   │ │:3104     │
└────────┘ └─────┘ └────────┘ └──────────┘
     │      │         │          │
     └──────┴─────────┴──────────┘
             │
             ▼
    ┌────────────────────┐
    │  Shared Services   │
    │  Databases         │
    │  Cache             │
    └────────────────────┘
```

### User Guides
**Location**: `user-guides/`

Step-by-step guides for end users and developers.

**Files**:
- `GETTING_STARTED.md` - Quick start guide
- `USER_MANUAL.md` - User features
- `ADMIN_GUIDE.md` - Administrator guide
- `DEVELOPER_GUIDE.md` - Developer setup
- `DEPLOYMENT_GUIDE.md` - Deployment instructions
- `TROUBLESHOOTING.md` - Common issues and solutions

**Example Guide**:

```markdown
# Getting Started

## Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Git

## Installation

1. Clone the repository
2. Install dependencies: `pnpm install`
3. Configure environment: `cp .env.example .env`
4. Start development: `pnpm dev`

## First Steps

### Create an Account
1. Navigate to http://localhost:3000
2. Click "Sign Up"
3. Enter your email and password
4. Verify your email

### Create Your First Project
1. Go to Projects
2. Click "New Project"
3. Enter project name and description
4. Click "Create"

### Invite Team Members
1. Open your project
2. Go to Settings → Team
3. Click "Invite Member"
4. Enter team member email
5. Select their role
6. Send invitation
```

## Documentation Structure

```
docs/
├── architecture/
│   ├── ARCHITECTURE.md
│   ├── MICROSERVICES.md
│   ├── DATA_FLOW.md
│   └── DESIGN_DECISIONS.md
│
├── api-docs/
│   ├── GATEWAY_API.md
│   ├── AUTH_API.md
│   ├── CHAT_API.md
│   ├── PROJECTS_API.md
│   ├── CALENDAR_API.md
│   ├── AI_SERVICE_API.md
│   └── openapi.json
│
├── diagrams/
│   ├── SYSTEM_DIAGRAM.md
│   ├── DATA_MODELS.md
│   ├── DEPLOYMENT_DIAGRAM.md
│   ├── SEQUENCE_DIAGRAMS.md
│   └── assets/
│       ├── architecture.png
│       ├── deployment.png
│       └── data-flow.png
│
├── user-guides/
│   ├── GETTING_STARTED.md
│   ├── USER_MANUAL.md
│   ├── ADMIN_GUIDE.md
│   ├── DEVELOPER_GUIDE.md
│   ├── DEPLOYMENT_GUIDE.md
│   └── TROUBLESHOOTING.md
│
└── README.md (this file)
```

## Documentation Standards

### Writing Guidelines
1. Use clear, concise language
2. Include code examples
3. Add table of contents for long documents
4. Use headings for organization
5. Add links to related documents

### Code Examples
Always include language specification:

```typescript
// Correct - language specified
const user = await getUser(id);
```

```
// Incorrect - no language
const user = await getUser(id);
```

### Formatting
- Use markdown for text formatting
- Use `code blocks` for code
- Use `**bold**` for emphasis
- Use `>` for quotes
- Use lists for steps

## API Documentation Template

```markdown
# API Endpoint

**Endpoint**: `METHOD /path/to/endpoint`
**Authentication**: Required/Optional
**Rate Limit**: Requests per minute

## Request

### Headers
```
Header-Name: value
```

### Query Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| param1    | string | Yes | Description |

### Body
```json
{
  "field": "value"
}
```

## Response

### Success (200)
```json
{
  "success": true,
  "data": {}
}
```

### Errors
- 400 Bad Request
- 401 Unauthorized
- 404 Not Found

## Example
```bash
curl -X POST /api/endpoint \
  -H "Authorization: Bearer TOKEN" \
  -d '{"field": "value"}'
```
```

## Tools & Generation

### Swagger/OpenAPI
Generated from service code:

```bash
# Generate OpenAPI documentation
npm run generate:openapi

# Serve documentation UI
npm run docs:serve
```

### Markdown
All documentation is version-controlled in this repository.

### Diagrams
Use [Mermaid](https://mermaid.js.org/) for diagrams:

```mermaid
graph TD
    A[Frontend] -->|HTTP| B[API Gateway]
    B -->|gRPC| C[Auth Service]
    B -->|HTTP| D[Chat Service]
    C -->|SQL| E[(PostgreSQL)]
    D -->|NoSQL| F[(MongoDB)]
```

## Documentation Maintenance

### Review Checklist
- [ ] Accurate and up-to-date
- [ ] Code examples work
- [ ] Links are valid
- [ ] Formatting is consistent
- [ ] Includes troubleshooting

### Update Workflow
1. Update documentation
2. Create pull request
3. Get review from team
4. Merge to main branch
5. Deploy to documentation site

## Building Documentation Site

```bash
# Using MkDocs (optional)
pip install mkdocs
mkdocs serve
```

## Related Resources

- [CoDev Unified Developer Workspace README](../README.md)
- [Backend Services](../backend/README.md)
- [Frontend](../frontend/README.md)
- [AI Services](../ai-services/README.md)
- [Infrastructure](../infrastructure/README.md)

---

**Last Updated**: June 2026
