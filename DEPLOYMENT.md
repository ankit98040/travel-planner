# Deployment Guide

## Prerequisites

- Docker & Docker Compose
- Kubernetes cluster (EKS, GKE, AKS, or local with minikube)
- kubectl configured
- Helm 3.x (optional)
- Container registry access

## Local Development

### 1. Start with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Access:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3001 (admin/admin)

### 2. Manual Development Setup

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your settings
uvicorn app.main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your settings
npm run dev
```

## Production Deployment

### Option 1: Kubernetes with kubectl

**1. Build and push images:**
```bash
export REGISTRY=your-registry.com
export VERSION=1.0.0
./scripts/build.sh
```

**2. Update secrets:**
```bash
# Edit k8s/secrets.yaml with production values
kubectl apply -f k8s/secrets.yaml -n travel-planner
```

**3. Deploy:**
```bash
./scripts/deploy.sh
```

### Option 2: Helm Chart

```bash
# Install
helm install travel-planner ./helm/travel-planner \
  -n travel-planner \
  --create-namespace \
  --set backend.image.repository=your-registry/backend \
  --set frontend.image.repository=your-registry/frontend

# Upgrade
helm upgrade travel-planner ./helm/travel-planner -n travel-planner

# Uninstall
helm uninstall travel-planner -n travel-planner
```

## AWS Deployment (EKS)

### 1. Create EKS Cluster

```bash
eksctl create cluster \
  --name travel-planner \
  --region us-east-1 \
  --nodegroup-name standard-workers \
  --node-type t3.medium \
  --nodes 3 \
  --nodes-min 2 \
  --nodes-max 4
```

### 2. Install NGINX Ingress Controller

```bash
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.1/deploy/static/provider/aws/deploy.yaml
```

### 3. Install cert-manager (for TLS)

```bash
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.13.0/cert-manager.yaml
```

### 4. Deploy Application

```bash
# Push images to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

export REGISTRY=<account-id>.dkr.ecr.us-east-1.amazonaws.com
./scripts/build.sh

# Deploy
./scripts/deploy.sh
```

## Monitoring

### Prometheus Metrics

Access Prometheus at http://localhost:9090 (local) or via port-forward:
```bash
kubectl port-forward -n travel-planner svc/prometheus 9090:9090
```

### Grafana Dashboards

Access Grafana at http://localhost:3001 (local) or via port-forward:
```bash
kubectl port-forward -n travel-planner svc/grafana 3000:3000
```

Default credentials: admin/admin

## Scaling

### Horizontal Pod Autoscaling

```bash
kubectl autoscale deployment backend -n travel-planner \
  --cpu-percent=70 \
  --min=3 \
  --max=10
```

### Manual Scaling

```bash
kubectl scale deployment backend -n travel-planner --replicas=5
```

## Database Migrations

```bash
# Connect to backend pod
kubectl exec -it deployment/backend -n travel-planner -- /bin/bash

# Run migrations (if using Alembic)
alembic upgrade head
```

## Troubleshooting

### Check Pod Status
```bash
kubectl get pods -n travel-planner
kubectl describe pod <pod-name> -n travel-planner
kubectl logs <pod-name> -n travel-planner
```

### Check Services
```bash
kubectl get svc -n travel-planner
kubectl get ingress -n travel-planner
```

### Database Connection Issues
```bash
# Test database connectivity
kubectl exec -it deployment/backend -n travel-planner -- python -c "from app.db.session import engine; engine.connect()"
```

### Redis Connection Issues
```bash
# Test Redis connectivity
kubectl exec -it deployment/redis -n travel-planner -- redis-cli ping
```

## Security Considerations

1. **Secrets Management**: Use AWS Secrets Manager or HashiCorp Vault in production
2. **Network Policies**: Implement Kubernetes Network Policies
3. **RBAC**: Configure proper Role-Based Access Control
4. **TLS**: Enable TLS for all external endpoints
5. **Database**: Use managed database services (RDS) in production
6. **Container Scanning**: Scan images for vulnerabilities before deployment

## Backup and Recovery

### Database Backup
```bash
kubectl exec -it statefulset/postgres -n travel-planner -- \
  pg_dump -U postgres travel_planner > backup.sql
```

### Restore Database
```bash
kubectl exec -i statefulset/postgres -n travel-planner -- \
  psql -U postgres travel_planner < backup.sql
```

## CI/CD Integration

Example GitHub Actions workflow:

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build and Push
        run: ./scripts/build.sh
      - name: Deploy to K8s
        run: ./scripts/deploy.sh
```
