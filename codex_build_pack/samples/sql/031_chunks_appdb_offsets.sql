-- App DB: chunks metadata ONLY (text stored in GCS)
-- Replace `source_version_id` naming as needed (document_versions in earlier pack).

CREATE TABLE chunks (
  tenant_id uuid NOT NULL,
  project_id uuid NOT NULL,
  chunk_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_version_id uuid NOT NULL,
  chunk_index int NOT NULL,

  start_byte bigint NOT NULL,
  end_byte bigint NOT NULL,

  page_start int,
  page_end int,
  section_path_json jsonb NOT NULL DEFAULT '[]'::jsonb,

  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE chunks ENABLE ROW LEVEL SECURITY;
CREATE POLICY chunks_isolation ON chunks USING (tenant_id = app_tenant_id());
