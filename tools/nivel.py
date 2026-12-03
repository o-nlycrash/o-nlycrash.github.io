# Pone el nivel de una cuenta (para cuentas de prueba zzprueba*). Uso: python3 tools/nivel.py @apodo NIVEL
import json, subprocess, sys, urllib.request, datetime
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
now = {"timestampValue": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")}
# también "updated": si no, el juego cree que lo guardado en el celular es más nuevo y regresa el nivel
urllib.request.urlopen(urllib.request.Request(U + "?updateMask.fieldPaths=rpg&updateMask.fieldPaths=updated", data=json.dumps({"fields": {"rpg": F["rpg"], "updated": now}}).encode(), headers=H, method="PATCH"))
print("listo nivel", lv, uid)
