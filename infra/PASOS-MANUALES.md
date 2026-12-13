# Pasos manuales y estado

Estos pasos los haces tú en tu computador y en las consolas de AWS y GitHub. Ninguna sesión de Claude toca AWS. El detalle de cada comando está en `infra/README.md`.

Actualizado: 2026-12-12.

## Dónde estamos

| Qué | Estado |
|---|---|
| Código de `amplify.yml`, `infra/`, `infra/bootstrap/` (U1) | Hecho y aprobado |
| Workflow de GitHub Actions (U2) | Hecho y aprobado; falta fijar acciones por SHA |
| Dockerfile de producción y compose (U3) | Hecho; la imagen pasa sus 6 comprobaciones |
| CI de pull requests (`ci.yml`: app, Terraform, Docker) | Escrita; nunca ejecutada en GitHub |
| Publicación | PR #3 fusionado (solo AI-DLC); PR #4 abierto con la migración |
| Cuenta de AWS y todos los pasos de abajo | Pendiente (tuyos) |

Antes de los pasos: `brew upgrade terraform` (el repositorio pide 1.17 o superior).

Después de que la CI corra una vez en GitHub, marca los jobs `App`, `Terraform` y `Docker` como obligatorios en la protección de la rama `main` (Settings, Branches).

## Cuando estés en el computador con AWS

Haz los pasos en este orden; cada uno depende del anterior.

- [ ] 1. Tener una cuenta de AWS y credenciales propias en la terminal (`aws sts get-caller-identity` responde). No las pegues en el chat.
- [ ] 2. Crear el bucket del estado: `infra/README.md`, sección 1 (`infra/bootstrap/`). Guarda el nombre del bucket.
- [ ] 3. Crear el token de GitHub (sección 2 del README) y guardarlo en el Llavero de macOS con `security add-generic-password -U -a "$USER" -s bonito-github-token -w`; no en un archivo, ni en `.env`, ni en `.zshrc`.
- [ ] 4. Primer `apply` de `infra/` a mano (sección 3 del README) con `scripts/tf.sh init`, `plan` y `apply`: el script lee el token del Llavero solo para ese comando.
- [ ] 5. Primer build en la consola de Amplify y comprobar la URL, con `laura` y `cafeto1` (sección 4). Con esto se cierra FR5.1.
- [ ] 6. Crear el proveedor OIDC y el rol del pipeline (README, sección Pipeline, pasos 1 a 3).
- [ ] 7. Crear las variables `AWS_ROLE_ARN`, `TF_STATE_BUCKET`, `TF_STATE_KEY` y el secreto `AMPLIFY_GITHUB_TOKEN` en GitHub (pasos 4 y 5).
- [ ] 8. Fijar las acciones del workflow por SHA (README, pendientes de endurecimiento).
- [ ] 9. Pedir a Claude que agregue la política del bucket de estado (NFR1.3) ahora que existe el nombre del rol.
- [ ] 10. Fusionar el pull request: el workflow corre `plan` y `apply` por primera vez en GitHub.

## Decisiones tuyas pendientes

- **Política del bucket (NFR1.3):** limitar el acceso a tu usuario y al rol del pipeline. Necesita el nombre del rol, así que va después del paso 6.
- **Token en el estado (NFR1.2):** el proveedor no admite variable efímera. Opciones: aceptarlo (hoy), usar un token de grano fino de solo lectura y rotarlo, o conectar Amplify a GitHub desde su consola (GitHub App) y quitar el token de Terraform. Esto último cambia el diseño de U1.
- **Plan en pull requests:** con confianza solo a `main`, el `plan` de un PR falla. Agrega el `sub` de `pull_request` al rol si lo quieres.
