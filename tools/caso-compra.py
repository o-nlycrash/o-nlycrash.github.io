# Arma un caso de prueba con la última compra rechazada de un jugador (para probar las reglas con sus datos reales).
# Uso: python3 tools/caso-compra.py UID > tools/casos/rep.json ; luego python3 tools/probar-casos.py tools/casos/rep.json
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"; uid = sys.argv[1]
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    if k == "doubleValue": return float(x)
    if k == "nullValue": return None
    if k == "timestampValue":
        t = datetime.datetime.fromisoformat(x.replace("Z", "+00:00")); return {"__ts": int(t.timestamp() * 1000)}
    return x
doc = json.load(urllib.request.urlopen(urllib.request.Request("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/players/%s" % (P, uid), headers=H)))
o = {a: plain(b) for a, b in doc["fields"].items()}
url = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P
body = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "orderBy": [{"field": {"fieldPath": "t"}, "direction": "DESCENDING"}], "limit": 400}}
for r in json.load(urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode(), headers=H))):
    d = r.get("document")
    if not d: continue
    f = {a: plain(b) for a, b in d["fields"].items()}
    if f.get("u") != uid or f.get("tipo") != "compra": continue
    sent = json.loads(str(f["obj"]).replace("enviado ", "", 1)); srv = json.loads(str(f["on"]).replace("servidor ", "", 1))
    if srv.get("coins", 0) <= sent.get("coins", 0): continue
    for k, v in srv.items():
        if v != "ts": o[k] = v
    t = o["updated"]["__ts"] + 60000
    sent["updated"] = {"__ts": t}
    print(json.dumps([{"o": o, "d": sent, "uid": uid, "name": "rep"}]))
    break
