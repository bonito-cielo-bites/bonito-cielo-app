# Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| TypeScript | ^5.7.3 | Lenguaje, modo estricto |
| React / react-dom | ^18.3.1 | UI |
| Vite | ^6.0.7 | Bundler y dev server |
| @vitejs/plugin-react | ^4.3.4 | Plugin React |
| Tailwind CSS | ^3.4.17 | Estilos con paleta `brand` |
| PostCSS / Autoprefixer | ^8.5.1 / ^10.4.20 | Procesamiento CSS |
| lucide-react | ^0.469.0 | Iconos |
| pnpm | 9.15.0 (`packageManager`) | Gestor de paquetes |
| Node.js | 20 (imagen `node:20-alpine`; README pide 20+) | Runtime de build/dev, sin `engines` |
| Docker / Compose | n/a | Solo entorno de desarrollo |

## Build
`pnpm build` = `tsc -b && vite build` -> `dist/`. `pnpm typecheck` = `tsc -b --noEmit`. `pnpm preview` sirve `dist/`.

## No presentes
Vercel, AWS Amplify, Terraform, CI/CD, pruebas, linter, formateador, backend, base de datos.
