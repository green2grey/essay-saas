#!/usr/bin/env bash
set -euo pipefail
PHASE_PATH="${1:?Usage: print_phase_prompt.sh <phase.md>}"

cat docs/templates/codex_prompt_header.md
echo
echo "-----"
echo
cat "$PHASE_PATH"
