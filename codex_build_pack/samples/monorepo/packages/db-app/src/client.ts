import { Pool, PoolClient } from "pg";

export const appDbPool = new Pool({
  connectionString: process.env.APP_DB_URL
});

export async function withTenantAppDb<T>(tenantId: string, fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await appDbPool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL app.tenant_id = $1", [tenantId]);
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
}
