# Phase 08 — Feedback loop + prompt versioning + regression harness

## Goal
Store feedback and prompt versions; add regression test harness to re-run saved test cases against fake providers (and optionally real in staging).

## Codex instructions (do exactly these tasks)
1. Add migrations for feedback and prompt_versions
2. Implement prompt registry and snapshot on each run
3. Create regression harness script under /tools/regress
4. Add fixtures and baseline expected outputs (hash-based ok)
5. Update docs

## Checklist (must be green in CI)
- [ ] Tables: feedback, prompt_versions
- [ ] Runs record prompt_version snapshots
- [ ] Regression harness command runs saved fixtures and outputs report
- [ ] Dashboard endpoints for metrics stubs
- [ ] Docs: how to add a regression case

## Verification commands
- `make test`
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.
