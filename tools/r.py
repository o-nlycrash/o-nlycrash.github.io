# diagnóstico temporal: diferencias entre lo que manda el juego y lo que tiene el servidor (último guardado rechazado)
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
url = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P
who = sys.argv[1]
body = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "orderBy": [{"field": {"fieldPath": "t"}, "direction": "DESCENDING"}], "limit": 400}}
rows = json.load(urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode(), headers=H)))
n = 0
for r in rows:
    d = r.get("document")
    if not d: continue
    f = {a: next(iter(v.values()), "") for a, v in d["fields"].items()}
    if who.lower() not in str(f.get("n", "")).lower(): continue
    if f.get("tipo") not in ("guardado2", "compra"): continue
    n += 1
    if n > 2: break
    def js(s, pre):
        s = str(s or "")
        i = s.find("{")
        try: return json.loads(s[i:])
        except Exception as e: return {"_err": str(e)[:60], "_len": len(s)}
    a = js(f.get("obj"), "enviado"); b = js(f.get("on"), "servidor")
    print("==", f.get("t"), f.get("tipo"), f.get("txt")[:90])
    for top in sorted(set(a) | set(b)):
        if top in ("rpg", "loot") and isinstance(a.get(top), dict) and isinstance(b.get(top), dict):
            A, B = a[top], b[top]
            for k in sorted(set(A) | set(B)):
                if json.dumps(A.get(k), sort_keys=True) != json.dumps(B.get(k), sort_keys=True):
                    print("  ", top + "." + k, "| juego:", json.dumps(A.get(k))[:160], "| servidor:", json.dumps(B.get(k))[:160])
        elif json.dumps(a.get(top), sort_keys=True) != json.dumps(b.get(top), sort_keys=True):
            print("  ", top, "| juego:", json.dumps(a.get(top))[:120], "| servidor:", json.dumps(b.get(top))[:120])
