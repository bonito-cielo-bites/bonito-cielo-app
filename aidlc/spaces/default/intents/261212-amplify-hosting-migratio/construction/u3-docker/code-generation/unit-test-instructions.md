# Instrucciones de pruebas: u3-docker

Estrategia de pruebas: estándar, con metodología TDD. Ninguna prueba usa AWS ni credenciales: todo corre en el computador local con Docker.

## Preparación del corredor

- Docker instalado y con el demonio activo (`docker version` responde en cliente y servidor).
- Acceso a internet para descargar las imágenes base la primera vez.
- Puerto 8080 libre en el computador (el script puede usar otro con la variable `PUERTO`).

## Comandos de esta unidad

Cada comando corre desde la raíz del proyecto.

| Qué prueba | Comando |
|---|---|
| Imagen de producción (6 comprobaciones) | `sh docker/tests/verificar-imagen.sh` |
| Revisión estática 1: sin etiqueta `latest` en los archivos de Docker | `! grep -nE 'FROM .*:latest' Dockerfile Dockerfile.dev` |
| Revisión estática 2: instalación reproducible en ambos Dockerfile | `grep -q 'frozen-lockfile' Dockerfile && grep -q 'frozen-lockfile' Dockerfile.dev` |
| Revisión estática 3: el servicio de desarrollo sigue en compose | `grep -q 'dockerfile: Dockerfile.dev' docker-compose.yml && grep -q '5173:5173' docker-compose.yml` |
| Revisión estática 4: servicio de producción bajo perfil | `grep -q 'profiles' docker-compose.yml && grep -q '8080:8080' docker-compose.yml` |
| Revisión estática 5: contexto de construcción sin estado ni credenciales | `grep -q '^infra$' .dockerignore && grep -q 'tfstate' .dockerignore && grep -q '\.env' .dockerignore` |

## Comprobaciones de la imagen (`docker/tests/verificar-imagen.sh`)

1. La imagen se construye con `docker build` sin error (FR4.2).
2. Al ejecutarla, `GET /` responde HTTP 200 con el `index.html` de la app (FR4.2).
3. Una ruta inexistente como `/ruta-que-no-existe` responde HTTP 200 con `index.html` (la app es una SPA sin router en el servidor).
4. El proceso del contenedor corre con un usuario distinto de root (NFR1.1).
5. La carpeta servida contiene solo el contenido de `dist/`: no hay `src/`, `node_modules/`, `.env` ni archivos de Terraform (NFR1.1).
6. El contenedor escucha en el puerto 8080.

El script se limpia solo: detiene y borra el contenedor de prueba aunque falle.

## Cobertura esperada

- El código de esta unidad (Dockerfile y configuración de servidor) no tiene herramienta de cobertura de líneas, así que no se reporta porcentaje. Cada requisito y NFR de la unidad tiene al menos una comprobación (tabla del plan).
- El piso de 80 % de líneas del alcance mvp no se puede medir aquí y queda como no medible; Build and Test lo reporta sin bajar el umbral.

## Datos de prueba

La imagen se construye con el código del repositorio; no hay datos de prueba adicionales. El script usa el nombre de imagen `bonito-cielo-app:prueba` y el contenedor `bonito-cielo-prueba`.

## Pruebas que esta etapa puede no ejecutar

- Si el demonio de Docker no está activo en este computador, las 6 comprobaciones de la imagen no se ejecutan y se registra así en `code-summary.md`; no se dan por pasadas.
- La ejecución en CI antes de fusionar: el pipeline de U2 todavía no existe.
