# Solo lectura: ¿el paso obligatorio de guardar cuenta corta a los nuevos?
# Cruza cada jugador (nivel, si ganó su primera mazmorra) con su tipo de cuenta (anónima / Google / correo).
import json, subprocess, urllib.request, collections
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
    if k in ("integerValue", "doubleValue"): return float(x)
    return x
acc = {}; tok = ""
while True:
    j = call("https://identitytoolkit.googleapis.com/v1/projects/%s/accounts:batchGet?maxResults=1000%s" % (P, "&nextPageToken=" + tok if tok else ""))
    for u in j.get("users", []):
        prov = [p.get("providerId") for p in u.get("providerUserInfo", [])]
        acc[u["localId"]] = "google" if "google.com" in prov else ("correo" if "password" in prov else "anonima")
    tok = j.get("nextPageToken")
    if not tok or not j.get("users"): break
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "limit": 5000}}
T = collections.defaultdict(collections.Counter)
for r in call(B + ":runQuery", q):
    d = r.get("document")
    if not d: continue
    uid = d["name"].split("/")[-1]; f = {k: plain(v) for k, v in d.get("fields", {}).items()}
    lv = int((f.get("rpg") or {}).get("lvl") or 1); st = f.get("st") or {}; pg = f.get("pg") or {}
    fw = bool((pg.get("x2") or {}).get("fw")); k = int(st.get("k") or 0)
    g = "nv1-2 sin pelear" if lv <= 2 and k == 0 else ("nv1-2 peleó" if lv <= 2 else ("nv3-4" if lv <= 4 else ("nv5-9" if lv <= 9 else "nv10+")))
    T[g][acc.get(uid, "sin-auth")] += 1
    if fw: T["ganó 1a mazmorra"][acc.get(uid, "sin-auth")] += 1
for g in ["nv1-2 sin pelear", "nv1-2 peleó", "nv3-4", "nv5-9", "nv10+", "ganó 1a mazmorra"]:
    print("%-18s %s" % (g, dict(T[g])))
print("cuentas de auth:", collections.Counter(acc.values()))
print("FINMURO")
# visitas (cuentas anónimas creadas al abrir la página) por día vs personajes creados
vis = collections.Counter(); tok = ""
while True:
    j = call("https://identitytoolkit.googleapis.com/v1/projects/%s/accounts:batchGet?maxResults=1000%s" % (P, "&nextPageToken=" + tok if tok else ""))
    for u in j.get("users", []):
        import datetime
        vis[datetime.datetime.utcfromtimestamp(int(u.get("createdAt", "0")) / 1000).strftime("%m-%d")] += 1
    tok = j.get("nextPageToken")
    if not tok or not j.get("users"): break
print("VISITAS POR DIA (UTC):", sorted(vis.items()))
print("FINVIS")
