# Solo lectura: prueba las reglas del cartel (gracias / compradores) sin publicarlas.
# Uso en Cloud Shell: python3 tools/probar-gracias.py [firestore.rules]
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
RULES = open(sys.argv[1] if len(sys.argv) > 1 else "firestore.rules").read()
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
D = "/databases/(default)/documents/"
T = "2026-12-07T03:00:00.000Z"
def gm(path, data): return {"function": "get", "args": [{"exactValue": D + path}], "result": {"value": {"data": data}}}
def em(path, val): return {"function": "exists", "args": [{"exactValue": D + path}], "result": {"value": val}}
def case(name, exp, uid, path, method, data, mocks):
    return name, {"expectation": exp, "functionMocks": mocks, "request": {"auth": {"uid": uid} if uid else None, "path": D + path, "method": method, "time": T, "resource": {"data": data} if data is not None else None}}
regalo = {"name": "Nekocatte", "paid": 5000, "prem": ["w_x"]}
real = {"name": "PixelBetha10", "paid": 0, "prem": ["tl_cel"]}
C = [
    case("regalo del creador NO entra al cartel", "DENY", "neko", "gracias/neko", "create", {"n": "Nekocatte", "t": T}, [gm("players/neko", regalo), em("compradores/neko", False)]),
    case("comprador real SÍ entra al cartel", "ALLOW", "pix", "gracias/pix", "create", {"n": "PixelBetha10", "t": T}, [gm("players/pix", real), em("compradores/pix", True)]),
    case("comprador real no puede poner otro nick", "DENY", "pix", "gracias/pix", "update", {"n": "Otro", "t": T}, [gm("players/pix", real), em("compradores/pix", True)]),
    case("nadie se marca solo como comprador", "DENY", "neko", "compradores/neko", "create", {"n": 1, "c": 1}, []),
    case("cualquiera puede leer compradores", "ALLOW", "neko", "compradores/pix", "get", None, []),
    case("jugador nuevo sin pagar no entra", "DENY", "nuevo", "gracias/nuevo", "create", {"n": "Nuevo1", "t": T}, [gm("players/nuevo", {"name": "Nuevo1"}), em("compradores/nuevo", False)]),
]
body = {"source": {"files": [{"name": "firestore.rules", "content": RULES}]}, "testSuite": {"testCases": [c[1] for c in C]}}
r = json.load(urllib.request.urlopen(urllib.request.Request("https://firebaserules.googleapis.com/v1/projects/%s:test" % P, data=json.dumps(body).encode(), headers=H)))
if "issues" in r:
    bad = [i for i in r["issues"] if i.get("severity") != "WARNING"]
    if bad: print("ERRORES EN LAS REGLAS:", json.dumps(bad)[:1500])
for (n, _), t in zip(C, r.get("testResults", [])):
    print(("OK   " if t.get("state") == "SUCCESS" else "FALLA") + " " + n)
print("FINGR")
