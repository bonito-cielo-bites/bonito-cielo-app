# Preguntas de requisitos no funcionales: u1-amplify-hosting

Contexto: U1 es de tipo `packaging`. Por eso solo aplican seguridad y decisiones de tecnología; no hay rendimiento, escalabilidad, fiabilidad ni observabilidad propias (los publica Amplify). Entradas: NFR1 a NFR5 de `requirements.md` y el contrato C1 de `contract-summary.md`.

## Q1. [Seguridad] ¿Cómo se conecta Amplify con GitHub sin dejar un token en el repositorio ni en el estado de Terraform?

Contexto: es el punto Major de la revisión de Contract Design (R-01). Un token pasado a Terraform como variable queda guardado en el archivo de estado.

- A. Terraform crea la aplicación de Amplify sin repositorio y usted la conecta a GitHub una vez desde la consola de AWS (el token nunca pasa por Terraform)
- B. Terraform recibe el token como variable sensible, que el pipeline toma de un secreto cifrado de GitHub Actions
- C. Not yet defined
- X. Other (please specify)

[Answer]: B, pero usando una variable efímera (`ephemeral`) de Terraform para que el token no quede en el estado ni en el plan. Pendiente de comprobar en el diseño que el proveedor de AWS permita pasar el valor efímero al recurso de Amplify.

## Q2. [Seguridad] ¿Qué protecciones tiene el bucket de S3 del estado de Terraform?

Contexto: el estado puede contener datos sensibles y NFR1 exige que no sea público.

- A. Cifrado en reposo, versionado, bloqueo de acceso público y solo accesible por el rol de la persona y el del pipeline
- B. Solo cifrado y bloqueo de acceso público
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q3. [Tecnología] ¿Cómo se bloquea el estado de Terraform?

Contexto: FR2.2 pide estado en S3 con bloqueo.

- A. Bloqueo nativo de S3 (`use_lockfile`), sin tabla adicional
- B. Una tabla de DynamoDB para el bloqueo
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Q4. [Tecnología] ¿Cómo se fijan las versiones de Terraform y del proveedor de AWS?

Contexto: NFR3 pide builds reproducibles.

- A. `required_version` y versión del proveedor acotadas en el código, con `.terraform.lock.hcl` versionado
- B. Sin fijar versiones por ahora
- C. Not yet defined
- X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
