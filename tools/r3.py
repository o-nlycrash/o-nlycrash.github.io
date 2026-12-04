# Prueba las reglas de Firestore sin publicarlas (API de pruebas de Firebase Rules).
# Uso en Cloud Shell:  python3 tools/rules-test.py UID
import json, subprocess, sys, urllib.request

P = "ciudad-onlycrash"
UID = sys.argv[1]
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()

def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Authorization": "Bearer " + TOK, "Content-Type": "application/json",
                                          "X-Goog-User-Project": P})
    try:
        return json.load(urllib.request.urlopen(req))
    except urllib.error.HTTPError as e:
        print("HTTP", e.code, e.read().decode()[:2000]); sys.exit(1)

def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    if k == "doubleValue": return float(x)
    if k == "nullValue": return None
    return x

d = call("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/players/%s" % (P, UID))
O = {a: plain(b) for a, b in d["fields"].items()}
for k in ("updated", "created"): O.pop(k, None)

rules = open(sys.argv[2] if len(sys.argv) > 2 else "firestore.rules").read()
harness = """
    match /__t/{x} {
      allow create: if T(request.resource.data.n, request.resource.data.o, request.resource.data.w);
    }
    function T(n, o, w) {
      return w == 'full' ? playerUpdOk(n, o)
        : w == 'p200' ? ([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0].size() > 0 && playerUpdOk(n, o))
        : w == 'p400' ? ([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0].size() > 0 && playerUpdOk(n, o))
        : w == 'p600' ? ([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0].size() > 0 && playerUpdOk(n, o))
        : false;
    }
"""
i = rules.rindex("  }\n}")
rules = rules[:i] + harness + rules[i:]

fp = "/databases/(default)/documents/founders/" + UID
mocks = [{"function": "get", "args": [{"exactValue": fp}], "result": {"value": {"data": {"n": 1}}}},
         {"function": "exists", "args": [{"exactValue": fp}], "result": {"value": True}}]
TS = "2026-11-29T17:30:00Z"
O2 = json.loads(json.dumps(O)); O2["updated"] = "2026-11-29T17:00:00Z"
def mk(name, N, Oo=None):
    N["updated"] = TS
    return {"name": name, "expectation": "ALLOW", "functionMocks": mocks,
            "request": {"auth": {"uid": UID}, "path": "/databases/(default)/documents/__t/" + name, "method": "create", "time": TS,
                        "resource": {"data": {"n": N, "o": Oo or O2, "w": "full"}}}}
cases = []
N = json.loads(json.dumps(O)); r = N["rpg"]; r["re"] = list(reversed(r.get("re", []))); cases.append(mk("anillos_swap", N))
N = json.loads(json.dumps(O)); N["rpg"]["w2"] = N["rpg"].get("weap"); cases.append(mk("solo_w2", N))
N = json.loads(json.dumps(O)); N["loot"] = dict(N.get("loot", {})); N["loot"]["madera"] = N["loot"].get("madera", 0) + 1; cases.append(mk("solo_loot", N))
N = json.loads(json.dumps(O)); N["rpg"]["fue"] = N["rpg"]["fue"] + 50; c = mk("NEG_stats", N); c["expectation"] = "DENY"; cases.append(c)
N = json.loads(json.dumps(O)); N["rpg"]["lvl"] = N["rpg"]["lvl"] + 41; c = mk("NEG_nivel", N); c["expectation"] = "DENY"; cases.append(c)
N = json.loads(json.dumps(O)); N["rpg"]["weaps"] = N["rpg"]["weaps"] + ["c_eco"]; c = mk("NEG_arma_gratis", N); c["expectation"] = "DENY"; cases.append(c)
N = json.loads(json.dumps(O)); N["rpg"]["weap"] = "c_eco"; c = mk("NEG_equipar_ajena", N); c["expectation"] = "DENY"; cases.append(c)
N = json.loads(json.dumps(O)); N["rpg"]["lvl"] = N["rpg"]["lvl"] + 1; N["rpg"]["xp"] = 10; N["rpg"]["sp"] = 3; cases.append(mk("subir_nivel", N))
N = json.loads(json.dumps(O)); N["coins"] = N["coins"] - 3000; N["rpg"]["rg"] = N["rpg"].get("rg", []) + [{"t": "fue", "i": "zz9aa", "r": 4}]; L = dict(N.get("loot", {})); k0 = next(iter(L), None)
if k0: L[k0] = L[k0] - 1 if L[k0] > 1 else 0
L = {k: v for k, v in L.items() if v}; N["loot"] = L; cases.append(mk("forjar_anillo", N))
N = json.loads(json.dumps(O)); N["coins"] = N["coins"] + 5000; N["rpg"]["xp"] = N["rpg"]["xp"] + 1; c = mk("NEG_monedas_gratis", N); c["expectation"] = "DENY"; cases.append(c)
NAMES=[c.pop("name") for c in cases]
for c in cases: c["expressionReportLevel"] = "VISITED"
r = call("https://firebaserules.googleapis.com/v1/projects/%s:test" % P, {"source": {"files": [{"name": "firestore.rules", "content": rules}]}, "testSuite": {"testCases": cases}})
for nm, res in zip(NAMES, r.get("testResults", [])):
    print(nm, res.get("state"), "|", (res.get("debugMessages") or [""])[:3], "|", str(res.get("errorPosition", ""))[:120])
    vis = res.get("visitedExpressions") or []
    fails = [v for v in vis if isinstance(v, dict) and isinstance(v.get("value"), dict) and v["value"].get("boolValue") is False]
    print("   falsos:", len(fails), [ (v.get("sourcePosition",{}).get("line"), v.get("sourcePosition",{}).get("column")) for v in fails][:25])
print("campos doc:", len(O), "| rpg:", sorted(O.get("rpg", {}).keys()))
r_ = O.get("rpg", {}); print("stats:", {k: r_.get(k) for k in ["lvl","fue","vel","def","vid","sue","rec","sp","lc"]})
