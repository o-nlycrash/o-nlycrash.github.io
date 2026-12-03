#!/bin/bash
# Sube la "puerta única" de compras (función venderBicho) desde Google Cloud Shell.
# Uso: curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/desplegar-vender.sh | bash
set -e
P=ciudad-onlycrash; R=us-central1
gcloud config set project $P >/dev/null
rm -rf ~/ocb && git clone -q --depth 1 https://github.com/o-nlycrash/o-nlycrash.github.io ~/ocb
cd ~/ocb/functions && npm install --silent --no-audit --no-fund
echo "Subiendo venderBicho (2-4 min)..."
gcloud functions deploy venderBicho --gen2 --region=$R --runtime=nodejs22 --source=. --entry-point=venderBicho \
  --trigger-http --allow-unauthenticated --max-instances=20 --memory=256Mi --quiet 2>&1 | tail -2
echo " LISTO VENDER ✅"
