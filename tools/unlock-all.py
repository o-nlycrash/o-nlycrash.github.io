# Desbloquea todo para una cuenta (solo el dueño del proyecto puede correrlo, desde Cloud Shell).
# Uso:  python3 unlock-all.py UID
import json, subprocess, sys, urllib.request

P = "ciudad-onlycrash"
UID = sys.argv[1]
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
BASE = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/players/%s" % (P, UID)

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

ALL = {"acc":["gorra","mono","flor","gorrolana","bandana","lentes","audif","chef","sombrero","gafasneon","orejasgato","mochila","cuernos","aureola","mascara","corona","casco","fundador","capa","alas","aura","diamante","pase_gafas","pase_capa","pase_alas","pase_aura","pase_corona","gorrofiesta","antenas","gafascorazon","bufanda","ninja","bruja","gorrapirata","tiara","vikingo"],
 "skins":["sk_zombie","sk_ninja","sk_pirata","sk_princesa","sk_astronauta","sk_dino","sk_robot","sk_heroe"],
 "weaps":["escoba","daga","bate","espada","nunchaku","hacha","lanza","guadana","fuego","katana","martillo","honda","bumeran","arco","shuriken","ballesta","varita","confeti","trueno"],
 "armrs":["ropa","cuero","hierro","oro","diamante"],"sk":["onda","cura","escudo","hielo","meteoros","cadena","torbellino"],
 "prem":["dragon","pase1","pet_unicornio","pet_dragoncito","pet_fenix"],"cp":["mariposa","conejo","perico","buho","zorro","lobo"],"veh":["patineta","bici","moto"],
 "furn":["cama","sillon","mesa","silla","tele","planta","alfombra","lampara","estante","refri","consola","pecera","neon","dj","trofeo","jacuzzi","trono","cactus","cuadro","reloj","arbolito","sofagrande","tocadiscos","hamaca","arcade","chimenea","billar","piano","cohete"],
 "pacc":["mono","panuelo","collar","gorrito","lentesp","capita","coronita","alitas"]}

d = call(BASE); V = {a: plain(b) for a, b in d["fields"].items()}
print("Jugador:", V.get("name"))
add = lambda cur, new: list(cur or []) + [x for x in new if x not in (cur or [])]
owned = add(V.get("owned", ["none"]), ALL["acc"] + ALL["skins"])
r = dict(V.get("rpg") or {"lvl":1,"xp":0,"sp":0,"fue":0,"vel":0,"def":0,"vid":0,"weap":"escoba","armr":"ropa","weaps":["escoba"],"armrs":["ropa"]})
r["lvl"] = max(r.get("lvl", 1), 25); r["xp"] = 0
spent = sum(r.get(k, 0) for k in ("fue", "vel", "def", "vid"))
r["sp"] = max(0, (r["lvl"] - 1) * 3 - spent)
r["weaps"] = add(r.get("weaps"), ALL["weaps"]); r["armrs"] = add(r.get("armrs"), ALL["armrs"]); r["sk"] = add(r.get("sk"), ALL["sk"])
fc = {}
for k in V.get("furn", []): fc[k] = fc.get(k, 0) + 1
furn = list(V.get("furn", [])) + [k for k in ALL["furn"] if k not in fc]
new = {"owned": owned, "rpg": r, "prem": add(V.get("prem"), ALL["prem"]), "cp": add(V.get("cp"), ALL["cp"]),
       "veh": add(V.get("veh"), ALL["veh"]), "furn": furn[:80], "pacc": add(V.get("pacc"), ALL["pacc"])[:10],
       "nets": 500, "rd": {"s": 200, "u": 200, "m": 50}, "coins": max(V.get("coins", 0), 1000000), "pxp": max(V.get("pxp", 0), 5000)}
mask = "&".join("updateMask.fieldPaths=" + k for k in new)
call(BASE + "?" + mask, {"fields": {k: enc(v) for k, v in new.items()}}, "PATCH")
d = call(BASE); V2 = {a: plain(b) for a, b in d["fields"].items()}
print("LISTO ✅ owned:", len(V2["owned"]), "armas:", len(V2["rpg"]["weaps"]), "nivel:", V2["rpg"]["lvl"], "monedas:", V2["coins"], "prem:", V2["prem"], "mascotas:", V2["cp"])
