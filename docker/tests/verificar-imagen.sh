#!/bin/sh
# Verifica la imagen de producción: construye, ejecuta y comprueba 6 puntos.
# Uso, desde la raíz del proyecto: sh docker/tests/verificar-imagen.sh
# Variable opcional: PUERTO (por defecto 8080).

IMAGEN="bonito-cielo-app:prueba"
CONTENEDOR="bonito-cielo-prueba"
PUERTO="${PUERTO:-8080}"
FALLOS=0

limpiar() {
  docker rm -f "$CONTENEDOR" >/dev/null 2>&1
  docker rmi -f "$IMAGEN" >/dev/null 2>&1
}
trap limpiar EXIT
trap 'exit 1' INT TERM

resultado() {
  if [ "$1" -eq 0 ]; then
    echo "OK    $2"
  else
    echo "FALLA $2"
    FALLOS=$((FALLOS + 1))
  fi
}

# Comprobación 1: la imagen se construye
if ! docker build -t "$IMAGEN" -f Dockerfile . ; then
  echo "FALLA 1. La imagen no se construye"
  exit 1
fi
resultado 0 "1. La imagen se construye"

docker rm -f "$CONTENEDOR" >/dev/null 2>&1
if ! docker run -d --name "$CONTENEDOR" -p "$PUERTO:8080" "$IMAGEN" >/dev/null; then
  echo "FALLA no se pudo iniciar el contenedor (puerto $PUERTO ocupado?)"
  exit 1
fi

# Espera hasta 30 s a que el servidor responda
i=0
while [ "$i" -lt 30 ]; do
  curl -s -o /dev/null "http://localhost:$PUERTO/" && break
  i=$((i + 1))
  sleep 1
done

# Comprobación 2: GET / devuelve 200 con index.html
codigo=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$PUERTO/")
cuerpo=$(curl -s "http://localhost:$PUERTO/")
[ "$codigo" = "200" ] && printf '%s' "$cuerpo" | grep -q '<div id="root"'
resultado $? "2. GET / responde 200 con index.html"

# Comprobación 3: ruta inexistente vuelve a index.html
codigo=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$PUERTO/ruta-que-no-existe")
cuerpo=$(curl -s "http://localhost:$PUERTO/ruta-que-no-existe")
[ "$codigo" = "200" ] && printf '%s' "$cuerpo" | grep -q '<div id="root"'
resultado $? "3. Ruta inexistente responde 200 con index.html"

# Comprobación 4: usuario distinto de root
usuario=$(docker exec "$CONTENEDOR" id -u)
[ -n "$usuario" ] && [ "$usuario" != "0" ]
resultado $? "4. El proceso corre como usuario distinto de root (uid $usuario)"

# Comprobación 5: la carpeta servida contiene solo dist/
sobrantes=$(docker exec "$CONTENEDOR" sh -c 'cd /usr/share/nginx/html && ls -A | grep -E "^(src|node_modules|infra|package\.json|\.env.*|.*\.tf|.*\.tfstate)$"')
[ -z "$sobrantes" ] && docker exec "$CONTENEDOR" test -f /usr/share/nginx/html/index.html
resultado $? "5. La carpeta servida contiene solo el contenido de dist/"

# Comprobación 6: escucha en 8080 dentro del contenedor
docker exec "$CONTENEDOR" wget -q -O /dev/null http://127.0.0.1:8080/
resultado $? "6. El contenedor escucha en el puerto 8080"

if [ "$FALLOS" -ne 0 ]; then
  echo "$FALLOS comprobación(es) fallaron"
  exit 1
fi
echo "Todas las comprobaciones pasaron"
