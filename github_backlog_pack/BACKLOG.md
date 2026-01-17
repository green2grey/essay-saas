# GitHub Issues Backlog (AI-first)

This backlog is optimized for **AI execution** (Codex) and **GitHub automation** (gh CLI).

## Milestones (create these first)
- **P00** — Repo scaffold + tooling (split DB local dev)
- **P01** — GCP Infra + CI/CD (Cloud Run + Cloud SQL + GCS + Secret Manager)
- **P02** — app-db schema + RLS + Auth + core APIs
- **P03** — Stores: GCS uploads/extracted/artifacts + EventStore + ArtifactStore
- **P04** — vector-db schema + VectorIndexPg (pgvector HNSW)
- **P05** — Ingestion workflow (Temporal): extract→write extracted→chunk offsets→embed→index
- **P06** — Retrieval service: vector-db→app-db→GCS range reads + citations
- **P07** — Run workflow: plan→retrieve loop (policy)→draft→critique→revise→finalize
- **P08** — Approvals + SSE events envelope + resume via signal
- **P09** — UI MVP (Notion): shell + databases + pages + run viewer + approvals + cmdk
- **P10** — UI Notion+ (saved views + advanced properties + blocks)
- **P11** — QA + observability + eval harness
- **P12** — Vertex Vector Search escape hatch (adapter + dual-write + backfill)

## Labels (create these first)
- **infra** — GCP infra / Terraform
- **ci** — CI/CD pipelines
- **db-app** — app-db schema and queries
- **db-vector** — vector-db schema and pgvector index
- **storage** — GCS/object store/artifacts
- **workflows** — Temporal workflows/activities
- **api** — REST/SSE API
- **retrieval** — RAG retrieval logic
- **ui** — Frontend UI
- **notion** — Notion-like UX
- **contracts** — Schemas/contracts
- **docs** — Documentation
- **qa** — Testing harness
- **security** — AuthZ/RLS/security
- **automation** — Scripts/automation
- **feature-flag** — Feature flags/rollout
- **observability** — Logs/metrics/traces

## Import artifacts
- `IMPORT/issues.csv` — canonical list for automated creation
- `ISSUES/` — per-issue markdown bodies (same content as CSV bodies)
- `SCRIPTS/` — gh CLI scripts to create labels, milestones, and issues

Generated: 2026-01-17
