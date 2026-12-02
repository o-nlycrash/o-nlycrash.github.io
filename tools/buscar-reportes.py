# Solo lectura: cuenta qué jugadores tienen reportes que contienen un texto. Uso: python3 tools/buscar-reportes.py "texto"
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
url = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P
body = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "orderBy": [{"field": {"fieldPath": "t"}, "direction": "DESCENDING"}], "limit": 3000}}
t = sys.argv[1].lower(); quien = {}
for r in json.load(urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode(), headers=H))):
    d = r.get("document")
    if not d: continue
    f = {a: next(iter(v.values()), "") for a, v in d["fields"].items()}
    if t in json.dumps(f, ensure_ascii=False).lower():
        k = "%s (%s)" % (f.get("n"), str(f.get("u"))[:6]); quien.setdefault(k, []).append(str(f.get("t"))[:16])
for k, v in quien.items(): print(k, len(v), "reportes, de", min(v), "a", max(v))
print("jugadores:", len(quien)); print("FINB")
