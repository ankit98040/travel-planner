#!/bin/bash

set -e

NAMESPACE=${NAMESPACE:-"travel-planner"}

echo "Creating namespace..."
kubectl create namespace ${NAMESPACE} --dry-run=client -o yaml | kubectl apply -f -

echo "Applying Kubernetes manifests..."
kubectl apply -f k8s/secrets.yaml -n ${NAMESPACE}
kubectl apply -f k8s/postgres-statefulset.yaml -n ${NAMESPACE}
kubectl apply -f k8s/redis-deployment.yaml -n ${NAMESPACE}
kubectl apply -f k8s/backend-deployment.yaml -n ${NAMESPACE}
kubectl apply -f k8s/frontend-deployment.yaml -n ${NAMESPACE}
kubectl apply -f k8s/ingress.yaml -n ${NAMESPACE}

echo "Waiting for deployments..."
kubectl rollout status deployment/backend -n ${NAMESPACE}
kubectl rollout status deployment/frontend -n ${NAMESPACE}

echo "Deployment complete!"
echo "Access the application at: http://$(kubectl get ingress -n ${NAMESPACE} -o jsonpath='{.items[0].spec.rules[0].host}')"
