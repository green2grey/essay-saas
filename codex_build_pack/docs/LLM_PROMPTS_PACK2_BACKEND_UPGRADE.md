# LLM Prompts — Pack 2 backend upgrade (copy/paste)

Use this document to instruct an LLM (Codex) to apply the Pack 2 backend upgrades on top of the Pack 3 UI system.

> Source-of-truth requirements are in:
> - `docs/ENV_VARS.md`
> - `docs/CHUNK_STORAGE.md`
> - `docs/ARTIFACT_REGISTRY.md`
> - `docs/RETRIEVAL_POLICY.md`
> - `docs/RUN_EVENTS.md`

## Prompt 1 — Split database architecture (app-db + vector-db)
TASK: Refactor the database architecture to use split databases.

REQUIRED:
- Create `packages/db-app` (APP_DB_URL)
- Create `packages/db-vector` (VECTOR_DB_URL)
- app-db is system-of-record; vector-db is replaceable.

## Prompt 2 — GCS chunk storage with byte offsets
TASK: Store extracted doc text in GCS and store chunk byte offsets in app-db.

REQUIRED:
- Buckets: uploads, extracted, artifacts (Terraform sample in `samples/terraform/main.tf`)
- Add object keys to versions table (sample SQL in `samples/sql/011_source_versions_object_keys.sql`)
- Chunks store start_byte/end_byte (sample SQL in `samples/sql/031_chunks_appdb_offsets.sql`)

## Prompt 3 — Artifact registry with validation
TASK: Reject unknown artifact keys at runtime.

REQUIRED:
- Registry doc: `docs/ARTIFACT_REGISTRY.md`
- Validator: `samples/monorepo/packages/contracts/src/artifactRegistry.ts`
- Artifact writes must call `validateArtifactKey()`.

## Prompt 4 — Retrieval policy specification
TASK: Implement retrieval policy and decision gate.

REQUIRED:
- Spec: `docs/RETRIEVAL_POLICY.md`
- Zod: `samples/monorepo/packages/contracts/src/retrievalPolicy.ts`
- Store on projects: `retrieval_policy_json` (sample SQL: `samples/sql/012_projects_retrieval_policy.sql`)

## Prompt 5 — Temporal approval signal pattern
TASK: Block the workflow on approval signals.

REQUIRED:
- Workflow sample: `samples/monorepo/apps/workers/src/workflows.ts`
- Use signal + `condition()` with long timeout.

## Prompt 6 — Event envelope
TASK: Emit and persist run events using the full envelope.

REQUIRED:
- Spec: `docs/RUN_EVENTS.md`
- run_events table migration sample: `samples/monorepo/db/migrations/002_runs_events.sql`

