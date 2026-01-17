# CODEX.md — One-command briefing for Codex

## Objective
Build a multi-tenant SaaS for essay generation with:
- Projects, documents, chunking + embeddings (pgvector)
- Runs: Draft → Critique → Rewrite → Final
- Approvals gate for external/cross-boundary actions
- Temporal durable workflows
- SSE updates to UI

## Start here
1) Read `docs/plans.md`
2) Read `docs/agents.md`
3) Execute phases in `docs/phases/phase-00_...` through `phase-10_...`

## Rules
- Always keep `make ci` green.
- Add tests with each feature.
- Update OpenAPI and docs alongside code.
- Implement `VectorIndex` interface early to preserve Vertex escape hatch.

## Deliverables
- A working repo matching the plan.


## Artifact Rules
- NEVER invent new artifact keys — use only those in `docs/ARTIFACT_REGISTRY.md`
- If you need a new key, add it to the registry FIRST
- Validation will reject unknown keys at runtime

## Split DB Rules
- Use `APP_DB_URL` for system-of-record writes/reads
- Use `VECTOR_DB_URL` only for vector index reads/writes
- Vector DB is replaceable: never treat it as source-of-truth

