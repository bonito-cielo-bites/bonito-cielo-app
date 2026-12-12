# Resumen de código: u3-docker

## Importante: la imagen no se construyó ni se probó

El demonio de Docker no estaba activo en este computador (`docker version` mostró el cliente 29.4.3 y ningún servidor). No se inició Docker ni se instaló nada. Por eso:

- Las 6 comprobaciones de la imagen (`sh docker/tests/verificar-imagen.sh`) **no se ejecutaron**. Ninguna se da por pasada.
- El `Dockerfile` nunca se construyó; su Green no está verificado. El plan marca el Step 8 (Refactor, que exige volver a correr el script) sin tickear.
- En el Red, el script falló por el demonio inactivo ("Cannot connect to the Docker daemon"), no por la ausencia del `Dockerfile`, que era el Red previsto.

Para cerrar la unidad: iniciar Docker y ejecutar `sh docker/tests/verificar-imagen.sh`.

## Archivos creados o modificados

| Ruta | Qué es |
|---|---|
| `Dockerfile` | Imagen de producción en dos etapas: `node:20-alpine` con `corepack` y pnpm 9.15.0, `pnpm install --frozen-lockfile` y `pnpm build`; etapa final `nginxinc/nginx-unprivileged:1.28.0-alpine` con solo `dist/` |
| `docker/nginx.conf` | Configuración del servidor en el puerto 8080 con la regla de volver a `index.html` de la SPA |
| `docker/tests/verificar-imagen.sh` | Script `sh` con las 6 comprobaciones de la imagen; limpia contenedor e imagen aunque falle |
| `Dockerfile.dev` | `corepack prepare pnpm@9.15.0` y `pnpm install --frozen-lockfile` |
| `docker-compose.yml` | El servicio `app` no cambió; se agregó `app-prod` bajo el perfil `prod`, con puerto 8080:8080 y comprobación de salud |
| `.dockerignore` | Se agregaron `infra`, `aidlc`, `.claude`, `.terraform`, `*.tfstate`, `*.tfstate.*`, `*.tfvars` y `.env*` |

No se modificó `src/` (FR6.1).

## Resultados de pruebas

- Revisiones estáticas: en el Red fallaron las revisiones 2, 4 y 5 (las que dependían del cambio); las revisiones 1 y 3 ya se cumplían (la 1 pasaba de forma trivial porque `Dockerfile` no existía). En el Green las 5 pasan.
- `docker compose config -q` y `docker compose --profile prod config -q`: válidos.
- `sh -n docker/tests/verificar-imagen.sh`: sintaxis válida.
- Imagen: sin ejecutar (ver arriba).

## Decisiones clave

- Etiqueta `nginxinc/nginx-unprivileged:1.28.0-alpine`: se comprobó que existe en Docker Hub con su API; no se pudo verificar con un `pull` real. Si el `pull` falla al construir, hay que ajustar la etiqueta.
- El usuario del contenedor es el de la imagen sin privilegios (no root) y el puerto es 8080.

## Cobertura

Estos archivos no tienen herramienta de cobertura de líneas, así que no se reporta porcentaje. El piso de 80 % del alcance mvp queda como no medible.

## Pruebas escritas pero no ejecutadas en esta etapa

- Las 6 comprobaciones de la imagen: Docker inactivo.
- La ejecución en CI antes de fusionar: el pipeline de U2 todavía no existe.

## Desviaciones del plan

1. Pasos 4, 5 y 8: Red y Green de la imagen sin ejecutar (demonio inactivo).
2. El comando de verificación aprobado de la intención no incluye Docker; solo se confirmó que `src/` no cambió y que `typecheck` no reporta errores.
