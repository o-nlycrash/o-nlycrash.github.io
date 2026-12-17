#!/usr/bin/env python3
"""Calcula los muelles (puertos) de cada ciudad y los guarda en data/world.json -> "ports".
Para cada ciudad busca, caminando desde ella (casillas libres), la orilla mas cercana de un lago o mar grande
donde se pueda poner un embarcadero (>=3 casillas de agua en linea). No toca los chunks.
Uso: python3 tools/gen_ports.py   (despues de tools/gen_world.py)"""
import json, math, os, sys
from collections import deque
import numpy as np
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
N = 2048
G = np.zeros((N, N), np.uint8); B = np.ones((N, N), np.uint8)
for cy in range(64):
    for cx in range(64):
        c = json.load(open(f'data/chunks/0/{cx}_{cy}.json'))
        for r in range(32):
            G[cy*32+r, cx*32:cx*32+32] = [ord(ch)-48 for ch in c['g'][r+1][1:33]]
            m = int(c['k'][r], 16)
            B[cy*32+r, cx*32:cx*32+32] = [(m >> i) & 1 for i in range(32)]
WAT = (G == 7)
w = json.load(open('data/world.json'))
towns = [t for t in w['towns'] if not t.get('cave') and not t.get('ruin')]
DIRS = [(1, 0), (-1, 0), (0, 1), (0, -1)]
def pier_dir(x, y):
    best = None
    for dx, dy in DIRS:
        run = 0
        for s in range(1, 9):
            px, py = x+dx*s, y+dy*s
            if not (0 <= px < N and 0 <= py < N): break
            if WAT[py, px]: run += 1
            elif run: break
            elif s > 2: break
        if run >= 4 and (best is None or run > best[0]):
            # el primer tramo (casillas 1..2) no debe estar bloqueado por rocas
            best = (run, dx, dy)
    return best
ports = []
for t in towns:
    sx, sy = int(t['x']), int(t['y']); st = None
    for r in range(12):
        for dy in range(-r, r+1):
            for dx in range(-r, r+1):
                if not B[sy+dy, sx+dx]: st = (sx+dx, sy+dy); break
            if st: break
        if st: break
    if not st: continue
    dist = {st: 0}; q = deque([st]); found = None
    while q and not found:
        x, y = q.popleft(); d = dist[(x, y)]
        if d > 230: break
        if d > 30 and not WAT[y, x] and not B[y, x]:
            pd = pier_dir(x, y)
            if pd:
                # ni cuevas ni ruinas ni otras ciudades encima
                if all(math.hypot(x-o['x'], y-o['y']) > 12 for o in w['towns']):
                    found = (d, x, y, pd[1], pd[2])
        for dx, dy in DIRS:
            nx, ny = x+dx, y+dy
            if 0 <= nx < N and 0 <= ny < N and not B[ny, nx] and (nx, ny) not in dist:
                dist[(nx, ny)] = d+1; q.append((nx, ny))
    if found:
        d, x, y, dx, dy = found
        ports.append({'id': 'muelle_'+t['id'], 'name': 'Muelle de '+t['name'], 'town': t['id'], 'x': x, 'y': y, 'dx': dx, 'dy': dy, 'walk': d})
w['ports'] = ports
json.dump(w, open('data/world.json', 'w'), separators=(',', ':'))
print(len(ports), 'muelles'); [print(p['name'], p['x'], p['y'], (p['dx'], p['dy']), p['walk']) for p in ports]
