# Preguntas de captura de la intención

## Sources

- [desc] Initial description: "Refactor pequeño como MVP muy corto: cambiar bonito-cielo-app para que el despliegue use AWS Amplify Hosting en vez de Vercel, y verificar cómo se haría el despliegue. No borrar lo relacionado con Vercel; actualizarlo para que funcione con Amplify."
- [scope] Workflow-selected scope: `mvp`.

## Q1. [Producto] ¿Qué problema o necesidad resuelve este cambio?

Contexto: la descripción pide pasar el despliegue de Vercel a AWS Amplify Hosting y a la vez "verificar" el flujo. Necesito saber cuál es el motivo principal.

- A. Quiero desplegar la app en AWS (Amplify) en lugar de Vercel
- B. Quiero probar de punta a punta el flujo de trabajo AI-DLC con un cambio pequeño, y el despliegue es el caso de prueba
- C. Ambas cosas por igual
- D. Not yet defined
- X. Other (please specify)

[Answer]: C

## Q2. [Producto] ¿Quién se beneficia de este cambio?

Contexto: la app es un MVP interno para gestionar ventas, inventario, traslados y usuarios de Bonito Cielo Bites.

- A. El equipo de desarrollo (quien despliega y mantiene la app)
- B. Los usuarios de la app (admin y operarios)
- C. Ambos
- D. Not yet defined
- X. Other (please specify)

[Answer]: C

## Q3. [Producto] ¿Qué resultado le haría decir que el MVP funcionó?

Contexto: define cuándo damos por buena la verificación.

- A. Existe una configuración de Amplify en el repo y se documenta cómo desplegar, sin desplegar de verdad todavía
- B. La app queda desplegada y accesible en Amplify Hosting
- C. Solo se revisa que el flujo AI-DLC corra completo (plan, etapas, aprobaciones), aunque el despliegue quede como propuesta
- D. Not yet defined
- X. Other (please specify)

[Answer]: B

## Q4. [Producto] ¿Por qué ahora?

Contexto: ayuda a priorizar y a saber si hay una fecha o presión detrás.

- A. Se decidió usar AWS como plataforma y Vercel deja de ser la opción
- B. Es una prueba del nuevo flujo de trabajo, sin fecha
- C. Hay una fecha o evento que exige tenerlo listo
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q5. [Producto] ¿Quién decide el alcance y quién aprueba cada etapa?

- A. Solo yo (quien pidió el cambio)
- B. Yo decido y consulto a otra persona del equipo
- C. Lo decide otra persona
- D. Not identified
- X. Other (please specify)

[Answer]: A

## Q6. [Desarrollo] ¿Qué hay que hacer con Vercel?

Contexto: en el repo no encontré ningún archivo ni mención de Vercel (ni `vercel.json`, ni scripts, ni documentación), así que no hay nada que "actualizar" todavía. Tu indicación fue no borrar lo de Vercel.

- A. Nada que preservar: solo agregar la configuración de Amplify
- B. Mantener la opción de Vercel documentada como alternativa junto a Amplify
- C. Existe configuración de Vercel fuera del repo (panel de Vercel) que debo tener en cuenta
- D. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q7. [Producto] ¿Qué queda fuera de esta primera versión?

Contexto: el alcance del flujo ya está elegido (`mvp`); esta pregunta es sobre lo que el producto no debe hacer en esta primera versión.

- A. No crear recursos en AWS ni configurar credenciales; solo preparar y documentar
- B. No cambiar el código de la aplicación (pantallas ni lógica de negocio)
- C. Las dos anteriores
- D. None
- X. Other (please specify)

[Answer]: D

## Q8. [Producto] ¿Cómo quiere que le reporte el avance?

- A. Solo en las aprobaciones de cada etapa
- B. Un resumen breve al final de cada etapa, además de la aprobación
- C. Not applicable
- D. Not yet defined
- X. Other (please specify)

[Answer]: B

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
