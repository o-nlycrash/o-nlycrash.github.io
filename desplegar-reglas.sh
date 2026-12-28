#!/bin/bash
# Publica solo las reglas de la base de datos (firestore.rules) desde Google Cloud Shell.
# Uso:  curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/desplegar-reglas.sh | bash
set -e
P=ciudad-onlycrash
gcloud config set project $P >/dev/null
# Solo baja el archivo de reglas (el repositorio completo pesa mucho)
mkdir -p ~/reglas && cd ~/reglas
curl -sfL "https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/firestore.rules?t=$(date +%s)" -o firestore.rules
echo "Publicando las reglas de la base de datos..."
TOK=$(gcloud auth print-access-token)
# Antes de publicar: Google revisa el archivo y corre unas pruebas. Si algo falla, no se publica nada.
python3 - > /tmp/oc-prueba.json <<'PY'
import json
T="2026-01-01T00:00:00Z"; P="/databases/(default)/documents/"
pj=dict(n="Kael",k="kael",voc=2,niv=3,exp=400,rev=2,d="{}",m="",at=T,cr="2025-12-01T00:00:00Z")
def c(e,path,met,uid,res=None,nue=None):
    r=dict(path=P+path,method=met,time=T); 
    if uid: r["auth"]=dict(uid=uid,token={})
    if nue: r["resource"]=dict(data=nue)
    q=dict(expectation=e,request=r)
    if res: q["resource"]=dict(data=res)
    return q
v=dict(pj,rev=1,at="2025-12-01T00:00:00Z")
casos=[c("ALLOW","cenizas/a","get","a",v),c("DENY","cenizas/a","get","b",v),c("DENY","cenizas/a","get",None,v),
 c("ALLOW","cenizas/a","update","a",v,pj),c("ALLOW","cenizas/a","update","a",dict(v,voc=4),dict(pj,voc=4)),c("DENY","cenizas/a","update","a",v,dict(pj,voc=4)),c("ALLOW","cenizas/a","update","a",dict(v,voc=5),dict(pj,voc=5)),c("ALLOW","cenizas/a","update","a",dict(v,voc=6),dict(pj,voc=6)),c("DENY","cenizas/a","update","a",dict(v,voc=7),dict(pj,voc=7)),c("DENY","cenizas/a","update","b",v,pj),c("DENY","cenizas/a","update","a",v,dict(pj,rev=5)),c("DENY","cenizas/a","update","a",v,dict(pj,n="Otro")),
 c("DENY","cenizas/a","list","a"),c("ALLOW","cenizasNombres/kael","get","b",dict(uid="a")),c("DENY","cenizasNombres/kael","update","b",dict(uid="a"),dict(uid="b")),
 c("DENY","cenizas/a_2","get","b",v),c("DENY","cenizas/b","get","a",v)]
# el segundo personaje: con la compra hecha entra, sin ella no
for e,dos in (("ALLOW",True),("DENY",False)):
    q=c(e,"cenizas/a_2","update","a",v,pj); q["functionMocks"]=[dict(function="get",args=[dict(anyValue={})],result=dict(value=dict(data=dict(dos=dos))))]; casos.append(q)
print(json.dumps(dict(source=dict(files=[dict(name="firestore.rules",content=open("firestore.rules").read())]),testSuite=dict(testCases=casos))))
PY
curl -s -X POST -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" -H "X-Goog-User-Project: $P" "https://firebaserules.googleapis.com/v1/projects/$P:test" -d @/tmp/oc-prueba.json > /tmp/oc-res.json
python3 - <<'PY'
import json,sys
r=json.load(open("/tmp/oc-res.json")); mal=[i for i in r.get("issues",[]) if i.get("severity")=="ERROR"]; t=r.get("testResults",[]); f=[i for i,q in enumerate(t) if q.get("state")!="SUCCESS"]
if "error" in r or mal or f or not t: print("   NO se publico nada. Mandale esto a Claude:",json.dumps(dict(error=r.get("error"),issues=mal,fallan=f))[:900]); sys.exit(1)
print("   Pruebas de seguridad: %d de %d bien"%(len(t),len(t)))
PY
BODY=$(python3 -c 'import json;print(json.dumps({"source":{"files":[{"name":"firestore.rules","content":open("firestore.rules").read()}]}}))')
RS=$(curl -sf -X POST -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" -H "X-Goog-User-Project: $P" \
  "https://firebaserules.googleapis.com/v1/projects/$P/rulesets" -d "$BODY" | python3 -c 'import json,sys;print(json.load(sys.stdin)["name"])')
curl -sf -X PATCH -H "Authorization: Bearer $TOK" -H "Content-Type: application/json" -H "X-Goog-User-Project: $P" \
  "https://firebaserules.googleapis.com/v1/projects/$P/releases/cloud.firestore" \
  -d "{\"release\":{\"name\":\"projects/$P/releases/cloud.firestore\",\"rulesetName\":\"$RS\"}}" >/dev/null
echo "   Reglas publicadas ✅"

echo " LISTO ✅  Avísale a Claude que ya terminó."
