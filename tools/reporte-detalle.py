# Muestra el detalle (pila del error) de los reportes cuyo texto contiene algo.
# Uso en Cloud Shell:  python3 tools/reporte-detalle.py "congeló"
import json, subprocess, sys, urllib.request

P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
url = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P
body = {"structuredQuery": {"from": [{"collectionId": "reportes"}],
        "select": {"fields": [{"fieldPath": f} for f in ("tipo", "txt", "info", "n", "t", "obj")]},
        "orderBy": [{"field": {"fieldPath": "t"}, "direction": "DESCENDING"}], "limit": 600}}
req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={
    "Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P})
rows = json.load(urllib.request.urlopen(req))
q = sys.argv[1].lower()
n = 0
for r in rows:
    d = r.get("document")
    if not d: continue
    f = {k: next(iter(v.values()), "") for k, v in d["fields"].items()}
    if q not in str(f.get("txt", "")).lower(): continue
    n += 1
    if n > int(sys.argv[2] if len(sys.argv) > 2 else 4): break
    print("==", f.get("n"), f.get("t"), f.get("txt"))
    print("  ", str(f.get("info"))[:200])
    print("  ", str(f.get("obj"))[:900].replace("https://o-nlycrash.github.io/game.js", ""))
