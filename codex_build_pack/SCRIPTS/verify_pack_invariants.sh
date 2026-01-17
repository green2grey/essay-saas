#!/usr/bin/env bash
set -euo pipefail

fail() { echo "FAIL: $1" >&2; exit 1; }
ok() { echo "OK: $1"; }

# Required docs
for f in   docs/ENV_VARS.md   docs/ARTIFACT_REGISTRY.md   docs/RETRIEVAL_POLICY.md   docs/RUN_EVENTS.md   docs/CHUNK_STORAGE.md; do
  [[ -f "$f" ]] || fail "missing $f"
done
ok "required docs present"

# Split DB env vars appear in docs/ENV_VARS.md
grep -q "APP_DB_URL" docs/ENV_VARS.md || fail "APP_DB_URL not in docs/ENV_VARS.md"
grep -q "VECTOR_DB_URL" docs/ENV_VARS.md || fail "VECTOR_DB_URL not in docs/ENV_VARS.md"
ok "split DB env vars documented"

# Artifact registry exists in contracts sample
[[ -f samples/monorepo/packages/contracts/src/artifactRegistry.ts ]] || fail "missing contracts artifactRegistry.ts"
ok "artifact registry code sample present"

# Workflow uses condition() wait
grep -q "condition" samples/monorepo/apps/workers/src/workflows.ts || fail "workflow missing condition()"
ok "workflow uses condition() for approvals"

echo "All invariants passed."
