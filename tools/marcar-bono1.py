# Marca con "bono1" a quien ya compró monedas antes (así no le sale el x2 de "primera compra").
# Uso en Cloud Shell: python3 tools/marcar-bono1.py        (solo muestra)   |   python3 tools/marcar-bono1.py si   (lo hace)
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"; HACER = len(sys.argv) > 1 and sys.argv[1] == "si"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
q = {"structuredQuery": {"from": [{"collectionId": "payments"}], "where": {"fieldFilter": {"field": {"fieldPath": "status"}, "op": "EQUAL", "value": {"stringValue": "paid"}}}, "limit": 5000}}
uids = {}
for r in json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H))):
    d = r.get("document")
    if not d: continue
    f = d["fields"]; c = int(f.get("coins", {}).get("integerValue", 0) or 0)
    if c > 0: uids[f["uid"]["stringValue"]] = f.get("nick", {}).get("stringValue", "?")
print("ya compraron monedas:", len(uids), list(uids.values()))
if HACER:
    for u in uids:
        body = {"writes": [{"transform": {"document": "projects/%s/databases/(default)/documents/players/%s" % (P, u),
                 "fieldTransforms": [{"fieldPath": "prem", "appendMissingElements": {"values": [{"stringValue": "bono1"}]}}]}}]}
        urllib.request.urlopen(urllib.request.Request(B + ":commit", data=json.dumps(body).encode(), headers=H)).read()
    print("marcados ✅")
print("FINB1")
