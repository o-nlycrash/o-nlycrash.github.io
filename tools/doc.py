# Guarda la ficha completa de un jugador en JSON (para probarla en el simulador).  Uso: python3 tools/doc.py UID > ficha.json
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
T = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
d = json.load(urllib.request.urlopen(urllib.request.Request("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/players/%s" % (P, sys.argv[1]), headers={"Authorization": "Bearer " + T, "X-Goog-User-Project": P})))
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    if k == "doubleValue": return float(x)
    if k == "nullValue": return None
    return x
O = {a: plain(b) for a, b in d["fields"].items()}
print(json.dumps({k: O.get(k) for k in ("rpg", "pg", "buddy", "bichos", "job", "jx", "look", "owned", "cp", "cpo", "pet", "loot")})[:60000])
