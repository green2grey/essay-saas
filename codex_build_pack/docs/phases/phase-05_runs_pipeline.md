# Phase 05 — Runs pipeline (Draft→Critique→Rewrite→Publish)

## Goal
Implement the essay run workflow using Temporal: stage-aware retrieval + LLM steps + artifact storage + run/step records.

## Codex instructions (do exactly these tasks)
1. Add migrations for runs/run_steps/artifacts
2. Implement LLM provider interface (Vertex/OpenAI adapters stub + fake)
3. Implement EssayRunWorkflow with activities for retrieval+generation+critique+rewrite
4. Implement JSON schema validation for critique output
5. Implement API endpoints to create run and fetch status/artifacts
6. Add integration test that executes workflow with fake providers and asserts artifacts exist

## Checklist (must be green in CI)
- [ ] Tables: runs, run_steps, artifacts with RLS
- [ ] Temporal EssayRunWorkflow with steps Plan/Retrieve/Draft/Retrieve/Critique/Retrieve/Rewrite/Publish
- [ ] Critique produced as structured JSON validated against schema
- [ ] Artifacts stored in object storage and referenced in DB
- [ ] API: create run, get run, get artifacts
- [ ] Integration tests for full pipeline with fake LLM provider

## Verification commands
- `make test`
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.


## Pack 2 required additions in this phase
- Implement artifact key registry validation (`docs/ARTIFACT_REGISTRY.md`, `@essay/contracts`)
- Store `inputs/retrieval_policy` artifact at run start.
- Ensure all artifacts written by workflows use registered keys only.
- Retrieval loop must be governed by `RetrievalPolicy` decision gate (see `docs/RETRIEVAL_POLICY.md`).
