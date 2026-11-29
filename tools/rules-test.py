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
      return w == 'xOk' ? xOk(n, o, 0)
        : w == 'extras2Ok' ? extras2Ok(n, o)
        : w == 'purchasesOk' ? purchasesOk(n, o, 0, n.rpg, o.get('rpg', rpg0()), false)
        : w == 'economyOk' ? economyOk(n, o, n.rpg, o.get('rpg', rpg0()), n.diff(o).affectedKeys())
        : w == 'full' ? playerUpdOk(n, o)
        : false;
    }
"""
i = rules.rindex("  }\n}")
rules = rules[:i] + harness + rules[i:]

N = json.loads(json.dumps(O)); N["cp"] = ["mariposa"]; N["cpo"] = "mariposa"
fp = "/databases/(default)/documents/founders/" + UID
mocks = [{"function": "get", "args": [{"exactValue": fp}], "result": {"value": {"data": {"n": 1}}}},
         {"function": "exists", "args": [{"exactValue": fp}], "result": {"value": True}}]
cases = []
TS = "2026-11-29T17:30:00Z"
N["updated"] = TS; O2 = json.loads(json.dumps(O)); O2["updated"] = "2026-11-29T17:00:00Z"
for w in ["full"]:
    cases.append({"expectation": "ALLOW", "functionMocks": mocks, "expressionReportLevel": "VISITED",
                  "request": {"auth": {"uid": UID}, "path": "/databases/(default)/documents/__t/" + w, "method": "create",
                              "time": TS, "resource": {"data": {"n": N, "o": O2, "w": w}}}})
N2 = json.loads(json.dumps(O)); N2["updated"] = TS; N2["coins"] = O["coins"] - 8000 if O["coins"] >= 8000 else O["coins"]; N2["cp"] = ["conejo"]; N2["cpo"] = "conejo"
O3 = json.loads(json.dumps(O2)); O3["coins"] = max(O["coins"], 8000)
N2["coins"] = O3["coins"] - 8000
cases.append({"expectation": "ALLOW", "functionMocks": mocks, "request": {"auth": {"uid": UID}, "path": "/databases/(default)/documents/__t/full2", "method": "create", "time": TS, "resource": {"data": {"n": N2, "o": O3, "w": "full"}}}})
N3 = json.loads(json.dumps(O)); N3["updated"] = TS; r0 = N3.get("rpg") or {}
if r0: r0["xp"] = r0.get("xp", 0) + 5
N3["st"] = {"k": 5, "d": 1}; N3["pxp"] = 50; N3["tit"] = "fund"; N3["jx"] = dict(N3.get("jx", {})); N3["cp"] = ["mariposa"]; N3["cpo"] = "mariposa"
cases.append({"expectation": "ALLOW", "functionMocks": mocks, "request": {"auth": {"uid": UID}, "path": "/databases/(default)/documents/__t/full3", "method": "create", "time": TS, "resource": {"data": {"n": N3, "o": O2, "w": "full"}}}})
N4 = json.loads(json.dumps(O)); N4["updated"] = TS; r4 = N4.get("rpg")
if r4: r4["lvl"] = r4.get("lvl", 1) + 1; r4["sp"] = r4.get("sp", 0) + 3; r4["xp"] = 3
N4["st"] = {"k": 40, "b": 1, "w": 1, "d": 1}; N4["pxp"] = 900; N4["loot"] = dict(N4.get("loot", {})); N4["loot"]["moco"] = 3
cases.append({"expectation": "ALLOW", "functionMocks": mocks, "request": {"auth": {"uid": UID}, "path": "/databases/(default)/documents/__t/full4", "method": "create", "time": TS, "resource": {"data": {"n": N4, "o": O2, "w": "full"}}}})
for c in cases: c["expressionReportLevel"] = "FULL"
r = call("https://firebaserules.googleapis.com/v1/projects/%s:test" % P,
         {"source": {"files": [{"name": "firestore.rules", "content": rules}]}, "testSuite": {"testCases": cases}})
for c, t in zip(cases, r.get("testResults", [])):
    print("==", c["request"]["path"].split("/")[-1], t.get("state"), json.dumps(t.get("debugMessages", []))[:600])
    L = {}
    for e in t.get("expressionReports", []):
        ln = e.get("sourcePosition", {}).get("line"); L[ln] = L.get(ln, 0) + sum(int(v.get("count", 1)) for v in e.get("values", []))
    print("   total", sum(L.values()), "top", sorted(L.items(), key=lambda x: -x[1])[:14])
    if t.get("state") != "SUCCESS":
        print(json.dumps(t.get("errorPosition")))
        for e in t.get("expressionReports", []):
            vs = json.dumps(e.get("values", []))
            if False: print(" L%s:%s %s" % (e.get("sourcePosition", {}).get("line"), e.get("sourcePosition", {}).get("column"), vs[:200]))
if "issues" in r: print(json.dumps(r["issues"])[:2000])
