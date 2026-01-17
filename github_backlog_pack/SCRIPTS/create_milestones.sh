#!/usr/bin/env bash
set -euo pipefail
: "${REPO:?Set REPO=owner/repo}"

gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P00" -f description="Repo scaffold + tooling (split DB local dev)" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P01" -f description="GCP Infra + CI/CD (Cloud Run + Cloud SQL + GCS + Secret Manager)" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P02" -f description="app-db schema + RLS + Auth + core APIs" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P03" -f description="Stores: GCS uploads/extracted/artifacts + EventStore + ArtifactStore" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P04" -f description="vector-db schema + VectorIndexPg (pgvector HNSW)" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P05" -f description="Ingestion workflow (Temporal): extract→write extracted→chunk offsets→embed→index" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P06" -f description="Retrieval service: vector-db→app-db→GCS range reads + citations" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P07" -f description="Run workflow: plan→retrieve loop (policy)→draft→critique→revise→finalize" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P08" -f description="Approvals + SSE events envelope + resume via signal" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P09" -f description="UI MVP (Notion): shell + databases + pages + run viewer + approvals + cmdk" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P10" -f description="UI Notion+ (saved views + advanced properties + blocks)" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P11" -f description="QA + observability + eval harness" >/dev/null 2>&1 || true
gh api -X POST -H "Accept: application/vnd.github+json" "/repos/${REPO}/milestones" -f title="P12" -f description="Vertex Vector Search escape hatch (adapter + dual-write + backfill)" >/dev/null 2>&1 || true

echo "Milestones created (or already existed)."
