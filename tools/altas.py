# Solo lectura: cuántas cuentas se crearon por día y si las reglas publicadas incluyen el embudo.
import json, subprocess, urllib.request, collections
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def call(url, body=None):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H)))
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "select": {"fields": [{"fieldPath": "created"}, {"fieldPath": "rpg.lvl"}]}, "limit": 5000}}
dias = collections.Counter(); niv = collections.defaultdict(list)
for r in call(B + ":runQuery", q):
    d = r.get("document")
    if not d: continue
    f = d.get("fields", {})
    c = (f.get("created", {}).get("stringValue") or f.get("created", {}).get("timestampValue") or "?")[:13]
    dias[c] += 1
    niv[c].append(int(f.get("rpg", {}).get("mapValue", {}).get("fields", {}).get("lvl", {}).get("integerValue", 1)))
print("CUENTAS POR HORA DE CREACION (UTC): cuantas | niveles")
for k in sorted(dias): print(k, dias[k], sorted(niv[k]))
print("TOTAL", sum(dias.values()))
try:
    rel = call("https://firebaserules.googleapis.com/v1/projects/%s/releases/cloud.firestore" % P)
    rs = call("https://firebaserules.googleapis.com/v1/" + rel["rulesetName"])
    txt = "".join(f["content"] for f in rs["source"]["files"])
    print("REGLAS publicadas", rel.get("updateTime"), "| tienen embudo:", "match /embudo/" in txt)
except Exception as e:
    print("no pude leer reglas", e)
print("FINALTAS")
