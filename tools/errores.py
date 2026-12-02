# Solo lectura: agrupa los errores automáticos (tipo auto/guardado) de los últimos N días. Uso: python3 tools/errores.py [dias]
import json, subprocess, sys, urllib.request, datetime, re, collections
P = "ciudad-onlycrash"; D = float(sys.argv[1]) if len(sys.argv) > 1 else 2
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
desde = (datetime.datetime.utcnow() - datetime.timedelta(days=D)).strftime("%Y-%m-%dT%H:%M:%SZ")
g = collections.OrderedDict()
for tipo in ["auto", "guardado"]:
    q = {"structuredQuery": {"from": [{"collectionId": "reportes"}],
         "where": {"fieldFilter": {"field": {"fieldPath": "tipo"}, "op": "EQUAL", "value": {"stringValue": tipo}}},
         "limit": 2000, "select": {"fields": [{"fieldPath": f} for f in ["n", "txt", "info", "t"]]}}}
    for r in json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H))):
        d = r.get("document")
        if not d: continue
        f = {a: next(iter(v.values()), "") for a, v in d.get("fields", {}).items()}
        t = str(f.get("t", ""))
        if t and t < desde: continue
        txt = re.sub(r"\d+", "#", str(f.get("txt", "")))[:110]
        k = tipo + " | " + txt
        e = g.setdefault(k, {"c": 0, "who": set(), "ver": set(), "last": "", "info": ""})
        e["c"] += 1; e["who"].add(f.get("n", "?")); e["ver"].add(str(f.get("info", "")).split(" ")[0]);
        if t > e["last"]: e["last"] = t; e["info"] = str(f.get("info", ""))[:150]
for k, e in sorted(g.items(), key=lambda x: -x[1]["c"]):
    print("%3d x %2d jug | %s | %s | ult %s\n      %s" % (e["c"], len(e["who"]), k, ",".join(sorted(e["ver"]))[:40], e["last"][5:16], e["info"]))
print("grupos:", len(g)); print("FINE")
