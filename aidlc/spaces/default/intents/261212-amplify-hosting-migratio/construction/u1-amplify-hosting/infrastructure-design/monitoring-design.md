# Diseño de monitoreo: u1-amplify-hosting

Para el MVP el monitoreo es solo la consola de Amplify, sin alarmas. [Q4] No hay diseño de observabilidad previo porque la unidad es de tipo `packaging`.

## Metrics & KPIs

| Metric | Source | Threshold | Why it matters |
|---|---|---|---|
| Estado del último build | Consola de Amplify | Sin umbral automático: la persona lo revisa tras cada merge | Confirma que el despliegue terminó bien (FR5.1) |

## Alerts

| Alert | Condition | Severity | Routes to |
|---|---|---|---|
| Ninguna en el MVP | No aplica | No aplica | No aplica |

## SLIs / SLOs

| SLI | SLO target | Measurement window |
|---|---|---|
| No definido en el MVP | No definido | No definido |

## Logs & Tracing

Los registros del build están en la consola de Amplify. No hay trazas ni agregación de registros.

## Cuando crezca

Una alarma por correo cuando falla un build es la mejora más barata y queda fuera de este MVP.
