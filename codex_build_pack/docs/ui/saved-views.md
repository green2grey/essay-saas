# Saved Views (Notion-like) — Persistence + Sharing

This document defines **Notion-like Saved Views** for database pages (Projects, Documents, Runs, Approvals).

A “Saved View” captures:
- visible columns + order + widths
- sort(s)
- filter(s)
- density (compact/comfortable)
- grouping (optional later)
- default drawer state (optional)
- optionally scoped to:
  - tenant (workspace-wide)
  - project (project-specific views)

Day‑1: implement **Table view** + saved views. (Board/calendar can come later.)

---

## 1) UX goals
- Users can create multiple named views per database (e.g., “Ready docs”, “My approvals”).
- Switching views updates URL and immediately changes filters/sorts.
- Views can be shared in the workspace and optionally pinned in sidebar.
- View state always remains URL-addressable (copy/paste link).

---

## 2) URL model (always supported)

Even with persistence, URL remains canonical:
- `/documents?viewId=view_123`
- `/documents?view=table&search=...&sort=...&filters=...`

Rules:
1. If `viewId` exists → load saved view state and apply.
2. URL query overrides saved view (so links can “tweak” a view).
3. If no `viewId` → treat URL as ephemeral view state.

---

## 3) Backend model

### Table: `saved_views`
Scope rules:
- If `project_id` is NULL: view is workspace-wide for that database.
- If `project_id` set: view is visible only within that project context.

Recommended schema:

```sql
CREATE TABLE saved_views (
  tenant_id uuid NOT NULL,
  view_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  database_type text NOT NULL CHECK (database_type IN ('projects','documents','runs','approvals')),
  project_id uuid NULL,
  name text NOT NULL,
  is_default boolean NOT NULL DEFAULT false,
  is_pinned boolean NOT NULL DEFAULT false,

  -- view state payload
  state jsonb NOT NULL,  -- { columns:[], sort:[], filters:[], search:"", density:"compact" }

  created_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- RLS by tenant
ALTER TABLE saved_views ENABLE ROW LEVEL SECURITY;
CREATE POLICY saved_views_isolation ON saved_views USING (tenant_id = app_tenant_id());
```

### State JSON contract
Example:
```json
{
  "type": "table",
  "density": "compact",
  "columns": [
    { "key": "filename", "visible": true, "width": 360 },
    { "key": "status", "visible": true, "width": 120 }
  ],
  "sort": [{ "key": "indexed_at", "dir": "desc" }],
  "filters": [{ "key": "status", "op": "eq", "value": "READY" }],
  "search": ""
}
```

---

## 4) API endpoints (v1)

- `GET /v1/views?databaseType=documents&projectId=...`
- `POST /v1/views` (create)
- `PATCH /v1/views/:viewId` (rename, pin, set default, update state)
- `DELETE /v1/views/:viewId`

Additionally:
- `POST /v1/views/:viewId/set-default`
  - sets this view to default for that database+scope and clears other defaults

---

## 5) UI components

### SavedViewsMenu
- Dropdown in database view bar:
  - current view name
  - list of saved views
  - “Create view”
  - “Duplicate view”
  - “Rename”
  - “Pin to sidebar”
  - “Set as default”
  - “Delete view”

### ViewBar
- Search input
- Filters button (popover)
- Sort menu
- Density toggle
- SavedViewsMenu

### Sidebar pinned views
- Under each database section show pinned views:
  - “Documents”
    - “All docs”
    - “Ready docs” (pinned)
    - “My docs” (pinned)

---

## 6) AI-friendly implementation approach
- Build a `ViewState` type and `parseUrlToState()` / `serializeStateToUrl()`.
- Build `SavedView` API client.
- Build `useSavedViews(databaseType, projectId?)`.
- Database pages are spec-driven from `docs/ui/database-specs.json`.

---

## 7) Acceptance tests (Playwright)
- Create view “Ready docs” → it appears in menu
- Pin view → it appears in sidebar
- Switch view → URL updates and table rows filter changes
- Set default view → reload page shows that view selected

