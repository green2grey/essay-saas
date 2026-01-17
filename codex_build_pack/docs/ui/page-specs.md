# Page Specs (Notion-like) — Routes, sections, data, actions

Each major object is a **Page** with:
- Header (title + actions)
- Properties grid (inline editable)
- Body blocks (embedded databases or content)

---

## /projects (Projects Database)
### Columns
- Name
- Docs count
- Runs count
- Approval mode
- Updated
### Actions
- New Project
- Search, sort, filter by mode
### Row click
- opens `/projects/:projectId`

---

## /projects/:projectId (Project Page)
### Properties
- Name (text)
- Autonomy mode (select: STRICT/GUIDED/AUTO)
- Run budget cap (number)
- Max chunks/step (number)
- Retrieval policy (JSON editor or dedicated panel; stored in `projects.retrieval_policy_json`)
- External search (select: OFF/ASK/AUTO)
- Domain allowlist (text array editor)
### Body blocks
- Documents database (filtered by project)
- Runs database (filtered by project)
- Style Guide block (TipTap editor stored as markdown/doc)
### Actions
- Upload docs
- New run
- Settings shortcut

---

## /documents (Documents Database)
### Columns
- Filename
- Project
- Status (READY/PROCESSING/FAILED)
- Chunks
- Indexed at
### Row click
- `/documents/:docId`

---

## /documents/:docId (Document Page)
### Properties
- Filename
- MIME type
- Project
- Latest status
- Latest version
### Body
- Ingestion timeline (extract→chunk→embed→index)
- Chunk preview panel (top chunks or sampled)
- Reindex button
### Actions
- Toggle include_in_retrieval
- View ingestion logs

---

## /runs (Runs Database)
### Columns
- Title
- Project
- Status
- Mode
- Cost
- Created
### Row click
- `/runs/:runId`

---

## /runs/:runId (Run Page — Notion-like)
### Properties
- Title
- Status
- Mode
- Budget cap
- Tokens/cost
### Body layout
- Left: timeline (steps)
- Center: artifact canvas (tabs)
- Right drawer: citations/chunks/trace/approval panel
### Tabs
- Draft
- Critique (structured UI)
- Final
- Context (retrieved chunks by step)
- Trace (redacted)
### Actions
- Export
- Diff draft→final
- Rerun step (admin)
- Cancel run

---

## /approvals (Approvals Database)
### Columns
- Type
- Run
- Project
- Status
- Created
### Row click
- `/approvals/:approvalId`

---

## /approvals/:approvalId (Approval Page)
### Properties
- Type
- Status
- Run
- Project
### Body
- Reason
- Proposed queries (list)
- Estimated cost
- Allowlist preview
### Actions
- Approve
- Deny
- Approve always (project)
