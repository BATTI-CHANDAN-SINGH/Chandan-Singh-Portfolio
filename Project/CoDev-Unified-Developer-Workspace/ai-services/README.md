# AI Services

This directory contains all AI and machine learning services, including LLM integrations, RAG systems, analytics, and intelligent agents.

## Services Overview

### 1. FastAPI Server (Main AI Server)
**Port**: 5000
**Purpose**: Central Python API server for AI operations, orchestrating all AI services

**Key Endpoints**:
- `POST /api/chat/completions` - Get LLM completions
- `POST /api/embeddings` - Generate embeddings
- `POST /api/rag/query` - Query RAG system
- `POST /api/analytics/report` - Generate analytics reports
- `POST /api/agents/execute` - Execute agent workflow

### 2. RAG Service (Retrieval Augmented Generation)
**Purpose**: Document processing, embedding generation, vector storage, and retrieval

**Components**:
- **Embeddings**: Convert documents to vectors using OpenAI, Gemini, or Hugging Face models
- **Vector Store**: Store and retrieve vectors from Chroma or Pinecone
- **Retrievers**: Different retrieval strategies (semantic, BM25, hybrid)
- **Chunking**: Intelligent text splitting for optimal embedding
- **Pipelines**: Complete RAG workflows combining all components

**Example Usage**:
```python
from rag_service.pipelines import RAGPipeline

rag = RAGPipeline()
results = rag.query("What is the project timeline?")
# Returns: [{"content": "...", "score": 0.95}, ...]
```

### 3. Analytics Service
**Purpose**: Data analysis, reporting, dashboards, and predictive analytics

**Components**:
- **Reports**: Generate PDF/HTML reports
- **Dashboards**: Data visualization logic
- **Prediction**: ML models for forecasting
- **Models**: Trained ML models for analytics

**Example Usage**:
```python
from analytics_service.prediction import ProjectPredictor

predictor = ProjectPredictor()
forecast = predictor.predict_completion_date(project_id)
# Returns: {"date": "2026-08-15", "confidence": 0.92}
```

### 4. Agent Service
**Purpose**: Autonomous AI agents that can plan, execute tasks, and reason about problems

**Components**:
- **Tools**: Available actions/tools for agents (send email, create task, etc.)
- **Workflows**: Multi-step workflows combining multiple actions
- **Memory**: Agent memory systems (short-term, long-term, episodic)
- **Prompts**: System prompts and prompt engineering
- **Agents**: Agent implementations (ReAct, AutoGPT-style, etc.)

**Example Usage**:
```python
from agent_service.agents import TaskAgent

agent = TaskAgent()
result = agent.execute("Create a project named 'Q3 Planning' with 3 tasks")
# Agent autonomously:
# 1. Plans the actions needed
# 2. Creates the project via backend API
# 3. Creates tasks
# 4. Reports back results
```

### 5. LLM Service
**Purpose**: Unified interface for multiple LLM providers

**Supported Providers**:
- **OpenAI**: GPT-4, GPT-3.5-turbo, embedding models
- **Gemini**: Google's Gemini models
- **Claude**: Anthropic's Claude models

**Example Usage**:
```python
from llm.openai import OpenAILLM
from llm.claude import ClaudeLLM

openai = OpenAILLM(api_key="sk-...")
response = openai.chat_completion(
    messages=[{"role": "user", "content": "Hello!"}],
    model="gpt-4"
)

claude = ClaudeLLM(api_key="sk-...")
response = claude.chat_completion(
    messages=[{"role": "user", "content": "Hello!"}],
    model="claude-3-opus"
)
```

## Directory Structure

```
ai-services/
├── fastapi-server/
│   ├── app/
│   │   ├── api/              # API endpoints
│   │   │   ├── chat.py
│   │   │   ├── embeddings.py
│   │   │   ├── rag.py
│   │   │   ├── analytics.py
│   │   │   └── agents.py
│   │   ├── core/             # Core configurations
│   │   │   ├── config.py
│   │   │   ├── logger.py
│   │   │   └── security.py
│   │   ├── models/           # Pydantic models
│   │   │   ├── chat.py
│   │   │   ├── request.py
│   │   │   └── response.py
│   │   └── main.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── rag-service/
│   ├── embeddings/           # Embedding models
│   │   ├── openai_embeddings.py
│   │   ├── gemini_embeddings.py
│   │   └── huggingface_embeddings.py
│   ├── vector_store/         # Vector DB operations
│   │   ├── chroma_store.py
│   │   └── pinecone_store.py
│   ├── retrievers/           # Retrieval strategies
│   │   ├── semantic_retriever.py
│   │   ├── bm25_retriever.py
│   │   └── hybrid_retriever.py
│   ├── chunking/             # Text chunking
│   │   ├── recursive_splitter.py
│   │   └── semantic_splitter.py
│   └── pipelines/            # RAG pipelines
│       ├── rag_pipeline.py
│       └── indexing_pipeline.py
│
├── analytics-service/
│   ├── reports/              # Report generation
│   ├── dashboards/           # Dashboard logic
│   ├── prediction/           # ML predictions
│   └── models/               # Trained models
│
├── agent-service/
│   ├── tools/                # Agent tools
│   │   ├── api_tools.py
│   │   ├── email_tools.py
│   │   ├── task_tools.py
│   │   └── calendar_tools.py
│   ├── workflows/            # Workflows
│   │   ├── task_workflow.py
│   │   ├── meeting_workflow.py
│   │   └── report_workflow.py
│   ├── memory/               # Memory systems
│   │   ├── short_term.py
│   │   ├── long_term.py
│   │   └── episodic.py
│   ├── prompts/              # System prompts
│   │   ├── base_prompt.py
│   │   ├── task_prompt.py
│   │   └── research_prompt.py
│   └── agents/               # Agent implementations
│       ├── react_agent.py
│       ├── autogpt_agent.py
│       └── task_agent.py
│
└── llm/
    ├── openai/               # OpenAI integration
    │   ├── client.py
    │   ├── models.py
    │   └── embeddings.py
    ├── gemini/               # Google Gemini
    │   ├── client.py
    │   └── models.py
    └── claude/               # Anthropic Claude
        ├── client.py
        └── models.py
```

## Getting Started

### Prerequisites

```bash
# Python 3.10+
python --version

# Install dependencies
pip install -r ai-services/fastapi-server/requirements.txt
```

### Environment Variables

```env
# FastAPI
FASTAPI_ENV=development
FASTAPI_DEBUG=true

# LLM Keys
OPENAI_API_KEY=sk-...
GEMINI_API_KEY=...
CLAUDE_API_KEY=sk-ant-...

# Vector DB
CHROMA_PATH=./chroma_db
PINECONE_API_KEY=...
PINECONE_ENVIRONMENT=...

# Backend Service
BACKEND_API_URL=http://localhost:3001
INTERNAL_SERVICE_TOKEN=...
```

### Running the Server

```bash
# Development
cd ai-services/fastapi-server
uvicorn app.main:app --reload --port 5000

# Production
gunicorn app.main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker
```

## API Examples

### Chat Completion

```bash
curl -X POST http://localhost:5000/api/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "What is our project timeline?"}
    ],
    "model": "gpt-4"
  }'
```

### RAG Query

```bash
curl -X POST http://localhost:5000/api/rag/query \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What are the project requirements?",
    "top_k": 5,
    "threshold": 0.7
  }'
```

### Execute Agent

```bash
curl -X POST http://localhost:5000/api/agents/execute \
  -H "Content-Type: application/json" \
  -d '{
    "task": "Create a new project called Q3 Planning",
    "agent_type": "task_agent"
  }'
```

## Technology Stack

- **Framework**: FastAPI with Pydantic
- **Async**: asyncio, aiohttp
- **LLMs**: LangChain, LlamaIndex
- **Embeddings**: OpenAI, Gemini, Hugging Face
- **Vector DB**: Chroma, Pinecone
- **Document Loading**: LangChain loaders
- **Monitoring**: Prometheus, OpenTelemetry

## Dependencies (requirements.txt)

```
fastapi==0.109.0
uvicorn==0.27.0
pydantic==2.5.0
python-dotenv==1.0.0
langchain==0.1.0
openai==1.3.0
google-generativeai==0.3.0
anthropic==0.7.0
pinecone-client==3.0.0
chromadb==0.4.0
numpy==1.24.0
pandas==2.0.0
scikit-learn==1.3.0
```

## Key Concepts

### RAG Pipeline

1. **Indexing**: Documents → Chunks → Embeddings → Vector Store
2. **Retrieval**: Query → Embedding → Semantic Search
3. **Generation**: Retrieved Documents → LLM → Response

### Agent Workflows

1. **Planning**: Break down task into steps
2. **Execution**: Execute each step using available tools
3. **Reflection**: Evaluate results and adjust
4. **Memory**: Store learnings for future reference

## Performance Optimization

1. **Batch Processing**: Process multiple documents at once
2. **Caching**: Cache embeddings and responses
3. **Async Operations**: Use async/await for I/O operations
4. **Vector DB Indexing**: Proper indexing for fast retrieval
5. **Model Quantization**: Use smaller models for faster inference

## Integration with Backend

AI services communicate with backend services:

```python
import httpx

async def create_task(title: str, project_id: str):
    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{BACKEND_API_URL}/api/projects/{project_id}/tasks",
            json={"title": title},
            headers={"Authorization": f"Bearer {SERVICE_TOKEN}"}
        )
        return response.json()
```

## Monitoring

### Health Check

```bash
curl http://localhost:5000/health
```

### Metrics

Prometheus metrics available at `http://localhost:5000/metrics`

### Logging

Structured logging to stdout and files in `logs/` directory

## Troubleshooting

### API Key Errors

```bash
# Verify environment variables
echo $OPENAI_API_KEY
echo $CLAUDE_API_KEY
```

### Vector DB Issues

```python
# Test Chroma connection
from chromadb import Client
client = Client()
client.heartbeat()  # Should return without error
```

### Slow Embeddings

- Use smaller models (e.g., text-embedding-3-small)
- Implement batch processing
- Cache results

## Contributing

1. Create a new branch for features
2. Write Python type hints for all functions
3. Add docstrings (Google style)
4. Include unit tests
5. Update requirements.txt

## Related Services

- **Backend API**: Gateway at `backend/gateway-service`
- **Vector DB**: Configuration in `databases/vectordb/`
- **Integrations**: External APIs at `integrations/`
- **Documentation**: See `docs/`

---

For more information, see the [CoDev Unified Developer Workspace README](../README.md)
