# UI Phase 07 — UI polish (accessibility, responsiveness, performance)

## Goal
Harden UI: a11y, responsive layout, virtualization, loading/error boundaries, and performance budgets for large tables.

## Codex instructions (do exactly these tasks)
1. Add aria labels and focus management for palette/drawer/modals
2. Ensure tables virtualize properly for 10k rows (dev test)
3. Add error boundaries and friendly error pages
4. Add responsive behavior: sidebar collapses, drawer becomes bottom sheet on mobile
5. Add Lighthouse-style basic checks (optional) and bundle size report
6. Add docs: UI conventions and how to add a new database/page

## Checklist (must be green in CI)
- [ ] Keyboard navigation works for all critical flows
- [ ] Large tables render smoothly due to virtualization
- [ ] Responsive layout works (sidebar/drawer adapt)
- [ ] Error boundaries prevent blank screens
- [ ] Docs updated

## Verification commands
- `make ci`

## Notes
- Keep UI minimal but Notion-like in structure (Page + Properties + Database).
- Prefer URL-encoded view state first; persist saved views later.
