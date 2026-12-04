# devuelve el título Cazabugs (se perdió cuando no se guardaba su progreso): manda un regalo solo con el título
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"; uid = sys.argv[1]
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
now = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%S.000Z")
body = {"fields": {"to": {"stringValue": uid}, "m": {"stringValue": "Te devolvemos tu título 🐞 Cazabugs (se perdió por un error del guardado, ya arreglado). ¡Gracias por ayudar!"}, "tb": {"integerValue": "1"}, "t": {"timestampValue": now}}}
r = json.load(urllib.request.urlopen(urllib.request.Request("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/regalos" % P, data=json.dumps(body).encode(), headers=H)))
print("REGALO OK", r["name"].split("/")[-1])
