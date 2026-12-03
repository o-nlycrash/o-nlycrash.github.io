# Solo lectura: cuántos jugadores usan la Torre, sus pisos, niveles y el torneo de esta semana.
import json, subprocess, time, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def call(u, b=None): return json.load(urllib.request.urlopen(urllib.request.Request(u, data=json.dumps(b).encode() if b is not None else None, headers=H)))
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    return x
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "select": {"fields": [{"fieldPath": "name"}, {"fieldPath": "rpg.lvl"}, {"fieldPath": "st"}, {"fieldPath": "updated"}]}, "limit": 5000}}
rows = []
for r in call(B + ":runQuery", q):
    d = r.get("document")
    if not d: continue
    f = {a: plain(b) for a, b in d["fields"].items()}
    st = f.get("st", {}) or {}
    rows.append((f.get("name"), (f.get("rpg") or {}).get("lvl", 1), st.get("tw", 0) or 0, st.get("w", 0) or 0, st.get("b", 0) or 0, str(f.get("updated", ""))[:10]))
print("jugadores", len(rows), "| con torre", sum(1 for r in rows if r[2] > 0))
lv = [r[1] for r in rows]
for a, b in ((1, 2), (3, 4), (5, 9), (10, 19), (20, 34), (35, 49), (50, 100)): print("  nivel %d-%d: %d" % (a, b, sum(1 for x in lv if a <= x <= b)))
print("TOP torre (nick, nivel, piso, mazmorras, jefes, último guardado)")
for r in sorted(rows, key=lambda r: -r[2])[:12]: print("  ", r)
print("TOP nivel")
for r in sorted(rows, key=lambda r: -r[1])[:8]: print("  ", r)
w = int((time.time() * 1000 - 5 * 3600e3) // 864e5 + 3) // 7
for ww in (w - 1, w, w + 1):
    try:
        res = call(B + "/torneo/%d/p?pageSize=50" % ww)
        print("torneo semana", ww, [(plain(x["fields"]["n"]), plain(x["fields"]["f"])) for x in res.get("documents", [])][:10])
    except Exception as e: pass
