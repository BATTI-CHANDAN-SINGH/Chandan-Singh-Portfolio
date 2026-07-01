# Databases

This directory contains database schemas, migrations, and configurations for all data storage systems used in the unified workspace.

## Database Systems

### PostgreSQL (Primary RDBMS)
**Purpose**: Structured relational data - users, projects, tasks, authentication
**Default Port**: 5432

#### Databases

**1. auth-db** - Authentication and User Management
- Users table (id, email, password_hash, created_at)
- Sessions table (user_id, token, expires_at)
- Roles table (id, name, permissions)
- User roles junction table

**2. project-db** - Project Management
- Projects table (id, name, description, owner_id, created_at)
- Tasks table (id, project_id, title, status, assigned_to)
- Comments table (id, task_id, author_id, content)
- Attachments table (id, task_id, file_url)

**3. Migrations** - Database version control
- SQL migration files for schema changes
- Rollback scripts for backwards compatibility

### MongoDB (NoSQL)
**Purpose**: Flexible, document-based storage for semi-structured data
**Default Port**: 27017

#### Collections

**1. chat-db** - Chat and Messaging
```javascript
// Message document
{
  _id: ObjectId,
  roomId: string,
  userId: string,
  content: string,
  attachments: [],
  createdAt: Date,
  updatedAt: Date,
  reactions: { emoji: [userIds] }
}

// Room document
{
  _id: ObjectId,
  name: string,
  members: [userIds],
  createdAt: Date,
  lastMessage: Date
}
```

**2. calendar-db** - Calendar Events
```javascript
// Event document
{
  _id: ObjectId,
  userId: string,
  title: string,
  startTime: Date,
  endTime: Date,
  location: string,
  attendees: [emails],
  recurrence: {...},
  reminders: [...]
}
```

### Neo4j (Graph Database)
**Purpose**: Relationship data - social connections, organizational hierarchies
**Default Port**: 7687

**Example Queries**:
```cypher
// Find user collaborations
MATCH (u1:User)-[r:COLLABORATED_WITH]->(u2:User)
RETURN u1, r, u2

// Find project dependencies
MATCH (p1:Project)-[r:DEPENDS_ON]->(p2:Project)
RETURN p1, p2
```

### Vector Databases
**Purpose**: Store and search embeddings for RAG and semantic search

**1. Chroma** - Local/lightweight vector storage
- Stores document embeddings
- Supports similarity search
- Good for development

**2. Pinecone** - Cloud-hosted vector database
- Scalable embedding storage
- Fast semantic search
- Production-ready

## Directory Structure

```
databases/
├── mongodb/
│   ├── chat-db/
│   │   ├── collections/
│   │   │   ├── messages.schema.json
│   │   │   └── rooms.schema.json
│   │   ├── indexes.js
│   │   └── seed.js
│   │
│   └── calendar-db/
│       ├── collections/
│       │   └── events.schema.json
│       ├── indexes.js
│       └── seed.js
│
├── postgres/
│   ├── auth-db/
│   │   ├── schema.sql
│   │   └── seed.sql
│   │
│   ├── project-db/
│   │   ├── schema.sql
│   │   └── seed.sql
│   │
│   └── migrations/
│       ├── 001_init_schema.sql
│       ├── 002_add_timestamps.sql
│       └── 003_add_indexes.sql
│
├── neo4j/
│   └── graph-data/
│       ├── init.cypher
│       └── indexes.cypher
│
└── vectordb/
    ├── chroma/
    │   ├── config.json
    │   └── collections.json
    │
    └── pinecone/
        └── indexes.json
```

## Setup & Configuration

### PostgreSQL

**Installation**:
```bash
# Using Docker
docker run --name postgres -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres:15

# Or native installation
brew install postgresql@15
pg_ctl -D /usr/local/var/postgres start
```

**Connection String**:
```
postgresql://user:password@localhost:5432/database_name
```

**Creating Databases**:
```sql
-- In psql
createdb auth_db
createdb project_db

-- Or via SQL
CREATE DATABASE auth_db;
CREATE DATABASE project_db;
```

**Running Migrations**:
```bash
# Using migration tool
psql -d auth_db -f databases/postgres/migrations/001_init_schema.sql

# Or all migrations
for file in databases/postgres/migrations/*.sql; do
  psql -d auth_db -f "$file"
done
```

### MongoDB

**Installation**:
```bash
# Using Docker
docker run --name mongodb -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=password -p 27017:27017 -d mongo:6.0

# Or native installation
brew install mongodb-community
brew services start mongodb-community
```

**Connection String**:
```
mongodb://user:password@localhost:27017/database_name
```

**Creating Collections**:
```javascript
// In MongoDB shell
use chat-db
db.createCollection("messages", {
  validator: {
    $jsonSchema: { /* schema here */ }
  }
})

// Create indexes
db.messages.createIndex({ roomId: 1, createdAt: -1 })
```

### Neo4j

**Installation**:
```bash
# Using Docker
docker run --name neo4j -e NEO4J_AUTH=neo4j/password -p 7474:7474 -p 7687:7687 -d neo4j:5.0

# Access at http://localhost:7474
```

**Connection**:
```
neo4j://localhost:7687
bolt://localhost:7687
```

## Environment Variables

```env
# PostgreSQL
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
AUTH_DB=auth_db
PROJECT_DB=project_db
POSTGRES_SSL=false

# MongoDB
MONGODB_HOST=localhost
MONGODB_PORT=27017
MONGODB_USER=admin
MONGODB_PASSWORD=password
MONGODB_ATLAS_URI=mongodb+srv://...

# Neo4j
NEO4J_HOST=localhost
NEO4J_PORT=7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=password

# Vector DB
CHROMA_PATH=./chroma_db
PINECONE_API_KEY=...
PINECONE_INDEX=...
```

## Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  mongodb:
    image: mongo:6.0
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

  neo4j:
    image: neo4j:5.0
    environment:
      NEO4J_AUTH: neo4j/password
    ports:
      - "7474:7474"
      - "7687:7687"
    volumes:
      - neo4j_data:/data

volumes:
  postgres_data:
  mongodb_data:
  neo4j_data:
```

## Backup & Restore

### PostgreSQL

**Backup**:
```bash
pg_dump -h localhost -U postgres auth_db > backup.sql
```

**Restore**:
```bash
psql -h localhost -U postgres auth_db < backup.sql
```

### MongoDB

**Backup**:
```bash
mongodump --host localhost --port 27017 --db chat-db --out ./backups
```

**Restore**:
```bash
mongorestore --host localhost --port 27017 ./backups
```

## Performance Optimization

### Indexes

**PostgreSQL**:
```sql
-- Frequently queried columns
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_projects_owner ON projects(owner_id);
CREATE INDEX idx_tasks_project ON tasks(project_id);

-- Composite indexes
CREATE INDEX idx_tasks_project_status ON tasks(project_id, status);
```

**MongoDB**:
```javascript
db.messages.createIndex({ roomId: 1 })
db.messages.createIndex({ createdAt: -1 })
db.messages.createIndex({ userId: 1, createdAt: -1 })
```

### Query Optimization

**PostgreSQL**:
```sql
-- Use EXPLAIN to analyze queries
EXPLAIN ANALYZE
SELECT * FROM tasks WHERE project_id = 1 AND status = 'active';
```

**MongoDB**:
```javascript
// Use explain for query analysis
db.messages.find({ roomId: "123" }).explain("executionStats")
```

## Data Models

### User Entity (PostgreSQL)
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Project Entity (PostgreSQL)
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  owner_id UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Monitoring

### PostgreSQL
```sql
-- Check active connections
SELECT * FROM pg_stat_activity;

-- Check database size
SELECT datname, pg_size_pretty(pg_database.datlength) 
FROM pg_database;
```

### MongoDB
```javascript
// Check collection stats
db.messages.stats()

// Monitor operations
db.currentOp()
```

## Troubleshooting

### Connection Issues
```bash
# Test PostgreSQL
psql -h localhost -U postgres -c "SELECT 1"

# Test MongoDB
mongosh --host localhost --eval "db.adminCommand('ping')"
```

### Slow Queries
1. Analyze with EXPLAIN (PostgreSQL) or explain() (MongoDB)
2. Add missing indexes
3. Optimize query structure

### Disk Space
```bash
# PostgreSQL
SELECT pg_size_pretty(pg_database_size('database_name'));

# MongoDB
db.stats()
```

## Best Practices

1. **Backups**: Regular automated backups
2. **Indexing**: Only index frequently queried columns
3. **Normalization**: Normalize data in relational DBs
4. **Replication**: Set up replication for high availability
5. **Monitoring**: Monitor query performance and disk space
6. **Documentation**: Document schema changes

---

For more information, see the [CoDev Unified Developer Workspace README](../README.md)
