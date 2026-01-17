export const ARTIFACT_KEYS = {
  // Inputs
  "inputs/request": { stage: "inputs", restricted: false },
  "inputs/model_config": { stage: "inputs", restricted: false },
  "inputs/retrieval_policy": { stage: "inputs", restricted: false },
  "inputs/prompt_bundle": { stage: "inputs", restricted: false },

  // Plan
  "plan/outline": { stage: "plan", restricted: false },
  "plan/retrieval_plan": { stage: "plan", restricted: false },
  "plan/plan_summary": { stage: "plan", restricted: false },

  // Retrieve (pattern-matched)
  "retrieve/evidence_pack": { stage: "retrieve", restricted: false, iterable: true },
  "retrieve/retrieval_report": { stage: "retrieve", restricted: false, iterable: true },
  "retrieve/coverage_report": { stage: "retrieve", restricted: true, iterable: true },

  // Draft
  "draft/draft": { stage: "draft", restricted: false },
  "draft/claim_map": { stage: "draft", restricted: true },

  // Critique
  "critique/critique": { stage: "critique", restricted: false },
  "critique/revision_plan": { stage: "critique", restricted: true },

  // Revise
  "revise/final": { stage: "revise", restricted: false },
  "revise/change_summary": { stage: "revise", restricted: false },

  // Finalize
  "finalize/run_summary": { stage: "finalize", restricted: false },
  "finalize/validation_report": { stage: "finalize", restricted: true }
} as const;

export type ArtifactStage = "inputs" | "plan" | "retrieve" | "draft" | "critique" | "revise" | "finalize";

/**
 * Validates artifact key rules:
 * - only registered keys allowed
 * - iterable keys supported via `/iter:<n>` suffix
 * - only owning stage can write a key (except `inputs/*`)
 */
export function validateArtifactKey(key: string, currentStage: ArtifactStage): true {
  // Handle iterable keys like "retrieve/evidence_pack/iter:1"
  const baseKey = key.replace(/\/iter:\d+$/, "");
  const registered = (ARTIFACT_KEYS as any)[baseKey];
  if (!registered) {
    throw new Error(`Unknown artifact key: ${key}. Only registered keys are allowed.`);
  }

  if (registered.stage !== currentStage && registered.stage !== "inputs") {
    throw new Error(`Stage ${currentStage} cannot write artifact ${key} (owned by ${registered.stage})`);
  }

  return true;
}
