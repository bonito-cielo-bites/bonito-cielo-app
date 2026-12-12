# Trazabilidad entre unidades

Veredicto: **Fail**. Cinco requisitos no están cubiertos por un archivo construido, según `aidlc engine sensor-traceability --stage build-and-test`.

| ID | Cubierto | Unidad | Archivo |
|---|---|---|---|
| FR1.1 | Sí | u1-amplify-hosting | `amplify.yml` |
| FR1.2 | Sí | u1-amplify-hosting | `infra/main.tf` |
| FR1.3 | Sí | u1-amplify-hosting | `infra/variables.tf` |
| FR2.1 | Sí | u1-amplify-hosting | `infra/main.tf` |
| FR2.2 | Sí | u1-amplify-hosting | `infra/backend.tf` |
| FR2.3 | Sí | u1-amplify-hosting | `infra/tests/amplify.tftest.hcl` |
| FR3.1 | Sí | u2-ci-pipeline | `.github/workflows/infra.yml` |
| FR3.2 | Sí | u2-ci-pipeline | `.github/workflows/infra.yml` |
| FR4.1 | Sí | u3-docker | `docker-compose.yml` |
| FR4.2 | No | u3-docker | `Dockerfile` y `docker/nginx.conf` existen, pero la imagen no se construyó ni se probó (Deferred) |
| FR5.1 | No | ninguna | La verifica la persona tras el primer `apply` |
| FR6.1 | Sí (N/A) | las tres unidades | Restricción que se comprueba en el build de cada unidad; `src/` sin cambios |
| NFR1 | No | u1-amplify-hosting | NFR1.1, NFR1.2 y NFR1.4 cubiertos; NFR1.3 (política del bucket) no construido |
| NFR2 | Sí | u1-amplify-hosting | NFR2.1 y NFR2.2 |
| NFR3 | No | ninguna | Restricción transversal (versiones fijas): se cumple en `amplify.yml`, el workflow y los Dockerfile, pero ninguna unidad la traza a un archivo |
| NFR4 | Sí | u1-amplify-hosting | NFR4.1 |
| NFR5 | No | ninguna | Restricción transversal (TDD): se siguió en las tres unidades, pero ninguna unidad la traza a un archivo |

## Elementos descubiertos que hay que decir en la aprobación

- FR4.2: falta ejecutar la imagen con el demonio de Docker activo.
- FR5.1: depende de la persona.
- NFR1.3: falta la política del bucket de estado (depende del rol del pipeline).
- NFR3 y NFR5: faltan en la trazabilidad por archivo; el cumplimiento está evidenciado en `test-results.md`.
