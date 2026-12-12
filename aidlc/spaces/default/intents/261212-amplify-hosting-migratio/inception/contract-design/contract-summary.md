# Resumen de contratos

Fuentes: `unit-of-work.md`, `unit-of-work-dependency.md`, `requirements.md` y `contract-design-questions.md` (Q1, Q2). No hay API de red ni consumidores externos: el único contrato es la frontera de archivos y configuración entre U2 y U1.

## Contratos

| # | Provider Unit | Consumer | Mechanism | Owner |
|---|---|---|---|---|
| C1 | U1 (u1-amplify-hosting) | U2 (u2-ci-pipeline) | Carpeta `infra/` ejecutada directamente, con variables de backend [Q1] | U1 |
| C2 | Cuenta de AWS de la persona (rol de IAM) | U2 (u2-ci-pipeline) | Federación OIDC de GitHub Actions; ARN del rol como variable del repositorio [Q2] | La persona |

## C1. Carpeta de Terraform de U1 consumida por U2

```yaml shared-schema
contract: terraform-infra-folder
provider: u1-amplify-hosting
consumer: u2-ci-pipeline
entrypoint: infra/
commands_run_by_consumer:
  - terraform init -backend-config=<variables de backend>
  - terraform fmt -check
  - terraform validate
  - terraform plan
  - terraform apply
backend_variables:
  - bucket        # nombre del bucket de S3 del estado
  - key           # ruta del archivo de estado
  - region        # us-west-2
  - use_lockfile  # bloqueo de estado
inputs:
  - aws_region: us-west-2
  - repository: repositorio de GitHub conectado a Amplify
  - branch: main
outputs:
  - amplify_app_url   # dirección *.amplifyapp.com
guarantees:
  - la carpeta pasa terraform fmt -check y terraform validate (FR2.3)
  - no contiene credenciales (NFR1)
```

## C2. Acceso de U2 a AWS

```yaml shared-schema
contract: aws-access-for-pipeline
provider: la persona (cuenta de AWS)
consumer: u2-ci-pipeline
mechanism: GitHub OIDC
repository_variable:
  - AWS_ROLE_ARN   # ARN del rol de IAM que GitHub Actions asume
workflow_permissions:
  - id-token: write
  - contents: read
guarantees:
  - sin llaves de larga duración en el repositorio (NFR1, FR3.2)
  - el rol y la variable los crea la persona, nunca esta sesión (NFR2)
```

## Reglas de propiedad

- U1 es dueña del contrato C1: cualquier cambio en el nombre de la carpeta, las variables de backend o las salidas se acuerda con U2 antes de fusionar. [Q1]
- La persona es dueña de C2 porque crea el rol de IAM y la variable. [Q2]
- Los cambios aditivos (una variable opcional o una salida nueva) son seguros: U2 ignora las salidas que no usa.
- Un cambio que rompe C1 o C2 se hace por pull request y requiere ajustar U2 en el mismo cambio.

## Open questions

| Contract | Question | Blocks |
|---|---|---|
| C1 | ¿Cómo se crea el bucket de S3 antes del primer `apply`? Queda como paso de arranque documentado en U1 (Q2 de Units Generation). | U1 |
| C2 | ¿Qué permisos mínimos tiene el rol de IAM (Amplify, S3 del estado)? Se define en el diseño de infraestructura. | U2 |
| C1 | ¿Quién crea la conexión de Amplify con GitHub y guarda su token? Es un paso manual de la persona (revisión R-01 de Units Generation). | U1 |
