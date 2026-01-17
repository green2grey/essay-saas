#!/usr/bin/env bash
set -euo pipefail
: "${REPO:?Set REPO=owner/repo}"

python3 - <<'PY'
import csv, os, subprocess
repo = os.environ["REPO"]
with open("IMPORT/issues.csv", newline="", encoding="utf-8") as f:
    r = csv.DictReader(f)
    for row in r:
        cmd = ["gh","issue","create","-R",repo,"--title",row["title"],"--body",row["body"]]
        labels = [x.strip() for x in (row.get("labels","") or "").split(",") if x.strip()]
        for lab in labels:
            cmd += ["--label", lab]
        ms = (row.get("milestone","") or "").strip()
        if ms:
            cmd += ["--milestone", ms]
        print("Creating:", row["issue_key"], row["title"])
        subprocess.run(cmd, check=True)
PY
