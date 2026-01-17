import {
  proxyActivities,
  defineSignal,
  setHandler,
  condition
} from "@temporalio/workflow";

import type { RetrievalPolicy } from "@essay/contracts";

// Types
export type ApprovalDecision = {
  approvalId: string;
  decision: "approved" | "denied";
  decidedBy: string;
  notes?: string;
};

export type RunInput = {
  runId: string;
  tenantId: string;
  projectId: string;
  retrievalPolicy: RetrievalPolicy;
};

export const approvalSignal = defineSignal<[ApprovalDecision]>("approvalDecision");

// Placeholder activity types — Codex should define these contracts in packages/contracts.
type RunEvent = any;
type WriteArtifactInput = { runId: string; logicalKey: string; content: any; stage: string };
type PlanInput = any;
type PlanOutput = any;
type RetrieveInput = any;
type RetrieveOutput = any;
type DraftInput = any;
type DraftOutput = any;
type CritiqueInput = any;
type CritiqueOutput = any;
type ReviseInput = any;
type ReviseOutput = any;
type FinalizeInput = any;
type FinalizeOutput = any;
type ApprovalRequestInput = any;
type CoverageInput = any;
type CoverageResult = { score: number; suggestedQueries?: string[] };

const activities = proxyActivities<{
  emitEvent(input: RunEvent): Promise<void>;
  writeArtifact(input: WriteArtifactInput): Promise<void>;
  plan(input: PlanInput): Promise<PlanOutput>;
  retrieve(input: RetrieveInput): Promise<RetrieveOutput>;
  draft(input: DraftInput): Promise<DraftOutput>;
  critique(input: CritiqueInput): Promise<CritiqueOutput>;
  revise(input: ReviseInput): Promise<ReviseOutput>;
  finalize(input: FinalizeInput): Promise<FinalizeOutput>;
  createApprovalRequest(input: ApprovalRequestInput): Promise<{ approvalId: string }>;
  evaluateCoverage(input: CoverageInput): Promise<CoverageResult>;
}>({
  startToCloseTimeout: "10 minutes"
});

let _seq = 0;
function getNextSeq() {
  return ++_seq;
}

export async function RunEssayPipeline(input: RunInput): Promise<void> {
  const { runId, tenantId, projectId, retrievalPolicy } = input;

  // Approval state
  let pendingApproval: ApprovalDecision | null = null;

  // Register signal handler
  setHandler(approvalSignal, (decision) => {
    pendingApproval = decision;
  });

  await activities.emitEvent({
    type: "run.started",
    runId,
    tenantId,
    projectId,
    seq: getNextSeq()
  });

  // ============ PLAN ============
  await activities.emitEvent({ type: "run.stage.started", stage: "plan", runId, seq: getNextSeq() });
  const planOut = await activities.plan({ runId, tenantId, projectId });

  await activities.writeArtifact({
    runId,
    logicalKey: "plan/outline",
    content: planOut.outline,
    stage: "plan"
  });

  await activities.writeArtifact({
    runId,
    logicalKey: "plan/retrieval_plan",
    content: planOut.retrievalPlan,
    stage: "plan"
  });

  await activities.emitEvent({ type: "run.stage.completed", stage: "plan", runId, seq: getNextSeq() });

  // ============ RETRIEVE LOOP ============
  let iteration = 1;
  let evidence: RetrieveOutput | null = null;
  let coverageResult: CoverageResult | null = null;

  while (iteration <= retrievalPolicy.budgets.maxRetrievalIterations) {
    await activities.emitEvent({
      type: "run.stage.started",
      stage: "retrieve",
      iteration,
      runId,
      seq: getNextSeq()
    });

    evidence = await activities.retrieve({
      runId,
      tenantId,
      projectId,
      iteration,
      plan: planOut,
      maxChunks: retrievalPolicy.budgets.maxChunksPerIteration
    });

    await activities.writeArtifact({
      runId,
      logicalKey: `retrieve/evidence_pack/iter:${iteration}`,
      content: evidence.evidencePack,
      stage: "retrieve"
    });

    await activities.emitEvent({
      type: "run.stage.completed",
      stage: "retrieve",
      iteration,
      runId,
      seq: getNextSeq()
    });

    coverageResult = await activities.evaluateCoverage({
      evidence,
      plan: planOut,
      thresholds: retrievalPolicy.thresholds
    });

    if (coverageResult.score >= retrievalPolicy.thresholds.minCoverageScore) {
      break;
    }

    if (iteration >= retrievalPolicy.budgets.maxRetrievalIterations) {
      break;
    }

    const needsAsk =
      retrievalPolicy.mode === "ALWAYS_ASK" ||
      (retrievalPolicy.mode === "ASK_ON_LOW_CONFIDENCE" && coverageResult.score < 0.5);

    if (needsAsk) {
      const { approvalId } = await activities.createApprovalRequest({
        runId,
        tenantId,
        type: "additional_retrieval",
        title: "Additional Evidence Needed",
        rationale: `Coverage at ${(coverageResult.score * 100).toFixed(0)}%, below threshold of ${(retrievalPolicy.thresholds.minCoverageScore * 100).toFixed(0)}%`,
        payload: {
          currentIteration: iteration,
          coverageScore: coverageResult.score,
          suggestedQueries: coverageResult.suggestedQueries ?? []
        }
      });

      await activities.emitEvent({
        type: "run.blocked",
        runId,
        payload: { approvalId, reason: "awaiting_approval" },
        seq: getNextSeq()
      });

      const signaled = await condition(() => pendingApproval?.approvalId === approvalId, "30 days");
      if (!signaled) {
        await activities.emitEvent({
          type: "run.blocked_timeout",
          runId,
          payload: { approvalId, reason: "timeout" },
          seq: getNextSeq()
        });
        break;
      }

      await activities.emitEvent({
        type: "approval.resolved",
        runId,
        payload: pendingApproval,
        seq: getNextSeq()
      });

      if (pendingApproval?.decision === "denied") {
        break;
      }

      pendingApproval = null;
    }

    iteration++;
  }

  if (!evidence) {
    throw new Error("Retrieve loop produced no evidence");
  }

  // ============ DRAFT ============
  await activities.emitEvent({ type: "run.stage.started", stage: "draft", runId, seq: getNextSeq() });
  const draftOut = await activities.draft({ runId, tenantId, projectId, evidence, plan: planOut });

  await activities.writeArtifact({
    runId,
    logicalKey: "draft/draft",
    content: draftOut.markdown,
    stage: "draft"
  });
  await activities.emitEvent({ type: "run.stage.completed", stage: "draft", runId, seq: getNextSeq() });

  // ============ CRITIQUE ============
  await activities.emitEvent({ type: "run.stage.started", stage: "critique", runId, seq: getNextSeq() });
  const critiqueOut = await activities.critique({ runId, draft: draftOut, evidence });

  await activities.writeArtifact({
    runId,
    logicalKey: "critique/critique",
    content: critiqueOut.markdown,
    stage: "critique"
  });

  await activities.writeArtifact({
    runId,
    logicalKey: "critique/revision_plan",
    content: critiqueOut.revisionPlan,
    stage: "critique"
  });

  await activities.emitEvent({ type: "run.stage.completed", stage: "critique", runId, seq: getNextSeq() });

  // ============ REVISE ============
  await activities.emitEvent({ type: "run.stage.started", stage: "revise", runId, seq: getNextSeq() });
  const reviseOut = await activities.revise({
    runId,
    draft: draftOut,
    critique: critiqueOut,
    evidence,
    coverageResult
  });

  await activities.writeArtifact({
    runId,
    logicalKey: "revise/final",
    content: reviseOut.markdown,
    stage: "revise"
  });

  await activities.emitEvent({ type: "run.stage.completed", stage: "revise", runId, seq: getNextSeq() });

  // ============ FINALIZE ============
  await activities.emitEvent({ type: "run.stage.started", stage: "finalize", runId, seq: getNextSeq() });
  const summary = await activities.finalize({ runId, final: reviseOut, coverageResult });

  await activities.writeArtifact({
    runId,
    logicalKey: "finalize/run_summary",
    content: summary,
    stage: "finalize"
  });

  await activities.emitEvent({ type: "run.succeeded", runId, seq: getNextSeq() });
}
