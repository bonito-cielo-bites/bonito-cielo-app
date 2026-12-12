# Evaluación de historias de usuario

## Decisión

Skip (omitir).

## Justificación

El cambio es solo de infraestructura y despliegue: configuración de Amplify Hosting, Terraform, un pipeline de GitHub Actions y Docker (`requirements.md`, FR1 a FR4). No se modifican las pantallas ni la lógica de negocio de la aplicación (`requirements.md`, FR6.1), y el repositorio no contiene configuración previa de Vercel ni de Amplify, por lo que no hay un flujo de usuario que cambie. La regla de la etapa indica omitir las historias de usuario en cambios solo de infraestructura.

## Factores considerados

- Tipo de proyecto: refactor de despliegue sobre una app existente (brownfield).
- Alcance visible para el usuario: ninguno nuevo. El único comportamiento observable es que la app cargue en la URL de Amplify con el mismo inicio de sesión (`requirements.md`, FR5.1).
- Complejidad de negocio: ninguna; la app no cambia.
- Personas: un único criterio de aceptación con dos usuarios de prueba (`laura` y `cafeto1`), ya cubierto como requisito verificable.

## Cobertura alternativa

Los requisitos de `requirements.md` bastan: cada uno lleva su criterio de aprobado o fallido, y FR5.1 cubre la verificación desde la perspectiva de los dos usuarios de prueba.

## Assumptions & Open Questions

None.
