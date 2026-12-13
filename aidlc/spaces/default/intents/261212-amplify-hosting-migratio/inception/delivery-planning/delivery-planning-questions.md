# Preguntas de planificación de entrega

Contexto: aquí se decide el orden de los Bolts. Un Bolt es una pasada de construcción sobre una parte del trabajo (una o más unidades) que termina en algo que funciona. Las unidades son U1 `u1-amplify-hosting`, U2 `u2-ci-pipeline` (depende de U1) y U3 `u3-docker` (independiente). El equipo ya afirmó empezar por una rebanada delgada de punta a punta (esqueleto andante: la primera unidad entrega lo mínimo que funciona de principio a fin).

## Q1. [Entrega] ¿Qué construimos primero?

- A. La rebanada delgada de punta a punta: U1 (la app publicada en Amplify), luego el resto
- B. Lo más riesgoso primero: el pipeline con acceso a AWS (U2) antes que el despliegue
- C. Lo más valioso primero, sin esqueleto
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q2. [Entrega] ¿Cuántas unidades por Bolt?

- A. Un Bolt por unidad (tres Bolts)
- B. U1 y U2 juntas en un Bolt y U3 aparte
- C. Todo en un solo Bolt
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q3. [Entrega] ¿Se construyen Bolts a la vez o uno tras otro?

Contexto: U3 es independiente de las otras dos.

- A. Uno tras otro, en serie (más simple de revisar)
- B. U3 en paralelo con U1 y U2
- C. Not yet defined
- X. Other (please specify)

[Answer]: B

## Q4. [Entrega] ¿Hay algo externo que pueda frenar la construcción?

Contexto: a la fecha hay tres pasos que solo usted puede hacer: crear la cuenta de AWS, crear el rol de IAM con OIDC (y su variable `AWS_ROLE_ARN`) y conectar Amplify con GitHub con su token.

- A. Sí, esos tres pasos se registran en el mapa de dependencias externas y bloquean el primer despliegue real y U2
- B. No, ya están resueltos
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q5. [Entrega] ¿Qué es lo que más le preocupa de esta construcción?

- A. Que el primer `apply` falle por permisos de AWS o por el arranque del bucket de estado
- B. Que el build en Amplify falle (versión de Node o de pnpm)
- C. Que el pipeline y Amplify desplieguen dos veces al fusionar a `main`
- D. Not yet defined
- X. Other (please specify)

[Answer]: C

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
