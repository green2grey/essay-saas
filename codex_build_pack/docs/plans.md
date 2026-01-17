# plans.md — Comprehensive AI-only Phase Plan (Codex-ready)

Stack:
- GCP (Cloud Run + Cloud Storage + Cloud SQL Postgres)
- Temporal (Temporal Cloud recommended)
- Cloud SQL + pgvector (escape hatch to Vertex AI Vector Search later)
- TypeScript monorepo (API + workers + web UI)

This plan is written for **AI agents**. It avoids “human review” steps and relies on **automated gates**.

---

## Global repo conventions

### Monorepo layout (target)
```
/apps
  /api        # Fastify REST + SSE
  /workers    # Temporal workers (ingest + run)
/apps/web     # Next.js UI
/packages
  /shared     # types, zod schemas, utilities
  /db         # db access + RLS helpers
  /retrieval  # pgvector retrieval + profiles
/db
  /migrations
/openapi
/infra
  /terraform
/docs
```

### Required automation commands
Provide these Make targets:
- `make bootstrap` (install deps)
- `make typecheck`
- `make lint`
- `make test` (unit + integration)
- `make test-e2e` (Playwright)
- `make db-up` / `make db-down` (local pgvector via docker)
- `make migrate` (apply migrations to local DB)
- `make dev` (run api + workers + web)
- `make ci` (runs all checks)

### Environment variables
- `.env.example` at repo root
- Use GCP Secret Manager in deployment
- No secrets in source

### Definition of Done per phase
- All acceptance checks in the phase checklist pass in CI.
- OpenAPI and docs updated.
- No broken builds between phases (always shippable).

---

## Phase map (Beginnings → End)

0. Foundation: repo scaffold + CI + local dev (pgvector docker)
1. Identity + tenancy + RLS base
2. Projects + Documents metadata + uploads (GCS)
3. Ingestion workflow (Temporal): extract → chunk → embed → index (pgvector)
4. Retrieval service: stage-aware topK + citations
5. Runs: Draft → Critique(JSON) → Rewrite → Publish artifacts
6. SSE event stream + run timeline UI
7. Approvals engine + pause/resume workflow via signals
8. Feedback loop + prompt versioning + regression harness
9. Production hardening: rate limits, quotas, audit, cost controls
10. Escape hatch: Vertex AI Vector Search adapter + dual-write + cutover flag

Each phase has a detailed file in `docs/phases/`.

---

## Codex execution recipe

For each phase:
1) Paste `docs/templates/codex_prompt_header.md`
2) Paste the phase file content (e.g. `docs/phases/phase-03_ingestion.md`)
3) Ask Codex to implement **exactly** the checklist items, then run:
   - `make ci`
4) If `make ci` fails, Codex must iterate until green.

---

## Quality gates (AI enforced)
- TypeScript strict mode enabled
- Runtime schema validation (zod) on all API inputs
- DB integration tests validate:
  - tenant isolation (RLS)
  - pgvector retrieval correctness
- Temporal workflow tests validate:
  - determinism
  - retry behaviors
  - approvals pause/resume
- UI smoke tests validate:
  - upload doc
  - start run
  - see draft/critique/final
  - approve external search request

---

## “Escape hatch” strategy (built in from day one)
- Introduce `VectorIndex` interface early.
- Implement `PgvectorIndex` now.
- Add `VertexVectorSearchIndex` later with the same contract.
- Store embeddings once (Cloud SQL) and dual-write to Vertex during migration.



---

## Pack 2 backend upgrades applied to this plan

### Split databases (required)
- **app-db** (system-of-record) — `APP_DB_URL`
- **vector-db** (replaceable index) — `VECTOR_DB_URL`

### Chunk text storage (required)
- Chunk **text is NOT stored in Postgres**
- Extracted normalized UTF-8 text stored in GCS
- Chunks reference `start_byte` / `end_byte` ranges into `extracted.txt`

### Artifact registry (required)
- Only keys in `docs/ARTIFACT_REGISTRY.md` are allowed
- Unknown keys must be rejected at runtime

### Retrieval policy (required)
- See `docs/RETRIEVAL_POLICY.md` and `packages/contracts/src/retrievalPolicy.ts`
- Decision gate determines whether to loop retrieve, request approval, or proceed with disclosure

### Run events envelope (required)
- See `docs/RUN_EVENTS.md` for the full envelope (seq, idempotencyKey, correlationId)
