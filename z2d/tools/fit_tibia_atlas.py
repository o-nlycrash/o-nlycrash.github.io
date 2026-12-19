#!/usr/bin/env python3
"""Ajusta la hoja de sprites de referencia (REF56B6003) a una rejilla exacta de 32x32.

Uso:  python3 tools/fit_tibia_atlas.py [--src tools/src/REF56B6003.png] [--out data/atlas_tibia.png]
                                       [--cols 16 --rows 5] [--mode nearest|box] [--debug]

Pasos: corta la imagen en cols x rows celdas iguales (la hoja no mide multiplos de 32), recorta unos px de borde
residual, vuelve transparente el fondo claro de props y criaturas (relleno desde los bordes de la celda, sin tocar el
interior), reduce a 32x32 con vecino mas cercano (sin suavizado) y compone un PNG de (cols*32) x (rows*32).
Filas: 0-1 tiles (16 + 15 usadas), 2 escarabajo, 3 momia, 4 chacal (celdas s0 s1 n0 n1 e0 e1 w0 w1).
Las celdas de suelo/muro/escalera quedan opacas; las puertas se recortan al arte y se estiran; props (fila 1 salvo el acantilado) y criaturas con alfa.
"""
import argparse, os, sys
from collections import deque
from PIL import Image

T = 32
OPAQUE_ROW0 = set(range(16))   # toda la fila 0 son tiles completos
OPAQUE_ROW1 = {11}             # acantilado (indice 27 del tileset) es tile completo
WHITE_MIN = 225                # canal minimo para considerar "fondo claro"
SAT_MAX = 28                   # y poca saturacion (max-min)

STRETCH = {(0, 11), (0, 12)}   # puertas: el arte no ocupa toda la celda (margenes transparentes/bisagras): se recorta al arte y se estira a 32x32

def is_bg(p):
    r, g, b = p[:3]
    if len(p) > 3 and p[3] < 128:
        return True
    return min(r, g, b) >= WHITE_MIN and max(r, g, b) - min(r, g, b) <= SAT_MAX

def key_background(cell):
    """Flood fill desde el borde: el fondo claro conectado al borde pasa a alfa 0."""
    w, h = cell.size
    px = cell.load()
    seen = bytearray(w * h)
    q = deque()
    for x in range(w):
        q.append((x, 0)); q.append((x, h - 1))
    for y in range(h):
        q.append((0, y)); q.append((w - 1, y))
    while q:
        x, y = q.popleft()
        if x < 0 or y < 0 or x >= w or y >= h or seen[y * w + x]:
            continue
        if not is_bg(px[x, y]):
            continue
        seen[y * w + x] = 1
        px[x, y] = (0, 0, 0, 0)
        q.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
    return cell

def main():
    here = os.path.dirname(os.path.abspath(__file__))
    root = os.path.dirname(here)
    ap = argparse.ArgumentParser()
    ap.add_argument('--src', default=os.path.join(root, 'tools', 'src', 'REF56B6003.png'))
    ap.add_argument('--out', default=os.path.join(root, 'data', 'atlas_tibia.png'))
    ap.add_argument('--cols', type=int, default=16)
    ap.add_argument('--rows', type=int, default=5)
    ap.add_argument('--trim', type=int, default=2, help='px (de la imagen original) a recortar en cada borde de celda de suelo/muro')
    ap.add_argument('--mode', default='nearest', choices=['nearest', 'box'])
    ap.add_argument('--debug', action='store_true', help='escribe tambien una vista x4 con rejilla')
    a = ap.parse_args()

    src = Image.open(a.src).convert('RGBA')
    W, H = src.size
    cw, ch = W / a.cols, H / a.rows
    print('fuente %dx%d -> celda %.2fx%.2f -> %dx%d' % (W, H, cw, ch, T, T))
    res = Image.NEAREST if a.mode == 'nearest' else Image.BOX
    out = Image.new('RGBA', (a.cols * T, a.rows * T), (0, 0, 0, 0))
    n_tiles = n_creat = 0
    for r in range(a.rows):
        for c in range(a.cols):
            x0, y0 = round(c * cw), round(r * ch)
            x1, y1 = round((c + 1) * cw), round((r + 1) * ch)
            if r == 1 and c > 14:
                continue                       # fila 1 solo tiene 15 elementos
            cell = src.crop((x0, y0, x1, y1))
            opaque = (r == 0 and c in OPAQUE_ROW0) or (r == 1 and c in OPAQUE_ROW1)
            if (r, c) in STRETCH:
                al = cell.getchannel('A').point(lambda v: 255 if v > 200 else 0)
                w_, h_ = al.size
                cols = [x for x in range(w_) if sum(1 for y in range(h_) if al.getpixel((x, y))) > h_ * 0.5]
                cell = cell.crop((cols[0], 0, cols[-1] + 1, h_))
                cell.putalpha(255)
            elif opaque:
                t = a.trim
                cell = cell.crop((t, t, cell.width - t, cell.height - t))
                cell.putalpha(255)
            else:
                cell = key_background(cell)
            cell = cell.resize((T, T), res)
            if not opaque:                      # alfa binario: sin bordes semitransparentes
                al = cell.getchannel('A').point(lambda v: 255 if v >= 128 else 0)
                cell.putalpha(al)
                px = cell.load()
                for yy in range(T):
                    for xx in range(T):
                        if px[xx, yy][3] == 0:
                            px[xx, yy] = (0, 0, 0, 0)
            out.paste(cell, (c * T, r * T))
            if r < 2: n_tiles += 1
            else: n_creat += 1
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    out.save(a.out)                              # sin optimize
    print('escrito', a.out, out.size, '| celdas de tile:', n_tiles, '| de criatura:', n_creat)
    if a.debug:
        big = out.resize((out.width * 4, out.height * 4), Image.NEAREST)
        bg = Image.new('RGBA', big.size, (255, 0, 255, 255)); bg.alpha_composite(big)
        bg.save(a.out.replace('.png', '_x4.png'))

if __name__ == '__main__':
    sys.exit(main())
