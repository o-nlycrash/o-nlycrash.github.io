/* Cuevas y mazmorras: pisos generados por codigo (determinista por entrada y piso).
   Cada piso es un mapa de 128x128 casillas que se sirve como chunks (mismo formato que el mundo),
   colocado en una esquina del mapa sin ciudades; mientras estas dentro, el mundo exterior se descarga.
   API: DUNGEON.make(link,floor,tier,PROPS) -> {chunk(cx,cy), start, exit, down, up, rooms, spawns, boss, ...} */
(function () {
  const N = 128, OX = 32, OY = 32, CH = 32;
  const hs = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } };

  const THEMES = {
    cueva: { floor: 10, decor: ['rock', 'rock_moss', 'bone', 'mushroom_big', 'rock'], wall: 'crag', light: { sky: '#6b6a86', ground: '#2e2824', sun: '#e3b27a', sunI: 1.15, hemiI: 1.05, fog: '#0b0a0e' }, name: 'Cueva' },
    hielo: { floor: 10, decor: ['ice_spike', 'rock_snow', 'bone', 'ice_spike'], wall: 'crag_snow', light: { sky: '#8aa6d0', ground: '#384250', sun: '#cfe0ff', sunI: 1.2, hemiI: 1.15, fog: '#0a1018' }, name: 'Gruta helada' },
    tumba: { floor: 14, decor: ['pillar', 'bone', 'brazier', 'bone', 'candelabra'], wall: 'crag', light: { sky: '#7a6a5a', ground: '#34281c', sun: '#ffc27a', sunI: 1.2, hemiI: 1.0, fog: '#0d0a08' }, name: 'Tumba' },
    fuego: { floor: 10, decor: ['lava_rock', 'obsidian', 'bone', 'lava_rock'], wall: 'crag', light: { sky: '#8a5a48', ground: '#3a1c10', sun: '#ff9a50', sunI: 1.25, hemiI: 1.0, fog: '#140806' }, name: 'Caverna ardiente' }
  };
  const themeOf = link => {
    const n = (link.name || '').toLowerCase(), id = link.id || '';
    if (/hel|hielo|escarcha|glaci/.test(n + id)) return 'hielo';
    if (/tumba|cripta|sepulcro|ruina|templo|pir/.test(n + id)) return 'tumba';
    if (/fuego|lava|volc|ceniza|ardient|forja/.test(n + id)) return 'fuego';
    return 'cueva';
  };
  const floorsOf = (link, tier) => { const h = hs(link.id || link.name || 'x') % 4; return h === 0 || (tier >= 2 && h === 1) ? 2 : 1 };

  const MAXT = (window.RPGD && RPGD.MAXT) || 3;
  function make(link, floor, tier, PROPS) {
    const th = THEMES[themeOf(link)], floors = floorsOf(link, tier);
    const R = rng(hs((link.id || link.name) + ':' + floor));
    const W = new Uint8Array(N * N).fill(1);
    const at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N) ? 1 : W[y * N + x];
    const carve = (cx, cy, r) => { const ri = Math.ceil(r); for (let y = -ri; y <= ri; y++)for (let x = -ri; x <= ri; x++) { if (x * x + y * y > r * r) continue; const px = Math.round(cx) + x, py = Math.round(cy) + y; if (px > 4 && py > 4 && px < N - 5 && py < N - 5) W[py * N + px] = 0 } };
    // salas
    const rooms = [];
    for (let tr = 0; tr < 600 && rooms.length < 15; tr++) {
      const rx = 4 + R() * 5, ry = 4 + R() * 4, cx = 14 + R() * (N - 28), cy = 14 + R() * (N - 28);
      if (rooms.some(o => Math.hypot(o.x - cx, o.y - cy) < o.rx + rx + 6)) continue;
      rooms.push({ x: cx, y: cy, rx, ry });
    }
    for (const o of rooms) {
      const ph = R() * 6.28, a2 = R() * 2 + 2;
      for (let y = -Math.ceil(o.ry) - 2; y <= Math.ceil(o.ry) + 2; y++)for (let x = -Math.ceil(o.rx) - 2; x <= Math.ceil(o.rx) + 2; x++) {
        const ang = Math.atan2(y / o.ry, x / o.rx), wob = 1 + .16 * Math.sin(ang * a2 + ph) + .08 * Math.sin(ang * 5 + ph * 2);
        if ((x / o.rx) ** 2 + (y / o.ry) ** 2 < wob * wob) { const px = Math.round(o.x) + x, py = Math.round(o.y) + y; if (px > 4 && py > 4 && px < N - 5 && py < N - 5) W[py * N + px] = 0 }
      }
    }
    // pasillos (3 de ancho, algo sinuosos): cadena por vecino mas cercano + algunos extra
    const link2 = (a, b) => { let x = a.x, y = a.y, guard = 0; while (Math.hypot(b.x - x, b.y - y) > 1.5 && guard++ < 600) { const dx = b.x - x, dy = b.y - y; let sx = 0, sy = 0; if (R() < .72) { if (Math.abs(dx) > Math.abs(dy)) sx = Math.sign(dx); else sy = Math.sign(dy) } else { if (R() < .5) sx = Math.sign(dx) || (R() < .5 ? 1 : -1); else sy = Math.sign(dy) || (R() < .5 ? 1 : -1) } x += sx; y += sy; carve(x, y, 1.6) } };
    const used = [0], left = rooms.map((_, i) => i).slice(1), order = [];
    while (left.length) { let bi = -1, bd = 1e9, bj = 0; for (const u of used) for (let k = 0; k < left.length; k++) { const d = Math.hypot(rooms[u].x - rooms[left[k]].x, rooms[u].y - rooms[left[k]].y); if (d < bd) { bd = d; bi = u; bj = k } } const nx = left.splice(bj, 1)[0]; used.push(nx); order.push([bi, nx]) }
    for (const [a, b] of order) link2(rooms[a], rooms[b]);
    for (let k = 0; k < 3; k++) { const a = Math.floor(R() * rooms.length), b = Math.floor(R() * rooms.length); if (a !== b) link2(rooms[a], rooms[b]) }
    // suavizar: rellenar rincones sueltos
    for (let it = 0; it < 1; it++) for (let y = 5; y < N - 5; y++)for (let x = 5; x < N - 5; x++) { if (!W[y * N + x]) { const n4 = at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1); if (n4 >= 3) W[y * N + x] = 1 } }
    // casilla libre mas cercana a un punto
    const nearFree = (px, py, ex) => { for (let r = 0; r < 14; r++)for (let dy = -r; dy <= r; dy++)for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const x = Math.round(px) + dx, y = Math.round(py) + dy; if (!at(x, y) && !(ex && ex.some(e => e[0] === x && e[1] === y))) return [x, y] } return [Math.round(px), Math.round(py)] };
    const clear3 = (x, y) => { for (let dy = -1; dy <= 1; dy++)for (let dx = -1; dx <= 1; dx++)if (at(x + dx, y + dy)) return false; return true };
    const nearOpen = (px, py) => { for (let r = 0; r < 14; r++)for (let dy = -r; dy <= r; dy++)for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const x = Math.round(px) + dx, y = Math.round(py) + dy; if (clear3(x, y)) return [x, y] } return nearFree(px, py) };
    // distancias desde la sala de entrada
    const e0 = nearOpen(rooms[0].x, rooms[0].y);
    const dist = new Int16Array(N * N).fill(-1), q = [e0[1] * N + e0[0]]; dist[q[0]] = 0;
    for (let h = 0; h < q.length; h++) { const c = q[h], x = c % N, y = (c / N) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (!at(nx, ny) && dist[ny * N + nx] < 0) { dist[ny * N + nx] = dist[c] + 1; q.push(ny * N + nx) } } }
    // las salas que no se alcanzan se descartan
    const live = rooms.filter(o => { const p = nearFree(o.x, o.y); return dist[p[1] * N + p[0]] >= 0 });
    let far = live[0], fd = -1; for (const o of live) { const p = nearOpen(o.x, o.y); const d = dist[p[1] * N + p[0]]; o.d = d; if (d > fd) { fd = d; far = o } }
    const start = nearOpen(live[0].x, live[0].y);
    const inv = { exit: null, down: null, up: null };
    // marcadores
    const reserved = [];
    const spawnAt = (c) => { const p = nearFree(c[0], c[1] + 2, [c]); return p };
    if (floor === 1) inv.exit = start; else inv.up = start;
    inv.spawn = spawnAt(start);
    if (floor < floors) { const p = nearOpen(far.x, far.y); inv.down = p[0] === start[0] && p[1] === start[1] ? [p[0] + 1, p[1]] : p }
    if (inv.down) inv.spawnDown = nearFree(inv.down[0], inv.down[1] + 2, [inv.down]);
    reserved.push(start); if (inv.down) reserved.push(inv.down);
    // decoracion y muros
    const O = [], blocked = new Set();
    const put = (id, tx, tz, ry, sc) => { const cxk = Math.floor((tx + OX) / CH), cyk = Math.floor((tz + OY) / CH); O.push([cxk, cyk, [id, tx + OX + .5, tz + OY + .5, ry, sc, Math.floor(R() * 10)]]) };
    const putF = (id, x, y, ry, sc) => { const cxk = Math.floor((x + OX) / CH), cyk = Math.floor((y + OY) / CH); O.push([cxk, cyk, [id, x + OX, y + OY, ry, sc, Math.floor(R() * 10)]]) };
    // muros: roca cada 2x2 casillas que toca el suelo cerca
    const wall = PROPS[th.wall] ? th.wall : 'crag';
    for (let by = 2; by < N - 2; by += 2)for (let bx = 2; bx < N - 2; bx += 2) {
      if (!at(bx, by) || !at(bx + 1, by) || !at(bx, by + 1) || !at(bx + 1, by + 1)) continue;
      let touch = false; for (let y = by - 2; y <= by + 3 && !touch; y++)for (let x = bx - 2; x <= bx + 3; x++)if (!at(x, y)) { touch = true; break }
      if (!touch) continue;
      putF(wall, bx + 1, by + 1, Math.floor(R() * 360), 105 + Math.floor(R() * 40));
    }
    // decoracion de sala
    const spaced = [];
    for (const o of live) {
      const nDec = 2 + Math.floor(R() * 3);
      for (let k = 0; k < nDec; k++) {
        const a = R() * 6.28, r = R() * Math.min(o.rx, o.ry) * .8, x = Math.round(o.x + Math.cos(a) * r), y = Math.round(o.y + Math.sin(a) * r);
        if (!clear3(x, y) || reserved.some(p => Math.hypot(p[0] - x, p[1] - y) < 4) || spaced.some(p => Math.hypot(p[0] - x, p[1] - y) < 4)) continue;
        const id = th.decor[Math.floor(R() * th.decor.length)]; if (!PROPS[id]) continue;
        spaced.push([x, y]); putF(id, x + .5, y + .5, Math.floor(R() * 360), 90 + Math.floor(R() * 30));
        if (PROPS[id].solid) blocked.add(x + ',' + y);
      }
    }
    // escaleras y salida (marcas visibles)
    const mark = (p, id) => { if (PROPS[id]) putF(id, p[0] + .5, p[1] + .5, 0, 100) };
    if (inv.down) mark(inv.down, 'hatch'); if (inv.up) mark(inv.up, 'hatch');
    if (inv.exit && PROPS.brazier) { putF('brazier', inv.exit[0] - 1.5, inv.exit[1] + .5, 0, 100); putF('brazier', inv.exit[0] + 2.5, inv.exit[1] + .5, 0, 100); blocked.add((inv.exit[0] - 2) + ',' + inv.exit[1]); blocked.add((inv.exit[0] + 2) + ',' + inv.exit[1]) }
    // monstruos
    const spawns = [];
    const MON = (window.RPGD && RPGD.MON) || {};
    const pick = (t, boss) => { const pool = []; for (const id in MON) { const m = MON[id]; if (!!m.boss !== !!boss && boss !== undefined) continue; if (m.tier === t) pool.push([id, m.w || 1]); else if (!boss && m.tier === t - 1) pool.push([id, (m.w || 1) * .5]) } if (!pool.length) return null; let s = 0; for (const p of pool) s += p[1]; let r = R() * s; for (const p of pool) { r -= p[1]; if (r <= 0) return p[0] } return pool[0][0] };
    const mt = Math.min(MAXT, tier + floor);
    let bossPos = null;
    for (const o of live) {
      if (o === live[0]) continue;
      const isBoss = (o === far && floor === floors);
      const area = Math.PI * o.rx * o.ry, n = isBoss ? 3 : Math.max(1, Math.min(5, Math.floor(area / 60)));
      for (let k = 0; k < n; k++) { const a = R() * 6.28, r = R() * Math.min(o.rx, o.ry) * .7, p = nearFree(o.x + Math.cos(a) * r, o.y + Math.sin(a) * r); const id = pick(mt, false); if (id) spawns.push({ id, x: p[0] + OX + .5, z: p[1] + OY + .5, room: live.indexOf(o) }) }
      if (isBoss) { const t2 = Math.min(MAXT, mt + 1); let id = pick(t2, true) || pick(t2, false) || pick(mt, false); const p = nearOpen(o.x, o.y); if (id) { spawns.push({ id, x: p[0] + OX + .5, z: p[1] + OY + .5, boss: 1, room: live.indexOf(o) }); bossPos = [p[0], p[1]] } }
    }
    // datos de chunk
    const chunks = new Map();
    const tileWall = (x, y) => { if (at(x, y)) return true; return blocked.has(x + ',' + y) };
    const ckey = (cx, cy) => cx + '_' + cy;
    for (let cy = 1; cy <= 4; cy++)for (let cx = 1; cx <= 4; cx++) {
      const g = [], v = [], k = [], ox = cx * CH - OX, oz = cy * CH - OY;
      for (let r = 0; r < 34; r++) { let s = ''; for (let i = 0; i < 34; i++) { const x = ox - 1 + i, y = oz - 1 + r; s += String.fromCharCode(48 + (at(x, y) ? 16 : th.floor)) } g.push(s); v.push('0'.repeat(34)) }
      for (let r = 0; r < 32; r++) { let bits = 0; for (let i = 0; i < 32; i++) if (tileWall(ox + i, oz + r)) bits |= (1 << i); k.push((bits >>> 0).toString(16).padStart(8, '0')) }
      chunks.set(ckey(cx, cy), { cx, cy, z: 0, bi: 0, g, v, k, o: [], b: [], l: [] });
    }
    for (const [cxk, cyk, o] of O) { const c = chunks.get(ckey(cxk, cyk)); if (c) c.o.push(o) }
    return {
      N, OX, OY, W, floor, floors, theme: themeOf(link), th, tier, rooms: live, spawns, bossPos,
      exit: inv.exit, down: inv.down, up: inv.up, spawn: inv.spawn, spawnDown: inv.spawnDown, start,
      has: (cx, cy) => chunks.has(ckey(cx, cy)),
      chunk: (cx, cy) => chunks.get(ckey(cx, cy)),
      free: (x, y) => !at(x - OX, y - OY) && !blocked.has((x - OX) + ',' + (y - OY))
    };
  }
  window.DUNGEON = { make, THEMES, themeOf, floorsOf, N, OX, OY };
})();
