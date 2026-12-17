#!/usr/bin/env python3
"""Minimapa de alta resolucion (1 pixel = 1 casilla, 2048x2048) a partir de los chunks. Salida: data/minimap_hi.jpg"""
import json, os
import numpy as np
from PIL import Image, ImageFilter
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
N = 2048
G = np.zeros((N, N), np.uint8); B = np.ones((N, N), np.uint8)
img = np.zeros((N, N, 3), np.float32)
COL = {0: (104, 150, 62), 1: (176, 140, 92), 2: (150, 146, 140), 3: (122, 120, 118), 4: (222, 200, 140), 5: (238, 244, 250), 6: (78, 104, 70), 7: (46, 110, 176),
       8: (170, 214, 236), 9: (130, 126, 120), 10: (112, 100, 92), 11: (70, 62, 60), 12: (232, 90, 30), 13: (40, 122, 60), 14: (170, 166, 160), 15: (130, 150, 200)}
TREE = {'oak': (52, 110, 40), 'pine': (36, 86, 52), 'pine_snow': (190, 210, 220), 'jungle_tree': (24, 96, 44), 'palm': (60, 130, 60), 'dead_tree': (110, 90, 70), 'burnt_tree': (60, 50, 46),
        'cactus': (70, 130, 70), 'crag': (96, 94, 92), 'crag_snow': (200, 206, 214), 'boulder': (110, 106, 100), 'basalt_col': (70, 66, 70), 'bamboo': (100, 160, 70), 'big_leaf': (40, 120, 50)}
objs = []; blds = []
for cy in range(64):
    for cx in range(64):
        c = json.load(open(f'data/chunks/0/{cx}_{cy}.json'))
        for r in range(32):
            G[cy*32+r, cx*32:cx*32+32] = [ord(ch)-48 for ch in c['g'][r+1][1:33]]
        for o in c['o']:
            if o[0] in TREE: objs.append((o[0], o[1], o[2]))
        for b in c['b']: blds.append(b)
lut = np.zeros((32, 3), np.float32)
for k, v in COL.items(): lut[k] = v
img = lut[G]
# relieve suave segun ruido de posicion (da textura sin inventar datos)
rng = np.random.default_rng(7); img *= (0.94 + 0.12*rng.random((N, N, 1)))
# arboles y rocas: manchas de 3x3
for id_, x, z in objs:
    cx, cz = int(x), int(z); col = np.array(TREE[id_], np.float32)
    big = id_.startswith('crag') or id_ in ('boulder',)
    r = 1
    img[max(0, cz-r):cz+r+1, max(0, cx-r):cx+r+1] = img[max(0, cz-r):cz+r+1, max(0, cx-r):cx+r+1]*0.35 + col*0.65
# edificios
for b in [q for q in blds if 'x0' in q]:
    x0, y0, w, d = int(b['x0']), int(b['y0']), int(b['w']), int(b['d'])
    img[y0:y0+d, x0:x0+w] = (150, 92, 62)
    img[y0:y0+1, x0:x0+w] = (96, 58, 40); img[y0+d-1:y0+d, x0:x0+w] = (96, 58, 40)
out = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
out.save('data/minimap_hi.jpg', quality=82, optimize=True)
print(os.path.getsize('data/minimap_hi.jpg')//1024, 'KB')
