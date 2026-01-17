# Advanced Property Types (Notion-like) — Multi-select, People, Date, Relation, Rollup

This document expands the PropertiesGrid to feel like Notion:
- multi-select tags
- people assignment
- date selection
- relations to other objects
- rollups (computed, read-only)

Important: We do **not** need dynamic schema like Notion Day‑1.
We implement these types for the existing SaaS objects (Project, Document, Run, Approval).

---

## 1) Property type definitions

### 1.1 Multi-select (tags)
- Value: string[]
- UI: chips + add/remove
- Editor: popover with search + create new option
- Storage:
  - simplest: JSONB column `tags jsonb` on the row
  - or keep in `settings` JSON
- Example uses:
  - Document.tags
  - Run.tags
  - Project.tags (optional)

### 1.2 People
- Value: `user_id[]` (membership users)
- UI: avatar stack + “+”
- Editor: searchable list of members
- Storage:
  - JSONB array of user IDs, or join table `project_members` if you want strong constraints
- Example uses:
  - Project.owners
  - Run.owner (created_by already exists; owners is additional assignment)

### 1.3 Date
- Value: ISO date string (YYYY-MM-DD) or timestamp
- UI: date pill
- Editor: date picker (Day‑1 can use native `<input type="date">`)
- Storage:
  - timestamp column or JSON

### 1.4 Relation
- Value: references to other objects (ids)
- UI: chips with object title; click to navigate
- Editor: popover search (uses global search endpoint)
- Storage:
  - DB foreign key (preferred when fixed relation)
  - or JSON array for “links” relation
- Example uses:
  - Document.project_id (already)
  - Run.project_id (already)
  - Approval.run_id, approval.project_id (already)

### 1.5 Rollup (computed)
- Value: computed; not editable
- UI: plain text / small statistic
- Storage: not stored, computed from API
- Example uses:
  - Project: docs count, runs count
  - Document: chunk count
  - Run: cost/tokens, steps completed

---

## 2) Component contracts

### PropertyCell
Props:
- `property: Property`
- `onPatch(key, value)` returns Promise
- `readonly?: boolean`

Property union should include:
- `multiselect`, `people`, `date`, `relation`, `rollup`

### Editors
- Multi-select editor: `MultiSelectEditor`
- People editor: `PeoplePicker`
- Relation editor: `RelationPicker`
- Date editor: `DatePicker` (native or popover)
- Rollup renderer: `RollupValue`

---

## 3) Backend support needed

### Endpoints (minimum)
- `GET /v1/members?projectId=...` (for People picker)
- `GET /v1/search?q=...&types=projects,documents,runs` (for Relation picker)
- `PATCH /v1/projects/:id`, `PATCH /v1/documents/:id`, etc.

### Validation
- For people ids: validate membership in tenant
- For relations: validate referenced row belongs to tenant

---

## 4) Acceptance tests (Playwright)
- Edit tags (multi-select): add + remove
- Assign people: add owner
- Set a date
- Pick a relation from search and navigate
- Rollups render and cannot be edited

