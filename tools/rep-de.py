# Solo lectura: lista los reportes de guardado de un apodo (id, tipo, texto) para probarlos con rtest.py rep:ID
# Uso: python3 tools/rep-de.py zzprueba31
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"; who = sys.argv[1].lower()
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
url = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P
body = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "select": {"fields": [{"fieldPath": f} for f in ("tipo", "txt", "info", "n", "t")]},
        "orderBy": [{"field": {"fieldPath": "t"}, "direction": "DESCENDING"}], "limit": 300}}
for r in json.load(urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode(), headers=H))):
    d = r.get("document")
    if not d: continue
    f = {k: list(v.values())[0] for k, v in d["fields"].items()}
    if str(f.get("n", "")).lower() != who: continue
    print(d["name"].split("/")[-1], f.get("t", "")[11:19], f.get("tipo"), "|", str(f.get("txt"))[:110], "|", str(f.get("info"))[:80])
