# Muestra las últimas compras que pasaron por la "puerta única" (función comprar).
# Uso: python3 tools/compras-mon.py [N]
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"; N = int(sys.argv[1]) if len(sys.argv) > 1 else 15
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
q = {"structuredQuery": {"from": [{"collectionId": "comprasMon"}], "limit": 300}}
rr = json.load(urllib.request.urlopen(urllib.request.Request("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents:runQuery" % P, data=json.dumps(q).encode(), headers=H)))
docs = [x["document"] for x in rr if "document" in x]
def val(v):
    for k in ("stringValue", "integerValue", "doubleValue", "booleanValue", "timestampValue"):
        if k in v: return v[k]
    if "arrayValue" in v: return [val(x) for x in v["arrayValue"].get("values", [])]
    if "mapValue" in v: return {k: val(x) for k, x in v["mapValue"].get("fields", {}).items()}
    return None
docs.sort(key=lambda d: d.get("createTime", ""))
print("total:", len(docs))
for d in docs[-N:]:
    f = {k: val(v) for k, v in d.get("fields", {}).items()}
    print(d.get("createTime", "")[:19], json.dumps(f, ensure_ascii=False)[:300])
print("FINCM")
