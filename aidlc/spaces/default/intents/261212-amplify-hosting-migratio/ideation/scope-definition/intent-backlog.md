# Backlog de la intención (proto-unidades)

Base: `scope-document.md`, `ideation/intent-capture/intent-statement.md` y `ideation/feasibility/constraint-register.md`. Prioridad con MoSCoW: las cuatro capacidades son indispensables (Must). [Q2]

| Orden | Proto-unidad | Prioridad | Depende de | Source |
|-------|--------------|-----------|------------|--------|
| 1 | Docker para el hosting | Must | Nada | [Q2] [Q3] |
| 2 | Terraform (infraestructura como código) para el hosting | Must | Docker | [Q2] [Q3] |
| 3 | Configuración de Amplify en el repo (build desde GitHub) | Must | Terraform | [Q2] [Q3] |
| 4 | Despliegue real accesible por una URL de Amplify | Must | Cuenta de AWS creada (D-1), Terraform, configuración de Amplify | [Q2] [Q3] |

## Mapa de flujo de valor

Docker y Terraform preparan el hosting; la configuración de Amplify define cómo se construye la app; el despliegue real entrega la URL accesible, que es el resultado de éxito. [Q3] (resultado de éxito del `intent-statement.md`)

## Assumptions & Open Questions

None.
