# Resumen de Build and Test

Fuentes: `code-generation-plan.md`, `unit-test-instructions.md` y `code-summary.md` de las tres unidades (u1-amplify-hosting, u2-ci-pipeline, u3-docker), más `security-design.md` de U1.

## Estado de construcción

- Aplicación: `pnpm install --frozen-lockfile`, `pnpm typecheck` y `pnpm build` terminan en 0.
- Infraestructura: `terraform fmt -check`, `validate` y `test` pasan en `infra/` y `infra/bootstrap/`.
- Workflow de CI (U2) y archivos de Docker (U3): sus revisiones estáticas pasan; la imagen no se construyó.
- No se ejecutó nada contra AWS ni GitHub Actions (regla del proyecto).

## Tipos de prueba generados

| Tipo | Archivo | Estado |
|---|---|---|
| Construcción | `build-instructions.md` | Ejecutada |
| Pruebas por unidad | `unit-test-instructions.md` de cada unidad | Ejecutadas, salvo las 6 de imagen |
| Integración | `integration-test-instructions.md` | 3 de 6 fronteras ejecutadas; 3 requieren Docker o a la persona |
| Rendimiento y seguridad | No generados: la estrategia es estándar y no hay NFR de rendimiento | No aplica |

## Cobertura esperada

No existe herramienta de cobertura de líneas para Terraform, el workflow ni los Dockerfile, así que no se mide un porcentaje. La aplicación React no cambió y no tiene suite de pruebas. El piso de 80 % del alcance mvp queda como no medible; no se baja el umbral.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| T01-build-app | requirements.md NFR5, NFR3 | `pnpm install`, `typecheck` y `build` terminan en 0 | Terminan en 0; `dist/` generado | `test-results.md` sección 1 | build-and-test | Met |
| T02-tf-hosting | u1 `unit-test-instructions.md`, módulo de Amplify | Todas las pruebas de `terraform test` pasan | 6 pasan, 0 fallan (planeadas 7) | `test-results.md` sección 2 | build-and-test | Met |
| T03-tf-bootstrap | u1 `unit-test-instructions.md`, bucket | Todas las pruebas de `terraform test` pasan | 4 pasan, 0 fallan (planeadas 5) | `test-results.md` sección 2 | build-and-test | Met |
| T04-amplify-yml | u1 `unit-test-instructions.md`, `amplify.yml` | 5 comprobaciones pasan | Pasan | `test-results.md` sección 2 | build-and-test | Met |
| T05-secretos | NFR1.1 | Sin credenciales en `infra`, `amplify.yml`, `.github`, `Dockerfile`, `docker` | 0 coincidencias (se excluye `.terraform/`, caché del proveedor) | `test-results.md` sección 2 | build-and-test | Met |
| T06-fmt-validate | FR2.3 | `fmt -check` y `validate` pasan en ambas raíces | Pasan | `test-results.md` sección 2 | build-and-test | Met |
| T07-workflow | u2 `unit-test-instructions.md`, FR3.1, FR3.2 | 10 comprobaciones del workflow pasan | Pasan las 10; el YAML se validó con `ruby -ryaml` | `test-results.md` sección 3 | build-and-test | Met |
| T08-docker-static | u3 `unit-test-instructions.md`, FR4.1 | 5 revisiones estáticas pasan; `docker compose config` válido | Pasan | `test-results.md` sección 4 | build-and-test | Met |
| T09-docker-imagen | u3 `unit-test-instructions.md`, FR4.2, NFR1.1 | `sh docker/tests/verificar-imagen.sh`: 6 comprobaciones pasan | No se ejecutó: el demonio de Docker está apagado | `docker version` falla con "Cannot connect to the Docker daemon" | Ninguna etapa lo posee; lo desbloquea la persona iniciando Docker | Unverified |
| T10-cobertura-80 | org.md Testing Posture, scope mvp | Piso de 80 % de líneas | No medible: no hay herramienta de cobertura para IaC, workflow ni Dockerfile | Notas de cobertura de cada unidad | Ninguna | Unverified |
| T11-ci-antes-de-fusionar | org.md Testing Posture, scope mvp | Pruebas seleccionadas corren en CI antes de fusionar | No aplica ahora: CI Pipeline está más adelante en este plan y configurará esa ejecución | `aidlc-state.md` lista `ci-pipeline` como pendiente | ci-pipeline | N/A |
| T12-fr51-url | requirements.md FR5.1 | La URL de Amplify carga y `laura` y `cafeto1` inician sesión | No se puede comprobar sin el primer `apply` de la persona | `unit-test-instructions.md` de U1: lo hace la persona | Ninguna | Unverified |
| T13-nfr13-bucket | security-design.md SD4, NFR1.3 | Política del bucket que limita el acceso a los roles de la persona y del pipeline | No construido: el rol del pipeline lo define la persona (U2) | `traceability.json` de U1 (Deferred) | Ninguna | Not Met |
| T14-nfr12-token | security-requirements.md NFR1.2 | El token no queda en el estado | El token queda en el estado, protegido por el bucket (plan B de NFR Design, decisión de la persona) | `security-design.md` SD2, SD3 | Ninguna | Not Met |

## Evaluación de preparación

- Preparado para construir: sí (`build-ready`).
- Preparado para probar: parcial. Falta ejecutar la imagen de Docker; las demás comprobaciones se ejecutaron.
- Preparado para desplegar: no desde esta sesión. La persona debe crear la cuenta de AWS, ejecutar `infra/bootstrap/`, crear el rol OIDC y las variables, y hacer el primer `apply`.

## Hallazgos pendientes

1. T09: la imagen no se construyó ni se probó. Con el demonio de Docker activo se resuelve ejecutando `sh docker/tests/verificar-imagen.sh`; también valida que exista la etiqueta `nginxinc/nginx-unprivileged:1.28.0-alpine`.
2. T10: el piso de cobertura no se puede medir aquí.
3. T12: FR5.1 depende del primer `apply`.
4. T13: falta la política del bucket de estado hasta que exista el rol del pipeline.
5. T14: el token queda en el estado por una limitación del proveedor de AWS (aceptada).
6. Menores heredados: U1 tiene 6 y 4 pruebas en lugar de 7 y 5 planeadas; el plan de pull request fallará con la confianza del rol limitada a `main` (documentado en el README); las acciones de GitHub están fijadas por versión mayor, no por SHA.
7. El gate de trazabilidad cruzada lista NFR3 y NFR5 como no trazados a un archivo (son restricciones transversales cubiertas por versiones fijas y por la metodología TDD) y FR4.2, FR5.1 y NFR1 por lo ya dicho.
