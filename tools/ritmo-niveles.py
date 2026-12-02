# Solo lectura: nivel de los jugadores más altos vs. días desde que se crearon, y busca un apodo.
# Uso: python3 tools/ritmo-niveles.py [apodo-a-buscar]
import json, subprocess, sys, time, urllib.request, datetime
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def call(url, body=None):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H)))
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    return x
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "orderBy": [{"field": {"fieldPath": "rpg.lvl"}, "direction": "DESCENDING"}], "limit": 15}}
now = time.time()
print("TOP NIVELES (nivel, horas desde que se creó, niveles por día)")
for r in call(B + ":runQuery", q):
    d = r.get("document")
    if not d: continue
    f = {a: plain(b) for a, b in d["fields"].items()}
    c = datetime.datetime.fromisoformat(f["created"].replace("Z", "+00:00")).timestamp()
    h = (now - c) / 3600; lv = f.get("rpg", {}).get("lvl", 1)
    print("%-14s nv %3d  %6.1f h  %5.1f niv/día  k=%s b=%s" % (f.get("name"), lv, h, (lv - 1) / max(h / 24, 1), f.get("st", {}).get("k"), f.get("st", {}).get("b")))
if len(sys.argv) > 1:
    w = sys.argv[1].lower()
    q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "GREATER_THAN_OR_EQUAL", "value": {"stringValue": w}}}, "orderBy": [{"field": {"fieldPath": "nameLower"}}], "limit": 3}}
    for r in call(B + ":runQuery", q):
        d = r.get("document")
        if not d: continue
        f = {a: plain(b) for a, b in d["fields"].items()}
        print("BUSCADO", d["name"].split("/")[-1], {k: f.get(k) for k in ("name", "coins", "paid", "prem", "created", "updated", "pxp", "cearn", "cday")}, "rpg:", {k: f.get("rpg", {}).get(k) for k in ("lvl", "xp", "sp", "fue", "vel", "def", "vid", "weaps", "armrs")}, "st:", f.get("st"), "loot:", len(f.get("loot", {})), "owned:", f.get("owned"))
print("FINR")
