# AI Travel Planner

Production-ready AI-powered travel planning application with microservices architecture.

## Architecture

- **Frontend**: React + TypeScript + Vite
- **Backend**: FastAPI + Python 3.11
- **Database**: PostgreSQL 15
- **Cache**: Redis 7
- **AI**: AWS Bedrock / OpenAI
- **Monitoring**: Prometheus + Grafana
- **Deployment**: Kubernetes + Helm

## Quick Start

```bash
# Local development with Docker Compose
docker-compose up -d

# Access services
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
# Grafana: http://localhost:3001
```

## Kubernetes Deployment

```bash
# Build and push images
./scripts/build.sh

# Deploy with Helm
helm install travel-planner ./helm/travel-planner -n travel-planner --create-namespace

# Access via ingress
kubectl get ingress -n travel-planner
```

## Features

- AI-powered itinerary generation
- Multi-destination planning
- Budget optimization
- Real-time availability checking
- User preferences learning
- Collaborative trip planning

## Development

```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload

# Frontend
cd frontend
npm install
npm run dev
```
