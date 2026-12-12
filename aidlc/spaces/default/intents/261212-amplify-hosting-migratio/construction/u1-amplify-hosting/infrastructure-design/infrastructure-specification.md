# Especificación de infraestructura: u1-amplify-hosting

Fuentes: `security-design.md`, `security-requirements.md`, `contract-summary.md` y `infrastructure-design-questions.md` (Q1 a Q4). El diseño de rendimiento, escalabilidad, fiabilidad y observabilidad no existe para esta unidad de tipo `packaging`.

## Deployment

| Facet | Choice | Rationale |
|---|---|---|
| Modelo de cómputo | Ninguno propio: Amplify Hosting sirve los archivos estáticos de `dist/` | La app es una SPA sin backend |
| Red | Dirección por defecto `*.amplifyapp.com`, sin VPC ni dominio propio | Alcance del MVP (FR1.3) |
| Almacenamiento | Bucket de S3 solo para el estado de Terraform | FR2.2 |
| Entornos | Uno solo, rama `main` | `team.md`, sección Deployment |
| IaC | Terraform en `infra/`; arranque del bucket en `infra/bootstrap/` con estado local, que ejecuta la persona una sola vez [Q2] | NFR2.2 |
| Disparo del build | Amplify, conectado a GitHub, construye y publica en cada push a `main`. El pipeline de U2 solo aplica infraestructura [Q1] | Evita el doble despliegue |
| Región | `us-west-2` | FR1.3 |
| Tamaño de recursos | No aplica (servicio administrado) | NFR4.1 |

## Infrastructure Services

| Service | Role | Configuration | Notes |
|---|---|---|---|
| Amplify Hosting (app y rama `main`) | Hosting estático y CI/CD del front | `amplify.yml` con Node 20, pnpm 9.15.0, `pnpm build`, `baseDirectory: dist`; auto build activo en `main` | El token de GitHub se resuelve según SD2 y SD3 de `security-design.md` |
| S3 (estado de Terraform) | Almacén de estado | Cifrado en reposo, versionado, bloqueo de acceso público, `use_lockfile`; acceso solo para el rol de la persona y el del pipeline | Creado por `infra/bootstrap/` |

## Shared Infrastructure

No aplica: ninguna otra unidad comparte recursos de esta unidad. U2 solo consume el bucket de estado y la carpeta `infra/` (contrato C1).

## Rollback

| Qué | Cómo |
|---|---|
| App | Redeploy de un build anterior desde la consola de Amplify [Q3] |
| Infraestructura | Revertir el commit y dejar que el pipeline aplique [Q3] |

## Cobertura de NFR

| ID | Recurso o configuración |
|---|---|
| NFR1.1 | Variables sin valor por defecto en `infra/`; sin credenciales en `amplify.yml` |
| NFR1.2 | Variable del token (efímera si el proveedor lo permite; si no, sensible) |
| NFR1.3 | Bucket del estado con las cuatro protecciones, en `infra/bootstrap/` |
| NFR1.4 | Backend con `use_lockfile = true` |
| NFR2.1 | La sesión no ejecuta `apply` ni `plan` contra AWS |
| NFR2.2 | Todo recurso de AWS está en `infra/`, salvo el bucket de estado (`infra/bootstrap/`) |
| NFR4.1 | Solo Amplify y el bucket de estado |
