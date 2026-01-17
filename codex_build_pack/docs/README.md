# AI-built Essay SaaS (GCP + Temporal + Cloud SQL pgvector)

This pack is designed to be handed to **Codex** (or any code agent) to generate a full repository and ship iteratively.

## What’s inside
- `docs/plans.md` — master plan and global conventions
- `docs/agents.md` — multi-agent operating model (agent prompts, handoffs, quality gates)
- `docs/phases/` — phase-by-phase build instructions (no human steps; all automated checks)
- `samples/` — code samples + scaffolds:
  - `samples/monorepo/` — TypeScript monorepo skeleton (API + Temporal workers + Next.js UI + shared types)
  - `samples/sql/` — starter schema + RLS + pgvector index
  - `samples/openapi/` — OpenAPI starter
  - `samples/terraform/` — GCP infra starter modules (Cloud Run + Cloud SQL + GCS + Secret Manager)

## Intended usage
1. Give Codex `docs/plans.md` + `docs/agents.md`
2. Run phases in order from `docs/phases/phase-00_...` onward
3. Use the sample code as reference patterns, not final production code

> Date: 2026-01-17


## UI (Notion-like)
- `docs/ui-plans.md`
- `ui-phase-plans.md`
- `docs/ui-phases/`


## UI design system

- `docs/ui/design-system.md`
- `docs/ui/css-architecture.md`
- `docs/ui/packages.md`
- `docs/ui/color-cheatsheet.md`

- `docs/ui/component-specs.md`
- `docs/ui/page-specs.md`
- `docs/ui/tokens.tokensstudio.json`
- `docs/ui/database-specs.json`
- `docs/ui/build-checklist.md`
- `docs/ui/install-snippets.md`

- `docs/ui/saved-views.md`
- `docs/ui/property-types.md`
- `docs/ui/blocks.md`

- `docs/ENV_VARS.md`
- `docs/ARTIFACT_REGISTRY.md`
- `docs/RETRIEVAL_POLICY.md`
- `docs/RUN_EVENTS.md`
- `docs/CHUNK_STORAGE.md`

- `docs/PACK2_BACKEND_UPGRADE_DIFF.md`
- `docs/LLM_PROMPTS_PACK2_BACKEND_UPGRADE.md`
- `docs/ui/retrieval-policy-ui.md`
