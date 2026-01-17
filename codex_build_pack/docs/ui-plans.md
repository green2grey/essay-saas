# UI Plans — “Think Notion” product UI (Codex-ready)

This document defines a **Notion-like UI plan** for the Essay SaaS:
- Pages with **properties** at the top
- “Database” style **table views** for lists (Projects, Documents, Runs, Approvals)
- Embedded database blocks inside pages (e.g., Project page contains a “Documents table” and “Runs table”)
- Right-side contextual drawer for **citations / retrieved chunks / trace**
- Global **command palette** (Cmd/Ctrl+K)
- Keyboard-first navigation and stable URLs for views/filters

The plan is AI-executable: each UI phase has a checklist and verification commands in `docs/ui-phases/`.

---

## 1) UX principles (Notion-inspired)

### 1.1 Everything is a Page
Every primary object has a dedicated page route and a consistent chrome:
- Project Page: `/projects/:projectId`
- Document Page: `/documents/:docId`
- Run Page: `/runs/:runId`
- Approval Page: `/approvals/:approvalId`

Each page has:
- **Breadcrumbs**
- **Title**
- **Properties grid** (key/value, inline editable)
- **Body** (blocks / sections / embedded databases)

### 1.2 Database views everywhere
Lists are “databases”:
- Projects Database
- Documents Database
- Runs Database
- Approvals Database

Each database supports:
- Table view with columns
- Sorts
- Filters
- Search
- Saved views

**URLs encode the view state** (Notion-like):
- `?view=table&sort=created_at:desc&filter=status:READY&search=housing`

### 1.3 Right drawer = “context that never breaks flow”
Runs have deep context. The right drawer hosts:
- Citations (chunk list)
- Retrieved chunks (by step)
- Trace (redacted prompts/tool calls)
- Approvals panel (when pending)

Drawer is:
- collapsible
- step-aware (shows context for selected step/artifact)
- persistent per run page

### 1.4 Keyboard-first
- `Cmd/Ctrl+K`: command palette (search + actions)
- `g p`: Projects
- `g d`: Documents
- `g r`: Runs
- `g a`: Approvals
- `Esc`: close drawer/modals
- `Cmd/Ctrl+Enter`: start run

---

## 2) IA (information architecture)

### 2.1 App shell
- Left sidebar: workspace switcher, nav, saved views, create buttons
- Top bar: breadcrumbs, global search, user menu
- Main: current page (database or page view)
- Right drawer: context panel (optional)

### 2.2 Pages
- `/projects` → Projects database
- `/projects/:id` → Project page with embedded databases:
  - Documents (table)
  - Runs (table)
- `/documents` → Documents database (global) + project filter
- `/documents/:id` → Document page (ingestion timeline, chunk preview)
- `/runs` → Runs database
- `/runs/:id` → Run page (timeline + artifacts + diff + export + right drawer)
- `/approvals` → Approvals database
- `/approvals/:id` → Approval page (detail + approve/deny)

---

## 3) Component architecture (Codex target)

### 3.1 Layout primitives
- `AppShell`
- `SidebarNav`
- `Topbar`
- `RightDrawer`

### 3.2 Notion-like page primitives
- `PageHeader`
- `PropertiesGrid`
- `PropertyCell` (inline edit, type-aware)
- `PageBody` (blocks)

### 3.3 Database view primitives
- `DatabaseView`
- `ViewBar` (view switcher + filters + sorts)
- `TableView` (TanStack Table + virtualization)
- `SavedViewsMenu`

### 3.4 Run primitives
- `RunTimeline`
- `ArtifactTabs` (Draft/Critique/Final/Context/Trace)
- `MarkdownArtifact`
- `CritiqueRenderer` (structured JSON → UI)
- `DiffViewer`
- `CitationsPanel` (drawer)

### 3.5 Async + real-time primitives
- `useSSE(runId)`
- `useOptimisticPatch()`
- `ToastBus`

### 3.6 Command palette
- `CommandPalette` (cmdk)
- `CommandActions` registry (start run, create project, upload docs, jump to run)

---

## 4) Data fetching strategy
- Use **TanStack Query** for caching, retry, background refresh.
- Use **SSE** for run events, with polling fallback.
- Use `zod` for runtime validation of API responses (optional but recommended for AI-generated code).

---

## 5) Saved views (Notion-like)
Backend model (optional; can ship later):
- `views` table scoped to tenant + (optionally) project + database type.
- Stores: columns, sorts, filters, density, grouping settings.

UI can start Day‑1 with **URL-only view state**, then add persistence.

---

## 6) UI acceptance criteria (global)
Every UI phase must keep these:
- Pages render with skeleton loading states
- Empty states exist (no projects/docs/runs)
- All list pages support search input
- Run page updates live via SSE
- Error boundaries show actionable errors (not blank screens)
- Playwright smoke tests cover the happy path

---

## 7) Where UI phases live
- `docs/ui-phases/ui-phase-00_...md` through `ui-phase-07_...md`
- `ui-phase-plans.md` indexes them


---

## Styling references
- Design tokens and component rules: `docs/ui/design-system.md`
- CSS architecture: `docs/ui/css-architecture.md`
- Package list: `docs/ui/packages.md`
- Color cheat sheet: `docs/ui/color-cheatsheet.md`


---

## Additional detailed specs (new)
- Exact Tailwind classes by component: `docs/ui/component-specs.md`
- Page-by-page route and section specs: `docs/ui/page-specs.md`
- Machine-readable database table specs: `docs/ui/database-specs.json` (+ `docs/ui/database-specs.md`)
- Tokens export for Figma/Tokens Studio: `docs/ui/tokens.tokensstudio.json` (+ `docs/ui/tokens.md`)
- Install commands: `docs/ui/install-snippets.md`


---

## Notion-plus features (added)
- Saved views persistence + pinned sidebar: `docs/ui/saved-views.md` (+ UI Phase 08)
- Advanced property types: `docs/ui/property-types.md` (+ UI Phase 09)
- Blocks engine for Project page: `docs/ui/blocks.md` (+ UI Phase 10)

- Retrieval policy editor UI: `docs/ui/retrieval-policy-ui.md`
