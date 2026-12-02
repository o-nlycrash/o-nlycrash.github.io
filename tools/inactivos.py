# Casas de jugadores inactivos (sin entrar hace más de N días, 90 por defecto).
# Uso en Cloud Shell:
#   python3 tools/inactivos.py            -> solo muestra la lista (no cambia nada)
#   python3 tools/inactivos.py 90 --borrar -> libera sus terrenos en la ciudad
# Liberar el terreno NO borra al jugador ni sus muebles: si regresa, le toca un terreno nuevo
# y su casa (muebles, mascota) sigue igual porque se guarda con su cuenta.
import json, subprocess, sys, urllib.request, datetime

P = "ciudad-onlycrash"
DIAS = int(next((a for a in sys.argv[1:] if a.isdigit()), "90"))
BORRAR = "--borrar" in sys.argv
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
BASE = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P

def req(url, data=None, method=None):
    r = urllib.request.Request(url, data=json.dumps(data).encode() if data is not None else None, headers=H, method=method)
    with urllib.request.urlopen(r) as f:
        t = f.read()
        return json.loads(t) if t else {}

limite = (datetime.datetime.utcnow() - datetime.timedelta(days=DIAS)).strftime("%Y-%m-%dT%H:%M:%SZ")
q = {"structuredQuery": {"from": [{"collectionId": "players"}],
     "select": {"fields": [{"fieldPath": f} for f in ("name", "plot", "updated", "rpg.lvl")]},
     "where": {"fieldFilter": {"field": {"fieldPath": "updated"}, "op": "LESS_THAN", "value": {"timestampValue": limite}}},
     "limit": 2000}}
rows = req(BASE + ":runQuery", q)
lista = []
for r in rows:
    d = r.get("document")
    if not d:
        continue
    f = d["fields"]
    plot = f.get("plot", {}).get("stringValue", "")
    if not plot:
        continue
    uid = d["name"].split("/")[-1]
    lvl = f.get("rpg", {}).get("mapValue", {}).get("fields", {}).get("lvl", {}).get("integerValue", "?")
    lista.append((uid, f.get("name", {}).get("stringValue", "?"), plot, f.get("updated", {}).get("timestampValue", "")[:10], lvl))

print("Inactivos hace más de %d días con casa en la ciudad: %d" % (DIAS, len(lista)))
for uid, n, plot, up, lvl in lista:
    print("  %-14s nivel %-3s terreno %-10s última vez %s" % (n, lvl, plot, up))
if not BORRAR:
    print("\nNo se cambió nada. Para liberar estos terrenos: python3 tools/inactivos.py %d --borrar" % DIAS)
    sys.exit()
for uid, n, plot, up, lvl in lista:
    try:
        req(BASE + "/plots/" + plot, method="DELETE")
        req(BASE + "/plotOwners/" + uid, method="DELETE")
        req(BASE + "/players/" + uid + "?updateMask.fieldPaths=plot", {"fields": {"plot": {"stringValue": ""}}}, "PATCH")
        print("  liberado:", n, plot)
    except Exception as e:
        print("  ERROR con", n, e)
print("Listo.")
