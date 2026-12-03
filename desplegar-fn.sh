#!/bin/bash
# Sube una o varias funciones del servidor desde Google Cloud Shell.
# Uso: curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/desplegar-fn.sh | bash -s mercadoBicho venderBicho
set -e
P=ciudad-onlycrash; R=us-central1
gcloud config set project $P >/dev/null
rm -rf ~/ocb && git clone -q --depth 1 https://github.com/o-nlycrash/o-nlycrash.github.io ~/ocb
cd ~/ocb/functions && npm install --silent --no-audit --no-fund
for F in "$@"; do
  echo "Subiendo $F (2-4 min)..."
  gcloud functions deploy $F --gen2 --region=$R --runtime=nodejs22 --source=. --entry-point=$F \
    --trigger-http --allow-unauthenticated --max-instances=20 --memory=256Mi --quiet 2>&1 | tail -2
  echo " LISTO $F ✅"
done
echo FINFN
