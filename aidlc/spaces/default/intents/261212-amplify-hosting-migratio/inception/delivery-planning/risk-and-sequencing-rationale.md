# Justificación del orden y los riesgos

Un Bolt es una pasada de construcción sobre una o más unidades de trabajo que termina en algo que funciona. El esqueleto andante (Cockburn) es la primera unidad entregando la rebanada mínima que funciona de punta a punta.

## Heurística usada

Esqueleto primero (Cockburn), sin puntaje formal tipo WSJF (valor y urgencia divididos entre tamaño). Con tres unidades pequeñas y una sola dependencia, un modelo de puntaje no cambia el orden. [Q1]

## Por qué este orden

- B1 va primero porque es el esqueleto andante que el equipo afirmó (`team.md`) y porque prueba lo que más importa: que la app se construye y se sirve en Amplify. [Q1]
- B2 va después de B1 porque el pipeline ejecuta el Terraform que entrega B1 y usa el bucket de estado de su arranque (contrato C1).
- B3 es independiente (Amplify no usa la imagen todavía), así que no tiene lugar fijo y puede ir en paralelo. [Q3]
- El orden respeta el grafo: B2 viene después de B1 y no hay desviación del orden topológico.

## Riesgos

| Riesgo | Efecto | Bolt | Qué hacemos |
|---|---|---|---|
| El primer `apply` falla por permisos de AWS o por el bucket de estado | B1 no entrega la URL | B1 | El arranque queda documentado y se valida con `terraform validate` antes de la persona ejecutar el `apply` |
| El build en Amplify falla por versión de Node o pnpm | La URL no carga | B1 | Versiones fijas en `amplify.yml` (NFR3) |
| Doble despliegue al fusionar a `main` (Amplify y pipeline) [Q5] | Builds duplicados, estado inconsistente | B2 | Decidir en el diseño de infraestructura si Amplify construye solo tras el `apply` |
| El token de GitHub llega a un lugar equivocado | Fuga de credencial (NFR1) | B1, B2 | Variable sensible por secreto cifrado; nunca en el repositorio (revisión R-01 de Contract Design) |
| El rol de OIDC es demasiado permisivo | Riesgo de seguridad | B2 | Limitar el `sub` a este repositorio y a `main` (revisión R-03 de Contract Design) |

## Hallazgos de revisión aceptados que condicionan el plan

Las revisiones de Units Generation (R-01 a R-03) y de Contract Design (R-01 a R-04) quedaron aceptadas como riesgo por la persona. Los que afectan este plan son el token de GitHub, la confianza OIDC y el doble despliegue; entran como riesgos arriba.
