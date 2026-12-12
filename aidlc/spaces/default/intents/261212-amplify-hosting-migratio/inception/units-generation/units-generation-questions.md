# Preguntas de generación de unidades

Contexto: no hay componentes de negocio nuevos (Domain Design se omitió), así que las unidades agrupan entregables de infraestructura y empaquetado, tomados de `requirements.md` (FR1 a FR4). La etapa de planificación de entrega decidirá el orden; aquí solo se define cómo se parte el trabajo.

## Q1. [Arquitectura] ¿Cómo dividimos el trabajo en unidades?

Contexto: los entregables son el hosting en Amplify con Terraform (FR1, FR2), el pipeline de GitHub Actions (FR3) y Docker (FR4).

- A. Por entregable: una unidad para Amplify con Terraform, otra para el pipeline y otra para Docker
- B. Una sola unidad que lo contiene todo
- C. Por requisito: una unidad por cada FR (cinco o más unidades)
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q2. [Arquitectura] ¿Dónde va el bucket de S3 del estado de Terraform?

Contexto: el estado vive en S3 con bloqueo (FR2.2), pero el bucket tiene que existir antes del primer `terraform apply`. En la revisión de requisitos quedó abierto cómo se crea ese bucket sin que Claude toque AWS.

- A. Dentro de la primera unidad: un paso de arranque documentado que usted ejecuta una sola vez
- B. En una unidad propia de arranque, anterior a las demás
- C. Fuera del alcance del MVP: usted lo crea a mano y el código solo lo referencia
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q3. [Arquitectura] ¿Se puede trabajar Docker en paralelo con el resto?

Contexto: Docker (FR4) no depende de Amplify ni de Terraform, porque Amplify no usa todavía la imagen.

- A. Sí: la unidad de Docker queda independiente y puede construirse en paralelo
- B. No: va al final, después de que el despliegue en Amplify funcione
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q4. [Arquitectura] ¿Qué tipo de unidad asignamos a cada entregable?

Contexto: los tipos posibles son `service`, `spec`, `ui`, `packaging` y `library`. El tipo decide qué documentos de diseño pide la construcción; ninguna unidad aquí es un ejecutable propio ni una pantalla.

- A. Todas `packaging` (archivos de construcción, infraestructura y distribución)
- B. Terraform y pipeline como `packaging`, Docker como `service` (imagen que ejecuta la app)
- C. Not yet defined
- X. Other (please specify)

[Answer]: B

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
