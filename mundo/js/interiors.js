/* Props de interior de edificios (depot, templo, magia, herreria, taberna, banco, tienda, casas, biblioteca) y personajes NPC.
   Mismo lenguaje que props.js: low-poly pintado, color por vertice, sin contorno negro. Origen = centro de la huella; frente = +z. */
(function () {
  const T = THREE, GB = MUNDO.GB, B = MUNDO.B;
  const WD = ['#7a5230', '#a87a48'], WDD = ['#4a3220', '#6e4a2e'], WDL = ['#a07044', '#c89a60'], ST = ['#8e887c', '#c4beb0'], STD = ['#5a564e', '#8a867c'];
  const IR = ['#2c2d34', '#6c6c78'], GO = ['#a87a1e', '#f0c850'];
  const flame = (g, x, y, z, s = 1) => { g.blob(.11 * s, x, y, z, '#ff6a14', '#ffb02e', { sy: 1.6, disp: .06, jit: 0, k: 8 }); g.blob(.06 * s, x, y + .03 * s, z, '#ffd24a', '#fff2a0', { sy: 1.5, disp: .04, jit: 0, k: 8 }); };
  const quad = (g, pts, c0, c1, kind) => { const a = new T.BufferGeometry(); const v = [];
    for (const i of [0, 1, 2, 0, 2, 3]) v.push(...pts[i]); a.setAttribute('position', new T.Float32BufferAttribute(v, 3)); a.computeVertexNormals(); g.push(a, new T.Matrix4(), c0, c1, .02, kind == null ? 0 : kind); };
  const bookCols = ['#8a2a2a', '#2a4a8a', '#2e6a3a', '#7a5a22', '#5a2a6a', '#a8602a', '#d8cfae', '#3a6a7a'];
  const books = (g, x0, y, z, n, hmax) => { let x = x0; for (let i = 0; i < n; i++) { const w = .07 + ((i * 7) % 4) * .02, h = hmax * (.72 + ((i * 5) % 4) * .09), c = bookCols[(i * 3 + n) % 8]; g.box(w, h, .2, x + w / 2, y, z, c, c, { k: 0, jit: .06 }); x += w + .012; } };
  const counter = (n, top, body, extra) => () => { const g = new GB();
    g.box(n - .04, .78, .8, 0, 0, .02, body[0], body[1]); g.box(n + .08, .1, 1.0, 0, .78, 0, top[0], top[1]);
    for (let i = 0; i < n; i++) g.box(.7, .5, .03, -n / 2 + .5 + i, .12, .43, '#3a2616', '#4a3220', { k: 0, jit: .03 });
    if (extra) extra(g, n); return g.geo(); };
  const mugs = (g, n) => { for (let i = 0; i < n; i++) { const x = -n / 2 + .35 + i * (n - .7) / Math.max(1, n - 1); g.cyl(.07, .065, .14, 8, x, .88, .12, '#c8a050', '#e8c878', { k: 0 }); } };
  const crate = (g, x, z, s, y = 0) => g.box(.7 * s, .6 * s, .7 * s, x, y, z, '#8a5c30', '#b78650');
  const rugB = (w, d, c1, c2, c3) => () => { const g = new GB();
    g.box(w - .12, .045, d - .12, 0, 0, 0, c1, c1, { k: 0, jit: .02 }); g.box(w - .5, .055, d - .5, 0, 0, 0, c2, c2, { k: 0, jit: .02 }); g.box(w - .62, .06, d - .62, 0, 0, 0, c1, c1, { k: 0, jit: .02 });
    g.box(.5, .075, .5, 0, 0, 0, c3, c3, { k: 0, jit: .02, ry: .785 }); g.box(w - .12, .05, .09, 0, 0, d / 2 - .06, c3, c3, { k: 0 }); g.box(w - .12, .05, .09, 0, 0, -d / 2 + .06, c3, c3, { k: 0 }); return g.geo(); };

  /* ---------- personajes ---------- */
  const npc = (o) => () => { const g = new GB(); const rb = o.robe, rt = o.robe2 || o.robe;
    g.cyl(.085, .08, .42, 6, -.1, 0, 0, o.pants || '#3a3026', o.pants || '#4a3e30', { k: 0 }); g.cyl(.085, .08, .42, 6, .1, 0, 0, o.pants || '#3a3026', o.pants || '#4a3e30', { k: 0 });
    g.cyl(o.skirt ? .24 : .21, o.skirt ? .34 : .26, .78, 9, 0, .3, 0, rb, rt, { k: 5 });
    if (o.apron) g.box(.34, .62, .05, 0, .34, .22, o.apron, o.apron, { k: 5 });
    g.blob(.3, 0, 1.12, 0, rt, rt, { sx: 1.1, sy: .55, sz: .75, disp: .04, jit: .04, k: 0 });
    for (const s of [-1, 1]) { g.cyl(.065, .06, .5, 6, s * .3, .72, .06, o.sleeve || rt, o.skin || '#e8b890', { rx: -.35, rz: s * .22, k: 0 }); g.blob(.065, s * .33, .72, .2, o.skin || '#e8b890', o.skin || '#e8b890', { disp: 0, jit: 0, k: 0 }); }
    g.blob(.19, 0, 1.46, 0, o.skin || '#e8b890', '#f4cfa8', { disp: .03, jit: .02, k: 0 });
    g.blob(.2, 0, 1.52, -.04, o.hair || '#4a3020', o.hair || '#6a4a2c', { sy: .75, disp: .06, jit: .03, k: 0 });
    if (o.beard) g.blob(.13, 0, 1.36, .1, o.beard, o.beard, { sy: .8, disp: .08, jit: .02, k: 0 });
    if (o.hat === 'wiz') { g.cyl(.36, .36, .04, 10, 0, 1.6, 0, o.hc, o.hc, { k: 5 }); g.cyl(0, .2, .6, 8, 0, 1.62, 0, o.hc, o.hc2 || o.hc, { k: 5 }); }
    if (o.hat === 'hood') g.blob(.25, 0, 1.5, -.05, rb, rt, { sy: .95, disp: .05, jit: .03, k: 5 });
    if (o.hat === 'helm') { g.blob(.22, 0, 1.52, 0, '#7a7a86', '#d4d4e0', { sy: .85, disp: .03, jit: .03, k: 0 }); g.box(.06, .2, .3, 0, 1.55, 0, '#b82a2a', '#e04a3a', { k: 0 }); }
    if (o.hat === 'cap') { g.cyl(.2, .2, .1, 9, 0, 1.6, 0, o.hc, o.hc, { k: 5 }); g.box(.34, .04, .2, 0, 1.62, .18, o.hc, o.hc, { k: 5 }); }
    if (o.hat === 'mitre') g.cyl(.04, .17, .34, 4, 0, 1.62, 0, '#f4ecd0', '#e8c868', { k: 5, ry: .785 });
    if (o.tool === 'hammer') { g.cyl(.025, .025, .5, 5, .38, .75, .26, '#4a3220', '#6e4a2e', { rx: 1.2, k: 0 }); g.box(.12, .1, .2, .38, .95, .5, '#4a4a54', '#8a8a96', { k: 0 }); }
    if (o.tool === 'staff') { g.cyl(.025, .025, 1.9, 5, -.4, 0, .15, '#5a3d24', '#8a6a3a', { k: 0 }); g.blob(.07, -.4, 1.95, .15, '#78e0ff', '#d8faff', { disp: .02, jit: 0, k: 8 }); }
    if (o.tool === 'spear') { g.cyl(.022, .022, 2.2, 5, .42, 0, .1, '#5a3d24', '#8a6a3a', { k: 0 }); g.cyl(0, .06, .22, 5, .42, 2.2, .1, '#8a8a96', '#d4d4e0', { k: 0 }); g.box(.5, .7, .06, -.3, .5, .28, '#2a4a8a', '#4a74c8', { k: 5 }); }
    if (o.tool === 'book') g.box(.26, .05, .2, .0, .86, .34, '#7a2a2a', '#a84a3a', { k: 0 });
    if (o.tool === 'mug') g.cyl(.06, .055, .12, 8, .3, .72, .34, '#c8a050', '#e8c878', { k: 0 });
    return g.geo(); };
  B.npc_monk = npc({ robe: '#e8e0cc', robe2: '#f6f0e0', skirt: 1, hat: 'mitre', hair: '#7a6a5a', beard: '#d8d0c0', sleeve: '#f6f0e0' });
  B.npc_postmaster = npc({ robe: '#8a2a2a', robe2: '#b84a3a', hat: 'cap', hc: '#5a1a1a', tool: 'book' });
  B.npc_guard = npc({ robe: '#4a6aa8', robe2: '#7a9ad0', hat: 'helm', tool: 'spear', pants: '#2a3a5a' });
  B.npc_mage = npc({ robe: '#4a2a7a', robe2: '#7a4ab8', skirt: 1, hat: 'wiz', hc: '#3a1a6a', hc2: '#6a3aa8', hair: '#d8d8e8', beard: '#e8e8f0', tool: 'staff' });
  B.npc_smith = npc({ robe: '#6a5240', robe2: '#8a7058', apron: '#3a2a20', hair: '#2a1a10', beard: '#3a2418', tool: 'hammer', sleeve: '#c89870', hat: 'cap', hc: '#3a2a20' });
  B.npc_keeper = npc({ robe: '#c8c0a8', robe2: '#e8e0c8', apron: '#f4f0e4', hair: '#9a5a2a', tool: 'mug', beard: '#a06a30' });
  B.npc_banker = npc({ robe: '#1f5a3a', robe2: '#3a8a58', hat: 'cap', hc: '#1a3a28', hair: '#5a5a5a', tool: 'book' });
  B.npc_merchant = npc({ robe: '#a8641e', robe2: '#d8902e', apron: '#7a4a1a', hair: '#3a2418', hat: 'cap', hc: '#7a3a1a' });
  B.npc_librarian = npc({ robe: '#2a4a7a', robe2: '#4a74b0', skirt: 1, hair: '#c8c8d0', beard: '#d8d8e0', tool: 'book', hat: 'hood' });

  /* ---------- deposito / banco ---------- */
  B.depot_chest = () => { const g = new GB(); g.box(.86, .34, .86, 0, 0, 0, '#6e6a62', '#a8a498'); g.box(.92, .08, .92, 0, .3, 0, '#8a867c', '#c4beb0');
    g.box(.68, .38, .5, 0, .38, 0, '#7a4a22', '#a87a48'); g.blob(.34, 0, .74, 0, '#8a5a2c', '#b88a52', { sy: .42, sz: .78, disp: .04, jit: .04, k: 1 });
    g.box(.7, .06, .08, 0, .52, .27, '#3a3a42', '#7a7a86', { k: 0 }); g.box(.08, .4, .52, -.25, .38, 0, '#3a3a42', '#7a7a86', { k: 0 }); g.box(.08, .4, .52, .25, .38, 0, '#3a3a42', '#7a7a86', { k: 0 });
    g.box(.1, .12, .05, 0, .56, .3, GO[0], GO[1], { k: 0 }); return g.geo(); };
  B.mailbox = () => { const g = new GB(); g.box(.5, .3, .5, 0, 0, 0, '#6e6a62', '#a8a498'); g.box(.46, .62, .4, 0, .3, 0, '#a82a22', '#d84a3a', { k: 0 });
    g.blob(.23, 0, .92, 0, '#a82a22', '#d84a3a', { sy: .5, sz: .85, disp: .02, jit: .02, k: 0 }); g.box(.3, .05, .03, 0, .72, .21, '#1a1410', '#1a1410', { k: 0 }); g.blob(.07, 0, .52, .21, GO[0], GO[1], { disp: 0, jit: 0, k: 0 }); return g.geo(); };
  B.column = () => { const g = new GB(); g.box(.9, .22, .9, 0, 0, 0, '#8a867c', '#b8b4a6'); g.cyl(.3, .35, 3.4, 12, 0, .22, 0, '#a09c90', '#d4d0c4', { k: 2 }); g.box(.9, .22, .9, 0, 3.6, 0, '#8a867c', '#c4beb0'); return g.geo(); };
  B.brazier = () => { const g = new GB(); g.cyl(.04, .06, .9, 6, 0, 0, 0, '#2c2d34', '#5a5a66'); g.cyl(.3, .12, .22, 9, 0, .88, 0, '#2c2d34', '#6c6c78', { k: 0 }); g.blob(.2, 0, 1.08, 0, '#3a1a0a', '#6a2a10', { sy: .35, disp: .1, jit: 0, k: 0 }); flame(g, 0, 1.12, 0, 1.7); flame(g, .1, 1.1, .06, 1.1); return g.geo(); };
  B.iron_bars = () => { const g = new GB(); g.box(2.0, .12, .3, 0, 0, 0, ...IR, { k: 0 }); g.box(2.0, .12, .3, 0, 2.6, 0, ...IR, { k: 0 });
    for (let i = 0; i < 9; i++) g.cyl(.03, .03, 2.6, 5, -.96 + i * .24, 0, 0, '#2c2d34', '#5a5a66', { k: 0 }); g.box(2.0, .06, .08, 0, 1.2, 0, ...IR, { k: 0 }); return g.geo(); };
  B.vault_door = () => { const g = new GB(); g.box(.34, 3.0, .7, -1.0, 0, 0, ...ST); g.box(.34, 3.0, .7, 1.0, 0, 0, ...ST); g.box(2.34, .4, .7, 0, 2.7, 0, ...ST);
    g.cyl(.88, .88, .16, 20, 0, 1.0, .1, '#3c3d46', '#8a8a98', { rx: 1.5708, k: 0 }); g.cyl(.62, .62, .06, 18, 0, 1.0, .2, '#50505c', '#9a9aa8', { rx: 1.5708, k: 0 });
    for (let i = 0; i < 4; i++) { const a = i * 1.5708 + .78; g.cyl(.04, .04, .5, 5, Math.cos(a) * .12, 0, 0, '#c8a050', '#f0c850', { k: 0, rx: 1.5708, rz: a }); } g.blob(.14, 0, 1.0, .26, GO[0], GO[1], { disp: 0, jit: 0, k: 0 }); return g.geo(); };
  B.gold_chest = () => { const g = new GB(); g.box(.8, .45, .62, 0, 0, 0, '#6a3e1c', '#a87a48'); g.box(.84, .06, .66, 0, .4, 0, '#3a3a42', '#7a7a86', { k: 0 });
    g.blob(.42, 0, .42, 0, '#b8861a', '#ffd85a', { sy: .5, sz: .65, disp: .2, jit: .12, seed: 3, k: 0 }); for (let i = 0; i < 6; i++) g.blob(.07, Math.cos(i * 1.1) * .28, .6 + (i % 2) * .04, Math.sin(i * 1.1) * .18, '#e8b830', '#fff08a', { disp: .05, jit: .08, k: 0 }); return g.geo(); };
  B.coin_bags = () => { const g = new GB(); g.blob(.3, -.12, .26, 0, '#9a8258', '#c8b07a', { sy: 1.05, disp: .12, jit: .05, k: 5 }); g.cyl(.08, .1, .1, 6, -.12, .5, 0, '#6a3a1a', '#8a5a2a', { k: 0 });
    g.blob(.24, .22, .2, .14, '#8a7450', '#b89c68', { sy: 1.0, disp: .12, jit: .05, k: 5 }); for (let i = 0; i < 4; i++) g.cyl(.1, .1, .04, 8, .12 + (i % 2) * .05, i * .04, -.28, '#e8b830', '#fff08a', { k: 0, jit: .1 }); return g.geo(); };
  B.scale = () => { const g = new GB(); g.box(.5, .08, .3, 0, 0, 0, ...WDD); g.cyl(.03, .04, .8, 6, 0, .08, 0, '#8a6a22', GO[1], { k: 0 }); g.box(.9, .04, .05, 0, .88, 0, GO[0], GO[1], { k: 0 });
    for (const s of [-1, 1]) { g.cyl(.2, .2, .03, 10, s * .42, .55, 0, GO[0], GO[1], { k: 0 }); g.cyl(.005, .005, .32, 3, s * .42, .55, 0, '#8a6a22', '#8a6a22', { k: 0 }); } g.blob(.07, -.42, .6, 0, '#e8b830', '#fff08a', { disp: .05, jit: .06, k: 0 }); return g.geo(); };
  B.counter2 = counter(2, WDL, WD); B.counter3 = counter(3, WDL, WD, mugs); B.counter4 = counter(4, WDL, WD); B.counter5 = counter(5, WDL, WD, mugs);
  B.bank_counter = counter(6, ['#8e887c', '#c4beb0'], WDD, (g, n) => { for (let i = 0; i < 4; i++) { const x = -n / 2 + 1 + i * 1.33; g.box(.05, .8, .05, x - .5, .88, -.1, ...IR, { k: 0 }); g.box(.05, .8, .05, x + .5, .88, -.1, ...IR, { k: 0 }); g.box(1, .05, .05, x, 1.68, -.1, ...IR, { k: 0 }); g.box(1, .05, .05, x, 1.1, -.1, ...IR, { k: 0 }); } });

  /* ---------- templo ---------- */
  B.altar = () => { const g = new GB(); g.box(3.8, .18, .96, 0, 0, 0, ...STD); g.box(3.4, .62, .7, 0, .18, 0, '#c8c4b8', '#f0ecdf'); g.box(3.6, .1, .84, 0, .8, 0, '#e8e4d8', '#fff8e8');
    g.box(1.2, .06, .5, 0, .9, 0, '#2a4a8a', '#4a74c8', { k: 5 }); g.cyl(.1, .1, .4, 8, 0, .9, 0, GO[0], GO[1], { k: 0 }); g.blob(.2, 0, 1.45, 0, '#a8e0ff', '#f0fcff', { disp: .05, jit: 0, k: 8 });
    for (const s of [-1, 1]) { g.cyl(.05, .06, .36, 6, s * 1.4, .9, 0, GO[0], GO[1], { k: 0 }); g.cyl(.045, .045, .2, 6, s * 1.4, 1.2, 0, '#f4ecd0', '#fff8e0', { k: 0 }); flame(g, s * 1.4, 1.46, 0, .8); } return g.geo(); };
  B.holy_portal = () => { const g = new GB(); g.cyl(1.0, 1.05, .14, 22, 0, 0, 0, '#c8c4b8', '#e8e4d8'); g.cyl(.86, .86, .05, 22, 0, .14, 0, '#2a4a8a', '#4a74c8', { k: 0 });
    const rg = new T.RingGeometry(.52, .62, 24).rotateX(-Math.PI / 2); g.push(rg, g.mat(0, .2, 0, 1, 1, 1), '#bfe8ff', '#ffffff', .02, 8);
    const r2 = new T.RingGeometry(.74, .8, 24).rotateX(-Math.PI / 2); g.push(r2, g.mat(0, .21, 0, 1, 1, 1), '#ffe9a0', '#fff6c8', .02, 8);
    g.blob(.2, 0, .36, 0, '#a8e0ff', '#f0fcff', { sy: 1.6, disp: .05, jit: 0, k: 8 });
    for (let i = 0; i < 4; i++) { const a = i * 1.5708 + .785; g.box(.14, .5, .14, Math.cos(a) * .95, .1, Math.sin(a) * .95, '#a8a498', '#e8e4d8'); g.blob(.07, Math.cos(a) * .95, .66, Math.sin(a) * .95, '#ffe9a0', '#fff6c8', { disp: 0, jit: 0, k: 8 }); } return g.geo(); };
  B.statue = () => { const g = new GB(); g.box(.9, .5, .9, 0, 0, 0, '#8a867c', '#c4beb0'); g.cyl(.24, .3, 1.0, 8, 0, .5, 0, '#b8b4a6', '#e4e0d4', { k: 0 }); g.blob(.3, 0, 1.4, 0, '#b8b4a6', '#e4e0d4', { sx: 1.2, sy: .5, sz: .7, disp: .04, jit: .03, k: 0 });
    g.blob(.17, 0, 1.78, 0, '#c4c0b2', '#ece8dc', { disp: .03, jit: .02, k: 0 }); g.box(.05, 1.0, .3, -.38, .8, .08, '#b8b4a6', '#e4e0d4', { k: 0, rz: .15 }); g.box(.05, .8, .05, .4, 1.1, .12, '#9a9aa6', '#e4e4f0', { k: 0 }); return g.geo(); };
  B.candelabra = () => { const g = new GB(); g.cyl(.2, .28, .1, 8, 0, 0, 0, GO[0], GO[1], { k: 0 }); g.cyl(.04, .05, 1.3, 6, 0, .1, 0, GO[0], GO[1], { k: 0 }); g.box(.8, .05, .05, 0, 1.4, 0, GO[0], GO[1], { k: 0 });
    for (const x of [-.38, 0, .38]) { g.cyl(.04, .04, .22, 6, x, 1.43, 0, '#f4ecd0', '#fff8e0', { k: 0 }); flame(g, x, 1.7, 0, .75); } return g.geo(); };
  B.holy_font = () => { const g = new GB(); g.cyl(.2, .26, .7, 10, 0, 0, 0, '#a8a498', '#e4e0d4', { k: 0 }); g.cyl(.42, .24, .22, 12, 0, .68, 0, '#c8c4b8', '#f0ecdf', { k: 0 }); g.cyl(.34, .34, .02, 12, 0, .895, 0, '#3a7ab8', '#8acaf4', { k: 7, jit: .02 }); return g.geo(); };
  B.pew = () => { const g = new GB(); g.box(1.9, .12, .5, 0, .42, .1, ...WD); g.box(1.9, .7, .1, 0, .3, -.18, ...WD); g.box(.1, .45, .5, -.85, 0, .1, ...WDD); g.box(.1, .45, .5, .85, 0, .1, ...WDD); return g.geo(); };
  const banner = (c1, c2) => () => { const g = new GB(); g.cyl(.04, .05, 3.0, 6, 0, 0, 0, '#3a2616', '#5a3d24'); g.box(.8, .05, .06, 0, 2.9, 0, GO[0], GO[1], { k: 0 }); g.cyl(.07, .05, .08, 6, -.4, 2.9, 0, GO[0], GO[1], { k: 0 }); g.cyl(.07, .05, .08, 6, .4, 2.9, 0, GO[0], GO[1], { k: 0 });
    quad(g, [[-.34, 1.2, 0], [.34, 1.2, 0], [.34, 2.88, 0], [-.34, 2.88, 0]], c1, c2, 5); quad(g, [[-.34, 1.2, 0], [0, .9, 0], [.34, 1.2, 0], [0, 1.2, 0]], c1, c1, 5);
    g.blob(.13, 0, 2.15, .02, GO[0], GO[1], { sz: .15, disp: 0, jit: 0, k: 0 }); return g.geo(); };
  B.banner_blue = banner('#244a9a', '#4a78d8'); B.banner_red = banner('#8a1e1e', '#c8402e'); B.banner_white = banner('#d8d2bc', '#f8f4e4'); B.banner_green = banner('#1e6a3a', '#3a9a58');

  /* ---------- magia / alquimia ---------- */
  const flask = (g, x, y, z, c0, c1, s = 1, glow) => { g.blob(.075 * s, x, y + .08 * s, z, c0, c1, { sy: 1.0, disp: .04, jit: .03, k: glow ? 8 : 0 }); g.cyl(.025 * s, .03 * s, .1 * s, 6, x, y + .18 * s, z, '#cfe8f0', '#e8f8ff', { k: 0 }); };
  const potionCols = [['#c8203a', '#ff6a7a'], ['#2a52d8', '#6a9aff'], ['#7a2ab8', '#c07af0'], ['#1e9a4a', '#6aea8a'], ['#d89a1e', '#ffe06a']];
  B.shelf_potions = () => { const g = new GB(); g.box(2.0, 2.2, .5, 0, 0, -.1, ...WDD); g.box(1.84, 2.0, .06, 0, .1, -.3, '#2a1a10', '#3a2616', { k: 0 });
    for (let r = 0; r < 4; r++) { g.box(1.9, .06, .46, 0, .35 + r * .5, -.08, ...WD); for (let i = 0; i < 7; i++) { const c = potionCols[(i + r * 2) % 5]; flask(g, -.8 + i * .27, .41 + r * .5, -.04, c[0], c[1], 1, (i + r) % 3 === 0); } }
    g.box(2.1, .1, .56, 0, 2.2, -.1, ...WDD); return g.geo(); };
  B.cauldron = () => { const g = new GB(); for (let i = 0; i < 3; i++) { const a = i * 2.094; g.cyl(.04, .05, .6, 5, Math.cos(a) * .38, 0, Math.sin(a) * .38, '#2c2d34', '#5a5a66', { k: 0, rz: -Math.cos(a) * .35, rx: Math.sin(a) * .35 }); }
    g.blob(.44, 0, .58, 0, '#1a1a20', '#4a4a56', { sy: .85, disp: .04, jit: .03, k: 0 }); g.cyl(.36, .36, .04, 12, 0, .8, 0, '#2ab860', '#8aff9a', { k: 8, jit: .04 }); for (let i = 0; i < 4; i++) g.blob(.07, Math.cos(i * 1.7) * .2, .86, Math.sin(i * 1.7) * .2, '#6aff9a', '#d8ffe0', { disp: .05, jit: 0, k: 8 }); return g.geo(); };
  B.table_flasks = () => { const g = new GB(); g.box(1.9, .12, .8, 0, .72, 0, ...WDL); for (const x of [-.8, .8]) for (const z of [-.3, .3]) g.box(.1, .72, .1, x, 0, z, ...WDD);
    for (let i = 0; i < 5; i++) { const c = potionCols[i % 5]; flask(g, -.7 + i * .3, .84, (i % 2) * .15 - .05, c[0], c[1], 1.2, i % 2 === 0); } g.cyl(.12, .09, .09, 8, .72, .84, .2, '#8a867c', '#c4beb0', { k: 0 }); g.box(.5, .02, .3, -.2, .84, .2, '#d8cfae', '#efe6c8', { k: 0 }); return g.geo(); };
  B.rune_table = () => { const g = new GB(); g.box(1.9, .12, .8, 0, .72, 0, '#3a2a5a', '#5a3a8a'); for (const x of [-.8, .8]) for (const z of [-.3, .3]) g.box(.1, .72, .1, x, 0, z, '#2a1a3a', '#4a2a6a');
    for (let i = 0; i < 6; i++) { const c = ['#7ad8ff', '#ff8aea', '#ffe06a'][i % 3]; g.box(.2, .04, .2, -.7 + i * .28, .84, (i % 2) * .22 - .1, c, c, { k: 8, jit: 0, ry: i * .5 }); } g.blob(.16, .3, 1.0, .0, '#c8a0ff', '#f0e0ff', { disp: .03, jit: 0, k: 8 }); g.cyl(.18, .24, .08, 8, .3, .84, 0, '#2c2d34', '#5a5a66', { k: 0 }); return g.geo(); };
  B.rug_purple = rugB(3, 2, '#5a2a8a', '#8a4ac8', '#f0c850'); B.rug_red = rugB(3, 2, '#8a1e1e', '#c8402e', '#f0c850'); B.rug_blue = rugB(4, 2, '#1e3a8a', '#4a74c8', '#f0e0a0');

  /* ---------- herreria ---------- */
  B.forge = () => { const g = new GB(); g.box(1.9, 1.5, 1.7, 0, 0, 0, '#5a564e', '#8a867c', { k: 2 }); g.box(1.1, .8, .12, 0, .2, .86, '#14100e', '#2a201a', { k: 0 }); flame(g, 0, .5, .86, 1.8); flame(g, -.22, .42, .86, 1.2); flame(g, .22, .45, .86, 1.3);
    g.box(1.2, .3, .5, 0, .96, .2, '#3a3430', '#6a5a4e', { k: 0 }); g.cyl(.3, .36, 1.8, 6, 0, 1.5, -.3, '#5a564e', '#8a867c', { k: 2 }); g.box(1.5, .08, .1, 0, .2, 1.0, ...IR, { k: 0 }); return g.geo(); };
  B.anvil = () => { const g = new GB(); g.cyl(.3, .34, .5, 9, 0, 0, 0, '#4a3220', '#7a5634'); g.box(.34, .16, .6, 0, .5, 0, '#2c2d34', '#6c6c78', { k: 0 }); g.box(.2, .14, .3, 0, .62, 0, '#34353c', '#7a7a86', { k: 0 }); g.cyl(0, .08, .2, 5, 0, .66, -.38, '#3a3a42', '#7a7a86', { k: 0, rx: 1.5708 }); g.box(.5, .04, .16, 0, .76, 0, '#50505c', '#a0a0ac', { k: 0 }); return g.geo(); };
  B.weapon_rack = () => { const g = new GB(); g.box(1.9, 1.8, .1, 0, 0, -.35, ...WDD); g.box(1.9, .1, .26, 0, .55, -.28, ...WD); g.box(1.9, .1, .26, 0, 1.25, -.28, ...WD);
    for (let i = 0; i < 4; i++) { const x = -.7 + i * .46; g.box(.07, .8, .03, x, .58, -.16, '#8a8a96', '#e0e0ec', { k: 0 }); g.box(.2, .05, .05, x, .62, -.16, GO[0], GO[1], { k: 0 }); g.box(.06, .2, .05, x, .46, -.16, '#3a2616', '#5a3d24', { k: 0 }); }
    g.cyl(.025, .025, 1.6, 5, .75, .2, -.2, '#5a3d24', '#8a6a3a', { k: 0 }); g.cyl(0, .06, .2, 5, .75, 1.8, -.2, '#8a8a96', '#d4d4e0', { k: 0 }); g.cyl(.4, .4, .06, 12, -.5, 1.35, -.2, '#2a4a8a', '#4a74c8', { k: 5, rx: 1.5708 }); return g.geo(); };
  B.armor_stand = () => { const g = new GB(); g.cyl(.3, .34, .08, 8, 0, 0, 0, ...WDD); g.cyl(.04, .04, 1.0, 5, 0, .08, 0, ...WD); g.blob(.3, 0, 1.15, 0, '#7a7a86', '#d4d4e0', { sx: 1.15, sy: .85, sz: .7, disp: .04, jit: .03, k: 0 }); g.blob(.16, 0, 1.6, 0, '#7a7a86', '#d4d4e0', { disp: .03, jit: .03, k: 0 });
    g.box(.06, .16, .3, 0, 1.6, 0, '#a82a2a', '#d84a3a', { k: 0 }); g.blob(.12, -.38, 1.35, 0, '#7a7a86', '#c4c4d0', { disp: .03, jit: .02, k: 0 }); g.blob(.12, .38, 1.35, 0, '#7a7a86', '#c4c4d0', { disp: .03, jit: .02, k: 0 }); return g.geo(); };
  B.water_barrel = () => { const g = new GB(); g.cyl(.36, .34, .95, 12, 0, 0, 0, '#7a5230', '#a87a48', { open: true }); g.cyl(.39, .39, .07, 12, 0, .2, 0, '#3a3430', '#4a4540'); g.cyl(.39, .39, .07, 12, 0, .66, 0, '#3a3430', '#4a4540'); g.cyl(.32, .32, .02, 12, 0, .88, 0, '#2a74b0', '#5ab0e8', { k: 7, jit: .02 }); return g.geo(); };
  B.coal_pile = () => { const g = new GB(); g.blob(.46, 0, .12, 0, '#0e0c0c', '#34302e', { sy: .6, disp: .5, seed: 6, jit: .1, k: 0 }); g.blob(.28, .3, .08, .12, '#0e0c0c', '#34302e', { sy: .6, disp: .45, seed: 8, jit: .1, k: 0 }); g.blob(.05, .05, .5, .02, '#ff6a14', '#ffb02e', { disp: .05, jit: 0, k: 8 }); return g.geo(); };
  B.ore_pile = () => { const g = new GB(); g.blob(.42, 0, .14, 0, '#5a4a40', '#8a7468', { sy: .65, disp: .5, seed: 11, jit: .1, k: 4 }); g.blob(.26, .32, .1, .1, '#6a6a76', '#aaaab6', { sy: .65, disp: .45, seed: 12, jit: .1, k: 4 });
    for (let i = 0; i < 4; i++) g.blob(.06, Math.cos(i * 1.8) * .22, .34 + (i % 2) * .06, Math.sin(i * 1.8) * .18, '#e8b830', '#fff08a', { disp: .05, jit: .06, k: 0 }); return g.geo(); };

  /* ---------- taberna / casas ---------- */
  B.table_long = () => { const g = new GB(); g.box(2.9, .12, .84, 0, .74, 0, ...WDL); for (const x of [-1.3, 1.3]) for (const z of [-.3, .3]) g.box(.12, .74, .12, x, 0, z, ...WDD);
    for (let i = 0; i < 3; i++) { g.cyl(.13, .11, .03, 9, -.9 + i * .9, .86, .12, '#e8e4d8', '#f6f2e8', { k: 0 }); g.blob(.07, -.9 + i * .9, .93, .12, '#a8602a', '#d8903a', { disp: .06, jit: .05, k: 0 }); g.cyl(.065, .06, .13, 8, -.6 + i * .9, .86, -.18, '#c8a050', '#e8c878', { k: 0 }); }
    g.box(.34, .06, .2, .2, .86, -.1, '#d8cfae', '#efe6c8', { k: 5 }); return g.geo(); };
  B.table2 = () => { const g = new GB(); g.box(1.8, .12, .8, 0, .72, 0, ...WDL); for (const x of [-.78, .78]) for (const z of [-.3, .3]) g.box(.1, .72, .1, x, 0, z, ...WDD); g.cyl(.12, .1, .04, 9, -.4, .84, .05, '#e8e4d8', '#f6f2e8', { k: 0 }); g.cyl(.065, .06, .13, 8, .4, .84, -.1, '#c8a050', '#e8c878', { k: 0 }); g.blob(.07, .1, .9, .15, '#d83a2a', '#ff7a5a', { disp: .05, jit: .05, k: 0 }); return g.geo(); };
  B.stool = () => { const g = new GB(); g.cyl(.2, .2, .08, 9, 0, .42, 0, ...WDL); for (let i = 0; i < 3; i++) { const a = i * 2.094; g.cyl(.03, .04, .44, 5, Math.cos(a) * .12, 0, Math.sin(a) * .12, ...WDD, { k: 0 }); } return g.geo(); };
  B.chair = () => { const g = new GB(); g.box(.5, .08, .5, 0, .42, 0, ...WDL); g.box(.5, .62, .07, 0, .42, -.22, ...WD); for (const x of [-.2, .2]) for (const z of [-.2, .2]) g.box(.06, .42, .06, x, 0, z, ...WDD); return g.geo(); };
  B.bar_corner = counter(3, WDL, WD, mugs);
  B.keg_rack = () => { const g = new GB(); g.box(1.9, 1.5, .12, 0, 0, -.4, ...WDD); g.box(1.9, .1, .9, 0, .06, 0, ...WDD); g.box(1.9, .1, .9, 0, .78, 0, ...WDD);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 2; i++) { const x = -.48 + i * .96, y = .2 + r * .74; g.cyl(.34, .34, .8, 12, x, y + .34, 0, '#7a5230', '#a87a48', { rz: 1.5708, k: 6 }); g.cyl(.37, .37, .06, 12, x - .22, y + .34, 0, '#3a3430', '#4a4540', { rz: 1.5708, k: 0 }); g.cyl(.37, .37, .06, 12, x + .22, y + .34, 0, '#3a3430', '#4a4540', { rz: 1.5708, k: 0 }); g.cyl(.04, .04, .14, 6, x, y + .3, .36, GO[0], GO[1], { rx: 1.5708, k: 0 }); } return g.geo(); };
  B.fireplace = () => { const g = new GB(); g.box(2.9, 2.2, .9, 0, 0, -.05, '#5a564e', '#8a867c', { k: 2 }); g.box(1.6, 1.05, .12, 0, .12, .42, '#14100e', '#2a201a', { k: 0 });
    for (let i = 0; i < 3; i++) g.cyl(.07, .07, .9, 6, -.1 + i * .08, .14, .46, '#3a2616', '#5a3d24', { k: 0, rz: 1.5708, ry: i * .4 }); flame(g, -.3, .5, .46, 2); flame(g, .1, .55, .46, 2.4); flame(g, .4, .45, .46, 1.7); g.box(3.1, .12, 1.0, 0, 1.2, -.05, '#a8a498', '#d4d0c4', { k: 0 }); return g.geo(); };
  B.fireplace2 = () => { const g = new GB(); g.box(1.9, 2.0, .8, 0, 0, -.05, '#5a564e', '#8a867c', { k: 2 }); g.box(1.0, .9, .12, 0, .1, .35, '#14100e', '#2a201a', { k: 0 }); flame(g, -.15, .42, .38, 1.6); flame(g, .15, .46, .38, 1.9); g.box(2.0, .1, .9, 0, 1.0, -.05, '#a8a498', '#d4d0c4', { k: 0 }); return g.geo(); };
  B.bed = () => { const g = new GB(); g.box(.96, .3, 1.96, 0, 0, 0, ...WDD); g.box(.84, .16, 1.84, 0, .3, 0, '#e8e0cc', '#f8f4e8', { k: 5 }); g.box(.88, .2, 1.1, 0, .36, .4, '#8a2a2a', '#c8402e', { k: 5 }); g.blob(.22, 0, .52, -.7, '#f4f0e4', '#ffffff', { sx: 1.5, sy: .5, sz: .9, disp: .05, jit: .02, k: 5 }); g.box(.96, .75, .08, 0, 0, -.94, ...WD); return g.geo(); };
  B.chest_private = () => { const g = new GB(); g.box(.8, .42, .58, 0, 0, 0, '#4a2c16', '#7a5230'); g.blob(.4, 0, .4, 0, '#5a3a1e', '#8a6238', { sy: .5, sz: .7, disp: .03, jit: .03, k: 1 }); g.box(.82, .06, .6, 0, .22, 0, '#3a3a42', '#7a7a86', { k: 0 }); g.box(.1, .12, .05, 0, .32, .3, GO[0], GO[1], { k: 0 }); return g.geo(); };
  B.plant_pot = () => { const g = new GB(); g.cyl(.2, .14, .3, 9, 0, 0, 0, '#a85a30', '#d88a52'); g.blob(.3, 0, .55, 0, '#2f6a2a', '#86bd46', { sy: .9, seed: 3 }); g.blob(.08, .12, .78, .05, '#ff8aa8', '#ffc0d0', { disp: .05, jit: 0, k: 0 }); return g.geo(); };
  B.bench = () => { const g = new GB(); g.box(1.9, .1, .5, 0, .44, 0, ...WDL); g.box(1.9, .5, .08, 0, .5, -.22, ...WD); for (const x of [-.8, .8]) g.box(.1, .44, .44, x, 0, 0, ...WDD); return g.geo(); };

  /* ---------- tienda general / biblioteca ---------- */
  B.shelf_goods = () => { const g = new GB(); g.box(2.0, 2.2, .5, 0, 0, -.1, ...WDD);
    for (let r = 0; r < 4; r++) { g.box(1.9, .06, .46, 0, .35 + r * .5, -.08, ...WD); for (let i = 0; i < 4; i++) { const k = (i + r) % 3, x = -.7 + i * .46;
      if (k === 0) g.box(.32, .28, .3, x, .41 + r * .5, -.04, '#8a5c30', '#b78650'); else if (k === 1) g.cyl(.12, .12, .3, 8, x, .41 + r * .5, -.04, '#c8c0a8', '#efe8d0', { k: 0 }); else g.blob(.15, x, .5 + r * .5, -.04, '#c8a060', '#e8c888', { sy: .8, disp: .1, jit: .05, k: 5 }); } } g.box(2.1, .1, .56, 0, 2.2, -.1, ...WDD); return g.geo(); };
  B.tool_rack = () => { const g = new GB(); g.box(1.9, 1.9, .1, 0, 0, -.35, ...WDD); g.box(1.9, .1, .2, 0, .6, -.28, ...WD); g.box(1.9, .1, .2, 0, 1.4, -.28, ...WD);
    for (let i = 0; i < 4; i++) { const x = -.7 + i * .46; g.cyl(.025, .025, 1.5, 5, x, .2, -.2, '#5a3d24', '#8a6a3a', { k: 0 }); if (i % 2) g.box(.24, .16, .04, x, 1.62, -.2, '#6a6a76', '#c0c0cc', { k: 0 }); else g.box(.2, .26, .04, x, 1.58, -.2, '#6a6a76', '#c0c0cc', { k: 0 }); }
    g.cyl(.02, .02, 1.8, 5, .8, .1, -.15, '#8a6a3a', '#c8a060', { k: 0, rz: .12 }); g.box(.5, .08, .06, -.4, 1.0, -.2, '#c8a050', '#e8c878', { k: 0 }); return g.geo(); };
  B.sacks = () => { const g = new GB(); g.blob(.3, -.2, .26, 0, '#b8a070', '#e0cc98', { sy: 1.1, disp: .14, jit: .05, k: 5 }); g.blob(.28, .22, .24, .1, '#a89060', '#d4bc88', { sy: 1.1, disp: .14, jit: .05, k: 5 }); g.blob(.26, 0, .6, .02, '#b8a070', '#e0cc98', { sy: 1.0, disp: .14, jit: .05, k: 5 }); return g.geo(); };
  B.rope_coil = () => { const g = new GB(); for (let i = 0; i < 3; i++) { const rg = new T.TorusGeometry(.26 - i * .02, .06, 6, 14).rotateX(Math.PI / 2); g.push(rg, g.mat(0, .08 + i * .1, 0, 1, 1, 1), '#a88a50', '#d8bc80', .05, 5); } return g.geo(); };
  B.backpack = () => { const g = new GB(); g.blob(.3, 0, .32, 0, '#7a4a22', '#b07840', { sy: 1.1, sz: .8, disp: .06, jit: .04, k: 5 }); g.box(.34, .12, .06, 0, .3, .24, '#5a3a1a', '#8a5a2a', { k: 5 }); g.cyl(.03, .03, .4, 5, -.2, .1, .1, '#3a2616', '#5a3d24', { k: 0 }); return g.geo(); };
  B.bookshelf = () => { const g = new GB(); g.box(2.0, 3.2, .56, 0, 0, -.1, ...WDD); g.box(1.84, 3.0, .06, 0, .1, -.34, '#2a1a10', '#3a2616', { k: 0 });
    for (let r = 0; r < 5; r++) { g.box(1.9, .07, .5, 0, .3 + r * .6, -.08, ...WD); books(g, -.88, .37 + r * .6, -.1, 11, .48); } g.box(2.1, .12, .62, 0, 3.2, -.1, ...WDD); return g.geo(); };
  B.lectern = () => { const g = new GB(); g.box(.7, .1, .5, 0, 0, 0, ...WDD); g.cyl(.07, .1, .9, 6, 0, .1, 0, ...WD); g.box(.7, .06, .5, 0, 1.0, 0, ...WDL, { rx: -.5 }); g.box(.56, .03, .38, 0, 1.06, .02, '#efe6c8', '#fff8e0', { k: 0, rx: -.5 }); g.box(.02, .06, .38, 0, 1.08, .02, '#8a6a3a', '#8a6a3a', { k: 0, rx: -.5 }); return g.geo(); };
  B.study_table = () => { const g = new GB(); g.box(1.9, .12, .84, 0, .74, 0, ...WDL); for (const x of [-.8, .8]) for (const z of [-.3, .3]) g.box(.1, .74, .1, x, 0, z, ...WDD);
    g.box(.4, .04, .3, -.6, .86, .0, '#7a2a2a', '#a84a3a', { k: 0, ry: .2 }); g.box(.36, .03, .28, -.1, .86, .1, '#2a4a8a', '#4a74c8', { k: 0, ry: -.15 }); g.box(.5, .02, .34, .5, .86, -.05, '#efe6c8', '#fff8e0', { k: 0, ry: .1 });
    g.cyl(.05, .05, .1, 6, .8, .86, .2, '#1a1a22', '#3a3a46', { k: 0 }); g.cyl(.02, .01, .3, 4, .82, .94, .2, '#f4ecd0', '#ffffff', { k: 0, rz: -.5 }); return g.geo(); };
  B.map_table = () => { const g = new GB(); g.box(1.9, .14, 1.8, 0, .74, 0, ...WDL); for (const x of [-.8, .8]) for (const z of [-.75, .75]) g.box(.14, .74, .14, x, 0, z, ...WDD);
    g.box(1.5, .03, 1.2, 0, .88, 0, '#d8c898', '#efe2b4', { k: 0 }); g.box(.9, .035, .5, .1, .9, .1, '#7ab0d8', '#a8d4f0', { k: 0, ry: .2 }); g.box(.5, .035, .4, -.4, .9, -.3, '#78a850', '#a8d078', { k: 0, ry: -.3 }); g.cyl(.05, .05, .08, 6, .5, .92, -.3, '#a82a2a', '#d84a3a', { k: 0 }); g.cyl(.05, .05, .1, 6, -.6, .92, .4, '#c8a050', '#e8c878', { k: 0 }); return g.geo(); };
  B.globe = () => { const g = new GB(); g.cyl(.2, .26, .1, 8, 0, 0, 0, ...WDD); g.cyl(.03, .03, .5, 5, 0, .1, 0, ...WD); g.blob(.3, 0, .82, 0, '#2a6aa8', '#5aa8d8', { disp: .04, jit: .05, k: 0 }); g.blob(.12, .12, .9, .2, '#5a9a4a', '#8ac86a', { sy: .8, disp: .1, jit: .03, k: 0 }); g.blob(.1, -.15, .78, .2, '#5a9a4a', '#8ac86a', { disp: .1, jit: .03, k: 0 }); return g.geo(); };
  B.cart = () => { const g = new GB(); g.box(2.0, .1, 1.1, 0, .5, 0, ...WD); g.box(2.0, .45, .08, 0, .55, .52, ...WDD); g.box(2.0, .45, .08, 0, .55, -.52, ...WDD); g.box(.08, .45, 1.1, -.96, .55, 0, ...WDD);
    for (const z of [-.62, .62]) g.cyl(.42, .42, .1, 12, 0, .42, z, '#3a2616', '#6e4a2e', { rx: 1.5708, k: 6 }); g.blob(.4, .3, .95, 0, '#b8a070', '#e0cc98', { sy: .8, disp: .14, jit: .05, k: 5 }); g.blob(.3, -.45, .95, .1, '#d84a3a', '#ff8a6a', { disp: .1, jit: .05, k: 0 }); return g.geo(); };
  B.sign_board = () => { const g = new GB(); g.cyl(.05, .06, 1.8, 6, 0, 0, 0, '#3a2616', '#5a3d24'); g.box(1.0, .7, .08, 0, 1.2, 0, ...WD); g.box(.84, .54, .02, 0, 1.28, .05, '#e8d8b0', '#f4e8c4', { k: 0 }); return g.geo(); };
  B.well_small = B.well;
})();
