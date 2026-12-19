#!/usr/bin/env python3
"""Genera data/arenal_sector.json: sector de ciudad desertica con piramide escalonada,
plaza con fuente, calles, casas de arenisca (varias de dos pisos) y una tumba en Z -1 con
dos entradas. Al final valida que todo suelo caminable sea alcanzable desde el spawn
(pasando por escaleras y huecos) y que ningun objeto tape puertas o escaleras.

Convencion de pisos: Z 0 = superficie, +1 = arriba, -1 = subsuelo.
Uso:  python3 tools/gen_sample_map.py   (desde la carpeta z2d/)
"""
import json
import os
import random
import sys
from collections import deque

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
with open(os.path.join(ROOT, "data", "tileset.json"), encoding="utf-8") as f:
    TS = json.load(f)
ID = {t["name"]: t["id"] for t in TS["tiles"]}
DEF = {t["id"]: t for t in TS["tiles"]}

W, H = 80, 64
rng = random.Random(1219)
tiles = {}   # (x, y, z) -> [ids]
links = {}   # (x,y,z) -> (x,y,z)
keep_clear = set()   # (x,y,z) que no deben tener decoracion (puertas, escaleras, aterrizajes)


def put(x, y, z, *names):
    tiles[(x, y, z)] = [ID[n] for n in names]


def add(x, y, z, name):
    tiles.setdefault((x, y, z), []).append(ID[name])


def rect(x0, y0, x1, y1):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            yield x, y


def link(a, b):
    links[tuple(a)] = tuple(b)
    keep_clear.add(tuple(a)); keep_clear.add(tuple(b))


def clear_around(x, y, z, r=1):
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            keep_clear.add((x + dx, y + dy, z))


# ------------------------------------------------------------------ superficie
for x, y in rect(0, 0, W - 1, H - 1):
    r = rng.random()
    put(x, y, 0, "sand" if r < 0.68 else "sand_b" if r < 0.9 else "sand_c")
for x, y in rect(0, 0, W - 1, H - 1):                 # borde limpio del mapa: acantilado
    if x in (0, W - 1) or y in (0, H - 1):
        put(x, y, 0, "sand", "cliff")

for x, y in rect(1, 30, W - 2, 34):                   # calle principal este-oeste
    put(x, y, 0, "paving")
for x, y in rect(37, 35, 43, H - 2):                  # avenida norte-sur hacia el sur
    put(x, y, 0, "paving")
for x, y in rect(34, 20, 46, 29):                     # plaza frente a la piramide
    put(x, y, 0, "paving")

# ------------------------------------------------------------------ piramide
CX = 40
S = [(30, 5, 50, 19), (32, 7, 48, 17), (34, 9, 46, 15), (36, 11, 44, 13)]
for x, y in rect(*S[0]):
    put(x, y, 0, "sand", "wall_pyramid")
for k in range(1, 5):
    for x, y in rect(*S[k - 1]):
        put(x, y, k, "pyr_top")
    if k < 4:
        for x, y in rect(*S[k]):
            put(x, y, k, "pyr_top", "wall_pyramid")
# escaleras: subir por la cara sur, bajar un paso mas al norte del tramo anterior
for (up, to_up, dn, to_dn) in [
    ((CX, 20, 0), (CX, 18, 1), (CX, 19, 1), (CX, 21, 0)),
    ((CX, 17, 1), (CX, 16, 2), (CX, 17, 2), (CX, 18, 1)),
    ((CX, 15, 2), (CX, 14, 3), (CX, 15, 3), (CX, 16, 2)),
    ((CX, 13, 3), (CX, 12, 4), (CX, 13, 4), (CX, 14, 3)),
]:
    put(*up, "stairs_up");   link(up, to_up)
    put(*dn, "stairs_down"); link(dn, to_dn)
add(CX, 11, 4, "altar")
for x, y in ((36, 11), (44, 11), (36, 13), (44, 13)):
    add(x, y, 4, "statue")
clear_around(CX, 21, 0)

# ------------------------------------------------------------------ casas
houses = []


def house(x0, y0, x1, y1, door, floors=1, stairs=None):
    """Casa de arenisca. Muros en el borde, suelo dentro, techo en el piso 'floors'."""
    houses.append((x0, y0, x1, y1))
    for f in range(floors):
        for x, y in rect(x0, y0, x1, y1):
            if x in (x0, x1) or y in (y0, y1):
                put(x, y, f, *(("sand", "wall_sandstone") if f == 0 else ("wall_sandstone",)))
            else:
                put(x, y, f, "wood_floor")
    put(door[0], door[1], 0, "wood_floor", "door_closed")
    ix = door[0] + (1 if door[0] == x0 else -1 if door[0] == x1 else 0)
    iy = door[1] + (1 if door[1] == y0 else -1 if door[1] == y1 else 0)
    clear_around(ix, iy, 0)
    clear_around(door[0], door[1], 0)
    for x, y in rect(x0, y0, x1, y1):
        put(x, y, floors, "roof_tile")
    if stairs:
        sx, sy = stairs
        put(sx, sy, 0, "stairs_up");   link((sx, sy, 0), (sx, sy + 1, 1))
        put(sx, sy, 1, "stairs_down"); link((sx, sy, 1), (sx, sy + 1, 0))
        for f in (0, 1):
            clear_around(sx, sy, f)
            clear_around(sx, sy + 1, f)
    # mobiliario en las esquinas interiores libres (nunca junto a puertas ni escaleras)
    corners = [(x0 + 1, y0 + 1), (x1 - 1, y0 + 1), (x0 + 1, y1 - 1), (x1 - 1, y1 - 1)]
    names = ["crate", "barrel", "crate", "barrel"]
    rng.shuffle(names)
    for (cx, cy), n in zip(corners, names):
        if (cx, cy, 0) not in keep_clear and rng.random() < 0.8:
            add(cx, cy, 0, n)
    if floors > 1:
        for cx, cy in corners:
            if (cx, cy, 1) not in keep_clear:
                add(cx, cy, 1, "chest")
                break


# norte de la calle (muro sur en y=29)
house(3, 19, 12, 29, (7, 29), 2, (5, 21))
house(15, 22, 25, 29, (20, 29), 2, (17, 24))
house(28, 23, 32, 29, (30, 29))
house(48, 23, 52, 29, (50, 29))
house(55, 20, 65, 29, (60, 29), 2, (57, 22))
house(68, 22, 76, 29, (72, 29))
# sur de la calle (muro norte en y=35)
house(3, 35, 13, 45, (8, 35), 2, (5, 37))
house(16, 35, 26, 43, (21, 35))
house(29, 35, 36, 44, (32, 35), 2, (31, 37))
house(44, 35, 52, 44, (48, 35))
house(55, 35, 66, 46, (60, 35), 2, (57, 37))
house(69, 35, 76, 43, (72, 35))
# a lo largo de la avenida, puertas laterales
house(29, 49, 36, 58, (36, 53))
house(44, 49, 51, 58, (44, 53))

# ------------------------------------------------------------------ entradas a la tumba (mastabas en la plaza)
for ex in (36, 44):
    for x, y in ((ex - 1, 21), (ex, 21), (ex + 1, 21), (ex - 1, 22), (ex + 1, 22)):
        put(x, y, 0, "paving", "wall_sandstone")
    put(ex, 22, 0, "hole_stairs")
    link((ex, 22, 0), (ex, 24, -1))
    clear_around(ex, 23, 0)

# ------------------------------------------------------------------ plaza y exteriores
add(40, 25, 0, "fountain")
for x, y in ((37, 27), (43, 27)):
    add(x, y, 0, "stall")
for x, y in ((34, 24), (46, 24)):
    add(x, y, 0, "obelisk")
for x, y in ((34, 20), (46, 20), (34, 29), (46, 29)):
    add(x, y, 0, "palm")
# palmeras junto a la calle
for x in range(5, W - 4, 9):
    if (x, 30, 0) not in keep_clear and not (37 <= x <= 43):
        add(x, 30, 0, "palm")


def near_building(x, y):
    for (x0, y0, x1, y1) in houses + [(29, 4, 51, 20)]:
        if x0 - 2 <= x <= x1 + 2 and y0 - 2 <= y <= y1 + 2:
            return True
    return False


def free_sand(x, y):
    t = tiles.get((x, y, 0))
    return bool(t) and len(t) == 1 and t[0] in (ID["sand"], ID["sand_b"], ID["sand_c"])


for name, n in (("palm", 30), ("cactus", 20), ("rock", 28)):
    placed = tries = 0
    while placed < n and tries < 6000:
        tries += 1
        x, y = rng.randrange(2, W - 2), rng.randrange(2, H - 2)
        if free_sand(x, y) and not near_building(x, y) and not (34 <= x <= 46 and y <= 34):
            add(x, y, 0, name)
            placed += 1

# ------------------------------------------------------------------ tumba (Z -1)
TOMB = [
    (33, 23, 38, 28),   # RA sala oeste de entrada
    (42, 23, 47, 28),   # RB sala este de entrada
    (39, 26, 41, 26),   # paso central entre RA y RB
    (40, 19, 40, 25),   # corredor norte
    (34, 9, 46, 18),    # sala del altar bajo la piramide
    (22, 26, 32, 26),   # corredor oeste
    (10, 20, 21, 32),   # sala oeste
    (48, 26, 58, 26),   # corredor este
    (59, 20, 70, 32),   # sala este
    (40, 27, 40, 33),   # corredor sur
    (32, 34, 48, 44),   # sala sur
]
for r in TOMB:
    for x, y in rect(*r):
        put(x, y, -1, "tomb_floor")
floor_set = {(x, y) for (x, y, z) in tiles if z == -1}
for (x, y) in list(floor_set):
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            p = (x + dx, y + dy)
            if p not in floor_set and (p[0], p[1], -1) not in tiles:
                put(p[0], p[1], -1, "wall_tomb")
for (x, y) in ((39, 26), (41, 26), (40, 25), (32, 26), (48, 26), (40, 27)):
    put(x, y, -1, "tomb_floor", "door_closed")
    clear_around(x, y, -1)
for ex in (36, 44):                                    # salidas hacia la plaza
    put(ex, 23, -1, "stairs_up")
    link((ex, 23, -1), (ex, 23, 0))
    clear_around(ex, 24, -1)
# decoracion
dec = {
    "brazier": [(33, 24), (38, 24), (42, 24), (47, 24), (33, 27), (38, 27), (42, 27), (47, 27),
                (35, 10), (45, 10), (35, 17), (45, 17), (11, 21), (20, 21), (11, 31), (20, 31),
                (60, 21), (69, 21), (60, 31), (69, 31), (33, 35), (47, 35), (33, 43), (47, 43)],
    "pillar": [(37, 11), (43, 11), (37, 16), (43, 16), (36, 37), (44, 37), (36, 41), (44, 41)],
    "sarcophagus": [(13, 23), (17, 23), (13, 29), (17, 29), (15, 26), (62, 23), (66, 23), (62, 29), (66, 29),
                    (38, 14), (42, 14), (35, 39), (45, 39), (40, 39)],
    "chest": [(11, 25), (20, 27), (60, 25), (69, 27), (65, 26), (34, 43), (46, 43)],
}
for name, pts in dec.items():
    for x, y in pts:
        if (x, y, -1) not in tiles or ID["tomb_floor"] not in tiles[(x, y, -1)]:
            continue                      # fuera de las salas: se omite
        if (x, y, -1) in keep_clear:
            if name == "brazier":
                continue                  # los braseros se omiten si estorban a una puerta/escalera
            raise SystemExit("decoracion %s en %s tapa un paso" % (name, (x, y)))
        add(x, y, -1, name)
add(40, 11, -1, "altar")

# ------------------------------------------------------------------ validacion
GROUND = {"ground", "roof", "stairs_up", "stairs_down"}


def walkable(p):
    ids = tiles.get(p)
    if not ids:
        return False
    ds = [DEF[i] for i in ids]
    return any(d["kind"] in GROUND and d.get("walk") for d in ds) and not any(d.get("solid") for d in ds)


def check():
    spawn = (40, 28, 0)
    assert walkable(spawn), "spawn no caminable"
    seen = {spawn}
    q = deque([spawn])
    while q:
        x, y, z = q.popleft()
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                if not dx and not dy:
                    continue
                n = (x + dx, y + dy, z)
                if n in seen or not walkable(n):
                    continue
                if dx and dy and not (walkable((x + dx, y, z)) and walkable((x, y + dy, z))):
                    continue
                seen.add(n)
                if n in links:
                    d = links[n]
                    assert walkable(d), "destino de enlace no caminable: %s -> %s" % (n, d)
                    assert d not in links, "destino de enlace es otro enlace: %s -> %s" % (n, d)
                    if d not in seen:
                        seen.add(d)
                        q.append(d)
                else:
                    q.append(n)
    allw = {p for p in tiles if walkable(p)}
    bad = sorted(allw - seen)
    if bad:
        raise SystemExit("hay %d casillas caminables inalcanzables, p.ej. %s" % (len(bad), bad[:10]))
    # ida y vuelta: desde cualquier casilla alcanzable se debe poder volver al spawn (nadie queda atrapado)
    rev = {}
    for n in seen:
        x, y, z = n
        outs = []
        if n in links:
            outs.append(links[n])
        else:
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    m = (x + dx, y + dy, z)
                    if (dx or dy) and m in seen and walkable(m):
                        if dx and dy and not (walkable((x + dx, y, z)) and walkable((x, y + dy, z))):
                            continue
                        outs.append(m)
        for m in outs:
            rev.setdefault(m, []).append(n)
    back = {spawn}
    q = deque([spawn])
    while q:
        for m in rev.get(q.popleft(), []):
            if m not in back:
                back.add(m); q.append(m)
    trapped = sorted(seen - back)
    if trapped:
        raise SystemExit("hay %d casillas desde las que no se puede volver al spawn, p.ej. %s" % (len(trapped), trapped[:10]))
    for p, ids in tiles.items():
        if any(DEF[i]["kind"] == "door" for i in ids):
            assert p in seen, "puerta inalcanzable %s" % (p,)
    return len(allw)


nwalk = check()

zs = [z for (_, _, z) in tiles]
out = {
    "format": "z2d-map", "version": 1,
    "name": "Arenal - sector inicial (muestra)",
    "bounds": {"minX": 0, "minY": 0, "maxX": W - 1, "maxY": H - 1, "minZ": min(zs), "maxZ": max(zs)},
    "spawn": [40, 28, 0],
    "meta": {"floorNames": {"-1": "Tumba", "0": "Superficie", "1": "Piso 1", "2": "Piso 2", "3": "Piso 3", "4": "Cima"}},
    "tiles": [[x, y, z, ids] for (x, y, z), ids in sorted(tiles.items(), key=lambda kv: (kv[0][2], kv[0][1], kv[0][0]))],
    "links": [{"from": list(a), "to": list(b)} for a, b in links.items()],
}
dest = os.path.join(ROOT, "data", "arenal_sector.json")
with open(dest, "w", encoding="utf-8") as f:
    json.dump(out, f, separators=(",", ":"))
print("escrito %s: %d tiles, %d enlaces, pisos %d..%d, %d casillas caminables (todas alcanzables y con vuelta al spawn)" % (
    dest, len(tiles), len(links), min(zs), max(zs), nwalk))
