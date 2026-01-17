# UI Phase 06 — Command palette + global search (Cmd+K)

## Goal
Implement a Notion-like command palette to jump to any page and trigger actions (new project, upload docs, new run).

## Codex instructions (do exactly these tasks)
1. Install cmdk (or equivalent) and implement CommandPalette component
2. Implement global search API integration (projects/docs/runs/approvals)
3. Register actions: New Project, Upload Document, New Run, Go to Approvals
4. Add keyboard shortcuts (Cmd+K, g p/g d/g r/g a)
5. Add Playwright: open palette and navigate to a run

## Checklist (must be green in CI)
- [ ] Cmd+K opens palette globally
- [ ] Search results show mixed entity types with icons and keyboard navigation
- [ ] Actions execute and route correctly
- [ ] Playwright command palette test passes

## Verification commands
- `make test-e2e`
- `make ci`

## Notes
- Keep UI minimal but Notion-like in structure (Page + Properties + Database).
- Prefer URL-encoded view state first; persist saved views later.
