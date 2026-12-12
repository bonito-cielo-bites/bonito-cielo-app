# Preguntas de análisis de requisitos

## Q1. [Operaciones] ¿Quién ejecuta los cambios de infraestructura (`terraform apply`) y desde dónde?

Contexto: usted fijó la regla de que nada se despliega ni se toca en la cuenta de AWS desde la sesión de Claude y que todo cambio de infraestructura va por Terraform bajo GitOps. Eso significa que alguien o algo distinto de esta sesión aplica el código.

- A. Usted, desde su computador, después de revisar el plan de Terraform
- B. Un pipeline de GitHub Actions que corre al fusionar a `main`
- C. Un pipeline de GitHub Actions, pero con una aprobación manual suya antes de aplicar
- D. Not yet defined
- X. Other (please specify)

[Answer]: B

## Q2. [Operaciones] ¿Dónde se guarda el estado de Terraform?

Contexto: Terraform necesita guardar qué recursos creó. Con varias personas o con un pipeline conviene un lugar compartido.

- A. En un bucket de S3 (con bloqueo de estado)
- B. En un archivo local de su computador (solo para este MVP)
- C. En un servicio de Terraform en la nube
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q3. [Desarrollo] ¿Para qué se usa Docker en este cambio?

Contexto: Amplify Hosting publica archivos estáticos y no ejecuta contenedores. Hoy el repo solo tiene `Dockerfile.dev` (desarrollo).

- A. Solo para desarrollo local: mejorar el `Dockerfile.dev` y el `docker-compose.yml` existentes
- B. Además, una imagen de producción que sirva el build (`dist/`), sin que Amplify la use todavía
- C. Not yet defined
- X. Other (please specify)

[Answer]: B

## Q4. [Operaciones] ¿Qué región de AWS y qué dirección web usará la app?

Contexto: Amplify entrega por defecto una dirección del tipo `*.amplifyapp.com`; un dominio propio requiere configuración adicional.

- A. Región `us-east-1` y la dirección por defecto de Amplify
- B. Otra región (la detallo en Other) y la dirección por defecto de Amplify
- C. Un dominio propio (lo detallo en Other)
- D. Not yet defined
- X. Other (please specify)

[Answer]: X. Usa us-west-2

## Q5. [Calidad] ¿Cómo comprobamos que el despliegue funcionó?

Contexto: la app tiene dos usuarios de prueba (`laura`, administradora, y `cafeto1`, operario). Esta comprobación será el criterio de aprobado o fallido del MVP.

- A. La URL de Amplify carga la app y el login de `laura` y de `cafeto1` funciona
- B. La URL de Amplify carga la app (sin probar el login)
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q6. [Operaciones] Seguimiento: región `us-west-2`, ¿qué dirección web usará la app?

Contexto: en Q4 indicó la región `us-west-2` pero no dijo si la app usará la dirección por defecto de Amplify o un dominio propio.

- A. La dirección por defecto de Amplify (`*.amplifyapp.com`)
- B. Un dominio propio (lo detallo en Other)
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
