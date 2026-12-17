#!/usr/bin/env python3
"""Generador del mundo de /mundo/ (Fase 1).
Lee data/biomes.json y data/props.json, pinta el continente de N x N casillas (por defecto 512)
y escribe: data/world.json, data/chunks/0/{cx}_{cy}.json y minimap.png.
Formato de chunk (32x32 casillas):
  g : 34 filas de 34 chars (suelo con 1 casilla de aro de los vecinos, ids 0-9)
  v : igual que g, variacion de tono 0-9
  k : 32 filas de 8 hex (bit x = casilla bloqueada)
  o : props [id, x, z, rotGrados, escalaPct, tono0-9]
  b : edificios (casas, muros, torres) en coordenadas de mundo
  l : enlaces (entradas a mazmorras / escaleras)
Uso: python3 tools/gen_world.py [N]
"""
import numpy as np, cv2, json, os, sys, math, random, zlib
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DATA = os.path.join(ROOT, 'data')
N = int(sys.argv[1]) if len(sys.argv) > 1 else 512
CH = 32
NC = N // CH
SEED = 20261216
rs = np.random.default_rng(SEED)
random.seed(SEED)

BIOMES = json.load(open(os.path.join(DATA, 'biomes.json')))
PROPS = json.load(open(os.path.join(DATA, 'props.json')))
PROPS = {k: v for k, v in PROPS.items() if not k.startswith('_')}

# ids de suelo
GRASS, DIRT, COBBLE, STONE, SAND, SNOW, SWAMP, WATER, ICE, PLANK, ROCK, BASALT, LAVA, JUNG, TILE, TILEB = range(16)
FOREST, DESERT, ICEB, SWAMPB, SEA, MOUNTB, VOLCB, JUNB = range(8)

S = N / 512.0  # factor de escala para que el mapa crezca con N


def sc(v):
    return int(round(v * S))


def nz(scale, seed):
    scale = max(2, int(scale))
    n = N // scale + 4
    low = np.random.default_rng(seed).random((n, n)).astype(np.float32)
    up = cv2.resize(low, (n * scale, n * scale), interpolation=cv2.INTER_CUBIC)
    o = scale * 3 // 2
    return up[o:o + N, o:o + N]


def fbm(seed, scales=(128, 64, 32, 16), w=(.4, .3, .2, .1)):
    a = sum(wi * nz(sc_ * S if sc_ * S >= 2 else 2, seed + i * 7) for i, (sc_, wi) in enumerate(zip(scales, w)))
    a = a - a.min()
    return a / (a.max() + 1e-6)


YY, XX = np.mgrid[0:N, 0:N].astype(np.float32)

# ------------------------------------------------------------------ biomas
warp_x = (fbm(11, (96, 48, 24), (.5, .3, .2)) - .5) * 90 * S
warp_y = (fbm(12, (96, 48, 24), (.5, .3, .2)) - .5) * 90 * S
centers = [  # (bioma, x, y)  en coordenadas 512
    (FOREST, 256, 320), (FOREST, 340, 205), (JUNB, 205, 445), (JUNB, 330, 440), (JUNB, 255, 485),
    (MOUNTB, 150, 235), (MOUNTB, 200, 175), (MOUNTB, 425, 190), (MOUNTB, 325, 135), (MOUNTB, 330, 385), (MOUNTB, 60, 150),
    (VOLCB, 460, 470), (VOLCB, 415, 492), (VOLCB, 487, 425), (JUNB, 165, 492), (JUNB, 395, 455),
    (DESERT, 440, 305), (DESERT, 410, 420),
    (ICEB, 260, 80), (ICEB, 385, 105), (ICEB, 130, 105),
    (SWAMPB, 80, 335), (SWAMPB, 110, 435), (SWAMPB, 60, 230),
]
if S > 1:   # mundo grande: mas regiones para que haya variedad (el norte sigue siendo hielo, el este desierto, el oeste pantano)
    rr0 = random.Random(77)
    for _ in range(int(14 * S * S)):
        x = rr0.uniform(40, 472); y = rr0.uniform(40, 472); pr = rr0.random()
        if y < 150: b = ICEB if pr < .72 else (MOUNTB if pr < .88 else FOREST)
        elif x > 360: b = DESERT if pr < .62 else (VOLCB if (pr < .8 and y > 330) else (MOUNTB if pr < .9 else FOREST))
        elif x < 150: b = SWAMPB if pr < .72 else (MOUNTB if pr < .86 else FOREST)
        elif y > 390: b = JUNB if pr < .6 else FOREST
        else: b = FOREST if pr < .66 else rr0.choice([MOUNTB, MOUNTB, JUNB, DESERT, ICEB, SWAMPB])
        centers.append((b, x, y))
best = np.full((N, N), 1e9, np.float32)
biome = np.zeros((N, N), np.uint8)
for b, cx, cy in centers:
    d = np.hypot(XX + warp_x - cx * S, YY + warp_y - cy * S)
    m = d < best
    best[m] = d[m]
    biome[m] = b
edge = np.minimum(np.minimum(XX, YY), np.minimum(N - 1 - XX, N - 1 - YY))
_cv = fbm(19, (48, 24, 12), (.5, .3, .2))
for _b, _x, _y, _r in [(VOLCB, 470, 445, 62), (VOLCB, 405, 485, 50), (JUNB, 255, 468, 66)]:   # regiones garantizadas
    biome[(np.hypot(XX - _x * S, YY - _y * S) + (_cv - .5) * 70 * S) < _r * S] = _b
coast = edge < (13 + 11 * fbm(21, (32, 16), (.6, .4))) * S
biome[coast] = SEA

ground = np.zeros((N, N), np.uint8)
base_ground = {FOREST: GRASS, DESERT: SAND, ICEB: SNOW, SWAMPB: SWAMP, SEA: WATER, MOUNTB: ROCK, VOLCB: BASALT, JUNB: JUNG}
for b, g in base_ground.items():
    ground[biome == b] = g
# playas (anillo de arena junto al mar, salvo en el hielo)
beach = (~coast) & (edge < (13 + 11 * fbm(21, (32, 16), (.6, .4)) + 4 * S) * S) & (biome != ICEB) & (biome != VOLCB)
ground[beach & (biome != DESERT)] = SAND

n_a, n_b, n_c = fbm(31), fbm(32), fbm(33, (24, 12), (.6, .4))
# parches de tierra en la pradera, piedra en desierto/hielo, barro oscuro
ground[(biome == FOREST) & (n_a > .78) & (ground == GRASS)] = DIRT
ground[(biome == DESERT) & (n_b > .72)] = STONE
ground[(biome == ICEB) & (n_b > .74)] = STONE
ground[(biome == SWAMPB) & (n_a > .66)] = GRASS      # islotes de hierba oscura
alt = fbm(83, (64, 32, 16), (.5, .3, .2))
ground[(biome == MOUNTB) & (alt > .74)] = SNOW         # cumbres nevadas
ground[(biome == MOUNTB) & (n_a > .8) & (ground == ROCK)] = DIRT
ground[(biome == MOUNTB) & (n_c > .72) & (alt < .46) & (ground == ROCK)] = GRASS   # praderas de altura
ground[(biome == VOLCB) & (n_b > .7)] = ROCK           # cenizas grises
ground[(biome == JUNB) & (n_a > .82)] = DIRT           # barro
ground[(biome == JUNB) & (n_b > .82)] = GRASS          # claros
variant = np.clip((fbm(41, (24, 12, 6), (.4, .35, .25)) * 10), 0, 9).astype(np.uint8)

# ------------------------------------------------------------------ agua: rio, lagos, charcas
water = np.zeros((N, N), bool)
frozen = np.zeros((N, N), bool)
def draw_river(bx, amp, per, ph, ya, yb, seed, w0=2.2, big=False):
    rn = fbm(seed, (80, 30), (.6, .4))[:, 0]
    for y in range(int(ya * S), int(yb * S)):
        t = y / S
        cx = (bx + amp * math.sin(t / per + ph) + (rn[y] - .5) * 36) * S
        w = (w0 + 1.3 * math.sin(t / 23.0 + 1) ** 2 + (t / 512) * 1.5) * (S if big else 1.8)
        r = int(math.ceil(w + 1))
        for dx in range(-r, r + 1):
            x = int(cx) + dx
            if 0 <= x < N and abs(dx) <= w:
                water[y, x] = True


draw_river(205, 30, 68.0, 0, 18, N / S - 14, 51, big=True)
if S > 1:
    rv = random.Random(91)
    for i in range(int(2 * S)):
        draw_river(rv.uniform(60, 450), rv.uniform(20, 50), rv.uniform(40, 90), rv.uniform(0, 6), rv.uniform(20, 260), rv.uniform(300, 498), 300 + i * 13, rv.uniform(.9, 1.6))
lakes = [(190, 372, 11, FOREST), (372, 262, 8, FOREST), (298, 118, 12, ICEB), (150, 158, 9, ICEB), (430, 372, 6, DESERT)]
lk = fbm(61, (16, 8), (.6, .4))
for cx, cy, r, _ in lakes:
    d = np.hypot(XX - cx * S, YY - cy * S) + (lk - .5) * 12 * S
    water |= d < r * S
pool = (biome == SWAMPB) & (n_c > .72) & (fbm(62, (20, 10), (.6, .4)) > .5)
water |= pool
if S > 1:
    rl = random.Random(93)
    for i in range(int(2.5 * S * S)):
        cx, cy, r = rl.uniform(40, 472), rl.uniform(40, 472), rl.uniform(3.5, 8)
        d = np.hypot(XX - cx * S, YY - cy * S) + (lk - .5) * 10 * S
        water |= d < r * S * .55
water &= ~(biome == VOLCB)
lava = np.zeros((N, N), bool)
lava |= (biome == VOLCB) & (fbm(71, (40, 20, 10), (.5, .3, .2)) > .69) & (edge > 18 * S)
_w = water.copy(); water[:] = False
draw_river(465, 22, 46.0, 1.0, 400, 498, 77, w0=1.0)
draw_river(420, 18, 40.0, 2.0, 430, 498, 78, w0=.9)
lava |= water & (biome == VOLCB) & (edge > 12 * S)
water[:] = _w
water &= ~lava
water &= ~coast
frozen = water & (biome == ICEB)
ground[water & ~frozen] = WATER
ground[frozen] = ICE
ground[lava] = LAVA

blocked = np.zeros((N, N), bool)
blocked |= (ground == WATER) | (ground == LAVA)
blocked[edge < 2] = True

# ------------------------------------------------------------------ ciudades / aldeas
buildings = []   # dicts
objs = []        # [id,x,z,rot,scale,tint]
towns = []
links = []
occupied = np.zeros((N, N), bool)   # prohibido esparcir props naturales
road_mask = np.zeros((N, N), bool)


def rect(x0, y0, x1, y1, g=None, block=False, occ=True):
    x0, y0, x1, y1 = [int(math.floor(v + .5)) for v in (x0, y0, x1, y1)]
    x0, x1 = max(0, x0), min(N, x1)
    y0, y1 = max(0, y0), min(N, y1)
    if g is not None:
        ground[y0:y1, x0:x1] = g
        water[y0:y1, x0:x1] = False
        blocked[y0:y1, x0:x1] = False
    if block:
        blocked[y0:y1, x0:x1] = True
    if occ:
        occupied[y0:y1, x0:x1] = True


def add_house(x, y, w, d, h, wall, roof, door='s', wc=None, rc=None, ridge=None, kind='house'):
    """x,y centro en casillas. Se alinea a la cuadricula. Bloquea la huella."""
    x = math.floor(x) + (.5 if w % 2 else 0)
    y = math.floor(y) + (.5 if d % 2 else 0)
    b = dict(t=kind, x=round(x, 2), y=round(y, 2), w=w, d=d, h=h, wall=wall, roof=roof, door=door,
             ridge=ridge if ridge else ('x' if w >= d else 'z'))
    if wc: b['wc'] = wc
    if rc: b['rc'] = rc
    buildings.append(b)
    rect(x - w / 2, y - d / 2, x + w / 2, y + d / 2, None, True, True)
    # pasillo libre de props alrededor
    rect(x - w / 2 - 2, y - d / 2 - 2, x + w / 2 + 2, y + d / 2 + 2, None, False, True)
    return b


def free_spot(x, y, w, d, m=1):
    x = math.floor(x) + (.5 if w % 2 else 0); y = math.floor(y) + (.5 if d % 2 else 0)
    x0 = int(math.floor(x - w / 2 - m + .5)); x1 = int(math.floor(x + w / 2 + m + .5))
    y0 = int(math.floor(y - d / 2 - m + .5)); y1 = int(math.floor(y + d / 2 + m + .5))
    return not blocked[max(0, y0):y1, max(0, x0):x1].any()


def add_prop(pid, x, y, rot=0, scale=1.0, tint=5, free_occ=True):
    P = PROPS[pid]
    objs.append([pid, round(x, 2), round(y, 2), int(rot), int(round(scale * 100)), int(tint)])
    sw = P['solid']
    if sw:
        w, d = sw
        x0 = int(math.floor(x - w / 2 + .5)); y0 = int(math.floor(y - d / 2 + .5))
        rect(x0, y0, x0 + w, y0 + d, None, True, True)
    else:
        if free_occ:
            occupied[int(y), int(x)] = True


def road_line(a, b, width=1.6, g=DIRT, wobble=7):
    (x0, y0), (x1, y1) = a, b
    L = math.hypot(x1 - x0, y1 - y0)
    n = max(4, int(L / 10))
    pts = [(x0, y0)]
    rng = random.Random(int(x0 * 7 + y0 * 13 + x1 * 3 + y1))
    px, py = (y1 - y0) / (L + 1e-6), -(x1 - x0) / (L + 1e-6)
    for i in range(1, n):
        t = i / n
        off = (rng.random() - .5) * 2 * wobble * math.sin(t * math.pi)
        pts.append((x0 + (x1 - x0) * t + px * off, y0 + (y1 - y0) * t + py * off))
    pts.append((x1, y1))
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        steps = int(math.hypot(bx - ax, by - ay) * 2) + 1
        for s_ in range(steps + 1):
            t = s_ / steps
            cx, cy = ax + (bx - ax) * t, ay + (by - ay) * t
            r = int(math.ceil(width))
            for dy in range(-r, r + 1):
                for dx in range(-r, r + 1):
                    if dx * dx + dy * dy <= width * width:
                        xx, yy = int(cx) + dx, int(cy) + dy
                        if 2 <= xx < N - 2 and 2 <= yy < N - 2 and not occupied_b[yy, xx]:
                            if ground[yy, xx] == WATER or ground[yy, xx] == ICE or ground[yy, xx] == LAVA or water[yy, xx]:
                                ground[yy, xx] = PLANK if not frozen[yy, xx] else ground[yy, xx]
                                water[yy, xx] = False
                                blocked[yy, xx] = False
                            elif ground[yy, xx] not in (PLANK, COBBLE):
                                ground[yy, xx] = ROCK if biome[yy, xx] == VOLCB else g
                            road_mask[yy, xx] = True


occupied_b = np.zeros((N, N), bool)   # casillas con edificios/props solidos que los caminos evitan

# ------------------------------------------------------------------ ciudades (edificios con interior)
BK = {   # w, d, alto, suelo, puerta (inicio, ancho), muro, estandarte, emblema, chimenea, aguja, etiqueta
    'depot':   dict(w=15, d=11, h=4.4, floor=TILE,  dt=6, dw=3, wall='stone', ban=('#244a9a', '#4a78d8'), emb='#e8c850', chim=False, spire=False),
    'temple':  dict(w=12, d=10, h=5.0, floor=TILEB, dt=5, dw=2, wall='stone', ban=('#cfc8b0', '#f8f4e4'), emb='#4a78d8', chim=False, spire=True),
    'magic':   dict(w=11, d=8,  h=4.0, floor=PLANK, dt=4, dw=3, wall='plaster', ban=('#4a2a7a', '#8a4ac8'), emb='#e8c850', chim=True, spire=False),
    'smith':   dict(w=10, d=8,  h=4.0, floor=STONE, dt=4, dw=2, wall='cobble', ban=('#7a2a1a', '#c8642e'), emb='#9a9aa6', chim=True, spire=False),
    'tavern':  dict(w=13, d=11, h=4.0, floor=PLANK, dt=5, dw=3, wall='plaster', ban=('#7a4a14', '#d8902e'), emb='#f4e8a0', chim=True, spire=False),
    'bank':    dict(w=12, d=9,  h=4.0, floor=TILE,  dt=5, dw=2, wall='stone', ban=('#1e5a38', '#3a9a58'), emb='#f0c850', chim=False, spire=False),
    'shop':    dict(w=10, d=8,  h=4.0, floor=PLANK, dt=4, dw=2, wall='plaster', ban=('#8a5a1a', '#d8a040'), emb='#b8703a', chim=False, spire=False),
    'library': dict(w=11, d=9,  h=4.0, floor=PLANK, dt=4, dw=3, wall='stone', ban=('#243a6a', '#4a6aa8'), emb='#e8e0c0', chim=False, spire=True),
    'home':    dict(w=8,  d=6,  h=3.8, floor=PLANK, dt=3, dw=2, wall='plaster', ban=None, emb=None, chim=True, spire=False),
}
# (pid, x, y, rot) con la puerta abajo (sur); rot 0 mira al sur, 90 al este, 180 al norte, 270 al oeste
LAY = {
 'depot': [('depot_chest', x, 1, 0) for x in (2, 3, 4, 10, 11, 12)] + [('vault_door', 6, 1, 0), ('iron_bars', 8, 1, 0),
     ('mailbox', 13, 3, 270), ('mailbox', 13, 5, 270), ('mailbox', 1, 3, 90), ('mailbox', 1, 5, 90), ('counter4', 5, 4, 0), ('npc_postmaster', 6, 3, 0),
     ('npc_guard', 2, 8, 0), ('column', 4, 7, 0), ('column', 10, 7, 0), ('banner_blue', 1, 9, 0), ('banner_blue', 13, 9, 0), ('brazier', 1, 7, 0), ('brazier', 13, 7, 0)],
 'temple': [('altar', 4, 1, 0), ('holy_portal', 5, 3, 0), ('candelabra', 3, 1, 0), ('candelabra', 8, 1, 0), ('statue', 1, 2, 0), ('statue', 10, 2, 0),
     ('npc_monk', 4, 3, 0), ('npc_monk', 7, 3, 0), ('pew', 2, 5, 0), ('pew', 8, 5, 0), ('pew', 2, 7, 0), ('pew', 8, 7, 0),
     ('holy_font', 4, 8, 0), ('holy_font', 7, 8, 0), ('banner_white', 1, 4, 0), ('banner_white', 10, 4, 0)],
 'magic': [('shelf_potions', x, 1, 0) for x in (1, 3, 5, 7)] + [('counter3', 3, 3, 0), ('npc_mage', 4, 2, 0), ('cauldron', 9, 2, 0), ('rune_table', 7, 5, 0),
     ('table_flasks', 1, 5, 0), ('rug_purple', 4, 5, 0), ('plant_pot', 9, 4, 0)],
 'smith': [('forge', 1, 1, 0), ('coal_pile', 3, 1, 0), ('anvil', 4, 3, 0), ('npc_smith', 5, 3, 0), ('weapon_rack', 6, 1, 0), ('armor_stand', 8, 1, 0),
     ('armor_stand', 8, 3, 0), ('water_barrel', 1, 4, 0), ('ore_pile', 1, 5, 0), ('crate', 8, 5, 0), ('barrel', 7, 6, 0)],
 'tavern': [('counter5', 1, 3, 0), ('npc_keeper', 3, 2, 0), ('keg_rack', 1, 1, 0), ('keg_rack', 4, 1, 0), ('fireplace2', 6, 1, 0),
     ('table_long', 2, 6, 0), ('stool', 2, 5, 0), ('stool', 3, 5, 0), ('stool', 4, 5, 0), ('stool', 2, 7, 0), ('stool', 3, 7, 0), ('stool', 4, 7, 0),
     ('table2', 6, 5, 0), ('stool', 6, 6, 0), ('stool', 7, 6, 0), ('bed', 11, 1, 0), ('chest_private', 9, 1, 0), ('plant_pot', 9, 4, 0),
     ('bed', 11, 6, 0), ('chest_private', 9, 9, 0), ('stool', 10, 8, 0), ('barrel', 1, 9, 0), ('barrel', 2, 9, 0)],
 'bank': [('bank_counter', 2, 3, 0), ('npc_banker', 4, 2, 0), ('gold_chest', 2, 1, 0), ('gold_chest', 3, 1, 0), ('coin_bags', 5, 1, 0), ('vault_door', 7, 1, 0),
     ('iron_bars', 9, 1, 0), ('scale', 8, 3, 0), ('column', 3, 6, 0), ('column', 8, 6, 0), ('brazier', 1, 6, 0), ('brazier', 10, 6, 0), ('banner_green', 1, 4, 0), ('banner_green', 10, 4, 0)],
 'shop': [('shelf_goods', 1, 1, 0), ('shelf_goods', 3, 1, 0), ('tool_rack', 5, 1, 0), ('tool_rack', 7, 1, 0), ('counter3', 5, 3, 0), ('npc_merchant', 6, 2, 0),
     ('crate', 1, 3, 0), ('crate', 1, 4, 0), ('sacks', 8, 3, 0), ('sacks', 8, 4, 0), ('rope_coil', 1, 6, 0), ('backpack', 2, 6, 0), ('barrel', 8, 6, 0)],
 'library': [('bookshelf', x, 1, 0) for x in (1, 3, 5, 7)] + [('globe', 9, 1, 0), ('bookshelf', 1, 3, 90), ('bookshelf', 1, 5, 90), ('bookshelf', 9, 3, 270), ('bookshelf', 9, 5, 270),
     ('map_table', 4, 3, 0), ('lectern', 7, 3, 0), ('npc_librarian', 7, 2, 0), ('study_table', 2, 6, 0), ('study_table', 7, 6, 0), ('candelabra', 1, 7, 0), ('candelabra', 9, 7, 0)],
 'home': [('bed', 1, 1, 0), ('chest_private', 2, 1, 0), ('fireplace2', 4, 1, 0), ('plant_pot', 6, 1, 0), ('table2', 4, 3, 0), ('stool', 6, 3, 0)],
}
PARTS = {'tavern': [('v', 8, 1, 3), ('v', 8, 4, 7), ('v', 8, 8, 10), ('h', 5, 9, 12)]}
NPCTYPES = {'npc_monk', 'npc_postmaster', 'npc_guard', 'npc_mage', 'npc_smith', 'npc_keeper', 'npc_banker', 'npc_merchant', 'npc_librarian'}


def foot(pid, rot):
    P = PROPS[pid]
    w, d = P['solid'] if P['solid'] else P.get('fp', (1, 1))
    return (d, w) if rot % 180 == 90 else (w, d)


def bstyle(kind, biome, rr):
    stone_k = kind in ('depot', 'temple', 'bank', 'library')
    if biome == DESERT: wall, roof = ('sandstone', 'sand')
    elif biome == ICEB: wall, roof = ('stone' if stone_k else rr.choice(['plaster', 'stone']), 'snow')
    elif biome in (SWAMPB, JUNB): wall, roof = ('stone' if stone_k else 'wood', 'moss')
    elif biome in (MOUNTB, VOLCB): wall, roof = (('stone' if stone_k or kind == 'smith' else rr.choice(['stone', 'cobble'])), 'dark')
    else:
        wall = {'smith': 'cobble'}.get(kind, 'stone' if stone_k else 'plaster'); roof = 'dark' if kind in ('depot', 'temple', 'bank', 'library', 'smith') else 'red'
    return wall, roof


def place_building(kind, x0, y0, fx, fy, biome, rr):
    sp = BK[kind]; w, d = sp['w'], sp['d']
    dt = sp['dt']
    if fx: dt = w - dt - sp['dw']
    if fy: dt = w - dt - sp['dw']
    # suelo interior + anillo de muros con la puerta libre
    ground[y0:y0 + d, x0:x0 + w] = sp['floor']; water[y0:y0 + d, x0:x0 + w] = False
    blocked[y0:y0 + d, x0:x0 + w] = False
    ring = np.zeros((d, w), bool); ring[0, :] = ring[-1, :] = True; ring[:, 0] = ring[:, -1] = True
    dr = d - 1 if not fy else 0
    ring[dr, dt:dt + sp['dw']] = False
    blocked[y0:y0 + d, x0:x0 + w] |= ring
    occupied[y0 - 2:y0 + d + 2, x0 - 2:x0 + w + 2] = True
    civ[y0 - 2:y0 + d + 2, x0 - 2:x0 + w + 2] = True
    # tabiques interiores
    parts = []
    for ax, fixed, a, b_ in PARTS.get(kind, []):
        if ax == 'v':
            fxx = fixed; a2, b2 = a, b_
            if fx: fxx = w - 1 - fxx
            if fy: fxx = w - 1 - fxx; a2, b2 = d - b_, d - a
            cells = [(fxx, yy) for yy in range(a2, b2)]
            parts.append([x0 + fxx + .25, y0 + a2, x0 + fxx + .75, y0 + b2])
        else:
            fyy = fixed; a2, b2 = a, b_
            if fx: a2, b2 = w - b_, w - a
            if fy: fyy = d - 1 - fyy; a2, b2 = w - b_, w - a
            cells = [(xx, fyy) for xx in range(a2, b2)]
            parts.append([x0 + a2, y0 + fyy + .25, x0 + b2, y0 + fyy + .75])
        for cx_, cy_ in cells: blocked[y0 + cy_, x0 + cx_] = True
    # muebles y NPC
    for pid, lx, ly, rot in LAY[kind]:
        fw, fd = foot(pid, rot)
        if fx:
            lx = w - lx - fw; rot = {90: 270, 270: 90}.get(rot, rot)
        if fy:
            lx = w - lx - fw; ly = d - ly - fd; rot = (rot + 180) % 360
        tx, ty = x0 + lx, y0 + ly
        objs.append([pid, round(tx + fw / 2, 2), round(ty + fd / 2, 2), rot, 100, 5])
        if PROPS[pid]['solid']:
            blocked[ty:ty + fd, tx:tx + fw] = True
    # accesibilidad: todas las casillas libres del interior deben conectar con la puerta
    free = ~blocked[y0 + 1:y0 + d - 1, x0 + 1:x0 + w - 1]
    sy_ = 0 if fy else d - 3
    start = (sy_, dt - 1 + sp['dw'] // 2) if False else (None, None)
    seen = np.zeros_like(free); st = []
    ds = (dt + sp['dw'] // 2 - 1)
    p0 = (0 if fy else d - 3, ds)
    if free[p0]: st.append(p0); seen[p0] = True
    while st:
        yy, xx = st.pop()
        for ddy, ddx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx_ = yy + ddy, xx + ddx
            if 0 <= ny < free.shape[0] and 0 <= nx_ < free.shape[1] and free[ny, nx_] and not seen[ny, nx_]:
                seen[ny, nx_] = True; st.append((ny, nx_))
    unreach = int((free & ~seen).sum())
    if unreach > 0 and kind not in CHK_SEEN:
        CHK_SEEN.add(kind); print('  aviso: %s tiene %d casillas libres inalcanzables (fy=%s)' % (kind, unreach, fy))
        for yy_ in range(free.shape[0]): print('    ' + ''.join('x' if (free[yy_, xx_] and not seen[yy_, xx_]) else ('.' if free[yy_, xx_] else '#') for xx_ in range(free.shape[1])))
    wall_, roof_ = bstyle(kind, biome, rr)
    b = dict(t='bld', k=kind, x0=int(x0), y0=int(y0), w=w, d=d, x=round(x0 + w / 2, 2), y=round(y0 + d / 2, 2), h=sp['h'], door='n' if fy else 's', dt=int(dt), dw=sp['dw'],
             wall=wall_, roof=roof_)
    if wall_ == 'plaster': b['wc'] = rr.choice(['#fff6e4', '#f4e8d0', '#ffffff', '#f0e2c4'])
    if sp['ban']: b['ban'] = list(sp['ban']); b['emb'] = sp['emb']
    if sp['chim']: b['chim'] = 1
    if sp['spire']: b['spire'] = 1
    if kind == 'home': b['leaf'] = 1
    if parts: b['parts'] = [[round(v, 2) for v in p] for p in parts]
    buildings.append(b)
    # umbral pavimentado hacia la calle
    for k_ in range(1, 4):
        yy = y0 + d - 1 + k_ if not fy else y0 - k_
        for xx in range(x0 + dt, x0 + dt + sp['dw']):
            if 0 <= yy < N and not blocked[yy, xx] and ground[yy, xx] not in (COBBLE, WATER): ground[yy, xx] = COBBLE
    return b


CHK_SEEN = set()
civ = np.zeros((N, N), bool)        # huella de edificios + margen (para decoracion)
cities = []
HOMES = [(-30, 2), (22, 2), (-38, -8), (33, -8), (-38, 2), (30, 2)]
SLOTS = {'temple': (-6, -21, False), 'library': (-20, -20, False), 'magic': (10, -19, False), 'smith': (-30, -10, False), 'shop': (23, -10, False),
         'tavern': (-22, 11, True), 'bank': (-6, 11, True), 'depot': (9, 11, True)}
TIER = {'capital': (['temple', 'library', 'magic', 'smith', 'shop', 'tavern', 'bank', 'depot'], 6, 44, 30),
        'large': (['temple', 'library', 'magic', 'smith', 'shop', 'tavern', 'bank', 'depot'], 5, 40, 24),
        'medium': (['temple', 'magic', 'smith', 'shop', 'tavern', 'depot'], 3, 36, 24),
        'small': (['temple', 'shop', 'tavern', 'depot'], 2, 34, 24)}
DECO = {FOREST: ['oak', 'oak', 'bush', 'flowers'], DESERT: ['cactus_small', 'dune_tuft', 'rock_sand'], ICEB: ['pine_snow', 'pine_snow', 'snow_mound', 'rock_snow'],
        SWAMPB: ['bush_dark', 'reeds', 'mushroom_big'], MOUNTB: ['pine', 'boulder', 'bush'], VOLCB: ['burnt_tree', 'lava_rock', 'ash_mound'], JUNB: ['palm', 'fern', 'big_leaf', 'bush_dark']}
BASEG = {FOREST: GRASS, DESERT: SAND, ICEB: SNOW, SWAMPB: DIRT, MOUNTB: ROCK, VOLCB: ROCK, JUNB: JUNG}


def make_city(cid, name, cx, cy, biome_, tier, seed):
    rr = random.Random(seed)
    sets, nh, ext, ymax = TIER[tier]
    fcx, fcy = rr.random() < .5, rr.random() < .5
    if tier == 'capital': fcx = fcy = False
    mx = (lambda a, b: (-b, -a)) if fcx else (lambda a, b: (a, b))
    my = (lambda a, b: (-b, -a)) if fcy else (lambda a, b: (a, b))

    def R(xa, ya, xb, yb, g=COBBLE):   # rectangulo local [xa,xb) x [ya,yb) con espejo de ciudad
        a, b = mx(xa, xb); c, e = my(ya, yb)
        rect(cx + a, cy + c, cx + b, cy + e, g)
    # despejar el area y arreglar agua/lava
    ax0, ax1, ay0, ay1 = cx - ext - 4, cx + ext + 5, cy - ymax - 3, cy + ymax + 4
    sub = ground[ay0:ay1, ax0:ax1]; bad = (sub == WATER) | (sub == LAVA)
    sub[bad] = BASEG.get(biome_, GRASS); water[ay0:ay1, ax0:ax1] &= False; blocked[ay0:ay1, ax0:ax1] = False
    if biome_ == SWAMPB: ground[ay0:ay1, ax0:ax1] = DIRT
    rect(ax0, ay0, ax1, ay1, None, False, True)
    # calles y plaza
    R(-ext, -2, ext, 2); R(-2, -12, 2, 12); R(-17, -8, 17, 8); R(-18, -11, 18, -8); R(-18, 9, 24, 11); R(-9, -ymax, -6, -11); R(-9, 11, -6, ymax)
    # edificios
    for k in sets:
        lx, ly, ifly = SLOTS[k]; w, d = BK[k]['w'], BK[k]['d']
        a, _ = mx(lx, lx + w); c, _ = my(ly, ly + d)
        place_building(k, cx + a, cy + c, fcx, ifly != fcy, biome_, rr)
    for lx, ly in HOMES[:nh]:
        if abs(lx) + 8 > ext + 3: continue
        w, d = 8, 6; a, _ = mx(lx, lx + w); c, _ = my(ly, ly + d)
        place_building('home', cx + a, cy + c, fcx, (ly >= 0) != fcy, biome_, rr)
    # plaza: fuente, puestos, farolas, bancos
    add_prop('fountain', cx + .5, cy + .5, 0, 1, 5)
    for dx, dy, pid in [(-8, -6, 'stall_red'), (8, -6, 'stall_green'), (-8, 6, 'stall_blue'), (8, 6, 'stall_red')]:
        add_prop(pid, cx + dx + .5, cy + dy + .5, 0, 1, 5)
    for dx, dy in [(-4, -5), (5, -5), (-4, 5), (5, 5), (-12, -3), (12, 3), (-14, -10), (14, -10), (-14, 9), (18, 9), (-1, -13), (-26, -2), (26, 1)]:
        if not blocked[cy + dy, cx + dx] and ground[cy + dy, cx + dx] == COBBLE: add_prop('lamp', cx + dx + .5, cy + dy + .5, 0, 1, 5)
    for dx, dy, rot in [(-7, -3, 0), (6, -3, 0), (-7, 3, 180), (6, 3, 180)]:
        tx, ty = cx + dx, cy + dy
        if not blocked[ty:ty + 1, tx:tx + 2].any():
            objs.append(['bench', tx + 1.0, ty + .5, rot, 100, 5]); blocked[ty:ty + 1, tx:tx + 2] = True
    for dx, dy in [(-3, 4), (3, -4), (10, -2), (-10, 3)]:
        if not blocked[cy + dy, cx + dx]: add_prop('crate', cx + dx + .5, cy + dy + .5, rr.randint(0, 359), 1, 5)
        if not blocked[cy + dy, cx + dx + 1]: add_prop('barrel', cx + dx + 1.5, cy + dy + .5, rr.randint(0, 359), 1, 5)
    # decoracion natural entre edificios
    pool = DECO.get(biome_, ['bush'])
    for _ in range(int(ext * ymax * .05)):
        x = cx + rr.randint(-ext - 2, ext + 2); y = cy + rr.randint(-ymax - 1, ymax + 1); pid = rr.choice(pool); P = PROPS[pid]
        sw = P['solid']; w_, d_ = sw if sw else (1, 1)
        if civ[y - 1:y + d_ + 1, x - 1:x + w_ + 1].any() or blocked[y:y + d_, x:x + w_].any() or (ground[y:y + d_, x:x + w_] == COBBLE).any(): continue
        if abs(x - cx) < 12 and abs(y - cy) < 9: continue
        scl = P['scale'][0] + rr.random() * (P['scale'][1] - P['scale'][0])
        objs.append([pid, round(x + w_ / 2, 2), round(y + d_ / 2, 2), rr.randint(0, 359), int(scl * 100), rr.randint(0, 9)])
        if sw: blocked[y:y + d_, x:x + w_] = True
        civ[y:y + d_, x:x + w_] = True
    # muralla (solo la capital)
    if tier == 'capital':
        th_ = 2
        def wall(x1, y1, x2, y2, h=3.6):
            buildings.append(dict(t='wall', x1=x1, y1=y1, x2=x2, y2=y2, h=h, th=th_, wall='cobble'))
            xa, xb = sorted((x1, x2)); ya, yb = sorted((y1, y2))
            rect(xa - th_ / 2, ya - th_ / 2, xb + th_ / 2, yb + th_ / 2, None, True, True)
        HWc, HHc, G = ext, ymax, 3; gx = cx - 8
        for (a_, b_, c_, d_) in [(cx - HWc, cy - HHc, gx - G, cy - HHc), (gx + G, cy - HHc, cx + HWc, cy - HHc), (cx - HWc, cy + HHc, gx - G, cy + HHc), (gx + G, cy + HHc, cx + HWc, cy + HHc),
                                 (cx - HWc, cy - HHc, cx - HWc, cy - G), (cx - HWc, cy + G, cx - HWc, cy + HHc), (cx + HWc, cy - HHc, cx + HWc, cy - G), (cx + HWc, cy + G, cx + HWc, cy + HHc)]:
            wall(a_, b_, c_, d_)
        R(-ext - 2, -2, -ext, 2); R(ext, -2, ext + 3, 2)
        for sx_, sy_ in [(-1, -1), (1, -1), (-1, 1), (1, 1)]:
            add_house(cx + sx_ * HWc, cy + sy_ * HHc, 6, 6, 7.5, 'cobble', 'red', door='s', kind='tower')
        for px_, py_ in [(gx - G - 2.5, cy - HHc), (gx + G + 2.5, cy - HHc), (gx - G - 2.5, cy + HHc), (gx + G + 2.5, cy + HHc), (cx - HWc, cy - G - 2.5), (cx - HWc, cy + G + 2.5), (cx + HWc, cy - G - 2.5), (cx + HWc, cy + G + 2.5)]:
            add_house(px_, py_, 4, 4, 6, 'cobble', 'red', door='s', kind='tower')
    # puertas de la ciudad para los caminos
    gates = [(cx + ext + 2, cy), (cx - ext - 2, cy), (cx + (8 if fcx else -8), cy - ymax - 2), (cx + (8 if fcx else -8), cy + ymax + 2)]
    if tier == 'capital': gates = [(cx + ext + 3, cy), (cx - ext - 3, cy), (cx - 8, cy - ymax - 3), (cx - 8, cy + ymax + 3)]
    cities.append(dict(id=cid, name=name, x=cx, y=cy, gates=gates))
    towns.append(dict(id=cid, name=name, x=cx, y=cy, biome=int(biome_), radius=max(ext, ymax), main=True, city=True, tier=tier, capital=(tier == 'capital')))


def find_site(b, ext, ymax, sites_, dmin, frac, badmax, rng_):
    hx, hy = ext + 5, ymax + 4
    ok_b = (biome == b).astype(np.float32); bad_ = ((ground == WATER) | (ground == LAVA) | blocked).astype(np.float32)
    ib, ibad = cv2.integral(ok_b), cv2.integral(bad_)
    def bsum(I, x0_, y0_, x1_, y1_): return I[y1_, x1_] - I[y0_, x1_] - I[y1_, x0_] + I[y0_, x0_]
    pts = [(rng_.randint(hx + 30, N - hx - 30), rng_.randint(hy + 30, N - hy - 30)) for _ in range(30000)]
    area = (2 * hx) * (2 * hy)
    for x, y in pts:
        if biome[y, x] != b: continue
        if any((x - sx) ** 2 + (y - sy) ** 2 < dmin * dmin for sx, sy in sites_): continue
        if bsum(ib, x - hx, y - hy, x + hx, y + hy) < frac * area: continue
        if bsum(ibad, x - hx, y - hy, x + hx, y + hy) > badmax * area: continue
        return x, y
    return None


# capital: Puerto Alba
CC = (sc(258), sc(322))
cx0, cy0 = CC
make_city('puerto_alba', 'Puerto Alba', cx0, cy0, FOREST, 'capital', 1)


def make_ruins(rx, ry, rid, name, main=False, seed=5):
    rect(rx - 12, ry - 9, rx + 12, ry + 9, None, False, True)
    rr = random.Random(seed + rx * 3 + ry)
    for yy in range(ry - 8, ry + 9):
        for xx in range(rx - 11, rx + 12):
            if rr.random() < .72 and ground[yy, xx] != WATER:
                ground[yy, xx] = STONE; water[yy, xx] = False; blocked[yy, xx] = False
    for i in range(14):
        px = rx + rr.randint(-10, 10) + .5; py = ry + rr.randint(-7, 7) + .5
        if not blocked[int(py), int(px)]:
            add_prop('pillar', px, py, rr.randint(0, 359), 1 + rr.random() * .2, rr.randint(0, 9))
    for (ox, oy, w, d) in [(-7, -6, 8, 1.4), (5, -6, 7, 1.4), (-9, 5, 1.4, 6), (8, 4, 1.4, 7)]:
        add_house(rx + ox, ry + oy, w, d, round(1.2 + rr.random() * 1.6, 1), 'stone', 'none', 's', kind='ruin')
    towns.append(dict(id=rid, name=name, x=rx, y=ry, biome=int(biome[ry, rx]), radius=14, ruin=True, main=main))


make_ruins(sc(92), sc(432), 'ruinas_bruma', 'Ruinas de la Bruma', True)

# --- entradas a mazmorras (cuevas) ---
def make_cave(c):
    x, y = (c['x'], c['y']) if c.get('abs') else (sc(c['x']), sc(c['y']))
    rect(x - 5, y - 4, x + 6, y + 6, STONE, False, True)
    add_prop('cave', x + .5, y + .5, 0, 1, 5)
    blocked[y + 1, x] = False   # boca de la cueva: casilla de entrada
    links.append(dict(id=c['id'], name=c['name'], x=x, y=y + 1, z=0, to=dict(dungeon=c['id'], floor=1, x=0, y=0)))
    towns.append(dict(id='site_' + c['id'], name=c['name'], x=x, y=y, biome=c['biome'], radius=8, cave=True, main=bool(c.get('main'))))


for c in [
    dict(id='cueva_lobo', name='Cueva del Lobo', x=300, y=262, biome=FOREST, main=1),
    dict(id='tumba_arenal', name='Tumba de Arenal', x=468, y=352, biome=DESERT, main=1),
    dict(id='gruta_helada', name='Gruta Helada', x=312, y=60, biome=ICEB, main=1),
    dict(id='cripta_cienaga', name='Cripta de la Ciénaga', x=58, y=392, biome=SWAMPB, main=1),
]:
    make_cave(c)

# --- ciudades nuevas (20 en total, con la capital): tamano segun nivel, bioma preferido ---
CITY_LIST = [
    ('robledal', 'Robledal', FOREST, 'large'), ('granitor', 'Granitor', MOUNTB, 'large'), ('arenal', 'Arenal', DESERT, 'large'),
    ('villablanca', 'Villablanca', ICEB, 'large'), ('selvaverde', 'Selvaverde', JUNB, 'large'), ('cienagal', 'Cienagal', SWAMPB, 'large'),
    ('valdoro', 'Valdoro', FOREST, 'medium'), ('cumbrenieve', 'Cumbrenieve', ICEB, 'medium'), ('dunadorada', 'Dunadorada', DESERT, 'medium'),
    ('pasarela', 'Pasarela', SWAMPB, 'medium'), ('riscoalto', 'Riscoalto', MOUNTB, 'medium'), ('esmeralda', 'Esmeralda', JUNB, 'medium'),
    ('brasaviva', 'Brasaviva', VOLCB, 'medium'), ('lunamar', 'Lunamar', FOREST, 'medium'),
    ('pinoclaro', 'Pinoclaro', FOREST, 'small'), ('hierrobajo', 'Hierrobajo', MOUNTB, 'small'), ('sedalta', 'Sedalta', DESERT, 'small'),
    ('escarcha', 'Escarcha', ICEB, 'small'), ('lianar', 'Lianar', JUNB, 'small')]
csites = [(cx0, cy0)] + [(t['x'], t['y']) for t in towns if t.get('ruin') or t.get('cave')]
rsite = random.Random(SEED + 77)
for i, (cid, cname, cb, tier) in enumerate(CITY_LIST):
    _, _, ext_, ymax_ = TIER[tier]
    pos = None
    for dmin_, frac_, bad_ in [(190, .82, .01), (160, .7, .02), (130, .55, .04), (100, .4, .08)]:
        pos = find_site(cb, ext_, ymax_, csites, dmin_, frac_, bad_, rsite)
        if pos: break
    if not pos:
        print('  SIN SITIO para', cname); continue
    make_city(cid, cname, pos[0], pos[1], cb, tier, 100 + i)
    csites.append(pos)
print('ciudades:', len(cities))

# --- asentamientos y cuevas procedurales (Poisson): la densidad no depende del tamano del mundo ---
PRE = {FOREST: ['Roble', 'Pino', 'Prado', 'Valle', 'Río', 'Piedra', 'Monte', 'Cuervo', 'Lobo', 'Sol', 'Luna', 'Nueva'],
       DESERT: ['Arena', 'Oasis', 'Duna', 'Sol', 'Sed', 'Cobre', 'Roca', 'Palma', 'Sal'],
       ICEB: ['Nieve', 'Hielo', 'Cumbre', 'Escarcha', 'Frío', 'Cima', 'Ventisca', 'Alto'],
       SWAMPB: ['Musgo', 'Lodo', 'Bruma', 'Sapo', 'Junco', 'Fango', 'Niebla', 'Cañaveral'],
       MOUNTB: ['Granito', 'Risco', 'Cantera', 'Cumbre', 'Peña', 'Trueno', 'Águila', 'Hierro'],
       VOLCB: ['Brasa', 'Ceniza', 'Fragua', 'Magma', 'Azufre', 'Obsidiana', 'Humo', 'Cráter'],
       JUNB: ['Liana', 'Selva', 'Esmeralda', 'Jaguar', 'Orquídea', 'Bambú', 'Palma', 'Colibrí']}
SUF = ['blanca', 'dorada', 'verde', 'mar', 'real', 'hondo', 'seca', 'nuevo', 'fuerte', 'alto', 'bravo', 'oscuro', 'viejo', 'claro', 'bajo', 'grande']
used_names = set(t['name'] for t in towns)


def gen_name(b):
    for _ in range(40):
        nm = random.choice(PRE[b]) + random.choice(SUF)
        if nm not in used_names:
            used_names.add(nm); return nm
    return 'Sitio %d' % random.randint(1000, 9999)


random.seed(SEED + 3)
sites = [(t['x'], t['y']) for t in towns if not t.get('cave')]
dmin = 118
tries = int(9000 * S * S)
n_v = n_c = n_r = 0
for _ in range(tries):
    x = random.randint(40, N - 41); y = random.randint(40, N - 41)
    b = int(biome[y, x])
    if b == SEA: continue
    if any((x - sx) ** 2 + (y - sy) ** 2 < dmin * dmin for sx, sy in sites): continue
    patch = water[y - 22:y + 22, x - 26:x + 26]
    if patch.any() or blocked[y - 22:y + 22, x - 26:x + 26].any() or (biome[y - 22:y + 22, x - 26:x + 26] != b).any(): continue
    if b not in (SWAMPB, DESERT, FOREST, VOLCB, MOUNTB, JUNB) or n_r >= 22: continue
    make_ruins(x, y, 'ruinas_%d' % len(towns), 'Ruinas de ' + gen_name(b), False); n_r += 1
    sites.append((x, y))
# cuevas sueltas en la naturaleza (entradas a mazmorras)
cave_sites = []
for _ in range(int(4000 * S * S)):
    x = random.randint(40, N - 41); y = random.randint(40, N - 41)
    b = int(biome[y, x])
    if b == SEA: continue
    if any((x - sx) ** 2 + (y - sy) ** 2 < 150 * 150 for sx, sy in sites + cave_sites): continue
    if water[y - 6:y + 8, x - 7:x + 8].any() or blocked[y - 6:y + 8, x - 7:x + 8].any(): continue
    nm = {FOREST: 'Cueva', DESERT: 'Tumba', ICEB: 'Gruta', SWAMPB: 'Cripta', MOUNTB: 'Mina', VOLCB: 'Forja', JUNB: 'Templo'}[b] + ' de ' + gen_name(b)
    make_cave(dict(id='cave%d' % len(links), name=nm, x=x, y=y, biome=b, abs=True)); cave_sites.append((x, y)); n_c += 1
print('procedurales: ruinas %d, cuevas %d' % (n_r, n_c))

# ------------------------------------------------------------------ caminos (con puentes sobre el rio)
for k in range(N):
    pass
occupied_b |= blocked & ~water


def sea_water_on(a, b):
    n = int(max(abs(b[0] - a[0]), abs(b[1] - a[1])))
    sea = wat = 0
    for i in range(0, n, 2):
        t = i / max(1, n)
        x = int(a[0] + (b[0] - a[0]) * t); y = int(a[1] + (b[1] - a[1]) * t)
        if biome[y, x] == SEA: sea += 1
        if ground[y, x] in (WATER,): wat += 1
    return sea, wat


def best_gates(ca, cb):
    return min(((g1, g2) for g1 in ca['gates'] for g2 in cb['gates']), key=lambda p: (p[0][0] - p[1][0]) ** 2 + (p[0][1] - p[1][1]) ** 2)


par = list(range(len(cities)))
def fnd(i):
    while par[i] != i:
        par[i] = par[par[i]]; i = par[i]
    return i
pairs = sorted(((math.hypot(a['x'] - b['x'], a['y'] - b['y']), i, j) for i, a in enumerate(cities) for j, b in enumerate(cities) if i < j))
done = set(); nroad = 0
for dist_, i, j in pairs:                       # arbol de caminos minimo + vecinas cercanas
    near = sorted(range(len(cities)), key=lambda k: math.hypot(cities[k]['x'] - cities[i]['x'], cities[k]['y'] - cities[i]['y']))[1:3]
    if fnd(i) == fnd(j) and not (j in near and dist_ < 330): continue
    ga, gb = best_gates(cities[i], cities[j])
    sea, wat = sea_water_on(ga, gb)
    if sea > 0 or wat >= 24: continue
    par[fnd(i)] = fnd(j); road_line(ga, gb); nroad += 1
print('caminos entre ciudades:', nroad)
allg = [g for c in cities for g in c['gates']]
for t in towns:     # cuevas y ruinas: ramal a la puerta mas cercana
    if t.get('cave') or t.get('ruin'):
        c = (t['x'], t['y']); j = min(allg, key=lambda p: (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2)
        if math.hypot(j[0] - c[0], j[1] - c[1]) < 160:
            sea, wat = sea_water_on(c, j)
            if sea == 0 and wat < 10: road_line(c, j)
# conexion: calles internas hacia puertas
occupied |= (road_mask)

# ------------------------------------------------------------------ props naturales por bioma
pn = {k: fbm(100 + i, (48, 24, 12), (.5, .3, .2)) for i, k in enumerate(['forest', 'patch'])}
pn2 = fbm(120, (40, 20), (.6, .4))
rp = np.random.default_rng(SEED + 1)
rnd = rp.random((N, N))
near_water = cv2.dilate(water.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(bool)
spawn_clear = np.zeros((N, N), bool)
spawn_clear[cy0 - 6:cy0 + 8, cx0 - 8:cx0 + 8] = True
occ_all = (occupied | blocked | (ground == WATER) | (ground == ICE) | (ground == PLANK) | spawn_clear)
placed = {}
# --- cordilleras: crestas de riscos (crag) siguiendo curvas de nivel, con pasos abiertos
alt2 = fbm(81, (56, 28, 14), (.5, .3, .2)); pas = fbm(82, (44, 22), (.6, .4))
ridge = np.zeros((N, N), bool)
_gy, _gx = np.gradient(alt2)
_gm = np.hypot(_gx, _gy) + 1e-6
for lv_ in (.38, .5, .62):
    ridge |= (np.abs(alt2 - lv_) / _gm < 1.1) & (np.abs(alt2 - lv_) < .03)
ridge &= (biome == MOUNTB) & (pas < .6) & ~water
ridge = cv2.dilate(ridge.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
cells = ridge[:N // 2 * 2, :N // 2 * 2].reshape(N // 2, 2, N // 2, 2).any((1, 3))
ncrag = 0
rcr = random.Random(SEED + 9)
for by_, bx_ in zip(*np.nonzero(cells)):
    x0, y0 = int(bx_) * 2, int(by_) * 2
    if occ_all[y0:y0 + 2, x0:x0 + 2].any() or blocked[y0:y0 + 2, x0:x0 + 2].any() or rcr.random() < .07:
        continue
    pid = 'crag_snow' if ground[y0, x0] == SNOW else 'crag'
    add_prop(pid, x0 + 1 + (rcr.random() - .5) * .3, y0 + 1 + (rcr.random() - .5) * .3, rcr.randint(0, 359), PROPS[pid]['scale'][0] + rcr.random() * (PROPS[pid]['scale'][1] - PROPS[pid]['scale'][0]), rcr.randint(0, 9))
    occ_all[y0:y0 + 2, x0:x0 + 2] = True; ncrag += 1
print('riscos:', ncrag)

# --- fronteras guiadas: regiones por ciudad separadas por cordilleras; solo se cruza por los pasos donde hay camino
if os.environ.get('NOGUIDE') != '1':
    wts = {'capital': 1.35, 'large': 1.15, 'medium': 1.0, 'small': .85}
    reg_d = np.full((N, N), 1e12, np.float32); reg = np.zeros((N, N), np.int16)
    for ci, c in enumerate(cities):
        tw = next((t for t in towns if t['id'] == c.get('id')), None) if c.get('id') else None
        wgt = wts.get((tw or {}).get('tier'), 1.0)
        dd = (np.hypot(XX + warp_x * .55 - c['x'], YY + warp_y * .55 - c['y']) / wgt).astype(np.float32)
        m_ = dd < reg_d; reg_d[m_] = dd[m_]; reg[m_] = ci
    edge = np.zeros((N, N), bool); pair = np.zeros((N, N), np.int32)
    for dy_, dx_ in ((0, 1), (1, 0)):
        a_ = reg[:N - dy_, :N - dx_]; b_ = reg[dy_:, dx_:]; df = a_ != b_
        edge[:N - dy_, :N - dx_] |= df
        pk = np.minimum(a_, b_).astype(np.int32) * 64 + np.maximum(a_, b_)
        pair[:N - dy_, :N - dx_] = np.where(df, pk, pair[:N - dy_, :N - dx_])
    road_dil = cv2.dilate(road_mask.astype(np.uint8), np.ones((15, 15), np.uint8)).astype(bool)
    keep = np.zeros((N, N), bool)
    nseal = nopen = 0
    for k in np.unique(pair[edge]):
        sel = edge & (pair == k)
        if road_dil[sel].any():
            keep |= sel; nseal += 1          # hay camino cruzando: se cierra todo menos el paso
        else:
            nopen += 1                        # sin camino (agua/mar): se deja abierto para no encerrar a nadie
    # anillos de dificultad alrededor de la capital (la zona inicial queda cerrada; se sale por caminos)
    rr_ = np.hypot(XX + warp_x * .4 - cx0, YY + warp_y * .4 - cy0) / (380.0 * S / S)
    ri_ = np.floor(rr_).astype(np.int16)
    for dy_, dx_ in ((0, 1), (1, 0)):
        a_ = ri_[:N - dy_, :N - dx_]; b_ = ri_[dy_:, dx_:]
        ed_ = np.zeros((N, N), bool); ed_[:N - dy_, :N - dx_] = a_ != b_
        for kk in np.unique(ri_[ed_])[:3]:
            sel_ = ed_ & (np.minimum(ri_, np.roll(ri_, -dx_, 1) if dx_ else np.roll(ri_, -dy_, 0)) == kk)
            if road_dil[sel_].any(): keep |= sel_
    keep &= ~road_dil
    for t in towns:                           # cuevas y ruinas siempre accesibles
        r_ = 14 if (t.get('cave') or t.get('ruin')) else 30
        y0_, y1_ = max(0, int(t['y']) - r_), min(N, int(t['y']) + r_); x0_, x1_ = max(0, int(t['x']) - r_), min(N, int(t['x']) + r_)
        keep[y0_:y1_, x0_:x1_] = False
    keep &= ~water
    keep = cv2.dilate(keep.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
    gc = keep[:N // 2 * 2, :N // 2 * 2].reshape(N // 2, 2, N // 2, 2).any((1, 3))
    rg2 = random.Random(SEED + 31); ng = 0
    for by_, bx_ in zip(*np.nonzero(gc)):
        x0, y0 = int(bx_) * 2, int(by_) * 2
        if occ_all[y0:y0 + 2, x0:x0 + 2].any() or blocked[y0:y0 + 2, x0:x0 + 2].any() or (ground[y0:y0 + 2, x0:x0 + 2] == WATER).any():
            continue
        pid = 'crag_snow' if ground[y0, x0] == SNOW else 'crag'
        add_prop(pid, x0 + 1 + (rg2.random() - .5) * .25, y0 + 1 + (rg2.random() - .5) * .25, rg2.randint(0, 359), PROPS[pid]['scale'][0] + rg2.random() * (PROPS[pid]['scale'][1] - PROPS[pid]['scale'][0]), rg2.randint(0, 9))
        occ_all[y0:y0 + 2, x0:x0 + 2] = True; ng += 1
    print('fronteras guiadas: pares con paso', nseal, '· abiertos', nopen, '· riscos', ng)
for b in range(8):
    for ent in BIOMES[str(b)]['props']:
        pid, dens, field, thr = ent[:4]
        gset = ent[4] if len(ent) > 4 else None
        P = PROPS[pid]
        if field == 'forest':
            f = np.clip((pn['forest'] - thr) / (1 - thr + 1e-6), 0, 1) ** 1.3
            p = dens * (.08 + 3.4 * f)
        elif field == 'patch':
            f = np.clip((pn['patch'] - (.55 if thr < .3 else thr)) / .45, 0, 1)
            p = dens * (.05 + 5 * f)
        else:
            p = np.full((N, N), dens, np.float32)
        if pid == 'reeds':
            p = p * (0.15 + 4.5 * near_water)
        if pid in ('ice_spike',):
            p = p * (0.2 + 3 * near_water)
        cand = (biome == b) & (np.random.default_rng(SEED + zlib.crc32(pid.encode()) % 99991).random((N, N)) < p) & ~occ_all
        # solo suelos naturales
        okg = np.isin(ground, gset if gset else [GRASS, DIRT, SAND, SNOW, SWAMP, STONE, ROCK, BASALT, JUNG])
        cand &= okg
        ys_, xs_ = np.nonzero(cand)
        order = np.random.default_rng(SEED + 5).permutation(len(ys_))
        for i in order:
            yy, xx = int(ys_[i]), int(xs_[i])
            sw = P['solid']
            if sw:
                w, d = sw
                if occ_all[yy:yy + d, xx:xx + w].any() or blocked[yy:yy + d, xx:xx + w].any():
                    continue
            elif occ_all[yy, xx]:
                continue
            sx = P['scale']
            scl = sx[0] + random.random() * (sx[1] - sx[0])
            x = xx + .5 + (random.random() - .5) * .5
            y = yy + .5 + (random.random() - .5) * .5
            objs.append([pid, round(x, 2), round(y, 2), random.randint(0, 359), int(scl * 100), random.randint(0, 9)])
            if sw:
                blocked[yy:yy + sw[1], xx:xx + sw[0]] = True
                occ_all[max(0, yy - 0):yy + sw[1], max(0, xx - 0):xx + sw[0]] = True
            else:
                occ_all[yy, xx] = True

# --- informe: todo alcanzable desde la capital
_walk = ~(blocked | (ground == WATER)); _nl, _lab = cv2.connectedComponents(_walk.astype(np.uint8), connectivity=4)
_sp = _lab[cy0, cx0]; _bad = []
for t in towns:
    ty_, tx_ = int(min(N - 1, t['y'] + (1 if t.get('cave') else 4))), int(min(N - 1, t['x']))
    win = _lab[max(0, ty_ - 6):ty_ + 7, max(0, tx_ - 6):tx_ + 7]
    if not (win == _sp).any(): _bad.append(t['id'])
print('sitios inalcanzables desde la capital:', len(_bad), _bad[:12])
# ------------------------------------------------------------------ biomas por rejilla de 8 casillas (para niebla/luz/clima)
gs = max(2, N // 64)
bgrid = []
for gy in range(N // gs):
    row = ''
    for gx in range(N // gs):
        blk = biome[gy * gs:(gy + 1) * gs, gx * gs:(gx + 1) * gs]
        row += str(int(np.bincount(blk.ravel(), minlength=8).argmax()))
    bgrid.append(row)

# ------------------------------------------------------------------ escribir chunks
outdir = os.path.join(DATA, 'chunks', '0')
os.makedirs(outdir, exist_ok=True)
for f in os.listdir(outdir):
    os.remove(os.path.join(outdir, f))
gpad = (np.pad(ground, 1, mode='edge') + 48).astype(np.uint8)
vpad = (np.pad(variant, 1, mode='edge') + 48).astype(np.uint8)
obj_by = {}
for o in objs:
    obj_by.setdefault((int(o[1]) // CH, int(o[2]) // CH), []).append(o)
bld_by = {}
for b in buildings:
    if b['t'] == 'wall':
        cxm, cym = (b['x1'] + b['x2']) / 2, (b['y1'] + b['y2']) / 2
    else:
        cxm, cym = b['x'], b['y']
    bld_by.setdefault((int(cxm) // CH, int(cym) // CH), []).append(b)
lnk_by = {}
for l in links:
    lnk_by.setdefault((l['x'] // CH, l['y'] // CH), []).append(l)
tot = 0
bmaj = np.zeros((NC, NC), np.uint8)
for cy in range(NC):
    for cx in range(NC):
        x0, y0 = cx * CH, cy * CH
        g = [gpad[y0 + r, x0:x0 + CH + 2].tobytes().decode() for r in range(CH + 2)]
        vv = [vpad[y0 + r, x0:x0 + CH + 2].tobytes().decode() for r in range(CH + 2)]
        bl = np.packbits(blocked[y0:y0 + CH, x0:x0 + CH], axis=1, bitorder='little')   # 4 bytes por fila, bit i = casilla x0+i
        k = ['%08x' % int.from_bytes(bl[r].tobytes(), 'little') for r in range(CH)]
        bio = int(np.bincount(biome[y0:y0 + CH, x0:x0 + CH].ravel(), minlength=8).argmax())
        data = dict(cx=cx, cy=cy, z=0, bi=bio, g=g, v=vv, k=k, o=obj_by.get((cx, cy), []), b=bld_by.get((cx, cy), []), l=lnk_by.get((cx, cy), []))
        s_ = json.dumps(data, separators=(',', ':'), ensure_ascii=False)
        tot += len(s_)
        open(os.path.join(outdir, '%d_%d.json' % (cx, cy)), 'w', encoding='utf-8').write(s_)

world = dict(name='Mundo de Alba', version=1, size=dict(w=N, h=N), chunk=CH, floors=1,
             spawn=dict(x=cx0 + 1, y=cy0 + 5, z=0), biomeGrid=dict(cell=gs, rows=bgrid),
             towns=towns, links=links, chunks=NC,
             stats=dict(objects=len(objs), buildings=len(buildings), bytes=tot))
json.dump(world, open(os.path.join(DATA, 'world.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

# minimapa
colors = {GRASS: (104, 156, 64), DIRT: (150, 112, 70), COBBLE: (186, 178, 160), STONE: (120, 120, 124), SAND: (226, 194, 124),
          SNOW: (240, 246, 255), SWAMP: (58, 74, 48), WATER: (62, 122, 204), ICE: (196, 228, 246), PLANK: (140, 100, 60),
          ROCK: (122, 122, 134), BASALT: (62, 50, 48), LAVA: (255, 112, 24), JUNG: (34, 104, 52), TILE: (176, 170, 160), TILEB: (120, 150, 210)}
img = np.zeros((N, N, 3), np.uint8)
for gid, c in colors.items():
    img[ground == gid] = c
for o in objs:
    if o[0] in ('oak', 'pine', 'pine_snow', 'jungle_tree', 'palm'):
        x, y = int(o[1]), int(o[2]); img[y, x] = (img[y, x] * .55 + np.array([30, 80, 30]) * .45).astype(np.uint8)
for b in buildings:
    if b['t'] == 'wall':
        xa, xb = sorted((b['x1'], b['x2'])); ya, yb = sorted((b['y1'], b['y2']))
        img[int(ya):int(yb) + 1, int(xa):int(xb) + 1] = (92, 86, 80)
    else:
        img[int(b['y'] - b['d'] / 2):int(b['y'] + b['d'] / 2) + 1, int(b['x'] - b['w'] / 2):int(b['x'] + b['w'] / 2) + 1] = (176, 70, 58)
if N > 512:
    img = cv2.resize(img, (512, 512), interpolation=cv2.INTER_AREA)
Image.fromarray(img).save(os.path.join(DATA, 'minimap.png'), optimize=True)
print('mundo %dx%d  chunks %d  objetos %d  edificios %d  datos %.1f MB' % (N, N, NC * NC, len(objs), len(buildings), tot / 1e6))
print('biomas (casillas):', {BIOMES[str(i)]['name']: int((biome == i).sum()) for i in range(8)})
