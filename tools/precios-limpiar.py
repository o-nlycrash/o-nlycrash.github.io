# Quita del servidor (ciudad/precios) los precios que NO deben existir porque esas cosas no se compran con monedas:
# equipo de jefes (g_*), cosas del pase (ps_*), de la expansión (n_*) y cualquier precio 0.
# Uso: python3 tools/precios-limpiar.py          -> muestra qué quitaría
#      python3 tools/precios-limpiar.py --fix    -> los quita
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
U = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/ciudad/precios" % P
doc = json.load(urllib.request.urlopen(urllib.request.Request(U, headers=H)))["fields"]
quitar = []
for sec in ("w", "a"):
    m = doc.get(sec, {}).get("mapValue", {}).get("fields", {})
    for k, v in m.items():
        val = int(next(iter(v.values())))
        if k.startswith(("g_", "ps_", "n_")) or val <= 0:
            quitar.append(sec + "." + k)
print("Quitar:", quitar)
if "--fix" in sys.argv and quitar:
    q = "&".join("updateMask.fieldPaths=" + urllib.request.quote("%s.`%s`" % tuple(f.split(".", 1))) for f in quitar)
    urllib.request.urlopen(urllib.request.Request(U + "?" + q, data=json.dumps({"fields": {}}).encode(), headers=H, method="PATCH"))
    print("Listo: quitados", len(quitar))
