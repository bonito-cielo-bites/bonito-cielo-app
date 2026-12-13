# Resumen de código: u1-amplify-hosting

## Archivos creados o modificados

| Ruta | Qué es |
|---|---|
| `amplify.yml` | Build de Amplify: `nvm install 20 && nvm use 20`, `corepack` con pnpm 9.15.0, `pnpm install --frozen-lockfile`, `pnpm build`, `baseDirectory: dist` |
| `infra/versions.tf`, `variables.tf`, `main.tf`, `outputs.tf`, `backend.tf` | Módulo de Terraform: `aws_amplify_app` y `aws_amplify_branch` de `main`, región `us-west-2`, backend S3 con `use_lockfile` y `encrypt = true` |
| `infra/tests/amplify.tftest.hcl` | 6 pruebas con proveedor simulado |
| `infra/bootstrap/` (`versions.tf`, `main.tf`, `variables.tf`, `outputs.tf`) | Bucket de estado: versionado, cifrado AES256 y bloqueo de acceso público; estado local |
| `infra/bootstrap/tests/bucket.tftest.hcl` | 4 pruebas con proveedor simulado |
| `infra/.terraform.lock.hcl`, `infra/bootstrap/.terraform.lock.hcl` | Versiones fijadas del proveedor de AWS (v6.75.0); se versionan (NFR3.2) |
| `infra/README.md` | Pasos en español que ejecuta la persona: arranque del bucket, token, `init`, `plan`, `apply` y verificación |
| `.gitignore` | Se agregó un bloque de rutas de Terraform; el bloque existente quedó intacto |

No se modificó `src/` (FR6.1).

## Decisiones clave

- Token de GitHub: el esquema de `aws_amplify_app` no tiene atributo de solo escritura, así que `ephemeral` no es posible. Se usó la variable `github_token` con `sensitive = true`, sin valor por defecto y con validación de que no esté vacía. Es el plan B que la persona decidió (SD2); el token queda en el estado, protegido por el bucket.
- `aws_amplify_app` no lleva `build_spec`: Amplify usa el `amplify.yml` de la raíz del repositorio.
- Las pruebas usan `command = apply` con `mock_provider "aws"` para que los atributos calculados tengan valor; el proveedor está simulado y no llega a AWS.
- Esta sesión no ejecutó `terraform plan` ni `apply` contra AWS, ni comandos de `aws`, ni configuró credenciales (NFR2.1).

## Resultados de pruebas (todos locales)

- Red registrado antes de implementar: hosting con 0 aprobadas y 1 fallida; bucket con 0 aprobadas y 1 fallida; `amplify.yml` con código de salida 2 por archivo inexistente.
- Verde: 6 pruebas de Amplify y 4 del bucket aprobadas; las 5 comprobaciones de `amplify.yml` y la búsqueda de secretos (0 coincidencias) aprobadas.
- Verificación final: `pnpm install --frozen-lockfile`, `pnpm typecheck`, `pnpm build`, `terraform fmt -check -recursive infra`, `validate` y `test` en ambas carpetas, todos con salida 0. Terraform local: 1.15.5.

## Cobertura

Terraform no tiene herramienta de cobertura de líneas, así que no se reporta porcentaje. El piso de 80 % del alcance mvp queda como no medible.

## Pruebas escritas pero no ejecutadas en esta etapa

- Un `plan` o `apply` real contra AWS: la regla del proyecto lo prohíbe desde esta sesión.
- La carga de la URL de Amplify y el inicio de sesión de `laura` y `cafeto1` (FR5.1): los hace la persona tras el primer `apply`.
- La ejecución en CI antes de fusionar: el pipeline de U2 todavía no existe.

## Desviaciones del plan

1. Se escribieron 6 pruebas de Amplify y 4 del bucket, no 7 y 5. La prueba del token cubre la validación con `expect_failures`; "sin valor por defecto" y `sensitive` se revisaron por inspección de `variables.tf`, porque `terraform test` no ve esos metadatos. "Solo recursos de Amplify" y "solo bucket y configuraciones" se comprobaron con `grep '^resource'`.
2. Pendiente de SD4 y NFR1.3: no se implementó la política del bucket que limita el acceso al rol de la persona y al del pipeline, porque el rol del pipeline lo define U2 y una política sin ese ARN podría bloquear el acceso. Queda para U2 o una iteración posterior.
3. Amplify no construye solo al crear la rama: el primer build se lanza desde la consola o con un push a `main` (está en el README). Esto resuelve el punto del revisor de Infrastructure Design sobre el sitio vacío.
