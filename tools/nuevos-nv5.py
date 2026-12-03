# Solo lectura: de los jugadores creados cada día, cuántos llegaron a nivel 3, 5 y 10 (para medir el tutorial).
# Uso: python3 tools/nuevos-nv5.py [días=10]
import json, subprocess, sys, datetime, urllib.request
P = "ciudad-onlycrash"; DIAS = int(sys.argv[1]) if len(sys.argv) > 1 else 10
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "select": {"fields": [{"fieldPath": "name"}, {"fieldPath": "created"}, {"fieldPath": "rpg.lvl"}]}, "limit": 5000}}
rows = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H)))
D = {}
for r in rows:
    d = r.get("document")
    if not d: continue
    f = d["fields"]; n = f.get("name", {}).get("stringValue", "")
    if n.lower().startswith("zzprueba"): continue
    c = f.get("created", {}).get("timestampValue")
    if not c: continue
    day = (datetime.datetime.fromisoformat(c.replace("Z", "+00:00")) - datetime.timedelta(hours=5)).date()
    lv = int(f.get("rpg", {}).get("mapValue", {}).get("fields", {}).get("lvl", {}).get("integerValue", 1))
    D.setdefault(day, []).append(lv)
print("día (hora EE.UU.)  nuevos  nv3+  nv5+  nv10+   % que llega a 5")
for day in sorted(D)[-DIAS:]:
    L = D[day]; n = len(L); a = sum(x >= 3 for x in L); b = sum(x >= 5 for x in L); c = sum(x >= 10 for x in L)
    print("%s       %4d   %4d  %4d  %5d   %5.0f%%" % (day, n, a, b, c, 100 * b / n))
print("v191/v192 (tutorial nuevo) salieron el 2026-12-03: compara los días desde ahí con los anteriores.")
