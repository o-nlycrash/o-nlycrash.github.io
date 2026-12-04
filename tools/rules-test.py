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

rules = open("firestore.rules").read()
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
import datetime as _dt
_now = _dt.datetime.now(_dt.timezone.utc)
TS = _now.strftime("%Y-%m-%dT%H:%M:%SZ")
O2 = json.loads(json.dumps(O)); O2["updated"] = (_now - _dt.timedelta(minutes=30)).strftime("%Y-%m-%dT%H:%M:%SZ")
def mk(name, N, Oo=None):
    N["updated"] = TS
    return {"name": name, "expectation": "ALLOW", "functionMocks": mocks,
            "request": {"auth": {"uid": UID}, "path": "/databases/(default)/documents/__t/" + name, "method": "create", "time": TS,
                        "resource": {"data": {"n": N, "o": Oo or O2, "w": "full"}}}}
cases = []
N = json.loads(json.dumps(O)); N["cp"] = ["mariposa"]; N["cpo"] = "mariposa"; cases.append(mk("mariposa", N))
O3 = json.loads(json.dumps(O2)); O3["coins"] = max(O["coins"], 8000)
N = json.loads(json.dumps(O3)); N["coins"] = O3["coins"] - 8000; N["cp"] = ["conejo"]; N["cpo"] = "conejo"; cases.append(mk("conejo", N, O3))
N = json.loads(json.dumps(O)); r4 = N.get("rpg")
if r4: r4["lvl"] = r4.get("lvl", 1) + 1; r4["sp"] = r4.get("sp", 0) + 3; r4["xp"] = 3
N["st"] = {"k": 40, "b": 1, "w": 1, "d": 1}; N["pxp"] = 900; N["loot"] = dict(N.get("loot", {})); N["loot"]["moco"] = 3
N["coins"] = O["coins"] + 300; N["cearn"] = O.get("cearn", 0) + 300; cases.append(mk("mazmorra", N))
N = json.loads(json.dumps(O)); N["coins"] = O["coins"] + 999; N["cearn"] = O.get("cearn", 0) + 999; bad = mk("trampa", N); bad["expectation"] = "DENY"; cases.append(bad)
O4 = json.loads(json.dumps(O2)); O4["coins"] = max(O["coins"], 5500)
N = json.loads(json.dumps(O4)); N["coins"] = O4["coins"] - 5500; N["owned"] = O["owned"] + ["sk_dino"]; N["look"] = dict(O["look"]); N["look"]["sk"] = "sk_dino"; N["look"]["pants"] = 2; cases.append(mk("skin", N, O4))
O4b=None
N = json.loads(json.dumps(O)); N["look"] = dict(O["look"]); N["look"]["sk"] = "sk_robot"; bad = mk("skin-gratis", N); bad["expectation"] = "DENY"; cases.append(bad)
N = json.loads(json.dumps(O3)); N["coins"] = O3["coins"] - 8000; N["cp"] = list(O.get("cp", [])) + ["conejo"]; N["cpo"] = "conejo"; cases.append(mk("conejo2", N, O3))
N = json.loads(json.dumps(O)); N["loot"] = dict(N.get("loot", {})); N["loot"]["moco"] = 3; N["coins"] = O["coins"] + 300; N["cearn"] = O.get("cearn", 0) + 300
if N.get("rpg"): N["rpg"]["xp"] = N["rpg"].get("xp", 0) + 50
cases.append(mk("mazmorra2", N))
N = json.loads(json.dumps(O)); N["coins"] = O["coins"] + 300; N["cearn"] = O.get("cearn", 0) + 300; cases.append(mk("solo-monedas", N))
N = json.loads(json.dumps(O)); N["loot"] = dict(N.get("loot", {})); N["loot"]["moco"] = 3; cases.append(mk("solo-loot", N))
N = json.loads(json.dumps(O)); N["rpg"]["xp"] = N["rpg"].get("xp", 0) + 50; cases.append(mk("solo-xp", N))
N = json.loads(json.dumps(O)); N["coins"] = O["coins"] + 300; N["cearn"] = O.get("cearn", 0) + 300; cases.append(mk("monedas-o2", N, O2))
print("DOC", {k: O.get(k) for k in ("coins","cday","cearn","cov","loot","paidSeen","paid")}, O.get("rpg"))
Ow = json.loads(json.dumps(O2)); Ow["coins"] = max(O["coins"], 7000)
N = json.loads(json.dumps(Ow)); N["coins"] = Ow["coins"] - 7000; N["rpg"]["weaps"] = Ow["rpg"]["weaps"] + ["hielosw"]; N["rpg"]["weap"] = "hielosw"; cases.append(mk("arma-hielo", N, Ow))
Op = json.loads(json.dumps(O2)); Op["prem"] = list(O.get("prem", [])) + ["w_dragonsw", "tr_galaxia"]
N = json.loads(json.dumps(Op)); N["rpg"]["weaps"] = Op["rpg"]["weaps"] + ["dragonsw"]; N["rpg"]["weap"] = "dragonsw"; cases.append(mk("arma-prem", N, Op))
N = json.loads(json.dumps(O2)); N["rpg"]["weaps"] = O2["rpg"]["weaps"] + ["dragonsw"]; bad = mk("arma-prem-gratis", N); bad["expectation"] = "DENY"; cases.append(bad)
N = json.loads(json.dumps(Op)); N["tr"] = "tr_galaxia"; cases.append(mk("estela", N, Op))
N = json.loads(json.dumps(O2)); N["tr"] = "tr_galaxia"; bad = mk("estela-gratis", N); bad["expectation"] = "DENY"; cases.append(bad)
N = json.loads(json.dumps(O2)); N["afk"] = "baila|hola"; cases.append(mk("afk", N))
Oc = json.loads(json.dumps(O2)); Oc["cearn"] = 1900; Oc["cov"] = 0
N = json.loads(json.dumps(Oc)); N["coins"] = Oc["coins"] + 60; N["cov"] = 60; cases.append(mk("tope-suave", N, Oc))
N = json.loads(json.dumps(Oc)); N["coins"] = Oc["coins"] + 500; N["cov"] = 3500; bad = mk("tope-trampa", N, Oc); bad["expectation"] = "DENY"; cases.append(bad)
N = json.loads(json.dumps(Oc)); N["coins"] = Oc["coins"] + 300; N["cearn"] = 2200; bad = mk("tope-pasado", N, Oc); bad["expectation"] = "DENY"; cases.append(bad)
for c0 in list(cases):
    for p in [200, 400, 600]:
        c = json.loads(json.dumps(c0)); c["name"] += "+%d" % p; c["request"]["resource"]["data"]["w"] = "p%d" % p; cases.append(c)
names = [c.pop("name") for c in cases]
r = call("https://firebaserules.googleapis.com/v1/projects/%s:test" % P,
         {"source": {"files": [{"name": "firestore.rules", "content": rules}]}, "testSuite": {"testCases": cases}})
for nm, c, t in zip(names, cases, r.get("testResults", [])):
    print("==", nm, c["expectation"], t.get("state"), json.dumps(t.get("debugMessages", []))[:150])
if "issues" in r: print(json.dumps([i for i in r["issues"] if i.get("severity") != "WARNING"])[:1500])
