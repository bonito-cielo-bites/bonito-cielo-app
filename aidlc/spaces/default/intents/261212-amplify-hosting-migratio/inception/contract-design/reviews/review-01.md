## Review

**Verdict:** READY
**Reviewer:** aidlc-architecture-reviewer-agent
**Date:** 2026-12-12T05:43:29Z
**Iteration:** 1
**Verdict Dictated:** no

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Major | aidlc/spaces/default/intents/261212-amplify-hosting-migratio/inception/contract-design/contract-summary.md > C1 `inputs` and Open questions (tercera fila) | Terraform necesita el token de GitHub para conectar Amplify al repositorio. Ese token no aparece en las `inputs` de C1 ni en los contratos. Cuando U2 ejecute `terraform apply`, el token tiene que llegarle de alguna forma, y la sección de preguntas abiertas solo dice que la persona lo guarda. Sin eso, U1 y U2 pueden implementarlo de manera distinta, o alguien puede guardar el token en el repositorio y romper NFR1. | Añadir a las `inputs` de C1 una variable sensible para el token, por ejemplo `github_access_token`. Indicar cómo la recibe U2: variable del repositorio o secreto cifrado de Actions, o `TF_VAR_`. Indicar también que nunca aparece en el código ni en el estado público. | New |
| R-02 | Minor | contract-summary.md > C1 `backend_variables` | Los valores de `bucket`, `key` y `use_lockfile` no tienen una fuente definida, y solo `region` tiene valor. No se dice si U2 los lee de variables del repositorio, de un `backend.hcl` versionado o de otro sitio. Además, `region` aparece dos veces, como variable del backend y como `aws_region`. | Fijar un único origen para los valores del backend (un `backend.hcl` sin secretos o variables del repositorio) y una sola fuente para la región. | New |
| R-03 | Minor | contract-summary.md > C2 | No se acota la política de confianza del rol. Falta decir qué repositorio y qué rama pueden asumirlo (`sub` de OIDC), y si `plan` corre en pull requests con permisos de solo lectura. El texto tampoco aclara si `apply` solo corre en `main`. Las preguntas abiertas ya cubren los permisos mínimos del rol, pero no esta restricción. | Añadir a C2 la restricción de `sub` (`repo:<org>/bonito-cielo-app:ref:refs/heads/main`) y la regla de que `apply` corre solo en `main`. | New |
| R-04 | Minor | contract-summary.md > C1 `outputs` | `amplify_app_url` figura como salida, pero ninguna unidad la consume en el contrato. U2 no la usa y la comprobación FR5.1 está dentro de U1. Además, si Amplify queda conectado a la rama, compila por su cuenta tras cada push, y eso se solapa con el `apply` de U2. | Indicar quién consume `amplify_app_url` (por ejemplo, el paso de verificación o el resumen del workflow). Aclarar que el disparo del build de Amplify es independiente del `apply`. | New |

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| Revisión manual de referencias (FR2.3, FR3.1, FR3.2, NFR1, NFR2, FR5.1; U1 y U2) | Las referencias resuelven. El grafo U2 hacia U1 es acíclico y coincide con `unit-of-work-dependency.md`. | Los dos contratos cubren la única frontera entre unidades. U3 no tiene contrato y no necesita ninguno. |

### Summary

Los contratos son coherentes con las unidades y el grafo, y no hay ciclos ni referencias rotas. El hueco principal está en C1: falta el token de GitHub como entrada del contrato, y conviene cerrarlo antes de Code Generation. Los demás puntos son aclaraciones menores.
