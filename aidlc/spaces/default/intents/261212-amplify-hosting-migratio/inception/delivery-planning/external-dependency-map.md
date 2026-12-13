# Mapa de dependencias externas

Un Bolt es una pasada de construcción sobre una o más unidades de trabajo que termina en algo que funciona. Estas son las cosas que la persona hace fuera de esta sesión y que bloquean un Bolt. [Q4]

| Dependencia | Responsable | Plazo | Bolt que bloquea | Qué hacemos si se retrasa |
|---|---|---|---|---|
| Crear la cuenta de AWS | La persona | Antes del primer despliegue | B1 (primer `apply` real) | Se construye y valida todo el código con `terraform validate` y `pnpm build`; el despliegue real espera la cuenta |
| Ejecutar el arranque del bucket de estado de S3 y el primer `apply` | La persona | Después de crear la cuenta | B1 | B1 queda con código listo y verificado en local |
| Conectar Amplify con GitHub y guardar su token | La persona | Antes del primer `apply` | B1 | Igual que arriba; sin la conexión Amplify no construye la rama |
| Crear el rol de IAM con OIDC y guardar `AWS_ROLE_ARN` como variable del repositorio | La persona | Antes de usar el pipeline | B2 | B2 queda con el workflow escrito y validado, sin ejecutarse contra AWS |

B3 no tiene dependencias externas.
