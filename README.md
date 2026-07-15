# Bonito Cielo App

MVP de gestión de ventas, inventario, traslados y usuarios para Bonito Cielo Bites, construido con React + TypeScript + Vite.

## Desarrollo local

### Opción 1: con Docker (recomendado)

Requiere Docker y Docker Compose instalados.

```bash
docker compose up
```

La app queda disponible en [http://localhost:5173](http://localhost:5173). Los cambios en `src/` se reflejan al instante (hot reload) sin reconstruir la imagen.

Para detenerla: `docker compose down`.

### Opción 2: sin Docker

Requiere Node.js 20+ y `pnpm` instalados.

```bash
pnpm install
pnpm dev
```

La app queda disponible en [http://localhost:5173](http://localhost:5173).

### Usuarios de prueba

| Usuario | Contraseña | Rol |
|---|---|---|
| `laura` | `123` | Administrador |
| `cafeto1` | `123` | Operario |

## Otros comandos

- `pnpm build` — build de producción (a `dist/`).
- `pnpm typecheck` — verifica tipos de TypeScript sin generar archivos.
