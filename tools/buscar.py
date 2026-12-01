# Busca jugadores cuyo apodo contiene un texto.  Uso: python3 tools/buscar.py ney
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
url = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P
body = {"structuredQuery": {"from": [{"collectionId": "players"}], "select": {"fields": [{"fieldPath": "name"}, {"fieldPath": "coins"}, {"fieldPath": "updated"}]}, "limit": 2000}}
req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P})
q = sys.argv[1].lower()
for r in json.load(urllib.request.urlopen(req)):
    d = r.get("document")
    if not d: continue
    f = d["fields"]; n = f.get("name", {}).get("stringValue", "")
    if q in n.lower():
        print(n, d["name"].split("/")[-1], "coins", f.get("coins", {}).get("integerValue"), "upd", f.get("updated", {}).get("timestampValue"))
