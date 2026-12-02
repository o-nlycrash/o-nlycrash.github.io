# Solo lectura: lista los reportes recientes del juego (sin fotos). Uso en Cloud Shell: python3 reportes.py [n]
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"; N = int(sys.argv[1]) if len(sys.argv) > 1 else 60
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    return x
q = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "orderBy": [{"field": {"fieldPath": "t"}, "direction": "DESCENDING"}], "limit": N,
     "select": {"fields": [{"fieldPath": f} for f in ["n", "tipo", "txt", "info", "t"]]}}}
rows = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(q).encode(), headers=H)))
for r in rows:
    d = r.get("document")
    if not d: continue
    f = {k: plain(v) for k, v in d.get("fields", {}).items()}
    print("|".join([d["name"].split("/")[-1][:20], str(f.get("t", ""))[5:16], f.get("tipo", ""), f.get("n", ""), str(f.get("txt", "")).replace("\n", " ")[:160], str(f.get("info", ""))[:60]]))
