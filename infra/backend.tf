# bucket, key y region se pasan con: terraform init -backend-config=...
terraform {
  backend "s3" {
    use_lockfile = true
    encrypt      = true
  }
}
