# Solo lectura: qué tanto usan los jugadores cada parte del juego.
# Mira a los jugadores activos (guardaron en los últimos N días, nivel >= 3) y cuenta,
# para cada campo de su guardado (hasta 3 niveles), cuántos lo tienen "usado" (no vacío / no cero).
# Uso: python3 tools/uso.py [dias]   -> imprime líneas "ruta  usados  %"
import json, subprocess, sys, urllib.request, datetime, collections
P = "ciudad-onlycrash"; D = float(sys.argv[1]) if len(sys.argv) > 1 else 14
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
desde = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=D)).strftime("%Y-%m-%dT%H:%M:%SZ")
q = {"structuredQuery": {"from": [{"collectionId": "players"}],
     "where": {"fieldFilter": {"field": {"fieldPath": "updated"}, "op": "GREATER_THAN_OR_EQUAL", "value": {"timestampValue": desde}}},
     "limit": 5000}}
rows = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H)))
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k in ("integerValue", "doubleValue"): return float(x)
    if k == "booleanValue": return bool(x)
    if k == "nullValue": return None
    return x
def used(v):
    if v is None or v is False or v == "" or v == 0: return False
    if isinstance(v, (list, dict)) and not v: return False
    return True
cnt = collections.Counter(); N = 0; lv = []
def walk(v, path, depth):
    if depth > 3: return
    if isinstance(v, dict):
        for k, x in v.items():
            p = path + "." + k if path else k
            if used(x): cnt[p] += 1
            walk(x, p, depth + 1)
for r in rows:
    d = r.get("document")
    if not d: continue
    f = {k: plain(v) for k, v in d.get("fields", {}).items()}
    l = int(((f.get("rpg") or {}).get("lvl")) or 0)
    if l < 3: continue
    N += 1; lv.append(l); seen = set()
    walk(f, "", 1)
lv.sort()
print("jugadores activos (nivel>=3, %g dias): %d  nivel mediano %s" % (D, N, lv[len(lv)//2] if lv else "-"))
for p, c in sorted(cnt.items(), key=lambda x: -x[1]):
    if p.count(".") <= 2: print("%-40s %4d %5.1f%%" % (p, c, 100.0 * c / max(N, 1)))
print("FINU")
