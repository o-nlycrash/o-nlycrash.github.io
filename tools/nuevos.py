# Solo lectura: cómo les va a los jugadores de nivel bajo (<=4) en su primera mazmorra.
# Cuenta muertes (st.d), monstruos (st.k), jefes (st.b) y si ya vencieron las Cloacas (pg.bz).
import json, subprocess, urllib.request, collections
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k in ("integerValue", "doubleValue"): return float(x)
    return x
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "rpg.lvl"}, "op": "LESS_THAN_OR_EQUAL", "value": {"integerValue": 4}}}, "limit": 3000}}
rows = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H)))
G = collections.defaultdict(lambda: collections.Counter())
for r in rows:
    d = r.get("document")
    if not d: continue
    f = {k: plain(v) for k, v in d.get("fields", {}).items()}
    l = int((f.get("rpg") or {}).get("lvl") or 0); st = f.get("st") or {}; pg = f.get("pg") or {}
    k, de, b = int(st.get("k") or 0), int(st.get("d") or 0), int(st.get("b") or 0)
    bz = pg.get("bz") or []; cl = ("cloaca" in bz) if isinstance(bz, list) else ("cloaca" in json.dumps(bz))
    g = G[l]; g["n"] += 1; g["peleo"] += k > 0; g["murio"] += de > 0; g["murio2+"] += de >= 2; g["jefe"] += b > 0; g["cloaca"] += cl
for l in sorted(G): print("nivel", l, dict(G[l]))
print("FINN")
