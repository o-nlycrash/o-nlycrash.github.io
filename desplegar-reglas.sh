#!/bin/bash
# Publica solo las reglas de la base de datos (firestore.rules) desde Google Cloud Shell.
# Uso:  curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/desplegar-reglas.sh | bash
set -e
P=ciudad-onlycrash
gcloud config set project $P >/dev/null
rm -rf ~/oc && git clone -q --depth 1 https://github.com/o-nlycrash/o-nlycrash.github.io ~/oc
cd ~/oc
echo "Publicando las reglas de la base de datos..."
TOK=$(gcloud auth print-access-token)
BODY=$(python3 -c 'import json;print(json.dumps({"source":{"files":[{"name":"firestore.rules","content":open("firestore.rules").read()}]}}))')
RS=$(curl -sf -X POST -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" -H "X-Goog-User-Project: $P" \
  "https://firebaserules.googleapis.com/v1/projects/$P/rulesets" -d "$BODY" | python3 -c 'import json,sys;print(json.load(sys.stdin)["name"])')
curl -sf -X PATCH -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" -H "X-Goog-User-Project: $P" \
  "https://firebaserules.googleapis.com/v1/projects/$P/releases/cloud.firestore" \
  -d "{\"release\":{\"name\":\"projects/$P/releases/cloud.firestore\",\"rulesetName\":\"$RS\"}}" >/dev/null
echo "   Reglas publicadas ✅"

echo " LISTO ✅  Avísale a Claude que ya terminó."
