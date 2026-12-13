# Resultados de pruebas

Ejecutado el 2026-12-12 desde la raíz del proyecto, sin credenciales y sin tocar AWS. Estado de la construcción: correcta. Estado de las pruebas: todas las ejecutadas pasan, incluidas las 6 de la imagen.

## 1. Construcción de la aplicación

| Comando | Código | Resultado |
|---|---|---|
| `pnpm install --frozen-lockfile && pnpm typecheck && pnpm build` | 0 | Compila 1587 módulos y genera `dist/` (JS 194 kB, CSS 23,6 kB) |

## 2. U1: u1-amplify-hosting

| Comando | Código | Resultado |
|---|---|---|
| `terraform -chdir=infra init -backend=false && terraform -chdir=infra test` | 0 | 6 pasan, 0 fallan |
| `terraform -chdir=infra/bootstrap init -backend=false && terraform -chdir=infra/bootstrap test` | 0 | 4 pasan, 0 fallan |
| Comprobaciones de `amplify.yml` (nodejs 20, `pnpm@9.15.0`, `pnpm build`, `baseDirectory: dist`, `frozen-lockfile`) | 0 | Pasan |
| Búsqueda de secretos en `infra`, `amplify.yml`, `.github`, `Dockerfile` y `docker`, con `.terraform/` excluido | 0 coincidencias | Pasa. Sin la exclusión, `grep` coincide con binarios de la caché del proveedor en `.terraform/`, que no son del repositorio y están ignorados por git |
| `terraform fmt -check -recursive infra && validate` en ambas raíces | 0 | Configuración válida |

## 3. U2: u2-ci-pipeline

| Comprobación | Código | Resultado |
|---|---|---|
| 1. YAML válido (`ruby -ryaml`; `python3 yaml` no está instalado) | 0 | Válido, también `amplify.yml` y `docker-compose.yml` |
| 2 a 9 (disparadores, OIDC sin llaves, `apply` solo en `main`, versión fija, acciones fijadas, secretos y variables, concurrencia, `apply tfplan`) | 0 | Pasan |
| 10. `pnpm install`, `typecheck`, `build` | 0 | Pasa (sección 1) |

## 4. U3: u3-docker

| Comprobación | Código | Resultado |
|---|---|---|
| 5 revisiones estáticas (sin `latest`, `frozen-lockfile`, servicio de desarrollo, perfil `prod` con 8080, `.dockerignore`) | 0 | Pasan |
| `docker compose config -q` y `docker compose --profile prod config -q` | 0 | Válidos |
| `sh -n docker/tests/verificar-imagen.sh` | 0 | Sintaxis válida |
| `sh docker/tests/verificar-imagen.sh` (6 comprobaciones de imagen) | 0 | Las 6 pasan (ejecutado al retomar, con Docker activo): la imagen se construye, `/` y una ruta inexistente responden 200, el proceso corre con uid 101, solo se sirve `dist/`, escucha en 8080 |

El primer intento quedó detenido en `docker-credential-desktop get` (Docker esperando el Llavero). Se detuvo y se repitió con `DOCKER_CONFIG` temporal sin almacén de credenciales; las imágenes son públicas. La configuración de Docker de la persona no se cambió.

## 5. Integración

Las 3 fronteras comprobables aquí pasan (parámetros del estado, variables de Terraform, Node y pnpm de `amplify.yml`). Ver `integration-test-instructions.md`.

## Fallo aceptado por la persona

La persona eligió "Accept failure" (2026-12-12). Quedan sin cumplir o sin verificar: T10 (cobertura no medible), T12 (URL y logins, tras el primer `apply`), T13 (política del bucket) y T14 (token en el estado). Ningún umbral se bajó ni se desactivó. No hubo loop-back (0 de 3).

## 6. Totales

- Pruebas de `terraform test`: 10 pasan, 0 fallan, 0 omitidas.
- Comprobaciones estáticas y de integración ejecutadas: todas pasan.
- Imagen de Docker: 6 comprobaciones pasan.
- Al retomar, Terraform 1.17.3 (`required_version >= 1.17`): `fmt`, `validate` y `test` pasan (6 y 4). El Terraform local 1.15.5 ya no cumple el requisito, así que se usó un binario 1.17.3 verificado por SHA256 en una carpeta temporal.
- Después de la revisión de las unidades cambiaron, a pedido de la persona: el token en los pasos del workflow, `scripts/tf.sh`, `-U` del Llavero y Terraform 1.17.3.
- Cobertura de líneas: no medible, no se reporta porcentaje.
- `src/` sin cambios (`git diff -- src` vacío).
