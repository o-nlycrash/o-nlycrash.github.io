#!/bin/bash
# Abre el Invocador y el traje Vacío de Pueblo de las Cenizas: primero las reglas, despues la tienda.
# Uso:  curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/desplegar-invocador.sh | bash
set -e -o pipefail
B=https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main
T=$(date +%s)
echo "1 de 2: reglas de la base de datos"; curl -sfL "$B/desplegar-reglas.sh?t=$T" -o /tmp/r.sh; bash /tmp/r.sh </dev/null
echo "2 de 2: tienda (tarda unos 8 minutos, no cierres esta ventana)"; curl -sfL "$B/desplegar-cenizas-pagos.sh?t=$T" -o /tmp/p.sh; bash /tmp/p.sh </dev/null
echo ""; echo "=== TODO LISTO ✅  El Invocador y el traje Vacío ya están abiertos. Avísale a Claude. ==="
