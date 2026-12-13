## Review

**Verdict:** READY
**Reviewer:** aidlc-architecture-reviewer-agent
**Date:** 2026-12-12
**Iteration:** 1
**Verdict Dictated:** no

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Major | .github/workflows/infra.yml > on.pull_request y paso "Autenticar en AWS por OIDC"; infra/README.md > Pipeline, paso 2 | El workflow corre en cada pull request y asume el rol antes de `plan`. Pero la política de confianza que documenta el README limita el `sub` a `ref:refs/heads/main`. Con esa política (la que se recomienda por defecto) el paso OIDC falla en todo pull request y el `plan` de PR nunca corre. La condición "plan en PR" solo funciona si la persona agrega el `sub` de `pull_request`, y eso se presenta como opcional. | Hacer coherentes el disparador y la confianza: indicar en el README que el `sub` `repo:<org>/<repo>:pull_request` es necesario para que corra el `plan` de PR, o quitar el disparador `pull_request`. Dejar claro que, sin esa línea, el check de PR queda en rojo. | New |
| R-02 | Minor | .github/workflows/infra.yml > env TF_VAR_github_token | El secreto se expone como variable de entorno a todo el job, incluido el PR. No hay fuga directa: la variable es `sensitive`, no hay `echo` ni subida de `tfplan` como artefacto, y los forks no reciben secretos. Aun así, `tfplan` en disco contiene el token. | Mantener el `tfplan` fuera de cualquier `upload-artifact` y anotarlo en el README. Opcional: limitar `TF_VAR_github_token` al paso de `plan`. | New |
| R-03 | Minor | .github/workflows/infra.yml > `uses:` | Las acciones están fijadas a versión mayor (`@v4`, `@v3`), no a SHA. Cumple la comprobación 6, pero una etiqueta móvil en un workflow con permiso `id-token: write` es un riesgo de cadena de suministro. | Considerar fijar a SHA, o registrarlo como riesgo aceptado. | New |
| R-04 | Minor | construction/u2-ci-pipeline/code-generation/traceability.json > coverage | Solo cubre FR3.1 y FR3.2. NFR1 y NFR3 se verifican en las comprobaciones 3, 5 y 7, pero no aparecen en la trazabilidad. | Agregar NFR1 y NFR3 a `upstream_ids` y `coverage`. | New |
| R-05 | Minor | construction/u2-ci-pipeline/code-generation/code-summary.md > Resultados de pruebas | El resumen es honesto: declara la comprobación 1 sin ejecutar, el workflow nunca corrido y la cobertura no medible. Pero los puntos para la persona no mencionan que el PR queda en rojo con la política main-only (ver el Major). | Añadir esa advertencia a "Puntos para la persona". | New |

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| Lectura estática de infra.yml | OIDC con `id-token: write` y `role-to-assume` desde `vars.AWS_ROLE_ARN`. Sin llaves de acceso ni ARN o cuenta literales. `apply` con `if: push && ref == refs/heads/main`. `terraform apply tfplan` en el mismo job que el `plan`, así que el archivo existe. `concurrency` con grupo fijo y `cancel-in-progress: false`. Terraform fijado en 1.15.5. | Cumple FR3.1, FR3.2, NFR1 y NFR3. Coherente con C1: `infra/` con `-backend-config` de bucket, key y region, y `backend.tf` con `use_lockfile`. Coherente con C2: ARN del rol como variable del repositorio. |
| Contraste con U1 | `github_token` es `sensitive` y `repositorio` no tiene valor por defecto. El workflow aporta ambos. | Las variables de entrada de U1 se resuelven. |
| Ejecución real | No ejecutada (no se toca AWS ni GitHub). Comprobación 1 sin correr, según code-summary. | Pendiente, correctamente declarado. |

### Summary

El workflow cumple los requisitos de seguridad y control: OIDC sin llaves, `apply` solo en push a `main` con el plan guardado, concurrencia serializada y sin literales. code-summary.md declara con honestidad lo que no se probó. El único punto relevante es la incoherencia entre el plan de pull request y la política de confianza por defecto del README. Con un Major y ningún Critical, el veredicto es READY.
