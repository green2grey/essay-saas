-- Saved views (Notion-like)
CREATE TABLE saved_views (
  tenant_id uuid NOT NULL,
  view_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  database_type text NOT NULL CHECK (database_type IN ('projects','documents','runs','approvals')),
  project_id uuid NULL,
  name text NOT NULL,
  is_default boolean NOT NULL DEFAULT false,
  is_pinned boolean NOT NULL DEFAULT false,
  state jsonb NOT NULL,
  created_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE saved_views ENABLE ROW LEVEL SECURITY;
CREATE POLICY saved_views_isolation ON saved_views USING (tenant_id = app_tenant_id());
