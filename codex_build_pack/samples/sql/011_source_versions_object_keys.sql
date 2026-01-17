-- Add object key columns to source_versions (aka document_versions)

ALTER TABLE document_versions
  ADD COLUMN IF NOT EXISTS uploads_object_key text,
  ADD COLUMN IF NOT EXISTS extracted_object_key text,
  ADD COLUMN IF NOT EXISTS extraction_meta_object_key text;
