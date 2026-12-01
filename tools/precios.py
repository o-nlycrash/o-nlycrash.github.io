# Compara ciudad/precios (lo que usan las reglas para validar compras) con los precios del juego.
# Uso: python3 tools/precios.py          -> muestra lo que falta o está distinto
#      python3 tools/precios.py --fix    -> agrega lo que falta (nunca baja precios que ya están)
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
U = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/ciudad/precios" % P
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "integerValue": return int(x)
    if k == "doubleValue": return float(x)
    return x
cur = {a: plain(b) for a, b in json.load(urllib.request.urlopen(urllib.request.Request(U, headers=H)))["fields"].items()}
game = json.load(open("tools/precios-juego.json"))
falta = {}
for sec, m in game.items():
    have = cur.get(sec, {})
    for k, p in m.items():
        if k not in have:
            falta.setdefault(sec, {})[k] = int(p or 0)
            print("FALTA", sec, k, p)
        elif int(have[k]) < int(p or 0):
            print("MÁS BARATO EN SERVIDOR", sec, k, have[k], "<", p)
print("secciones en servidor:", {k: len(v) if isinstance(v, dict) else v for k, v in cur.items()})
if "--fix" in sys.argv and falta:
    fields, mask = {}, []
    for sec, m in falta.items():
        allm = dict(cur.get(sec, {})); allm.update(m)
        fields[sec] = {"mapValue": {"fields": {k: {"integerValue": str(int(v))} for k, v in allm.items()}}}
        mask.append(sec)
    q = "&".join("updateMask.fieldPaths=" + s for s in mask)
    req = urllib.request.Request(U + "?" + q, data=json.dumps({"fields": fields}).encode(), headers=H, method="PATCH")
    urllib.request.urlopen(req); print("LISTO: agregados", sum(len(v) for v in falta.values()))
