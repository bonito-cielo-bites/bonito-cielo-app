# Bonito Cielo App - test

MVP de gestión de ventas, inventario, traslados y usuarios para Bonito Cielo Bites, construido con React + TypeScript + Vite.

## Desarrollo local

### Opción 1: con Docker (recomendado)

**Requisitos:** Docker Desktop (o Docker Engine + Compose) instalado y **corriendo**. No necesitas tener Node.js ni pnpm instalados en tu máquina — todo se ejecuta dentro del contenedor.

1. Clona el repo y ubícate en la carpeta del proyecto:

   ```bash
   git clone <url-del-repo>
   cd bonito-cielo-app
   ```

2. Levanta la app (la primera vez construye la imagen e instala dependencias, puede tardar uno o dos minutos; las siguientes veces es casi instantáneo):

   ```bash
   docker compose up
   ```

3. Abre [http://localhost:5173](http://localhost:5173) en tu navegador. Deberías ver la pantalla de login.

4. Edita cualquier archivo en `src/` y guarda — el cambio se refleja solo en el navegador (hot reload), sin reiniciar el contenedor ni reconstruir la imagen.

5. Para detener la app, presiona `Ctrl+C` en la terminal donde corre, o desde otra terminal:

   ```bash
   docker compose down
   ```

**Comandos útiles:**

| Quiero... | Comando |
|---|---|
| Levantar la app en segundo plano (sin bloquear la terminal) | `docker compose up -d` |
| Ver los logs si la corriste en segundo plano | `docker compose logs -f` |
| Reconstruir la imagen (por ejemplo, tras cambiar `package.json`) | `docker compose up --build` |
| Detener y eliminar el contenedor | `docker compose down` |

**Problemas comunes:**

- *"Cannot connect to the Docker daemon"*: abre Docker Desktop y espera a que termine de iniciar, luego vuelve a intentar `docker compose up`.
- *El puerto 5173 ya está en uso*: cierra cualquier otro proceso que lo esté usando (por ejemplo, una instancia de `pnpm dev` corriendo en el host) o cambia el mapeo de puertos en `docker-compose.yml`.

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
