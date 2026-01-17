# UI Phase 05 — Approvals UX (Inbox + detail + in-context approvals)

## Goal
Implement Approvals database, Approval detail page, and in-context approvals inside Run right drawer with approve/deny actions and “approve always” control.

## Codex instructions (do exactly these tasks)
1. Build Approvals database table with status filter (Pending/Resolved)
2. Build Approval page: request details, proposed queries, cost estimate, approve/deny
3. Build Run drawer panel: shows pending approval and quick actions
4. Add toast notifications for approval resolved
5. Add Playwright: resolve an approval from inbox and see run resume

## Checklist (must be green in CI)
- [ ] Approvals inbox works and detail view renders payload
- [ ] Approve/deny flows update backend and UI
- [ ] Run drawer shows pending approval when run paused
- [ ] Playwright approval flow passes

## Verification commands
- `make test-e2e`
- `make ci`

## Notes
- Keep UI minimal but Notion-like in structure (Page + Properties + Database).
- Prefer URL-encoded view state first; persist saved views later.
