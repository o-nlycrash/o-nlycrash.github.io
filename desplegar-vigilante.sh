#!/bin/bash
# Sube el vigilante antitrampas (Cloud Function que revisa cada guardado) desde Google Cloud Shell.
# Uso:  curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/BRANCH/desplegar-vigilante.sh | bash -s BRANCH
set -e
set -o pipefail
P=ciudad-onlycrash; R=us-central1; BR=${1:-main}
gcloud config set project $P >/dev/null
rm -rf ~/ocv && git clone -q --depth 1 -b $BR https://github.com/o-nlycrash/o-nlycrash.github.io ~/ocv
cd ~/ocv/functions && npm install --silent --no-audit --no-fund
LOC=$(gcloud firestore databases describe --database='(default)' --format='value(locationId)')
echo "Base de datos en: $LOC"
gcloud services enable eventarc.googleapis.com pubsub.googleapis.com >/dev/null
PN=$(gcloud projects describe $P --format='value(projectNumber)')
SA="$PN-compute@developer.gserviceaccount.com"
for ROLE in roles/eventarc.eventReceiver roles/run.invoker roles/datastore.user; do
  gcloud projects add-iam-policy-binding $P --member="serviceAccount:$SA" --role=$ROLE --condition=None >/dev/null
done
gcloud projects add-iam-policy-binding $P --member="serviceAccount:service-$PN@gcp-sa-pubsub.iam.gserviceaccount.com" --role=roles/iam.serviceAccountTokenCreator --condition=None >/dev/null 2>&1 || true
gcloud beta services identity create --service=eventarc.googleapis.com >/dev/null 2>&1 || true
gcloud projects add-iam-policy-binding $P --member="serviceAccount:service-$PN@gcp-sa-eventarc.iam.gserviceaccount.com" --role=roles/eventarc.serviceAgent --condition=None >/dev/null 2>&1 || true
echo "Subiendo vigilante (2-4 min)..."
gcloud functions deploy vigilante --gen2 --region=$R --runtime=nodejs22 --source=. --entry-point=vigilante \
  --trigger-event-filters="type=google.cloud.firestore.document.v1.updated" \
  --trigger-event-filters="database=(default)" \
  --trigger-event-filters-path-pattern="document=players/{uid}" \
  --trigger-location=$LOC --max-instances=10 --memory=256Mi --quiet 2>&1 | tail -3
echo " LISTO VIGILANTE ✅"
