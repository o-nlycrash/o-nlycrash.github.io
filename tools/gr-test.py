# Prueba del cartel con cuentas zzprueba. Uso en Cloud Shell:
#   python3 tools/gr-test.py zzpruebagr1 regalo   -> simula un regalo del creador (500 monedas en "paid" + un arma en "prem")
#   python3 tools/gr-test.py zzpruebagr2 compra   -> simula un pago real (lo marca en compradores, como hace el servidor)
#   python3 tools/gr-test.py zzpruebagr1 ver      -> muestra el cartel, si está en compradores y su título
#   python3 tools/gr-test.py zzpruebagr2 limpiar  -> lo quita de compradores y del cartel
import json, re, subprocess, sys, urllib.request, datetime
P = "ciudad-onlycrash"; nick = sys.argv[1].lower(); op = sys.argv[2]
if not re.match(r"^zzprueba", nick): print("solo cuentas zzprueba"); sys.exit(1)
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def call(url, body=None, method=None):
    try:
        t = urllib.request.urlopen(urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H, method=method)).read()
        return json.loads(t) if t else {}
    except urllib.error.HTTPError as e: return {"HTTP": e.code}
uid = call(B + "/names/" + nick).get("fields", {}).get("uid", {}).get("stringValue")
if not uid: print("no existe", nick); sys.exit(1)
now = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")
if op == "regalo":
    p = call(B + "/players/" + uid)["fields"]
    paid = int(p.get("paid", {}).get("integerValue", 0)) + 500
    prem = p.get("prem", {"arrayValue": {}})["arrayValue"].get("values", []) + [{"stringValue": "w_dragonsw"}]
    call(B + "/players/" + uid + "?updateMask.fieldPaths=paid&updateMask.fieldPaths=prem", {"fields": {"paid": {"integerValue": str(paid)}, "prem": {"arrayValue": {"values": prem}}}}, "PATCH")
    call(B + "/comprasMon", {"fields": {"u": {"stringValue": uid}, "k": {"stringValue": "regalo-creador"}, "c": {"integerValue": "500"}, "at": {"timestampValue": now}}})
    print("REGALO SIMULADO a", nick)
elif op == "compra":
    call(B + "/compradores/" + uid, {"fields": {"n": {"integerValue": "1"}, "c": {"integerValue": "0"}, "t": {"timestampValue": now}}}, "PATCH")
    print("COMPRA SIMULADA (compradores) para", nick)
elif op == "tit":
    call(B + "/players/" + uid + "?updateMask.fieldPaths=tit", {"fields": {"tit": {"stringValue": "benef"}}}, "PATCH"); print("TÍTULO benef PUESTO a", nick)
elif op == "borrarcompras":
    rows = call(B + ":runQuery", {"structuredQuery": {"from": [{"collectionId": "comprasMon"}], "where": {"fieldFilter": {"field": {"fieldPath": "u"}, "op": "EQUAL", "value": {"stringValue": uid}}}}})
    for r in rows:
        d = r.get("document")
        if d: call("https://firestore.googleapis.com/v1/" + d["name"], method="DELETE"); print("BORRADO registro de prueba", d["name"].split("/")[-1])
    call(B + "/compradores/" + uid, method="DELETE"); call(B + "/gracias/" + uid, method="DELETE")
elif op == "limpiar":
    call(B + "/compradores/" + uid, method="DELETE"); call(B + "/gracias/" + uid, method="DELETE"); print("LIMPIO", nick)
g = call(B + "/gracias?pageSize=100").get("documents", [])
p = call(B + "/players/" + uid).get("fields", {})
print("CARTEL:", [d["fields"]["n"]["stringValue"] for d in g])
print(nick, "| en compradores:", "HTTP" not in call(B + "/compradores/" + uid), "| en cartel:", any(d["name"].endswith(uid) for d in g),
      "| tit:", p.get("tit", {}).get("stringValue", ""), "| paid:", p.get("paid", {}).get("integerValue", 0), "| paidSeen:", p.get("paidSeen", {}).get("integerValue", 0), "| coins:", p.get("coins", {}).get("integerValue", 0))
print("FINT")
