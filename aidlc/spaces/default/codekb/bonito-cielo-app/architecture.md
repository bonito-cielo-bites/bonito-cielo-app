## Architecture Analysis

### System Overview
SPA estática de React 18 + TypeScript construida con Vite. No hay backend, router, store ni persistencia. El resultado de `pnpm build` es un conjunto de archivos estáticos en `dist/` (un `index.html` y assets con hash), apto para hosting estático.

### Architectural Style
Monolito de frontend, solo cliente. Evidencia: el estado completo (`usuarios`, `inventario`, `ventas`) vive en `useState` dentro de `src/App.tsx`; la navegación es una unión `Tab` en estado, sin URLs por pantalla.

### Component Relationships

```mermaid
flowchart TD
  main[main.tsx] --> App[App.tsx]
  App --> Login[LoginScreen]
  App --> Dash[Dashboard]
  App --> Ventas[Ventas]
  App --> Inv[Inventario]
  App --> Tras[Traslados]
  App --> Usu[Usuarios]
  App --> Common[common.tsx]
  Ventas --> Cat[config/catalogo.ts]
  Inv --> Cat
  Tras --> Cat
  Dash --> Cat
  App --> Types[types/index.ts]
```

Texto: `main.tsx` monta `App`; `App` renderiza `LoginScreen` o, tras autenticarse, una pantalla según `activeTab`. Las pantallas usan `config/catalogo.ts` y `types/index.ts`.

### Data Flow
`App` posee tres porciones de estado y las pasa como props con sus setters y `notificar`. Cada pantalla calcula el nuevo arreglo completo y lo devuelve con el setter. No hay red ni almacenamiento: al recargar se pierde todo.

### Key Design Decisions
- PEPS por vencimiento y `lotesAfectados` en cada `Venta` para anular con precisión.
- Traslados crean una fila nueva en el destino (nuevo `id`), sin mutar lotes entre sedes.
- Catálogo centralizado en `src/config/catalogo.ts`.
- Navegación sin router: no hay rutas profundas, por lo que el hosting no requiere reescrituras de rutas SPA.

### Despliegue actual (relevante al intent)
- Producción: nada versionado. Ni `vercel.json`, ni `amplify.yml`, ni Terraform, ni CI.
- Desarrollo: `Dockerfile.dev` + `docker-compose.yml` ejecutan `pnpm dev` (Vite, puerto 5173, `host: true`) con bind mount.
- Build: `pnpm build` -> `dist/`; `pnpm preview` sirve el build.
- Único recurso externo en runtime: Google Fonts (Inter) desde `index.html`.

### Improvement Opportunities
- Añadir `amplify.yml`, Dockerfile de producción y Terraform para el hosting.
- Fijar versión de Node (`engines` o `.nvmrc`).
- Añadir persistencia/backend (fuera del alcance de este intent).

## Interaction Diagrams

### Venta con PEPS

```mermaid
sequenceDiagram
  actor U as Usuario
  participant V as Ventas
  participant A as App (estado)
  U->>V: Envía formulario de venta
  V->>V: Filtra lotes por ubicación y presentación, ordena por vencimiento
  V->>V: Descuenta lotes y arma lotesAfectados
  V->>A: setInventario(nuevo)
  V->>A: setVentas([venta, ...ventas])
  V->>A: notificar("Venta registrada aplicando PEPS")
```

Texto: el formulario valida cantidad y disponibilidad, descuenta lotes por vencimiento, y actualiza inventario y ventas en `App`.

### Traslado entre sedes

```mermaid
sequenceDiagram
  actor U as Usuario
  participant T as Traslados
  participant A as App (estado)
  U->>T: Elige lote, destino y cantidad
  T->>T: Valida destino distinto y cantidad
  T->>A: setInventario(origen reducido + fila nueva en destino)
  T->>A: notificar
```

Texto: se reduce el lote origen y se agrega una fila nueva al destino con mismo lote y vencimiento.
