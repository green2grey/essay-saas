# Codex Build Automation Scripts

These scripts are optional helpers for AI agents.

- `print_phase_prompt.sh` — prints a single prompt payload (header + phase file) for pasting into Codex.
- `verify_pack_invariants.sh` — checks key invariants (split DB env vars, required docs exist, etc.)

Usage:
```bash
bash SCRIPTS/print_phase_prompt.sh docs/phases/phase-03_ingestion_workflow.md
bash SCRIPTS/verify_pack_invariants.sh
```
