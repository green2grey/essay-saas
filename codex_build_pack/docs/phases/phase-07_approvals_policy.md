# Phase 07 — Approvals + policy engine + workflow pause/resume

## Goal
Implement a policy engine that triggers approvals for boundary-crossing actions, create approvals, pause workflow, resume via signal, and UI inbox to approve/deny.

## Codex instructions (do exactly these tasks)
1. Add approvals table migration and policies
2. Implement policy evaluation module and per-project settings
3. Wire workflow: when external search/cross-project requested, create approval and wait
4. Implement API endpoints for listing and resolving approvals
5. Build approvals UI
6. Add integration tests for pause/resume

## Checklist (must be green in CI)
- [ ] Tables: approvals with RLS
- [ ] Policy engine supports Strict/Guided/Autonomous-with-budgets
- [ ] Workflow pauses for approval and resumes via signal
- [ ] Approvals UI inbox + detail + approve/deny/approve-always
- [ ] Integration test: run pauses and resumes correctly

## Verification commands
- `make test`
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.


## Pack 2 Temporal requirement
- Workflow must block on approvals using Temporal signal + `condition()` wait (with long timeout, e.g. 30 days).
- API must resolve approval and signal the workflow handle.
