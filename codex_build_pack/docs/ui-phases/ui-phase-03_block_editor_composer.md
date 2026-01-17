# UI Phase 03 — Block editor + run composer (Notion-like composition)

## Goal
Implement a block-capable editor for Run requests and Project Style Guide. Provide minimal blocks: paragraphs, headings, bullets, code, callouts. Persist as markdown or JSON blocks.

## Codex instructions (do exactly these tasks)
1. Choose editor: TipTap (recommended) or Plate; implement BlockEditor component
2. Support blocks: heading, paragraph, bullet list, numbered list, code block, quote/callout
3. Implement Run Composer as a page with blocks (request) + side panel constraints
4. Implement Project Style Guide page using same editor (persist to a document or settings)
5. Add import/export to markdown for artifacts
6. Add Playwright: create run from composer page

## Checklist (must be green in CI)
- [ ] BlockEditor works with keyboard shortcuts and basic formatting
- [ ] Run Composer saves request content and constraints
- [ ] Style Guide editable and saved
- [ ] Playwright: start run flow works end-to-end (with backend stub ok)

## Verification commands
- `make test-e2e`
- `make ci`

## Notes
- Keep UI minimal but Notion-like in structure (Page + Properties + Database).
- Prefer URL-encoded view state first; persist saved views later.
