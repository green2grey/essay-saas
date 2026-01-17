import { validateArtifactKey } from "@essay/contracts";

// Activities are allowed to do IO (DB, network, object store, model calls).
// Keep workflows deterministic by pushing non-determinism here.

export async function extractText(input: { objectKey: string }) {
  // TODO: read object from object store, parse, return text.
  const text = "Example extracted text from " + input.objectKey;
  return { textKey: input.objectKey + ".extracted.txt", text };
}

export async function chunkText(input: { text: string; docVersionId: string; projectId: string }) {
  // TODO: real chunking; for now split by paragraphs
  const parts = input.text.split(/\n\n+/).filter(Boolean);
  const chunkIds = parts.map((_, i) => `chunk_${input.docVersionId}_${i}`);
  return { chunkIds };
}

export async function embedChunks(input: { chunkIds: string[]; projectId: string }) {
  // TODO: call embedding provider (Vertex) or fake
  return { embedded: input.chunkIds.length };
}

export async function upsertVectors(input: { chunkIds: string[]; projectId: string }) {
  // TODO: write embeddings into pgvector table
}

export async function writeRunEvent(input: { runId: string; type: string; payload?: any }) {
  // TODO: insert into run_events table (tenant-scoped)
}

export async function llmDraft(input: { runId: string }) {
  // TODO: call LLM provider and store draft into object store
  return { draftKey: `runs/${input.runId}/draft.md` };
}

export async function llmCritique(input: { runId: string; draftKey: string }) {
  // TODO: call LLM provider to produce critique JSON and store
  return { critiqueKey: `runs/${input.runId}/critique.json` };
}

export async function llmRewrite(input: { runId: string; draftKey: string; critiqueKey: string }) {
  // TODO: call LLM provider to rewrite and store final
  return { finalKey: `runs/${input.runId}/final.md` };
}

export async function storeArtifact(input: { runId: string; kind: string; objectKey: string }) {
  // TODO: upsert artifacts table record for run
}


export async function writeArtifact(input: { runId: string; logicalKey: string; content: any; stage: any }) {
  validateArtifactKey(input.logicalKey, input.stage);
  // TODO: persist artifact record in app-db + write bytes to GCS artifacts bucket
}
