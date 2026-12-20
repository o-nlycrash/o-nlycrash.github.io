#!/usr/bin/env python3
"""Genera las regiones de z2d: data/regions/thais.json, venore.json, kazordoon.json e index.json.

Cada region es un mapa independiente (tamano propio, varios pisos Z) con el mismo formato z2d-map que
data/arenal_sector.json (que no se toca: es la region 'ankrahmun'). Usa SOLO los 31 tiles de data/tileset.json;
el aspecto de cada tile lo decide el bioma (data/biomas.json) y, si hace falta, 'sprites' en index.json
(celdas de la hoja de biomas, nunca arte nuevo).

Convencion de pisos: Z 0 superficie, +Z arriba (pisos de casas/castillo), -Z subsuelo (cuevas, minas).
Al final valida cada region: spawn, puntos de salto, casas de criaturas, puertas y enlaces alcanzables,
ida y vuelta entre pisos, y destinos de enlace pisables.

Uso:  python3 tools/gen_regions.py        (desde la carpeta z2d/)
"""
import json
import math
import os
import random
from collections import deque

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
with open(os.path.join(ROOT, "data", "tileset.json"), encoding="utf-8") as f:
    TS = json.load(f)
ID = {t["name"]: t["id"] for t in TS["tiles"]}
DEF = {t["id"]: t for t in TS["tiles"]}
GROUND_KINDS = {"ground", "roof", "stairs_up", "stairs_down"}
GRASS = {"sand", "sand_b", "sand_c"}


def rect(x0, y0, x1, y1):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            yield x, y


class Region:
    def __init__(self, rid, nombre, W, H, seed):
        self.id, self.nombre, self.W, self.H = rid, nombre, W, H
        self.rng = random.Random(seed)
        self.tiles = {}      # (x,y,z) -> [ids]
        self.links = {}      # (x,y,z) -> (x,y,z)
        self.keep = set()    # casillas sin decoracion (puertas, escaleras, aterrizajes)
        self.blocks = []     # rectangulos de edificios (para no plantar arboles encima)
        self.spawn = None
        self.puntos = {}
        self.criaturas = []
        self.pisos = {}
        self.sprites = {}
        self.mm = {}
        self.bioma = None

    # ---------------------------------------------------------------- basicos
    def put(self, x, y, z, *names):
        self.tiles[(x, y, z)] = [ID[n] for n in names]

    def add(self, x, y, z, name):
        self.tiles.setdefault((x, y, z), []).append(ID[name])

    def inb(self, x, y):
        return 0 <= x < self.W and 0 <= y < self.H

    def link(self, a, b):
        self.links[tuple(a)] = tuple(b)
        self.keep.add(tuple(a)); self.keep.add(tuple(b))

    def clear(self, x, y, z, r=1):
        for dy in range(-r, r + 1):
            for dx in range(-r, r + 1):
                self.keep.add((x + dx, y + dy, z))

    def water(self, x, y, z=0):
        self.put(x, y, z, "sand", "cliff")

    def names(self, p):
        return [DEF[i]["name"] for i in self.tiles.get(p, [])]

    def walkable(self, p):
        ids = self.tiles.get(p)
        if not ids:
            return False
        ds = [DEF[i] for i in ids]
        return any(d["kind"] in GROUND_KINDS and d.get("walk") for d in ds) and not any(d.get("solid") for d in ds)

    def plain(self, p):
        """Suelo desnudo (un solo tile de suelo, sin nada encima)."""
        ids = self.tiles.get(p)
        return bool(ids) and len(ids) == 1 and DEF[ids[0]]["kind"] == "ground" and DEF[ids[0]].get("walk")

    def deco(self, name, x, y, z=0, force=False):
        p = (x, y, z)
        if not self.plain(p) or (p in self.keep and not force):
            return False
        self.add(x, y, z, name)
        return True

    def near(self, x, y, z, r, pred):
        for dy in range(-r, r + 1):
            for dx in range(-r, r + 1):
                if pred((x + dx, y + dy, z)):
                    return True
        return False

    def in_block(self, x, y, m=2):
        for (x0, y0, x1, y1) in self.blocks:
            if x0 - m <= x <= x1 + m and y0 - m <= y <= y1 + m:
                return True
        return False

    def scatter(self, name, n, box, ok=None, z=0, grass_only=True, margin=2, clear8=False):
        """Planta n decoraciones al azar en 'box' sobre suelo desnudo, lejos de edificios y de lo que marque keep."""
        x0, y0, x1, y1 = box
        placed = tries = 0
        while placed < n and tries < n * 80:
            tries += 1
            x, y = self.rng.randint(x0, x1), self.rng.randint(y0, y1)
            p = (x, y, z)
            if not self.plain(p) or self.in_block(x, y, margin):
                continue
            if grass_only and self.names(p)[0] not in GRASS:
                continue
            if ok and not ok(x, y):
                continue
            if clear8 and not all(self.walkable((x + dx, y + dy, z)) for dx in (-1, 0, 1) for dy in (-1, 0, 1)):
                continue                       # solo en zonas abiertas: asi nunca se cierra un tunel
            if self.near(x, y, z, 1, lambda q: q in self.keep):
                continue
            self.add(x, y, z, name)
            placed += 1
        return placed

    # ---------------------------------------------------------------- edificios
    def building(self, x0, y0, x1, y1, door, floors=1, stairs=None, floor="wood_floor", wall="wall_sandstone",
                 base="sand", furniture=True, roof=True):
        """Edificio con muros, suelo interior, puerta, techo y escalera interior opcional (como en el arenal)."""
        self.blocks.append((x0, y0, x1, y1))
        for f in range(floors):
            for x, y in rect(x0, y0, x1, y1):
                if x in (x0, x1) or y in (y0, y1):
                    self.put(x, y, f, *((base, wall) if f == 0 else (wall,)))
                else:
                    self.put(x, y, f, floor)
        self.put(door[0], door[1], 0, floor, "door_closed")
        ix = door[0] + (1 if door[0] == x0 else -1 if door[0] == x1 else 0)
        iy = door[1] + (1 if door[1] == y0 else -1 if door[1] == y1 else 0)
        ox = door[0] + (-1 if door[0] == x0 else 1 if door[0] == x1 else 0)
        oy = door[1] + (-1 if door[1] == y0 else 1 if door[1] == y1 else 0)
        self.clear(ix, iy, 0); self.clear(door[0], door[1], 0); self.clear(ox, oy, 0, 0)
        if roof:
            for x, y in rect(x0, y0, x1, y1):
                self.put(x, y, floors, "roof_tile")
        if stairs:
            sx, sy = stairs
            self.put(sx, sy, 0, "stairs_up");   self.link((sx, sy, 0), (sx, sy + 1, 1))
            self.put(sx, sy, 1, "stairs_down"); self.link((sx, sy, 1), (sx, sy + 1, 0))
            for f in (0, 1):
                self.clear(sx, sy, f); self.clear(sx, sy + 1, f)
        if furniture:
            corners = [(x0 + 1, y0 + 1), (x1 - 1, y0 + 1), (x0 + 1, y1 - 1), (x1 - 1, y1 - 1)]
            nm = ["crate", "barrel", "crate", "barrel"]
            self.rng.shuffle(nm)
            for (cx, cy), n in zip(corners, nm):
                if (cx, cy, 0) not in self.keep and self.rng.random() < 0.8:
                    self.deco(n, cx, cy, 0)
            if floors > 1:
                for cx, cy in corners:
                    if (cx, cy, 1) not in self.keep and self.plain((cx, cy, 1)):
                        self.add(cx, cy, 1, "chest")
                        break

    # ---------------------------------------------------------------- cuevas
    def floor_pick(self, kind):
        r = self.rng.random()
        if kind == "mina":
            return "sand" if r < 0.72 else "sand_b" if r < 0.86 else "sand_c"
        if kind == "oscura":
            return "tomb_floor"
        return "sand"

    def carve_cell(self, x, y, z, kind):
        if not self.inb(x, y):
            return
        self.put(x, y, z, self.floor_pick(kind))

    def carve_rect(self, z, x0, y0, x1, y1, kind="mina"):
        for x, y in rect(x0, y0, x1, y1):
            self.carve_cell(x, y, z, kind)

    def blob(self, z, cx, cy, rx, ry, kind="mina", power=2.0):
        ph = [self.rng.random() * 6.28 for _ in range(3)]
        for y in range(int(cy - ry * 1.4) - 1, int(cy + ry * 1.4) + 2):
            for x in range(int(cx - rx * 1.4) - 1, int(cx + rx * 1.4) + 2):
                dx, dy = (x - cx) / float(rx), (y - cy) / float(ry)
                th = math.atan2(dy, dx)
                lim = 1.0 + 0.14 * math.sin(3 * th + ph[0]) + 0.08 * math.sin(5 * th + ph[1]) + 0.05 * math.sin(7 * th + ph[2])
                if (abs(dx) ** power + abs(dy) ** power) <= lim ** power:
                    self.carve_cell(x, y, z, kind)

    def tunnel(self, z, a, b, w=2, kind="mina", horizontal_first=True):
        (x0, y0), (x1, y1) = a, b
        def hseg(y, xa, xb):
            for x in range(min(xa, xb), max(xa, xb) + 1):
                for k in range(w):
                    self.carve_cell(x, y + k - w // 2, z, kind)
        def vseg(x, ya, yb):
            for y in range(min(ya, yb), max(ya, yb) + 1):
                for k in range(w):
                    self.carve_cell(x + k - w // 2, y, z, kind)
        if horizontal_first:
            hseg(y0, x0, x1); vseg(x1, y0, y1)
        else:
            vseg(x0, y0, y1); hseg(y1, x0, x1)

    def walls_around(self, z, wall, only_if_empty=True):
        floor = {(x, y) for (x, y, zz) in self.tiles if zz == z and self.walkable((x, y, z))}
        for (x, y) in list(floor):
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    p = (x + dx, y + dy, z)
                    if self.inb(p[0], p[1]) and p not in self.tiles:
                        self.put(p[0], p[1], z, wall)

    def hole(self, x, y, z, dz=-1, kind="mina"):
        """Hueco en (x,y,z) -> aterrizaje (x,y+2,z+dz); abajo, escalera de vuelta en (x,y+1,z+dz) -> (x,y+1,z)."""
        lz = z + dz
        self.put(x, y, z, "hole_stairs")
        self.carve_rect(lz, x - 1, y + 1, x + 1, y + 3, kind)
        self.put(x, y + 1, lz, "stairs_up")
        self.link((x, y, z), (x, y + 2, lz))
        self.link((x, y + 1, lz), (x, y + 1, z))
        self.clear(x, y + 1, z); self.clear(x, y + 2, lz); self.clear(x, y + 1, lz)

    # ---------------------------------------------------------------- validacion
    def reach(self, start):
        seen = {start}
        q = deque([start])
        while q:
            x, y, z = q.popleft()
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    if not dx and not dy:
                        continue
                    n = (x + dx, y + dy, z)
                    if n in seen or not self.walkable(n):
                        continue
                    if dx and dy and not (self.walkable((x + dx, y, z)) and self.walkable((x, y + dy, z))):
                        continue
                    seen.add(n)
                    if n in self.links:
                        d = self.links[n]
                        assert self.walkable(d), "%s: destino de enlace no caminable %s -> %s" % (self.id, n, d)
                        assert d not in self.links, "%s: destino de enlace es otro enlace %s -> %s" % (self.id, n, d)
                        if d not in seen:
                            seen.add(d); q.append(d)
                    else:
                        q.append(n)
        return seen

    def seal_pockets(self):
        """Casillas caminables que no se alcanzan desde el spawn: bolsillos pequenos se tapan con una roca; si son grandes, error."""
        seen = self.reach(self.spawn)
        left = {p for p in self.tiles if self.walkable(p)} - seen
        n = 0
        while left:
            p = next(iter(left))
            comp = {p}; q = deque([p])
            while q:
                x, y, z = q.popleft()
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        m = (x + dx, y + dy, z)
                        if m in left and m not in comp:
                            comp.add(m); q.append(m)
            left -= comp
            if len(comp) > 260 or any(c in self.links for c in comp):
                raise SystemExit("%s: zona caminable inalcanzable (%d casillas) cerca de %s" % (self.id, len(comp), sorted(comp)[:3]))
            for c in comp:                       # bolsillo diminuto: lo cierro (arbol/roca) para que no haya suelo inalcanzable
                self.add(c[0], c[1], c[2], "rock" if self.names(c)[0] in GRASS or True else "rock")
                n += 1
        return n

    def validate(self):
        assert self.walkable(self.spawn), "%s: spawn no caminable %s" % (self.id, self.spawn)
        sealed = self.seal_pockets()
        seen = self.reach(self.spawn)
        for k, p in list(self.puntos.items()):    # los puntos de salto se ajustan a suelo alcanzable cercano (por si cae un arbol encima)
            if tuple(p) not in seen:
                cand = [(abs(p[0] - x) + abs(p[1] - y), x, y) for (x, y, z) in seen if z == p[2] and abs(x - p[0]) <= 6 and abs(y - p[1]) <= 6 and self.plain((x, y, z))]
                assert cand, "%s: punto '%s' %s sin suelo alcanzable cerca" % (self.id, k, p)
                best = min(cand); self.puntos[k] = (best[1], best[2], p[2])
        for c in self.criaturas:                  # la casa se ajusta a la casilla alcanzable mas cercana (arbol/roca encima)
            if (c[1], c[2], c[3]) in seen:
                continue
            best = None
            for r in range(1, 9):
                cand = [(abs(c[1] - x) + abs(c[2] - y), x, y) for (x, y, z) in seen if z == c[3] and abs(x - c[1]) <= r and abs(y - c[2]) <= r and self.plain((x, y, z))]
                if cand:
                    best = min(cand); break
            assert best, "%s: casa de criatura %s sin suelo alcanzable cerca" % (self.id, c)
            c[1], c[2] = best[1], best[2]
        for p, ids in self.tiles.items():
            if any(DEF[i]["kind"] == "door" for i in ids):
                assert p in seen, "%s: puerta inalcanzable %s" % (self.id, p)
        for a, b in self.links.items():
            assert a in seen and b in seen, "%s: enlace inalcanzable %s -> %s" % (self.id, a, b)
        # ida y vuelta: desde todo lo alcanzable se puede volver al spawn
        rev = {}
        for n in seen:
            x, y, z = n
            outs = [self.links[n]] if n in self.links else [
                (x + dx, y + dy, z) for dy in (-1, 0, 1) for dx in (-1, 0, 1)
                if (dx or dy) and (x + dx, y + dy, z) in seen and self.walkable((x + dx, y + dy, z))
                and not (dx and dy and not (self.walkable((x + dx, y, z)) and self.walkable((x, y + dy, z))))]
            for m in outs:
                rev.setdefault(m, []).append(n)
        back = {self.spawn}; q = deque([self.spawn])
        while q:
            for m in rev.get(q.popleft(), []):
                if m not in back:
                    back.add(m); q.append(m)
        trapped = sorted(seen - back)
        assert not trapped, "%s: %d casillas sin vuelta al spawn, p.ej. %s" % (self.id, len(trapped), trapped[:5])
        return len(seen), sealed

    # ---------------------------------------------------------------- salida
    def export(self):
        zs = [z for (_, _, z) in self.tiles]
        return {
            "format": "z2d-map", "version": 1, "name": self.nombre,
            "bounds": {"minX": 0, "minY": 0, "maxX": self.W - 1, "maxY": self.H - 1, "minZ": min(zs), "maxZ": max(zs)},
            "spawn": list(self.spawn), "meta": {"floorNames": self.pisos},
            "links": [{"from": list(a), "to": list(b)} for a, b in sorted(self.links.items())],
            "tiles": [[x, y, z, ids] for (x, y, z), ids in sorted(self.tiles.items(), key=lambda kv: (kv[0][2], kv[0][1], kv[0][0]))],
        }


# ====================================================================== THAIS
def make_thais():
    R = Region("thais", "Thais", 112, 100, 1578)
    W, H, rng = R.W, R.H, R.rng
    R.bioma = "bosque"
    R.sprites = {"cliff": [0, 1]}                       # el mar sale de la hoja (agua del pantano); las rocas son 'rock'
    R.mm = {"cliff": "#2a6f7a"}
    R.pisos = {"0": "Thais", "-1": "Cuevas de Thais", "1": "Piso alto", "2": "Torres del castillo"}

    # terreno: bosque, mar al oeste y borde de agua alrededor
    for x, y in rect(0, 0, W - 1, H - 1):
        r = rng.random()
        R.put(x, y, 0, "sand" if r < 0.72 else "sand_b" if r < 0.9 else "sand_c")
    def coast(y):
        return 12 + int(round(2.2 * math.sin(y / 6.3) + 1.5 * math.sin(y / 2.7)))
    for y in range(H):
        for x in range(coast(y)):
            R.water(x, y)
    for x, y in rect(0, 0, W - 1, H - 1):
        if y <= 1 or y >= H - 2 or x >= W - 2:
            R.water(x, y)

    # carreteras (adoquin) fuera de la ciudad
    for x, y in rect(57, 14, 60, 39):  R.put(x, y, 0, "paving")        # de la puerta norte al bosque
    for x, y in rect(28, 12, 96, 15):  R.put(x, y, 0, "paving")        # camino este-oeste del bosque
    for x, y in rect(87, 61, 100, 64): R.put(x, y, 0, "paving")        # camino al este
    for x, y in rect(57, 87, 60, 97):  R.put(x, y, 0, "paving")        # camino al sur
    for x, y in rect(28, 61, 29, 79):  R.put(x, y, 0, "paving")        # costado del castillo hacia el muelle
    for x, y in rect(14, 78, 29, 79):  R.put(x, y, 0, "paving")        # explanada del muelle

    # murallas de la ciudad (2 de grosor) y suelo interior
    X0, Y0, X1, Y1 = 30, 40, 86, 86
    for x, y in rect(X0, Y0, X1, Y1):
        edge = min(x - X0, X1 - x, y - Y0, Y1 - y)
        R.put(x, y, 0, *(("paving", "wall_pyramid") if edge < 2 else ("paving",)))
    for gx, gy in list(rect(57, 40, 60, 41)) + list(rect(30, 61, 31, 64)) + list(rect(85, 61, 86, 64)) + list(rect(57, 85, 60, 86)):
        R.put(gx, gy, 0, "paving")                                       # puertas de la ciudad (huecos en la muralla)
    for (x, y) in ((56, 42), (61, 42), (33, 60), (33, 65), (83, 60), (83, 65), (56, 83), (61, 83)):
        R.add(x, y, 0, "brazier")                                        # antorchas junto a las puertas
    R.blocks.append((X0, Y0, X1, Y1))

    # plaza central con fuente y puestos
    R.add(58, 62, 0, "fountain"); R.keep.add((58, 62, 0))
    for (x, y) in ((52, 57), (64, 57), (52, 68), (64, 68), (55, 60), (61, 65)):
        R.add(x, y, 0, "stall")
    for (x, y) in ((51, 55), (66, 55), (51, 70), (66, 70)):
        R.add(x, y, 0, "obelisk")                                        # carteles

    # edificios de la ciudad
    R.building(33, 43, 43, 53, (38, 53), 2, (35, 45))
    R.building(45, 43, 55, 50, (50, 50))
    R.building(63, 43, 77, 53, (70, 53), floor="paving", wall="wall_pyramid", furniture=False)   # TEMPLO
    R.building(79, 43, 85, 52, (82, 52), 2, (81, 45))
    R.building(36, 66, 48, 76, (42, 66), floor="paving", wall="wall_pyramid", furniture=False)   # DEPOSITO (depot)
    R.building(33, 78, 44, 84, (38, 78))
    R.building(47, 74, 56, 84, (51, 74), 2, (49, 76))
    R.building(62, 74, 72, 84, (67, 74), 2, (64, 76))
    R.building(75, 66, 84, 76, (79, 66))
    R.building(75, 78, 84, 84, (79, 78))
    # templo: altar, pilares, braseros
    R.add(70, 45, 0, "altar")
    for (x, y) in ((65, 46), (75, 46), (65, 50), (75, 50)):
        R.add(x, y, 0, "pillar")
    for (x, y) in ((67, 45), (73, 45), (67, 51), (73, 51)):
        R.add(x, y, 0, "brazier")
    # deposito: cofres de deposito
    for (x, y) in ((37, 68), (39, 68), (45, 68), (47, 68), (37, 74), (39, 74), (45, 74), (47, 74)):
        R.add(x, y, 0, "chest")
    for (x, y) in ((43, 71), (41, 71)):
        R.add(x, y, 0, "crate")

    # castillo al oeste (2 pisos: sala del trono arriba) y muelle
    R.building(16, 48, 27, 70, (27, 62), 2, (24, 50), floor="paving", wall="wall_pyramid", furniture=False)
    for (x, y) in ((19, 53), (24, 53), (19, 66), (24, 66), (19, 59), (24, 59)):
        R.add(x, y, 0, "pillar")
    for (x, y) in ((18, 50), (25, 56), (18, 63), (25, 68)):
        R.add(x, y, 0, "brazier")
    R.add(21, 50, 1, "altar")                                            # trono
    for (x, y) in ((18, 52), (24, 53), (18, 66), (24, 66)):
        R.add(x, y, 1, "statue")
    for x, y in rect(3, 78, 13, 79):                                      # muelle de madera sobre el mar
        R.put(x, y, 0, "wood_floor")
    for (x, y) in ((6, 77), (10, 77), (6, 80), (10, 80)):
        R.put(x, y, 0, "wood_floor", "barrel")
    R.add(3, 78, 0, "brazier"); R.add(3, 79, 0, "brazier")
    # barco: del muelle a un islote del noroeste (y de vuelta)
    for x, y in rect(4, 8, 10, 16):
        R.put(x, y, 0, "sand")
    for x, y in rect(4, 17, 7, 18):
        R.put(x, y, 0, "wood_floor")
    R.put(4, 18, 0, "wood_floor", "brazier")
    R.link((3, 78, 0), (4, 17, 0)); R.link((4, 18, 0), (4, 77, 0) if False else (5, 78, 0))
    R.deco("palm", 6, 10); R.deco("palm", 8, 13); R.deco("cactus", 9, 10)

    # campamento orco (noreste) con empalizada
    cx0, cy0, cx1, cy1 = 82, 4, 100, 22
    for x, y in rect(cx0, cy0, cx1, cy1):
        edge = min(x - cx0, cx1 - x, y - cy0, cy1 - y)
        if edge == 0:
            R.put(x, y, 0, "sand_b", "wall_sandstone")
        else:
            R.put(x, y, 0, "paving")
    for x in (90, 91, 92):
        R.put(x, cy1, 0, "paving")
    R.blocks.append((cx0, cy0, cx1, cy1))
    for (x, y) in ((86, 8), (96, 8), (86, 18), (96, 18), (91, 12)):
        R.add(x, y, 0, "brazier")
    for (x, y, n) in ((85, 6, "crate"), (97, 6, "barrel"), (85, 20, "barrel"), (97, 20, "crate"), (89, 7, "barrel"), (93, 19, "crate"), (84, 13, "rock"), (98, 13, "rock")):
        R.deco(n, x, y)

    # cueva: entrada en el bosque (rocas alrededor) y alcantarilla dentro de la ciudad
    R.hole(50, 26, 0, -1, "oscura")
    for (x, y) in ((49, 25), (50, 25), (51, 25), (49, 26), (51, 26)):
        R.put(x, y, 0, "sand", "rock")
    R.hole(40, 56, 0, -1, "oscura")
    R.add(40, 56, 0, "brazier") if False else None
    R.tunnel(-1, (50, 29), (50, 33), 3, "oscura")
    R.blob(-1, 50, 41, 10, 6, "oscura")                                   # sala orca
    R.blob(-1, 30, 38, 6, 5, "oscura"); R.tunnel(-1, (36, 38), (42, 40), 3, "oscura")
    R.blob(-1, 70, 40, 7, 5, "oscura"); R.tunnel(-1, (58, 40), (64, 41), 3, "oscura")
    R.tunnel(-1, (47, 46), (47, 58), 3, "oscura", False)
    R.blob(-1, 45, 63, 9, 6, "oscura")
    R.walls_around(-1, "wall_tomb")
    for (x, y) in ((44, 37), (56, 37), (44, 45), (56, 45), (28, 36), (33, 40), (68, 37), (73, 42), (40, 60), (52, 60), (40, 66), (50, 67)):
        R.deco("brazier", x, y, -1)
    for (x, y, n) in ((46, 41, "pillar"), (54, 41, "pillar"), (30, 41, "chest"), (72, 38, "chest"), (47, 66, "chest"), (42, 63, "barrel"), (49, 63, "crate"), (66, 43, "crate")):
        R.deco(n, x, y, -1)

    # bosque: arboles, rocas y flores
    R.scatter("palm", 420, (14, 2, 108, 38), lambda x, y: not (55 <= x <= 62))
    R.scatter("cactus", 280, (14, 2, 108, 38), lambda x, y: not (55 <= x <= 62))
    R.scatter("rock", 60, (14, 2, 108, 38))
    R.scatter("palm", 150, (14, 42, 28, 98)); R.scatter("cactus", 90, (87, 40, 108, 98)); R.scatter("palm", 110, (30, 88, 108, 98))
    R.scatter("cactus", 80, (14, 40, 30, 46))
    R.add(58, 38, 0, "obelisk") if False else None
    for (x, y) in ((56, 36), (61, 36), (100, 60), (100, 65)):
        R.deco("obelisk", x, y)                                          # carteles

    # spawns y puntos de salto
    R.spawn = (58, 67, 0)
    R.puntos = {"Plaza": (58, 67, 0), "Templo": (70, 56, 0), "Deposito": (42, 69, 0), "Castillo": (29, 62, 0),
                "Muelle": (12, 78, 0), "Puerta norte": (58, 38, 0), "Bosque (lobos)": (32, 14, 0),
                "Campamento orco": (91, 14, 0), "Cueva": (50, 28, -1), "Sala orca": (50, 41, -1), "Alcantarilla": (40, 58, -1)}
    R.criaturas = [
        ["escarabajo", 30, 10, 0], ["escarabajo", 38, 18, 0], ["escarabajo", 46, 8, 0], ["escarabajo", 70, 22, 0],
        ["chacal", 26, 16, 0], ["chacal", 40, 8, 0], ["chacal", 34, 22, 0], ["chacal", 74, 28, 0],
        ["momia", 91, 11, 0], ["momia", 86, 15, 0], ["momia", 96, 15, 0],
        ["momia", 50, 40, -1], ["momia", 70, 40, -1], ["chacal", 30, 38, -1], ["escarabajo", 45, 63, -1],
    ]
    return R


# ====================================================================== VENORE
def make_venore():
    R = Region("venore", "Venore", 104, 88, 2417)
    W, H, rng = R.W, R.H, R.rng
    R.bioma = "pantano"
    R.sprites = {"paving": [4, 3]}                       # calles y pasarelas de tablones
    R.pisos = {"0": "Venore", "-1": "Cripta anegada", "1": "Piso alto"}

    for x, y in rect(0, 0, W - 1, H - 1):
        R.water(x, y)

    def island(x0, y0, x1, y1, corner=2):
        for x, y in rect(x0, y0, x1, y1):
            dx, dy = min(x - x0, x1 - x), min(y - y0, y1 - y)
            if dx + dy < corner and dx < corner and dy < corner:
                continue                                   # esquinas redondeadas
            r = rng.random()
            R.put(x, y, 0, "paving" if r < 0.86 else "sand_b" if r < 0.95 else "sand")
        R.blocks.append((x0, y0, x1, y1))

    def bridge(x0, y0, x1, y1):
        for x, y in rect(x0, y0, x1, y1):
            R.put(x, y, 0, "wood_floor")

    I = {"A": (10, 10, 30, 30), "B": (38, 10, 66, 34), "C": (74, 12, 96, 30), "D": (12, 38, 34, 56),
         "E": (42, 42, 64, 58), "F": (72, 40, 94, 56)}
    for k, b in I.items():
        island(*b)
    R.blocks = []                                          # las islas no cuentan como 'edificio' para plantar
    # puentes de madera (2 de ancho)
    bridge(31, 18, 37, 19); bridge(67, 20, 73, 21); bridge(20, 31, 21, 37); bridge(52, 35, 53, 41)
    bridge(65, 48, 71, 49); bridge(35, 48, 41, 49); bridge(84, 31, 85, 39); bridge(52, 59, 53, 63)
    for (x, y) in ((31, 20), (37, 20), (67, 22), (73, 22), (19, 31), (22, 37), (51, 35), (54, 41)):
        R.add(x, y, 0, "brazier") if (x, y, 0) in R.tiles and R.plain((x, y, 0)) else None

    # --- isla A: puerto
    R.building(12, 12, 20, 19, (16, 19), base="paving")
    R.building(23, 12, 29, 18, (26, 18), 2, (25, 14), base="paving")
    R.building(12, 23, 18, 29, (15, 23), base="paving")
    for (x, y) in ((22, 23), (25, 23), (28, 23), (22, 27), (26, 27)):
        R.deco("stall", x, y)
    for x, y in rect(3, 20, 9, 21):                         # muelle oeste
        R.put(x, y, 0, "wood_floor")
    R.put(3, 20, 0, "wood_floor", "brazier")
    # --- isla B: templo, deposito, plaza con pozo
    R.building(40, 12, 52, 22, (46, 22), floor="wood_floor", wall="wall_sandstone", furniture=False, base="paving")
    R.add(46, 14, 0, "altar")
    for (x, y) in ((42, 15), (50, 15), (42, 19), (50, 19)):
        R.add(x, y, 0, "pillar")
    R.building(55, 12, 64, 22, (59, 22), furniture=False, base="paving")
    for (x, y) in ((57, 14), (59, 14), (61, 14), (62, 14), (57, 20), (62, 20)):
        R.add(x, y, 0, "chest")
    R.add(52, 28, 0, "fountain"); R.keep.add((52, 28, 0))
    for (x, y) in ((45, 26), (59, 26), (45, 32), (59, 32), (48, 30), (56, 30)):
        R.deco("stall", x, y)
    for (x, y) in ((41, 25), (63, 25), (41, 33), (63, 33)):
        R.deco("obelisk", x, y)
    # --- isla C: casas del este
    R.building(76, 14, 85, 22, (80, 22), 2, (78, 16), base="paving")
    R.building(88, 14, 94, 22, (91, 22), base="paving")
    R.building(76, 25, 83, 29, (79, 25), base="paving")
    R.building(86, 25, 94, 29, (90, 25), base="paving")
    # --- isla D
    R.building(14, 40, 22, 47, (18, 47), base="paving")
    R.building(25, 40, 32, 46, (28, 46), 2, (27, 42), base="paving")
    R.building(14, 51, 21, 55, (17, 51), base="paving")
    R.building(24, 50, 32, 55, (28, 50), base="paving")
    # --- isla E: barrio comercial
    R.building(44, 44, 52, 51, (48, 51), base="paving")
    R.building(55, 44, 62, 50, (58, 50), 2, (57, 46), base="paving")
    R.building(44, 54, 50, 57, (47, 54), base="paving")
    R.building(53, 53, 62, 57, (57, 53), base="paving")
    # --- isla F
    R.building(74, 42, 82, 49, (78, 49), base="paving")
    R.building(85, 42, 92, 48, (88, 48), 2, (87, 44), base="paving")
    R.building(74, 52, 81, 55, (77, 52), base="paving")
    R.building(84, 52, 92, 55, (88, 52), base="paving")

    # --- pantano del sur: ruido para tierra/agua con tierra firme garantizada alrededor del puente
    def swamp(x, y):
        v = math.sin(x / 5.3) + math.sin(y / 4.1 + 1.3) + math.sin((x + y) / 7.7) + math.cos((x - y) / 6.1)
        return v
    for x, y in rect(2, 63, W - 3, H - 3):
        v = swamp(x, y)
        near_bridge = abs(x - 52.5) < 7 and y < 72
        if v > -1.35 or near_bridge:
            r = rng.random()
            R.put(x, y, 0, "sand" if v > 0.4 and r < 0.8 else "sand_b" if v > -0.5 else "sand_c")
    # trolls al oeste / aranas al este: claros y camino
    for x, y in rect(46, 60, 59, 72):
        R.put(x, y, 0, "sand_b" if rng.random() < 0.5 else "sand")
    R.tunnel(0, (52, 64), (52, 80), 4, "mina") if False else None
    for x, y in rect(50, 64, 55, 80):
        R.put(x, y, 0, "sand_b" if rng.random() < 0.55 else "sand")
    for x, y in rect(14, 74, 50, 77):
        R.put(x, y, 0, "sand_b" if rng.random() < 0.4 else "sand")
    for x, y in rect(55, 74, 90, 77):
        R.put(x, y, 0, "sand_b" if rng.random() < 0.4 else "sand")
    for x, y in rect(12, 70, 28, 84):
        R.put(x, y, 0, "sand_b" if rng.random() < 0.3 else "sand")
    for x, y in rect(70, 68, 92, 84):
        R.put(x, y, 0, "sand_b" if rng.random() < 0.3 else "sand")

    # --- cripta anegada (Z -1) bajo el pantano
    R.hole(52, 79, 0, -1, "oscura")
    R.blob(-1, 52, 84, 9, 3, "oscura") if False else None
    R.blob(-1, 52, 76 + 1, 7, 4, "oscura")
    R.tunnel(-1, (52, 76), (30, 76), 3, "oscura"); R.blob(-1, 28, 74, 8, 6, "oscura")
    R.tunnel(-1, (52, 76), (76, 76), 3, "oscura"); R.blob(-1, 78, 74, 8, 6, "oscura")
    R.tunnel(-1, (28, 74), (28, 60), 3, "oscura", False); R.blob(-1, 28, 58, 6, 5, "oscura")
    R.walls_around(-1, "wall_tomb")
    for (x, y) in ((46, 74), (58, 74), (24, 70), (32, 78), (74, 70), (82, 78), (26, 56), (31, 60)):
        R.deco("brazier", x, y, -1)
    for (x, y, n) in ((28, 74, "pillar"), (78, 74, "pillar"), (22, 76, "chest"), (84, 72, "chest"), (28, 57, "chest"), (50, 74, "barrel"), (55, 78, "crate")):
        R.deco(n, x, y, -1)

    # vegetacion y decoracion
    mar = lambda x, y: R.plain((x, y, 0)) and R.names((x, y, 0))[0] in GRASS
    R.scatter("palm", 70, (4, 63, W - 5, H - 4))                         # sauces
    R.scatter("cactus", 50, (4, 63, W - 5, H - 4))                       # arboles muertos
    R.scatter("rock", 40, (4, 63, W - 5, H - 4))                         # tocones
    R.scatter("obelisk", 36, (4, 63, W - 5, H - 4))                      # juncos
    for (b, n) in (("A", 3), ("B", 4), ("C", 3), ("D", 4), ("E", 3), ("F", 4)):
        x0, y0, x1, y1 = I[b]
        R.scatter("palm", n, (x0, y0, x1, y1), grass_only=False, margin=1)
    for (x, y) in ((22, 24), (28, 29), (80, 24), (36, 40), (60, 41), (90, 40), (34, 57), (70, 57)):
        R.deco("barrel", x, y)

    R.spawn = (52, 32, 0)
    R.puntos = {"Plaza": (52, 32, 0), "Puerto": (8, 20, 0), "Templo": (46, 24, 0), "Casas este": (80, 24, 0),
                "Barrio comercial": (53, 41, 0), "Pantano sur": (52, 66, 0), "Trolls (oeste)": (20, 78, 0),
                "Aranas (este)": (80, 78, 0), "Cripta anegada": (52, 78, -1)}
    R.criaturas = [
        ["escarabajo", 18, 72, 0], ["escarabajo", 80, 70, 0], ["escarabajo", 60, 80, 0], ["escarabajo", 36, 80, 0],
        ["chacal", 72, 78, 0], ["chacal", 86, 74, 0], ["chacal", 66, 82, 0], ["chacal", 44, 78, 0],
        ["momia", 16, 78, 0], ["momia", 24, 82, 0], ["momia", 30, 72, 0],
        ["momia", 28, 74, -1], ["momia", 78, 74, -1], ["chacal", 52, 77, -1], ["escarabajo", 28, 58, -1],
    ]
    return R


# ====================================================================== KAZORDOON
def make_kazordoon():
    R = Region("kazordoon", "Kazordoon", 96, 80, 3301)
    W, H, rng = R.W, R.H, R.rng
    R.bioma = "cueva"
    R.sprites = {"paving": [4, 3]}                      # avenidas de tablones de la ciudad
    R.pisos = {"0": "Kazordoon", "-1": "Minas de los enanos", "-2": "Sala profunda", "1": "Piso alto"}

    # --- cavernon de la ciudad (casi rectangular, esquinas cortadas)
    for y in range(8, 60):
        for x in range(16, 82):
            dx, dy = (x - 48) / 27.0, (y - 34) / 22.0
            if abs(dx) ** 4 + abs(dy) ** 4 <= 1.0:
                R.put(x, y, 0, "sand")
    for x, y in rect(22, 33, 74, 36):  R.put(x, y, 0, "paving")          # avenida este-oeste
    for x, y in rect(47, 31, 50, 56):  R.put(x, y, 0, "paving")          # avenida norte-sur
    # tuneles y salas de la superficie
    R.tunnel(0, (22, 35), (10, 35), 4, "mina"); R.blob(0, 8, 35, 6, 7, "mina")
    R.tunnel(0, (74, 35), (86, 35), 4, "mina"); R.blob(0, 88, 35, 6, 7, "mina")
    R.tunnel(0, (36, 12), (36, 6), 3, "mina", False); R.blob(0, 36, 5, 9, 3, "mina")
    R.tunnel(0, (48, 57), (48, 64), 4, "mina", False); R.blob(0, 48, 69, 10, 6, "mina")
    R.tunnel(0, (72, 20), (82, 14), 3, "mina"); R.blob(0, 84, 13, 6, 5, "mina")
    R.tunnel(0, (24, 20), (14, 14), 3, "mina"); R.blob(0, 12, 13, 6, 5, "mina")
    # edificios de piedra (techo y puertas), Gran Forja al centro
    R.building(36, 16, 61, 30, (48, 30), floor="paving", wall="wall_sandstone", furniture=False, base="sand")
    for (x, y) in ((40, 19), (57, 19), (40, 26), (57, 26), (44, 22), (53, 22)):
        R.add(x, y, 0, "pillar")
    R.add(48, 19, 0, "altar")
    for (x, y) in ((44, 19), (52, 19), (42, 28), (55, 28), (48, 24)):
        R.add(x, y, 0, "brazier")
    R.building(26, 24, 35, 31, (30, 31), floor="paving", wall="wall_sandstone", furniture=False)     # deposito
    for (x, y) in ((28, 26), (30, 26), (32, 26), (28, 29), (33, 29), (33, 26)):
        R.add(x, y, 0, "chest")
    R.building(63, 24, 72, 31, (67, 31), floor="paving", wall="wall_sandstone", furniture=False)     # templo
    R.add(67, 26, 0, "altar")
    for (x, y) in ((65, 26), (70, 26), (65, 29), (70, 29)):
        R.add(x, y, 0, "brazier")
    R.building(24, 14, 33, 22, (28, 22), base="sand") if False else None
    R.building(25, 39, 33, 47, (29, 39), 2, (27, 41))
    R.building(36, 40, 44, 48, (40, 40))
    R.building(53, 40, 61, 48, (57, 40))
    R.building(64, 39, 72, 47, (68, 39), 2, (66, 41))
    R.building(27, 50, 36, 54, (31, 50))
    R.building(60, 50, 69, 54, (64, 50))
    for (x, y) in ((41, 32), (55, 32), (41, 37), (55, 37), (44, 37), (52, 32)):
        R.deco("stall", x, y)
    for (x, y) in ((24, 33), (24, 36), (72, 33), (72, 36), (46, 40), (51, 40)):
        R.deco("brazier", x, y)
    for (x, y) in ((24, 38), (73, 38), (38, 33), (58, 33), (46, 55), (51, 55)):
        R.deco("cactus", x, y)                                           # estalagmitas
    for (x, y) in ((22, 20), (74, 20), (22, 50), (74, 50), (34, 56), (62, 56)):
        R.deco("palm", x, y)                                             # cristales
    R.add(45, 34, 0, "fountain") if False else None
    for (x, y) in ((30, 35), (66, 35), (38, 52), (58, 52)):
        R.deco("sarcophagus", x, y)                                      # vagonetas

    # --- huecos a las minas (Z -1)
    R.hole(7, 40, 0, -1, "mina"); R.hole(89, 40, 0, -1, "mina"); R.hole(48, 68, 0, -1, "mina")
    # minas Z -1: salas y tuneles ramificados
    R.blob(-1, 8, 46, 8, 6); R.blob(-1, 88, 46, 8, 6); R.blob(-1, 48, 46, 11, 7)
    R.tunnel(-1, (8, 46), (48, 46), 3); R.tunnel(-1, (48, 46), (88, 46), 3)
    R.blob(-1, 48, 74, 9, 4); R.tunnel(-1, (48, 50), (48, 72), 3, "mina", False)
    for (cx, cy, tx) in ((24, 28, 24), (72, 28, 72), (24, 66, 24), (72, 66, 72)):
        R.tunnel(-1, (tx, 46), (cx, cy), 3, "mina", False); R.blob(-1, cx, cy, 6, 5)
    R.tunnel(-1, (20, 46), (20, 58), 2, "mina", False); R.blob(-1, 20, 60, 4, 3)
    R.hole(48, 50, -1, -1, "mina")                                       # a la sala profunda (Z -2)
    # --- sala profunda Z -2 con cíclopes
    R.blob(-2, 48, 62, 22, 9); R.blob(-2, 26, 60, 7, 6); R.blob(-2, 70, 60, 7, 6)
    R.tunnel(-2, (48, 53), (48, 56), 3, "mina", False)
    R.walls_around(0, "wall_pyramid"); R.walls_around(-1, "wall_pyramid"); R.walls_around(-2, "wall_pyramid")
    # decoracion de las minas
    for z, n in ((-1, 70), (-2, 40)):
        pass
    R.scatter("cactus", 90, (4, 24, 92, 80), z=-1, grass_only=False, margin=0, clear8=True)       # estalagmitas
    R.scatter("palm", 60, (4, 24, 92, 80), z=-1, grass_only=False, margin=0, clear8=True)         # cristales
    R.scatter("brazier", 26, (4, 24, 92, 80), z=-1, grass_only=False, margin=0, clear8=True)
    R.scatter("sarcophagus", 12, (4, 24, 92, 80), z=-1, grass_only=False, margin=0, clear8=True)  # vagonetas
    R.scatter("chest", 8, (4, 24, 92, 80), z=-1, grass_only=False, margin=0, clear8=True)
    for (x, y) in ((34, 56), (40, 52), (56, 52), (62, 56), (34, 66), (42, 69), (54, 69), (62, 66)):
        R.deco("pillar", x, y, -2)
    R.scatter("cactus", 40, (14, 50, 84, 72), z=-2, grass_only=False, margin=0, clear8=True)
    R.scatter("palm", 30, (14, 50, 84, 72), z=-2, grass_only=False, margin=0, clear8=True)
    R.scatter("brazier", 18, (14, 50, 84, 72), z=-2, grass_only=False, margin=0, clear8=True)
    R.scatter("chest", 8, (14, 50, 84, 72), z=-2, grass_only=False, margin=0, clear8=True)
    R.scatter("cactus", 40, (4, 4, 92, 70), z=0, grass_only=False, margin=1, ok=lambda x, y: not (16 <= x <= 82 and 8 <= y <= 58), clear8=True)
    R.scatter("palm", 24, (4, 4, 92, 70), z=0, grass_only=False, margin=1, ok=lambda x, y: not (16 <= x <= 82 and 8 <= y <= 58), clear8=True)
    for (x, y) in ((4, 32), (92, 32), (36, 4), (80, 11), (14, 11)):
        R.deco("brazier", x, y)

    R.spawn = (48, 35, 0)
    R.puntos = {"Plaza": (48, 35, 0), "Gran Forja": (48, 26, 0), "Deposito": (30, 33, 0), "Templo": (67, 33, 0),
                "Tunel oeste": (8, 36, 0), "Tunel este": (88, 36, 0), "Sala norte": (36, 6, 0),
                "Minas": (48, 47, -1), "Mina oeste": (8, 47, -1), "Sala profunda": (48, 62, -2)}
    R.criaturas = [
        ["escarabajo", 8, 47, -1], ["escarabajo", 88, 47, -1], ["escarabajo", 24, 28, -1], ["escarabajo", 72, 66, -1],
        ["chacal", 48, 44, -1], ["chacal", 24, 66, -1], ["chacal", 72, 28, -1], ["chacal", 48, 74, -1],
        ["momia", 40, 62, -2], ["momia", 56, 62, -2], ["momia", 48, 66, -2], ["momia", 26, 60, -2], ["momia", 70, 60, -2],
    ]
    return R


# ====================================================================== salida
def main():
    outdir = os.path.join(ROOT, "data", "regions")
    os.makedirs(outdir, exist_ok=True)
    index = {
        "_ayuda": "Regiones del motor. mapa: ruta relativa a este archivo. bioma: id de data/biomas.json (null = hoja base de Ankrahmun). "
                  "sprites: celdas [col,fila] de la hoja de biomas que sustituyen a las del bioma en esta region. mm: colores de minimapa. "
                  "pisos: nombres de piso. puntos: saltos del panel DBG y de ?lugar= / ?z=. criaturas: [tipo,x,y,z] (sin esto se usan las de Ankrahmun). "
                  "Generado por tools/gen_regions.py (no editar a mano).",
        "defecto": "tibia",
        "regiones": {
            "tibia": {"nombre": "Tibia (mundo)", "tipo": "mundo", "mundo": "../mundo/mundo.json", "bioma": "bosque"},
            "demo": {"nombre": "Demo packs (costa, volcan, cueva)", "tipo": "demo", "demo": "../demo/demo.json", "packs": "../packs/tiles_packs.json", "bioma": "bosque"},
            "ankrahmun": {"nombre": "Ankrahmun", "mapa": "../arenal_sector.json", "bioma": None,
                          "puntos": {"Plaza": [40, 28, 0], "Piramide": [40, 12, 4], "Tumba": [40, 30, -1]}}
        },
    }
    for make in (make_thais, make_venore, make_kazordoon):
        R = make()
        nwalk, sealed = R.validate()
        data = R.export()
        with open(os.path.join(outdir, R.id + ".json"), "w", encoding="utf-8") as f:
            json.dump(data, f, separators=(",", ":"))
        index["regiones"][R.id] = {
            "nombre": R.nombre, "mapa": R.id + ".json", "bioma": R.bioma, "sprites": R.sprites, "mm": R.mm, "pisos": R.pisos,
            "puntos": {k: list(v) for k, v in R.puntos.items()}, "criaturas": R.criaturas,
        }
        zs = sorted({z for (_, _, z) in R.tiles})
        print("%-10s %dx%d  Z %s  tiles %d  enlaces %d  caminables %d  bolsillos cerrados %d" %
              (R.id, R.W, R.H, zs, len(R.tiles), len(R.links), nwalk, sealed))
    with open(os.path.join(outdir, "index.json"), "w", encoding="utf-8") as f:
        json.dump(index, f, ensure_ascii=False, indent=1)
    print("escrito data/regions/index.json")


if __name__ == "__main__":
    main()
