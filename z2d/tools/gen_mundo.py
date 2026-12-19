#!/usr/bin/env python3
"""gen_mundo.py - convierte los mapas reales de Tibia (github.com/tibiamaps/tibia-map-data, carpeta data/)
en el mundo de z2d: 2560x2048 casillas x 16 pisos, con las mismas dimensiones del original.

Entrada (--src): floor-00..15-map.png (paleta de 15 colores del minimapa) y floor-00..15-path.png (caminable = gris).
Salida (data/mundo/):
  f00.png .. f15.png  1 px = 1 casilla, escala de grises: bits 0-3 clase de color, bit4 caminable,
                       bit5 escalera que baja, bit6 escalera que sube, bit7 agujero sin pareja
  mundo.json          dimensiones, enlaces entre pisos, puntos (ciudades), spawn
Piso Tibia f (7 = suelo) -> Z de z2d = 7 - f (Z 0 superficie, +Z arriba, -Z subsuelo).
Uso: git clone --depth 1 https://github.com/tibiamaps/tibia-map-data /tmp/tm && python3 tools/gen_mundo.py --src /tmp/tm/data
"""
import argparse, json, os, sys
import numpy as np
from PIL import Image

PAL = [(0, 0, 0), (51, 102, 153), (0, 204, 0), (0, 102, 0), (153, 153, 153), (102, 102, 102), (255, 204, 153),
       (153, 102, 51), (255, 51, 0), (255, 255, 255), (204, 255, 255), (153, 255, 102), (153, 51, 0),
       (255, 255, 0), (255, 102, 0)]
YEL = 13
CITIES = [  # nombre, x, y (absolutas de Tibia, piso 7 = suelo)
    ('Thais', 32369, 32241), ('Carlin', 32360, 31782), ('Venore', 32957, 32076), ("Ab'Dendriel", 32732, 31634),
    ('Edron', 33191, 31818), ('Kazordoon', 32649, 31925), ('Ankrahmun', 33194, 32853), ('Darashia', 33213, 32454),
    ('Port Hope', 32594, 32745), ('Liberty Bay', 32317, 32826), ('Svargrond', 32212, 31132),
    ('Yalahar', 32787, 31276), ('Fibula', 32174, 32437), ('Rookgaard', 32097, 32219)]


def classify(m):
    out = np.zeros(m.shape[:2], np.uint8)
    for i, c in enumerate(PAL):
        out[(m == np.array(c, np.uint8)).all(-1)] = i
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--src', required=True)
    ap.add_argument('--out', default=os.path.join(os.path.dirname(__file__), '..', 'data', 'mundo'))
    a = ap.parse_args()
    b = json.load(open(os.path.join(a.src, 'bounds.json')))
    X0, Y0, W, H = b['xMin'], b['yMin'], b['width'], b['height']
    cls, walk = {}, {}
    for f in range(16):
        m = np.array(Image.open(os.path.join(a.src, 'floor-%02d-map.png' % f)).convert('RGB'))
        p = np.array(Image.open(os.path.join(a.src, 'floor-%02d-path.png' % f)).convert('RGB'))
        cls[f] = classify(m)
        walk[f] = (p[..., 0] == p[..., 1]) & (p[..., 1] == p[..., 2])
        walk[f] |= (cls[f] == YEL) & False
        cls[f][cls[f] == 1] = 1
    flag = {f: np.zeros((H, W), np.uint8) for f in range(16)}
    links = []

    def land(f, x, y, fx, fy):   # casilla caminable no escalera, junto a (x,y), la mas cercana a (fx,fy)
        best = None
        for dy in range(-1, 2):
            for dx in range(-1, 2):
                nx, ny = x + dx, y + dy
                if 0 <= nx < W and 0 <= ny < H and walk[f][ny, nx] and cls[f][ny, nx] not in (YEL, 1, 0, 14):
                    d = abs(nx - fx) + abs(ny - fy)
                    if best is None or d < best[0]:
                        best = (d, nx, ny)
        return best and (best[1], best[2])

    ys, xs = {}, {}
    for f in range(16):
        yy, xx = np.nonzero(cls[f] == YEL)
        ys[f], xs[f] = yy, xx
    used = {f: set() for f in range(16)}
    npair = 0
    for f in range(15):                       # f = piso de arriba, f+1 = piso de abajo
        up_pts = {(int(x), int(y)) for x, y in zip(xs[f], ys[f])}
        lo_pts = [(int(x), int(y)) for x, y in zip(xs[f + 1], ys[f + 1])]
        for (lx, ly) in lo_pts:
            cand = []
            for dy in range(-2, 3):
                for dx in range(-2, 3):
                    q = (lx + dx, ly + dy)
                    if q in up_pts and q not in used[f]:
                        cand.append((max(abs(dx), abs(dy)) * 10 + abs(dx) + abs(dy), q))
            if not cand:
                continue
            cand.sort()
            ux, uy = cand[0][1]
            la = land(f, ux, uy, lx, ly)          # aterrizaje arriba
            lb = land(f + 1, lx, ly, ux, uy)      # aterrizaje abajo
            if not la or not lb:
                continue
            used[f].add((ux, uy)); used[f + 1].add((lx, ly))
            links.append([lx, ly, 7 - (f + 1), la[0], la[1], 7 - f])      # abajo -> arriba
            links.append([ux, uy, 7 - f, lb[0], lb[1], 7 - (f + 1)])      # arriba -> abajo
            flag[f + 1][ly, lx] |= 0x40
            flag[f][uy, ux] |= 0x20
            walk[f + 1][ly, lx] = True; walk[f][uy, ux] = True
            npair += 1
    nhole = 0
    for f in range(16):                       # amarillos sin pareja: agujero/escalera hacia el piso con suelo en el mismo (x,y)
        for x, y in zip(xs[f], ys[f]):
            x, y = int(x), int(y)
            if (x, y) in used[f]:
                continue
            order = [f + 1, f - 1] if f <= 7 else [f - 1, f + 1]
            for g in order:
                if g < 0 or g > 15:
                    continue
                la = (x, y) if (walk[g][y, x] and cls[g][y, x] not in (YEL, 1, 0, 14)) else None   # solo si justo debajo/encima hay suelo caminable
                if la:
                    links.append([x, y, 7 - f, la[0], la[1], 7 - g])
                    flag[f][y, x] |= (0x20 if g > f else 0x40) | 0x80
                    walk[f][y, x] = True
                    nhole += 1
                    break
    os.makedirs(a.out, exist_ok=True)
    tot = 0
    for f in range(16):
        v = cls[f] | (walk[f].astype(np.uint8) << 4) | flag[f]
        v[cls[f] == 0] = 0
        p = os.path.join(a.out, 'f%02d.png' % f)
        Image.fromarray(v, 'L').save(p)
        tot += os.path.getsize(p)
    puntos = {}
    for name, ax, ay in CITIES:
        x, y = ax - X0, ay - Y0
        la = land(7, x, y, x, y)
        for r in range(2, 12):
            if la:
                break
            for dy in range(-r, r + 1):
                for dx in range(-r, r + 1):
                    if not la and 0 <= x + dx < W and 0 <= y + dy < H and walk[7][y + dy, x + dx] and cls[7][y + dy, x + dx] not in (YEL, 1, 0, 14):
                        la = (x + dx, y + dy)
        if la:
            puntos[name] = [la[0], la[1], 0]
    spawn = puntos.get('Thais', [W // 2, H // 2, 0])
    rng = np.random.default_rng(7)
    crea = []
    def pick(f, cx, cy, rmin, rmax, classes):
        for _ in range(60):
            ang, r = rng.uniform(0, 6.2832), rng.uniform(rmin, rmax)
            x, y = int(cx + r * np.cos(ang)), int(cy + r * np.sin(ang))
            if 0 <= x < W and 0 <= y < H and walk[f][y, x] and cls[f][y, x] in classes:
                return x, y
        return None
    for name, (cx, cy, _) in puntos.items():
        for i in range(8):                                   # superficie: fuera de la ciudad
            q = pick(7, cx, cy, 24, 70, (2, 3, 11, 6, 7))
            if q:
                crea.append(['escarabajo' if i < 5 else 'chacal', q[0], q[1], 0])
        for i in range(6):                                   # cuevas cercanas
            fl = 8 + (i % 3)
            q = pick(fl, cx, cy, 5, 90, (4, 7))
            if q:
                crea.append(['chacal' if i < 3 else 'momia', q[0], q[1], 7 - fl])
    for name, (cx, cy, _) in puntos.items():
        if name in ('Svargrond', 'Yalahar', 'Ankrahmun', 'Darashia'):
            q = pick(7, cx, cy, 30, 80, (2, 3, 4, 6, 7, 9, 10))
            if q:
                crea.append(['momia', q[0], q[1], 0])
    json.dump({'w': W, 'h': H, 'x0': X0, 'y0': Y0, 'pisos': 16, 'z0': 7, 'spawn': spawn, 'puntos': puntos, 'criaturas': crea, 'links': links},
              open(os.path.join(a.out, 'mundo.json'), 'w'), separators=(',', ':'))
    print('pisos 16 | %dx%d | PNG total %.1f MB | enlaces %d (pares %d, huecos %d) | puntos %d | criaturas %d' %
          (W, H, tot / 1e6, len(links), npair, nhole, len(puntos), len(crea)))


if __name__ == '__main__':
    sys.exit(main())
