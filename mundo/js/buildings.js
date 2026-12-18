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


  /* ---- texturas pintadas por codigo, sin costuras (se dibuja cada elemento tambien envuelto) ---- */
  function rng(seed) { let s = seed | 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = (t + Math.imul(t ^ t >>> 7, 61 | t)) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const hexRgb = h => { const c = new T.Color(h); return [c.r * 255, c.g * 255, c.b * 255]; };
  const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const css = (c, k = 1, a = 1) => `rgba(${Math.max(0, Math.min(255, c[0] * k)) | 0},${Math.max(0, Math.min(255, c[1] * k)) | 0},${Math.max(0, Math.min(255, c[2] * k)) | 0},${a})`;
  function rrect(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function wrapped(g, S, x, y, w, h, fn) { for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { if (x + ox > S || x + ox + w < 0 || y + oy > S || y + oy + h < 0) continue; g.save(); g.translate(ox, oy); fn(); g.restore(); } }
  function speckle(g, S, r, n, a) { for (let i = 0; i < n; i++) { g.fillStyle = r() < .5 ? `rgba(0,0,0,${a * r()})` : `rgba(255,255,255,${a * r()})`; const x = r() * S, y = r() * S; g.fillRect(x, y, 1 + r() * 2.5, 1 + r() * 2.5); } }
  function roofCanvas(base, dark, light, seed) {
    const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), r = rng(seed);
    const B = hexRgb(base), D = hexRgb(dark), L = hexRgb(light);
    g.fillStyle = css(D); g.fillRect(0, 0, S, S);
    const rows = 8, cols = 6, th = S / rows, tw = S / cols;
    for (let row = 0; row < rows; row++) for (let i = 0; i < cols; i++) {
      const x = i * tw + (row % 2) * tw / 2, y = row * th, tint = mixc(B, r() < .5 ? L : D, r() * .38);
      wrapped(g, S, x, y, tw, th * 1.7, () => {
        const gr = g.createLinearGradient(0, y, 0, y + th * 1.5);
        gr.addColorStop(0, css(tint, .76)); gr.addColorStop(.35, css(tint, .98)); gr.addColorStop(.85, css(mixc(tint, L, .45), 1.02)); gr.addColorStop(1, css(tint, .8));
        g.fillStyle = gr; rrect(g, x + 1.2, y, tw - 2.4, th * 1.5, tw * .42); g.fill();
        g.lineWidth = 2; g.strokeStyle = css(D, .55, .75); g.stroke();
        g.strokeStyle = css(L, 1, .28); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + tw * .22, y + th * 1.2); g.quadraticCurveTo(x + tw * .5, y + th * 1.38, x + tw * .78, y + th * 1.2); g.stroke();
      });
    }
    speckle(g, S, r, 500, .09); return c;
  }
  function blockCanvas(base, mortar, rows, perRow, rad, seed, tintVar) {
    const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), r = rng(seed);
    const B = hexRgb(base), M = hexRgb(mortar);
    g.fillStyle = css(M); g.fillRect(0, 0, S, S);
    const rh = S / rows;
    for (let row = 0; row < rows; row++) {
      const n = perRow + (r() < .4 ? 1 : 0), cuts = []; let tot = 0;
      for (let i = 0; i < n; i++) { const w = .65 + r() * .7; cuts.push(w); tot += w; }
      let x = r() * 30;
      for (let i = 0; i < n; i++) {
        const w = cuts[i] / tot * S, tint = mixc(B, r() < .5 ? [255, 250, 235] : [40, 34, 28], r() * tintVar), y = row * rh;
        wrapped(g, S, x, y, w, rh, () => {
          const gr = g.createLinearGradient(0, y, 0, y + rh); gr.addColorStop(0, css(tint, 1.12)); gr.addColorStop(.5, css(tint, 1)); gr.addColorStop(1, css(tint, .84));
          g.fillStyle = gr; rrect(g, x + 2.2, y + 2.2, w - 4.4, rh - 4.4, rad); g.fill();
          g.strokeStyle = css([255, 255, 255], 1, .13); g.lineWidth = 1.4; g.beginPath(); g.moveTo(x + 4 + rad * .5, y + 3.4); g.lineTo(x + w - 4 - rad * .5, y + 3.4); g.stroke();
        });
        x += w;
      }
    }
    speckle(g, S, r, 900, .07); return c;
  }
  function plankCanvas(base, seam, seed) {
    const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), r = rng(seed);
    const B = hexRgb(base), M = hexRgb(seam), rows = 6, rh = S / rows;
    for (let row = 0; row < rows; row++) {
      const tint = mixc(B, r() < .5 ? [255, 220, 170] : [40, 24, 12], r() * .3), y = row * rh;
      const gr = g.createLinearGradient(0, y, 0, y + rh); gr.addColorStop(0, css(tint, 1.1)); gr.addColorStop(.5, css(tint, 1)); gr.addColorStop(1, css(tint, .82));
      g.fillStyle = gr; g.fillRect(0, y, S, rh);
      for (let k = 0; k < 16; k++) { g.strokeStyle = css(M, 1, .1 + r() * .1); g.lineWidth = .8 + r(); const yy = y + 4 + r() * (rh - 8), x0 = r() * S, len = 40 + r() * 110; g.beginPath(); g.moveTo(x0, yy); g.bezierCurveTo(x0 + len * .3, yy + (r() - .5) * 4, x0 + len * .7, yy + (r() - .5) * 4, x0 + len, yy); g.stroke(); if (x0 + len > S) { g.save(); g.translate(-S, 0); g.beginPath(); g.moveTo(x0, yy); g.lineTo(x0 + len, yy); g.stroke(); g.restore(); } }
      g.fillStyle = css(M, 1, .9); g.fillRect(0, y, S, 2.5); g.fillStyle = css([255, 255, 255], 1, .1); g.fillRect(0, y + 2.5, S, 1.5);
      const jx = r() * S; g.fillStyle = css(M, 1, .9); g.fillRect(jx, y, 2.5, rh);
      for (const nx of [jx - 8, jx + 10]) { g.fillStyle = css(M, .5, .9); g.beginPath(); g.arc((nx + S) % S, y + rh / 2, 2, 0, 7); g.fill(); }
    }
    speckle(g, S, r, 400, .07); return c;
  }

  MUNDO.makeBuildingMats = (TI) => {
    const mk = (src, rep, su, sv) => { const t = new T.Texture(src); t.generateMipmaps = true; t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; t.needsUpdate = true; return { tex: t, su, sv }; };
    const M = {};
    M.w_cobble = mk(blockCanvas('#b9ad98', '#6a5e4e', 8, 5, 11, 11, .3), 1, 3, 3);
    M.w_stone = mk(blockCanvas('#a9a59d', '#5a564e', 5, 3, 5, 23, .26), 1, 3.2, 3.2);
    M.w_plaster = mk(plaster(), 1, 4, 4);
    M.w_wood = mk(plankCanvas('#a06c3c', '#3e2814', 31), 1, 2.4, 2.4);
    M.w_sandstone = mk(blockCanvas('#dcb87c', '#8a6a3e', 6, 4, 6, 37, .24), 1, 3.2, 3.2);
    M.r_red = mk(roofCanvas('#d4693f', '#9c3c24', '#f4a674', 41), 1, 3.6, 2.6);
    M.r_dark = mk(roofCanvas('#8a8a9c', '#4c4c5a', '#b8b8ca', 43), 1, 3.6, 2.6);
    M.r_sand = mk(roofCanvas('#cc9a62', '#7a5230', '#efcc96', 47), 1, 3.6, 2.6);
    M.r_moss = mk(roofCanvas('#6a8a44', '#324624', '#a2c068', 53), 1, 3.6, 2.6);
    M.r_snow = mk(roofCanvas('#e2ebf7', '#8ea6c6', '#ffffff', 59), 1, 3.6, 2.6);
    M.r_none = M.w_stone;
    const out = {};
    for (const k in M) out[k] = { m: new T.MeshStandardMaterial({ map: M[k].tex, vertexColors: true, roughness: .92, metalness: 0 }), su: M[k].su, sv: M[k].sv };
    out.plain = { m: new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, metalness: 0 }), su: 1, sv: 1 };
    out.glow = { m: new T.MeshBasicMaterial({ vertexColors: true }), su: 1, sv: 1 };
    return out;
  };

  const WALLTINT = { cobble: '#ffffff', stone: '#f4f4f4', plaster: '#fff6e4', sandstone: '#ffffff', wood: '#ffffff' };
  const A = new T.Vector3(), Bv = new T.Vector3(), Cv = new T.Vector3(), Nv = new T.Vector3();

  class Bucket { constructor() { this.b = {}; }
    get(k) { return this.b[k] || (this.b[k] = { P: [], N: [], U: [], C: [] }); }
    /* quad p0..p3: p0->p1 es u (base), p0->p3 es v (alto). Orienta el cruce hacia la normal exterior n. cb/ct colores base/tope */
    quad(k, M, p0, p1, p2, p3, n, cb, ct, su, sv) {
      const e = this.get(k), s = M[k] || M.plain; su = su || s.su; sv = sv || s.sv;
      A.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]); Bv.set(p3[0] - p0[0], p3[1] - p0[1], p3[2] - p0[2]); Cv.crossVectors(A, Bv);
      const flip = Cv.dot(Nv.set(n[0], n[1], n[2])) < 0, lu = A.length() / su, lv = Bv.length() / sv;
      const vo = (this.vbase || 0) / sv, pts = [p0, p1, p2, p3], uv = [[0, vo], [lu, vo], [lu, vo + lv], [0, vo + lv]], cs = [cb, cb, ct, ct];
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
    box(M, kw, kt, x0, z0, x1, z1, y0, y1, c, ctop, bm) {
      const cb = c.clone().multiplyScalar(bm == null ? .7 : bm), ct = c;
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
    if (b.kind !== 'ruin') {   // zocalo de piedra, vigas de esquina y cornisa
      B.box(M, 'w_stone', 'plain', x - hw - .07, z - hd - .07, x + hw + .07, z + hd + .07, 0, .5, col('#ffffff'), col('#a29e94'));
      if (b.wall === 'plaster' || b.wall === 'wood') for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const cx = x + sx * hw, cz = z + sz * hd; B.box(M, 'plain', 'plain', Math.min(cx, cx - sx * .24) - .03 * (sx > 0 ? -1 : 1) * 0 - (sx > 0 ? -.03 : .03), Math.min(cz, cz - sz * .24) - (sz > 0 ? -.03 : .03), Math.max(cx, cx - sx * .24) + (sx > 0 ? .03 : -.03), Math.max(cz, cz - sz * .24) + (sz > 0 ? .03 : -.03), 0, h, col('#4a3220'));
      }
      B.box(M, 'plain', 'plain', x - hw - .06, z - hd - .06, x + hw + .06, z + hd + .06, h - .34, h + .02, col('#5a4632'));
    }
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
        B.box(M, 'w_stone', 'plain', cx - .35, cz - .35, cx + .35, cz + .35, h + rh * .35, h + rh + .8, col('#ffffff'), col('#6a625a'));
      }
      const rcap = col('#3a2a22');
      if (ridgeX) B.box(M, 'plain', 'plain', x - A_, z - .1, x + A_, z + .1, h + rh - .08, h + rh + .1, rcap); else B.box(M, 'plain', 'plain', x - .1, z - A_, x + .1, z + A_, h + rh - .08, h + rh + .1, rcap);
    } else {   // ruina: borde irregular
      B.quad('plain', M, [x - hw, h, z + hd], [x + hw, h, z + hd], [x + hw, h, z - hd], [x - hw, h, z - hd], [0, 1, 0], wallTint, wallTint);
    }
    // puerta y ventanas
    const dr = b.door || 's', nrm = { n: [0, 0, -1], s: [0, 0, 1], e: [1, 0, 0], w: [-1, 0, 0] }[dr];
    const fc = { n: [x, z - hd], s: [x, z + hd], e: [x + hw, z], w: [x - hw, z] }[dr];
    const along = (dr === 'n' || dr === 's') ? [1, 0] : [0, 1];
    const off = .03;
    const face = (cu, y0, y1, wd, key, c0, c1, o) => {
      const of = o == null ? off : o;
      const px = fc[0] + nrm[0] * of + along[0] * cu, pz = fc[1] + nrm[2] * of + along[1] * cu;
      const a = [px - along[0] * wd / 2, y0, pz - along[1] * wd / 2], bb = [px + along[0] * wd / 2, y0, pz + along[1] * wd / 2];
      B.quad(key, M, a, bb, [bb[0], y1, bb[2]], [a[0], y1, a[2]], nrm, c0, c1, 1, 1);
    };
    if (b.kind !== 'tower' && b.roof !== 'none') {
      const dh = Math.min(2.0, h - .5);
      face(0, 0, dh + .16, 1.5, 'plain', col('#33210f'), col('#4a3220'), .02);
      face(0, 0, dh, 1.14, 'w_wood', col('#ffffff'), col('#ffffff'));
      face(.36, .9, 1.0, .1, 'plain', col('#c8a050'), col('#e8c878'), .05);
      const wl = ((dr === 'n' || dr === 's') ? w : d) / 2 - 1.5;
      if (wl > 1) for (const s of [-1, 1]) { face(s * wl, 1.2, 2.4, 1.1, 'plain', col('#3a2616'), col('#4a3220'), .02); face(s * wl, 1.3, 2.3, .9, 'glow', col('#cf9a46'), col('#ffe9a0')); face(s * wl, 1.12, 1.2, 1.3, 'plain', col('#8d8a82'), col('#b0ada4'), .05); }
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


  /* ---------- edificios con interior (dos capas) ----------
     shell  (siempre visible): muros bajos hasta CUT con corte a la vista, marco de puerta, zocalo, tabiques interiores.
     roof   (exterior_roof, se desvanece al entrar): muros altos, dintel, ventanas, estandartes, tejado, chimenea, aleros. */
  const CUT = 1.3, WT = .7, DOORH = 2.3;
  function bld(B, R, M, b) {
    const { x0, y0, w, d, h } = b, x1 = x0 + w, z1 = y0 + d, cx = x0 + w / 2, cz = y0 + d / 2;
    const kw = 'w_' + b.wall, wt = col(b.wc || WALLTINT[b.wall] || '#fff'), white = col('#ffffff'), capc = col('#d9d1bf'), dark = col('#4a3220'), dark2 = col('#5a4632');
    const dn = b.door === 'n', dz0 = dn ? y0 : z1 - WT, dz1 = dn ? y0 + WT : z1, g0 = x0 + b.dt, g1 = g0 + b.dw;
    const segs = [];
    const horiz = (za, zb, door) => { if (!door) segs.push([x0, za, x1, zb, 'h']); else { segs.push([x0, za, g0, zb, 'h']); segs.push([g1, za, x1, zb, 'h']); } };
    horiz(y0, y0 + WT, dn); horiz(z1 - WT, z1, !dn);
    segs.push([x0, y0 + WT, x0 + WT, z1 - WT, 'v']); segs.push([x1 - WT, y0 + WT, x1, z1 - WT, 'v']);
    // ---- shell
    for (const s of segs) {
      B.box(M, kw, 'plain', s[0], s[1], s[2], s[3], 0, CUT, wt, capc, .72);
      B.box(M, 'w_stone', 'plain', s[0] - .07, s[1] - .07, s[2] + .07, s[3] + .07, 0, .5, white, col('#a29e94'));
    }
    for (const p of (b.parts || [])) B.box(M, kw === 'w_stone' ? 'w_stone' : 'w_wood', 'plain', p[0], p[1], p[2], p[3], 0, CUT, col(kw === 'w_stone' ? '#ffffff' : '#e8d8c0'), capc, .78);
    // marco de puerta (parte baja)
    for (const [a, c] of [[g0, g0 + .18], [g1 - .18, g1]]) B.box(M, 'plain', 'plain', a, dz0 - .05, c, dz1 + .05, 0, CUT, dark, dark2);
    if (b.wall === 'plaster' || b.wall === 'wood') for (const sx of [0, 1]) for (const sz of [0, 1]) { const px = sx ? x1 - .24 : x0, pz = sz ? z1 - .24 : y0; B.box(M, 'plain', 'plain', px - .03, pz - .03, px + .27, pz + .27, 0, CUT, dark, dark2); }
    // ---- capa del techo
    R.vbase = CUT;
    for (const s of segs) R.box(M, kw, null, s[0], s[1], s[2], s[3], CUT, h, wt, null, 1);
    R.box(M, kw, null, g0, dz0, g1, dz1, DOORH, h, wt, null, 1);                                 // dintel
    R.box(M, 'plain', 'plain', g0 - .05, dz0 - .06, g1 + .05, dz1 + .06, DOORH, DOORH + .26, dark, dark2);
    for (const [a, c] of [[g0, g0 + .18], [g1 - .18, g1]]) R.box(M, 'plain', 'plain', a, dz0 - .05, c, dz1 + .05, CUT, DOORH, dark, dark2, 1);
    R.vbase = 0;
    R.box(M, 'plain', 'plain', x0 - .07, y0 - .07, x1 + .07, y0, h - .34, h, dark2, dark2, 1); R.box(M, 'plain', 'plain', x0 - .07, z1, x1 + .07, z1 + .07, h - .34, h, dark2, dark2, 1);
    R.box(M, 'plain', 'plain', x0 - .07, y0, x0, z1, h - .34, h, dark2, dark2, 1); R.box(M, 'plain', 'plain', x1, y0, x1 + .07, z1, h - .34, h, dark2, dark2, 1);
    if (b.wall === 'plaster' || b.wall === 'wood') for (const sx of [0, 1]) for (const sz of [0, 1]) { const px = sx ? x1 - .24 : x0, pz = sz ? z1 - .24 : y0; R.box(M, 'plain', 'plain', px - .03, pz - .03, px + .27, pz + .27, CUT, h, dark, dark2, 1); }
    // ventanas
    const win = (pos, ya, yb, wd, ax, az, nx, nz, o) => {
      const px = pos[0] + nx * o, pz = pos[1] + nz * o, a = [px - ax * wd / 2, ya, pz - az * wd / 2], bb = [px + ax * wd / 2, ya, pz + az * wd / 2];
      return [a, bb, [bb[0], yb, bb[2]], [a[0], yb, a[2]]];
    };
    const wy0 = 1.75, wy1 = Math.min(3.0, h - .7);
    const addWin = (pos, ax, az, nx, nz) => {
      let q = win(pos, wy0 - .12, wy1 + .12, 1.14, ax, az, nx, nz, .012); R.quad('plain', M, q[0], q[1], q[2], q[3], [nx, 0, nz], dark, dark2, 1, 1);
      q = win(pos, wy0, wy1, .9, ax, az, nx, nz, .03); R.quad('glow', M, q[0], q[1], q[2], q[3], [nx, 0, nz], col('#cf9a46'), col('#ffe9a0'), 1, 1);
      q = win(pos, wy0 - .2, wy0 - .1, 1.3, ax, az, nx, nz, .06); R.quad('plain', M, q[0], q[1], q[2], q[3], [nx, 0, nz], col('#8d8a82'), col('#b0ada4'), 1, 1);
    };
    for (let x = x0 + 2.2; x < x1 - 1.6; x += 3.3) {
      if (!dn || Math.abs(x - (g0 + g1) / 2) > b.dw / 2 + 1.1) addWin([x, y0], 1, 0, 0, -1);
      if (dn || Math.abs(x - (g0 + g1) / 2) > b.dw / 2 + 1.1) addWin([x, z1], 1, 0, 0, 1);
    }
    for (let z = y0 + 2.2; z < z1 - 1.6; z += 3.3) { addWin([x0, z], 0, 1, -1, 0); addWin([x1, z], 0, 1, 1, 0); }
    // estandartes junto a la puerta
    if (b.ban) for (const [xx, s] of [[g0 - .75, 0], [g1 + .75, 1]]) {
      const zf = dn ? y0 - .06 : z1 + .06, nz = dn ? -1 : 1;
      R.quad('plain', M, [xx - .34, 2.0, zf], [xx + .34, 2.0, zf], [xx + .34, 3.55, zf], [xx - .34, 3.55, zf], [0, 0, nz], col(b.ban[0]).multiplyScalar(.8), col(b.ban[1]), 1, 1);
      R.quad('plain', M, [xx - .34, 2.0, zf], [xx, 1.62, zf], [xx + .34, 2.0, zf], [xx, 2.0, zf], [0, 0, nz], col(b.ban[0]).multiplyScalar(.8), col(b.ban[0]).multiplyScalar(.8), 1, 1);
      if (b.emb) R.quad('plain', M, [xx - .15, 2.6, zf + nz * .01], [xx + .15, 2.6, zf + nz * .01], [xx + .15, 3.0, zf + nz * .01], [xx - .15, 3.0, zf + nz * .01], [0, 0, nz], col(b.emb), col(b.emb), 1, 1);
      R.box(M, 'plain', 'plain', xx - .42, zf - .04 * nz - .03, xx + .42, zf - .04 * nz + .03, 3.55, 3.66, col('#c8a050'), col('#e8c878'), 1);
    }
    // hoja de puerta entreabierta + cerradura (casas)
    if (b.leaf) {
      const hx = g0 + .1, zf = dn ? y0 : z1, sg = dn ? -1 : 1, L = b.dw * .92, ang = 1.15, ex = hx + Math.cos(ang) * L, ez = zf + sg * Math.sin(ang) * L;
      const ddx = ex - hx, ddz = ez - zf, ll = Math.hypot(ddx, ddz), n1 = [-ddz / ll, 0, ddx / ll], n2 = [ddz / ll, 0, -ddx / ll];
      for (const nn of [n1, n2]) R.quad('w_wood', M, [hx, 0, zf], [ex, 0, ez], [ex, 2.1, ez], [hx, 2.1, zf], nn, col('#ffffff'), col('#ffffff'), 1, 1);
      R.box(M, 'plain', 'plain', ex - .06, ez - .06, ex + .06, ez + .06, .95, 1.15, col('#2c2d34'), col('#8a8a96'), 1);
    }
    // tejado a dos aguas
    const hw = w / 2, hd = d / 2, ov = .45, rk = 'r_' + b.roof, rc = col(b.rc || '#ffffff'), rh = Math.min(hw, hd) * .85 + .4, ridgeX = w >= d;
    const P = (a, y, v) => ridgeX ? [cx + a, y, cz + v] : [cx + v, y, cz + a], Nn = s => ridgeX ? [0, .75, s * .65] : [s * .65, .75, 0];
    const A_ = (ridgeX ? hw : hd) + ov, V_ = (ridgeX ? hd : hw) + ov, gab = ridgeX ? hd : hw, wb = wt.clone().multiplyScalar(.68);
    for (const s of [-1, 1]) R.quad(rk, M, P(-A_, h - .08, s * V_), P(A_, h - .08, s * V_), P(A_, h + rh, 0), P(-A_, h + rh, 0), Nn(s), rc.clone().multiplyScalar(.78), rc);
    for (const s of [-1, 1]) R.tri(kw, M, P(s * (ridgeX ? hw : hd), h, -gab), P(s * (ridgeX ? hw : hd), h, gab), P(s * (ridgeX ? hw : hd), h + rh, 0), ridgeX ? [s, 0, 0] : [0, 0, s], wb, wb, wt);
    if (b.chim) { const chx = cx + (ridgeX ? hw * .5 : 0), chz = cz + (ridgeX ? 0 : hd * .5); R.box(M, 'w_stone', 'plain', chx - .4, chz - .4, chx + .4, chz + .4, h + rh * .3, h + rh + 1.0, col('#ffffff'), col('#5a524a')); R.box(M, 'plain', 'plain', chx - .5, chz - .5, chx + .5, chz + .5, h + rh + .9, h + rh + 1.1, col('#6a625a'), col('#8a8278')); }
    if (b.spire) { const sy = h + rh - .05, sw = Math.min(1.5, Math.min(hw, hd) * .4), ap = [cx, sy + 3.6, cz], sc = [[cx - sw, cz - sw], [cx + sw, cz - sw], [cx + sw, cz + sw], [cx - sw, cz + sw]], rr = col('#ffffff');
      for (let i = 0; i < 4; i++) { const a = sc[i], bb = sc[(i + 1) % 4], mx = (a[0] + bb[0]) / 2 - cx, mz = (a[1] + bb[1]) / 2 - cz, l = Math.hypot(mx, mz);
        R.tri('r_dark', M, [a[0], sy, a[1]], [bb[0], sy, bb[1]], ap, [mx / l * .6, .8, mz / l * .6], rr.clone().multiplyScalar(.8), rr.clone().multiplyScalar(.8), rr); }
      R.box(M, 'plain', 'plain', cx - .12, cz - .12, cx + .12, cz + .12, sy + 3.5, sy + 4.1, col('#c8a050'), col('#f0d070'), 1); }
    const rcap = col('#3a2a22');
    if (ridgeX) R.box(M, 'plain', 'plain', cx - A_, cz - .1, cx + A_, cz + .1, h + rh - .08, h + rh + .1, rcap); else R.box(M, 'plain', 'plain', cx - .1, cz - A_, cx + .1, cz + A_, h + rh - .08, h + rh + .1, rcap);
  }

  MUNDO.buildBuildings = (list, M) => {
    const B = new Bucket(), roofs = [];
    for (const b of list) {
      if (b.t === 'bld') { const R = new Bucket(); bld(B, R, M, b); roofs.push({ b, geoms: R.geoms() }); }
      else if (b.t === 'wall') wall(B, M, b);
      else if (b.t === 'tower') tower(B, M, b);
      else if (b.t === 'ruin') ruin(B, M, b);
      else if (b.t === 'keep') { house(B, M, b); for (const sx of [-1, 1]) for (const sz of [-1, 1]) tower(B, M, { x: b.x + sx * b.w / 2, y: b.y + sz * b.d / 2, w: 3, d: 3, h: b.h + 2.5, wall: 'stone', roof: 'dark' }); }
      else house(B, M, b);
    }
    return { main: B.geoms(), roofs };
  };
})();
