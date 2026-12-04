# Solo lectura: nivel, baúl y botín de jugadores. Uso: python3 tools/baul-ver.py UID [UID...]
import json, subprocess, sys, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "X-Goog-User-Project": P}
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k in ("integerValue",): return int(x)
    return x
for u in sys.argv[1:]:
    d = json.load(urllib.request.urlopen(urllib.request.Request("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/players/%s" % (P, u), headers=H)))
    f = {k: plain(v) for k, v in d["fields"].items()}
    x3 = f.get("x3", {}) or {}
    print("==", f.get("name"), "nivel", (f.get("rpg") or {}).get("lvl"), "monedas", f.get("coins"))
    print("  baúl:", json.dumps(x3.get("baul", {}), ensure_ascii=False)[:400])
    L = f.get("loot", {}) or {}
    print("  botín (más de 100):", {k: v for k, v in L.items() if isinstance(v, int) and v > 100})
