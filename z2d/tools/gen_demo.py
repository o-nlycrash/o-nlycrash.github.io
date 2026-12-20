#!/usr/bin/env python3
"""gen_demo.py - region demo 'demo' (96x64): 1 ciudad costera (depot, templo, taberna, herreria, muelle) + 1 montana con volcan
(lava, nieve, acantilados) + 1 cueva con descenso (Z -1). Emite data/demo/demo.json = mapa SEMANTICO (terrenos por caracter + objetos con
nombres del manifest/tiles_packs.json); js/demo.js lo convierte en tiles y js/autotile.js resuelve bordes. Solo usa nombres que existen en
data/packs/tiles_packs.json o en el tileset base. Uso: python3 tools/gen_demo.py"""
import json, math, random, os
from collections import deque
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
W, H = 96, 64
rnd = random.Random(7)
T = json.load(open(os.path.join(ROOT, 'data/packs/tiles_packs.json')))
NAMES = {t['name'] for t in T['tiles']} | {'palm', 'rock', 'cliff', 'wall_tomb', 'stairs_up', 'stairs_down', 'hole_stairs', 'brazier', 'door_closed', 'tomb_floor'}
# terrenos: ~ agua, . hierba, , arena, L lava, R roca, n nieve, t tierra, m barro, P piedra
ter = [['.'] * W for _ in range(H)]
objs = []            # [x,y,z,nombre]  (nombre 'g:xxx' = suelo que sustituye al terreno)
def put(x, y, z, n, ground=False):
    if n not in NAMES: n = 'p_' + n
    assert n in NAMES, n
    objs.append([x, y, z, ('g:' if ground else '') + n])
coast = lambda y: 13 + int(3 * math.sin(y / 5.0)) + int(2 * math.sin(y / 2.3))
for y in range(H):
    c = coast(y)
    for x in range(W):
        if x < c: ter[y][x] = '~'
        elif x < c + 4: ter[y][x] = ','
# montana NE
cx, cy = 72, 18
def d(x, y): return math.hypot((x - cx) * 0.8, (y - cy))
wall = set()
for y in range(H):
    for x in range(W):
        r = d(x, y)
        if r < 15:
            ter[y][x] = 'R'
            if 13 <= r < 15 and not (abs(x - 66) <= 2 and y >= 24):  # hueco de acceso por el camino
                wall.add((x, y))
        if r < 4.5: ter[y][x] = 'L'
        if y < 5 and r < 14 and abs(x - cx) < 9 and r >= 8: ter[y][x] = 'n'
        elif y < 7 and r < 14 and abs(x - cx) < 11 and r >= 7 and ter[y][x] == 'R': ter[y][x] = 't'
# pasarela de roca para cruzar el borde de lava no hace falta: la lava solo bloquea el centro
for (x, y) in wall: put(x, y, 0, 'cliff')
# ciudad
CX0, CX1, CY0, CY1 = 24, 62, 14, 46
roads = set()
for x in range(CX0, CX1 + 1): roads.add((x, 30))
for y in range(CY0, CY1 + 1): roads.add((43, y))
for x in range(44, 66): roads.add((x, 31)); roads.add((x, 32))      # camino a la montana
for y in range(27, 40): roads.add((66, y))
for x in range(18, 24): roads.add((x, 30))
for x in range(41, 46):
    for y in range(28, 33): roads.add((x, y))                         # plaza
for (x, y) in roads:
    if ter[y][x] != '~' and (x, y) not in wall: put(x, y, 0, 'road_cobble', True)
def building(x0, y0, w, h, roof, floor='floor_marble_a', door='door_wood_a'):
    for y in range(y0, y0 + h):
        for x in range(x0, x0 + w):
            edge = x in (x0, x0 + w - 1) or y in (y0, y0 + h - 1)
            if edge: put(x, y, 0, 'wall_plaster' if roof != 'roof_thatch' else 'wall_timber')
            else: put(x, y, 0, floor, True)
            put(x + 1, y + 1, 1, roof)
    dx = x0 + w // 2
    objs[:] = [o for o in objs if not (o[0] == dx and o[1] == y0 + h - 1 and o[2] == 0)]
    put(dx, y0 + h - 1, 0, 'floor_marble_a', True); put(dx, y0 + h - 1, 0, door)
    put(dx - 2, y0 + h - 1, 0, 'window_glass_a'); put(dx + 2, y0 + h - 1, 0, 'window_glass_b') if w > 6 else None
    for x in range(x0 - 1, x0 + w + 1): put(x, y0 + h, 0, 'road_cobble', True) if (x, y0 + h) not in roads and ter[y0 + h][x] != '~' else None
    return dx, y0 + h
dep = building(27, 17, 9, 8, 'roof_red')
tem = building(48, 16, 10, 9, 'roof_blue')
tav = building(27, 34, 9, 7, 'roof_thatch', floor='floor_marble_b')
hrr = building(48, 35, 8, 7, 'roof_wood_a', floor='floor_marble_b')
put(30, 19, 0, 'counter'); put(31, 19, 0, 'counter'); put(32, 19, 0, 'counter'); put(29, 21, 0, 'safe_chest'); put(34, 21, 0, 'safe_cabinet'); put(33, 18, 0, 'chest_red')
put(52, 18, 0, 'pedestal'); put(53, 18, 0, 'statue_knight'); put(49, 19, 0, 'banner_blue'); put(56, 19, 0, 'banner_blue'); put(50, 22, 0, 'torch_a'); put(55, 22, 0, 'torch_a'); 
put(30, 37, 0, 'bench_wood'); put(32, 37, 0, 'bench_wood'); put(34, 36, 0, 'chest_wood'); put(37, 33, 0, 'sign_tavern')
put(51, 38, 0, 'counter'); put(52, 38, 0, 'counter'); put(54, 37, 0, 'chest_wood_b'); put(57, 34, 0, 'sign_smith')
put(28, 29, 0, 'sign_shield') ; put(42, 29, 0, 'fountain_a'); put(43, 29, 0, 'fountain_b')
for (x, y) in ((40, 29), (46, 29), (40, 33), (46, 33)): put(x, y, 0, 'lamp_post')
# muelle (tablones sobre el agua) + barcos
c30 = coast(30)
for x in range(c30 - 5, c30 + 4):
    for y in (29, 30, 31):
        put(x, y, 0, 'dock_planks_a', True)
put(c30 - 5, 28, 0, 'bollard_wood_a'); put(c30 - 5, 32, 0, 'bollard_wood_b'); put(c30 - 3, 34, 0, 'boat_a'); put(c30 - 6, 25, 0, 'boat_b')
# cueva Z-1 (blob) + escaleras
ccx, ccy = 66, 36
cave = set()
for y in range(H):
    for x in range(W):
        r = math.hypot((x - ccx) * 0.7, y - ccy) + 1.5 * math.sin(x / 3.0) + math.sin(y / 2.0)
        if r < 11: cave.add((x, y))
for (x, y) in list(cave):
    if y < 24: cave.discard((x, y))
cave |= {(66, 27), (66, 28), (66, 29), (65, 29), (67, 29)}
cter = {}
for (x, y) in cave:
    cter[(x, y)] = 'R'
for (x, y) in cave:
    if math.hypot((x - 73) * 0.9, y - 38) < 2.4: cter[(x, y)] = 'L'
# huesos / cofres / antorchas de cueva
for (x, y, n) in ((62, 36, 'chest_gold'), (70, 43, 'chest_wood'), (60, 38, 'torch_a'), (69, 31, 'torch_a'), (66, 32, 'brazier')):
    if (x, y) in cave and cter.get((x, y)) == 'R': put(x, y, -1, n)
put(66, 26, 0, 'stairs_down'); put(66, 27, -1, 'stairs_up')
# decoracion procedural (no bloquea rutas: lejos de caminos/puertas y verificada con flood fill)
blocked = {(o[0], o[1]) for o in objs if o[2] == 0 and not o[3].startswith('g:') and 'door_wood' not in o[3] and 'lamp' not in o[3] and 'torch' not in o[3]}
okpts = [(18, 30), (43, 30), (44, 31), (66, 26), (30, 26), (52, 26)]
def reach():
    occ = set(blocked)
    s = (43, 30); seen = {s}; q = deque([s])
    while q:
        x, y = q.popleft()
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                n = (x + dx, y + dy)
                if n in seen or not (0 <= n[0] < W and 0 <= n[1] < H) or n in occ or ter[n[1]][n[0]] in '~L': continue
                seen.add(n); q.append(n)
    return seen
near = set()
for (x, y) in roads:
    for dx in range(-1, 2):
        for dy in range(-1, 2): near.add((x + dx, y + dy))
for (x, y, z, n) in list(objs):
    if n in ('door_wood_a', 'door_wood_b'):
        for dx in range(-1, 2):
            for dy in range(0, 3): near.add((x + dx, y + dy))
for dx in range(-2, 3):
    for dy in range(-2, 3): near.add((66 + dx, 27 + dy))
cnt = 0
for y in range(1, H - 1):
    for x in range(1, W - 1):
        t = ter[y][x]; p = (x, y)
        if p in blocked or p in near or t in '~,LRnt' or not (t == '.'): continue
        if rnd.random() < 0.07:
            put(x, y, 0, 'palm'); blocked.add(p); cnt += 1
        elif rnd.random() < 0.012:
            put(x, y, 0, 'rock'); blocked.add(p)
for y in range(8, 28):
    for x in range(58, 86):
        p = (x, y)
        if ter[y][x] == 'R' and p not in blocked and p not in near and d(x, y) < 12.5 and rnd.random() < 0.035: put(x, y, 0, 'rock'); blocked.add(p)
seen = reach()
for p in okpts:
    assert p in seen or p in blocked, ('inalcanzable', p)
# comprobar que la entrada de la cueva es alcanzable
assert (66, 27) in seen, 'entrada cueva inalcanzable'
crea = []
for (n, x, y, z) in (('escarabajo', 64, 36, -1), ('momia', 70, 40, -1), ('chacal', 62, 42, -1), ('escarabajo', 68, 44, -1), ('chacal', 60, 24, 0), ('chacal', 78, 26, 0), ('momia', 68, 10, 0)):
    crea.append([n, x, y, z])
out = {'format': 'z2d-demo', 'version': 1, 'name': 'Demo packs', 'w': W, 'h': H,
       'terreno': {'0': [''.join(r) for r in ter], '-1': [''.join(cter.get((x, y), ' ') for x in range(W)) for y in range(H)]},
       'objetos': objs, 'cueva': sorted(list(cave)), 'spawn': [43, 30, 0],
       'enlaces': [{'from': [66, 26, 0], 'to': [66, 28, -1]}, {'from': [66, 27, -1], 'to': [66, 27, 0]}],
       'puntos': [{'n': 'Ciudad costera', 'x': 43, 'y': 30, 'z': 0}, {'n': 'Muelle', 'x': c30 - 1, 'y': 30, 'z': 0}, {'n': 'Volcan', 'x': 62, 'y': 24, 'z': 0}, {'n': 'Cueva', 'x': 66, 'y': 30, 'z': -1}],
       'criaturas': crea,
       'pisos': {'0': 'Costa y volcan', '-1': 'Cueva del volcan', '1': 'Tejados'}}
json.dump(out, open(os.path.join(ROOT, 'data/demo/demo.json'), 'w'), separators=(',', ':'))
print('objetos', len(objs), 'palmas', cnt, 'cueva', len(cave))
