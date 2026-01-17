# Database Specs (Notion-like table generation)

File: `docs/ui/database-specs.json`

Purpose:
- This file is a **machine-readable schema** for the 4 Notion-like database tables:
  - projects, documents, runs, approvals
- Codex can use this to auto-generate:
  - column definitions
  - filter UI
  - default sorts
  - row click routes

Recommended approach:
- Build a `DatabaseView` component that accepts a spec object.
- Use the spec to build TanStack Table columns and UI.

This makes the UI predictable and AI-friendly.
