/* main.js - bucle, entrada (teclado, D-pad, tap-to-walk), render por capas Z, minimapa y debug.
 * Proyeccion clasica: cada piso de arriba se dibuja desplazado (-1,-1) casillas por nivel, asi se
 * ve la fachada (sur/este) de lo que esta abajo y el techo "vuela" hacia el noroeste. */
(function (G) {
  'use strict';
  var Z = G.Z2D, TS = 32;
  var q = new URLSearchParams(location.search);
  var REGIONS_URL = 'data/regions/index.json';   // regiones: mapa, bioma, puntos de salto y criaturas (opcional; sin el, Ankrahmun como siempre)
  var REGION_REQ = q.get('region');
  var MAP_URL = q.get('map') || 'data/arenal_sector.json';
  var TILESET_URL = (q.get('tileset') && q.get('tileset') !== 'biomas') ? q.get('tileset') : 'data/tileset.json';
  var BIOMES_URL = new URL('data/biomas.json', location.href).href;
  var BIOME_REQ = q.get('bioma') || (q.get('tileset') === 'biomas' ? 'biomas' : null);   // ?bioma=bosque | ?tileset=biomas

  // ---- configuracion rapida ----
  var CFG = {
    stepMs: 190,            // ms por casilla (la diagonal tarda x1.4)
    fadeMs: 220,            // desvanecer pisos de arriba al entrar a un edificio
    minTilesW: 15,          // casillas minimas visibles a lo ancho / alto (define el zoom entero)
    minTilesH: 9,
    ambientDark: 0.88,      // oscuridad del subsuelo (0..1)
    playerLight: 5.2,       // radio de luz del jugador en subsuelo (casillas)
    clampCamera: true,      // la camara no sale del mapa (sin franjas negras si el mapa es mas grande que la vista)
    keys: {                 // cambia aqui las teclas
      floorUp: ['PageUp'],
      floorDown: ['PageDown'],
      debug: ['F3', 'Backquote'],
      roofs: ['KeyT']
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d');
  var mmc = $('mmc'), mmx = mmc.getContext('2d');
  var lc = document.createElement('canvas'), lx = lc.getContext('2d');

  var W = null, atlas = null;
  var view = { k: 1, w: 0, h: 0, ox: 0, oy: 0 };
  var P = { x: 0, y: 0, z: 0, fromX: 0, fromY: 0, t: 0, dur: 1, moving: false, dir: 2, f8: 0, wp: 0 };
  // personaje 2.5D: sprites renderizados desde modelo 3D (8 direcciones). Filas (de arriba abajo): S,SE,E,NE,N,NW,W,SW
  var HERO = { fs: 64, imgs: {}, ok: false, frames: { idle: 16, walk: 16 }, sx: -16, sy: -26 };
  var F8 = { '0,1': 0, '1,1': 1, '1,0': 2, '1,-1': 3, '0,-1': 4, '-1,-1': 5, '-1,0': 6, '-1,1': 7 };   // filas reales del atlas: S,SE,E,NE,N,NW,W,SW
  function loadHero() {
    var names = ['idle', 'walk'], left = names.length;
    names.forEach(function (n) {
      var im = new Image();
      im.onload = function () { HERO.imgs[n] = im; if (--left === 0) HERO.ok = true; };
      im.onerror = function () { /* sin sprites: queda el dibujo por codigo */ };
      im.src = 'data/chars/caballero_' + n + '.png?v=20261220b';
    });
    var fl = new Image();                                       // version Flow (4 direcciones, 4 pasos): filas S,W,E,N
    fl.onload = function () { HERO.flow = fl; };
    fl.onerror = function () { HERO.flowFail = true; };
    fl.src = 'data/chars/caballero_flow8.png?v=20261220e';
  }
  var FLOWROW8 = { '0,1': 0, '-1,1': 1, '-1,0': 2, '-1,-1': 3, '0,-1': 4, '1,-1': 5, '1,0': 6, '1,1': 7 };   // filas: S,SW,W,NW,N,NE,E,SE                                   // P.dir (0 N,1 E,2 S,3 W) -> fila

  var path = [], target = null;
  var keysDown = {}, dpad = { dx: 0, dy: 0 };
  var floorA = {};              // alfa animado por piso (pisos de arriba)
  var roofMode = 0;             // 0 auto, 1 ocultar, 2 mostrar
  var ROOF_NAMES = ['AUTO', 'OCULTAR', 'MOSTRAR'];
  var fadeBlack = 0;
  var stats = { fps: 0, frames: 0, acc: 0, tiles: 0, calls: 0, zLow: 0, zTop: 0 };
  var clock = 0, toastT = 0;
  var tilesetRef = null;
  var HK = null;                // ganchos de game.js (criaturas, combate, puertas)

  // ------------------------------------------------------------------ utilidades UI
  function toast(msg) {
    var el = $('toast'); el.textContent = msg; el.classList.add('on'); toastT = 2.2;
  }

  function resize() {
    var dpr = G.devicePixelRatio || 1;
    var vv = G.visualViewport;
    var cw = Math.round(vv ? vv.width : G.innerWidth), ch = Math.round(vv ? vv.height : G.innerHeight);
    cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
    cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
    var k = 1;
    for (var i = 1; i <= 12; i++) {
      if (cv.width / (TS * i) >= CFG.minTilesW && cv.height / (TS * i) >= CFG.minTilesH) k = i;
    }
    view.k = k; view.w = cv.width / k; view.h = cv.height / k;
    lc.width = Math.ceil(view.w); lc.height = Math.ceil(view.h);
  }

  // ------------------------------------------------------------------ jugador / movimiento
  function setDir(dx, dy) {
    var k = F8[(dx > 0 ? 1 : dx < 0 ? -1 : 0) + ',' + (dy > 0 ? 1 : dy < 0 ? -1 : 0)];
    if (k !== undefined) { P.f8 = k; P.fk = (dx > 0 ? 1 : dx < 0 ? -1 : 0) + ',' + (dy > 0 ? 1 : dy < 0 ? -1 : 0); }
    if (Math.abs(dy) >= Math.abs(dx) && dy) P.dir = dy < 0 ? 0 : 2; else if (dx) P.dir = dx > 0 ? 1 : 3;
  }

  function tryStep(dx, dy) {
    if (P.moving) return false;
    var nx = P.x + dx, ny = P.y + dy;
    setDir(dx, dy);
    if (!W.walkable(nx, ny, P.z)) return false;                // una puerta cerrada bloquea (se abre sola al estar a 1 casilla)
    // diagonal libre aunque los lados esten bloqueados (se puede pasar entre dos obstaculos en diagonal)
    if (HK && HK.blocked(nx, ny, P.z)) return false;          // criatura en la casilla
    P.fromX = P.x; P.fromY = P.y; P.x = nx; P.y = ny;
    P.t = 0; P.dur = CFG.stepMs * (dx && dy ? 1.4 : 1); P.moving = true;
    return true;
  }

  function teleport(x, y, z, withFade) {
    if (!W.walkable(x, y, z) && !W.passable(x, y, z)) {         // destino no pisable: casilla libre mas cercana
      var nw = W.nearestWalkable(x, y, z, 6);
      if (nw) { x = nw[0]; y = nw[1]; }
    }
    P.x = x; P.y = y; P.z = z; P.fromX = x; P.fromY = y; P.moving = false; P.t = 0;
    path = []; target = null;
    if (withFade) fadeBlack = 1;
    if (HK) HK.onTeleport();
  }

  function arrive() {
    var l = W.linkAt(P.x, P.y, P.z);
    if (l) teleport(l[0], l[1], l[2], true);
  }

  function hasInput() { var d = inputDir(); return !!(d[0] || d[1]); }
  function walkPath(p, goal) { if (p && p.length) { path = p; target = goal || p[p.length - 1]; } }
  var core = { P: P, view: view, ctx: ctx, W: null, atlas: null, tileset: null, biome: null, toast: toast, teleport: teleport, hasInput: hasInput, walkPath: walkPath };

  function inputDir() {
    var dx = dpad.dx, dy = dpad.dy;
    if (keysDown.ArrowLeft || keysDown.KeyA) dx = -1; if (keysDown.ArrowRight || keysDown.KeyD) dx = 1;
    if (keysDown.ArrowUp || keysDown.KeyW) dy = -1; if (keysDown.ArrowDown || keysDown.KeyS) dy = 1;
    return [dx, dy];
  }

  function pickNextStep() {
    if (P.moving) return;
    var d = inputDir();
    if (d[0] || d[1]) {
      path = []; target = null;
      if (!tryStep(d[0], d[1])) {                // pegado a una pared: intenta deslizar en un eje
        if (d[0] && d[1]) { if (!tryStep(d[0], 0)) tryStep(0, d[1]); }
      }
      return;
    }
    if (path.length) {
      var n = path[0], ddx = n[0] - P.x, ddy = n[1] - P.y;
      if (Math.abs(ddx) > 1 || Math.abs(ddy) > 1) { path = []; target = null; return; }
      if (tryStep(ddx, ddy)) path.shift(); else { path = []; target = null; }
    } else target = null;
  }

  function changeFloorDebug(dir) {
    var nz = P.z + dir;
    if (nz < W.minZ || nz > W.maxZ) { toast('No hay mas pisos ' + (dir > 0 ? 'arriba' : 'abajo')); return; }
    var p = W.nearestWalkable(P.x, P.y, nz, 6);
    if (!p) { toast('Sin suelo cerca en Z ' + nz); return; }
    teleport(p[0], p[1], p[2], true);
    toast('Z ' + nz + ' - ' + W.floorName(nz) + ' (cambio de depuracion)');
  }

  // ------------------------------------------------------------------ render
  var GROUND_K = { ground: 1, roof: 1, stairs_up: 1, stairs_down: 1 };
  // pase 0 = suelo (ground/roof/escaleras); pase 1 = lo que se levanta del suelo (muros, puertas, items)
  function drawTile(t, x, y, z, sx, sy, pass) {
    var defs = t.defs;
    for (var i = 0; i < defs.length; i++) {
      var d = defs[i];
      if ((GROUND_K[d.kind] ? 0 : 1) !== pass) continue;
      if (d.toggle && (d.name === 'door_closed' || d.kind === 'door') && W.isDoorOpen(x, y, z)) d = W.byName[d.toggle];
      var s = atlas.slot[d.id];
      if (!s) continue;
      ctx.drawImage(atlas.canvas, s.sx, s.sy, TS, TS, sx, sy, TS, TS);
      stats.calls++;
    }
  }

  // bordes: linea de 1 px en el lado de un suelo con 'edge' que linda con otro suelo distinto
  // bordes suaves por clase de suelo: [prioridad, color]. El de mayor prioridad invade al vecino de menor.
  var SOFT = { 2: [3, '58,138,42'], 3: [3, '58,138,42'], 11: [3, '110,190,80'], 7: [2, '138,106,58'], 6: [4, '224,195,138'], 9: [6, '232,240,244'], 10: [5, '191,227,240'] };
  function drawSoft(z, x, y, sx, sy) {
    if (z < 0 || !W.edgeClasses) return;
    var e = W.edgeClasses(x, y, z); if (!e) return;
    var o = e.own, n = e.n, k, c, pr, nb, g, a;
    if (o === 1) {                                              // agua: espuma donde toca tierra
      for (k = 0; k < 4; k++) {
        c = n[k]; if (c === 1 || !SOFT[c]) continue;
        ctx.fillStyle = 'rgba(225,242,255,0.85)';
        if (k === 0) ctx.fillRect(sx, sy, TS, 2); else if (k === 1) ctx.fillRect(sx, sy + TS - 2, TS, 2);
        else if (k === 2) ctx.fillRect(sx, sy, 2, TS); else ctx.fillRect(sx + TS - 2, sy, 2, TS);
        ctx.fillStyle = 'rgba(225,242,255,0.35)';
        if (k === 0) ctx.fillRect(sx, sy + 2, TS, 2); else if (k === 1) ctx.fillRect(sx, sy + TS - 4, TS, 2);
        else if (k === 2) ctx.fillRect(sx + 2, sy, 2, TS); else ctx.fillRect(sx + TS - 4, sy, 2, TS);
      }
      return;
    }
    pr = SOFT[o]; if (!pr) return;
    for (k = 0; k < 4; k++) {
      c = n[k]; nb = SOFT[c];
      if (!nb || c === o || nb[0] <= pr[0] || nb[1] === pr[1]) continue;
      for (a = 0; a < 5; a++) {
        ctx.fillStyle = 'rgba(' + nb[1] + ',' + (0.5 - a * 0.1).toFixed(2) + ')';
        if (k === 0) ctx.fillRect(sx, sy + a, TS, 1); else if (k === 1) ctx.fillRect(sx, sy + TS - 1 - a, TS, 1);
        else if (k === 2) ctx.fillRect(sx + a, sy, 1, TS); else ctx.fillRect(sx + TS - 1 - a, sy, 1, TS);
      }
    }
  }
  function drawEdges(t, z, x, y, sx, sy) {
    if (t.g && W.edgeClasses) drawSoft(z, x, y, sx, sy);
    var g = t.g;
    if (!g || !g.edge) return;
    var nb = [W.tile(x, y - 1, z), W.tile(x, y + 1, z), W.tile(x - 1, y, z), W.tile(x + 1, y, z)];
    ctx.fillStyle = g.edge;
    if (!nb[0] || !nb[0].g || nb[0].g.id !== g.id) ctx.fillRect(sx, sy, TS, 1);
    if (!nb[1] || !nb[1].g || nb[1].g.id !== g.id) ctx.fillRect(sx, sy + TS - 1, TS, 1);
    if (!nb[2] || !nb[2].g || nb[2].g.id !== g.id) ctx.fillRect(sx, sy, 1, TS);
    if (!nb[3] || !nb[3].g || nb[3].g.id !== g.id) ctx.fillRect(sx + TS - 1, sy, 1, TS);
  }

  var SKIN = '#e9b98a', HAIR = '#5a3a1e', TUNIC = '#2e8b8b', TUNIC_D = '#226b6b', BOOT = '#4a3220';
  function R(c, x, y, w, h) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
  function drawHero(sx, sy) {
    var moving = P.moving, an = moving ? 'walk' : 'idle', n = HERO.frames[an], fr;
    if (moving) fr = Math.floor(P.wp * n / 0.38) % n; else fr = Math.floor(clock * 8) % n;
    var fs = HERO.fs;
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(sx + 9, sy + 25, 14, 4);
    if (HERO.flow) {
      var ff = moving ? Math.floor(P.wp / 0.38 * 4) % 4 : 1;   // columnas: paso A, parado, paso B, parado
      var fr8 = FLOWROW8[P.fk || '0,1'];
      ctx.drawImage(HERO.flow, ff * 128, fr8 * 128, 128, 128, sx - 16, sy - 34, 64, 64);
      return;
    }
    ctx.drawImage(HERO.imgs[an], fr * fs, P.f8 * fs, fs, fs, sx + HERO.sx, sy + HERO.sy, fs, fs);
  }
  function drawPlayer(sx, sy) {
    if (!HERO.flow && !HERO.flowFail) return;                 // espera al sprite nuevo: no mostrar el caballero viejo un instante
    if (HERO.ok || HERO.flow) { drawHero(sx, sy); return; }
    var ph = P.moving ? ((P.t / P.dur * 2) | 0) % 2 : -1;     // fase de paso
    var bob = P.moving && ((P.t / P.dur * 4) | 0) % 2 ? 1 : 0;
    R('rgba(0,0,0,0.28)', sx + 9, sy + 25, 14, 4);
    var lo = ph === 0 ? 1 : 0, ro = ph === 1 ? 1 : 0;
    R(BOOT, sx + 11, sy + 21 - lo + 3, 4, 4 - 0); R(BOOT, sx + 17, sy + 21 - ro + 3, 4, 4);
    R(TUNIC_D, sx + 11, sy + 17, 4, 5 - lo); R(TUNIC_D, sx + 17, sy + 17, 4, 5 - ro);
    var by = sy + 10 + bob;
    R(TUNIC, sx + 9, by, 14, 9); R('#5a3d22', sx + 9, by + 7, 14, 2);
    var armL = P.dir === 3 ? 1 : 0, armR = P.dir === 1 ? 1 : 0;
    R(TUNIC, sx + 7 + armL * 2, by + 1, 3, 7); R(TUNIC, sx + 22 - armR * 2, by + 1, 3, 7);
    R(SKIN, sx + 7 + armL * 2, by + 8, 3, 2); R(SKIN, sx + 22 - armR * 2, by + 8, 3, 2);
    var hy = sy + 2 + bob;
    R(SKIN, sx + 11, hy, 10, 9);
    if (P.dir === 2) {                                   // sur: de frente
      R(HAIR, sx + 10, hy - 1, 12, 3); R(HAIR, sx + 10, hy, 1, 4); R(HAIR, sx + 21, hy, 1, 4);
      R('#222', sx + 13, hy + 4, 2, 2); R('#222', sx + 17, hy + 4, 2, 2);
    } else if (P.dir === 0) {                            // norte: de espaldas
      R(HAIR, sx + 10, hy - 1, 12, 10);
    } else if (P.dir === 1) {                            // este
      R(HAIR, sx + 10, hy - 1, 12, 3); R(HAIR, sx + 10, hy, 4, 7); R('#222', sx + 18, hy + 4, 2, 2);
    } else {                                             // oeste
      R(HAIR, sx + 10, hy - 1, 12, 3); R(HAIR, sx + 18, hy, 4, 7); R('#222', sx + 12, hy + 4, 2, 2);
    }
  }

  var lights = [];
  /* Orden de dibujado de cada piso:
   *   1) suelo de todas las casillas (+ bordes entre suelos distintos)
   *   2) muros, puertas e items por filas de arriba a abajo; el personaje entra justo despues de
   *      su fila, asi lo que esta al sur (muros del frente, arboles) lo tapa y lo del norte queda detras
   *   3) los pisos de arriba (techos, plantas altas) se dibujan despues, desplazados y con fundido */
  function drawFloor(z) {
    if (z > W.maxZ || z < W.minZ) return;
    var a = z > P.z ? (floorA[z] === undefined ? 1 : floorA[z]) : 1;
    if (a <= 0.01) return;
    var off = (z - P.z) * TS;
    var minX = Math.max(W.minX, Math.floor((-view.ox + off) / TS));
    var maxX = Math.min(W.minX + W.w - 1, Math.floor((view.w - view.ox + off) / TS));
    var minY = Math.max(W.minY, Math.floor((-view.oy + off) / TS));
    var maxY = Math.min(W.minY + W.h - 1, Math.floor((view.h - view.oy + off) / TS));
    ctx.globalAlpha = a;
    var x, y, t, sx, sy;
    for (y = minY; y <= maxY; y++) {                       // pase 1: suelo
      sy = y * TS + view.oy - off;
      for (x = minX; x <= maxX; x++) {
        t = W.tile(x, y, z);
        if (!t) continue;
        sx = x * TS + view.ox - off;
        drawTile(t, x, y, z, sx, sy, 0);
        drawEdges(t, z, x, y, sx, sy);
        stats.tiles++;
        if (t.light && z === P.z) lights.push([sx + 16, sy + 16, t.light * TS, x]);
      }
    }
    var prow = P.moving ? Math.max(P.fromY, P.y) : P.y;
    var drewP = z !== P.z;
    for (y = minY; y <= maxY; y++) {                       // pase 2: elevado + personaje
      sy = y * TS + view.oy - off;
      for (x = minX; x <= maxX; x++) {
        t = W.tile(x, y, z);
        if (!t) continue;
        drawTile(t, x, y, z, x * TS + view.ox - off, sy, 1);
      }
      if (HK) HK.drawRow(z, y, off);
      if (!drewP && y === prow) { drawPlayerAtView(); drewP = true; }
    }
    if (!drewP) drawPlayerAtView();
    ctx.globalAlpha = 1;
  }

  function drawPlayerAtView() {
    var f = P.moving ? Math.min(1, P.t / P.dur) : 1;
    var vx = P.moving ? P.fromX + (P.x - P.fromX) * f : P.x;
    var vy = P.moving ? P.fromY + (P.y - P.fromY) * f : P.y;
    var psx = Math.round(vx * TS + view.ox), psy = Math.round(vy * TS + view.oy);
    drawPlayer(psx, psy);
    if (HK) HK.drawPlayerFx(psx, psy);
  }

  function drawDarkness() {
    var amb = P.z < 0 ? CFG.ambientDark : 0;
    if (amb <= 0.001) return;
    lx.globalCompositeOperation = 'source-over';
    lx.clearRect(0, 0, lc.width, lc.height);
    lx.fillStyle = 'rgba(5,4,10,' + amb + ')';
    lx.fillRect(0, 0, lc.width, lc.height);
    lx.globalCompositeOperation = 'destination-out';
    function glow(cx, cy, r) {
      for (var i = 0; i < 6; i++) {
        lx.fillStyle = 'rgba(0,0,0,0.3)';
        lx.beginPath(); lx.arc(cx, cy, r * (1 - i * 0.15), 0, 6.2832); lx.fill();
      }
    }
    var f = P.moving ? Math.min(1, P.t / P.dur) : 1;
    var vx = P.moving ? P.fromX + (P.x - P.fromX) * f : P.x;
    var vy = P.moving ? P.fromY + (P.y - P.fromY) * f : P.y;
    glow(Math.round(vx * TS + view.ox) + 16, Math.round(vy * TS + view.oy) + 16, CFG.playerLight * TS);
    for (var i = 0; i < lights.length; i++) {
      var L = lights[i], fl = 1 + 0.06 * Math.sin(clock * 9 + L[3] * 1.7);
      glow(L[0], L[1], L[2] * fl);
    }
    ctx.drawImage(lc, 0, 0);
  }

  function updateFloors(dt) {
    var top = W.topVisible(P.x, P.y, P.z);
    if (roofMode === 1) top = P.z; else if (roofMode === 2) top = W.maxZ;
    stats.zTop = top;
    stats.zLow = P.z > 0 ? Math.min(0, W.maxZ) : P.z;
    for (var z = P.z + 1; z <= W.maxZ; z++) {
      var cur = floorA[z] === undefined ? 1 : floorA[z];
      var tgt = z <= top ? 1 : 0;
      var step = dt * 1000 / CFG.fadeMs;
      floorA[z] = tgt > cur ? Math.min(tgt, cur + step) : Math.max(tgt, cur - step);
    }
  }

  function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.setTransform(view.k, 0, 0, view.k, 0, 0);
    ctx.imageSmoothingEnabled = false;
    var f = P.moving ? Math.min(1, P.t / P.dur) : 1;
    var vx = P.moving ? P.fromX + (P.x - P.fromX) * f : P.x;
    var vy = P.moving ? P.fromY + (P.y - P.fromY) * f : P.y;
    view.ox = Math.round(view.w / 2 - vx * TS - 16);
    view.oy = Math.round(view.h / 2 - vy * TS - 16);
    if (CFG.clampCamera) {                       // no mostrar mas alla del borde del mapa
      var mw = W.w * TS, mh = W.h * TS;
      if (mw >= view.w) view.ox = Math.round(Math.min(-W.minX * TS, Math.max(view.w - (W.minX * TS + mw), view.ox)));
      if (mh >= view.h) view.oy = Math.round(Math.min(-W.minY * TS, Math.max(view.h - (W.minY * TS + mh), view.oy)));
    }
    stats.tiles = 0; stats.calls = 0; lights.length = 0;
    for (var z = stats.zLow; z <= W.maxZ; z++) {
      if (z > P.z && floorA[z] !== undefined && floorA[z] <= 0.01) continue;
      drawFloor(z);
    }
    if (target && !P.moving || (target && path.length)) {                 // marca del destino
      var tx = target[0] * TS + view.ox, ty = target[1] * TS + view.oy;
      ctx.strokeStyle = 'rgba(255,230,120,' + (0.6 + 0.4 * Math.sin(clock * 8)) + ')';
      ctx.lineWidth = 1; ctx.strokeRect(tx + 2.5, ty + 2.5, TS - 5, TS - 5);
    }
    drawDarkness();
    if (HK) HK.drawOverlay();
    if (fadeBlack > 0.01) { ctx.fillStyle = 'rgba(0,0,0,' + fadeBlack + ')'; ctx.fillRect(0, 0, view.w, view.h); }
  }

  function drawMinimap() {
    mmx.fillStyle = '#000'; mmx.fillRect(0, 0, 64, 64);
    var img = W.minimapAt ? null : W.minimapFloor(P.z);
    if (W.minimapAt) W.minimapAt(mmx, P.x, P.y, P.z);
    var sx0 = P.x - 32 - W.minX, sy0 = P.y - 32 - W.minY, dx0 = 0, dy0 = 0, sw = 64, sh = 64;
    if (sx0 < 0) { dx0 = -sx0; sw += sx0; sx0 = 0; }
    if (sy0 < 0) { dy0 = -sy0; sh += sy0; sy0 = 0; }
    if (sx0 + sw > W.w) sw = W.w - sx0;
    if (sy0 + sh > W.h) sh = W.h - sy0;
    if (img && sw > 0 && sh > 0) mmx.drawImage(img, sx0, sy0, sw, sh, dx0, dy0, sw, sh);
    if (Math.floor(clock * 3) % 2 === 0) { mmx.fillStyle = '#fff'; mmx.fillRect(31, 31, 3, 3); }
    mmx.fillStyle = '#e03030'; mmx.fillRect(32, 32, 1, 1);
  }

  var dbgAcc = 0;
  function updateDebug() {
    $('zlabel').textContent = 'Z ' + P.z + ' \u00B7 ' + W.floorName(P.z);
    if ($('dbgPanel').style.display !== 'block') return;
    var t = W.tile(P.x, P.y, P.z);
    $('dbgTxt').textContent =
      'FPS ' + stats.fps + '  build 20261220j  Mapa ' + W.w + 'x' + W.h + '  Z ' + W.minZ + '..' + W.maxZ + '\n' +
      'X ' + P.x + '  Y ' + P.y + '  Z ' + P.z + '  Piso: ' + W.floorName(P.z) + '\n' +
      'Dibujados: Z ' + stats.zLow + '..' + Math.max(P.z, stats.zTop) + '  Tiles ' + stats.tiles + '  draws ' + stats.calls + '\n' +
      'Zoom x' + view.k + '  vista ' + Math.round(view.w / TS * 10) / 10 + 'x' + Math.round(view.h / TS * 10) / 10 + '  placeholders: ' + (core.placeholders == null ? '?' : core.placeholders) + '\n' +
      'Suelo ids: ' + (t ? t.ids.join(',') : '-') + '\n' +
      'Enlace: ' + (W.linkAt(P.x, P.y, P.z) || '-') + (HK ? '\n' + HK.debugText() : '');
  }

  // ------------------------------------------------------------------ bucle
  var last = 0;
  function frame(ts) {
    var dt = Math.min(0.1, (ts - last) / 1000 || 0.016);
    last = ts; clock += dt;
    if (P.moving) P.wp += dt;
    if (P.moving) {
      P.t += dt * 1000;
      if (P.t >= P.dur) { P.t = P.dur; P.moving = false; arrive(); }
    }
    if (HK) HK.update(dt);                       // puertas, criaturas y combate antes de decidir el paso
    if (!P.moving) pickNextStep();
    if (fadeBlack > 0) fadeBlack = Math.max(0, fadeBlack - dt * 5);
    updateFloors(dt);
    render();
    drawMinimap();
    if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('on'); }
    stats.frames++; stats.acc += dt;
    if (stats.acc >= 0.5) { stats.fps = Math.round(stats.frames / stats.acc); stats.frames = 0; stats.acc = 0; }
    dbgAcc += dt; if (dbgAcc > 0.2) { dbgAcc = 0; updateDebug(); }
    G.requestAnimationFrame(frame);
  }

  // ------------------------------------------------------------------ entrada
  function bindInput() {
    G.addEventListener('keydown', function (e) {
      if (e.code.indexOf('Arrow') === 0 || e.code === 'KeyW' || e.code === 'KeyA' || e.code === 'KeyS' || e.code === 'KeyD') { keysDown[e.code] = true; e.preventDefault(); return; }
      if (e.repeat) return;
      var c = CFG.keys;
      if (c.floorUp.indexOf(e.code) >= 0) changeFloorDebug(1);
      else if (c.floorDown.indexOf(e.code) >= 0) changeFloorDebug(-1);
      else if (c.debug.indexOf(e.code) >= 0) { toggleDebug(); e.preventDefault(); }
      else if (c.roofs.indexOf(e.code) >= 0) cycleRoofs();
    });
    G.addEventListener('keyup', function (e) { if (e.code.indexOf('Arrow') === 0 || e.code === 'KeyW' || e.code === 'KeyA' || e.code === 'KeyS' || e.code === 'KeyD') keysDown[e.code] = false; });
    G.addEventListener('blur', function () { keysDown = {}; dpad.dx = dpad.dy = 0; });

    // tap-to-walk sobre el lienzo
    cv.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      var ax = e.clientX / G.innerWidth * view.w, ay = e.clientY / G.innerHeight * view.h;
      if (HK && HK.tap(ax, ay)) return;                  // toco una criatura: target / acercarse
      var tx = Math.floor((ax - view.ox) / TS), ty = Math.floor((ay - view.oy) / TS);
      if (tx === P.x && ty === P.y) return;
      var p = W.findPath(P.x, P.y, tx, ty, P.z);
      if (!p || !p.length) { toast('No hay camino hasta ahi'); return; }
      path = p; target = [tx, ty];
    });

    // D-pad: 8 direcciones segun donde toques dentro del circulo
    var dp = $('dpad'), knob = $('knob'), dpId = null;
    function dpMove(e) {
      var r = dp.getBoundingClientRect();
      var vx = e.clientX - (r.left + r.width / 2), vy = e.clientY - (r.top + r.height / 2);
      var len = Math.hypot(vx, vy), rad = r.width / 2;
      var dx = 0, dy = 0;
      if (len > rad * 0.22) {
        var ax = vx / len, ay = vy / len;
        dx = ax > 0.38 ? 1 : ax < -0.38 ? -1 : 0;
        dy = ay > 0.38 ? 1 : ay < -0.38 ? -1 : 0;
      }
      dpad.dx = dx; dpad.dy = dy;
      var k = Math.min(len, rad * 0.55) / (len || 1);
      knob.style.transform = 'translate(' + (vx * k) + 'px,' + (vy * k) + 'px)';
    }
    function dpEnd(e) {
      if (dpId !== null && e.pointerId !== dpId) return;
      dpId = null; dpad.dx = dpad.dy = 0; knob.style.transform = 'translate(0,0)';
    }
    dp.addEventListener('pointerdown', function (e) { e.preventDefault(); dpId = e.pointerId; dp.setPointerCapture(e.pointerId); dpMove(e); });
    dp.addEventListener('pointermove', function (e) { if (e.pointerId === dpId) dpMove(e); });
    dp.addEventListener('pointerup', dpEnd); dp.addEventListener('pointercancel', dpEnd);

    function press(id, fn) {
      var el = $(id);
      el.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); fn(); });
    }
    press('fUp', function () { changeFloorDebug(1); });
    press('fDown', function () { changeFloorDebug(-1); });
    press('dbgBtn', toggleDebug);
    press('roofBtn', cycleRoofs);
    press('fsBtn', toggleFullscreen);
    press('mapBtn', openFullMap);
    press('atlasBtn', function () { Z.exportAtlas(atlas); });
    press('slotsBtn', function () { Z.exportSlots(atlas, tilesetRef); });
    press('biomeBtn', nextBiome);
    press('regionBtn', nextRegion);
    press('placeBtn', nextPlace);
    press('placeNext', nextPlace);
    press('placePrev', function () { puntoIdx = (puntoIdx + puntos.length - 2) % puntos.length; nextPlace(); });
    press('surfBtn', function () { var nw = W.nearestWalkable(P.x, P.y, 0, 40); if (nw) teleport(nw[0], nw[1], 0, true); else { var p0 = puntos[puntoIdx] || puntos[0]; if (p0) teleport(p0.x, p0.y, 0, true); } });
    function chFloor(d) { var z = P.z + d; if (z < W.minZ || z > W.maxZ) { toast('No hay mas pisos'); return; } var nw = W.nearestWalkable(P.x, P.y, z, 12); if (nw) teleport(nw[0], nw[1], z, true); else toast('No hay suelo en ese piso aqui'); }
    press('floorUp', function () { chFloor(1); });
    press('floorDown', function () { chFloor(-1); });

    // evitar zoom por doble toque / gestos / scroll elastico en iPhone
    ['gesturestart', 'gesturechange', 'gestureend', 'dblclick'].forEach(function (n) {
      document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false });
    });
    document.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
    document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    G.addEventListener('resize', resize);
    G.addEventListener('orientationchange', function () { setTimeout(resize, 150); });
  }

  function toggleDebug() {
    var p = $('dbgPanel'); p.style.display = p.style.display === 'block' ? 'none' : 'block'; updateDebug();
  }
  function cycleRoofs() {
    roofMode = (roofMode + 1) % 3;
    $('roofBtn').textContent = 'Pisos de arriba: ' + ROOF_NAMES[roofMode];
  }
  function toggleFullscreen() {
    var d = document, el = d.documentElement;
    if (d.fullscreenElement || d.webkitFullscreenElement) {
      (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      return;
    }
    var req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!req) { toast('Este navegador no permite pantalla completa'); return; }
    Promise.resolve(req.call(el)).then(function () {
      if (G.screen.orientation && G.screen.orientation.lock) G.screen.orientation.lock('landscape').catch(function () {});
    }).catch(function () {});
  }

  // ------------------------------------------------------------------ arranque
  function loadSheet(tileset) {
    if (!tileset.sheet) return Promise.resolve(null);
    var url = new URL(tileset.sheet, new URL(TILESET_URL, location.href)).href;   // relativa al tileset
    return new Promise(function (res) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = function () { toast('No se pudo cargar el spritesheet; uso placeholders'); res(null); };
      im.src = url;
    });
  }

  // log de sprites: que tiles y celdas de criaturas salen del PNG y cuales siguen en fallback (dibujo por codigo)
  function logAtlas(tileset, hasSheet) {
    var rp = atlas.report;
    if (!hasSheet && q.get('dbg') !== '1') return;
    var nc = rp.creatures.length * 8, nh = rp.creatures.reduce(function (a, c) { return a + c.hoja + c.espejo; }, 0);
    console.log('[z2d] bioma: ' + (core.biome || 'tibia (base)') + ' | tiles del PNG: ' + rp.sheet.length + '/' + tilesetRef.tiles.length +
      ' | celdas de criatura del PNG: ' + nh + '/' + nc + ' | placeholders: ' + (rp.fallback.length + nc - nh) + ' | region: ' + regionId + ' ' + W.w + 'x' + W.h);
    core.placeholders = rp.fallback.length + nc - nh;
    console.log('[z2d] spritesheet: ' + (hasSheet ? tileset.sheet : 'ninguno (todo por codigo)') +
      ' | tiles: ' + rp.sheet.length + ' del PNG, ' + (hasSheet ? rp.fallback.length : tileset.tiles.length) + ' con placeholder' +
      (rp.fallback.length ? ' -> ' + rp.fallback.join(', ') : ''));
    rp.creatures.forEach(function (c) {
      var miss = Object.keys(c.slots).filter(function (k) { return c.slots[k] === 'codigo'; });
      console.log('[z2d] criatura ' + c.name + ' (fila ' + c.row + '): ' + c.hoja + ' hoja, ' + c.espejo + ' espejo, ' + c.codigo + ' codigo' +
        (miss.length ? ' -> codigo: ' + miss.join(' ') : ''));
    });
    if (hasSheet && (rp.fallback.length || rp.creatures.some(function (c) { return c.codigo; }))) {
      var n = rp.fallback.length + rp.creatures.reduce(function (a, c) { return a + c.codigo; }, 0);
      toast('Spritesheet: ' + n + ' celdas sin sprite usan codigo (ver consola / DBG)');
    }
  }

  // ---- biomas: selector del panel DBG (recarga con ?bioma=<siguiente>, conservando posicion y el resto de parametros)
  var biomeCfg = null;
  function nextBiome() {
    if (!biomeCfg) return;
    var ord = biomeCfg.orden || ['tibia'], cur = core.biome || 'tibia';
    var nx = ord[(ord.indexOf(cur) + 1) % ord.length];
    try { sessionStorage.setItem('z2d.pos', JSON.stringify([P.x, P.y, P.z])); } catch (e) { /* sin almacenamiento */ }
    var u = new URL(location.href);
    u.searchParams.set('bioma', nx); u.searchParams.delete('tileset');
    location.href = u.href;
  }
  function biomeLabel() {
    var b = $('biomeBtn');
    if (!b) return;
    var id = core.biome || 'tibia', n = biomeCfg && biomeCfg.biomas[id] ? biomeCfg.biomas[id].nombre : (id === 'tibia' ? 'Desierto (Ankrahmun)' : id);
    b.textContent = 'Bioma: ' + String(n).split(' (')[0];
  }
  function loadBiomes() {      // data/biomas.json: opcional (sin el, todo sigue como antes)
    return fetch(BIOMES_URL).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(function () { return null; });
  }


  // ---- regiones: data/regions/index.json  { defecto, regiones: { id: { nombre, mapa, bioma, sprites, mm, pisos, puntos, criaturas } } }
  var regionsIdx = null, regionId = 'ankrahmun', regionCfg = null, puntos = [], puntoIdx = 0;
  function loadRegions() {
    return fetch(REGIONS_URL + '?v=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(function () { if (REGION_REQ) setTimeout(function () { toast('No pude cargar data/regions/index.json (uso Ankrahmun)'); }, 600); return null; });
  }
  function pickRegion(idx) {
    regionsIdx = idx;
    if (!idx || !idx.regiones) return;
    var want = String(REGION_REQ || idx.defecto || 'ankrahmun').toLowerCase();
    if (!idx.regiones[want]) { if (REGION_REQ) toast('Region desconocida: ' + REGION_REQ + ' (uso ' + (idx.defecto || 'ankrahmun') + ')'); want = idx.defecto || 'ankrahmun'; }
    regionId = want; regionCfg = idx.regiones[want] || null;
    if (regionCfg && /^(nuevo|eldara)$/i.test(q.get('mapa') || '')) regionCfg = Object.assign({}, regionCfg, { mundo: '../mundo3/mundo.json' });
    else if (regionCfg && /^generado$/i.test(q.get('mapa') || '')) regionCfg = Object.assign({}, regionCfg, { mundo: '../mundo2/mundo.json' });   // mundo propio (data/mundo2)
    if (regionCfg) {
      var base = new URL(REGIONS_URL, location.href);
      if (!q.get('map') && regionCfg.mapa) MAP_URL = new URL(regionCfg.mapa, base).href;
      setPuntos();
    }
  }
  function setPuntos() {
    puntos = Object.keys(regionCfg.puntos || {}).map(function (k) { var v = regionCfg.puntos[k]; return { n: k, x: v[0], y: v[1], z: v[2] }; });
  }
  /* mundo grande: tileset base + celdas extra (data/mundo/tiles.json) + 16 pisos empaquetados */
  function loadMundo() {
    var base = new URL(REGIONS_URL, location.href);
    var metaUrl = new URL(regionCfg.mundo || '../mundo/mundo.json', base).href;
    window.Z2D.FlowTiles = window.Z2D.FlowTiles || {};
    var flowNames = ['agua','hierba','hierba_flores','tierra','adoquin','pantano','cueva','mena','oro','arena','nieve','hielo','lava','madera','baldosa','adoq_des','muro_des','adoq_nieve','muro_nieve','metal_piso','metal_muro','enano_piso','enano_muro','jungla','sabana','cueva_lava','cueva_hielo','muro_ladrillo','muro_madera','muro_bloque','roca_montana','arbol_roble','arbol_pino','arbol_palmera','arbol_nieve','roca_suelta','cactus','arbusto_bayas','cristal_azul','techo_teja','techo_madera','techo_arena','techo_nieve','fuente','barril','caja','farola'];
    var flowLoad = Promise.all(flowNames.map(function (n) { return new Promise(function (res) {
      var im = new Image(); im.onload = function () { window.Z2D.FlowTiles[n] = im; res(); }; im.onerror = function () { res(); };
      im.src = new URL('../tiles_flow/' + n + '.png?v=20261222a', base).href; }); }));
    return Promise.all([flowLoad,
      fetch(TILESET_URL).then(function (r) { if (!r.ok) throw new Error(TILESET_URL + ' ' + r.status); return r.json(); }),
      fetch(new URL('tiles.json?v=20261222a', metaUrl).href).then(function (r) { return r.json(); }),
      Z.MundoWorld.loadData(metaUrl, function (n, t) { $('carga').textContent = 'Cargando el mundo ' + n + '/' + t + '...'; })
    ]).then(function (a) { return { tileset: a[1], world: null, mundo: { extra: a[2].tiles, data: a[3] } }; });
  }
  function buildMundo(r, cfg) {
    var ts = r.tileset;
    if (!cfg || !cfg.biomas || !cfg.biomas.bosque) throw new Error('falta data/biomas.json');
    if (ts.biome !== 'bosque' && !(cfg.biomas[ts.biome])) { Z.applyBiome(ts, cfg, 'bosque', BIOMES_URL); core.biome = 'bosque'; }
    r.mundo.extra.forEach(function (t) { ts.tiles.push(t); });      // celdas extra: siempre de la hoja de biomas
    var m = r.mundo.data.meta;
    r.world = new Z.MundoWorld(m, r.mundo.data.packs, ts);
    regionCfg.puntos = m.puntos; regionCfg.criaturas = m.criaturas; setPuntos();
    return Promise.resolve();
  }
  function loadDemo() {
    var base = new URL(REGIONS_URL, location.href);
    var demoUrl = new URL(regionCfg.demo || '../demo/demo.json', base).href;
    var packsUrl = new URL(regionCfg.packs || '../packs/tiles_packs.json', base).href;
    return Promise.all([
      fetch(TILESET_URL).then(function (r) { if (!r.ok) throw new Error(TILESET_URL + ' ' + r.status); return r.json(); }),
      fetch(demoUrl + '?v=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }),
      fetch(packsUrl + '?v=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); })
    ]).then(function (a) { return { tileset: a[0], world: null, demo: { sem: a[1], packs: a[2], sheet: new URL('../atlas_packs.png', demoUrl).href } }; });
  }
  function buildDemo(r) {
    var map = Z.Demo.build(r.demo.sem, r.demo.packs, r.tileset, r.demo.sheet);
    r.world = new Z.World(map, r.tileset);
    regionCfg.puntos = r.demo.sem.puntos; regionCfg.criaturas = r.demo.sem.criaturas; setPuntos();
  }
  /* ---- Mapa completo (temporal): vista de todo el piso actual; tocar = teletransportarse ---- */
  var fm = { z: 0, open: false, k: 1, ox: 0, oy: 0 };
  function fmDraw() {
    var cv = $('fmCv'), src = W.fullMapCanvas(fm.z);
    var vw = innerWidth, vh = innerHeight - 34;
    fm.k = Math.min(vw / W.w, vh / W.h);
    cv.width = src.width; cv.height = src.height;
    cv.getContext('2d').drawImage(src, 0, 0);
    cv.style.width = Math.round(W.w * fm.k) + 'px'; cv.style.height = Math.round(W.h * fm.k) + 'px';
    fm.ox = Math.round((vw - W.w * fm.k) / 2); fm.oy = 34 + Math.round((vh - W.h * fm.k) / 2);
    cv.style.left = fm.ox + 'px'; cv.style.top = fm.oy + 'px';
    $('fmLbl').textContent = (W.floorName ? W.floorName(fm.z) : 'Z ' + fm.z) + '  (Z ' + fm.z + ')';
    var pins = '';
    puntos.forEach(function (p) {
      if (p.z !== fm.z) return;
      pins += '<div class="fmPin" style="left:' + (fm.ox + (p.x - W.minX) * fm.k) + 'px;top:' + (fm.oy + (p.y - W.minY) * fm.k) + 'px">' + p.n + '</div>';
    });
    $('fmPins').innerHTML = pins;
    var me = $('fmMe');
    me.style.display = P.z === fm.z ? 'block' : 'none';
    me.style.left = (fm.ox + (P.x - W.minX + 0.5) * fm.k) + 'px'; me.style.top = (fm.oy + (P.y - W.minY + 0.5) * fm.k) + 'px';
  }
  function openFullMap() {
    if (!W || !W.fullMapCanvas) { toast('Este mapa no tiene vista completa'); return; }
    fm.open = true; fm.z = P.z; $('fullMap').style.display = 'block'; fmDraw();
  }
  function closeFullMap() { fm.open = false; $('fullMap').style.display = 'none'; }
  function fmFloor(d) { var z = fm.z + d; if (z < W.minZ || z > W.maxZ) return; fm.z = z; fmDraw(); }
  function bindFullMap() {
    $('fmClose').addEventListener('pointerdown', function (e) { e.preventDefault(); closeFullMap(); });
    $('fmPrev').addEventListener('pointerdown', function (e) { e.preventDefault(); fmFloor(-1); });
    $('fmNext').addEventListener('pointerdown', function (e) { e.preventDefault(); fmFloor(1); });
    $('fmCv').addEventListener('pointerdown', function (e) {
      e.preventDefault();
      var r = $('fmCv').getBoundingClientRect();
      var x = Math.floor((e.clientX - r.left) / fm.k) + W.minX, y = Math.floor((e.clientY - r.top) / fm.k) + W.minY;
      var nw = W.nearestWalkable(x, y, fm.z, 12);
      if (!nw) { toast('Ahi no se puede estar (agua/pared); toca otro punto'); return; }
      closeFullMap(); teleport(nw[0], nw[1], fm.z, true);
    });
    addEventListener('keydown', function (e) { if (e.code === 'KeyM' && W) { fm.open ? closeFullMap() : openFullMap(); } else if (e.code === 'Escape' && fm.open) closeFullMap(); });
  }
  function nextRegion() {
    var ids = regionsIdx && regionsIdx.regiones ? Object.keys(regionsIdx.regiones) : [regionId];
    var nx = ids[(ids.indexOf(regionId) + 1) % ids.length];
    var u = new URL(location.href);
    ['bioma', 'tileset', 'map', 'z', 'lugar'].forEach(function (k) { u.searchParams.delete(k); });
    u.searchParams.set('region', nx);
    location.href = u.href;
  }
  function nextPlace() {
    if (!puntos.length) { toast('Esta region no tiene puntos de salto'); return; }
    puntoIdx = (puntoIdx + 1) % puntos.length;
    var p = puntos[puntoIdx];
    teleport(p.x, p.y, p.z, true); placeLabel();
  }
  function placeLabel() {
    var b = $('placeBtn'); if (b) b.textContent = 'Lugar: ' + (puntos.length ? puntos[puntoIdx].n + ' (Z ' + puntos[puntoIdx].z + ')' : '-');
    var r = $('regionBtn'); if (r) r.textContent = 'Region: ' + (regionCfg && regionCfg.nombre || regionId);
  }

  resize();
  bindInput();
  bindFullMap();
  loadRegions().then(function (idx) {
    pickRegion(idx);
    if (!BIOME_REQ && regionCfg && regionCfg.bioma) BIOME_REQ = regionCfg.bioma;     // bioma por defecto de la region
    if (regionCfg && regionCfg.tipo === 'demo' && !q.get('map')) return loadDemo();
    if (regionCfg && regionCfg.tipo === 'mundo' && !q.get('map')) return loadMundo();       // mundo grande por pisos (data/mundo)
    return Z.World.load(MAP_URL, TILESET_URL);
  }).then(function (r) {
    return loadBiomes().then(function (cfg) {
      biomeCfg = cfg;
      if (cfg && BIOME_REQ) {
        var id = Z.resolveBiome(cfg, BIOME_REQ);
        if (id) {
          Z.applyBiome(r.tileset, cfg, id, BIOMES_URL); core.biome = id;
          var pf = cfg.biomas[id].pisos;      // etiquetas de piso por bioma (solo texto; no toca colisiones ni enlaces)
          if (pf && r.world) for (var zk in pf) r.world.floorNames[zk] = pf[zk];
          if (regionCfg && regionCfg.sprites && regionCfg.bioma && Z.resolveBiome(cfg, regionCfg.bioma) === id) {   // celdas propias de la region (siguen saliendo de la hoja)
            r.tileset.tiles.forEach(function (t) {
              var c = regionCfg.sprites[t.name]; if (c) t.sprite = c;
              var m = regionCfg.mm && regionCfg.mm[t.name]; if (m) t.mmFix = m;
            });
          }
        }
        else if (!cfg.biomas[String(BIOME_REQ).toLowerCase()] && (cfg.base || []).indexOf(String(BIOME_REQ).toLowerCase()) < 0 && !(cfg.alias || {})[String(BIOME_REQ).toLowerCase()])
          toast('Bioma desconocido: ' + BIOME_REQ + ' (uso tibia)');
      }
      if (r.demo) { buildDemo(r); return loadSheet(r.tileset); }
      if (r.mundo) return buildMundo(r, cfg).then(function () { return loadSheet(r.tileset); });
      return loadSheet(r.tileset);
    }).then(function (img) {
      W = r.world;
      if (regionCfg && regionCfg.pisos) for (var pk in regionCfg.pisos) W.floorNames[pk] = regionCfg.pisos[pk];
      core.W = W; core.region = regionId; core.regionCfg = regionCfg; tilesetRef = r.tileset; core.tileset = r.tileset; biomeLabel();
      atlas = Z.buildAtlas(r.tileset, img);
      core.atlas = atlas;
      logAtlas(r.tileset, !!img);
      var s = W.map.spawn || [W.minX, W.minY, 0];
      var wantPlace = q.get('lugar'), wantZ = q.get('z');
      if (puntos.length) {                                       // ?lugar=<nombre> o ?z=<piso>: salto directo
        var pi = -1;
        if (wantPlace != null) puntos.forEach(function (p, i) { if (pi < 0 && p.n.toLowerCase().indexOf(String(wantPlace).toLowerCase()) === 0) pi = i; });
        if (pi < 0 && wantZ != null) puntos.forEach(function (p, i) { if (pi < 0 && String(p.z) === String(wantZ)) pi = i; });
        if (pi >= 0) { puntoIdx = pi; s = [puntos[pi].x, puntos[pi].y, puntos[pi].z]; }
        else if (!W.map.spawn) s = [puntos[0].x, puntos[0].y, puntos[0].z];
      }
      teleport(s[0], s[1], s[2], false);
      placeLabel();
      try {                                                      // tras cambiar de bioma: vuelve a donde estabas
        var sp = JSON.parse(sessionStorage.getItem('z2d.pos') || 'null');
        sessionStorage.removeItem('z2d.pos');
        if (sp && sp.length === 3) teleport(sp[0], sp[1], sp[2], false);
      } catch (e) { /* ignorar */ }
      if (Z.gameInit) { Z.gameInit(core); HK = Z.hooks; }
      $('carga').style.display = 'none';
      if (q.get('dbg') === '1') toggleDebug();
      loadHero();
      G.Z2D.debug = { world: W, player: P, view: view, teleport: teleport, setRoofMode: function (m) { roofMode = m; }, atlas: atlas, checkLinks: checkLinks };

      function checkLinks() {                 // destinos de enlaces: pisables y que no sean otro enlace
        var bad = [];
        Object.keys(W.links).forEach(function (k) {
          var d = W.links[k];
          if (!W.passable(d[0], d[1], d[2]) || W.linkAt(d[0], d[1], d[2])) bad.push(k + ' -> ' + d.join(','));
        });
        return bad;
      }
      G.requestAnimationFrame(frame);
    });
  }).catch(function (err) {
    $('carga').textContent = 'Error cargando el mapa: ' + err.message;
  });
})(window);
