# Instrucciones de construcción

Ninguna instrucción usa credenciales ni toca la cuenta de AWS. Todo corre en el computador local.

## Requisitos previos

- Node 20 y pnpm 9.15.0 (fijado en `packageManager` de `package.json`; con `corepack enable` se obtiene la versión correcta).
- Terraform 1.10 o superior (aquí 1.15.5), con acceso a internet para que `terraform init` descargue el proveedor de AWS v6.75.0 bloqueado en `.terraform.lock.hcl`.
- Docker con el demonio activo, solo para construir y probar la imagen de producción (U3).
- No hay variables de entorno obligatorias para construir. El token de GitHub (`TF_VAR_github_token`) solo se necesita en un `plan` o `apply` real, que esta sesión no ejecuta.

## Construcción de la aplicación

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm build
```

Verificación: termina con código 0 y existe `dist/index.html` con sus archivos en `dist/assets/`.

## Infraestructura como código (comprobaciones estáticas)

Para cada raíz de Terraform (`infra/` e `infra/bootstrap/`):

```bash
terraform fmt -check -recursive infra
terraform -chdir=infra init -backend=false
terraform -chdir=infra validate
terraform -chdir=infra/bootstrap init -backend=false
terraform -chdir=infra/bootstrap validate
```

El comando de verificación aprobado de la intención cubre `typecheck`, `build`, `fmt` y `validate` de `infra/`.

## Imagen de producción (U3)

```bash
docker build -t bonito-cielo-app:prueba .
```

O, de una vez con sus 6 comprobaciones: `sh docker/tests/verificar-imagen.sh`. Requiere el demonio de Docker activo.

## Problemas frecuentes

- `Cannot connect to the Docker daemon`: iniciar Docker Desktop y repetir.
- `terraform init` falla por red: se necesita acceso al registro público de Terraform; no hace falta cuenta de AWS.
- `pnpm install --frozen-lockfile` falla: el `pnpm-lock.yaml` no coincide con `package.json`; ejecutar `pnpm install` y revisar el cambio.
- `terraform test` falla con "undeclared resource": falta el recurso en `main.tf` (es el Red esperado en TDD).
