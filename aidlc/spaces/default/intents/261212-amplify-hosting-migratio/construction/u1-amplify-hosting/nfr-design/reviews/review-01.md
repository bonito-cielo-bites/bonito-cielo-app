## Review

**Verdict:** READY
**Reviewer:** aidlc-architecture-reviewer-agent
**Date:** 2026-12-12T14:10:10Z
**Iteration:** 1
**Verdict Dictated:** no

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Major | aidlc/spaces/default/intents/261212-amplify-hosting-migratio/construction/u1-amplify-hosting/nfr-design/traceability.json > coverage NFR1.2 | NFR1.2 está marcado `OK` hacia SD2 y SD3. Pero su criterio de aprobado (el token no aparece en el estado) queda incumplido si se aplica el plan B decidido en Q1. El diseño solo cubre el caso en que el proveedor acepte el valor efímero, que aún no está comprobado. SD2 deja la elección entre las dos vías para la construcción, y SD2 no dice quién toma esa decisión ni cuándo. | Marcar NFR1.2 como cubierto con condición o como desviación aceptada. Escribir en SD2 que, si se aplica el plan B, el criterio de NFR1.2 se sustituye por "el token está marcado `sensitive` y el bucket tiene las protecciones de SD4". Indicar quién registra qué vía se usó. | New |
| R-02 | Minor | aidlc/spaces/default/intents/261212-amplify-hosting-migratio/construction/u1-amplify-hosting/nfr-design/security-design.md > SD2 / SD3 | NFR1.2 pedía que el token viniera de un secreto cifrado de GitHub Actions. El diseño solo cubre el primer `apply` hecho por la persona (SD3). No dice cómo llega el token cuando el pipeline de U2 ejecute `apply`. Hay un hueco entre U1 y U2. | Añadir una nota de traspaso a U2: el token viene de un secreto de GitHub Actions como `TF_VAR_...`. | New |
| R-03 | Minor | aidlc/spaces/default/intents/261212-amplify-hosting-migratio/construction/u1-amplify-hosting/nfr-design/security-design.md > SD4 / SD7 | El bucket de estado y su política se crean en el "paso de arranque documentado", fuera de `infra/`. Eso no se puede verificar con `terraform validate`. SD4 permite el acceso al "rol del pipeline", que no existe hasta U2. SD8 lo lista dentro del módulo, lo que contradice SD7. | Aclarar dónde vive el arranque (por ejemplo `infra/bootstrap/`) y cómo se verifica. Indicar que la política se amplía con el rol del pipeline en U2. | New |
| R-04 | Minor | aidlc/spaces/default/intents/261212-amplify-hosting-migratio/construction/u1-amplify-hosting/nfr-design/security-design.md > Riesgo residual aceptado | El riesgo residual no menciona que el token también queda visible en la sesión de la persona (`TF_VAR_...`, historial del shell). La rotación del token se menciona sin dueño ni frecuencia. | Añadir una instrucción para no dejar el token en el historial del shell. Asignar el responsable de la rotación. | New |

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| Cruce de `traceability.json` contra `security-design.md` | Los 7 NFR (1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 4.1) se mapean a SD1 a SD8, y todos esos IDs existen | La trazabilidad es válida. Queda el matiz semántico de NFR1.2 en el hallazgo Major |

### Summary

El diseño es implementable y la trazabilidad resuelve. El hallazgo principal es que NFR1.2 aparece como `OK` aunque el plan B elegido por la persona incumple su criterio de aprobado. Conviene registrarlo como desviación aceptada antes de aprobar.
