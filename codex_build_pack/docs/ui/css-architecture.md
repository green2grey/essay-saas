# CSS / Styling Architecture (Codex-ready)

## Objective
Make styling deterministic and scalable for AI-generated UI:
- Use Tailwind for layout + spacing
- Use CSS variables for theming
- Use shadcn/ui (Radix-based) for accessible primitives
- Avoid large bespoke CSS files; keep custom CSS to tokens and a few utility classes

---

## 1) File layout (target)
- `apps/web/app/globals.css` — tokens + base styles
- `apps/web/tailwind.config.ts` — theme mapping to tokens
- `apps/web/lib/utils.ts` — `cn()` helper
- `apps/web/components/ui/*` — shadcn components (button, input, badge, tabs, dialog, etc.)

---

## 2) Theme switching
- Use `next-themes` to toggle `class="dark"` on `<html>`
- All tokens defined in `:root` and `.dark`

---

## 3) Token rules
- No hardcoded hex codes in components
- Components use Tailwind semantic classes:
  - `bg-background`, `bg-surface`, `text-foreground`, `text-muted-foreground`, `border-border`
- Only design-system doc and `globals.css` contain hex codes

---

## 4) Density modes (Notion-style)
Implement `density=comfortable|compact` as a class on `<body>`:
- comfortable: row height 44px, padding 12-14
- compact: row height 36-40px, padding 8-10

Use CSS variables:
- `--row-height`
- `--cell-padding-x`
- `--cell-padding-y`

---

## 5) Table virtualization
Use `@tanstack/react-virtual` for large tables:
- keep header sticky
- row height is a constant (density variable)
- avoid expensive cell renderers

---

## 6) Markdown + editor styling
- Markdown renderer should map headings/paragraphs to consistent classes
- TipTap should reuse same typography tokens
- Prefer `prose` (tailwind-typography) optionally, but ensure it doesn’t clash with Notion density

---

## 7) Anti-patterns (do not do)
- No inline style objects for final implementation (sample code can be inline, but Codex must migrate)
- No per-component custom CSS files unless absolutely necessary
- No duplicated hex colors in multiple components

