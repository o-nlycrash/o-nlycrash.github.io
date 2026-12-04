# Devuelve a un jugador los bichos que vendió al Comprador desde una fecha (un solo regalo con todos).
# Uso: python3 tools/devolver-bichos.py UID [desde=2026-12-04T00:00:00Z]
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"; uid = sys.argv[1]; desde = sys.argv[2] if len(sys.argv) > 2 else "2026-12-04T00:00:00Z"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
q = {"structuredQuery": {"from": [{"collectionId": "comprasMon"}], "where": {"fieldFilter": {"field": {"fieldPath": "u"}, "op": "EQUAL", "value": {"stringValue": uid}}}, "limit": 2000}}
rows = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H)))
bl = []
for r in rows:
    d = r.get("document")
    if not d: continue
    f = d["fields"]
    if f.get("k", {}).get("stringValue") != "venta-bicho": continue
    if f.get("at", {}).get("timestampValue", "") < desde: continue
    bl.append({"mapValue": {"fields": {"s": {"stringValue": f["s"]["stringValue"]}, "lv": {"integerValue": "10"}}}})
print("bichos a devolver:", len(bl))
if not bl: sys.exit()
now = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%S.000Z")
body = {"fields": {"to": {"stringValue": uid}, "m": {"stringValue": "Te devolvemos los bichos que vendiste cuando ya tenías el tope lleno (no te pagó nada, fue un error nuestro). ¡Perdón! 💛"}, "bl": {"arrayValue": {"values": bl}}, "t": {"timestampValue": now}}}
r = json.load(urllib.request.urlopen(urllib.request.Request(B + "/regalos", data=json.dumps(body).encode(), headers=H)))
print("REGALO OK", r["name"].split("/")[-1])
