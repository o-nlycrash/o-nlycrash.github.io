/* world.js - mapa por capas Z: carga del JSON, consultas, enlaces (escaleras/huecos),
 * puertas, pathfinding y minimapa. Convencion: Z 0 superficie, +Z arriba, -Z subsuelo. */
(function (G) {
  'use strict';
  var GROUND_KINDS = { ground: 1, roof: 1, stairs_up: 1, stairs_down: 1 };
  var COVER_KINDS = { ground: 1, roof: 1 };

  function World(map, tileset) {
    this.map = map;
    this.name = map.name || 'mapa';
    var b = map.bounds;
    this.minX = b.minX; this.minY = b.minY; this.minZ = b.minZ; this.maxZ = b.maxZ;
    this.w = b.maxX - b.minX + 1; this.h = b.maxY - b.minY + 1;
    this.floorNames = (map.meta && map.meta.floorNames) || {};
    this.defs = {};         // id -> def
    this.byName = {};       // name -> def
    tileset.tiles.forEach(function (t) { this.defs[t.id] = t; this.byName[t.name] = t; }, this);
    this.floors = {};       // z -> Array(w*h) de tiles
    for (var z = this.minZ; z <= this.maxZ; z++) this.floors[z] = new Array(this.w * this.h);
    this.links = {};        // "x,y,z" -> [x,y,z]
    this.doorOpen = {};     // "x,y,z" -> true
    this.count = 0;
    var self = this;
    map.tiles.forEach(function (t) { self._addTile(t); });
    (map.links || []).forEach(function (l) { self.links[l.from.join(',')] = l.to; });
    this.mmCache = {};
  }

  World.prototype._addTile = function (t) {
    var x = t[0], y = t[1], z = t[2], ids = t[3];
    var fl = this.floors[z];
    if (!fl) return;
    var ix = x - this.minX, iy = y - this.minY;
    if (ix < 0 || iy < 0 || ix >= this.w || iy >= this.h) return;
    var defs = [], ground = false, cover = false, solid = false, walk = false, door = false, light = 0;
    for (var i = 0; i < ids.length; i++) {
      var d = this.defs[ids[i]];
      if (!d) continue;
      defs.push(d);
      if (GROUND_KINDS[d.kind]) { ground = true; if (d.walk) walk = true; }
      if (COVER_KINDS[d.kind]) cover = true;
      if (d.solid) solid = true;
      if (d.kind === 'door') door = true;
      if (d.light) light = Math.max(light, d.light);
    }
    // el suelo se dibuja primero, luego el resto en el orden guardado
    defs.sort(function (a, b) { return (GROUND_KINDS[b.kind] ? 1 : 0) - (GROUND_KINDS[a.kind] ? 1 : 0); });
    var g = defs.length && GROUND_KINDS[defs[0].kind] ? defs[0] : null;   // suelo base (para bordes)
    fl[iy * this.w + ix] = {
      ids: ids, defs: defs, g: g, cover: cover, walk: walk && !solid, door: door, light: light,
      flags: t[4] || 0
    };
    this.count++;
  };

  World.prototype.inb = function (x, y, z) {
    return z >= this.minZ && z <= this.maxZ && x >= this.minX && y >= this.minY &&
      x < this.minX + this.w && y < this.minY + this.h;
  };
  World.prototype.tile = function (x, y, z) {
    if (!this.inb(x, y, z)) return null;
    return this.floors[z][(y - this.minY) * this.w + (x - this.minX)] || null;
  };
  /* passable = casilla pisable en estatico (las puertas cuentan); walkable = ademas la puerta debe estar
   * abierta ahora mismo. El pathfinding usa passable (las puertas se abren solas al acercarse). */
  World.prototype.passable = function (x, y, z) {
    var t = this.tile(x, y, z);
    return !!(t && t.walk);
  };
  World.prototype.walkable = function (x, y, z) {
    var t = this.tile(x, y, z);
    return !!(t && t.walk && (!t.door || this.doorOpen[x + ',' + y + ',' + z]));
  };
  World.prototype.linkAt = function (x, y, z) { return this.links[x + ',' + y + ',' + z] || null; };
  World.prototype.isDoorOpen = function (x, y, z) { return !!this.doorOpen[x + ',' + y + ',' + z]; };
  World.prototype.setDoor = function (x, y, z, open) {
    var t = this.tile(x, y, z), k = x + ',' + y + ',' + z;
    if (!t || !t.door) return;
    if (open) this.doorOpen[k] = true; else delete this.doorOpen[k];
  };
  World.prototype.openDoor = function (x, y, z) { this.setDoor(x, y, z, true); };
  World.prototype.doorList = function () {            // todas las puertas del mapa
    var out = [];
    for (var z = this.minZ; z <= this.maxZ; z++) {
      var fl = this.floors[z];
      for (var i = 0; i < fl.length; i++) if (fl[i] && fl[i].door) {
        out.push({ x: this.minX + i % this.w, y: this.minY + ((i / this.w) | 0), z: z, t: 0 });
      }
    }
    return out;
  };
  World.prototype.floorName = function (z) {
    return this.floorNames[String(z)] || (z === 0 ? 'Superficie' : z > 0 ? 'Piso ' + z : 'Subsuelo ' + z);
  };

  /* Pisos superiores visibles: busca, sobre el jugador, el primer tile con suelo/techo
   * (regla clasica: el tile del piso de arriba se dibuja desplazado (-1,-1) por piso,
   * asi que el que "cubre" al jugador esta en (x+dz, y+dz, z+dz)). */
  World.prototype.topVisible = function (px, py, pz) {
    for (var dz = 1; pz + dz <= this.maxZ; dz++) {
      var t = this.tile(px + dz, py + dz, pz + dz);
      if (t && t.cover) return pz + dz - 1;
    }
    return this.maxZ;
  };

  /* Casilla caminable mas cercana en el piso z (para el cambio de piso de depuracion). */
  World.prototype.nearestWalkable = function (x, y, z, maxR) {
    for (var r = 0; r <= maxR; r++) {
      for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        var t = this.tile(x + dx, y + dy, z);
        if (t && t.walk && !this.linkAt(x + dx, y + dy, z)) return [x + dx, y + dy, z];
      }
    }
    return null;
  };

  /* A* de 8 direcciones en un solo piso. Las casillas con enlace solo valen como destino. */
  World.prototype.findPath = function (x0, y0, x1, y1, z, maxNodes) {
    maxNodes = maxNodes || 6000;
    var self = this;
    if (x0 === x1 && y0 === y1) return [];
    var goalT = this.tile(x1, y1, z);
    if (!goalT || !goalT.walk) return null;
    function key(x, y) { return x + ',' + y; }
    function hh(x, y) { var dx = Math.abs(x - x1), dy = Math.abs(y - y1); return Math.max(dx, dy) + 0.41 * Math.min(dx, dy); }
    var open = [{ x: x0, y: y0, g: 0, f: hh(x0, y0), p: null }];
    var best = {}; best[key(x0, y0)] = 0;
    var closed = {};
    var n = 0;
    while (open.length && n++ < maxNodes) {
      var bi = 0;
      for (var i = 1; i < open.length; i++) if (open[i].f < open[bi].f) bi = i;
      var cur = open.splice(bi, 1)[0];
      var ck = key(cur.x, cur.y);
      if (closed[ck]) continue;
      closed[ck] = true;
      if (cur.x === x1 && cur.y === y1) {
        var path = [];
        for (var c = cur; c.p; c = c.p) path.push([c.x, c.y]);
        return path.reverse();
      }
      if (this.linkAt(cur.x, cur.y, z) && !(cur.x === x0 && cur.y === y0)) continue;
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        var nx = cur.x + dx, ny = cur.y + dy;
        if (!self.passable(nx, ny, z)) continue;
        if (dx && dy && (!self.passable(cur.x + dx, cur.y, z) || !self.passable(cur.x, cur.y + dy, z))) continue;
        var g = cur.g + (dx && dy ? 1.41 : 1);
        var nk = key(nx, ny);
        if (best[nk] !== undefined && best[nk] <= g) continue;
        best[nk] = g;
        open.push({ x: nx, y: ny, g: g, f: g + hh(nx, ny), p: cur });
      }
    }
    return null;
  };

  /* Imagen de minimapa de un piso: 1 px por casilla. */
  World.prototype.minimapFloor = function (z) {
    if (this.mmCache[z]) return this.mmCache[z];
    var cv = document.createElement('canvas');
    cv.width = this.w; cv.height = this.h;
    var c = cv.getContext('2d');
    var fl = this.floors[z];
    for (var i = 0; i < fl.length; i++) {
      var t = fl[i];
      if (!t) continue;
      var col = null;
      for (var k = 0; k < t.defs.length; k++) if (t.defs[k].mm) col = t.defs[k].mm;
      if (!col) continue;
      c.fillStyle = col;
      c.fillRect(i % this.w, (i / this.w) | 0, 1, 1);
    }
    this.mmCache[z] = cv;
    return cv;
  };

  World.load = function (mapUrl, tilesetUrl) {
    return Promise.all([
      fetch(tilesetUrl).then(function (r) { if (!r.ok) throw new Error(tilesetUrl + ' ' + r.status); return r.json(); }),
      fetch(mapUrl).then(function (r) { if (!r.ok) throw new Error(mapUrl + ' ' + r.status); return r.json(); })
    ]).then(function (a) { return { tileset: a[0], world: new World(a[1], a[0]) }; });
  };

  G.Z2D = G.Z2D || {};
  G.Z2D.World = World;
})(window);
