# Terraform (starter) — GCP Essay SaaS

This is a *starter* sketch for Codex. It is not complete production infra.

## Modules to generate
- Cloud Run: web, api
- Cloud Run worker pools: worker-run, worker-ingest
- Cloud SQL Postgres (private IP preferred)
- Cloud Storage buckets: uploads-raw, uploads-extracted, run-artifacts
- Secret Manager secrets
- Serverless VPC connector (if using private IP)
- IAM bindings (least privilege)

Codex should produce:
- `main.tf`, `variables.tf`, `outputs.tf`
- environment overlays: `env/dev`, `env/prod`
