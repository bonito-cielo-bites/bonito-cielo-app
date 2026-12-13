# Configuración de CI

Fuentes: `code-summary.md` de las unidades, `build-and-test-summary.md` y `test-results.md`.

## Workflows

| Archivo | Cuándo corre | Qué hace | Credenciales |
|---|---|---|---|
| `.github/workflows/ci.yml` (nuevo) | Cada pull request a `main` | Tres jobs en paralelo: `app`, `terraform`, `docker` | Ninguna |
| `.github/workflows/infra.yml` (U2) | Pull request y push a `main` cuando cambia `infra/` | `plan` y, al fusionar, `apply` | Rol OIDC y secreto del token |

## Jobs de `ci.yml`

Los jobs no dependen entre sí, así que GitHub los ejecuta en paralelo. Respuesta a Q1: app, Terraform y Docker.

- **app:** Node 20 y pnpm 9.15.0 por `corepack`; `pnpm install --frozen-lockfile`, `typecheck`, `build`.
- **terraform:** Terraform 1.17.3; `fmt -check`, y `init -backend=false`, `validate` y `test` (proveedor simulado) en `infra/` e `infra/bootstrap/`.
- **docker:** `sh docker/tests/verificar-imagen.sh` (6 comprobaciones).

Sin filtros de rutas, para que los checks obligatorios reporten en todo pull request. `permissions: contents: read`. La concurrencia cancela la ejecución anterior del mismo pull request.

## Ramas y artefactos

Pull request a `main`. No hay repositorio de artefactos: Amplify construye y publica `dist/`; la imagen de Docker no se publica.

## Pasos de la persona

Para que los jobs bloqueen la fusión hay que marcarlos como obligatorios en la protección de la rama `main` (GitHub, Settings, Branches). Esta sesión no cambia la configuración del repositorio.

## Limitaciones

El workflow no se ha ejecutado en GitHub. Sus comandos se probaron en local. Las acciones están fijadas por versión mayor, no por SHA.
