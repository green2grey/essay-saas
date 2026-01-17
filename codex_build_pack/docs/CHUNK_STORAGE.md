# Chunk Text Storage (Pack 2)

## Buckets
- Raw uploads stored in `uploads` bucket
- Extracted normalized UTF-8 text stored in `extracted` bucket as `{sourceVersionId}/extracted.txt`
- Run artifacts stored in `artifacts` bucket

## Chunk design
- Chunks do NOT store text in Postgres.
- App DB stores chunk metadata + byte ranges:
  - `start_byte`, `end_byte` referencing the extracted UTF-8 text object.
- Vector DB stores embeddings keyed by (tenant_id, project_id, chunk_id).

## Why
- Efficient retrieval (range reads only)
- Deduplication across embeddings rebuild
- Vector DB can be rebuilt/replaced without touching system-of-record
