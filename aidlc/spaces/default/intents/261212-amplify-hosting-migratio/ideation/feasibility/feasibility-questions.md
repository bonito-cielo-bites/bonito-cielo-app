# Preguntas de factibilidad y restricciones

## Q1. [Operaciones] ¿Qué cuenta y acceso de AWS existen hoy?

Contexto: el éxito elegido es que la app quede desplegada en Amplify Hosting, lo que exige una cuenta de AWS y permisos para crear la aplicación en Amplify.

- A. Ya existe una cuenta de AWS con permisos para crear apps en Amplify
- B. Existe la cuenta, pero faltan permisos o configuración
- C. Todavía no existe cuenta de AWS
- D. Not yet defined
- X. Other (please specify)

[Answer]: C

## Q2. [Desarrollo] ¿De dónde se conectará Amplify para construir y publicar la app?

Contexto: el repo está en GitHub (`bonito-cielo-bites/bonito-cielo-app`) y la app es una SPA de Vite que genera `dist/` con `pnpm build`. Amplify puede construir desde el repositorio o recibir un build subido a mano.

- A. Conectar Amplify al repositorio de GitHub para construir y publicar en cada cambio de `main`
- B. Subir manualmente el build (`dist/`) a Amplify
- C. Decidirlo en una etapa de diseño posterior
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q3. [Desarrollo] ¿Hay decisiones ya tomadas de tecnología complementaria?

Contexto: hoy la app no tiene backend ni persistencia (todo vive en el estado de React), y el alcance de este MVP es solo el despliegue.

- A. Ninguna: solo hosting de la app tal como está
- B. Sí, hay decisiones de base de datos, contenedores o infraestructura como código que deben respetarse (las detallo en Other)
- C. Se decidirán en una iniciativa posterior, fuera de este MVP
- D. Not yet defined
- X. Other (please specify)

[Answer]: X. Vamos a usar docker, terraform para el IaC y una Base de datos supabase o postgres. Apertura para elegir otras tecnologías posteriormente

## Q4. [Producto] ¿Hay requisitos regulatorios o de datos?

Contexto: la app se usa con datos de ejemplo en memoria, con un login simple de usuario y contraseña en el navegador.

- A. No hay requisitos regulatorios ni de residencia de datos para este MVP
- B. Sí hay requisitos (los detallo en Other)
- C. Not applicable
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q5. [Producto] ¿Qué plazo y presupuesto aplican?

- A. Sin fecha límite; el costo de Amplify en capa gratuita o uso mínimo es aceptable
- B. Hay una fecha límite (la detallo en Other)
- C. Hay un tope de costo mensual (lo detallo en Other)
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q6. [Producto] ¿Hay bloqueos organizacionales o ventanas de congelamiento?

Contexto: en el repo, `main` solo recibe cambios por pull request.

- A. Ninguno, más allá de que los cambios lleguen a `main` por pull request
- B. Sí, hay bloqueos o congelamientos (los detallo en Other)
- C. Not applicable
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q7. [Operaciones] Seguimiento: sin cuenta de AWS, ¿cómo se logra el éxito "app desplegada en Amplify"?

Contexto: en Q1 respondió que todavía no existe cuenta de AWS, y en la captura de la intención el éxito elegido fue que la app quede desplegada y accesible en Amplify Hosting. Crear la cuenta y los permisos es un paso suyo, fuera de lo que yo puedo hacer.

- A. Usted crea la cuenta de AWS y los permisos antes de la etapa de despliegue; este MVP incluye el despliegue real
- B. Este MVP termina con la configuración de Amplify lista y documentada; el despliegue real se hace después, cuando exista la cuenta
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q8. [Producto] Seguimiento: la base de datos, Docker y Terraform, ¿entran en este MVP?

Contexto: en Q3 indicó que usarán Docker, Terraform para infraestructura como código y una base de datos Supabase o Postgres. En la captura de la intención el MVP era solo cambiar el despliegue, con la app sin backend. Incluirlo todo agranda bastante el MVP.

- A. Entran todos en este MVP
- B. Entran solo Docker y Terraform para el hosting; la base de datos queda para después
- C. Ninguno entra; este MVP es solo Amplify Hosting y lo demás queda para iniciativas posteriores
- D. Not yet defined
- X. Other (please specify)

[Answer]: B

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
