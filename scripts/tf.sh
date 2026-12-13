#!/usr/bin/env bash
# Ejecuta Terraform en infra/ con el token de GitHub leído del Llavero de macOS.
# El token solo existe en el entorno de este comando: no se exporta ni se imprime.
#
# Guardar el token una sola vez (lo pide por pantalla, no queda en el historial):
#   security add-generic-password -U -a "$USER" -s bonito-github-token -w
#
# Uso:
#   scripts/tf.sh init -backend-config='bucket=<bucket>' -backend-config='key=amplify/terraform.tfstate' -backend-config='region=us-west-2'
#   scripts/tf.sh plan
#   scripts/tf.sh apply
set -euo pipefail

SERVICIO="${TF_KEYCHAIN_SERVICE:-bonito-github-token}"
REPOSITORIO="${TF_VAR_repositorio:-https://github.com/bonito-cielo-bites/bonito-cielo-app}"
RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [ "$#" -eq 0 ]; then
  echo "Uso: scripts/tf.sh <comando de terraform> [argumentos]" >&2
  exit 2
fi

if ! command -v security >/dev/null 2>&1; then
  echo "Este script usa el Llavero de macOS (comando 'security')." >&2
  exit 1
fi

if ! TOKEN="$(security find-generic-password -a "$USER" -s "$SERVICIO" -w 2>/dev/null)" || [ -z "$TOKEN" ]; then
  echo "No hay un token en el Llavero con el servicio '$SERVICIO'." >&2
  echo "Guárdalo con: security add-generic-password -U -a \"\$USER\" -s $SERVICIO -w" >&2
  exit 1
fi

cd "$RAIZ/infra"
TF_VAR_github_token="$TOKEN" TF_VAR_repositorio="$REPOSITORIO" exec terraform "$@"
