# Solo lectura: actividad reciente de un jugador. Uso: python3 tools/actividad.py Apodo
# Muestra último guardado, nivel, tope diario de niveles, XP guardada, lo que anotó el vigilante y sus reportes.
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def call(url, body=None):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H)))
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    return x
w = sys.argv[1].lower()
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": w}}}, "limit": 1}}
r = [x for x in call(B + ":runQuery", q) if x.get("document")]
if not r: print("no encontrado"); sys.exit()
d = r[0]["document"]; uid = d["name"].split("/")[-1]
f = {a: plain(b) for a, b in d["fields"].items()}
rp = f.get("rpg", {}); st = f.get("st", {})
print("uid", uid[:8], "| creado", str(f.get("created"))[:16], "| último guardado", str(f.get("updated"))[:16])
print("nivel", rp.get("lvl"), "| xp", rp.get("xp"), "| tope: día", rp.get("ld"), "niveles hoy", rp.get("lc"))
print("monstruos", st.get("k"), "jefes", st.get("b"), "caídas", st.get("d"), "torre", st.get("tw"), "| monedas", f.get("coins"), "| pase xp", f.get("pxp"))
try:
    v = call(B + "/vigil/" + uid)
    vf = {a: plain(b) for a, b in v.get("fields", {}).items()}
    print("VIGILANTE:", json.dumps(vf, ensure_ascii=False)[:1500])
except Exception as e:
    print("vigilante: sin notas", str(e)[:60])
q = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "where": {"fieldFilter": {"field": {"fieldPath": "u"}, "op": "EQUAL", "value": {"stringValue": uid}}}, "limit": 40}}
reps = []
for x in call(B + ":runQuery", q):
    dd = x.get("document")
    if not dd: continue
    g = {a: next(iter(b.values()), "") for a, b in dd["fields"].items()}
    reps.append((str(g.get("t"))[:16], g.get("tipo"), str(g.get("txt"))[:200].replace("\n", " ")))
for t in sorted(reps)[-15:]: print("REP", *t)
print("FINA")
