provider "aws" {
  region = var.region
}

# Sin build_spec: Amplify usa el amplify.yml de la raíz del repositorio.
resource "aws_amplify_app" "app" {
  name         = var.nombre_app
  repository   = var.repositorio
  access_token = var.github_token
}

resource "aws_amplify_branch" "main" {
  app_id            = aws_amplify_app.app.id
  branch_name       = var.rama
  stage             = "PRODUCTION"
  enable_auto_build = true
}
