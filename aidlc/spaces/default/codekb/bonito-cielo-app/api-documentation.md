# Documentación de APIs

## APIs externas
Ninguna. La aplicación no expone ni consume endpoints HTTP, GraphQL ni gRPC; no hay `fetch`, `axios` ni `import.meta.env`. No hay backend, por lo que el hosting solo debe servir archivos estáticos.

Único recurso de red en el navegador: `https://fonts.googleapis.com/css2?family=Inter...` en `index.html`.

## Contratos internos (props de React)
| Componente | Props |
|---|---|
| `LoginScreen` | `usuarios`, `onLogin` |
| `Dashboard` | `inventario`, `ventas` |
| `Ventas` | `inventario`, `setInventario`, `ventas`, `setVentas`, `notificar`, `vendedor`, `isAdmin` |
| `Inventario` | `inventario`, `setInventario`, `notificar` |
| `Traslados` | `inventario`, `setInventario`, `notificar` |
| `Usuarios` | `usuarios`, `setUsuarios`, `notificar`, `currentUser` |

## Modelo de datos (`src/types/index.ts`)
`Presentacion`, `ProductoCatalogo`, `Usuario` (`role: 'admin' | 'operario'`), `ItemInventario`, `LoteAfectado`, `Venta`. Los datos viven solo en memoria.

## Relevancia para el intent
Sin API ni variables de entorno: Amplify Hosting no necesita backend ni configuración de entorno para esta app.
