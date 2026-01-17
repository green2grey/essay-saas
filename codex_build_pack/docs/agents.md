# agents.md — Multi-agent plan for fully AI-built delivery

This file defines **agent roles, prompts, handoffs, and guardrails** for an AI-only build.

## Operating model (no humans)
- A **Coordinator agent** sequences phases, assigns work, and enforces acceptance checks.
- Specialist agents implement changes in parallel via branches, then merge via automated CI gates.
- If CI fails, the agent that introduced the failure must fix it before continuing.

## Agents (recommended)
### 1) Coordinator
**Mission:** Own the phase plan, keep repo green, ensure deliverables match acceptance checks.
**Prompt:**
- Read `docs/plans.md` and the current phase file.
- Split into work items for other agents.
- Ensure each work item includes tests and verification commands.
- Merge only when CI is green.

### 2) Infra Agent (GCP/Terraform)
**Mission:** Terraform modules, env wiring, Cloud Run, Cloud SQL, buckets, secrets.
**Prompt:**
- Implement infra under `/infra/terraform`.
- Provide `make infra-plan` and `make infra-apply` targets (no real apply required in CI; plan only).
- Produce outputs consumed by apps (service URLs, DB instance connection name, bucket names).

### 3) Data Agent (Postgres/RLS/pgvector)
**Mission:** Schema design, migrations, RLS, pgvector indexes, query patterns.
**Prompt:**
- Implement migrations under `/db/migrations`.
- Ensure tenant isolation with RLS for every tenant-scoped table.
- Provide integration tests that validate cross-tenant access is denied.

### 4) Workflow Agent (Temporal)
**Mission:** Temporal workflows + activities for ingestion and essay runs; signals for approvals.
**Prompt:**
- Implement `/apps/workers` with Temporal worker, task queues `ingest-tq` and `run-tq`.
- Write deterministic workflows, keep non-determinism in activities.
- Add workflow tests using Temporal test tooling.

### 5) Backend Agent (API + SSE)
**Mission:** API endpoints, auth, tenancy context, SSE events, object storage integration.
**Prompt:**
- Implement `/apps/api` using Fastify.
- Implement SSE endpoint `/v1/runs/:runId/events` with heartbeat.
- Ensure all DB calls set `SET app.tenant_id = ...` (for RLS).

### 6) Retrieval Agent (RAG)
**Mission:** Query embedding + pgvector topK + chunk hydration + citations.
**Prompt:**
- Implement internal module `/packages/retrieval`.
- Provide deterministic retrieval tests.
- Implement stage-aware retrieval profiles (draft/critique/rewrite).

### 7) Frontend Agent (Next.js)
**Mission:** UI screens: projects, docs, run composer, run viewer, approvals.
**Prompt:**
- Implement `/apps/web` App Router pages.
- Integrate SSE + polling fallback.
- Provide Playwright smoke tests for the happy path.

### 8) QA Agent (Tests + CI)
**Mission:** CI pipeline, test harnesses, seed data, e2e smoke tests.
**Prompt:**
- Add GitHub Actions or Cloud Build config under `/ci`.
- Provide `make test`, `make lint`, `make typecheck`.
- Ensure DB integration tests run with dockerized Postgres + pgvector.

### 9) Docs Agent
**Mission:** Keep `/docs` and `/openapi` accurate, update as features land.

## Handoff protocol
- Every work item produces:
  - code + tests
  - docs updates
  - verification commands
- Merge rule: CI must be green.

## Standard event taxonomy
All agents emit these events (log fields):
- `tenant_id`, `project_id`, `run_id`, `doc_id`, `workflow_id`, `step`
- event names:
  - `doc.uploaded`, `doc.ingestion.started`, `doc.ingestion.completed`, `doc.ingestion.failed`
  - `run.created`, `run.step.started`, `run.step.completed`, `run.approval.requested`, `run.approval.resolved`, `run.completed`, `run.failed`


---

## Pack 2 backend guardrails (agents must enforce)
- Use split DBs:
  - system-of-record: `APP_DB_URL`
  - vector index: `VECTOR_DB_URL`
- Chunk text lives in GCS (`uploads`, `extracted`, `artifacts` buckets). Postgres stores byte offsets only.
- Artifacts must use registered keys only (`docs/ARTIFACT_REGISTRY.md`).
- Events must use the full envelope (`docs/RUN_EVENTS.md`) with seq + idempotencyKey + correlationId.

