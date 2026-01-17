# Phase 06 — SSE event stream + Run timeline UI

## Goal
Implement SSE streaming of run events and a run viewer UI with timeline, tabs (draft/critique/final), citations viewer, and diff view.

## Codex instructions (do exactly these tasks)
1. Implement server-side SSE route /v1/runs/:runId/events
2. Implement event persistence (run_events table) and polling->SSE bridge if needed
3. Update workflows/activities to emit events at step boundaries
4. Build Run Viewer UI with tabs and timeline
5. Add Playwright test for happy path
6. Update docs and OpenAPI

## Checklist (must be green in CI)
- [ ] SSE endpoint supports subscribe by runId with heartbeat
- [ ] Event store or pubsub bridge implemented (DB-backed ok day-1)
- [ ] UI run viewer consumes SSE and updates step states live
- [ ] Playwright smoke test: start run and see completion
- [ ] Docs updated for SSE

## Verification commands
- `make test-e2e`
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.


## Pack 2 requirement: event envelope
- All emitted events must conform to `docs/RUN_EVENTS.md`.
- `seq` must be monotonic per run.
- Writes must be idempotent using `idempotencyKey`.
