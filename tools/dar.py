# Le da a un jugador un arma/armadura/poder (o suma monedas) directo en el servidor.
# Uso: python3 tools/dar.py @apodo paid 2200 (monedas de regalo, sin tope)  |  python3 tools/dar.py UID weaps c_varitamatista   |   python3 tools/dar.py UID armrs c_obsidiana   |   python3 tools/dar.py UID coins 500
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"; uid, fld, val = sys.argv[1], sys.argv[2], sys.argv[3]
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
if uid.startswith("@"):  # también acepta @apodo
    q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": uid[1:].lower()}}}, "limit": 1}}
    rr = json.load(urllib.request.urlopen(urllib.request.Request("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P, data=json.dumps(q).encode(), headers=H)))
    uid = [x for x in rr if "document" in x][0]["document"]["name"].split("/")[-1]
U = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/players/%s" % (P, uid)
doc = json.load(urllib.request.urlopen(urllib.request.Request(U, headers=H)))
F = doc["fields"]
now = {"timestampValue": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")}
if fld == "loot":  # materiales: python3 tools/dar.py @apodo loot roble=20,resina=10
    L = F.get("loot", {"mapValue": {"fields": {}}})["mapValue"].setdefault("fields", {})
    for kv in val.split(","):
        k, n = kv.split("="); L[k] = {"integerValue": str(int(L.get(k, {}).get("integerValue", 0)) + int(n))}
    fields = {"loot": {"mapValue": {"fields": L}}, "updated": now}; mask = ["loot", "updated"]
elif fld == "paid":  # monedas que el juego cobra solo (como las compradas, no cuentan para el tope): python3 tools/dar.py @apodo paid 2200
    c = int(F.get("paid", {}).get("integerValue", 0)) + int(val); fields = {"paid": {"integerValue": str(c)}}; mask = ["paid"]
elif fld == "coins":
    c = int(F["coins"]["integerValue"]) + int(val); fields = {"coins": {"integerValue": str(c)}, "updated": now}; mask = ["coins", "updated"]
else:
    rpg = F["rpg"]["mapValue"]["fields"]; arr = rpg.setdefault(fld, {"arrayValue": {"values": []}})["arrayValue"].setdefault("values", [])
    if any(v.get("stringValue") == val for v in arr): print("ya lo tiene"); sys.exit()
    arr.append({"stringValue": val}); fields = {"rpg": F["rpg"], "updated": now}; mask = ["rpg", "updated"]
q = "&".join("updateMask.fieldPaths=" + m for m in mask)
urllib.request.urlopen(urllib.request.Request(U + "?" + q, data=json.dumps({"fields": fields}).encode(), headers=H, method="PATCH"))
print("listo:", fld, val)
