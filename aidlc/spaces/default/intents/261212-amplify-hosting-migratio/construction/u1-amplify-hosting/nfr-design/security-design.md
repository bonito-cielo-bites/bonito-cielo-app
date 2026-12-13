# Diseño de seguridad: u1-amplify-hosting

Unidad de tipo `packaging`: solo se diseña seguridad (no se produce `logical-components.md` ni los diseños de rendimiento, escalabilidad, fiabilidad u observabilidad). Fuentes: `security-requirements.md`, `tech-stack-decisions.md`, `contract-summary.md` y `nfr-design-questions.md` (Q1, Q2).

## Decisiones de diseño

| ID de diseño | Cubre | Decisión |
|---|---|---|
| SD1 | NFR1.1 | Ningún archivo de `infra/` ni `amplify.yml` contiene valores de credenciales. Toda entrada sensible es una variable de Terraform sin valor por defecto |
| SD2 | NFR1.2 | Primera opción: el token de GitHub entra como variable efímera (`ephemeral`), si el proveedor de AWS la acepta en Amplify. Se comprueba al construir con `terraform validate`. Plan B decidido por la persona: variable sensible normal; el token queda en el estado, protegido por el bucket cifrado, versionado y privado. [Q1] |
| SD3 | NFR1.2 | En el primer `apply` (antes del pipeline de U2) la persona aporta el token desde su computador con una variable de entorno `TF_VAR_...` de esa sola sesión, sin guardarla en ningún archivo. [Q2] |
| SD4 | NFR1.3 | El bucket de estado se crea con el paso de arranque documentado: cifrado en reposo, versionado, bloqueo de acceso público y política que solo permite el rol de la persona y el del pipeline |
| SD5 | NFR1.4 | El backend declara `use_lockfile = true` (bloqueo nativo de S3) |
| SD6 | NFR2.1 | Esta sesión solo escribe código y ejecuta comprobaciones locales sin credenciales de AWS: `terraform fmt`, `terraform init -backend=false` y `terraform validate`. Nunca ejecuta `plan` contra AWS ni `apply` |
| SD7 | NFR2.2 | Todo recurso de AWS de esta unidad vive en `infra/`, salvo el bucket de estado (arranque) |
| SD8 | NFR4.1 | El módulo declara solo la aplicación de Amplify, su rama `main` y, en el arranque, el bucket de estado con sus políticas |

## Comprobaciones de seguridad previas a implementar (TDD)

- Búsqueda de patrones de llaves de AWS (`AKIA`, `aws_secret_access_key`) y de tokens de GitHub (`ghp_`, `github_pat_`) sin resultados en `infra/` y `amplify.yml`.
- Las variables sensibles tienen `sensitive = true` y ningún valor por defecto.

## Riesgo residual aceptado

Si el token queda en el estado (plan B), cualquier persona con acceso de lectura al bucket puede leerlo. Mitigación: acceso al bucket limitado a dos roles y rotación del token si se sospecha exposición.
