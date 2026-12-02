# Prueba las reglas antitrampas (sin publicarlas) con los datos REALES de varios jugadores.
# Uso en Cloud Shell (dentro de la carpeta del repo, en la rama antitrampas):  python3 tools/antitrampas-test.py [cuantos]
import json, subprocess, sys, time, urllib.request, datetime, os

P = "ciudad-onlycrash"
N_PLAYERS = int(sys.argv[1]) if len(sys.argv) > 1 else 40
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P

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

# jugadores: los que jugaron más recientemente (incluye nuevos y avanzados)
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "orderBy": [{"field": {"fieldPath": "updated"}, "direction": "DESCENDING"}], "limit": N_PLAYERS}}
docs = [r["document"] for r in call(B + ":runQuery", q) if "document" in r]

import os
rules = open(os.environ.get("REGLAS", "firestore.rules")).read()
harness = """
    match /__t/{x} {
      allow create: if playerUpdOk(request.resource.data.n, request.resource.data.o);
    }
"""
i = rules.rindex("  }\n}")
rules = rules[:i] + harness + rules[i:]

now = time.time()
TS = datetime.datetime.utcfromtimestamp(now).strftime("%Y-%m-%dT%H:%M:%SZ")
UPD = datetime.datetime.utcfromtimestamp(now - 90).strftime("%Y-%m-%dT%H:%M:%SZ")
TODAY = int(now // 86400)
cp = lambda x: json.loads(json.dumps(x))

cases, names = [], []
def add(name, uid, N, O, exp):
    N["updated"] = TS
    names.append(name)
    cases.append({"expectation": exp, "request": {"auth": {"uid": uid}, "path": "/databases/(default)/documents/__t/" + name.replace(" ", "_"),
                  "method": "create", "time": TS, "resource": {"data": {"n": N, "o": O}}},
                  "functionMocks": [{"function": "get", "args": [{"anyValue": {}}], "result": {"value": {"data": {"n": 1, "uid": uid, "owner": uid}}}},
                                    {"function": "exists", "args": [{"anyValue": {}}], "result": {"value": True}}]})

for d in docs:
    uid = d["name"].split("/")[-1]
    O = {a: plain(b) for a, b in d["fields"].items()}
    O.pop("created", None); O["updated"] = UPD
    nm = str(O.get("name", uid))[:12]
    r = O.get("rpg")
    if not r: continue
    lv = r.get("lvl", 1)
    # 1) partida normal: monstruos, jefe, XP del pase, botín (sin subir de nivel)
    N = cp(O); st = dict(N.get("st", {})); st["k"] = int(st.get("k", 0)) + 45; st["b"] = int(st.get("b", 0)) + 1; st["d"] = int(st.get("d", 0)) + 1
    N["st"] = st; N["pxp"] = min(99999, int(O.get("pxp", 0)) + 900); N["rpg"]["xp"] = r.get("xp", 0) + 30
    add(nm + " partida", uid, N, O, "ALLOW")
    # 1b) partida completa: monstruos, jefe, pase, botín, monedas y sube de nivel, todo en un guardado
    if lv < 100:
        N = cp(O); st = dict(N.get("st", {})); st["k"] = int(st.get("k", 0)) + 45; st["b"] = int(st.get("b", 0)) + 3; N["st"] = st
        N["pxp"] = min(99999, int(O.get("pxp", 0)) + 900); N["loot"] = dict(N.get("loot", {})); N["loot"]["moco"] = int(N["loot"].get("moco", 0)) + 3
        N["rpg"]["lvl"] = lv + 1; N["rpg"]["sp"] = r.get("sp", 0) + 3; N["rpg"]["xp"] = 5
        N["rpg"]["ld"] = TODAY; N["rpg"]["lc"] = (r.get("lc", 0) if r.get("ld") == TODAY else 0) + 1
        if N["rpg"]["lc"] <= (40 if lv + 1 <= 40 else 12):
            N["coins"] = O.get("coins", 0) + 50; N["cearn"] = O.get("cearn", 0) + 50 if O.get("cday") == TODAY else 50; N["cday"] = TODAY
            if O.get("cday") != TODAY: N["cov"] = 0; N["crew"] = 0
            add(nm + " todo-junto", uid, N, O, "ALLOW")
    # 2) sube 1 nivel con el juego nuevo (día y contador)
    if lv < 100:
        N = cp(O); N["rpg"]["lvl"] = lv + 1; N["rpg"]["sp"] = r.get("sp", 0) + 3; N["rpg"]["xp"] = 5
        N["rpg"]["ld"] = TODAY; N["rpg"]["lc"] = (r.get("lc", 0) if r.get("ld") == TODAY else 0) + 1
        exp = "ALLOW" if N["rpg"]["lc"] <= (40 if lv + 1 <= 40 else 12) else "DENY"
        add(nm + " sube1", uid, N, O, exp)
        # 3) trampa: subir 30 niveles de golpe
        if lv < 60:
            N = cp(O); N["rpg"]["lvl"] = lv + 30; N["rpg"]["sp"] = r.get("sp", 0) + 90; N["rpg"]["ld"] = TODAY; N["rpg"]["lc"] = 30
            add(nm + " trampa-nivel", uid, N, O, "DENY" if lv + 30 > 40 else "ALLOW")
        # 4) trampa: borrar el contador para seguir subiendo
        N = cp(O); N["rpg"]["lvl"] = lv + 1; N["rpg"]["sp"] = r.get("sp", 0) + 3; N["rpg"]["ld"] = TODAY; N["rpg"]["lc"] = 0
        add(nm + " trampa-contador", uid, N, O, "DENY")
    # 5) trampa: inflar rankings
    N = cp(O); st = dict(N.get("st", {})); st["k"] = int(st.get("k", 0)) + 99999; N["st"] = st
    add(nm + " trampa-ranking", uid, N, O, "DENY")
    # 6) trampa: XP del pase de golpe
    if int(O.get("pxp", 0)) < 50000:
        N = cp(O); N["pxp"] = int(O.get("pxp", 0)) + 50000
        add(nm + " trampa-pase", uid, N, O, "DENY")

res = []
for k in range(0, len(cases), 90):
    r = call("https://firebaserules.googleapis.com/v1/projects/%s:test" % P,
             {"source": {"files": [{"name": "firestore.rules", "content": rules}]}, "testSuite": {"testCases": cases[k:k + 90]}})
    if "issues" in r and not r.get("testResults"):
        print(json.dumps(r["issues"])[:2000]); sys.exit(1)
    res += r.get("testResults", [])
bad = 0
for nm, c, t in zip(names, cases, res):
    ok = t.get("state") == "SUCCESS"
    if not ok:
        bad += 1
        print("FALLA", nm, "esperaba", c["expectation"], json.dumps(t.get("debugMessages", []))[:200], json.dumps(t.get("errorPosition", {})))
print("jugadores:", len(docs), "pruebas:", len(cases), "fallas:", bad)
print("RESULTADO", "OK" if bad == 0 else "REVISAR")
