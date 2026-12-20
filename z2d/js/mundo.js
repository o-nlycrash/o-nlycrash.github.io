/* mundo.js - mundo grande por pisos (data/mundo/): 2560x2048 casillas x 16 pisos, las dimensiones del mapa original.
 * No guarda un objeto por casilla: cada piso es una imagen de 1 byte por casilla (data/mundo/fNN.png, ver tools/gen_mundo.py)
 * y el tile se resuelve al vuelo con la misma interfaz que World (tile, passable, walkable, linkAt, findPath, ...).
 * Byte: bits 0-3 clase de color del minimapa, bit4 caminable, bit5 escalera que baja, bit6 que sube, bit7 agujero. */
(function (G) {
  'use strict';
  var Z = G.Z2D = G.Z2D || {};
  var World = Z.World;
  var PAL = ['#000000', '#3366aa', '#00cc00', '#006600', '#999999', '#666666', '#ffcc99', '#996633', '#ff3300',
             '#ffffff', '#ccffff', '#99ff66', '#993300', '#ffff00', '#ff6600', '#c8c878'];
  var PALRGB = PAL.map(function (h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; });

  function MundoWorld(meta, packs, tileset) {
    this.meta = meta;
    this.map = { spawn: meta.spawn, name: 'mundo' };
    this.name = 'Mundo';
    this.minX = 0; this.minY = 0; this.w = meta.w; this.h = meta.h;
    this.maxZ = meta.z0; this.minZ = meta.z0 - (meta.pisos - 1);     // piso Tibia 7 = Z 0
    this.z0 = meta.z0;
    this.floorNames = { '0': 'Superficie' };
    this.packs = packs;
    this.defs = {}; this.byName = {};
    tileset.tiles.forEach(function (t) { this.defs[t.id] = t; this.byName[t.name] = t; }, this);
    this.floors = {};
    this.links = {};
    (meta.links || []).forEach(function (l) {
      var pk = packs[meta.z0 - l[2]];
      if (pk && (pk[l[1] * meta.w + l[0]] & 0x80)) return;                 // aro amarillo sin escalera pareja: suelo normal, no agujero
      this.links[l[0] + ',' + l[1] + ',' + l[2]] = [l[3], l[4], l[5]];
    }, this);
    this.doorOpen = {};
    this.count = 0;
    this.lazy = true;
    this.pool = {};
    this.mmCache = {};
  }
  MundoWorld.prototype = Object.create(World.prototype);
  MundoWorld.prototype.constructor = MundoWorld;

  // plantilla compartida de tile (no hay estado por casilla): ids de arriba a abajo, el suelo primero
  MundoWorld.prototype.mk = function (names, walk) {
    var key = names.join('|') + (walk ? '+' : '-');
    var t = this.pool[key];
    if (t) return t;
    var defs = [], ids = [], cover = false;
    for (var i = 0; i < names.length; i++) {
      var d = this.byName[names[i]];
      if (!d) continue;
      defs.push(d); ids.push(d.id);
      if (d.kind === 'ground' || d.kind === 'roof') cover = true;
    }
    t = { ids: ids, defs: defs, g: defs.length && defs[0].kind === 'ground' ? defs[0] : null, cover: cover, walk: walk, door: false, light: 0, flags: 0 };
    this.pool[key] = t;
    return t;
  };

  /* estilo de zona por cercania a una ciudad: 1 desierto, 2 nieve, 3 jungla, 4 madera, 5 enano, 6 Yalahar; 0 = piedra normal */
  var STY = { 'Ankrahmun': [1, 150], 'Darashia': [1, 130], 'Svargrond': [2, 140], 'Port Hope': [3, 150], 'Liberty Bay': [3, 120],
              'Venore': [4, 90], "Ab'Dendriel": [4, 90], 'Kazordoon': [5, 70], 'Yalahar': [6, 110] };
  MundoWorld.prototype.styleAt = function (x, y) {
    var mm = this.meta;
    if (mm.bioData) { var kk = mm.bioK || 4; return mm.bioData[((y / kk) | 0) * mm.bioW + ((x / kk) | 0)]; }
    var pts = this.meta.puntos || {}, best = 0, bd = 1e9;
    for (var k in STY) {
      var p = pts[k]; if (!p) continue;
      var d = Math.max(Math.abs(p[0] - x), Math.abs(p[1] - y));
      if (d < STY[k][1] && d < bd) { bd = d; best = STY[k][0]; }
    }
    return best;
  };
  var FLOOR = ['m_adoquin', 'm_adoq_des', 'm_adoq_nieve', 'm_adoquin', 'm_adoquin', 'm_enano_piso', 'm_metal_piso', 'm_madera', 'm_enano_piso'];
  var INNER = ['m_madera', 'm_adoq_des', 'm_adoq_nieve', 'm_madera', 'm_madera', 'm_enano_piso', 'm_metal_piso', 'm_madera', 'm_enano_piso'];
  var WALL = [null, 'm_muro_des', 'm_muro_nieve2', 'm_muro_madera', 'm_muro_madera', 'm_enano_muro', 'm_metal_muro', 'm_muro_madera', 'm_enano_muro'];

  MundoWorld.prototype.tile = function (x, y, z) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h || z > this.maxZ || z < this.minZ) return null;
    var pk = this.packs[this.z0 - z];
    if (!pk) return null;
    var v = pk[y * this.w + x];
    if (!v) return null;
    var h = ((Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z + 9, 83492791)) >>> 0);
    var r = (h % 1000) / 1000, r2 = ((h >>> 10) % 1000) / 1000;
    var wk = (v & 16) !== 0, under = z < 0, M = this.mk.bind(this), sty = this.styleAt(x, y);
    switch (v & 15) {
      case 1: return M(['m_agua'], false);
      case 2: if (!under && sty === 7) return wk ? M(['m_pantano'], true) : M(['m_pantano', 'm_sauce'], false);
        if (!under && sty === 3) return wk ? M(['m_jungla'], true) : M(['m_jungla', 'm_baya'], false);
        if (!under && sty === 1) return wk ? M([r < 0.8 ? 'm_sabana' : 'm_hierba_b'], true) : M(['m_sabana', 'm_baya'], false);
        return wk ? M([r < 0.74 ? 'm_hierba' : 'm_hierba_b'], true) : M(['m_hierba', 'm_baya'], false);
      case 3: if (!under && sty === 7) return M(['m_pantano', 'm_sauce'], false);
        if (!under && sty === 3) return wk ? M(['m_jungla'], true) : M(['m_jungla', r < 0.5 ? 'm_roble' : 'm_palmera'], false);
        if (!under && sty === 1) return wk ? M(['m_sabana'], true) : M(['m_sabana', r < 0.55 ? 'm_palmera' : 'm_cactus'], false);
        if (!under && sty === 2) return wk ? M(['m_nieve'], true) : M(['m_nieve', 'm_pino_nieve'], false);
        return wk ? M(['m_hierba_b'], true) : M(['m_hierba', r < 0.45 ? 'm_roble' : r < 0.8 ? 'm_pino' : 'm_baya'], false);
      case 4:
        if (under) {
          if (sty === 1) return wk ? M(['m_adoq_des'], true) : M(['m_adoq_des', 'm_muro_des'], false);
          if (sty === 8) return wk ? M(['m_cueva_lava'], true) : M(['m_cueva_lava', 'm_roca'], false);
          if (sty === 5 || sty === 6) return wk ? M([FLOOR[sty]], true) : M([FLOOR[sty], WALL[sty]], false);
          if (sty === 2) return wk ? M(['m_cueva_hielo'], true) : M(['m_cueva_hielo', 'm_hielo_muro'], false);
          return wk ? M([r < 0.04 ? 'm_mena' : r < 0.5 ? 'm_cueva' : 'm_cueva_b'], true) : M(['m_cueva', r2 < 0.5 ? 'm_roca' : 'm_estalag'], false);
        }
        return wk ? M([FLOOR[sty]], true) : M([FLOOR[sty], 'm_penasco'], false);
      case 5:
        if (under && sty === 2) return wk ? M(['m_cueva_hielo'], true) : M(['m_cueva_hielo', 'm_hielo_muro'], false);
        if (under && sty === 1) return wk ? M(['m_adoq_des'], true) : M(['m_adoq_des', 'm_muro_des'], false);
        if (under && sty === 8) return wk ? M(['m_cueva_lava'], true) : M(['m_cueva_lava', 'm_roca'], false);
        if (!under && !wk && sty !== 2) return M(['m_roca_mont'], false);
        return wk ? M(['m_cueva'], true) : M(['m_cueva', r < 0.55 ? 'm_roca' : 'm_roca_b'], false);
      case 6: return wk ? M([r < 0.72 ? 'm_arena' : r < 0.94 ? 'm_arena_b' : 'm_arena_c'], true) : M(['m_arena', 'm_penasco'], false);
      case 7: if (!under && sty === 8) return wk ? M(['m_cueva_lava'], true) : M(['m_cueva_lava', 'm_penasco'], false);
        return wk ? M([under && r < 0.03 ? 'm_oro' : 'm_tierra'], true) : M(['m_tierra', 'm_penasco'], false);
      case 8: if (sty) return wk ? M([INNER[sty]], true) : M([INNER[sty], WALL[sty]], false);
        return wk ? M(['m_madera'], true) : M(['m_madera', r < 0.7 ? 'm_muro' : r < 0.85 ? 'm_muro_bloque' : 'm_muro_b'], false);
      case 9: return wk ? M(['m_nieve'], true) : M(['m_nieve', 'm_nieve_roca'], false);
      case 10: return wk ? M(['m_hielo'], true) : M(['m_hielo', 'm_hielo_muro'], false);
      case 11: return wk ? M(['m_hierba_b'], true) : M(['m_hierba_b', 'm_baya'], false);
      case 12: if (sty && sty !== 4) return wk ? M([INNER[sty]], true) : M([INNER[sty], WALL[sty]], false);
        return wk ? M([INNER[sty]], true) : M([INNER[sty], 'm_muro_ladrillo'], false);
      case 13:
        var base = under ? (sty === 2 ? 'm_cueva_hielo' : sty === 5 ? 'm_enano_piso' : sty === 6 ? 'm_metal_piso' : sty === 1 ? 'm_adoq_des' : sty === 8 ? 'm_cueva_lava' : 'm_cueva') : (this.meta.bioData && (sty === 0 || sty === 3 || sty === 4 || sty === 7 || sty === 8) ? 'm_tierra' : FLOOR[sty]);
        if (v & 0x80) return under ? M(['m_cueva'], true) : M([FLOOR[sty]], true);
        if (v & 0x20) return M([base, 'm_escalera_baja'], true);
        if (v & 0x40) return M([base, 'm_escalera_sube'], true);
        return M([base], wk);
      case 14: return M(['m_lava'], false);
      case 15: return M([under ? 'm_cueva' : FLOOR[sty], (v & 0x20) ? 'm_farola' : (v & 0x40) ? 'm_fuente' : r < 0.5 ? 'm_barril' : 'm_caja'], false);
    }
    return null;
  };


  /* clases vecinas (N,S,O,E) y propia de una casilla, para los bordes suaves entre suelos (agua/tierra, arena/pasto, nieve...) */
  var EM = { own: 0, n: [0, 0, 0, 0] };
  MundoWorld.prototype.edgeClasses = function (x, y, z) {
    var pk = this.packs[this.z0 - z]; if (!pk) return null;
    var w = this.w, i = y * w + x, n = EM.n;
    EM.own = pk[i] & 15;
    n[0] = y > 0 ? pk[i - w] & 15 : 0; n[1] = y < this.h - 1 ? pk[i + w] & 15 : 0;
    n[2] = x > 0 ? pk[i - 1] & 15 : 0; n[3] = x < w - 1 ? pk[i + 1] & 15 : 0;
    return EM;
  };

  MundoWorld.prototype.doorList = function () { return []; };

  /* Minimapa: ventana de 64x64 casillas alrededor de (px,py) con la paleta original del minimapa. */
  MundoWorld.prototype.minimapAt = function (mctx, px, py, pz) {
    var pk = this.packs[this.z0 - pz];
    var img = mctx.createImageData(64, 64), d = img.data;
    if (pk) for (var j = 0; j < 64; j++) {
      var y = py - 32 + j;
      if (y < 0 || y >= this.h) continue;
      for (var i = 0; i < 64; i++) {
        var x = px - 32 + i;
        if (x < 0 || x >= this.w) continue;
        var c = pk[y * this.w + x] & 15;
        if (!c) continue;
        var p = PALRGB[c], o = (j * 64 + i) * 4;
        d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
      }
    }
    mctx.putImageData(img, 0, 0);
  };

  /* Mapa completo del piso pz como canvas w x h (1 px por casilla, paleta original del minimapa). Cacheado. */
  MundoWorld.prototype.fullMapCanvas = function (pz) {
    this._fm = this._fm || {};
    if (this._fm[pz]) return this._fm[pz];
    var pk = this.packs[this.z0 - pz], cv = document.createElement('canvas');
    cv.width = this.w; cv.height = this.h;
    var c = cv.getContext('2d'), img = c.createImageData(this.w, this.h), d = img.data;
    if (pk) for (var i = 0; i < pk.length; i++) {
      var k = pk[i] & 15; if (!k) continue;
      var p = PALRGB[k], o = i * 4; d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
    }
    c.putImageData(img, 0, 0);
    return (this._fm[pz] = cv);
  };

  /* Carga meta + los 16 pisos (un PNG de grises por piso -> Uint8Array). progress(n, total) opcional. */
  MundoWorld.loadData = function (metaUrl, progress) {
    return fetch(metaUrl).then(function (r) { if (!r.ok) throw new Error(metaUrl + ' ' + r.status); return r.json(); }).then(function (meta) {
      var base = new URL('.', new URL(metaUrl, location.href)).href, n = meta.pisos, packs = new Array(n), done = 0;
      var imgs = [];
      for (var f = 0; f < n; f++) imgs.push(new Promise(function (res, rej) {
        var im = new Image(), ff = f;
        im.onload = function () { res(im); };
        im.onerror = function () { rej(new Error('piso ' + ff + ' no cargo')); };
        im.src = base + 'f' + (ff < 10 ? '0' : '') + ff + '.png';
      }));
      var cv = document.createElement('canvas'); cv.width = meta.w; cv.height = meta.h;
      var cx = cv.getContext('2d', { willReadFrequently: true });
      var chain = Promise.resolve();
      imgs.forEach(function (p, f) {
        chain = chain.then(function () { return p; }).then(function (im) {
          cx.clearRect(0, 0, meta.w, meta.h); cx.drawImage(im, 0, 0);
          var d = cx.getImageData(0, 0, meta.w, meta.h).data, out = new Uint8Array(meta.w * meta.h);
          for (var i = 0, k = 0; i < out.length; i++, k += 4) out[i] = d[k];
          packs[f] = out;
          if (progress) progress(++done, n);
        });
      });
      return chain.then(function () {
        if (!meta.bio) return { meta: meta, packs: packs };
        return new Promise(function (res) {
          var bi = new Image();
          bi.onload = function () {
            var c2 = document.createElement('canvas'); c2.width = bi.width; c2.height = bi.height;
            var x2 = c2.getContext('2d', { willReadFrequently: true }); x2.drawImage(bi, 0, 0);
            var dd = x2.getImageData(0, 0, bi.width, bi.height).data, o = new Uint8Array(bi.width * bi.height);
            for (var i = 0, k = 0; i < o.length; i++, k += 4) o[i] = dd[k];
            meta.bioData = o; meta.bioW = bi.width; res({ meta: meta, packs: packs });
          };
          bi.onerror = function () { res({ meta: meta, packs: packs }); };
          bi.src = base + meta.bio;
        });
      });
    });
  };

  Z.MundoWorld = MundoWorld;
})(window);
