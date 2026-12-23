#!/bin/bash
# Instala la tienda de trajes de Pueblo de las Cenizas desde Google Cloud Shell. Usa la clave de Stripe que ya esta guardada.
# No toca ninguna funcion de Ciudad OnlyCrash.
# Uso:  curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/desplegar-cenizas-pagos.sh | bash
set -e
P=ciudad-onlycrash; R=us-central1; B=https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/cenizas-pagos
gcloud config set project $P >/dev/null 2>&1
gcloud secrets describe STRIPE_SECRET_KEY >/dev/null 2>&1 || { echo "No encuentro la clave de Stripe guardada en este proyecto. Avísale a Claude."; exit 1; }
rm -rf ~/cenizas-pagos && mkdir -p ~/cenizas-pagos && cd ~/cenizas-pagos
for F in index.js tienda.js package.json; do curl -sfL "$B/$F?t=$(date +%s)" -o $F; done
for F in cenizasRevisar cenizasPagar cenizasRubies; do
  echo "Subiendo $F (2-4 min)..."
  gcloud functions deploy $F --gen2 --region=$R --runtime=nodejs22 --source=. --entry-point=$F \
    --trigger-http --allow-unauthenticated --max-instances=5 \
    --set-secrets=STRIPE_SECRET_KEY=STRIPE_SECRET_KEY:latest --quiet >/dev/null
done
C=$(curl -s -o /dev/null -w "%{http_code}" -X POST -H "Content-Type: application/json" -d '{"data":{}}' https://$R-$P.cloudfunctions.net/cenizasRevisar)
[ "$C" = 401 ] || { echo "Se subió, pero respondió $C en vez de 401. Pásale esto a Claude."; exit 1; }
echo ""; echo "=== LISTO: la tienda de Pueblo de las Cenizas está abierta ✅ ==="
