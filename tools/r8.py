# regalo del creador a un jugador (monedas hasta 600, huevo raro, título Cazabugs) con mensaje
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"; uid = sys.argv[1]; c = int(sys.argv[2]); e = int(sys.argv[3]); tb = int(sys.argv[4]); m = sys.argv[5]
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
now = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%S.000Z")
f = {"to": {"stringValue": uid}, "m": {"stringValue": m}, "t": {"timestampValue": now}}
if c: f["c"] = {"integerValue": str(c)}
if e: f["e"] = {"integerValue": "1"}
if tb: f["tb"] = {"integerValue": "1"}
r = json.load(urllib.request.urlopen(urllib.request.Request("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/regalos" % P, data=json.dumps({"fields": f}).encode(), headers=H)))
print("REGALO OK", r["name"].split("/")[-1])
