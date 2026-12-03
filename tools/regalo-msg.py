# Manda un regalo con mensaje (y monedas opcionales) que aparece en el juego del jugador.
# Uso: python3 tools/regalo-msg.py APODO MONEDAS "mensaje"
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"; nick, c, msg = sys.argv[1].lower(), int(sys.argv[2]), sys.argv[3]
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": nick}}}, "limit": 1}}
r = [x for x in json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H))) if "document" in x]
uid = r[0]["document"]["name"].split("/")[-1]
now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")
f = {"to": {"stringValue": uid}, "m": {"stringValue": msg}, "c": {"integerValue": str(max(1, c))}, "t": {"timestampValue": now}}
urllib.request.urlopen(urllib.request.Request(B + "/regalos", data=json.dumps({"fields": f}).encode(), headers=H, method="POST"))
print("regalo enviado a", nick)
