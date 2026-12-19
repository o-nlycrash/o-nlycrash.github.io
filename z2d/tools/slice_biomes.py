#!/usr/bin/env python3
"""Procesa la hoja de biomas (16x12 celdas) a un atlas de 32x32 por celda.

Uso:  python3 tools/slice_biomes.py [--src tools/src/biomas_tibia.png] [--out data/atlas_biomas_tibia.png]
                                    [--ank data/atlas_tibia.png] [--mode nearest|box] [--trim 1] [--debug]

Hoja de origen (cualquier tamano multiplo de 16x12; la de ejemplo mide 1152x864 = celdas de 72 px):
  filas 0-5   tiles de 6 biomas (bosque, pantano, cueva, desierto, hielo, cripta), 16 por fila, fondo opaco
  filas 6-11  criaturas: 2 por fila, 8 celdas cada una (0 frente, 1-2 espalda, 3-4 lado derecho, 6-7 lado izquierdo)
              (lobo/orco, troll/arana, enano/ciclope, escarabajo/momia, oso/golem, esqueleto/demonio)
Salida: atlas de 16 columnas x 17 filas de 32 px (512x544):
  filas 0-11  = la hoja procesada (vecino mas cercano, sin suavizado; alfa binario; fondo de color de las celdas de
                criatura que lo traen cosido - escarabajo, oso - se vuelve transparente)
  filas 12-16 = copia SIN CAMBIOS de data/atlas_tibia.png (Ankrahmun), para poder reutilizar escaleras, hueco, cofre, puesto...
No toca data/atlas_tibia.png (solo lo lee).
"""
import argparse, os, sys
from collections import deque
from PIL import Image

T = 32
COLS, SRC_ROWS, TILE_ROWS = 16, 12, 6
# Props de la hoja que traen el suelo de su bioma cosido: se les quita el fondo (relleno desde el borde contra el color
# mediano del borde) para que se apoyen sobre el suelo real del mapa y no salgan como recuadros. (columna, fila)
PROP_KEYS = [(10,5),                                              # cripta: brasero (los demas props oscuros pierden el cuerpo al quitar el fondo: se dejan con su suelo)
             (8,2),(10,2),(4,2),(15,2),                           # cueva: vagoneta, pilar, cristales, rocas
             (2,4),(9,4),(12,4),(13,4),(15,4),                    # hielo: roca nevada, pinchos, cristal, trineo, fogata
             (6,1),(7,1),(11,1),(14,1),                          # pantano: raices, juncos, tocon, monton de barro
             (14,3)]                                             # desierto: ataud dorado
PROP_TOL = 34          # distancia de color maxima al fondo mediano
PROP_MAX = 0.80        # si el relleno se come mas de esto de la celda, se deja sin tocar (fondo y objeto no se distinguen)
BG_TOL = 70            # distancia de color maxima al color de esquina para contar como fondo

def dist(a, b):
    return max(abs(a[0] - b[0]), abs(a[1] - b[1]), abs(a[2] - b[2]))

def key_background(cell):
    """Si la celda trae fondo opaco cosido (esquinas opacas), lo vuelve transparente por relleno desde el borde."""
    w, h = cell.size
    px = cell.load()
    corners = [px[0, 0], px[w - 1, 0], px[0, h - 1], px[w - 1, h - 1]]
    if any(c[3] < 150 for c in corners):
        return 0                                   # ya es transparente
    ref = corners[0]
    seen = bytearray(w * h)
    q = deque([(x, 0) for x in range(w)] + [(x, h - 1) for x in range(w)] +
              [(0, y) for y in range(h)] + [(w - 1, y) for y in range(h)])
    n = 0
    while q:
        x, y = q.popleft()
        if x < 0 or y < 0 or x >= w or y >= h or seen[y * w + x]:
            continue
        p = px[x, y]
        if p[3] >= 150 and dist(p, ref) > BG_TOL:
            continue
        seen[y * w + x] = 1
        px[x, y] = (0, 0, 0, 0); n += 1
        q.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
    return n

def key_prop(cell):
    """Quita el fondo de un prop con suelo cosido. Devuelve la fraccion de celda vuelta transparente (0 si se rechaza)."""
    w, h = cell.size
    px = cell.load()
    border = [px[x, 0] for x in range(w)] + [px[x, h - 1] for x in range(w)] + [px[0, y] for y in range(h)] + [px[w - 1, y] for y in range(h)]
    ref = tuple(sorted(p[i] for p in border)[len(border) // 2] for i in range(3))
    seen = bytearray(w * h)
    q = deque([(x, 0) for x in range(w)] + [(x, h - 1) for x in range(w)] + [(0, y) for y in range(h)] + [(w - 1, y) for y in range(h)])
    cut = []
    while q:
        x, y = q.popleft()
        if x < 0 or y < 0 or x >= w or y >= h or seen[y * w + x]:
            continue
        if dist(px[x, y], ref) > PROP_TOL:
            continue
        seen[y * w + x] = 1; cut.append((x, y))
        q.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
    if len(cut) > PROP_MAX * w * h:
        return 0.0
    for x, y in cut:
        px[x, y] = (0, 0, 0, 0)
    # quita motas opacas sueltas (restos de textura del fondo) que no esten unidas al objeto principal
    seen2 = bytearray(w * h); comps = []
    for y0 in range(h):
        for x0 in range(w):
            if seen2[y0 * w + x0] or px[x0, y0][3] == 0:
                continue
            comp = []; qq = deque([(x0, y0)]); seen2[y0 * w + x0] = 1
            while qq:
                x, y = qq.popleft(); comp.append((x, y))
                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= nx < w and 0 <= ny < h and not seen2[ny * w + nx] and px[nx, ny][3] > 0:
                        seen2[ny * w + nx] = 1; qq.append((nx, ny))
            comps.append(comp)
    if comps:
        big = max(len(c) for c in comps)
        for comp in comps:
            if len(comp) < max(12, big * 0.02):
                for x, y in comp: px[x, y] = (0, 0, 0, 0)
    return len(cut) / float(w * h)

def main():
    here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
    ap = argparse.ArgumentParser()
    ap.add_argument('--src', default=os.path.join(root, 'tools', 'src', 'biomas_tibia.png'))
    ap.add_argument('--out', default=os.path.join(root, 'data', 'atlas_biomas_tibia.png'))
    ap.add_argument('--ank', default=os.path.join(root, 'data', 'atlas_tibia.png'), help='atlas de Ankrahmun a copiar debajo (filas 12-16)')
    ap.add_argument('--mode', default='nearest', choices=['nearest', 'box'])
    ap.add_argument('--trim', type=int, default=1, help='px de borde a recortar en cada celda de tile (quita lineas residuales)')
    ap.add_argument('--no-keys', action='store_true', help='no quitar el fondo de los props (PROP_KEYS)')
    ap.add_argument('--debug', action='store_true', help='escribe tambien una vista x3 con fondo magenta')
    a = ap.parse_args()

    src = Image.open(a.src).convert('RGBA')
    W, H = src.size
    cw, ch = W / COLS, H / SRC_ROWS
    print('fuente %dx%d -> celda %.2fx%.2f -> %dx%d' % (W, H, cw, ch, T, T))
    res = Image.NEAREST if a.mode == 'nearest' else Image.BOX
    ank = Image.open(a.ank).convert('RGBA') if os.path.exists(a.ank) else None
    ank_rows = ank.height // T if ank else 0
    out = Image.new('RGBA', (COLS * T, (SRC_ROWS + ank_rows) * T), (0, 0, 0, 0))
    keyed = []; keyed_props = []; rejected_props = []
    for r in range(SRC_ROWS):
        for c in range(COLS):
            cell = src.crop((round(c * cw), round(r * ch), round((c + 1) * cw), round((r + 1) * ch)))
            if r < TILE_ROWS:                                   # tiles: opacos (salvo props con el fondo quitado)
                t = a.trim
                cell = cell.crop((t, t, cell.width - t, cell.height - t)); cell.putalpha(255)
                frac = key_prop(cell) if (c, r) in PROP_KEYS and not a.no_keys else None
                if frac is not None:
                    (keyed_props if frac else rejected_props).append((c, r))
                cell = cell.resize((T, T), res)
                if frac:
                    px = cell.load()
                    for y in range(T):
                        for x in range(T):
                            p = px[x, y]
                            px[x, y] = (p[0], p[1], p[2], 255) if p[3] >= 128 else (0, 0, 0, 0)
            else:                                               # criaturas: alfa limpio
                if key_background(cell):
                    keyed.append((r, c))
                cell = cell.resize((T, T), res)
                px = cell.load()
                for y in range(T):
                    for x in range(T):
                        p = px[x, y]
                        px[x, y] = (p[0], p[1], p[2], 255) if p[3] >= 128 else (0, 0, 0, 0)
            out.paste(cell, (c * T, r * T))
    if ank:
        out.paste(ank, (0, SRC_ROWS * T))
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    out.save(a.out)
    print('escrito', a.out, out.size, '| filas de biomas: %d + %d de Ankrahmun copiadas' % (SRC_ROWS, ank_rows))
    print('celdas con fondo cosido vuelto transparente (fila,col):', keyed)
    print('props con fondo quitado:', keyed_props, '| rechazados (fondo y objeto indistinguibles):', rejected_props)
    if a.debug:
        big = out.resize((out.width * 3, out.height * 3), Image.NEAREST)
        bg = Image.new('RGBA', big.size, (255, 0, 255, 255)); bg.alpha_composite(big)
        bg.save(a.out.replace('.png', '_x3.png'))

if __name__ == '__main__':
    sys.exit(main())
