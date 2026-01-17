# UI Phase 02 — Page model + PropertiesGrid (Notion-like object pages)

## Goal
Implement PageHeader and PropertiesGrid components and apply to Project/Document/Run/Approval pages with inline editing (PATCH).

## Codex instructions (do exactly these tasks)
1. Create PageHeader: breadcrumbs, title, status chips, action buttons
2. Create PropertiesGrid with type-aware PropertyCell (text, select, number, toggle, json)
3. Implement pages: /projects/:id, /documents/:id, /runs/:id, /approvals/:id
4. Implement inline property editing with optimistic update and error rollback
5. Embed databases inside Project page: Documents table + Runs table blocks (reusing DatabaseTableView)
6. Add unit tests for PropertiesGrid and URL routing

## Checklist (must be green in CI)
- [ ] All object pages share consistent layout (header + properties + body)
- [ ] Property edits call PATCH endpoint and update UI
- [ ] Project page embeds Documents and Runs databases
- [ ] Navigation breadcrumbs work
- [ ] Unit tests pass

## Verification commands
- `make test`
- `make ci`

## Notes
- Keep UI minimal but Notion-like in structure (Page + Properties + Database).
- Prefer URL-encoded view state first; persist saved views later.
