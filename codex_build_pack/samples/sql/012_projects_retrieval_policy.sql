-- Retrieval policy stored at project level (JSONB)

ALTER TABLE projects
  ADD COLUMN IF NOT EXISTS retrieval_policy_json jsonb NOT NULL DEFAULT '{}'::jsonb;
