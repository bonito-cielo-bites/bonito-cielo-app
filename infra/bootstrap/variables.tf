variable "region" {
  description = "Región de AWS donde se crea el bucket del estado."
  type        = string
  default     = "us-west-2"
}

variable "nombre_bucket" {
  description = "Nombre globalmente único del bucket de S3 para el estado de Terraform."
  type        = string
}
