# Borra el contador del vigilante de una cuenta de prueba (el uid de prueba se reusa entre cuentas). Uso: python3 tools/vigil-reset.py @zzpruebaN
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"; who = sys.argv[1]
if not who.lower().startswith("@zzprueba"): sys.exit("solo para cuentas de prueba @zzprueba*")
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": who[1:].lower()}}}, "limit": 1}}
rr = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H)))
uid = [x for x in rr if "document" in x][0]["document"]["name"].split("/")[-1]
urllib.request.urlopen(urllib.request.Request(B + "/vigil/" + uid, headers=H, method="DELETE"))
print("LISTO vigil", uid[:8])
