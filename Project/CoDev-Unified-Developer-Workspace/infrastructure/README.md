# Infrastructure

This directory contains all infrastructure-as-code, containerization, and deployment configurations for the unified workspace.

## Components

### 1. Docker
Container definitions for all services

**Frontend Dockerfile**:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

**Backend Service Dockerfile**:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build
EXPOSE 3001
CMD ["node", "dist/app.js"]
```

**AI Service Dockerfile**:
```dockerfile
FROM python:3.10-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0"]
```

### 2. Docker Compose
Orchestrate local development environment

```yaml
version: '3.8'

services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:3001
    depends_on:
      - gateway-service

  gateway-service:
    build: ./backend/gateway-service
    ports:
      - "3001:3001"
    depends_on:
      - auth-service
      - chat-service
      - postgres

  auth-service:
    build: ./backend/auth-service
    ports:
      - "3101:3101"
    environment:
      DATABASE_URL: postgresql://postgres:password@postgres:5432/auth_db
    depends_on:
      - postgres

  chat-service:
    build: ./backend/chat-service
    ports:
      - "3102:3102"
    depends_on:
      - mongodb

  ai-service:
    build: ./ai-services/fastapi-server
    ports:
      - "5000:5000"
    environment:
      OPENAI_API_KEY: ${OPENAI_API_KEY}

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
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:
  mongodb_data:
```

### 3. Kubernetes
Production-grade container orchestration

**Frontend Deployment**:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: frontend
  template:
    metadata:
      labels:
        app: frontend
    spec:
      containers:
      - name: frontend
        image: codev/frontend:1.0.0
        ports:
        - containerPort: 3000
        env:
        - name: NEXT_PUBLIC_API_URL
          value: "http://api.codev.local"
        livenessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 10
          periodSeconds: 5
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
```

**Service**:
```yaml
apiVersion: v1
kind: Service
metadata:
  name: frontend-service
spec:
  selector:
    app: frontend
  type: LoadBalancer
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
```

**Ingress**:
```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: main-ingress
  annotations:
    cert-manager.io/cluster-issuer: letsencrypt-prod
spec:
  ingressClassName: nginx
  tls:
  - hosts:
    - codev.local
    secretName: codev-tls
  rules:
  - host: codev.local
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: frontend-service
            port:
              number: 80
      - path: /api
        pathType: Prefix
        backend:
          service:
            name: gateway-service
            port:
              number: 3001
```

### 4. Terraform
Infrastructure-as-Code for cloud resources

```hcl
# main.tf
terraform {
  required_version = ">= 1.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# EKS Cluster
resource "aws_eks_cluster" "main" {
  name            = "codev-cluster"
  role_arn        = aws_iam_role.eks_role.arn
  version         = "1.27"

  vpc_config {
    subnet_ids = aws_subnet.private[*].id
  }
}

# RDS PostgreSQL
resource "aws_db_instance" "postgres" {
  identifier     = "codev-postgres"
  engine         = "postgres"
  engine_version = "15.0"
  instance_class = "db.t3.micro"
  
  allocated_storage = 20
  username          = "postgres"
  password          = random_password.db_password.result
  
  skip_final_snapshot = true
}

# RDS MongoDB (DocumentDB)
resource "aws_docdb_cluster" "mongodb" {
  cluster_identifier = "codev-mongodb"
  master_username    = "admin"
  master_password    = random_password.mongo_password.result
  
  skip_final_snapshot = true
}
```

### 5. Nginx
Web server and reverse proxy configuration

```nginx
# nginx/nginx.conf
upstream frontend {
  server frontend:3000;
}

upstream api_gateway {
  server gateway-service:3001;
}

upstream ai_service {
  server ai-service:5000;
}

server {
  listen 80;
  server_name localhost;

  # Frontend
  location / {
    proxy_pass http://frontend;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
  }

  # API Gateway
  location /api/ {
    proxy_pass http://api_gateway;
    proxy_set_header Host $host;
    proxy_http_version 1.1;
    proxy_set_header Connection "upgrade";
  }

  # AI Service
  location /ai/ {
    proxy_pass http://ai_service;
    proxy_set_header Host $host;
  }
}
```

## Getting Started

### Local Development with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes (reset data)
docker-compose down -v
```

### Building Docker Images

```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build frontend

# Build and tag for registry
docker build -t myregistry.azurecr.io/codev/frontend:1.0.0 ./frontend
docker push myregistry.azurecr.io/codev/frontend:1.0.0
```

### Kubernetes Deployment

```bash
# Create namespace
kubectl create namespace codev

# Apply all manifests
kubectl apply -f infrastructure/kubernetes/ -n codev

# Check deployments
kubectl get deployments -n codev

# Check pods
kubectl get pods -n codev

# View logs
kubectl logs -f deployment/frontend -n codev

# Port forward
kubectl port-forward svc/frontend-service 3000:80 -n codev
```

### Terraform Deployment

```bash
cd infrastructure/terraform

# Initialize
terraform init

# Plan
terraform plan -out=tfplan

# Apply
terraform apply tfplan

# Destroy
terraform destroy
```

## Environment-Specific Configurations

### Development
- Docker Compose local stack
- Local databases
- Hot reloading enabled
- Debug logging

### Staging
- Kubernetes on cloud
- Managed databases
- SSL certificates
- Staging API keys

### Production
- Multiple replicas
- Auto-scaling
- CDN for static assets
- Database replication
- Monitoring and alerting

## Monitoring & Logging

### Prometheus Metrics

```yaml
# Add to service containers
- containerPort: 9090
- name: metrics
```

```bash
# Query metrics
curl http://localhost:9090/api/v1/query?query=http_requests_total
```

### ELK Stack (Elasticsearch, Logstash, Kibana)

```yaml
# Add logging agent to containers
spec:
  containers:
  - name: app
    env:
    - name: ELASTICSEARCH_URL
      value: "http://elasticsearch:9200"
```

### AWS CloudWatch

```hcl
# Terraform
resource "aws_cloudwatch_log_group" "app" {
  name              = "/aws/ecs/codev"
  retention_in_days = 7
}
```

## Scaling

### Horizontal Pod Autoscaling (Kubernetes)

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: frontend-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: frontend
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

## Security

### Network Policy

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: deny-all
spec:
  podSelector: {}
  policyTypes:
  - Ingress
  - Egress
```

### RBAC

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-reader
rules:
- apiGroups: [""]
  resources: ["pods"]
  verbs: ["get", "list"]
```

## CI/CD Integration

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Build Docker images
      run: docker-compose build
    
    - name: Push to registry
      run: docker push myregistry.azurecr.io/codev/*
    
    - name: Deploy to Kubernetes
      run: kubectl apply -f infrastructure/kubernetes/
```

## Troubleshooting

### Container Issues
```bash
# Check logs
docker logs <container_id>

# Execute command in container
docker exec <container_id> /bin/sh

# Inspect container
docker inspect <container_id>
```

### Kubernetes Issues
```bash
# Check pod status
kubectl describe pod <pod_name>

# View recent events
kubectl get events -n codev

# Debug with shell
kubectl debug <pod_name> -it
```

### Network Issues
```bash
# Test connectivity
kubectl run -it --rm debug --image=nicolaka/netshoot -- bash

# DNS resolution
nslookup service-name.codev.svc.cluster.local
```

## Directory Structure

```
infrastructure/
├── docker/
│   ├── frontend/Dockerfile
│   ├── backend/Dockerfile
│   └── ai/Dockerfile
│
├── kubernetes/
│   ├── frontend/
│   │   ├── deployment.yaml
│   │   ├── service.yaml
│   │   └── ingress.yaml
│   ├── backend/
│   │   ├── gateway-deployment.yaml
│   │   ├── auth-deployment.yaml
│   │   └── services.yaml
│   ├── ai/
│   │   └── deployment.yaml
│   └── databases/
│       ├── postgres.yaml
│       ├── mongodb.yaml
│       └── redis.yaml
│
├── terraform/
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   ├── vpc.tf
│   ├── eks.tf
│   ├── rds.tf
│   └── terraform.tfvars
│
└── nginx/
    └── nginx.conf
```

---

For more information, see the [CoDev Unified Developer Workspace README](../README.md)
