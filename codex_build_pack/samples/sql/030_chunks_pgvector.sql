-- Documents + chunks + embeddings (pgvector)

CREATE TABLE projects (
  tenant_id uuid NOT NULL,
  project_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY projects_isolation ON projects USING (tenant_id = app_tenant_id());

CREATE TABLE documents (
  tenant_id uuid NOT NULL,
  project_id uuid NOT NULL REFERENCES projects(project_id) ON DELETE CASCADE,
  doc_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  filename text NOT NULL,
  mime_type text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY documents_isolation ON documents USING (tenant_id = app_tenant_id());

CREATE TABLE document_versions (
  tenant_id uuid NOT NULL,
  doc_version_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  doc_id uuid NOT NULL REFERENCES documents(doc_id) ON DELETE CASCADE,
  version int NOT NULL,
  status text NOT NULL CHECK (status IN ('UPLOADED','PROCESSING','READY','FAILED')),
  raw_object_key text NOT NULL,
  extracted_object_key text,
  chunk_count int,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (doc_id, version)
);

ALTER TABLE document_versions ENABLE ROW LEVEL SECURITY;
CREATE POLICY document_versions_isolation ON document_versions USING (tenant_id = app_tenant_id());

CREATE TABLE chunks (
  tenant_id uuid NOT NULL,
  project_id uuid NOT NULL,
  chunk_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  doc_version_id uuid NOT NULL REFERENCES document_versions(doc_version_id) ON DELETE CASCADE,
  ordinal int NOT NULL,
  content text NOT NULL,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  include_in_retrieval boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE chunks ENABLE ROW LEVEL SECURITY;
CREATE POLICY chunks_isolation ON chunks USING (tenant_id = app_tenant_id());

-- Embeddings table (fixed dimension; choose 768 if using Vertex text embeddings)
CREATE TABLE chunk_embeddings_v1 (
  tenant_id uuid NOT NULL,
  project_id uuid NOT NULL,
  chunk_id uuid PRIMARY KEY REFERENCES chunks(chunk_id) ON DELETE CASCADE,
  embedding vector(768) NOT NULL,
  embedding_model text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE chunk_embeddings_v1 ENABLE ROW LEVEL SECURITY;
CREATE POLICY chunk_embeddings_isolation ON chunk_embeddings_v1 USING (tenant_id = app_tenant_id());

-- HNSW index for cosine distance
CREATE INDEX chunk_embeddings_v1_hnsw
  ON chunk_embeddings_v1
  USING hnsw (embedding vector_cosine_ops)
  WITH (m = 16, ef_construction = 64);
