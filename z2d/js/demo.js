/* demo.js - region demo: convierte data/demo/demo.json (mapa semantico de tools/gen_demo.py) en un World normal.
 * Suelo = autotile (js/autotile.js) o suelo explicito 'g:'; objetos con nombres de data/packs/tiles_packs.json. */
(function (G) {
  'use strict';
  var Z = G.Z2D = G.Z2D || {};
  var MM = { agua: '#2f6fb5', arena: '#d9c27a', hierba: '#3f9a3f', lava: '#e85a1a', roca: '#6b6258', nieve: '#f2f6f8', tierra: '#7a5a3a', barro: '#5a4630', piedra: '#8a8a8a' };

  /* Anade las definiciones de pack al tileset (sheet = atlas_packs.png) y devuelve {map, auto}. */
  function build(sem, packs, tileset, sheetUrl) {
    var ts = tileset;
    ts.sheet = sheetUrl; ts.sheetCols = 16; ts.sheetTileSize = 32;
    var tid = {};
    packs.tiles.forEach(function (t) {
      var d = JSON.parse(JSON.stringify(t));
      var terr = /^t_(\w+)_\w+_\d\d$/.exec(d.name);
      if (terr && MM[terr[1]]) d.mm = MM[terr[1]];
      if (d.terr && MM[d.terr]) d.mm = MM[d.terr];
      if (/^t_lava/.test(d.name) && !/_00$/.test(d.name)) d.light = 3;      // la lava ilumina
      if (d.name === 't_lava') d.light = 3;
      d.hidden = undefined; ts.tiles.push(d); tid[d.name] = d.id;
    });
    var auto = packs.autotile, W = sem.w, H = sem.h, tiles = [], byName = {};
    ts.tiles.forEach(function (t) { byName[t.name] = t.id; });
    var minZ = -1, maxZ = 1;
    var floors = { 0: sem.terreno['0'], '-1': sem.terreno['-1'] };
    var grounds = {};      // "x,y,z" -> id de suelo explicito
    var stacks = {};       // "x,y,z" -> ids de objetos
    sem.objetos.forEach(function (o) {
      var n = o[3], g = n.indexOf('g:') === 0; if (g) n = n.slice(2);
      var id = byName[n]; if (id == null) { console.warn('TODO_ASSET sin tile:', n); return; }
      var k = o[0] + ',' + o[1] + ',' + o[2];
      if (g) grounds[k] = id; else (stacks[k] = stacks[k] || []).push(id);
    });
    function terrAt(z) { return function (x, y) { if (x < 0 || y < 0 || x >= W || y >= H) return null; var c = floors[z][y].charAt(x); return Z.Autotile.CHAR[c] || null; }; }
    var tA0 = terrAt(0), tA1 = terrAt(-1);
    var seen = {};
    function add(x, y, z, ids) { tiles.push([x, y, z, ids]); seen[x + ',' + y + ',' + z] = 1; }
    var caveSet = {}; sem.cueva.forEach(function (p) { caveSet[p[0] + ',' + p[1]] = 1; });
    var wallTomb = byName['wall_tomb'];
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var k = x + ',' + y;
      var ids = [], g = grounds[k + ',0'];
      if (g != null) ids.push(g);
      else { var nm = Z.Autotile.resolve(auto, tA0, x, y); if (nm) ids.push(byName[nm]); }
      (stacks[k + ',0'] || []).forEach(function (i) { ids.push(i); });
      if (ids.length) add(x, y, 0, ids);
      // Z -1: cueva (suelo autotile + muro alrededor)
      var ids1 = [];
      if (caveSet[k]) {
        var g1 = grounds[k + ',-1'];
        var n1 = Z.Autotile.resolve(auto, tA1, x, y); if (n1) ids1.push(g1 != null ? g1 : byName[n1]);
        (stacks[k + ',-1'] || []).forEach(function (i) { ids1.push(i); });
      } else {
        var adj = false;
        for (var dy = -1; dy <= 1 && !adj; dy++) for (var dx = -1; dx <= 1; dx++) if (caveSet[(x + dx) + ',' + (y + dy)]) { adj = true; break; }
        if (adj) ids1.push(wallTomb);
      }
      if (ids1.length) add(x, y, -1, ids1);
      var r = stacks[k + ',1'];
      if (r) add(x, y, 1, r);
    }
    var map = { format: 'z2d-map', version: 1, name: sem.name, bounds: { minX: 0, minY: 0, maxX: W - 1, maxY: H - 1, minZ: minZ, maxZ: maxZ },
      spawn: sem.spawn, meta: { floorNames: sem.pisos }, links: sem.enlaces, tiles: tiles };
    return map;
  }
  Z.Demo = { build: build };
})(window);
