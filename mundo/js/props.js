/* Constructores de props por codigo (low-poly pintado): cada uno devuelve una BufferGeometry con color por vertice.
   Se instancian con InstancedMesh por chunk. Sin contorno negro: la forma se lee por color y sombra de contacto. */
(function () {
  const T = THREE;
  const hash3 = (x, y, z) => { let h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); };
  const col = h => new T.Color(h);
  const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3(), _v = new T.Vector3(), _n = new T.Vector3();

  class GB {
    constructor() { this.P = []; this.N = []; this.C = []; this.K = []; }
    autoKind(c, type) {
      if (typeof type === 'number') return type;
      if (type == null) return 0;
      const hsl = {}; c.getHSL(hsl); const h = hsl.h * 360, sa = hsl.s, l = hsl.l;
      if (l > .86 || l < .1) return 0;
      const green = h > 70 && h < 170 && sa > .2;
      if (type === 'blob') { if (green) return 3; if (sa < .5 && l < .8) return 4; return 0; }
      if (green) return 3;
      if (h > 28 && h < 60 && sa > .6 && l > .55) return 8;          // farol: emisivo
      if (h > 12 && h < 45 && sa > .25 && l < .62) return 1;         // madera (cajas, tablones) ; cilindros: duelas/corteza
      if (sa < .22 && l > .28) return 2;                             // piedra
      return 0;
    }
    push(geo, m4, c0, c1, jit = .07, kind) {
      const g = geo.index ? geo.toNonIndexed() : geo;
      const pos = g.attributes.position, nor = g.attributes.normal;
      g.computeBoundingBox();
      const bb = g.boundingBox, hgt = (bb.max.y - bb.min.y) || 1;
      const nm = new T.Matrix3().getNormalMatrix(m4);
      const a = col(c0), b = col(c1);
      let kd = this.autoKind(a, kind); if (kd === 1 && kind === 'cyl') kd = 6;
      for (let i = 0; i < pos.count; i++) {
        _v.fromBufferAttribute(pos, i);
        _n.fromBufferAttribute(nor, i);
        const t = Math.min(1, Math.max(0, (_v.y - bb.min.y) / hgt));
        const j = 1 + (hash3(_v.x * 3.1, _v.y * 3.1, _v.z * 3.1) - .5) * 2 * jit;
        this.C.push((a.r + (b.r - a.r) * t) * j, (a.g + (b.g - a.g) * t) * j, (a.b + (b.b - a.b) * t) * j);
        _v.applyMatrix4(m4); _n.applyMatrix3(nm).normalize();
        this.P.push(_v.x, _v.y, _v.z); this.N.push(_n.x, _n.y, _n.z); this.K.push(kd);
      }
    }
    mat(x, y, z, sx, sy, sz, rx, ry, rz) {
      _e.set(rx || 0, ry || 0, rz || 0, 'YXZ'); _q.setFromEuler(_e); _p.set(x, y, z); _s.set(sx, sy, sz);
      return _m.compose(_p, _q, _s).clone();
    }
    /* blob organico (icosaedro desplazado, normales radiales = sombreado suave) */
    blob(r, x, y, z, c0, c1, o = {}) {
      const g = new T.IcosahedronGeometry(1, o.detail == null ? 1 : o.detail);
      const pos = g.attributes.position, nor = g.attributes.normal, disp = o.disp == null ? .22 : o.disp;
      for (let i = 0; i < pos.count; i++) {
        _v.fromBufferAttribute(pos, i).normalize();
        const f = 1 + (hash3(_v.x * 2.3 + (o.seed || 0), _v.y * 2.3, _v.z * 2.3) - .5) * disp;
        nor.setXYZ(i, _v.x, _v.y, _v.z); pos.setXYZ(i, _v.x * f, _v.y * f, _v.z * f);
      }
      this.push(g, this.mat(x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), o.rx, o.ry, o.rz), c0, c1, o.jit == null ? .09 : o.jit, o.k != null ? o.k : (disp < .12 ? 0 : 'blob'));
    }
    /* cilindro/cono con la base en y */
    cyl(rt, rb, h, seg, x, y, z, c0, c1, o = {}) {
      const g = new T.CylinderGeometry(rt, rb, h, seg, 1, !!o.open);
      g.translate(0, h / 2, 0);
      this.push(g, this.mat(x, y, z, 1, 1, 1, o.rx, o.ry, o.rz), c0, c1, o.jit == null ? .06 : o.jit, o.k != null ? o.k : 'cyl');
    }
    box(w, h, d, x, y, z, c0, c1, o = {}) {
      const g = new T.BoxGeometry(w, h, d); g.translate(0, h / 2, 0);
      this.push(g, this.mat(x, y, z, 1, 1, 1, o.rx, o.ry, o.rz), c0, c1, o.jit == null ? .05 : o.jit, o.k != null ? o.k : 'box');
    }
    geo() {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3));
      g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(this.C, 3));
      g.setAttribute('kind', new T.Float32BufferAttribute(this.K, 1));
      g.computeBoundingSphere();
      return g;
    }
  }

  const B = {};
  const greens = ['#3a7a2c', '#8dc24a'];
  B.oak = () => { const g = new GB(); g.cyl(.13, .2, 1.4, 7, 0, 0, 0, '#4c3322', '#6e4a2e');
    g.blob(.95, 0, 1.95, 0, '#2f6a2a', '#86bd46', { sy: .85, seed: 1 }); g.blob(.7, .62, 1.5, .25, '#2f6a2a', '#7cb843', { seed: 2 });
    g.blob(.66, -.58, 1.55, -.3, '#2c6428', '#78b440', { seed: 3 }); g.blob(.52, .1, 2.55, -.12, '#3a7a2e', '#9fd157', { seed: 4 }); return g.geo(); };
  B.pine = () => { const g = new GB(); g.cyl(.1, .16, .8, 6, 0, 0, 0, '#4a3322', '#5e4430');
    g.cyl(0, 1.05, 1.2, 9, 0, .5, 0, '#1d5236', '#3c8248'); g.cyl(0, .8, 1.1, 9, 0, 1.25, 0, '#1f5a3a', '#44894c'); g.cyl(0, .55, 1.0, 9, 0, 1.95, 0, '#22623e', '#4e9654'); return g.geo(); };
  B.pine_snow = () => { const g = new GB(); g.cyl(.1, .16, .8, 6, 0, 0, 0, '#4a3322', '#5e4430');
    g.cyl(0, 1.05, 1.2, 9, 0, .5, 0, '#2a5c44', '#e8f0fa'); g.cyl(0, .8, 1.1, 9, 0, 1.25, 0, '#2e6a4c', '#f0f6ff'); g.cyl(0, .55, 1.0, 9, 0, 1.95, 0, '#33724f', '#ffffff'); return g.geo(); };
  B.dead_tree = () => { const g = new GB(); g.cyl(.07, .2, 2.0, 6, 0, 0, 0, '#3e342e', '#6a5c50');
    g.cyl(.03, .09, 1.0, 5, 0, 1.2, 0, '#42382f', '#6a5c50', { rz: -.9, ry: .4 }); g.cyl(.03, .08, .9, 5, 0, 1.0, 0, '#42382f', '#6a5c50', { rz: .8, ry: 2.2 });
    g.cyl(.02, .06, .7, 5, 0, 1.6, 0, '#42382f', '#6a5c50', { rz: -.6, ry: 4.0 }); return g.geo(); };
  B.cactus = () => { const g = new GB(); g.cyl(.17, .19, 1.45, 8, 0, 0, 0, '#3f8238', '#78b04e'); g.blob(.17, 0, 1.45, 0, '#6aa44a', '#86bd5a', { disp: .05, jit: .04 });
    g.cyl(.1, .11, .5, 7, .2, .55, 0, '#3f8238', '#6aa44a', { rz: -1.5708 }); g.cyl(.1, .1, .6, 7, .62, .55, 0, '#3f8238', '#78b04e'); g.blob(.1, .62, 1.15, 0, '#6aa44a', '#86bd5a', { disp: .05, jit: .03 });
    g.cyl(.09, .1, .45, 7, -.2, .8, 0, '#3f8238', '#6aa44a', { rz: 1.5708 }); g.cyl(.09, .09, .5, 7, -.58, .8, 0, '#3f8238', '#78b04e'); g.blob(.09, -.58, 1.3, 0, '#6aa44a', '#86bd5a', { disp: .05, jit: .03 });
    g.blob(.06, .05, 1.62, .08, '#e8668a', '#ff8aa8', { disp: 0, jit: 0 }); return g.geo(); };
  B.cactus_small = () => { const g = new GB(); g.blob(.28, 0, .18, 0, '#3f8238', '#7ab552', { sy: .8, disp: .1 }); g.blob(.2, .3, .12, .1, '#3f8238', '#7ab552', { sy: .8, disp: .1 });
    g.blob(.05, 0, .5, 0, '#e8b84a', '#ffd86a', { disp: 0, jit: 0 }); return g.geo(); };
  const rockB = (c0, c1, c2) => () => { const g = new GB(); g.blob(.62, 0, .32, 0, c0, c1, { sy: .8, sx: 1.05, disp: .42, seed: 3, jit: .1 }); g.blob(.3, .55, .15, .25, c0, c1, { sy: .8, disp: .4, seed: 9, jit: .1 });
    if (c2) g.blob(.4, 0, .6, 0, c2, c2, { sy: .42, disp: .3, seed: 4, jit: .06 }); return g.geo(); };
  B.rock = rockB('#5e5e64', '#a6a49e'); B.rock_sand = rockB('#9c7e52', '#d9b97c'); B.rock_snow = rockB('#656a74', '#b8bcc6', '#f4f8ff'); B.rock_moss = rockB('#575c58', '#9a9d94', '#5f8a45');
  B.ice_spike = () => { const g = new GB(); g.cyl(0, .22, 1.5, 6, 0, 0, 0, '#7cc0ea', '#eaf9ff'); g.cyl(0, .16, 1.0, 6, .25, 0, .1, '#86c6ee', '#eaf9ff', { rz: -.22 }); g.cyl(0, .14, .8, 6, -.22, 0, -.1, '#86c6ee', '#eaf9ff', { rz: .28 }); return g.geo(); };
  B.bush = () => { const g = new GB(); g.blob(.42, 0, .28, 0, '#2f6a2a', '#7ab544', { sy: .8, seed: 5 }); g.blob(.3, .34, .22, .1, '#2f6a2a', '#86c04a', { sy: .8, seed: 6 }); g.blob(.28, -.3, .2, -.1, '#2c6428', '#78b440', { sy: .8, seed: 7 });
    g.blob(.05, .1, .62, .2, '#f06a8a', '#ff8aa8', { disp: 0, jit: 0 }); g.blob(.05, -.2, .5, -.2, '#fff0a0', '#fff0a0', { disp: 0, jit: 0 }); return g.geo(); };
  B.bush_dark = () => { const g = new GB(); g.blob(.42, 0, .28, 0, '#1f3f26', '#4d7a3c', { sy: .8, seed: 5 }); g.blob(.3, .3, .2, .1, '#1f3f26', '#5a8844', { sy: .8, seed: 6 }); return g.geo(); };
  B.flowers = () => { const g = new GB(); const cs = ['#ffffff', '#ffe066', '#ff8aa8', '#8ab8ff', '#ffb25a'];
    for (let i = 0; i < 6; i++) { const a = i * 2.4, r = .1 + (i % 3) * .1, x = Math.cos(a) * r, z = Math.sin(a) * r; g.cyl(.012, .012, .2, 4, x, 0, z, '#3f7a30', '#5a9a3a'); g.blob(.055, x, .24, z, cs[i % 5], cs[i % 5], { disp: .1, jit: .05 }); } return g.geo(); };
  const tuft = (a, b) => () => { const g = new GB(); for (let i = 0; i < 6; i++) { const ang = i * 1.05; g.cyl(0, .03, .34 + (i % 3) * .1, 4, Math.cos(ang) * .06, 0, Math.sin(ang) * .06, a, b, { rz: Math.cos(ang) * .35, rx: Math.sin(ang) * .35 }); } return g.geo(); };
  B.grass_tuft = tuft('#3f7a30', '#9ed05a'); B.dune_tuft = tuft('#a08440', '#e0c474');
  B.snow_mound = () => { const g = new GB(); g.blob(.5, 0, .05, 0, '#cfe0f2', '#ffffff', { sy: .4, disp: .18, seed: 8 }); g.blob(.3, .4, .03, .1, '#cfe0f2', '#ffffff', { sy: .4, disp: .18, seed: 2 }); return g.geo(); };
  B.reeds = () => { const g = new GB(); for (let i = 0; i < 8; i++) { const a = i * 2.1, r = .08 + (i % 4) * .07, h = .8 + (i % 3) * .3; g.cyl(0, .025, h, 4, Math.cos(a) * r, 0, Math.sin(a) * r, '#6a7a3a', '#b4c060', { rz: Math.cos(a) * .12, rx: Math.sin(a) * .12 });
      if (i % 3 === 0) g.cyl(.04, .04, .16, 5, Math.cos(a) * r, h - .08, Math.sin(a) * r, '#5a3a22', '#7a5230'); } return g.geo(); };
  B.mushroom_big = () => { const g = new GB(); g.cyl(.14, .2, .9, 7, 0, 0, 0, '#cfc2a0', '#f2e8cc'); g.blob(.75, 0, 1.05, 0, '#6a3a98', '#b57ae0', { sy: .5, disp: .1 });
    for (let i = 0; i < 5; i++) { const a = i * 1.3; g.blob(.09, Math.cos(a) * .42, 1.28 + (i % 2) * .05, Math.sin(a) * .42, '#f2e8cc', '#f2e8cc', { disp: 0, jit: 0 }); } return g.geo(); };
  B.stump = () => { const g = new GB(); g.cyl(.32, .4, .5, 9, 0, 0, 0, '#4c3322', '#7a5634'); g.cyl(.3, .3, .02, 9, 0, .5, 0, '#b88a56', '#d4a870'); return g.geo(); };
  B.log = () => { const g = new GB(); g.cyl(.2, .22, 1.7, 8, -.8, .22, 0, '#4c3322', '#7a5634', { rz: -1.5708 }); g.blob(.2, .1, .3, .12, '#3f7a30', '#7ab544', { sy: .5 }); return g.geo(); };
  B.bone = () => { const g = new GB(); g.cyl(.04, .04, .7, 5, 0, .04, 0, '#d8ccb0', '#f2ead4', { rz: -1.5708, ry: .6 }); g.cyl(.04, .04, .5, 5, .1, .08, .1, '#d8ccb0', '#f2ead4', { rz: -1.5708, ry: -.9 }); g.blob(.16, -.3, .14, .2, '#d8ccb0', '#f2ead4', { sy: .85, disp: .1 }); return g.geo(); };
  B.pillar = () => { const g = new GB(); g.box(.95, .22, .95, 0, 0, 0, '#6a6a64', '#8c8a82'); g.cyl(.36, .42, 1.9, 9, 0, .22, 0, '#76766e', '#b8b4a6'); g.cyl(.45, .4, .14, 9, 0, 2.12, 0, '#8a8a82', '#bcb8aa');
    g.blob(.38, 0, .32, 0, '#4f7a3a', '#5f8a45', { sy: .35, disp: .3, jit: .08 }); return g.geo(); };
  B.fountain = () => { const g = new GB(); g.cyl(2.3, 2.4, .55, 22, 0, 0, 0, '#8e887c', '#c4beb0', { open: true }); g.cyl(1.9, 1.9, .55, 22, 0, 0, 0, '#9a9488', '#b8b2a4', { open: true });
    { const r = new T.RingGeometry(1.9, 2.3, 22).rotateX(-Math.PI / 2); g.push(r, g.mat(0, .55, 0, 1, 1, 1), '#c8c2b4', '#d6d0c2', .04, 2); }
    { const r = new T.CircleGeometry(1.92, 22).rotateX(-Math.PI / 2); g.push(r, g.mat(0, .36, 0, 1, 1, 1), '#1c5a96', '#2c7cba', .03, 7); }
    g.cyl(.45, .55, 1.05, 10, 0, .4, 0, '#8e887c', '#c4beb0'); g.cyl(1.0, .5, .3, 14, 0, 1.4, 0, '#8e887c', '#c8c2b4'); g.cyl(.95, .95, .03, 14, 0, 1.68, 0, '#2a74b0', '#4a9ed4', { jit: .02, k: 7 });
    g.cyl(.07, .22, 1.0, 8, 0, 1.68, 0, '#7cc4ee', '#e8faff', { jit: .03 }); g.blob(.2, 0, 2.7, 0, '#9ad4f4', '#f0fcff', { disp: .1 }); return g.geo(); };
  B.well = () => { const g = new GB(); g.cyl(.95, 1.0, .75, 12, 0, 0, 0, '#8e887c', '#c4beb0'); g.cyl(.72, .72, .02, 12, 0, .74, 0, '#151a22', '#151a22');
    g.cyl(.06, .06, 1.7, 6, -.9, 0, 0, '#5a3d24', '#7a5634'); g.cyl(.06, .06, 1.7, 6, .9, 0, 0, '#5a3d24', '#7a5634'); g.cyl(.04, .04, 1.8, 6, 0, 1.55, 0, '#5a3d24', '#7a5634', { rz: 1.5708, rx: 0 });
    g.cyl(0, 1.25, .5, 4, 0, 1.7, 0, '#8a3a2e', '#c4604a', { ry: .785 }); return g.geo(); };
  B.lamp = () => { const g = new GB(); g.cyl(.06, .09, 2.3, 6, 0, 0, 0, '#2a2622', '#4a4540'); g.cyl(.16, .1, .14, 6, 0, 2.2, 0, '#2a2622', '#4a4540'); g.box(.4, .42, .4, 0, 2.3, 0, '#e8b050', '#ffe9a0', { jit: .02 }); g.cyl(0, .22, .16, 4, 0, 2.72, 0, '#3a2a22', '#5a463a', { ry: .785 }); return g.geo(); };
  const stall = (c1, c2) => () => { const g = new GB();
    g.box(2.7, .7, .9, 0, 0, .35, '#7a5230', '#a87a48'); g.box(2.8, .08, 1.0, 0, .7, .35, '#a07044', '#c89a60');
    for (const x of [-1.4, 1.4]) { g.cyl(.05, .05, 2.2, 5, x, 0, -.2, '#5a3d24', '#7a5634'); g.cyl(.05, .05, 1.8, 5, x, 0, 1.0, '#5a3d24', '#7a5634'); }
    const n = 8, w = 3.0 / n;
    for (let i = 0; i < n; i++) { const c = i % 2 ? c1 : c2; const x0 = -1.5 + i * w; const p = new T.PlaneGeometry(w, 1.6, 1, 1); p.translate(0, .8, 0);
      const gm = g.mat(x0 + w / 2, 0, 0, 1, 1, 1, .0, 0, 0); // quad inclinado
      const a = new T.BufferGeometry(); const y0 = 2.2, y1 = 1.75, z0 = -.25, z1 = 1.25;
      const vs = [x0, y0, z0, x0 + w, y0, z0, x0 + w, y1, z1, x0, y0, z0, x0 + w, y1, z1, x0, y1, z1];
      a.setAttribute('position', new T.Float32BufferAttribute(vs, 3)); a.computeVertexNormals();
      g.push(a, new T.Matrix4(), c, c, .03, 5); }
    for (let i = 0; i < n; i++) { const c = i % 2 ? c1 : c2; const x0 = -1.5 + i * w;
      const a = new T.BufferGeometry(); const vs = [x0, 1.75, 1.25, x0 + w, 1.75, 1.25, x0 + w, 1.5, 1.25, x0, 1.75, 1.25, x0 + w, 1.5, 1.25, x0, 1.5, 1.25];
      a.setAttribute('position', new T.Float32BufferAttribute(vs, 3)); a.computeVertexNormals(); g.push(a, new T.Matrix4(), c, c, .03, 5); }
    for (let i = 0; i < 5; i++) g.blob(.14, -1 + i * .5, .98, .35 + (i % 2) * .2, ['#e05a3a', '#f0c040', '#7cc04a', '#e05a3a', '#f0a030'][i], ['#ff7a5a', '#ffe060', '#9ee060', '#ff7a5a', '#ffc050'][i], { disp: .1 });
    return g.geo(); };
  B.stall_red = stall('#c43a2e', '#f4ecd8'); B.stall_green = stall('#2f9a4a', '#f4ecd8'); B.stall_blue = stall('#2f62c4', '#f4ecd8');
  B.crate = () => { const g = new GB(); g.box(.8, .8, .8, 0, 0, 0, '#8a5c30', '#b78650'); g.box(.86, .1, .86, 0, .02, 0, '#5a3d24', '#6e4a2e'); g.box(.86, .1, .86, 0, .68, 0, '#5a3d24', '#6e4a2e'); return g.geo(); };
  B.barrel = () => { const g = new GB(); g.cyl(.36, .34, .95, 12, 0, 0, 0, '#7a5230', '#a87a48'); g.cyl(.39, .39, .07, 12, 0, .2, 0, '#3a3430', '#4a4540'); g.cyl(.39, .39, .07, 12, 0, .66, 0, '#3a3430', '#4a4540'); return g.geo(); };
  B.hatch = () => { const g = new GB(); g.cyl(.55, .55, .06, 12, 0, 0, 0, '#2a2a30', '#4a4a52'); g.cyl(.08, .08, .1, 6, 0, .04, 0, '#8a7a50', '#b8a870'); return g.geo(); };
  B.post = () => { const g = new GB(); g.cyl(.06, .08, 1, 6, 0, 0, 0, '#5a3d24', '#7a5634'); return g.geo(); };
  B.cave = () => { const g = new GB();
    g.blob(1.5, 0, .9, -.4, '#585860', '#9a9890', { sy: .9, sx: 1.55, sz: 1.0, disp: .5, seed: 2, detail: 2 });
    g.blob(1.0, -1.7, .5, -.2, '#585860', '#9a9890', { sy: .8, disp: .5, seed: 5 }); g.blob(1.0, 1.7, .5, -.2, '#585860', '#9a9890', { sy: .8, disp: .5, seed: 7 });
    g.blob(.8, -.7, 1.9, -.7, '#606068', '#b0aea6', { sy: .6, disp: .5, seed: 11 });
    g.box(.5, 1.7, .6, -.95, 0, 1.2, '#4a4a50', '#8a8880'); g.box(.5, 1.7, .6, .95, 0, 1.2, '#4a4a50', '#8a8880'); g.box(2.6, .45, .7, 0, 1.6, 1.2, '#4a4a50', '#8a8880');
    g.box(1.5, 1.6, .1, 0, 0, 1.15, '#050404', '#120e0c', { jit: 0 }); return g.geo(); };

  /* ---- montana ---- */
  const spire = (g, x, z, h, rb, tilt, ry, c0, c1) => g.cyl(rb * .22, rb, h, 6, x, 0, z, c0, c1, { rz: tilt, ry: ry, k: 4, jit: .1 });
  B.crag = () => { const g = new GB();
    g.blob(1.15, 0, .35, 0, '#4c4c54', '#8e8c88', { sy: .55, sx: 1.3, disp: .4, seed: 21, jit: .1 });
    spire(g, 0, 0, 3.4, .95, 0, 0, '#52525a', '#a4a29e'); spire(g, .7, .3, 2.4, .62, -.16, 1.2, '#505058', '#9a9894'); spire(g, -.7, -.2, 2.0, .55, .2, 2.5, '#4e4e56', '#96948f');
    g.blob(.5, 0, 3.3, 0, '#7a7874', '#a09d98', { sy: .6, disp: .35, seed: 4, jit: .08 }); return g.geo(); };
  B.crag_snow = () => { const g = new GB();
    g.blob(1.15, 0, .35, 0, '#50525c', '#9498a0', { sy: .55, sx: 1.3, disp: .4, seed: 22, jit: .1 });
    spire(g, 0, 0, 3.4, .95, 0, 0, '#585a64', '#b8bcc6'); spire(g, .7, .3, 2.4, .62, -.16, 1.2, '#565862', '#aab0bc'); spire(g, -.7, -.2, 2.0, .55, .2, 2.5, '#545660', '#a4aab6');
    g.blob(.62, 0, 3.15, 0, '#e6eef8', '#ffffff', { sy: .7, disp: .3, seed: 6, jit: .04, k: 0 }); g.blob(.4, .7, 2.1, .3, '#e6eef8', '#ffffff', { sy: .6, disp: .3, seed: 8, jit: .04, k: 0 }); return g.geo(); };
  B.boulder = rockB('#56565c', '#9c9a96', '#6f8a52');
  /* ---- volcan ---- */
  const blk = ['#26211f', '#5a4f4a'];
  B.basalt_col = () => { const g = new GB(); const cs = [[0, 0, 1.9], [.62, .2, 1.3], [-.55, .35, 1.0], [.2, -.62, 1.55], [-.4, -.5, .8], [.85, -.35, .7]];
    cs.forEach(([x, z, h], i) => g.cyl(.3, .34, h, 6, x, 0, z, blk[0], blk[1], { ry: i, k: 4, jit: .08 })); g.blob(.18, .1, .05, .1, '#ff8a2a', '#ffc060', { sy: .3, disp: .1, k: 8, jit: 0 }); return g.geo(); };
  B.lava_rock = () => { const g = new GB(); g.blob(.6, 0, .3, 0, '#171312', '#463c38', { sy: .75, sx: 1.1, disp: .45, seed: 12, jit: .08 });
    g.blob(.38, .5, .14, .2, '#1a1514', '#463c38', { sy: .8, disp: .4, seed: 15, jit: .08 });
    g.blob(.17, .1, .6, .2, '#ff6a14', '#ffb040', { sy: .5, disp: .12, k: 8, jit: 0 }); g.blob(.12, -.25, .44, -.3, '#ff7a1c', '#ffc050', { sy: .5, disp: .12, k: 8, jit: 0 }); return g.geo(); };
  B.obsidian = () => { const g = new GB();
    g.cyl(0, .3, 1.7, 5, 0, 0, 0, '#17121f', '#5a4a80', { k: 0, jit: .1 }); g.cyl(0, .22, 1.1, 5, .32, 0, .1, '#1a1424', '#54447a', { rz: -.28, k: 0, jit: .1 }); g.cyl(0, .2, .85, 5, -.3, 0, -.12, '#1a1424', '#54447a', { rz: .3, ry: 1, k: 0, jit: .1 }); return g.geo(); };
  B.lava_vent = () => { const g = new GB(); g.cyl(.32, .8, .55, 9, 0, 0, 0, '#2a2321', '#5c504a', { k: 4 });
    g.blob(.34, 0, .52, 0, '#ff6a14', '#ffd060', { sy: .35, disp: .14, k: 8, jit: 0, seed: 3 }); g.blob(.14, .1, .66, .05, '#ffc050', '#fff0a0', { sy: .6, disp: .1, k: 8, jit: 0, seed: 5 }); return g.geo(); };
  B.burnt_tree = () => { const g = new GB(); g.cyl(.08, .22, 2.1, 6, 0, 0, 0, '#171413', '#3a322e', { k: 6 });
    g.cyl(.03, .09, 1.0, 5, 0, 1.2, 0, '#1b1715', '#3a322e', { rz: -.9, ry: .4, k: 6 }); g.cyl(.03, .08, .85, 5, 0, 1.0, 0, '#1b1715', '#3a322e', { rz: .8, ry: 2.2, k: 6 });
    g.blob(.07, .35, 1.7, .1, '#ff7a1c', '#ffc050', { disp: .1, k: 8, jit: 0 }); return g.geo(); };
  B.ash_mound = () => { const g = new GB(); g.blob(.55, 0, .04, 0, '#3a3331', '#6a5f5a', { sy: .32, disp: .2, seed: 30, k: 0 }); g.blob(.3, .5, .03, .2, '#3a3331', '#6a5f5a', { sy: .3, disp: .2, seed: 31, k: 0 }); return g.geo(); };
  /* ---- jungla ---- */
  B.jungle_tree = () => { const g = new GB();
    g.cyl(.17, .3, 2.7, 7, 0, 0, 0, '#4e3422', '#76523a');
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + .4; g.cyl(.04, .16, .7, 5, Math.cos(a) * .12, 0, Math.sin(a) * .12, '#4e3422', '#6a4830', { rz: Math.cos(a) * .6, rx: Math.sin(a) * .6 }); }
    g.blob(1.05, 0, 3.0, 0, '#123f22', '#3c8236', { sy: .55, seed: 41 }); g.blob(.8, .75, 2.75, .3, '#144626', '#388030', { sy: .55, seed: 42 });
    g.blob(.75, -.7, 2.8, -.35, '#113c20', '#367c2e', { sy: .55, seed: 43 }); g.blob(.75, .1, 3.5, -.2, '#1a5028', '#47903a', { sy: .55, seed: 44 });
    for (let i = 0; i < 3; i++) { const a = i * 2.4 + 1; g.cyl(.02, .03, 1.0 + i * .2, 4, Math.cos(a) * .95, 1.7 - i * .1, Math.sin(a) * .95, '#2f7a30', '#5ea63c', { k: 3 }); }
    return g.geo(); };
  B.palm = () => { const g = new GB();
    g.cyl(.08, .15, 1.2, 7, 0, 0, 0, '#7a5a38', '#a07e52'); g.cyl(.07, .08, 1.0, 7, .12, 1.15, 0, '#7a5a38', '#9c7a50', { rz: -.18 }); g.cyl(.06, .07, .9, 7, .38, 2.05, 0, '#7a5a38', '#96744a', { rz: -.1 });
    const cx = .42, cy = 2.95;
    for (let i = 0; i < 7; i++) { const a = i * 0.8976, d = .55; g.blob(.62, cx + Math.cos(a) * d, cy - .1, -Math.sin(a) * d, '#1f6428', '#5fa83e', { sx: 1.25, sy: .09, sz: .34, disp: .08, ry: a, rz: -.42, seed: i, k: 3, jit: .07 }); }
    g.blob(.12, cx, cy - .05, 0, '#6a4a2a', '#8a6a42', { disp: .1, k: 0 }); return g.geo(); };
  B.fern = () => { const g = new GB();
    for (let i = 0; i < 6; i++) { const a = i * 1.047 + .3, d = .3; g.blob(.4, Math.cos(a) * d, .2, -Math.sin(a) * d, '#1d5c26', '#58a03c', { sx: 1.2, sy: .07, sz: .3, disp: .08, ry: a, rz: -.6, seed: i, k: 3, jit: .07 }); } return g.geo(); };
  B.big_leaf = () => { const g = new GB();
    for (let i = 0; i < 4; i++) { const a = i * 1.57 + .6, d = .26; g.blob(.42, Math.cos(a) * d, .34, -Math.sin(a) * d, '#17562a', '#4c9a3e', { sx: 1.1, sy: .06, sz: .55, disp: .06, ry: a, rz: -.95, seed: i + 3, k: 3, jit: .05 }); }
    g.blob(.08, 0, .55, 0, '#e8402a', '#ff8a4a', { disp: .05, jit: 0, k: 0 }); g.blob(.06, .1, .46, .08, '#ffc830', '#fff08a', { disp: .05, jit: 0, k: 0 }); return g.geo(); };
  B.bamboo = () => { const g = new GB();
    [[0, 0, 2.6], [.2, .14, 2.2], [-.18, .1, 2.9], [.08, -.2, 2.0], [-.1, -.18, 2.4]].forEach(([x, z, h], i) => { g.cyl(.05, .06, h, 6, x, 0, z, '#6a9a34', '#b5d46a', { k: 0, jit: .06, rz: (i - 2) * .04 });
      g.blob(.36, x, h * .8, z, '#2e7a2e', '#8ac84a', { sx: 1.2, sy: .12, sz: .4, disp: .1, k: 3, ry: i * 1.3, rz: -.5 }); });
    return g.geo(); };

  window.MUNDO = window.MUNDO || {};
  MUNDO.propGeoms = () => { const o = {}; for (const k in B) o[k] = B[k](); return o; };
  MUNDO.GB = GB; MUNDO.B = B;

  /* Material de props: estandar (luz + sombras) con detalle pintado por codigo segun el "kind" de cada vertice:
     1 tablas de madera, 2 bloques de piedra, 3 follaje (manchas de hojas), 4 roca (grietas), 5 tela (pliegues), 6 corteza/duelas, 7 agua animada, 8 emisivo (farol). */
  const GL_DECL = `varying float vKind; varying vec3 vOP; varying vec3 vON; uniform float uT;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float h12(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float stoneP(vec2 uv,float rh,float bw){
  float row=floor(uv.y/rh); float ux=uv.x+mod(row,2.)*.5*bw; float cl=floor(ux/bw);
  vec2 f=vec2(fract(ux/bw),fract(uv.y/rh));
  float m=smoothstep(.0,.07,f.x)*smoothstep(1.,.93,f.x)*smoothstep(.0,.12,f.y)*smoothstep(1.,.88,f.y);
  float tint=.8+.32*h12(vec2(cl,row)+3.);
  float bev=1.+.16*smoothstep(.72,.95,f.y)*m-.12*smoothstep(.28,.05,f.y)*m;
  return mix(.5,1.,m)*tint*bev*(.9+.2*v3(vec3(uv*9.,row)));
}
float detail(float k,vec3 p,vec3 n){
  if(k<.5)return 1.;
  if(k<1.5){ // tablas
    vec2 uv=abs(n.y)>.7?p.xz:(abs(n.x)>abs(n.z)?p.zy:p.xy);
    float rows=uv.y*5.5, row=floor(rows), fr=fract(rows);
    float seam=smoothstep(.0,.1,fr)*smoothstep(1.,.9,fr);
    float grain=v3(vec3(uv.x*2.4+row*7.3,fr*22.,row));
    float knot=smoothstep(.86,.95,v3(vec3(uv.x*1.3+row*3.,fr*5.,row*2.)));
    float edge=1.+.12*smoothstep(.75,.92,fr)*seam;
    return (.76+.36*h12(vec2(row,3.7)))*(.86+.28*grain)*(.5+.5*seam)*(1.-.25*knot)*edge;
  }
  if(k<2.5){ // piedra
    if(abs(n.y)>.7){float R=length(p.xz); return stoneP(vec2(atan(p.z,p.x)*max(R,.5)*.9,R*1.6),.5,.72);}
    float R=max(length(p.xz),.6); return stoneP(vec2(atan(p.z,p.x)*R,p.y),.26,.62);
  }
  if(k<3.5){ // follaje: manchas de hojas
    float a=v3(p*5.5)*.5+v3(p*13.+3.)*.32+v3(p*31.)*.18;
    float dab=smoothstep(.6,.72,v3(p*8.7+1.));
    return (.66+.7*a)*(1.+.2*dab);
  }
  if(k<4.5){ // roca: grietas + liquen
    float a=v3(p*3.2)*.5+v3(p*9.)*.3+v3(p*25.)*.2;
    float crack=1.-smoothstep(.0,.045,abs(v3(p*4.1+2.)-.5));
    return (.74+.5*a)*(1.-.4*crack);
  }
  if(k<5.5){ // tela: tejido + pliegues por franja
    float fold=sin(fract((p.x+1.5)/.375)*3.1416);
    return (.84+.2*fold)*(.95+.05*sin(p.x*120.)*sin(p.z*120.+p.y*80.));
  }
  if(k<6.5){ // corteza / duelas verticales
    float ang=atan(p.z,p.x)*3.2;
    float st=v3(vec3(ang*5.,p.y*1.3,0.));
    float line=1.-smoothstep(.0,.05,abs(fract(ang*1.9)-.5)-.44);
    return (.66+.6*st)*(.8+.2*line);
  }
  return 1.;
}
`;
  MUNDO.propMaterial = (shared) => {
    const m = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .9, metalness: 0 });
    m.onBeforeCompile = (s) => {
      s.uniforms.uT = shared.uT;
      s.vertexShader = s.vertexShader.replace('void main() {', 'attribute float kind; varying float vKind; varying vec3 vOP; varying vec3 vON;\nvoid main() {')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n vKind=kind; vOP=position; vON=normal;');
      s.fragmentShader = s.fragmentShader.replace('void main() {', GL_DECL + 'void main() {')
        .replace('#include <color_fragment>', `#include <color_fragment>
  if(vKind>6.5&&vKind<7.5){
    float r=length(vOP.xz);
    float wob=v3(vec3(vOP.xz*1.6,uT*.5))*1.4;
    float ring=smoothstep(.86,1.,sin(r*7.5-uT*1.6+wob*2.))*.5+smoothstep(.93,1.,sin(r*3.1-uT*1.1+wob))*.35;
    float w2=sin((vOP.x*1.3+vOP.z)*4.+uT*1.3+wob*3.)*.5+.5;
    float sp=smoothstep(.9,1.,v3(vec3(vOP.xz*8.,uT*1.2)));
    diffuseColor.rgb*=.78+.3*w2*(1.-.35*smoothstep(1.,2.,r)); diffuseColor.rgb+=vec3(.5,.72,.82)*ring*.55+vec3(.7,.85,.9)*sp*.35;
  } else { diffuseColor.rgb*=detail(vKind,vOP,normalize(vON)); }`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n if(vKind>7.5)totalEmissiveRadiance+=diffuseColor.rgb*1.25;');
    };
    m.customProgramCacheKey = () => 'mundoprops2';
    return m;
  };
})();
