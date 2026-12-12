# Plan de generación de código: u1-amplify-hosting

## Summary

- Builds: la app publicada en Amplify Hosting con Terraform: `amplify.yml`, el módulo de `infra/`, el arranque del bucket de estado en `infra/bootstrap/` y su documentación de uso
- Touches: `amplify.yml`, `infra/` (incluye `infra/bootstrap/` e `infra/tests/`), `.gitignore`; no toca `src/`
- Tests: 19 comprobaciones, de tres tipos: pruebas de `terraform test` con proveedor simulado (sin credenciales de AWS), comprobaciones de `amplify.yml` y una búsqueda de secretos

Fuentes: `infrastructure-specification.md`, `security-design.md` (SD1 a SD8), `security-requirements.md`, `tech-stack-decisions.md`, `contract-summary.md` (C1) y `requirements.md` (FR1.1 a FR1.3, FR2.1 a FR2.3, FR5.1, FR6.1). No hay historias de usuario: cada paso se traza a un requisito o NFR.

Regla del proyecto: este plan solo escribe código y ejecuta comprobaciones locales sin credenciales de AWS. No ejecuta `terraform plan` contra AWS, `apply` ni ningún comando de AWS (NFR2.1). El primer `apply` y el arranque del bucket los ejecuta la persona.

Metodología: TDD. Para cada capa aplicable se escribe primero la comprobación que falla (Red), se registra su salida, y luego se implementa lo mínimo (Green) y se refactoriza con todo verde. No aplican las capas de base de datos, repositorio, API ni frontend: el código de esta unidad es infraestructura y empaquetado.

Cobertura: Terraform no tiene herramienta de cobertura de líneas, así que no se reporta un porcentaje. El piso de 80 % del alcance mvp no se puede medir aquí; la cobertura se reemplaza por una prueba por cada requisito y NFR de la unidad (tabla de trazabilidad abajo). La ejecución de las pruebas en CI antes de fusionar corresponde al pipeline de U2 y todavía no existe.

## Pasos

- [x] Step 1: Esqueleto de configuración. Crear `infra/versions.tf` con `required_version` mínimo 1.10 (por `use_lockfile` y variables efímeras) y el proveedor `hashicorp/aws` acotado a una versión mayor, y `infra/bootstrap/versions.tf` igual. (NFR3.2, SD5)
- [x] Step 2: Verificar el corredor de pruebas. Comprobar que `terraform version` cumple el mínimo y que `terraform -chdir=infra init -backend=false` y `terraform -chdir=infra test` corren sin pruebas. Registrar los comandos exactos en `unit-test-instructions.md`. Si el Terraform local es menor que 1.10, detenerse y avisar a la persona.
- [x] Step 3: Hosting - Red. Escribir `infra/tests/amplify.tftest.hcl` con proveedor simulado (`mock_provider "aws"`) y ejecutarlo: debe fallar porque aún no hay recursos. (FR2.1, FR1.3, FR1.2)
- [x] Step 4: Hosting - Green. Escribir `infra/variables.tf` (región `us-west-2`, repositorio, rama `main`, token de GitHub sin valor por defecto), `infra/main.tf` (`aws_amplify_app` con la especificación de build y `aws_amplify_branch` de `main` con auto build) y `infra/outputs.tf` (`amplify_app_url`). (FR1.2, FR1.3, FR2.1, NFR1.2, SD2)
- [x] Step 5: Hosting - Refactor. Ejecutar `terraform fmt` y `terraform validate` y confirmar que las pruebas siguen verdes. (FR2.3)
- [x] Step 6: Backend del estado - Red/Green. Escribir `infra/backend.tf` con `backend "s3"` y `use_lockfile = true`, con el resto de valores pasados por configuración de backend; verificar con `terraform validate`. (FR2.2, NFR1.4, SD5)
- [x] Step 7: Arranque del bucket - Red. Escribir `infra/bootstrap/tests/bucket.tftest.hcl` con proveedor simulado y ejecutarlo: debe fallar. (FR2.2, NFR1.3)
- [x] Step 8: Arranque del bucket - Green. Escribir `infra/bootstrap/main.tf` (bucket de S3 con versionado, cifrado en reposo y bloqueo de acceso público) y `infra/bootstrap/variables.tf` y `infra/bootstrap/outputs.tf`. Estado local, ejecutado por la persona. (NFR1.3, NFR2.2, SD4)
- [x] Step 9: Arranque del bucket - Refactor. `terraform fmt`, `terraform validate` y pruebas en verde.
- [x] Step 10: `amplify.yml` - Red. Ejecutar las comprobaciones de `amplify.yml` descritas en `unit-test-instructions.md`: deben fallar porque el archivo no existe. (FR1.1)
- [x] Step 11: `amplify.yml` - Green. Crear `amplify.yml` con Node 20, pnpm 9.15.0 habilitado con `corepack`, `pnpm install --frozen-lockfile`, `pnpm build` y `baseDirectory: dist`. (FR1.1, NFR3.1)
- [x] Step 12: Comprobación de secretos - Red/Green. Ejecutar la búsqueda de patrones de llaves de AWS y de tokens de GitHub sobre `infra/` y `amplify.yml`; debe dar cero resultados. (NFR1.1, SD1)
- [x] Step 13: Higiene del repositorio. Agregar a `.gitignore` las rutas de Terraform (`.terraform/`, `*.tfstate`, `*.tfstate.*`, `crash.log`, `*.tfvars`), conservando `.terraform.lock.hcl` fuera de ellas porque se versiona. (NFR1.1, NFR3.2)
- [x] Step 14: Documentación de uso. Escribir `infra/README.md` en español con el orden que ejecuta la persona: crear el bucket con `infra/bootstrap/`, conectar GitHub, aportar el token con una variable de entorno de esa sola sesión, `terraform init` con la configuración del backend, `plan`, `apply` y la verificación de FR5.1. Incluir el punto de cuándo Amplify construye por primera vez. (FR5.1, SD3)
- [x] Step 15: Verificación final. Ejecutar el comando de verificación aprobado (instalar, `typecheck`, `build`, `terraform fmt -check`, `init -backend=false` y `validate`) y confirmar que no se modificó `src/`. (FR6.1, FR2.3, NFR5.1)

## Trazabilidad requisito a paso

| Requisito | Pasos |
|---|---|
| FR1.1 | 10, 11 |
| FR1.2 | 3, 4 |
| FR1.3 | 3, 4 |
| FR2.1 | 3, 4 |
| FR2.2 | 6, 7, 8 |
| FR2.3 | 5, 9, 15 |
| FR5.1 | 14 (la comprobación la hace la persona después del primer `apply`) |
| FR6.1 | 15 |
| NFR1.1 | 12, 13 |
| NFR1.2 | 4 |
| NFR1.3 | 7, 8 |
| NFR1.4 | 6 |
| NFR2.1 | Todo el plan (nunca se ejecuta `apply` ni `plan` contra AWS) |
| NFR2.2 | 8 |
| NFR3.1 | 11 |
| NFR3.2 | 1, 13 |
| NFR4.1 | 4, 8 |
| NFR5.1 | 2 a 15 |

## Assumptions

- Step 13 también agrega `*.tfvars` a `.gitignore` aunque ningún requisito lo pide con esas palabras: evita subir por error valores sensibles (NFR1.1).
- Step 14 agrega `infra/README.md`, un archivo que ningún requisito nombra, porque el primer `apply` lo ejecuta la persona y necesita las instrucciones.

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
