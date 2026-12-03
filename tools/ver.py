# Muestra nivel, xp, armas, armaduras y banderas de una cuenta de prueba. Uso: python3 tools/ver.py @zzpruebaN
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"; who = sys.argv[1]
if not who.lower().startswith("@zzprueba"): sys.exit("solo para cuentas de prueba @zzprueba*")
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": who[1:].lower()}}}, "limit": 1}}
rr = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H)))
d = [x for x in rr if "document" in x][0]["document"]
def v(x):
    if not isinstance(x, dict): return x
    for k in ("integerValue","doubleValue","stringValue","booleanValue","timestampValue"):
        if k in x: return x[k]
    if "mapValue" in x: return {a: v(b) for a, b in x["mapValue"].get("fields", {}).items()}
    if "arrayValue" in x: return [v(b) for b in x["arrayValue"].get("values", [])]
    return None
F = {a: v(b) for a, b in d["fields"].items()}
r = F.get("rpg") or {}
print("updated", F.get("updated"))
print("lvl", r.get("lvl"), "xp", r.get("xp"), "weap", r.get("weap"), "weaps", r.get("weaps"), "armr", r.get("armr"), "armrs", r.get("armrs"))
pg = F.get("pg") or {}
print("tut", pg.get("tut"), "x2", pg.get("x2"), "x3", pg.get("x3"))
print("keys", sorted(F.keys()))
uid = d["name"].split("/")[-1]
try:
    vg = json.load(urllib.request.urlopen(urllib.request.Request(B + "/vigil/" + uid, headers=H)))
    print("vigil", {a: v(b) for a, b in vg.get("fields", {}).items()})
except Exception as e: print("vigil: nada", e)
