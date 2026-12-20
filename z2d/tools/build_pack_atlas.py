#!/usr/bin/env python3
"""build_pack_atlas.py - arma data/atlas_packs.png (hoja nueva: copia SIN CAMBIOS de data/atlas_biomas_tibia.png arriba + celdas nuevas
abajo) y data/packs/tiles_packs.json (definiciones de tiles, autotile y criaturas) a partir de data/packs/manifest.json.
 - Pack C se rectifica de isometrico a cenital (transformacion QUAD del rombo -> cuadrado) y se clasifica por cuadrantes:
   cada tile de transicion queda con una mascara de 4 bits (NO=1, NE=2, SO=4, SE=8; 1 = terreno A) y se generan las 8 simetrias,
   asi se rellenan las 16 mascaras de cada par de terrenos (dual-grid, ver js/autotile.js). Lo que falta se sintetiza por cuadrantes.
 - A, B y D se encajan en celdas de 32x32 (props 'contain' anclados abajo; texturas de muro/techo/suelo 'tile' = cuadrado recortado).
Uso: python3 tools/build_pack_atlas.py"""
import json, os
import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PK = os.path.join(ROOT, 'data', 'packs')
TS = 32
PAIRS = [('agua', 'arena', True, False), ('hierba', 'arena', True, True), ('barro', 'piedra', True, True),
         ('lava', 'roca', False, True), ('nieve', 'tierra', True, True)]   # (A, B, A caminable, B caminable)
TERR_WALK = {'agua': False, 'lava': False}


def rect_c(C, s, size=64):
    x, y, w, h = s['x'], s['y'], s['w'], s['h']
    hh = w / 2
    cx = x + w / 2
    k = 0.06                                                          # recorte hacia dentro: quita el borde blanco/antialias del rombo
    mx, my = cx, y + hh / 2
    pt = lambda px, py: (px + (mx - px) * k, py + (my - py) * k)
    q = pt(cx, y) + pt(x, y + hh / 2) + pt(cx, y + hh) + pt(x + w, y + hh / 2)       # arriba, izq, abajo, der del rombo -> NO, SO, SE, NE
    return C.transform((size, size), Image.QUAD, q, Image.BICUBIC)


def sym(im, k):   # 8 simetrias: k 0..3 rotaciones, 4..7 espejo + rotaciones
    if k >= 4: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    return im.rotate(90 * (k % 4))


def qmask(im, ma, mb):
    a = np.array(im.convert('RGB')).astype(float)
    h = a.shape[0] // 2
    mask, margin = 0, 0.0
    for bit, (ys, xs) in zip((1, 2, 4, 8), ((0, 0), (0, 1), (1, 0), (1, 1))):
        q = a[ys * h:(ys + 1) * h, xs * h:(xs + 1) * h].reshape(-1, 3).mean(0)
        da, db = np.linalg.norm(q - ma), np.linalg.norm(q - mb)
        if da < db: mask |= bit
        margin += abs(da - db)
    return mask, margin


def clamp32(im):
    a = np.array(im.convert('RGBA'))
    a[0] = a[1]; a[-1] = a[-2]; a[:, 0] = a[:, 1]; a[:, -1] = a[:, -2]
    return Image.fromarray(a)


def fit(im, mode):
    im = im.convert('RGBA')
    if mode == 'tile':
        s = min(im.size)
        im = im.crop((0, 0, s, s)).resize((TS, TS), Image.LANCZOS)
        return im
    w, h = im.size
    k = min(TS / w, TS / h)
    nw, nh = max(1, round(w * k)), max(1, round(h * k))
    r = im.resize((nw, nh), Image.LANCZOS)
    out = Image.new('RGBA', (TS, TS), (0, 0, 0, 0))
    out.alpha_composite(r, ((TS - nw) // 2, TS - nh))
    a = np.array(out); a[..., 3] = np.where(a[..., 3] < 60, 0, 255); return Image.fromarray(a)


def main():
    man = json.load(open(os.path.join(PK, 'manifest.json')))
    S = {s['id']: s for s in man['sprites']}
    C = Image.open(os.path.join(PK, 'clean_C.png'))
    base = Image.open(os.path.join(ROOT, 'data', 'atlas_biomas_tibia.png')).convert('RGBA')
    cells = []                      # (imagen 32x32, nombre)
    def add(im): cells.append(im); return len(cells) - 1
    tiles, auto = [], {'pares': {}, 'base': {}}
    tid = [200]
    def tile(name, kind, cell, **kw):
        t = {'id': tid[0], 'name': name, 'kind': kind, '_cell': cell}
        t.update(kw); tid[0] += 1; tiles.append(t); return t
    # ---- terreno (dual-grid)
    seen_base = {}
    arena_row = {s['col']: s for s in S.values() if s['pack'] == 'C' and s['fila'] == 1}
    ARENA = rect_c(C, arena_row[1])          # la fila agua|arena trae 'agua poco profunda' en base_b: la arena real esta en la fila hierba|arena
    for r, (pa, pb, wa, wb) in enumerate(PAIRS):
        row = {s['col']: s for s in S.values() if s['pack'] == 'C' and s['fila'] == r}
        T = {c: rect_c(C, s) for c, s in row.items() if c < 11}
        if r == 0: T[1] = ARENA
        for c in (2, 3):   # bordes planos ya son cenitales (rectangulo): se usan tal cual
            s = row[c]; T[c] = C.crop((s['x'] + 3, s['y'] + 3, s['x'] + s['w'] - 3, s['y'] + s['h'] - 3)).resize((64, 64), Image.LANCZOS)
        ma = np.array(T[0].convert('RGB')).astype(float).reshape(-1, 3).mean(0)
        mb = np.array(T[1].convert('RGB')).astype(float).reshape(-1, 3).mean(0)
        cand = {}
        for c in range(2, 11):
            for k in range(8):
                im = sym(T[c], k)
                m, mg = qmask(im, ma, mb)
                if m in (0, 15): continue
                if m not in cand or mg > cand[m][0] + 1e-6: cand[m] = (mg, im, c, k)
        for k in list(T):   # limpia motas blancas de las esquinas del recorte
            a=np.array(T[k].convert('RGB')).astype(int); m=(a.min(2)>235); 
            if m.any():
                b=np.array(T[k].convert('RGB')); from PIL import ImageFilter
                med=np.array(T[k].convert('RGB').filter(ImageFilter.MedianFilter(5))); b[m]=med[m]; T[k]=Image.fromarray(b).convert('RGBA')
        grid = {0: T[1], 15: T[0]}
        for m, (_, im, c, k) in cand.items(): grid[m] = im
        missing = [m for m in range(16) if m not in grid]
        for m in missing:   # sintesis por cuadrantes: cada cuadrante de un tile de ese terreno puro
            im = Image.new('RGBA', (64, 64))
            for bit, (ys, xs) in zip((1, 2, 4, 8), ((0, 0), (0, 1), (1, 0), (1, 1))):
                src = T[0] if m & bit else T[1]
                im.paste(src.crop((xs * 32, ys * 32, xs * 32 + 32, ys * 32 + 32)), (xs * 32, ys * 32))
            grid[m] = im
        auto['pares'][pa + '|' + pb] = {'A': pa, 'B': pb, 'mascara': {}, 'sintetizadas': missing}
        for m in range(16):
            ci = add(clamp32(grid[m].resize((TS, TS), Image.LANCZOS)))
            t = tile('t_%s_%s_%02d' % (pa, pb, m), 'ground', ci, walk=wa and wb, hidden=True, mm='#888888')
            auto['pares'][pa + '|' + pb]['mascara'][str(m)] = t['name']
        for terr, img, wk in ((pa, T[0], wa), (pb, T[1], wb)):
            if terr in seen_base: continue
            ci = add(clamp32(img.resize((TS, TS), Image.LANCZOS)))
            seen_base[terr] = tile('t_' + terr, 'ground', ci, walk=bool(wk) and TERR_WALK.get(terr, True), terr=terr, mm='#888888')
            auto['base'][terr] = seen_base[terr]['name']
        print('par %s|%s: mascaras directas %d, sintetizadas %s' % (pa, pb, len(cand), missing))
    # ---- A y B: tiles y props
    TILE_LIKE = ('wall_', 'roof_', 'floor_', 'dock_planks', 'dock_deck', 'road_cobble', 'bridge_arch')
    for sid, s in S.items():
        if s['pack'] not in 'AB': continue
        nm = sid[2:]
        im = Image.open(os.path.join(PK, 'sprites', s['pack'], sid + '.png'))
        mode = 'tile' if s['pack'] == 'A' and nm.startswith(TILE_LIKE) and not nm.endswith('ridge') and nm not in ('wall_dark_gate', 'wall_low') else 'contain'
        ci = add(fit(im, mode))
        cat = s.get('categoria', '')
        kind = 'deco'
        if s['zLayer'] == 2: kind = 'roof'
        elif s['zLayer'] == 0: kind = 'ground'
        elif cat == 'muro': kind = 'wall'
        elif cat == 'puerta' and 'open' not in nm and 'arch_dark' not in nm and 'portcullis_open' not in nm and nm.startswith(('door', 'gate', 'portcullis_a', 'portcullis_b')): kind = 'door'
        t = tile('p_' + nm, kind, ci, mm='#777777', packSprite=sid, categoria=cat)
        if kind in ('ground',): t['walk'] = bool(s['walkable'])
        if kind in ('wall', 'deco') and not s['walkable']: t['solid'] = True
        if kind == 'roof': t['solid'] = True
        if kind == 'deco' and s['walkable']: t['solid'] = False
        if s.get('light'): t['light'] = s['light']
        if s.get('animFrames', 1) > 1: t['animFrames'] = s['animFrames']
    by = {t['name']: t for t in tiles}
    for nm in list(by):                              # puertas: par cerrada/abierta
        if nm.startswith('p_door_wood_') and 'open' not in nm:
            op = nm.replace('wood_', 'wood_open_')
            if op in by:
                by[nm]['kind'] = 'door'; by[nm]['toggle'] = op; by[nm].pop('solid', None)
                by[op]['kind'] = 'door'; by[op].pop('solid', None)
    # ---- D: celdas de criatura
    crea = {}
    for sid, s in S.items():
        if s['pack'] != 'D': continue
        im = Image.open(os.path.join(PK, 'sprites', 'D', sid + '.png'))
        crea[sid[2:]] = {'cell': add(fit(im, 'contain')), 'vista': s['vista'], 'bioma': s['bioma'], 'categoria': s['categoria'],
                         'TODO_ASSET': s['TODO_ASSET']}
    # ---- hoja
    cols = 16
    rows0 = base.height // TS
    nrows = (len(cells) + cols - 1) // cols
    sheet = Image.new('RGBA', (base.width, base.height + nrows * TS), (0, 0, 0, 0))
    sheet.paste(base, (0, 0))
    for i, im in enumerate(cells):
        sheet.paste(im, ((i % cols) * TS, (rows0 + i // cols) * TS))
    sheet.save(os.path.join(ROOT, 'data', 'atlas_packs.png'))
    for t in tiles:
        i = t.pop('_cell'); t['sprite'] = [i % cols, rows0 + i // cols]
    for c in crea.values():
        i = c.pop('cell'); c['sprite'] = [i % cols, rows0 + i // cols]
    json.dump({'_ayuda': 'Generado por tools/build_pack_atlas.py. sheet: data/atlas_packs.png (copia de atlas_biomas_tibia.png + celdas nuevas).',
               'sheet': 'atlas_packs.png', 'tiles': tiles, 'autotile': auto, 'criaturas': crea},
              open(os.path.join(PK, 'tiles_packs.json'), 'w'), separators=(',', ':'))
    print('celdas nuevas', len(cells), 'filas', nrows, 'tiles', len(tiles), 'criaturas', len(crea), 'hoja', sheet.size)


if __name__ == '__main__':
    main()
