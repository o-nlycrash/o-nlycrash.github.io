# Cartel de agradecimiento: marca como compradores reales SOLO a quienes pagaron con Stripe (colección payments, status "paid")
# y quita del cartel a quien no pagó (p. ej. los que solo recibieron un regalo del creador).
# Uso en Cloud Shell:  python3 tools/compradores.py         (solo muestra lo que haría)
#                      python3 tools/compradores.py --hacer (lo aplica)
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"
CREADOR = "BqVlkuZvBNOIuGkfzPxVlv9NnN03"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
HACER = "--hacer" in sys.argv
def call(url, body=None, method=None):
    r = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H, method=method)
    t = urllib.request.urlopen(r).read()
    return json.loads(t) if t else {}
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    return x
# 1) pagos reales
buy = {}
rows = call(B + ":runQuery", {"structuredQuery": {"from": [{"collectionId": "payments"}], "where": {"fieldFilter": {"field": {"fieldPath": "status"}, "op": "EQUAL", "value": {"stringValue": "paid"}}}, "limit": 5000}})
for r in rows:
    d = r.get("document")
    if not d: continue
    f = {k: plain(v) for k, v in d["fields"].items()}
    u = f.get("uid")
    if not u or u == CREADOR: continue
    b = buy.setdefault(u, {"n": 0, "c": 0, "nick": f.get("nick") or "?"})
    b["n"] += 1
    if int(f.get("coins") or 0) > 0: b["c"] += 1
now = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")
for u, b in buy.items():
    print("COMPRADOR REAL:", b["nick"], "| pagos:", b["n"], "| de monedas:", b["c"])
    if HACER:
        call(B + "/compradores/" + u, {"fields": {"n": {"integerValue": str(b["n"])}, "c": {"integerValue": str(b["c"])}, "t": {"timestampValue": now}}}, "PATCH")
# 2) cartel: fuera quien no pagó
g = call(B + "/gracias?pageSize=300").get("documents", [])
for d in g:
    u = d["name"].split("/")[-1]
    n = plain(d["fields"].get("n", {"stringValue": "?"}))
    if u in buy:
        print("SE QUEDA EN EL CARTEL:", n)
    else:
        print("SE QUITA DEL CARTEL (no pagó):", n)
        if HACER: call(B + "/gracias/" + u, method="DELETE")
print("HECHO ✅" if HACER else "(solo vista previa; para aplicarlo agrega --hacer)")
