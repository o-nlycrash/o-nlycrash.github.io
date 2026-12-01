# Muestra el estado guardado de un jugador por apodo (sin datos privados).
# Uso en Cloud Shell:  python3 tools/jugador.py Apodo [Apodo2 ...]
import json, subprocess, sys, urllib.request

P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
url = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P

def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    if k == "doubleValue": return float(x)
    if k == "nullValue": return None
    return x

for name in sys.argv[1:]:
    body = {"structuredQuery": {"from": [{"collectionId": "players"}],
            "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": name.lower()}}}, "limit": 1}}
    req = urllib.request.Request(url, data=json.dumps(body).encode(), headers=H)
    r = json.load(urllib.request.urlopen(req))
    d = r[0].get("document") if r else None
    if not d:
        print(name, "NO EXISTE"); continue
    O = {a: plain(b) for a, b in d["fields"].items()}
    rpg = O.get("rpg") or {}
    pg = O.get("pg") or {}
    print("==", name, d["name"].split("/")[-1], "creado", O.get("created"), "guardado", O.get("updated"))
    print("  coins", O.get("coins"), "cday", O.get("cday"), "cearn", O.get("cearn"), "cov", O.get("cov"), "paid", O.get("paid"), "paidSeen", O.get("paidSeen"))
    print("  nivel", rpg.get("lvl"), "xp", rpg.get("xp"), "sp", rpg.get("sp"), "arma", rpg.get("weap"), "armas", rpg.get("weaps"), "armrs", rpg.get("armrs"))
    print("  owned", O.get("owned"), "furn", len(O.get("furn") or []), "bichos", len(O.get("bichos") or []), "loot", json.dumps(O.get("loot"))[:200])
    print("  pg keys", sorted(pg.keys()), "tut", pg.get("tut"), "sty", pg.get("sty"), "bz", str(pg.get("bz"))[:120])
    print("  otras keys", sorted(k for k in O.keys() if k not in ("pg", "rpg", "loot", "bichos", "furn", "owned")))
