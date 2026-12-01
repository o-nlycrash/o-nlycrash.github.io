# Muestra cómo cambiaron las monedas de un jugador en el tiempo (usa versiones viejas de Firestore).
# Uso en Cloud Shell:  python3 tools/historial.py UID [horas_atras] [minutos_por_paso]
import json, subprocess, sys, urllib.request, datetime

P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "X-Goog-User-Project": P}
uid = sys.argv[1]
hrs = float(sys.argv[2]) if len(sys.argv) > 2 else 20
step = int(sys.argv[3]) if len(sys.argv) > 3 else 20

def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    if k == "doubleValue": return float(x)
    if k == "nullValue": return None
    return x

base = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/players/%s" % (P, uid)
now = datetime.datetime.now(datetime.timezone.utc).replace(second=0, microsecond=0)
t = now - datetime.timedelta(hours=hrs)
prev = None
while t <= now:
    rt = t.strftime("%Y-%m-%dT%H:%M:00Z")
    try:
        r = json.load(urllib.request.urlopen(urllib.request.Request(base + "?readTime=" + rt, headers=H)))
    except Exception as e:
        print(rt, "sin datos", str(e)[:80]); t += datetime.timedelta(minutes=step); continue
    O = {a: plain(b) for a, b in r["fields"].items()}
    rpg = O.get("rpg") or {}
    loot = O.get("loot") or {}
    row = (O.get("coins"), O.get("cday"), O.get("cearn"), O.get("cov"), rpg.get("lvl"), len(rpg.get("weaps") or []),
           len(O.get("owned") or []), len(O.get("furn") or []), sum(v for v in loot.values() if isinstance(v, int)),
           len(O.get("bichos") or []), O.get("paidSeen"))
    if row != prev:
        et = (t - datetime.timedelta(hours=5)).strftime("%m-%d %H:%M")
        print(et, "ET  coins", row[0], "cday", row[1], "cearn", row[2], "cov", row[3], "nv", row[4], "armas", row[5],
              "owned", row[6], "furn", row[7], "botin", row[8], "bichos", row[9], "paidSeen", row[10], "| upd", O.get("updated", "")[:19])
        prev = row
    t += datetime.timedelta(minutes=step)
