/* game.js - capa jugable minima: puertas automaticas, criaturas (patrulla / deteccion / persecucion),
 * target, combate con cooldown, numeros flotantes, respawn y HUD de HP/MP.
 * main.js le pasa el "core" (mapa, jugador, vista, lienzo) y llama a sus ganchos:
 *   update(dt) · drawRow(z, y, off) · drawOverlay() · tap(ax, ay) · blocked(x, y, z) · debugText()
 * Todo es por casillas (grilla 32x32) y respeta pisos Z: una criatura solo ve / persigue / ataca en su piso. */
(function (G) {
  'use strict';
  var TS = 32;
  var core = null, W = null, P = null;

  // ---------------------------------------------------------------- configuracion (ajustable)
  var CFG = {
    player: { hp: 100, mp: 40, mpRegenMs: 900, hpRegenMs: 2500, regenDelayMs: 5000 },
    melee: { cdMs: 650, dmg: [6, 12] },
    ranged: { cdMs: 1100, dmg: [8, 14], mp: 4, range: 4, flightMs: 170 },
    doorCloseDelay: 0.35,       // s que una puerta sigue abierta despues de que nadie esta a 1 casilla
    respawnMs: 12000,           // las criaturas reaparecen en su casa
    corpseMs: 700,
    playerRespawnMsg: 'Has caido... reapareces en la plaza'
  };

  // tipos de criatura
  var TYPES = {
    escarabajo: { name: 'Escarabajo', hp: 30, dmg: [2, 5], stepMs: 250, atkMs: 1300, detect: 5, leash: 11, patrol: 3 },
    momia: { name: 'Momia', hp: 60, dmg: [5, 10], stepMs: 380, atkMs: 1600, detect: 6, leash: 13, patrol: 2 },
    chacal: { name: 'Chacal', hp: 40, dmg: [3, 7], stepMs: 210, atkMs: 1100, detect: 6, leash: 12, patrol: 4 }
  };
  // casas (x, y, z); si la casilla esta ocupada se usa la libre mas cercana
  var SPAWNS = [
    ['escarabajo', 16, 28, -1], ['escarabajo', 65, 27, -1],
    ['momia', 40, 14, -1], ['momia', 40, 40, -1],
    ['chacal', 14, 52, 0], ['chacal', 66, 52, 0], ['chacal', 22, 58, 0]
  ];

  // ---------------------------------------------------------------- estado
  var creatures = [], doors = [], floats = [], shots = [];
  var S = {                                  // estado del jugador (combate)
    hp: 100, hpMax: 100, mp: 40, mpMax: 40, cd: 0, cdMax: 1, mpAcc: 0, hpAcc: 0, sinceHit: 99999,
    flash: 0, swing: 0, dead: false, target: null, follow: false, followT: 0
  };
  var clockMs = 0, hudCache = {};
  var evLog = [];                                    // ultimos eventos de combate (Z2D.game.log) para depurar
  function logEv(m) { evLog.push(Math.round(clockMs) + 'ms ' + m); if (evLog.length > 30) evLog.shift(); }
  var $ = function (id) { return document.getElementById(id); };

  function rnd(a, b) { return a + ((Math.random() * (b - a + 1)) | 0); }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }

  // dos casillas contiguas (8 dir.); en diagonal las dos ortogonales deben ser pisables (no se ataca por una esquina)
  function adjacent(ax, ay, bx, by, z) {
    var dx = bx - ax, dy = by - ay;
    if (Math.max(Math.abs(dx), Math.abs(dy)) !== 1) return false;
    if (dx && dy) return W.passable(ax + dx, ay, z) && W.passable(ax, ay + dy, z);
    return true;
  }

  // ---------------------------------------------------------------- puertas automaticas
  function entityNear(d) {
    if (P.z === d.z && !S.dead) {
      if (cheb(P.x, P.y, d.x, d.y) <= 1) return true;
      if (P.moving && cheb(P.fromX, P.fromY, d.x, d.y) <= 1) return true;
    }
    for (var i = 0; i < creatures.length; i++) {
      var c = creatures[i];
      if (c.dead || c.z !== d.z) continue;
      if (cheb(c.x, c.y, d.x, d.y) <= 1 || (c.moving && cheb(c.fromX, c.fromY, d.x, d.y) <= 1)) return true;
    }
    return false;
  }
  function updateDoors(dt) {
    for (var i = 0; i < doors.length; i++) {
      var d = doors[i], open = W.isDoorOpen(d.x, d.y, d.z);
      if (entityNear(d)) {
        d.t = CFG.doorCloseDelay;
        if (!open) W.setDoor(d.x, d.y, d.z, true);
      } else if (open) {
        d.t -= dt;
        if (d.t <= 0) W.setDoor(d.x, d.y, d.z, false);
      }
    }
  }

  // ---------------------------------------------------------------- criaturas
  function makeCreature(spec, idx) {
    var T = TYPES[spec[0]];
    var h = W.nearestWalkable(spec[1], spec[2], spec[3], 8) || [spec[1], spec[2], spec[3]];
    return {
      id: idx, kind: spec[0], name: T.name, T: T,
      hp: T.hp, hpMax: T.hp, x: h[0], y: h[1], z: h[2], fromX: h[0], fromY: h[1],
      home: [h[0], h[1], h[2]], moving: false, t: 0, dur: T.stepMs, dir: 2,
      state: 'idle', wait: 600 + Math.random() * 1500, atkCd: 600, flash: 0, dead: false,
      deadT: 0, respawnT: 0, provoked: false, anim: Math.random() * 4
    };
  }

  function occupied(x, y, z, self) {
    if (!S.dead && P.z === z && ((P.x === x && P.y === y) || (P.moving && P.fromX === x && P.fromY === y))) return true;
    for (var i = 0; i < creatures.length; i++) {
      var c = creatures[i];
      if (c === self || c.dead || c.z !== z) continue;
      if ((c.x === x && c.y === y) || (c.moving && c.fromX === x && c.fromY === y)) return true;
    }
    return false;
  }
  function canStep(c, nx, ny) {
    if (!W.walkable(nx, ny, c.z) || W.linkAt(nx, ny, c.z) || occupied(nx, ny, c.z, c)) return false;
    var dx = nx - c.x, dy = ny - c.y;
    if (dx && dy && (!W.walkable(c.x + dx, c.y, c.z) || !W.walkable(c.x, c.y + dy, c.z))) return false;
    return true;
  }
  function stepTo(c, nx, ny) {
    var dx = nx - c.x, dy = ny - c.y;
    c.fromX = c.x; c.fromY = c.y; c.x = nx; c.y = ny;
    c.moving = true; c.t = 0; c.dur = c.T.stepMs * (dx && dy ? 1.4 : 1);
    if (Math.abs(dx) >= Math.abs(dy) && dx) c.dir = dx > 0 ? 1 : 3; else if (dy) c.dir = dy < 0 ? 0 : 2;
    return true;
  }
  // un paso hacia (gx, gy): A* corto y, si el paso esta ocupado, el vecino libre que mas acerca
  function stepToward(c, gx, gy) {
    var p = W.findPath(c.x, c.y, gx, gy, c.z, 500);
    if (p && p.length && canStep(c, p[0][0], p[0][1])) return stepTo(c, p[0][0], p[0][1]);
    var cur = (gx - c.x) * (gx - c.x) + (gy - c.y) * (gy - c.y), best = null, bd = cur;
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      var nx = c.x + dx, ny = c.y + dy;
      if (!canStep(c, nx, ny)) continue;
      var d = (gx - nx) * (gx - nx) + (gy - ny) * (gy - ny);
      if (d < bd) { bd = d; best = [nx, ny]; }
    }
    return best ? stepTo(c, best[0], best[1]) : false;
  }
  function wander(c) {
    var r = c.T.patrol, tries = 6;
    while (tries--) {
      var dx = rnd(-1, 1), dy = rnd(-1, 1);
      if (!dx && !dy) continue;
      var nx = c.x + dx, ny = c.y + dy;
      if (cheb(nx, ny, c.home[0], c.home[1]) > r) continue;
      if (canStep(c, nx, ny)) return stepTo(c, nx, ny);
    }
    return false;
  }

  function hurtPlayer(c) {
    var dmg = rnd(c.T.dmg[0], c.T.dmg[1]);
    S.hp = Math.max(0, S.hp - dmg); S.flash = 0.18; S.sinceHit = 0;
    addFloat(P.x, P.y, P.z, '-' + dmg, '#ff5a4a');
    if (S.hp <= 0) killPlayer();
  }
  function killPlayer() {
    S.dead = true; S.target = null; S.follow = false;
    core.toast(CFG.playerRespawnMsg);
    setTimeout(function () {
      var sp = W.map.spawn || [W.minX, W.minY, 0];
      S.hp = S.hpMax; S.mp = S.mpMax; S.dead = false; S.cd = 0; S.sinceHit = 99999;
      core.teleport(sp[0], sp[1], sp[2], true);
      creatures.forEach(function (c) { if (!c.dead) { c.state = 'return'; c.provoked = false; } });
    }, 1200);
  }

  function updateCreature(c, dt, ms) {
    if (c.flash > 0) c.flash -= dt;
    if (c.dead) {
      c.deadT += ms;
      if (c.respawnT > 0 && (c.respawnT -= ms) <= 0) respawn(c);
      return;
    }
    c.anim += dt * 6;
    if (c.atkCd > 0) c.atkCd -= ms;
    if (c.moving) {
      c.t += ms;
      if (c.t >= c.dur) { c.t = c.dur; c.moving = false; }
      else return;
    }
    var sameZ = P.z === c.z && !S.dead;
    var dP = sameZ ? cheb(c.x, c.y, P.x, P.y) : 999;
    var dHome = cheb(c.x, c.y, c.home[0], c.home[1]);

    if (c.state === 'chase') {
      var lost = !sameZ || dHome > c.T.leash || (!c.provoked && dP > c.T.detect + 3);
      if (lost) { c.state = 'return'; c.provoked = false; }
    } else if (sameZ && dP <= c.T.detect && dHome <= c.T.leash) {
      c.state = 'chase';
    }

    if (c.state === 'chase') {
      if (adjacent(c.x, c.y, P.x, P.y, c.z)) {
        var ddx = P.x - c.x, ddy = P.y - c.y;
        if (Math.abs(ddx) >= Math.abs(ddy) && ddx) c.dir = ddx > 0 ? 1 : 3; else if (ddy) c.dir = ddy < 0 ? 0 : 2;
        if (c.atkCd <= 0) { c.atkCd = c.T.atkMs; c.lunge = 0.2; hurtPlayer(c); }
      } else stepToward(c, P.x, P.y);
    } else if (c.state === 'return') {
      if (dHome === 0) { c.state = 'idle'; c.wait = 800; }
      else {
        c.hp = Math.min(c.hpMax, c.hp + c.hpMax * 0.05);
        if (!stepToward(c, c.home[0], c.home[1])) { c.state = 'idle'; c.wait = 600; }
      }
    } else {                                                   // idle / patrulla
      c.wait -= ms;
      if (c.wait <= 0) { wander(c); c.wait = 1200 + Math.random() * 2500; }
      if (c.hp < c.hpMax) c.hp = Math.min(c.hpMax, c.hp + c.hpMax * 0.02 * dt);
    }
    if (c.lunge > 0) c.lunge -= dt;
  }

  function respawn(c) {
    var h = W.nearestWalkable(c.home[0], c.home[1], c.home[2], 8) || c.home;
    c.x = c.fromX = h[0]; c.y = c.fromY = h[1]; c.z = h[2];
    c.hp = c.hpMax; c.dead = false; c.state = 'idle'; c.moving = false; c.provoked = false; c.wait = 1000; c.atkCd = 800;
  }
  function killCreature(c) {
    c.dead = true; c.deadT = 0; c.respawnT = CFG.respawnMs; c.moving = false; c.state = 'idle';
    if (S.target === c) { S.target = null; S.follow = false; }
  }
  function damageCreature(c, dmg, src) {
    if (c.dead) return;
    logEv((src || '?') + ' ' + c.name + '#' + c.id + ' -' + dmg + ' (' + P.x + ',' + P.y + ' -> ' + c.x + ',' + c.y + ')');
    c.hp = Math.max(0, c.hp - dmg); c.flash = 0.14; c.provoked = true;
    if (c.state !== 'chase' && P.z === c.z) c.state = 'chase';
    addFloat(c.x, c.y, c.z, String(dmg), '#ffe14a');
    if (c.hp <= 0) { addFloat(c.x, c.y, c.z, c.name + ' derrotado', '#fff'); killCreature(c); }
  }

  // ---------------------------------------------------------------- jugador: target y ataque
  function setTarget(c) {
    S.target = c; S.follow = false;
    if (c) core.toast('Target: ' + c.name);
  }
  function faceTarget(c) {
    var dx = c.x - P.x, dy = c.y - P.y;
    if (Math.abs(dx) >= Math.abs(dy) && dx) P.dir = dx > 0 ? 1 : 3; else if (dy) P.dir = dy < 0 ? 0 : 2;
  }
  function attack() {
    if (S.dead) return;
    var c = S.target;
    if (!c || c.dead || c.z !== P.z) { core.toast('Toca una criatura para marcarla como target'); return; }
    if (S.cd > 0) return;
    faceTarget(c);
    if (adjacent(P.x, P.y, c.x, c.y, P.z)) {                    // cuerpo a cuerpo
      S.cd = S.cdMax = CFG.melee.cdMs; S.swing = 0.18;
      damageCreature(c, rnd(CFG.melee.dmg[0], CFG.melee.dmg[1]), 'melee');
    } else if (cheb(P.x, P.y, c.x, c.y) <= CFG.ranged.range) {  // rango basico (gasta MP)
      if (!clearShot(P.x, P.y, c.x, c.y, P.z)) {                // muro o puerta cerrada en medio: no se gasta MP ni cooldown
        core.toast('Sin linea de tiro (muro o puerta cerrada): acercandote');
        S.follow = true; return;
      }
      if (S.mp < CFG.ranged.mp) { core.toast('Sin MP para el disparo'); return; }
      S.mp -= CFG.ranged.mp; S.cd = S.cdMax = CFG.ranged.cdMs; S.swing = 0.18;
      shots.push({ c: c, z: P.z, sx: P.x, sy: P.y, t: 0, dmg: rnd(CFG.ranged.dmg[0], CFG.ranged.dmg[1]) });
    } else {
      core.toast('Muy lejos: acercate (toca otra vez la criatura)');
      S.follow = true;
    }
  }

  // ---- linea de tiro: los muros, las puertas cerradas y el vacio paran el disparo (lo bajo, como cajas o rocas, no)
  function blocksShot(x, y, z) {
    var t = W.tile(x, y, z);
    if (!t) return true;
    if (t.door && !W.isDoorOpen(x, y, z)) return true;
    for (var i = 0; i < t.defs.length; i++) if (t.defs[i].kind === 'wall') return true;
    return false;
  }
  // Bresenham entre casillas (sin contar origen ni destino); tampoco se cuela por una esquina entre dos bloqueos en diagonal
  function clearShot(ax, ay, bx, by, z) {
    var dx = Math.abs(bx - ax), dy = Math.abs(by - ay), sx = ax < bx ? 1 : -1, sy = ay < by ? 1 : -1;
    var err = dx - dy, x = ax, y = ay;
    while (x !== bx || y !== by) {
      var e2 = 2 * err, px = x, py = y;
      if (e2 > -dy) { err -= dy; x += sx; }
      if (e2 < dx) { err += dx; y += sy; }
      if (x !== px && y !== py && blocksShot(px + (x - px), py, z) && blocksShot(px, py + (y - py), z)) return false;
      if ((x !== bx || y !== by) && blocksShot(x, y, z)) return false;
    }
    return true;
  }

  function updateShots(ms) {
    for (var i = shots.length - 1; i >= 0; i--) {
      var s = shots[i]; s.t += ms;
      if (s.t >= CFG.ranged.flightMs) {
        shots.splice(i, 1);
        if (s.c.dead || s.c.z !== s.z || P.z !== s.z) continue;             // objetivo muerto o cambio de piso: el disparo se pierde
        if (!clearShot(s.sx, s.sy, s.c.x, s.c.y, s.z)) { addFloat(s.c.x, s.c.y, s.z, 'bloqueado', '#aab'); continue; }   // se cerro una puerta en el vuelo
        damageCreature(s.c, s.dmg, 'disparo');
      }
    }
  }

  function updatePlayer(dt, ms) {
    if (S.dead) return;
    if (S.cd > 0) S.cd = Math.max(0, S.cd - ms);
    if (S.flash > 0) S.flash -= dt;
    if (S.swing > 0) S.swing -= dt;
    S.sinceHit += ms;
    S.mpAcc += ms;
    while (S.mpAcc >= CFG.player.mpRegenMs) { S.mpAcc -= CFG.player.mpRegenMs; if (S.mp < S.mpMax) S.mp++; }
    if (S.sinceHit > CFG.player.regenDelayMs) {
      S.hpAcc += ms;
      while (S.hpAcc >= CFG.player.hpRegenMs) { S.hpAcc -= CFG.player.hpRegenMs; if (S.hp < S.hpMax) S.hp++; }
    }
    var c = S.target;
    if (c && (c.dead || c.z !== P.z || cheb(P.x, P.y, c.x, c.y) > 14)) { S.target = c = null; S.follow = false; }
    if (!c) return;
    if (core.hasInput()) { S.follow = false; return; }
    var adj = adjacent(P.x, P.y, c.x, c.y, P.z);
    if (adj && !P.moving) { faceTarget(c); if (S.cd <= 0) attack(); return; }             // auto-ataque cuerpo a cuerpo
    if (S.follow && !P.moving) {                                                            // seguir al target
      S.followT -= ms;
      if (S.followT <= 0) {
        S.followT = 250;
        var p = W.findPath(P.x, P.y, c.x, c.y, P.z, 800);
        if (p && p.length > 1) { p.pop(); core.walkPath(p, p[p.length - 1]); }
      }
    }
  }

  // ---------------------------------------------------------------- numeros flotantes
  function addFloat(x, y, z, txt, col) { floats.push({ x: x, y: y, z: z, txt: txt, col: col, t: 0 }); }

  // ---------------------------------------------------------------- dibujo de criaturas
  var X, OX, OY;
  function R(col, x, y, w, h) { X.fillStyle = col; X.fillRect(OX + x, OY + y, w, h); }

  var SPR = {
    escarabajo: function (c, fr) {
      var l = fr ? 1 : 0, horiz = c.dir === 1 || c.dir === 3;
      R('rgba(0,0,0,0.28)', 7, 25, 18, 4);
      for (var i = 0; i < 3; i++) {                              // patas
        var py = 15 + i * 4 + (fr && i % 2 ? 1 : 0);
        R('#1a2230', 4 - l, py, 5, 1); R('#1a2230', 23 + l, py, 5, 1);
      }
      R('#1f4a6a', 8, 12, 16, 13); R('#2f7aa8', 9, 12, 14, 4);   // caparazon
      R('#14344c', 15, 13, 2, 12); R('#5fb4dc', 10, 13, 3, 2);
      R('#1a2230', 11, 7, 10, 6); R('#2f7aa8', 12, 7, 8, 2);     // cabeza
      R('#ff4a2a', 12, 9, 2, 2); R('#ff4a2a', 18, 9, 2, 2);
      R('#c9d6e0', 10, 4, 2, 4); R('#c9d6e0', 20, 4, 2, 4);      // cuernos
      if (horiz) R('#c9d6e0', c.dir === 1 ? 22 : 8, 6, 2, 3);
    },
    momia: function (c, fr) {
      var w = fr ? 1 : 0;
      R('rgba(0,0,0,0.28)', 8, 26, 16, 4);
      R('#8a7a5a', 11, 21 - w, 4, 7); R('#8a7a5a', 17, 20 + w, 4, 8);        // piernas
      R('#d8cba4', 9, 11, 14, 11); R('#efe4c0', 9, 11, 14, 2);              // torso
      for (var i = 0; i < 4; i++) R('#a8996e', 9, 14 + i * 2, 14, 1);
      R('#d8cba4', 5, 12 + w, 4, 8); R('#d8cba4', 23, 12 - w, 4, 8);        // brazos
      R('#efe4c0', 5, 12 + w, 4, 2); R('#efe4c0', 23, 12 - w, 4, 2);
      R('#d8cba4', 10, 2, 12, 10); R('#efe4c0', 10, 2, 12, 2);              // cabeza vendada
      R('#a8996e', 10, 6, 12, 1); R('#a8996e', 10, 9, 12, 1);
      R('#16100a', 12, 5, 3, 2); R('#16100a', 17, 5, 3, 2);
      R('#ff4a2a', 13, 5, 1, 1); R('#ff4a2a', 18, 5, 1, 1);
    },
    chacal: function (c, fr) {
      var d = c.dir === 3 ? -1 : 1, w = fr ? 1 : 0;
      function B(col, x, y, wd, h) { R(col, d > 0 ? x : 32 - x - wd, y, wd, h); }
      B('rgba(0,0,0,0.28)', 5, 25, 22, 4);
      B('#6e5230', 8, 21 - w, 3, 6); B('#6e5230', 21, 21 + w, 3, 6);       // patas traseras/delanteras
      B('#8a6a3e', 12, 22 + w, 3, 5); B('#8a6a3e', 17, 22 - w, 3, 5);
      B('#b08850', 7, 13, 19, 9); B('#caa468', 7, 13, 19, 3);              // cuerpo
      B('#6e5230', 3, 12 - w, 5, 3); B('#6e5230', 1, 10 - w, 3, 3);        // cola
      B('#b08850', 24, 8, 7, 8); B('#caa468', 24, 8, 7, 2);                // cabeza
      B('#6e5230', 28, 11, 4, 3); B('#16100a', 31, 11, 1, 2);              // hocico
      B('#8a6a3e', 24, 4, 2, 5); B('#8a6a3e', 28, 4, 2, 5);                // orejas
      B('#ff4a2a', 27, 10, 2, 1);
    }
  };

  // dibuja el sprite por codigo de un tipo en (ox, oy) de ctx: lo usa el atlas para las celdas sin arte y para exportar la plantilla
  function drawCreatureCode(kind, ctx, ox, oy, dir, fr) {
    var pX = X, pOX = OX, pOY = OY;
    X = ctx; OX = ox; OY = oy;
    if (SPR[kind]) SPR[kind]({ dir: dir }, fr); else { R('#ff00ff', 0, 0, 32, 32); R('#000', 0, 0, 16, 16); R('#000', 16, 16, 16, 16); }
    X = pX; OX = pOX; OY = pOY;
  }

  function creaturePos(c) {
    var f = c.moving ? Math.min(1, c.t / c.dur) : 1;
    return [c.moving ? c.fromX + (c.x - c.fromX) * f : c.x, c.moving ? c.fromY + (c.y - c.fromY) * f : c.y];
  }

  function drawCreature(c, off) {
    var v = core.view, ctx = core.ctx, pos = creaturePos(c);
    var sx = Math.round(pos[0] * TS + v.ox - off), sy = Math.round(pos[1] * TS + v.oy - off);
    var a = 1, ga = ctx.globalAlpha;
    if (c.dead) { a = 1 - c.deadT / CFG.corpseMs; if (a <= 0) return; }
    ctx.globalAlpha = ga * a;
    X = ctx; OX = sx; OY = sy;
    if (c.lunge > 0) { OX += c.dir === 1 ? 2 : c.dir === 3 ? -2 : 0; OY += c.dir === 2 ? 2 : c.dir === 0 ? -2 : 0; }
    var fr = c.moving ? ((c.t / c.dur * 2) | 0) % 2 : 0;
    var sl = core.atlas && core.atlas.creatures[c.kind], cell = sl && sl['nesw'.charAt(c.dir) + fr];
    if (cell && cell.sheet) {                                  // sprite del PNG (o su espejo)
      if (cell.mirror) { ctx.save(); ctx.translate(OX + TS, OY); ctx.scale(-1, 1); ctx.drawImage(core.atlas.canvas, cell.sx, cell.sy, TS, TS, 0, 0, TS, TS); ctx.restore(); }
      else ctx.drawImage(core.atlas.canvas, cell.sx, cell.sy, TS, TS, OX, OY, TS, TS);
    } else SPR[c.kind](c, fr);                                 // fallback: dibujo por codigo
    if (c.flash > 0) { ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(sx + 6, sy + 3, 20, 24); }
    if (!c.dead) {
      var isT = S.target === c;
      if (isT || c.hp < c.hpMax) {                                          // barrita de vida sobre la criatura
        R('#000', 5, -1, 22, 4); R('#4a1010', 6, 0, 20, 2);
        R(c.hp / c.hpMax > 0.5 ? '#4ac84a' : c.hp / c.hpMax > 0.25 ? '#e0b030' : '#e04a3a', 6, 0, Math.max(1, Math.round(20 * c.hp / c.hpMax)), 2);
      }
      if (isT) {                                                            // borde rojo + flecha
        ctx.strokeStyle = 'rgba(255,50,40,' + (0.75 + 0.25 * Math.sin(clockMs / 120)) + ')';
        ctx.lineWidth = 1; ctx.strokeRect(sx + 1.5, sy + 1.5, TS - 3, TS - 3);
        var bob = Math.round(Math.sin(clockMs / 150) * 1.5);
        R('#ff3a2a', 13, -8 + bob, 6, 2); R('#ff3a2a', 14, -6 + bob, 4, 2); R('#ff3a2a', 15, -4 + bob, 2, 2);
      }
    }
    ctx.globalAlpha = ga;
  }

  // ---------------------------------------------------------------- HUD
  function setBar(id, val, max, cacheKey) {
    var k = Math.round(val) + '/' + max;
    if (hudCache[cacheKey] === k) return;
    hudCache[cacheKey] = k;
    var el = $(id);
    el.firstElementChild.style.width = (max ? Math.max(0, Math.min(100, val / max * 100)) : 0) + '%';
    el.lastElementChild.textContent = Math.round(val) + '/' + max;
  }
  function updateHud() {
    setBar('hpBar', S.hp, S.hpMax, 'hp');
    setBar('mpBar', S.mp, S.mpMax, 'mp');
    var t = S.target, tp = $('tgt');
    if (t && !t.dead) {
      tp.style.display = 'block';
      $('tgtName').textContent = t.name;
      setBar('tgtBar', t.hp, t.hpMax, 'tg' + t.id);
    } else tp.style.display = 'none';
    var cd = S.cd > 0 ? S.cd / (S.cdMax || 1) : 0, k = cd.toFixed(2);
    if (hudCache.cd !== k) { hudCache.cd = k; $('atkCd').style.height = (cd * 100) + '%'; }
  }

  // ---------------------------------------------------------------- ganchos para main.js
  function spriteSummary() {
    var rc = core.atlas && core.atlas.report.creatures;
    if (!rc || !rc.length) return 'Sprites criaturas: sin lista en tileset (todo por codigo)';
    return 'Bioma ' + (core.biome || 'tibia') + ' · hoja/esp/cod: ' +
      rc.map(function (r) { return r.name.split(' ')[0].slice(0, 6) + ' ' + r.hoja + '/' + r.espejo + '/' + r.codigo; }).join(' ');
  }

  var hooks = {
    update: function (dt) {
      var ms = dt * 1000; clockMs += ms;
      updateDoors(dt);
      updatePlayer(dt, ms);
      for (var i = 0; i < creatures.length; i++) updateCreature(creatures[i], dt, ms);
      updateShots(ms);
      for (var f = floats.length - 1; f >= 0; f--) { floats[f].t += dt; if (floats[f].t > 0.9) floats.splice(f, 1); }
      updateHud();
    },
    // dibuja las criaturas de la fila y del piso z (antes de la siguiente fila: lo de abajo las tapa)
    drawRow: function (z, y, off) {
      for (var i = 0; i < creatures.length; i++) {
        var c = creatures[i];
        if (c.z !== z) continue;
        var py = c.moving ? Math.max(c.y, c.fromY) : c.y;
        if (py === y) drawCreature(c, off);
      }
    },
    drawPlayerFx: function (sx, sy) {                // sobre el sprite del jugador
      var ctx = core.ctx;
      if (S.flash > 0) { ctx.fillStyle = 'rgba(255,40,30,0.45)'; ctx.fillRect(sx + 7, sy + 2, 18, 26); }
      if (S.swing > 0 && S.target) {
        var d = [[0, -1], [1, 0], [0, 1], [-1, 0]][P.dir];
        ctx.fillStyle = '#fff6d0'; ctx.fillRect(sx + 14 + d[0] * 13, sy + 14 + d[1] * 13, 4, 4);
      }
    },
    drawOverlay: function () {                       // proyectiles y numeros (encima de la oscuridad)
      var ctx = core.ctx, v = core.view, i;
      for (i = 0; i < shots.length; i++) {
        var s = shots[i]; if (s.z !== P.z) continue;
        var f = Math.min(1, s.t / CFG.ranged.flightMs), cp = creaturePos(s.c);
        var x = (s.sx + (cp[0] - s.sx) * f) * TS + v.ox + 16, y = (s.sy + (cp[1] - s.sy) * f) * TS + v.oy + 14;
        ctx.fillStyle = '#ff9a2a'; ctx.fillRect(Math.round(x) - 3, Math.round(y) - 3, 6, 6);
        ctx.fillStyle = '#fff2a0'; ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);
      }
      ctx.font = 'bold 9px monospace'; ctx.textAlign = 'center'; ctx.lineWidth = 2; ctx.lineJoin = 'round';
      for (i = 0; i < floats.length; i++) {
        var fl = floats[i]; if (fl.z !== P.z) continue;
        var fx = Math.round(fl.x * TS + v.ox + 16), fy = Math.round(fl.y * TS + v.oy - 2 - fl.t * 16);
        ctx.globalAlpha = Math.min(1, (0.9 - fl.t) * 3);
        ctx.strokeStyle = '#000'; ctx.strokeText(fl.txt, fx, fy);
        ctx.fillStyle = fl.col; ctx.fillText(fl.txt, fx, fy);
      }
      ctx.globalAlpha = 1; ctx.textAlign = 'start';
    },
    // tap sobre el lienzo en pixeles de arte; devuelve true si toco una criatura
    tap: function (ax, ay) {
      var v = core.view, best = null, bd = 22 * 22;
      for (var i = 0; i < creatures.length; i++) {
        var c = creatures[i];
        if (c.dead || c.z !== P.z) continue;
        var p = creaturePos(c), dx = ax - (p[0] * TS + v.ox + 16), dy = ay - (p[1] * TS + v.oy + 16);
        if (dx * dx + dy * dy < bd) { bd = dx * dx + dy * dy; best = c; }
      }
      if (!best) return false;
      if (S.target === best) {                       // segundo toque: acercarse / atacar
        if (adjacent(P.x, P.y, best.x, best.y, P.z)) attack();
        else {
          var p2 = W.findPath(P.x, P.y, best.x, best.y, P.z, 1200);
          if (p2 && p2.length > 1) { p2.pop(); core.walkPath(p2, p2[p2.length - 1]); S.follow = true; }
          else if (cheb(P.x, P.y, best.x, best.y) <= CFG.ranged.range) attack();
        }
      } else setTarget(best);
      return true;
    },
    blocked: function (x, y, z) { return occupied(x, y, z, null) && !(P.x === x && P.y === y); },
    onTeleport: function () {
      var t = S.target;
      if (t && (t.z !== P.z || t.dead)) S.target = null;
      S.follow = false;                                          // el camino anterior ya no vale tras un salto
      for (var i = shots.length - 1; i >= 0; i--) if (shots[i].z !== P.z) shots.splice(i, 1);
      for (var f = floats.length - 1; f >= 0; f--) if (floats[f].z !== P.z) floats.splice(f, 1);
      hudCache = {};
    },
    debugText: function () {
      var alive = 0, aggro = 0;
      creatures.forEach(function (c) { if (!c.dead) { alive++; if (c.state === 'chase') aggro++; } });
      var t = S.target, o = W.doorOpen, nOpen = 0;
      for (var k in o) nOpen++;
      return 'HP ' + Math.round(S.hp) + '/' + S.hpMax + '  MP ' + Math.round(S.mp) + '/' + S.mpMax + '\n' +
        'Target: ' + (t ? t.name + ' ' + Math.round(t.hp) + '/' + t.hpMax + ' (' + t.x + ',' + t.y + ',' + t.z + ')' : '-') + '\n' +
        'Criaturas: ' + alive + '/' + creatures.length + ' vivas, ' + aggro + ' persiguiendo\n' +
        'Puertas abiertas: ' + nOpen + '/' + doors.length + '\n' + spriteSummary();
    }
  };

  // ---------------------------------------------------------------- arranque
  function init(c) {
    core = c; W = c.W; P = c.P;
    (c.tileset && c.tileset.creatures || []).forEach(function (cr) {        // nombres segun el bioma activo
      if (TYPES[cr.kind] && cr.name) TYPES[cr.kind].name = cr.name;
    });
    S.hpMax = S.hp = CFG.player.hp; S.mpMax = S.mp = CFG.player.mp;
    doors = W.doorList();
    var spw = c.regionCfg && c.regionCfg.criaturas ? c.regionCfg.criaturas : SPAWNS;      // casas de criaturas por region (Ankrahmun usa las de siempre)
    creatures = spw.map(function (s, i) { return makeCreature(s, i); });
    var atk = $('atkBtn');
    atk.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); attack(); });
    G.addEventListener('keydown', function (e) {
      if (e.repeat) return;
      if (e.code === 'Space' || e.code === 'KeyF') { attack(); e.preventDefault(); }
      else if (e.code === 'Escape') { S.target = null; S.follow = false; }
    });
    $('hud').style.display = 'block';
    G.Z2D.hooks = hooks;
    G.Z2D.game = {
      state: S, creatures: creatures, doors: doors, attack: attack, setTarget: setTarget, CFG: CFG,
      addFloat: addFloat, damageCreature: damageCreature, adjacent: adjacent, clearShot: clearShot, shots: shots, log: evLog
    };
  }

  G.Z2D = G.Z2D || {};
  G.Z2D.gameInit = init;
  G.Z2D.drawCreatureCode = drawCreatureCode;
})(window);
