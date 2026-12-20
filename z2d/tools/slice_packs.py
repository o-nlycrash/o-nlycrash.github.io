#!/usr/bin/env python3
"""slice_packs.py - corta los 4 sprite sheets de referencia en sprites sueltos y escribe data/packs/manifest.json.
 pack_A arquitectura/ciudad, pack_B props/loot/dungeon (cuadricula 16x9 por huecos), pack_C bordes y transiciones
 (isometrico, 11x6, se rectifica a vista cenital en build_pack_atlas.py), pack_D monstruos.
Las hojas A, B y D traen alpha; C trae fondo blanco (se limpia por relleno desde el borde; la nieve interior se conserva).
Reglas de limpieza: (1) alpha > 16 es contenido; (2) los sprites se recortan a su caja de alpha, nada de fondo; (3) en A y D las piezas
que se tocan se cortan con rectangulos manuales (LAYOUT_A / LAYOUT_D) porque los componentes conectados las fusionan.
Salida: data/packs/sprites/<pack>/<id>.png + data/packs/manifest.json (campos: id, pack, x,y,w,h, pivot, zLayer, walkable,
blockProjectile, groundType, elevationDelta, animFrames, categoria, light, estado: ok | TODO_ASSET)."""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PK = os.path.join(ROOT, 'data', 'packs')

# ---- Pack A: (id, categoria, x, y, w, h, zLayer, walkable, blockProjectile)  | h/w 0 = auto (caja de alpha dentro del rect)
G = 84
LAYOUT_A = [
    ('wall_dark_corner', 'muro', 0, 0, 168, 168, 1, 0, 1), ('wall_dark_gate', 'muro', 168, 0, 336, 168, 1, 0, 1),
    ('wall_light_corner', 'muro', 504, 0, 168, 168, 1, 0, 1), ('wall_plaster', 'muro', 672, 0, 168, 168, 1, 0, 1),
    ('wall_timber', 'muro', 840, 0, 168, 168, 1, 0, 1), ('wall_brick_red', 'muro', 1008, 0, 168, 168, 1, 0, 1),
    ('wall_brick_iron', 'muro', 1176, 0, 168, 168, 1, 0, 1),
    ('roof_red', 'techo', 0, 168, 168, 84, 2, 0, 0), ('roof_red_ridge', 'techo', 168, 168, 84, 84, 2, 0, 0),
    ('roof_blue', 'techo', 252, 168, 168, 84, 2, 0, 0), ('roof_blue_ridge', 'techo', 420, 168, 84, 84, 2, 0, 0),
    ('roof_thatch', 'techo', 504, 168, 84, 84, 2, 0, 0), ('roof_thatch_ridge', 'techo', 588, 168, 84, 84, 2, 0, 0),
    ('roof_wood_a', 'techo', 672, 168, 84, 84, 2, 0, 0), ('roof_wood_b', 'techo', 756, 168, 84, 84, 2, 0, 0),
    ('roof_wood_c', 'techo', 840, 168, 84, 84, 2, 0, 0), ('wall_low', 'muro', 924, 168, 168, 84, 1, 0, 1),
    ('wall_low_ridge', 'techo', 1092, 168, 84, 84, 2, 0, 0),
    ('gate_big', 'puerta', 0, 252, 168, 168, 1, 1, 0), ('portcullis_a', 'puerta', 168, 252, 84, 84, 1, 0, 1),
    ('portcullis_open_a', 'puerta', 252, 252, 84, 84, 1, 1, 0), ('door_arch_a', 'puerta', 336, 252, 84, 84, 1, 1, 0),
    ('arch_dark_a', 'puerta', 420, 252, 84, 84, 1, 1, 0), ('portcullis_b', 'puerta', 168, 336, 84, 84, 1, 0, 1),
    ('portcullis_open_b', 'puerta', 252, 336, 84, 84, 1, 1, 0), ('door_arch_b', 'puerta', 336, 336, 84, 84, 1, 1, 0),
    ('arch_dark_b', 'puerta', 420, 336, 84, 84, 1, 1, 0),
    ('floor_marble_a', 'suelo', 0, 420, 84, 84, 0, 1, 0), ('floor_marble_b', 'suelo', 84, 420, 84, 84, 0, 1, 0),
    ('counter', 'mueble', 168, 420, 168, 84, 1, 0, 0),
    ('dock_planks_a', 'suelo', 0, 504, 84, 84, 0, 1, 0), ('dock_planks_b', 'suelo', 84, 504, 84, 84, 0, 1, 0),
    ('dock_deck', 'suelo', 0, 588, 168, 84, 0, 1, 0),
    ('balustrade_a', 'muro', 756, 504, 84, 84, 1, 0, 0), ('balustrade_b', 'muro', 756, 588, 84, 84, 1, 0, 0),
    ('desk_books', 'mueble', 672, 420, 168, 84, 1, 0, 0), ('fountain_a', 'deco', 1010, 420, 84, 84, 1, 0, 0), ('fountain_b', 'deco', 1094, 420, 84, 84, 1, 0, 0),
    ('stairs_stone', 'escalera', 1260, 504, 84, 84, 0, 1, 0), ('bunting', 'deco', 504, 690, 170, 44, 1, 0, 0),
    ('bridge_arch', 'puente', 840, 504, 168, 168, 0, 1, 0), ('road_cobble', 'suelo', 1008, 504, 168, 168, 0, 1, 0),
]
# ---- Pack D: (id, categoria, bioma, x0,y0,x1,y1, vista) ; vista: front | back | single
LAYOUT_D = [
    ('troll_forest', 'troll', 'bosque', 20, 5, 160, 128, 'single'), ('troll_swamp', 'troll', 'pantano', 248, 2, 380, 130, 'single'),
    ('troll_stone', 'troll', 'montana', 470, 3, 608, 130, 'single'), ('troll_ice', 'troll', 'hielo', 684, 2, 830, 130, 'single'),
    ('troll_armored', 'troll', 'cueva', 904, 2, 1050, 130, 'single'), ('troll_thrower', 'troll', 'cueva', 1143, 2, 1277, 130, 'single'),
    ('orc_warrior', 'orco', 'bosque', 0, 144, 120, 254, 'front'), ('orc_warrior_b', 'orco', 'bosque', 120, 144, 196, 254, 'back'),
    ('orc_berserker', 'orco', 'bosque', 231, 140, 416, 254, 'single'), ('orc_shaman', 'orco', 'bosque', 483, 130, 608, 254, 'single'),
    ('orc_knight', 'orco', 'montana', 670, 131, 790, 256, 'front'), ('orc_knight_b', 'orco', 'montana', 790, 131, 890, 256, 'back'),
    ('orc_archer', 'orco', 'bosque', 909, 144, 1010, 254, 'front'), ('orc_archer_b', 'orco', 'bosque', 1010, 144, 1104, 254, 'back'),
    ('orc_spear', 'orco', 'bosque', 1123, 146, 1277, 252, 'single'),
    ('cyclops_club', 'ciclope', 'montana', 15, 256, 162, 382, 'single'), ('cyclops_smith', 'ciclope', 'montana', 249, 256, 385, 382, 'single'),
    ('cyclops_miner', 'ciclope', 'cueva', 478, 256, 607, 382, 'single'), ('cyclops_ice', 'ciclope', 'hielo', 686, 256, 834, 382, 'single'),
    ('cyclops_mace', 'ciclope', 'montana', 905, 254, 1057, 382, 'single'), ('cyclops_chief', 'ciclope', 'cueva', 1121, 254, 1277, 382, 'single'),
    ('imp', 'demonio', 'infierno', 5, 406, 98, 500, 'front'), ('imp_b', 'demonio', 'infierno', 98, 406, 170, 500, 'back'),
    ('fire_demon', 'demonio', 'infierno', 225, 382, 328, 507, 'front'), ('fire_demon_b', 'demonio', 'infierno', 328, 382, 404, 507, 'back'),
    ('demon_red', 'demonio', 'infierno', 453, 380, 632, 504, 'single'), ('demon_winged', 'demonio', 'infierno', 672, 384, 862, 507, 'single'),
    ('demon_shadow', 'demonio', 'infierno', 897, 380, 1080, 509, 'single'), ('hellhound', 'demonio', 'infierno', 1148, 395, 1297, 507, 'single'),
    ('dragon_green', 'dragon', 'bosque', 0, 508, 191, 657, 'single'), ('dragon_red', 'dragon', 'volcan', 192, 508, 384, 654, 'single'),
    ('dragon_ice', 'dragon', 'hielo', 386, 508, 584, 652, 'single'), ('dragon_black', 'dragon', 'cripta', 588, 508, 784, 657, 'single'),
    ('wyvern', 'dragon', 'montana', 786, 510, 972, 642, 'single'), ('dragon_baby', 'dragon', 'bosque', 1003, 548, 1109, 632, 'single'),
    ('dragon_skeleton', 'dragon', 'cripta', 1158, 510, 1344, 654, 'single'),
    ('skeleton', 'no-muerto', 'cripta', 3, 656, 98, 756, 'front'), ('skeleton_b', 'no-muerto', 'cripta', 100, 656, 168, 756, 'back'),
    ('zombie', 'no-muerto', 'cripta', 226, 653, 308, 756, 'single'), ('ghoul', 'no-muerto', 'cripta', 414, 668, 516, 756, 'single'),
    ('mummy', 'no-muerto', 'desierto', 591, 655, 670, 756, 'single'), ('ghost', 'no-muerto', 'cripta', 753, 653, 845, 756, 'single'),
    ('lich', 'no-muerto', 'cripta', 943, 640, 1032, 755, 'front'), ('lich_b', 'no-muerto', 'cripta', 1032, 640, 1109, 755, 'back'),
    ('vampire', 'no-muerto', 'cripta', 1181, 656, 1344, 756, 'single'),
]
# nombres de los props pequenos de A por fila (clave = round(y_centro/40)); en orden de x. Lo que no entra aqui queda como A_prop_NN.
NAMES_A = {5: 'chimney_a chimney_b', 7: 'door_wood_a door_wood_open_a window_glass_a window_glass_b shutters_closed_a shutters_open_a window_arch_a window_arch_b sign_tavern sign_shield',
           9: 'door_wood_b door_wood_open_b window_glass_c window_glass_d shutters_closed_b shutters_open_b window_barred_a window_barred_b sign_leather sign_smith',
           12: 'safe_cabinet safe_chest mailbox chest_red plaque_stone bench_stone_b noticeboard_a',
           14: 'rope_fence_a bollard_wood_a bollard_wood_b boat_a boat_b boat_c ladder', 16: 'rope_fence_b bollard_iron_a bollard_iron_b boat_d boat_e boat_f',
           18: 'lamp_post lamp_wall torch_a candle banner_red banner_blue planter_red planter_blue statue_knight pedestal well_winch bench_wood bench_stone'}
CAT_A = {'door': 'puerta', 'window': 'ventana', 'shutters': 'ventana', 'sign': 'letrero', 'chimney': 'techo', 'boat': 'barco', 'bollard': 'muelle', 'rope': 'muelle',
         'lamp': 'luz', 'torch': 'luz', 'candle': 'luz', 'banner': 'deco', 'planter': 'deco', 'statue': 'deco', 'pedestal': 'deco', 'well': 'deco', 'bench': 'mueble',
         'safe': 'mueble', 'mailbox': 'mueble', 'chest': 'contenedor', 'plaque': 'deco', 'noticeboard': 'deco', 'ladder': 'escalera'}
# ---- Pack B: nombres por fila (16 columnas); 'luz' = radio de luz en casillas
ROWS_B = [
    ('contenedor', 'chest_wood chest_wood_b chest_gold chest_gold_b mimic mimic_b chest_ornate chest_iron bag_coins bag_coins_b barrel barrel_side crate crate_b urns urns_b'),
    ('mueble', 'table table_scroll table_alchemy table_food table_stone table_stone_b chair stool throne_wood throne_stone bench bench_b table_broken chair_broken lectern lectern_b'),
    ('mueble', 'table_s table_scroll_s table_alchemy_s table_food_s table_stone_s table_stone_bs chair_s stool_s throne_wood_s throne_stone_s bench_s bench_bs table_broken_s chair_broken_s lectern_s lectern_bs'),
    ('alquimia', 'cauldron_green cauldron_red cauldron_empty cauldron_fire tripod tripod_b potions_rb potions_flask flasks_purple bottles_amber potion_shelf mortar alembic_purple alembic_green spill jar_herbs'),
    ('arma', 'sword sword_rusty axe hammer bow spears shield_round shield_round_b shield_kite shield_red sword_broken spears_crossed weapon_pile weapon_pile_b rack_swords rack_spears'),
    ('huesos', 'skull skull_horn bones_cross ribcage skeleton_parts skeleton_lying skeleton_lying_b bone_pile skeleton_table tomb tomb_b tomb_c sarcophagus sarcophagus_open cobweb skulls_pile'),
    ('huesos', 'skull_s skull_horn_s bones_cross_s ribcage_s skeleton_parts_s skeleton_lying_s skeleton_lying_bs bone_pile_s skeleton_table_s cross_grave tomb_bs tomb_cs sarcophagus_s sarcophagus_open_s cobweb_s skulls_pile_s'),
    ('tortura', 'chains chains_b shackle chain_broken cage_round cage_round_b cage_square cage_prisoner crate_cage rack_bed spike_bed spikes iron_maiden iron_maiden_open noose manacles'),
    ('altar', 'altar_candles altar_demon altar_blood altar_gold torch_wall torch_wall_b brazier brazier_b torch_stand torch_wall_c candelabra candelabra_b crystal_blue crystal_purple chandelier chandelier_b'),
]
LUZ_B = {'cauldron_fire': 2, 'torch_wall': 4, 'torch_wall_b': 3, 'brazier': 4, 'brazier_b': 4, 'torch_stand': 4, 'torch_wall_c': 3,
         'candelabra': 3, 'candelabra_b': 3, 'chandelier': 4, 'chandelier_b': 4, 'altar_candles': 3, 'crystal_blue': 2, 'crystal_purple': 2}
# ---- Pack C: filas = par de terrenos; columnas fijas
ROWS_C = [('agua', 'arena'), ('hierba', 'arena'), ('barro', 'piedra'), ('lava', 'roca'), ('nieve', 'tierra'), ('mezcla', 'mezcla')]
COLS_C = ['base_a', 'base_b', 'borde_h', 'borde_v', 'diag_1', 'esq_ext_1', 'esq_ext_2', 'diag_2', 'esq_int_1', 'esq_int_2', 'esq_mix']


def clean_white_bg(im, thr=244):
    a = np.array(im.convert('RGBA'))
    near = (a[..., :3] >= thr).all(-1)
    lab, n = ndi.label(near)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    a[np.isin(lab, list(border)), 3] = 0
    return Image.fromarray(a)


def gaps(p, minlen=3):
    out, s0 = [], None
    for i in range(len(p)):
        if not p[i] and s0 is None: s0 = i
        if p[i] and s0 is not None:
            if i - s0 >= minlen: out.append((s0, i - 1))
            s0 = None
    return out


def bands(p, minlen=3):
    edges = [(0, -1)] + gaps(p, minlen) + [(len(p), len(p))]
    return [(a[1] + 1, b[0] - 1) for a, b in zip(edges[:-1], edges[1:]) if b[0] - 1 - (a[1] + 1) >= 4]


def alpha_bbox(im, x0, y0, x1, y1):
    m = np.array(im)[..., 3][y0:y1, x0:x1] > 16
    if m.sum() < 40: return None
    ys, xs = np.nonzero(m)
    return [int(x0 + xs.min()), int(y0 + ys.min()), int(xs.max() - xs.min() + 1), int(ys.max() - ys.min() + 1)]


def entry(sid, pack, box, **kw):
    x, y, w, h = box
    e = {'id': sid, 'pack': pack, 'x': x, 'y': y, 'w': w, 'h': h, 'pivot': [w // 2, h - 1], 'zLayer': 1, 'walkable': False,
         'blockProjectile': False, 'groundType': None, 'elevationDelta': 0, 'animFrames': 1, 'estado': 'ok'}
    e.update(kw)
    return e


def main():
    man = {'_ayuda': __doc__, 'packs': {}, 'sprites': []}
    SP = os.path.join(PK, 'sprites')
    ims = {}
    for p in 'ABCD':
        src = Image.open(os.path.join(PK, 'pack_%s.png' % p)).convert('RGBA')
        ims[p] = clean_white_bg(src) if p == 'C' else src
        ims[p].save(os.path.join(PK, 'clean_%s.png' % p))
        os.makedirs(os.path.join(SP, p), exist_ok=True)
        man['packs'][p] = {'sheet': 'pack_%s.png' % p, 'size': list(src.size)}
    out = man['sprites']
    # A: manual (grandes) + componentes pequenos que no caen dentro de un rect manual
    A = ims['A']
    for sid, cat, x, y, w, h, z, wk, bp in LAYOUT_A:
        bb = alpha_bbox(A, x, y, x + w, y + h)
        if bb: out.append(entry('A_' + sid, 'A', bb, categoria=cat, zLayer=z, walkable=bool(wk), blockProjectile=bool(bp),
                                groundType='piedra' if cat in ('suelo', 'puente') else None))
    a = np.array(A)[..., 3] > 16
    lab, n = ndi.label(ndi.binary_dilation(a, iterations=2))
    props = []
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        ys, xs = sl
        w, h = xs.stop - xs.start, ys.stop - ys.start
        cx, cy = xs.start + w / 2, ys.start + h / 2
        if w > 140 or h > 140 or (a[sl] & (lab[sl] == i)).sum() < 150: continue
        if any(x <= cx <= x + ww and y <= cy <= y + hh for _, _, x, y, ww, hh, *_ in LAYOUT_A): continue
        bb = alpha_bbox(A, xs.start, ys.start, xs.stop, ys.stop)
        props.append((round((bb[1] + bb[3] / 2) / 40), bb))
    rows_a = {}
    for rk, bb in props: rows_a.setdefault(9 if rk == 10 else rk, []).append(bb)
    for rk, lst in sorted(rows_a.items()):
        lst.sort(key=lambda b: b[0]); names = NAMES_A.get(rk, '').split()
        for i, bb in enumerate(lst):
            nm = names[i] if len(names) == len(lst) else 'prop_r%d_%02d' % (rk, i)
            cat = next((v for kk, v in CAT_A.items() if nm.startswith(kk)), 'prop')
            walk = nm.startswith(('door_wood_open', 'ladder'))
            out.append(entry('A_' + nm, 'A', bb, categoria=cat, walkable=walk, zLayer=1, light=3 if nm.startswith(('lamp', 'torch', 'candle')) else 0,
                             blockProjectile=nm.startswith(('door_wood_a', 'door_wood_b', 'safe'))))
    # B: cuadricula
    B = ims['B']; m = np.array(B)[..., 3] > 16
    rows = bands(m.any(1)); cols = bands(m.any(0))
    for r, (r0, r1) in enumerate(rows):
        cat, names = ROWS_B[r]; names = names.split()
        for c, (c0, c1) in enumerate(cols):
            bb = alpha_bbox(B, c0, r0, c1 + 1, r1 + 1)
            if not bb: continue
            nm = names[c]
            out.append(entry('B_' + nm, 'B', bb, categoria=cat, blockProjectile=False, walkable=nm.startswith(('cobweb', 'spill', 'bones', 'skull', 'sword', 'axe', 'hammer', 'bow', 'spears_', 'weapon', 'bone', 'skeleton_l', 'skeleton_p', 'shackle', 'chain', 'manacles', 'bag')),
                             light=LUZ_B.get(nm, 0), animFrames=2 if nm in LUZ_B and 'torch' in nm or nm.startswith('brazier') else 1,
                             zLayer=0 if nm.startswith(('cobweb', 'spill')) else 1))
    # C: 6x11 por componentes en orden de lectura
    C = ims['C']; mc = np.array(C)[..., 3] > 16
    lab, n = ndi.label(mc)
    boxes = []
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        if (lab[sl] == i).sum() < 800: continue
        boxes.append([int(sl[1].start), int(sl[0].start), int(sl[1].stop - sl[1].start), int(sl[0].stop - sl[0].start)])
    boxes.sort(key=lambda b: (round((b[1] + b[3] / 2) / 120), b[0]))
    for i, b in enumerate(boxes):
        r, c = divmod(i, 11)
        pa, pb = ROWS_C[r]
        out.append(entry('C_%s_%s_%s' % (pa, pb, COLS_C[c]) if r < 5 else 'C_mezcla_%02d' % c, 'C', b, categoria='terreno', zLayer=0,
                         walkable=not (pa in ('agua', 'lava') and c in (0,)), groundType=pa if c == 0 else (pb if c == 1 else pa + '/' + pb),
                         iso=True, fila=r, col=c))
    # D: manual
    D = ims['D']
    for sid, cat, bio, x0, y0, x1, y1, vista in LAYOUT_D:
        bb = alpha_bbox(D, x0, y0, x1, y1)
        if bb: out.append(entry('D_' + sid, 'D', bb, categoria=cat, bioma=bio, vista=vista, zLayer=1,
                                estado='ok' if vista != 'single' else 'ok', animFrames=1,
                                TODO_ASSET='sin frames de caminar/atacar; sin vistas laterales' + ('' if vista != 'single' else ' ni de espalda')))
    for e in out:
        im = ims[e['pack']].crop((e['x'], e['y'], e['x'] + e['w'], e['y'] + e['h']))
        im.save(os.path.join(SP, e['pack'], e['id'] + '.png'))
    for p in 'ABCD':
        man['packs'][p]['sprites'] = sum(1 for e in out if e['pack'] == p)
    json.dump(man, open(os.path.join(PK, 'manifest.json'), 'w'), indent=1, ensure_ascii=False)
    print({p: man['packs'][p]['sprites'] for p in 'ABCD'})


if __name__ == '__main__':
    main()
