# Evidencia de Practices Discovery (borrador del lead)

Modo: brownfield, el lead trabaja solo (sin agentes de apoyo). Profundidad: Standard.

## Qué se inspeccionó

- Historial git (`git log`, `git branch -a`): 25 commits en `main` y ramas; merges "Merge pull request #1" y "#2" en `main`; commit "Test blocking main"; rama actual `chore/aidlc-setup` con ramas remotas `origin/main` y `origin/chore/aidlc-setup`.
- Configuración raíz: `package.json` (scripts `dev`, `build`, `preview`, `typecheck`; sin `test` ni `lint`), `Dockerfile.dev`, `docker-compose.yml`, `README.md`, `CLAUDE.md`.
- Base de conocimiento del código: `aidlc/spaces/default/codekb/bonito-cielo-app/` (code-structure, technology-stack, dependencies, code-quality-assessment, architecture, business-overview).
- Valores por defecto del marco: `aidlc/spaces/default/memory/org.md` (tratados como sugerencias, no hechos).
- No se escaneó la instalación de AI-DLC (`.claude/`, `aidlc/`).

## Hallazgos basados en evidencia

1. `main` recibe cambios solo mediante pull requests (merge commits de GitHub). Rama de integración: `main`.
2. No hay CI, linter, formateador, pruebas ni configuración de despliegue (sin Vercel, sin Amplify, sin Terraform).
3. Docker se usa únicamente para desarrollo local.
4. La app es una SPA cliente sin backend; el artefacto desplegable es `dist/` de `pnpm build`.
5. Convención de idioma: dominio en español; mensajes de commit mayormente en inglés imperativo.
6. Gestor de paquetes: pnpm fijado en `packageManager`.

## Valores solo sugeridos (requieren decisión humana)

- Squash vs. merge commit al integrar Bolts.
- Walking skeleton para esta intención.
- Metodología `test-after`, piso de cobertura 80 % y CI antes de merge.
- Número de entornos, despliegue automático a staging y aprobación manual para producción, mecanismo de disparo (Amplify vs. pipeline externo), rollback.
- Adopción de Prettier/ESLint o solo `terraform fmt` para IaC.

## Decisiones de la entrevista

Las respuestas de la persona reemplazan los valores `[Sugerido]` del borrador:

- Q1: cambios a `main` por pull request (confirma la evidencia del historial).
- Q2: sí, walking skeleton primero (publicar la app en Amplify vía Terraform y verificar la URL).
- Q3: pruebas antes de implementar (TDD) donde sea posible; reemplaza el `test-after` sugerido.
- Q4: un solo entorno con despliegue automático al fusionar a `main`; reemplaza el esquema staging + producción con aprobación manual, por lo que no hay aprobación de producción.
- Q5: Prettier y ESLint para la app, además de `terraform fmt`.
- Q6: reglas duras declaradas: todo cambio de infraestructura por Terraform bajo GitOps (ALWAYS) y nada se despliega ni se toca en AWS desde la sesión de Claude salvo que la persona lo haga directamente (NEVER). Solo estas dos se guardan como reglas.

## Incertidumbres sin resolver

- Si "Test blocking main" indica protección de rama real en GitHub (no verificable desde el repo).
- Si existe ya un entorno desplegado fuera del repo.
- Cuenta/región AWS y nombre del entorno para Amplify.
- Mecanismo de disparo del despliegue (Amplify conectado al repo vs. pipeline externo) y estrategia de rollback.
- Piso de cobertura y CI antes de merge: no se preguntó; se mantienen los valores por defecto del marco y el repo no tiene pruebas ni CI.
- Cómo aplicar TDD a Terraform y a una SPA sin suite de pruebas (framework de pruebas por definir en diseño).
- Squash vs. merge commit al integrar Bolts: no se preguntó, rige el valor por defecto del marco.
