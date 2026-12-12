#!/bin/bash
# Publica solo las reglas de Realtime Database (database.rules.json) desde Google Cloud Shell. Activa los grupos (ruta pt/).
# Uso:  curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/desplegar-reglas-rtdb.sh | bash
set -e
P=ciudad-onlycrash
gcloud config set project $P >/dev/null
rm -rf ~/oc && git clone -q --depth 1 https://github.com/o-nlycrash/o-nlycrash.github.io ~/oc
cd ~/oc
python3 -c 'import json;json.load(open("database.rules.json"))'
TOK=$(gcloud auth print-access-token)
R=$(curl -s -o /tmp/rtdb.txt -w "%{http_code}" -X PUT -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" \
  "https://ciudad-onlycrash-default-rtdb.firebaseio.com/.settings/rules.json" --data-binary @database.rules.json)
echo "respuesta $R: $(head -c 300 /tmp/rtdb.txt)"
[ "$R" = "200" ] && echo "Reglas de grupos publicadas ✅" || echo "Algo falló ❌ (cópiale este mensaje a Claude)"
