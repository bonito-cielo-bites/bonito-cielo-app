# Infraestructura: Bonito Cielo App en AWS Amplify Hosting

Terraform crea la aplicación de Amplify y su rama `main` en `us-west-2`. La app queda publicada en una dirección `*.amplifyapp.com`. Amplify construye con `amplify.yml` (Node 20, pnpm 9.15.0) en cada push a `main`.

Requisitos: Terraform 1.17 o superior (el workflow usa 1.17.3) y credenciales de AWS propias en tu computador. Estos pasos los ejecutas tú; ninguna sesión automatizada toca la cuenta.

## 1. Crear el bucket del estado (una sola vez)

`infra/bootstrap/` crea el bucket de S3 del estado (versionado, cifrado y sin acceso público). Usa estado local.

```bash
cd infra/bootstrap
terraform init
terraform apply -var 'nombre_bucket=<nombre-unico-global>'
```

Guarda el nombre del bucket; la salida `nombre_bucket` lo repite.

## 2. Conectar GitHub

Crea un token de GitHub con acceso al repositorio (por ejemplo un token de grano fino con permisos de lectura de contenido y administración de webhooks). No lo guardes en un archivo ni en `.zshrc`: guárdalo en el Llavero de macOS, una sola vez (lo pide por pantalla y no queda en el historial):

```bash
security add-generic-password -U -a "$USER" -s bonito-github-token -w
```

## 3. Aplicar la infraestructura

`scripts/tf.sh` lee el token del Llavero y lo pasa a Terraform solo para ese comando, sin exportarlo ni imprimirlo:

```bash
scripts/tf.sh init \
  -backend-config='bucket=<nombre-del-bucket>' \
  -backend-config='key=amplify/terraform.tfstate' \
  -backend-config='region=us-west-2'

scripts/tf.sh plan
scripts/tf.sh apply
```

El token es una variable sensible (el proveedor de AWS no admite variables efímeras en Amplify), así que queda en el estado, protegido por el bucket privado, cifrado y versionado. Rota el token si sospechas exposición.

## 4. Primer build y verificación

Al crear la rama `main`, Amplify no construye por sí solo: lanza el primer build desde la consola de Amplify (botón para ejecutar el build de `main`) o haciendo un push a `main`. Desde entonces cada push a `main` construye y publica.

Verifica:

1. Obtén la URL con `terraform output amplify_app_url`.
2. Abre la URL y confirma que la app carga.
3. Inicia sesión con `laura` y con `cafeto1`.

## Pruebas locales (sin credenciales de AWS)

```bash
terraform fmt -check -recursive infra
terraform -chdir=infra init -backend=false && terraform -chdir=infra validate && terraform -chdir=infra test
terraform -chdir=infra/bootstrap init -backend=false && terraform -chdir=infra/bootstrap validate && terraform -chdir=infra/bootstrap test
```

## Pipeline

El workflow `.github/workflows/infra.yml` ejecuta Terraform en GitHub Actions y se autentica en AWS por OIDC, sin llaves de larga duración. Solo corre cuando cambia algo bajo `infra/` o el propio workflow.

- En un pull request a `main`: `fmt -check`, `init`, `validate` y `plan`. No aplica nada.
- Al fusionar a `main` (push): lo mismo y después `apply` del plan guardado (`tfplan`).
- Un grupo de `concurrency` evita dos ejecuciones simultáneas sobre el mismo estado.

Pasos manuales (los haces tú; ninguna sesión automatizada toca AWS ni GitHub):

1. En IAM crea el proveedor de identidad OIDC de GitHub (`token.actions.githubusercontent.com`, audiencia `sts.amazonaws.com`).
2. Crea un rol para Actions cuya política de confianza permita `sts:AssumeRoleWithWebIdentity` solo a ese proveedor, con condiciones sobre `token.actions.githubusercontent.com:sub` igual a `repo:<organizacion>/<repositorio>:ref:refs/heads/main` y sobre `token.actions.githubusercontent.com:aud` igual a `sts.amazonaws.com`. Con la condición solo a `main`, el `plan` de un pull request no podrá asumir el rol; si quieres plan en pull requests, agrega también `repo:<organizacion>/<repositorio>:pull_request`.
3. La política de permisos del rol (Amplify y el bucket del estado) la decides tú; este repositorio no la define. Dale el mínimo necesario.
4. En GitHub, en Settings, Secrets and variables, Actions, crea estas variables del repositorio:
   - `AWS_ROLE_ARN`: `<arn-del-rol>`
   - `TF_STATE_BUCKET`: `<nombre-del-bucket>`
   - `TF_STATE_KEY`: `<ruta-del-estado>`, por ejemplo `amplify/terraform.tfstate`
5. Crea este secreto del repositorio: `AMPLIFY_GITHUB_TOKEN` con `<tu-token>` (el mismo token del paso 2 de esta guía).

Pendientes de endurecimiento del workflow:

- Las acciones (`actions/checkout`, `aws-actions/configure-aws-credentials`, `hashicorp/setup-terraform`) están fijadas por versión mayor. Antes del primer `apply`, fíjalas por el SHA completo de 40 caracteres de cada versión, con la versión en un comentario, y activa Dependabot para mantenerlas. Los SHA se consultan en el repositorio de cada acción; no se escriben de memoria.
- `TF_VAR_github_token` ya solo se expone en los pasos `plan` y `apply`, no en todo el job.

Lista paso a paso con el estado de cada uno: `infra/PASOS-MANUALES.md`.

## Rollback

- App: redeploy de un build anterior desde la consola de Amplify.
- Infraestructura: revertir el commit y volver a aplicar.
