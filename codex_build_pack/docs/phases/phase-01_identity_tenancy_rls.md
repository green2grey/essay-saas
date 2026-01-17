# Phase 01 — Identity + tenancy + RLS base

## Goal
Implement workspace/tenant isolation end-to-end in app-db (system-of-record): auth, membership, RLS policies, and integration tests that prove cross-tenant access is impossible.

## Codex instructions (do exactly these tasks)
1. Add DB migrations for tenants/users/memberships and enable RLS
2. Add auth module (JWT) and middleware to derive tenant/workspace
3. Ensure DB connections set current_setting('app.tenant_id') for RLS
4. Create integration tests that attempt cross-tenant access and assert denial
5. Add audit_log table and helper to write audit events
6. Update OpenAPI and docs with auth model

## Checklist (must be green in CI)
- [ ] Tables: tenants, users, memberships with RLS
- [ ] API auth middleware establishes tenant_id context
- [ ] DB helper sets SET app.tenant_id for each request/connection
- [ ] Integration tests: cross-tenant read/write blocked
- [ ] Audit log table created and wired for key events
- [ ] OpenAPI updated for auth headers/claims

## Verification commands
- `make db-up`
- `make migrate`
- `make test`
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.


## Pack 2 notes
- All RLS policies and tenant isolation apply to **app-db** only.
- Vector DB is replaceable; tenant filtering is mandatory but RLS is optional (defense-in-depth recommended).
