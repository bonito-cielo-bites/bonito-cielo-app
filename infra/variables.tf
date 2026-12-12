variable "region" {
  description = "Región de AWS donde se crea la aplicación de Amplify."
  type        = string
  default     = "us-west-2"
}

variable "nombre_app" {
  description = "Nombre de la aplicación en Amplify."
  type        = string
  default     = "bonito-cielo-app"
}

variable "repositorio" {
  description = "URL del repositorio de GitHub que Amplify construye."
  type        = string
}

variable "rama" {
  description = "Rama que Amplify construye y publica."
  type        = string
  default     = "main"
}

variable "github_token" {
  description = "Token de GitHub con el que Amplify se conecta al repositorio. Se aporta con TF_VAR_github_token en la sesión; nunca se guarda en un archivo."
  type        = string
  sensitive   = true

  validation {
    condition     = length(var.github_token) > 0
    error_message = "El token de GitHub no puede estar vacío."
  }
}
