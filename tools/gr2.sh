#!/bin/bash
# Cartel de agradecimiento, paso 2: sube revisarPagos, marca compradores reales, limpia el cartel y publica las reglas
set -e
gcloud config set project ciudad-onlycrash >/dev/null 2>&1
rm -rf ~/ocg && git clone -q --depth 1 https://github.com/o-nlycrash/o-nlycrash.github.io ~/ocg && cd ~/ocg/functions && npm install --silent --no-audit --no-fund
echo "Subiendo revisarPagos (2-4 min)..."
gcloud functions deploy revisarPagos --gen2 --region=us-central1 --runtime=nodejs22 --source=. --entry-point=revisarPagos \
  --trigger-http --allow-unauthenticated --max-instances=5 --set-secrets=STRIPE_SECRET_KEY=STRIPE_SECRET_KEY:latest --quiet >/dev/null
echo " revisarPagos LISTO"
cd ~/ocg && python3 tools/compradores.py --hacer
curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/desplegar-reglas.sh | bash
echo FINGR2
