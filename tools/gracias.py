# Revisa el cartel de agradecimiento: quién pagó (payments) y quién está en el cartel (gracias).
# Uso en Cloud Shell: python3 tools/gracias.py
import json, subprocess, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def call(url, body=None):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H)))
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    return x
g = call(B + "/gracias?pageSize=100").get("documents", [])
print("EN EL CARTEL:", [(d["name"].split("/")[-1][:8], plain(d["fields"].get("n", {"stringValue": "?"})), d["fields"].get("t", {}).get("timestampValue")) for d in g])
rows = call(B + ":runQuery", {"structuredQuery": {"from": [{"collectionId": "payments"}], "limit": 100}})
seen = {}
for r in rows:
    d = r.get("document")
    if not d: continue
    f = {k: plain(v) for k, v in d["fields"].items()}
    if f.get("status") == "paid":
        u = f.get("uid") or f.get("u")
        seen.setdefault(u, []).append((f.get("pack") or f.get("id"), f.get("nick") or f.get("name")))
for u, L in seen.items():
    try:
        p = call(B + "/players/" + u)["fields"]
        print("PAGÓ:", u[:8], L, "| nick:", plain(p.get("name", {"stringValue": "?"})), "| paid:", plain(p.get("paid", {"integerValue": "0"})), "| paidSeen:", plain(p.get("paidSeen", {"integerValue": "0"})), "| prem:", plain(p.get("prem", {"arrayValue": {}})), "| updated:", p.get("updated", {}).get("timestampValue"))
    except Exception as e:
        print("PAGÓ:", u, L, "(no se pudo leer el jugador)", e)
# --add: pone en el cartel a los que pagaron y todavía no salen (menos el creador)
import sys, datetime
if "--add" in sys.argv:
    ya = {d["name"].split("/")[-1] for d in g}
    for u in seen:
        if not u or u in ya or u.startswith("BqVlkuZv"): continue
        p = call(B + "/players/" + u)["fields"]; n = plain(p.get("name", {"stringValue": ""}))
        if not n: continue
        body = {"fields": {"n": {"stringValue": n}, "t": {"timestampValue": datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")}}}
        urllib.request.urlopen(urllib.request.Request(B + "/gracias/" + u, data=json.dumps(body).encode(), headers=H, method="PATCH"))
        print("AGREGADO AL CARTEL:", n)
