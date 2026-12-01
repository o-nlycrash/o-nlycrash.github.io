#!/bin/bash
# Publica las reglas de la base de datos y las funciones de pago (nick del comprador en Stripe y panel de Compras).
# Uso en Google Cloud Shell:  curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/desplegar-compras.sh | bash
set -e
P=ciudad-onlycrash; R=us-central1
echo "== Ciudad OnlyCrash: compras con nick =="
gcloud config set project $P >/dev/null
rm -rf ~/oc && git clone -q --depth 1 https://github.com/o-nlycrash/o-nlycrash.github.io ~/oc
cd ~/oc

echo "1/2 Publicando las reglas de la base de datos..."
TOK=$(gcloud auth print-access-token)
BODY=$(python3 -c 'import json;print(json.dumps({"source":{"files":[{"name":"firestore.rules","content":open("firestore.rules").read()}]}}))')
RS=$(curl -sf -X POST -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" -H "X-Goog-User-Project: $P" \
  "https://firebaserules.googleapis.com/v1/projects/$P/rulesets" -d "$BODY" | python3 -c 'import json,sys;print(json.load(sys.stdin)["name"])')
curl -sf -X PATCH -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" -H "X-Goog-User-Project: $P" \
  "https://firebaserules.googleapis.com/v1/projects/$P/releases/cloud.firestore" \
  -d "{\"release\":{\"name\":\"projects/$P/releases/cloud.firestore\",\"rulesetName\":\"$RS\"}}" >/dev/null
echo "   Reglas publicadas ✅"

echo "2/2 Subiendo las funciones de pago (unos 4-6 min)..."
cd functions && npm install --silent --no-audit --no-fund
for F in crearPago revisarPagos; do
  echo "   $F..."
  gcloud functions deploy $F --gen2 --region=$R --runtime=nodejs22 --source=. --entry-point=$F \
    --trigger-http --allow-unauthenticated --max-instances=5 \
    --set-secrets=STRIPE_SECRET_KEY=STRIPE_SECRET_KEY:latest --quiet >/dev/null
done
echo ""
echo "=============================================="
echo " LISTO ✅  Avísale a Claude que ya terminó."
echo "=============================================="
