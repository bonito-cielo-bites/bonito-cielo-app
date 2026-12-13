# Team-Level Rules

> This team's affirmed practices and corrections. Loaded after `org.md` as
> strict-additive guidance.
> Populated by the practices-discovery affirmation gate. Edit at the gate,
> not directly.

## Way of Working

- **Integration branch**: main
- **Changes reach main**: by pull request
- Trabajamos con ramas de trabajo que se integran a `main` solo mediante pull request, como hasta ahora (PR #1 y #2). Evidencia: merge commits "Merge pull request #1 / #2" y el commit "Test blocking main".
- El equipo es pequeño y los mensajes de commit son cortos, en imperativo ("Add ..."). El dominio, los textos de UI y los comentarios se escriben en español.

## Walking Skeleton

- Construimos primero una rebanada delgada de punta a punta: publicar la app tal cual en Amplify Hosting mediante Terraform y comprobar que la URL carga. Después añadimos el resto de las piezas.

## Testing Posture

- **Methodology**: tdd
- **Ordering**: escribimos primero la prueba o comprobación que falla (por ejemplo, un `terraform validate` o un chequeo del build que debe pasar) y solo después implementamos el cambio mínimo que la hace pasar, donde sea posible.
- **Methodology evidence**: decisión explícita del equipo en la entrevista (Q3, opción B: pruebas antes de implementar donde sea posible). El repo no tiene suite de pruebas, linter ni CI; las comprobaciones existentes son `pnpm typecheck` y `pnpm build`, y para Terraform se usan `terraform fmt` y `terraform validate`.

## Guard Policy

<!-- Affirmed by the team. Mode: strict, relaxed, or off. Strict here holds for every intent, whatever one person asks in chat; relaxed or off here applies to every intent whose policy came from its scope, unless project.md or the person sets another; changing this line changes it. A section under the retired Change Control heading, written by an earlier release, is still read. -->

## Deployment

- Un solo entorno. Cada merge a `main` se despliega automáticamente a ese entorno, bajo enfoque GitOps: el repositorio es la fuente de verdad y todo cambio de infraestructura se aplica mediante Terraform.
- Al haber un único entorno no existe paso de aprobación de producción.
- Pendiente de definir en diseño: mecanismo de disparo (conexión de Amplify al repo o pipeline externo) y estrategia de rollback (en Amplify, redeploy de un build anterior).

## Code Style

- Para la app (TypeScript/React) usamos Prettier como formateador y ESLint como linter.
- Para el código de Terraform usamos `terraform fmt`.
- Se mantiene la convención de nombres y textos en español y los tokens de marca `brand-*` de Tailwind.
## Forbidden

<!-- Team-specific forbidden patterns -->

## Mandated

<!-- Team-specific mandates -->

## Corrections

<!-- Self-learning loop appends here. -->
