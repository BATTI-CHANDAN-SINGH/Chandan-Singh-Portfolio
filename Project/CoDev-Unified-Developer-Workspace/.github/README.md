# GitHub Actions Workflows

This directory contains GitHub Actions CI/CD workflows for automated testing, building, and deployment.

## Workflows

### Frontend Workflow
**File**: `frontend.yml`
**Trigger**: Push to main, pull requests
**Steps**:
1. Checkout code
2. Setup Node.js 18
3. Install dependencies
4. Run linting
5. Run tests
6. Build application
7. Deploy to staging/production

### Backend Workflow
**File**: `backend.yml`
**Trigger**: Push to main, pull requests
**Steps**:
1. Checkout code
2. Setup Node.js 18
3. Install dependencies
4. Run linting
5. Run tests
6. Build application
7. Deploy services

### Deploy Workflow
**File**: `deploy.yml`
**Trigger**: On release
**Steps**:
1. Build Docker images
2. Push to registry
3. Update Kubernetes manifests
4. Deploy to production

## Configuration

Environment variables and secrets are configured in GitHub Settings:

- `DOCKER_REGISTRY_URL`
- `DOCKER_USERNAME`
- `DOCKER_PASSWORD`
- `KUBE_CONFIG`
- `SLACK_WEBHOOK`

## Monitoring

Workflow status:
- View in Actions tab
- Slack notifications on failures
- Email notifications for critical issues

---

For more information, see the [main README](../README.md)
