# Preguntas de prácticas del equipo

## Q1. [Desarrollo] Forma de trabajo: ¿cómo llegan los cambios a `main`?

Contexto: el historial muestra que `main` solo recibe cambios mediante pull request (PR #1 y #2). Esta respuesta queda como práctica del equipo.

- A. Por pull request, como hasta ahora
- B. Por push directo a `main`
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q2. [Desarrollo] ¿Construimos primero una rebanada mínima de punta a punta? Un "walking skeleton" es una versión mínima que corre de principio a fin, construida primero para probar que las piezas conectan antes de añadir lo demás.

Contexto: para este cambio sería publicar la app tal cual en Amplify mediante Terraform y comprobar que la URL carga.

- A. Sí, construirla primero
- B. No, construir cada pieza por separado y unir al final
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q3. [Calidad] Pruebas: ¿cómo quiere trabajar las pruebas?

Contexto: el repo no tiene pruebas, linter ni CI. Para código de infraestructura las comprobaciones habituales son `terraform validate`, `terraform fmt` y que el build de la app compile.

- A. Pruebas después de implementar cada parte (test-after) con comprobaciones de infraestructura (`terraform validate`, build de la app)
- B. Pruebas antes de implementar (TDD) donde sea posible
- C. Una mezcla que explico en Other
- D. Not yet defined
- X. Other (please specify)

[Answer]: B

## Q4. [Operaciones] Despliegue: ¿cuántos entornos habrá y cuándo se despliega?

Contexto: hoy no hay despliegue configurado. Una opción habitual es desplegar a staging al fusionar a `main` y pasar a producción con aprobación manual.

- A. Un solo entorno; se despliega automáticamente al fusionar a `main`
- B. Dos entornos (staging y producción); staging automático al fusionar y producción con aprobación manual
- C. Un solo entorno; despliegue manual
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q5. [Desarrollo] Estilo de código: ¿qué herramientas se usan?

Contexto: el repo no tiene linter ni formateador configurado, y el código está en español.

- A. Ninguna por ahora, solo `terraform fmt` para el código de Terraform
- B. Prettier y ESLint para el código de la app, además de `terraform fmt`
- C. Not yet defined
- X. Other (please specify)

[Answer]: B

## Q6. [Producto] ¿Hay reglas duras que siempre o nunca se deban cumplir?

Contexto: un ejemplo sería "NUNCA crear recursos en AWS sin mi confirmación explícita". Solo se guardan como reglas las que usted declare.

- A. No hay reglas duras por ahora
- B. Sí, las detallo en Other
- C. Not applicable
- D. Not yet defined
- X. Other (please specify)

[Answer]: X. Todo bajo enfoque gitOps, nada se despliega o toca en la cuenta de AWS desde la sesión de claude, a menos que lo haga directamente. Todo cambio en la infra se hace a través de terraform

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
