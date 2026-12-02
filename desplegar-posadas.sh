#!/bin/bash
# Publica las reglas (Firestore + Realtime Database) y los precios de "Las Posadas del Vacío" desde Google Cloud Shell.
# Uso: curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/cap2/desplegar-posadas.sh | bash
set -e
P=ciudad-onlycrash
gcloud config set project $P >/dev/null
rm -rf ~/ocp && git clone -q --depth 1 -b cap2 https://github.com/o-nlycrash/o-nlycrash.github.io ~/ocp
cd ~/ocp
TOK=$(gcloud auth print-access-token)
echo "1/3 Reglas de Firestore..."
BODY=$(python3 -c 'import json;print(json.dumps({"source":{"files":[{"name":"firestore.rules","content":open("firestore.rules").read()}]}}))')
RS=$(curl -sf -X POST -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" -H "X-Goog-User-Project: $P" \
  "https://firebaserules.googleapis.com/v1/projects/$P/rulesets" -d "$BODY" | python3 -c 'import json,sys;print(json.load(sys.stdin)["name"])')
curl -sf -X PATCH -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" -H "X-Goog-User-Project: $P" \
  "https://firebaserules.googleapis.com/v1/projects/$P/releases/cloud.firestore" \
  -d "{\"release\":{\"name\":\"projects/$P/releases/cloud.firestore\",\"rulesetName\":\"$RS\"}}" >/dev/null
echo "   Firestore ✅"
echo "2/3 Reglas de Realtime Database (grupos de hasta 4)..."
R=$(curl -s -o /tmp/rtdb.txt -w "%{http_code}" -X PUT -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" \
  "https://ciudad-onlycrash-default-rtdb.firebaseio.com/.settings/rules.json" --data-binary @database.rules.json)
echo "   respuesta $R: $(head -c 300 /tmp/rtdb.txt)"
echo "3/3 Precios nuevos..."
python3 tools/precios.py --fix | tail -3
echo "LISTO ✅  Avísale a Claude que ya terminó."
