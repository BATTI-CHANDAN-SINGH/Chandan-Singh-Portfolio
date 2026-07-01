# Quick Reference Guide

## 🎯 Finding What You Need

### Frontend Development
**Where**: `frontend/`
**Start Here**: `frontend/README.md`
**Main Files**:
- `src/app/` - Next.js pages and layout
- `src/components/` - React components
- `src/services/` - API calls
- `package.json` - Dependencies

**Common Tasks**:
```bash
cd frontend
pnpm dev              # Start dev server on :3000
pnpm build            # Build for production
pnpm lint             # Check code quality
```

### Backend Services
**Where**: `backend/`
**Start Here**: `backend/README.md`
**Services**:
- `gateway-service/` - API Gateway (:3001)
- `auth-service/` - Authentication (:3101)
- `chat-service/` - Real-time Chat (:3102)
- `project-service/` - Projects (:3103)
- `calendar-service/` - Calendar (:3104)
- `notification-service/` - Notifications (:3105)

**Common Tasks**:
```bash
cd backend/auth-service
pnpm dev              # Start service
pnpm test             # Run tests
turbo run dev --filter=./backend/*  # Start all
```

### AI/ML Services
**Where**: `ai-services/`
**Start Here**: `ai-services/README.md`
**Services**:
- `fastapi-server/` - Main Python API (:5000)
- `rag-service/` - Semantic search
- `agent-service/` - AI agents
- `analytics-service/` - Data analysis
- `llm/` - LLM integrations

**Common Tasks**:
```bash
cd ai-services/fastapi-server
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

### Database Setup
**Where**: `databases/`
**Start Here**: `databases/README.md`
**Types**:
- PostgreSQL: User & project data
- MongoDB: Chat & calendar
- Neo4j: Relationships
- Vector DB: Embeddings

**Common Tasks**:
```bash
# Using Docker Compose
docker-compose up postgres mongodb

# Or locally
psql -d auth_db
mongosh
```

### Integrations
**Where**: `integrations/`
**Start Here**: `integrations/README.md`
**Available**:
- GitHub API
- Google Calendar
- Microsoft Outlook
- Zoom
- Teams
- Slack
- Custom APIs

**Example**:
```typescript
import { SlackClient } from './slack/client';
const slack = new SlackClient(token);
await slack.postMessage({...});
```

### Shared Utilities
**Where**: `shared/`
**Start Here**: `shared/README.md`
**Contains**:
- `constants/` - Global constants
- `interfaces/` - Type definitions
- `dto/` - Data transfer objects
- `utils/` - Helper functions
- `validators/` - Input validation
- `logger/` - Logging

**Usage**:
```typescript
import { isValidEmail } from '@shared/utils/validation';
import { logger } from '@shared/logger';
```

### Infrastructure
**Where**: `infrastructure/`
**Start Here**: `infrastructure/README.md`
**Components**:
- `docker/` - Container images
- `kubernetes/` - K8s manifests
- `terraform/` - Cloud infrastructure
- `nginx/` - Web server config

**Common Tasks**:
```bash
docker-compose up -d          # Local stack
kubectl apply -f k8s/         # Deploy K8s
terraform apply               # Cloud infra
```

### Documentation
**Where**: `docs/`
**Start Here**: `docs/README.md`
**Sections**:
- `architecture/` - System design
- `api-docs/` - API reference
- `diagrams/` - Visual docs
- `user-guides/` - How-to guides

## 📚 Port Reference

| Service | Port | Purpose |
|---------|------|---------|
| Frontend | 3000 | Web application |
| API Gateway | 3001 | Main API entry |
| Auth Service | 3101 | Authentication |
| Chat Service | 3102 | Real-time chat |
| Project Service | 3103 | Project management |
| Calendar Service | 3104 | Calendar events |
| Notification Service | 3105 | Notifications |
| FastAPI Server | 5000 | AI/ML API |
| PostgreSQL | 5432 | SQL database |
| MongoDB | 27017 | Document DB |
| Neo4j | 7687 | Graph DB |
| Redis | 6379 | Cache |

## 🔑 Environment Variables

### Frontend
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3001
```

### Backend
```env
NODE_ENV=development
DATABASE_URL=postgresql://user:pass@localhost/db
MONGODB_URI=mongodb://localhost:27017
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
```

### AI Services
```env
OPENAI_API_KEY=sk-...
GEMINI_API_KEY=...
CLAUDE_API_KEY=sk-ant-...
```

### Integrations
```env
GITHUB_TOKEN=ghp_...
SLACK_BOT_TOKEN=xoxb-...
ZOOM_CLIENT_ID=...
```

## 🚀 Common Workflows

### Start Development Environment
```bash
# Terminal 1: Start databases
docker-compose up postgres mongodb redis

# Terminal 2: Start frontend
cd frontend && pnpm dev

# Terminal 3: Start backend services
turbo run dev --filter=./backend/*

# Terminal 4: Start AI services
cd ai-services/fastapi-server && uvicorn app.main:app --reload
```

### Deploy to Staging
```bash
# Build everything
pnpm build

# Build Docker images
docker-compose build

# Push to registry
docker push myregistry/codev/*

# Deploy to K8s
kubectl apply -f infrastructure/kubernetes/
```

### Deploy to Production
```bash
# Via Terraform
terraform plan
terraform apply

# Or via Kubernetes
kubectl apply -f infrastructure/kubernetes/ --namespace=production
```

### Add New Service
```bash
# Create directory
mkdir -p backend/new-service/src

# Initialize
cd backend/new-service
pnpm init

# Add to workspace
# - Update pnpm-workspace.yaml
# - Update turbo.json
# - Update root package.json

# Install
pnpm install
```

### Add New Shared Utility
```bash
# Create file in shared/utils/
nano shared/utils/myutil.ts

# Export from index
# shared/utils/index.ts
export * from './myutil'

# Use anywhere
import { myFunction } from '@shared/utils'
```

### Run Tests
```bash
# All tests
pnpm test

# Specific package
turbo run test --filter=frontend

# Watch mode
pnpm test -- --watch
```

### Format Code
```bash
# All files
pnpm format

# Specific directory
prettier --write frontend/src
```

### Check TypeScript
```bash
# All packages
pnpm check-types

# Specific package
turbo run check-types --filter=backend
```

## 🐛 Debugging

### View Logs
```bash
# Docker Compose
docker-compose logs -f service-name

# Kubernetes
kubectl logs deployment/frontend

# File logs (if configured)
tail -f logs/app.log
```

### Debug Service
```bash
# In TypeScript, add breakpoint
debugger;

# Run with inspector
node --inspect dist/app.js

# Or use Chrome DevTools
chrome://inspect
```

### Database Queries
```bash
# PostgreSQL
psql -d auth_db
SELECT * FROM users;

# MongoDB
mongosh
use chat-db
db.messages.find()

# Neo4j
neo4j-shell
MATCH (n) RETURN n LIMIT 10
```

## 📊 Monitoring & Health

### Service Health
```bash
# Frontend
curl http://localhost:3000

# Backend
curl http://localhost:3001/health

# AI Service
curl http://localhost:5000/health

# Database
psql -c "SELECT 1"
```

### Metrics
```bash
# View Prometheus metrics
curl http://localhost:9090/metrics

# View logs
docker-compose logs -f
```

## 🔄 Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes
git add .
git commit -m "feat: description"

# Push
git push origin feature/my-feature

# Create pull request
# Get reviews
# Merge to main

# Automatic CI/CD triggers
# Tests run
# Docker image built
# Deployed to staging
```

## 📖 Documentation Links

| Topic | Location |
|-------|----------|
| System Architecture | `docs/architecture/ARCHITECTURE.md` |
| API Reference | `docs/api-docs/` |
| Database Schema | `databases/README.md` |
| Deployment | `infrastructure/README.md` |
| Frontend Guide | `frontend/README.md` |
| Backend Guide | `backend/README.md` |
| AI Services | `ai-services/README.md` |
| Integrations | `integrations/README.md` |
| Troubleshooting | `docs/user-guides/TROUBLESHOOTING.md` |

## 💡 Tips & Tricks

1. **Use Turbo filters to speed up builds**
   ```bash
   turbo run build --filter=frontend
   ```

2. **Cache Docker layers**
   ```bash
   docker build --cache-from previous-image .
   ```

3. **Use environment-specific configs**
   ```
   .env.development
   .env.staging
   .env.production
   ```

4. **Create aliases for common commands**
   ```bash
   alias dev='pnpm dev'
   alias build='pnpm build'
   alias deploy='pnpm build && docker-compose up'
   ```

5. **Use VS Code extensions**
   - Thunder Client (API testing)
   - MongoDB (database management)
   - Kubernetes (cluster management)

## 🆘 Getting Help

1. **Check the README** in the relevant directory
2. **Search documentation** in `docs/`
3. **Check troubleshooting** in `docs/user-guides/TROUBLESHOOTING.md`
4. **Review service README** for specific issues
5. **Check GitHub issues** for known problems

## 📞 Quick Support

- **Frontend Issues** → Check `frontend/README.md`
- **Backend Issues** → Check `backend/README.md`
- **Database Issues** → Check `databases/README.md`
- **Deployment Issues** → Check `infrastructure/README.md`
- **Integration Issues** → Check `integrations/README.md`
- **General Issues** → Check main `README.md`

---

**Last Updated**: June 2026
**For Complete Info**: See `CoDev-Unified-Developer-Workspace/README.md`
