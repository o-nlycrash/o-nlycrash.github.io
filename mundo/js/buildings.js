/* Edificios por codigo: casas, torres, murallas, ruinas. Se fusionan por chunk y por material (pocas draw calls).
   Texturas pintadas (cobble/stone/roof/plank) + recolores por "gradient map"; sombra de contacto horneada en el color del vertice. */
(function () {
  const T = THREE;
  const col = h => new T.Color(h);

  function ramp(img, stops) {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height), a = d.data;
    let mn = 1, mx = 0; const L = new Float32Array(a.length / 4);
    for (let i = 0; i < L.length; i++) { const l = (a[i * 4] * .299 + a[i * 4 + 1] * .587 + a[i * 4 + 2] * .114) / 255; L[i] = l; if (l < mn) mn = l; if (l > mx) mx = l; }
    for (let i = 0; i < L.length; i++) {
      const t = (L[i] - mn) / (mx - mn + 1e-5); let k = 0; while (k < stops.length - 2 && t > stops[k + 1][0]) k++;
      const s0 = stops[k], s1 = stops[k + 1], f = Math.min(1, Math.max(0, (t - s0[0]) / (s1[0] - s0[0] + 1e-6)));
      for (let ch = 0; ch < 3; ch++) a[i * 4 + ch] = s0[1][ch] + (s1[1][ch] - s0[1][ch]) * f;
    }
    g.putImageData(d, 0, 0); return c;
  }
  function plaster() {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.fillStyle = '#e6d9bd'; g.fillRect(0, 0, 256, 256);
    let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,96,64' : '255,250,235'},${.04 + r() * .07})`; const w = 18 + r() * 60, h = 6 + r() * 20; const x = r() * 256, y = r() * 256; g.fillRect(x, y, w, h); g.fillRect(x - 256, y, w, h); g.fillRect(x, y - 256, w, h); }
    g.strokeStyle = 'rgba(90,70,50,.10)'; g.lineWidth = 1.5; for (let i = 0; i < 40; i++) { g.beginPath(); const y = r() * 256; g.moveTo(0, y); g.bezierCurveTo(80, y + (r() - .5) * 14, 170, y + (r() - .5) * 14, 256, y); g.stroke(); }
    return c;
  }

  MUNDO.makeBuildingMats = (TI) => {
    const mk = (src, rep, su, sv) => { const t = new T.Texture(src); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; t.needsUpdate = true; return { tex: t, su, sv }; };
    const M = {};
    M.w_cobble = mk(TI.cobble, 1, 3.4, 2.3); M.w_stone = mk(TI.stone, 1, 2.6, 2.6); M.w_plaster = mk(plaster(), 1, 4, 4); M.w_wood = mk(TI.plank, 1, 3, 3);
    M.w_sandstone = mk(ramp(TI.cobble, [[0, [168, 124, 78]], [.5, [214, 176, 118]], [1, [240, 214, 160]]]), 1, 3.4, 2.3);
    M.r_red = mk(TI.roof, 1, 5, 2.1);
    M.r_dark = mk(ramp(TI.roof, [[0, [38, 36, 46]], [.5, [78, 76, 92]], [1, [128, 124, 144]]]), 1, 5, 2.1);
    M.r_sand = mk(ramp(TI.roof, [[0, [150, 102, 58]], [.5, [200, 154, 96]], [1, [232, 196, 130]]]), 1, 5, 2.1);
    M.r_moss = mk(ramp(TI.roof, [[0, [34, 48, 28]], [.5, [66, 88, 44]], [1, [112, 134, 70]]]), 1, 5, 2.1);
    M.r_snow = mk(ramp(TI.roof, [[0, [176, 196, 222]], [.5, [226, 236, 248]], [1, [255, 255, 255]]]), 1, 5, 2.1);
    M.r_none = M.w_stone;
    const out = {};
    for (const k in M) out[k] = { m: new T.MeshLambertMaterial({ map: M[k].tex, vertexColors: true }), su: M[k].su, sv: M[k].sv };
    out.plain = { m: new T.MeshLambertMaterial({ vertexColors: true }), su: 1, sv: 1 };
    out.glow = { m: new T.MeshBasicMaterial({ vertexColors: true }), su: 1, sv: 1 };
    return out;
  };

  const WALLTINT = { cobble: '#ffffff', stone: '#f4f4f4', plaster: '#fff6e4', sandstone: '#ffffff', wood: '#cfc4b0' };
  const A = new T.Vector3(), Bv = new T.Vector3(), Cv = new T.Vector3(), Nv = new T.Vector3();

  class Bucket { constructor() { this.b = {}; }
    get(k) { return this.b[k] || (this.b[k] = { P: [], N: [], U: [], C: [] }); }
    /* quad p0..p3: p0->p1 es u (base), p0->p3 es v (alto). Orienta el cruce hacia la normal exterior n. cb/ct colores base/tope */
    quad(k, M, p0, p1, p2, p3, n, cb, ct, su, sv) {
      const e = this.get(k), s = M[k] || M.plain; su = su || s.su; sv = sv || s.sv;
      A.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]); Bv.set(p3[0] - p0[0], p3[1] - p0[1], p3[2] - p0[2]); Cv.crossVectors(A, Bv);
      const flip = Cv.dot(Nv.set(n[0], n[1], n[2])) < 0, lu = A.length() / su, lv = Bv.length() / sv;
      const pts = [p0, p1, p2, p3], uv = [[0, 0], [lu, 0], [lu, lv], [0, lv]], cs = [cb, cb, ct, ct];
      const idx = flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3];
      for (const i of idx) { e.P.push(...pts[i]); e.N.push(n[0], n[1], n[2]); e.U.push(uv[i][0], uv[i][1]); e.C.push(cs[i].r, cs[i].g, cs[i].b); }
    }
    tri(k, M, p0, p1, p2, n, c0, c1, c2, su, sv) {
      const e = this.get(k), s = M[k] || M.plain; su = su || s.su; sv = sv || s.sv;
      A.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]); Bv.set(p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]);
      const flip = Cv.crossVectors(A, Bv).dot(Nv.set(n[0], n[1], n[2])) < 0;
      const pts = [p0, p1, p2], cs = [c0, c1, c2], uv = pts.map(p => [(p[0] + p[2]) / su, p[1] / sv]);
      for (const i of (flip ? [0, 2, 1] : [0, 1, 2])) { e.P.push(...pts[i]); e.N.push(n[0], n[1], n[2]); e.U.push(uv[i][0], uv[i][1]); e.C.push(cs[i].r, cs[i].g, cs[i].b); }
    }
    /* caja con 4 laterales + tapa (sin fondo). key de pared, key de tapa */
    box(M, kw, kt, x0, z0, x1, z1, y0, y1, c, ctop) {
      const cb = c.clone().multiplyScalar(.7), ct = c;
      this.quad(kw, M, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1], cb, ct);
      this.quad(kw, M, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [1, 0, 0], cb, ct);
      this.quad(kw, M, [x1, y0, z1], [x0, y0, z1], [x0, y1, z1], [x1, y1, z1], [0, 0, 1], cb, ct);
      this.quad(kw, M, [x0, y0, z1], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [-1, 0, 0], cb, ct);
      if (kt) this.quad(kt, M, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], ctop || ct, ctop || ct);
    }
    geoms() {
      const out = {};
      for (const k in this.b) { const e = this.b[k], g = new T.BufferGeometry();
        g.setAttribute('position', new T.Float32BufferAttribute(e.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(e.N, 3));
        g.setAttribute('uv', new T.Float32BufferAttribute(e.U, 2)); g.setAttribute('color', new T.Float32BufferAttribute(e.C, 3)); g.computeBoundingSphere(); out[k] = g; }
      return out;
    }
  }

  const hh = (a, b) => { const h = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return h - Math.floor(h); };

  function house(B, M, b) {
    const { x, y: z, w, d, h } = b, hw = w / 2, hd = d / 2, ov = .45;
    const wallTint = col(b.wc || WALLTINT[b.wall] || '#fff'), kw = 'w_' + b.wall;
    const wt = wallTint, wb = wallTint.clone().multiplyScalar(.68);
    B.box(M, kw, null, x - hw, z - hd, x + hw, z + hd, 0, h, wallTint);
    if (b.roof && b.roof !== 'none') {
      const rk = 'r_' + b.roof, rc = col(b.rc || '#ffffff'), rh = Math.min(hw, hd) * .85 + .4;
      const ridgeX = b.ridge === 'x';
      const P = (a, y, v) => ridgeX ? [x + a, y, z + v] : [x + v, y, z + a];
      const Nn = (s) => ridgeX ? [0, .75, s * .65] : [s * .65, .75, 0];
      const A_ = (ridgeX ? hw : hd) + ov, V_ = (ridgeX ? hd : hw) + ov, gab = (ridgeX ? hd : hw);
      const rhv = rh * V_ / (gab + .0001) * (gab / V_);   // altura de cumbrera
      for (const s of [-1, 1]) {
        B.quad(rk, M, P(-A_, h - .08, s * V_), P(A_, h - .08, s * V_), P(A_, h + rh, 0), P(-A_, h + rh, 0), Nn(s), rc.clone().multiplyScalar(.78), rc);
      }
      for (const s of [-1, 1]) {   // frontones
        B.tri(kw, M, P(s * (ridgeX ? hw : hd), h, -gab), P(s * (ridgeX ? hw : hd), h, gab), P(s * (ridgeX ? hw : hd), h + rh, 0), ridgeX ? [s, 0, 0] : [0, 0, s], wb, wb, wt);
      }
      if (b.kind !== 'ruin' && hh(x, z) < .55) {  // chimenea
        const cx = x + (ridgeX ? hw * .5 : 0), cz = z + (ridgeX ? 0 : hd * .5), cc = col('#8a7a70');
        B.box(M, 'plain', 'plain', cx - .35, cz - .35, cx + .35, cz + .35, h + rh * .35, h + rh + .8, cc);
      }
    } else {   // ruina: borde irregular
      B.quad('plain', M, [x - hw, h, z + hd], [x + hw, h, z + hd], [x + hw, h, z - hd], [x - hw, h, z - hd], [0, 1, 0], wallTint, wallTint);
    }
    // puerta y ventanas
    const dr = b.door || 's', nrm = { n: [0, 0, -1], s: [0, 0, 1], e: [1, 0, 0], w: [-1, 0, 0] }[dr];
    const fc = { n: [x, z - hd], s: [x, z + hd], e: [x + hw, z], w: [x - hw, z] }[dr];
    const along = (dr === 'n' || dr === 's') ? [1, 0] : [0, 1];
    const off = .03;
    const face = (cu, y0, y1, wd, key, c0, c1) => {
      const px = fc[0] + nrm[0] * off + along[0] * cu, pz = fc[1] + nrm[2] * off + along[1] * cu;
      const a = [px - along[0] * wd / 2, y0, pz - along[1] * wd / 2], bb = [px + along[0] * wd / 2, y0, pz + along[1] * wd / 2];
      B.quad(key, M, a, bb, [bb[0], y1, bb[2]], [a[0], y1, a[2]], nrm, c0, c1, 1, 1);
    };
    if (b.kind !== 'tower' && b.roof !== 'none') {
      face(0, 0, Math.min(2.0, h - .5), 1.1, 'plain', col('#2e1f14'), col('#4a3220'));
      face(0, Math.min(2.0, h - .5), Math.min(2.0, h - .5) + .12, 1.4, 'plain', col('#5a3d24'), col('#5a3d24'));
      const wl = ((dr === 'n' || dr === 's') ? w : d) / 2 - 1.5;
      if (wl > 1) for (const s of [-1, 1]) face(s * wl, 1.3, 2.3, .9, 'glow', col('#cf9a46'), col('#ffe9a0'));
    }
    // ventanas en las caras laterales
    if (b.kind !== 'tower' && b.roof !== 'none') {
      const o2 = { n: 's', s: 'n', e: 'w', w: 'e' }[dr];
      const nr2 = { n: [0, 0, -1], s: [0, 0, 1], e: [1, 0, 0], w: [-1, 0, 0] }[o2];
      const fc2 = { n: [x, z - hd], s: [x, z + hd], e: [x + hw, z], w: [x - hw, z] }[o2];
      const al2 = (o2 === 'n' || o2 === 's') ? [1, 0] : [0, 1];
      for (const cu of [-1, 1]) { const px = fc2[0] + nr2[0] * off + al2[0] * cu * 1.6, pz = fc2[1] + nr2[2] * off + al2[1] * cu * 1.6;
        const a = [px - al2[0] * .45, 1.3, pz - al2[1] * .45], bb = [px + al2[0] * .45, 1.3, pz + al2[1] * .45];
        B.quad('glow', M, a, bb, [bb[0], 2.2, bb[2]], [a[0], 2.2, a[2]], nr2, col('#cf9a46'), col('#ffe9a0'), 1, 1); }
    }
  }

  function tower(B, M, b) {
    const { x, y: z, w, d, h } = b, hw = w / 2, hd = d / 2, ov = .4, c = col('#ffffff'), rk = 'r_' + (b.roof || 'red');
    B.box(M, 'w_' + b.wall, null, x - hw, z - hd, x + hw, z + hd, 0, h, c);
    const rh = Math.max(hw, hd) * 1.5 + .6, ap = [x, h + rh, z], rc = col('#ffffff');
    const cs = [[x - hw - ov, z - hd - ov], [x + hw + ov, z - hd - ov], [x + hw + ov, z + hd + ov], [x - hw - ov, z + hd + ov]];
    for (let i = 0; i < 4; i++) { const a = cs[i], bb = cs[(i + 1) % 4], mx = (a[0] + bb[0]) / 2 - x, mz = (a[1] + bb[1]) / 2 - z, l = Math.hypot(mx, mz);
      B.tri(rk, M, [a[0], h - .1, a[1]], [bb[0], h - .1, bb[1]], ap, [mx / l * .6, .8, mz / l * .6], rc.clone().multiplyScalar(.8), rc.clone().multiplyScalar(.8), rc); }
    // almenas bajo el tejado: ventana de vigia
    B.quad('glow', M, [x - .35, h - 1.6, z + hd + .03], [x + .35, h - 1.6, z + hd + .03], [x + .35, h - .6, z + hd + .03], [x - .35, h - .6, z + hd + .03], [0, 0, 1], col('#cf9a46'), col('#ffe9a0'), 1, 1);
  }

  function wall(B, M, b) {
    const horiz = b.y1 === b.y2, th = b.th, h = b.h, c = col('#ffffff');
    const x0 = Math.min(b.x1, b.x2) - (horiz ? 0 : th / 2), x1 = Math.max(b.x1, b.x2) + (horiz ? 0 : th / 2);
    const z0 = Math.min(b.y1, b.y2) - (horiz ? th / 2 : 0), z1 = Math.max(b.y1, b.y2) + (horiz ? th / 2 : 0);
    B.box(M, 'w_cobble', 'w_stone', x0, z0, x1, z1, 0, h, c, col('#d8d4cc'));
    const len = horiz ? x1 - x0 : z1 - z0, n = Math.floor(len / 1.4);
    for (let i = 0; i < n; i += 1) { if (i % 2) continue; const t = x0 * horiz + z0 * !horiz + .35 + i * 1.4;
      for (const s of [-1, 1]) { const o = s * (th / 2 - .22);
        if (horiz) B.box(M, 'w_cobble', 'w_stone', t, z0 + th / 2 + o - .22, t + .8, z0 + th / 2 + o + .22, h, h + .7, c, col('#d8d4cc'));
        else B.box(M, 'w_cobble', 'w_stone', x0 + th / 2 + o - .22, t, x0 + th / 2 + o + .22, t + .8, h, h + .7, c, col('#d8d4cc')); } }
  }

  function ruin(B, M, b) {
    const { x, y: z, w, d, h } = b, hw = w / 2, hd = d / 2, long_ = w >= d, n = Math.max(1, Math.round((long_ ? w : d) / 2));
    for (let i = 0; i < n; i++) {
      const t = -((long_ ? w : d) / 2) + (i + .5) * ((long_ ? w : d) / n), hv = h * (.35 + .65 * hh(x + i, z)), gap = hh(z, i) < .18;
      if (gap) continue; const c = col(hh(i, x) < .4 ? '#8a9a78' : '#b6b2a6');
      if (long_) B.box(M, 'w_stone', 'w_stone', x + t - (w / n) / 2, z - hd, x + t + (w / n) / 2, z + hd, 0, hv, c);
      else B.box(M, 'w_stone', 'w_stone', x - hw, z + t - (d / n) / 2, x + hw, z + t + (d / n) / 2, 0, hv, c);
    }
  }

  MUNDO.buildBuildings = (list, M) => {
    const B = new Bucket();
    for (const b of list) {
      if (b.t === 'wall') wall(B, M, b);
      else if (b.t === 'tower') tower(B, M, b);
      else if (b.t === 'ruin') ruin(B, M, b);
      else if (b.t === 'keep') { house(B, M, b); for (const sx of [-1, 1]) for (const sz of [-1, 1]) tower(B, M, { x: b.x + sx * b.w / 2, y: b.y + sz * b.d / 2, w: 3, d: 3, h: b.h + 2.5, wall: 'stone', roof: 'dark' }); }
      else house(B, M, b);
    }
    return B.geoms();
  };
})();
