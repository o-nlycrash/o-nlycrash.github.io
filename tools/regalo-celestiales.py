# Disculpa para quien compró las Herramientas celestiales a US$2.99 (la descripción vieja decía "de un golpe").
# Uso en Cloud Shell:  python3 tools/regalo-celestiales.py          -> solo muestra quién las compró
#                      python3 tools/regalo-celestiales.py --dar    -> les manda el regalo (600 monedas + huevo raro + mensaje)
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def call(url, body=None, method="GET"):
    r = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H, method=method)
    return json.load(urllib.request.urlopen(r))
q = {"structuredQuery": {"from": [{"collectionId": "payments"}], "where": {"fieldFilter": {"field": {"fieldPath": "pack"}, "op": "EQUAL", "value": {"stringValue": "tl_cel"}}}}}
rows = [r["document"]["fields"] for r in call(B + ":runQuery", q, "POST") if "document" in r]
buyers = {}
for f in rows:
    if f.get("status", {}).get("stringValue") != "paid": continue
    cents = int(f.get("cents", {}).get("integerValue", 0))
    if cents >= 599: continue
    buyers[f["uid"]["stringValue"]] = f.get("nick", {}).get("stringValue", "?")
for u, n in buyers.items():
    try:
        p = call(B + "/players/" + u)["fields"]; n = p.get("name", {}).get("stringValue", n)
        lv = p.get("rpg", {}).get("mapValue", {}).get("fields", {}).get("lvl", {}).get("integerValue", "?")
    except Exception: lv = "?"
    print("Compró a 2.99:", n, "· nivel", lv, "·", u)
if "--dar" in sys.argv:
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")
    msg = "Perdón: la descripción de las Herramientas celestiales decía que recolectan todo de un golpe y no era así. Las conservas sin límite de nivel y aquí va un regalo 💛"
    for u in buyers:
        call(B + "/regalos", {"fields": {"to": {"stringValue": u}, "m": {"stringValue": msg}, "c": {"integerValue": "600"}, "e": {"integerValue": "1"}, "t": {"timestampValue": now}}}, "POST")
        print("Regalo enviado a", buyers[u])
