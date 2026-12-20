"""Mundo 3 'Eldara' con alma: parte de la estructura real (data/mundo), la gira 180 grados, renombra ciudades
y le agrega lagos, bosques y ruinas propios. Salida: data/mundo3/. Uso: python3 tools/gen_mundo3.py"""
import json, os, shutil, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'data', 'mundo'); OUT = os.path.join(HERE, '..', 'data', 'mundo3')
W, H = 2560, 2048
RNG = np.random.default_rng(20261222)
NAMES = {'Thais': 'Aldoria', 'Carlin': 'Valmora', 'Venore': 'Mirewatch', "Ab'Dendriel": 'Frondhaven', 'Edron': 'Brumhaven',
         'Kazordoon': 'Kharazun', 'Ankrahmun': 'Sandara', 'Darashia': 'Zahira', 'Port Hope': 'Xocatl', 'Liberty Bay': 'Porto Salvo',
         'Svargrond': 'Skarholm', 'Yalahar': 'Ferrum', 'Fibula': 'Dunmere', 'Rookgaard': 'Harrowgate'}
STY = {'Ankrahmun': (1, 150), 'Darashia': (1, 130), 'Svargrond': (2, 140), 'Port Hope': (3, 150), 'Liberty Bay': (3, 120),
       'Venore': (4, 90), "Ab'Dendriel": (4, 90), 'Kazordoon': (5, 70), 'Yalahar': (6, 110)}

def rot(a): return a[::-1, ::-1]
def rp(x, y): return (W - 1 - x, H - 1 - y)

meta = json.load(open(os.path.join(SRC, 'mundo.json')))
os.makedirs(OUT, exist_ok=True)
floors = [np.array(Image.open(os.path.join(SRC, 'f%02d.png' % f))) for f in range(16)]
floors = [rot(f).copy() for f in floors]
pts = meta['puntos']

# estilos (bioma) como en el original, calculados por cercania a ciudad y luego girados
yy, xx = np.mgrid[0:H // 4, 0:W // 4]; cx, cy = xx * 4 + 2, yy * 4 + 2
bio = np.zeros((H // 4, W // 4), np.uint8); bd = np.full(bio.shape, 1e9)
for k, (s, r) in STY.items():
    px, py = pts[k][0], pts[k][1]; d = np.maximum(abs(cx - px), abs(cy - py)); m = (d < r) & (d < bd); bio[m] = s; bd[m] = d[m]
bio = rot(bio).copy()

# ---- variaciones propias en superficie (f07) ----
S = floors[7]; cls = S & 15; walk = (S & 16) > 0
cityp = [rp(p[0], p[1]) for p in pts.values()]
dist = np.full((H, W), 1e9, np.float32); ys, xs = np.mgrid[0:H, 0:W]
for (px, py) in cityp: dist = np.minimum(dist, np.hypot(xs - px, ys - py))
free = ((cls == 2) | (cls == 7) | (cls == 11) | (cls == 6) | (cls == 3)) & (S >> 5 == 0)
TREE = int(S[cls == 3][0]); WATER = int(S[cls == 1][0]); SAND = int(S[(cls == 6) & walk][0]); GRASS = int(S[(cls == 2) & walk][0])
nl = ng = 0
def blob(cx, cy, r, g):
    yy, xx = np.ogrid[0:H, 0:W]
    y0, y1, x0, x1 = max(0, cy - r - 4), min(H, cy + r + 5), max(0, cx - r - 4), min(W, cx + r + 5)
    sub = np.zeros((y1 - y0, x1 - x0), float)
    Y, X = np.mgrid[y0:y1, x0:x1]
    ang = np.arctan2(Y - cy, X - cx); k = g.uniform(0, 6.28, 3)
    rr = r * (1 + 0.28 * np.sin(2 * ang + k[0]) + 0.2 * np.sin(3 * ang + k[1]) + 0.12 * np.sin(5 * ang + k[2]))
    return (y0, y1, x0, x1), np.hypot(Y - cy, X - cx) < rr
for _ in range(900):
    if nl >= 30: break
    cx0, cy0 = int(RNG.integers(60, W - 60)), int(RNG.integers(60, H - 60)); r = int(RNG.integers(9, 22))
    if dist[cy0, cx0] < 110: continue
    win = free[cy0 - r - 12:cy0 + r + 13, cx0 - r - 12:cx0 + r + 13]
    if win.size == 0 or win.mean() < 0.97: continue
    (y0, y1, x0, x1), m = blob(cx0, cy0, r, RNG)
    shore = ndi.binary_dilation(m, iterations=2) & ~m
    S[y0:y1, x0:x1][shore & free[y0:y1, x0:x1]] = SAND
    S[y0:y1, x0:x1][m] = WATER; nl += 1
    free[y0:y1, x0:x1][m | shore] = False
for _ in range(900):
    if ng >= 70: break
    cx0, cy0 = int(RNG.integers(60, W - 60)), int(RNG.integers(60, H - 60)); r = int(RNG.integers(8, 20))
    if dist[cy0, cx0] < 90: continue
    win = free[cy0 - r - 4:cy0 + r + 5, cx0 - r - 4:cx0 + r + 5]
    if win.size == 0 or win.mean() < 0.9: continue
    (y0, y1, x0, x1), m = blob(cx0, cy0, r, RNG)
    n = RNG.random(m.shape) < 0.62
    sel = m & n & free[y0:y1, x0:x1]
    S[y0:y1, x0:x1][sel] = TREE; ng += 1
floors[7] = S

for f, a in enumerate(floors): Image.fromarray(a, 'L').save(os.path.join(OUT, 'f%02d.png' % f), optimize=True)
Image.fromarray(bio, 'L').save(os.path.join(OUT, 'bio.png'))
puntos = {NAMES[k]: [*rp(v[0], v[1]), v[2]] for k, v in pts.items()}
links = [[*rp(l[0], l[1]), l[2], *rp(l[3], l[4]), l[5]] for l in meta['links']]
crit = [[c[0], *rp(c[1], c[2]), c[3]] for c in meta['criaturas']]
sp = puntos['Aldoria']
json.dump(dict(w=W, h=H, x0=0, y0=0, pisos=16, z0=7, spawn=sp, puntos=puntos, criaturas=crit, links=links, bio='bio.png', bioK=4, nombre='Eldara'),
          open(os.path.join(OUT, 'mundo.json'), 'w'), separators=(',', ':'))
shutil.copy(os.path.join(SRC, 'tiles.json'), os.path.join(OUT, 'tiles.json'))
print('lagos', nl, 'bosques', ng, puntos)
