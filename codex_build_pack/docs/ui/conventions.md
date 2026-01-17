# UI Conventions (Notion-like)

## URL state rules
- All database pages store:
  - `search`
  - `sort` (e.g., `created_at:desc`)
  - `filters` (e.g., `status:READY,mode:GUIDED`)
  - `view` (table)
- Parsing must be strict and deterministic.

## Page layout rules
- Header: breadcrumbs + title + actions
- Properties: key/value grid (inline editable)
- Body: blocks (embedded databases and narrative)

## Drawer rules
- Run page drawer shows context:
  - citations
  - retrieved chunks
  - trace
  - approvals (if any)
- Drawer state is URL-driven when possible (e.g., `?drawer=citations`)

## Data fetching
- TanStack Query, with cache keys: [`tenantId`, `resourceType`, `id`]
- SSE updates invalidate relevant queries.

## Components (minimum)
- AppShell
- PageHeader
- PropertiesGrid
- DatabaseTableView
- RightDrawer
- CommandPalette


## Token rules
- Never hardcode hex colors in components.
- Use semantic classes:
  - `bg-background`, `bg-surface`, `text-foreground`, `text-muted-foreground`, `border-border`
- All hex codes live only in `docs/ui/design-system.md` and HSL tokens in `app/globals.css`.
