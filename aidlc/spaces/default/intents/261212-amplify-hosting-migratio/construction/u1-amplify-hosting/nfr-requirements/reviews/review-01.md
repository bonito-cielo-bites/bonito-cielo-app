## Review

**Verdict:** READY
**Reviewer:** aidlc-architecture-reviewer-agent
**Date:** 2026-12-12T13:59:09Z
**Iteration:** 1
**Verdict Dictated:** no

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Major | aidlc/spaces/default/intents/261212-amplify-hosting-migratio/construction/u1-amplify-hosting/nfr-requirements/security-requirements.md > NFR1.2 | NFR1.2 exige que el token de GitHub llegue como variable `ephemeral` y no quede en el estado. Pero un valor efímero solo puede ir a un argumento de solo escritura (write-only) del recurso. NFR1.2 no declara la versión mínima de Terraform ni que el proveedor de AWS tenga un argumento así para el token de Amplify. Si no existe, el diseño falla en `plan`. La salida prevista (volver a preguntar) deja sin resolver la decisión de seguridad que era el hallazgo Major R-01 de Contract Design. NFR1.2 tampoco dice quién aporta el token en el primer `apply`, que ocurre antes de que exista el pipeline de U2. | Antes de aprobar, fijar una alternativa ya decidida si el argumento write-only no existe (por ejemplo, la opción A de Q1, o aceptar una variable sensible con el riesgo registrado). Añadir a NFR3.2 la versión mínima de Terraform necesaria para variables efímeras. Indicar en NFR1.2 cómo se entrega el token en el primer `apply` manual. | New |
| R-02 | Minor | aidlc/spaces/default/intents/261212-amplify-hosting-migratio/construction/u1-amplify-hosting/nfr-requirements/tech-stack-decisions.md > tabla NFR3.1, NFR3.2, NFR3.3, NFR5.1 | La tabla de tecnología no tiene criterio de aprobado, a diferencia de `security-requirements.md`. NFR3.1 (Node 20 y pnpm 9.15.0 en `amplify.yml`) y NFR3.2 (versiones acotadas y lockfile versionado) no dicen cómo se verifican. NFR3.3 repite NFR1.4. | Añadir una columna de criterio verificable a cada fila. Ejemplos: `amplify.yml` contiene las versiones exactas, y `.terraform.lock.hcl` está en git. Quitar o referenciar la duplicación de NFR3.3 con NFR1.4. | New |
| R-03 | Minor | aidlc/spaces/default/intents/261212-amplify-hosting-migratio/construction/u1-amplify-hosting/nfr-requirements/security-requirements.md > NFR1.3 y Consideraciones de amenaza | NFR1.3 pide acceso al bucket de estado para el rol del pipeline, pero ese rol lo crea U2 (contrato C2). U1 depende de un recurso de otra unidad sin que aparezca como entrada. El criterio de aprobado verifica la declaración del bucket, pero el bucket nace en el paso de arranque manual, que no es Terraform. No queda dicho cómo se comprueba. | Declarar en NFR1.3 cómo se referencia el rol del pipeline (por ejemplo, política añadida cuando U2 aplique, o ARN como entrada). Indicar que el criterio se verifica sobre el script o documento de arranque. | New |
| R-04 | Minor | aidlc/spaces/default/intents/261212-amplify-hosting-migratio/construction/u1-amplify-hosting/nfr-requirements/security-requirements.md > NFR4.1 | El NFR4 original dice "capa gratuita o uso mínimo". NFR4.1 solo comprueba la lista de recursos en el `plan`, no el costo. Los minutos de build, el almacenamiento y la transferencia de Amplify no tienen umbral ni alerta. | Añadir un umbral o una nota explícita de que el costo se acepta sin monitoreo. Opcionalmente, un presupuesto de AWS gestionado con Terraform. | New |
| R-05 | Minor | aidlc/spaces/default/intents/261212-amplify-hosting-migratio/construction/u1-amplify-hosting/nfr-requirements/security-requirements.md > NFR1.1 | El patrón de búsqueda solo cubre llaves de AWS (`AKIA`, `aws_secret_access_key`). El secreto con más riesgo en esta unidad es el token de GitHub, y su patrón (`ghp_`, `github_pat_`) no se busca. | Ampliar el criterio con los patrones de token de GitHub. | New |

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| traceability.json (comprobación manual) | NFR1 a NFR5 cubiertos por NFR1.1 a NFR1.4, NFR2.1 y NFR2.2, NFR3.1 a NFR3.3, NFR4.1 y NFR5.1. Todos los IDs derivados existen en los artefactos. | La cobertura es completa y las referencias resuelven. No hay IDs huérfanos. |

### Summary

La cobertura de NFR1 a NFR5 es completa y coherente con el tipo `packaging`. El riesgo principal es NFR1.2: la viabilidad de la variable efímera con Amplify no está resuelta y falta decidir la alternativa y quién da el token en el primer `apply`. Hay un Major y los demás hallazgos son Minor, así que el resultado es READY con la recomendación de resolver NFR1.2 antes de aprobar.
