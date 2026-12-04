# Solo lectura: arma casos de prueba con los últimos "Parte rechazada" (guardado2) de un jugador o de todos.
# Uso: python3 tools/caso-guardado2.py [apodo] > /tmp/g2.json ; python3 tools/probar-casos.py /tmp/g2.json
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"; quien = sys.argv[1].lower() if len(sys.argv) > 1 else ""
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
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
q = {"structuredQuery": {"from": [{"collectionId": "reportes"}],
     "where": {"fieldFilter": {"field": {"fieldPath": "tipo"}, "op": "EQUAL", "value": {"stringValue": "guardado2"}}}, "limit": 3000}}
rows = []
for r in json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H))):
    d = r.get("document")
    if not d: continue
    f = {a: plain(b) for a, b in d["fields"].items()}
    if quien and str(f.get("n", "")).lower() != quien: continue
    if not str(f.get("obj", "")).startswith("enviado "): continue
    rows.append(f)
rows.sort(key=lambda f: f["t"]["__ts"] if isinstance(f.get("t"), dict) else 0)
out, vistos = [], set()
for f in reversed(rows):
    if f["u"] in vistos: continue
    vistos.add(f["u"])
    try:
        sent = json.loads(str(f["obj"])[8:]); srv = json.loads(str(f["on"])[9:])
    except Exception: continue
    if str(f.get("n", "")).lower().startswith("zzprueba"): continue
    try: doc = json.load(urllib.request.urlopen(urllib.request.Request(B + "/players/" + f["u"], headers=H)))
    except Exception: continue
    o = {a: plain(b) for a, b in doc["fields"].items()}
    for k, v in srv.items():
        if v != "ts": o[k] = v
    sent["updated"] = {"__ts": o["updated"]["__ts"] + 60000}
    out.append({"o": o, "d": sent, "uid": f["u"], "name": "%s %s" % (f.get("n"), str(f.get("txt"))[:40])})
    if len(out) >= 8: break
print(json.dumps(out))
