#!/bin/bash
# Instala los pagos de Ciudad OnlyCrash (Stripe) en Firebase desde Google Cloud Shell.
# Uso (en Cloud Shell):  curl -sL https://o-nlycrash.github.io/desplegar-pagos.sh | bash
set -e
P=ciudad-onlycrash; R=us-central1
echo "== Ciudad OnlyCrash: instalando pagos =="
gcloud config set project $P >/dev/null
rm -rf ~/oc && git clone -q --depth 1 https://github.com/o-nlycrash/o-nlycrash.github.io ~/oc
cd ~/oc/functions && npm install --silent --no-audit --no-fund
echo "Activando servicios de Google (tarda 1-2 min)..."
gcloud services enable cloudfunctions.googleapis.com run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com secretmanager.googleapis.com logging.googleapis.com
if ! gcloud secrets describe STRIPE_SECRET_KEY >/dev/null 2>&1 || [ "$1" = "nueva-clave" ]; then
  echo ""
  echo "Pega tu CLAVE SECRETA de Stripe (empieza con sk_test_ o sk_live_). No se ve al pegar; presiona Enter:"
  read -s K </dev/tty; echo
  case "$K" in sk_test_*|sk_live_*|rk_test_*|rk_live_*) ;; *) echo "Esa no parece una clave secreta de Stripe. Vuelve a correr el comando."; exit 1;; esac
  if gcloud secrets describe STRIPE_SECRET_KEY >/dev/null 2>&1; then printf %s "$K" | gcloud secrets versions add STRIPE_SECRET_KEY --data-file=- >/dev/null
  else printf %s "$K" | gcloud secrets create STRIPE_SECRET_KEY --data-file=- >/dev/null; fi
  unset K; echo "Clave guardada en Secret Manager."
fi
PN=$(gcloud projects describe $P --format='value(projectNumber)')
SA="$PN-compute@developer.gserviceaccount.com"
for ROLE in roles/cloudbuild.builds.builder roles/logging.logWriter roles/artifactregistry.writer roles/storage.objectViewer; do
  gcloud projects add-iam-policy-binding $P --member="serviceAccount:$SA" --role=$ROLE --condition=None >/dev/null
done
gcloud secrets add-iam-policy-binding STRIPE_SECRET_KEY --member="serviceAccount:$SA" --role=roles/secretmanager.secretAccessor >/dev/null
for F in crearPago revisarPagos; do
  echo "Subiendo $F (2-4 min)..."
  gcloud functions deploy $F --gen2 --region=$R --runtime=nodejs20 --source=. --entry-point=$F \
    --trigger-http --allow-unauthenticated --max-instances=5 \
    --set-secrets=STRIPE_SECRET_KEY=STRIPE_SECRET_KEY:latest --quiet >/dev/null
done
echo ""
echo "======================================"
echo " LISTO: pagos con Stripe instalados ✅"
echo "======================================"
