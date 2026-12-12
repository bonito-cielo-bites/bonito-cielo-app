# Preguntas de diseño de infraestructura: u1-amplify-hosting

Contexto: la app es estática (`dist/`), un solo entorno, región `us-west-2`, dirección por defecto de Amplify. Quedan por decidir el disparo del despliegue (su preocupación del doble despliegue), el arranque del bucket de estado, el rollback y el monitoreo.

## Q1. [Despliegue] ¿Quién dispara el build de la app al fusionar a `main`?

Contexto: un `terraform apply` que solo cambia la configuración de Amplify no vuelve a construir la app, así que no hay doble despliegue de la app en esa opción.

- A. Amplify, conectado a GitHub, construye y publica solo en cada push a `main`; el pipeline de U2 solo aplica cambios de infraestructura
- B. Se desactiva el build automático de Amplify y el pipeline lo dispara después del `apply`
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q2. [Despliegue] ¿Cómo se crea el bucket del estado de Terraform?

Contexto: debe existir antes del primer `apply` y lo ejecuta usted, no esta sesión.

- A. Un Terraform aparte en `infra/bootstrap/` con estado local, que usted ejecuta una sola vez
- B. Un script con comandos de AWS CLI documentado en el repositorio, que usted ejecuta una sola vez
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q3. [Operación] ¿Cómo se revierte un cambio malo?

- A. App: volver a desplegar un build anterior desde la consola de Amplify. Infraestructura: revertir el commit y dejar que el pipeline aplique
- B. Solo revertir el commit en ambos casos
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q4. [Operación] ¿Qué monitoreo tiene el MVP?

- A. Solo la consola de Amplify (estado de builds y despliegues), sin alarmas
- B. Consola más aviso por correo cuando falla un build
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
