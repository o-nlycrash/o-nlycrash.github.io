#!/usr/bin/env python3
"""gen_mundo2.py - genera el mundo nuevo de z2d (data/mundo2/): 2560x2048 casillas x 16 pisos, mismo formato que data/mundo/.
Mapa propio (no es copia de ninguno): continente en anillo con un mar interior, 14 ciudades nuevas, biomas, rios, caminos,
cuevas y mazmorras por debajo. Todo se calcula por semilla fija, asi que se puede regenerar igual.
Byte por casilla: bits 0-3 clase (1 agua, 2 pasto, 3 arbol, 4 piedra/suelo, 5 montana, 6 arena, 7 tierra, 8 muro/edificio,
9 nieve, 10 hielo, 11 pasto claro, 12 ladrillo, 13 escalera, 14 lava, 15 objeto), bit4 caminable, bit5 baja, bit6 sube, bit7 sin pareja.
Uso: python3 tools/gen_mundo2.py [--preview /tmp/m2]
"""
import argparse, json, os
import numpy as np
import cv2
from PIL import Image
from scipy import ndimage as ndi

W, H = 2560, 2048
Z0 = 7
rng = np.random.default_rng(20261221)

# ------------------------------------------------------------------ ruido
def fbm(h, w, base, octv=5, seed_rng=None):
    r = seed_rng or rng
    out = np.zeros((h, w), np.float32); amp = 1.0; tot = 0.0
    for o in range(octv):
        gh, gw = max(2, int(h / base) + 2), max(2, int(w / base) + 2)
        n = r.random((gh, gw)).astype(np.float32)
        out += amp * cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC)
        tot += amp; amp *= 0.5; base = max(2, base / 2)
    out /= tot
    return (out - out.min()) / (out.max() - out.min())

def blob(shape, cx, cy, rx, ry, wt=1.0, cell=4):
    h, w = shape
    ys = (np.arange(h) * cell)[:, None]; xs = (np.arange(w) * cell)[None, :]
    return wt * np.exp(-(((xs - cx) / rx) ** 2 + ((ys - cy) / ry) ** 2))

# ------------------------------------------------------------------ ciudades (nombre, x, y, estilo, tipo)
# estilos: 0 piedra, 1 desierto, 2 nieve, 3 jungla, 4 madera, 5 enano, 6 metal, 7 pantano, 8 volcan
CITIES = [
    ('Aldoria',    1280, 1330, 0, 'castillo'),
    ('Valmora',     560,  820, 4, 'bosque'),
    ('Brumhaven',   960,  330, 2, 'puerto'),
    ('Skarholm',    330,  230, 2, 'fortaleza'),
    ('Kharazun',   1040,  690, 5, 'montana'),
    ('Sandara',    1900, 1500, 1, 'oasis'),
    ('Zahira',     2250, 1180, 1, 'puerto'),
    ('Mirewatch',   330, 1150, 7, 'pilotes'),
    ('Xocatl',      620, 1700, 3, 'jungla'),
    ('Porto Salvo',1120, 1830, 3, 'puerto'),
    ('Ferrum',     1560, 1890, 6, 'industrial'),
    ('Emberfall',  2120,  520, 8, 'forja'),
    ('Harrowgate', 1750,  930, 0, 'fortaleza'),
    ('Dunmere',     820, 1250, 0, 'aldea'),
]

# semillas de bioma (estilo por cercania, con borde irregular)
SEEDS = [(330, 230, 2), (900, 230, 2), (1500, 200, 2), (2150, 440, 8), (2350, 620, 8),
         (1900, 1550, 1), (2250, 1250, 1), (1700, 1850, 1), (2000, 1300, 1),
         (550, 1700, 3), (1100, 1850, 3), (300, 1520, 3),
         (330, 1100, 7), (520, 1330, 7),
         (550, 850, 4), (800, 520, 4), (1500, 1420, 4), (1050, 1500, 4),
         (1250, 1000, 0), (1750, 950, 0), (1000, 1250, 0), (1300, 600, 0), (2000, 800, 0), (800, 1000, 0)]

CITY_R = 105


def make_terrain():
    ch, cw = H // 4, W // 4
    f = np.zeros((ch, cw), np.float32)
    for (cx, cy, rx, ry, wt) in [
        (600, 1000, 480, 720, 1.0), (1300, 560, 820, 330, 1.0), (1950, 1000, 460, 680, 1.0), (1300, 1520, 860, 330, 1.0),
        (330, 230, 230, 190, 1.1), (2200, 380, 280, 260, 1.0), (1900, 1600, 520, 380, 1.0), (1560, 1890, 190, 110, 1.3),
        (550, 1700, 400, 300, 1.0), (1100, 1820, 350, 190, 1.0), (330, 1160, 200, 160, 1.0), (1280, 1330, 260, 160, 1.0),
        (900, 330, 330, 130, 1.0), (2250, 1180, 200, 200, 1.0), (1750, 930, 190, 160, 1.0), (1040, 700, 260, 200, 1.0),
        (620, 1700, 150, 120, 1.0), (560, 820, 150, 150, 1.0), (820, 1250, 130, 110, 1.0),
    ]:
        f += blob(f.shape, cx, cy, rx, ry, wt)
    f -= blob(f.shape, 1280, 1000, 390, 300, 1.45)          # mar interior
    f -= blob(f.shape, 1520, 1500, 120, 90, 0.9)            # bahia sur
    f -= blob(f.shape, 700, 560, 110, 60, 0.9)              # fiordo oeste
    f -= blob(f.shape, 1700, 320, 150, 70, 0.9)             # canal norte
    f -= blob(f.shape, 470, 330, 55, 150, 1.5)              # canal de Skarholm
    f -= blob(f.shape, 1560, 1745, 300, 45, 1.5)            # canal de Ferrum
    for (cx, cy, rx, ry) in [(170, 1750, 90, 70), (2420, 1750, 100, 80), (2420, 250, 70, 60), (1900, 1980, 120, 40), (700, 1990, 110, 40), (1300, 90, 130, 40)]:
        f += blob(f.shape, cx, cy, rx, ry, 1.4)                # islotes
    f = cv2.resize(f, (W, H), interpolation=cv2.INTER_CUBIC)
    warp = fbm(H, W, 96, 5)
    fine = fbm(H, W, 20, 3)
    f = f + (warp - 0.5) * 0.55 + (fine - 0.5) * 0.18
    ey = np.minimum(np.arange(H), H - 1 - np.arange(H))[:, None]; ex = np.minimum(np.arange(W), W - 1 - np.arange(W))[None, :]
    f = f - np.clip(1 - np.minimum(ey, ex) / 150.0, 0, 1) * 1.2
    land = f > 0.78
    # islas diminutas descartadas, lagos pequenos rellenados
    lab, n = ndi.label(land)
    sizes = ndi.sum(land, lab, range(1, n + 1))
    keep = np.zeros(n + 1, bool); keep[1:] = sizes > 1500
    land = keep[lab]
    wl, nw = ndi.label(~land)
    ws = ndi.sum(~land, wl, range(1, nw + 1))
    small = np.zeros(nw + 1, bool); small[1:] = ws < 400
    land |= small[wl]
    return land, f


def carve_city_land(land):
    yy, xx = np.mgrid[0:H, 0:W]
    for (n, cx, cy, sty, tp) in CITIES:
        r = 70 if tp != 'montana' else 40
        d = np.hypot(xx - cx, yy - cy)
        land |= d < r + (fbm(H, W, 30, 2)[cy - 1:cy, cx - 1:cx][0, 0] * 6)
    return land


def rivers(land, dist_coast, hi):
    water = np.zeros((H, W), bool)
    # nacen en puntos altos del interior y bajan hacia la costa mas cercana (camino codicioso con ruido)
    dist = dist_coast
    starts = []
    cand = np.argwhere((dist > 70) & (hi > 0.62))
    rng.shuffle(cand)
    chosen = []
    for (y, x) in cand:
        if all(abs(x - a) + abs(y - b) > 420 for a, b in chosen):
            chosen.append((x, y))
        if len(chosen) >= 9:
            break
    gy, gx = np.gradient(ndi.gaussian_filter(dist.astype(np.float32), 6))
    for (x, y) in chosen:
        px, py = float(x), float(y)
        for _ in range(1800):
            ix, iy = int(px), int(py)
            if not (2 <= ix < W - 2 and 2 <= iy < H - 2) or not land[iy, ix]:
                break
            if dist[iy, ix] <= 2:
                break
            vx, vy = -gx[iy, ix], -gy[iy, ix]
            nrm = np.hypot(vx, vy) + 1e-6
            ang = np.arctan2(vy / nrm, vx / nrm) + rng.normal(0, 0.5)
            px += np.cos(ang) * 2.2; py += np.sin(ang) * 2.2
            cv2.circle(water.view(np.uint8), (int(px), int(py)), 2, 1, -1)
    return water


def build_surface():
    land, f = make_terrain()
    land = carve_city_land(land)
    dist = ndi.distance_transform_edt(land).astype(np.float32)           # tierra adentro
    wdist = ndi.distance_transform_edt(~land).astype(np.float32)          # mar afuera
    hi = fbm(H, W, 200, 5)
    ridge = 1 - np.abs(2 * fbm(H, W, 110, 5) - 1)
    # estilos por Voronoi con borde irregular
    ch, cw = H // 4, W // 4
    wx = (fbm(ch, cw, 18, 4) - 0.5) * 520; wy = (fbm(ch, cw, 18, 4) - 0.5) * 520
    ys = np.arange(ch)[:, None] * 4 + wy; xs = np.arange(cw)[None, :] * 4 + wx
    best = np.full((ch, cw), 1e9, np.float32); sty = np.zeros((ch, cw), np.uint8)
    for (sx, sy, s) in SEEDS:
        d = (xs - sx) ** 2 + (ys - sy) ** 2
        m = d < best; best[m] = d[m]; sty[m] = s
    yy4, xx4 = np.mgrid[0:ch, 0:cw]
    for (n, cx, cy, s, tp) in CITIES:
        m = (xx4 * 4 - cx) ** 2 + (yy4 * 4 - cy) ** 2 < CITY_R ** 2
        sty[m] = s
    sty_full = cv2.resize(sty, (W, H), interpolation=cv2.INTER_NEAREST)
    cls = np.zeros((H, W), np.uint8); walk = np.zeros((H, W), bool)
    # agua
    cls[~land] = 1
    # base por estilo
    tree = fbm(H, W, 26, 4); patch = fbm(H, W, 40, 3); fine = rng.random((H, W)).astype(np.float32)
    ground = np.where(land, 2, 1).astype(np.uint8)
    # montanas: crestas en el interior, mas en las zonas elevadas
    mount = land & (dist > 24) & (ridge > 0.90) & (hi > 0.50)
    for (n, cx, cy, s, tp) in CITIES:
        r = 135 if tp == 'montana' else CITY_R
        yy, xx = np.mgrid[max(0, cy - r):min(H, cy + r), max(0, cx - r):min(W, cx + r)]
        mount[yy, xx] &= (np.hypot(xx - cx, yy - cy) > (70 if tp != 'montana' else 40))
    # cordillera central (alrededor de Kharazun) y volcan
    for (cx, cy, rx, ry) in [(1040, 690, 330, 190), (2120, 520, 190, 190)]:
        yy, xx = np.mgrid[max(0, cy - ry):min(H, cy + ry), max(0, cx - rx):min(W, cx + rx)]
        e = ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2
        mount[yy, xx] |= (e < 1.0) & (ridge[yy, xx] > 0.74 - 0.12 * (1 - e)) & land[yy, xx] & (np.hypot(xx - cx, yy - cy) > 62)
    mount = ndi.binary_opening(mount, iterations=1)
    mount &= land
    cls[land] = 2
    walk[land] = True
    # arena en la costa (no en nieve)
    beach = land & (wdist <= 0) & (dist <= 4)
    cls[beach] = 6
    # estilo 1 desierto: arena
    d1 = land & (sty_full == 1)
    cls[d1] = 6
    oasis = d1 & (fbm(H, W, 60, 3) > 0.80) & (dist > 12)
    cls[oasis] = 2
    cls[d1 & (tree > 0.72) & (fine > 0.9)] = 7                   # rocas
    # estilo 2 nieve
    d2 = land & (sty_full == 2)
    cls[d2] = 9
    # estilo 7 pantano: pasto + charcos
    d7 = land & (sty_full == 7)
    pool = d7 & (patch > 0.62)
    cls[pool] = 1; walk[pool] = False
    # estilo 8 volcan: tierra + lava
    d8 = land & (sty_full == 8)
    cls[d8] = 7
    lava = d8 & (fbm(H, W, 34, 4) > 0.69) & ~mount
    cls[lava] = 14; walk[lava] = False
    # pasto claro (flores)
    fl = land & (cls == 2) & (patch > 0.78)
    cls[fl] = 11
    # arboles
    dens = {0: 0.62, 4: 0.46, 3: 0.50, 7: 0.60, 2: 0.58, 1: 0.99, 8: 0.99}
    thr = np.zeros((H, W), np.float32)
    for s, v in dens.items():
        thr[sty_full == s] = v
    isGroundTree = land & ((cls == 2) | (cls == 11) | (cls == 9) | (cls == 7) & (sty_full == 7)) & (tree > thr) & (fine > 0.35)
    # claros alrededor de las ciudades
    for (n, cx, cy, s, tp) in CITIES:
        r = 90
        y0, y1, x0, x1 = max(0, cy - r), min(H, cy + r), max(0, cx - r), min(W, cx + r)
        yy, xx = np.mgrid[y0:y1, x0:x1]
        isGroundTree[y0:y1, x0:x1] &= (np.hypot(xx - cx, yy - cy) > 78)
    # palmeras sueltas en el desierto, cerca de oasis
    pal = d1 & ((cls == 2) | (cls == 6)) & (fbm(H, W, 22, 3) > 0.80) & (fine > 0.6) & oasis
    cls[isGroundTree] = 3
    cls[pal] = 3
    # montanas encima de todo
    cls[mount] = 5; walk[mount] = False
    # pie de montana: tierra caminable
    foot = land & ~mount & ndi.binary_dilation(mount, iterations=5) & (cls != 14) & (sty_full != 2)
    cls[foot & (cls != 3)] = 7
    # rocas sueltas (no caminables): tierra con penasco
    rock = land & (cls != 5) & (rng.random((H, W)) < 0.0035) & ((cls == 2) | (cls == 7) | (cls == 6) | (cls == 9))
    cls[rock] = 7; walk[rock] = False
    # caminable por clase
    walk[(cls == 2) | (cls == 11) | (cls == 6) | (cls == 9) | ((cls == 7) & ~rock) | (cls == 4) | (cls == 10)] = True
    walk[cls == 3] = False
    walk[cls == 7] = ~rock[cls == 7]
    # mar de hielo en el norte (caminable)
    ice = (~land) & (sty_full == 2) & (wdist < 26) & (fbm(H, W, 30, 3) > 0.45)
    cls[ice] = 10; walk[ice] = True
    # rios
    rv = rivers(land, dist, hi)
    rv &= ~((cls == 5)) & land
    # no cortar ciudades
    for (n, cx, cy, s, tp) in CITIES:
        yy, xx = np.mgrid[max(0, cy - 85):min(H, cy + 85), max(0, cx - 85):min(W, cx + 85)]
        rv[yy, xx] &= (np.hypot(xx - cx, yy - cy) > 80)
    cls[rv] = 1; walk[rv] = False
    return dict(cls=cls, walk=walk, land=land, sty=sty_full, dist=dist, mount=mount, wdist=wdist, hi=hi)


PAL = [(0, 0, 0), (51, 102, 170), (0, 204, 0), (0, 102, 0), (153, 153, 153), (102, 102, 102), (255, 204, 153), (153, 102, 51),
       (255, 51, 0), (255, 255, 255), (204, 255, 255), (153, 255, 102), (153, 51, 0), (255, 255, 0), (255, 102, 0), (200, 200, 120)]


def preview(cls, path, scale=4):
    pal = np.array(PAL, np.uint8)
    img = pal[cls][::scale, ::scale]
    Image.fromarray(img).save(path)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--preview', default='/tmp/m2')
    a = ap.parse_args()
    os.makedirs(a.preview, exist_ok=True)
    pass


# ================================================================== ciudades y caminos
SURF_FLAG = np.zeros((H, W), np.uint8)


class Canvas:
    def __init__(self, cls, walk):
        self.c, self.w = cls, walk

    def rect(self, x0, y0, x1, y1, cl, wk):
        x0, y0 = max(0, x0), max(0, y0); x1, y1 = min(W, x1), min(H, y1)
        if x1 <= x0 or y1 <= y0:
            return
        self.c[y0:y1, x0:x1] = cl; self.w[y0:y1, x0:x1] = wk

    def disk(self, cx, cy, r, cl, wk):
        y0, y1, x0, x1 = max(0, cy - r), min(H, cy + r + 1), max(0, cx - r), min(W, cx + r + 1)
        yy, xx = np.mgrid[y0:y1, x0:x1]
        m = (xx - cx) ** 2 + (yy - cy) ** 2 <= r * r
        self.c[y0:y1, x0:x1][m] = cl; self.w[y0:y1, x0:x1][m] = wk

    def line(self, x0, y0, x1, y1, wd, cl, wk):
        m = np.zeros((H, W), np.uint8)
        cv2.line(m, (int(x0), int(y0)), (int(x1), int(y1)), 1, wd)
        self.c[m > 0] = cl; self.w[m > 0] = wk

    def house(self, x, y, w, h, wall=8, door='s', inner=8, flat=False):
        """edificio: contorno no caminable + interior caminable + puerta"""
        self.rect(x, y, x + w, y + h, wall, False)
        self.rect(x + 1, y + 1, x + w - 1, y + h - 1, inner, True)
        if door == 's':
            dx = x + w // 2; self.rect(dx, y + h - 1, dx + 1, y + h, inner, True); self.rect(dx, y + h, dx + 1, y + h + 1, 4, True)
        elif door == 'n':
            dx = x + w // 2; self.rect(dx, y, dx + 1, y + 1, inner, True); self.rect(dx, y - 1, dx + 1, y, 4, True)
        elif door == 'e':
            dy = y + h // 2; self.rect(x + w - 1, dy, x + w, dy + 1, inner, True); self.rect(x + w, dy, x + w + 1, dy + 1, 4, True)
        elif door == 'w':
            dy = y + h // 2; self.rect(x, dy, x + 1, dy + 1, inner, True); self.rect(x - 1, dy, x, dy + 1, 4, True)

    def lamp(self, x, y):
        if 0 <= x < W and 0 <= y < H:
            self.c[y, x] = 15; self.w[y, x] = False; SURF_FLAG[y, x] = 0x20


def wallring(cv, cx, cy, hw, hh, th=2, gates=('n', 's', 'e', 'w'), gw=5):
    cv.rect(cx - hw, cy - hh, cx + hw + 1, cy + hh + 1, 12, False)
    cv.rect(cx - hw + th, cy - hh + th, cx + hw + 1 - th, cy + hh + 1 - th, 4, True)
    for g in gates:                       # puertas: hueco en la muralla
        if g == 'n': cv.rect(cx - gw // 2, cy - hh - 1, cx + gw // 2 + 1, cy - hh + th + 1, 4, True)
        if g == 's': cv.rect(cx - gw // 2, cy + hh - th, cx + gw // 2 + 1, cy + hh + 2, 4, True)
        if g == 'w': cv.rect(cx - hw - 1, cy - gw // 2, cx - hw + th + 1, cy + gw // 2 + 1, 4, True)
        if g == 'e': cv.rect(cx + hw - th, cy - gw // 2, cx + hw + 2, cy + gw // 2 + 1, 4, True)
    for sx in (-1, 1):
        for sy in (-1, 1):                # torres de esquina
            tx, ty = cx + sx * hw, cy + sy * hh
            cv.rect(tx - 3, ty - 3, tx + 4, ty + 4, 12, False)


def streets_grid(cv, cx, cy, hw, hh, step=22, wd=4):
    for gx in range(-hw + step // 2, hw, step):
        cv.rect(cx + gx - wd // 2, cy - hh, cx + gx + wd // 2 + 1, cy + hh + 1, 4, True)
    for gy in range(-hh + step // 2, hh, step):
        cv.rect(cx - hw, cy + gy - wd // 2, cx + hw + 1, cy + gy + wd // 2 + 1, 4, True)


def fill_houses(cv, cx, cy, hw, hh, step=22, wall=8, inner=8, skip=None, rr=None, big=0.0):
    r = rr or rng
    for gx in range(-hw + step // 2 - step, hw + 1, step):
        for gy in range(-hh + step // 2 - step, hh + 1, step):
            x0, y0 = cx + gx + 4, cy + gy + 4           # hueco entre calles
            for (ox, oy) in [(0, 0), (step // 2 - 1, 0)]:
                if r.random() < 0.18:
                    continue
                w, h = int(r.integers(7, 11)), int(r.integers(6, 9))
                x, y = x0 + ox, y0 + oy
                if abs(x - cx) > hw - 4 or abs(y - cy) > hh - 4:
                    continue
                if skip and skip(x, y, w, h):
                    continue
                cv.house(x, y, w, h, wall if r.random() > 0.2 else 12, 's' if r.random() < 0.6 else 'n', inner)


def plaza(cv, cx, cy, r=9, fountain=True):
    cv.disk(cx, cy, r, 4, True)
    if fountain:
        cv.c[cy, cx] = 15; cv.w[cy, cx] = False; SURF_FLAG[cy, cx] = 0x40
    for a in range(0, 360, 60):
        cv.lamp(int(cx + (r - 1) * np.cos(np.radians(a))), int(cy + (r - 1) * np.sin(np.radians(a))))


def lamps_along(cv, x0, y0, x1, y1, every=10):
    n = max(1, int(np.hypot(x1 - x0, y1 - y0) // every))
    for i in range(1, n):
        t = i / n
        cv.lamp(int(x0 + (x1 - x0) * t) + 3, int(y0 + (y1 - y0) * t) + 3)


def crates(cv, cx, cy, n, r=34, rr=None):
    g = rr or rng
    for _ in range(n):
        x, y = int(cx + g.integers(-r, r)), int(cy + g.integers(-r, r))
        if cv.c[y, x] == 4 and cv.w[y, x]:
            cv.c[y, x] = 15; cv.w[y, x] = False


def pier(cv, S, cx, cy, count=3):
    """muelles hacia el agua mas cercana"""
    land = S['land']
    d, idx = ndi.distance_transform_edt(land, return_indices=True)
    sub = land[max(0, cy - 70):cy + 70, max(0, cx - 70):cx + 70]
    wy, wx = idx[0][cy, cx], idx[1][cy, cx]          # agua mas cercana al centro
    ang = np.arctan2(wy - cy, wx - cx)
    for k in range(count):
        off = (k - (count - 1) / 2) * 11
        ox, oy = -np.sin(ang) * off, np.cos(ang) * off
        sx, sy = cx + ox + np.cos(ang) * 8, cy + oy + np.sin(ang) * 8
        ex, ey = wx + ox + np.cos(ang) * 26, wy + oy + np.sin(ang) * 26
        cv.line(sx, sy, ex, ey, 4, 4, True)
        for i in range(2, 12, 3):
            t = i / 12
            px, py = int(sx + (ex - sx) * t), int(sy + (ey - sy) * t)
    return (wx, wy)


def build_city(cv, S, city):
    n, cx, cy, sty, tp = city
    g = np.random.default_rng(abs(hash(n)) % 99991 + 7)
    inner = 8
    if tp == 'castillo':
        wallring(cv, cx, cy, 64, 56, 2)
        streets_grid(cv, cx, cy, 58, 50, 20, 5)
        fill_houses(cv, cx, cy, 58, 50, 20, rr=g, skip=lambda x, y, w, h: abs(x - cx) < 18 and abs(y - cy) < 16)
        cv.house(cx - 12, cy - 12, 24, 20, 12, 's', 8)              # castillo
        cv.rect(cx - 2, cy - 9, cx + 3, cy - 4, 4, True)
        plaza(cv, cx, cy + 22, 8)
        for gx in (-20, 20): lamps_along(cv, cx + gx, cy - 50, cx + gx, cy + 50, 8)
        crates(cv, cx, cy, 30, 50, g)
    elif tp == 'fortaleza':
        wallring(cv, cx, cy, 46, 40, 2, gates=('s', 'n'), gw=5)
        cv.rect(cx - 2, cy - 38, cx + 3, cy + 39, 4, True)
        cv.rect(cx - 44, cy - 2, cx + 45, cy + 3, 4, True)
        for (hx, hy, w, h, d) in [(-40, -34, 16, 12, 's'), (24, -34, 16, 12, 's'), (-40, 8, 16, 14, 'n'), (24, 8, 16, 14, 'n'), (-14, -28, 11, 10, 's'), (4, -28, 11, 10, 's'), (-14, 10, 11, 10, 'n'), (4, 10, 11, 10, 'n')]:
            cv.house(cx + hx, cy + hy, w, h, 12 if g.random() < 0.5 else 8, d, 8)
        plaza(cv, cx, cy, 6)
        crates(cv, cx, cy, 14, 36, g)
    elif tp == 'puerto':
        streets_grid(cv, cx, cy, 52, 44, 20, 4)
        fill_houses(cv, cx, cy, 52, 44, 20, rr=g)
        plaza(cv, cx, cy, 8)
        pier(cv, S, cx, cy, 3)
        crates(cv, cx, cy, 40, 40, g)
        lamps_along(cv, cx - 50, cy, cx + 50, cy, 9)
    elif tp == 'bosque':
        for i in range(26):
            ang = g.uniform(0, 6.2832); r = g.uniform(14, 55)
            x, y = int(cx + r * np.cos(ang)), int(cy + r * np.sin(ang))
            cv.line(cx, cy, x, y + 5, 3, 7, True)
            cv.house(x - 4, y - 3, int(g.integers(7, 10)), int(g.integers(6, 8)), 8, 's', 8)
        plaza(cv, cx, cy, 8)
        cv.c[cy, cx] = 3; cv.w[cy, cx] = False
    elif tp == 'montana':
        cv.disk(cx, cy, 56, 4, True)
        cv.rect(cx - 66, cy - 3, cx - 40, cy + 4, 4, True); cv.rect(cx + 40, cy - 3, cx + 66, cy + 4, 4, True)
        cv.rect(cx - 3, cy + 40, cx + 4, cy + 66, 4, True)
        for (hx, hy, w, h) in [(-44, -30, 14, 11), (30, -30, 14, 11), (-44, 18, 14, 11), (30, 18, 14, 11), (-14, -42, 28, 14), (-12, 22, 24, 12)]:
            cv.house(cx + hx, cy + hy, w, h, 12, 's', 8)
        plaza(cv, cx, cy, 9)
        crates(cv, cx, cy, 16, 36, g)
    elif tp == 'oasis':
        cv.disk(cx - 24, cy + 4, 13, 1, False)
        cv.disk(cx - 24, cy + 4, 17, 2, True); cv.disk(cx - 24, cy + 4, 13, 1, False)
        for a in range(0, 360, 36): 
            x, y = int(cx - 24 + 19 * np.cos(np.radians(a))), int(cy + 4 + 19 * np.sin(np.radians(a)))
            cv.c[y, x] = 3; cv.w[y, x] = False
        streets_grid(cv, cx + 10, cy, 48, 42, 22, 4)
        fill_houses(cv, cx + 10, cy, 48, 42, 22, rr=g, skip=lambda x, y, w, h: (x - (cx - 24)) ** 2 + (y - (cy + 4)) ** 2 < 28 ** 2 or (abs(x - (cx + 30)) < 24 and abs(y - (cy - 20)) < 22))
        cv.house(cx + 14, cy - 40, 34, 32, 12, 's', 12)               # piramide-templo (entrada a la tumba)
        cv.rect(cx + 24, cy - 34, cx + 38, cy - 14, 12, False)
        cv.rect(cx + 30, cy - 12, cx + 32, cy - 6, 4, True)
        plaza(cv, cx + 10, cy + 26, 8)
        crates(cv, cx, cy, 30, 40, g)
    elif tp == 'pilotes':
        cv.disk(cx, cy, 52, 4, True)
        for i in range(34):
            ang = g.uniform(0, 6.2832); r = g.uniform(10, 50)
            x, y = int(cx + r * np.cos(ang)), int(cy + r * np.sin(ang))
            cv.house(x - 4, y - 3, 8, 6, 8, 's', 8)
            cv.line(cx, cy, x, y + 4, 3, 4, True)
        plaza(cv, cx, cy, 6)
        crates(cv, cx, cy, 16, 44, g)
    elif tp == 'jungla':
        for i in range(24):
            ang = g.uniform(0, 6.2832); r = g.uniform(12, 52)
            x, y = int(cx + r * np.cos(ang)), int(cy + r * np.sin(ang))
            cv.line(cx, cy, x, y + 4, 3, 7, True)
            cv.house(x - 4, y - 3, 8, 6, 8, 's', 8)
        for k in range(5):                                           # templo escalonado
            cv.rect(cx - 20 + k * 3, cy - 18 + k * 3, cx + 21 - k * 3, cy + 5 - k * 2, 12 if k % 2 == 0 else 8, False)
        cv.rect(cx - 2, cy + 5, cx + 3, cy + 16, 4, True)
        cv.rect(cx - 3, cy - 3, cx + 4, cy + 4, 4, True)
        plaza(cv, cx, cy + 22, 6, False)
        crates(cv, cx, cy, 12, 40, g)
    elif tp == 'industrial':
        cv.rect(cx - 60, cy - 46, cx + 61, cy + 47, 4, True)
        for gx in range(-52, 60, 26):
            for gy in range(-38, 40, 24):
                cv.house(cx + gx, cy + gy, 20, 16, 12, 's' if g.random() < 0.6 else 'n', 12)
        cv.rect(cx - 6, cy - 6, cx + 7, cy + 7, 12, False); cv.rect(cx - 4, cy - 4, cx + 5, cy + 5, 4, True)
        cv.rect(cx - 2, cy + 5, cx + 3, cy + 9, 4, True)
        for a in range(0, 360, 45):
            cv.lamp(int(cx + 30 * np.cos(np.radians(a))), int(cy + 20 * np.sin(np.radians(a))))
        crates(cv, cx, cy, 50, 50, g)
        pier(cv, S, cx, cy, 2)
    elif tp == 'forja':
        cv.disk(cx, cy, 56, 4, True)
        cv.disk(cx, cy, 62, 14, False); cv.disk(cx, cy, 55, 4, True)             # foso de lava
        for gx in (-3, 3):
            cv.rect(cx - 3, cy + 54, cx + 4, cy + 63, 4, True)               # puente sur
        for (hx, hy, w, h) in [(-40, -32, 20, 14), (20, -32, 20, 14), (-40, 14, 20, 14), (20, 14, 20, 14), (-10, -40, 20, 12)]:
            cv.house(cx + hx, cy + hy, w, h, 12, 's' if hy > 0 else 'n', 8)
        cv.disk(cx, cy, 12, 4, True); cv.disk(cx, cy, 4, 14, False)
        for a in range(0, 360, 45):
            cv.lamp(int(cx + 16 * np.cos(np.radians(a))), int(cy + 16 * np.sin(np.radians(a))))
        crates(cv, cx, cy, 14, 36, g)
    elif tp == 'aldea':
        cv.disk(cx, cy, 36, 4, True)
        for i in range(9):
            ang = i * 40 + g.uniform(-8, 8); r = g.uniform(14, 30)
            x, y = int(cx + r * np.cos(np.radians(ang))), int(cy + r * np.sin(np.radians(ang)))
            cv.house(x - 4, y - 3, 8, 6, 8, 's', 8)
        for (px, py) in [(-48, 22), (30, 24), (-46, -34)]:
            for row in range(0, 10, 2):
                cv.rect(cx + px, cy + py + row, cx + px + 14, cy + py + row + 1, 7, True)
                cv.rect(cx + px, cy + py + row + 1, cx + px + 14, cy + py + row + 2, 11, True)
        plaza(cv, cx, cy, 5)
        crates(cv, cx, cy, 8, 30, g)


# ------------------------------------------------------------------ caminos
EDGES = [('Aldoria', 'Dunmere'), ('Dunmere', 'Mirewatch'), ('Dunmere', 'Xocatl'), ('Xocatl', 'Porto Salvo'), ('Porto Salvo', 'Aldoria'),
         ('Aldoria', 'Harrowgate'), ('Harrowgate', 'Zahira'), ('Harrowgate', 'Sandara'), ('Sandara', 'Ferrum'), ('Sandara', 'Aldoria'),
         ('Zahira', 'Emberfall'), ('Harrowgate', 'Emberfall'), ('Harrowgate', 'Kharazun'), ('Kharazun', 'Valmora'), ('Valmora', 'Mirewatch'),
         ('Kharazun', 'Brumhaven'), ('Brumhaven', 'Skarholm'), ('Valmora', 'Skarholm'), ('Valmora', 'Dunmere'), ('Zahira', 'Sandara')]


def build_roads(cv, S):
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import dijkstra
    B = 8
    gh, gw = H // B, W // B
    cl = S['cls']
    sm = cl[B // 2::B, B // 2::B][:gh, :gw]
    cost = np.ones((gh, gw), np.float32)
    cost[sm == 1] = 30; cost[sm == 5] = 120; cost[sm == 3] = 3; cost[sm == 14] = 400; cost[sm == 12] = 90; cost[sm == 8] = 40
    ids = np.arange(gh * gw).reshape(gh, gw)
    rows, cols, vals = [], [], []
    for dy, dx in [(0, 1), (1, 0), (1, 1), (1, -1)]:
        a = ids[max(0, -dy):gh - max(0, dy), max(0, -dx):gw - max(0, dx)]
        b = ids[max(0, dy):, max(0, dx):][:a.shape[0], :a.shape[1]] if dx >= 0 else ids[dy:, :gw + dx][:a.shape[0], :a.shape[1]]
        if dx < 0:
            a = ids[:gh - dy, -dx:]
            b = ids[dy:, :gw + dx]
        ca = cost.ravel()[a.ravel()]; cb = cost.ravel()[b.ravel()]
        wgt = (ca + cb) / 2 * (1.414 if dx and dy else 1)
        rows += [a.ravel(), b.ravel()]; cols += [b.ravel(), a.ravel()]; vals += [wgt, wgt]
    G = coo_matrix((np.concatenate(vals), (np.concatenate(rows), np.concatenate(cols))), shape=(gh * gw, gh * gw)).tocsr()
    pos = {c[0]: (c[1] // B, c[2] // B) for c in CITIES}
    srcs = sorted({a for a, b in EDGES})
    cache = {}
    for a in srcs:
        ax, ay = pos[a]
        dist, pred = dijkstra(G, directed=False, indices=ay * gw + ax, return_predecessors=True)
        cache[a] = pred
    road = np.zeros((H, W), np.uint8)
    for (a, b) in EDGES:
        pred = cache[a]; bx, by = pos[b]
        node = by * gw + bx; pts = []
        while node >= 0 and len(pts) < 5000:
            pts.append(((node % gw) * B + B // 2, (node // gw) * B + B // 2)); node = pred[node]
        pts = np.array(pts, np.float32)
        if len(pts) < 2:
            continue
        pts += rng.normal(0, 1.2, pts.shape)
        pts = cv2.GaussianBlur(pts.reshape(-1, 1, 2), (1, 5), 0).reshape(-1, 2) if len(pts) > 5 else pts
        cv2.polylines(road, [pts.astype(np.int32).reshape(-1, 1, 2)], False, 1, 3)
    return road > 0


def apply_roads(S, cv, road):
    on_water = road & (S['cls'] == 1)
    on_rock = road & (S['cls'] == 5)
    cv.c[road & ~on_water] = 7; cv.w[road & ~on_water] = True
    cv.c[on_water] = 4; cv.w[on_water] = True                   # puentes de piedra
    cv.c[road & (S['cls'] == 9)] = 7


def build_world(preview_dir=None):
    S = build_surface()
    S['cls'] = S['cls'].copy()
    cv = Canvas(S['cls'], S['walk'])
    road = build_roads(cv, S)
    apply_roads(S, cv, road)
    for city in CITIES:
        build_city(cv, S, city)
    return S, cv


# ================================================================== subsuelo
class Under:
    def __init__(self):
        self.cls = {z: np.zeros((H, W), np.uint8) for z in range(-8, 1)}
        self.walk = {z: np.zeros((H, W), bool) for z in range(-8, 1)}
        self.flag = {z: np.zeros((H, W), np.uint8) for z in range(-8, 1)}
        self.links = []
        self.floors = {}                     # z -> lista de mascaras (para criaturas)


def ca_mask(box, g, fill=0.47, iters=4):
    h, w = box
    m = (g.random((h, w)) < fill).astype(np.float32)
    m[:3] = 0; m[-3:] = 0; m[:, :3] = 0; m[:, -3:] = 0
    for _ in range(iters):
        cnt = cv2.blur(m, (3, 3)) * 9
        m = (cnt >= 5).astype(np.float32)
    return m > 0


def room_mask(box, g, rooms=9):
    h, w = box
    m = np.zeros((h, w), np.uint8); cs = []
    for _ in range(rooms):
        rw, rh = int(g.integers(8, 18)), int(g.integers(7, 14))
        x, y = int(g.integers(3, w - rw - 3)), int(g.integers(3, h - rh - 3))
        m[y:y + rh, x:x + rw] = 1; cs.append((x + rw // 2, y + rh // 2))
    for a, b in zip(cs, cs[1:]):
        cv2.line(m, a, (b[0], a[1]), 1, 3); cv2.line(m, (b[0], a[1]), b, 1, 3)
    return m > 0


def carve_floor(U, z, cx, cy, kind, anchors, g, sz=(64, 76)):
    h, w = sz
    x0, y0 = int(np.clip(cx - w // 2, 4, W - w - 4)), int(np.clip(cy - h // 2, 4, H - h - 4))
    m = ca_mask(sz, g, 0.47, 4) if kind == 'cueva' else room_mask(sz, g, 9)
    ay = [(ax - x0, ay_ - y0) for (ax, ay_) in anchors]
    for (ax, ay_) in ay:
        cv2.circle(m.view(np.uint8), (int(np.clip(ax, 2, w - 3)), int(np.clip(ay_, 2, h - 3))), 4, 1, -1)
    for a, b in zip(ay, ay[1:]):
        cv2.line(m.view(np.uint8), (int(np.clip(a[0], 2, w - 3)), int(np.clip(a[1], 2, h - 3))), (int(np.clip(b[0], 2, w - 3)), int(np.clip(b[1], 2, h - 3))), 1, 3)
    lab, n = ndi.label(m)
    keepl = {lab[int(np.clip(a[1], 2, h - 3)), int(np.clip(a[0], 2, w - 3))] for a in ay} - {0}
    m = np.isin(lab, list(keepl))
    full = np.zeros((H, W), bool)
    full[y0:y0 + h, x0:x0 + w] = m
    wall = ndi.binary_dilation(full, iterations=2) & ~full
    U.cls[z][wall & (U.cls[z] == 0)] = 5
    U.cls[z][full] = 4; U.walk[z][full] = True
    U.floors.setdefault(z, []).append(full)
    return full


def place_dungeon(U, S, ex, ey, floors, kind, g, sty):
    ox, oy = ex, ey
    z = 0
    sx, sy = ex, ey
    for i in range(floors):
        z_low = z - 1
        # escalera abajo en (sx,sy) del piso z; sube en (sx,sy) del piso z_low
        cx, cy = sx + int(g.integers(-18, 19)), sy + int(g.integers(-18, 19))
        anchors = [(sx, sy)]
        nxt = None
        if i < floors - 1:
            for _ in range(60):
                nx, ny = int(np.clip(cx + g.integers(-30, 31), 10, W - 10)), int(np.clip(cy + g.integers(-26, 27), 10, H - 10))
                if np.hypot(nx - sx, ny - sy) > 22:
                    nxt = (nx, ny); break
            if nxt: anchors.append(nxt)
        full = carve_floor(U, z_low, cx, cy, kind if (kind == 'cueva' or i > 0 or sty == 1) else kind, anchors, g)
        if sty == 8:
            lav = full & (fbm(H, W, 18, 2) > 0.66)
            lav &= ~ndi.binary_dilation(np.isin(np.arange(W)[None, :] + 0 * np.arange(H)[:, None], [0]) | False)
            for (ax, ay) in anchors:
                yy, xx = np.ogrid[:H, :W]
                lav &= ((xx - ax) ** 2 + (yy - ay) ** 2) > 49
            U.cls[z_low][lav] = 14; U.walk[z_low][lav] = False
        # aterrizajes
        def land(zz, x, y):
            arr_c = S['cls'] if zz == 0 else U.cls[zz]
            arr_w = S['walk'] if zz == 0 else U.walk[zz]
            for dx, dy in [(0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1)]:
                if arr_w[y + dy, x + dx] and arr_c[y + dy, x + dx] not in (13, 14, 15):
                    return (x + dx, y + dy)
            return None
        la = land(z, sx, sy); lb = land(z_low, sx, sy)
        if not la or not lb:
            return False
        if z == 0:
            S['cls'][sy, sx] = 13; S['walk'][sy, sx] = True; U.flag[0][sy, sx] |= 0x20
        else:
            U.cls[z][sy, sx] = 13; U.walk[z][sy, sx] = True; U.flag[z][sy, sx] |= 0x20
        U.cls[z_low][sy, sx] = 13; U.walk[z_low][sy, sx] = True; U.flag[z_low][sy, sx] |= 0x40
        U.links.append([sx, sy, z, lb[0], lb[1], z_low])
        U.links.append([sx, sy, z_low, la[0], la[1], z])
        z = z_low
        if not nxt:
            break
        sx, sy = nxt
    return True


def build_underground(S, cv):
    U = Under()
    g = np.random.default_rng(777)
    cls, walk, sty = S['cls'], S['walk'], S['sty']
    sites = []
    # montanas: pie de montana, caminable, lejos de ciudades
    foot = (cls == 7) & walk & ndi.binary_dilation(S['mount'], iterations=4) & (S['dist'] > 10)
    ys, xs = np.nonzero(foot)
    order = g.permutation(len(xs))
    cityxy = [(c[1], c[2]) for c in CITIES]
    want = {2: 3, 8: 3, 1: 3, 3: 2, 7: 1, 4: 2, 0: 4}
    got = {k: 0 for k in want}
    for i in order:
        x, y = int(xs[i]), int(ys[i])
        st = int(sty[y, x])
        if st not in want or got[st] >= want[st]:
            continue
        if any(np.hypot(x - a, y - b) < 130 for a, b in cityxy):
            continue
        if any(np.hypot(x - a, y - b) < 160 for a, b, _ in sites):
            continue
        nb = walk[y - 2:y + 3, x - 2:x + 3].sum()
        if nb < 18:
            continue
        sites.append((x, y, st)); got[st] += 1
    done = 0
    for (x, y, st) in sites:
        kind = 'sala' if st == 1 else 'cueva'
        if place_dungeon(U, S, x, y, 3 if st != 7 else 2, kind, g, st):
            done += 1
    # criptas bajo cada ciudad
    for (n, cx, cy, st, tp) in CITIES:
        best = None
        for r in range(6, 30):
            for ang in range(0, 360, 20):
                x, y = int(cx + r * np.cos(np.radians(ang))), int(cy + r * np.sin(np.radians(ang)))
                if cls[y, x] == 4 and walk[y, x] and walk[y - 1:y + 2, x - 1:x + 2].sum() >= 8:
                    best = (x, y); break
            if best: break
        if best and place_dungeon(U, S, best[0], best[1], 2, 'sala', g, st):
            done += 1
    print('mazmorras:', done)
    return U


def tidy(S, U):
    # limpia: no deja arboles sobre rutas, etc. (ya resuelto) y fija 'caminable' para escaleras
    pass


def spawns(S, U, g):
    cls, walk, sty = S['cls'], S['walk'], S['sty']
    out = []
    kinds = {0: ['escarabajo', 'chacal'], 4: ['chacal', 'chacal', 'momia'], 3: ['momia', 'escarabajo'], 7: ['escarabajo', 'momia'],
             1: ['momia', 'chacal', 'escarabajo'], 2: ['chacal', 'escarabajo'], 8: ['momia', 'momia', 'chacal']}
    cityxy = [(c[1], c[2]) for c in CITIES]
    tries = 0
    while len(out) < 260 and tries < 40000:
        tries += 1
        x, y = int(g.integers(20, W - 20)), int(g.integers(20, H - 20))
        if not walk[y, x] or cls[y, x] in (4, 15, 13):
            continue
        if any(np.hypot(x - a, y - b) < 95 for a, b in cityxy):
            continue
        out.append([str(g.choice(kinds.get(int(sty[y, x]), ['chacal']))), x, y, 0])
    for z, ms in U.floors.items():
        for m in ms:
            ys, xs = np.nonzero(m & U.walk[z] & (U.cls[z] == 4))
            if len(xs) < 40:
                continue
            for _ in range(5 + int(len(xs) // 500)):
                i = int(g.integers(0, len(xs)))
                out.append([str(g.choice(['momia', 'chacal', 'escarabajo'])), int(xs[i]), int(ys[i]), int(z)])
    return out


def city_points(S):
    pts = {}
    for (n, cx, cy, st, tp) in CITIES:
        best = None
        for r in range(0, 40):
            for dy in range(-r, r + 1):
                for dx in range(-r, r + 1):
                    if max(abs(dx), abs(dy)) != r: continue
                    x, y = cx + dx, cy + dy + 3
                    if S['cls'][y, x] in (4, 7, 2, 11, 6, 9) and S['walk'][y, x] and S['walk'][y - 1:y + 2, x - 1:x + 2].sum() == 9:
                        best = [x, y, 0]; break
                if best: break
            if best: break
        pts[n] = best or [cx, cy, 0]
    return pts


def connect_all(S, U, puntos):
    cls, walk = S['cls'], S['walk']
    pts = [tuple(v[:2]) for v in puntos.values()] + [(l[3], l[4]) for l in U.links if l[5] == 0]
    ax, ay = puntos['Aldoria'][:2]
    for it in range(8):
        lab, n = ndi.label(walk, structure=np.ones((3, 3)))
        main = lab[ay, ax]
        out = [p for p in pts if lab[p[1], p[0]] != main]
        if not out:
            print('conexion completa en', it, 'pasadas'); return
        d, idx = ndi.distance_transform_edt(lab != main, return_indices=True)
        for (x, y) in out:
            tx, ty = int(idx[1][y, x]), int(idx[0][y, x])
            m = np.zeros((H, W), np.uint8)
            cv2.line(m, (x, y), (tx, ty), 1, 3)
            prot = (cls == 13) | (cls == 15)
            sel = (m > 0) & ~prot
            bridge = sel & ((cls == 1) | (cls == 14))
            cls[sel & ~bridge] = 7; cls[bridge] = 4; walk[sel] = True
    print('quedaron desconectados:', len(out))


def export(S, cv, U, outdir):
    os.makedirs(outdir, exist_ok=True)
    flag0 = np.zeros((H, W), np.uint8)
    for f in range(16):
        z = Z0 - f
        if z == 0:
            c, w = S['cls'], S['walk']
            sf = SURF_FLAG.copy(); sf[c != 15] = 0; fl = U.flag[0] | sf
        elif z < 0 and z >= -8:
            c, w, fl = U.cls[z], U.walk[z], U.flag[z]
        else:
            c, w, fl = np.zeros((H, W), np.uint8), np.zeros((H, W), bool), flag0
        v = (c & 15) | (w.astype(np.uint8) << 4) | fl
        v[c == 0] = 0
        Image.fromarray(v, 'L').save(os.path.join(outdir, 'f%02d.png' % f), optimize=True)
    bio = S['sty'][::4, ::4].astype(np.uint8)
    Image.fromarray(bio, 'L').save(os.path.join(outdir, 'bio.png'))
    puntos = city_points(S)
    g = np.random.default_rng(31)
    meta = dict(w=W, h=H, x0=0, y0=0, pisos=16, z0=Z0, spawn=puntos['Aldoria'], puntos=puntos, criaturas=spawns(S, U, g), links=U.links,
                bio='bio.png', bioK=4, nombre='Eldara')
    json.dump(meta, open(os.path.join(outdir, 'mundo.json'), 'w'), separators=(',', ':'))
    return meta


if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--preview', default='/tmp/m2'); ap.add_argument('--out', default=None)
    a = ap.parse_args()
    S, cv = build_world()
    U = build_underground(S, cv)
    connect_all(S, U, city_points(S))
    preview(S['cls'], os.path.join(a.preview, 'surface.png'))
    for z in (-1, -2, -3):
        preview(U.cls[z], os.path.join(a.preview, 'under%d.png' % -z))
    print('tierra %.1f%%' % (100 * S['land'].mean()), 'links', len(U.links))
    out = a.out or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'mundo2')
    m = export(S, cv, U, out)
    print('puntos', m['puntos'])
