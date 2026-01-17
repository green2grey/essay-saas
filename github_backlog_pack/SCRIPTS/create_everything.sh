#!/usr/bin/env bash
set -euo pipefail
: "${REPO:?Set REPO=owner/repo}"

bash SCRIPTS/create_labels.sh
bash SCRIPTS/create_milestones.sh
bash SCRIPTS/create_issues_from_csv.sh
