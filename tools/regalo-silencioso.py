# Suma monedas a un jugador SIN mensaje, solo cuando no está jugando (si está en línea, su juego podría pisar el regalo).
# Uso: python3 tools/regalo-silencioso.py apodo 2200 [--esperar]   (con --esperar revisa cada minuto hasta 40 min)
import json, subprocess, sys, time, datetime, urllib.request
P = "ciudad-onlycrash"; who, add = sys.argv[1].lower(), int(sys.argv[2]); wait = "--esperar" in sys.argv
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def H(): return {"Authorization": "Bearer " + subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip(), "Content-Type": "application/json", "X-Goog-User-Project": P}
def call(u, body=None, m=None): return json.load(urllib.request.urlopen(urllib.request.Request(u, data=json.dumps(body).encode() if body is not None else None, headers=H(), method=m)))
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": who}}}, "limit": 1}}
uid = [x for x in call(B + ":runQuery", q) if "document" in x][0]["document"]["name"].split("/")[-1]
U = B + "/players/" + uid
for i in range(41 if wait else 1):
    F = call(U)["fields"]
    up = datetime.datetime.fromisoformat(F["updated"]["timestampValue"].replace("Z", "+00:00"))
    mins = (datetime.datetime.now(datetime.timezone.utc) - up).total_seconds() / 60
    if mins >= 8:
        c = int(F["coins"]["integerValue"]) + add
        now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")
        call(U + "?updateMask.fieldPaths=coins&updateMask.fieldPaths=updated", {"fields": {"coins": {"integerValue": str(c)}, "updated": {"timestampValue": now}}}, "PATCH")
        print("LISTO", who, "+%d monedas, ahora tiene %d (último guardado hace %.0f min)" % (add, c, mins)); break
    print("EN LINEA: guardó hace %.1f min" % mins + (", espero 1 min…" if wait else ", no le doy nada todavía"), flush=True)
    if wait and i < 40: time.sleep(60)
