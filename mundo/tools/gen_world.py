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
GRASS, DIRT, COBBLE, STONE, SAND, SNOW, SWAMP, WATER, ICE, PLANK, ROCK, BASALT, LAVA, JUNG = range(14)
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

# --- capital: Puerto Alba (con muralla) ---
CC = (sc(258), sc(322))
cx0, cy0 = CC
HW, HH = sc(44), sc(34)
GATE = 3
# suelo de empedrado: calles y plaza
rect(cx0 - HW, cy0 - HH, cx0 + HW, cy0 + HH, GRASS, False, True)
rect(cx0 - HW, cy0 - 2, cx0 + HW, cy0 + 2, COBBLE)           # calle E-O
rect(cx0 - 2, cy0 - HH, cx0 + 2, cy0 + HH, COBBLE)           # calle N-S
rect(cx0 - 12, cy0 - 9, cx0 + 12, cy0 + 9, COBBLE)           # plaza
for i in range(8):                                           # empedrado irregular en los bordes de la plaza
    pass
# muralla con 4 puertas
th = 2
def wall(x1, y1, x2, y2, h=3.6):
    buildings.append(dict(t='wall', x1=x1, y1=y1, x2=x2, y2=y2, h=h, th=th, wall='cobble'))
    xa, xb = sorted((x1, x2)); ya, yb = sorted((y1, y2))
    rect(xa - th / 2, ya - th / 2, xb + th / 2, yb + th / 2, None, True, True)
for (ax, ay, bx, by) in [
    (cx0 - HW, cy0 - HH, cx0 - GATE, cy0 - HH), (cx0 + GATE, cy0 - HH, cx0 + HW, cy0 - HH),
    (cx0 - HW, cy0 + HH, cx0 - GATE, cy0 + HH), (cx0 + GATE, cy0 + HH, cx0 + HW, cy0 + HH),
    (cx0 - HW, cy0 - HH, cx0 - HW, cy0 - GATE), (cx0 - HW, cy0 + GATE, cx0 - HW, cy0 + HH),
    (cx0 + HW, cy0 - HH, cx0 + HW, cy0 - GATE), (cx0 + HW, cy0 + GATE, cx0 + HW, cy0 + HH)]:
    wall(ax, ay, bx, by)
for sx, sy in [(-1, -1), (1, -1), (-1, 1), (1, 1)]:      # torres de esquina
    add_house(cx0 + sx * HW, cy0 + sy * HH, 6, 6, 7.5, 'cobble', 'red', door='s', kind='tower')
for sx, sy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:        # torres de puerta
    for k in (-1, 1):
        px = cx0 + (sx * HW if sx else k * (GATE + 2.5))
        py = cy0 + (sy * HH if sy else k * (GATE + 2.5))
        add_house(px, py, 4, 4, 6, 'cobble', 'red', door='s', kind='tower')

fnt = (cx0, cy0 - 1)
add_prop('fountain', fnt[0] + .5, fnt[1] + .5, 0, 1, 5)
# puestos de mercado alrededor de la fuente
for i, (dx, dy, pid) in enumerate([(-8, -6, 'stall_red'), (8, -6, 'stall_green'), (-8, 6, 'stall_blue'), (8, 6, 'stall_red'), (0, -7, 'stall_blue'), (0, 7, 'stall_green')]):
    add_prop(pid, cx0 + dx + .5, cy0 + dy + .5, 0, 1, 5)
for dx, dy in [(-4, -4), (5, -4), (-4, 4), (5, 4), (-11, 0), (12, 0)]:
    add_prop('lamp', cx0 + dx + .5, cy0 + dy + .5, 0, 1, 5)
for dx, dy in [(-3, 3), (3, 3), (10, -2), (-10, 3)]:
    add_prop('crate', cx0 + dx + .5, cy0 + dy + .5, random.randint(0, 359), 1, 5)
    add_prop('barrel', cx0 + dx + 1.5, cy0 + dy + .5, random.randint(0, 359), 1, 5)
# casas en lotes
lot_x = [14, 25, 36]
lot_y = [11, 21, 29]
for sx in (-1, 1):
    for sy in (-1, 1):
        for ix, lx in enumerate(lot_x):
            for iy, ly in enumerate(lot_y):
                if random.random() < .22:
                    continue
                x = cx0 + sx * lx + random.randint(-1, 1)
                y = cy0 + sy * ly + random.randint(-1, 1)
                if abs(x - cx0) < 14 and abs(y - cy0) < 12:
                    continue
                if abs(x - cx0) > HW - 5 or abs(y - cy0) > HH - 4:
                    continue
                w = random.randint(7, 9); d = random.randint(6, 8); h = round(3 + random.random() * 1.3, 1)
                wall_ = random.choice(['cobble', 'cobble', 'plaster', 'plaster', 'stone'])
                roof = random.choice(['red', 'red', 'red', 'dark'])
                door = 'n' if sy > 0 else 's'
                if abs(y - cy0) < 6: door = 'e' if sx < 0 else 'w'
                if free_spot(x, y, w, d): add_house(x, y, w, d, h, wall_, roof, door)
# castillo
add_house(cx0 + 26, cy0 - 20, 16, 11, 7.5, 'stone', 'dark', door='s', kind='keep')
towns.append(dict(id='puerto_alba', name='Puerto Alba', x=cx0, y=cy0, biome=FOREST, radius=max(HW, HH), capital=True, main=True))
# trampilla a las alcantarillas (mazmorra) en la plaza
hx, hy = cx0 + 15, cy0 + 8
objs.append(['hatch', hx + .5, hy + .5, 0, 100, 5])
links.append(dict(id='alcantarillas', name='Alcantarillas de Puerto Alba', x=hx, y=hy, z=0, to=dict(dungeon='alcantarillas', floor=1, x=0, y=0)))

# --- aldeas ---
STYLES = {
    FOREST: dict(wall=['plaster', 'plaster', 'cobble'], roof=['red', 'red', 'dark'], plaza=COBBLE, hs=(6, 8)),
    DESERT: dict(wall=['sandstone'], roof=['sand'], plaza=STONE, hs=(6, 9)),
    ICEB: dict(wall=['plaster', 'stone'], roof=['snow'], plaza=STONE, hs=(6, 8)),
    SWAMPB: dict(wall=['wood'], roof=['moss'], plaza=PLANK, hs=(5, 7)),
    MOUNTB: dict(wall=['stone', 'cobble', 'stone'], roof=['dark', 'dark', 'snow'], plaza=STONE, hs=(6, 8)),
    VOLCB: dict(wall=['stone', 'stone', 'cobble'], roof=['dark'], plaza=STONE, hs=(6, 8)),
    JUNB: dict(wall=['wood', 'wood', 'plaster'], roof=['moss', 'moss', 'red'], plaza=PLANK, hs=(5, 7)),
}


def make_village(v):
    vx, vy = (v['x'], v['y']) if v.get('abs') else (sc(v['x']), sc(v['y']))
    st = STYLES[v['biome']]
    rect(vx - 20, vy - 17, vx + 20, vy + 17, None, False, True)
    rect(vx - 8, vy - 6, vx + 8, vy + 6, st['plaza'])
    if st['plaza'] == PLANK:  # pasarelas de madera en la cienaga
        rect(vx - 24, vy - 1, vx + 24, vy + 2, PLANK)
        rect(vx - 1, vy - 20, vx + 2, vy + 20, PLANK)
    add_prop('well', vx + .0, vy + .0, 0, 1, 5)
    lots = [(-14, -9), (-14, 9), (14, -9), (14, 9), (0, -14), (0, 14), (-1, -14), (-26, 0), (24, 0), (-22, -12), (22, 12)]
    random.shuffle(lots)
    n = 0
    for lx, ly in lots:
        if n >= v.get('houses', 7): break
        x, y = vx + lx, vy + ly
        w = random.randint(*st['hs']); d = random.randint(*st['hs']) - 1
        if abs(lx) < 3: w = max(w, 6)
        h = round(2.8 + random.random() * 1.0, 1)
        door = 's' if ly < 0 else 'n'
        if abs(ly) < 4: door = 'e' if lx < 0 else 'w'
        if not free_spot(x, y, w, d): continue
        add_house(x, y, w, d, h, random.choice(st['wall']), random.choice(st['roof']), door)
        n += 1
    for dx, dy in [(-6, -5), (6, -5), (-6, 5), (6, 5)]:
        add_prop('lamp', vx + dx + .5, vy + dy + .5, 0, 1, 5)
    add_prop('barrel', vx + 4.5, vy + 1.5, 20, 1, 5); add_prop('crate', vx - 4.5, vy + 2.5, 70, 1, 5)
    towns.append(dict(id=v['id'], name=v['name'], x=vx, y=vy, biome=v['biome'], radius=22, main=bool(v.get('main'))))
    SETTLE.append((vx, vy))


SETTLE = []
for v in [
    dict(id='robledal', name='Robledal', x=330, y=205, biome=FOREST, main=1),
    dict(id='arenal', name='Arenal', x=442, y=308, biome=DESERT, main=1),
    dict(id='villablanca', name='Villablanca', x=262, y=92, biome=ICEB, main=1),
    dict(id='cienaga', name='Pasarela de la Ciénaga', x=84, y=338, biome=SWAMPB, main=1),
]:
    make_village(v)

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
    roll = random.random()
    if roll < .16 and b in (SWAMPB, DESERT, FOREST, VOLCB, MOUNTB, JUNB):
        make_ruins(x, y, 'ruinas_%d' % len(towns), 'Ruinas de ' + gen_name(b), False); n_r += 1
    else:
        nm = gen_name(b)
        make_village(dict(id='v%d' % len(towns), name=nm, x=x, y=y, biome=b, abs=True, houses=random.choice([5, 6, 7, 8, 9])))
        n_v += 1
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
print('procedurales: aldeas %d, ruinas %d, cuevas %d' % (n_v, n_r, n_c))

# ------------------------------------------------------------------ caminos (con puentes sobre el rio)
for k in range(N):
    pass
occupied_b |= blocked & ~water
roads = [
    ((cx0 + HW, cy0), (sc(442) - 8, sc(308))),
    ((cx0, cy0 - HH), (sc(262), sc(92) + 17)),
    ((cx0 - HW, cy0), (sc(84) + 8, sc(338))),
    ((cx0 + 30, cy0 - HH), (sc(330) - 8, sc(205) + 8)),
    ((cx0, cy0 + HH), (sc(262), sc(470))),
    ((sc(330), sc(205) + 8), (sc(300), sc(262))),
    ((sc(442), sc(308)), (sc(468), sc(352))),
    ((sc(262), sc(92)), (sc(312), sc(60))),
    ((sc(84), sc(338)), (sc(58), sc(392))),
    ((sc(84), sc(338)), (sc(92), sc(432))),
]
for a, b in roads:
    road_line(a, b)


def sea_water_on(a, b):
    n = int(max(abs(b[0] - a[0]), abs(b[1] - a[1])))
    sea = wat = 0
    for i in range(0, n, 2):
        t = i / max(1, n)
        x = int(a[0] + (b[0] - a[0]) * t); y = int(a[1] + (b[1] - a[1]) * t)
        if biome[y, x] == SEA: sea += 1
        if ground[y, x] in (WATER,): wat += 1
    return sea, wat


vil = [(t['x'], t['y']) for t in towns if not t.get('cave') and not t.get('ruin')]
done = set()
for i, a in enumerate(vil):
    near = sorted(range(len(vil)), key=lambda j: (vil[j][0] - a[0]) ** 2 + (vil[j][1] - a[1]) ** 2)[1:3]
    for j in near:
        key_ = (min(i, j), max(i, j))
        b = vil[j]
        if key_ in done or math.hypot(b[0] - a[0], b[1] - a[1]) > 260: continue
        done.add(key_)
        sea, wat = sea_water_on(a, b)
        if sea == 0 and wat < 14:
            road_line(a, b)
# cuevas y ruinas: ramal al asentamiento mas cercano
for t in towns:
    if t.get('cave') or t.get('ruin'):
        c = (t['x'], t['y']); j = min(vil, key=lambda p: (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2)
        if math.hypot(j[0] - c[0], j[1] - c[1]) < 140:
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
          ROCK: (122, 122, 134), BASALT: (62, 50, 48), LAVA: (255, 112, 24), JUNG: (34, 104, 52)}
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
