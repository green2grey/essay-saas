import { Pool, PoolClient } from "pg";

export const vectorDbPool = new Pool({
  connectionString: process.env.VECTOR_DB_URL
});

export async function withVectorDb<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await vectorDbPool.connect();
  try {
    const result = await fn(client);
    return result;
  } finally {
    client.release();
  }
}
