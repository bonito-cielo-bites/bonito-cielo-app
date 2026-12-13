# Puertas de calidad

Fuentes: `build-and-test-summary.md`, `test-results.md` y `code-summary.md`.

| Puerta | Job | Falla cuando | Bloquea la fusión |
|---|---|---|---|
| Tipos y build de la app | `app` | `typecheck` o `build` terminan distinto de 0 | Sí, al marcarlo obligatorio |
| Formato, validación y pruebas de Terraform | `terraform` | `fmt`, `validate` o `test` fallan | Sí, al marcarlo obligatorio |
| Imagen de producción | `docker` | Alguna de las 6 comprobaciones falla | Sí, al marcarlo obligatorio |

## Lo que no se exige

- **Cobertura del 80 %:** no hay herramienta de cobertura para Terraform, el workflow ni los Dockerfile, y la app no tiene suite de pruebas. No se configura una puerta que no mida nada; queda como pendiente aceptado.
- **Lint y análisis de seguridad:** ESLint y Prettier están afirmados en `team.md` pero no configurados en el repositorio; quedan fuera de este trabajo.

## Despliegue

Ningún job de `ci.yml` despliega. El despliegue de infraestructura sigue en `infra.yml` y el de la app en Amplify.
