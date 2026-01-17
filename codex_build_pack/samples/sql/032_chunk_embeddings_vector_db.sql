-- Vector DB: embeddings index ONLY (replaceable)

CREATE EXTENSION IF NOT EXISTS "vector";

CREATE TABLE chunk_embeddings (
  tenant_id uuid NOT NULL,
  project_id uuid NOT NULL,
  chunk_id uuid NOT NULL,
  source_version_id uuid NOT NULL,
  embedding vector(1536),
  created_at timestamptz DEFAULT now(),
  PRIMARY KEY (tenant_id, project_id, chunk_id)
);

CREATE INDEX idx_embeddings_ann ON chunk_embeddings
  USING hnsw (embedding vector_cosine_ops);
