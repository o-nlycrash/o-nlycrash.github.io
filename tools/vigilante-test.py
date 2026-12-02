# Prueba en vivo del vigilante con un jugador FALSO (zz_vigil_test) que se borra al final.
# Uso en Cloud Shell:  python3 tools/vigilante-test.py
import json, subprocess, time, urllib.request, datetime

P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
U = "zz_vigil_test"

def call(url, body=None, method=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H, method=method)
    try:
        r = urllib.request.urlopen(req).read()
        return json.loads(r) if r else {}
    except urllib.error.HTTPError as e:
        return {"error": e.code, "msg": e.read().decode()[:300]}

def val(x):
    if isinstance(x, bool): return {"booleanValue": x}
    if isinstance(x, int): return {"integerValue": str(x)}
    if isinstance(x, str): return {"stringValue": x}
    if isinstance(x, dict): return {"mapValue": {"fields": {k: val(v) for k, v in x.items()}}}
    if isinstance(x, list): return {"arrayValue": {"values": [val(v) for v in x]}}
    raise Exception(x)

def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    return x

def put(d):
    f = {k: val(v) for k, v in d.items()}
    f["updated"] = {"timestampValue": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")}
    return call(B + "/players/" + U, {"fields": f}, "PATCH")

def get():
    d = call(B + "/players/" + U)
    return {k: plain(v) for k, v in d.get("fields", {}).items()}

rpg = {"lvl": 50, "xp": 0, "sp": 0, "fue": 147, "vel": 0, "def": 0, "vid": 0, "weap": "escoba", "armr": "ropa", "weaps": ["escoba"], "armrs": ["ropa"]}
base = {"name": "zz_prueba", "rpg": rpg, "pxp": 1000, "st": {"k": 100, "b": 5}, "loot": {"moco": 5}, "coins": 0}
ok = True
print("1) crear jugador falso:", "error" not in put(base)); time.sleep(4)
# legal: sube 1 nivel, +40 monstruos, +900 pase
leg = json.loads(json.dumps(base)); leg["rpg"]["lvl"] = 51; leg["rpg"]["sp"] = 3; leg["st"]["k"] = 140; leg["pxp"] = 1900
put(leg); time.sleep(15); g = get()
r = g["rpg"]["lvl"] == 51 and g["st"]["k"] == 140 and g["pxp"] == 1900
print("2) jugada legal se queda:", r, g["rpg"]["lvl"], g["st"]["k"], g["pxp"]); ok &= r
time.sleep(4)
# trampa: nivel 90, pase +60000, 99999 monstruos
bad = json.loads(json.dumps(leg)); bad["rpg"]["lvl"] = 90; bad["rpg"]["sp"] = 120; bad["st"]["k"] = 99999; bad["pxp"] = 61900
put(bad); time.sleep(15); g = get()
r = g["rpg"]["lvl"] == 51 and g["st"]["k"] == 140 and g["pxp"] == 1900
print("3) trampa regresada:", r, g["rpg"]["lvl"], g["st"]["k"], g["pxp"]); ok &= r
# reporte creado
q = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "where": {"fieldFilter": {"field": {"fieldPath": "u"}, "op": "EQUAL", "value": {"stringValue": U}}}}}
reps = [x["document"] for x in call(B + ":runQuery", q) if "document" in x]
print("4) reporte para el creador:", len(reps) > 0, [plain(x["fields"]["txt"]) for x in reps][:1]); ok &= len(reps) > 0
# limpiar
for x in reps: call("https://firestore.googleapis.com/v1/" + x["name"], method="DELETE")
call(B + "/players/" + U, method="DELETE"); call(B + "/vigil/" + U, method="DELETE")
print("5) limpieza hecha")
print("RESULTADO VIGILANTE", "OK" if ok else "REVISAR")
