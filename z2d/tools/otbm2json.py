#!/usr/bin/env python3
"""otbm2json.py - convierte un mapa .otbm al JSON de este prototipo (data/*.json).

Solo usa la libreria estandar. Lee el arbol de nodos del .otbm (con escapes), recorre las
areas de tiles y traduce los ids de item del servidor a los ids del tileset mediante un
archivo de mapeo. Lo que no se mapea se descarta y se lista al final, para que lo vayas
completando.

Pisos: el .otbm usa z 0..15 con 7 = superficie (mas bajo = mas arriba). Aqui se convierte a
Z_salida = ground_z - z_origen  ->  0 superficie, +1 arriba, -1 subsuelo (--ground-z 7).

Uso tipico:
  1) ver que ids hay en una zona (sin escribir nada):
       python3 tools/otbm2json.py mapa.otbm --bbox 32300,32800,32400,32900 --list-ids
  2) convertir con un mapeo:
       python3 tools/otbm2json.py mapa.otbm -o data/sector.json \
           --bbox 32300,32800,32400,32900 --mapping tools/mapping_ejemplo.json
  3) probarlo:  index.html?map=data/sector.json

Archivo de mapeo (JSON):
  {
    "default_ground": "sand",       # para el 1er item (suelo) si su id no esta mapeado (opcional)
    "default_item": null,           # para el resto de items sin mapear (opcional, normalmente null)
    "ids": {
      "4526": "sand",                # id del servidor -> nombre de tile del tileset
      "4527-4540": "paving",         # rangos
      "1050": "skip",                # descartar este id
      "1219": {"tile": "stairs_up", "link": [0, -1, 1]}   # escalera/hueco: destino relativo [dx,dy,dz]
    }
  }
  En 'link', dz es en la convencion de salida (+1 = subir un piso, -1 = bajar).
"""
import argparse
import json
import os
import re
import struct
import sys
from collections import Counter

NODE_START, NODE_END, NODE_ESC = 0xFE, 0xFF, 0xFD
SPECIAL = re.compile(b"[\xfd\xfe\xff]")

OTBM_MAP_DATA = 2
OTBM_TILE_AREA = 4
OTBM_TILE = 5
OTBM_ITEM = 6
OTBM_HOUSETILE = 14
ATTR_TILE_FLAGS = 3
ATTR_ITEM = 9


class Node:
    __slots__ = ("type", "data", "children")

    def __init__(self, ntype):
        self.type = ntype
        self.data = bytearray()
        self.children = []


def read_tree(buf):
    """Devuelve el nodo raiz. Los datos de cada nodo ya vienen sin escapes."""
    if len(buf) < 6:
        raise ValueError("archivo demasiado corto para ser un .otbm")
    i, n = 4, len(buf)          # 4 bytes de identificador ("OTBM" o ceros) y luego el arbol
    if buf[i] != NODE_START:
        raise ValueError("cabecera no reconocida (no parece un .otbm)")
    root, stack, cur = None, [], None
    while i < n:
        m = SPECIAL.search(buf, i)
        if not m:
            break
        j = m.start()
        if j > i and cur is not None:
            cur.data += buf[i:j]
        b = buf[j]
        if b == NODE_START:
            node = Node(buf[j + 1])
            if stack:
                stack[-1].children.append(node)
            else:
                root = node
            stack.append(node)
            cur = node
            i = j + 2
        elif b == NODE_END:
            stack.pop()
            cur = stack[-1] if stack else None
            i = j + 1
            if not stack:
                break
        else:  # escape: el siguiente byte es literal
            cur.data.append(buf[j + 1])
            i = j + 2
    if root is None or stack:
        raise ValueError("arbol de nodos incompleto o corrupto")
    return root


def iter_tiles(root):
    """Genera (x, y, z, flags, [ids de item]) para cada tile del mapa."""
    for map_data in root.children:
        if map_data.type != OTBM_MAP_DATA:
            continue
        for area in map_data.children:
            if area.type != OTBM_TILE_AREA or len(area.data) < 5:
                continue
            bx, by, bz = struct.unpack_from("<HHB", area.data, 0)
            for tn in area.children:
                if tn.type not in (OTBM_TILE, OTBM_HOUSETILE) or len(tn.data) < 2:
                    continue
                d = tn.data
                x, y = bx + d[0], by + d[1]
                p = 2
                if tn.type == OTBM_HOUSETILE:
                    p += 4  # id de casa
                flags, items = 0, []
                while p < len(d):  # atributos del tile
                    a = d[p]
                    p += 1
                    if a == ATTR_TILE_FLAGS and p + 4 <= len(d):
                        flags = struct.unpack_from("<I", d, p)[0]
                        p += 4
                    elif a == ATTR_ITEM and p + 2 <= len(d):
                        items.append(struct.unpack_from("<H", d, p)[0])
                        p += 2
                    else:
                        break  # atributo que no conocemos: lo demas del tile se ignora
                for child in tn.children:
                    if child.type == OTBM_ITEM and len(child.data) >= 2:
                        items.append(struct.unpack_from("<H", child.data, 0)[0])
                yield x, y, bz, flags, items


def load_mapping(path, tile_names):
    with open(path, encoding="utf-8") as f:
        raw = json.load(f)
    table = {}
    for key, val in (raw.get("ids") or {}).items():
        if isinstance(val, dict):
            name, link = val.get("tile"), val.get("link")
        else:
            name, link = val, None
        if name is None:
            raise SystemExit("mapeo: el id %s no tiene 'tile'" % key)
        if name != "skip" and name not in tile_names:
            raise SystemExit("mapeo: el tile '%s' (id %s) no existe en el tileset" % (name, key))
        if link is not None and (not isinstance(link, list) or len(link) != 3):
            raise SystemExit("mapeo: 'link' de %s debe ser [dx,dy,dz]" % key)
        m = re.fullmatch(r"\s*(\d+)\s*-\s*(\d+)\s*", str(key))
        lo, hi = (int(m.group(1)), int(m.group(2))) if m else (int(key), int(key))
        if hi - lo > 70000:
            raise SystemExit("mapeo: rango demasiado grande: " + key)
        for sid in range(lo, hi + 1):
            table[sid] = (name, link)
    for k in ("default_ground", "default_item"):
        v = raw.get(k)
        if v is not None and v not in tile_names:
            raise SystemExit("mapeo: %s='%s' no existe en el tileset" % (k, v))
    return table, raw.get("default_ground"), raw.get("default_item")


def parse_ints(text, n, what):
    try:
        v = [int(p) for p in text.split(",")]
    except ValueError:
        v = []
    if len(v) != n:
        raise SystemExit("%s debe tener %d numeros separados por comas" % (what, n))
    return v


def convert(root, tileset, args):
    tile_ids = {t["name"]: t["id"] for t in tileset["tiles"]}
    bbox = parse_ints(args.bbox, 4, "--bbox") if args.bbox else None
    srcz = parse_ints(args.src_z, 2, "--src-z") if args.src_z else None

    def wanted(x, y, z):
        if bbox and not (bbox[0] <= x <= bbox[2] and bbox[1] <= y <= bbox[3]):
            return False
        return not (srcz and not (srcz[0] <= z <= srcz[1]))

    if args.list_ids:
        cnt, first = Counter(), {}
        for x, y, z, _f, items in iter_tiles(root):
            if not wanted(x, y, z):
                continue
            for it in items:
                cnt[it] += 1
                first.setdefault(it, (x, y, z))
        print("ids de item en la zona (id: veces, primera posicion x,y,z):")
        for sid, c in cnt.most_common():
            print("  %5d: %6d   %s" % (sid, c, first[sid]))
        return None

    table, dground, ditem = ({}, None, None)
    if args.mapping:
        table, dground, ditem = load_mapping(args.mapping, tile_ids)
    elif not args.allow_empty_mapping:
        raise SystemExit("falta --mapping (usa --list-ids para ver los ids, o --allow-empty-mapping)")

    unmapped = Counter()
    tiles, links, seen = {}, [], 0
    ox = oy = None
    for x, y, z, flags, items in iter_tiles(root):
        if not wanted(x, y, z):
            continue
        if ox is None:
            ox = bbox[0] if bbox else 0
            oy = bbox[1] if bbox else 0
        seen += 1
        zo = args.ground_z - z
        xo, yo = x - ox, y - oy
        out, tile_links = [], []
        for idx, sid in enumerate(items):
            name, link = table.get(sid, (None, None))
            if name is None:
                name = dground if idx == 0 else ditem
                if name is None:
                    unmapped[sid] += 1
                    continue
            if name == "skip":
                continue
            out.append(tile_ids[name])
            if link:
                tile_links.append(link)
        if not out:
            continue
        entry = [xo, yo, zo, out]
        if flags:
            entry.append(flags)
        tiles[(xo, yo, zo)] = entry
        for dx, dy, dz in tile_links[:1]:
            links.append({"from": [xo, yo, zo], "to": [xo + dx, yo + dy, zo + dz]})

    if not tiles:
        raise SystemExit("no quedo ningun tile (revisa --bbox, --src-z y el mapeo)")
    xs = [k[0] for k in tiles]
    ys = [k[1] for k in tiles]
    zs = [k[2] for k in tiles]
    bounds = {"minX": min(xs), "minY": min(ys), "maxX": max(xs), "maxY": max(ys), "minZ": min(zs), "maxZ": max(zs)}
    if args.spawn:
        sx, sy, sz = parse_ints(args.spawn, 3, "--spawn")
        spawn = [sx - ox, sy - oy, args.ground_z - sz]
    else:
        cx, cy = (bounds["minX"] + bounds["maxX"]) // 2, (bounds["minY"] + bounds["maxY"]) // 2
        cand = [k for k in tiles if k[2] == 0] or list(tiles)
        k = min(cand, key=lambda t: (t[0] - cx) ** 2 + (t[1] - cy) ** 2)
        spawn = [k[0], k[1], k[2]]
    out = {
        "format": "z2d-map", "version": 1,
        "name": args.name or os.path.splitext(os.path.basename(args.otbm))[0],
        "bounds": bounds, "spawn": spawn,
        "meta": {"origin": [ox, oy], "groundZ": args.ground_z, "source": os.path.basename(args.otbm)},
        "tiles": [tiles[k] for k in sorted(tiles, key=lambda k: (k[2], k[1], k[0]))],
        "links": links,
    }
    return out, unmapped, seen


def main(argv=None):
    here = os.path.dirname(os.path.abspath(__file__))
    ap = argparse.ArgumentParser(description="Convierte .otbm a JSON del prototipo 2D por capas Z.")
    ap.add_argument("otbm", help="archivo .otbm de entrada")
    ap.add_argument("-o", "--out", help="JSON de salida (por defecto <otbm>.json)")
    ap.add_argument("--tileset", default=os.path.join(here, "..", "data", "tileset.json"))
    ap.add_argument("--mapping", help="JSON de mapeo id-servidor -> tile")
    ap.add_argument("--bbox", help="x1,y1,x2,y2 (coordenadas del .otbm, inclusivo); recorta y reubica el origen")
    ap.add_argument("--src-z", help="zmin,zmax de origen a incluir (por ejemplo 5,10)")
    ap.add_argument("--ground-z", type=int, default=7, help="z de origen que pasa a ser Z 0 (7 por defecto)")
    ap.add_argument("--spawn", help="x,y,z de origen donde aparece el jugador")
    ap.add_argument("--name", help="nombre del mapa")
    ap.add_argument("--list-ids", action="store_true", help="solo lista los ids de item de la zona y sale")
    ap.add_argument("--allow-empty-mapping", action="store_true", help="convierte sin mapeo (solo cuenta ids)")
    args = ap.parse_args(argv)

    with open(args.otbm, "rb") as f:
        buf = f.read()
    root = read_tree(buf)
    with open(args.tileset, encoding="utf-8") as f:
        tileset = json.load(f)
    res = convert(root, tileset, args)
    if res is None:
        return 0
    out, unmapped, seen = res
    dest = args.out or (os.path.splitext(args.otbm)[0] + ".json")
    with open(dest, "w", encoding="utf-8") as f:
        json.dump(out, f, separators=(",", ":"))
    b = out["bounds"]
    print("escrito %s: %d tiles, %d enlaces, %dx%d casillas, pisos Z %d..%d" % (
        dest, len(out["tiles"]), len(out["links"]), b["maxX"] - b["minX"] + 1, b["maxY"] - b["minY"] + 1,
        b["minZ"], b["maxZ"]))
    if len(out["tiles"]) > 400000:
        print("aviso: mas de 400k tiles; conviene recortar con --bbox para movil")
    if unmapped:
        print("ids sin mapear (se descartaron), mas frecuentes primero:")
        for sid, c in unmapped.most_common(30):
            print("  %5d: %d" % (sid, c))
        if len(unmapped) > 30:
            print("  ... y %d ids mas" % (len(unmapped) - 30))
    return 0


if __name__ == "__main__":
    sys.exit(main())
