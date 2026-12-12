# Plan de generación de código: u2-ci-pipeline

## Summary

- Builds: un workflow de GitHub Actions que ejecuta `terraform plan` en pull requests y `plan` más `apply` al fusionar a `main`, autenticado en AWS por OIDC
- Touches: `.github/workflows/infra.yml` (nuevo) y una sección corta en `infra/README.md` con los pasos manuales de la persona; no toca `src/` ni los `.tf`
- Tests: 10 comprobaciones estáticas del workflow (el workflow real solo corre en GitHub, tras la configuración de la persona)

Fuentes: `unit-of-work.md` (U2), `requirements.md` (FR3.1, FR3.2, NFR1, NFR2, NFR3, NFR5), `contract-summary.md` (C1: Terraform directo en `infra/` con variables de backend; C2: rol OIDC creado por la persona, `AWS_ROLE_ARN` como variable del repositorio) y `cicd-pipeline.md` de U1. Functional Design, NFR Requirements, NFR Design e Infrastructure Design se omitieron para U2.

Regla del proyecto: esta sesión no despliega ni toca AWS ni GitHub Actions. Solo se escribe el archivo del workflow y se revisa de forma estática.

Metodología: TDD, primero la comprobación que falla (el archivo no existe), luego lo mínimo para que pase, luego refactor con todo verde.

## Decisiones (a aprobar con este plan)

| Decisión | Elección | Motivo |
|---|---|---|
| Disparadores | `pull_request` a `main` (solo `plan`) y `push` a `main` (`plan` y `apply`), más cambios solo bajo `infra/**` y el propio workflow | Solo se corre cuando cambia la infraestructura |
| Autenticación | `aws-actions/configure-aws-credentials` con `role-to-assume: ${{ vars.AWS_ROLE_ARN }}` y permiso `id-token: write` | Sin llaves de larga duración (FR3.2, NFR1) |
| Región y estado | Región `us-west-2`; bucket y clave del estado vienen de las variables del repositorio `TF_STATE_BUCKET` y `TF_STATE_KEY` y se pasan con `-backend-config` | Nada sensible en el repo (C1) |
| Token de GitHub de Amplify | Secreto del repositorio `AMPLIFY_GITHUB_TOKEN`, pasado como `TF_VAR_github_token` | Variable sensible según SD2; no se escribe en ningún archivo |
| URL del repositorio | `TF_VAR_repositorio` desde `${{ github.server_url }}/${{ github.repository }}` | Sin literal en el archivo |
| Terraform | `hashicorp/setup-terraform` con versión fija 1.15.5 | Reproducibilidad (NFR3) |
| Acciones | Versiones fijadas a una etiqueta mayor verificable (`actions/checkout@v4`, `aws-actions/configure-aws-credentials@v4`, `hashicorp/setup-terraform@v3`) | Sin `main` ni `master` (NFR3) |
| Aplicar | `plan -out=tfplan` y luego `apply tfplan`, solo si `github.ref == 'refs/heads/main'` y el evento es `push` | Aplica exactamente lo planeado |
| Doble despliegue | `concurrency` con grupo fijo y `cancel-in-progress: false` | Riesgo principal de la entrega: dos `apply` a la vez |
| Entorno de aprobación | No se agrega: un solo entorno y la persona fusiona por pull request | Las reglas del equipo no piden aprobación de producción |

## Pasos

- [x] Step 1: Esqueleto. Confirmar que `.github/workflows/` no existe aún (el archivo de escritura crea la carpeta). (FR3.1)
- [x] Step 2: Verificar el corredor. Confirmar que `grep` y `python3 -c "import yaml"` funcionan y registrar los comandos de `unit-test-instructions.md`. Si falta `yaml`, usar solo las comprobaciones con `grep` y decirlo. (NFR5)
- [x] Step 3: Red. Ejecutar las comprobaciones 1 a 9: deben fallar porque `.github/workflows/infra.yml` no existe; registrar la salida. (FR3.1, FR3.2, NFR1, NFR3)
- [x] Step 4: Green. Escribir `.github/workflows/infra.yml` con lo mínimo para que las comprobaciones 1 a 9 pasen. (FR3.1, FR3.2, NFR1, NFR3)
- [x] Step 5: Documentación. Agregar a `infra/README.md` la sección "Pipeline": las variables y el secreto que la persona debe crear, el rol OIDC con su condición de confianza al repositorio y a `main`, y qué hace cada ejecución. Sin valores reales. (FR3.2, NFR1)
- [x] Step 6: Refactor. Volver a ejecutar las comprobaciones 1 a 9 con todo verde. (FR3.1)
- [x] Step 7: Verificación final. Ejecutar la comprobación 10 y el comando de verificación aprobado, y confirmar que `src/` y los `.tf` no cambiaron. (FR6.1, NFR5)

## Trazabilidad requisito a paso

| Requisito | Pasos |
|---|---|
| FR3.1 | 1, 3, 4, 6 |
| FR3.2 | 3, 4, 5 |
| NFR1 | 3, 4, 5 |
| NFR2 | 4, 5 |
| NFR3 | 3, 4 |
| NFR5 | 2, 3 a 7 |

## Assumptions

- La persona crea el rol OIDC, las variables `AWS_ROLE_ARN`, `TF_STATE_BUCKET`, `TF_STATE_KEY` y el secreto `AMPLIFY_GITHUB_TOKEN` en GitHub. Esta unidad solo lo documenta.
- Agrego una sección a `infra/README.md`, archivo creado en U1, porque ahí está la guía de pasos manuales.
- La política de permisos del rol (qué puede hacer en Amplify y en el bucket de estado) no es parte de esta unidad: la define la persona al crear el rol; queda documentado como pendiente (NFR1.3).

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
