# UI Build Checklist (Notion-like)

This checklist is intended for Codex to self-verify before claiming UI is “done”.

## Visual + interaction checks
- [ ] Sidebar has hover + active state and looks calm (no loud colors)
- [ ] Topbar is subtle; global search button present
- [ ] Database tables feel Notion-like (dense, border-driven, no heavy zebra stripes)
- [ ] Properties grid inline edit works for at least text/number/select/toggle
- [ ] Right drawer opens/closes smoothly and does not shift layout
- [ ] Command palette opens with Cmd/Ctrl+K, supports keyboard navigation
- [ ] Editor matches markdown renderer typography and density

## Technical checks
- [ ] No hardcoded hex values in component code
- [ ] All colors come from semantic tokens (`bg-background`, etc.)
- [ ] Table virtualization used for large datasets
- [ ] Error boundaries exist for each major page
- [ ] Playwright tests cover: navigate databases, open object pages, open palette

## Accessibility checks
- [ ] Tab order is sane
- [ ] Focus ring visible
- [ ] ESC closes drawer/palette/dialog


## Notion-plus checks (new)
- [ ] Saved views can be created/renamed/pinned and persist
- [ ] Default view selection works and URL overrides are deterministic
- [ ] Properties support: multi-select, people, date, relation, rollup
- [ ] Project page blocks can be added/reordered/deleted and persist

- [ ] Project page can edit Retrieval Policy with validation (form + optional JSON mode)
