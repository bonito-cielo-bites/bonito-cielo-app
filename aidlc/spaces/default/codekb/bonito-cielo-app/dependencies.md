# Dependencias

## Externas (runtime)
- `react` ^18.3.1, `react-dom` ^18.3.1
- `lucide-react` ^0.469.0

## Externas (desarrollo/build)
- `vite` ^6.0.7, `@vitejs/plugin-react` ^4.3.4
- `typescript` ^5.7.3, `@types/react` ^18.3.18, `@types/react-dom` ^18.3.5
- `tailwindcss` ^3.4.17, `postcss` ^8.5.1, `autoprefixer` ^10.4.20

Bloqueo de versiones: `pnpm-lock.yaml`. Gestor fijado por `packageManager: pnpm@9.15.0` (requiere corepack en CI/Amplify).

## Externas de red
- Google Fonts (Inter) desde `index.html`.

## Internas
`App` -> pantallas y `common`; pantallas -> `config/catalogo` y `types`; `Dashboard` -> `common` (`KpiCard`). Sin dependencias circulares evidentes.

## Imagen base
`node:20-alpine` en `Dockerfile.dev`.
