# Solo lectura: TODOS los reportes automáticos (cualquier tipo menos los escritos a mano) de los últimos N días, agrupados.
# Uso: python3 tools/errores-todo.py [dias] [filtro_tipo]
import json, subprocess, sys, urllib.request, datetime, re, collections, warnings
warnings.filterwarnings("ignore")
P = "ciudad-onlycrash"; D = float(sys.argv[1]) if len(sys.argv) > 1 else 7
FT = sys.argv[2] if len(sys.argv) > 2 else ""
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
desde = (datetime.datetime.utcnow() - datetime.timedelta(days=D)).strftime("%Y-%m-%dT%H:%M:%SZ")
q = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "limit": 5000,
     "select": {"fields": [{"fieldPath": f} for f in ["n", "txt", "info", "t", "tipo", "v"]]}}}
g = collections.OrderedDict(); tipos = collections.Counter()
for r in json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H))):
    d = r.get("document")
    if not d: continue
    f = {a: next(iter(v.values()), "") for a, v in d.get("fields", {}).items()}
    t = str(f.get("t", "")) or d.get("createTime", "")
    if t < desde: continue
    tipo = str(f.get("tipo", "?"))
    who = str(f.get("n", "?")); inf = str(f.get("info", ""))
    if who.lower().startswith("zzprueba") or "Claude-" in inf or "HeadlessChrome" in inf: continue
    mv = re.search(r"v(p?\d+)", inf); ver = mv.group(1) if mv else "?"
    tipos[tipo] += 1
    if FT and tipo != FT: continue
    if not FT and tipo in ("bug", "idea", "manual", "jugador"): continue
    txt = re.sub(r"\d+", "#", str(f.get("txt", "")))[:150].replace("\n", " ")
    k = tipo + " | " + txt
    e = g.setdefault(k, {"n": 0, "who": set(), "last": "", "info": "", "vs": collections.Counter()})
    e["n"] += 1; e["vs"][ver] += 1; e["who"].add(str(f.get("n", "?"))); e["last"] = max(e["last"], t)
    if not e["info"]: e["info"] = str(f.get("info", ""))[:160].replace("\n", " ")
print("TIPOS:", dict(tipos))
for k, e in sorted(g.items(), key=lambda x: -x[1]["n"]):
    print("%3d x %2d jug | %s | ult %s | vers %s" % (e["n"], len(e["who"]), k, e["last"][5:16], ",".join(v for v, _ in e["vs"].most_common(4))))
    if e["info"]: print("      info:", e["info"])
