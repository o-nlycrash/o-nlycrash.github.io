/* ============================================================
   FASE 2 - Personaje por capas
   cuerpo base (hoja de 6 cuadros 132x160) + piezas separadas.
   Hoy las piezas se pintan por código; cuando existan cuerpos
   neutros y arte de piezas, solo se cambia BODY_SRC / PIECE_IMG.
   ============================================================ */
const EQ_SLOTS=['head','chest','legs','boots','weapon','shield','ring','amulet'];
const EQ_IDX={head:0,chest:1,legs:2,boots:3,weapon:4,shield:5,ring:6,amulet:7};
const EQ_LABEL={head:'Casco',chest:'Armadura',legs:'Piernas',boots:'Botas',weapon:'Arma',shield:'Escudo',ring:'Anillo',amulet:'Amuleto'};
/* de dónde sale el cuerpo base de cada raza/género (provisional: hoja actual) */
const BODY_SRC=key=>'a/chars2/'+key+'_novato.webp';
/* opciones de cada ranura (la 0 siempre es "nada") */
function eqOptions(slot){const a=eqOptions0(slot);RELICS.filter(r=>r.slot===slot).forEach((r,j)=>{a[100+j]={n:r.n,t:r.t,rk:r.k}});return a}
function eqOptions0(slot){
  const i=EQ_IDX[slot];
  if(slot==='weapon')return [{n:'—',t:-1}].concat(SETS.map((s,k)=>({get n(){return wpnName(k)},t:k})));
  if(slot==='ring')return [{n:'—',t:-1}].concat(SETS.map((s,k)=>({n:s.pcs[i],t:k})));
  return [{n:'—',t:-1}].concat(SETS.slice(1).map((s,k)=>({n:s.pcs[i],t:k+1})));
}
/* ---- RELIQUIAS: piezas únicas (solo por misión o jefe, no se compran). Van en posiciones fijas 100+ de cada ranura para no romper partidas guardadas si se agregan sets.
   t = set base (da sus stats), b = bonus extra en %, v = vocación exclusiva (null = todas) ---- */
const RELICS=[
 {k:'sello_k',slot:'weapon',v:'knight',t:4,n:'Espada del Sello Roto',b:{atk:.10,hp:.08},src:'Misión «El Décimo Sello»'},
 {k:'sello_p',slot:'weapon',v:'paladin',t:4,n:'Arco del Último Centinela',b:{atk:.15},src:'Misión «El Décimo Sello»'},
 {k:'sello_d',slot:'weapon',v:'druid',t:4,n:'Bastón Verde de los Sellos',b:{atk:.10,mp:.12},src:'Misión «El Décimo Sello»'},
 {k:'sello_s',slot:'weapon',v:'sorcerer',t:4,n:'Bastón Ígneo del Sello',b:{atk:.14,mp:.08},src:'Misión «El Décimo Sello»'},
 {k:'sello_m',slot:'weapon',v:'monk',t:4,n:'Garras del Guardián',b:{atk:.12,hp:.05,mp:.05},src:'Misión «El Décimo Sello»'},
 {k:'sello_ring',slot:'ring',v:null,t:4,n:'Anillo del Cronista',b:{atk:.08},src:'Misión «La Cámara de los Sellos»'},
 {k:'sello_shield',slot:'shield',v:null,t:4,n:'Escudo del Décimo Sello',b:{def:.10,hp:.06},src:'Misión «El Décimo Sello»'},
 {k:'sello_amu',slot:'amulet',v:null,t:4,n:'Amuleto del Guardián',b:{hp:.08,mp:.08},src:'Jefe: Guardián del Décimo Sello (15%)'},
 {k:'lich_head',slot:'head',v:null,t:3,n:'Corona del Rey Lich',b:{mp:.10,def:.04},src:'Jefe: Rey Lich (12%)'},
 /* reliquias de ciudad (premio de la última «Cacería mayor» de cada ciudad) */
 {k:'c_ciudad',slot:'head',v:null,t:2,n:'Yelmo del Monte Alto',b:{def:.06,hp:.04},src:'Cacería mayor · Monte Alto del Reino'},
 {k:'c_bosque',slot:'boots',v:null,t:3,n:'Botas del Corazón Verde',b:{hp:.06,def:.04},src:'Cacería mayor · Corazón del Bosque'},
 {k:'c_pantano',slot:'legs',v:null,t:3,n:'Grebas del Fango Profundo',b:{def:.08},src:'Cacería mayor · Fango Profundo'},
 {k:'c_palma',slot:'ring',v:null,t:3,n:'Anillo de la Jungla Honda',b:{atk:.08},src:'Cacería mayor · Jungla Honda de Palma'},
 {k:'c_montana',slot:'head',v:null,t:4,n:'Yelmo de Kar-Dun',b:{def:.06,hp:.06},src:'Cacería mayor · Picos Rotos de Kar-Dun'},
 {k:'c_brisa',slot:'boots',v:null,t:4,n:'Botas del Acantilado',b:{atk:.04,hp:.06},src:'Cacería mayor · Acantilados de Brisa'},
 {k:'c_escarcha',slot:'chest',v:null,t:4,n:'Peto del Glaciar Negro',b:{def:.10,hp:.05},src:'Cacería mayor · Glaciar Negro'},
 {k:'c_ankra',slot:'amulet',v:null,t:4,n:'Amuleto de las Tumbas',b:{mp:.10,hp:.05},src:'Cacería mayor · Tumbas de Ankrahmun'},
 {k:'c_khet',slot:'legs',v:null,t:5,n:'Grebas de Khet Hundido',b:{def:.08,mp:.05},src:'Cacería mayor · Ruinas Hundidas de Khet'},
 {k:'c_darashia',slot:'ring',v:null,t:5,n:'Anillo de las Dunas Malditas',b:{atk:.10},src:'Cacería mayor · Dunas Malditas'},
 /* armas únicas por vocación de nivel alto: Titán (Nv 90) y Eclipse Negro (Nv 220) */
 {k:'grieta_k',slot:'weapon',v:'knight',t:8,n:'Hoja del Titán Caído',b:{atk:.10,hp:.08},src:'Misión «El Titán»'},
 {k:'grieta_p',slot:'weapon',v:'paladin',t:8,n:'Arco del Titán Caído',b:{atk:.15},src:'Misión «El Titán»'},
 {k:'grieta_d',slot:'weapon',v:'druid',t:8,n:'Bastón Rúnico del Titán',b:{atk:.10,mp:.12},src:'Misión «El Titán»'},
 {k:'grieta_s',slot:'weapon',v:'sorcerer',t:8,n:'Cetro del Titán Caído',b:{atk:.14,mp:.08},src:'Misión «El Titán»'},
 {k:'grieta_m',slot:'weapon',v:'monk',t:8,n:'Puños del Titán',b:{atk:.12,hp:.05,mp:.05},src:'Misión «El Titán»'},
 {k:'abismo_k',slot:'weapon',v:'knight',t:16,n:'Hoja del Eclipse Negro',b:{atk:.10,hp:.08},src:'Misión «Sumo Sacerdote Eclipse»'},
 {k:'abismo_p',slot:'weapon',v:'paladin',t:16,n:'Arco del Eclipse Negro',b:{atk:.15},src:'Misión «Sumo Sacerdote Eclipse»'},
 {k:'abismo_d',slot:'weapon',v:'druid',t:16,n:'Bastón del Eclipse Negro',b:{atk:.10,mp:.12},src:'Misión «Sumo Sacerdote Eclipse»'},
 {k:'abismo_s',slot:'weapon',v:'sorcerer',t:16,n:'Cetro del Eclipse Negro',b:{atk:.14,mp:.08},src:'Misión «Sumo Sacerdote Eclipse»'},
 {k:'abismo_m',slot:'weapon',v:'monk',t:16,n:'Garras del Eclipse Negro',b:{atk:.12,hp:.05,mp:.05},src:'Misión «Sumo Sacerdote Eclipse»'}];
const RELIC_DROP={guardian_sello:['sello_amu',.15],rey_lich:['lich_head',.12]};
/* ---- reliquias de jefes del Abismo (Nv 110-300): 1 pieza universal por jefe, 6% al matarlo; tier = el set de su nivel. SOLO AGREGAR AL FINAL. ---- */
(function(){const REQ=[1,8,15,24,34,45,58,70,85,100,110,125,140,160,180,200,220,240,255,270,285,300],
 SL=[['head','Yelmo',{def:.05,mp:.06}],['chest','Coraza',{def:.08,hp:.05}],['legs','Grebas',{def:.06,hp:.04}],['boots','Botas',{hp:.05,atk:.03}],['shield','Escudo',{def:.08,hp:.04}],['ring','Anillo',{atk:.08}],['amulet','Amuleto',{hp:.05,mp:.08}]],
 B=[['abFb',110,'del Rey Ceniciento'],['abGb',120,'de la Madre Raíz'],['abHb',130,'del Faraón de Vidrio'],['abIb',140,'del Kraken Cadavérico'],['abJb',150,'del Señor de la Tormenta'],['abKb',160,'del Gran Reflejo'],['abLb',170,'de la Reina Pantera'],['abMb',180,'del Archidemonio'],['abNb',190,'del Arcángel Roto'],['abOb',200,'del Leviatán Helado'],['abPb',210,'del Herrero del Infierno'],['abQb',220,'de la Flor Primordial'],['abRb',230,'del Sumo Sacerdote'],['abSb',240,'del Devorador de Luz'],['abTb',250,'del Rey Minotauro'],['abUb',260,'del Emperador Estelar'],['abVb',270,'del Rey Carmesí'],['abWb',280,'del Latido del Vacío'],['abXb',290,'del Señor del Tiempo'],['abYb',300,'del Primigenio']];
 B.forEach((b,i)=>{const s=SL[i%7],t=REQ.reduce((a,r,j)=>r<=b[1]?j:a,0);RELICS.push({k:'ab_'+b[0],slot:s[0],v:null,t,n:s[1]+' '+b[2],b:s[2],src:'Jefe del Abismo Nv '+b[1]+' (6%)'});RELIC_DROP[b[0]]=['ab_'+b[0],.06]});
 const V=[['k','Hoja'],['p','Arco'],['d','Bastón'],['s','Cetro'],['m','Garras']],BN={k:{atk:.10,hp:.08},p:{atk:.15},d:{atk:.10,mp:.12},s:{atk:.14,mp:.08},m:{atk:.12,hp:.05,mp:.05}},VN={k:'knight',p:'paladin',d:'druid',s:'sorcerer',m:'monk'};
 [['tormenta',12,'de la Tormenta','Misión «Señor de la Tormenta»'],['primigenio',20,'del Primigenio','Misión «El Primigenio»']].forEach(g=>V.forEach(v=>RELICS.push({k:g[0]+'_'+v[0],slot:'weapon',v:VN[v[0]],t:g[1],n:v[1]+' '+g[2],b:BN[v[0]],src:g[3]})))})();
const RELIC_SFX={knight:'k',paladin:'p',druid:'d',sorcerer:'s',monk:'m'};
const relicKey=k=>/_w$/.test(k)?k.slice(0,-1)+RELIC_SFX[VOC()]:k;  /* 'sello_w' -> arma única de tu vocación */
const relicIdOf=k=>{const r=RELICS.find(x=>x.k===k);return r.slot+':'+(100+RELICS.filter(x=>x.slot===r.slot).indexOf(r))};
const relicOf=(slot,idx)=>{const o=EQO(slot)[idx];return o&&o.rk?RELICS.find(r=>r.k===o.rk):null};
const relicOk=r=>!r||!r.v||r.v===VOC();
const RB_TXT={atk:'ataque',def:'defensa',hp:'vida',mp:'maná'};
const relicTxt=o=>{const r=o&&o.rk?RELICS.find(x=>x.k===o.rk):null;return r?' · ✨ '+Object.keys(r.b).map(k=>'+'+Math.round(r.b[k]*100)+'% '+RB_TXT[k]).join(' ')+(r.v?' · solo '+VOCS[r.v].n:''):''};
function relicB(eq){const o={atk:0,def:0,hp:0,mp:0};for(const s of EQ_SLOTS){const r=relicOf(s,eq[s]);if(r&&relicOk(r))for(const k in r.b)o[k]+=r.b[k]}const CAP={atk:.20,def:.20,hp:.15,mp:.20};for(const k in o)o[k]=Math.min(CAP[k],o[k]);return o}
const EQ_OPTS={};
function EQO(slot){return EQ_OPTS[slot]||(EQ_OPTS[slot]=eqOptions(slot))}
const ringAtk=t=>Math.round(SETS[t].atk*.12)+1,amuDef=t=>Math.round(SETS[t].def*.12);
const VIS=t=>SETS[t]?SETS[t].vis:t;
const DEF_FRAC={head:.2,chest:.35,legs:.25,boots:.2};
function newEq(){return {head:0,chest:0,legs:0,boots:0,weapon:1,shield:0,ring:1,amulet:0}}
function applyPreset(eq,t){
  eq.head=eq.chest=eq.legs=eq.boots=t;eq.shield=t;eq.weapon=t+1;eq.ring=t+1;eq.amulet=t;return eq}
/* tier visual (0 hierro .. ) de una opción elegida; -1 si vacío */
function eqTier(eq,slot){const o=EQO(slot)[eq[slot]];return o?o.t:-1}
function fullSetTier(eq){
  const t=eqTier(eq,'head');if(t<1)return 0;
  return ['chest','legs','boots'].every(s=>eqTier(eq,s)===t)?t:0}
function eqStats(eq){
  let def=SETS[0].def,atk=3;
  for(const s of ['head','chest','legs','boots']){const t=eqTier(eq,s);if(t>=1)def+=Math.round(SETS[t].def*DEF_FRAC[s])-1}
  const ts=eqTier(eq,'shield');if(ts>=1)def+=Math.round(SETS[ts].def*.3);
  const tw=eqTier(eq,'weapon');if(tw>=0)atk=SETS[tw].atk;
  const tr=eqTier(eq,'ring');if(tr>=0)atk+=ringAtk(tr);
  const ta=eqTier(eq,'amulet');if(ta>=1)def+=amuDef(ta);
  const full=fullSetTier(eq);if(full){def=Math.round(def*1.1);atk=Math.round(atk*1.05)}
  return {def,atk,full}}

/* paletas por tier (0 = daga/anillo básicos, 1 hierro, 2 vacío, 3 dragón) */
const PAL=[
 {b:'#b9a07a',d:'#7a6648',l:'#e2cfa8',k:'#3a2d1c'},
 {b:'#a7b3c4',d:'#6d7a8c',l:'#dfe9f6',k:'#3a4251'},
 {b:'#8d4be0',d:'#4d2490',l:'#cf9fff',k:'#26104a'},
 {b:'#ef7a1c',d:'#a03f0a',l:'#ffc65c',k:'#5a1d05'},
 {b:'#a9774a',d:'#6e4524',l:'#d9a874',k:'#2e1c0e'}, /* 4 cuero */
 {b:'#c98a4a',d:'#8a5424',l:'#f0c27c',k:'#3d2108'}, /* 5 bronce */
 {b:'#7b8794',d:'#4a5360',l:'#c5cfdb',k:'#262c36'}, /* 6 hierro */
 {b:'#5f86c8',d:'#34528a',l:'#bcd4f6',k:'#16254a'}, /* 7 acero */
 {b:'#7a42c9',d:'#3f1f78',l:'#c394ff',k:'#1e0c40'}, /* 8 vacío */
 {b:'#8a2330',d:'#4a0f18',l:'#e0505e',k:'#1a0508'}, /* 9 sombra */
 {b:'#1f9fa8',d:'#0e5560',l:'#7ff0f5',k:'#06262c'}, /* 10 abismo */
 {b:'#e0b83a',d:'#9a7414',l:'#fff0a0',k:'#4a3406'}, /* 11 titán */
 {b:'#d9481c',d:'#8a2208',l:'#ffa05a',k:'#3a0e04'}, /* 12 dragón */
 {b:'#3a3350',d:'#1c1730',l:'#f0c040',k:'#0c0a18'}, /* 13 eclipse */
 {b:'#bfe3ee',d:'#6f9fb0',l:'#f4fff8',k:'#2a4650'}, /* 14 aurora */
 {b:'#4a6280',d:'#26364f',l:'#ffe14a',k:'#101a2a'}, /* 15 tormenta */
 {b:'#5aa8e8',d:'#2a60a0',l:'#c8f0ff',k:'#0e2444'}, /* 16 cristal */
 {b:'#e8601c',d:'#a02808',l:'#ffd060',k:'#401004'}, /* 17 fénix */
 {b:'#1a6a9a',d:'#0c3a5c',l:'#7ae0e8',k:'#061a2c'}, /* 18 leviatán */
 {b:'#5a8a4a',d:'#2e5028',l:'#a0e890',k:'#14260e'}, /* 19 runa */
 {b:'#f0e8d0',d:'#b0a070',l:'#ffffff',k:'#4a4020'}, /* 20 serafín */
 {b:'#e0508a',d:'#8a2050',l:'#ffe0f0',k:'#3a0820'}, /* 21 nova */
 {b:'#3a3a9a',d:'#1a1a58',l:'#a0a0ff',k:'#0a0a28'}, /* 22 cosmos */
 {b:'#d8b890',d:'#987850',l:'#fff0d8',k:'#483018'}, /* 23 eternidad */
 {b:'#9a9a9a',d:'#585858',l:'#f0f0f0',k:'#202020'}  /* 24 primigenio */
];

/* ---------- medición del cuerpo (por raza/género, una vez) ---------- */
const bodyInfoCache={};
const LEFTY=new Set(['beast_m']); /* cuerpos cuya vista lateral mira a la izquierda: se voltean para que todos miren a la derecha */
const _fs={};
function flipSides(im,key){if(!LEFTY.has(key)||!im.naturalWidth)return im;if(_fs[key])return _fs[key];
  const W=im.naturalWidth,H=im.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0);
  for(const f of [4,5]){g.clearRect(f*132,0,132,H);g.save();g.translate(f*132+132,0);g.scale(-1,1);g.drawImage(im,f*132,0,132,H,0,0,132,H);g.restore()}
  c.naturalWidth=W;c.naturalHeight=H;c.complete=true;return _fs[key]=c}
function bodyInfo(key,im){
  if(bodyInfoCache[key])return bodyInfoCache[key];
  const W=im.naturalWidth,H=im.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,W,H).data;
  const fr=[];
  for(let f=0;f<6;f++){
    let top=H,bot=0,x0=999,x1=0;const xs=[];
    for(let y=0;y<H;y++)for(let x=0;x<132;x++){if(d[(y*W+f*132+x)*4+3]>60){if(y<top)top=y;if(y>bot)bot=y;if(x<x0)x0=x;if(x>x1)x1=x}}
    const Hh=bot-top;let tl=999,tr=0;
    const ya=Math.round(top+Hh*.40),yb=Math.round(top+Hh*.55),all=[];
    for(let y=ya;y<=yb;y++)for(let x=0;x<132;x++)if(d[(y*W+f*132+x)*4+3]>60)all.push(x);
    all.sort((a,b)=>a-b);if(all.length){tl=all[Math.floor(all.length*.05)];tr=all[Math.floor(all.length*.95)]}
    /* centro de la cabeza (para el casco): filas del 5% al 22% */
    const hx=[];for(let y=Math.round(top+Hh*.06);y<=Math.round(top+Hh*.2);y++)for(let x=0;x<132;x++)if(d[(y*W+f*132+x)*4+3]>60)hx.push(x);
    hx.sort((a,b)=>a-b);const hl=hx.length?hx[Math.floor(hx.length*.04)]:tl,hr=hx.length?hx[Math.floor(hx.length*.96)]:tr;
    fr.push({top,bot,H:Hh,x0,x1,tl,tr,hl,hr,cx:(tl+tr)/2,hcx:(hl+hr)/2,tw:tr-tl,hw:hr-hl})}
  return bodyInfoCache[key]=fr}

/* ---------- utilidades de dibujo "pixel" (bloques de 3 px) ---------- */
const PXs=3;
function snap(v){return Math.round(v/PXs)*PXs}
function R(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(snap(x),snap(y),Math.max(PXs,snap(w)),Math.max(PXs,snap(h)))}
function LN(g,x0,y0,x1,y1,w,c){const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/PXs));for(let i=0;i<=n;i++){const t=i/n;R(g,x0+(x1-x0)*t-w/2,y0+(y1-y0)*t-w/2,w,w,c)}}
const viewOf=f=>f<2?'f':f<4?'b':'s';

/* tinte de una banda del cuerpo: mapa de color que conserva el sombreado (sigue la animación) */
function hex(c){return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function gradBand(id,W,fx,y0,y1,pal){
  const k=hex(pal.k),b=hex(pal.b),l=hex(pal.l),d=id.data;
  for(let y=Math.max(0,y0);y<y1;y++)for(let x=fx;x<fx+132;x++){
    const i=(y*W+x)*4;if(d[i+3]<40)continue;
    let Y=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255;Y=Math.min(1,Math.max(0,(Y-.12)*1.25));
    let r,g,bl;
    if(Y<.5){const t=Y*2;r=k[0]+(b[0]-k[0])*t;g=k[1]+(b[1]-k[1])*t;bl=k[2]+(b[2]-k[2])*t}
    else{const t=(Y-.5)*2;r=b[0]+(l[0]-b[0])*t;g=b[1]+(l[1]-b[1])*t;bl=b[2]+(l[2]-b[2])*t}
    d[i]=r;d[i+1]=g;d[i+2]=bl}}
/* detalles encima (solo donde hay cuerpo) */
function tintBand(g,fx,y0,y1,pal,tier,view,fi,kind){
  g.save();g.globalCompositeOperation='source-atop';
  g.fillStyle=pal.l;g.globalAlpha=.5;g.fillRect(fx,y0,132,PXs);
  g.fillStyle=pal.k;g.globalAlpha=.45;g.fillRect(fx,y1-PXs,132,PXs);g.globalAlpha=1;
  if(view!=='s'&&kind!=='boots'){g.fillStyle=pal.k;g.globalAlpha=.55;g.fillRect(snap(fi.cx)-1,y0+PXs,PXs,y1-y0-PXs*2);g.globalAlpha=1}
  const w=fi.tw;
  if(kind==='chest'){
    if(tier===1){g.fillStyle=pal.l;for(let i=0;i<3;i++){g.fillRect(snap(fi.tl+w*.2+i*w*.25),y0+(y1-y0)*.5,PXs,PXs)}}
    if(tier===2){g.fillStyle='#f0d8ff';g.fillRect(snap(fi.cx)-PXs,y0+(y1-y0)*.35,PXs*2,PXs);g.fillRect(snap(fi.cx),y0+(y1-y0)*.35+PXs,PXs,PXs*2)}
    if(tier===3){g.fillStyle=pal.l;g.globalAlpha=.55;for(let yy=y0+PXs*2;yy<y1-PXs;yy+=PXs*2)for(let xx=fi.tl+((yy/PXs)%2?0:PXs);xx<fi.tr;xx+=PXs*2)g.fillRect(snap(xx),yy,PXs,PXs);g.globalAlpha=1}
    g.fillStyle=pal.l;g.fillRect(fi.tl-PXs,y0,PXs*3,PXs);g.fillRect(fi.tr-PXs*2,y0,PXs*3,PXs);
    g.fillStyle=pal.k;g.globalAlpha=.7;g.fillRect(fi.tl-PXs,y0+PXs,PXs*3,PXs);g.fillRect(fi.tr-PXs*2,y0+PXs,PXs*3,PXs);g.globalAlpha=1}
  if(kind==='legs'&&tier>=2){g.fillStyle=pal.l;g.fillRect(snap(fi.cx)-PXs*3,y0+PXs*2,PXs,PXs);g.fillRect(snap(fi.cx)+PXs*2,y0+PXs*2,PXs,PXs)}
  g.restore()}

/* casco (forma propia sobre la cabeza) */
function drawHelmet(g,fx,fi,tier,view){
  const pal=(PAL[tier]||PAL[1]),top=fi.top,hh=fi.H*.23;
  const hw=Math.min(Math.max(fi.hw,fi.H*.17)+PXs*2,fi.H*.30),cx=fi.hcx+(view==='s'?-PXs:0);
  const yTop=top-PXs,yEnd=top+hh*(view==='b'?.85:.5),ry=yEnd-yTop,rx=hw/2+(view==='s'?PXs:0);
  g.save();g.translate(fx,0);
  for(let y=yTop;y<=yEnd;y+=PXs){
    const k=Math.min(1,(yEnd-y)/ry),half=rx*Math.sqrt(Math.max(0,1-k*k))+(y>yEnd-PXs*2?PXs:0);
    const x0=cx-half+(view==='s'?-PXs:0),x1=cx+half;
    R(g,x0,y,x1-x0,PXs,pal.k);
    if(x1-x0>PXs*2)R(g,x0+PXs,y,x1-x0-PXs*2,PXs,y<yTop+PXs*2?pal.l:(y>yEnd-PXs*2?pal.d:pal.b))}
  if(view==='f'&&tier>=1){R(g,cx-PXs/2,yTop+PXs*2,PXs,yEnd-yTop-PXs*2,pal.d)}
  if(view==='s'){R(g,cx+rx-PXs*3,yTop+ry*.55,PXs*3,PXs,pal.k)}
  if(tier===2){for(const o of[-.34,0,.34]){const sx=cx+o*hw,hgt=PXs*(o===0?4:3);R(g,sx-PXs/2,yTop-hgt,PXs,hgt,pal.l);R(g,sx-PXs/2,yTop-hgt,PXs,PXs,'#f3dcff')}}
  if(tier===3){for(const sd of[-1,1]){const bx=cx+sd*hw/2.2;LN(g,bx,yTop+PXs*2,bx+sd*PXs*3,yTop-PXs*2,PXs,pal.l);LN(g,bx+sd*PXs*3,yTop-PXs*2,bx+sd*PXs*2,yTop-PXs*5,PXs,pal.l)}
    R(g,cx-PXs,yTop-PXs,PXs*2,PXs,'#ffe29a')}
  g.restore()}


/* ---------- adornos: cresta/cuernos/alas del casco, hombreras y capa (se pintan por código, cacheados) ---------- */
const HORN_T={2:'spikes',5:'plume',6:'fin',7:'plume',8:'spikes',9:'horns',10:'fin',11:'crown',12:'horns',13:'crown',14:'wings',15:'fin',16:'crown',17:'wings',18:'fin',19:'plume',20:'halo',21:'crown',22:'halo',23:'halo',24:'horns'};
function helmOrn(g,fx,fi,tier,view){
  const kind=HORN_T[tier];if(!kind||tier===2)return;
  const pal=PAL[tier]||PAL[1],hw=Math.min(Math.max(fi.hw,fi.H*.17)+PXs*2,fi.H*.30),cx=fi.hcx+(view==='s'?-PXs:0),yT=fi.top-PXs,big=tier>=12?1:0;
  g.save();g.translate(fx,0);
  const sd=view==='s'?[1]:[-1,1];
  if(kind==='plume'){
    if(view==='s'){for(let i=0;i<6;i++)R(g,cx-PXs*(i+1),yT-PXs*(i<2?i+1:3-(i-2)*.4),PXs,PXs*2,i%2?pal.l:pal.b);R(g,cx,yT-PXs*2,PXs,PXs*2,pal.k)}
    else{for(let i=0;i<4;i++){R(g,cx-PXs/2,yT-PXs*(i+1),PXs,PXs,i===3?pal.l:pal.b)}R(g,cx-PXs*1.5,yT-PXs*3,PXs,PXs*2,pal.d);R(g,cx+PXs/2,yT-PXs*3,PXs,PXs*2,pal.l)}}
  else if(kind==='fin'){
    const n=view==='s'?5:4;for(let i=0;i<n;i++){const hgt=PXs*(n-i);
      if(view==='s')R(g,cx-PXs*i-PXs,yT-hgt*.6,PXs,hgt*.6+PXs,i?pal.b:pal.l);else R(g,cx-PXs/2,yT-PXs*(i+1),PXs*(n-i>2?1:1),PXs,i===n-1?pal.l:pal.b)}
    if(view!=='s'){R(g,cx-PXs*1.5,yT-PXs,PXs,PXs,pal.d);R(g,cx+PXs/2,yT-PXs,PXs,PXs,pal.d)}}
  else if(kind==='horns'||kind==='spikes'){
    const L=PXs*(big?6:4);for(const d of sd){const bx=cx+d*hw/2.1;
      LN(g,bx,yT+PXs*2,bx+d*PXs*(big?3:2),yT-L*.5,PXs,pal.d);LN(g,bx+d*PXs*(big?3:2),yT-L*.5,bx+d*PXs*(big?2:1),yT-L,PXs,pal.l);R(g,bx,yT+PXs,PXs,PXs,pal.k)}}
  else if(kind==='crown'){
    const n=view==='s'?3:5;for(let i=0;i<n;i++){const ox=view==='s'?(i-1)*PXs*2:(i-(n-1)/2)*PXs*2,h=PXs*(i%2?2:3);
      R(g,cx+ox-PXs/2,yT-h+PXs,PXs,h,i%2?pal.b:pal.l)}R(g,cx-hw/2,yT+PXs,hw,PXs,pal.l)}
  else if(kind==='wings'){
    for(const d of sd){const bx=cx+d*hw/2.1;for(let i=0;i<4;i++){LN(g,bx+d*PXs*i*.8,yT+PXs*(2-i*.5),bx+d*PXs*(i*.8+2.5),yT-PXs*(i*1.6+1),PXs,i%2?pal.l:pal.b)}R(g,bx,yT+PXs,PXs,PXs,pal.k)}}
  else if(kind==='halo'){
    const hy=yT-PXs*3,hr=Math.max(hw*.55,PXs*5);g.globalAlpha=.9;
    for(let a=0;a<=Math.PI*2;a+=.3)R(g,cx+Math.cos(a)*hr*.8,hy+Math.sin(a)*hr*.4,PXs,PXs,a>Math.PI?pal.l:'#ffffff');g.globalAlpha=.3;R(g,cx-hr*.6,hy-PXs,hr*1.2,PXs*2,pal.l)}
  g.restore()}
/* hombreras */
const PAULD_T={2:'spike',3:'spike',8:'spike',9:'spike',12:'spike',24:'spike',14:'wing',17:'wing',20:'wing'};
function drawPauldrons(g,fx,fi,tier,view){
  if(tier<2)return;const pal=PAL[tier]||PAL[1],y0=fi.top+fi.H*.38,w=PXs*(tier>=14?5:tier>=8?4:3),h=PXs*(tier>=8?3:2),kind=PAULD_T[tier]||'round';
  g.save();g.translate(fx,0);
  const xs=view==='s'?[fi.cx-PXs]:[fi.tl-PXs*1.5,fi.tr+PXs*1.5-w];
  for(let k=0;k<xs.length;k++){const x=xs[k],out=view==='s'?0:(k?1:-1);
    R(g,x-PXs,y0-PXs,w+PXs*2,h+PXs,pal.k);R(g,x,y0-PXs,w,h,pal.b);R(g,x,y0-PXs,w,PXs,pal.l);R(g,x,y0+h-PXs*2,w,PXs,pal.d);
    if(kind==='spike'){LN(g,x+w/2,y0-PXs*1.5,x+w/2+out*PXs,y0-PXs*4.5,PXs,pal.l)}
    if(kind==='wing'){for(let i=0;i<3;i++)LN(g,x+w/2,y0-PXs,x+w/2+out*PXs*(i+2),y0-PXs*(2+i*1.4),PXs,i%2?pal.l:pal.b)}
    if(tier>=11)R(g,x+w/2-PXs/2,y0,PXs,PXs,pal.l)}
  g.restore()}
/* capa: va detrás del cuerpo (destination-over) o sobre la espalda */
function drawCape(g,fx,fi,tier,view){
  if(tier<5)return;const pal=PAL[tier]||PAL[1],y0=fi.top+fi.H*.38,y1=fi.top+fi.H*(.80+(tier>=14?.08:0)),w=fi.tw+PXs*2;
  g.save();g.translate(fx,0);
  const body=view==='b';
  if(!body)g.globalCompositeOperation='destination-over';
  const x0=view==='s'?fi.cx-fi.tw*.62-PXs*3:fi.cx-w/2-PXs;
  const ww=view==='s'?fi.tw*.62+PXs*2:w+PXs*2;
  for(let y=y0;y<y1;y+=PXs){const t=(y-y0)/(y1-y0),flare=Math.round(t*2)*PXs*(view==='s'?1:.5),xa=x0-flare,wa=ww+flare*(view==='s'?.2:2);
    R(g,xa,y,wa,PXs,pal.k);if(wa>PXs*2){R(g,xa+PXs,y,wa-PXs*2,PXs,t<.2?pal.b:pal.d);
      if(body&&wa>PXs*8){const m=xa+wa/2;R(g,m-PXs*.5,y,PXs,PXs,pal.k);if(((y-y0)/PXs)%3===1){R(g,xa+PXs*2,y,PXs,PXs,pal.b);R(g,xa+wa-PXs*3,y,PXs,PXs,pal.b)}}}}
  if(body){const m=fi.cx;R(g,m-PXs,y0+PXs*4,PXs*2,PXs*2,pal.l);R(g,m-PXs/2,y0+PXs*3,PXs,PXs,pal.l);R(g,m-PXs/2,y0+PXs*6,PXs,PXs,pal.l)}
  g.restore()}


/* ---------- armas por raza (mismo ataque, distinto tipo): se dibujan por código en la paleta del set ---------- */
const WTYPE={human:'sword',elf:'bow',darkelf:'dagger',dwarf:'hammer',beast:'claw',orc:'axe',undead:'scythe',demon:'staff'};
const WNOUN={bow:'Arco',dagger:'Dagas',hammer:'Martillo',claw:'Garras',axe:'Hacha',scythe:'Guadaña',staff:'Bastón'};
const WHT={bow:[60,50,60,8],dagger:[48,84,48,10],hammer:[48,80,48,6],claw:[48,78,48,8],axe:[48,80,48,6],scythe:[48,76,48,4],staff:[48,76,48,6]};
let CUR_WRACE='human';
const wType=race=>{if(typeof hero!=='undefined'&&race===hero.race&&typeof VOCS!=='undefined'){const v=VOCS[VOC()];if(v&&v.w)return v.w;if(v&&!v.w&&['bow','staff'].includes(WTYPE[race]))return 'sword'}return WTYPE[race]||'sword'};
function wpnName(t,race){race=race||(typeof hero!=='undefined'&&hero&&hero.race)||'human';const ty=wType(race),s=SETS[t];if(!s)return '';
  if(ty==='sword')return s.pcs[4];return WNOUN[ty]+' '+(t===0?'de novato':s.pcs[3].replace(/^Botas /,''))}
const _wArt={};
function weaponArt(vis,ty){const k=ty+'|'+vis;if(_wArt[k])return _wArt[k];
  const p=PAL[vis]||PAL[1],W=96,S=document.createElement('canvas');S.width=S.height=W;const g=S.getContext('2d');
  const wood='#7a5230',woodD='#4a3018',r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x*4,y*4,w*4,h*4)};
  const shaft=(y0,y1)=>{r(11,y0,2,y1-y0,wood);r(12,y0,1,y1-y0,woodD)};
  if(ty==='axe'){shaft(5,23);r(11,23,2,1,p.d);
    const w=[3,5,6,7,7,6,5,4,3];w.forEach((ww,i)=>{r(13,3+i,ww,1,i<2?p.l:p.b);r(13+ww-1,3+i,1,1,p.l);if(i>5)r(13,3+i,ww-1,1,p.d)});
    r(8,5,3,1,p.d);r(9,6,2,1,p.d);r(8,4,1,1,p.l);r(10,10,4,1,p.d)}
  else if(ty==='hammer'){shaft(8,23);r(11,23,2,1,p.d);r(5,3,14,7,p.b);r(5,3,14,1,p.l);r(5,9,14,1,p.d);r(5,3,2,7,p.d);r(17,3,2,7,p.d);r(10,3,4,7,p.d);r(11,3,2,7,p.l);r(11,1,2,2,p.l)}
  else if(ty==='dagger'){for(const dx of[7,14]){r(dx,4,2,10,p.b);r(dx,4,1,10,p.l);r(dx,3,1,1,p.l);r(dx-1,14,4,1,p.d);r(dx,15,2,5,wood);r(dx+1,15,1,5,woodD);r(dx,20,2,1,p.d)}}
  else if(ty==='claw'){r(7,14,10,6,p.d);r(7,14,10,1,p.l);r(8,20,8,2,p.b);r(7,17,10,1,p.k);
    for(const x of[8,11,14]){const d=x<11?1:x>11?-1:0;for(let i=0;i<11;i++){const cx=x+Math.round(i*i/40*d);r(cx,13-i,1,1,i>8?p.l:p.b);if(i<9)r(cx+1,13-i,1,1,p.d)}}}
  else if(ty==='bow'){
    for(let y=2;y<=22;y++){const t=(y-2)/20,x=Math.round(8+6*Math.sin(Math.PI*t));r(x,y,2,1,y<8?p.l:y>16?p.d:p.b);r(x+2,y,1,1,woodD)}
    r(13,10,4,4,wood);r(13,10,1,4,woodD);r(8,2,1,21,'#e8e8e8');r(8,2,2,1,p.l);r(8,22,2,1,p.d)}
  else if(ty==='scythe'){shaft(4,23);r(11,23,2,1,p.d);r(10,3,4,2,p.d);
    for(let i=0;i<10;i++){const y=2+Math.round(i*i/12),th=i>7?1:2;r(13+i,y,1,th,p.b);r(13+i,y,1,1,p.l);if(i>5)r(13+i,y+th-1,1,1,p.d)}}
  else if(ty==='staff'){shaft(8,23);r(11,23,2,1,p.d);r(9,4,1,5,p.d);r(14,4,1,5,p.d);r(10,8,4,1,p.d);
    r(10,3,4,4,p.l);r(11,2,2,1,p.l);r(11,7,2,1,p.l);r(11,4,2,2,'#ffffff')}
  else return '';
  const sil=document.createElement('canvas');sil.width=sil.height=W;const sg=sil.getContext('2d');sg.drawImage(S,0,0);sg.globalCompositeOperation='source-in';sg.fillStyle=p.k;sg.fillRect(0,0,W,W);
  const O=document.createElement('canvas');O.width=O.height=W;const o=O.getContext('2d');o.imageSmoothingEnabled=false;
  for(const[dx,dy]of[[-4,0],[4,0],[0,-4],[0,4],[-4,-4],[4,4],[4,-4],[-4,4]])o.drawImage(sil,dx,dy);
  o.drawImage(S,0,0);return _wArt[k]=O.toDataURL()}

/* armas y escudos (piezas sueltas con anclaje en la mano) */
let WPIV=null;
function drawWeapon(g,fx,fi,tier,view,over){
  const tierR=tier;tier=VIS(tier);
  const pal=(PAL[tier]||PAL[1]),H=fi.H,top=fi.top;
  g.save();g.translate(fx,0);
  let hx,hy,dx,dy;
  const wsrc=gearSrc('weapon',tierR,CUR_WRACE),wim=wsrc?IMG(wsrc):null,WTY=wType(CUR_WRACE);
  if(wim&&wim.complete&&wim.naturalWidth){ /* arma con el mismo arte del icono, rotada y sujeta en la mano */
    const HT=WTY!=='sword'?WHT[WTY]:[[72,30,8,92],[48,70,48,4],[22,76,76,10],[14,80,62,14],[12,83,81,12],[12,83,81,12],[16,83,77,12],[16,83,77,12],[16,83,77,12],[17,82,81,13]][tier]||[16,83,77,12];
    if(view==='f'){hx=fi.tr+PXs*1.2;hy=top+H*.64}else if(view==='b'){hx=fi.tl-PXs*1.2;hy=top+H*.64}else{hx=fi.cx+fi.tw*.32;hy=top+H*.62}
    if(fi.hand){hx=fi.hand[0];hy=fi.hand[1]}
    const vx=HT[2]-HT[0],vy=HT[3]-HT[1],L=([H*.34,H*.46,H*.5,H*.44][tier]||H*.46),k=L/Math.hypot(vx,vy)*(WTY!=='sword'?({bow:.62,claw:.78,dagger:.9,staff:.95})[WTY]||1:1);
    const lean=view==='f'?.28:view==='b'?-.28:.55,rot=(-Math.PI/2+lean)-Math.atan2(vy,vx);
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    WPIV=[hx,hy];
    g.translate(hx,hy);g.rotate(rot);g.scale(k,k);g.drawImage(wim,-HT[0],-HT[1]);
    g.restore();return}
  if(view==='f'){hx=fi.tr+PXs*2;hy=top+H*.62;dx=PXs*1.5;dy=-1}
  else if(view==='b'){hx=fi.tl-PXs*2;hy=top+H*.62;dx=-PXs*1.5;dy=-1}
  else{hx=fi.cx+fi.tw*.35;hy=top+H*.6;dx=PXs*3.2;dy=-2}
  if(fi.hand){hx=fi.hand[0];hy=fi.hand[1]}
  WPIV=[hx,hy];
  const len=[H*.26,H*.5,H*.58,H*.6][tier]||H*.5;
  const ex=hx+dx*(len/PXs)*.22*(view==='s'?1.4:1),ey=hy-len*(view==='s'?.78:1);
  if(tier===3){ /* hacha */
    LN(g,hx,hy+PXs*2,ex,ey,PXs,'#5a3a1c');R(g,hx,hy+PXs*2,PXs,PXs,pal.k);
    const ax=ex+(view==='s'?PXs:-PXs*3),ay=ey+PXs;
    R(g,ax-PXs,ay,PXs*6,PXs*5,pal.k);R(g,ax,ay+PXs,PXs*4,PXs*3,pal.b);R(g,ax,ay+PXs,PXs*4,PXs,pal.l);R(g,ax+PXs*2,ay+PXs*2,PXs*2,PXs*2,'#ffd06a')
  }else{ /* hoja */
    LN(g,hx,hy+PXs*2,hx,hy+PXs*3.5,PXs,'#5a3a1c');            /* empuñadura */
    const gx=hx,gy=hy;R(g,gx-PXs*2,gy,PXs*5,PXs,pal.k);        /* guarda */
    LN(g,hx,hy-PXs,ex,ey,PXs*(tier===0?1.4:2.4),pal.k);
    LN(g,hx,hy-PXs,ex,ey,PXs*(tier===0?1:1.5),pal.l);
    if(tier===2){LN(g,hx+PXs,hy-PXs*4,ex+PXs,ey+PXs*2,PXs,'#e8c8ff')}
    R(g,ex-PXs/2,ey-PXs,PXs,PXs,pal.l)}
  g.restore()}
function drawShield(g,fx,fi,tier,view){
  const pal=(PAL[tier]||PAL[1]),H=fi.H,top=fi.top,r=H*.15;
  let cx,cy=top+H*.55;
  if(view==='f'){cx=fi.tl-PXs*3}
  else if(view==='b'){cx=fi.tr+PXs*3}
  else{cx=fi.cx-fi.tw*.18;cy=top+H*.55}
  g.save();g.translate(fx,0);
  const rw=view==='s'?r*.45:r;
  for(let yy=-r;yy<=r;yy+=PXs)for(let xx=-rw;xx<=rw;xx+=PXs){
    const e=(xx*xx)/(rw*rw)+(yy*yy)/(r*r);if(e>1)continue;
    const c=e>.72?pal.k:(e>.5?pal.d:pal.b);R(g,cx+xx,cy+yy,PXs,PXs,c)}
  if(view!=='s'){R(g,cx-PXs,cy-r*.55,PXs*2,PXs,pal.l);R(g,cx-PXs/2,cy-PXs,PXs,PXs*2,tier===3?'#ffd06a':(tier===2?'#e8c8ff':pal.l))}
  g.restore()}


/* ---------- APARIENCIA: colores de piel, pelo y ropa (se recolorea la hoja del cuerpo) ---------- */
const LOOK_SKIN=[{n:'Natural'},{n:'Clara',c:'#f0c8a4'},{n:'Dorada',c:'#d9a066'},{n:'Morena',c:'#a8693d'},{n:'Oscura',c:'#6b3f24'},{n:'Verde',c:'#5fae4a'},{n:'Azul',c:'#4a7fd8'},{n:'Roja',c:'#c93a3a'},{n:'Morada',c:'#8a4bd8'},{n:'Gris',c:'#8a8f98'},{n:'Rosa',c:'#e58ab8'}];
const LOOK_COLS=['#1d1a1a','#5a3a22','#c9a24a','#b4491f','#d9d9d9','#7a7f88','#3a6fd8','#d8509a','#3fae5a','#8a4bd8','#e8c84a','#c93a3a'];
const LOOK_COLN=['Negro','Castaño','Rubio','Pelirrojo','Blanco','Gris','Azul','Rosa','Verde','Morado','Amarillo','Rojo'];
/* qué cuerpos tienen pelo que se pueda teñir (los demás llevan casco, capucha, cuernos o son calvos) */
const LOOK_HAIR={dwarf_m:1,human_m:1,human_f:1,elf_m:1,elf_f:1,darkelf_m:1,darkelf_f:1,dwarf_f:1,orc_m:1,orc_f:1,undead_m:1,undead_f:1};
const defLook=()=>({skin:0,hair:-1,top:-1,legs:-1,boots:-1});
function lookSig(l){return l?[l.skin|0,l.hair,l.top,l.legs,l.boots].join('.'):'n'}
const lookIsDef=l=>!l||(!l.skin&&l.hair<0&&l.top<0&&l.legs<0&&l.boots<0);
function mixHex(c,t,k){const a=hex(c),b=hex(t);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('')}
const lookPal=c=>({k:mixHex(c,'#000000',.55),b:c,l:mixHex(c,'#ffffff',.38)});
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;
  if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function hsl2rgb(h,s,l){h=((h%360)+360)%360/360;if(!s){const v=l*255;return[v,v,v]}
  const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};
  return[f(h+1/3)*255,f(h)*255,f(h-1/3)*255]}
/* Recolor por MÁSCARAS: a/chars/mask/{cuerpo}.png (horneadas una vez, revisadas a mano): 0=nada, 1=piel, 2=pelo, 3=ropa de arriba, 4=piernas, 5=botas.
   Aquí solo se tiñe lo que dice la máscara, conservando el sombreado: nada de adivinar colores. */
const _mask=new Map();
function maskOf(key,W,Hh){let m=_mask.get(key);if(m)return m;
  const im=IMG(key.slice(0,4)==='atk:'?'a/atk/'+key.slice(4)+'_m.png':'a/chars2/mask2/'+key+'.png');if(!ok(im))return null;
  const c=document.createElement('canvas');c.width=W;c.height=Hh;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0);
  if(LEFTY.has(key)){const t=document.createElement('canvas');t.width=W;t.height=Hh;t.getContext('2d').drawImage(c,0,0);for(const f of [4,5]){g.clearRect(f*132,0,132,Hh);g.save();g.translate(f*132+132,0);g.scale(-1,1);g.drawImage(t,f*132,0,132,Hh,0,0,132,Hh);g.restore()}}
  const md=g.getImageData(0,0,W,Hh).data,lab=new Uint8Array(W*Hh);for(let o=0;o<W*Hh;o++)lab[o]=Math.min(5,Math.round(md[o*4]/40));
  m={lab};_mask.set(key,m);return m}
function applyLook(g,W,Hh,info,key,look,ov){
  const mk=maskOf(key,W,Hh);if(!mk)return false;
  const id=g.getImageData(0,0,W,Hh),d=id.data,lab=mk.lab,sk=LOOK_SKIN[look.skin|0]||LOOK_SKIN[0];
  const sum=new Float64Array(6),cnt=new Float64Array(6);
  for(let o=0;o<W*Hh;o++){const l=lab[o];if(!l||l>5)continue;const i=o*4;if(d[i+3]<60)continue;sum[l]+=d[i]*.3+d[i+1]*.59+d[i+2]*.11;cnt[l]++}
  const pick=(idx,ok2)=>ok2&&idx>=0?lookPal(LOOK_COLS[idx]):null;
  const pal=[null,null,pick(look.hair,!!LOOK_HAIR[key.replace(/^atk:/,'').replace(/_(bow|wand|sword|dagger|hammer|claw|axe|scythe|nw[sn]?)(_[fb])?$/,'')]),pick(look.top,1),pick(look.legs,1),pick(look.boots,1)];
  if(sk.c)pal[1]=lookPal(sk.c);
  if(ov)for(let q=3;q<=5;q++)if(ov[q])pal[q]=ov[q];
  const pc=pal.map(p=>p?[hex(p.k),hex(p.b),hex(p.l)]:null);
  /* luminancia suavizada dentro de cada parte (quita el ruido de la imagen original) */
  const Y0=new Float32Array(W*Hh),Ys=new Float32Array(W*Hh);
  for(let o=0;o<W*Hh;o++){const i=o*4;Y0[o]=d[i]*.3+d[i+1]*.59+d[i+2]*.11}
  for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const o=y*W+x,l=lab[o];if(!l||l>5)continue;let a=0,n=0;
    for(let dy=-1;dy<=1;dy++){const yy=y+dy;if(yy<0||yy>=Hh)continue;for(let dx=-1;dx<=1;dx++){const xx=x+dx;if(xx<0||xx>=W)continue;const q=yy*W+xx;if(lab[q]===l&&d[q*4+3]>=60){a+=Y0[q];n++}}}Ys[o]=n?a/n:Y0[o]}
  for(let o=0;o<W*Hh;o++){const l=lab[o];if(!l||l>5)continue;const i=o*4;if(d[i+3]<60)continue;
    const r=d[i],g2=d[i+1],b=d[i+2];
    if(l===1&&!sk.c){if(sk.l||sk.h||sk.s){let[h,s,li]=rgb2hsl(r,g2,b);const c2=hsl2rgb(h+(sk.h||0),Math.min(1,s*(sk.s||1)),Math.min(.97,li*(sk.l||1)));d[i]=c2[0];d[i+1]=c2[1];d[i+2]=c2[2]}continue}
    const P=pc[l];if(!P||!cnt[l])continue;
    const avg=Math.max(20,sum[l]/cnt[l]),Yp=Y0[o]<avg*.55?Y0[o]:Ys[o],t=Yp/avg,sh=Math.round(Math.min(.9,Math.max(.04,.5+(t-1)*.6))*5)/5,K=P[0],B=P[1],Lh=P[2];
    let R,G,Bl;if(sh<.5){const u=sh*2;R=K[0]+(B[0]-K[0])*u;G=K[1]+(B[1]-K[1])*u;Bl=K[2]+(B[2]-K[2])*u}else{const u=(sh-.5)*2;R=B[0]+(Lh[0]-B[0])*u;G=B[1]+(Lh[1]-B[1])*u;Bl=B[2]+(Lh[2]-B[2])*u}
    d[i]=R;d[i+1]=G;d[i+2]=Bl}
  g.putImageData(id,0,0);return true}

/* mano que empuña el arma, medida en la hoja del cuerpo con la máscara de piel (una vez por cuerpo y fotograma) */
const _hands={};
function handInfo(key,info,W,Hh){
  if(_hands[key])return _hands[key];
  const mi=IMG('a/chars2/mask2/'+key+'.png');if(!mi.complete)return null;
  const mk=ok(mi)?maskOf(key,W,Hh):null,out=[];
  for(let f=0;f<6;f++){const fi=info[f];let best=null;
    if(mk){const view=viewOf(f),y0=Math.round(fi.top+fi.H*.38),y1=Math.round(fi.top+fi.H*.74);let ymax=-1;const pts=[];
      for(let y=y0;y<=y1;y++)for(let x=0;x<132;x++){if(mk.lab[y*W+f*132+x]!==1)continue;
        if(view==='f'&&x<=fi.cx)continue;if(view==='b'&&x>=fi.cx)continue;pts.push([x,y]);if(y>ymax)ymax=y}
      const low=pts.filter(q=>q[1]>=ymax-5);
      if(low.length>=3){let sx=0,sy=0;low.forEach(q=>{sx+=q[0];sy+=q[1]});best=[sx/low.length,sy/low.length]}}
    out.push(best)}
  _hands[key]=out;return out}

/* hojas de ataque (arco / varita / espada): 6 poses de 220x160 de perfil mirando a la derecha, recoloreadas con su máscara según el aspecto del jugador */
const _atkC=new Map();
function atkSheet(key,wp,look){const im=IMG('a/atk/'+key+'_'+wp+'.png');if(!ok(im))return null;
  const sig=key+'_'+wp+'|'+lookSig(look);let c=_atkC.get(sig);if(c)return c;
  c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0);
  if(look&&!lookIsDef(look)){const mi=IMG('a/atk/'+key+'_'+wp+'_m.png');if(!ok(mi))return null;let r2=false;try{r2=applyLook(g,c.width,c.height,null,'atk:'+key+'_'+wp,look,null)}catch(e){}if(r2===false)return null}
  else{/* aspecto original: igualar los colores de la hoja a los del cuerpo (la hoja se dibujó aparte y puede salir con otros tonos) */
    const bim=IMG(BODY_SRC(key));if(!ok(bim))return null;const bm=maskOf(key,bim.naturalWidth,bim.naturalHeight),sm=maskOf('atk:'+key+'_'+wp,c.width,c.height);if(!bm||!sm)return null;
    const bc=document.createElement('canvas');bc.width=bim.naturalWidth;bc.height=bim.naturalHeight;const bg=bc.getContext('2d');bg.drawImage(bim,0,0);const bd=bg.getImageData(0,0,bc.width,bc.height).data;
    const bs=new Float64Array(24),cn=new Float64Array(6);
    for(let y=0;y<bc.height;y++)for(let x=528;x<660&&x<bc.width;x++){const o=y*bc.width+x,l=bm.lab[o];if(!l||l>5||bd[o*4+3]<60)continue;bs[l*4]+=bd[o*4];bs[l*4+1]+=bd[o*4+1];bs[l*4+2]+=bd[o*4+2];bs[l*4+3]+=bd[o*4]*.3+bd[o*4+1]*.59+bd[o*4+2]*.11;cn[l]++}
    const id=g.getImageData(0,0,c.width,c.height),d=id.data,ss=new Float64Array(6),sc2=new Float64Array(6);
    for(let o=0;o<c.width*c.height;o++){const l=sm.lab[o];if(!l||l>5||d[o*4+3]<60)continue;ss[l]+=d[o*4]*.3+d[o*4+1]*.59+d[o*4+2]*.11;sc2[l]++}
    for(let o=0;o<c.width*c.height;o++){const l=sm.lab[o];if(!l||l>5||d[o*4+3]<60||!cn[l]||!sc2[l])continue;const i=o*4,Y=d[i]*.3+d[i+1]*.59+d[i+2]*.11,k=Math.min(2.2,Math.max(.25,Y/Math.max(15,ss[l]/sc2[l])));
      d[i]=Math.min(255,bs[l*4]/cn[l]*k);d[i+1]=Math.min(255,bs[l*4+1]/cn[l]*k);d[i+2]=Math.min(255,bs[l*4+2]/cn[l]*k)}
    g.putImageData(id,0,0)}
  if(_atkC.size>160)_atkC.delete(_atkC.keys().next().value);_atkC.set(sig,c);return c}
/* ---------- composición ---------- */
const compCache=new Map();
/* como en Tibia-estilo del dueño: solo se ve el arma en el personaje; casco, peto, grebas, botas y escudo no se dibujan */
const SHOW_ARMOR=false;
function composeStrip(key,eq,look,mode){mode=mode||0; /* 0 normal · 1 cuerpo sin arma · 2 solo el arma (para animar el ataque) */
  const aT=['head','chest','legs','boots'].map(sl=>{const t=SHOW_ARMOR?eqTier(eq,sl):-1;return t>=1?VIS(t):-1});
  const sig=key+'|o4|w'+eq.weapon+'|a'+aT.join(',')+'|'+lookSig(look)+(mode?'|m'+mode:'');
  let c=compCache.get(sig);if(c)return c;
  let im=IMG(BODY_SRC(key));if(!ok(im))return null;im=flipSides(im,key);
  const info=bodyInfo(key,im),W=im.naturalWidth,Hh=im.naturalHeight;
  c=document.createElement('canvas');c.width=W;c.height=Hh;
  const g=c.getContext('2d');g.imageSmoothingEnabled=false;if(mode!==2)g.drawImage(im,0,0);
  const armP=i=>aT[i]>=1?(PAL[aT[i]]||PAL[1]):null,ov=[null,null,null,armP(1)&&lookPal(armP(1).b),armP(2)&&lookPal(armP(2).b),armP(3)&&lookPal(armP(3).b)];
  if(mode!==2){const hasA=aT[1]>=1||aT[2]>=1||aT[3]>=1;if((hasA||!lookIsDef(look))&&applyLook(g,W,Hh,info,key,look||defLook(),hasA?ov:null)===false&&!lookIsDef(look))return null}
  const tH=aT[0],tC=-1,tL=-1,tB=-1,tS=-1,tW=eqTier(eq,'weapon');
  {CUR_WRACE=key.split('_')[0];const ws=tW>=0?gearSrc('weapon',tW,CUR_WRACE):'';if(ws&&!IMG(ws).complete)return null}
  const HND=tW>=0&&mode!==1?handInfo(key,info,W,Hh):0;if(tW>=0&&mode!==1&&HND===null)return null;
  const BAND={chest:[.40,.62],legs:[.60,.82],boots:[.82,1.02]};
  if(tC>=1||tL>=1||tB>=1){ /* 1) mapa de color por pieza */
    const id=g.getImageData(0,0,W,Hh);
    for(let f=0;f<6;f++){const fi=info[f],T=fi.top,H=fi.H,fx=f*132;
      if(tL>=1)gradBand(id,W,fx,Math.round(T+H*BAND.legs[0]),Math.round(T+H*BAND.legs[1]),(PAL[tL]||PAL[1]));
      if(tB>=1)gradBand(id,W,fx,Math.round(T+H*BAND.boots[0]),fi.bot+PXs,PAL[tB]);
      if(tC>=1)gradBand(id,W,fx,Math.round(T+H*BAND.chest[0]),Math.round(T+H*BAND.chest[1]),PAL[tC])}
    g.putImageData(id,0,0)}
  for(let f=0;f<6;f++){
    const fi=info[f],fx=f*132,view=viewOf(f),T=fi.top,H=fi.H;
    if(tS>=0&&view==='s')drawShield(g,fx,fi,tS,view);
    if(tL>=1)tintBand(g,fx,Math.round(T+H*BAND.legs[0]),Math.round(T+H*BAND.legs[1]),(PAL[tL]||PAL[1]),tL,view,fi,'legs');
    if(tB>=1)tintBand(g,fx,Math.round(T+H*BAND.boots[0]),fi.bot+PXs,PAL[tB],tB,view,fi,'boots');
    if(tC>=1)tintBand(g,fx,Math.round(T+H*BAND.chest[0]),Math.round(T+H*BAND.chest[1]),PAL[tC],tC,view,fi,'chest');
    if(mode!==2){
    if(aT[1]>=1){drawCape(g,fx,fi,aT[1],view);if(view==='b')drawPauldrons(g,fx,fi,aT[1],view)}
    if(tH>=1){drawHelmet(g,fx,fi,tH,view);helmOrn(g,fx,fi,tH,view)}
    if(aT[1]>=1&&view!=='b')drawPauldrons(g,fx,fi,aT[1],view);
    }
    if(tS>=0&&view!=='s')drawShield(g,fx,fi,tS,view);
    if(tW>=0&&mode!==1){WPIV=null;drawWeapon(g,fx,HND&&HND[f]?Object.assign({},fi,{hand:HND[f]}):fi,tW,view);if(mode===2){(c.piv=c.piv||[])[f]=WPIV}}}
  if(compCache.size>400)compCache.delete(compCache.keys().next().value);
  compCache.set(sig,c);return c}
