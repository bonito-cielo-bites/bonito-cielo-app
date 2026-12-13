# Evaluación de factibilidad

Base: `ideation/intent-capture/intent-statement.md` (problema: pasar el despliegue de Vercel a AWS Amplify Hosting y probar el flujo AI-DLC) y las respuestas de `feasibility-questions.md`.

## Resumen

El cambio es factible. Es una app de una sola página sin backend ni persistencia, que se construye con `pnpm build` y produce archivos estáticos, y Amplify Hosting sirve ese tipo de aplicación. El repo no contiene configuración de Vercel, así que no hay nada que migrar, solo que agregar. El principal bloqueo no es técnico: todavía no existe una cuenta de AWS (Q1).

## Viabilidad técnica

- La app se compila con un comando estándar y entrega archivos estáticos; no necesita servidor propio (hecho verificado en el repo: React, Vite y pnpm, sin backend).
- Amplify se conectará al repositorio de GitHub para construir y publicar en cada cambio de `main` (Q2).
- No hay requisitos regulatorios ni de residencia de datos para este MVP (Q4).

## Alcance confirmado en esta etapa

- Entran Docker y Terraform para el hosting; la base de datos (Supabase o Postgres) queda para una iniciativa posterior (Q8).
- El MVP incluye el despliegue real, con la cuenta y los permisos de AWS creados por la persona que pidió el cambio antes de esa etapa (Q7).
- Plazo y presupuesto: sin fecha límite; capa gratuita o uso mínimo aceptable (Q5).

## Análisis de riesgo

| Riesgo | Efecto | Mitigación |
|--------|--------|------------|
| No existe cuenta de AWS (Q1) | El despliegue real no puede empezar | La persona que pidió el cambio crea la cuenta y los permisos antes del despliegue (Q7) |
| El alcance crece al sumar Docker y Terraform a un MVP "muy corto" (Q3, Q8) | El MVP deja de ser corto | Limitar Docker y Terraform al hosting; dejar la base de datos fuera (Q8) |
| Crear recursos y credenciales en AWS | Costos o exposición de secretos | Pedir confirmación explícita antes de cada acción en AWS |

## Veredicto

Factible, con una dependencia externa: la cuenta de AWS.

## Assumptions & Open Questions

None.
