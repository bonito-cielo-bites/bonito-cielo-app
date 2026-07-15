# Migración a proyecto React (pnpm) con Docker para desarrollo local

## Contexto

El repositorio contiene actualmente un prototipo de MVP sin build tooling:

- `app.html` (738 líneas): prototipo funcional completo, carga React 18, ReactDOM y Babel Standalone vía CDN, y transpila JSX en el navegador en tiempo real. Contiene la lógica completa de: login, ventas, inventario, traslados, usuarios y dashboard. Usa Tailwind vía CDN y FontAwesome vía CDN para iconos.
- `app.ts` (60 líneas): intento incompleto de extraer el componente principal a un archivo `.ts` real usando `lucide-react` como librería de iconos y tipado de React. Según su propio comentario interno, le falta casi toda la lógica de negocio (ventas, inventario, traslados, usuarios, dashboard) — solo tiene el estado inicial y un render placeholder.
- No existe `package.json`, ni configuración de build, ni Docker, ni gestor de paquetes configurado.

El objetivo es convertir esto en un proyecto React real, gestionado con `pnpm`, que se pueda levantar en Docker para desarrollo local con recarga en caliente (hot reload), migrando toda la lógica de negocio de `app.html` hacia una estructura de componentes real, usando la base de tipos/estructura ya iniciada en `app.ts`.

## Decisiones (confirmadas con el usuario)

1. **Fuente de verdad**: combinar ambos archivos. La estructura/tipado de `app.ts` es la base; toda la lógica faltante (ventas, inventario, traslados, usuarios, dashboard) se completa migrando el código funcional de `app.html`.
2. **Build tool**: Vite. Arranque y HMR rápidos, config mínima, soporte nativo de TypeScript, apto para SPA.
3. **Iconos**: `lucide-react` (paquete npm) como estándar único. Los iconos `fa-*` usados en `app.html` (FontAwesome vía CDN) se mapean a su equivalente más cercano en `lucide-react`.
4. **Gestor de paquetes**: `pnpm`.
5. **Estilos**: Tailwind CSS instalado como dependencia real (PostCSS), no vía CDN — necesario para que el build de Vite lo procese correctamente y se purgue el CSS no usado.
6. **Contenerización**: Docker solo para desarrollo local (no se define aún imagen de producción). Debe soportar hot reload editando archivos del host.

## Estructura del proyecto

```
bonito-cielo-app/
├── src/
│   ├── main.tsx                 # entry point, monta <App /> en #root
│   ├── App.tsx                  # componente raíz (antes app.ts), con lógica completa
│   ├── config/
│   │   └── catalogo.ts          # CATALOGO, PUNTOS_DISTRIBUCION, MEDIOS_PAGO
│   ├── types/
│   │   └── index.ts             # Usuario, Producto, Presentacion, ItemInventario, Venta, Traslado
│   └── components/
│       ├── LoginScreen.tsx
│       ├── ventas/               # formulario y listado de ventas
│       ├── inventario/           # listado y gestión de inventario por punto
│       ├── traslados/            # traslados entre puntos de distribución
│       ├── usuarios/             # gestión de usuarios (solo admin)
│       └── dashboard/            # resumen para admin
├── index.html                    # entry HTML de Vite (reemplaza app.html)
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── package.json                  # gestionado con pnpm
├── pnpm-lock.yaml
├── Dockerfile.dev
├── docker-compose.yml
├── .dockerignore
└── README.md                     # instrucciones de desarrollo local (con y sin Docker)
```

Los archivos `app.html` y `app.ts` originales se eliminan una vez migrada su lógica a `src/`.

## Migración de lógica (de `app.html`/`app.ts` a `src/`)

- **Estado global de la app** (`currentUser`, `activeTab`, `usuarios`, `inventario`, `ventas`, `notificacion`) vive en `App.tsx`, igual que en el prototipo original — se mantiene en memoria (`useState`), sin persistencia ni backend, tal como está hoy.
- **Catálogo y constantes** (`CATALOGO`, `PUNTOS_DISTRIBUCION`, `MEDIOS_PAGO`) se extraen a `src/config/catalogo.ts` para no vivir hardcodeados dentro del componente.
- **Tipos**: se definen interfaces TypeScript para `Usuario`, `Producto`, `Presentacion`, `ItemInventario`, `Venta`, reemplazando los objetos implícitos (`any`) que tenía `app.ts`.
- **Pantallas/secciones** (`LoginScreen`, Ventas, Inventario, Traslados, Usuarios, Dashboard) se extraen como componentes independientes bajo `src/components/`, recibiendo el estado y los setters necesarios por props — no se introduce un state manager (Redux/Zustand) porque el alcance actual no lo justifica (YAGNI).
- **Iconos**: cada uso de `<i className="fa-solid fa-...">` en `app.html` se reemplaza por el componente equivalente de `lucide-react` (ya usado parcialmente en `app.ts`).
- **Estilos**: las clases de Tailwind ya usadas en `app.html` se conservan tal cual (son solo utilidades de clase, compatibles con la instalación real de Tailwind vía PostCSS).

## Docker para desarrollo local

**`Dockerfile.dev`**
- Base: `node:20-alpine`.
- Habilita `pnpm` vía `corepack enable`.
- Copia `package.json` + `pnpm-lock.yaml`, ejecuta `pnpm install`.
- Copia el resto del código (aunque en dev se sobreescribe por el volumen montado).
- `CMD ["pnpm", "dev", "--host", "0.0.0.0"]` — necesario para que el servidor de Vite sea accesible desde fuera del contenedor.

**`docker-compose.yml`**
- Un servicio `app` construido desde `Dockerfile.dev`.
- Monta el directorio del proyecto como volumen (`.:/app`) para que los cambios del host disparen el HMR de Vite dentro del contenedor.
- Monta `node_modules` como volumen anónimo (`/app/node_modules`) para que no se sobreescriba con el del host (que puede no existir o tener binarios de otra plataforma).
- Expone el puerto de Vite (por defecto `5173:5173`).

**Flujo de uso esperado**: `docker compose up` levanta el entorno; el desarrollador edita archivos en su editor local; Vite recarga en caliente y el navegador en `http://localhost:5173` refleja el cambio sin reconstruir la imagen.

## Fuera de alcance

- Backend/API real (todo el estado sigue en memoria del cliente).
- Persistencia (localStorage, base de datos).
- Dockerfile/compose de producción (build optimizado, servidor estático, etc.).
- Autenticación real (los usuarios/contraseñas seguirán hardcodeados en el estado inicial, tal como en el prototipo — se señala como hallazgo de la revisión de código pero no se corrige en este alcance).

## Hallazgos de la revisión de código (no bloqueantes)

1. Usuarios y contraseñas en texto plano hardcodeados en el estado inicial de la app — aceptable para datos de demo de un MVP, pero a evitar si se avanza hacia producción.
2. Todo el estado (usuarios, inventario, ventas) vive únicamente en memoria del navegador (`useState`) y se pierde al refrescar la página — no hay persistencia ni backend todavía.
3. Duplicación de lógica entre `app.html` y `app.ts` — se resuelve unificando en `src/` como parte de esta migración.

## Criterios de éxito

- `pnpm install && pnpm dev` levanta la app localmente sin Docker.
- `docker compose up` levanta la app dentro de Docker, accesible en `http://localhost:5173`.
- Editar un archivo en `src/` (por ejemplo, cambiar un texto en `LoginScreen.tsx`) se refleja en el navegador sin reiniciar el contenedor.
- La app conserva toda la funcionalidad visible en `app.html`: login, tabs de ventas/inventario/traslados/usuarios/dashboard según el rol del usuario.
