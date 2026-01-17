# UI Design System (Notion-inspired) — Tokens, CSS, Components

This design system is optimized for:
- **Document-heavy** SaaS workflows (tables, lists, pages)
- A **Notion-like** feel: low chrome, subtle borders, calm typography, dense but readable
- **AI-generated code**: deterministic tokens, clear component specs, minimal custom CSS

> Implementation target: Next.js + Tailwind + shadcn/ui (Radix) + lucide icons.

---

## 1) Packages (frontend)

### Core
- `next`, `react`, `react-dom`
- `typescript`
- `tailwindcss`, `postcss`, `autoprefixer`
- `next-themes` (theme switching)
- `zod` (runtime validation, safe when UI is AI-built)

### UI primitives
- `shadcn/ui` (copy-in components using Radix primitives)
- `@radix-ui/react-dialog` (modals)
- `@radix-ui/react-dropdown-menu`
- `@radix-ui/react-popover`
- `@radix-ui/react-tooltip`
- `@radix-ui/react-tabs`
- `@radix-ui/react-switch`
- `@radix-ui/react-select`

### Data + tables
- `@tanstack/react-query`
- `@tanstack/react-table`
- `@tanstack/react-virtual`

### Command palette
- `cmdk` (Notion-like palette)

### Editor + markdown
- `@tiptap/react`, `@tiptap/starter-kit`
- `react-markdown`, `remark-gfm`
- `rehype-sanitize` (recommended for safety if rendering arbitrary content)

### Utilities
- `clsx`, `tailwind-merge` + `class-variance-authority` (variants)
- `date-fns` (timestamps)
- `lucide-react` (icons)

---

## 2) Typography

### Font families
- Primary: `Inter`, fallback `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial`
- Monospace: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New"`

### Sizes (Tailwind mapping)
- `text-xs` 12px / 16px
- `text-sm` 13px / 18px (Notion-like default)
- `text-base` 14px / 20px
- `text-lg` 16px / 24px
- `text-xl` 20px / 28px
- `text-2xl` 24px / 32px

### Weights
- Normal: 400
- Medium: 500 (labels)
- Semibold: 600 (headers)

### Notion-like heuristics
- default UI text should be `text-sm` (13px) with `leading-[18px]`
- page titles: 28px semibold
- tables: `text-sm`, muted header row

---

## 3) Color system (with explicit hex codes)

### Design goals
- Neutral first
- Subtle surfaces and borders
- Accent colors used for actions, links, and status indicators
- Accessible contrast for text

### Neutral palette
Use these as *base palette* (feel free to tweak):
- `N0`  `#FFFFFF` (white)
- `N25` `#FAFAF9` (paper)
- `N50` `#F5F5F4` (subtle surface)
- `N100` `#E7E5E4` (borders)
- `N200` `#D6D3D1`
- `N400` `#A8A29E` (muted text)
- `N600` `#57534E` (secondary text)
- `N800` `#292524` (primary text)
- `N900` `#1C1917` (heading)

### Accents (semantic)
- Blue  `#2563EB` (primary action / links)
- Green `#16A34A` (success)
- Amber `#F59E0B` (warning)
- Red   `#DC2626` (danger)
- Violet `#7C3AED` (secondary accent)

### Semantic tokens (CSS variables)
Use semantic tokens so you can swap palettes later without rewriting components.

**Light**
- `--background`: `#FFFFFF`
- `--surface`: `#FAFAF9`
- `--surface-2`: `#F5F5F4`
- `--foreground`: `#1C1917`
- `--muted-foreground`: `#57534E`
- `--border`: `#E7E5E4`
- `--ring`: `#2563EB`

- `--primary`: `#2563EB`
- `--primary-foreground`: `#FFFFFF`

- `--secondary`: `#F5F5F4`
- `--secondary-foreground`: `#1C1917`

- `--danger`: `#DC2626`
- `--danger-foreground`: `#FFFFFF`

- `--success`: `#16A34A`
- `--warning`: `#F59E0B`

**Dark**
- `--background`: `#0B0A09`
- `--surface`: `#121110`
- `--surface-2`: `#1C1917`
- `--foreground`: `#FAFAF9`
- `--muted-foreground`: `#A8A29E`
- `--border`: `#292524`
- `--ring`: `#60A5FA`

- `--primary`: `#60A5FA`
- `--primary-foreground`: `#0B0A09`

- `--secondary`: `#1C1917`
- `--secondary-foreground`: `#FAFAF9`

- `--danger`: `#F87171`
- `--danger-foreground`: `#0B0A09`

- `--success`: `#4ADE80`
- `--warning`: `#FBBF24`

### Status chips
- Default: border + muted
- Success: green text on green-tinted surface
- Warning: amber
- Error: red

---

## 4) Spacing, radius, shadows

### Spacing scale
Use a 4px grid:
- `1` = 4px
- `2` = 8px
- `3` = 12px
- `4` = 16px
- `5` = 20px
- `6` = 24px
- `8` = 32px

### Radii
- Small: 8px (inputs, buttons)
- Medium: 12px (cards)
- Large: 16px (drawers)

### Shadows (subtle)
Notion-like: minimal shadows, rely on borders.
- `shadow-sm`: `0 1px 2px rgba(0,0,0,.06)`
- `shadow-md`: `0 6px 20px rgba(0,0,0,.10)` (dialogs)

---

## 5) Tailwind configuration (recommended)

### Tailwind theme mapping
- Map semantic CSS variables into Tailwind’s color system:
  - `bg-background`, `text-foreground`, `border-border`, etc.
- Use `tailwind-merge` + `cva` for variants.

See sample files:
- `samples/monorepo/apps/web/tailwind.config.ts`
- `samples/monorepo/apps/web/app/globals.css`

---

## 6) Component specs (Notion-like)

### Buttons
- Default: subtle border, no heavy fill
- Primary: filled (blue), used sparingly
- Destructive: red fill or red outline

Variants:
- `default`, `secondary`, `ghost`, `outline`, `destructive`
Sizes:
- `sm` (28px height), `md` (32px), `lg` (40px)

### Inputs
- Height 32px, radius 8px
- Border `border-border`
- Focus ring `ring-ring/20` and `outline-none`

### Sidebar
- 260px width
- background `bg-surface`
- items have hover `bg-surface-2`
- active item gets left indicator bar

### Database tables
- Header row: `text-xs`, `text-muted-foreground`, sticky if needed
- Row height: 40px (dense)
- Hover: subtle surface highlight
- Selected row: `bg-secondary`

### Properties grid
- 2 columns: label (160px) + value (flex)
- Each property row has hover background for value area
- Inline editors: input/select/switch

### Run viewer
- Left: timeline list (steps)
- Center: artifact canvas (markdown)
- Right drawer: citations/chunks/trace/approval panel
- Drawer width: 420px

### Command palette
- Use cmdk; style like Notion:
  - rounded
  - subtle shadow
  - keyboard navigation highlight

---

## 7) Motion
Keep motion minimal:
- drawer slide: 150ms ease-out
- dialog fade: 120ms
- hover transitions: 100ms

---

## 8) Accessibility baseline
- Focus visible ring on all interactive elements
- ESC closes dialogs/drawer/palette
- Proper aria for tabs and dialogs (Radix helps)

