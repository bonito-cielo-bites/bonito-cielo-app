# Decisiones de tecnología: u1-amplify-hosting

Fuentes: `requirements.md`, `team-practices.md` y `nfr-requirements-questions.md` (Q3, Q4).

| ID | Tecnología | Decisión | Justificación |
|---|---|---|---|
| NFR3.1 | Node y pnpm en el build de Amplify | Node 20 y pnpm 9.15.0 fijados en `amplify.yml` | Mismo resultado en Amplify y en local; el repo ya fija `pnpm@9.15.0` en `packageManager` |
| NFR3.2 | Terraform y proveedor de AWS | `required_version` y versión del proveedor acotadas en el código, con `.terraform.lock.hcl` versionado [Q4] | Builds reproducibles |
| NFR3.3 | Estado de Terraform | Bucket de S3 con bloqueo nativo (`use_lockfile`) [Q3] | Sin tabla adicional; menos piezas que mantener |
| NFR5.1 | Comprobaciones previas a implementar (TDD) | `terraform fmt -check`, `terraform validate`, `pnpm typecheck` y `pnpm build` | Son las comprobaciones que existen en el repo (`team-practices.md`) |

## Alternativas descartadas

- Tabla de DynamoDB para el bloqueo: más recursos para mantener sin beneficio en un solo entorno.
- Sin versiones fijas: se descarta porque rompe la reproducibilidad (NFR3).
