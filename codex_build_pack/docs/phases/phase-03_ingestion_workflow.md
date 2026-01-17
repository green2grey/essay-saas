# Phase 03 — Ingestion workflow (Temporal): extract→chunk→embed→index (pgvector)

## Goal
Implement the full ingestion workflow: extract text, chunk, embed using embedding provider abstraction, index into pgvector, mark document version READY, stream progress events.

## Codex instructions (do exactly these tasks)
1. Add migrations: chunks + chunk_embeddings_v1 (vector(768)) + HNSW index
2. Implement ingestion workflow and activities (extract/chunk/embed/upsert)
3. Create embedding provider interface (Vertex adapter stub + local fake)
4. Wire API: on document upload finalize, start ingestion workflow
5. Update UI to show ingestion progress and READY status
6. Add integration test that ingests a sample text and verifies retrieval query returns results

## Checklist (must be green in CI)
- [ ] pgvector extension enabled and chunk_embeddings table created with HNSW index
- [ ] Tables: chunks, chunk_embeddings_v1 with tenant/project columns
- [ ] Temporal DocumentIngestionWorkflow implemented with activities for extract/chunk/embed/index
- [ ] API triggers ingestion workflow on upload completion
- [ ] UI shows ingestion status and chunk counts
- [ ] Integration tests seed a doc and verify chunks+embeddings stored

## Verification commands
- `make test`
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.


## Pack 2 changes required in this phase
- Do NOT store chunk text in Postgres.
- Ingestion must:
  1) extract → normalize UTF-8 → write `{sourceVersionId}/extracted.txt` to GCS extracted bucket
  2) compute chunks as byte ranges into the extracted text (`start_byte`, `end_byte`)
  3) store chunk metadata + byte offsets in app-db
  4) range-read GCS by byte offsets to compute embeddings
  5) write embeddings into vector-db (`chunk_embeddings`)
