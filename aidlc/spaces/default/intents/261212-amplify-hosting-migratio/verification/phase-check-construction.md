# Verificación de fase: Construction

## Veredicto

**Pasa con excepciones aceptadas por la persona.** La trazabilidad cruzada no pasa al 100 %.

| Comprobación | Resultado |
|---|---|
| Todas las unidades construidas y probadas | Sí: u1, u2 y u3; la imagen de Docker pasa sus 6 comprobaciones |
| Hallazgos de revisión sin resolver | Menores registrados; ningún Critical |
| Trazabilidad cruzada FR/NFR | No pasa: FR5.1, NFR1 (NFR1.3), NFR3 y NFR5 |
| Las puertas de CI ejecutan los comandos de Build and Test | Sí: `ci.yml` cubre app, Terraform y Docker |

## Excepciones

- FR5.1: depende del primer `apply` de la persona.
- NFR1.3: política del bucket pendiente hasta que exista el rol del pipeline.
- NFR3 y NFR5: restricciones transversales sin archivo trazado; evidencia en `test-results.md`.
- Cobertura del 80 %: no medible.

La persona aceptó el fallo en Build and Test y aprobó esa etapa.
