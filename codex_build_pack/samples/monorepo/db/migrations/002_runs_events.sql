-- Run events for SSE bridge (Pack 2 envelope)
CREATE TABLE IF NOT EXISTS run_events (
  id bigserial PRIMARY KEY,
  tenant_id uuid NOT NULL,
  run_id uuid NOT NULL,

  schema_version int NOT NULL DEFAULT 1,
  event_id text NOT NULL,
  seq int NOT NULL,
  ts timestamptz NOT NULL DEFAULT now(),

  project_id uuid,
  stage text,
  event_type text NOT NULL,
  severity text NOT NULL DEFAULT 'info',
  actor jsonb NOT NULL DEFAULT '{}'::jsonb,

  correlation_id text,
  idempotency_key text,

  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),

  UNIQUE (run_id, seq),
  UNIQUE (run_id, idempotency_key)
);

ALTER TABLE run_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY run_events_isolation ON run_events USING (tenant_id = app_tenant_id());
