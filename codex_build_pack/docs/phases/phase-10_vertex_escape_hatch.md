# Phase 10 — Vertex AI Vector Search escape hatch (adapter + dual-write)

## Goal
Introduce Vertex Vector Search adapter behind VectorIndex interface, dual-write from ingestion, backfill tool, and per-project vector backend flag.

## Codex instructions (do exactly these tasks)
1. Implement VertexVectorSearchIndex adapter (API client stub) with same query() contract
2. Add per-project setting vector_backend
3. Implement dual-write in ingestion workflow (pgvector + vertex) behind flag
4. Build backfill tool and shadow comparison tool
5. Add tests for adapter contract and settings
6. Update docs

## Checklist (must be green in CI)
- [ ] VectorIndex interface unchanged; Vertex adapter implements it
- [ ] Per-project flag selects backend
- [ ] Dual-write in ingestion workflow with feature flag
- [ ] Backfill tool to push existing embeddings to Vertex
- [ ] Shadow query mode compares pgvector vs Vertex results
- [ ] Docs for cutover procedure

## Verification commands
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.
