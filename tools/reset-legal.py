# Regresa una cuenta a como estaba antes de "desbloquear todo" (solo el dueño del proyecto, desde Cloud Shell).
# Uso:  python3 reset-legal.py UID
import json, subprocess, sys, urllib.request

P = "ciudad-onlycrash"
UID = sys.argv[1]
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
DOCS = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/" % P

def call(url, body=None, method="GET"):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, method=method,
                                 headers={"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P})
    return json.load(urllib.request.urlopen(req))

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

def patch(path, new, delete=()):
    mask = "&".join("updateMask.fieldPaths=" + k for k in list(new) + list(delete))
    call(DOCS + path + "?" + mask, {"fields": {k: enc(v) for k, v in new.items()}}, "PATCH")

V = {a: plain(b) for a, b in call(DOCS + "players/" + UID)["fields"].items()}
print("Jugador:", V.get("name"), "· antes: monedas", V.get("coins"), "nivel", (V.get("rpg") or {}).get("lvl"))
look = {k: v for k, v in V["look"].items() if k != "sk"}; look["acc"] = "fundador"
pet = V.get("pet")
if pet: pet = dict(pet); pet["acc"] = ""
new = {"owned": ["none", "fundador"], "look": look, "coins": 1300,
       "rpg": {"lvl": 5, "xp": 401, "sp": 12, "fue": 0, "vel": 0, "def": 0, "vid": 0, "weap": "escoba", "armr": "ropa", "weaps": ["escoba"], "armrs": ["ropa"], "sk": [], "eq": []},
       "furn": ["cama", "planta", "silla"], "pacc": [], "pet": pet, "nets": 3, "loot": {}, "st": {}, "tit": "",
       "cp": ["mariposa"], "cpo": "mariposa"}
patch("players/" + UID, new, delete=["rd", "veh", "vh", "pxp", "pcl", "prem"])
# casa: quitar los muebles que ya no tiene
H = call(DOCS + "houses/" + UID)
items = [plain(x) for x in H["fields"].get("items", {}).get("arrayValue", {}).get("values", [])]
keep, left = [], {"cama": 1, "planta": 1, "silla": 1}
for it in items:
    if left.get(it.get("k"), 0) > 0: left[it["k"]] -= 1; keep.append(it)
patch("houses/" + UID, {"items": keep})
V2 = {a: plain(b) for a, b in call(DOCS + "players/" + UID)["fields"].items()}
print("LISTO ✅ monedas:", V2["coins"], "nivel:", V2["rpg"]["lvl"], "accesorios:", V2["owned"], "mascotas:", V2["cp"], "muebles en casa:", [i["k"] for i in keep])
