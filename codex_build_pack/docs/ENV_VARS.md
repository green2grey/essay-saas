# Environment Variables

This project uses **two Postgres connection strings**:

- `APP_DB_URL` — system-of-record DB (tenancy, sources, chunks metadata, runs, events, artifacts, approvals)
- `VECTOR_DB_URL` — vector index DB (pgvector embeddings only)

Additional env vars (unchanged):
- `TEMPORAL_ADDRESS`
- `TEMPORAL_NAMESPACE`
- `TEMPORAL_TASK_QUEUE_RUN`
- `TEMPORAL_TASK_QUEUE_INGEST`
- `OBJECT_STORE` (local|gcs)
- `GCS_BUCKET_UPLOADS`
- `GCS_BUCKET_EXTRACTED`
- `GCS_BUCKET_ARTIFACTS`

## Invariants
- app-db is the system-of-record.
- vector-db is a **replaceable index**. It can be rebuilt from app-db + extracted text.

