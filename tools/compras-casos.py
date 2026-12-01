# Arma casos de prueba con las compras rechazadas que reportaron los jugadores (lo que mandó el juego vs. lo del servidor).
# Uso en Cloud Shell:  python3 tools/compras-casos.py > /tmp/compras.json && python3 tools/probar-casos.py /tmp/compras.json
import json, subprocess, sys, urllib.request

P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P

def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H)
    return json.load(urllib.request.urlopen(req))

def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    if k == "doubleValue": return float(x)
    if k == "nullValue": return None
    if k == "timestampValue": return {"__iso": x}
    return x

rows = call(B + ":runQuery", {"structuredQuery": {"from": [{"collectionId": "reportes"}],
    "where": {"fieldFilter": {"field": {"fieldPath": "tipo"}, "op": "EQUAL", "value": {"stringValue": "compra"}}}, "limit": 60}})
out = []
import datetime
def ms(iso):
    return int(datetime.datetime.fromisoformat(iso.replace("Z", "+00:00")).timestamp() * 1000)
for r in rows:
    d = r.get("document")
    if not d: continue
    f = {a: plain(b) for a, b in d["fields"].items()}
    sent, srv = f.get("obj", ""), f.get("on", "")
    if not sent.startswith("enviado ") or not srv.startswith("servidor "): continue
    try:
        S = json.loads(sent[8:]); V = json.loads(srv[9:])
    except Exception as e:
        print("no se pudo leer", f.get("n"), e, file=sys.stderr); continue
    uid = f.get("u")
    try:
        pd = call(B + "/players/" + uid)
        O = {a: plain(b) for a, b in pd["fields"].items()}
    except Exception as e:
        print("sin jugador", uid, e, file=sys.stderr); continue
    for k, v in V.items(): O[k] = v
    t = ms(f["t"]["__iso"]) if isinstance(f.get("t"), dict) else 0
    def fix(x):
        if isinstance(x, dict):
            if "__iso" in x: return {"__ts": ms(x["__iso"])}
            return {k: fix(v) for k, v in x.items()}
        if isinstance(x, list): return [fix(v) for v in x]
        return x
    O = fix(O); O["updated"] = {"__ts": t - 60000}
    S.pop("updated", None); S["updated"] = {"__ts": t}
    out.append({"o": O, "d": S, "uid": uid, "name": "%s %s" % (f.get("n"), f.get("txt", "")[:40])})
print(json.dumps(out))
print(len(out), "casos", file=sys.stderr)
