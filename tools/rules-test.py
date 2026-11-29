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
        : w == 'extrasOk' ? extrasOk(n, o)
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
for w in ["xOk", "extras2Ok", "purchasesOk", "economyOk", "full"]:
    cases.append({"expectation": "ALLOW", "functionMocks": mocks, "expressionReportLevel": "VISITED",
                  "request": {"auth": {"uid": UID}, "path": "/databases/(default)/documents/__t/" + w, "method": "create",
                              "time": TS, "resource": {"data": {"n": N, "o": O2, "w": w}}}})
r = call("https://firebaserules.googleapis.com/v1/projects/%s:test" % P,
         {"source": {"files": [{"name": "firestore.rules", "content": rules}]}, "testSuite": {"testCases": cases}})
for c, t in zip(cases, r.get("testResults", [])):
    print("==", c["request"]["resource"]["data"]["w"], t.get("state"), json.dumps(t.get("debugMessages", []))[:600])
    if t.get("state") != "SUCCESS":
        print(json.dumps(t.get("errorPosition")))
        for e in t.get("expressionReports", []):
            vs = json.dumps(e.get("values", []))
            if "false" in vs or "rror" in vs: print(" L%s:%s %s" % (e.get("sourcePosition", {}).get("line"), e.get("sourcePosition", {}).get("column"), vs[:200]))
if "issues" in r: print(json.dumps(r["issues"])[:2000])
