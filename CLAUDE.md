# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Bonito Cielo App is an MVP for Bonito Cielo Bites to manage sales, inventory, transfers between locations, and users. Stack: React 18 + TypeScript + Vite + Tailwind CSS. The codebase's domain language is Spanish (variable names, UI copy, comments) — keep new code consistent with that.

## Commands

Package manager is **pnpm** (pinned via `packageManager` in package.json).

```bash
pnpm install       # install dependencies
pnpm dev           # start Vite dev server on http://localhost:5173
pnpm build         # tsc -b (project references) + vite build → dist/
pnpm preview       # preview the production build
pnpm typecheck     # tsc -b --noEmit, type-check only
```

There is no test suite and no lint script configured in this repo.

### Docker

`docker compose up` builds from `Dockerfile.dev` and runs `pnpm dev` inside the container, bind-mounting the repo into `/app` (with `node_modules` as an anonymous volume) and exposing port 5173. Use this when Node/pnpm aren't installed locally; edits to `src/` hot-reload without a rebuild. Rebuild with `docker compose up --build` after changing `package.json`.

### Test users (for manual login testing)

| Usuario | Contraseña | Rol |
|---|---|---|
| `laura` | `123` | admin |
| `cafeto1` | `123` | operario |

## Architecture

This is a **single-page, client-only app with no backend and no persistence** — all data lives in React state in `src/App.tsx` and is lost on refresh. There is no router; navigation is a `Tab` union type held in `useState` and rendered conditionally.

- **`App.tsx`** is the composition root. It owns the three top-level state slices — `usuarios`, `inventario`, `ventas` — and passes them down to each screen component as props along with their setters and a `notificar` callback (toast-style notification). Every mutation (a sale, a stock edit, a transfer) is a full state update performed inside the child component, then handed back up via the setter prop; there is no context, store, or reducer.
- **`src/components/`** — one file per screen (`Ventas`, `Inventario`, `Traslados`, `Usuarios`, `Dashboard`, `LoginScreen`), plus `common.tsx` for small shared UI primitives (`NavItem`, `NavItemMobile`, `KpiCard`). Each screen component is self-contained: it owns its own form state and does its own business logic inline (no separate service/hook layer).
- **`src/config/catalogo.ts`** is the single source of truth for sellable products, their presentations (sizes/SKUs), and prices (`CATALOGO`), plus the list of distribution points (`PUNTOS_DISTRIBUCION`) and payment methods (`MEDIOS_PAGO`). Changing prices or adding a product/presentation happens here, not in the components.
- **`src/types/index.ts`** defines the core domain model: `Usuario`, `ItemInventario` (a single inventory lot at one location), `Venta` (a sale), `LoteAfectado`, `Presentacion`, `ProductoCatalogo`.
- **Auth** (`LoginScreen.tsx`) is a plaintext client-side check against the in-memory `usuarios` array — no real security, just a role gate (`admin` vs `operario`) for which tabs/actions are visible.

### Inventory logic (important business rule)

Inventory is tracked as discrete **lots** (`ItemInventario`), each with a product, presentation, location (`ubicacion`), lot code (`lote`), expiration date (`vencimiento`), and quantity. Sales and transfers operate on lots, not aggregate stock counts:

- **Sales (`Ventas.tsx`)** apply **PEPS** (FIFO by expiration date — "Primero en Entrar, Primero en Salir"): available lots at the chosen location are sorted by soonest `vencimiento` and decremented in order until the sold quantity is covered. The lots and quantities drawn from are recorded as `lotesAfectados` on the `Venta` so a sale can be cleanly reversed (`anularVenta` restores exactly those quantities to those lots).
- **Transfers (`Traslados.tsx`)** move quantity from one lot to a different location by decrementing the source lot and pushing a *new* `ItemInventario` row (new `id`, same lot code/expiration) at the destination — lots are never mutated in place across locations.
- **Dashboard** expiration alerts flag any lot with `cantidad > 0` expiring within 15 days.

### Styling

Tailwind CSS with a custom brand palette defined in `tailwind.config.js` under `theme.extend.colors.brand` (`brand-blue`, `brand-blueDark`, `brand-lilac`, `brand-pink`, `brand-orange`, `brand-orangeDark`, `brand-navy`, `brand-purple`) — use these tokens (`bg-brand-blue`, `text-brand-orange`, etc.) rather than raw Tailwind colors to stay on-brand. Brand logo assets live in `src/assets/brand/logo/`.
