# Preguntas de CI Pipeline

Decisiones ya tomadas, que no se vuelven a preguntar: herramienta GitHub Actions (requirements.md FR3.1); rama de trabajo con pull request a `main` (`team.md`); un solo entorno; sin repositorio de artefactos propio (Amplify construye y publica).

## Q1. ¿Qué comprobaciones debe correr la CI en cada pull request a `main`, antes de fusionar?

A. App (`typecheck` y `build`), Terraform (`fmt`, `validate`, `test` con proveedor simulado) e imagen de Docker (6 comprobaciones)
B. App y Terraform, sin la imagen de Docker
C. Solo la app
X. Other (please specify)

[Answer]: A. App, terraform y docker, pero en steps diferentes que puedan ejecutarse en paralelo
