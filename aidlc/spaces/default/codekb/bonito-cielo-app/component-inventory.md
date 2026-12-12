# Inventario de componentes

## App
`src/App.tsx`. Raíz de composición: estado `usuarios`, `inventario`, `ventas`, `currentUser`, `activeTab`, `notificacion`; barra lateral y navegación móvil. Depende de todas las pantallas, `common`, `types`.

## LoginScreen
`src/components/LoginScreen.tsx`. Formulario de acceso contra el arreglo `usuarios` en memoria; logo de color.

## Dashboard
`src/components/Dashboard.tsx`. KPIs de ventas por medio de pago y alertas de vencimiento (15 días). Usa `KpiCard`, `MEDIOS_PAGO`.

## Ventas
`src/components/Ventas.tsx`. Registro de venta con PEPS, historial y anulación (`anularVenta`). Usa `CATALOGO`, `PUNTOS_DISTRIBUCION`, `MEDIOS_PAGO`.

## Inventario
`src/components/Inventario.tsx`. Alta y edición de lotes por sede. Usa `CATALOGO`, `PUNTOS_DISTRIBUCION`.

## Traslados
`src/components/Traslados.tsx`. Mueve cantidad de un lote a otra sede creando una fila nueva.

## Usuarios
`src/components/Usuarios.tsx`. Alta de usuarios con rol (solo admin).

## NavItem
`src/components/common.tsx`. Ítem de navegación de escritorio.

## NavItemMobile
`src/components/common.tsx`. Ítem de navegación inferior móvil.

## KpiCard
`src/components/common.tsx`. Tarjeta de indicador.

## Configuración y tipos
`src/config/catalogo.ts` (catálogo, puntos, medios de pago) y `src/types/index.ts` (modelo).

## Infraestructura de desarrollo
`Dockerfile.dev` y `docker-compose.yml`: entorno de desarrollo con hot reload; no son artefactos de producción.
