#!/bin/bash
# Solo lectura: prueba contra las reglas (sin publicar nada) la última compra rechazada de un jugador por apodo.
# Uso: bash tools/probar-compra.sh apodo
U=$(python3 - "$1" <<'PY'
import json,subprocess,sys,urllib.request
T=subprocess.check_output(['gcloud','auth','print-access-token']).decode().strip()
H={'Authorization':'Bearer '+T,'Content-Type':'application/json','X-Goog-User-Project':'ciudad-onlycrash'}
q={'structuredQuery':{'from':[{'collectionId':'players'}],'where':{'fieldFilter':{'field':{'fieldPath':'nameLower'},'op':'EQUAL','value':{'stringValue':sys.argv[1].lower()}}},'limit':1}}
r=json.load(urllib.request.urlopen(urllib.request.Request('https://firestore.googleapis.com/v1/projects/ciudad-onlycrash/databases/(default)/documents:runQuery',data=json.dumps(q).encode(),headers=H)))
print(r[0]['document']['name'].split('/')[-1])
PY
)
python3 tools/caso-compra.py "$U" > /tmp/caso.json && wc -c /tmp/caso.json && python3 tools/probar-casos.py /tmp/caso.json 2>&1 | tail -30
echo FINP
