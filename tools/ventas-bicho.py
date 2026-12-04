# Solo lectura: bichos que vendió un jugador al Comprador (colección comprasMon, k = venta-bicho) desde una fecha.
# Uso: python3 tools/ventas-bicho.py UID [desde=2026-12-04T00:00:00Z]
import json, subprocess, sys, urllib.request, collections
P = "ciudad-onlycrash"; uid = sys.argv[1]; desde = sys.argv[2] if len(sys.argv) > 2 else "2026-12-04T00:00:00Z"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
q = {"structuredQuery": {"from": [{"collectionId": "comprasMon"}], "where": {"fieldFilter": {"field": {"fieldPath": "u"}, "op": "EQUAL", "value": {"stringValue": uid}}}, "limit": 2000}}
rows = json.load(urllib.request.urlopen(urllib.request.Request("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P, data=json.dumps(q).encode(), headers=H)))
c = collections.Counter(); pagado = 0; n = 0
for r in rows:
    d = r.get("document")
    if not d: continue
    f = d["fields"]
    if f.get("k", {}).get("stringValue") != "venta-bicho": continue
    at = f.get("at", {}).get("timestampValue", "")
    if at < desde: continue
    c[f.get("s", {}).get("stringValue", "?")] += 1; n += 1
    pagado += -int(f.get("p", {}).get("integerValue", 0))
print("ventas:", n, "pagado:", pagado)
print(" ".join("%s:%d" % kv for kv in c.most_common()))
