# UI Phase 04 — Run viewer (timeline + artifacts + right drawer context, Notion-like)

## Goal
Build a Notion-like Run page: left timeline, main artifact canvas, right drawer for citations/context/trace, live-updating via SSE.

## Codex instructions (do exactly these tasks)
1. Implement RunTimeline component with step states and timestamps
2. Implement ArtifactTabs: Draft, Critique, Final, Context, Trace
3. Implement MarkdownArtifact renderer with citation highlighting hooks
4. Implement CritiqueRenderer from structured JSON to UI sections
5. Implement RightDrawer panels: Citations, Retrieved Chunks (by step), Trace (redacted), Approvals (if pending)
6. Implement useSSE hook to update timeline and artifact availability live
7. Add Diff viewer (minimal textual diff ok Day‑1)
8. Add Playwright: run page shows step progression and final appears

## Checklist (must be green in CI)
- [ ] Run timeline updates live via SSE
- [ ] Artifacts display correctly in tabs
- [ ] Right drawer opens and shows citations/chunks/trace
- [ ] Diff view works (even if minimal)
- [ ] Playwright run viewer test passes

## Verification commands
- `make test-e2e`
- `make ci`

## Notes
- Keep UI minimal but Notion-like in structure (Page + Properties + Database).
- Prefer URL-encoded view state first; persist saved views later.
