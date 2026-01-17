import { FastifyInstance } from "fastify";
import { getAuth } from "./auth";
import { withTenant } from "./db";

/**
 * Approval decision endpoint skeleton.
 * In real implementation:
 * - update approval_requests row (app-db)
 * - signal Temporal workflow (approvalDecision)
 */
export async function registerApprovalRoutes(app: FastifyInstance) {
  app.post("/v1/approvals/:approvalId/decision", async (req, reply) => {
    const auth = getAuth(req);
    const approvalId = String((req.params as any).approvalId);
    const body = (req.body as any) ?? {};
    const decision = body.decision as "approved" | "denied";
    const notes = body.notes as string | undefined;

    // TODO: update approval_requests in app-db and fetch run_id and workflow_id
    await withTenant(auth.tenantId, async (db) => {
      await db.query("/* UPDATE approval_requests SET ... WHERE approval_id = $1 */", [approvalId]);
    });

    // TODO: temporalClient.workflow.getHandle(workflowId).signal("approvalDecision", {...})
    reply.send({ success: true, approvalId, decision, notes });
  });
}
