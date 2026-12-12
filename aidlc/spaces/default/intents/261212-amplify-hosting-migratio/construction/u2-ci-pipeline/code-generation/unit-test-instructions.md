# Instrucciones de pruebas: u2-ci-pipeline

Estrategia de pruebas: estándar, con metodología TDD. Ninguna comprobación usa AWS ni credenciales: son revisiones estáticas del archivo del workflow, que corren en el computador local. El workflow en sí solo se ejecuta en GitHub después de que la persona lo fusione y configure el rol.

## Preparación del corredor

- `grep` y `python3` disponibles (ya están en el computador).
- El archivo a revisar es `.github/workflows/infra.yml`.

## Comprobaciones (comandos desde la raíz del proyecto)

| N.º | Qué prueba | Comando |
|---|---|---|
| 1 | El workflow existe y es YAML válido | `python3 -c "import yaml,sys; yaml.safe_load(open('.github/workflows/infra.yml'))"` |
| 2 | Se dispara en pull request y en push a `main` (FR3.1) | `grep -q 'pull_request' .github/workflows/infra.yml && grep -q 'push:' .github/workflows/infra.yml && grep -q 'branches: \[main\]' .github/workflows/infra.yml` |
| 3 | Se autentica por OIDC, sin llaves (FR3.2, NFR1) | `grep -q 'id-token: write' .github/workflows/infra.yml && grep -q 'role-to-assume' .github/workflows/infra.yml && ! grep -qiE 'aws-access-key-id\|aws-secret-access-key' .github/workflows/infra.yml` |
| 4 | `apply` solo corre en `main` y después del plan (FR3.1) | `grep -q "github.ref == 'refs/heads/main'" .github/workflows/infra.yml && grep -q 'terraform apply' .github/workflows/infra.yml && grep -q 'terraform plan' .github/workflows/infra.yml` |
| 5 | Versión de Terraform fija, sin `latest` (NFR3) | `grep -qE 'terraform_version: "?1\.[0-9]+\.[0-9]+"?' .github/workflows/infra.yml && ! grep -q 'latest' .github/workflows/infra.yml` |
| 6 | Acciones de terceros fijadas a una versión (NFR3) | `! grep -nE 'uses: .*@(main\|master)$' .github/workflows/infra.yml` |
| 7 | Valores sensibles solo por secretos o variables del repositorio, nunca literales (NFR1) | `grep -q 'secrets\.' .github/workflows/infra.yml && grep -q 'vars\.AWS_ROLE_ARN' .github/workflows/infra.yml` |
| 8 | Hay control de concurrencia para no aplicar dos veces a la vez (riesgo principal de la entrega) | `grep -q 'concurrency' .github/workflows/infra.yml` |
| 9 | El `apply` aplica el plan guardado, no uno nuevo | `grep -q 'tfplan' .github/workflows/infra.yml && grep -qE 'terraform apply .*tfplan' .github/workflows/infra.yml` |
| 10 | Verificación del proyecto sigue verde | `pnpm install --frozen-lockfile && pnpm typecheck && pnpm build` |

## Cobertura esperada

- El workflow no tiene herramienta de cobertura de líneas: no se reporta porcentaje. El piso de 80 % del alcance mvp queda como no medible; Build and Test lo reporta sin bajar el umbral.
- Cada requisito de la unidad (FR3.1, FR3.2, NFR1, NFR3) tiene al menos una comprobación.

## Lo que esta etapa no puede probar

- La ejecución real del workflow en GitHub Actions y la asunción del rol en AWS: requieren que la persona cree el rol OIDC, el bucket de estado y las variables del repositorio. Esta sesión no toca AWS ni GitHub Actions.
- Se registra como pendiente en `code-summary.md` y en la trazabilidad; no se da por pasada.
