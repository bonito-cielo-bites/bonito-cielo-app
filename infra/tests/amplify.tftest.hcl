mock_provider "aws" {}

variables {
  repositorio  = "https://github.com/bonito-cielo-bites/bonito-cielo-app"
  github_token = "token-de-prueba"
}

run "app_con_nombre_esperado" {
  command = apply

  assert {
    condition     = aws_amplify_app.app.name == "bonito-cielo-app"
    error_message = "La aplicación de Amplify debe llamarse bonito-cielo-app."
  }
}

run "region_por_defecto_us_west_2" {
  command = apply

  assert {
    condition     = var.region == "us-west-2"
    error_message = "La región por defecto debe ser us-west-2 (FR1.3)."
  }
}

run "existe_rama_main" {
  command = apply

  assert {
    condition     = aws_amplify_branch.main.branch_name == "main"
    error_message = "Debe existir la rama main (FR1.2)."
  }
}

run "rama_main_con_build_automatico" {
  command = apply

  assert {
    condition     = aws_amplify_branch.main.enable_auto_build == true
    error_message = "La rama main debe construir automáticamente en cada push (FR1.2)."
  }
}

run "salida_url_definida" {
  command = apply

  assert {
    condition     = output.amplify_app_url != null && startswith(output.amplify_app_url, "https://main.")
    error_message = "La salida amplify_app_url debe estar definida (FR5.1, contrato C1)."
  }
}

run "token_vacio_es_rechazado" {
  command = plan

  variables {
    github_token = ""
  }

  expect_failures = [var.github_token]
}
