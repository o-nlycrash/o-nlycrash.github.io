# Regala un compañero (conejo, perico, buho, zorro, lobo) a un jugador directo en el servidor + aviso en el juego.
# Solo lo hace si el jugador lleva más de 10 min sin guardar (para no chocar con una partida abierta).
# Uso en Cloud Shell:  python3 tools/dar-compa.py APODO buho "mensaje" [--ya]
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"; nick, comp = sys.argv[1].lower(), sys.argv[2]
msg = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] != "--ya" else "¡Un regalo para ti!"
YA = "--ya" in sys.argv  # el dueño autorizó darlo aunque esté jugando
assert comp in ("conejo", "perico", "buho", "zorro", "lobo", "mariposa")
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def call(url, body=None, method="GET"):
    r = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H, method=method)
    return json.load(urllib.request.urlopen(r))
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": nick}}}, "limit": 1}}
r = [x for x in call(B + ":runQuery", q, "POST") if "document" in x]
if not r: print("no existe", nick); sys.exit(1)
d = r[0]["document"]; uid = d["name"].split("/")[-1]; F = d["fields"]
up = datetime.datetime.fromisoformat(F["updated"]["timestampValue"].replace("Z", "+00:00"))
idle = (datetime.datetime.now(datetime.timezone.utc) - up).total_seconds() / 60
cp = [v.get("stringValue") for v in F.get("cp", {}).get("arrayValue", {}).get("values", [])]
print(sys.argv[1], uid[:8], "· último guardado hace %.0f min" % idle, "· compañeros", cp)
if comp in cp: print("ya lo tiene"); sys.exit()
if idle < 10 and not YA: print("ESPERA: está jugando ahora, prueba más tarde"); sys.exit()
now = {"timestampValue": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")}
cp.append(comp)
call(B + "/players/" + uid + "?updateMask.fieldPaths=cp&updateMask.fieldPaths=updated",
     {"fields": {"cp": {"arrayValue": {"values": [{"stringValue": x} for x in cp]}}, "updated": now}}, "PATCH")
call(B + "/regalos", {"fields": {"to": {"stringValue": uid}, "cpn": {"stringValue": comp}, "m": {"stringValue": msg}, "t": now}}, "POST")
print("LISTO: le di", comp, "y le mandé el aviso")
