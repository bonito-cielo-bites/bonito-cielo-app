# Preguntas de diseño de requisitos no funcionales: u1-amplify-hosting

Contexto: U1 es de tipo `packaging`, así que solo se diseña seguridad. El punto abierto es NFR1.2 (el token de GitHub como variable efímera). Una búsqueda en la web no encontró un argumento efímero o de solo escritura para el token en el recurso de Amplify del proveedor de AWS; eso no prueba que no exista, solo que no pude confirmarlo. Se comprueba con `terraform validate` al construir.

## Q1. [Seguridad] Si el proveedor no acepta el token efímero en Amplify, ¿qué hacemos?

- A. Terraform crea la app de Amplify sin repositorio y usted la conecta a GitHub una vez desde la consola (el token nunca pasa por Terraform)
- B. Usamos una variable sensible normal; el token queda en el estado, que está protegido por el bucket cifrado y privado
- C. Se detiene la construcción y se le vuelve a preguntar
- D. Not yet defined
- X. Other (please specify)

[Answer]: B

## Q2. [Seguridad] ¿Cómo aporta el token usted en el primer `apply`, que ocurre antes de que exista el pipeline?

- A. Desde su computador, con una variable de entorno `TF_VAR_...` de esa sola sesión, sin guardarla en ningún archivo
- B. Esperamos a tener el pipeline de U2 y el primer `apply` lo hace el pipeline
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
