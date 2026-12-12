# Declaración de intención: despliegue de Bonito Cielo App en AWS Amplify

## Problema (Problem Statement)

- Se necesita que el despliegue de bonito-cielo-app use AWS Amplify Hosting en lugar de Vercel. [desc] [Q1]
- El cambio también sirve para probar de punta a punta el flujo de trabajo AI-DLC con un refactor pequeño; ambos objetivos tienen el mismo peso. [Q1]
- La actualización debe preservar lo que exista relacionado con Vercel y adaptarlo para Amplify; en el repo no hay nada de Vercel que preservar, así que solo se agrega la configuración de Amplify. [desc] [Q6]

## Cliente objetivo (Target Customer)

- Se benefician tanto el equipo de desarrollo, que despliega y mantiene la app, como los usuarios de la app. [Q2]

## Métricas de éxito (Success Metrics)

- El MVP funciona cuando la app queda desplegada y accesible en Amplify Hosting. [Q3]

## Motivo de la iniciativa (Initiative Trigger)

- Se decidió usar AWS como plataforma y Vercel deja de ser la opción de despliegue. [Q4]

## Initial Scope Signal

- Alcance del flujo de trabajo: `mvp` (workflow-selected). [scope]
- Límite de producto confirmado: no se excluye nada de la primera versión. [Q7]

## Assumptions & Open Questions

None.
