-- Page blocks (Notion-like project dashboard)
CREATE TABLE page_blocks (
  tenant_id uuid NOT NULL,
  block_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_type text NOT NULL CHECK (page_type IN ('project')),
  page_id uuid NOT NULL,
  ordinal int NOT NULL,
  type text NOT NULL CHECK (type IN ('database','editor','run_output','metrics','divider','callout')),
  config jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE page_blocks ENABLE ROW LEVEL SECURITY;
CREATE POLICY page_blocks_isolation ON page_blocks USING (tenant_id = app_tenant_id());
