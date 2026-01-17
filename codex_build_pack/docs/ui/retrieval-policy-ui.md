# Retrieval Policy UI (Project Settings)

This defines how the Project page edits Retrieval Policy in a Notion-like way.

## Storage
- Project table column: `retrieval_policy_json` (JSONB)
- Validated by Zod schema: `packages/contracts/src/retrievalPolicy.ts`

## Day‑1 UI
Provide a dedicated section on Project page:
- Heading: “Retrieval policy”
- Two modes:
  1) **Form mode** (recommended): dropdowns + numeric inputs + toggles
  2) **JSON mode** (advanced): raw JSON editor (validated, shows errors)

## Form fields mapping
- Mode: enum (4 options)
- Budgets: maxRunCostUsd, maxRunDurationSec, maxRetrievalIterations, maxChunksPerIteration, maxTotalChunks
- Thresholds: minCoverageScore, minEvidenceDiversity, maxContradictionScore
- External: enabled, preferredDomains, blockedDomains, maxExternalQueries

## Validation UX
- Validate on save and show error toast with path (e.g., `thresholds.minCoverageScore`)
- For JSON mode: show inline red error messages.

## “Autonomy” integration
If Project Autonomy Mode is STRICT/GUIDED/AUTO (from earlier UI),
map it to default retrieval policy presets:
- STRICT → ALWAYS_ASK
- GUIDED → ASK_ON_LOW_CONFIDENCE
- AUTO → AUTO_INTERNAL_ASK_EXTERNAL

(Still allow user override.)

