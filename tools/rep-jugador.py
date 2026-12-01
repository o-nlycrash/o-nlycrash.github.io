# Reportes de un jugador (por apodo o uid).  Uso: python3 tools/rep-jugador.py Apodo [cuantos]
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
url = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P
q = sys.argv[1]; N = int(sys.argv[2]) if len(sys.argv) > 2 else 15
body = {"structuredQuery": {"from": [{"collectionId": "reportes"}],
        "orderBy": [{"field": {"fieldPath": "t"}, "direction": "DESCENDING"}], "limit": 800}}
req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P})
k = 0
for r in json.load(urllib.request.urlopen(req)):
    d = r.get("document")
    if not d: continue
    f = {a: next(iter(v.values()), "") for a, v in d["fields"].items()}
    if q.lower() not in (str(f.get("n", "")).lower() + " " + str(f.get("u", ""))).lower(): continue
    k += 1
    if k > N: break
    print("--", f.get("t"), f.get("tipo"), "|", str(f.get("txt"))[:200])
    print("   info:", str(f.get("info"))[:250])
    if f.get("obj"): print("   enviado:", str(f.get("obj"))[:700])
    if f.get("on"): print("   servidor:", str(f.get("on"))[:400])
