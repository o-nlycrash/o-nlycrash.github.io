#!/usr/bin/env python3
"""Autotest del convertidor: arma un .otbm sintetico (con bytes escapados), lo convierte y comprueba."""
import json, os, struct, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import otbm2json as C


def esc(b):
    out = bytearray()
    for x in b:
        if x in (0xFD, 0xFE, 0xFF):
            out.append(0xFD)
        out.append(x)
    return bytes(out)


def node(t, data=b"", children=()):
    return bytes([0xFE, t]) + esc(data) + b"".join(children) + bytes([0xFF])


def item(sid):
    return node(6, struct.pack("<H", sid))


def tile(dx, dy, items, flags=None, house=None, inline=()):
    d = bytes([dx, dy])
    if house is not None:
        d += struct.pack("<I", house)
    if flags is not None:
        d += bytes([3]) + struct.pack("<I", flags)
    for sid in inline:
        d += bytes([9]) + struct.pack("<H", sid)
    return node(14 if house is not None else 5, d, [item(s) for s in items])


def area(x, y, z, tiles):
    return node(4, struct.pack("<HHB", x, y, z), tiles)


def build():
    root_data = struct.pack("<IHHII", 2, 2048, 2048, 3, 1)
    map_data = node(2, bytes([1]) + struct.pack("<H", 3) + b"x\xfd\xfe", [
        area(1000, 2000, 7, [
            tile(1, 1, [4526, 1050]),                                  # suelo + muro
            tile(2, 1, [4526, 0xFDFE]),                               # id con bytes especiales -> escalera
            tile(3, 1, [4527], flags=1, house=77, inline=[]),         # casa + flag
            tile(4, 1, [], inline=[405]),                              # suelo como atributo en linea
            tile(5, 1, [999, 2710]),                                   # id sin mapear + skip
        ]),
        area(1000, 2000, 6, [tile(1, 1, [4528])]),                    # piso de arriba
        area(1000, 2000, 8, [tile(2, 1, [4526])]),                    # subsuelo
        area(5000, 5000, 7, [tile(0, 0, [4526])]),                    # fuera del bbox
    ])
    return b"OTBM" + node(0, root_data, [map_data])


def main():
    with tempfile.TemporaryDirectory() as td:
        otbm = os.path.join(td, "t.otbm")
        with open(otbm, "wb") as f:
            f.write(build())
        mp = os.path.join(td, "map.json")
        json.dump({"default_ground": "sand", "ids": {
            "4526": "sand", "4527-4529": "sand_b", "405": "paving", "1050": "wall_sandstone",
            str(0xFDFE): {"tile": "stairs_up", "link": [0, -1, 1]}, "2710": "skip"}}, open(mp, "w"))
        out = os.path.join(td, "o.json")
        rc = C.main([otbm, "-o", out, "--bbox", "1000,2000,1010,2010", "--mapping", mp, "--spawn", "1001,2001,7"])
        assert rc == 0
        m = json.load(open(out))
        ts = {t["name"]: t["id"] for t in json.load(open(os.path.join(HERE, "..", "data", "tileset.json")))["tiles"]}
        tiles = {tuple(t[:3]): t for t in m["tiles"]}
        assert tiles[(1, 1, 0)][3] == [ts["sand"], ts["wall_sandstone"]], tiles[(1, 1, 0)]
        assert tiles[(2, 1, 0)][3] == [ts["sand"], ts["stairs_up"]]
        assert tiles[(3, 1, 0)][3] == [ts["sand_b"]] and tiles[(3, 1, 0)][4] == 1
        assert tiles[(4, 1, 0)][3] == [ts["paving"]], "item en linea"
        assert tiles[(5, 1, 0)][3] == [ts["sand"]], "default_ground para id sin mapear y skip"
        assert (1, 1, 1) in tiles and tiles[(1, 1, 1)][3] == [ts["sand_b"]], "z=6 -> +1"
        assert (2, 1, -1) in tiles, "z=8 -> -1"
        assert not any(t[0] > 10 for t in m["tiles"]), "bbox"
        assert m["links"] == [{"from": [2, 1, 0], "to": [2, 0, 1]}], m["links"]
        assert m["spawn"] == [1, 1, 0] and m["bounds"]["minZ"] == -1 and m["bounds"]["maxZ"] == 1
        print("OK: convertidor correcto (%d tiles, %d enlace)" % (len(m["tiles"]), len(m["links"])))


if __name__ == "__main__":
    main()
