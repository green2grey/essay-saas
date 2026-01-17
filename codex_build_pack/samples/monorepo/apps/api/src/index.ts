import Fastify from "fastify";
import { CreateProjectSchema, CreateRunSchema } from "@essay/shared/src/schemas";
import { getAuth } from "./auth";
import { withTenant } from "./db";
import { sseHandler } from "./sse";
import { registerApprovalRoutes } from "./approvals";

const app = Fastify({ logger: true });

app.get("/health", async () => ({ ok: true }));

app.post("/v1/projects", async (req, reply) => {
  const auth = getAuth(req);
  const body = CreateProjectSchema.parse(req.body);
  const project = await withTenant(auth.tenantId, async (db) => {
    const r = await db.query(
      "INSERT INTO projects (tenant_id, name, settings) VALUES ($1,$2,$3) RETURNING project_id, name, settings, created_at",
      [auth.tenantId, body.name, body.settings ?? {}]
    );
    return r.rows[0];
  });
  reply.code(201).send(project);
});

app.get("/v1/projects", async (req) => {
  const auth = getAuth(req);
  return withTenant(auth.tenantId, async (db) => {
    const r = await db.query("SELECT project_id, name, settings, created_at FROM projects ORDER BY created_at DESC");
    return r.rows;
  });
});

app.post("/v1/projects/:projectId/runs", async (req, reply) => {
  const auth = getAuth(req);
  const body = CreateRunSchema.parse(req.body);
  const projectId = String((req.params as any).projectId);

  // Day-1 sample: create run record; Temporal start is stubbed for now.
  const run = await withTenant(auth.tenantId, async (db) => {
    const r = await db.query(
      "INSERT INTO runs (tenant_id, project_id, title, request, constraints, rubric, status) VALUES ($1,$2,$3,$4,$5,$6,'CREATED') RETURNING run_id, status",
      [auth.tenantId, projectId, body.title, body.request, body.constraints, body.rubric]
    );
    return r.rows[0];
  });

  reply.code(201).send(run);
});

app.get("/v1/runs/:runId/events", async (req, reply) => {
  const auth = getAuth(req);
  const runId = String((req.params as any).runId);

  await sseHandler(req, reply, {
    onMessage: async (send) => {
      // Day-1 sample: poll run_events table every 2s
      let lastId = 0;
      const timer = setInterval(async () => {
        const rows = await withTenant(auth.tenantId, async (db) => {
          const r = await db.query(
            "SELECT id, event_type, payload, created_at FROM run_events WHERE run_id = $1 AND id > $2 ORDER BY id ASC",
            [runId, lastId]
          );
          return r.rows;
        });

        for (const row of rows) {
          lastId = row.id;
          send({ type: row.event_type, payload: row.payload, ts: row.created_at });
        }
      }, 2000);

      req.raw.on("close", () => clearInterval(timer));
    }
  });
});

await registerApprovalRoutes(app);

const port = Number(process.env.PORT || 8080);
app.listen({ port, host: "0.0.0.0" }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
