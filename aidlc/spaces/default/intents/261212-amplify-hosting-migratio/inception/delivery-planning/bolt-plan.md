# Plan de Bolts

Un Bolt es una pasada de construcción sobre una o más unidades de trabajo que termina en algo que funciona. Este plan parte de `requirements.md` (FR y NFR), de las unidades definidas en `unit-of-work.md` y sigue el grafo de dependencias de `unit-of-work-dependency.md` (U2 depende de U1; U3 es independiente) y las respuestas de `delivery-planning-questions.md` (Q1 a Q5).

Prácticas afirmadas que se aplican (`team.md`):

- Rama de integración: `main`, por pull request.
- Esqueleto andante (la primera unidad entrega la rebanada mínima que funciona de punta a punta): se construye primero U1. [Q1]
- Despliegue: un solo entorno, cada merge a `main` se despliega por GitOps.
- Pruebas: TDD donde sea posible (primero la comprobación que falla).

## Orden de Bolts

| Bolt | Unidades | Esqueleto andante | Depende de |
|---|---|---|---|
| B1 | U1 `u1-amplify-hosting` | Sí | Ninguno |
| B2 | U2 `u2-ci-pipeline` | No | B1 |
| B3 | U3 `u3-docker` | No | Ninguno (puede ir en paralelo) [Q3] |

Un Bolt por unidad. [Q2]

## B1. Hosting en Amplify (esqueleto andante)

- Unidades: U1.
- Esqueleto andante: sí. Prueba de extremo a extremo: el build de la app, el código de Terraform, el despliegue en Amplify y la URL que carga.
- Definition of Done:
  - `terraform fmt -check` y `terraform validate` pasan sobre `infra/` (FR2.3).
  - `pnpm typecheck` y `pnpm build` pasan con las versiones fijas de Node 20 y pnpm 9.15.0 (FR1.1, NFR3).
  - `amplify.yml` publica `dist/` (FR1.1).
  - El paso de arranque del bucket de estado de S3 está documentado (FR2.2).
  - La persona ejecuta el primer `apply` y la URL `*.amplifyapp.com` carga la app, con los inicios de sesión de `laura` y `cafeto1` funcionando (FR5.1).
- Hipótesis de confianza: Amplify construye la app tal como está, con Node 20 y pnpm 9.15.0, y la sirve sin cambios de código.
- Demo esperada: abrir la URL de Amplify, iniciar sesión como `laura` y como `cafeto1`.
- Comprobación real: `pnpm typecheck && pnpm build` en local más la verificación manual de la URL por la persona.

## B2. Pipeline de GitHub Actions

- Unidades: U2.
- Definition of Done:
  - El workflow ejecuta `terraform plan` y solo después `terraform apply`; un `plan` fallido bloquea el `apply` (FR3.1).
  - Se autentica por OIDC con el rol que crea la persona, sin llaves en el repositorio (FR3.2, NFR1).
  - `apply` corre solo al fusionar a `main`.
  - Tras el primer `apply` del pipeline se repite la comprobación de FR5.1.
- Hipótesis de confianza: un merge a `main` aplica la infraestructura sin intervención y sin credenciales de larga duración.
- Demo esperada: un pull request fusionado a `main` dispara el workflow y deja la infraestructura aplicada.
- Punto abierto (Q5): decidir si Amplify construye por su cuenta en cada push o solo después del `apply`, para evitar un doble despliegue. Se resuelve en el diseño de infraestructura.

## B3. Docker

- Unidades: U3.
- Definition of Done:
  - `docker compose up` levanta el entorno de desarrollo mejorado (FR4.1).
  - La imagen de producción se construye con `docker build` y, al ejecutarla, responde HTTP 200 con el `index.html` de la app (FR4.2).
- Hipótesis de confianza: la app se puede empaquetar y servir desde un contenedor sin cambios de código.
- Demo esperada: `docker build` y `docker run`, y abrir el puerto expuesto.
- Puede construirse en paralelo con B1 y B2. [Q3]

## Nota sobre ejecución

El Bolt de esqueleto (B1) termina completo antes que los demás. La ejecución en paralelo de B3 depende del modo de Construcción que se elija a continuación; por defecto la Construcción corre en serie.
