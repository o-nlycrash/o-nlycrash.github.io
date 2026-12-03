# Da una mascota vieja a una cuenta de prueba (para probar v186). Uso: python3 tools/darpet.py @zzpruebaN
import json, subprocess, sys, urllib.request, datetime, time
P = "ciudad-onlycrash"; who = sys.argv[1]
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
if not who.lower().startswith("@zzprueba"): sys.exit("solo para cuentas de prueba @zzprueba*")
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": who[1:].lower()}}}, "limit": 1}}
rr = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H)))
uid = [x for x in rr if "document" in x][0]["document"]["name"].split("/")[-1]
U = B + "/players/" + uid
old = str(int(time.time()*1000) - 2*86400*1000)  # con hambre de 2 días, para ver que ya no se va
pet = {"mapValue": {"fields": {"kind": {"stringValue": "perro"}, "name": {"stringValue": "Firulais"}, "fed": {"integerValue": old}, "bath": {"integerValue": old}, "sleep": {"integerValue": old}, "play": {"integerValue": old}, "acc": {"stringValue": "mono"}, "out": {"booleanValue": False}}}}
pacc = {"arrayValue": {"values": [{"stringValue": "mono"}]}}
now = {"timestampValue": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")}
urllib.request.urlopen(urllib.request.Request(U + "?updateMask.fieldPaths=pet&updateMask.fieldPaths=pacc&updateMask.fieldPaths=updated", data=json.dumps({"fields": {"pet": pet, "pacc": pacc, "updated": now}}).encode(), headers=H, method="PATCH"))
print("listo mascota", uid)
