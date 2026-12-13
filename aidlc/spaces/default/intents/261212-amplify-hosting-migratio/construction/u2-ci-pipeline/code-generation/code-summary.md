# Resumen de código: u2-ci-pipeline

## Qué se construyó

| Ruta | Qué es |
|---|---|
| `.github/workflows/infra.yml` | Workflow de GitHub Actions: en pull request a `main` ejecuta `fmt`, `init`, `validate` y `plan`; al fusionar a `main` (push) además ejecuta `apply tfplan`. Se autentica por OIDC (`id-token: write`, `role-to-assume: vars.AWS_ROLE_ARN`), Terraform 1.15.5, acciones fijadas a versión mayor, runner `ubuntu-24.04`, `concurrency` con grupo fijo y `cancel-in-progress: false` |
| `infra/README.md` | Se agregó la sección "Pipeline" con los pasos manuales de la persona (proveedor y rol OIDC, variables `AWS_ROLE_ARN`, `TF_STATE_BUCKET`, `TF_STATE_KEY`, secreto `AMPLIFY_GITHUB_TOKEN`); solo marcadores, sin valores reales |

No se tocó `src/` ni ningún `.tf`.

## Resultados de pruebas (todas locales y estáticas)

- Red: sin el archivo, las comprobaciones con `grep` fallaron (exit 2, archivo inexistente).
- Green y Refactor: comprobaciones 2 a 9 pasan. La 5 falló una vez porque `ubuntu-latest` contiene "latest"; se cambió a `ubuntu-24.04`.
- Comprobación 10 (`pnpm install --frozen-lockfile`, `typecheck`, `build`): pasa.
- Búsqueda de literales (`[0-9]{12}`, `arn:aws`): sin coincidencias.

## No ejecutado o no probado

- **Comprobación 1 (YAML válido)**: no se pudo correr; el módulo `yaml` de Python no está instalado y no se instaló nada. La validez del YAML solo se revisó leyendo el archivo.
- **El workflow nunca se ejecutó** y no se probó la asunción del rol en AWS: requiere que la persona cree el rol, las variables y el secreto. Esta sesión no toca AWS ni GitHub Actions.
- Cobertura de líneas: no medible para un workflow; el piso de 80 % del alcance mvp queda sin medir.

## Puntos para la persona

- La condición de confianza del rol limitada a `main` impide que el `plan` de un pull request asuma el rol. El README sugiere agregar el `sub` de `pull_request` si se quiere plan en PR.
- La política de permisos del rol (NFR1.3) es decisión de la persona.
- Los pull requests desde forks no reciben el secreto ni pueden asumir el rol.
- El token de GitHub llega por secreto de Actions y queda en el estado (plan B de U1).

## Desviaciones del plan

1. `runs-on: ubuntu-24.04` en lugar de `ubuntu-latest`, para pasar la comprobación 5.
2. Las comprobaciones 3 y 6 usan `grep -E` con `|` en lugar de `\|`.
