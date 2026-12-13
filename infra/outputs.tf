output "amplify_app_url" {
  description = "URL pública de la aplicación (contrato C1, consumido por U2)."
  value       = "https://${aws_amplify_branch.main.branch_name}.${aws_amplify_app.app.default_domain}"
}
