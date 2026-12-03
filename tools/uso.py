# Cuántos jugadores usan cada cosa (solo cuenta, no muestra datos de nadie).
# Uso: python3 tools/uso.py
import json, subprocess, urllib.request, datetime, collections
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
U = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/players?pageSize=300" % P
def val(v):
    for k in ("stringValue", "integerValue", "doubleValue", "booleanValue", "timestampValue"):
        if k in v: return v[k]
    if "arrayValue" in v: return [val(x) for x in v["arrayValue"].get("values", [])]
    if "mapValue" in v: return {k: val(x) for k, x in v["mapValue"].get("fields", {}).items()}
    return None
docs, tok = [], ""
while True:
    r = json.load(urllib.request.urlopen(urllib.request.Request(U + ("&pageToken=" + tok if tok else ""), headers=H)))
    docs += r.get("documents", []); tok = r.get("nextPageToken")
    if not tok: break
now = datetime.datetime.now(datetime.timezone.utc)
def full(v):
    if v in (None, "", 0, "0", False): return False
    if isinstance(v, (list, dict)) and not v: return False
    return True
jobs = collections.Counter(); jxc = collections.Counter(); pets = collections.Counter(); tot = act = 0; top = collections.Counter(); pg = collections.Counter(); st = collections.Counter(); x2 = collections.Counter(); lv = collections.Counter(); gym = 0
for d in docs:
    f = {k: val(v) for k, v in d.get("fields", {}).items()}
    if str(f.get("name", "")).startswith("zzprueba"): continue
    tot += 1
    up = d.get("updateTime", "")
    try:
        if (now - datetime.datetime.fromisoformat(up.replace("Z", "+00:00"))).days <= 7: act += 1
    except Exception: pass
    L = int((f.get("rpg") or {}).get("lvl", 1) or 1); lv["1-4" if L < 5 else "5-9" if L < 10 else "10-19" if L < 20 else "20+"] += 1
    for k, v in f.items():
        if full(v): top[k] += 1
    if f.get("job"): jobs[f["job"]] += 1
    for k, v in (f.get("jx") or {}).items():
        if int(v or 0) > 0: jxc[k] += 1
    if f.get("pet"): pets[(f["pet"] or {}).get("kind", "?")] += 1
    s = f.get("stats") or {}
    if any(int(s.get(k, 0) or 0) > 0 for k in ("pot", "pun", "ref")): gym += 1
    g = f.get("pg")
    if isinstance(g, str):
        try: g = json.loads(g)
        except Exception: g = {}
    if isinstance(g, dict):
        for k, v in g.items():
            if full(v): pg[k] += 1
        for k, v in (g.get("x2") or {}).items():
            if full(v): x2[k] += 1
    for k, v in (f.get("st") or {}).items():
        if full(v): st[k] += 1
print("jugadores", tot, "activos7d", act, "niveles", dict(lv), "gym_usado", gym)
for nm, c in (("TOP", top), ("PG", pg), ("X2", x2), ("ST", st)):
    print(nm, " ".join("%s=%d" % kv for kv in c.most_common()))
print("TRABAJO", dict(jobs), "JUGARON", dict(jxc), "MASCOTAS", dict(pets))
print("FINUSO")
