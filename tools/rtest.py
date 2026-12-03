# Solo lectura: prueba las reglas de Firestore con los datos reales de un jugador (no escribe nada).
# Uso en Cloud Shell: python3 rtest.py <uid> <arco|armadura|coins> <archivo.rules>
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
UID, MODE, RF = sys.argv[1], sys.argv[2], sys.argv[3]
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
def call(u, b=None):
    try:
        return json.load(urllib.request.urlopen(urllib.request.Request(u, data=json.dumps(b).encode() if b is not None else None, headers=H)))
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
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/" % P
if len(UID) < 20:
    q = {"structuredQuery": {"from": [{"collectionId": "players"}], "select": {"fields": [{"fieldPath": "nameLower"}]}, "limit": 3000}}
    for r in call(B[:-1] + ":runQuery", q):
        d = r.get("document")
        if d and plain(d["fields"].get("nameLower", {"stringValue": ""})) == UID.lower(): UID = d["name"].split("/")[-1]; break
old = {k: plain(v) for k, v in call(B + "players/" + UID)["fields"].items()}
pre = {k: plain(v) for k, v in call(B + "ciudad/precios")["fields"].items()}
new = json.loads(json.dumps(old))
if MODE.startswith("rep:"):
    rp = {k: plain(v) for k, v in call(B + "reportes/" + MODE[4:])["fields"].items()}
    sent = json.loads(rp["obj"].replace("enviado ", "", 1)); srv = json.loads(rp["on"].replace("servidor ", "", 1))
    for k, v in srv.items():
        if v != "ts": old[k] = v
    new = json.loads(json.dumps(old))
    for k, v in sent.items():
        if k != "updated": new[k] = v
    print("claves:", ",".join(k for k in sent if json.dumps(sent[k], sort_keys=True) != json.dumps(old.get(k), sort_keys=True)))
for MODE in MODE.split("+"):
  if MODE == "arco":
      new["rpg"]["weaps"].append("ps_arco"); new["rpg"]["weap"] = "ps_arco"; new["pcl"].append("p14")
  elif MODE == "armadura":
      new["rpg"]["armrs"].append("ps_armadura"); new["rpg"]["armr"] = "ps_armadura"; new["pcl"].append("p17")
  elif MODE == "novato":
      if "g_novato" not in new["rpg"]["weaps"]: new["rpg"]["weaps"].append("g_novato")
      new["rpg"]["weap"] = "g_novato"
  elif MODE == "npeto":
      if "g_npeto" not in new["rpg"]["armrs"]: new["rpg"]["armrs"].append("g_npeto")
      new["rpg"]["armr"] = "g_npeto"
  elif MODE.startswith("w:"):
      _, wid, pz = MODE.split(":"); new["rpg"]["weaps"].append(wid); new["rpg"]["weap"] = wid; new["coins"] -= int(pz)
  elif MODE.startswith("f:"):
      _, fk, pz = MODE.split(":"); new["furn"] = list(new.get("furn", [])) + [fk]; new["coins"] = new.get("coins", 0) - int(pz)
  elif MODE == "winrev":
      # el servidor ya tiene el guardado de la primera victoria: se arma el "antes" (nivel 1, sin premio ni botín)
      r = old["rpg"]; r.update({"lvl": 1, "xp": 0, "sp": 0, "fue": 0, "vel": 0, "def": 0, "vid": 0})
      old["coins"] = old["coins"] - 200; old["cearn"] = max(0, old.get("cearn", 0) - 50); old["crew"] = max(0, old.get("crew", 0) - 150); old["loot"] = {}
  elif MODE.startswith("c:"):
      _,dc,de=MODE.split(":"); new["coins"]+=int(dc); new["cearn"]=new.get("cearn",0)+int(de)
  elif MODE == "coins":
      new["coins"] += 62; new["cov"] = new.get("cov", 0) + 62
new["updated"] = "T"; old["updated"] = "T0"
src = open(RF).read()
src = src.replace("n.updated == request.time", "true").replace("request.time > o.updated + duration.value(3, 's')", "true")
src = src.replace("request.time > o.updated + duration.value(10, 's')", "true").replace(" is int", " is number")
body = {"source": {"files": [{"name": "firestore.rules", "content": src}]}, "testSuite": {"testCases": [{
    "expectation": "ALLOW", "expressionReportLevel": ("FULL" if "--full" in sys.argv else "NONE"),
    "request": {"auth": {"uid": UID}, "path": "/databases/(default)/documents/players/" + UID, "method": "update", "resource": {"data": new}},
    "resource": {"data": old},
    "functionMocks": [{"function": "get", "args": [{"anyValue": {}}], "result": {"value": {"data": pre}}},
                      {"function": "exists", "args": [{"anyValue": {}}], "result": {"value": False}}]}]}}
r = call("https://firebaserules.googleapis.com/v1/projects/%s:test" % P, body)
t = r.get("testResults", [{}])[0]
print("RESULTADO:", t.get("state"), "|", " ".join(t.get("debugMessages", []))[:600])
lines = src.split("\n")
bad = {}
def walk(reps):
    for e in reps or []:
        ln = e.get("sourcePosition", {}).get("line")
        for v in e.get("values", []):
            val = v.get("value", {})
            if val.get("boolValue") is False or "error" in json.dumps(val).lower():
                bad[ln] = bad.get(ln, 0) + 1
        walk(e.get("children"))

for ln in sorted(k for k in bad if k):
    print("L%d %s" % (ln, lines[ln - 1].strip()[:150]))
for e in r.get("issues", [])[:5]: print("ISSUE", e)
