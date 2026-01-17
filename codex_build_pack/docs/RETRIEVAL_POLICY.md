# Retrieval Policy Spec (v1)

## Modes
- `AUTO_INTERNAL_ONLY` — only search uploaded docs, no approvals needed
- `AUTO_INTERNAL_ASK_EXTERNAL` — auto internal, ask approval for external
- `ASK_ON_LOW_CONFIDENCE` — ask approval if coverage < threshold
- `ALWAYS_ASK` — require approval for every retrieval iteration

## Budgets
- `maxRunCostUsd: number` — abort if LLM cost exceeds this
- `maxRunDurationSec: number` — abort if wall time exceeds this
- `maxRetrievalIterations: number` — max retrieve loops (default: 3)
- `maxChunksPerIteration: number` — topK per retrieval (default: 20)
- `maxTotalChunks: number` — cumulative chunk limit (default: 100)

## Thresholds
- `minCoverageScore: number` — proceed if coverage >= this (0.0-1.0)
- `minEvidenceDiversity: number` — require N distinct sources
- `maxContradictionScore: number` — flag if contradictions exceed this

## External Search
- `externalSearchEnabled: boolean`
- `preferredDomains: string[]` — prioritize these domains
- `blockedDomains: string[]` — never fetch from these
- `maxExternalQueries: number` — limit external API calls

## Decision Gate Logic (retrieve loop)
After each retrieve iteration:
1. Calculate coverage score from evidence vs. plan requirements
2. IF coverage >= minCoverageScore AND contradictions acceptable → proceed to next stage
3. ELSE IF iterations < maxRetrievalIterations:
   - IF internal scope sufficient → auto loop retrieve (iter N+1)
   - ELSE IF external search needed:
     - IF mode requires approval → create approval_request, block workflow
     - ELSE → auto external retrieve
4. ELSE → proceed with evidence-gap disclosure in output


---

## Implementation note: embedding dimension
If using pgvector with fixed dimensions (e.g., `vector(1536)`), ensure it matches the embedding model.
If you may switch models (e.g., Vertex vs OpenAI), consider:
- one embeddings table per model/dimension, OR
- a vector column without fixed dimension (if your pgvector version supports it), OR
- storing `embedding_dim` on project and enforcing it in ingestion.

