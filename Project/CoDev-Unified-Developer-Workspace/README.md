# CoDev Unified Developer Workspace

A comprehensive monorepo workspace containing frontend applications, backend microservices, AI services, databases, integrations, and infrastructure as code. This project uses **pnpm workspaces** and **Turbo** for efficient dependency management and task orchestration.

## Project Structure

```
CoDev-Unified-Developer-Workspace/
├── frontend/                         # Next.js Frontend Application
│   ├── public/
│   ├── src/
│   │   ├── app/                     # App Router (Next.js 13+)
│   │   ├── components/              # React Components
│   │   │   ├── common/              # Reusable components
│   │   │   ├── dashboard/           # Dashboard components
│   │   │   ├── chat/                # Chat feature components
│   │   │   ├── projects/            # Projects feature components
│   │   │   └── calendar/            # Calendar feature components
│   │   ├── pages/                   # Page-specific logic
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── services/                # API services
│   │   ├── store/                   # State management (Redux/Zustand)
│   │   ├── context/                 # React Context
│   │   ├── lib/                     # Utility libraries
│   │   ├── utils/                   # Helper functions
│   │   ├── styles/                  # Global styles
│   │   └── types/                   # TypeScript type definitions
│   └── package.json
│
├── backend/
│   ├── gateway-service/             # API Gateway (Express/Fastify)
│   │   ├── src/
│   │   │   ├── routes/              # Route definitions
│   │   │   ├── middleware/          # Custom middleware
│   │   │   ├── config/              # Configuration files
│   │   │   └── app.ts               # Main application file
│   │   └── package.json
│   │
│   ├── auth-service/                # Authentication & Authorization
│   │   ├── src/
│   │   │   ├── controllers/         # Route handlers
│   │   │   ├── services/            # Business logic
│   │   │   ├── models/              # Data models
│   │   │   ├── routes/              # API routes
│   │   │   ├── middleware/          # Auth middleware
│   │   │   └── app.ts
│   │   └── package.json
│   │
│   ├── chat-service/                # Real-time Chat Service
│   │   ├── src/
│   │   │   ├── socket/              # WebSocket handlers
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   ├── models/
│   │   │   └── routes/
│   │   └── package.json
│   │
│   ├── project-service/             # Project Management
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   └── app.ts
│   │   └── package.json
│   │
│   ├── calendar-service/            # Calendar Management
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   ├── models/
│   │   │   └── routes/
│   │   └── package.json
│   │
│   └── notification-service/        # Email, Push, SMS Notifications
│       ├── src/
│       │   ├── email/               # Email service
│       │   ├── push/                # Push notifications
│       │   ├── sms/                 # SMS service
│       │   └── app.ts
│       └── package.json
│
├── ai-services/
│   ├── fastapi-server/              # Main Python FastAPI Server
│   │   ├── app/
│   │   │   ├── api/                 # API endpoints
│   │   │   ├── core/                # Core configurations
│   │   │   ├── models/              # Pydantic models
│   │   │   └── main.py
│   │   ├── requirements.txt
│   │   └── Dockerfile
│   │
│   ├── rag-service/                 # Retrieval Augmented Generation
│   │   ├── embeddings/              # Embedding models
│   │   ├── vector_store/            # Vector database operations
│   │   ├── retrievers/              # Document retrievers
│   │   ├── chunking/                # Text chunking strategies
│   │   └── pipelines/               # RAG pipelines
│   │
│   ├── analytics-service/           # Analytics & Reporting
│   │   ├── reports/                 # Report generation
│   │   ├── dashboards/              # Dashboard logic
│   │   ├── prediction/              # Predictive analytics
│   │   └── models/                  # ML models
│   │
│   ├── agent-service/               # AI Agent Framework
│   │   ├── tools/                   # Agent tools
│   │   ├── workflows/               # Agent workflows
│   │   ├── memory/                  # Agent memory systems
│   │   ├── prompts/                 # System prompts
│   │   └── agents/                  # Agent implementations
│   │
│   └── llm/                         # LLM Integrations
│       ├── openai/                  # OpenAI integration
│       ├── gemini/                  # Google Gemini integration
│       └── claude/                  # Anthropic Claude integration
│
├── databases/
│   ├── mongodb/                     # NoSQL Database
│   │   ├── chat-db/                 # Chat messages
│   │   └── calendar-db/             # Calendar events
│   │
│   ├── postgres/                    # SQL Database
│   │   ├── project-db/              # Project data
│   │   ├── auth-db/                 # User authentication
│   │   └── migrations/              # Database migrations
│   │
│   ├── neo4j/                       # Graph Database
│   │   └── graph-data/              # Graph database schemas
│   │
│   └── vectordb/                    # Vector Databases
│       ├── chroma/                  # Chroma vector store
│       └── pinecone/                # Pinecone vector store
│
├── integrations/
│   ├── github/                      # GitHub API integration
│   ├── google-calendar/             # Google Calendar API
│   ├── outlook/                     # Microsoft Outlook integration
│   ├── zoom/                        # Zoom video integration
│   ├── teams/                       # Microsoft Teams integration
│   ├── slack/                       # Slack bot integration
│   └── workspace/                   # Custom workspace APIs
│
├── shared/                          # Shared Libraries & Utilities
│   ├── constants/                   # Global constants
│   ├── interfaces/                  # Shared interfaces
│   ├── dto/                         # Data Transfer Objects
│   ├── utils/                       # Utility functions
│   ├── logger/                      # Logging utilities
│   └── validators/                  # Validation schemas
│
├── infrastructure/
│   ├── docker/                      # Docker configurations
│   │   ├── frontend/                # Frontend Dockerfile
│   │   ├── backend/                 # Backend services Dockerfile
│   │   └── ai/                      # AI services Dockerfile
│   │
│   ├── kubernetes/                  # Kubernetes manifests
│   │   ├── frontend/                # Frontend K8s configs
│   │   ├── backend/                 # Backend K8s configs
│   │   ├── ai/                      # AI services K8s configs
│   │   └── databases/               # Database K8s configs
│   │
│   ├── terraform/                   # Infrastructure as Code
│   └── nginx/                       # Nginx configuration
│
├── docs/
│   ├── architecture/                # Architecture documentation
│   ├── api-docs/                    # API documentation
│   ├── diagrams/                    # System diagrams
│   └── user-guides/                 # User guides
│
├── .github/
│   └── workflows/                   # GitHub Actions workflows
│       ├── frontend.yml
│       ├── backend.yml
│       └── deploy.yml
│
├── docker-compose.yml               # Docker Compose configuration
├── package.json                     # Root package.json
├── pnpm-workspace.yaml              # pnpm workspace configuration
├── turbo.json                       # Turbo configuration
├── .npmrc                           # NPM configuration
├── .gitignore                       # Git ignore rules
├── README.md                        # This file
└── .env                            # Environment variables (not in Git)
```

## Technology Stack

### Frontend
- **Framework**: Next.js 16.2.0
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5.9.2
- **Styling**: CSS Modules / Tailwind CSS (optional)

### Backend
- **Runtime**: Node.js 18+
- **Package Manager**: pnpm 9.0.0
- **Task Orchestration**: Turbo
- **Frameworks**: Express.js / Fastify

### AI/ML Services
- **Framework**: FastAPI (Python)
- **LLMs**: OpenAI, Google Gemini, Anthropic Claude
- **Vector DB**: Chroma, Pinecone
- **Document Processing**: LangChain, LlamaIndex

### Databases
- **Relational**: PostgreSQL
- **NoSQL**: MongoDB
- **Graph**: Neo4j
- **Vector**: Chroma, Pinecone

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **IaC**: Terraform
- **Web Server**: Nginx

## Getting Started

### Prerequisites
- Node.js >= 18
- pnpm >= 9.0.0
- Docker & Docker Compose (for containerized services)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd unified-workspace
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Start development servers:
```bash
pnpm dev
```

## Available Scripts

```bash
# Development
pnpm dev              # Start all services in development mode

# Build
pnpm build            # Build all packages

# Production
pnpm start            # Start production builds

# Testing & Quality
pnpm test             # Run all tests
pnpm lint             # Run linter across all packages
pnpm format           # Format code with Prettier
pnpm check-types      # Check TypeScript types

# Turbo specific
turbo run build       # Build all packages
turbo run dev --filter=frontend  # Run specific package
```

## Project Organization

### By Feature
Each service is organized by its primary responsibility:
- **Authentication**: `backend/auth-service`
- **Chat**: `backend/chat-service` + `ai-services/agent-service`
- **Projects**: `backend/project-service`
- **Calendar**: `backend/calendar-service`
- **Notifications**: `backend/notification-service`

### By Layer
The architecture separates concerns into layers:
- **Presentation**: `frontend/*`
- **API Gateway**: `backend/gateway-service`
- **Business Logic**: `backend/*/services`
- **Data Models**: `backend/*/models`
- **AI/ML**: `ai-services/*`

### By Deployment
Infrastructure is organized by deployment target:
- **Docker**: Container images
- **Kubernetes**: Orchestration manifests
- **Terraform**: Cloud infrastructure

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make changes and commit: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit a pull request

## Development Workflow

### Adding a New Package

1. Create a new directory: `mkdir -p backend/new-service/src`
2. Initialize package.json: `pnpm init`
3. Add to `pnpm-workspace.yaml` and `turbo.json`
4. Run `pnpm install` to link workspace dependencies

### Running Specific Services

```bash
# Run only frontend
turbo run dev --filter=frontend

# Run frontend and its dependencies
turbo run dev --filter=frontend...

# Run all backend services
turbo run dev --filter=./backend/*
```

## Documentation

- [Architecture Guide](./docs/architecture/)
- [API Documentation](./docs/api-docs/)
- [System Diagrams](./docs/diagrams/)
- [User Guides](./docs/user-guides/)

## Environment Variables

Create a `.env` file in the root directory:

```env
# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001

# Backend Services
DATABASE_URL=postgresql://user:password@localhost:5432/db
MONGODB_URI=mongodb://localhost:27017
REDIS_URL=redis://localhost:6379

# AI Services
OPENAI_API_KEY=your_key
GEMINI_API_KEY=your_key
CLAUDE_API_KEY=your_key

# Integrations
GITHUB_TOKEN=your_token
SLACK_BOT_TOKEN=your_token
```

## Troubleshooting

### Dependency Issues
```bash
pnpm install --frozen-lockfile
pnpm store prune
```

### Build Failures
```bash
pnpm clean
pnpm install
pnpm build
```

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open an issue in the repository.

---

**Last Updated**: June 2026
