# Visión general del negocio

## Propósito
Bonito Cielo App es un MVP para Bonito Cielo Bites que gestiona ventas, inventario por lotes, traslados entre puntos de distribución y usuarios. Evidencia: `README.md`, `CLAUDE.md`, `src/App.tsx`.

## Dominio
- Productos (`src/config/catalogo.ts`): Minipandebonitos (Familiar 50 und, Pa' compartir 25 und, Pal' antojo 13 und) y Confitura Frutos Rojos (105 ml y 140 ml), con precios en pesos.
- Puntos de distribución: Cafeto - Sur, Manzanares - Sur, Aranjuez - Centro.
- Medios de pago: Efectivo, Transferencia, Datáfono.

## Funcionalidad clave
- Ventas con PEPS (primero en vencer, primero en salir) y anulación que restaura lotes.
- Inventario por lotes con fecha de vencimiento y edición.
- Traslados de lotes entre sedes conservando lote y vencimiento.
- Dashboard (solo admin) con KPIs y alertas de vencimiento a 15 días.
- Usuarios con roles `admin` y `operario`.

## Actores
- Admin (`laura`): ve Dashboard y Usuarios.
- Operario (`cafeto1`): ventas, inventario y traslados.

## Estado actual y relación con el intent
La app es solo cliente, sin backend ni persistencia. Para el intent (migrar el despliegue de Vercel a AWS Amplify Hosting, más Docker y Terraform para hosting; base de datos fuera de alcance) el repo no contiene archivos de Vercel ni de Amplify: no hay despliegue de producción versionado.

## Sources
- `README.md`, `CLAUDE.md`, `src/config/catalogo.ts`, `src/App.tsx`
