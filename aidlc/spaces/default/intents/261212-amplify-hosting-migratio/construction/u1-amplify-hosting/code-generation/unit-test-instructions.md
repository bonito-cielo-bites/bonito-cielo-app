# Instrucciones de pruebas: u1-amplify-hosting

Estrategia de pruebas: estándar, con metodología TDD (primero la comprobación que falla). Ninguna prueba usa credenciales ni llama a AWS: los recursos se simulan con `mock_provider "aws"` de `terraform test`.

## Preparación del corredor

- Terraform 1.10 o superior, instalado en `/opt/homebrew/bin/terraform`.
- Acceso a internet solo para que `terraform init` descargue el proveedor de AWS del registro público de Terraform; no hace falta cuenta de AWS.
- El corredor está listo cuando `terraform -chdir=infra init -backend=false` termina sin error. Se confirma en el Step 2 del plan.

## Comandos de esta unidad

Cada comando corre desde la raíz del proyecto.

| Qué prueba | Comando |
|---|---|
| Módulo de Amplify (7 pruebas) | `terraform -chdir=infra init -backend=false && terraform -chdir=infra test` |
| Arranque del bucket de estado (5 pruebas) | `terraform -chdir=infra/bootstrap init -backend=false && terraform -chdir=infra/bootstrap test` |
| `amplify.yml` (5 comprobaciones) | `grep -q 'nodejs 20\|nvm use 20' amplify.yml && grep -q 'pnpm@9.15.0' amplify.yml && grep -q 'pnpm build' amplify.yml && grep -q 'baseDirectory: dist' amplify.yml && grep -q 'frozen-lockfile' amplify.yml` |
| Búsqueda de secretos (2 comprobaciones) | `! grep -rEq 'AKIA[0-9A-Z]{16}\|aws_secret_access_key\|ghp_[A-Za-z0-9]{20,}\|github_pat_[A-Za-z0-9_]{20,}' infra amplify.yml` |
| Formato y validación | `terraform fmt -check -recursive infra && terraform -chdir=infra validate && terraform -chdir=infra/bootstrap validate` |

## Pruebas planeadas

Módulo de Amplify (`infra/tests/amplify.tftest.hcl`):

1. La aplicación de Amplify se crea con el nombre esperado.
2. La región por defecto es `us-west-2` (FR1.3).
3. Existe la rama `main` (FR1.2).
4. La rama `main` tiene el build automático activo (FR1.2, disparo de Amplify).
5. La salida `amplify_app_url` está definida (FR5.1).
6. La variable del token de GitHub no tiene valor por defecto y está marcada como sensible o efímera (NFR1.1, NFR1.2).
7. El plan solo contiene recursos de Amplify (NFR4.1).

Arranque del bucket (`infra/bootstrap/tests/bucket.tftest.hcl`):

1. El bucket tiene el versionado activo (NFR1.3).
2. El bucket tiene cifrado en reposo (NFR1.3).
3. El bucket bloquea todo acceso público (NFR1.3).
4. El plan solo contiene el bucket y sus configuraciones (NFR4.1).
5. El nombre del bucket viene de una variable, no escrito en el código (NFR1.1).

## Cobertura esperada

- Terraform no tiene herramienta de cobertura de líneas, así que no se reporta un porcentaje. Cada requisito y NFR de la unidad tiene al menos una comprobación (tabla del plan).
- El piso de 80 % de líneas del alcance mvp no se puede medir en esta unidad. Build and Test lo reporta como no medible, sin bajar el umbral.

## Simulación y datos de prueba

- `mock_provider "aws"` devuelve valores falsos para los recursos; las pruebas con `command = plan` no crean nada.
- Los valores de prueba (nombre de repositorio, token) son literales falsos dentro de los archivos de prueba, por ejemplo `token-de-prueba`, y no se parecen a un token real.

## Pruebas que esta etapa no ejecuta

- Un `terraform plan` o `apply` real contra AWS: la regla del proyecto lo prohíbe desde esta sesión.
- La carga de la URL de Amplify y el inicio de sesión de `laura` y `cafeto1` (FR5.1): los hace la persona después del primer `apply`.
