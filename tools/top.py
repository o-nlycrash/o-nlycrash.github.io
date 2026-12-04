# uids de los jugadores más grandes (por nivel), para probar reglas con cuentas reales
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"; N = int(sys.argv[1]) if len(sys.argv) > 1 else 12
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "orderBy": [{"field": {"fieldPath": "rpg.lvl"}, "direction": "DESCENDING"}], "limit": N}}
for x in json.load(urllib.request.urlopen(urllib.request.Request("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P, data=json.dumps(q).encode(), headers=H))):
    d = x.get("document")
    if d: print(d["name"].split("/")[-1], d["fields"].get("name", {}).get("stringValue", "?"))
