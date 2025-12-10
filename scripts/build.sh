#!/bin/bash

set -e

REGISTRY=${REGISTRY:-"your-registry"}
VERSION=${VERSION:-"latest"}

echo "Building backend image..."
docker build -t ${REGISTRY}/travel-planner-backend:${VERSION} ./backend

echo "Building frontend image..."
docker build -t ${REGISTRY}/travel-planner-frontend:${VERSION} ./frontend

echo "Pushing images..."
docker push ${REGISTRY}/travel-planner-backend:${VERSION}
docker push ${REGISTRY}/travel-planner-frontend:${VERSION}

echo "Build complete!"
