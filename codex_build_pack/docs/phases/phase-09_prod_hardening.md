# Phase 09 — Production hardening (quotas, audit, cost controls, rate limits)

## Goal
Add robust safeguards: quotas, budgets, rate limits, audit visibility, retries/backoff, and operational endpoints.

## Codex instructions (do exactly these tasks)
1. Implement rate limiting using Redis (optional) or in-memory (dev) with interface for prod
2. Implement quotas/budgets enforcement integrated into policy engine
3. Add audit log viewer endpoints (admin only) + UI stub
4. Harden Temporal activity retries/timeouts
5. Add liveness/readiness endpoints and metrics stub
6. Add load test script

## Checklist (must be green in CI)
- [ ] Rate limiting middleware per tenant
- [ ] Per-project and per-tenant budgets enforced
- [ ] Audit log events emitted for critical actions
- [ ] Retry policies configured for external calls
- [ ] Operational endpoints: /metrics, /ready, /live
- [ ] Load test script (basic) included

## Verification commands
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.
