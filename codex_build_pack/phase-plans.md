# phase-plans.md — Index of phase plans

This file is an index; each phase has a full Codex-ready checklist.

## Phases

- `docs/phases/phase-00_foundation_scaffold.md` — Phase 00 — Foundation scaffold (monorepo + CI + local pgvector)
- `docs/phases/phase-01_identity_tenancy_rls.md` — Phase 01 — Identity + tenancy + RLS base
- `docs/phases/phase-02_projects_documents_upload.md` — Phase 02 — Projects + Documents + uploads (GCS abstraction)
- `docs/phases/phase-03_ingestion_workflow.md` — Phase 03 — Ingestion workflow (Temporal): extract→chunk→embed→index (pgvector)
- `docs/phases/phase-04_retrieval_service.md` — Phase 04 — Retrieval service (stage-aware RAG + citations)
- `docs/phases/phase-05_runs_pipeline.md` — Phase 05 — Runs pipeline (Draft→Critique→Rewrite→Publish)
- `docs/phases/phase-06_sse_ui_timeline.md` — Phase 06 — SSE event stream + Run timeline UI
- `docs/phases/phase-07_approvals_policy.md` — Phase 07 — Approvals + policy engine + workflow pause/resume
- `docs/phases/phase-08_feedback_regression.md` — Phase 08 — Feedback loop + prompt versioning + regression harness
- `docs/phases/phase-09_prod_hardening.md` — Phase 09 — Production hardening (quotas, audit, cost controls, rate limits)
- `docs/phases/phase-10_vertex_escape_hatch.md` — Phase 10 — Vertex AI Vector Search escape hatch (adapter + dual-write)


## Note
This pack includes Pack-2 backend upgrades: split DB, GCS chunk storage, artifact registry, retrieval policy, Temporal approval signal, and event envelope.
