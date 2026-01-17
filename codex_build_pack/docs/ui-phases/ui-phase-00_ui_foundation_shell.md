# UI Phase 00 — UI foundation (Notion-like shell + design system)

## Goal
Create the Notion-like AppShell: Sidebar + Topbar + main content + optional RightDrawer. Add baseline design system, theming, and routing stubs.

## Codex instructions (do exactly these tasks)
1. Add TailwindCSS + a lightweight component kit (shadcn/ui recommended) and icons (lucide-react)
2. Implement AppShell layout (SidebarNav, Topbar, ContentOutlet, RightDrawer)
3. Add workspace switcher stub and user menu stub
4. Implement global keyboard shortcut handler stub (Cmd+K opens palette placeholder)
5. Add skeleton loading components + empty state components
6. Add Playwright smoke test: loads home, navigates to /projects

## Checklist (must be green in CI)
- [ ] AppShell renders on all authenticated routes
- [ ] Sidebar links exist: Projects, Documents, Runs, Approvals, Settings
- [ ] Topbar includes breadcrumbs placeholder + search button
- [ ] RightDrawer component exists and can open/close via state
- [ ] Global styles + theming wired
- [ ] Playwright smoke test passes

## Verification commands
- `make dev`
- `make test-e2e`
- `make ci`

## Notes
- Keep UI minimal but Notion-like in structure (Page + Properties + Database).
- Prefer URL-encoded view state first; persist saved views later.


## Styling requirements (must be implemented in this phase)
- Install packages listed in `docs/ui/packages.md` (at least styling + shadcn baseline).
- Create `app/globals.css` with CSS variables from `docs/ui/design-system.md`.
- Add `tailwind.config.ts` mapping semantic tokens to Tailwind colors.
- Add `components/ui/button.tsx`, `components/ui/input.tsx`, `components/ui/badge.tsx` using shadcn patterns.
- Use `Inter` font (Google Fonts or local) and set base typography to `text-sm`.
- Add density class support (`body.compact` / `body.comfortable`).



## Token requirement
- Use `docs/ui/tokens.tokensstudio.json` as the source-of-truth token set.
- Tailwind theme + globals.css must remain consistent with semantic tokens.

