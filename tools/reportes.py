# Resume los reportes de errores de los jugadores (colección "reportes") agrupados por mensaje.
# Uso en Cloud Shell:  python3 tools/reportes.py [cuantos] > ~/rep.txt
import json, subprocess, sys, urllib.request, collections

P = "ciudad-onlycrash"
N = int(sys.argv[1]) if len(sys.argv) > 1 else 400
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
url = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P
body = {"structuredQuery": {
    "from": [{"collectionId": "reportes"}],
    "select": {"fields": [{"fieldPath": f} for f in ("tipo", "txt", "info", "n", "t", "on")]},
    "orderBy": [{"field": {"fieldPath": "t"}, "direction": "DESCENDING"}],
    "limit": N}}
req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={
    "Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P})
rows = json.load(urllib.request.urlopen(req))

def val(f, k):
    v = f.get(k, {})
    return next(iter(v.values()), "") if v else ""

G = collections.OrderedDict()
for r in rows:
    d = r.get("document")
    if not d:
        continue
    f = d["fields"]
    tipo, txt, info = val(f, "tipo"), str(val(f, "txt")), str(val(f, "info"))
    key = (tipo, txt[:140])
    g = G.setdefault(key, {"n": 0, "who": set(), "last": val(f, "t"), "info": info[:90]})
    g["n"] += 1
    g["who"].add(val(f, "n"))
print("TOTAL", len(rows), "reportes,", len(G), "distintos")
for (tipo, txt), g in sorted(G.items(), key=lambda x: -x[1]["n"]):
    print("[%dx %s %s] %s | %s | %s" % (g["n"], tipo, str(g["last"])[:16], txt.replace("\n", " "), ",".join(list(g["who"])[:4]), g["info"]))
