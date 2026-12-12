# Plan de generación de código: u3-docker

## Summary

- Builds: mejoras al entorno de desarrollo con Docker (`Dockerfile.dev`, `docker-compose.yml`) y una imagen de producción que sirve `dist/` con un servidor web sin privilegios
- Touches: `Dockerfile` (nuevo), `docker/nginx.conf` (nuevo), `docker/tests/verificar-imagen.sh` (nuevo), `Dockerfile.dev`, `docker-compose.yml`, `.dockerignore`; no toca `src/`
- Tests: 11 comprobaciones: 6 sobre la imagen construida y en ejecución, y 5 revisiones estáticas de los archivos de Docker

Fuentes: `unit-of-work.md` (sección U3), `requirements.md` (FR4.1, FR4.2, FR6.1, NFR1, NFR3, NFR5) y `unit-of-work-dependency.md` (U3 es independiente). Functional Design, NFR Requirements, NFR Design e Infrastructure Design se omitieron para esta unidad: las decisiones de tecnología quedan en este plan, que la persona aprueba.

Regla del proyecto: esta sesión no despliega ni toca la cuenta de AWS. Esta unidad no usa AWS. Se construye y ejecuta una imagen solo en el computador local.

Metodología: TDD, primero la comprobación que falla (Red), luego lo mínimo (Green) y se refactoriza con todo verde. No aplican las capas de base de datos, repositorio, API ni frontend: el código de esta unidad es empaquetado.

## Decisiones de tecnología (a aprobar con este plan)

| Decisión | Elección | Motivo |
|---|---|---|
| Servidor de la imagen de producción | `nginxinc/nginx-unprivileged` con etiqueta de versión fija (no `latest`) | Corre sin root y escucha en el puerto 8080; sirve archivos estáticos y permite la regla de volver a `index.html` de una SPA |
| Construcción | Imagen en dos etapas: `node:20-alpine` instala con `pnpm install --frozen-lockfile` y ejecuta `pnpm build`; la etapa final copia solo `dist/` | La imagen final no lleva código fuente, dependencias de desarrollo ni credenciales (NFR1.1) |
| Versiones | Node 20 y pnpm 9.15.0 por `corepack` (el `packageManager` del repo) | Reproducibilidad (NFR3.1) |
| Puerto | 8080 en el contenedor, 8080 en el computador | Sin privilegios de root |
| Compose | El servicio `app` (desarrollo) no cambia de comportamiento; se agrega el servicio `app-prod` bajo el perfil `prod` | `docker compose up` sigue levantando solo el entorno de desarrollo |

## Pasos

- [x] Step 1: Esqueleto. Crear `docker/` con la carpeta `docker/tests/`. (FR4.2)
- [x] Step 2: Verificar el corredor. Comprobar que Docker responde (`docker version`) y registrar los comandos exactos en `unit-test-instructions.md`. Si el demonio de Docker no está activo, no detener el trabajo: escribir el código y las revisiones estáticas, y dejar constancia de que las 6 comprobaciones de imagen no se ejecutaron.
- [x] Step 3: Revisiones estáticas - Red. Ejecutar las 5 revisiones estáticas de `unit-test-instructions.md`: deben fallar donde todavía falta el cambio. (FR4.1, FR4.2, NFR3.1)
- [x] Step 4: Imagen de producción - Red. Escribir `docker/tests/verificar-imagen.sh` (construye la imagen, la ejecuta, comprueba HTTP 200 en `/`, HTTP 200 en una ruta inexistente por la regla de la SPA, usuario distinto de root, contenido solo de `dist/` y que responde en 8080) y ejecutarlo: debe fallar porque no existe el `Dockerfile`. (FR4.2, NFR1.1)
- [x] Step 5: Imagen de producción - Green. Escribir `Dockerfile` y `docker/nginx.conf` con lo mínimo para que el script pase. (FR4.2, NFR3.1)
- [x] Step 6: Desarrollo - Green. Mejorar `Dockerfile.dev` (`pnpm install --frozen-lockfile`, pnpm fijado por `corepack`) y `docker-compose.yml` (servicio `app-prod` en el perfil `prod` con el puerto 8080 y una comprobación de salud; el servicio `app` queda como está). (FR4.1)
- [x] Step 7: `.dockerignore`. Agregar `infra`, `aidlc`, `.claude`, `.terraform`, `*.tfstate`, `*.tfvars` y `.env*` para que ningún contexto de construcción lleve estado de Terraform ni credenciales. (NFR1.1)
- [ ] Step 8: Refactor. Volver a ejecutar las revisiones estáticas y el script de imagen con todo verde y revisar que `docker compose config` y `docker compose --profile prod config` sean válidos. (FR4.1, FR4.2)
- [x] Step 9: Verificación final. Ejecutar el comando de verificación aprobado de la intención y confirmar que `src/` no cambió. (FR6.1, NFR5.1)

## Trazabilidad requisito a paso

| Requisito | Pasos |
|---|---|
| FR4.1 | 3, 6, 8 |
| FR4.2 | 1, 4, 5, 8 |
| FR6.1 | 9 |
| NFR1.1 | 4, 7 |
| NFR3.1 | 3, 5 |
| NFR5.1 | 3 a 9 |

## Assumptions

- Step 7 y Step 6 cambian archivos que ya eran de la persona (`.dockerignore`, `Dockerfile.dev`, `docker-compose.yml`); los cambios están nombrados arriba y son aditivos, salvo la línea de instalación de `Dockerfile.dev`.
- Se agrega `docker/nginx.conf` y `docker/tests/verificar-imagen.sh`, archivos que ningún requisito nombra, porque la imagen necesita su configuración y la prueba necesita un script ejecutable.

## Testing Contract

```json
{
  "version": 1,
  "methodology": "tdd",
  "source": "team",
  "ordering": "escribimos primero la prueba o comprobación que falla (por ejemplo, un `terraform validate` o un chequeo del build que debe pasar) y solo después implementamos el cambio mínimo que la hace pasar, donde sea posible.",
  "scope": "mvp",
  "test_strategy": "standard",
  "project_type": "brownfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "- **Methodology**: tdd\n- **Ordering**: escribimos primero la prueba o comprobación que falla (por ejemplo, un `terraform validate` o un chequeo del build que debe pasar) y solo después implementamos el cambio mínimo que la hace pasar, donde sea posible.\n- **Methodology evidence**: decisión explícita del equipo en la entrevista (Q3, opción B: pruebas antes de implementar donde sea posible). El repo no tiene suite de pruebas, linter ni CI; las comprobaciones existentes son `pnpm typecheck` y `pnpm build`, y para Terraform se usan `terraform fmt` y `terraform validate`."
    }
  ],
  "obligations": {
    "strategy": "standard",
    "strategy_volume": [
      "Five to eight tests per component.",
      "Unit tests plus integration tests for key boundaries.",
      "Add E2E, performance, or security tests when requirements demand them."
    ],
    "scope_floor": [
      "Meet an 80% line-coverage floor.",
      "Run the selected tests in CI before merge."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "tdd",
    "runner_step": "Verify the existing test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Verify the existing test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - Red: write the failing tests and record the failing command output.",
      "Data model / database behavior - Green: implement only enough behavior to pass.",
      "Data model / database behavior - Refactor: improve the implementation while tests stay green.",
      "Repository / data access - Red: write the failing tests and record the failing command output.",
      "Repository / data access - Green: implement only enough behavior to pass.",
      "Repository / data access - Refactor: improve the implementation while tests stay green.",
      "Business logic - Red: write the failing tests and record the failing command output.",
      "Business logic - Green: implement only enough behavior to pass.",
      "Business logic - Refactor: improve the implementation while tests stay green.",
      "API / endpoint - Red: write the failing tests and record the failing command output.",
      "API / endpoint - Green: implement only enough behavior to pass.",
      "API / endpoint - Refactor: improve the implementation while tests stay green.",
      "Frontend behavior - Red: write the failing tests and record the failing command output.",
      "Frontend behavior - Green: implement only enough behavior to pass.",
      "Frontend behavior - Refactor: improve the implementation while tests stay green.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:2e38aa470369fd370fd13688c2af6c20ec609078d02d7279f96470f01c74e03f",
  "contract_sha256": "sha256:31a1371573c67abbb7d052d0bdc30ab6fa3e51daddc45870bb9ac450ff6477a4"
}
```
