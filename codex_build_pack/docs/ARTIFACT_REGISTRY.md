# Artifact Key Registry (v1)

## Rules
- Unknown keys are **FORBIDDEN** — validation rejects them
- Only the owning stage can write a key (except `inputs/*`, written at run start)
- Artifacts are immutable — create new versions, never overwrite existing content

## Registered Keys

### Inputs (written at run start)
- `inputs/request`
- `inputs/model_config`
- `inputs/retrieval_policy`
- `inputs/prompt_bundle`

### Plan Stage
- `plan/outline`
- `plan/retrieval_plan`
- `plan/plan_summary`

### Retrieve Stage
- `retrieve/evidence_pack/iter:<n>`
- `retrieve/retrieval_report/iter:<n>`
- `retrieve/coverage_report/iter:<n>` (restricted)

### Draft Stage
- `draft/draft`
- `draft/claim_map` (restricted)

### Critique Stage
- `critique/critique`
- `critique/revision_plan` (restricted)

### Revise Stage
- `revise/final`
- `revise/change_summary` (optional)

### Finalize Stage
- `finalize/run_summary`
- `finalize/validation_report` (restricted)
