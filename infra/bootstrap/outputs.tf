output "nombre_bucket" {
  description = "Nombre del bucket del estado, para la configuración del backend de infra/."
  value       = aws_s3_bucket.estado.bucket
}
