#!/usr/bin/env bash
set -euo pipefail
: "${REPO:?Set REPO=owner/repo}"

# label name, color (hex without #), description
create_label () {
  local name="$1"
  local color="$2"
  local desc="$3"
  gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/labels" \
    -f name="$name" -f color="$color" -f description="$desc" >/dev/null 2>&1 || true
}

create_label "infra" "1d4ed8" "GCP infra / Terraform"
create_label "ci" "0ea5e9" "CI/CD pipelines"
create_label "db-app" "10b981" "app-db schema and queries"
create_label "db-vector" "22c55e" "vector-db schema and pgvector index"
create_label "storage" "f59e0b" "GCS/object store/artifacts"
create_label "workflows" "a855f7" "Temporal workflows/activities"
create_label "api" "3b82f6" "REST/SSE API"
create_label "retrieval" "06b6d4" "RAG retrieval logic"
create_label "ui" "f472b6" "Frontend UI"
create_label "notion" "fb7185" "Notion-like UX"
create_label "contracts" "64748b" "Schemas/contracts"
create_label "docs" "94a3b8" "Documentation"
create_label "qa" "14b8a6" "Testing harness"
create_label "security" "ef4444" "AuthZ/RLS/security"
create_label "automation" "a3e635" "Scripts/automation"
create_label "feature-flag" "f97316" "Feature flags/rollout"
create_label "observability" "8b5cf6" "Logs/metrics/traces"

echo "Labels created (or already existed)."
