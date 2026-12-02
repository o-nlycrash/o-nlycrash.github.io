# Solo lectura: muestra en qué va un jugador en la historia. Uso en Cloud Shell: python3 tools/jugador.py matt
import json, subprocess, sys, urllib.request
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
q = sys.argv[1].lower()
rows = call(B + ":runQuery", {"structuredQuery": {"from": [{"collectionId": "players"}], "select": {"fields": [{"fieldPath": "name"}, {"fieldPath": "nameLower"}]}, "limit": 2000}})
for r in rows:
    d = r.get("document")
    if not d: continue
    n = plain(d["fields"].get("nameLower", {"stringValue": ""}))
    if q in n:
        f = {k: plain(v) for k, v in call(B + "/players/" + d["name"].split("/")[-1])["fields"].items()}
        pg = f.get("pg", {})
        for k in ("sty", "sq"):
            v = pg.get(k)
            if isinstance(v, str):
                try: v = json.loads(v)
                except Exception: pass
            print(n, k, json.dumps(v, ensure_ascii=False)[:600])
        rpg = f.get("rpg", {})
        if isinstance(rpg, str):
            try: rpg = json.loads(rpg)
            except Exception: pass
        print(n, "lvl", (rpg or {}).get("lvl") if isinstance(rpg, dict) else "?")
        if isinstance(rpg, dict): print(n, "eq", json.dumps({k: rpg.get(k) for k in ("weap","armr","hd","bt","sh","fue","vel","def","vid","eq","rg","rings")}, ensure_ascii=False)[:400])
        print(n, "coins", {k: f.get(k) for k in ("coins","cday","cearn","crew","cov","paid","paidSeen","pts")})
        up = pg.get("up")
        print(n, "up", json.dumps(up, ensure_ascii=False)[:200], "rz", pg.get("rz"))
        x3 = pg.get("x3")
        if isinstance(x3, str):
            try: x3 = json.loads(x3)
            except Exception: pass
        print(n, "x3", json.dumps({k: v for k, v in (x3 or {}).items() if k.startswith("b_") or k in ("ck", "fs")}, ensure_ascii=False)[:300])
