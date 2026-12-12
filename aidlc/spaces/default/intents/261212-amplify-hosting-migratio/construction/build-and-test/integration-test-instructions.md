# Instrucciones de pruebas de integración

Las fronteras clave entre unidades de este trabajo son estas:

| Frontera | Qué debe cumplirse | Cómo se comprueba | Estado |
|---|---|---|---|
| U1 → U2: parámetros del estado | El workflow pasa bucket, clave y región con `-backend-config`, que `infra/backend.tf` espera | `grep -q 'backend-config' .github/workflows/infra.yml` y leer `infra/backend.tf` | Comprobable aquí |
| U1 → U2: variables de Terraform | El workflow define `TF_VAR_github_token` y `TF_VAR_repositorio`, que existen en `infra/variables.tf` | `grep -q 'TF_VAR_github_token' .github/workflows/infra.yml && grep -q 'TF_VAR_repositorio' .github/workflows/infra.yml && grep -q 'variable "github_token"' infra/variables.tf && grep -q 'variable "repositorio"' infra/variables.tf` | Comprobable aquí |
| U1 → app: build de Amplify | `amplify.yml` usa los mismos Node 20 y pnpm 9.15.0 que el build local | `grep -q 'pnpm@9.15.0' amplify.yml` y comparar con `package.json` | Comprobable aquí |
| U3 → app: imagen | La imagen sirve el `dist/` que genera `pnpm build` | `sh docker/tests/verificar-imagen.sh` | Requiere Docker activo |
| U2 → AWS: asunción del rol | El rol OIDC acepta al repositorio y a `main` | Una ejecución real del workflow | Solo la persona, después de crear el rol |
| U1 → AWS: primer `apply` y URL | La URL de Amplify carga y `laura` y `cafeto1` inician sesión (FR5.1) | La persona, tras el primer `apply` | Solo la persona |

## Datos y entorno

No hay datos de prueba: la app no tiene backend ni persistencia. Los usuarios de prueba son `laura` y `cafeto1` (contraseña `123`), solo para la verificación manual de FR5.1.

## Cobertura esperada

Estas fronteras no tienen herramienta de cobertura de líneas. Cada una tiene una comprobación o queda marcada como pendiente de la persona.
