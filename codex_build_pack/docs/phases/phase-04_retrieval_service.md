# Phase 04 — Retrieval service (stage-aware RAG + citations)

## Goal
Build a retrieval module (vector-db → app-db → GCS range-read) that supports stage-aware retrieval profiles, metadata filtering, and produces citation objects for chunk provenance.

## Codex instructions (do exactly these tasks)
1. Create VectorIndex interface and PgvectorIndex implementation
2. Create retrieval profiles and configuration
3. Implement hydrate() and citation mapping
4. Add unit tests with deterministic vectors (seeded) and verify topK
5. Document public API of retrieval module

## Checklist (must be green in CI)
- [ ] packages/retrieval created with VectorIndex interface
- [ ] PgvectorIndex implements query() with tenant+project filters
- [ ] Retrieval profiles: DRAFT/CRITIQUE/REWRITE with tunables
- [ ] Citation model includes doc_id, version_id, page/section if present
- [ ] Unit tests for retrieval ranking and filtering

## Verification commands
- `make test`
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.


## Pack 2 retrieval pipeline
1) Query **vector-db** for nearest chunk_ids
2) Query **app-db** for chunk offsets + source_version_id
3) Query **app-db** source_versions for `extracted_object_key`
4) Range-read GCS extracted.txt by byte ranges to hydrate snippet text
5) Return citations referencing chunk_id + source_version_id + byte ranges
