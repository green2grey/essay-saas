# UI Phase 10 — Blocks engine for Project page (embed databases + editor + latest output)

## Goal
Implement a minimal block system so Project pages behave like Notion dashboards with embedded databases and run output blocks.

## Codex instructions (do exactly these tasks)
1. Add backend schema migration for page_blocks with RLS
2. Add API endpoints: get/put blocks + reset defaults
3. Implement PageBlocks renderer + block toolbar (move up/down, delete)
4. Implement block types: database embed, editor block, run_output block, divider, callout
5. Update Project page to render blocks; include '+ Add block' flow
6. Add Playwright tests: add block, reorder, delete, persists after reload

## Checklist (must be green in CI)
- [ ] Blocks persist and render deterministically
- [ ] Embedded database blocks reuse DatabaseTableView and saved views
- [ ] Latest run output block shows final artifact
- [ ] Reorder and delete persist
- [ ] Playwright block tests pass

## Verification commands
- `make test-e2e`
- `make ci`

## References
- `docs/ui/saved-views.md`
- `docs/ui/property-types.md`
- `docs/ui/blocks.md`
- `docs/ui/component-specs.md`
- `docs/ui/database-specs.json`
