# UI Phase 01 — Database views (Notion-like tables for Projects/Docs/Runs/Approvals)

## Goal
Implement a reusable DatabaseTableView component (TanStack Table + virtualization) and use it for the four database pages with search/filter/sort URL state.

## Codex instructions (do exactly these tasks)
1. Install and configure @tanstack/react-table + @tanstack/react-virtual
2. Create DatabaseTableView with column definitions, row click navigation, and virtualization
3. Implement URL state parsing/serialization for: search, sort, filters, view
4. Build pages: /projects, /documents, /runs, /approvals as table databases
5. Add empty states and skeleton states for each database
6. Add Playwright tests: open each database page and verify table renders

## Checklist (must be green in CI)
- [ ] DatabaseTableView is reusable and typed
- [ ] Search updates URL query params and refetches data
- [ ] Sort state persists in URL
- [ ] Row click navigates to the object page route
- [ ] Playwright tests for 4 database pages pass

## Verification commands
- `make test-e2e`
- `make ci`

## Notes
- Keep UI minimal but Notion-like in structure (Page + Properties + Database).
- Prefer URL-encoded view state first; persist saved views later.


## Spec-driven build requirement
- Use `docs/ui/database-specs.json` as the source of truth for:
  - columns
  - default sort
  - route
  - primary keys
Codex must implement DatabaseTableView generation from the spec to ensure deterministic UI.

