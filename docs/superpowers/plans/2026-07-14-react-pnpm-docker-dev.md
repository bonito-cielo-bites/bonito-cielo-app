# React + pnpm + Docker Local Dev Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate the single-file `app.html`/`app.ts` MVP prototype into a real Vite + React + TypeScript project managed with `pnpm`, runnable locally via `docker compose up` with hot reload.

**Architecture:** One root `App.tsx` holds all app-wide state (`currentUser`, `usuarios`, `inventario`, `ventas`, `activeTab`, `notificacion`) exactly as the prototype did, in memory via `useState` — no state manager, no backend. Each screen (`LoginScreen`, `Dashboard`, `Ventas`, `Inventario`, `Traslados`, `Usuarios`) is one focused component file under `src/components/` receiving state and setters as props. Shared presentational pieces (`NavItem`, `NavItemMobile`, `KpiCard`) live in `src/components/common.tsx`. Domain types live in `src/types/index.ts`, product/catalog constants in `src/config/catalogo.ts`.

**Tech Stack:** Vite 6, React 18, TypeScript 5, Tailwind CSS 3 (via PostCSS, not CDN), lucide-react for icons, pnpm as package manager, Docker (`node:20-alpine`) + docker-compose for local dev only.

## Global Constraints

- Package manager: `pnpm` for every install/run command — never `npm`/`yarn`.
- Icon library: `lucide-react` only. Every `fa-solid fa-*` icon in `app.html` is mapped to its lucide-react equivalent (mapping table below). No FontAwesome, no CDN icon fonts.
- Styling: Tailwind CSS installed as a dependency and processed via PostCSS. No `<script src="https://cdn.tailwindcss.com">` anywhere in the new project.
- TypeScript strict mode is on (`strict: true`) in `tsconfig.app.json`.
- No backend, no persistence (localStorage/DB), no production Dockerfile, no real authentication — all explicitly out of scope per `docs/superpowers/specs/2026-07-14-react-pnpm-docker-dev-design.md`.
- No test framework is introduced in this plan (none exists today and the approved spec doesn't call for one). Each task's "test cycle" is: TypeScript compiles clean (`pnpm exec tsc -b --noEmit`) and, once components are wired into `App.tsx` in Task 10, a manual pass through the running app in the browser. This is a deliberate deviation from unit-test-first TDD because the task is porting an already-designed, already-working UI/business flow (the reference behavior is `app.html`, currently readable in git history) rather than designing new behavior test-first.
- File layout deviates slightly from the design doc's sketch: instead of a subfolder per screen (`components/ventas/`, `components/inventario/`, ...), each screen is a single flat file (`components/Ventas.tsx`, `components/Inventario.tsx`, ...) since no screen needs internal sub-components. This avoids empty ceremonial folders (YAGNI) while keeping the same one-file-per-screen boundary the design intended.
- Two behavior fixes vs. the `app.html` prototype (both are bugs being corrected, not new features): `Dashboard`'s "days until expiration" calculation used a hardcoded `new Date('2026-07-14')` instead of the real current date — fixed to `new Date()`. The login screen's `<img src="logo.png">` referenced an asset that does not exist in the repo — removed in favor of the text logo fallback that was already there, since there is no logo file to migrate.

## Icon Mapping (FontAwesome → lucide-react)

| FontAwesome class | lucide-react component |
|---|---|
| `fa-chart-column` | `BarChart3` |
| `fa-shopping-bag` | `ShoppingBag` |
| `fa-box` | `Package` |
| `fa-right-left` | `ArrowRightLeft` |
| `fa-users` | `Users` |
| `fa-arrow-right-from-bracket` | `LogOut` |
| `fa-user` | `User` |
| `fa-lock` | `Lock` |
| `fa-circle-exclamation` | `AlertCircle` |
| `fa-circle-check` | `CheckCircle2` |
| `fa-user-plus` | `UserPlus` |
| `fa-shield-halved` | `Shield` |
| `fa-money-bill-wave` | `Banknote` |
| `fa-credit-card` | `CreditCard` |
| `fa-mobile-screen` | `Smartphone` |
| `fa-circle-user` | `UserCircle2` |
| `fa-phone` | `Phone` |
| `fa-comment-dots` | `MessageSquare` |
| `fa-plus` | `Plus` |
| `fa-circle-info` | `Info` |
| `fa-pen-to-square` | `Edit2` |
| `fa-floppy-disk` | `Save` |
| `fa-xmark` | `X` |
| `fa-circle-xmark` | `XCircle` |

---

### Task 1: Scaffold the Vite + React + TS + pnpm project

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/index.css`
- Create: `src/App.tsx` (placeholder, replaced fully in Task 10)
- Create: `.gitignore`

**Interfaces:**
- Produces: a working `pnpm dev` dev server on `http://localhost:5173` rendering whatever `src/App.tsx` default-exports. Later tasks replace `src/App.tsx`'s body but must keep `export default function App()`.

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "bonito-cielo-app",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "typecheck": "tsc -b --noEmit"
  },
  "dependencies": {
    "lucide-react": "^0.469.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.18",
    "@types/react-dom": "^18.3.5",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.5.1",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.7.3",
    "vite": "^6.0.7"
  }
}
```

- [ ] **Step 2: Create `tsconfig.json`**

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

- [ ] **Step 3: Create `tsconfig.app.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

- [ ] **Step 4: Create `tsconfig.node.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 5: Create `vite.config.ts`**

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
});
```

`host: true` binds Vite to `0.0.0.0` so the dev server is reachable from outside a Docker container (needed by Task 11), not just `localhost` inside it.

- [ ] **Step 6: Create `tailwind.config.js`**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

- [ ] **Step 7: Create `postcss.config.js`**

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 8: Create `index.html`**

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap" rel="stylesheet" />
    <title>Bonito Cielo - Gestión</title>
  </head>
  <body class="bg-gray-50 overflow-hidden">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 9: Create `src/index.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: 'Inter', sans-serif;
}

.pb-safe {
  padding-bottom: env(safe-area-inset-bottom, 20px);
}

.animate-fade-in-down {
  animation: fadeInDown 0.3s ease-out;
}

@keyframes fadeInDown {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-shake {
  animation: shake 0.5s;
}

@keyframes shake {
  0%, 100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-5px);
  }
  75% {
    transform: translateX(5px);
  }
}
```

- [ ] **Step 10: Create `src/main.tsx`**

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

- [ ] **Step 11: Create placeholder `src/App.tsx`**

```tsx
export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-bold">Bienvenida a Bonito Cielo</h1>
    </div>
  );
}
```

- [ ] **Step 12: Create `.gitignore`**

```
node_modules
dist
*.local
```

- [ ] **Step 13: Install dependencies**

Run: `pnpm install`
Expected: creates `node_modules/` and `pnpm-lock.yaml` with no errors.

- [ ] **Step 14: Verify the dev server runs**

Run: `pnpm dev`
Expected: terminal prints a `Local: http://localhost:5173/` URL. Open it in a browser — the page shows "Bienvenida a Bonito Cielo" styled with Tailwind (bold text, gray background). Stop the server (Ctrl+C) once confirmed.

- [ ] **Step 15: Commit**

```bash
git add package.json pnpm-lock.yaml tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts tailwind.config.js postcss.config.js index.html src/main.tsx src/index.css src/App.tsx .gitignore
git commit -m "Scaffold Vite + React + TypeScript project with pnpm"
```

---

### Task 2: Domain types and product catalog config

**Files:**
- Create: `src/types/index.ts`
- Create: `src/config/catalogo.ts`

**Interfaces:**
- Consumes: nothing (foundational).
- Produces (from `src/types/index.ts`): `Presentacion { id: string; nombre: string; precio: number }`, `ProductoCatalogo { nombre: string; presentaciones: Presentacion[] }`, `Usuario { id: number; username: string; password: string; role: 'admin' | 'operario'; nombre: string }`, `ItemInventario { id: number; producto: string; presentacion: string; presentacionId: string; ubicacion: string; lote: string; vencimiento: string; cantidad: number }`, `LoteAfectado { idLote: number; cantidadDevolver: number }`, `Venta { id: number; fecha: string; producto: string; presentacion: string; ubicacion: string; cantidad: number; precioUnitario: number; total: number; medioPago: string; vendedor: string; lotesAfectados: LoteAfectado[]; cliente: string | null; telefono: string | null; notas: string | null }`.
- Produces (from `src/config/catalogo.ts`): `CATALOGO: Record<'pandebonos' | 'confitura', ProductoCatalogo>` — keyed exactly by `'pandebonos'` and `'confitura'`; `PUNTOS_DISTRIBUCION: string[]`; `MEDIOS_PAGO: string[]`.

- [ ] **Step 1: Create `src/types/index.ts`**

```ts
export interface Presentacion {
  id: string;
  nombre: string;
  precio: number;
}

export interface ProductoCatalogo {
  nombre: string;
  presentaciones: Presentacion[];
}

export interface Usuario {
  id: number;
  username: string;
  password: string;
  role: 'admin' | 'operario';
  nombre: string;
}

export interface ItemInventario {
  id: number;
  producto: string;
  presentacion: string;
  presentacionId: string;
  ubicacion: string;
  lote: string;
  vencimiento: string;
  cantidad: number;
}

export interface LoteAfectado {
  idLote: number;
  cantidadDevolver: number;
}

export interface Venta {
  id: number;
  fecha: string;
  producto: string;
  presentacion: string;
  ubicacion: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
  medioPago: string;
  vendedor: string;
  lotesAfectados: LoteAfectado[];
  cliente: string | null;
  telefono: string | null;
  notas: string | null;
}
```

- [ ] **Step 2: Create `src/config/catalogo.ts`**

```ts
import type { ProductoCatalogo } from '../types';

export const CATALOGO: Record<'pandebonos' | 'confitura', ProductoCatalogo> = {
  pandebonos: {
    nombre: 'Minipandebonitos',
    presentaciones: [
      { id: 'p_fam', nombre: 'Familiar (50 und)', precio: 56000 },
      { id: 'p_com', nombre: "Pa' compartir (25 und)", precio: 29000 },
      { id: 'p_ant', nombre: "Pal' antojo (13 und)", precio: 16500 },
    ],
  },
  confitura: {
    nombre: 'Confitura Frutos Rojos',
    presentaciones: [
      { id: 'c_105', nombre: 'Pequeña (105 ml)', precio: 8000 },
      { id: 'c_140', nombre: 'Grande (140 ml)', precio: 17000 },
    ],
  },
};

export const PUNTOS_DISTRIBUCION = ['Cafeto - Sur', 'Manzanares - Sur', 'Aranjuez - Centro'];
export const MEDIOS_PAGO = ['Efectivo', 'Transferencia', 'Datáfono'];
```

- [ ] **Step 3: Verify TypeScript compiles**

Run: `pnpm exec tsc -b --noEmit`
Expected: no errors (these files are self-contained and not yet imported anywhere, so this only checks their own syntax/types).

- [ ] **Step 4: Commit**

```bash
git add src/types/index.ts src/config/catalogo.ts
git commit -m "Add domain types and product catalog config"
```

---

### Task 3: Shared presentational components (`NavItem`, `NavItemMobile`, `KpiCard`)

**Files:**
- Create: `src/components/common.tsx`

**Interfaces:**
- Consumes: nothing beyond React and `ReactNode`.
- Produces: `NavItem({ icon: ReactNode, label: string, active: boolean, onClick: () => void })`, `NavItemMobile` (same props shape), `KpiCard({ title: string, value: string | number, icon: ReactNode, color: string, textColor?: string, subtitle?: string })`. Task 10 (`App.tsx`) imports `NavItem`/`NavItemMobile`; Task 5 (`Dashboard.tsx`) imports `KpiCard`.

- [ ] **Step 1: Create `src/components/common.tsx`**

```tsx
import type { ReactNode } from 'react';

interface NavItemProps {
  icon: ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

export function NavItem({ icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center px-6 py-3.5 transition-all ${active ? 'bg-[#5879d8]/20 border-l-4 border-[#e2a9ef] text-[#bda9e5]' : 'text-gray-400 hover:bg-white/5 hover:text-white border-l-4 border-transparent'}`}
    >
      <span className={`mr-3 ${active ? 'text-[#e2a9ef]' : ''}`}>{icon}</span>
      <span className="font-medium">{label}</span>
    </button>
  );
}

export function NavItemMobile({ icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${active ? 'text-[#5879d8]' : 'text-gray-400 hover:text-gray-600'}`}
    >
      <div className={`${active ? 'bg-[#5879d8]/10' : ''} p-1.5 rounded-full transition-colors`}>{icon}</div>
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  color: string;
  textColor?: string;
  subtitle?: string;
}

export function KpiCard({ title, value, icon, color, textColor = 'text-white', subtitle = '' }: KpiCardProps) {
  return (
    <div className={`${color} ${textColor} rounded-xl p-5 shadow-md relative overflow-hidden flex flex-col justify-center`}>
      <div className="absolute right-[-15px] top-[-10px] opacity-20 transform scale-150 flex items-center justify-center h-full">{icon}</div>
      <div className="relative z-10">
        <h4 className="text-xs md:text-sm font-medium opacity-90 mb-1">{title}</h4>
        <p className="text-2xl md:text-3xl font-bold">{value}</p>
        {subtitle && <p className="text-[10px] md:text-xs mt-2 font-medium opacity-80 bg-white/20 inline-block px-2 py-0.5 rounded">{subtitle}</p>}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `pnpm exec tsc -b --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/common.tsx
git commit -m "Add shared NavItem, NavItemMobile and KpiCard components"
```

---

### Task 4: `LoginScreen` component

**Files:**
- Create: `src/components/LoginScreen.tsx`

**Interfaces:**
- Consumes: `Usuario` type from `../types`.
- Produces: `LoginScreen({ usuarios: Usuario[], onLogin: (usuario: Usuario) => void })`. Task 10 (`App.tsx`) renders `<LoginScreen usuarios={usuarios} onLogin={setCurrentUser} />` when `currentUser` is `null`.

- [ ] **Step 1: Create `src/components/LoginScreen.tsx`**

```tsx
import { useState, type FormEvent } from 'react';
import { User, Lock, AlertCircle } from 'lucide-react';
import type { Usuario } from '../types';

interface LoginScreenProps {
  usuarios: Usuario[];
  onLogin: (usuario: Usuario) => void;
}

export function LoginScreen({ usuarios, onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const user = usuarios.find((u) => u.username === username && u.password === password);
    if (user) onLogin(user);
    else setError('Usuario o contraseña incorrectos');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#5879d8] via-black to-black"></div>
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl w-full max-w-md text-center relative z-10">
        <div className="w-full flex justify-center mb-6">
          <span className="text-[#5879d8] font-bold text-4xl tracking-tighter" style={{ fontFamily: 'comic sans ms, cursive' }}>
            Bonito Cielo
          </span>
        </div>
        <p className="text-gray-500 mb-8 font-medium">Ingresa a tu panel de control</p>
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm flex items-center justify-center animate-shake">
            <AlertCircle size={16} className="mr-2" /> {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User size={20} className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Usuario"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#5879d8] bg-gray-50"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="relative">
            <Lock size={20} className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="password"
              placeholder="Contraseña"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#5879d8] bg-gray-50"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full bg-[#5879d8] hover:bg-[#4361b0] text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg mt-6">
            Entrar al Sistema
          </button>
        </form>
        <div className="mt-6 text-xs text-gray-400 flex flex-col items-center">
          <span>
            Datos prueba: <strong>laura</strong> / 123 (Admin) | <strong>cafeto1</strong> / 123 (Operario)
          </span>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `pnpm exec tsc -b --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/LoginScreen.tsx
git commit -m "Add LoginScreen component"
```

---

### Task 5: `Dashboard` component

**Files:**
- Create: `src/components/Dashboard.tsx`

**Interfaces:**
- Consumes: `KpiCard` from `./common`, `MEDIOS_PAGO` from `../config/catalogo`, `ItemInventario`/`Venta` types from `../types`.
- Produces: `Dashboard({ inventario: ItemInventario[], ventas: Venta[] })`. Task 10 renders `<Dashboard inventario={inventario} ventas={ventas} />` on the `dashboard` tab (admin only).

- [ ] **Step 1: Create `src/components/Dashboard.tsx`**

```tsx
import { BarChart3, Package, AlertCircle, Banknote, CreditCard, Smartphone } from 'lucide-react';
import { KpiCard } from './common';
import { MEDIOS_PAGO } from '../config/catalogo';
import type { ItemInventario, Venta } from '../types';

interface DashboardProps {
  inventario: ItemInventario[];
  ventas: Venta[];
}

export function Dashboard({ inventario, ventas }: DashboardProps) {
  const ventasHoy = ventas.reduce((acc, v) => acc + v.total, 0);
  const totalItems = inventario.reduce((acc, i) => acc + i.cantidad, 0);
  const ahora = new Date();
  const alertas = inventario.filter((i) => {
    const dias = (new Date(i.vencimiento).getTime() - ahora.getTime()) / (1000 * 60 * 60 * 24);
    return dias <= 15 && i.cantidad > 0;
  });

  const ventasPorMedio = ventas.reduce<Record<string, number>>((acc, v) => {
    acc[v.medioPago] = (acc[v.medioPago] || 0) + v.total;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <KpiCard title="Ventas de Hoy" value={`$${ventasHoy.toLocaleString()}`} icon={<BarChart3 size={80} />} color="bg-[#5879d8]" />
        <KpiCard title="Total Unidades en Stock" value={totalItems} icon={<Package size={80} />} color="bg-[#bda9e5]" textColor="text-gray-800" />
        <KpiCard title="Alertas de Vencimiento" value={alertas.length} icon={<AlertCircle size={80} />} color="bg-[#e24c04]" subtitle="Lotes próximos a vencer" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-5 md:p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
            <Banknote size={20} className="mr-2 text-[#5879d8]" /> Resumen Caja (Hoy)
          </h3>
          <div className="space-y-3">
            {MEDIOS_PAGO.map((medio) => (
              <div key={medio} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="flex items-center text-gray-600 text-sm md:text-base">
                  {medio === 'Efectivo' && <Banknote size={18} className="mr-2 text-green-600" />}
                  {medio === 'Datáfono' && <CreditCard size={18} className="mr-2 text-blue-600" />}
                  {medio === 'Transferencia' && <Smartphone size={18} className="mr-2 text-purple-600" />}
                  {medio}
                </span>
                <span className="font-bold text-gray-800">${(ventasPorMedio[medio] || 0).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 md:p-6 border border-gray-100 overflow-hidden">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center text-[#e24c04]">
            <AlertCircle size={20} className="mr-2" /> Prioridad (PEPS)
          </h3>
          <div className="max-h-64 overflow-y-auto pr-2">
            {alertas.length > 0 ? (
              <ul className="space-y-3">
                {alertas.map((a) => (
                  <li key={a.id} className="flex justify-between items-center p-3 bg-orange-50 border border-orange-100 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        {a.producto} - {a.presentacion}
                      </p>
                      <p className="text-xs text-gray-500">
                        {a.ubicacion} | Lote: {a.lote}
                      </p>
                    </div>
                    <div className="text-right whitespace-nowrap ml-2">
                      <p className="text-sm font-bold text-[#e24c04]">Vence: {a.vencimiento}</p>
                      <p className="text-xs text-gray-600">{a.cantidad} unds disp.</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic text-center py-8 text-sm">No hay lotes próximos a vencer.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `pnpm exec tsc -b --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Dashboard.tsx
git commit -m "Add Dashboard component"
```

---

### Task 6: `Ventas` component (sales form + PEPS inventory deduction + sales history)

**Files:**
- Create: `src/components/Ventas.tsx`

**Interfaces:**
- Consumes: `CATALOGO`, `PUNTOS_DISTRIBUCION`, `MEDIOS_PAGO` from `../config/catalogo`; `ItemInventario`/`Venta` types from `../types`.
- Produces: `Ventas({ inventario: ItemInventario[], setInventario: (inventario: ItemInventario[]) => void, ventas: Venta[], setVentas: (ventas: Venta[]) => void, notificar: (mensaje: string) => void, vendedor: string, isAdmin: boolean })`. Task 10 renders `<Ventas inventario={inventario} setInventario={setInventario} ventas={ventas} setVentas={setVentas} notificar={mostrarNotificacion} vendedor={currentUser.nombre} isAdmin={isAdmin} />` on the `ventas` tab.

- [ ] **Step 1: Create `src/components/Ventas.tsx`**

```tsx
import { useState, type FormEvent } from 'react';
import { ShoppingBag, UserCircle2, Phone, MessageSquare, XCircle } from 'lucide-react';
import { CATALOGO, PUNTOS_DISTRIBUCION, MEDIOS_PAGO } from '../config/catalogo';
import type { ItemInventario, Venta } from '../types';

interface VentasProps {
  inventario: ItemInventario[];
  setInventario: (inventario: ItemInventario[]) => void;
  ventas: Venta[];
  setVentas: (ventas: Venta[]) => void;
  notificar: (mensaje: string) => void;
  vendedor: string;
  isAdmin: boolean;
}

export function Ventas({ inventario, setInventario, ventas, setVentas, notificar, vendedor, isAdmin }: VentasProps) {
  const [ubicacion, setUbicacion] = useState(PUNTOS_DISTRIBUCION[0]);
  const [productoCat, setProductoCat] = useState<'pandebonos' | 'confitura'>('pandebonos');
  const [presentacionSel, setPresentacionSel] = useState(CATALOGO.pandebonos.presentaciones[0].id);
  const [cantidad, setCantidad] = useState(1);
  const [medioPago, setMedioPago] = useState(MEDIOS_PAGO[0]);
  const [clienteNombre, setClienteNombre] = useState('');
  const [clienteTelefono, setClienteTelefono] = useState('');
  const [clienteNotas, setClienteNotas] = useState('');

  const getPrecio = () => {
    const pres = CATALOGO[productoCat].presentaciones.find((p) => p.id === presentacionSel);
    return pres ? pres.precio : 0;
  };

  const procesarVenta = (e: FormEvent) => {
    e.preventDefault();
    const prod = CATALOGO[productoCat];
    const pres = prod.presentaciones.find((p) => p.id === presentacionSel)!;
    const lotesDisponibles = inventario
      .filter((i) => i.ubicacion === ubicacion && i.presentacionId === presentacionSel && i.cantidad > 0)
      .sort((a, b) => new Date(a.vencimiento).getTime() - new Date(b.vencimiento).getTime());
    const totalDisponible = lotesDisponibles.reduce((acc, i) => acc + i.cantidad, 0);

    if (cantidad > totalDisponible) {
      alert(`No hay suficiente inventario en ${ubicacion}. Disponibles: ${totalDisponible}`);
      return;
    }

    let cantidadRestante = cantidad;
    const nuevoInventario = [...inventario];
    const lotesAfectados: { idLote: number; cantidadDevolver: number }[] = [];

    lotesDisponibles.forEach((lote) => {
      if (cantidadRestante <= 0) return;
      const idx = nuevoInventario.findIndex((i) => i.id === lote.id);
      let cantDescontada = 0;
      if (nuevoInventario[idx].cantidad >= cantidadRestante) {
        cantDescontada = cantidadRestante;
        nuevoInventario[idx] = { ...nuevoInventario[idx], cantidad: nuevoInventario[idx].cantidad - cantidadRestante };
        cantidadRestante = 0;
      } else {
        cantDescontada = nuevoInventario[idx].cantidad;
        cantidadRestante -= nuevoInventario[idx].cantidad;
        nuevoInventario[idx] = { ...nuevoInventario[idx], cantidad: 0 };
      }
      lotesAfectados.push({ idLote: lote.id, cantidadDevolver: cantDescontada });
    });

    setInventario(nuevoInventario);
    setVentas([
      {
        id: Date.now(),
        fecha: new Date().toISOString(),
        producto: prod.nombre,
        presentacion: pres.nombre,
        ubicacion,
        cantidad,
        precioUnitario: pres.precio,
        total: pres.precio * cantidad,
        medioPago,
        vendedor,
        lotesAfectados,
        cliente: clienteNombre || null,
        telefono: clienteTelefono || null,
        notas: clienteNotas || null,
      },
      ...ventas,
    ]);
    notificar('Venta registrada aplicando PEPS');
    setCantidad(1);
    setClienteNombre('');
    setClienteTelefono('');
    setClienteNotas('');
  };

  const anularVenta = (idVenta: number) => {
    if (!window.confirm('¿Estás seguro de anular esta venta? El inventario será devuelto al sistema.')) return;
    const venta = ventas.find((v) => v.id === idVenta)!;
    const nuevoInventario = [...inventario];
    venta.lotesAfectados.forEach((afectado) => {
      const idx = nuevoInventario.findIndex((i) => i.id === afectado.idLote);
      if (idx !== -1) nuevoInventario[idx] = { ...nuevoInventario[idx], cantidad: nuevoInventario[idx].cantidad + afectado.cantidadDevolver };
    });
    setInventario(nuevoInventario);
    setVentas(ventas.filter((v) => v.id !== idVenta));
    notificar('Venta anulada e inventario restaurado.');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 md:p-6 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-xl font-bold text-[#5879d8] flex items-center">
            <ShoppingBag size={24} className="mr-2" /> Nueva Venta
          </h3>
        </div>
        <form onSubmit={procesarVenta} className="p-5 md:p-6 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center mb-4">
              <span className="w-6 h-6 rounded-full bg-[#5879d8] text-white flex items-center justify-center text-xs font-bold mr-2">1</span>
              <h4 className="font-bold text-gray-700">Selección de Producto</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Punto de Venta Actual</label>
                <select className="w-full border-gray-300 rounded-lg p-2.5 bg-white border focus:ring-[#5879d8] shadow-sm" value={ubicacion} onChange={(e) => setUbicacion(e.target.value)}>
                  {PUNTOS_DISTRIBUCION.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Categoría de Producto</label>
                <select
                  className="w-full border-gray-300 rounded-lg p-2.5 bg-white border focus:ring-[#5879d8] shadow-sm font-bold text-[#5879d8]"
                  value={productoCat}
                  onChange={(e) => {
                    const cat = e.target.value as 'pandebonos' | 'confitura';
                    setProductoCat(cat);
                    setPresentacionSel(CATALOGO[cat].presentaciones[0].id);
                  }}
                >
                  <option value="pandebonos">Minipandebonitos</option>
                  <option value="confitura">Confitura de Frutos Rojos</option>
                </select>
              </div>
            </div>
            <div className="pt-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Tamaño / Presentación</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {CATALOGO[productoCat].presentaciones.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPresentacionSel(p.id)}
                    className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-full ${presentacionSel === p.id ? 'border-[#5879d8] bg-[#5879d8]/5 ring-2 ring-[#5879d8]/30 shadow-md' : 'border-gray-200 bg-white hover:border-[#bda9e5] hover:bg-gray-50'}`}
                  >
                    <div className="font-bold text-gray-800 text-[15px] leading-tight mb-2">{p.nombre}</div>
                    <div className="text-[#e24c04] font-black text-xl mt-auto">${p.precio.toLocaleString()}</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 mt-2">Cantidad (Unidades)</label>
              <input
                type="number"
                min={1}
                className="w-full md:w-1/3 border-gray-300 rounded-lg p-2.5 bg-white border shadow-sm font-bold text-lg"
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
              />
            </div>
          </div>
          <hr className="border-gray-100" />
          <div className="space-y-4 bg-[#e2a9ef]/5 p-5 rounded-xl border border-[#e2a9ef]/30">
            <div className="flex items-center mb-2 justify-between">
              <div className="flex items-center">
                <span className="w-6 h-6 rounded-full bg-[#bda9e5] text-white flex items-center justify-center text-xs font-bold mr-2">2</span>
                <h4 className="font-bold text-[#5879d8]">
                  Datos del Cliente <span className="text-gray-400 font-normal text-xs ml-1">(Opcional para CRM)</span>
                </h4>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <UserCircle2 size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Nombre y/o Apellido"
                  className="w-full pl-9 pr-3 py-2.5 border-gray-300 rounded-lg bg-white border text-sm"
                  value={clienteNombre}
                  onChange={(e) => setClienteNombre(e.target.value)}
                />
              </div>
              <div className="relative">
                <Phone size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="tel"
                  placeholder="Teléfono / WhatsApp"
                  className="w-full pl-9 pr-3 py-2.5 border-gray-300 rounded-lg bg-white border text-sm"
                  value={clienteTelefono}
                  onChange={(e) => setClienteTelefono(e.target.value)}
                />
              </div>
              <div className="md:col-span-2 relative">
                <MessageSquare size={18} className="absolute left-3 top-3 text-gray-400" />
                <textarea
                  placeholder="Observaciones, gustos o preferencias..."
                  rows={2}
                  className="w-full pl-9 pr-3 py-2.5 border-gray-300 rounded-lg bg-white border text-sm resize-none"
                  value={clienteNotas}
                  onChange={(e) => setClienteNotas(e.target.value)}
                />
              </div>
            </div>
          </div>
          <hr className="border-gray-100" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 items-center">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Medio de Pago</label>
              <div className="flex gap-2">
                {MEDIOS_PAGO.map((m) => (
                  <button
                    type="button"
                    key={m}
                    onClick={() => setMedioPago(m)}
                    className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-lg border transition-all ${medioPago === m ? 'bg-[#5879d8] text-white border-[#5879d8] shadow-md scale-[1.02]' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-[#bda9e5]/20 p-5 rounded-xl flex flex-col justify-center items-end border border-[#bda9e5]">
              <span className="text-sm text-gray-600 font-semibold mb-1">Total a cobrar:</span>
              <span className="text-4xl font-black text-[#5879d8]">${(getPrecio() * cantidad).toLocaleString()}</span>
            </div>
          </div>
          <button type="submit" className="w-full bg-[#e24c04] hover:bg-[#c44203] text-white font-bold py-4 rounded-xl transition-colors text-lg flex justify-center items-center shadow-lg mt-4">
            <ShoppingBag size={20} className="mr-2" /> Confirmar e Imprimir Venta
          </button>
        </form>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-[700px] xl:h-auto overflow-hidden">
        <div className="p-5 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-lg font-bold text-gray-800">Historial de Ventas Hoy</h3>
          <p className="text-xs text-gray-500 mt-1">Últimas transacciones registradas</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/30">
          {ventas.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center text-gray-400">
              <ShoppingBag size={40} className="mb-2 opacity-20" />
              <p className="text-sm">Aún no hay ventas.</p>
            </div>
          ) : (
            ventas.map((v) => (
              <div key={v.id} className="p-4 border-l-4 border-[#5879d8] bg-white rounded-r-lg shadow-sm text-sm relative group">
                {isAdmin && (
                  <button onClick={() => anularVenta(v.id)} className="absolute top-2 right-2 text-gray-300 hover:text-red-500 transition-colors" title="Anular venta y devolver unidades">
                    <XCircle size={16} />
                  </button>
                )}
                <div className="font-bold text-gray-800 mb-1 pr-6 flex flex-col sm:flex-row sm:justify-between sm:items-start">
                  <span className="mb-1 sm:mb-0">
                    <span className="text-[#5879d8] mr-1">{v.cantidad}x</span> {v.producto} - {v.presentacion}
                  </span>
                  <span className="text-[#e24c04] text-base">${v.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-end text-gray-500 mt-2 mb-2 pb-2 border-b border-gray-50">
                  <div>
                    <p className="text-xs font-semibold text-gray-600">{v.ubicacion}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-gray-50 border border-gray-200 rounded text-[10px] uppercase font-bold text-[#5879d8]">{v.medioPago}</span>
                </div>
                {(v.cliente || v.telefono || v.notas) && (
                  <div className="bg-[#bda9e5]/10 p-2.5 rounded-lg text-xs text-gray-600 mt-2 border border-[#bda9e5]/20">
                    {v.cliente && (
                      <div className="flex items-center mb-1 font-semibold text-gray-700">
                        <UserCircle2 size={14} className="mr-1.5 text-[#bda9e5]" /> {v.cliente}{' '}
                        {v.telefono && <span className="font-normal text-gray-500 ml-1">({v.telefono})</span>}
                      </div>
                    )}
                    {v.notas && (
                      <div className="flex items-start italic text-gray-600 mt-1.5">
                        <MessageSquare size={14} className="mr-1.5 mt-0.5 text-gray-400 shrink-0" /> "{v.notas}"
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `pnpm exec tsc -b --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Ventas.tsx
git commit -m "Add Ventas component with PEPS inventory deduction"
```

---

### Task 7: `Inventario` component

**Files:**
- Create: `src/components/Inventario.tsx`

**Interfaces:**
- Consumes: `CATALOGO`, `PUNTOS_DISTRIBUCION` from `../config/catalogo`; `ItemInventario` type from `../types`.
- Produces: `Inventario({ inventario: ItemInventario[], setInventario: (inventario: ItemInventario[]) => void, notificar: (mensaje: string) => void })`. Task 10 renders `<Inventario inventario={inventario} setInventario={setInventario} notificar={mostrarNotificacion} />` on the `inventario` tab.

- [ ] **Step 1: Create `src/components/Inventario.tsx`**

```tsx
import { useState, type FormEvent } from 'react';
import { BarChart3, Package, Info, Plus, Save, X, Edit2 } from 'lucide-react';
import { CATALOGO, PUNTOS_DISTRIBUCION } from '../config/catalogo';
import type { ItemInventario } from '../types';

interface InventarioProps {
  inventario: ItemInventario[];
  setInventario: (inventario: ItemInventario[]) => void;
  notificar: (mensaje: string) => void;
}

interface NuevoLote {
  ubicacion: string;
  productoCat: 'pandebonos' | 'confitura';
  presentacionId: string;
  lote: string;
  vencimiento: string;
  cantidad: number;
}

export function Inventario({ inventario, setInventario, notificar }: InventarioProps) {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [editData, setEditData] = useState<ItemInventario | null>(null);
  const [nuevo, setNuevo] = useState<NuevoLote>({
    ubicacion: PUNTOS_DISTRIBUCION[0],
    productoCat: 'pandebonos',
    presentacionId: CATALOGO.pandebonos.presentaciones[0].id,
    lote: '',
    vencimiento: '',
    cantidad: 10,
  });

  const resumenStock = PUNTOS_DISTRIBUCION.map((punto) => {
    const stockPunto = inventario.filter((i) => i.ubicacion === punto);
    return {
      punto,
      pandebonos_fam: stockPunto.filter((i) => i.presentacionId === 'p_fam').reduce((a, b) => a + b.cantidad, 0),
      pandebonos_com: stockPunto.filter((i) => i.presentacionId === 'p_com').reduce((a, b) => a + b.cantidad, 0),
      pandebonos_ant: stockPunto.filter((i) => i.presentacionId === 'p_ant').reduce((a, b) => a + b.cantidad, 0),
      confitura_105: stockPunto.filter((i) => i.presentacionId === 'c_105').reduce((a, b) => a + b.cantidad, 0),
      confitura_140: stockPunto.filter((i) => i.presentacionId === 'c_140').reduce((a, b) => a + b.cantidad, 0),
      total: stockPunto.reduce((a, b) => a + b.cantidad, 0),
    };
  });

  const registrarProduccion = (e: FormEvent) => {
    e.preventDefault();
    const prod = CATALOGO[nuevo.productoCat];
    const pres = prod.presentaciones.find((p) => p.id === nuevo.presentacionId)!;
    setInventario([
      ...inventario,
      {
        id: Date.now(),
        producto: prod.nombre,
        presentacion: pres.nombre,
        presentacionId: nuevo.presentacionId,
        ubicacion: nuevo.ubicacion,
        lote: nuevo.lote,
        vencimiento: nuevo.vencimiento,
        cantidad: nuevo.cantidad,
      },
    ]);
    notificar('Lote ingresado al inventario exitosamente.');
    setShowForm(false);
    setNuevo({ ...nuevo, lote: '', vencimiento: '', cantidad: 10 });
  };

  const startEdit = (item: ItemInventario) => {
    setEditId(item.id);
    setEditData({ ...item });
  };

  const saveEdit = () => {
    if (!editData) return;
    setInventario(inventario.map((i) => (i.id === editId ? editData : i)));
    setEditId(null);
    notificar('Lote modificado correctamente.');
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center mb-4">
          <BarChart3 size={24} className="text-[#e24c04] mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Resumen General por Sede</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {resumenStock.map((s, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 relative overflow-hidden transition-transform hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-2 opacity-5">
                <Package size={80} />
              </div>
              <h4 className="font-bold text-[#5879d8] text-lg mb-3 border-b border-gray-100 pb-2 flex justify-between">
                {s.punto} <span className="text-xs bg-[#5879d8]/10 text-[#5879d8] px-2 py-1 rounded-full font-bold">Total: {s.total}</span>
              </h4>
              <div className="space-y-2 text-sm text-gray-600 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="truncate pr-2 text-gray-800 font-medium">Pand. Familiar (50u):</span>
                  <span className="font-bold bg-gray-100 px-2 py-0.5 rounded text-gray-800">{s.pandebonos_fam}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="truncate pr-2 text-gray-800 font-medium">Pand. Pa' compartir (25u):</span>
                  <span className="font-bold bg-gray-100 px-2 py-0.5 rounded text-gray-800">{s.pandebonos_com}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="truncate pr-2 text-gray-800 font-medium">Pand. Pal' antojo (13u):</span>
                  <span className="font-bold bg-gray-100 px-2 py-0.5 rounded text-gray-800">{s.pandebonos_ant}</span>
                </div>
                <div className="flex justify-between items-center mt-3 pt-2 border-t border-dashed border-gray-200">
                  <span className="truncate pr-2 text-[#e24c04] font-medium">Confitura Peq. (105ml):</span>
                  <span className="font-bold bg-orange-50 text-[#e24c04] px-2 py-0.5 rounded">{s.confitura_105}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="truncate pr-2 text-[#e24c04] font-medium">Confitura Gde. (140ml):</span>
                  <span className="font-bold bg-orange-50 text-[#e24c04] px-2 py-0.5 rounded">{s.confitura_140}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-200 p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800 flex items-center">
              <Package size={22} className="mr-2 text-[#5879d8]" /> Inventario Detallado por Lotes
            </h3>
            <p className="text-sm text-gray-500 mt-1.5 flex items-start sm:items-center">
              <Info size={16} className="mr-1.5 shrink-0 mt-0.5 sm:mt-0 text-[#bda9e5]" /> Aquí ves el historial exacto. Usa el lápiz para corregir errores de digitación.
            </p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="w-full sm:w-auto bg-[#5879d8] hover:bg-[#4361b0] text-white px-5 py-2.5 rounded-lg flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
            <Plus size={18} className="mr-2" /> Ingresar Nuevo Lote
          </button>
        </div>
        {showForm && (
          <form onSubmit={registrarProduccion} className="bg-[#bda9e5]/10 p-5 md:p-6 border-b border-[#bda9e5]/30 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 animate-fade-in-down">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Producto a ingresar</label>
              <select
                className="w-full border-gray-300 rounded-lg p-2.5"
                value={nuevo.productoCat}
                onChange={(e) => {
                  const cat = e.target.value as 'pandebonos' | 'confitura';
                  setNuevo({ ...nuevo, productoCat: cat, presentacionId: CATALOGO[cat].presentaciones[0].id });
                }}
              >
                <option value="pandebonos">Minipandebonitos</option>
                <option value="confitura">Confitura de Frutos Rojos</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Presentación</label>
              <select className="w-full border-gray-300 rounded-lg p-2.5" value={nuevo.presentacionId} onChange={(e) => setNuevo({ ...nuevo, presentacionId: e.target.value })}>
                {CATALOGO[nuevo.productoCat].presentaciones.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Sede de Ubicación</label>
              <select className="w-full border-gray-300 rounded-lg p-2.5" value={nuevo.ubicacion} onChange={(e) => setNuevo({ ...nuevo, ubicacion: e.target.value })}>
                {PUNTOS_DISTRIBUCION.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Código de Lote</label>
              <input type="text" required placeholder="Ej: L-010" className="w-full border-gray-300 rounded-lg p-2.5" value={nuevo.lote} onChange={(e) => setNuevo({ ...nuevo, lote: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Fecha de Vencimiento</label>
              <input type="date" required className="w-full border-gray-300 rounded-lg p-2.5 text-gray-700" value={nuevo.vencimiento} onChange={(e) => setNuevo({ ...nuevo, vencimiento: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Unidades Producidas</label>
              <input type="number" min={1} required className="w-full border-gray-300 rounded-lg p-2.5" value={nuevo.cantidad} onChange={(e) => setNuevo({ ...nuevo, cantidad: Number(e.target.value) })} />
            </div>
            <div className="md:col-span-3 flex justify-end mt-2">
              <button type="submit" className="w-full sm:w-auto bg-[#e24c04] hover:bg-[#c44203] text-white font-bold py-3 px-8 rounded-lg shadow-md">
                Guardar Inventario
              </button>
            </div>
          </form>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 min-w-[800px]">
            <thead className="bg-gray-100/50 border-b border-gray-200">
              <tr>
                <th className="p-4 font-bold text-gray-800 w-1/4">Tipo de Producto</th>
                <th className="p-4 font-bold text-gray-800">Sede Actual</th>
                <th className="p-4 font-bold text-gray-800 w-24">Cód. Lote</th>
                <th className="p-4 font-bold text-gray-800 w-32">F. Vencimiento</th>
                <th className="p-4 font-bold text-gray-800 text-center w-24">
                  Unidades
                  <br />
                  <span className="text-[10px] text-gray-500 font-normal">Disponibles</span>
                </th>
                <th className="p-4 font-bold text-gray-800 text-center w-24">Corrección</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {inventario
                .filter((i) => i.cantidad > 0)
                .map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-4">
                      <span className="font-bold text-[#5879d8] block">{item.producto}</span>
                      <span className="text-xs text-gray-500 font-medium">{item.presentacion}</span>
                    </td>
                    <td className="p-4">
                      <span className="px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-md text-xs font-semibold text-gray-700 whitespace-nowrap shadow-sm">{item.ubicacion}</span>
                    </td>
                    {editId === item.id && editData ? (
                      <>
                        <td className="p-2">
                          <input type="text" className="w-full border-2 border-[#5879d8] p-1.5 rounded focus:outline-none" value={editData.lote} onChange={(e) => setEditData({ ...editData, lote: e.target.value })} />
                        </td>
                        <td className="p-2">
                          <input type="date" className="w-full border-2 border-[#5879d8] p-1.5 rounded text-xs focus:outline-none" value={editData.vencimiento} onChange={(e) => setEditData({ ...editData, vencimiento: e.target.value })} />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            className="w-full border-2 border-[#5879d8] p-1.5 rounded text-center font-bold focus:outline-none"
                            value={editData.cantidad}
                            onChange={(e) => setEditData({ ...editData, cantidad: Number(e.target.value) })}
                          />
                        </td>
                        <td className="p-4 flex justify-center gap-3">
                          <button onClick={saveEdit} className="text-green-600 hover:text-green-800 bg-green-50 p-1.5 rounded-md" title="Guardar cambios">
                            <Save size={20} />
                          </button>
                          <button onClick={() => setEditId(null)} className="text-red-400 hover:text-red-600 bg-red-50 p-1.5 rounded-md" title="Cancelar">
                            <X size={20} />
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="p-4 font-mono text-xs font-semibold text-gray-600">{item.lote}</td>
                        <td className="p-4 text-xs font-medium text-gray-600">{item.vencimiento}</td>
                        <td className="p-4 font-black text-gray-800 text-center text-lg">{item.cantidad}</td>
                        <td className="p-4 text-center">
                          <button onClick={() => startEdit(item)} className="text-gray-400 hover:text-[#e24c04] transition-colors p-2 hover:bg-orange-50 rounded-md" title="Corregir datos de este lote">
                            <Edit2 size={18} />
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `pnpm exec tsc -b --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Inventario.tsx
git commit -m "Add Inventario component"
```

---

### Task 8: `Traslados` component

**Files:**
- Create: `src/components/Traslados.tsx`

**Interfaces:**
- Consumes: `PUNTOS_DISTRIBUCION` from `../config/catalogo`; `ItemInventario` type from `../types`.
- Produces: `Traslados({ inventario: ItemInventario[], setInventario: (inventario: ItemInventario[]) => void, notificar: (mensaje: string) => void })`. Task 10 renders `<Traslados inventario={inventario} setInventario={setInventario} notificar={mostrarNotificacion} />` on the `traslados` tab.

- [ ] **Step 1: Create `src/components/Traslados.tsx`**

```tsx
import { useState, type FormEvent } from 'react';
import { ArrowRightLeft } from 'lucide-react';
import { PUNTOS_DISTRIBUCION } from '../config/catalogo';
import type { ItemInventario } from '../types';

interface TrasladosProps {
  inventario: ItemInventario[];
  setInventario: (inventario: ItemInventario[]) => void;
  notificar: (mensaje: string) => void;
}

export function Traslados({ inventario, setInventario, notificar }: TrasladosProps) {
  const [loteSel, setLoteSel] = useState('');
  const [destino, setDestino] = useState(PUNTOS_DISTRIBUCION[1]);
  const [cantidad, setCantidad] = useState(1);

  const lotesDisponibles = inventario.filter((i) => i.cantidad > 0);
  const loteSeleccionado = lotesDisponibles.find((i) => i.id === Number(loteSel));

  const procesarTraslado = (e: FormEvent) => {
    e.preventDefault();
    if (!loteSeleccionado) return;
    if (loteSeleccionado.ubicacion === destino) {
      alert('El destino debe ser diferente a la sede actual.');
      return;
    }
    if (cantidad > loteSeleccionado.cantidad) {
      alert('No hay suficientes unidades para trasladar.');
      return;
    }
    const nuevoInventario = [...inventario];
    const idxOrigen = nuevoInventario.findIndex((i) => i.id === loteSeleccionado.id);
    nuevoInventario[idxOrigen] = { ...nuevoInventario[idxOrigen], cantidad: nuevoInventario[idxOrigen].cantidad - cantidad };
    nuevoInventario.push({ ...loteSeleccionado, id: Date.now(), ubicacion: destino, cantidad });
    setInventario(nuevoInventario);
    notificar(`Trasladadas ${cantidad} unds a ${destino}`);
    setLoteSel('');
    setCantidad(1);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 max-w-2xl mx-auto overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 p-6 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
        <div className="w-12 h-12 rounded-full bg-white border-2 border-[#bda9e5] flex items-center justify-center text-[#5879d8] mb-4 sm:mb-0 sm:mr-4 shrink-0 shadow-sm">
          <ArrowRightLeft size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">Movimiento de Inventario</h3>
          <p className="text-sm text-gray-500 mt-1">Mueve productos entre sedes conservando el lote y vencimiento.</p>
        </div>
      </div>
      <form onSubmit={procesarTraslado} className="p-6 space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">1. Selecciona lo que vas a enviar:</label>
          <select className="w-full border-gray-300 rounded-xl p-3.5 bg-gray-50 border" value={loteSel} onChange={(e) => setLoteSel(e.target.value)} required>
            <option value="" disabled>
              Elige el producto y lote...
            </option>
            {lotesDisponibles.map((lote) => (
              <option key={lote.id} value={lote.id}>
                {lote.ubicacion} ➔ {lote.producto} ({lote.presentacion}) | Disp: {lote.cantidad} unds
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#5879d8]/5 p-5 rounded-xl border border-[#5879d8]/20">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">2. Cantidad a enviar:</label>
            <input
              type="number"
              min={1}
              max={loteSeleccionado ? loteSeleccionado.cantidad : 999}
              className="w-full border-gray-300 rounded-xl p-3.5 bg-white border"
              value={cantidad}
              onChange={(e) => setCantidad(Number(e.target.value))}
              required
              disabled={!loteSeleccionado}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">3. Sede Destino:</label>
            <select className="w-full border-gray-300 rounded-xl p-3.5 bg-white border" value={destino} onChange={(e) => setDestino(e.target.value)}>
              {PUNTOS_DISTRIBUCION.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button type="submit" disabled={!loteSeleccionado} className="w-full bg-[#5879d8] disabled:bg-gray-300 hover:bg-[#4361b0] text-white font-bold py-4 rounded-xl transition-colors flex justify-center items-center mt-4 shadow-md text-lg">
          <ArrowRightLeft size={20} className="mr-2" /> Ejecutar Traslado
        </button>
      </form>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `pnpm exec tsc -b --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Traslados.tsx
git commit -m "Add Traslados component"
```

---

### Task 9: `Usuarios` component

**Files:**
- Create: `src/components/Usuarios.tsx`

**Interfaces:**
- Consumes: `Usuario` type from `../types`.
- Produces: `Usuarios({ usuarios: Usuario[], setUsuarios: (usuarios: Usuario[]) => void, notificar: (mensaje: string) => void, currentUser: Usuario })`. Task 10 renders `<Usuarios usuarios={usuarios} setUsuarios={setUsuarios} notificar={mostrarNotificacion} currentUser={currentUser} />` on the `usuarios` tab (admin only).

- [ ] **Step 1: Create `src/components/Usuarios.tsx`**

```tsx
import { useState, type FormEvent } from 'react';
import { UserPlus, Shield, User } from 'lucide-react';
import type { Usuario } from '../types';

interface UsuariosProps {
  usuarios: Usuario[];
  setUsuarios: (usuarios: Usuario[]) => void;
  notificar: (mensaje: string) => void;
  currentUser: Usuario;
}

interface NuevoUsuario {
  nombre: string;
  username: string;
  password: string;
  role: 'admin' | 'operario';
}

export function Usuarios({ usuarios, setUsuarios, notificar, currentUser }: UsuariosProps) {
  const [showForm, setShowForm] = useState(false);
  const [nuevoUser, setNuevoUser] = useState<NuevoUsuario>({ nombre: '', username: '', password: '', role: 'operario' });

  const registrarUsuario = (e: FormEvent) => {
    e.preventDefault();
    if (usuarios.find((u) => u.username === nuevoUser.username)) {
      alert('El nombre de usuario ya existe. Elige otro.');
      return;
    }
    setUsuarios([...usuarios, { ...nuevoUser, id: Date.now() }]);
    notificar('Usuario creado exitosamente.');
    setShowForm(false);
    setNuevoUser({ nombre: '', username: '', password: '', role: 'operario' });
  };

  const eliminarUsuario = (id: number) => {
    if (id === currentUser.id) {
      alert('No puedes eliminar tu propio usuario.');
      return;
    }
    if (window.confirm('¿Estás segura de eliminar este usuario?')) {
      setUsuarios(usuarios.filter((u) => u.id !== id));
      notificar('Usuario eliminado.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800">Gestión de Usuarios</h3>
        <button onClick={() => setShowForm(!showForm)} className="bg-[#5879d8] hover:bg-[#4361b0] text-white px-4 py-2 rounded-lg flex items-center transition-colors">
          <UserPlus size={18} className="md:mr-2" /> <span className="hidden md:inline">Nuevo Usuario</span>
        </button>
      </div>
      {showForm && (
        <form onSubmit={registrarUsuario} className="bg-white p-6 rounded-xl shadow-md border-t-4 border-[#e2a9ef] grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-down">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre / Sede</label>
            <input type="text" required className="w-full border-gray-300 rounded-lg p-2.5 border" value={nuevoUser.nombre} onChange={(e) => setNuevoUser({ ...nuevoUser, nombre: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Usuario (Login)</label>
            <input type="text" required className="w-full border-gray-300 rounded-lg p-2.5 border" value={nuevoUser.username} onChange={(e) => setNuevoUser({ ...nuevoUser, username: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <input type="text" required className="w-full border-gray-300 rounded-lg p-2.5 border" value={nuevoUser.password} onChange={(e) => setNuevoUser({ ...nuevoUser, password: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rol / Permisos</label>
            <select
              className="w-full border-gray-300 rounded-lg p-2.5 border"
              value={nuevoUser.role}
              onChange={(e) => setNuevoUser({ ...nuevoUser, role: e.target.value as 'admin' | 'operario' })}
            >
              <option value="operario">Operario (Solo Ventas y Traslados)</option>
              <option value="admin">Administrador (Acceso Total)</option>
            </select>
          </div>
          <div className="md:col-span-2 flex justify-end gap-2 mt-2">
            <button type="button" onClick={() => setShowForm(false)} className="bg-gray-100 text-gray-600 font-bold py-2 px-6 rounded-lg">
              Cancelar
            </button>
            <button type="submit" className="bg-[#e24c04] hover:bg-[#c44203] text-white font-bold py-2 px-6 rounded-lg">
              Crear Acceso
            </button>
          </div>
        </form>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {usuarios.map((u) => (
          <div key={u.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-2 h-full ${u.role === 'admin' ? 'bg-[#5879d8]' : 'bg-[#bda9e5]'}`}></div>
            <div className="flex items-center mb-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${u.role === 'admin' ? 'bg-[#5879d8]/10 text-[#5879d8]' : 'bg-[#bda9e5]/20 text-[#bda9e5]'}`}>
                {u.role === 'admin' ? <Shield size={24} /> : <User size={24} />}
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-lg">{u.nombre}</h4>
                <p className="text-xs font-medium text-gray-500">@{u.username}</p>
              </div>
            </div>
            <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${u.role === 'admin' ? 'bg-[#5879d8] text-white' : 'bg-gray-100 text-gray-600'}`}>
                {u.role === 'admin' ? 'Administrador' : 'Operario'}
              </span>
              <button onClick={() => eliminarUsuario(u.id)} className="text-red-400 hover:text-red-600 text-sm font-medium">
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `pnpm exec tsc -b --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Usuarios.tsx
git commit -m "Add Usuarios component"
```

---

### Task 10: Wire everything together in `App.tsx`, remove the old prototype files

**Files:**
- Modify: `src/App.tsx` (replace placeholder body entirely)
- Delete: `app.html`
- Delete: `app.ts`

**Interfaces:**
- Consumes: every component and type/config produced by Tasks 2–9 (`LoginScreen`, `Dashboard`, `Ventas`, `Inventario`, `Traslados`, `Usuarios`, `NavItem`, `NavItemMobile`, `Usuario`, `ItemInventario`, `Venta`).
- Produces: `export default function App()` — the full application, this is the last piece; nothing downstream depends on it besides `src/main.tsx` (already wired in Task 1).

- [ ] **Step 1: Replace `src/App.tsx`**

```tsx
import { useState, useEffect } from 'react';
import { ShoppingBag, Package, ArrowRightLeft, BarChart3, LogOut, Users, User, CheckCircle2 } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { Ventas } from './components/Ventas';
import { Inventario } from './components/Inventario';
import { Traslados } from './components/Traslados';
import { Usuarios } from './components/Usuarios';
import { NavItem, NavItemMobile } from './components/common';
import type { Usuario, ItemInventario, Venta } from './types';

type Tab = 'dashboard' | 'ventas' | 'inventario' | 'traslados' | 'usuarios';

export default function App() {
  const [currentUser, setCurrentUser] = useState<Usuario | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('ventas');

  const [usuarios, setUsuarios] = useState<Usuario[]>([
    { id: 1, username: 'laura', password: '123', role: 'admin', nombre: 'Laura (Admin)' },
    { id: 2, username: 'cafeto1', password: '123', role: 'operario', nombre: 'Punto Cafeto' },
  ]);

  const [inventario, setInventario] = useState<ItemInventario[]>([
    { id: 1, producto: 'Minipandebonitos', presentacion: 'Familiar (50 und)', presentacionId: 'p_fam', ubicacion: 'Cafeto - Sur', lote: 'L-001', vencimiento: '2026-07-20', cantidad: 10 },
    { id: 2, producto: 'Minipandebonitos', presentacion: "Pa' compartir (25 und)", presentacionId: 'p_com', ubicacion: 'Manzanares - Sur', lote: 'L-002', vencimiento: '2026-07-25', cantidad: 15 },
    { id: 3, producto: 'Confitura Frutos Rojos', presentacion: 'Grande (140 ml)', presentacionId: 'c_140', ubicacion: 'Aranjuez - Centro', lote: 'C-001', vencimiento: '2026-08-10', cantidad: 8 },
    { id: 4, producto: 'Confitura Frutos Rojos', presentacion: 'Pequeña (105 ml)', presentacionId: 'c_105', ubicacion: 'Cafeto - Sur', lote: 'C-002', vencimiento: '2026-08-12', cantidad: 12 },
  ]);

  const [ventas, setVentas] = useState<Venta[]>([]);
  const [notificacion, setNotificacion] = useState('');

  useEffect(() => {
    if (currentUser?.role === 'admin') setActiveTab('dashboard');
    else if (currentUser?.role === 'operario') setActiveTab('ventas');
  }, [currentUser]);

  const mostrarNotificacion = (mensaje: string) => {
    setNotificacion(mensaje);
    setTimeout(() => setNotificacion(''), 3000);
  };

  if (!currentUser) {
    return <LoginScreen usuarios={usuarios} onLogin={setCurrentUser} />;
  }

  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="flex flex-col md:flex-row h-screen font-sans overflow-hidden">
      <aside className="hidden md:flex w-64 bg-[#1a1a24] text-white flex-col shadow-xl z-20">
        <div className="p-6 flex flex-col items-center border-b border-white/10 bg-black">
          <div className="w-full flex justify-center mb-4">
            <span className="text-[#5879d8] font-bold text-3xl tracking-tighter" style={{ fontFamily: 'comic sans ms, cursive' }}>
              Bonito
              <br />
              Cielo
            </span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full w-full justify-center">
            <User size={14} className="text-[#e2a9ef]" />
            <span className="text-sm font-medium text-gray-300 truncate">{currentUser.nombre}</span>
          </div>
        </div>

        <nav className="flex-1 py-6 overflow-y-auto">
          {isAdmin && <NavItem icon={<BarChart3 size={20} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />}
          <NavItem icon={<ShoppingBag size={20} />} label="Ventas" active={activeTab === 'ventas'} onClick={() => setActiveTab('ventas')} />
          <NavItem icon={<Package size={20} />} label="Inventario" active={activeTab === 'inventario'} onClick={() => setActiveTab('inventario')} />
          <NavItem icon={<ArrowRightLeft size={20} />} label="Traslados" active={activeTab === 'traslados'} onClick={() => setActiveTab('traslados')} />
          {isAdmin && <NavItem icon={<Users size={20} />} label="Usuarios" active={activeTab === 'usuarios'} onClick={() => setActiveTab('usuarios')} />}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button onClick={() => setCurrentUser(null)} className="flex items-center w-full px-4 py-2 text-white/70 hover:text-white hover:bg-red-500/20 rounded-lg transition-colors">
            <LogOut size={20} className="mr-3" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-gray-50/50 pb-20 md:pb-0 relative h-full">
        <header className="bg-white p-4 md:p-6 shadow-sm flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 capitalize">{activeTab}</h2>
          <div className="flex items-center gap-3">
            <div className="hidden md:block text-sm text-gray-500 mr-2">
              Hola, <span className="font-bold text-[#5879d8]">{currentUser.nombre}</span>
            </div>
            <div className="hidden sm:flex items-center text-xs md:text-sm font-medium text-gray-500 bg-[#e2a9ef]/20 px-3 py-1.5 md:px-4 md:py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#5879d8] mr-2 animate-pulse"></span>
              Sincronizado
            </div>
            <button onClick={() => setCurrentUser(null)} className="md:hidden flex items-center justify-center p-2 bg-red-50 text-red-500 rounded-full shadow-sm">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <div className="p-4 md:p-6 max-w-6xl mx-auto">
          {notificacion && (
            <div className="mb-6 bg-[#bda9e5] text-[#5879d8] font-semibold p-4 rounded-lg flex items-center shadow-md animate-fade-in-down text-sm md:text-base">
              <CheckCircle2 size={20} className="mr-2 flex-shrink-0" />
              {notificacion}
            </div>
          )}

          {activeTab === 'dashboard' && isAdmin && <Dashboard inventario={inventario} ventas={ventas} />}
          {activeTab === 'ventas' && (
            <Ventas inventario={inventario} setInventario={setInventario} ventas={ventas} setVentas={setVentas} notificar={mostrarNotificacion} vendedor={currentUser.nombre} isAdmin={isAdmin} />
          )}
          {activeTab === 'inventario' && <Inventario inventario={inventario} setInventario={setInventario} notificar={mostrarNotificacion} />}
          {activeTab === 'traslados' && <Traslados inventario={inventario} setInventario={setInventario} notificar={mostrarNotificacion} />}
          {activeTab === 'usuarios' && isAdmin && <Usuarios usuarios={usuarios} setUsuarios={setUsuarios} notificar={mostrarNotificacion} currentUser={currentUser} />}
        </div>
      </main>

      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around items-center h-16 shadow-[0_-4px_15px_rgba(0,0,0,0.05)] z-20 pb-safe">
        {isAdmin && <NavItemMobile icon={<BarChart3 size={22} />} label="Inicio" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />}
        <NavItemMobile icon={<ShoppingBag size={22} />} label="Ventas" active={activeTab === 'ventas'} onClick={() => setActiveTab('ventas')} />
        <NavItemMobile icon={<Package size={22} />} label="Stock" active={activeTab === 'inventario'} onClick={() => setActiveTab('inventario')} />
        <NavItemMobile icon={<ArrowRightLeft size={22} />} label="Traslados" active={activeTab === 'traslados'} onClick={() => setActiveTab('traslados')} />
        {isAdmin && <NavItemMobile icon={<Users size={22} />} label="Usuarios" active={activeTab === 'usuarios'} onClick={() => setActiveTab('usuarios')} />}
      </nav>
    </div>
  );
}
```

- [ ] **Step 2: Delete the old prototype files**

```bash
git rm app.html app.ts
```

- [ ] **Step 3: Verify TypeScript compiles**

Run: `pnpm exec tsc -b --noEmit`
Expected: no errors.

- [ ] **Step 4: Manually verify the full app in the browser**

Run: `pnpm dev`, open `http://localhost:5173`, and walk through:
1. Log in as `cafeto1` / `123` (operario) — confirm you land on **Ventas**, and there is no **Dashboard** or **Usuarios** entry in the sidebar/bottom nav.
2. Register a sale in Ventas — confirm the total updates as you pick a presentation/quantity, the sale appears in "Historial de Ventas Hoy", and there is no anular (X) button since this user isn't admin.
3. Go to Traslados and move a few units of a lot between sedes — confirm the source lot's quantity drops and a new lot entry appears at the destination.
4. Log out, log back in as `laura` / `123` (admin) — confirm you land on **Dashboard**, and it shows the KPI cards, cash summary and expiration alerts.
5. Go to Inventario — confirm the per-sede summary and the lot table both reflect the sale/traslado from steps 2–3, and edit a lot's quantity with the pencil icon.
6. Go to Usuarios — create a new user, confirm it appears as a card, then delete it.
7. Go back to Ventas as admin and anular (cancel) the sale from step 2 — confirm the inventory quantity is restored.

Expected: every step behaves as described, matching what `app.html` did before migration.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "Wire full app in App.tsx and remove legacy app.html/app.ts prototype"
```

---

### Task 11: Docker for local development

**Files:**
- Create: `Dockerfile.dev`
- Create: `docker-compose.yml`
- Create: `.dockerignore`

**Interfaces:**
- Consumes: `package.json`/`pnpm-lock.yaml` from Task 1, and the `dev` script (`vite`, bound to `0.0.0.0:5173` via `vite.config.ts`'s `server.host: true`).
- Produces: a `docker compose up` workflow serving the app at `http://localhost:5173` with source changes hot-reloaded.

- [ ] **Step 1: Create `.dockerignore`**

```
node_modules
dist
.git
```

- [ ] **Step 2: Create `Dockerfile.dev`**

```dockerfile
FROM node:20-alpine

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install

COPY . .

EXPOSE 5173

CMD ["pnpm", "dev"]
```

- [ ] **Step 3: Create `docker-compose.yml`**

```yaml
services:
  app:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "5173:5173"
    volumes:
      - .:/app
      - /app/node_modules
```

The `.:/app` bind mount reflects host edits into the container instantly (Vite's HMR picks them up); the `/app/node_modules` anonymous volume keeps the container's own `node_modules` (installed for Linux/musl) from being overwritten by the host's `node_modules` (which may be missing or built for a different OS/architecture).

- [ ] **Step 4: Verify the container builds and serves the app**

Run: `docker compose up --build`
Expected: build completes, then logs show Vite's `Local:` / `Network:` URLs. Open `http://localhost:5173` in a browser — the app loads and you can log in exactly as in Task 10's manual walkthrough.

- [ ] **Step 5: Verify hot reload works from the host**

While `docker compose up` is still running, edit `src/components/LoginScreen.tsx` on the host — change the string `'Ingresa a tu panel de control'` to `'Ingresa a tu panel de control 👋'` — and save.
Expected: without restarting the container, the browser tab auto-refreshes (Vite HMR) and shows the updated string. Revert the string back afterward.

- [ ] **Step 6: Stop the container**

Run: `docker compose down`

- [ ] **Step 7: Commit**

```bash
git add Dockerfile.dev docker-compose.yml .dockerignore
git commit -m "Add Docker Compose setup for local development with hot reload"
```

---

### Task 12: Update `README.md` with local dev instructions

**Files:**
- Modify: `README.md`

**Interfaces:**
- Consumes: nothing (documentation only).
- Produces: nothing consumed by other tasks; this is the final task.

- [ ] **Step 1: Replace `README.md` contents**

```markdown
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
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "Document local dev workflow with and without Docker"
```

---

## Self-Review Notes

- **Spec coverage:** project structure (Tasks 1–10), Docker dev setup (Task 11), icon mapping (mapping table + Tasks 4–10), Tailwind via PostCSS not CDN (Task 1), pnpm as package manager (every task), out-of-scope items untouched (no backend/persistence/prod Docker/real auth code added anywhere), code-review findings from the spec are captured as the Global Constraints deviations (date bug fix) and left as-is where the spec said to leave them (plaintext passwords, in-memory state).
- **Placeholder scan:** no TBD/TODO markers; every step has complete, runnable code.
- **Type consistency:** `Usuario`, `ItemInventario`, `Venta`, `LoteAfectado` (Task 2) are used with identical field names and types across `LoginScreen`, `Dashboard`, `Ventas`, `Inventario`, `Traslados`, `Usuarios`, and `App.tsx`. `CATALOGO`/`PUNTOS_DISTRIBUCION`/`MEDIOS_PAGO` (Task 2) are imported with the same names everywhere they're used.
