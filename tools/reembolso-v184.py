# v184: devuelve lo pagado por cosas que se quitaron (mascota + accesorios, crear familia, huerto).
# Uso en Cloud Shell:  python3 tools/reembolso-v184.py          -> solo muestra a quién y cuánto
#                      python3 tools/reembolso-v184.py --dar    -> manda el regalo (una sola vez por jugador)
import json, subprocess, sys, urllib.request, urllib.error, datetime
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
PACC = {"mono": 80, "panuelo": 100, "collar": 120, "gorrito": 150, "lentesp": 200, "capita": 400, "coronita": 900, "alitas": 1200}
def val(v):
    for k in ("stringValue", "integerValue", "doubleValue", "booleanValue", "timestampValue"):
        if k in v: return v[k]
    if "arrayValue" in v: return [val(x) for x in v["arrayValue"].get("values", [])]
    if "mapValue" in v: return {k: val(x) for k, x in v["mapValue"].get("fields", {}).items()}
    return None
def listar(col):
    out, tok = [], ""
    while True:
        r = json.load(urllib.request.urlopen(urllib.request.Request(B + "/" + col + "?pageSize=300" + ("&pageToken=" + tok if tok else ""), headers=H)))
        out += r.get("documents", []); tok = r.get("nextPageToken")
        if not tok: return out
dar = {}
def suma(u, n, c, por):
    d = dar.setdefault(u, {"n": n, "c": 0, "por": []}); d["c"] += c; d["por"].append(por)
names = {}
for d in listar("players"):
    u = d["name"].split("/")[-1]; f = {k: val(v) for k, v in d.get("fields", {}).items()}
    n = str(f.get("name", "?")); names[u] = n
    if n.startswith("zzprueba"): continue
    if f.get("pet"):
        acc = [a for a in (f.get("pacc") or []) if a in PACC]
        suma(u, n, 500 + sum(PACC[a] for a in acc), "tu mascota" + (" y sus accesorios" if acc else ""))
    frm = (f.get("pg") or {}).get("frm")
    try: frm = json.loads(frm) if isinstance(frm, str) else frm
    except Exception: frm = None
    if isinstance(frm, list) and any(frm): suma(u, n, 150, "tu huerto")
for d in listar("families"):
    f = {k: val(v) for k, v in d.get("fields", {}).items()}
    o = f.get("owner")
    if o in names and not names[o].startswith("zzprueba"): suma(o, names.get(o, "?"), 200, "crear tu familia")
tot = 0
for u, d in sorted(dar.items(), key=lambda x: -x[1]["c"]):
    tot += d["c"]; print(d["n"], d["c"], "·", ", ".join(d["por"]))
print("JUGADORES", len(dar), "MONEDAS", tot)
if "--dar" in sys.argv:
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")
    for u, d in dar.items():
        msg = "Simplificamos la ciudad y quitamos algunas cosas. Te devolvemos lo que pagaste por " + " y ".join(d["por"]) + ". ¡Gracias por jugar! 💛"
        body = {"fields": {"to": {"stringValue": u}, "m": {"stringValue": msg}, "c": {"integerValue": str(d["c"])}, "t": {"timestampValue": now}}}
        try:
            urllib.request.urlopen(urllib.request.Request(B + "/regalos?documentId=v184_" + u, data=json.dumps(body).encode(), headers=H, method="POST"))
            print("enviado", d["n"], d["c"])
        except urllib.error.HTTPError as e:
            print("ya estaba" if e.code == 409 else "error %d" % e.code, d["n"])
print("FINREEM")
