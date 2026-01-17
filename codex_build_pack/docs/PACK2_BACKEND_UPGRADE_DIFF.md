# Pack 2 backend upgrades applied to Pack 3 UI system

This repo keeps the **Pack 3 Notion-like UI** and applies the **Pack 2 production-grade backend architecture**.

## Exact Differences: Pack 2 vs Pack 3 Backend

| Aspect | Pack 3 (Old) | Pack 2 (Now) |
|---|---|---|
| Database | Single Postgres with all tables | Split: `app-db` (system-of-record) + `vector-db` (embeddings only) |
| Chunk text | Stored in `chunks.content` | Stored in GCS as `extracted.txt`; chunks store `start_byte`/`end_byte` |
| Artifact rules | Implicit—any key allowed | Explicit registry + runtime validation; unknown keys rejected |
| Retrieval policy | Not defined | Full spec: modes, budgets, thresholds, decision gate |
| Approval workflow | Mentioned but no code sample | Full Temporal signal pattern with `condition()` wait |
| Event schema | Basic type list | Full envelope with `seq`, `idempotencyKey`, `correlationId` |

## Where to look (files)
- Split DB env vars: `docs/ENV_VARS.md`
- Chunk storage: `docs/CHUNK_STORAGE.md`
- Artifact registry: `docs/ARTIFACT_REGISTRY.md`, `samples/monorepo/packages/contracts/src/artifactRegistry.ts`
- Retrieval policy: `docs/RETRIEVAL_POLICY.md`, `samples/monorepo/packages/contracts/src/retrievalPolicy.ts`
- Temporal approval workflow sample: `samples/monorepo/apps/workers/src/workflows.ts`
- Event envelope spec: `docs/RUN_EVENTS.md`

## Notes / potential gotchas (please verify)
1) **Embedding dimension (1536)**: If using Vertex embeddings (often 768), you must change `vector(1536)` to match your model or make it configurable.
2) **Byte ranges are bytes, not characters**: chunk boundaries must be computed on UTF‑8 bytes, and GCS reads must be careful about inclusive/exclusive end offsets.
3) **Event seq**: Use per-workflow local state for `seq` (not module-global) to avoid cross-run interference.
4) **Approval endpoint**: Ensure you fetch `runId`/`workflowId` from the DB update and then signal the correct workflow handle.

