# Unidades de trabajo

Fuentes: `requirements.md` (FR1 a FR6, NFR1 a NFR5) y `units-generation-questions.md` (Q1 a Q4). No hay componentes de negocio nuevos porque Domain Design se omitió: las unidades agrupan entregables de infraestructura y empaquetado. [Q1]

## Unidades

| Unit ID | Directory | Tipo | Complejidad | Modelo de despliegue |
|---|---|---|---|---|
| U1 | u1-amplify-hosting | packaging | S | Independiente: se aplica con Terraform |
| U2 | u2-ci-pipeline | packaging | S | Independiente: se ejecuta en GitHub Actions |
| U3 | u3-docker | service | S | Independiente: imagen de contenedor, no usada todavía por Amplify |

## U1. u1-amplify-hosting

- Descripción: publicar la app tal como está en Amplify Hosting mediante Terraform. Es la rebanada inicial que se verifica de punta a punta.
- Responsabilidades:
  - `amplify.yml` con Node 20, pnpm 9.15.0, `pnpm build` y `baseDirectory: dist` (FR1.1).
  - Módulo de Terraform de la aplicación de Amplify y su rama `main`, en `us-west-2` y con la dirección por defecto `*.amplifyapp.com` (FR1.2, FR1.3, FR2.1).
  - Backend de estado en S3 con bloqueo, creado con un paso de arranque documentado que la persona ejecuta una sola vez, porque el bucket debe existir antes del primer `apply` (FR2.2). [Q2]
  - `terraform fmt -check` y `terraform validate` sin errores (FR2.3).
  - Comprobación del despliegue: la URL carga la app y funcionan los inicios de sesión de `laura` y `cafeto1` (FR5.1).
- Límites: no modifica `src/` (FR6.1) y no ejecuta `apply` desde esta sesión (NFR2).
- Restricciones: sin credenciales en el repositorio (NFR1); versiones fijas de Node y pnpm (NFR3).
- Repos probables: bonito-cielo-app (carpeta `infra/` y raíz).

## U2. u2-ci-pipeline

- Descripción: workflow de GitHub Actions que ejecuta `terraform plan` y `terraform apply` al fusionar a `main`.
- Responsabilidades:
  - Workflow con `plan` previo al `apply`; un `plan` fallido bloquea el `apply` (FR3.1).
  - Autenticación en AWS sin llaves de larga duración guardadas en el repositorio (FR3.2).
- Límites: la configuración de los secretos o del rol de AWS la hace la persona, nunca esta sesión (NFR1, NFR2).
- Repos probables: bonito-cielo-app (carpeta `.github/workflows/`).

## U3. u3-docker

- Descripción: mejorar el desarrollo local con Docker y agregar una imagen de producción.
- Responsabilidades:
  - Mejorar `Dockerfile.dev` y `docker-compose.yml` (FR4.1).
  - Imagen de producción que sirve el contenido de `dist/`; Amplify no la usa todavía (FR4.2).
- Límites: no cambia el comportamiento de la app (FR6.1).
- Repos probables: bonito-cielo-app (raíz).
