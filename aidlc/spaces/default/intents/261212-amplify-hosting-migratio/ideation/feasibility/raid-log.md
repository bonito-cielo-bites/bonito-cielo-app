# Registro RAID

Base: `ideation/intent-capture/intent-statement.md` y `feasibility-questions.md`.

## Riesgos (Risks)

| ID | Riesgo | Mitigación | Fuente |
|----|--------|------------|--------|
| R-1 | El MVP crece al incluir Docker y Terraform | Limitarlos al hosting; base de datos fuera del MVP | Q3, Q8 |
| R-2 | Costos o secretos expuestos al crear recursos en AWS | Confirmación explícita de la persona antes de cada acción en AWS | Q1, Q5 |

## Supuestos (Assumptions)

None.

## Problemas (Issues)

| ID | Problema | Fuente |
|----|----------|--------|
| I-1 | No existe cuenta de AWS | Q1 |

## Dependencias (Dependencies)

| ID | Dependencia | Responsable | Fuente |
|----|-------------|-------------|--------|
| D-1 | Cuenta de AWS y permisos para Amplify creados antes del despliegue | Quien pidió el cambio | Q7 |
| D-2 | Repositorio de GitHub conectado a Amplify | Quien pidió el cambio | Q2 |

## Assumptions & Open Questions

None.
