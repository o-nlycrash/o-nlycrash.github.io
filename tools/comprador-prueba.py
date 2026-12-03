# Prueba del Mercado de bichos como un SEGUNDO jugador (comprador), por el mismo camino que el juego.
# Crea un usuario anónimo nuevo, le hace un personaje de prueba con monedas y compra el bicho que vende @vendedor.
# Uso: python3 tools/comprador-prueba.py zzprueba6        (al final borra al comprador de prueba)
import json, subprocess, sys, urllib.request, urllib.error
P = "ciudad-onlycrash"; KEY = "AIzaSyC-jg-0ZUwjVeDyP_8EWNSMPf6KNDFaXyQ"; seller = sys.argv[1].lower()
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
AH = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def req(url, body=None, h=None, method=None):
    r = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=h or {"Content-Type": "application/json"}, method=method)
    try: return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e: return {"HTTP": e.code, "err": e.read().decode()[:400]}
# 1) usuario anónimo nuevo
au = req("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + KEY, {"returnSecureToken": True})
uid, idt = au["localId"], au["idToken"]; print("comprador uid", uid)
# 2) su personaje de prueba (con 3000 monedas)
doc = {"fields": {"name": {"stringValue": "zzprueba7"}, "nameLower": {"stringValue": "zzprueba7"}, "coins": {"integerValue": "3000"},
       "bichos": {"arrayValue": {}}, "dex": {"arrayValue": {}}, "rpg": {"mapValue": {"fields": {"lvl": {"integerValue": "6"}}}}}}
req(B + "/players/" + uid, doc, AH, "PATCH")
call = lambda d: req("https://us-central1-%s.cloudfunctions.net/mercadoBicho" % P, {"data": d}, {"Content-Type": "application/json", "Authorization": "Bearer " + idt})
# 3) ver la lista y comprar lo del vendedor
L = call({"a": "lista"}); op = (L.get("result") or {}).get("open", [])
print("a la venta:", [(x["sn"], x["b"]["s"], x["p"]) for x in op])
mine = [x for x in op if x["sn"].lower() == seller]
if not mine: print("no hay nada de", seller); sys.exit()
it = mine[0]
print("compra 1:", json.dumps(call({"a": "comprar", "mid": it["id"]}))[:300])
print("compra 2 (la misma otra vez, debe fallar):", json.dumps(call({"a": "comprar", "mid": it["id"]}))[:200])
v = req(B + "/players/" + uid, None, AH)["fields"]
print("comprador ahora: monedas", v["coins"]["integerValue"], "bichos", [b["mapValue"]["fields"]["s"]["stringValue"] for b in v["bichos"]["arrayValue"].get("values", [])])
# 4) borrar al comprador de prueba
req(B + "/players/" + uid, None, AH, "DELETE"); print("comprador de prueba borrado"); print("FINCP")
