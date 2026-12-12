# Pipeline de entrega: u1-amplify-hosting

El pipeline de infraestructura (GitHub Actions) lo entrega U2. Aquí se describe cómo despliega U1 y el pipeline propio de Amplify.

## Etapas

1. Pull request a `main`: la persona revisa el cambio. Antes de fusionar corren localmente `pnpm typecheck`, `pnpm build`, `terraform fmt -check` y `terraform validate` (el comando de verificación aprobado).
2. Fusión a `main`: Amplify, conectado a GitHub, construye con `amplify.yml` (Node 20, pnpm 9.15.0, `pnpm build`) y publica `dist/`. [Q1]
3. Cambios en `infra/`: los aplica el pipeline de U2 después de fusionar, o la persona a mano en el primer `apply`. Esta sesión no ejecuta `apply`.
4. Verificación: la persona abre la URL de Amplify e inicia sesión como `laura` y `cafeto1` (FR5.1).

## Estrategia de despliegue

Un solo entorno y reemplazo directo del contenido publicado en cada build; sin blue-green ni canary.

## Rollback

- App: redeploy de un build anterior desde la consola de Amplify. [Q3]
- Infraestructura: revertir el commit y dejar que el pipeline aplique. [Q3]

## Secretos en CI/CD

- El token de GitHub llega como variable de Terraform según SD2 y SD3; en el primer `apply` lo aporta la persona con una variable de entorno de esa sesión, sin guardarla en ningún archivo.
- Ninguna credencial de AWS se guarda en el repositorio (NFR1.1). El acceso del pipeline a AWS lo define U2 (contrato C2).

## Etapa a puerta

| Etapa | Puerta |
|---|---|
| Fusión a `main` | Revisión por pull request y comprobaciones locales verdes |
| `apply` en el primer despliegue | La persona lo ejecuta |
| Despliegue de la app | Build de Amplify exitoso |
