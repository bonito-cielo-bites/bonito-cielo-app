# Preguntas de diseño de contratos

Contexto: la única frontera entre unidades es U2 (`u2-ci-pipeline`) que consume lo que entrega U1 (`u1-amplify-hosting`). Ninguna unidad expone una API a consumidores externos. No hay API de red: el contrato es de archivos y configuración.

## Q1. [Arquitectura] ¿Cómo consume U2 el código de Terraform de U1?

Contexto: U2 ejecuta `terraform plan` y `terraform apply` sobre lo que U1 deja en el repositorio.

- A. U2 ejecuta Terraform directamente en la carpeta `infra/` del repositorio, con la configuración del backend de S3 pasada por variables
- B. U1 publica el módulo en un registro y U2 lo referencia por versión
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q2. [Seguridad] ¿Cómo recibe U2 el acceso a AWS?

Contexto: NFR1 prohíbe llaves de larga duración en el repositorio y NFR2 impide que esta sesión configure credenciales.

- A. Un rol de IAM que GitHub Actions asume por federación OIDC; la persona crea el rol y guarda su ARN como variable del repositorio
- B. Llaves de acceso guardadas como secretos del repositorio por la persona
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
