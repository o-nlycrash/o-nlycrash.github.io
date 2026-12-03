# Prueba guardados reales (sacados del simulador local del juego) contra las reglas de Firestore, sin publicarlas.
# Uso en Cloud Shell:  python3 tools/probar-casos.py casos.json [firestore.rules]
# casos.json: lista de {"o": doc antes, "d": lo que mandó el juego, "uid": ..., "name": ...}; las fechas vienen como {"__ts": ms}
import json, subprocess, sys, urllib.request, datetime

P = "ciudad-onlycrash"
CASES = json.load(open(sys.argv[1]))
RULES = open(sys.argv[2] if len(sys.argv) > 2 else "firestore.rules").read()
RL = RULES.split("\n")
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}

def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H)
    try:
        return json.load(urllib.request.urlopen(req))
    except urllib.error.HTTPError as e:
        print("HTTP", e.code, e.read().decode()[:1500]); sys.exit(1)

def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    if k == "doubleValue": return float(x)
    if k == "nullValue": return None
    return x

pr = call("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/ciudad/precios" % P)
PRECIOS = {a: plain(b) for a, b in pr["fields"].items()}

def iso(ms): return datetime.datetime.fromtimestamp(ms / 1000, datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.") + "%03dZ" % (ms % 1000)
def conv(v):
    if isinstance(v, dict):
        if set(v.keys()) == {"__ts"}: return iso(v["__ts"])
        return {k: conv(x) for k, x in v.items()}
    if isinstance(v, list): return [conv(x) for x in v]
    return v

def gm(path, data): return {"function": "get", "args": [{"exactValue": "/databases/(default)/documents/" + path}], "result": {"value": {"data": data}}}
def em(path, val): return {"function": "exists", "args": [{"exactValue": "/databases/(default)/documents/" + path}], "result": {"value": val}}

tests, names = [], []
for i, c in enumerate(CASES):
    uid = c.get("uid", "testN")
    o = conv(c["o"]); n = dict(o); n.update(conv(c["d"]))
    t = n.get("updated")
    mocks = [gm("ciudad/precios", PRECIOS), gm("founders/" + uid, {"n": 1}), em("founders/" + uid, True), gm("players/" + uid, o)]
    if n.get("plot"): mocks.append(gm("plots/" + n["plot"], {"uid": uid}))
    if n.get("fam"): mocks.append(gm("families/" + n["fam"], {"owner": uid}))
    tests.append({"expectation": "ALLOW", "functionMocks": mocks,
                  "request": {"auth": {"uid": uid}, "path": "/databases/(default)/documents/players/" + uid, "method": "update", "time": t,
                              "resource": {"data": n}},
                  "resource": {"data": o}})
    ak = sorted(k for k in set(n) | set(o) if n.get(k) != o.get(k) and k != "updated")
    names.append("%d %s [%s]" % (i, c.get("name", ""), ",".join(ak)[:160]))

def run(ts):
    out = {"testResults": []}
    for i0 in range(0, len(ts), 15):
        rr = call("https://firebaserules.googleapis.com/v1/projects/%s:test" % P,
                  {"source": {"files": [{"name": "firestore.rules", "content": RULES}]}, "testSuite": {"testCases": ts[i0:i0 + 15]}})
        if "issues" in rr: out["issues"] = rr["issues"]
        out["testResults"] += rr.get("testResults", [])
    return out
r = run(tests)
# segunda pasada solo con los que fallaron, con el detalle de qué expresión dio falso
import os as _os
bad = [i for i, t in enumerate(r.get("testResults", [])) if t.get("state") != "SUCCESS"]
if bad and not _os.environ.get("NODET"):
    det = []
    for i in bad:
        t = dict(tests[i]); t["expressionReportLevel"] = "FULL"; det.append(t)
    rd = []
    for t in det: rd += run([t]).get("testResults", [])
    for i, t in zip(bad, rd): r["testResults"][i] = t
if "issues" in r:
    bad = [i for i in r["issues"] if i.get("severity") != "WARNING"]
    if bad: print("ERRORES EN LAS REGLAS:", json.dumps(bad)[:1500])
ok = 0
for nm, t in zip(names, r.get("testResults", [])):
    st = t.get("state")
    if st == "SUCCESS": ok += 1
    else:
        print("FALLA", nm)
        calls = [x for x in t.get("functionCalls", []) ]
        print("   ", json.dumps(t.get("debugMessages", []))[:300], json.dumps(t.get("errorPosition") or ""))
        F = {}
        def walk(rs):
            for e in rs or []:
                if not isinstance(e, dict): continue
                vals = [v.get("value") if isinstance(v, dict) else v for v in (e.get("values") or [])]
                vals = [v if isinstance(v, bool) else (v.get("boolValue") if isinstance(v, dict) else None) for v in vals]
                if vals and all(v is False for v in vals):
                    ln = e.get("sourcePosition", {}).get("line")
                    if ln: F[ln] = RL[ln - 1].strip()[:150] if ln - 1 < len(RL) else ""
                walk(e.get("children") if isinstance(e.get("children"), list) else [])
        walk(t.get("expressionReports"))
        for ln in sorted(F)[:14]: print("      L%d: %s" % (ln, F[ln]))
print("OK %d / %d" % (ok, len(tests)))
# PERFIL=1: cuántas evaluaciones hubo por línea en los que fallaron (para ver qué se come el límite de 1000)
import os
if os.environ.get("PERFIL"):
    for nm, t in zip(names, r.get("testResults", [])):
        if t.get("state") == "SUCCESS": continue
        C = {}
        def cnt(rs):
            for e in rs or []:
                if not isinstance(e, dict): continue
                ln = e.get("sourcePosition", {}).get("line")
                if ln: C[ln] = C.get(ln, 0) + max(1, len(e.get("values") or []))
                cnt(e.get("children") if isinstance(e.get("children"), list) else [])
        cnt(t.get("expressionReports"))
        print("PERFIL", nm, "total", sum(C.values()))
        for ln, c in sorted(C.items(), key=lambda x: -x[1])[:25]: print("   %4d  L%d: %s" % (c, ln, RL[ln - 1].strip()[:110]))
