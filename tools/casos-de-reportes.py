# Solo lectura: arma casos de prueba (para tools/probar-casos.py) con los guardados rechazados reales ("Parte rechazada").
# Toma el personaje actual del servidor, le pone los valores que tenía el servidor en ese momento (del reporte)
# y como "lo que mandó el juego" usa lo enviado. Uso: python3 tools/casos-de-reportes.py [dias] [texto] > /tmp/casos-rep.json
import json, subprocess, sys, urllib.request, datetime, warnings
warnings.filterwarnings("ignore")
P = "ciudad-onlycrash"; D = float(sys.argv[1]) if len(sys.argv) > 1 else 2; TXT = sys.argv[2] if len(sys.argv) > 2 else "coins"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
desde = (datetime.datetime.utcnow() - datetime.timedelta(days=D)).strftime("%Y-%m-%dT%H:%M:%SZ")
def call(u, body=None):
    return json.load(urllib.request.urlopen(urllib.request.Request(u, data=json.dumps(body).encode() if body is not None else None, headers=H)))
def ms(s):
    s = s.rstrip("Z"); base, _, frac = s.partition(".")
    dt = datetime.datetime.strptime(base, "%Y-%m-%dT%H:%M:%S").replace(tzinfo=datetime.timezone.utc)
    return int(dt.timestamp() * 1000) + int((frac + "000")[:3])
def val(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: val(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [val(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    if k == "doubleValue": return float(x)
    if k == "nullValue": return None
    if k == "timestampValue": return {"__ts": ms(x)}
    return x
q = {"structuredQuery": {"from": [{"collectionId": "reportes"}],
     "where": {"fieldFilter": {"field": {"fieldPath": "tipo"}, "op": "EQUAL", "value": {"stringValue": "guardado2"}}}, "limit": 3000}}
out = []
for r in call(B + ":runQuery", q):
    d = r.get("document")
    if not d: continue
    f = {a: val(b) for a, b in d.get("fields", {}).items()}
    t = f.get("t"); tms = t["__ts"] if isinstance(t, dict) else 0
    if not tms or datetime.datetime.fromtimestamp(tms / 1000, datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ") < desde: continue
    if TXT not in str(f.get("txt", "")) or str(f.get("n", "")).lower().startswith("zzprueba"): continue
    try:
        sent = json.loads(str(f.get("obj", ""))[len("enviado "):]); srv = json.loads(str(f.get("on", ""))[len("servidor "):])
        cur = {a: val(b) for a, b in call(B + "/players/" + f["u"])["fields"].items()}
    except Exception as e:
        print("salto", f.get("n"), e, file=sys.stderr); continue
    o = dict(cur)
    for k in sent:
        if k in srv: o[k] = srv[k]
        else: o.pop(k, None)
    o["updated"] = {"__ts": tms - 20000}
    dd = dict(sent); dd["updated"] = {"__ts": tms}
    out.append({"o": o, "d": dd, "uid": f["u"], "name": "%s %s" % (f.get("n"), f.get("info")), "_t": tms})
out.sort(key=lambda c: c.pop("_t"))
print(json.dumps(out[-15:]))
print("casos:", len(out[-15:]), file=sys.stderr)
