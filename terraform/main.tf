terraform {
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0"
    }
  }
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

resource "cloudflare_workers_script" "notes_worker" {
  account_id = var.account_id
  name       = "notes-api"
  content    = file("../worker/index.js")
  module     = true
}

