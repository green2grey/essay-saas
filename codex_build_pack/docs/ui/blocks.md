# Blocks System (Notion-like pages) — Project page as a “dashboard”

Notion feels powerful because pages are made of blocks. This system adds a minimal block engine for your SaaS pages.

Primary target: **Project Page** becomes a Notion-like dashboard:
- Embedded Documents database block
- Embedded Runs database block
- Style Guide editor block
- Latest Run Output block (“Latest final essay”)
- Optional: Metrics block (docs indexed, runs 7d)

Day‑1: blocks are **project-defined** and persisted per project.

---

## 1) Data model

### Table: `page_blocks`
```sql
CREATE TABLE page_blocks (
  tenant_id uuid NOT NULL,
  block_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_type text NOT NULL CHECK (page_type IN ('project')),
  page_id uuid NOT NULL, -- project_id
  ordinal int NOT NULL,
  type text NOT NULL CHECK (type IN ('database','editor','run_output','metrics','divider','callout')),
  config jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE page_blocks ENABLE ROW LEVEL SECURITY;
CREATE POLICY page_blocks_isolation ON page_blocks USING (tenant_id = app_tenant_id());
```

### Block config examples
#### Database embed
```json
{
  "databaseType": "documents",
  "viewId": "uuid-or-null",
  "filters": [{ "key": "status", "op": "eq", "value": "READY" }]
}
```

#### Editor block (style guide)
```json
{
  "title": "Style Guide",
  "storageKey": "projects/{projectId}/style-guide.md"
}
```

#### Run output block
```json
{
  "title": "Latest Final Output",
  "source": "latest_final",
  "showCitations": true
}
```

---

## 2) API endpoints
- `GET /v1/projects/:projectId/blocks`
- `PUT /v1/projects/:projectId/blocks` (full replace with optimistic concurrency)
- `POST /v1/projects/:projectId/blocks/default` (reset to defaults)

---

## 3) UI behavior

### Block rendering
- Project page renders blocks in order.
- Each block has:
  - hover toolbar (move up/down, delete)
  - block title (optional)
  - block body

### Block insertion
- “+ Add block” button at top and between blocks.
- Block types available:
  - Documents table
  - Runs table
  - Style guide editor
  - Latest run output
  - Callout
  - Divider

### Reordering
Day‑1:
- Move up/down buttons (deterministic, easy)
Later:
- drag and drop (dnd-kit)

---

## 4) Default Project blocks (recommended)
1. Documents database (default view “All docs”)
2. Runs database (default view “All runs”)
3. Style Guide editor (markdown)
4. Latest Final Output (most recent run where status=COMPLETE)

---

## 5) Acceptance tests (Playwright)
- Add a block and it persists after reload
- Reorder blocks and it persists
- Delete block and it disappears
- Database embed block shows filtered rows
- Latest run output block shows final content when available

