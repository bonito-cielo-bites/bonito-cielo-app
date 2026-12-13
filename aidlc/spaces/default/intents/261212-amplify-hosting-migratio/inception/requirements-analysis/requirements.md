# Requisitos: despliegue de Bonito Cielo App en AWS Amplify Hosting

Fuentes: `ideation/intent-capture/intent-statement.md`, `ideation/scope-definition/scope-document.md`, la base de conocimiento del código (`business-overview.md`, `architecture.md`, `code-structure.md`), `inception/practices-discovery/team-practices.md` y `requirements-analysis-questions.md` (Q1 a Q6).

## Análisis de la intención

Cambiar el despliegue de bonito-cielo-app para que use AWS Amplify Hosting en lugar de Vercel, con infraestructura como código (Terraform) bajo GitOps y Docker, y a la vez probar de punta a punta el flujo AI-DLC. La app es una SPA de React y Vite sin backend ni persistencia que genera archivos estáticos en `dist/` (`architecture.md`). El repo no contiene configuración de Vercel ni de Amplify (`code-structure.md`), por lo que se agrega, no se migra (`intent-statement.md`).

## Requisitos funcionales

### FR1. Hosting en Amplify

- FR1.1: El repo incluye un archivo `amplify.yml` que construye la app con Node 20 y pnpm 9.15.0 (el `packageManager` del repo), ejecuta `pnpm build` y publica el contenido de `dist/`. (`technology-stack.md`, `code-structure.md`)
- FR1.2: Amplify Hosting está conectado al repositorio de GitHub y construye y publica la rama `main` cada vez que se fusiona un cambio. (`team-practices.md`, sección Deployment)
- FR1.3: La app se publica en la región `us-west-2`, con la dirección por defecto de Amplify (`*.amplifyapp.com`). [Q4] [Q6]

### FR2. Infraestructura como código

- FR2.1: Un módulo de Terraform define la aplicación de Amplify Hosting y su rama `main`. (`scope-document.md`, Terraform dentro del alcance)
- FR2.2: El estado de Terraform se guarda en un bucket de S3 con bloqueo de estado. [Q2]
- FR2.3: El código de Terraform pasa `terraform fmt -check` y `terraform validate`. (`team-practices.md`, Code Style y Testing Posture)

### FR3. Pipeline de aplicación

- FR3.1: Un workflow de GitHub Actions ejecuta `terraform plan` y `terraform apply` al fusionar a `main`. [Q1]
- FR3.2: El workflow se autentica en AWS sin llaves de larga duración guardadas en el repositorio. [Q1] (ver NFR1)

### FR4. Docker

- FR4.1: Se mejoran el `Dockerfile.dev` y el `docker-compose.yml` existentes para el desarrollo local. [Q3] (`code-structure.md`)
- FR4.2: Existe una imagen de producción que sirve el contenido de `dist/`; Amplify no la usa todavía. [Q3]

### FR5. Verificación del despliegue

- FR5.1: Criterio de aprobado: la URL de Amplify carga la app, y el inicio de sesión de `laura` (administradora) y de `cafeto1` (operario) funciona. La persona que pidió el cambio lo comprueba. [Q5]

### FR6. La aplicación no cambia

- FR6.1: No se modifican las pantallas ni la lógica de negocio de la app. (`scope-document.md`, fuera de alcance)

## Requisitos no funcionales

- NFR1 (seguridad): Ninguna credencial ni llave de AWS se guarda en el repositorio; el estado de Terraform en S3 no es público. (`phases/construction` y reglas de seguridad de la fase; [Q1] [Q2])
- NFR2 (GitOps): Todo cambio de infraestructura se aplica mediante Terraform; la sesión de Claude no despliega ni modifica la cuenta de AWS, salvo que la persona lo haga directamente. (`project.md`, reglas Mandated y Forbidden)
- NFR3 (reproducibilidad): El build usa versiones fijas de Node (20) y pnpm (9.15.0) para dar el mismo resultado en Amplify y en local. (`technology-stack.md`)
- NFR4 (costo): El costo de Amplify se mantiene en capa gratuita o uso mínimo. (`feasibility`, Q5: restricción C-07)
- NFR5 (pruebas): Se aplica TDD donde sea posible: primero la comprobación que falla (`terraform validate`, `pnpm typecheck`, `pnpm build`) y luego el cambio mínimo. (`team-practices.md`, Testing Posture)

## Restricciones

- Los cambios llegan a `main` por pull request. (`team-practices.md`)
- Se necesita una cuenta de AWS creada por la persona que pidió el cambio antes del primer despliegue. (`raid-log.md`, D-1)
- La base de datos (Supabase o Postgres) queda fuera de este MVP. (`scope-document.md`)

## Supuestos

None.

## Fuera de alcance

- Base de datos.
- Cambios en las pantallas o la lógica de negocio.
- Dominio propio: se usa la dirección por defecto de Amplify. [Q6]

## Open questions

- ¿Se agregan Prettier y ESLint a la app dentro de este MVP? La práctica del equipo los menciona, pero el repo no los tiene y no están en el alcance confirmado.
- ¿Cómo se autentica el pipeline de GitHub Actions contra AWS (por ejemplo, federación OIDC)? Se define en el diseño.
- Estrategia de rollback: en Amplify, volver a desplegar un build anterior; se confirma en el diseño.
