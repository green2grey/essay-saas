# UI Phase 09 — Advanced property types (multi-select, people, date, relation, rollup)

## Goal
Upgrade PropertiesGrid to support Notion-like property types and editors, with validation and optimistic updates.

## Codex instructions (do exactly these tasks)
1. Extend Property union + PropertyCell to support: multiselect, people, date, relation, rollup
2. Implement editors using Radix popover + cmdk-style search
3. Add minimal API endpoints for People picker (members list) and global search for relations
4. Update object pages to use these property types (tags, owners, relations, rollups)
5. Add Playwright tests: edit tags, assign owner, set date, pick relation, verify rollup read-only

## Checklist (must be green in CI)
- [ ] All five property types render and behave correctly
- [ ] Editors are keyboard navigable
- [ ] No hardcoded colors; uses tokens
- [ ] Playwright tests for property editing pass

## Verification commands
- `make test-e2e`
- `make ci`

## References
- `docs/ui/saved-views.md`
- `docs/ui/property-types.md`
- `docs/ui/blocks.md`
- `docs/ui/component-specs.md`
- `docs/ui/database-specs.json`
