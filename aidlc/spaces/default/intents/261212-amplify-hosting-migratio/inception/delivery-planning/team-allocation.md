# Asignación de Bolts

Un Bolt es una pasada de construcción sobre una o más unidades de trabajo que termina en algo que funciona. Una mob es el grupo que construye un Bolt. Como la etapa de formación de equipo no se ejecutó en este plan (alcance mvp), todos los Bolts los construye el agente de desarrollo (`aidlc-developer-agent`).

| Bolt | Unidades | Mob | Pasos manuales de la persona |
|---|---|---|---|
| B1 | U1 `u1-amplify-hosting` | aidlc-developer-agent | Crear la cuenta de AWS, ejecutar el arranque del bucket de estado y el primer `apply`, conectar Amplify con GitHub (token) |
| B2 | U2 `u2-ci-pipeline` | aidlc-developer-agent | Crear el rol de IAM con OIDC y guardar `AWS_ROLE_ARN` como variable del repositorio |
| B3 | U3 `u3-docker` | aidlc-developer-agent | Ninguno |

Hay un solo equipo, así que no hay tablero de programa. Regla del proyecto: esta sesión no despliega ni toca la cuenta de AWS; la persona o el pipeline aplican los cambios (`project.md`).
