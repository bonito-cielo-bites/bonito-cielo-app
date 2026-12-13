# Requisitos de seguridad: u1-amplify-hosting

Unidad de tipo `packaging`: solo aplican seguridad y decisiones de tecnología. Fuentes: `requirements.md` (NFR1, NFR2, NFR4), `contract-summary.md` (C1) y `nfr-requirements-questions.md` (Q1 a Q3).

| ID | Requisito | Criterio de aprobado |
|---|---|---|
| NFR1.1 | Ninguna credencial ni llave de AWS se guarda en el repositorio | Una búsqueda de patrones de llaves (`AKIA`, `aws_secret_access_key`) en `infra/` y `amplify.yml` no devuelve resultados |
| NFR1.2 | El token de GitHub llega a Terraform como variable efímera (`ephemeral`), tomada de un secreto cifrado de GitHub Actions, y no queda en el estado ni en el plan [Q1] | Tras un `terraform plan` y un `apply`, el token no aparece en el archivo de estado ni en la salida del plan. Si el proveedor de AWS no acepta el valor efímero en Amplify, se vuelve a preguntar a la persona antes de usar una variable sensible normal |
| NFR1.3 | El bucket de S3 del estado tiene cifrado en reposo, versionado, bloqueo de acceso público y acceso solo para el rol de la persona y el del pipeline [Q2] | La configuración del bucket en el paso de arranque declara las cuatro protecciones |
| NFR1.4 | El estado de Terraform se bloquea con el bloqueo nativo de S3 (`use_lockfile`), sin tabla adicional [Q3] | La configuración del backend declara `use_lockfile = true` |
| NFR2.1 | Esta sesión no despliega ni modifica la cuenta de AWS; solo la persona o el pipeline ejecutan `apply` | Ningún comando `terraform apply` ni de AWS aparece ejecutado desde la sesión en el registro de auditoría |
| NFR2.2 | Todo cambio de infraestructura se aplica con Terraform | Todo recurso de AWS de esta unidad está declarado en `infra/` salvo el bucket de estado, que se crea con el paso de arranque documentado |
| NFR4.1 | Sin recursos de pago fuera de Amplify y del bucket de estado: sin instancias, bases de datos ni dominio propio | El `terraform plan` lista solo recursos de Amplify, el bucket de estado y sus políticas |

## Consideraciones de amenaza

- Fuga del token de GitHub: cubierta por NFR1.1 y NFR1.2.
- Lectura pública del estado: cubierta por NFR1.3.
- Ejecución de `apply` por una cuenta no autorizada: el rol que lo ejecuta está acotado al repositorio y a `main` en la unidad U2 (contrato C2).
