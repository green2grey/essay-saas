terraform {
  required_version = ">= 1.6.0"
  required_providers {
    google = { source = "hashicorp/google", version = ">= 5.0.0" }
  }
}

provider "google" {
  project = var.project_id
  region  = var.region
}

# Buckets
resource "google_storage_bucket" "uploads_raw" {
  name          = "${var.project_id}-uploads-raw"
  location      = var.region
  force_destroy = true
  uniform_bucket_level_access = true
}

resource "google_storage_bucket" "run_artifacts" {
  name          = "${var.project_id}-run-artifacts"
  location      = var.region
  force_destroy = true
  uniform_bucket_level_access = true
}

# Cloud SQL (sketch)
resource "google_sql_database_instance" "pg" {
  name             = "${var.env}-essay-pg"
  database_version = "POSTGRES_15"
  region           = var.region

  settings {
    tier = "db-custom-2-7680"
    ip_configuration {
      ipv4_enabled = true
      # private_network = var.vpc_self_link  # recommended in real setup
    }
    database_flags {
      name  = "cloudsql.enable_pgaudit"
      value = "on"
    }
  }
}

resource "google_sql_database" "app" {
  name     = "essay_saas"
  instance = google_sql_database_instance.pg.name
}

# Cloud Run services (sketch placeholders)
resource "google_cloud_run_v2_service" "api" {
  name     = "${var.env}-api"
  location = var.region
  template {
    containers {
      image = var.api_image
      env {
        name  = "DATABASE_URL"
        value = var.database_url
      }
    }
  }
}

output "api_url" {
  value = google_cloud_run_v2_service.api.uri
}


# Buckets (Pack 2 model)
resource "google_storage_bucket" "uploads" {
  name          = "${var.project_id}-uploads"
  location      = var.region
  force_destroy = true
  uniform_bucket_level_access = true
}

resource "google_storage_bucket" "extracted" {
  name          = "${var.project_id}-extracted"
  location      = var.region
  force_destroy = true
  uniform_bucket_level_access = true
}

resource "google_storage_bucket" "artifacts" {
  name          = "${var.project_id}-artifacts"
  location      = var.region
  force_destroy = true
  uniform_bucket_level_access = true
}
