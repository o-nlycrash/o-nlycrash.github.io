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
const BODY_SRC=key=>'a/chars/'+key+'_novato.webp';
/* opciones de cada ranura (la 0 siempre es "nada") */
function eqOptions(slot){
  const i=EQ_IDX[slot];
  if(slot==='weapon'||slot==='ring')return [{n:'—',t:-1}].concat(SETS.map((s,k)=>({n:s.pcs[i],t:k})));
  return [{n:'—',t:-1}].concat(SETS.slice(1).map((s,k)=>({n:s.pcs[i],t:k+1})));
}
const EQ_OPTS={};
function EQO(slot){return EQ_OPTS[slot]||(EQ_OPTS[slot]=eqOptions(slot))}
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
  const tr=eqTier(eq,'ring');if(tr>=0)atk+=2+tr*2;
  const ta=eqTier(eq,'amulet');if(ta>=1)def+=3*ta;
  const full=fullSetTier(eq);if(full){def=Math.round(def*1.1);atk=Math.round(atk*1.05)}
  return {def,atk,full}}

/* paletas por tier (0 = daga/anillo básicos, 1 hierro, 2 vacío, 3 dragón) */
const PAL=[
 {b:'#b9a07a',d:'#7a6648',l:'#e2cfa8',k:'#3a2d1c'},
 {b:'#a7b3c4',d:'#6d7a8c',l:'#dfe9f6',k:'#3a4251'},
 {b:'#8d4be0',d:'#4d2490',l:'#cf9fff',k:'#26104a'},
 {b:'#ef7a1c',d:'#a03f0a',l:'#ffc65c',k:'#5a1d05'}
];

/* ---------- medición del cuerpo (por raza/género, una vez) ---------- */
const bodyInfoCache={};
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
  const pal=PAL[tier],top=fi.top,hh=fi.H*.36;
  const hw=Math.max(fi.hw,fi.H*.30)+PXs,cx=fi.hcx+(view==='s'?-PXs:0);
  const yTop=top-PXs,yEnd=top+hh*(view==='b'?.80:.55),ry=yEnd-yTop,rx=hw/2+(view==='s'?PXs:0);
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

/* armas y escudos (piezas sueltas con anclaje en la mano) */
function drawWeapon(g,fx,fi,tier,view,over){
  const pal=PAL[tier],H=fi.H,top=fi.top;
  g.save();g.translate(fx,0);
  let hx,hy,dx,dy;
  if(view==='f'){hx=fi.tr+PXs*2;hy=top+H*.62;dx=PXs*1.5;dy=-1}
  else if(view==='b'){hx=fi.tl-PXs*2;hy=top+H*.62;dx=-PXs*1.5;dy=-1}
  else{hx=fi.cx+fi.tw*.35;hy=top+H*.6;dx=PXs*3.2;dy=-2}
  const len=[H*.26,H*.5,H*.58,H*.6][tier];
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
  const pal=PAL[tier],H=fi.H,top=fi.top,r=H*.15;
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
const LOOK_SKIN=[{n:'Natural'},{n:'Clara',l:1.16,s:.9},{n:'Dorada',l:.94,h:-6,s:1.15},{n:'Morena',l:.78,h:-4,s:1.05},{n:'Oscura',l:.6,h:-3,s:.95},{n:'Fantasía',l:1,h:190,s:1.1}];
const LOOK_COLS=['#1d1a1a','#5a3a22','#c9a24a','#b4491f','#d9d9d9','#7a7f88','#3a6fd8','#d8509a','#3fae5a','#8a4bd8','#e8c84a','#c93a3a'];
const LOOK_COLN=['Negro','Castaño','Rubio','Pelirrojo','Blanco','Gris','Azul','Rosa','Verde','Morado','Amarillo','Rojo'];
/* qué cuerpos tienen pelo que se pueda teñir (los demás llevan casco, capucha, cuernos o son calvos) */
const LOOK_HAIR={human_m:1,human_f:1,elf_m:1,elf_f:1,darkelf_f:1,dwarf_f:1,orc_f:1,undead_f:1};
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
/* Recolor por CLASIFICACIÓN DE COLOR: se toma una muestra del color real de cada parte (pelo, ropa de arriba,
   pantalón, botas, piel) en el cuadro frontal y cada píxel se asigna a la parte cuyo color se parezca más
   (con una ventana de alturas muy permisiva). Así no dependemos de franjas fijas, que fallaban con cabezas grandes. */
const _q=v=>v>>3;
function modeColor(d,W,x0,x1,y0,y1){const m=new Map();
  for(let y=Math.max(0,y0|0);y<=y1;y++)for(let x=Math.max(0,x0|0);x<=x1;x++){const i=(y*W+x)*4;if(d[i+3]<200)continue;const Y=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255;if(Y<.16||Y>.93)continue;
    const k=(_q(d[i])<<10)|(_q(d[i+1])<<5)|_q(d[i+2]),o=m.get(k)||[0,0,0,0];o[0]++;o[1]+=d[i];o[2]+=d[i+1];o[3]+=d[i+2];m.set(k,o)}
  let best=null;m.forEach(o=>{if(!best||o[0]>best[0])best=o});if(!best||best[0]<4)return null;return [best[1]/best[0],best[2]/best[0],best[3]/best[0]]}
const lumA=c=>(c[0]*.3+c[1]*.59+c[2]*.11);
function applyLook(g,W,Hh,info,key,look){
  const id=g.getImageData(0,0,W,Hh),d=id.data,sk=LOOK_SKIN[look.skin|0]||LOOK_SKIN[0];
  /* rellenar huecos pequeños transparentes encerrados dentro del cuerpo (ej. hocico de la bestia) */
  {const seen=new Uint8Array(W*Hh);
   for(let f=0;f<6;f++){const x0=f*132,x1=x0+131;
    for(let y0=1;y0<Hh-1;y0++)for(let xs=x0+1;xs<x1;xs++){const o0=y0*W+xs;if(seen[o0]||d[o0*4+3]>=60)continue;
      const comp=[o0],st=[o0];seen[o0]=1;let edge=false;
      while(st.length){const o=st.pop(),x=o%W,y=(o/W)|0;if(x<=x0||x>=x1||y<=0||y>=Hh-1)edge=true;
        for(const n of [o-1,o+1,o-W,o+W]){if(n<0||n>=W*Hh||seen[n])continue;const nx=n%W;if(nx<x0||nx>x1)continue;if(d[n*4+3]<60){seen[n]=1;comp.push(n);st.push(n)}}
        }
      if(edge||comp.length>90)continue;
      for(let it=0;it<8&&comp.length;it++){for(const o of comp.slice()){let r=0,g2=0,b=0,c=0;for(const n of [o-1,o+1,o-W,o+W]){if(d[n*4+3]>=200){r+=d[n*4];g2+=d[n*4+1];b+=d[n*4+2];c++}}
        if(c){d[o*4]=r/c;d[o*4+1]=g2/c;d[o*4+2]=b/c;d[o*4+3]=255;comp.splice(comp.indexOf(o),1)}}}
    }}}
  if(/^beast/.test(key)){const seen=new Uint8Array(W*Hh),dk=o=>d[o*4+3]>=200&&(d[o*4]*.3+d[o*4+1]*.59+d[o*4+2]*.11)<45;
   for(let f=0;f<6;f++){const x0=f*132,x1=x0+131,Tf=info[f].top,Hf=info[f].H;
    for(let y0=Math.max(1,Tf|0);y0<Math.min(Hh-1,Tf+Hf*.3);y0++)for(let xs=x0+1;xs<x1;xs++){const o0=y0*W+xs;if(seen[o0]||!dk(o0))continue;
      const comp=[o0],st=[o0];seen[o0]=1;let touch=false;
      while(st.length){const o=st.pop();for(const n of [o-1,o+1,o-W,o+W]){if(d[n*4+3]<200)touch=true;else if(!seen[n]&&dk(n)){seen[n]=1;comp.push(n);st.push(n)}}}
      if(touch||comp.length<12||comp.length>140)continue;
      const set=new Set(comp);for(let it=0;it<10&&set.size;it++){for(const o of [...set]){let r=0,g2=0,b=0,c=0;for(const n of [o-1,o+1,o-W,o+W]){if(!set.has(n)&&d[n*4+3]>=200){r+=d[n*4];g2+=d[n*4+1];b+=d[n*4+2];c++}}
        if(c){d[o*4]=r/c;d[o*4+1]=g2/c;d[o*4+2]=b/c;set.delete(o)}}}
    }}}
  if(/^beast/.test(key)){
   for(let f=0;f<6;f++){const fi=info[f],x0=f*132,x1=x0+131,cxf=fi.hcx+x0,hwf=fi.hw;const miss=[];
    for(let y=Math.round(fi.top+fi.H*.12);y<=Math.round(fi.top+fi.H*.31);y++){
      for(let x=Math.max(x0+1,Math.round(cxf-hwf*1.05));x<=Math.min(x1-1,Math.round(cxf+hwf*1.05));x++){const o=y*W+x;if(d[o*4+3]>=60)continue;
        let L=false,R=false;for(let k=1;k<=hwf*1.1;k++){if(x-k>=x0&&d[(o-k)*4+3]>=200)L=true;if(x+k<=x1&&d[(o+k)*4+3]>=200)R=true}
        if(L&&R)miss.push(o)}}
    const set=new Set(miss);for(let it=0;it<14&&set.size;it++){for(const o of [...set]){let r=0,g2=0,b=0,c=0;for(const n of [o-1,o+1,o-W,o+W]){if(!set.has(n)&&d[n*4+3]>=200){r+=d[n*4];g2+=d[n*4+1];b+=d[n*4+2];c++}}
        if(c){d[o*4]=r/c;d[o*4+1]=g2/c;d[o*4+2]=b/c;d[o*4+3]=255;set.delete(o)}}}
   }}
  const f0=info[0],T0=f0.top,H0=f0.H,cx=f0.hcx,hw=f0.hw;
  const win=(q0,q1,wf)=>modeColor(d,W,cx-hw*wf,cx+hw*wf,T0+H0*q0,T0+H0*q1);
  const hasH=look.hair>=0&&LOOK_HAIR[key];
  const HEADB=/^dwarf/.test(key)?.42:/^(darkelf|beast|orc)/.test(key)?.37:.35;
  const refs=[];
  const skinC=modeColor(d,W,cx-hw*.2,cx+hw*.2,T0+H0*.13,T0+H0*.22);
  if(skinC)refs.push({n:'skin',c:skinC,y0:0,y1:1.1,dye:null});
  if(hasH){const c=win(.02,.10,.4)||win(.05,.14,.4);if(c)refs.push({n:'hair',c,y0:0,y1:/^dwarf/.test(key)?.5:.62,pal:lookPal(LOOK_COLS[look.hair])})}
  if(look.top>=0){const c=win(.44,.56,.32);if(c)refs.push({n:'top',c,y0:HEADB,y1:.76,pal:lookPal(LOOK_COLS[look.top])})}
  if(look.legs>=0){const c=win(.70,.78,.3)||win(.66,.8,.4);if(c)refs.push({n:'legs',c,y0:.52,y1:.93,pal:lookPal(LOOK_COLS[look.legs])})}
  if(look.boots>=0){const c=win(.90,.97,.4)||win(.86,.99,.4);if(c)refs.push({n:'boots',c,y0:.76,y1:1.05,pal:lookPal(LOOK_COLS[look.boots])})}
  /* si dos partes tienen casi el mismo color (vestido de una pieza), manda la altura */
  const tint=(i,ref,Yp)=>{const p=ref.pal,k=hex(p.k),b=hex(p.b),l=hex(p.l),t=Yp/Math.max(20,lumA(ref.c)),s=Math.min(1,Math.max(0,.5+(t-1)*.5));
    let r,g2,bl;if(s<.5){const u=s*2;r=k[0]+(b[0]-k[0])*u;g2=k[1]+(b[1]-k[1])*u;bl=k[2]+(b[2]-k[2])*u}else{const u=(s-.5)*2;r=b[0]+(l[0]-b[0])*u;g2=b[1]+(l[1]-b[1])*u;bl=b[2]+(l[2]-b[2])*u}
    d[i]=r;d[i+1]=g2;d[i+2]=bl};
  const lab=new Int8Array(W*Hh).fill(-1);
  for(let f=0;f<6;f++){const fi=info[f],fx=f*132,T=fi.top,H=fi.H,y0=Math.max(0,Math.round(T-2)),y1=Math.min(Hh-1,fi.bot+2);
    for(let y=y0;y<=y1;y++){const rr=(y-T)/H;
      for(let x=fx;x<fx+132;x++){const i=(y*W+x)*4;if(d[i+3]<60)continue;
        const r=d[i],g2=d[i+1],b=d[i+2],Yp=r*.3+g2*.59+b*.11;if(Yp<38)continue;
        if(Yp>215&&Math.max(r,g2,b)-Math.min(r,g2,b)<40)continue;
        let best=-1,bd=1e9;
        for(let k=0;k<refs.length;k++){const rf=refs[k];
          const sc=Yp>0?lumA(rf.c)/Yp:1,cl=Math.min(1.8,Math.max(.55,sc));
          let dd=Math.hypot(r*cl-rf.c[0],g2*cl-rf.c[1],b*cl-rf.c[2])+Math.abs(Math.log(Math.max(.2,Yp/Math.max(20,lumA(rf.c)))))*18;
          if(rr<rf.y0)dd+=(rf.y0-rr)*(rf.n==='top'?1400:260);else if(rr>rf.y1)dd+=(rr-rf.y1)*260;
          if(dd<bd){bd=dd;best=k}}
        if(best<0||bd>(refs[best].n==='skin'?78:112))continue;
        lab[y*W+x]=best}}}
  /* suavizado: voto por mayoría en 3x3 (quita el moteado) */
  const nr=refs.length;
  for(let pass=0;pass<3;pass++){const L2=lab.slice();
    for(let y=1;y<Hh-1;y++)for(let x=1;x<W-1;x++){const o=y*W+x;if(lab[o]<0)continue;
      const cnt=[0,0,0,0,0,0];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const l=lab[o+dy*W+dx];if(l>=0)cnt[l]++}
      let bk=lab[o],bc=cnt[bk];for(let k=0;k<nr;k++)if(cnt[k]>bc){bc=cnt[k];bk=k}
      L2[o]=bk}
    lab.set(L2)}
  for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const o=y*W+x,k=lab[o];if(k<0)continue;const i=o*4,rf=refs[k],r=d[i],g2=d[i+1],b=d[i+2],Yp=r*.3+g2*.59+b*.11;
    if(rf.n==='skin'){if(sk.l||sk.h||sk.s){let[h,s,l]=rgb2hsl(r,g2,b);const c2=hsl2rgb(h+(sk.h||0),Math.min(1,s*(sk.s||1)),Math.min(.97,l*(sk.l||1)));d[i]=c2[0];d[i+1]=c2[1];d[i+2]=c2[2]}continue}
    tint(i,rf,Yp)}
  g.putImageData(id,0,0)}

/* ---------- composición ---------- */
const compCache=new Map();
function composeStrip(key,eq,look){
  const sig=key+'|w'+eq.weapon+'|'+lookSig(look); /* el equipo NO se ve (como en Tibia): solo el arma */
  let c=compCache.get(sig);if(c)return c;
  const im=IMG(BODY_SRC(key));if(!ok(im))return null;
  const info=bodyInfo(key,im),W=im.naturalWidth,Hh=im.naturalHeight;
  c=document.createElement('canvas');c.width=W;c.height=Hh;
  const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0);
  if(!lookIsDef(look))applyLook(g,W,Hh,info,key,look);
  const tH=-1,tC=-1,tL=-1,tB=-1,tS=-1,tW=eqTier(eq,'weapon');
  const BAND={chest:[.40,.62],legs:[.60,.82],boots:[.82,1.02]};
  if(tC>=1||tL>=1||tB>=1){ /* 1) mapa de color por pieza */
    const id=g.getImageData(0,0,W,Hh);
    for(let f=0;f<6;f++){const fi=info[f],T=fi.top,H=fi.H,fx=f*132;
      if(tL>=1)gradBand(id,W,fx,Math.round(T+H*BAND.legs[0]),Math.round(T+H*BAND.legs[1]),PAL[tL]);
      if(tB>=1)gradBand(id,W,fx,Math.round(T+H*BAND.boots[0]),fi.bot+PXs,PAL[tB]);
      if(tC>=1)gradBand(id,W,fx,Math.round(T+H*BAND.chest[0]),Math.round(T+H*BAND.chest[1]),PAL[tC])}
    g.putImageData(id,0,0)}
  for(let f=0;f<6;f++){
    const fi=info[f],fx=f*132,view=viewOf(f),T=fi.top,H=fi.H;
    if(tS>=0&&view==='s')drawShield(g,fx,fi,tS,view);
    if(tL>=1)tintBand(g,fx,Math.round(T+H*BAND.legs[0]),Math.round(T+H*BAND.legs[1]),PAL[tL],tL,view,fi,'legs');
    if(tB>=1)tintBand(g,fx,Math.round(T+H*BAND.boots[0]),fi.bot+PXs,PAL[tB],tB,view,fi,'boots');
    if(tC>=1)tintBand(g,fx,Math.round(T+H*BAND.chest[0]),Math.round(T+H*BAND.chest[1]),PAL[tC],tC,view,fi,'chest');
    if(tH>=1)drawHelmet(g,fx,fi,tH,view);
    if(tS>=0&&view!=='s')drawShield(g,fx,fi,tS,view);
    if(tW>=0)drawWeapon(g,fx,fi,tW,view)}
  if(compCache.size>48)compCache.delete(compCache.keys().next().value);
  compCache.set(sig,c);return c}
