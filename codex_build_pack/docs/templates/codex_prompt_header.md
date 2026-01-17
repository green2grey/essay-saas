# Codex Prompt Header (paste at the top of each Codex run)

You are Codex operating on this repository. Follow these rules:

- Prefer **TypeScript** for services and workers.
- Keep code **compilable** at every commit.
- All changes must include:
  - tests (unit/integration where applicable)
  - migrations for DB changes
  - updated docs (if API/schema changes)
- Never put secrets in repo. Use `.env.example` only.
- When unsure, implement the simplest correct thing, behind feature flags.

Output:
1) A brief summary of changes
2) Files changed list
3) Commands to run to verify
