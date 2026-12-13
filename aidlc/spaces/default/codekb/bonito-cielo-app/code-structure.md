# Estructura del código

## Organización
Paquete único (no monorepo), ESM (`"type": "module"`).

```
bonito-cielo-app/
  index.html            entrada Vite; carga /src/main.tsx y fuente Inter
  package.json          scripts dev/build/preview/typecheck; pnpm@9.15.0
  pnpm-lock.yaml
  vite.config.ts        plugin react; server host:true, port 5173
  tsconfig.json         referencias a app y node
  tsconfig.app.json     strict, jsx react-jsx, include src
  tsconfig.node.json    include vite.config.ts
  tailwind.config.js    paleta brand
  postcss.config.js
  Dockerfile.dev        imagen de desarrollo (node:20-alpine)
  docker-compose.yml    servicio app, puerto 5173
  .dockerignore         node_modules, dist, .git
  docs/superpowers/     plan y spec de la config React + pnpm + Docker dev
  src/
    main.tsx            monta App en StrictMode
    App.tsx             raíz: estado, login gate, navegación
    index.css           directivas Tailwind, fuente, animaciones
    vite-env.d.ts
    components/         una pantalla por archivo + common.tsx
    config/catalogo.ts  CATALOGO, PUNTOS_DISTRIBUCION, MEDIOS_PAGO
    types/index.ts      modelo de dominio
    assets/brand/logo/  3 PNG de logo
```

## Clasificación de archivos
- Configuración/build: `package.json`, `vite.config.ts`, `tsconfig*.json`, `tailwind.config.js`, `postcss.config.js`.
- Infraestructura (solo dev): `Dockerfile.dev`, `docker-compose.yml`, `.dockerignore`.
- Modelo: `src/types/index.ts`.
- Configuración de dominio: `src/config/catalogo.ts`.
- UI/lógica: `src/App.tsx`, `src/components/*.tsx`.
- Pruebas: ninguna.

## Patrones
- Props drilling con setters; sin contexto, reducer ni hooks propios.
- Lógica de negocio inline en los componentes.
- Idioma de dominio: español (nombres, textos).
