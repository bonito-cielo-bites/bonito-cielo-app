# Mapa de requisitos a unidades

No hay `stories.md` (User Stories se omitió), así que las filas se identifican por requisito `FR{n}.{m}`.

| Requisito | Unit ID | Directorio |
|---|---|---|
| FR1.1 | U1 | u1-amplify-hosting |
| FR1.2 | U1 | u1-amplify-hosting |
| FR1.3 | U1 | u1-amplify-hosting |
| FR2.1 | U1 | u1-amplify-hosting |
| FR2.2 | U1 | u1-amplify-hosting |
| FR2.3 | U1 | u1-amplify-hosting |
| FR3.1 | U2 | u2-ci-pipeline |
| FR3.2 | U2 | u2-ci-pipeline |
| FR4.1 | U3 | u3-docker |
| FR4.2 | U3 | u3-docker |
| FR5.1 | U1 | u1-amplify-hosting |
| FR6.1 | none | Sin unidad |

## Filas que abarcan varias unidades

- FR6.1 (la app no cambia) es una restricción que cumplen las tres unidades: ninguna modifica `src/`. No lo construye ninguna unidad, por eso su fila dice `none`; en `traceability.json` queda como `Deferred`.
- FR5.1 se construye y se comprueba en U1. Cuando U2 se agrega, se repite la misma comprobación tras el primer `apply` del pipeline.

## Orden de implementación dentro de cada unidad

- U1: primero la comprobación que falla (`terraform validate`, `pnpm build`), luego `amplify.yml`, luego el módulo de Terraform, luego el paso de arranque del backend. [TDD, `team-practices.md`]
- U2: primero un `terraform validate` del workflow y su plan, luego el workflow.
- U3: primero `docker build` que falla, luego el `Dockerfile` de producción y los cambios de compose.

## Verificación de cobertura

Los 12 identificadores `FR{n}.{m}` tienen fila, y cada unidad tiene al menos una.
