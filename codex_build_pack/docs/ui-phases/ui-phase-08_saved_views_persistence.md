# UI Phase 08 — Saved Views (persistence + pinned sidebar views)

## Goal
Implement Notion-like saved views for all database pages, including persistence, default views, pinning, and URL override behavior.

## Codex instructions (do exactly these tasks)
1. Add backend schema migration for saved_views with RLS (tenant-scoped) and updated_at trigger
2. Add API endpoints: list/create/update/delete views; set-default
3. Implement frontend SavedViewsMenu and sidebar pinned views
4. Implement ViewState model with URL parse/serialize and viewId load+override behavior
5. Update database pages (/projects,/documents,/runs,/approvals) to use saved views
6. Add Playwright tests: create view, pin view, set default, reload retains selection

## Checklist (must be green in CI)
- [ ] Saved views persist in DB and are tenant-isolated
- [ ] Pinned views appear in sidebar and navigate correctly
- [ ] URL overrides saved view state deterministically
- [ ] Default view loads when no viewId specified
- [ ] Playwright saved view tests pass

## Verification commands
- `make test-e2e`
- `make ci`

## References
- `docs/ui/saved-views.md`
- `docs/ui/property-types.md`
- `docs/ui/blocks.md`
- `docs/ui/component-specs.md`
- `docs/ui/database-specs.json`
