# Registro de restricciones

Base: `ideation/intent-capture/intent-statement.md` y `feasibility-questions.md`.

| ID | Tipo | Restricción | Fuente |
|----|------|-------------|--------|
| C-01 | Técnica | La app no tiene backend ni persistencia; todo vive en el estado de React | Verificado en el repo (`CLAUDE.md`) |
| C-02 | Técnica | Amplify construye desde el repositorio de GitHub y publica en cada cambio de `main` | Q2 |
| C-03 | Técnica | Se usarán Docker y Terraform (infraestructura como código) para el hosting; la base de datos queda para después | Q3, Q8 |
| C-04 | Organizacional | Todavía no existe una cuenta de AWS; la crea la persona que pidió el cambio antes del despliegue | Q1, Q7 |
| C-05 | Organizacional | Los cambios llegan a `main` por pull request; no hay otros bloqueos ni congelamientos | Q6 |
| C-06 | Regulatoria | Sin requisitos regulatorios ni de residencia de datos | Q4 |
| C-07 | Presupuesto y plazo | Sin fecha límite; capa gratuita o uso mínimo de Amplify | Q5 |

## Assumptions & Open Questions

None.
