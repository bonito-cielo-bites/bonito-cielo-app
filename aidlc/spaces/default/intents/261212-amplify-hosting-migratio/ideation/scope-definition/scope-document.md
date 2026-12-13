# Documento de alcance

Base: `ideation/intent-capture/intent-statement.md`, `ideation/feasibility/feasibility-assessment.md`, `ideation/feasibility/constraint-register.md` y `scope-definition-questions.md`.

## Dentro del alcance

- Configuración de Amplify Hosting en el repositorio, para construir la app desde GitHub. [Q2]
- Despliegue real de la app, accesible por una URL de Amplify. [Q2]
- Infraestructura como código con Terraform para el hosting. [Q2] (Terraform para el hosting: restricción C-03 del registro de restricciones)
- Docker (entorno de ejecución en contenedor) para el hosting. [Q2] (restricción C-03)

El alcance mínimo que entrega valor incluye las cuatro capacidades; todas son indispensables. [Q1] [Q2]

## Fuera del alcance

- Base de datos (Supabase o Postgres): queda para una iniciativa posterior (Q8 de `feasibility-questions.md`, restricción C-03).
- Cambios en las pantallas o la lógica de negocio de la app (la app se despliega como está; ver `intent-statement.md`).

## Orden de trabajo

1. Terraform y Docker primero. [Q3]
2. Luego el despliegue real con Amplify. [Q3]

Criterio de prioridad: primero lo que reduce más riesgo; el riesgo principal está en la infraestructura. [Q4] [Q6]

## Fechas límite

Ninguna capacidad tiene fecha límite. [Q5]

## Dependencias

- La cuenta de AWS y los permisos deben existir antes del despliegue real (dependencia D-1 del registro RAID).

## Assumptions & Open Questions

None.
