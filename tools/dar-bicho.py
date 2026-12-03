# Le da a un jugador un bicho (para pruebas o premios). Uso: python3 tools/dar-bicho.py @apodo especie [nivel] [brillante 0/1]
import json, subprocess, sys, urllib.request, random, string, datetime
P = "ciudad-onlycrash"; who, sp = sys.argv[1], sys.argv[2]; lv = int(sys.argv[3]) if len(sys.argv) > 3 else 1; sh = int(sys.argv[4]) if len(sys.argv) > 4 else 0
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
uid = who
if who.startswith("@"):
    q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": who[1:].lower()}}}, "limit": 1}}
    rr = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H)))
    uid = [x for x in rr if "document" in x][0]["document"]["name"].split("/")[-1]
U = B + "/players/" + uid
F = json.load(urllib.request.urlopen(urllib.request.Request(U, headers=H)))["fields"]
arr = F.get("bichos", {"arrayValue": {}})["arrayValue"].get("values", [])
bid = "".join(random.choice(string.ascii_lowercase + string.digits) for _ in range(6))
arr.append({"mapValue": {"fields": {"id": {"stringValue": bid}, "s": {"stringValue": sp}, "lv": {"integerValue": str(lv)}, "sh": {"integerValue": str(sh)}}}})
dex = F.get("dex", {"arrayValue": {}})["arrayValue"].get("values", [])
if not any(v.get("stringValue") == sp for v in dex): dex.append({"stringValue": sp})
now = {"timestampValue": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")}
body = {"fields": {"bichos": {"arrayValue": {"values": arr}}, "dex": {"arrayValue": {"values": dex}}, "updated": now}}
urllib.request.urlopen(urllib.request.Request(U + "?updateMask.fieldPaths=bichos&updateMask.fieldPaths=dex&updateMask.fieldPaths=updated", data=json.dumps(body).encode(), headers=H, method="PATCH"))
print("listo bicho", sp, bid, "->", uid)
