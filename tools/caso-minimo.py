# Arma casos de prueba de compras "mínimas" (como las manda el juego desde la v174: solo monedas + lo comprado)
# con los datos reales de un jugador: 1 red maestra, 15 súper redes, y un compañero si le falta alguno.
# Uso: python3 tools/caso-minimo.py APODO > /tmp/minimo.json ; python3 tools/probar-casos.py /tmp/minimo.json /tmp/rama.rules
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"; nick = sys.argv[1].lower()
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
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": nick}}}, "limit": 1}}
r = [x for x in json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H))) if "document" in x][0]
uid = r["document"]["name"].split("/")[-1]; o = {a: plain(b) for a, b in r["document"]["fields"].items()}
t = {"__ts": o["updated"]["__ts"] + 60000}
rd = dict(o.get("rd", {}))
cases = []
if o["coins"] >= 900:
    m = dict(rd); m["m"] = m.get("m", 0) + 1
    cases.append({"o": o, "d": {"coins": o["coins"] - 900, "rd": m, "updated": t}, "uid": uid, "name": "maestra"})
if o["coins"] >= 330:
    s = dict(rd); s["s"] = s.get("s", 0) + 15
    cases.append({"o": o, "d": {"coins": o["coins"] - 330, "rd": s, "updated": t}, "uid": uid, "name": "super15"})
    cases.append({"o": o, "d": {"coins": o["coins"] - 100, "rd": s, "updated": t}, "uid": uid, "name": "TRAMPA_barata"})
P_C = {"conejo": 8000, "perico": 12000, "buho": 15000, "zorro": 20000, "lobo": 45000}
cp = o.get("cp", [])
for c, pr in P_C.items():
    if c not in cp and o["coins"] >= pr:
        cases.append({"o": o, "d": {"coins": o["coins"] - pr, "cp": cp + [c], "cpo": c, "updated": t}, "uid": uid, "name": "comp_" + c}); break
print(json.dumps(cases))
