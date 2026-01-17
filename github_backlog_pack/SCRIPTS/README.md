# GitHub Backlog Automation (gh CLI)

Prereqs:
- Install GitHub CLI: https://cli.github.com/
- Authenticate: `gh auth login`

From this folder, run:

```bash
REPO=owner/repo bash SCRIPTS/create_everything.sh
```

What it does:
1) Create labels
2) Create milestones
3) Create issues from `IMPORT/issues.csv`

Notes:
- Scripts are idempotent-ish: they ignore "already exists" errors.
- If you rerun, GitHub may create duplicate issues if titles changed; keep titles stable.
