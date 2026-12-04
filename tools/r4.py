# diagnóstico temporal: quién tuvo guardados del personaje rechazados (últimas horas)
import json, subprocess, sys, urllib.request, collections
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
url = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P
body = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "orderBy": [{"field": {"fieldPath": "t"}, "direction": "DESCENDING"}], "limit": 1500}}
rows = json.load(urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode(), headers=H)))
C = collections.defaultdict(lambda: [0, "", "", set()])
for r in rows:
    d = r.get("document")
    if not d: continue
    f = {a: next(iter(v.values()), "") for a, v in d["fields"].items()}
    t = str(f.get("t", ""))
    if t < (sys.argv[1] if len(sys.argv) > 1 else "2026-12-03T00"): continue
    txt = str(f.get("txt", ""))
    if f.get("tipo") not in ("guardado2", "compra", "auto", "error"): continue
    c = C[f.get("n", "?")]; c[0] += 1; c[1] = c[1] or t; c[2] = t; c[3].add(f.get("tipo") + ":" + txt[:40])
for n, c in sorted(C.items(), key=lambda x: -x[1][0])[:30]:
    print(n, c[0], "| primero", c[2][5:16], "| último", c[1][5:16], "|", "; ".join(sorted(c[3]))[:150])
