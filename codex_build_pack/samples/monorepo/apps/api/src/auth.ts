import { FastifyRequest } from "fastify";

/**
 * Minimal auth stub:
 * - In production: verify JWT signature, issuer, audience, expiration.
 * - Extract tenant_id + user_id from claims.
 */
export type AuthContext = { tenantId: string; userId: string; role?: string };

export function getAuth(req: FastifyRequest): AuthContext {
  // For sample purposes only: use headers.
  const tenantId = String(req.headers["x-tenant-id"] || "");
  const userId = String(req.headers["x-user-id"] || "");
  if (!tenantId || !userId) {
    const err: any = new Error("Unauthorized");
    err.statusCode = 401;
    throw err;
  }
  return { tenantId, userId };
}
