# Solo lectura: para cada "Parte rechazada: coins,..." reciente, compara lo enviado con lo del servidor
# y revisa una por una las condiciones de economyOk (firestore.rules) para decir cuál falla.
# Uso: python3 tools/rechazo-eco.py [dias]
import json, subprocess, sys, urllib.request, datetime, warnings
warnings.filterwarnings("ignore")
P = "ciudad-onlycrash"; D = float(sys.argv[1]) if len(sys.argv) > 1 else 2
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
desde = (datetime.datetime.utcnow() - datetime.timedelta(days=D)).strftime("%Y-%m-%dT%H:%M:%SZ")
q = {"structuredQuery": {"from": [{"collectionId": "reportes"}],
     "where": {"fieldFilter": {"field": {"fieldPath": "tipo"}, "op": "EQUAL", "value": {"stringValue": "guardado2"}}},
     "limit": 3000}}
def val(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: val(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [val(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    return x
rows = []
for r in json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H))):
    d = r.get("document")
    if not d: continue
    f = {a: val(b) for a, b in d.get("fields", {}).items()}
    t = str(f.get("t", ""))
    if t < desde or "coins" not in str(f.get("txt", "")): continue
    if str(f.get("n", "")).lower().startswith("zzprueba"): continue
    rows.append(f)
rows.sort(key=lambda f: str(f.get("t", "")))
for f in rows[-25:]:
    try:
        n = json.loads(str(f.get("obj", ""))[len("enviado "):])
        o = json.loads(str(f.get("on", ""))[len("servidor "):])
    except Exception as e:
        print(f.get("n"), "no se pudo leer", e); continue
    g = lambda m, k, dflt=0: m.get(k, dflt) if m.get(k) is not None else dflt
    oday, nday = g(o, "cday"), g(n, "cday")
    seen = g(n, "paidSeen"); gain = g(n, "coins") - g(o, "coins") - (seen - g(o, "paidSeen"))
    ne = g(n, "cearn"); co = g(n, "cov"); oco = g(o, "cov") if nday == oday else 0
    base = g(o, "cearn") if nday == oday else 0
    crew_d = (g(n, "crew") - (g(o, "crew") if nday == oday else 0)) if "crew" in n else 0
    earned = ne + co - base - oco + crew_d; spent = earned - gain
    ch = [k for k in n if json.dumps(n.get(k), sort_keys=True) != json.dumps(o.get(k), sort_keys=True)]
    fails = []
    if nday < oday: fails.append("cday bajó")
    if gain > 600: fails.append("gain>600 (%d)" % gain)
    if co < oco or co > 3000: fails.append("cov")
    if ne < base: fails.append("cearn bajó %d<%d" % (ne, base))
    if earned < 0: fails.append("earned<0 (%d)" % earned)
    if spent < 0: fails.append("spent<0 (%d: earned %d gain %d)" % (spent, earned, gain))
    if "nets" in ch and g(n, "nets") > g(o, "nets") + (3 if nday != oday else 0): fails.append("nets subió %s→%s" % (o.get("nets"), n.get("nets")))
    if "crew" in n and (g(n, "crew") < (g(o, "crew") if nday == oday else 0) or g(n, "crew") > 8000): fails.append("crew %s→%s" % (o.get("crew"), n.get("crew")))
    buys = [k for k in ch if k in ("owned", "furn", "pet", "fam", "pacc", "veh", "cp", "rd")]
    if gain < 0 or buys: fails.append("compra/gasto: gain %d spent %d cambios %s" % (gain, spent, buys))
    print("%s %s %s | cambió: %s" % (str(f.get("t"))[5:16], f.get("n"), f.get("info"), ",".join(ch)))
    print("    coins %s→%s cearn %s→%s cov %s→%s crew %s→%s cday %s→%s nets %s→%s | gain %d earned %d spent %d" % (
        o.get("coins"), n.get("coins"), o.get("cearn"), n.get("cearn"), o.get("cov"), n.get("cov"), o.get("crew"), n.get("crew"),
        oday, nday, o.get("nets"), n.get("nets"), gain, earned, spent))
    for k in buys:
        a, b = o.get(k), n.get(k)
        if isinstance(a, list) and isinstance(b, list): print("    %s nuevo: %s  quitado: %s" % (k, [x for x in b if x not in a][:6], [x for x in a if x not in b][:6]))
        else: print("    %s: %s → %s" % (k, json.dumps(a)[:120], json.dumps(b)[:120]))
    print("    POSIBLE CAUSA:", "; ".join(fails) or "(ninguna de las simples: revisar purchasesOk)")
