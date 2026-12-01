# Revisa las compras rechazadas recientes y dice si el jugador perdió monedas sin recibir lo que compró.
# Uso: python3 tools/compras-fallidas.py [horas]          (solo muestra)
#      python3 tools/compras-fallidas.py [horas] --fix    (le entrega el objeto que pagó y no recibió)
import json, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"
HRS = float(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1][0].isdigit() else 48
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def plain(v):
    k, x = next(iter(v.items()))
    if k == "mapValue": return {a: plain(b) for a, b in x.get("fields", {}).items()}
    if k == "arrayValue": return [plain(b) for b in x.get("values", [])]
    if k == "integerValue": return int(x)
    if k == "doubleValue": return float(x)
    if k == "nullValue": return None
    return x
def enc(v):
    if isinstance(v, bool): return {"booleanValue": v}
    if isinstance(v, int): return {"integerValue": str(v)}
    if isinstance(v, float): return {"doubleValue": v}
    if isinstance(v, str): return {"stringValue": v}
    if v is None: return {"nullValue": None}
    if isinstance(v, list): return {"arrayValue": {"values": [enc(x) for x in v]}}
    return {"mapValue": {"fields": {k: enc(x) for k, x in v.items()}}}
since = datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=HRS)
body = {"structuredQuery": {"from": [{"collectionId": "reportes"}], "where": {"fieldFilter": {"field": {"fieldPath": "tipo"}, "op": "EQUAL", "value": {"stringValue": "compra"}}}, "limit": 500}}
rows = json.load(urllib.request.urlopen(urllib.request.Request(B + ":runQuery", data=json.dumps(body).encode(), headers=H)))
seen = {}
for r in rows:
    d = r.get("document")
    if not d: continue
    f = {a: plain(b) for a, b in d["fields"].items()}
    t = datetime.datetime.fromisoformat(str(f.get("t")).replace("Z", "+00:00"))
    if t < since: continue
    try:
        sent = json.loads(str(f["obj"]).replace("enviado ", "", 1)); srv = json.loads(str(f["on"]).replace("servidor ", "", 1))
    except Exception:
        continue
    uid = f.get("u"); key = None
    sr, nr = srv.get("rpg") or {}, sent.get("rpg") or {}
    for fld in ("weaps", "armrs", "sk"):
        nw = [x for x in (nr.get(fld) or []) if x not in (sr.get(fld) or [])]
        if nw: key = (fld, nw[-1])
    for fld in ("owned", "furn", "pacc", "cp", "veh"):
        nw = [x for x in (sent.get(fld) or []) if x not in (srv.get(fld) or [])]
        if nw: key = (fld, nw[-1])
    if not key: continue
    seen.setdefault((uid, key), (f.get("n"), t, srv.get("coins"), sent.get("coins"), f.get("txt")))
fixes = 0
for (uid, (fld, item)), (name, t, c0, c1, txt) in sorted(seen.items(), key=lambda x: x[1][1]):
    doc = json.load(urllib.request.urlopen(urllib.request.Request(B + "/players/" + uid, headers=H)))
    O = {a: plain(b) for a, b in doc["fields"].items()}
    rpg = O.get("rpg") or {}
    has = item in ((rpg.get(fld) or []) if fld in ("weaps", "armrs", "sk") else (O.get(fld) or []))
    price = (c0 or 0) - (c1 or 0)
    lost = (not has) and O.get("coins", 0) <= (c1 or 0) + 50
    print(("PERDIÓ  " if lost else "ok      ") + "%s %s %s %s precio~%s monedas ahora %s · %s" % (name, uid, fld, item, price, O.get("coins"), str(txt)[:60]))
    if lost and "--fix" in sys.argv:
        if fld in ("weaps", "armrs", "sk"):
            rpg[fld] = (rpg.get(fld) or []) + [item]; upd = {"rpg": rpg}; mask = ["rpg"]
        else:
            upd = {fld: (O.get(fld) or []) + [item]}; mask = [fld]
        upd["updated"] = {"__ts__": True}
        fields = {k: enc(v) for k, v in upd.items() if k != "updated"}
        fields["updated"] = {"timestampValue": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")}
        q = "&".join("updateMask.fieldPaths=" + m for m in mask + ["updated"])
        urllib.request.urlopen(urllib.request.Request(B + "/players/" + uid + "?" + q, data=json.dumps({"fields": fields}).encode(), headers=H, method="PATCH"))
        fixes += 1; print("        -> entregado", item)
print("listo", fixes, "entregados")
