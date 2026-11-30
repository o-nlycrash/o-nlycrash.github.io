#!/bin/bash
# Publica las funciones de la actualización "Capítulo 1: El Vacío" desde Google Cloud Shell.
# Uso: curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/ideas-sociales/desplegar-actualizacion.sh | bash -s ideas-sociales
set -e
B=${1:-main}; P=ciudad-onlycrash; R=us-central1
echo "== Ciudad OnlyCrash: actualización ($B) =="
gcloud config set project $P >/dev/null
PN=$(gcloud projects describe $P --format='value(projectNumber)'); SA="$PN-compute@developer.gserviceaccount.com"
echo "1/4 Copia de seguridad de la base de datos..."
gcloud services enable firestore.googleapis.com translate.googleapis.com >/dev/null
BK=gs://$P-respaldos
gcloud storage buckets describe $BK >/dev/null 2>&1 || gcloud storage buckets create $BK --location=US >/dev/null
gcloud firestore export $BK/antes-capitulo1-$(date +%Y%m%d-%H%M) --quiet >/dev/null && echo "   Copia guardada en $BK ✅"
echo "2/4 Descargando el código..."
rm -rf ~/oc && git clone -q --depth 1 -b $B https://github.com/o-nlycrash/o-nlycrash.github.io ~/oc
cd ~/oc/functions && npm install --silent --no-audit --no-fund
echo "3/4 Permisos para traducir..."
gcloud projects add-iam-policy-binding $P --member="serviceAccount:$SA" --role=roles/cloudtranslate.user --condition=None >/dev/null
gcloud projects add-iam-policy-binding $P --member="serviceAccount:$SA" --role=roles/datastore.user --condition=None >/dev/null
echo "4/4 Subiendo funciones (unos 6-10 min en total)..."
for F in crearPago revisarPagos; do
  echo "   $F..."
  gcloud functions deploy $F --gen2 --region=$R --runtime=nodejs22 --source=. --entry-point=$F \
    --trigger-http --allow-unauthenticated --max-instances=5 \
    --set-secrets=STRIPE_SECRET_KEY=STRIPE_SECRET_KEY:latest --quiet >/dev/null
done
echo "   traducir..."
gcloud functions deploy traducir --gen2 --region=$R --runtime=nodejs22 --source=. --entry-point=traducir \
  --trigger-http --allow-unauthenticated --max-instances=5 --quiet >/dev/null
echo ""
echo "=============================================="
echo " LISTO ✅  Avísale a Claude que ya terminó."
echo "=============================================="
