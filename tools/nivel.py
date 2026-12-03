# Pone el nivel de una cuenta (para cuentas de prueba zzprueba*). Uso: python3 tools/nivel.py @apodo NIVEL
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"; who, lv = sys.argv[1], int(sys.argv[2])
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
if not who.lower().startswith("@zzprueba"): sys.exit("solo para cuentas de prueba @zzprueba*")
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": who[1:].lower()}}}, "limit": 1}}
rr = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H)))
uid = [x for x in rr if "document" in x][0]["document"]["name"].split("/")[-1]
U = B + "/players/" + uid
F = json.load(urllib.request.urlopen(urllib.request.Request(U, headers=H)))["fields"]
F["rpg"]["mapValue"]["fields"]["lvl"] = {"integerValue": str(lv)}
urllib.request.urlopen(urllib.request.Request(U + "?updateMask.fieldPaths=rpg", data=json.dumps({"fields": {"rpg": F["rpg"]}}).encode(), headers=H, method="PATCH"))
print("listo nivel", lv, uid)
