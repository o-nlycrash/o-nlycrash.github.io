#!/usr/bin/env python3
"""Genera el mapa de muestra data/arenal_sector.json (sector de desierto con
piramide escalonada, calles, casas de arenisca y bajada a una tumba en Z -1).

Convencion de pisos: Z 0 = superficie, +1 = pisos de arriba, -1 = subsuelo.
Uso:  python3 tools/gen_sample_map.py   (desde la carpeta z2d/)
"""
import json
import os
import random

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
with open(os.path.join(ROOT, "data", "tileset.json"), encoding="utf-8") as f:
    TS = json.load(f)
ID = {t["name"]: t["id"] for t in TS["tiles"]}

W, H = 64, 48
rng = random.Random(1207)
tiles = {}   # (x, y, z) -> [ids]
links = []   # {"from": [x,y,z], "to": [x,y,z]}


def put(x, y, z, *names):
    tiles[(x, y, z)] = [ID[n] for n in names]


def add(x, y, z, name):
    tiles.setdefault((x, y, z), []).append(ID[name])


def rect(x0, y0, x1, y1):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            yield x, y


def link(a, b):
    links.append({"from": list(a), "to": list(b)})


# ---------------------------------------------------------------- superficie
for x, y in rect(0, 0, W - 1, H - 1):
    r = rng.random()
    put(x, y, 0, "sand" if r < 0.68 else "sand_b" if r < 0.9 else "sand_c")

# calle principal (y 26..30) y plaza frente a la piramide
for x, y in rect(0, 26, W - 1, 30):
    put(x, y, 0, "paving")
for x, y in rect(28, 20, 36, 26):
    put(x, y, 0, "paving")

# ---------------------------------------------------------------- piramide
S = [(22, 5, 42, 19), (24, 7, 40, 17), (26, 9, 38, 15), (28, 11, 36, 13)]
for x, y in rect(*S[0]):
    put(x, y, 0, "sand", "wall_pyramid")                 # cuerpo del escalon 1
for k in range(1, 5):                                     # terraza k en el piso k
    for x, y in rect(*S[k - 1]):
        put(x, y, k, "pyr_top")
    if k < 4:
        for x, y in rect(*S[k]):
            put(x, y, k, "pyr_top", "wall_pyramid")       # cuerpo del escalon k+1
# escaleras (subir en la cara sur, bajar un poco al norte de la anterior)
CX = 32
put(CX, 20, 0, "stairs_up");   link((CX, 20, 0), (CX, 18, 1))
put(CX, 19, 1, "stairs_down"); link((CX, 19, 1), (CX, 21, 0))
put(CX, 17, 1, "stairs_up");   link((CX, 17, 1), (CX, 16, 2))
put(CX, 17, 2, "stairs_down"); link((CX, 17, 2), (CX, 18, 1))
put(CX, 15, 2, "stairs_up");   link((CX, 15, 2), (CX, 14, 3))
put(CX, 15, 3, "stairs_down"); link((CX, 15, 3), (CX, 16, 2))
put(CX, 13, 3, "stairs_up");   link((CX, 13, 3), (CX, 12, 4))
put(CX, 13, 4, "stairs_down"); link((CX, 13, 4), (CX, 14, 3))
# cima
add(CX, 11, 4, "altar")
for x, y in ((28, 11), (36, 11), (28, 13), (36, 13)):
    add(x, y, 4, "statue")

# ---------------------------------------------------------------- casas
def house(x0, y0, x1, y1, door, floors=1, stairs=None, decor=()):
    """Casa de arenisca: muros en el borde, suelo dentro, techo en el piso 'floors'."""
    for f in range(floors):
        for x, y in rect(x0, y0, x1, y1):
            border = x in (x0, x1) or y in (y0, y1)
            if border:
                if f == 0:
                    put(x, y, f, "sand", "wall_sandstone")
                else:
                    put(x, y, f, "wall_sandstone")
            else:
                put(x, y, f, "wood_floor")
    put(door[0], door[1], 0, "wood_floor", "door_closed")
    for x, y in rect(x0, y0, x1, y1):
        put(x, y, floors, "roof_tile")
    if stairs:
        sx, sy = stairs
        put(sx, sy, 0, "stairs_up");   link((sx, sy, 0), (sx, sy + 1, 1))
        put(sx, sy, 1, "stairs_down"); link((sx, sy, 1), (sx, sy + 1, 0))
    for (x, y, z, n) in decor:
        add(x, y, z, n)


house(5, 17, 13, 25, (9, 25), floors=2, stairs=(7, 19),
      decor=[(11, 19, 0, "barrel"), (12, 19, 0, "crate"), (11, 23, 0, "crate"), (12, 19, 1, "chest")])
house(16, 19, 25, 25, (20, 25), decor=[(17, 20, 0, "crate"), (24, 20, 0, "barrel"), (24, 23, 0, "crate")])
house(42, 18, 51, 25, (46, 25), decor=[(43, 19, 0, "barrel"), (50, 19, 0, "crate"), (50, 23, 0, "chest")])
house(12, 31, 21, 38, (16, 31), decor=[(13, 32, 0, "crate"), (20, 32, 0, "barrel"), (20, 37, 0, "crate")])
house(44, 31, 53, 39, (48, 31), floors=2, stairs=(46, 33),
      decor=[(52, 32, 0, "barrel"), (52, 38, 0, "crate"), (45, 38, 0, "crate"), (52, 38, 1, "chest")])

# ---------------------------------------------------------------- entrada a la tumba (mastaba)
for x, y in ((37, 22), (38, 22), (39, 22), (37, 23), (39, 23)):
    put(x, y, 0, "sand", "wall_sandstone")
put(38, 23, 0, "hole_stairs")
link((38, 23, 0), (38, 25, -1))

# ---------------------------------------------------------------- decoracion exterior
def free_sand(x, y):
    t = tiles.get((x, y, 0))
    return t is not None and len(t) == 1 and t[0] in (ID["sand"], ID["sand_b"], ID["sand_c"])


def near_house(x, y):
    return any(x0 - 2 <= x <= x1 + 2 and y0 - 2 <= y <= y1 + 2
               for (x0, y0, x1, y1) in ((5, 17, 13, 25), (16, 19, 25, 25), (42, 18, 51, 25),
                                        (12, 31, 21, 38), (44, 31, 53, 39), (21, 4, 43, 20), (36, 21, 40, 24)))


for name, n in (("palm", 26), ("cactus", 14), ("rock", 18)):
    placed = 0
    tries = 0
    while placed < n and tries < 4000:
        tries += 1
        x, y = rng.randrange(1, W - 1), rng.randrange(1, H - 1)
        if free_sand(x, y) and not near_house(x, y):
            add(x, y, 0, name)
            placed += 1
# palmeras de adorno junto a la plaza
for x, y in ((27, 21), (37, 20), (27, 25), (37, 26 - 0)):
    if free_sand(x, y):
        add(x, y, 0, "palm")

# ---------------------------------------------------------------- tumba (Z -1)
TOMB_FLOORS = [
    (35, 24, 41, 29),   # A: sala de entrada
    (25, 27, 34, 27),   # corredor oeste
    (16, 22, 24, 32),   # sala oeste (sarcofagos)
    (42, 27, 47, 27),   # corredor este
    (48, 23, 56, 31),   # sala este (tesoro)
    (40, 19, 40, 23),   # corredor norte
    (36, 10, 44, 18),   # sala norte (altar)
]
for r in TOMB_FLOORS:
    for x, y in rect(*r):
        put(x, y, -1, "tomb_floor")
# muros automaticos alrededor de todo suelo de tumba
floor_set = {(x, y) for (x, y, z) in tiles if z == -1}
for (x, y) in list(floor_set):
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            p = (x + dx, y + dy)
            if p not in floor_set and (p[0], p[1], -1) not in tiles:
                put(p[0], p[1], -1, "wall_tomb")
# puertas
for (x, y) in ((34, 27), (42, 27), (40, 23)):
    put(x, y, -1, "tomb_floor", "door_closed")
# escalera de salida
put(38, 24, -1, "stairs_up")
link((38, 24, -1), (38, 24, 0))
# decoracion
for x, y in ((36, 25), (40, 25), (36, 28), (40, 28)):
    add(x, y, -1, "brazier")
for x, y in ((18, 24), (22, 24), (18, 30), (22, 30), (20, 27)):
    add(x, y, -1, "sarcophagus")
for x, y in ((17, 23), (23, 23), (17, 31), (23, 31)):
    add(x, y, -1, "pillar")
for x, y in ((16, 27), (24, 25)):
    add(x, y, -1, "brazier")
for x, y in ((50, 25), (54, 25), (50, 29), (54, 29), (52, 27)):
    add(x, y, -1, "chest")
for x, y in ((49, 23), (55, 23), (49, 31), (55, 31)):
    add(x, y, -1, "brazier")
add(40, 12, -1, "altar")
for x, y in ((37, 11), (43, 11), (37, 17), (43, 17)):
    add(x, y, -1, "pillar")
for x, y in ((39, 15), (41, 15)):
    add(x, y, -1, "sarcophagus")
for x, y in ((38, 16), (42, 16), (36, 14), (44, 14)):
    add(x, y, -1, "brazier")

# ---------------------------------------------------------------- salida
zs = [z for (_, _, z) in tiles]
out = {
    "format": "z2d-map",
    "version": 1,
    "name": "Arenal - sector inicial (muestra)",
    "bounds": {"minX": 0, "minY": 0, "maxX": W - 1, "maxY": H - 1, "minZ": min(zs), "maxZ": max(zs)},
    "spawn": [32, 24, 0],
    "meta": {"floorNames": {"-1": "Tumba", "0": "Superficie", "1": "Piso 1", "2": "Piso 2", "3": "Piso 3", "4": "Cima"}},
    "tiles": [[x, y, z, ids] for (x, y, z), ids in sorted(tiles.items(), key=lambda kv: (kv[0][2], kv[0][1], kv[0][0]))],
    "links": links,
}
dest = os.path.join(ROOT, "data", "arenal_sector.json")
with open(dest, "w", encoding="utf-8") as f:
    json.dump(out, f, separators=(",", ":"))
print("escrito", dest, len(tiles), "tiles", len(links), "enlaces", "pisos", min(zs), "a", max(zs))
