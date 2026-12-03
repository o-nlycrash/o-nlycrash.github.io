# Solo lectura: la última compra rechazada de un jugador (por apodo): qué mandó el juego vs. qué había en el servidor.
# Uso: python3 tools/compra-diff.py Apodo
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def call(url, body=None):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H)))
w = sys.argv[1].lower()
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": w}}}, "limit": 1}}
uid = [x for x in call(B + ":runQuery", q) if x.get("document")][0]["document"]["name"].split("/")[-1]
q = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "where": {"fieldFilter": {"field": {"fieldPath": "u"}, "op": "EQUAL", "value": {"stringValue": uid}}}, "limit": 60}}
reps = []
for x in call(B + ":runQuery", q):
    d = x.get("document")
    if not d: continue
    g = {a: next(iter(b.values()), "") for a, b in d["fields"].items()}
    if g.get("tipo") == "compra": reps.append(g)
reps.sort(key=lambda g: str(g.get("t")))
for g in reps[-3:]:
    print("==", str(g.get("t"))[:19], g.get("txt"), g.get("info"))
    try:
        o = json.loads(str(g.get("obj", "")).replace("enviado ", "", 1)); sv = json.loads(str(g.get("on", "")).replace("servidor ", "", 1))
    except Exception as e:
        print("  (no se pudo leer)", str(g.get("obj"))[:300], str(g.get("on"))[:300]); continue
    for k in o:
        a, b = json.dumps(o[k], sort_keys=True), json.dumps(sv.get(k), sort_keys=True)
        if a != b: print("  ", k, "| servidor:", b[:220], "| enviado:", a[:220])
print("FINC")
