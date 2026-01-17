# Phase 02 — Projects + Documents + uploads (GCS abstraction)

## Goal
Implement projects and document metadata, plus upload flow that stores files to an object store abstraction (local dev uses filesystem; prod uses GCS).

## Codex instructions (do exactly these tasks)
1. Add migrations for projects/documents/document_versions and RLS policies
2. Implement object storage interface + local adapter (and GCS adapter stub)
3. Implement API endpoints: create/list projects; initiate upload; list documents
4. Implement web UI pages for Projects and Documents
5. Add integration tests for API endpoints and tenant isolation

## Checklist (must be green in CI)
- [ ] Tables: projects, documents, document_versions with RLS
- [ ] API: CRUD projects, list docs, create doc + upload URL
- [ ] Object storage abstraction with local + GCS implementations
- [ ] UI: Projects list and Documents list screens
- [ ] Integration tests for project/doc isolation and basic upload flow

## Verification commands
- `make test`
- `make ci`

## Notes
- Keep the repo shippable at all times.
- Prefer minimal implementations that satisfy acceptance checks.


## Pack 2 required changes
- Treat `document_versions` as `source_versions` (system-of-record).
- Add columns to versions table:
  - `uploads_object_key` (raw upload in uploads bucket)
  - `extracted_object_key` (normalized extracted UTF-8 text in extracted bucket)
  - `extraction_meta_object_key` (optional JSON metadata)
- Upload flow must:
  1) store raw bytes in `uploads` bucket
  2) persist `uploads_object_key` on the version row
