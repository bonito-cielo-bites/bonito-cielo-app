# Preguntas de definición de alcance

## Q1. [Producto] ¿Cuál es el alcance mínimo que entrega valor?

Contexto: hasta ahora el MVP incluye Amplify Hosting conectado al repo de GitHub, el despliegue real, y Docker y Terraform para el hosting. La base de datos queda para después.

- A. Amplify Hosting funcionando con la app desplegada; Docker y Terraform son deseables pero no indispensables
- B. Amplify Hosting desplegado mediante Terraform, con Docker incluido; todo es indispensable
- C. Amplify Hosting desplegado y documentado como se hace; Docker y Terraform quedan como siguiente paso
- D. Not yet defined
- X. Other (please specify)

[Answer]: B

## Q2. [Producto] ¿Qué capacidades son indispensables y cuáles deseables?

Elija las que son indispensables (select all that apply); el resto se tratará como deseables.

- A. Configuración de Amplify en el repo (build de la app)
- B. Despliegue real accesible por una URL de Amplify
- C. Infraestructura como código con Terraform
- D. Docker (entorno de ejecución en contenedor)
- X. Other (please specify)

[Answer]: A, B, C, D

## Q3. [Desarrollo] ¿Qué dependencias hay entre esas capacidades?

Contexto: la cuenta de AWS tiene que existir antes del despliegue (dependencia ya registrada).

- A. Primero la configuración de Amplify, luego el despliegue real, luego Terraform y Docker sobre lo ya funcionando
- B. Primero Terraform y Docker, luego el despliegue real con Amplify
- C. Sin dependencias fuertes; se pueden hacer en paralelo
- D. Not yet defined
- X. Other (please specify)

[Answer]: B

## Q4. [Producto] ¿Qué criterio de orden prefiere?

- A. Primero lo que reduce más riesgo (por ejemplo, el despliegue real)
- B. Primero lo que entrega más valor visible
- C. Primero lo que no depende de nada más
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q5. [Producto] ¿Hay fechas límite ligadas a alguna capacidad?

Contexto: en la factibilidad indicó que no hay fecha límite.

- A. No, ninguna capacidad tiene fecha límite
- B. Sí (la detallo en Other)
- C. Not applicable
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q6. [Producto] Seguimiento: el orden de Q3 y el criterio de Q4, ¿cómo se concilian?

Contexto: en Q3 eligió hacer primero Terraform y Docker y después el despliegue real con Amplify. En Q4 eligió empezar por lo que reduce más riesgo, y el ejemplo que di era el despliegue real. Ambas respuestas pueden convivir, pero conviene confirmar cuál es el orden de trabajo.

- A. Mantener el orden de Q3: Terraform y Docker primero, luego el despliegue real con Amplify; el riesgo principal está en la infraestructura
- B. Hacer primero el despliegue real con Amplify para reducir riesgo, y luego pasarlo a Terraform y Docker
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
