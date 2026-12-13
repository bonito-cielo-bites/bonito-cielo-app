# Evaluación de calidad del código

## Pruebas
Sin suite, sin directorio de pruebas ni configuración de cobertura (confirmado en `CLAUDE.md`).

## Linting y formato
Sin ESLint ni Prettier. Verificación de tipos con `pnpm typecheck` y `strict`, `noUnusedLocals`, `noUnusedParameters`.

## CI/CD
Ninguno versionado: sin `.github/workflows`, `amplify.yml`, `vercel.json` ni Terraform.

## Documentación
`README.md` cubre desarrollo local (Docker y sin Docker) y `CLAUDE.md` describe arquitectura. Comentarios en código escasos.

## Deuda técnica
- Estado solo en memoria; sin backend.
- Autenticación y contraseñas en texto plano en el bundle (`src/App.tsx`).
- `alert`/`window.confirm` para validación y confirmación.
- `Date.now()` como `id`.
- Datos semilla con vencimientos 2026-07/08, ya pasados.
- Lógica de negocio inline en componentes grandes (`Ventas.tsx` 300 líneas, `Inventario.tsx` 265).
- Sin `engines`/`.nvmrc` ni Dockerfile de producción.

## Riesgos para la migración
Sin pruebas, la verificación del despliegue depende de `pnpm build` y de una revisión manual del sitio publicado.
