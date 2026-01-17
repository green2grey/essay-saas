# Phase 00 — Foundation scaffold (monorepo + CI + local pgvector)

## Goal
Create a compilable TypeScript monorepo with Next.js web, Fastify API, Temporal workers, and local Postgres+pgvector via Docker. Add CI and Make targets.

## Codex instructions (do exactly these tasks)
1. Scaffold monorepo (pnpm recommended) with apps/api, apps/workers, apps/web, packages/shared
2. Add Makefile targets and scripts
3. Add docker-compose for local Postgres with pgvector extension
4. Implement api /health route and web landing page
5. Implement Temporal worker bootstrap with stub workflows and activities
6. Add CI pipeline that runs make ci
7. Add baseline docs: README.md, docs/README.md

## Checklist (must be green in CI)
- [ ] Repo scaffolding created under /apps and /packages
- [ ] Makefile with bootstrap/typecheck/lint/test/db-up/migrate/dev/ci
- [ ] Docker compose for local Postgres with pgvector
- [ ] CI config runs make ci
- [ ] Minimal health endpoints for api and web
- [ ] Temporal worker boots and registers task queues (stub workflows ok)
- [ ] .env.example created
- [ ] Prettier + ESLint + TS strict enabled

## Verification commands
- `make bootstrap`
- `make db-up`
- `make migrate`
- `make typecheck`
- `make lint`
- `make test`
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.


## Pack 2 requirement: split DB from day one
- Local dev must start **two Postgres databases** (can be in one container with two DBs, or two containers):
  - `essay_app` (APP_DB_URL)
  - `essay_vector` (VECTOR_DB_URL)
- `make db-up` must ensure both exist.
