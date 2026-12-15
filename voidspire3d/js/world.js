'use strict';
/* =========================================================
   MUNDO · Ciudad OnlyCrash (Fase 1)
   Mapa por tiles de 64px, chunks de 8x8 tiles, varios pisos
   ========================================================= */
const TS=64, ELEV=40, CHK=8, CHPX=TS*CHK;
const T={VOID:0,SNOW:1,COBBLE:2,DIRT:3,TUNDRA:4,SWAMP:5,WATER:6,SAND:7,CAVE:8,WALL:9,LAVA:10,ASH:11,WOOD:12,ROCK:13,GRAVEL:14,BRICK:15,CARPET:16,ICE:17,STAIRS:18,GRASS:19};
const SOLIDT=new Uint8Array(32);[T.VOID,T.WATER,T.WALL,T.ROCK,T.LAVA].forEach(t=>SOLIDT[t]=1);
const SLOWT=new Float32Array(32).fill(1);SLOWT[T.SWAMP]=.62;SLOWT[T.SAND]=.9;

function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash2(x,y,s){let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1013904223);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vnoise(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=hash2(xi,yi,s),b=hash2(xi+1,yi,s),c=hash2(xi,yi+1,s),d=hash2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}

class Level{
  constructor(id,name,w,h){
    this.id=id;this.name=name;this.w=w;this.h=h;
    this.t=new Uint8Array(w*h);this.ht=new Uint8Array(w*h);
    this.spec=new Map();this.buckets=new Map();this.objs=[];this.lights=[];
    this.doors=[];this.traps=[];this.arr={};this.rooms=[];this.zones=[];this.npcs=[];this.spawns=[];
    this.under=false;this.wallStyle='city';this.amb=null;this.mini=null;this.interior=false;this.buildings=[];this.winfo=new Map();
  }
  get(x,y){return(x<0||y<0||x>=this.w||y>=this.h)?T.VOID:this.t[y*this.w+x]}
  set(x,y,t){if(x>=0&&y>=0&&x<this.w&&y<this.h)this.t[y*this.w+x]=t}
  H(x,y){return(x<0||y<0||x>=this.w||y>=this.h)?0:this.ht[y*this.w+x]}
  sp(x,y){return this.spec.get(y*this.w+x)}
  setSpec(x,y,s){s.tx=x;s.ty=y;this.spec.set(y*this.w+x,s);if(s.k==='door'||s.k==='gate'){s.open=0;this.doors.push(s)}if(s.k==='trap')this.traps.push(s);return s}
  add(o){
    if(o.bx0===undefined){const hw=o.hw||70,up=o.up||170,dn=o.dn||24;o.bx0=o.x-hw;o.bx1=o.x+hw;o.by0=o.y-up;o.by1=o.y+dn}
    this.objs.push(o);
    const x0=Math.floor(o.bx0/CHPX),x1=Math.floor(o.bx1/CHPX),y0=Math.floor(o.by0/CHPX),y1=Math.floor(o.by1/CHPX);
    for(let cy=y0;cy<=y1;cy++)for(let cx=x0;cx<=x1;cx++){const k=cy*1000+cx;let b=this.buckets.get(k);if(!b){b=[];this.buckets.set(k,b)}b.push(o)}
    return o;
  }
  light(x,y,r,c,a,fl){this.lights.push({x,y,r,c:c||[255,200,110],a:a===undefined?.5:a,fl:fl||0})}
}

/* ---------- alturas y colisiones ---------- */
function cornerH(L,x,y){ // alturas (nw,ne,se,sw) de un tile
  const i=y*L.w+x,b=L.ht[i],s=L.spec.get(i);
  if(s&&s.k==='ramp'){const d=s.dir,n=b+1;
    if(d==='n')return[n,n,b,b];if(d==='s')return[b,b,n,n];if(d==='e')return[b,n,n,b];return[n,b,b,n]}
  return[b,b,b,b];
}
function heightAt(L,x,y){
  const tx=Math.floor(x/TS),ty=Math.floor(y/TS);if(tx<0||ty<0||tx>=L.w||ty>=L.h)return 0;
  const i=ty*L.w+tx,s=L.spec.get(i),b=L.ht[i];
  if(s&&s.k==='ramp'){const fx=x/TS-tx,fy=y/TS-ty;
    if(s.dir==='n')return b+(1-fy);if(s.dir==='s')return b+fy;if(s.dir==='e')return b+fx;return b+(1-fx)}
  return b;
}
const BLK={
  tree:(o,x,y)=>Math.abs(x-o.x)<15*o.s&&y>o.y-9*o.s&&y<o.y+7*o.s,
  deadtree:(o,x,y)=>Math.abs(x-o.x)<11*o.s&&y>o.y-8*o.s&&y<o.y+6*o.s,
  rock:(o,x,y)=>Math.abs(x-o.x)<20*o.s&&y>o.y-13*o.s&&y<o.y+6*o.s,
  crystal:(o,x,y)=>Math.abs(x-o.x)<14*o.s&&y>o.y-10*o.s&&y<o.y+5*o.s,
  fountain:(o,x,y)=>{const dx=(x-o.x)/96,dy=(y-o.y)/40;return dx*dx+dy*dy<1},
  bld:(o,x,y)=>x>o.x0+22&&x<o.x1-22&&y>o.y-o.h*.17&&y<o.y&&Math.abs(x-o.dx)>=34,
  tower:(o,x,y)=>x>o.x-96&&x<o.x+96&&y>o.y-70&&y<o.y&&Math.abs(x-o.dx)>=30,
  prop:(o,x,y)=>Math.abs(x-o.x)<o.w/2+3&&y>o.y-o.d&&y<o.y+4,
  lamp:(o,x,y)=>Math.abs(x-o.x)<6&&y>o.y-5&&y<o.y+3,
  obelisk:(o,x,y)=>Math.abs(x-o.x)<14&&y>o.y-8&&y<o.y+5,
  sign:(o,x,y)=>Math.abs(x-o.x)<8&&y>o.y-5&&y<o.y+3
};
function blocked(L,x,y,fromH){
  const tx=Math.floor(x/TS),ty=Math.floor(y/TS);
  if(tx<0||ty<0||tx>=L.w||ty>=L.h)return true;
  const i=ty*L.w+tx;
  if(SOLIDT[L.t[i]])return true;
  const s=L.spec.get(i);if(s&&(s.k==='door'||s.k==='gate')&&s.open<.6)return true;
  if(fromH!==undefined&&Math.abs(heightAt(L,x,y)-fromH)>.55)return true;
  const cx=Math.floor(x/CHPX),cy=Math.floor(y/CHPX);
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const b=L.buckets.get((cy+dy)*1000+cx+dx);if(!b)continue;
    for(let k=0;k<b.length;k++){const o=b[k],f=BLK[o.k];if(f&&!o.nb&&f(o,x,y))return true}}
  return false;
}

/* ---------- utilidades de generación ---------- */
function paint(L,x0,y0,x1,y1,type,o){o=o||{};const j=o.j===undefined?3:o.j,seed=o.seed||1,only=o.only;
  for(let y=y0-j;y<=y1+j;y++)for(let x=x0-j;x<=x1+j;x++){
    const d=Math.min(x-x0,x1-x,y-y0,y1-y),n=vnoise(x*.33,y*.33,seed)*j*1.6-j*.6;
    if(d>=n&&(!only||only.includes(L.get(x,y))))L.set(x,y,type)}}
function disc(L,cx,cy,r,type,o){o=o||{};const j=o.j||0,seed=o.seed||3,only=o.only;
  for(let y=Math.floor(cy-r-2);y<=cy+r+2;y++)for(let x=Math.floor(cx-r-2);x<=cx+r+2;x++){
    const d=Math.hypot(x-cx,y-cy)+(vnoise(x*.4,y*.4,seed)-.5)*j;if(d<=r&&(!only||only.includes(L.get(x,y))))L.set(x,y,type)}}
function segDist(px,py,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];let t=((px-a[0])*dx+(py-a[1])*dy)/(dx*dx+dy*dy||1);t=Math.max(0,Math.min(1,t));return Math.hypot(px-(a[0]+t*dx),py-(a[1]+t*dy))}
function road(L,pts,half,type,skip){skip=skip||[T.WATER,T.WALL,T.ROCK,T.LAVA,T.STAIRS,T.WOOD];
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;pts.forEach(p=>{x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])});
  for(let y=Math.floor(y0-half-1);y<=y1+half+1;y++)for(let x=Math.floor(x0-half-1);x<=x1+half+1;x++){
    let m=1e9;for(let i=0;i<pts.length-1;i++)m=Math.min(m,segDist(x+.5,y+.5,pts[i],pts[i+1]));
    if(m<=half&&!skip.includes(L.get(x,y)))L.set(x,y,type)}}
function setH(L,x0,y0,x1,y1,h){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x>=0&&y>=0&&x<L.w&&y<L.h)L.ht[y*L.w+x]=h}

/* ---------- edificios por piezas (por piezas): paredes + suelo + techo que se vuelve transparente ---------- */
function hexRGB(c){c=c.replace('#','');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]}
function buildHouse(L,tx,ty,w,h,o){
  const b={tx,ty,w,h,n:o.n,id:o.id,roof:o.roof,roof2:o.roof2,wall:o.wall||[150,140,130],a:1,ht:o.ht||0,chim:o.chim,door:o.door,door2:!!o.door2,rent:o.rent,img:null,fac:null,ws:o.fac?o.fac.s:null,wc:o.fac&&o.fac.pal&&o.fac.pal.wall?hexRGB(o.fac.pal.wall):null,rc:o.fac&&o.fac.pal&&o.fac.pal.roof?hexRGB(o.fac.pal.roof):null,noroof:false,ia:1,th:o.theme||null,lc:o.lc||null};
  L.buildings.push(b);
  for(let y=ty;y<ty+h;y++)for(let x=tx;x<tx+w;x++){
    const edge=x===tx||x===tx+w-1||y===ty||y===ty+h-1;
    L.set(x,y,edge?T.WALL:(o.floor||T.WOOD));L.ht[y*L.w+x]=b.ht;
    if(edge)L.winfo.set(y*L.w+x,{b,win:false});
  }
  const dy=ty+h-1;
  for(let x=tx+1;x<tx+w-1;x++){const wi=L.winfo.get(dy*L.w+x);if(wi&&Math.abs(x-(tx+o.door))>1&&(x-tx)%2===0)wi.win=true}
  for(let y=ty+2;y<ty+h-2;y+=2){const wi=L.winfo.get(y*L.w+tx);if(wi)wi.win=true;const wj=L.winfo.get(y*L.w+tx+w-1);if(wj)wj.win=true}
  (o.door2?[tx+o.door,tx+o.door+1]:[tx+o.door]).forEach(x=>{L.set(x,dy,o.floor||T.WOOD);L.winfo.delete(dy*L.w+x);L.setSpec(x,dy,{k:'door',dir:'ns',wood:1,house:1,b})});
  (o.rugs||[]).forEach(r=>{for(let y=0;y<r[3];y++)for(let x=0;x<r[2];x++){const px=tx+1+r[0]+x,py=ty+1+r[1]+y;if(px<=tx||px>=tx+w-1||py<=ty||py>=ty+h-1)continue;L.set(px,py,T.CARPET)}});
  const cx=(tx+w/2)*TS,cy=(ty+h/2+.5)*TS;
  L.light(cx,cy,w*TS*.62,o.lightc||[255,190,100],.5,1);
  L.light((tx+o.door+.5)*TS,(dy+1.2)*TS,120,[255,190,100],.35);
  return b;
}
/* ---------- casas en alquiler de cada ciudad (tx,ty = esquina; w,h con paredes). Las marcadas n:1 se construyen al final de genSurface ---------- */
const HOUSE_TOWNS={ciudad:{n:'Ciudad de OnlyCrash',mul:1},escarcha:{n:'Aldea Escarcha',mul:.8},khet:{n:'Oasis de Khet',mul:.9},ankra:{n:'Ankrahmun',mul:1.1}};
const TORREONES=[];
const HOUSE_LOTS=[
 
 
 {id:'a1',town:'ankra',tx:230,ty:105,w:6,h:5,n:1},{id:'a2',town:'ankra',tx:238,ty:105,w:7,h:6,n:1},{id:'a3',town:'ankra',tx:247,ty:105,w:6,h:5,n:1},{id:'a4',town:'ankra',tx:256,ty:105,w:7,h:5,n:1},{id:'a5',town:'ankra',tx:276,ty:105,w:6,h:5,n:1},{id:'a6',town:'ankra',tx:284,ty:105,w:7,h:6,n:1},{id:'a7',town:'ankra',tx:293,ty:105,w:6,h:5,n:1},{id:'a8',town:'ankra',tx:302,ty:105,w:8,h:6,n:1},{id:'a9',town:'ankra',tx:230,ty:119,w:6,h:5,n:1},{id:'a10',town:'ankra',tx:238,ty:119,w:7,h:6,n:1},{id:'a11',town:'ankra',tx:247,ty:119,w:6,h:5,n:1},{id:'a12',town:'ankra',tx:256,ty:119,w:7,h:5,n:1},{id:'a13',town:'ankra',tx:276,ty:119,w:6,h:5,n:1},{id:'a14',town:'ankra',tx:284,ty:119,w:7,h:6,n:1},{id:'a15',town:'ankra',tx:293,ty:119,w:6,h:5,n:1},{id:'a16',town:'ankra',tx:302,ty:119,w:8,h:6,n:1},
 {id:'e1',town:'escarcha',tx:30,ty:54,w:6,h:5},{id:'e2',town:'escarcha',tx:30,ty:67,w:7,h:6},
 {id:'e3',town:'escarcha',tx:9,ty:79,w:5,h:4,n:1},{id:'e4',town:'escarcha',tx:16,ty:79,w:7,h:5,n:1},{id:'e5',town:'escarcha',tx:34,ty:79,w:5,h:5,n:1},{id:'e6',town:'escarcha',tx:41,ty:79,w:6,h:5,n:1},{id:'e7',town:'escarcha',tx:49,ty:79,w:8,h:6,n:1},{id:'e8',town:'escarcha',tx:11,ty:87,w:6,h:6,n:1},{id:'e9',town:'escarcha',tx:19,ty:87,w:5,h:4,n:1},{id:'e10',town:'escarcha',tx:34,ty:87,w:7,h:6,n:1},
 {id:'k1',town:'khet',tx:142,ty:53,w:6,h:6},
 {id:'k2',town:'khet',tx:139,ty:67,w:5,h:4,n:1},{id:'k3',town:'khet',tx:164,ty:67,w:7,h:5,n:1},{id:'k4',town:'khet',tx:139,ty:75,w:5,h:5,n:1},{id:'k5',town:'khet',tx:146,ty:75,w:6,h:5,n:1},{id:'k6',town:'khet',tx:154,ty:75,w:8,h:6,n:1},{id:'k7',town:'khet',tx:139,ty:83,w:6,h:6,n:1},{id:'k8',town:'khet',tx:147,ty:83,w:5,h:4,n:1},{id:'k9',town:'khet',tx:147,ty:91,w:7,h:6,n:1},{id:'k10',town:'khet',tx:156,ty:91,w:6,h:5,n:1}];
/* ---------- Ciudades orgánicas: calles curvas (splines), edificios con variación, mercado y casas repartidas. Una plantilla, espejada por ciudad ---------- */
const CAP={cx:285,cy:290,hw:33,hh:27,rr:7,
 roads:[
  [[285,277],[284,283],[286,287],[285,291],[284,300],[286,309],[285,317]],
  [[252,291],[263,289],[274,291],[285,290],[297,292],[308,289],[318,291]],
  [[256,303],[270,301],[285,302],[300,301],[314,303]],
  [[257,279],[266,278],[276,279]],
  [[296,279],[306,278],[314,279]]],
 named:{palacio:[273,264,24,12],sala:[252,267,19,9],banco:[299,267,9,9],templo:[252,279,9,6],taberna:[262,279,9,9],alquimia:[299,279,9,7],herreria:[309,279,9,8]},
 towers:[[249,284,5,5],[249,295,5,5],[318,284,5,5],[318,295,5,5],[276,317,5,5],[291,317,5,5]],
 plaza:[285,289,3],market:[303,309,3],
 stalls:[[293,304,5,4],[309,304,5,4],[293,313,5,4],[309,313,5,4]]};
const CAP_NPCS={pantano:['Ondina · Alquimista','Marek · Herrero','Bruno · Taberna'],bosque:['Silvana · Alquimista','Torvin · Herrero','Aldara · Taberna'],montana:['Gimra · Alquimista','Bofur · Herrero','Dorin · Taberna'],escarcha:['Yara · Alquimista','Skald · Herrero','Helga · Taberna'],ankra:['Nefertari · Alquimista','Khnum · Herrero','Mentu · Taberna'],khet:['Sabah · Alquimista','Idris · Herrero','Layla · Taberna'],darashia:['Zahra · Alquimista','Tariq · Herrero','Karim · Taberna'],palma:['Kaia · Alquimista','Makoa · Herrero','Noa · Taberna'],brisa:['Perla · Alquimista','Ciro · Herrero','Coral Mar · Taberna']};
const GROW={banco:[4,3],alquimia:[3,3],herreria:[3,3],taberna:[4,3]};const MS=1.41;const SPREAD=1.3,CAP_SC=1.3; /* la capital se achica solo a lo alto: la fila de edificios grandes ya está pegada */const CITY_SC=1.3; /* ciudades secundarias: 75% del tamaño de la capital */
const CITY_DEFS=[
 {id:'ciudad',name:'Ciudad de OnlyCrash',cx:285,cy:290,mx:0,capital:1,pre:'p',base:'GRASS',clear:6,bank:'Tesorero Aldric',temple:{n:'Padre Elián · Templo',k:'human_m'},realtor:'Brisa · Inmobiliaria',mul:1,seed:777},
 {id:'pantano',theme:'swamp',name:'Puerto Cieno',cx:368,cy:372,mx:1,pre:'q',base:'GRASS',clear:0,bank:'Tesorera Mara',temple:{n:'Sacerdotisa Nerea · Templo',k:'elf_f'},realtor:'Cora · Inmobiliaria',mul:.9,seed:913},
 {id:'bosque',theme:'forest',name:'Villa Fronda',cx:175,cy:360,mx:0,pre:'r',base:'GRASS',clear:0,tree:.15,bank:'Tesorero Elarion',temple:{n:'Sacerdote Faelan · Templo',k:'elf_m'},realtor:'Elia · Inmobiliaria',mul:.95,seed:2087},
 {id:'montana',theme:'rock',name:'Kar-Dun',cx:203,cy:196,mx:1,pre:'r2',base:'GRAVEL',clear:0,bank:'Tesorero Durgan',temple:{n:'Sacerdote Thrain · Templo',k:'dwarf_m'},realtor:'Brunhilda · Inmobiliaria',mul:0.95,seed:3301},
 {id:'escarcha',theme:'snow',name:'Aldea Escarcha',cx:230,cy:66,mx:0,pre:'e',base:'SNOW',clear:0,tree:0.05,bank:'Tesorera Wyn',temple:{n:'Hermana Selene · Templo',k:'human_f'},realtor:'Ruth · Inmobiliaria',mul:0.8,seed:4402},
 {id:'ankra',theme:'desert',name:'Ankrahmun',cx:580,cy:190,mx:1,pre:'a',base:'SAND',clear:0,jg:1,tree:0.03,bank:'Tesorero Hakim',temple:{n:'Sacerdote Khepri · Templo',k:'human_m'},realtor:'Nefer · Inmobiliaria',mul:1.1,seed:5503},
 {id:'khet',theme:'desert',name:'Oasis de Khet',cx:560,cy:346,mx:0,pre:'k',base:'SAND',clear:0,jg:1,tree:0.04,bank:'Tesorero Amun',temple:{n:'Sacerdote Anhur · Templo',k:'human_m'},realtor:'Zaid · Inmobiliario',mul:0.9,seed:6604},
 {id:'darashia',theme:'desert',name:'Darashia',cx:579,cy:439,mx:1,pre:'s',base:'SAND',clear:0,jg:1,tree:0.03,bank:'Tesorero Jamal',temple:{n:'Sacerdote Rashid · Templo',k:'human_m'},realtor:'Samira · Inmobiliaria',mul:1,seed:7705},
 {id:'palma',theme:'tropic',name:'Puerto Palma',cx:82,cy:464,mx:0,pre:'t',base:'GRASS',clear:0,jg:1,tree:0.1,bank:'Tesorera Nalani',temple:{n:'Sacerdotisa Moana · Templo',k:'human_f'},realtor:'Lani · Inmobiliaria',mul:0.9,seed:8806},
 {id:'brisa',theme:'tropic',name:'Isla Brisa',cx:448,cy:464,mx:1,pre:'u',base:'GRASS',clear:0,jg:1,tree:0.1,bank:'Tesorero Marino',temple:{n:'Sacerdote Coral · Templo',k:'elf_f'},realtor:'Brisa Mar · Inmobiliaria',mul:0.9,seed:9907}];
CITY_DEFS.forEach(d=>{d.ox=d.cx;d.oy=d.cy;d.cx=Math.round(d.cx*MS);d.cy=Math.round(d.cy*MS)});
function cityGeom(d){const mx=d.mx?-1:1,sx=SPREAD,sy=d.capital?CAP_SC:CITY_SC*(1+((d.seed%7)/7)*.12),sc=sx,X=x=>d.cx+mx*(x-CAP.cx)*sx,Y=y=>d.cy+(y-CAP.cy)*sy;
  const rr=r=>{const x=mx>0?d.cx+(r[0]-CAP.cx)*sc:d.cx-(r[0]-CAP.cx)*sc-r[2];return [Math.round(x),Math.round(Y(r[1])),r[2],r[3]]};
  const G={d,cx:d.cx,cy:d.cy,hw:CAP.hw*sc,hh:CAP.hh*sy,rr:CAP.rr*sc,roads:CAP.roads.map(r=>r.map(p=>[Math.round(X(p[0])),Math.round(Y(p[1]))])),named:{},towers:CAP.towers.map(rr),plaza:[Math.round(X(CAP.plaza[0])),Math.round(Y(CAP.plaza[1])),CAP.plaza[2]],market:[Math.round(X(CAP.market[0])),Math.round(Y(CAP.market[1])),CAP.market[2]],stalls:CAP.stalls.map(rr)};
  Object.keys(CAP.named).forEach(k=>{G.named[k]=rr(CAP.named[k])});
  if(!d.capital){const J=mulberry(d.seed+1),j=n=>Math.round((J()-.5)*2*n);G.roads.forEach(r=>{for(let k=1;k<r.length-1;k++){r[k][0]+=j(3);r[k][1]+=j(3)}});if(J()<.5){const a=G.named.banco,b=G.named.taberna,t=[a[0],a[1]];a[0]=b[0];a[1]=b[1];b[0]=t[0];b[1]=t[1]}if(J()<.5){const a=G.named.alquimia,b=G.named.herreria,t0=a[0],t1=a[1],h=a[3];a[0]=b[0];a[1]=b[1]+b[3]-a[3];b[0]=t0;b[1]=t1+h-b[3]}G.plaza[0]+=j(4);G.plaza[1]+=j(2);G.market[0]+=j(5);G.market[1]+=j(2);Object.keys(G.named).forEach(k=>{if(k==='palacio')return;const q=G.named[k];q[0]+=j(1);q[1]+=j(1)})}
  if(!d.capital){const p=G.named.palacio;G.named.palacio=[p[0]+Math.floor((p[2]-14)/2),p[1]+2,14,10]}
  if(!d.capital){const p=G.named.palacio;Object.keys(G.named).forEach(k=>{if(k==='palacio')return;const q=G.named[k];if(p[0]<q[0]+q[2]&&q[0]<p[0]+p[2]&&p[1]<q[1]+q[3]&&q[1]<p[1]+p[3]){if(p[0]>=q[0])p[0]=q[0]+q[2]+1;else p[0]=q[0]-p[2]-1}})}
  Object.keys(GROW).forEach(k=>{const q=G.named[k],g=GROW[k];if(q)G.named[k]=[q[0]-(g[0]>>1),q[1]-g[1],q[2]+g[0],q[3]+g[1]]});
  {const ks=Object.keys(G.named).filter(k=>k!=='palacio');for(let it=0;it<4;it++)for(const k of ks)for(const m of ks){if(k>=m)continue;const A=G.named[k],B=G.named[m];if(A[0]<B[0]+B[2]+1&&B[0]<A[0]+A[2]+1&&A[1]<B[1]+B[3]+1&&B[1]<A[1]+A[3]+1){const ov=Math.min(A[0]+A[2],B[0]+B[2])-Math.max(A[0],B[0])+1;if(A[0]+A[2]/2<B[0]+B[2]/2)B[0]+=ov;else B[0]-=ov}}}
  const hw=Math.round(CAP.hw*sc),hh=Math.round(CAP.hh*sy),rd=Math.round(CAP.rr*sc);
  G.wall={town:d.id,n:d.name,avenues:[],x0:d.cx-hw,y0:d.cy-hh,x1:d.cx+hw,y1:d.cy+hh,r:[rd,rd,rd,rd],gates:[['w',d.cy-1,d.cy+1],['e',d.cy-1,d.cy+1],['s',d.cx-1,d.cx+1]],base:d.base};
  return G}
const GEOM={};CITY_DEFS.forEach(d=>{GEOM[d.id]=cityGeom(d)});
function capRoadTiles(G){const set=new Set(),cr=(p0,p1,p2,p3,t)=>[0,1].map(i=>.5*((2*p1[i])+(-p0[i]+p2[i])*t+(2*p0[i]-5*p1[i]+4*p2[i]-p3[i])*t*t+(-p0[i]+3*p1[i]-3*p2[i]+p3[i])*t*t*t));
  G.roads.forEach(r=>{const P=[r[0],...r,r[r.length-1]];for(let k=1;k<P.length-2;k++)for(let t=0;t<1;t+=.04){const q=cr(P[k-1],P[k],P[k+1],P[k+2],t);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(dx*dx+dy*dy<=2)set.add((Math.round(q[1])+dy)*1000+Math.round(q[0])+dx)}});
  [G.plaza,G.market].forEach(c=>{for(let y=-c[2];y<=c[2];y++)for(let x=-c[2];x<=c[2];x++)if(x*x+y*y<=c[2]*c[2])set.add((c[1]+y)*1000+c[0]+x)});return set}
function capInside(G,x,y,m){const dx=Math.max(Math.abs(x-G.cx)-(G.hw-G.rr),0),dy=Math.max(Math.abs(y-G.cy)-(G.hh-G.rr),0);return Math.hypot(dx,dy)<=G.rr-(m||3)}
CITY_DEFS.forEach(d=>{const G=GEOM[d.id],R=mulberry(d.seed),road=capRoadTiles(G),rects=Object.values(G.named).concat(G.towers,G.stalls).map(r=>r.slice());let n=0;
  const hitRoad=(x,y,w,h,m)=>{for(let yy=y-m;yy<y+h+m;yy++)for(let xx=x-m;xx<x+w+m;xx++)if(road.has(yy*1000+xx))return true;return false};
  const hitB=(x,y,w,h,m)=>rects.some(r=>x-m<r[0]+r[2]&&x+w+m>r[0]&&y-m<r[1]+r[3]&&y+h+m>r[1]);
  const stripHit=(x,y,w,h)=>rects.some(r=>x<r[0]+r[2]&&x+w>r[0]&&y<r[1]+r[3]+2&&y+h>r[1]+r[3]);
  const ok=(x,y,w,h)=>{const sm=d.capital?3:2;if(![[x,y],[x+w,y],[x,y+h+sm],[x+w,y+h+sm]].every(c=>capInside(G,c[0],c[1],sm)))return false;
    if(hitRoad(x,y,w,h+1,1)||hitB(x,y,w,h,1)||hitB(x,y+h,w,2,0))return false;return true};
  /* casas en fila a lo largo de las calles (ciudad compacta): lados alternos, anchos y altos variados, algun callejon */
  const ok2=(x,y,w,h)=>[[x,y],[x+w,y],[x,y+h+1],[x+w,y+h+1]].every(c=>capInside(G,c[0],c[1],1))&&!hitRoad(x,y,w,h+1,0)&&!hitB(x,y,w,h,1);
  {const _ok2=(x,y,w,h)=>[[x,y],[x+w,y],[x,y+h+1],[x+w,y+h+1]].every(c=>capInside(G,c[0],c[1],1))&&!hitRoad(x,y,w,h+1,0)&&!hitB(x,y,w,h,1);
   const cr=(p0,p1,p2,p3,t)=>[0,1].map(i=>.5*((2*p1[i])+(-p0[i]+p2[i])*t+(2*p0[i]-5*p1[i]+4*p2[i]-p3[i])*t*t+(-p0[i]+3*p1[i]-3*p2[i]+p3[i])*t*t*t));
   const maxN=d.capital?44:26;
   let dbg=[0,0,0,0,0];
   G.roads.forEach(r=>{const P=[r[0],...r,r[r.length-1]],pts=[];for(let k=1;k<P.length-2;k++)for(let t=0;t<1;t+=.05)pts.push(cr(P[k-1],P[k],P[k+1],P[k+2],t));
    for(let side=0;side<2;side++){let i=0;while(i<pts.length-2&&n<maxN){const p=pts[i],q=pts[Math.min(pts.length-1,i+2)],tx=q[0]-p[0],ty=q[1]-p[1];const w=7+(R()*4|0),h=6+(R()*3|0);let x,y;
       if(Math.abs(tx)>=Math.abs(ty)){x=Math.round(p[0]);y=side?Math.round(p[1])+3:Math.round(p[1])-3-h}else{y=Math.round(p[1]);x=side?Math.round(p[0])+3:Math.round(p[0])-3-w}
       dbg[0]++;if(!(([[x,y],[x+w,y],[x,y+h+1],[x+w,y+h+1]].every(c=>capInside(G,c[0],c[1],1)))))dbg[1]++;else if(hitRoad(x,y,w,h+1,0))dbg[2]++;else if(hitB(x,y,w,h,1))dbg[3]++;if(ok2(x,y,w,h)){rects.push([x,y,w,h]);HOUSE_LOTS.push({id:d.pre+(++n),town:d.id,tx:x,ty:y,w,h,n:1,gen:1});i+=Math.max(2,Math.round((w+(R()<.3?2:1))/.45))}else i+=2}}})}
  const K=d.capital?[6,12,8,18]:[4,8,5,12];for(let tries=0;tries<(d.capital?14000:12000)&&n<(d.capital?52:30);tries++){const w=7+(R()*4|0),h=6+(R()*3|0);let x=Math.floor(G.cx-G.hw+K[0]+R()*(G.hw*2-K[1])),y=Math.floor(G.cy-G.hh+K[2]+R()*(G.hh*2-K[3]));
    if(!ok2(x,y,w,h))continue;
    /* torreón pegado a la casa (silueta en L): se comprueba antes de registrar la casa */
    if(w>=6&&R()<.4){const okT=(tx,ty,tw,th)=>[[tx,ty],[tx+tw,ty],[tx,ty+th+2],[tx+tw,ty+th+2]].every(c=>capInside(G,c[0],c[1],2))&&!hitRoad(tx,ty,tw,th+1,1)&&!hitB(tx,ty,tw,th,1)&&!hitB(tx,ty+th,tw,2,0);
      const side=R()<.5?[[x+w,y+h-5],[x-4,y+h-5]]:[[x-4,y+h-5],[x+w,y+h-5]];
      for(const c of side){if(okT(c[0],c[1],4,5)){rects.push([c[0],c[1],4,5]);TORREONES.push({town:d.id,tx:c[0],ty:c[1],w:4,h:5});break}}}
    rects.push([x,y,w,h]);HOUSE_LOTS.push({id:d.pre+(++n),town:d.id,tx:x,ty:y,w,h,n:1,gen:1})}});
function removeObj(L,o){const i=L.objs.indexOf(o);if(i>=0)L.objs.splice(i,1);L.buckets.forEach(a=>{const j=a.indexOf(o);if(j>=0)a.splice(j,1)})}
function buildHall(L){
  const tx=83,ty=77,w=12,h=8,door=6;
  L.objs.slice().forEach(o=>{if((o.k==='tree'||o.k==='rock'||o.k==='deadtree'||o.k==='bush'||o.k==='crystal')&&o.x>(tx-2)*TS&&o.x<(tx+w+2)*TS&&o.y>(ty-2)*TS&&o.y<(ty+h+4)*TS)removeObj(L,o)});
  const b=buildHouse(L,tx,ty,w,h,{id:'salon',n:'Salón de Entrenamiento',roof:[100,100,112],roof2:[76,76,88],wall:[132,132,144],floor:T.BRICK,chim:1,door,fac:{s:'F',pal:{wall:'#8f93a6',roof:'#4a5a7a',shut:'#4a4a5a'}},rugs:[[3,3,4,2]]});
  furnish(L,b,[{t:'dummy',ix:1,iy:1,w:50,d:40},{t:'dummy',ix:3,iy:1,w:50,d:40},{t:'dummy',ix:6,iy:1,w:50,d:40},{t:'dummy',ix:8,iy:1,w:50,d:40},
    {t:'statue',ix:0,iy:0,w:46,d:38,col:'#9a9aa8'},{t:'statue',ix:9,iy:0,w:46,d:38,col:'#d9b640'},{t:'banner',ix:2,iy:0,w:40,up:130,col:'#c9a64a'},{t:'banner',ix:5,iy:0,w:40,up:130,col:'#c9a64a'},{t:'banner',ix:7,iy:0,w:40,up:130,col:'#c9a64a'},
    {t:'barrel',ix:0,iy:4,w:40,d:30},{t:'rack',ix:9,iy:4,w:60}]);
  L.npcs.push({lvl:'sur',k:'dwarf_m',n:'Maestro Kael · Entrenador',set:1,sc:1.05,x:(tx+1+4.5)*TS,y:(ty+1+4)*TS,home:[(tx+1+4.5)*TS,(ty+1+4)*TS],inside:b});
  for(let y=ty+h;y<=ty+9;y++)L.set(tx+door,y,T.COBBLE);for(let x=79;x<=96;x++)if(L.get(x,ty+9)!==T.WATER)L.set(x,ty+9,T.COBBLE);
  [86,92].forEach(x=>{const lx=x*TS,ly=(ty+9.9)*TS;L.add({k:'lamp',x:lx,y:ly,hw:30,up:100});L.light(lx,ly-74,150,[255,200,110],.5)})}
function buildDepots(L){
  [[40,52,'Tesorera Wyn',[[44,61,44,64],[39,64,44,64]]],[164,55,'Tesorero Amun',[[168,64,168,65],[160,65,168,65],[160,65,160,67]]]].forEach(d=>{
    L.objs.slice().forEach(o=>{if((o.k==='tree'||o.k==='rock'||o.k==='deadtree'||o.k==='bush'||o.k==='crystal')&&o.x>(d[0]-2)*TS&&o.x<(d[0]+11)*TS&&o.y>(d[1]-2)*TS&&o.y<(d[1]+12)*TS)removeObj(L,o)});
    placeB(L,'banco',d[0],d[1],9,9,4,{door2:1,npcName:d[2]});
    d[3].forEach(r=>{for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++)if(L.get(x,y)!==T.WATER&&L.get(x,y)!==T.WALL)L.set(x,y,T.COBBLE)});
    const lx=(d[0]+4.5)*TS,ly=(d[1]+10.2)*TS;L.add({k:'lamp',x:lx,y:ly,hw:30,up:100});L.light(lx,ly-74,150,[255,200,110],.5)});
  L.noSpawn=(L.noSpawn||[]).concat([[36,52,50,66],[160,173,52,67]].map(r=>[r[0]*TS,r[1]*TS,r[2]*TS,r[3]*TS]))}
/* ---------- Templo de cada ciudad: sacerdote que vincula tu alma (aquí revives al morir) ---------- */
const TEMPLOS=[{town:'escarcha',tx:50,ty:56,w:9,h:6,door:4,npc:'Hermana Selene · Templo',k:'human_f'},{town:'khet',tx:154,ty:67,w:9,h:6,door:4,npc:'Sacerdote Anhur · Templo',k:'human_m'},{town:'ankra',tx:232,ty:66,w:9,h:6,door:4,npc:'Sacerdote Khepri · Templo',k:'human_m'}];
const TEMPLE_SPAWN={};TEMPLOS.forEach(s=>{TEMPLE_SPAWN[s.town]={x:(s.tx+s.door+.5)*TS,y:(s.ty+s.h+1.6)*TS}});
function buildTemplos(L,town){
  TEMPLOS.filter(s=>s.town===town).forEach(s=>{
    L.objs.slice().forEach(o=>{if((o.k==='tree'||o.k==='rock'||o.k==='deadtree'||o.k==='bush'||o.k==='crystal')&&o.x>(s.tx-2)*TS&&o.x<(s.tx+s.w+2)*TS&&o.y>(s.ty-2)*TS&&o.y<(s.ty+s.h+4)*TS)removeObj(L,o)});
    const LK=cityLook(town,'templo',0),b=buildHouse(L,s.tx,s.ty,s.w,s.h,{id:'templo',n:'Templo',lc:LK&&LK.r,roof:[206,212,232],roof2:[170,178,206],wall:[220,218,230],floor:T.BRICK,door:s.door,fac:{s:'B',pal:LK?{wall:LK.wall,roof:LK.roof}:{wall:'#d6d4e2',roof:'#8a9ac8'}},rugs:[[3,0,1,4]]});
    furnish(L,b,[{t:'altar',ix:3,iy:0,w:90,d:40},{t:'candles',ix:1,iy:0,w:30,d:24},{t:'candles',ix:5,iy:0,w:30,d:24},{t:'banner',ix:2,iy:0,w:40,up:130,col:'#8a9ac8'},{t:'banner',ix:4,iy:0,w:40,up:130,col:'#8a9ac8'},
      {t:'stool',ix:1,iy:2,w:34,d:28},{t:'stool',ix:5,iy:2,w:34,d:28},{t:'plant',ix:0,iy:3,w:36,d:28},{t:'plant',ix:6,iy:3,w:36,d:28},{t:'chandelier',ix:3,iy:2,w:40}]);
    L.npcs.push({lvl:'sur',k:s.k,n:s.npc,set:s.town==='escarcha'?2:0,sc:1,x:(s.tx+1+4.6)*TS,y:(s.ty+1+1.4)*TS,home:[(s.tx+1+4.6)*TS,(s.ty+1+1.4)*TS],inside:b});
    const dx=s.tx+s.door;for(let y=s.ty+s.h;y<=s.ty+s.h+1;y++)for(let x=dx-1;x<=dx+1;x++)if(L.get(x,y)!==T.WATER&&L.get(x,y)!==T.WALL)L.set(x,y,T.COBBLE);
    const lx=(dx+2)*TS,ly=(s.ty+s.h+1.9)*TS;L.add({k:'lamp',x:lx,y:ly,hw:30,up:100});L.light(lx,ly-74,150,[255,200,110],.5)});
  L.noSpawn=(L.noSpawn||[]).concat(TEMPLOS.filter(s=>s.town===town).map(s=>[(s.tx-2)*TS,(s.tx+s.w+2)*TS,(s.ty-2)*TS,(s.ty+s.h+4)*TS]))}
/* ---------- Sala del Depot (una por ciudad): casillas con cofre; pares de casillas con mostrador en medio para intercambiar ---------- */
const SALAS=[{town:'escarcha',tx:38,ty:65,w:19,h:9,door:10,pairs:4,rows:2},{town:'khet',tx:153,ty:82,w:11,h:6,door:5,pairs:2,rows:1},{town:'ankra',tx:274,ty:66,w:19,h:9,door:10,pairs:4,rows:2}];
/* par p: casilla A = ix 4p, mostrador 4p+1, casilla B = 4p+2; separador 4p+3. Cofres en iy 0, de pie en iy 1 */
const SALA_AISLE=2;
function salaCol(s,col){return col*4+(col>=Math.ceil(s.pairs/2)&&s.pairs>2?SALA_AISLE:0)}
function salaStand(s,p,side){const col=p%s.pairs,row=Math.floor(p/s.pairs);return {x:s.tx+1+salaCol(s,col)+(side==='b'?2:0),y:s.ty+2+row*4}}
function buildSalas(L,town){
  SALAS.filter(s=>s.town===town).forEach(s=>{
    L.objs.slice().forEach(o=>{if((o.k==='tree'||o.k==='rock'||o.k==='deadtree'||o.k==='bush'||o.k==='crystal')&&o.x>(s.tx-2)*TS&&o.x<(s.tx+s.w+2)*TS&&o.y>(s.ty-2)*TS&&o.y<(s.ty+s.h+4)*TS)removeObj(L,o)});
    const LK=cityLook(town,'sala',0),b=buildHouse(L,s.tx,s.ty,s.w,s.h,{id:'sala',n:'Sala del Depot',lc:LK&&LK.r,roof:[190,160,70],roof2:[150,124,50],wall:[150,108,64],floor:T.WOOD,door:s.door,fac:{s:'B',pal:{wall:'#8a6a40',roof:'#444'}},rugs:[]});
    const pr=[];
    for(let r=0;r<(s.rows||1);r++)for(let q=0;q<s.pairs;q++){const c=salaCol(s,q),y0=r*4;
      pr.push({t:'mat',ix:c,iy:y0+1,w:50,d:40,col:'#b0382a'},{t:'mat',ix:c+2,iy:y0+1,w:50,d:40,col:'#b0382a'},{t:'locker',ix:c,iy:y0,w:56,d:34},{t:'locker',ix:c+2,iy:y0,w:56,d:34});
      for(let iy=0;iy<2;iy++){if(iy===0)pr.push({t:'dcounter',ix:c+1,iy:y0,w:64,d:40});if(q!==s.pairs-1)pr.push({t:'divider',ix:c+3,iy:y0+iy,w:20,d:40,up:96})}
      const lx=(s.tx+1+c+1.5)*TS,ly=(s.ty+2+y0)*TS;L.light(lx,ly,170,[255,210,120],.55,1)}
    furnish(L,b,pr);
    const dx=s.tx+s.door;for(let y=s.ty+s.h;y<=s.ty+s.h+1;y++)for(let x=dx-1;x<=dx+1;x++)if(L.get(x,y)!==T.WATER&&L.get(x,y)!==T.WALL)L.set(x,y,T.COBBLE);
    const lx=(dx+2)*TS,ly=(s.ty+s.h+1.9)*TS;L.add({k:'lamp',x:lx,y:ly,hw:30,up:100});L.light(lx,ly-74,150,[255,200,110],.5)});
  L.noSpawn=(L.noSpawn||[]).concat(SALAS.filter(s=>s.town===town).map(s=>[(s.tx-2)*TS,(s.tx+s.w+2)*TS,(s.ty-2)*TS,(s.ty+s.h+5)*TS]))}
/* ---------- Murallas redondeadas: cada ciudad queda dentro de su muro, con puertas y torres ---------- */
const TOWN_WALLS=[
 {town:'escarcha',n:'Aldea Escarcha',avenues:[[27,29]],x0:7,y0:49,x1:58,y1:98,r:[16,7,16,14],gates:[['e',62,64],['n',32,34],['s',26,28]]},
 {town:'khet',n:'Oasis de Khet',avenues:[[150,152,52,66]],x0:137,y0:51,x1:176,y1:99,r:[9,5,9,9],gates:[['w',60,62],['s',164,166],['n',150,152]]},
 {town:'ankra',n:'Ankrahmun',avenues:[[269,271]],x0:225,y0:62,x1:315,y1:142,r:[10,10,10,10],gates:[['w',99,101],['e',99,101],['n',269,271],['s',269,271]]}];
function sandCity(L,w){w=w||TOWN_WALLS[0];L.buildings.forEach(b=>{if(b.ws&&b.tx>=w.x0&&b.tx<=w.x1&&b.ty>=w.y0&&b.ty<=w.y1){const h=((b.tx*13+b.ty*7)>>>0)%5;b.sand=1;b.wc=[[230,205,146],[220,192,136],[233,211,160],[216,185,124],[226,197,138]][h];b.rc=[[181,104,58],[201,154,74],[58,138,138],[168,83,46],[208,162,76]][(h*3+b.tx)%5];b._rc=null}})}
function buildWalls(L,Z,cfg){
  (cfg||TOWN_WALLS).forEach(w=>{
    const inside=(x,y)=>{if(x<w.x0||x>w.x1||y<w.y0||y>w.y1)return false;const R=w.r,rr=y<(w.y0+w.y1)/2?(x<(w.x0+w.x1)/2?R[0]:R[1]):(x<(w.x0+w.x1)/2?R[3]:R[2]),right=x>(w.x0+w.x1)/2,top=y<(w.y0+w.y1)/2,cx=!right?(x<w.x0+rr?w.x0+rr:x):(x>w.x1-rr?w.x1-rr:x),cy=top?(y<w.y0+rr?w.y0+rr:y):(y>w.y1-rr?w.y1-rr:y);return (x-cx)*(x-cx)+(y-cy)*(y-cy)<=rr*rr+.5};
    // limpiar muros viejos, árboles y rocas dentro
    L.objs.slice().forEach(o=>{if((o.k==='tree'||o.k==='rock'||o.k==='deadtree'||o.k==='bush'||o.k==='crystal')&&o.x>w.x0*TS&&o.x<(w.x1+1)*TS&&o.y>w.y0*TS&&o.y<(w.y1+1)*TS)removeObj(L,o)});
    for(let y=w.y0;y<=w.y1;y++)for(let x=w.x0;x<=w.x1;x++){if(!inside(x,y))continue;
      if(L.get(x,y)===T.WALL&&!L.winfo.has(y*L.w+x))L.set(x,y,T.COBBLE)}
    const wall=[];
    for(let y=w.y0;y<=w.y1;y++)for(let x=w.x0;x<=w.x1;x++){if(!inside(x,y))continue;
      let edge=false;for(let dy=-1;dy<=1&&!edge;dy++)for(let dx=-1;dx<=1;dx++)if(!inside(x+dx,y+dy)){edge=true;break}
      if(edge&&!w.nowall&&!L.winfo.has(y*L.w+x)&&L.get(x,y)!==T.WOOD){L.set(x,y,T.WALL);wall.push([x,y])}}
    // torres en las esquinas redondeadas
    [[w.x0+w.r[0],w.y0+w.r[0],-1,-1,w.r[0]],[w.x1-w.r[1],w.y0+w.r[1],1,-1,w.r[1]],[w.x1-w.r[2],w.y1-w.r[2],1,1,w.r[2]],[w.x0+w.r[3],w.y1-w.r[3],-1,1,w.r[3]]].forEach(c=>{
      const tx=Math.round(c[0]+c[2]*c[4]*.707),ty=Math.round(c[1]+c[3]*c[4]*.707);
      if(!w.nowall)for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(inside(tx+dx-c[2],ty+dy-c[3])&&!L.winfo.has((ty+dy-c[3])*L.w+tx+dx-c[2]))L.set(tx+dx-c[2],ty+dy-c[3],T.WALL);
      const lx=(tx-c[2]*3+.5)*TS,ly=(ty-c[3]*3+.5)*TS;L.add({k:'lamp',x:lx,y:ly,hw:30,up:100});L.light(lx,ly-74,150,[255,200,110],.5)});
    // puertas (3 casillas) + camino empedrado que sale
    w.gates.forEach(g=>{const side=g[0],a=g[1],b=g[2];
      for(let t=a;t<=b;t++)for(let d=-2;d<=3;d++){let x,y;if(side==='w'){x=w.x0+d-1;y=t}else if(side==='e'){x=w.x1-d+1;y=t}else if(side==='n'){x=t;y=w.y0+d-1}else{x=t;y=w.y1-d+1}
        if(L.winfo.has(y*L.w+x)||L.get(x,y)===T.WATER&&d>0)continue;L.set(x,y,T.COBBLE)}
      const m=Math.round((a+b)/2),lx=side==='w'||side==='e'?(side==='w'?w.x0-1.2:w.x1+2.2)*TS:(a-.8)*TS,ly=side==='w'||side==='e'?(a-.8)*TS:(side==='n'?w.y0-1.2:w.y1+2.2)*TS;
      [0,1].forEach(i=>{const px=side==='w'||side==='e'?lx:(a-.8+i*(b-a+2.6))*TS,py=side==='w'||side==='e'?(a-.8+i*(b-a+2.6))*TS:ly;L.add({k:'lamp',x:px,y:py,hw:30,up:100});L.light(px,py-74,150,[255,200,110],.5)})});
    // compuertas viejas sin muro que las use: se quitan (en el borde queda muro, dentro calle)
    const oldG=[];L.spec.forEach((sp,i)=>{if(sp.k==='gate'){const gx=i%L.w,gy=Math.floor(i/L.w);if(gx>=w.x0&&gx<=w.x1&&gy>=w.y0&&gy<=w.y1)oldG.push([gx,gy])}});
    const onNew=(gx,gy)=>w.gates.some(q=>((q[0]==='w'&&gx<=w.x0+1||q[0]==='e'&&gx>=w.x1-1)&&gy>=q[1]&&gy<=q[2])||((q[0]==='n'||q[0]==='s')&&gx>=q[1]&&gx<=q[2]&&(gy<=w.y0+1||gy>=w.y1-1)));
    oldG.forEach(g=>{L.spec.delete(g[1]*L.w+g[0]);L.doors=L.doors.filter(d=>!(d.tx===g[0]&&d.ty===g[1]));if(onNew(g[0],g[1])){L.set(g[0],g[1],T.COBBLE);return}const edge=!inside(g[0]-1,g[1])||!inside(g[0]+1,g[1])||!inside(g[0],g[1]-1)||!inside(g[0],g[1]+1);L.set(g[0],g[1],edge?T.WALL:T.COBBLE)});
    // ---- orden: sin letreros de zona dentro, suelo limpio, avenidas y calles empedradas ----
    L.objs.slice().forEach(o=>{if(o.k==='sign'&&o.x>w.x0*TS&&o.x<(w.x1+1)*TS&&o.y>w.y0*TS&&o.y<(w.y1+1)*TS)removeObj(L,o)});
    const GR=new Set([T.SNOW,T.TUNDRA,T.SAND,T.DIRT,T.ASH,T.GRAVEL,T.SWAMP,T.GRASS,T.ICE]),base=w.base?T[w.base]:w.town==='escarcha'?T.TUNDRA:T.SAND;
    const free=(x,y)=>inside(x,y)&&!L.winfo.has(y*L.w+x)&&GR.has(L.get(x,y));
    if(w.town==='ciudad'){L.objs.forEach(o=>{if(o.k==='tree'&&o.x>w.x0*TS&&o.x<(w.x1+1)*TS&&o.y>w.y0*TS&&o.y<(w.y1+1)*TS){o.jg=1;o.v=2+((o.v|0)&1)}})}
    for(let y=w.y0+1;y<w.y1;y++)for(let x=w.x0+1;x<w.x1;x++)if(free(x,y)&&L.get(x,y)!==base&&L.get(x,y)!==T.DIRT)L.set(x,y,base);
    const pv=(x,y)=>{if(free(x,y)||(inside(x,y)&&L.get(x,y)===T.DIRT&&!L.winfo.has(y*L.w+x)))L.set(x,y,T.COBBLE)};
    (w.avenues||[]).forEach(a=>{for(let y=a[2]||w.y0+1;y<=(a[3]||w.y1-1);y++)for(let x=a[0];x<=a[1];x++)pv(x,y)});
    const rowsY=new Set();L.buildings.forEach(b=>{if(b.tx>=w.x0&&b.tx<=w.x1&&b.ty>=w.y0&&b.ty<=w.y1&&b.id!=='sala'&&b.id!=='templo'||b.id==='sala'||b.id==='templo')rowsY.add(b.ty+b.h)});
    if(w.town!=='ankra'&&!w.base)rowsY.forEach(y=>{for(let x=w.x0+1;x<w.x1;x++)pv(x,y)});
    // entradas de mazmorra dentro del muro: el parche de piedra pasa a calle
    for(let y=w.y0;y<=w.y1;y++)for(let x=w.x0;x<=w.x1;x++)if(inside(x,y)&&L.get(x,y)===T.STAIRS)for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const px=x+dx,py=y+dy,t=L.get(px,py);
      if(dx*dx+dy*dy<=11&&(t===T.BRICK||t===T.GRAVEL||t===T.ROCK||t===T.CAVE)&&!L.winfo.has(py*L.w+px)&&!L.buildings.some(b=>px>=b.tx&&px<b.tx+b.w&&py>=b.ty&&py<b.ty+b.h))L.set(px,py,T.COBBLE)}
    // farolas a lo largo de las avenidas
    (w.avenues||[]).forEach(a=>{for(let y=(a[2]||w.y0)+6;y<(a[3]||w.y1)-4;y+=9){[a[0]-1,a[1]+1].forEach(x=>{if(inside(x,y)&&!L.winfo.has(y*L.w+x)&&L.get(x,y)!==T.WALL){const lx=(x+.5)*TS,ly=(y+.5)*TS;L.add({k:'lamp',x:lx,y:ly,hw:30,up:100});L.light(lx,ly-74,150,[255,200,110],.45)}})}});
    L.noSpawn=(L.noSpawn||[]).concat([[(w.x0-1)*TS,(w.x1+3)*TS,(w.y0-1)*TS,(w.y1+3)*TS]]);
    L.zones.unshift({n:w.n,x0:w.x0,y0:w.y0,x1:w.x1+1,y1:w.y1+1,pvp:'safe',lv:'Zona segura',ic:'🛡'})});
}
/* ---------- plazas: cada ciudad tiene un centro distinto (fuente, hoguera de hielo, estanque del oasis) ---------- */
const PLAZAS=[
 {town:'escarcha',x0:23,y0:75,x1:33,y1:78,k:'bonfire',cx:28.5,cy:76.6},
 {town:'khet',x0:145,y0:67,x1:153,y1:74,k:'pond',cx:149.5,cy:70.5},
 {town:'ankra',x0:262,y0:94,x1:278,y1:104,k:'none',cx:270,cy:99}];
CITY_DEFS.forEach(d=>{const G=GEOM[d.id],n=G.named;[[TOWN_WALLS,0],[TEMPLOS,0],[SALAS,0]].forEach(q=>{for(let i=q[0].length-1;i>=0;i--)if(q[0][i].town===d.id)q[0].splice(i,1)});for(let i=HOUSE_LOTS.length-1;i>=0;i--)if(HOUSE_LOTS[i].town===d.id&&!HOUSE_LOTS[i].gen)HOUSE_LOTS.splice(i,1);TOWN_WALLS.push(G.wall);
  TEMPLOS.push({town:d.id,tx:n.templo[0],ty:n.templo[1],w:9,h:6,door:4,npc:d.temple.n,k:d.temple.k});TEMPLE_SPAWN[d.id]={x:(n.templo[0]+1+4.6)*TS,y:(n.templo[1]+1+2.8)*TS};
  SALAS.push({town:d.id,tx:n.sala[0],ty:n.sala[1],w:19,h:9,door:10,pairs:4,rows:2});HOUSE_TOWNS[d.id]={n:d.name,mul:d.mul}});
/* ---------- Terrazas de la ciudad: muros de contención con rampas ---------- */
const TERRAZAS=[{y:67,ramps:[[65,65],[70,72],[78,81],[91,93]]}];
function buildTerrazas(L){
  const x0=60,x1=100;
  TERRAZAS.forEach(t=>{
    for(let x=x0;x<=x1;x++){
      const i=t.y*L.w+x;if(L.winfo.has(i)||L.spec.get(i)||L.get(x,t.y)===T.STAIRS||L.get(x,t.y)===T.WATER)continue;
      if(L.buildings.some(b=>x>=b.tx&&x<b.tx+b.w&&t.y>=b.ty&&t.y<b.ty+b.h))continue;
      const ramp=t.ramps.some(r=>x>=r[0]&&x<=r[1]);
      L.set(x,t.y,ramp?T.COBBLE:T.WALL);
      L.objs.slice().forEach(o=>{if(!ramp&&Math.abs(o.x-(x+.5)*TS)<TS/2&&Math.abs(o.y-(t.y+.5)*TS)<TS/2&&(o.k==='tree'||o.k==='lamp'||o.k==='sign'))removeObj(L,o)})}
    t.ramps.forEach(r=>{[r[0]-1,r[1]+1].forEach(x=>{if(x>=x0&&x<=x1&&L.get(x,t.y)===T.WALL){const lx=(x+.5)*TS,ly=(t.y+1.9)*TS;L.add({k:'lamp',x:lx,y:ly,hw:30,up:100});L.light(lx,ly-74,150,[255,200,110],.5)}})})});
}
/* ---------- Ciudad estilo oasis-tumbas: obeliscos, palmeras, braseros y acceso a las Tumbas ---------- */
function buildAnkra(L){
  const ok=(x,y)=>L.get(x,y)!==T.WALL&&L.get(x,y)!==T.WATER&&!L.winfo.has(y*L.w+x)&&!L.buildings.some(b=>x>=b.tx-1&&x<b.tx+b.w+1&&y>=b.ty-1&&y<b.ty+b.h+1)&&!L.spec.get(y*L.w+x)&&L.get(x,y)!==T.STAIRS;
  const ob=(tx,ty,s)=>{if(ok(tx,ty))L.add({k:'obelisk',x:(tx+.5)*TS,y:(ty+.9)*TS,s:s||1,hw:40,up:130,dn:10})};
  const palm=(tx,ty)=>{if(ok(tx,ty))L.add({k:'tree',jg:1,x:(tx+.5)*TS,y:(ty+.9)*TS,v:2+((tx+ty)&1),s:1.05,hw:60,up:150,dn:10,h:L.H(tx,ty)})};
  const brazier=(tx,ty)=>{if(ok(tx,ty)){L.add({k:'fire',t:'brazier',x:(tx+.5)*TS,y:(ty+.8)*TS,hw:40,up:110,dn:10});L.light((tx+.5)*TS,(ty+.8)*TS-30,170,[255,170,80],.55,1)}};
  /* suelo unico y limpio: toda la ciudad es calle empedrada; solo hay arena en jardines ordenados junto a la avenida */
  {const c=TOWN_WALLS[0],G=new Set([T.SAND,T.SNOW,T.TUNDRA,T.DIRT,T.ASH,T.GRAVEL,T.GRASS]);
   for(let y=c.y0+1;y<c.y1;y++)for(let x=c.x0+1;x<c.x1;x++)if(G.has(L.get(x,y))&&!L.winfo.has(y*L.w+x))L.set(x,y,T.COBBLE);
   [[75,76],[83,84]].forEach(g=>{for(let y=58;y<=88;y++)for(let x=g[0];x<=g[1];x++)if(L.get(x,y)===T.COBBLE&&!L.winfo.has(y*L.w+x)&&!L.buildings.some(b=>x>=b.tx-1&&x<b.tx+b.w+1&&y>=b.ty-1&&y<b.ty+b.h+1))L.set(x,y,T.SAND)})}
  /* plaza central: 4 obeliscos en las esquinas + palmeras a ambos lados de la avenida */
  [[76,50],[85,50],[76,55],[85,55]].forEach(p=>ob(p[0],p[1],1.15));
  for(let y=58;y<=88;y+=4){palm(77,y);palm(82,y)}
  for(let y=36;y<=44;y+=4){palm(77,y);palm(82,y)}
  /* puertas oeste/este: obeliscos a cada lado */
  [[60,44],[60,48],[100,44],[100,48]].forEach(p=>ob(p[0],p[1],.9));
  /* entrada a las Tumbas (Cloacas): portal con obeliscos y braseros */
  [[69,67],[73,67]].forEach(p=>ob(p[0],p[1],1));
  brazier(70,69);brazier(72,69);
}
function buildPlazas(L){
  PLAZAS.filter(p=>false).forEach(p=>{
    const ok=(x,y)=>!L.winfo.has(y*L.w+x)&&!L.buildings.some(b=>x>=b.tx&&x<b.tx+b.w&&y>=b.ty&&y<b.ty+b.h)&&L.get(x,y)!==T.WALL;
    for(let y=p.y0;y<=p.y1;y++)for(let x=p.x0;x<=p.x1;x++){
      if((x===p.x0||x===p.x1)&&(y===p.y0||y===p.y1))continue;/* esquinas cortadas */
      if(ok(x,y)&&L.get(x,y)!==T.WATER)L.set(x,y,T.COBBLE)}
    L.objs.slice().forEach(o=>{if((o.k==='tree'||o.k==='rock'||o.k==='deadtree'||o.k==='bush'||o.k==='crystal'||o.k==='sign')&&o.x>(p.x0-1)*TS&&o.x<(p.x1+2)*TS&&o.y>(p.y0-1)*TS&&o.y<(p.y1+2)*TS)removeObj(L,o)});
    const x=p.cx*TS,y=p.cy*TS;
    if(p.k==='none'){}
    else if(p.k==='fountain'){L.add({k:'fountain',x,y,hw:140,up:150,dn:60});L.light(x,y-40,190,[140,200,255],.3)}
    else if(p.k==='bonfire'){L.add({k:'fire',t:'bonfire',x,y,hw:40,up:110,dn:10});L.light(x,y-30,260,[255,170,80],.65,1)}
    else{for(let yy=p.cy-1.5|0;yy<=(p.cy+.5|0);yy++)for(let xx=p.cx-1.5|0;xx<=(p.cx+1.5|0);xx++)L.set(xx,yy,T.WATER);L.light(x,y-20,200,[120,200,255],.3)}
    [[p.x0+.5,p.y0+.5],[p.x1+.5,p.y0+.5],[p.x0+.5,p.y1+.5],[p.x1+.5,p.y1+.5]].forEach(q=>{L.add({k:'lamp',x:q[0]*TS,y:q[1]*TS,hw:30,up:100});L.light(q[0]*TS,q[1]*TS-74,150,[255,200,110],.5)})});
}
function buildAnkraCity(L){
  placeB(L,'banco',244,66,9,9,4,{door2:1,npcName:'Tesorero Hakim'});
  placeB(L,'alquimia',256,66,9,7,3);
  placeB(L,'herreria',296,66,9,8,3);
  placeB(L,'taberna',296,80,9,9,2);
  /* calle norte (y76-77) y accesos rectos de cada puerta */
  const pv=(x,y)=>{if(!L.winfo.has(y*L.w+x)&&L.get(x,y)!==T.WALL&&L.get(x,y)!==T.WATER&&!L.buildings.some(b=>x>=b.tx&&x<b.tx+b.w&&y>=b.ty&&y<b.ty+b.h))L.set(x,y,T.COBBLE)};
  for(let y=76;y<=77;y++)for(let x=226;x<=314;x++)pv(x,y);
  L.buildings.forEach(b=>{if(b.tx>=225&&b.tx<=315&&b.ty>=62&&b.ty<=90&&!b.rent&&b.door!==undefined){const y1=b.ty>=78?98:76;for(let y=b.ty+b.h;y<=y1;y++){pv(b.tx+b.door,y);if(b.door2)pv(b.tx+b.door+1,y)}}});
  L.npcs.push({lvl:'sur',k:'human_f',n:'Nefer · Inmobiliaria',set:1,sc:1,x:266*TS,y:102.5*TS,home:[266*TS,102.5*TS]});
  /* calle este-oeste principal */
  for(let y=99;y<=101;y++)for(let x=226;x<=314;x++)if(!L.winfo.has(y*L.w+x)&&L.get(x,y)!==T.WALL&&L.get(x,y)!==T.WATER)L.set(x,y,T.COBBLE);
  L.noSpawn=(L.noSpawn||[]).concat([[224*TS,317*TS,61*TS,144*TS]])}
function buildLots(L,town,theme){
  const STY=['casa_a','casa_b','casa_c','casa_d'];let n=0;
  TORREONES.filter(q=>q.town===town).forEach(q=>{const bt=buildHouse(L,q.tx,q.ty,q.w,q.h,{id:'torre',n:'Torreón',roof:[96,100,116],roof2:[70,74,90],wall:[150,146,152],floor:T.BRICK,door:1+((q.tx+q.ty)&1),fac:{s:'F',pal:{wall:'#969298',roof:'#5a4a7a'}}});furnish(L,bt,[{t:'barrel',ix:0,iy:0,w:40,d:30}])});
  HOUSE_LOTS.filter(l=>l.n&&l.town===town).forEach(l=>{
    const door=Math.max(1,Math.min(l.w-2,Math.floor(l.w/2)+((l.tx*7+l.ty*3)%3-1)));
    placeB(L,STY[(n++ + l.tx)%4],l.tx,l.ty,l.w,l.h,door,{id:'casa',rent:l.id,theme,town})})}
const LIGHTP={fireplace:[210,[255,150,60],.8],forge:[210,[255,130,40],.85],candles:[150,[255,200,110],.6],chandelier:[260,[255,205,120],.65],cauldron:[150,[120,255,170],.5],potions:[130,[200,140,255],.45],lantern:[150,[255,200,110],.55],goldpile:[110,[255,220,110],.35],stove:[130,[255,150,60],.5]};
const EXTRA={
  alquimia:[{t:'curtain',ix:1,iy:0,w:60,col:'#5a3a8a'},{t:'pelt',ix:1,iy:3,w:70,d:44,col:'#5a4a70'}],
  banco:[{t:'painting',ix:1,iy:0,w:56,col:'#7a5a2a'},{t:'clock',ix:5,iy:0,w:30}],
  herreria:[{t:'pelt',ix:1,iy:4,w:80,d:46,col:'#5a4034'},{t:'painting',ix:3,iy:0,w:50,col:'#8a4a2a'}],
  taberna:[{t:'pelt',ix:3,iy:5,w:90,d:50,col:'#6a4a30'},{t:'painting',ix:0,iy:0,w:50,col:'#3a6a8a'},{t:'clock',ix:4,iy:0,w:30}],
  casa_a:[{t:'curtain',ix:0,iy:1,w:50,col:'#4a6ab0'},{t:'painting',ix:4,iy:0,w:50,col:'#5a8a5a'}],
  casa_b:[{t:'pelt',ix:2,iy:3,w:80,d:46,col:'#7a5a3a'},{t:'painting',ix:2,iy:0,w:50,col:'#8a5a3a'}],
  casa_c:[{t:'clock',ix:4,iy:0,w:30},{t:'curtain',ix:5,iy:1,w:50,col:'#3a7a5a'}],
  casa_d:[{t:'painting',ix:1,iy:0,w:50,col:'#b05a8a'},{t:'clock',ix:2,iy:0,w:30}],
  torre:[{t:'pelt',ix:3,iy:3,w:80,d:46,col:'#5a5a64'},{t:'painting',ix:3,iy:0,w:46,col:'#4a5a7a'}]};
function furnish(L,b,props){
  props=(props||[]).concat((EXTRA[b.id]||[]).map(p=>b.gf?Object.assign({},p,{ix:p.ix*b.gf[0],iy:p.iy*b.gf[1]}):p),[{t:'mat',ix:b.door-1+(b.door2?.5:0),iy:b.h-3,w:b.door2?120:60,d:26,col:'#8a3a3a'}]);
  props.forEach(p=>{const x=(b.tx+1+p.ix+.5)*TS,y=(b.ty+1+p.iy+1)*TS-8;
    L.add({k:'prop',t:p.t,x,y,w:p.w||60,d:p.d||34,hw:(p.w||60)+30,up:p.up||(p.t==='chandelier'?190:120),dn:20,col:p.col,mugs:p.mugs,h:b.ht,nb:p.nb||(p.t==='chandelier'||p.t==='herbs'||p.t==='shield'||p.t==='map'||p.t==='rugdeco'||p.t==='mat'||p.t==='pelt'||p.t==='painting'||p.t==='clock'||p.t==='curtain')?1:undefined});
    const lp=LIGHTP[p.t];if(lp)L.light(x,y-(p.t==='chandelier'?120:50),lp[0],lp[1],lp[2],1)});
}
const HOUSE_STYLES={
  alquimia:{n:'Alquimia',fac:{s:'F',pal:{wall:'#a7a0b8',roof:'#7a4fb0',shut:'#5a3a8a'}},roof:[118,78,150],roof2:[90,56,120],wall:[168,150,176],floor:T.WOOD,rugs:[[1,2,3,2]],props:[
    {t:'bookshelf',ix:0,iy:0,w:100,up:150,col:'#7a4fb0'},{t:'shelf',ix:3,iy:0,w:100,up:150,col:'#4f8fb0'},{t:'shelf',ix:5,iy:0,w:100,up:150,col:'#b05f9a'},{t:'herbs',ix:2,iy:0,w:120},
    {t:'potions',ix:0,iy:2,w:90,d:46},{t:'cauldron',ix:5,iy:2,w:70,d:50},{t:'candles',ix:6,iy:4,w:30,d:24},{t:'plant',ix:0,iy:4,w:40,d:30},{t:'sacks',ix:4,iy:4,w:60,d:30},{t:'chandelier',ix:3,iy:2,w:40}],
    npc:{k:'human_f',n:'Mirela · Alquimista',set:0,sc:1,ix:3.9,iy:1.6}},
  banco:{n:'Banco',fac:{s:'B',pal:{wall:'#a2a2ae',roof:'#444'}},roof:[190,160,70],roof2:[150,124,50],wall:[196,186,150],floor:T.BRICK,rugs:[[3,0,2,7]],props:[
    {t:'desk',ix:1,iy:3,w:150,d:40,col:'#c9a64a'},{t:'desk',ix:5,iy:3,w:150,d:40,col:'#c9a64a'},{t:'vault',ix:3,iy:0,w:150,up:170},{t:'chest',ix:6,iy:0,w:56,d:34},{t:'chest',ix:0,iy:0,w:56,d:34},{t:'goldpile',ix:1,iy:0,w:60,d:30},{t:'goldpile',ix:5,iy:0,w:60,d:30},
    {t:'column',ix:0,iy:2,w:44,up:150},{t:'column',ix:6,iy:2,w:44,up:150},{t:'column',ix:0,iy:5,w:44,up:150},{t:'column',ix:6,iy:5,w:44,up:150},{t:'banner',ix:2,iy:0,w:40,up:130,col:'#c9a64a'},{t:'banner',ix:4,iy:0,w:40,up:130,col:'#7a2a2a'},
    {t:'chandelier',ix:3,iy:2,w:40},{t:'chandelier',ix:3,iy:5,w:40},{t:'lantern',ix:2,iy:6,w:24,d:20},{t:'lantern',ix:5,iy:6,w:24,d:20},{t:'plant',ix:0,iy:6,w:36,d:28},{t:'plant',ix:6,iy:6,w:36,d:28}],
    npc:{k:'human_m',n:'Tesorero Aldric',set:1,sc:1,ix:2.3,iy:2.5}},
  herreria:{n:'Herrería',fac:{s:'E',pal:{wall:'#8f8f98',roof:'#7a4a38'}},roof:[120,84,66],roof2:[90,62,48],wall:[150,126,110],floor:T.BRICK,chim:1,rugs:[],props:[
    {t:'forge',ix:0,iy:0,w:130,up:150},{t:'shield',ix:2,iy:0,w:60},{t:'rack',ix:4,iy:0,w:130,up:140},{t:'anvil',ix:3,iy:2,w:60,d:36},{t:'bellows',ix:1,iy:1,w:50,d:30},
    {t:'trough',ix:5,iy:4,w:100,d:40},{t:'coal',ix:0,iy:3,w:60,d:34},{t:'sacks',ix:6,iy:0,w:54,d:30},{t:'crate',ix:6,iy:2,w:46,d:30},{t:'crate',ix:6,iy:3,w:46,d:30},{t:'table',ix:5,iy:2,w:80,d:44,col:'#6a4a30'},{t:'lantern',ix:4,iy:5,w:24,d:20},{t:'lantern',ix:0,iy:5,w:24,d:20}],
    npc:{k:'dwarf_m',n:'Brokk · Herrero',set:1,sc:.8,ix:4.2,iy:1.6}},
  taberna:{n:'Taberna',fac:{s:'A',pal:{wall:'#ecdcbc',roof:'#b8483c',shut:'#3a6a8a'}},roof:[168,66,58],roof2:[130,48,44],wall:[178,142,110],floor:T.WOOD,chim:1,rugs:[[2,3,2,3],[5,4,2,2]],props:[
    {t:'fireplace',ix:0,iy:0,w:130,up:140},{t:'counter',ix:3,iy:1,w:260,d:40,col:'#7a4a2a',mugs:1},{t:'cask',ix:6,iy:0,w:56,d:40},{t:'cask',ix:5,iy:0,w:56,d:40},{t:'shield',ix:2,iy:0,w:60},
    {t:'table',ix:0,iy:3,w:80,d:46,col:'#8a5a30'},{t:'stool',ix:0,iy:4,w:26,d:20},{t:'table',ix:5,iy:3,w:90,d:46,col:'#8a5a30'},{t:'stool',ix:4,iy:3,w:26,d:20},{t:'stool',ix:6,iy:3,w:26,d:20},
    {t:'stool',ix:3,iy:2,w:26,d:20},{t:'stool',ix:4,iy:2,w:26,d:20},{t:'table',ix:5,iy:5,w:90,d:46,col:'#8a5a30'},{t:'stool',ix:4,iy:5,w:26,d:20},{t:'stool',ix:6,iy:5,w:26,d:20},
    {t:'chandelier',ix:3,iy:3,w:40},{t:'chandelier',ix:5,iy:5,w:40},{t:'plant',ix:6,iy:6,w:36,d:28},{t:'plant',ix:0,iy:6,w:36,d:28},{t:'lantern',ix:3,iy:6,w:24,d:20}],
    npc:{k:'elf_f',n:'Lirael · Taberna',set:0,sc:1.04,ix:4.7,iy:.75}},
  casa_a:{n:'Casa en alquiler',fac:{s:'D',pal:{wall:'#b88a6a',roof:'#4a5e8a',shut:'#6a8a5a'}},roof:[96,110,140],roof2:[72,84,112],wall:[160,152,140],floor:T.WOOD,chim:1,rugs:[[1,1,2,2]],props:[
    {t:'bed',ix:0,iy:0,w:70,d:80,col:'#4a6ab0'},{t:'bookshelf',ix:2,iy:0,w:80,up:140,col:'#8a5a30'},{t:'stove',ix:3,iy:0,w:56,d:40},{t:'table',ix:2,iy:1,w:70,d:44,col:'#8a5a30'},{t:'chest',ix:0,iy:2,w:56,d:34},{t:'plant',ix:3,iy:2,w:36,d:28},{t:'candles',ix:3,iy:1,w:26,d:22}]},
  casa_b:{n:'Casa en alquiler',fac:{s:'C',pal:{wall:'#8a5a34',roof:'#5a6a7a'}},roof:[120,92,70],roof2:[92,70,52],wall:[172,150,122],floor:T.WOOD,chim:1,rugs:[],props:[
    {t:'fireplace',ix:0,iy:0,w:130,up:140},{t:'bed',ix:5,iy:0,w:70,d:80,col:'#8a3a3a'},{t:'bed',ix:3,iy:0,w:70,d:80,col:'#3a7a5a'},{t:'table',ix:1,iy:2,w:100,d:46,col:'#6a4a30'},{t:'stool',ix:0,iy:2,w:26,d:20},{t:'stool',ix:2,iy:2,w:26,d:20},{t:'cask',ix:5,iy:3,w:56,d:40},{t:'sacks',ix:4,iy:4,w:60,d:30},{t:'plant',ix:0,iy:4,w:36,d:28},{t:'lantern',ix:3,iy:4,w:24,d:20}]},
  casa_c:{n:'Casa en alquiler',fac:{s:'A',pal:{wall:'#dfe6d0',roof:'#3a7a5a',shut:'#8a5a3a'}},roof:[70,110,96],roof2:[52,86,74],wall:[150,164,150],floor:T.WOOD,chim:1,rugs:[[1,1,2,3]],props:[
    {t:'bookshelf',ix:0,iy:0,w:80,up:140,col:'#5a3a1e'},{t:'bookshelf',ix:1,iy:0,w:80,up:140,col:'#5a3a1e'},{t:'map',ix:3,iy:0,w:70},{t:'table',ix:2,iy:2,w:80,d:44,col:'#6a4a30'},{t:'candles',ix:3,iy:3,w:26,d:22},{t:'chest',ix:0,iy:3,w:56,d:34},{t:'plant',ix:3,iy:1,w:36,d:28},{t:'chandelier',ix:2,iy:2,w:40}]},
  casa_d:{n:'Casa en alquiler',fac:{s:'D',pal:{wall:'#d8c8a8',roof:'#8a5a3a',shut:'#4a6a8a'}},roof:[128,92,64],roof2:[100,70,48],wall:[176,158,132],floor:T.WOOD,chim:1,rugs:[[2,1,3,2]],props:[
    {t:'bed',ix:0,iy:0,w:70,d:80,col:'#b05a8a'},{t:'herbs',ix:3,iy:0,w:120},{t:'potions',ix:5,iy:0,w:90,d:46},{t:'stove',ix:6,iy:0,w:56,d:40},{t:'table',ix:3,iy:2,w:80,d:44,col:'#8a5a30'},{t:'stool',ix:2,iy:2,w:26,d:20},{t:'stool',ix:4,iy:2,w:26,d:20},{t:'plant',ix:0,iy:2,w:36,d:28},{t:'candles',ix:6,iy:2,w:26,d:22}]},
  torre:{n:'Torre del Vigía',fac:{s:'F',pal:{wall:'#8f93a6',roof:'#4a5a7a',shut:'#4a4a5a'}},roof:[100,100,112],roof2:[76,76,88],wall:[132,132,144],floor:T.BRICK,props:[
    {t:'table',ix:0,iy:2,w:100,d:50,col:'#6a4a30'},{t:'barrel',ix:0,iy:0,w:40,d:30},{t:'map',ix:2,iy:0,w:80},{t:'bookshelf',ix:4,iy:0,w:80,up:140,col:'#6a4a30'},{t:'candles',ix:1,iy:2,w:26,d:22}]}
};

/* =========================================================
   SUPERFICIE  (104 x 76 tiles = 6656 x 4864 px  ≈ 3.8x el mapa de la maqueta anterior)
   ========================================================= */
function genCity(){
  const W=104,H=76,L=new Level('sur','Superficie',W,H);L.wallStyle='city';
  const R=mulberry(2026);
  L.t.fill(T.SNOW);
  // ---- biomas ----
  for(let i=0;i<46;i++){const cx=R()*W,cy=R()*H;disc(L,cx,cy,2+R()*5,T.TUNDRA,{j:3,seed:i+11,only:[T.SNOW]})}
  // Bosque Helado (SO)
  paint(L,4,40,30,62,T.TUNDRA,{seed:5,j:4,only:[T.SNOW,T.TUNDRA]});
  // Pradera nevada (SE de la ciudad)
  for(let i=0;i<20;i++)disc(L,56+R()*24,44+R()*14,1.5+R()*2.6,T.DIRT,{j:2,seed:40+i,only:[T.SNOW,T.TUNDRA]});
  // Pantano (S)
  paint(L,6,63,42,73,T.SWAMP,{seed:9,j:3});
  for(let i=0;i<16;i++)disc(L,9+R()*30,64+R()*8,1.3+R()*2.3,T.WATER,{j:2,seed:70+i,only:[T.SWAMP]});
  // Lago NO con isla
  disc(L,11,15,8.2,T.SAND,{j:2,seed:21,only:[T.SNOW,T.TUNDRA]});
  disc(L,11,15,6.6,T.WATER,{j:2,seed:22});
  disc(L,11,15,2.4,T.SAND,{j:1,seed:23});
  disc(L,11,15,1.4,T.SNOW,{j:0,seed:24});
  // Montaña NE (grava) + roca
  paint(L,67,2,101,34,T.GRAVEL,{seed:31,j:3,only:[T.SNOW,T.TUNDRA]});
  // Tierras Quemadas SE
  paint(L,68,55,101,73,T.ASH,{seed:37,j:4});
  // ---- ciudad ----
  const CX0=21,CY0=6,CX1=62,CY1=37;
  for(let y=CY0;y<=CY1;y++)for(let x=CX0;x<=CX1;x++){const e=x===CX0||x===CX1||y===CY0||y===CY1;L.set(x,y,e?T.WALL:T.SNOW)}
  // calles de la ciudad
  for(let y=16;y<=21;y++)for(let x=22;x<=61;x++)L.set(x,y,T.COBBLE);
  for(let y=22;y<=36;y++)for(let x=40;x<=43;x++)L.set(x,y,T.COBBLE);
  disc(L,42,26.5,5.3,T.COBBLE,{});
  for(let y=22;y<=24;y++)for(let x=24;x<=26;x++)L.set(x,y,T.SNOW);
  road(L,[[24,25],[24,30],[38,30]],1.2,T.COBBLE);road(L,[[60,25],[60,30],[46,30]],1.2,T.COBBLE);
  // puertas de la ciudad (2 tiles)
  [[CX0,18],[CX0,19],[CX1,18],[CX1,19]].forEach(p=>{L.set(p[0],p[1],T.COBBLE)});
  L.set(41,CY1,T.COBBLE);L.set(42,CY1,T.COBBLE);
  // ---- caminos exteriores ----
  road(L,[[CX0-1,18.5],[14,18.5],[12,22],[12,38],[14,46],[20,52]],1.1,T.DIRT);
  road(L,[[CX1+1,18.5],[70,18.5],[74,22],[78,24]],1.1,T.DIRT);
  road(L,[[41.5,CY1+1],[41.5,46],[52,50],[62,50]],1.2,T.DIRT);
  road(L,[[41.5,46],[34,56],[26,62],[20,64]],1.1,T.DIRT);
  road(L,[[62,50],[72,52],[84,58],[88,64]],1.1,T.ASH);
  road(L,[[20,52],[26,50],[34,48],[41.5,46]],1,T.DIRT);
  // ---- puente isla ----
  for(let x=17;x<=19;x++){L.set(x,15,T.WOOD)}
  for(let x=13;x<=16;x++)if(L.get(x,15)===T.WATER)L.set(x,15,T.WOOD);
  for(let x=12;x<=19;x++){if(L.get(x,15)===T.WATER)L.set(x,15,T.WOOD)}
  // ---- pantano: caminos de tablones ----
  for(let x=14;x<=30;x++)L.set(x,66,T.WOOD);
  for(let y=62;y<=68;y++)L.set(30,y,T.WOOD);
  for(let x=30;x<=39;x++)L.set(x,68,T.WOOD);
  // ---- montaña: mesetas con rampas ----
  paint(L,73,6,97,21,T.GRAVEL,{seed:33,j:2});
  setH(L,73,6,97,21,1);
  for(let y=6;y<=21;y++)for(let x=73;x<=97;x++){if(L.get(x,y)!==T.GRAVEL&&L.get(x,y)!==T.ROCK)L.set(x,y,T.GRAVEL)}
  setH(L,84,6,94,13,2);
  // roca / acantilados decorativos alrededor
  for(let i=0;i<30;i++)disc(L,69+R()*32,3+R()*30,.9+R()*2,T.ROCK,{j:1.5,seed:100+i,only:[T.GRAVEL]});
  // asegurar zona de plataformas libre de roca
  paint(L,73,6,97,21,T.GRAVEL,{seed:33,j:0,only:[T.ROCK]});
  paint(L,84,6,94,13,T.GRAVEL,{seed:34,j:0,only:[T.ROCK]});
  // rampas
  [80,81,82].forEach(x=>{L.set(x,22,T.GRAVEL);L.ht[22*W+x]=0;L.setSpec(x,22,{k:'ramp',dir:'n'})});
  [12,13].forEach(y=>{L.set(72,y,T.GRAVEL);L.ht[y*W+72]=0;L.setSpec(72,y,{k:'ramp',dir:'e'})});
  [88,89].forEach(x=>{L.ht[14*W+x]=1;L.setSpec(x,14,{k:'ramp',dir:'n'});L.set(x,14,T.GRAVEL)});
  // acceso a rampas despejado
  for(let y=23;y<=26;y++)for(let x=79;x<=83;x++)if(L.get(x,y)===T.ROCK)L.set(x,y,T.GRAVEL);
  for(let x=68;x<=71;x++)for(let y=11;y<=14;y++)if(L.get(x,y)===T.ROCK)L.set(x,y,T.GRAVEL);
  // ---- tierras quemadas: lava + roca ----
  for(let i=0;i<14;i++)disc(L,72+R()*28,57+R()*15,1.3+R()*2.7,T.LAVA,{j:2,seed:200+i,only:[T.ASH]});
  road(L,[[70,60],[80,64],[90,60],[100,66]],.8,T.LAVA,[T.WOOD,T.COBBLE,T.STAIRS]);
  for(let i=0;i<14;i++)disc(L,70+R()*30,56+R()*17,.8+R()*1.8,T.ROCK,{j:1.5,seed:300+i,only:[T.ASH]});
  // camino de ceniza despejado + anillo del portal
  road(L,[[62,50],[72,52],[84,58],[88,64]],1.3,T.ASH,[T.WOOD,T.COBBLE,T.STAIRS]);
  disc(L,90,66,4.2,T.ASH,{});disc(L,90,66,2.6,T.BRICK,{});
  // borde del mundo: roca
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(x<2||y<2||x>=W-2||y>=H-2)L.set(x,y,T.ROCK)}
  // ---- puertas / escaleras / trampas ----
  const gate=(x,y,dir)=>{L.setSpec(x,y,{k:'gate',dir});};
  gate(CX0,18,'ew');gate(CX0,19,'ew');gate(CX1,18,'ew');gate(CX1,19,'ew');gate(41,CY1,'ns');gate(42,CY1,'ns');
  // entrada a las Cloacas (SO de la ciudad)
  disc(L,33,41,2.2,T.BRICK,{});L.set(33,41,T.STAIRS);
  L.setSpec(33,41,{k:'stairs',dir:'down',to:'clo1',look:'hatch',label:'Cloacas'});
  L.arr.clo1={x:33.5*TS,y:42.6*TS};
  // entrada a la Mina de Cristal (meseta alta)
  L.set(89,7,T.STAIRS);
  L.setSpec(89,7,{k:'stairs',dir:'down',to:'min1',look:'cave',label:'Mina de Cristal'});
  L.arr.min1={x:89.5*TS,y:8.9*TS};
  // campo de espinas camino a la mina
  for(let y=10;y<=12;y++)for(let x=88;x<=90;x++)if((x+y)%2===0)L.setSpec(x,y,{k:'trap',type:'spike',ph:(x*.7+y*.4)%3});
  L.setSpec(87,11,{k:'trap',type:'fire',ph:.5});L.setSpec(91,11,{k:'trap',type:'fire',ph:1.7});
  // lavas con respiraderos de fuego
  [[76,63],[84,70],[92,60]].forEach((p,i)=>{if(!SOLIDT[L.get(p[0],p[1])])L.setSpec(p[0],p[1],{k:'trap',type:'fire',ph:i*1.1})});
  // arenas movedizas con hoyo (pantano)
  [[24,67],[34,64]].forEach(p=>{if(L.get(p[0],p[1])===T.SWAMP)L.setSpec(p[0],p[1],{k:'trap',type:'pit',hidden:1,to:'clo1',ph:0})});
  // portal del Vacío
  L.setSpec(90,66,{k:'portal',label:'Grieta del Vacío'});
  // ---- zonas ----
  const Z=(n,x0,y0,x1,y1,pvp,lv,ic)=>L.zones.push({n,x0,y0,x1,y1,pvp,lv,ic});
  Z('Grieta del Vacío',84,60,96,72,'free','Jefes y eventos','☠');
  Z('Ciudad de OnlyCrash',CX0,CY0,CX1,CY1,'safe','Zona segura','🛡');
  Z('Mina de Cristal (entrada)',84,5,95,15,'open','Nv 20-30','⚔');
  Z('Montaña del Vigía',66,2,102,34,'open','Nv 18-28','⚔');
  Z('Tierras Quemadas',68,50,102,74,'open','Nv 30+','⚔');
  Z('Pantano Podrido',5,62,44,74,'open','Nv 15-25','⚔');
  Z('Bosque Helado',3,38,32,62,'open','Nv 8-15','⚔');
  Z('Pradera Nevada',50,40,84,62,'open','Nv 2-6','⚔');
  Z('Lago del Pescador',2,4,20,26,'open','Nv 1+','⚔');
  Z('Tierras Salvajes',0,0,104,76,'open','Nv 1+','⚔');
  // ---- edificios de la ciudad (por piezas, por piezas) ----
  const place=(key,tx,ty,w,h,door,extra)=>{const st=HOUSE_STYLES[key];const b=buildHouse(L,tx,ty,w,h,Object.assign({id:key,n:st.n,roof:st.roof,roof2:st.roof2,wall:st.wall,floor:st.floor,chim:st.chim,door,fac:st.fac,rugs:st.rugs},extra||{}));
    b.gf=gf;furnish(L,b,extra&&extra.rent?[]:st.props);if(st.npc){const n=st.npc;L.npcs.push({lvl:'sur',k:n.k,n:n.n,set:n.set,sc:n.sc,x:(tx+1+n.ix)*TS,y:(ty+1+n.iy)*TS,home:[(tx+1+n.ix)*TS,(ty+1+n.iy)*TS],inside:b});}return b};
  place('alquimia',22,9,9,7,3);place('banco',31,7,9,9,4,{door2:1});place('herreria',44,8,9,8,3);place('taberna',53,7,9,9,2);
  place('casa_a',23,22,6,5,2,{id:'casa',rent:'ha'});place('casa_b',31,22,7,6,3,{id:'casa',rent:'hb'});place('casa_c',48,22,6,6,2,{id:'casa',rent:'hc'});place('casa_d',55,22,7,5,3,{id:'casa',rent:'hd'});
  // guardias y vecinos
  L.npcs.push({lvl:'sur',k:'beast_m',n:'Garrus · Guardia',set:1,sc:1,x:42*TS-140,y:23*TS,home:[42*TS-140,23*TS]});
  L.npcs.push({lvl:'sur',k:'human_f',n:'Brisa · Inmobiliaria',set:1,sc:1,x:44*TS,y:25*TS,home:[44*TS,25*TS]});
  L.npcs.push({lvl:'sur',k:'human_m',n:'Teo · Pescador',set:1,sc:1,x:5.5*TS,y:11.5*TS,home:[5.5*TS,11.5*TS]});
  L.npcs.push({lvl:'sur',k:'orc_m',n:'Gruk · Guardia',set:1,sc:1.1,x:23*TS+10,y:18.6*TS,home:[23*TS+10,18.6*TS]});
  L.npcs.push({lvl:'sur',k:'human_m',n:'Vigía Dorian',set:1,sc:1,x:41*TS,y:38.7*TS,home:[41*TS,38.7*TS]});
  // torre del vigía sobre la meseta
  {const st=HOUSE_STYLES.torre;const b=buildHouse(L,75,14,7,6,{id:'torre',n:st.n,roof:st.roof,roof2:st.roof2,wall:st.wall,floor:st.floor,door:3,ht:1,fac:st.fac});
   furnish(L,b,st.props);
   L.set(79,15,T.STAIRS);L.setSpec(79,15,{k:'stairs',dir:'up',to:'torre2',look:'stairs',label:'Subir a la torre'});
   L.arr.torre2={x:78.5*TS,y:16.7*TS};}
  // fuente y farolas
  L.add({k:'fountain',x:42*TS,y:27*TS,hw:140,up:150,dn:60});
  L.light(42*TS,27*TS-40,170,[140,200,255],.25);
  for(let lx=-3;lx<=3;lx++){const px=42*TS+lx*330;if(Math.abs(lx)===0)continue;L.add({k:'lamp',x:px,y:22*TS-10,hw:30,up:100});L.light(px,22*TS-74,150,[255,200,110],.5)}
  L.add({k:'lamp',x:42*TS-190,y:27*TS+30,hw:30,up:100});L.light(42*TS-190,27*TS+30-74,150,[255,200,110],.5);
  L.add({k:'lamp',x:42*TS+190,y:27*TS+30,hw:30,up:100});L.light(42*TS+190,27*TS+30-74,150,[255,200,110],.5);
  const fireAt=(t,x,y,r,c)=>{L.add({k:'fire',t,x,y,hw:40,up:110,dn:10});L.light(x,y-30,r||170,c||[255,160,70],.6,1)};
  fireAt('brazier',42*TS-330,27*TS+80,190);fireAt('brazier',42*TS+330,27*TS+80,190);
  // ---- cartel de zonas ----
  const sign=(tx,ty,l1,l2)=>L.add({k:'sign',x:tx*TS,y:ty*TS,l1,l2,hw:90,up:90});
  sign(48,40,'PRADERA NEVADA','Bichos Nv 2-6 →');
  sign(13,36,'BOSQUE HELADO','Nv 8-15 ↓');
  sign(39,60,'PANTANO PODRIDO','Nv 15-25 ←');
  sign(72,15,'MONTAÑA DEL VIGÍA','Nv 18-28 ↑');
  sign(75,50,'TIERRAS QUEMADAS','Nv 30+ · ⚔ PvP →');
  sign(40,39,'⚠ Zona de caza','PvP abierto desde Nv 15');
  // ---- vegetación ----
  const placed=[];
  const near=(px,py,d)=>{for(let i=0;i<placed.length;i++){const q=placed[i];if(Math.abs(q[0]-px)<d&&Math.abs(q[1]-py)<d&&Math.hypot(q[0]-px,q[1]-py)<d)return true}return false};
  const okTile=(tx,ty,types)=>{for(let dy=0;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!types.includes(L.get(tx+dx,ty-dy)))return false}return true};
  const noSpec=(tx,ty)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(L.spec.has((ty+dy)*W+tx+dx))return false;return true};
  const scatter=(n,types,mk,minD,area,rej)=>{let c=0;for(let tries=0;tries<n*14&&c<n;tries++){
      const px=area[0]*TS+R()*(area[2]-area[0])*TS,py=area[1]*TS+R()*(area[3]-area[1])*TS,tx=px/TS|0,ty=py/TS|0;
      if(!okTile(tx,ty,types)||!noSpec(tx,ty)||near(px,py,minD)||(rej&&rej(px,py,tx,ty)))continue;
      const o=mk(px,py,tx,ty);if(o){L.add(o);placed.push([px,py]);c++}}};
  const inCityOpen=(px,py)=>{const tx=px/TS,ty=py/TS;return tx>CX0-3&&tx<CX1+3&&ty>CY0-3&&ty<CY1+3};
  const tree=(px,py,tx,ty)=>({k:'tree',x:px,y:py,v:(R()*4|0),s:.9+R()*.55,hw:60,up:150,dn:10,h:L.H(tx,ty)});
  // bosques: bosque helado denso, resto disperso
  scatter(190,[T.TUNDRA,T.SNOW],tree,62,[4,40,30,62]);
  scatter(120,[T.TUNDRA,T.SNOW],tree,86,[2,2,104,76],(px,py)=>inCityOpen(px,py)||(px/TS>50&&px/TS<85&&py/TS>40&&py/TS<62)||(px/TS>66&&py/TS<36));
  scatter(26,[T.TUNDRA,T.SNOW],tree,90,[24,8,60,16],()=>false);
  scatter(14,[T.TUNDRA,T.SNOW],tree,100,[22,24,38,36],(px,py)=>Math.hypot(px-42*TS,py-26.5*TS)<360);
  scatter(16,[T.TUNDRA,T.SNOW],tree,90,[44,23,61,36],(px,py)=>Math.hypot(px-42*TS,py-26.5*TS)<360);
  scatter(70,[T.TUNDRA,T.SNOW,T.DIRT],tree,100,[52,42,82,60],(px,py)=>(py/TS<46&&px/TS<62));
  // árboles muertos en pantano / tierras quemadas
  scatter(40,[T.SWAMP],(px,py)=>({k:'deadtree',sw:1,x:px,y:py,s:.9+R()*.4,v:R()*3|0,hw:50,up:130,dn:10}),88,[6,63,42,73]);
  scatter(22,[T.ASH],(px,py)=>({k:'deadtree',x:px,y:py,s:.9+R()*.5,v:R()*3|0,burnt:1,hw:50,up:130,dn:10}),110,[68,55,102,74]);
  // rocas
  scatter(60,[T.SNOW,T.TUNDRA,T.GRAVEL],(px,py,tx,ty)=>({k:'rock',sn:1,x:px,y:py,s:.9+R()*1.2,v:R()*3|0,hw:50,up:80,dn:10,h:L.H(tx,ty)}),120,[2,2,104,76],(px,py)=>inCityOpen(px,py));
  scatter(30,[T.ASH],(px,py)=>({k:'rock',x:px,y:py,s:1+R()*1.2,v:R()*3|0,dark:1,hw:50,up:80,dn:10}),120,[68,55,102,74]);
  // cristales en la meseta
  scatter(16,[T.GRAVEL],(px,py,tx,ty)=>({k:'crystal',x:px,y:py,s:.8+R()*.8,c:['#7fd6ff','#c58bff','#7dffb0'][R()*3|0],hw:50,up:110,dn:10,h:L.H(tx,ty)}),130,[84,6,96,13]);
  // arbustos con nieve (decoración)
  scatter(70,[T.TUNDRA,T.SNOW],(px,py,tx,ty)=>({k:'bush',kind:'snow',x:px,y:py,s:.85+R()*.5,v:R()*3|0,hw:50,up:60,dn:10,h:L.H(tx,ty)}),90,[2,2,104,76],(px,py)=>inCityOpen(px,py));
  // luces ambientales de la lava y el portal
  for(let i=0;i<22;i++){const tx=70+R()*30|0,ty=57+R()*16|0;if(L.get(tx,ty)===T.LAVA)L.light(tx*TS+32,ty*TS+32,150,[255,110,40],.38,1)}
  L.light(90*TS+32,66*TS+32,260,[170,90,255],.55,1);
  L.light(89*TS+32,7*TS+32,150,[130,200,255],.35);
  L.light(33*TS+32,41*TS+32,120,[255,190,100],.3);
  // ---- zonas de bichos ----
  L.amb={day:true};
  L.start={x:42*TS,y:20*TS};
  return L;
}


/* =========================================================
   EL CONTINENTE (Fase 1 · mapa completo): 180x132 tiles = el triple del mapa anterior.
   La ciudad y la región original se incrustan en el centro (desplazadas SOX,SOY).
   ========================================================= */
const CW=Math.round(720*MS),CH=Math.round(528*MS),SOX=38,SOY=28;
function embedLevel(B,S,ox,oy,m){
  for(let y=m;y<S.h-m;y++)for(let x=m;x<S.w-m;x++){const i=(y+oy)*B.w+x+ox,j=y*S.w+x;B.t[i]=S.t[j];B.ht[i]=S.ht[j]}
  const px=ox*TS,py=oy*TS;
  S.buildings.forEach(b=>{b.tx+=ox;b.ty+=oy;B.buildings.push(b)});
  S.spec.forEach(s=>{s.tx+=ox;s.ty+=oy;B.spec.set(s.ty*B.w+s.tx,s)});
  S.doors.forEach(d=>B.doors.push(d));S.traps.forEach(d=>B.traps.push(d));
  S.winfo.forEach((v,k)=>{const x=k%S.w,y=(k-x)/S.w;B.winfo.set((y+oy)*B.w+x+ox,v)});
  S.objs.forEach(o=>{o.x+=px;o.y+=py;o.bx0+=px;o.bx1+=px;o.by0+=py;o.by1+=py;B.add(o)});
  S.lights.forEach(l=>{l.x+=px;l.y+=py;B.lights.push(l)});
  S.npcs.forEach(n=>{n.x+=px;n.y+=py;if(n.home){n.home[0]+=px;n.home[1]+=py}B.npcs.push(n)});
  S.spawns.forEach(s=>{s.x0+=px;s.x1+=px;s.y0+=py;s.y1+=py;B.spawns.push(s)});
  S.zones.forEach(z=>{z.x0+=ox;z.x1+=ox;z.y0+=oy;z.y1+=oy;B.zones.push(z)});
  const seen=new Set();for(const k in S.arr){const a=S.arr[k];if(seen.has(a))continue;seen.add(a);a.x+=px;a.y+=py;B.arr[k]=a}
  B.start={x:S.start.x+px,y:S.start.y+py};B.amb=S.amb;
}
const THEMES={
 snow:{roof:[226,234,244],roof2:[190,204,222],pal:{wall:'#9a7048',roof:'#e4ecf6',shut:'#3a5a8a'}},
 desert:{roof:[214,176,116],roof2:[186,148,92],chim:0,pal:{wall:'#e0c48c',roof:'#cfa468',shut:'#2a8a8a'}},
 tropic:{roof:[88,150,84],roof2:[66,120,64],pal:{wall:'#c9a870',roof:'#4f9a50',shut:'#d06a4a'}},
 rock:{roof:[96,96,110],roof2:[72,72,86],pal:{wall:'#8c8c98',roof:'#60606e',shut:'#b07a3a'}},
 swamp:{roof:[70,96,70],roof2:[50,72,52],pal:{wall:'#5e6c48',roof:'#3e5a3e',shut:'#8a6a3a'}},
 forest:{roof:[58,110,70],roof2:[40,86,52],pal:{wall:'#7e5a38',roof:'#3a7448',shut:'#c0a050'}}};
/* ---------- Look propio por ciudad: material de fachada (letra de WSTY), color de pared, de techo y de postigos para cada edificio ---------- */
const CITY_LOOK={
 pantano:{banco:['G','#6f8a5a','#3e5a3e','#d8c070',[58,92,66]],alquimia:['C','#8a6a42','#5a3a6a','#7ac0a0',[92,62,110]],herreria:['E','#6a6a64','#7a3a2a','#c08a3a',[110,60,44]],taberna:['C','#9a7a4a','#a85a2a','#2a6a5a',[150,80,40]],ayuntamiento:['B','#7e8a70','#4a6a52','#e0c060',[70,104,80]],casas:[['C','#8a7048','#4a6a3a','#6a8a3a'],['G','#76805e','#6a4a2a','#c0a050'],['A','#b8a878','#3e5a46','#3a6a6a']]},
 bosque:{banco:['B','#9aa090','#2e6a3e','#e0c060',[46,100,60]],alquimia:['G','#6a8a6a','#7a4a8a','#8ad0a0',[110,70,130]],herreria:['E','#7a746a','#6a4a30','#c07a3a',[100,70,46]],taberna:['C','#a07a4a','#c0702e','#3a7a4a',[190,110,46]],ayuntamiento:['A','#e0d2a8','#2a5a38','#3a6a8a',[40,86,56]],casas:[['C','#9a7448','#2e6a3e','#d0b050'],['A','#d8c898','#4a7a3a','#4a7a5a'],['D','#c89a7a','#2a5a3a','#6a4a2a']]},
 montana:{banco:['E','#9a9aa6','#6a6a7a','#e0b84a',[92,92,108]],alquimia:['I','#8a84a0','#5a4a8a','#a090d0',[96,80,140]],herreria:['E','#76747c','#8a3a2a','#e08a3a',[130,60,44]],taberna:['D','#b88a72','#4a4a5a','#d0a050',[84,84,100]],ayuntamiento:['B','#a8a8b8','#44546e','#e0c060',[70,86,116]],casas:[['E','#8c8c98','#5a5a6a','#b07a3a'],['D','#b0806a','#6a5a5a','#8a6a4a'],['B','#a2a2b0','#4a566e','#c0a050']]},
 escarcha:{banco:['H','#9ab0c4','#d8e4f0','#6ac0e0',[220,232,244]],alquimia:['I','#a09ac0','#8ab0e0','#a0d0f0',[150,176,220]],herreria:['E','#8a8a94','#7a4a3a','#e09a4a',[190,200,214]],taberna:['C','#a07a52','#e8f0f8','#c04a3a',[236,242,250]],ayuntamiento:['B','#b0b8c8','#5a7aa6','#e8d070',[110,140,184]],casas:[['C','#9a7450','#e4ecf6','#3a5a8a'],['H','#a8bccc','#c8d8ea','#5a8ac0'],['A','#d8ccb0','#d0dcec','#8a4a4a']]},
 ankra:{banco:['B','#e0cc98','#c8a040','#2a8a8a',[212,170,70]],alquimia:['F','#d8b8a0','#7a4a9a','#6a3a8a',[126,84,150]],herreria:['D','#c89870','#8a4a2a','#3a6a7a',[150,80,44]],taberna:['A','#ecd8a8','#b8503a','#2a7a8a',[190,84,60]],ayuntamiento:['B','#ead8a8','#2a8a8a','#e0b040',[44,140,140]],casas:[['A','#e6cd92','#b5683a','#3a7a8a'],['D','#d8b080','#a8532e','#2a6a7a'],['A','#ead3a0','#3a8a8a','#8a4a2a']]},
 khet:{banco:['A','#e4d4a0','#3a9a7a','#d8b040',[58,150,120]],alquimia:['G','#a8c0a0','#2a7a6a','#e0d080',[40,120,104]],herreria:['E','#a8987a','#7a3a2a','#d89a3a',[120,60,44]],taberna:['D','#d4a880','#c0803a','#2a7a6a',[200,130,60]],ayuntamiento:['B','#e0d0a0','#3a6aa8','#e8c050',[60,104,166]],casas:[['A','#e2c88a','#4a9a7a','#3a6a8a'],['D','#d0a47a','#b8803a','#2a7a6a'],['A','#ecdab0','#3a6aa8','#8a5a2a']]},
 darashia:{banco:['D','#d09a78','#8a3a2a','#e0c060',[140,60,44]],alquimia:['I','#b8a0b8','#6a3a7a','#d0a0d0',[100,60,120]],herreria:['E','#9a8c80','#5a4a3a','#d8883a',[96,76,60]],taberna:['A','#f0dca8','#d09a30','#a04a3a',[220,160,50]],ayuntamiento:['B','#e8d4a4','#a83a3a','#e8c850',[160,56,56]],casas:[['D','#d2a07e','#9a4a30','#2a6a7a'],['A','#e8d29a','#c8963a','#8a4a3a'],['A','#dcc08a','#6a4a8a','#3a7a7a']]},
 palma:{banco:['B','#e0d4b0','#3a9a6a','#e8c050',[52,150,104]],alquimia:['G','#a0c4a0','#d0603a','#f0d070',[200,96,60]],herreria:['E','#a89a84','#7a4a30','#d8903a',[120,76,52]],taberna:['C','#b8885a','#e0703a','#2a8a8a',[230,120,60]],ayuntamiento:['A','#f0e4c0','#2a8a9a','#d8503a',[44,140,154]],casas:[['C','#c09a62','#4a9a50','#d06a4a'],['A','#ecdcb0','#e08a4a','#3a8a8a'],['A','#d8e4c0','#3a8a7a','#c0503a']]},
 brisa:{banco:['A','#ece4cc','#3a7ab0','#e8c050',[58,122,176]],alquimia:['F','#b8a8c8','#c05a8a','#e0a0c0',[190,90,138]],herreria:['E','#a89c90','#6a5a4a','#e09a3a',[110,92,76]],taberna:['C','#c0925a','#d0803a','#2a7aa0',[210,130,56]],ayuntamiento:['B','#e8e0c8','#d0903a','#3a7ab0',[210,150,60]],casas:[['A','#f0e6c8','#3a8ac0','#d06a4a'],['C','#c49a60','#4aa070','#2a7a9a'],['A','#e8d8b8','#e08a50','#3a8a8a']]}};
function cityLook(town,key,seed){const c=CITY_LOOK[town];if(!c)return null;
  if(key==='casa'){const q=c.casas[seed%c.casas.length];return {s:q[0],wall:q[1],roof:q[2],shut:q[3],r:hexRGB(q[2]),r2:hexRGB(q[2]).map(v=>Math.max(0,v-34))}}
  if(key==='templo'||key==='sala'){const base=key==='templo'?c.alquimia[4].map(v=>Math.min(255,v+75)):c.taberna[4].map(v=>Math.max(0,v-26)),hx='#'+base.map(v=>v.toString(16).padStart(2,'0')).join('');return {s:'B',wall:hx,roof:hx,shut:'#e0c060',r:base,r2:base.map(v=>Math.max(0,v-34))}}
  const q=c[key];if(!q)return null;return {s:q[0],wall:q[1],roof:q[2],shut:q[3],r:q[4],r2:q[4].map(v=>Math.max(0,v-34))}}
function placeB(L,key,tx,ty,w,h,door,extra){let st=HOUSE_STYLES[key],gf=null;
  {const gr=GROW[key];if(gr&&!(extra&&extra.rent)){const fx=(w+gr[0]-2)/(w-2),fy=(h+gr[1]-2)/(h-2),sh=gr[0]>>1,m=p=>Object.assign({},p,{ix:p.ix*fx,iy:p.iy*fy});
    st=Object.assign({},st,{props:(st.props||[]).map(m),rugs:(st.rugs||[]).map(r=>[Math.round(r[0]*fx),Math.round(r[1]*fy),Math.round(r[2]*fx),Math.round(r[3]*fy)]),npc:st.npc&&Object.assign({},st.npc,{ix:st.npc.ix*fx,iy:st.npc.iy*fy})});
    gf=[fx,fy];tx-=sh;ty-=gr[1];w+=gr[0];h+=gr[1];door+=sh}}
const TH=extra&&extra.theme&&THEMES[extra.theme];
  if(TH)st=Object.assign({},st,{roof:TH.roof,roof2:TH.roof2,chim:TH.chim===undefined?st.chim:TH.chim,fac:st.fac&&Object.assign({},st.fac,{pal:Object.assign({},st.fac.pal,TH.pal)})});
  const LK=extra&&extra.town?cityLook(extra.town,key.indexOf('casa')===0?'casa':key,(tx*7+ty*3)):null;
  if(LK)st=Object.assign({},st,{lc:LK.r,roof:LK.r,roof2:LK.r2,fac:Object.assign({},st.fac,{s:LK.s,pal:Object.assign({},st.fac&&st.fac.pal,{wall:LK.wall,roof:LK.roof,shut:LK.shut})})});
  const b=buildHouse(L,tx,ty,w,h,Object.assign({id:key,n:st.n,lc:st.lc,roof:st.roof,roof2:st.roof2,wall:st.wall,floor:st.floor,chim:st.chim,door,fac:st.fac,rugs:st.rugs},extra||{}));
  furnish(L,b,extra&&extra.rent?[]:st.props);if(st.npc){const n=st.npc;L.npcs.push({lvl:'sur',k:n.k,n:n.n,set:n.set,sc:n.sc,x:(tx+1+n.ix)*TS,y:(ty+1+n.iy)*TS,home:[(tx+1+n.ix)*TS,(ty+1+n.iy)*TS],inside:b});if(extra&&extra.npcName)L.npcs[L.npcs.length-1].n=extra.npcName}return b}
function genSurface(){
  const W=CW,H=CH,L=new Level('sur','Superficie',W,H);L.wallStyle='city';
  const R=mulberry(4242),S1=[T.SNOW];
  // ---- costa: mar alrededor, continente irregular ----
  L.t.fill(T.WATER);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-90)/88,(y-66)/64),n=vnoise(x*.07,y*.07,5)*.75+vnoise(x*.19,y*.19,6)*.25;if(d+(n-.5)*.3<1)L.t[y*W+x]=T.SNOW}
  // ---- NUEVO: continente del desierto (este), unido a Khet por un puente de arena ----
  for(let y=0;y<H;y++)for(let x=170;x<W;x++){const d=Math.hypot((x-272)/92,(y-100)/86),n=vnoise(x*.05,y*.05,9)*.75+vnoise(x*.17,y*.17,10)*.25;if(d+(n-.5)*.3<1)L.t[y*W+x]=T.SAND}
  for(let y=74;y<=84;y++)for(let x=168;x<=200;x++)if(L.t[y*W+x]===T.WATER)L.t[y*W+x]=T.SAND;
  // ---- biomas (el primero que pinta se queda) ----
  paint(L,10,4,98,30,T.ICE,{seed:51,j:6,only:S1});                    // Glaciar Eterno (NO)
  for(let i=0;i<26;i++)disc(L,14+R()*84,6+R()*24,1.5+R()*3,T.SNOW,{j:2,seed:300+i,only:[T.ICE]});
  paint(L,98,4,160,30,T.GRAVEL,{seed:52,j:6,only:S1});               // Cordillera del Norte
  paint(L,140,28,172,62,T.GRAVEL,{seed:53,j:6,only:S1});             // Cordillera Este
  paint(L,134,60,178,96,T.SAND,{seed:54,j:6,only:S1});               // Desierto Dorado
  paint(L,134,94,178,130,T.ASH,{seed:55,j:6,only:S1});               // Cordillera Ígnea
  paint(L,76,100,136,130,T.SAND,{seed:56,j:6,only:S1});              // Costa Rota
  paint(L,6,98,80,130,T.SWAMP,{seed:57,j:6,only:S1});                // Marismas Podridas
  paint(L,6,30,40,98,T.TUNDRA,{seed:58,j:6,only:S1});                // Bosque Antiguo
  for(let i=0;i<70;i++){const cx=R()*W,cy=R()*H;disc(L,cx,cy,2+R()*5,T.TUNDRA,{j:3,seed:i+400,only:S1})}
  for(let i=0;i<26;i++)disc(L,100+R()*34,100+R()*24,1.5+R()*3,T.DIRT,{j:2,seed:460+i,only:[T.SAND]}); // Costa: parches de tierra
  for(let i=0;i<22;i++)disc(L,18+R()*56,100+R()*26,1.3+R()*2.4,T.WATER,{j:2,seed:490+i,only:[T.SWAMP]});
  for(let i=0;i<16;i++)disc(L,140+R()*34,100+R()*28,1.3+R()*3,T.LAVA,{j:2,seed:520+i,only:[T.ASH]});
  for(let i=0;i<20;i++)disc(L,140+R()*34,64+R()*30,1+R()*2.2,T.GRAVEL,{j:2,seed:550+i,only:[T.SAND]});   // mesetas de roca en el desierto
  // oasis
  disc(L,166,78,4.4,T.TUNDRA,{j:1.5,seed:581});disc(L,166,78,3,T.WATER,{j:1,seed:582});
  // ---- caminos exteriores nuevos ----
  road(L,[[50,66],[44,64],[34,66],[28,66]],1.1,T.DIRT);
  road(L,[[52,46],[50,40],[56,30],[66,20],[72,16]],1.1,T.DIRT);
  road(L,[[116,52],[126,56],[140,60],[152,66],[156,70]],1.1,T.DIRT);
  road(L,[[79.5,74],[84,88],[86,100],[96,112],[104,116]],1.2,T.DIRT);
  road(L,[[126,92],[136,98],[146,102],[150,104]],1.1,T.ASH);
  road(L,[[58,92],[54,100],[50,108]],1.1,T.DIRT);
  road(L,[[156,70],[160,78],[164,86]],1.1,T.DIRT);
  // ---- orilla: arena en la costa (hielo en el norte) ----
  const ring=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const t=L.t[y*W+x];if(t===T.WATER||t===T.SAND)continue;let near=false;
    for(let dy=-2;dy<=2&&!near;dy++)for(let dx=-2;dx<=2;dx++)if(L.get(x+dx,y+dy)===T.WATER){near=true;break}if(near)ring.push(y*W+x)}
  ring.forEach(i=>{const t=L.t[i];if(t!==T.ICE&&t!==T.LAVA)L.t[i]=T.SAND});
  // ---- región original (ciudad, Montaña del Vigía, Tierras Quemadas…) ----
  const C=genCity();embedLevel(L,C,SOX,SOY,2);
  L.zones=L.zones.filter(z=>z.n!=='Tierras Salvajes');
  const inOld=(px,py)=>{const tx=px/TS,ty=py/TS;return tx>=SOX-3&&tx<=SOX+C.w+3&&ty>=SOY-3&&ty<=SOY+C.h+3};
  const placed=[];L.objs.forEach(o=>{if(o.k==='tree'||o.k==='rock'||o.k==='deadtree')placed.push([o.x,o.y])});
  // ---- aldea Escarcha (poblado seguro del oeste) ----
  paint(L,17,63,39,65,T.COBBLE,{seed:61,j:1});paint(L,30,59,33,62,T.COBBLE,{seed:62,j:0});paint(L,17,75,39,77,T.COBBLE,{seed:63,j:1});
  placeB(L,'taberna',18,54,9,9,2,{npcName:'Berta · Taberna'});placeB(L,'casa_a',30,54,6,5,2,{id:'casa',rent:'e1'});
  placeB(L,'herreria',18,67,9,8,3,{npcName:'Thrain · Herrero'});placeB(L,'casa_b',30,67,7,6,3,{id:'casa',rent:'e2'});
  road(L,[[22,76],[22,80]],1,T.COBBLE);
  L.add({k:'fountain',x:34*TS,y:64.6*TS,hw:140,up:150,dn:60});L.light(34*TS,64.6*TS-40,170,[140,200,255],.25);
  [[20,64],[28,64],[37,64],[28,76]].forEach(p=>{L.add({k:'lamp',x:p[0]*TS,y:p[1]*TS,hw:30,up:100});L.light(p[0]*TS,p[1]*TS-74,150,[255,200,110],.5)});
  L.npcs.push({lvl:'sur',k:'elf_f',n:'Lyra · Guardiana',set:1,sc:1,x:36*TS,y:66*TS,home:[36*TS,66*TS]});
  L.npcs.push({lvl:'sur',k:'dwarf_m',n:'Anciano Ventisca',set:1,sc:1,x:11*TS,y:66*TS,home:[11*TS,66*TS]});
  // ---- oasis de Khet (poblado del desierto) ----
  paint(L,147,67,160,69,T.COBBLE,{seed:64,j:1});
  placeB(L,'casa_c',142,53,6,6,2,{id:'casa',rent:'k1'});placeB(L,'alquimia',153,59,9,7,3,{npcName:'Nefer · Alquimista'});
  L.npcs.push({lvl:'sur',k:'darkelf_m',n:'Khet · Mercader',set:1,sc:1,x:152*TS,y:68.5*TS,home:[152*TS,68.5*TS]});
  [[150,68],[160,68]].forEach(p=>{L.add({k:'lamp',x:p[0]*TS,y:p[1]*TS,hw:30,up:100});L.light(p[0]*TS,p[1]*TS-74,150,[255,200,110],.5)});
  // ---- entradas a mazmorras nuevas ----
  const ent=(id,x,y,look,label,pad,glow)=>{disc(L,x,y,2.3,pad,{});L.set(x,y,T.STAIRS);L.setSpec(x,y,{k:'stairs',dir:'down',to:id,look,label});L.arr[id]={x:(x+.5)*TS,y:(y+1.6)*TS};L.light((x+.5)*TS,(y+.5)*TS,130,glow,.32)};
  ent('gru1',72,14,'cave','Gruta Helada',T.BRICK,[130,200,255]);
  ent('tum1',164,88,'cave','Tumba del Sol',T.BRICK,[255,200,110]);
  ent('nau1',104,117,'cave','Cueva de los Naufragios',T.BRICK,[120,200,230]);
  ent('cri1',50,110,'hatch','Cripta Olvidada',T.BRICK,[170,120,255]);
  ent('nid1',30,86,'cave','Nido de la Reina Araña',T.BRICK,[170,110,230]);
  ent('tem1',58,116,'hatch','Templo Hundido',T.BRICK,[90,220,200]);
  ent('mor1',126,14,'cave','Fortaleza de Morgath',T.BRICK,[180,70,255]);
  ent('for1',150,105,'hatch','Forja del Abismo',T.BRICK,[255,110,50]);
  ent('grA1',90,66,'hatch','Grieta del Vacío',T.ASH,[170,90,255]);
  // naufragio (cubierta de madera)
  for(let y=112;y<=114;y++)for(let x=92;x<=100;x++)L.set(x,y,T.WOOD);
  // lagos y charcos de luz
  for(let i=0;i<14;i++){const tx=140+R()*34|0,ty=100+R()*28|0;if(L.get(tx,ty)===T.LAVA)L.light(tx*TS+32,ty*TS+32,150,[255,110,40],.38,1)}
  // ---- muelle con barco (para viajar a otros mundos más adelante) ----
  let DK;{const dx=130;let sy=100;while(sy<H-3&&L.get(dx,sy)!==T.WATER)sy++;DK={dx,sy};
    for(let y=sy+3;y<=sy+10;y++)for(let x=dx+3;x<=dx+10;x++)L.set(x,y,T.WATER);           // agua libre para el barco
    for(let y=sy-2;y<=sy+9;y++)for(let x=dx-1;x<=dx+2;x++)L.set(x,y,T.WOOD);               // pasarela de madera
    for(let y=sy+7;y<=sy+9;y++)for(let x=dx-2;x<=dx+3;x++)L.set(x,y,T.WOOD);               // cabeza del muelle
    road(L,[[96,112],[108,113],[120,113],[dx+.5,sy-3]],1.1,T.DIRT);
    L.add({k:'ship',x:(dx+6.6)*TS,y:(sy+8.2)*TS,hw:260,up:300,dn:50});
    L.light((dx+9)*TS,(sy+7)*TS-90,170,[255,200,110],.5);
    for(let k=0;k<3;k++){const px=(dx-1+k*1.5+.5)*TS;L.add({k:'prop',t:'barrel',x:(dx-1.4+k*.9)*TS,y:(sy+7.3)*TS,w:40,d:26,hw:50,up:70,dn:10})}
    L.add({k:'lamp',x:(dx-1.6)*TS,y:(sy+2)*TS,hw:30,up:100});L.light((dx-1.6)*TS,(sy+2)*TS-74,150,[255,200,110],.5);
    L.add({k:'lamp',x:(dx+2.6)*TS,y:(sy+2)*TS,hw:30,up:100});L.light((dx+2.6)*TS,(sy+2)*TS-74,150,[255,200,110],.5);
    L.add({k:'sign',x:(dx-1.8)*TS,y:(sy-2.5)*TS,l1:'MUELLE · BARCO',l2:'Viajes a otros mundos',hw:90,up:90});
    L.arr.ferry={x:(dx+.5)*TS,y:(sy+5.6)*TS};
    L.npcs.push({lvl:'sur',k:'dwarf_m',n:'Capitán Ragnar · Barco',set:3,sc:1.05,x:(dx+1.7)*TS,y:(sy+7.9)*TS,home:[(dx+1.7)*TS,(sy+7.9)*TS],
      say:'¡Todos a bordo cuando zarpemos! El barco llevará a otros mundos, pero aún no está listo (llega en una fase próxima).'});}
  // ---- zonas (lo específico primero; "Tierras Salvajes" al final) ----
  const Z=(n,x0,y0,x1,y1,pvp,lv,ic)=>L.zones.push({n,x0,y0,x1,y1,pvp,lv,ic});
  Z('Aldea Escarcha',16,50,40,80,'safe','Zona segura','🛡');
  Z('Oasis de Khet',145,57,164,72,'safe','Zona segura','🛡');
  [[36,50,60,76],[8,77,60,97]].forEach(r=>Z('Aldea Escarcha',r[0],r[1],r[2],r[3],'safe','Zona segura','🛡'));
  Z('Oasis de Khet',137,57,178,99,'safe','Zona segura','🛡');
  Z('Ciudad de OnlyCrash',58,66,102,87,'safe','Zona segura','🛡');
  Z('Glaciar Eterno',8,4,98,30,'open','Nv 22-32','⚔');
  Z('Cordillera del Norte',98,4,160,30,'open','Nv 18-28','⚔');
  Z('Cordillera Este',140,28,172,60,'open','Nv 20-30','⚔');
  Z('Desierto Dorado',134,60,178,96,'open','Nv 25-35','⚔');
  Z('Cordillera Ígnea',134,94,178,130,'open','Nv 35+','⚔');
  Z('Muelle de Costa Rota',DK.dx-5,DK.sy-4,DK.dx+12,DK.sy+13,'safe','Zona segura','⚓');
  Z('Costa Rota',76,100,136,130,'open','Nv 10-18','⚔');
  Z('Marismas Podridas',34,96,80,126,'open','Nv 15-25','⚔');
  Z('Bosque Antiguo',6,30,40,50,'open','Nv 10-18','⚔');Z('Bosque Antiguo',6,50,16,80,'open','Nv 10-18','⚔');Z('Bosque Antiguo',6,80,40,98,'open','Nv 10-18','⚔');
  Z('Tierras Salvajes',0,0,W,H,'open','Nv 1+','⚔');
  // ---- carteles ----
  const sign=(tx,ty,l1,l2)=>L.add({k:'sign',x:tx*TS,y:ty*TS,l1,l2,hw:90,up:90});
  sign(48,62,'ALDEA ESCARCHA','← Zona segura');
  sign(49,38,'GLACIAR ETERNO','Nv 22-32 ↑');
  sign(126,54,'DESIERTO DORADO','Nv 25-35 →');
  sign(86,96,'COSTA ROTA','Nv 10-18 ↓');
  sign(55,102,'MARISMAS PODRIDAS','Cripta Olvidada ↓');
  sign(138,102,'CORDILLERA ÍGNEA','Nv 35+ · ⚔ PvP →');
  // ---- vegetación nueva ----
  const okTile=(tx,ty,types)=>{for(let dy=0;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!types.includes(L.get(tx+dx,ty-dy)))return false}return true};
  const noSpec=(tx,ty)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(L.spec.has((ty+dy)*W+tx+dx))return false;return true};
  const near=(px,py,d)=>{for(let i=0;i<placed.length;i++){const q=placed[i];if(Math.abs(q[0]-px)<d&&Math.abs(q[1]-py)<d&&Math.hypot(q[0]-px,q[1]-py)<d)return true}return false};
  const scatter=(n,types,mk,minD,area,rej)=>{let c=0;for(let tries=0;tries<n*14&&c<n;tries++){
    const px=area[0]*TS+R()*(area[2]-area[0])*TS,py=area[1]*TS+R()*(area[3]-area[1])*TS,tx=px/TS|0,ty=py/TS|0;
    if(inOld(px,py)||!okTile(tx,ty,types)||!noSpec(tx,ty)||near(px,py,minD)||(rej&&rej(px,py,tx,ty)))continue;
    const o=mk(px,py,tx,ty);if(o){L.add(o);placed.push([px,py]);c++}}};
  const inTown=(px,py)=>{const tx=px/TS,ty=py/TS;return(tx>14&&tx<42&&ty>48&&ty<82)||(tx>143&&tx<166&&ty>55&&ty<74)};
  const tree=(px,py,tx,ty)=>({k:'tree',x:px,y:py,v:(R()*4|0),s:.9+R()*.55,hw:60,up:150,dn:10,h:L.H(tx,ty)});
  const dead=b=>(px,py)=>({k:'deadtree',x:px,y:py,s:.9+R()*.5,v:R()*3|0,burnt:b?1:undefined,hw:50,up:130,dn:10});
  const rock=d=>(px,py,tx,ty)=>({k:'rock',x:px,y:py,s:.9+R()*1.2,v:R()*3|0,dark:d?1:undefined,hw:50,up:80,dn:10,h:L.H(tx,ty)});
  scatter(230,[T.TUNDRA,T.SNOW],tree,64,[6,30,40,98],inTown);                         // Bosque Antiguo denso
  scatter(60,[T.TUNDRA,T.SNOW],tree,96,[6,4,134,130],(px,py)=>inTown(px,py)||(px/TS>70&&py/TS>96));
  scatter(26,[T.TUNDRA],tree,80,[160,72,172,84]);                                      // palmeras/árboles del oasis
  scatter(70,[T.SWAMP],(px,py)=>{const o=dead(0)(px,py);o.sw=1;return o},84,[6,98,80,130]);
  scatter(34,[T.SAND],dead(0),130,[134,60,178,96],inTown);
  scatter(38,[T.SAND,T.DIRT],dead(0),120,[76,100,136,130]);
  scatter(60,[T.GRAVEL,T.SAND],rock(0),104,[134,28,178,96],inTown);
  scatter(40,[T.ICE,T.SNOW],(px,py,tx,ty)=>{const o=rock(0)(px,py,tx,ty);o.sn=1;return o},110,[8,4,98,30]);
  scatter(36,[T.GRAVEL],rock(0),110,[98,4,160,30]);
  scatter(40,[T.ASH],dead(1),104,[134,94,178,130]);
  scatter(40,[T.ASH],rock(1),110,[134,94,178,130]);
  scatter(24,[T.SAND,T.DIRT],rock(0),130,[76,100,136,130]);
  scatter(22,[T.ICE,T.SNOW],(px,py,tx,ty)=>({k:'crystal',x:px,y:py,s:.8+R()*.8,c:['#7fd6ff','#c58bff','#7dffb0'][R()*3|0],hw:50,up:110,dn:10,h:L.H(tx,ty)}),130,[10,6,96,30]);
  // arbustos (decoración)
  scatter(60,[T.TUNDRA,T.SNOW],(px,py,tx,ty)=>({k:'bush',kind:'snow',x:px,y:py,s:.85+R()*.5,v:R()*3|0,hw:50,up:60,dn:10,h:L.H(tx,ty)}),90,[6,30,40,98],inTown);
  scatter(30,[T.SWAMP],(px,py,tx,ty)=>({k:'bush',kind:'swamp',x:px,y:py,s:.85+R()*.5,v:R()*3|0,hw:50,up:60,dn:10,h:L.H(tx,ty)}),90,[6,98,80,130]);
  scatter(24,[T.SAND,T.DIRT],(px,py,tx,ty)=>({k:'bush',kind:'dry',x:px,y:py,s:.85+R()*.5,v:R()*3|0,hw:50,up:60,dn:10,h:L.H(tx,ty)}),120,[76,100,136,130]);
  // ---- bichos de las zonas nuevas ----
  const SP=(n,x0,y0,x1,y1,lo,hi)=>L.spawns.push({n,x0:x0*TS,y0:y0*TS,x1:x1*TS,y1:y1*TS,lv:[lo,hi]});
  /* bichos por zona: el nivel sale de la etiqueta de cada zona y la cantidad, de su tamaño */
  {const ZL={'Pradera Nevada':[2,6],'Lago del Pescador':[1,4],'Bosque Helado':[8,15],'Bosque Antiguo':[10,18],'Costa Rota':[10,18],'Pantano Podrido':[15,25],'Marismas Podridas':[15,25],
    'Montaña del Vigía':[18,28],'Cordillera del Norte':[18,28],'Cordillera Este':[20,30],'Glaciar Eterno':[22,32],'Desierto Dorado':[25,35],'Tierras Quemadas':[30,40],'Cordillera Ígnea':[35,46]};
   L.zones.forEach(z=>{const lv=ZL[z.n];if(!lv)return;const A=(z.x1-z.x0)*(z.y1-z.y0);const PR=L.zones.find(q=>q.n==='Pradera Nevada'),x0=z.n==='Tierras Quemadas'?PR.x1+2:z.x0+1; /* así no invade la Pradera Nevada (zona de novatos) */
     SP(Math.max(3,Math.min(18,Math.round((A*(z.x1-x0)/(z.x1-z.x0))/(lv[1]<=6?60:95)))),x0,z.y0+1,z.x1-1,z.y1-1,lv[0],lv[1])})}
  buildLots(L);buildHall(L);buildDepots(L);buildSalas(L);buildTemplos(L);buildAnkraCity(L);buildWalls(L,Z);buildPlazas(L);buildTerrazas(L);buildAnkra(L);
  L.npcs.push({lvl:'sur',k:'human_f',n:'Ruth · Inmobiliaria',set:1,sc:1,x:28*TS,y:76.5*TS,home:[28*TS,76.5*TS]});
  L.npcs.push({lvl:'sur',k:'human_m',n:'Zaid · Inmobiliario',set:1,sc:1,x:156*TS,y:68.5*TS,home:[156*TS,68.5*TS]});
  L.amb={day:true};
  return L;
}

/* =========================================================
   MAZMORRAS (generadas por código con semilla)
   ========================================================= */
function genDungeon(id,name,w,h,seed,o){
  const L=new Level(id,name,w,h);L.under=true;L.minLv=o.minLv||0;L.wallStyle=o.style==='mine'?'cave':'dung';L.style=o.style;
  const R=mulberry(seed);L.t.fill(T.ROCK);
  const floor=o.floor,rooms=[];
  let boss=null;
  if(o.boss){boss={x:w-22,y:(h/2-6)|0,w:17,h:12,boss:1};rooms.push(boss)}
  for(let tries=0;tries<700&&rooms.length<o.n;tries++){
    const rw=6+(R()*8|0),rh=5+(R()*5|0),rx=3+(R()*(w-rw-6)|0),ry=3+(R()*(h-rh-6)|0);
    if(rooms.every(r=>rx>r.x+r.w+3||rx+rw+3<r.x||ry>r.y+r.h+3||ry+rh+3<r.y))rooms.push({x:rx,y:ry,w:rw,h:rh});
  }
  rooms.sort((a,b)=>(a.x+a.y*.35)-(b.x+b.y*.35));
  if(boss){rooms.splice(rooms.indexOf(boss),1);rooms.push(boss)}
  rooms.forEach(r=>{r.cx=r.x+(r.w>>1);r.cy=r.y+(r.h>>1);for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)L.set(x,y,floor)});
  const inRoom=(r,x,y)=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h;
  const doorCells=[];
  function connect(a,b,withDoor){
    const pts=[];const sx=Math.sign(b.cx-a.cx)||1,sy=Math.sign(b.cy-a.cy)||1;
    for(let x=a.cx;x!==b.cx+sx*(b.cx===a.cx?0:1)&&pts.length<400;x+=sx){pts.push([x,a.cy,'h']);if(b.cx===a.cx)break}
    for(let y=a.cy;y!==b.cy+sy;y+=sy){pts.push([b.cx,y,'v'])}
    pts.forEach(p=>{const x=p[0],y=p[1];if(p[2]==='h'){L.set(x,y,floor);L.set(x,y+1,floor)}else{L.set(x,y,floor);L.set(x+1,y,floor)}});
    if(withDoor){const q=pts.find(p=>!inRoom(a,p[0],p[1])&&!inRoom(b,p[0],p[1]));
      if(q){const hz=q[2]==='h';
        // la puerta debe quedar en un tramo estrecho: justo fuera del cuarto a
        const c1=[q[0],q[1]],c2=hz?[q[0],q[1]+1]:[q[0]+1,q[1]];
        const okc=c=>!inRoom(a,c[0],c[1])&&!inRoom(b,c[0],c[1]);
        if(okc(c1)&&okc(c2)){doorCells.push({c:[c1,c2],dir:hz?'ew':'ns'})}}}
  }
  for(let i=1;i<rooms.length;i++)connect(rooms[i-1],rooms[i],R()<.7);
  for(let i=2;i<rooms.length;i++)if(R()<.35)connect(rooms[i-2],rooms[i],false);
  // puertas (solo si ambos lados son piso y los lados perpendiculares son pared)
  doorCells.forEach(d=>{d.c.forEach(c=>{const sp=L.sp(c[0],c[1]);if(!sp&&L.get(c[0],c[1])===floor)L.setSpec(c[0],c[1],{k:'door',dir:d.dir})})});
  /* una puerta solo vale si al cerrarla se corta el camino; si se puede rodear por otro pasillo, se quita (sin puertas inservibles) */
  {const W0=L.w,H0=L.h,wk=(x,y)=>x>=0&&y>=0&&x<W0&&y<H0&&!SOLIDT[L.get(x,y)];
   doorCells.forEach(d=>{const cells=d.c.filter(c=>{const sp=L.sp(c[0],c[1]);return sp&&sp.k==='door'});if(!cells.length)return;
     const isC=(x,y)=>cells.some(c=>c[0]===x&&c[1]===y),nb=[];
     cells.forEach(c=>[[1,0],[-1,0],[0,1],[0,-1]].forEach(v=>{const x=c[0]+v[0],y=c[1]+v[1];if(wk(x,y)&&!isC(x,y))nb.push([x,y])}));
     if(nb.length<2)return;
     const seen=new Set([nb[0][0]+','+nb[0][1]]),q=[nb[0]];
     while(q.length){const c=q.pop();for(const v of [[1,0],[-1,0],[0,1],[0,-1]]){const x=c[0]+v[0],y=c[1]+v[1],k=x+','+y;if(seen.has(k)||!wk(x,y)||isC(x,y))continue;seen.add(k);q.push([x,y])}}
     if(nb.every(n=>seen.has(n[0]+','+n[1])))cells.forEach(c=>L.spec.delete(c[1]*W0+c[0]))})}
  // charcos / lava
  const first=rooms[0],last=rooms[rooms.length-1];
  rooms.forEach((r,i)=>{
    if(o.style==='sewer'&&i>0){for(let k=0;k<2;k++){const cx=r.x+1+R()*(r.w-2),cy=r.y+1+R()*(r.h-2);disc(L,cx,cy,1+R()*1.6,T.SWAMP,{j:1.5,seed:i*9+k,only:[floor]})}}
    if(o.style==='mine'&&!o.nolava&&i>1&&!r.boss&&R()<.7){const cx=r.x+2+R()*(r.w-4),cy=r.y+2+R()*(r.h-4);disc(L,cx,cy,1+R()*1.3,T.LAVA,{j:1,seed:i*7,only:[floor]});}
  });
  // escaleras
  const upx=first.x+2,upy=first.y-1;
  L.set(upx,upy,T.STAIRS);L.setSpec(upx,upy,{k:'stairs',dir:'up',to:o.upFrom,look:'stairs',label:'Subir'});
  L.arr[o.upFrom]={x:(upx+.5)*TS,y:(upy+1.6)*TS};
  L.arr.default=L.arr[o.upFrom];
  if(o.downTo){const dx=last.x+last.w-3,dy=last.y+last.h;
    L.set(dx,dy,T.STAIRS);L.setSpec(dx,dy,{k:'stairs',dir:'down',to:o.downTo,look:'stairs',label:'Bajar'});
    L.arr[o.downTo]={x:(dx+.5)*TS,y:(dy-.7)*TS};
    if(o.style==='mine'){}
  }
  // antorchas y luces
  const wallTorch=(tx,ty)=>{if(L.get(tx,ty)===T.ROCK&&L.get(tx,ty+1)===floor){const o2={k:'torch',x:(tx+.5)*TS,y:(ty+1)*TS,hw:40,up:120,dn:10,nb:1};L.add(o2);L.light(o2.x,o2.y-36,o.style==='mine'?190:170,o.style==='mine'?[150,200,255]:[255,170,80],.55,1)}};
  rooms.forEach((r,i)=>{for(let x=r.x+1;x<r.x+r.w-1;x+=4)wallTorch(x,r.y-1)});
  // decoración
  const scatterRoom=(r,n,mk)=>{for(let k=0;k<n;k++){const tx=r.x+1+(R()*(r.w-2)|0),ty=r.y+1+(R()*(r.h-2)|0);if(L.get(tx,ty)!==floor||L.spec.has(ty*w+tx))continue;
      const px=(tx+.2+R()*.6)*TS,py=(ty+.5+R()*.4)*TS;const ob=mk(px,py,tx,ty);if(ob)L.add(ob)}};
  rooms.forEach((r,i)=>{
    if(o.style==='mine'){scatterRoom(r,5+(R()*5|0),(px,py)=>({k:'crystal',x:px,y:py,s:.7+R()*.7,c:['#7fd6ff','#c58bff','#7dffb0','#ffd27a'][R()*4|0],hw:50,up:110,dn:10,light:1}));
      scatterRoom(r,3,(px,py)=>({k:'rock',x:px,y:py,s:.8+R()*.7,v:R()*3|0,dark:1,hw:50,up:80,dn:10}))}
    else{scatterRoom(r,3,(px,py)=>({k:'prop',t:'barrel',x:px,y:py,w:40,d:26,hw:50,up:70,dn:10}));
      scatterRoom(r,2,(px,py)=>({k:'prop',t:'crate',x:px,y:py,w:44,d:30,hw:50,up:70,dn:10}))}
  });
  // luces de cristal
  L.objs.forEach(ob=>{if(ob.k==='crystal'&&ob.light)L.light(ob.x,ob.y-24,110,ob.c==='#ffd27a'?[255,200,110]:ob.c==='#c58bff'?[190,130,255]:ob.c==='#7dffb0'?[110,255,170]:[120,200,255],.35)});
  // trampas
  const free=(tx,ty)=>L.get(tx,ty)===floor&&!L.spec.has(ty*w+tx);
  const nearStairs=(tx,ty)=>{for(const s of L.spec.values())if(s.k==='stairs'&&Math.abs(s.tx-tx)<3&&Math.abs(s.ty-ty)<3)return true;return false};
  rooms.forEach((r,i)=>{if(i===0)return;
    for(let k=0;k<(o.spikes||1);k++){if(R()<.8){const sx=r.x+2+(R()*(r.w-5)|0),sy=r.y+2+(R()*(r.h-5)|0);
      for(let dy=0;dy<2;dy++)for(let dx=0;dx<3;dx++){const tx=sx+dx,ty=sy+dy;if(free(tx,ty)&&!nearStairs(tx,ty)&&(dx+dy)%2===0)L.setSpec(tx,ty,{k:'trap',type:'spike',ph:R()*3})}}}
    for(let k=0;k<(o.fires||1);k++){const tx=r.x+1+(R()*(r.w-2)|0),ty=r.y+(R()<.5?0:r.h-1);if(free(tx,ty)&&!nearStairs(tx,ty))L.setSpec(tx,ty,{k:'trap',type:'fire',ph:R()*3.4})}
  });
  if(o.pitTo){const cand=rooms.slice(1,-1);for(let k=0;k<(o.pits||1)&&cand.length;k++){const r=cand[R()*cand.length|0];
      const tx=r.x+1+(R()*(r.w-2)|0),ty=r.y+1+(R()*(r.h-2)|0);if(free(tx,ty))L.setSpec(tx,ty,{k:'trap',type:'pit',hidden:1,to:o.pitTo,ph:0})}}
  L.rooms=rooms;
  L.spawns=rooms.slice(1).map(r=>({n:o.mobs||2,x0:(r.x+1)*TS,y0:(r.y+1)*TS,x1:(r.x+r.w-1)*TS,y1:(r.y+r.h-1)*TS,lv:o.lv||[3,8]}));
  if(o.boss){const bx=(boss.cx+.5)*TS,by=(boss.cy+.5)*TS;
    L.add({k:'prop',t:'altar',x:bx,y:by-10,w:130,d:60,hw:100,up:140,dn:10});
    L.light(bx,by-40,260,[255,60,60],.5,1);
    L.add({k:'prop',t:'chest',x:bx-200,y:by+10,w:54,d:34,hw:60,up:80,dn:10});
    L.add({k:'prop',t:'chest',x:bx+200,y:by+10,w:54,d:34,hw:60,up:80,dn:10});}
  L.zones.push({n:name,x0:0,y0:0,x1:w,y1:h,pvp:'open',lv:o.lvTxt||'Nv 5-15',ic:'⚔'});
  L.amb={under:true,col:o.style==='mine'?[34,40,70]:[26,28,46],hero:o.style==='mine'?[150,200,255]:[255,200,130]};
  L.start={x:(first.cx+.5)*TS,y:(first.cy+.5)*TS};
  return L;
}

/* =========================================================
   PISO SUPERIOR DE LA TORRE (nivel aparte, se llega por escaleras)
   ========================================================= */
function genTower2(){
  const L=new Level('torre2','Torre del Vigía · Piso 2',11,9);L.interior=true;L.wallStyle='dung';L.t.fill(T.WALL);
  for(let y=2;y<8;y++)for(let x=1;x<10;x++)L.set(x,y,T.BRICK);
  L.set(8,1,T.STAIRS);L.setSpec(8,1,{k:'stairs',dir:'down',to:'sur',look:'stairs',label:'Bajar'});
  L.arr.sur={x:8.5*TS,y:2.6*TS};L.arr.default=L.arr.sur;
  L.add({k:'prop',t:'chest',x:2.5*TS,y:3*TS,w:56,d:34,hw:70,up:80,dn:10});
  L.add({k:'prop',t:'table',x:6*TS,y:5.5*TS,w:100,d:50,col:'#6a4a30',hw:130,up:120,dn:20});
  L.setSpec(4,4,{k:'trap',type:'spike',ph:0});L.setSpec(5,4,{k:'trap',type:'spike',ph:1.5});
  L.setSpec(2,6,{k:'trap',type:'pit',hidden:1,to:'sur',ph:0,tx2:(78.5+SOX)*TS,ty2:(17.2+SOY)*TS});
  L.light(5*TS,4*TS,230,[130,170,255],.4,1);
  L.amb={interior:true,col:[110,120,150],hero:[255,220,170]};
  L.zones.push({n:'Torre del Vigía · Piso 2',x0:0,y0:0,x1:11,y1:9,pvp:'safe',lv:'Zona segura',ic:'🛡'});
  L.start={x:8.5*TS,y:2.6*TS};
  return L;
}

/* =========================================================
   ISLA ESMERALDA · primer mapa nuevo. Se llega en barco: el Capitán Ragnar (el mismo de siempre) espera en su puerto
   ========================================================= */
function genIsla(){
  const W=84,H=68,L=new Level('esm1','Isla Esmeralda',W,H);L.wallStyle='city';L.zoneLabels=1;
  const R=mulberry(9191),LAND=[T.GRASS];
  L.t.fill(T.WATER);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-42)/33,(y-30)/24),n=vnoise(x*.09,y*.09,11)*.7+vnoise(x*.22,y*.22,12)*.3;if(d+(n-.5)*.34<1)L.t[y*W+x]=T.GRASS}
  // orilla de arena
  const ring=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const t=L.t[y*W+x];if(t===T.WATER||t===T.SAND)continue;let near=false;
    for(let dy=-2;dy<=2&&!near;dy++)for(let dx=-2;dx<=2;dx++)if(L.get(x+dx,y+dy)===T.WATER){near=true;break}if(near)ring.push(y*W+x)}
  ring.forEach(i=>{L.t[i]=T.SAND});
  // pantanos con charco (lejos del camino central)
  for(let i=0;i<8;i++){const cx=12+R()*60,cy=16+R()*28;if(Math.abs(cx-42)<8)continue;disc(L,cx,cy,2+R()*2.2,T.SWAMP,{j:2,seed:700+i,only:LAND});disc(L,cx,cy,.9+R()*.8,T.WATER,{j:1,seed:720+i,only:[T.SWAMP]})}
  paint(L,25,6,59,15,T.CAVE,{seed:71,j:3,only:LAND});                                   // ruinas del norte
  // ---- puerto: muelle, barco y el Capitán Ragnar ----
  const dx=42;let sy=36;while(sy<H-12&&L.get(dx,sy)!==T.WATER)sy++;
  const road0=[[dx+.5,sy-3],[dx+.5,sy-10],[40,34],[43,24],[42,17]];
  road(L,road0,1.1,T.DIRT);
  for(let y=sy+3;y<=sy+10;y++)for(let x=dx+3;x<=dx+10;x++)L.set(x,y,T.WATER);
  for(let y=sy-2;y<=sy+9;y++)for(let x=dx-1;x<=dx+2;x++)L.set(x,y,T.WOOD);
  for(let y=sy+7;y<=sy+9;y++)for(let x=dx-2;x<=dx+3;x++)L.set(x,y,T.WOOD);
  L.add({k:'ship',x:(dx+6.6)*TS,y:(sy+8.2)*TS,hw:260,up:300,dn:50});
  L.light((dx+9)*TS,(sy+7)*TS-90,170,[255,200,110],.5);
  for(let k=0;k<3;k++)L.add({k:'prop',t:'barrel',x:(dx-1.4+k*.9)*TS,y:(sy+7.3)*TS,w:40,d:26,hw:50,up:70,dn:10});
  [[dx-1.6,sy+2],[dx+2.6,sy+2]].forEach(p=>{L.add({k:'lamp',x:p[0]*TS,y:p[1]*TS,hw:30,up:100});L.light(p[0]*TS,p[1]*TS-74,150,[255,200,110],.5)});
  L.add({k:'sign',x:(dx-2.2)*TS,y:(sy-2.8)*TS,l1:'ISLA ESMERALDA',l2:'Selva y ruinas · Nv 22+',hw:90,up:90});
  L.add({k:'prop',t:'crate',x:(dx-4)*TS,y:(sy-3.2)*TS,w:44,d:30,hw:50,up:70,dn:10});L.add({k:'prop',t:'sacks',x:(dx-3.1)*TS,y:(sy-3)*TS,w:54,d:30,hw:60,up:60,dn:10});
  L.npcs.push({lvl:'esm1',k:'dwarf_m',n:'Capitán Ragnar · Barco',set:3,sc:1.05,x:(dx+1.7)*TS,y:(sy+7.9)*TS,home:[(dx+1.7)*TS,(sy+7.9)*TS]});
  L.npcs.push({lvl:'esm1',k:'human_f',n:'Vigía Marisol',set:1,sc:1,x:(dx-3.2)*TS,y:(sy-5.4)*TS,home:[(dx-3.2)*TS,(sy-5.4)*TS],
    say:'La selva está llena de panteras, gorilas y chamanes. Al norte hay ruinas de piratas malditos: ve con cuidado. Para volver, el Capitán Ragnar te lleva (cada viaje se paga).'});
  L.arr.ferry={x:(dx+.5)*TS,y:(sy+5.6)*TS};L.arr.default=L.arr.ferry;L.start=L.arr.ferry;
  // ---- ruinas: columnas, altar y luces ----
  const col=(tx,ty)=>{if(L.get(tx,ty)===T.CAVE)L.add({k:'prop',t:'column',x:(tx+.5)*TS,y:(ty+.8)*TS,w:44,d:30,hw:50,up:150,dn:10})};
  for(let k=0;k<5;k++){col(30+k*2,9);col(30+k*2,13);col(51-k*2+(k%2),11)}
  L.add({k:'prop',t:'altar',x:42.5*TS,y:11*TS,w:130,d:60,hw:100,up:140,dn:10});L.light(42.5*TS,11*TS-40,230,[90,255,170],.5,1);
  [[34,8],[50,8],[34,14],[50,14]].forEach(p=>L.light(p[0]*TS,p[1]*TS,150,[120,255,190],.28,1));
  const fireAt=(t,x,y,r,c)=>{L.add({k:'fire',t,x,y,hw:40,up:110,dn:10});L.light(x,y-30,r||170,c||[255,160,70],.6,1)};
  if(L.get(37,10)===T.CAVE)fireAt('brazier',37.5*TS,10.8*TS,190);if(L.get(47,10)===T.CAVE)fireAt('brazier',47.5*TS,10.8*TS,190);
  fireAt('camp',(dx-2.4)*TS,(sy-3.1)*TS,200);fireAt('bonfire',(dx+4.4)*TS,(sy-2.2)*TS,240);
  // ---- vegetación ----
  const nearRoad=(px,py,d)=>{for(let i=0;i<road0.length-1;i++)if(segDist(px/TS,py/TS,road0[i],road0[i+1])<d)return true;return false};
  const placed=[],near=(px,py,d)=>placed.some(q=>Math.hypot(q[0]-px,q[1]-py)<d);
  const scatter=(n,types,mk,minD,area,rej)=>{let c=0;for(let tries=0;tries<n*16&&c<n;tries++){
    const px=area[0]*TS+R()*(area[2]-area[0])*TS,py=area[1]*TS+R()*(area[3]-area[1])*TS,tx=px/TS|0,ty=py/TS|0;let ok=true;
    for(let a=-1;a<=0&&ok;a++)for(let b=-1;b<=1;b++)if(!types.includes(L.get(tx+b,ty+a))){ok=false;break}
    if(!ok||L.spec.has(ty*W+tx)||near(px,py,minD)||nearRoad(px,py,2.2)||(rej&&rej(px,py)))continue;
    L.add(mk(px,py,tx,ty));placed.push([px,py]);c++}};
  const inPort=(px,py)=>py/TS>sy-9;
  scatter(210,[T.GRASS],(px,py,tx,ty)=>({k:'tree',jg:1,x:px,y:py,v:(R()*4|0),s:.9+R()*.55,hw:60,up:150,dn:10,h:L.H(tx,ty)}),70,[5,8,80,sy],inPort);
  scatter(40,[T.SAND],(px,py,tx,ty)=>({k:'tree',jg:1,x:px,y:py,v:2+(R()*2|0),s:.8+R()*.4,hw:60,up:150,dn:10,h:L.H(tx,ty)}),150,[5,8,80,H-6],(px,py)=>inPort(px,py)&&Math.abs(px/TS-dx)<9);
  scatter(26,[T.CAVE],(px,py,tx,ty)=>({k:'rock',moss:1,x:px,y:py,s:.9+R()*1.1,v:R()*3|0,hw:50,up:80,dn:10,h:L.H(tx,ty)}),100,[25,6,59,15]);
  scatter(14,[T.SWAMP,T.GRASS],(px,py,tx,ty)=>({k:'rock',moss:1,x:px,y:py,s:.8+R()*.9,v:R()*3|0,hw:50,up:80,dn:10,h:L.H(tx,ty)}),150,[8,18,78,sy-6]);
  // arbustos de selva (decoración)
  scatter(110,[T.GRASS],(px,py,tx,ty)=>({k:'bush',kind:'green',x:px,y:py,s:.85+R()*.5,v:R()*3|0,hw:50,up:60,dn:10,h:L.H(tx,ty)}),60,[5,8,80,sy],inPort);
  scatter(20,[T.SWAMP],(px,py,tx,ty)=>({k:'bush',kind:'swamp',x:px,y:py,s:.85+R()*.5,v:R()*3|0,hw:50,up:60,dn:10,h:L.H(tx,ty)}),90,[8,18,78,sy-6]);
  // ---- zonas (lo específico primero) ----
  const Z=(n,x0,y0,x1,y1,pvp,lv,ic)=>L.zones.push({n,x0,y0,x1,y1,pvp,lv,ic});
  Z('Puerto Esmeralda',dx-14,sy-8,dx+14,H,'safe','Zona segura','🛡');
  Z('Ruinas del Norte',22,3,62,17,'open','Nv 26-36','⚔');
  Z('Selva Esmeralda',3,3,81,H,'open','Nv 22-32','⚔');
  // ---- bichos (misma lógica que la superficie: el nivel sale de la zona) ----
  const SP=(n,x0,y0,x1,y1,lo,hi)=>L.spawns.push({n,x0:x0*TS,y0:y0*TS,x1:x1*TS,y1:y1*TS,lv:[lo,hi]});
  SP(16,9,19,76,sy-10,22,30);SP(9,26,5,58,16,26,34);
  buildWalls(L,null,[{town:'puerto',n:'Puerto Esmeralda',x0:dx-13,y0:sy-10,x1:dx+13,y1:sy+1,r:[8,8,2,2],gates:[['n',dx-1,dx+1]]}]);
  L.amb={day:true};
  return L;
}

/* =========================================================
   CONSTRUCCIÓN DEL MUNDO
   ========================================================= */
/* Continentes del mundo (cx,cy,rx,ry,bioma). Ciudades: Principal 4, Norte 1, Darama 3, islas 2. */
const CONTS=[
  {id:'main',cx:250,cy:305,rx:205,ry:165,b:'grass'},
  {id:'norte',cx:290,cy:70,rx:170,ry:62,b:'snow'},
  {id:'darama',cx:600,cy:300,rx:112,ry:190,b:'desert'},
  {id:'islaSO',cx:78,cy:462,rx:74,ry:60,b:'jungle'},
  {id:'islaSE',cx:455,cy:452,rx:64,ry:62,b:'jungle'}];CONTS.forEach(c=>{c.cx=Math.round(c.cx*MS);c.cy=Math.round(c.cy*MS);c.rx=Math.round(c.rx*MS);c.ry=Math.round(c.ry*MS)});
/* ---------- Capital: Ciudad de OnlyCrash (continente central), se construye por partes ---------- */
const CITY_GROUND={ciudad:'COBBLE',pantano:'DIRT',bosque:'DIRT',montana:'GRAVEL',palma:'SAND',brisa:'SAND'};
function buildCity(L,d){
  const G=GEOM[d.id],w=G.wall,N=G.named,CAPITAL=!!d.capital,Mg=d.clear,pz=G.plaza,mk=G.market;
  for(let y=w.y0-Mg;y<=w.y1+Mg;y++)for(let x=w.x0-Mg;x<=w.x1+Mg;x++)if(L.get(x,y)===T.WATER&&(Mg>0||capInside(G,x,y,0)))L.set(x,y,T.GRASS);
  buildLots(L,d.id,d.theme);buildSalas(L,d.id);buildTemplos(L,d.id);
  placeB(L,'banco',N.banco[0]+(GROW.banco[0]>>1),N.banco[1]+GROW.banco[1],9,9,4,{theme:d.theme,town:d.id,door2:1,npcName:d.bank});
  placeB(L,'alquimia',N.alquimia[0]+(GROW.alquimia[0]>>1),N.alquimia[1]+GROW.alquimia[1],9,7,3,{theme:d.theme,town:d.id,npcName:CAP_NPCS[d.id]&&CAP_NPCS[d.id][0]});
  placeB(L,'herreria',N.herreria[0]+(GROW.herreria[0]>>1),N.herreria[1]+GROW.herreria[1],9,8,3,{theme:d.theme,town:d.id,npcName:CAP_NPCS[d.id]&&CAP_NPCS[d.id][1]});
  placeB(L,'taberna',N.taberna[0]+(GROW.taberna[0]>>1),N.taberna[1]+GROW.taberna[1],9,9,2,{theme:d.theme,town:d.id,npcName:CAP_NPCS[d.id]&&CAP_NPCS[d.id][2]});
  /* palacio (capital) o ayuntamiento */
  {const P=N.palacio;
   if(CAPITAL){const b=buildHouse(L,P[0],P[1],P[2],P[3],{id:'palacio',n:'Palacio Real',roof:[190,150,60],roof2:[150,110,40],wall:[226,218,200],floor:T.BRICK,door:11,door2:1,chim:1,fac:{s:'B',pal:{wall:'#e2dac8',roof:'#b89a3c'}},rugs:[[10,0,2,10]]});
    L.npcs.push({lvl:'sur',k:'human_m',n:'Maestro del Gremio',set:2,sc:1,x:(P[0]+1+4.5)*TS,y:(P[1]+1+6)*TS,home:[(P[0]+1+4.5)*TS,(P[1]+1+6)*TS],inside:b});
    furnish(L,b,[{t:'altar',ix:10,iy:0,w:110,d:44},{t:'banner',ix:2,iy:0,w:40,up:130,col:'#b8332a'},{t:'banner',ix:6,iy:0,w:40,up:130,col:'#b8332a'},{t:'banner',ix:15,iy:0,w:40,up:130,col:'#b8332a'},{t:'banner',ix:19,iy:0,w:40,up:130,col:'#b8332a'},
     {t:'statue',ix:0,iy:0,w:46,d:38,col:'#d9b640'},{t:'statue',ix:21,iy:0,w:46,d:38,col:'#d9b640'},{t:'chandelier',ix:6,iy:4,w:40},{t:'chandelier',ix:16,iy:4,w:40},
     {t:'candles',ix:8,iy:0,w:30,d:24},{t:'candles',ix:13,iy:0,w:30,d:24},{t:'plant',ix:0,iy:8,w:36,d:28},{t:'plant',ix:21,iy:8,w:36,d:28},{t:'plant',ix:4,iy:8,w:36,d:28},{t:'plant',ix:17,iy:8,w:36,d:28}])}
   else{const LK=cityLook(d.id,'ayuntamiento',0)||{s:'B',wall:'#d6c8b0',roof:'#96564a',r:[150,86,70],r2:[118,64,52],shut:'#3a6a8a'};const b=buildHouse(L,P[0],P[1],P[2],P[3],{id:'ayuntamiento',n:'Ayuntamiento',lc:LK.r,roof:LK.r,roof2:LK.r2,wall:[214,200,176],floor:T.BRICK,door:6,door2:1,chim:1,fac:{s:LK.s,pal:{wall:LK.wall,roof:LK.roof,shut:LK.shut}},rugs:[[5,0,2,8]]});
    L.npcs.push({lvl:'sur',k:'human_m',n:'Maestro del Gremio',set:2,sc:1,x:(P[0]+1+6.5)*TS,y:(P[1]+1+4.2)*TS,home:[(P[0]+1+6.5)*TS,(P[1]+1+4.2)*TS],inside:b});
    furnish(L,b,[{t:'altar',ix:5,iy:0,w:100,d:44},{t:'banner',ix:2,iy:0,w:40,up:130,col:'#3a6a8a'},{t:'banner',ix:9,iy:0,w:40,up:130,col:'#3a6a8a'},{t:'chandelier',ix:6,iy:3,w:40},{t:'plant',ix:0,iy:6,w:36,d:28},{t:'plant',ix:11,iy:6,w:36,d:28}])}}
  /* puestos del mercado */
  G.stalls.forEach((q,i)=>{const cols=[[200,90,60],[70,130,90],[60,100,170],[190,150,50],[150,70,130]],c=cols[i%5];
    const b=buildHouse(L,q[0],q[1],q[2],q[3],{id:'puesto',n:'Puesto del Mercado',roof:c,roof2:c.map(v=>Math.max(0,v-40)),wall:[170,140,100],floor:T.WOOD,door:2,fac:{s:'B',pal:{wall:'#aa8c64',roof:'#c85a3c'}}});
    furnish(L,b,[{t:i%2?'sacks':'barrel',ix:0,iy:0,w:46,d:30},{t:'crate',ix:2,iy:0,w:46,d:30}])});
  /* torres de guardia en las puertas */
  if(!d.towers)G.towers.length=0;
  G.towers.forEach(q=>{const b=buildHouse(L,q[0],q[1],5,5,{id:'torre',n:'Torre de Guardia',roof:[96,100,116],roof2:[70,74,90],wall:[150,146,152],floor:T.BRICK,door:2,fac:{s:'F',pal:{wall:'#969298',roof:'#4a5a7a'}}});
    furnish(L,b,[{t:'rack',ix:0,iy:0,w:60},{t:'barrel',ix:2,iy:1,w:40,d:30}])});
  w.nowall=1;buildWalls(L,null,[w]);
  /* calles curvas */
  const road=capRoadTiles(G),blocked=(x,y)=>L.winfo.has(y*L.w+x)||L.get(x,y)===T.WALL||L.buildings.some(b=>x>=b.tx&&x<b.tx+b.w&&y>=b.ty&&y<b.ty+b.h);
  road.forEach(k=>{const y=Math.floor(k/1000),x=k%1000;if(!blocked(x,y)&&L.get(x,y)!==T.WATER)L.set(x,y,T.COBBLE)});
  /* de cada puerta a la calle más cercana */
  const door=b=>[[b.tx+b.door,b.ty+b.h]].concat(b.door2?[[b.tx+b.door+1,b.ty+b.h]]:[]);
  L.buildings.forEach(b=>{if(b.door===undefined||b.tx<w.x0||b.tx>w.x1||b.ty<w.y0||b.ty>w.y1)return;
    door(b).forEach(s0=>{const q=[[s0[0],s0[1]]],prev=new Map([[s0[1]*1000+s0[0],null]]);let end=null;
      while(q.length&&!end){const c=q.shift();if(L.get(c[0],c[1])===T.COBBLE&&!blocked(c[0],c[1])&&(c[0]!==s0[0]||c[1]!==s0[1])){end=c;break}
        [[0,1],[1,0],[-1,0],[0,-1]].forEach(dd=>{const nx=c[0]+dd[0],ny=c[1]+dd[1],k=ny*1000+nx;if(prev.has(k)||!capInside(G,nx,ny,1)||blocked(nx,ny)||L.get(nx,ny)===T.WATER)return;prev.set(k,c);q.push([nx,ny])})}
      for(let c=end;c;c=prev.get(c[1]*1000+c[0]))if(!blocked(c[0],c[1]))L.set(c[0],c[1],T.COBBLE);
      if(!end)L.set(s0[0],s0[1],T.COBBLE)})});
  /* adoquinado denso: el suelo junto a calles y fachadas se pavimenta; el verde queda solo en jardines pequeños */
  {const pv=[],isC=(x,y)=>L.get(x,y)===T.COBBLE,nearB=(x,y)=>L.buildings.some(b=>x>=b.tx-1&&x<b.tx+b.w+1&&y>=b.ty-1&&y<b.ty+b.h+2);
   for(let y=w.y0+2;y<w.y1-1;y++)for(let x=w.x0+2;x<w.x1-1;x++){if(L.get(x,y)!==T[d.base]||blocked(x,y)||!capInside(G,x,y,2))continue;
     let n=false;for(let dy=-2;dy<=2&&!n;dy++)for(let dx=-2;dx<=2;dx++)if(isC(x+dx,y+dy)){n=true;break}
     if(n||nearB(x,y))pv.push([x,y])}
   const gt=T[CITY_GROUND[d.id]||d.base];
   pv.forEach(q=>{const nb=L.buildings.some(b=>q[0]>=b.tx-1&&q[0]<b.tx+b.w+1&&q[1]>=b.ty-1&&q[1]<b.ty+b.h+1),nz=vnoise(q[0]*.23,q[1]*.23,d.seed);L.set(q[0],q[1],nb&&nz>.38?gt:(nz>.62?T.GRASS:(nz>.3?T.DIRT:(CITY_GROUND[d.id]==='SAND'?T.SAND:T.DIRT))))});
   /* sin parches de pasto sueltos: lo que queda dentro de la muralla toma el suelo propio de la ciudad */
   for(let y=w.y0;y<=w.y1;y++)for(let x=w.x0;x<=w.x1;x++)if(L.get(x,y)===T[d.base]&&gt!==T[d.base]&&!blocked(x,y)&&capInside(G,x,y,0)){const nz=vnoise(x*.2,y*.2,d.seed+5);L.set(x,y,nz>.55?T.DIRT:(nz>.4?gt:T[d.base]))}}
  /* vecinos que pasean y mercaderes frente a los puestos */
  {const G0=GEOM[d.id],R2=mulberry(d.seed+303),pts=[],ring=pz[2]+3;for(let k=0;k<8;k++){const an=k/8*Math.PI*2;pts.push([(pz[0]+.5+Math.cos(an)*ring)*TS,(pz[1]+.5+Math.sin(an)*ring)*TS])}
    pts.push([(mk[0]+.5)*TS,(mk[1]+2.5)*TS]);G0.roads.forEach(r=>r.forEach(q=>pts.push([(q[0]+.5)*TS,(q[1]+.5)*TS])));
    const ok=pts.filter(q=>{const tx=Math.floor(q[0]/TS),ty=Math.floor(q[1]/TS);return capInside(G0,tx,ty,2)});const ks=['human_m','human_f','human_m','dwarf_m','elf_f','human_f'];
    if(ok.length>4)for(let i=0;i<(d.capital?8:6);i++){const w=ok[(R2()*ok.length)|0];L.npcs.push({lvl:'sur',amb:1,k:ks[i%ks.length],n:'Vecino',set:i%2,sc:.96+R2()*.1,x:w[0],y:w[1],home:[w[0],w[1]],pts:ok})}
    G0.stalls.forEach((r,i)=>{const x=(r[0]+r[2]/2)*TS,y=(r[1]+r[3]+1.2)*TS;L.npcs.push({lvl:'sur',amb:1,k:ks[(i+2)%ks.length],n:'Mercader',set:1,sc:1,x,y,home:[x,y],pts:[[x,y]]})})}
  /* fuente en la plaza y hoguera en el mercado */
  L.add({k:'fountain',x:(pz[0]+.5)*TS,y:(pz[1]+.5)*TS,hw:140,up:150,dn:60});L.light((pz[0]+.5)*TS,(pz[1]+.5)*TS-40,190,[140,200,255],.3);
  [[-pz[2],0],[pz[2],0],[0,-pz[2]],[0,pz[2]]].forEach(o=>{const lx=(pz[0]+o[0]+.5)*TS,ly=(pz[1]+o[1]+.5)*TS;L.add({k:'lamp',x:lx,y:ly,hw:30,up:100});L.light(lx,ly-74,150,[255,200,110],.5)});
  L.add({k:'fire',t:'bonfire',x:(mk[0]+.5)*TS,y:(mk[1]+.5)*TS,hw:40,up:110,dn:10});L.light((mk[0]+.5)*TS,(mk[1]+.5)*TS-30,240,[255,170,80],.6,1);
  /* faroles a lo largo de las calles */
  {let c=0;[...road].forEach(k=>{const y=Math.floor(k/1000),x=k%1000;if(++c%17)return;const lx=(x+1.5)*TS,ly=(y+.5)*TS,gx=x+2;if(!blocked(gx,y)&&L.get(gx,y)!==T.COBBLE&&capInside(G,gx,y,3)){L.add({k:'lamp',x:lx,y:ly,hw:30,up:100});L.light(lx,ly-74,150,[255,200,110],.5)}})}
  /* árboles en hilera ordenada junto a la muralla (nada suelto ni al azar) */
  {const R=mulberry(d.seed+5),nearBld=(x,y)=>L.buildings.some(b=>x>=b.tx-2&&x<b.tx+b.w+2&&y>=b.ty-3&&y<b.ty+b.h+3);
   [w.y0+3,w.y1-3].forEach(y=>{for(let x=w.x0+7;x<w.x1-5;x+=7){if(!capInside(G,x,y,3)||blocked(x,y)||road.has(y*1000+x)||nearBld(x,y)||L.get(x,y)===T.WATER||L.get(x,y)===T.WALL)continue;
     L.add(d.jg?{k:'tree',jg:1,x:(x+.5)*TS,y:(y+.9)*TS,v:2+((x+y)&1),s:1.05,hw:60,up:150,dn:10,h:L.H(x,y)}:{k:'tree',x:(x+.5)*TS,y:(y+.9)*TS,v:(x+y)&1,s:.95+R()*.2,hw:60,up:150,dn:10,h:L.H(x,y)})}})}
  /* detalle de calle: barriles, cajas y sacos junto a cada fachada, y faroles en las esquinas */
  {const R2=mulberry(d.seed+77),KS=['barrel','crate','sacks','barrel','crate'];let n=0;
   L.buildings.forEach(b=>{if(b.door===undefined||b.tx<w.x0||b.tx>w.x1||b.ty<w.y0||b.ty>w.y1||b.id==='torre')return;
     [1,b.w-2].forEach((ox,si)=>{if(R2()<.25)return;const x=b.tx+ox,y=b.ty+b.h;if(Math.abs(x-(b.tx+b.door))<2||(b.door2&&Math.abs(x-(b.tx+b.door+1))<2))return;if(blocked(x,y)||L.get(x,y)===T.COBBLE||L.get(x,y)===T.WATER||!capInside(G,x,y,1))return;
       const t=KS[(n++)%KS.length];L.add({k:'prop',t,x:(x+.5)*TS,y:(y+.55)*TS,w:t==='sacks'?46:40,d:26,hw:50,up:70,dn:10})})})}
  /* jardineras junto a las puertas de las casas y bancas en la plaza */
  {const R3=mulberry(d.seed+91),PC=['#e0504a','#6a8af0','#f0a040','#c07af0'];
   L.buildings.forEach(b=>{if(b.id!=='casa'||b.tx<w.x0||b.tx>w.x1||b.ty<w.y0||b.ty>w.y1)return;const y=b.ty+b.h,col=PC[(b.tx+b.ty)%4];
     [b.tx+b.door-1,b.tx+b.door+(b.door2?2:1)].forEach(x=>{if(R3()<.35||x<=b.tx||x>=b.tx+b.w-1||blocked(x,y)||L.get(x,y)===T.WATER||L.get(x,y)===T.WALL||!capInside(G,x,y,1))return;L.add({k:'prop',t:'planter',x:(x+.5)*TS,y:(y+.55)*TS,w:36,d:22,col,hw:44,up:50,dn:10})})});
   [[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]].forEach(q=>{const x=Math.round(pz[0]+q[0]),y=Math.round(pz[1]+q[1]);if(!blocked(x,y)&&L.get(x,y)!==T.WATER)L.add({k:'prop',t:'bench',x:(x+.5)*TS,y:(y+.6)*TS,w:60,d:22,hw:56,up:50,dn:10})})}
  /* letreros */
  {const NM={banco:['BANCO','Depósito y mercado'],templo:['TEMPLO','Ata tu alma'],sala:['DEPOT','Tus cofres'],alquimia:['ALQUIMIA','Pociones'],herreria:['HERRERÍA','Armas y armaduras'],taberna:['TABERNA','Comida y rumores'],palacio:['PALACIO REAL','Ciudad de OnlyCrash'],ayuntamiento:['AYUNTAMIENTO',d.name]};
   L.buildings.forEach(b=>{const t=NM[b.id];if(!t||b.tx<w.x0||b.tx>w.x1||b.ty<w.y0||b.ty>w.y1)return;const sx=(b.tx+b.door-1+.5)*TS,sy=(b.ty+b.h+.9)*TS;if(!blocked(b.tx+b.door-1,b.ty+b.h))L.add({k:'sign',x:sx,y:sy,l1:t[0],l2:t[1],hw:90,up:90})});
   L.add({k:'sign',x:(mk[0]-2+.5)*TS,y:(mk[1]-2+.5)*TS,l1:'MERCADO',l2:'Puestos y ofertas',hw:90,up:90});
   [['OESTE',w.x0+1,d.cy-3],['ESTE',w.x1-2,d.cy-3],['SUR',d.cx-3,w.y1-2]].forEach(q=>L.add({k:'sign',x:(q[1]+.5)*TS,y:(q[2]+.5)*TS,l1:d.name.toUpperCase(),l2:'Puerta '+q[0],hw:90,up:90}))}
  /* gente */
  const NP=(n,k,x,y,set)=>L.npcs.push({lvl:'sur',k,n,set:set||0,sc:1,x:x*TS,y:y*TS,home:[x*TS,y*TS]});
  NP(d.realtor,'human_f',pz[0]+3,pz[1]-pz[2]-1.5,1);
  if(CAPITAL){NP('Garrus · Guardia','human_m',pz[0]+7,pz[1]+2);NP('Gruk · Guardia','orc_m',w.x0+3,d.cy+2);NP('Reina Aurelia · Palacio','human_f',N.palacio[0]+12,N.palacio[1]+2.5,1)}
  L.noSpawn=(L.noSpawn||[]).concat([[(w.x0-6)*TS,(w.x1+6)*TS,(w.y0-6)*TS,(w.y1+6)*TS]]);
}
/* ---------- Caminos entre ciudades (de puerta a puerta); sobre el agua se vuelven puentes de madera ---------- */
const INTERCITY=[
 [[285,322],[290,340],[300,350],[323,372]],            // capital -> Puerto Cieno
 [[252,290],[238,282],[222,262],[203,236]],            // capital -> Kar-Dun
 [[252,290],[238,300],[225,320],[220,360]],            // capital -> Villa Fronda
 [[220,360],[270,367],[323,372]],            // Villa Fronda -> Puerto Cieno
 [[230,107],[236,150],[248,196]],            // Escarcha -> Kar-Dun
 [[318,291],[335,288],[390,276],[440,270],[505,270]],  // capital -> istmo -> Darama
 [[505,270],[560,258],[580,231]],            // istmo -> Ankrahmun
 [[505,270],[500,310],[515,346]],            // istmo -> Khet
 [[560,387],[545,412],[534,439]]];           // Khet -> Darashia
const _INT0=INTERCITY.map(r=>r.map(q=>q.slice()));
(function(){const R=mulberry(5151);INTERCITY.length=0;_INT0.forEach(r=>{const mp=q=>{let b=null,bd=46;CITY_DEFS.forEach(d=>{const e=Math.hypot(q[0]-d.ox,q[1]-d.oy);if(e<bd){bd=e;b=d}});return b?[b.cx+(q[0]-b.ox),b.cy+(q[1]-b.oy)]:[q[0]*MS,q[1]*MS]};
  const P=r.map(mp),out=[P[0]];for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],L=Math.hypot(c[0]-a[0],c[1]-a[1]),n=Math.max(1,Math.round(L/26));for(let k=1;k<n;k++){const t=k/n,nx=-(c[1]-a[1])/L,ny=(c[0]-a[0])/L,w=(R()-.5)*16;out.push([Math.round(a[0]+(c[0]-a[0])*t+nx*w),Math.round(a[1]+(c[1]-a[1])*t+ny*w)])}out.push([Math.round(c[0]),Math.round(c[1])])}INTERCITY.push(out)})})();
function buildRoads(L){
  const cr=(p0,p1,p2,p3,t)=>[0,1].map(i=>.5*((2*p1[i])+(-p0[i]+p2[i])*t+(2*p0[i]-5*p1[i]+4*p2[i]-p3[i])*t*t+(-p0[i]+3*p1[i]-3*p2[i]+p3[i])*t*t*t));
  INTERCITY.forEach(r=>{const P=[r[0],...r,r[r.length-1]],set=new Set();
    for(let k=1;k<P.length-2;k++)for(let t=0;t<1;t+=.03){const q=cr(P[k-1],P[k],P[k+1],P[k+2],t);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(dx*dx+dy*dy<=2)set.add((Math.round(q[1])+dy)*1000+Math.round(q[0])+dx)}
    set.forEach(k=>{const y=Math.floor(k/1000),x=k%1000,t=L.get(x,y);if(t===undefined||t===T.WALL||L.winfo.has(y*L.w+x)||L.buildings.some(b=>x>=b.tx&&x<b.tx+b.w&&y>=b.ty&&y<b.ty+b.h))return;
      if(t===T.WATER)L.set(x,y,T.WOOD);else if(t!==T.COBBLE&&t!==T.WOOD)L.set(x,y,T.DIRT)})})}
/* ---------- Puertos: muelle + barco + Capitán Ragnar en las ciudades costeras (mira al mar por el lado más cercano) ---------- */
const PORT_IDS=['pantano','escarcha','ankra','darashia','palma','brisa'];
function buildPort(L,d){
  const W=L.w,H=L.h,dirs=[[0,1],[1,0],[-1,0],[0,-1]];let best=null;
  [.6,.35].forEach(TH=>{if(best)return;dirs.forEach(([ux,uy])=>{const px=uy,py=-ux,ext=ux?47:42;
    for(let i=ext;i<ext+140;i++){const x=d.cx+ux*i,y=d.cy+uy*i;if(x<4||y<4||x>=W-4||y>=H-4)break;
      if(L.get(x,y)===T.WATER){
        let ok=1,wat=0,tot=0;
        for(let a=-3;a<=10;a++)for(let b=-3;b<=10;b++){const wx=x+a*ux+b*px,wy=y+a*uy+b*py;if(wx<2||wy<2||wx>=W-2||wy>=H-2){ok=0;break}
          if(a>=3&&b>=3){tot++;if(L.get(wx,wy)===T.WATER)wat++}}
        if(ok&&wat/tot>=TH&&(!best||i<best.i))best={i,sx:x,sy:y,ux,uy,px,py};
        break}}})});
  if(!best)return false;
  const {sx,sy,ux,uy,px,py}=best,T_=(a,b)=>[sx+a*ux+b*px,sy+a*uy+b*py],pos=(u,v)=>[(sx+.5+(u-.5)*ux+(v-.5)*px)*TS,(sy+.5+(u-.5)*uy+(v-.5)*py)*TS];
  for(let a=3;a<=10;a++)for(let b=3;b<=10;b++){const q=T_(a,b);L.set(q[0],q[1],T.WATER)}
  /* camino de tierra desde la muralla hasta el muelle */
  for(let i=(ux?36:34);i<best.i-2;i++)for(let b=-1;b<=1;b++){const x=d.cx+ux*i+b*px,y=d.cy+uy*i+b*py,t=L.get(x,y);if(t!==T.WATER&&t!==T.WOOD&&t!==T.WALL)L.set(x,y,T.DIRT)}
  for(let a=-2;a<=9;a++)for(let b=-1;b<=2;b++){const q=T_(a,b);L.set(q[0],q[1],T.WOOD)}
  for(let a=7;a<=9;a++)for(let b=-2;b<=3;b++){const q=T_(a,b);L.set(q[0],q[1],T.WOOD)}
  let q=pos(8.2,6.6);L.add({k:'ship',x:q[0],y:q[1],hw:260,up:300,dn:50});
  q=pos(7,9);L.light(q[0],q[1]-90,170,[255,200,110],.5);
  for(let k=0;k<3;k++){q=pos(7.3,-1.4+k*.9);L.add({k:'prop',t:'barrel',x:q[0],y:q[1],w:40,d:26,hw:50,up:70,dn:10})}
  [-1.6,2.6].forEach(v=>{q=pos(2,v);L.add({k:'lamp',x:q[0],y:q[1],hw:30,up:100});L.light(q[0],q[1]-74,150,[255,200,110],.5)});
  q=pos(-2.5,-1.8);L.add({k:'sign',x:q[0],y:q[1],l1:'MUELLE · BARCO',l2:d.name,hw:90,up:90});
  q=pos(7.9,1.7);L.npcs.push({lvl:'sur',k:'dwarf_m',n:'Capitán Ragnar · Barco',set:3,sc:1.05,x:q[0],y:q[1],home:[q[0],q[1]]});
  q=pos(5.6,.5);(L.ports=L.ports||{})[d.id]={x:q[0],y:q[1]};
  const c=[T_(-3,-3),T_(10,10)];L.zones.unshift({n:'Muelle de '+d.name,x0:Math.min(c[0][0],c[1][0]),y0:Math.min(c[0][1],c[1][1]),x1:Math.max(c[0][0],c[1][0]),y1:Math.max(c[0][1],c[1][1]),pvp:'safe',lv:'Zona segura',ic:'⚓'});
  return true}
function emptySurface(){const L=new Level('sur','Superficie',CW,CH);L.wallStyle='city';L.noSpawn=[];
  const W=CW,H=CH,Q=v=>Math.round(v*MS);
  L.t.fill(T.WATER);
  const cid=new Int8Array(W*H).fill(-1);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){let best=-1,bv=1;
    CONTS.forEach((c,k)=>{const d=Math.hypot((x-c.cx)/c.rx,(y-c.cy)/c.ry),n=vnoise(x*.035,y*.035,21+k)*.65+vnoise(x*.09,y*.09,31+k)*.25+vnoise(x*.25,y*.25,41+k)*.1,v=d+(n-.5)*.55;if(v<bv){bv=v;best=k}});
    if(best>=0){cid[y*W+x]=best;L.t[y*W+x]=T.SAND}}
  const nearWater=(x,y,r)=>{for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const v=L.get(x+dx,y+dy);if(v===T.WATER)return true}return false};
  const isLand=(x,y)=>{const v=L.get(x,y);return v!==undefined&&v!==T.WATER};
  for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const k=cid[y*W+x];if(k<0)continue;const c=CONTS[k],i=y*W+x,coast=nearWater(x,y,3);
    const a=vnoise(x*.05,y*.05,51),b=vnoise(x*.07,y*.07,52),u=(x-c.cx)/c.rx+(vnoise(x*.03,y*.03,53)-.5)*.7,v=(y-c.cy)/c.ry+(vnoise(x*.03,y*.03,54)-.5)*.7;
    if(c.b==='grass'){ if(coast){L.t[i]=T.SAND;continue}
      if(u>.25&&v>.2&&b>.45)L.t[i]=T.SWAMP;               // pantano al sureste
      else if(v<-.35&&u<.1&&a>.4)L.t[i]=T.GRAVEL;          // montañas al noroeste
      else if(v<-.55&&a>.55)L.t[i]=T.GRAVEL;
      else if(a>.66&&b>.5)L.t[i]=T.GRAVEL;                 // colinas
      else L.t[i]=T.GRASS}
    else if(c.b==='snow'){ if(coast){L.t[i]=T.ICE;continue}L.t[i]=(a>.62&&b>.45)?T.GRAVEL:(a>.55?T.TUNDRA:(b>.72?T.ICE:T.SNOW))}
    else if(c.b==='desert'){ if(coast)continue;
      if(u<-.35&&a>.52)L.t[i]=T.DIRT;else if(v<-.45&&b>.55)L.t[i]=T.GRAVEL;else if(u>.3&&v>.25&&a>.6)L.t[i]=T.DIRT}
    else if(c.b==='jungle'){ if(coast){L.t[i]=T.SAND;continue}L.t[i]=a>.7?T.SWAMP:T.GRASS}}
  // rios: nacen en un lago y terminan en otro lago (nunca cortan el continente en dos)
  const river=(x0,y0,x1,y1,seed)=>{let x=x0,y=y0;const n=Math.hypot(x1-x0,y1-y0)|0;for(let k=0;k<n;k++){const t=k/n,bx=x0+(x1-x0)*t,by=y0+(y1-y0)*t,w=(vnoise(k*.045,seed,71)-.5)*60*Math.sin(Math.PI*t);x=bx+w*.7;y=by+w*.3;const xi=Math.round(x),yi=Math.round(y);
    for(let dx=-1;dx<=1;dx++)if(isLand(xi+dx,yi))L.t[yi*W+xi+dx]=T.WATER}};
  const lake=(x,y,r,sd,ring)=>{disc(L,x,y,r+4,ring||T.GRASS,{j:2,seed:sd,only:[T.SAND,T.DIRT,T.GRAVEL,T.GRASS,T.SWAMP,T.TUNDRA,T.SNOW]});disc(L,x,y,r,T.WATER,{j:1.5,seed:sd+30,only:[T.GRASS,T.SAND,T.DIRT,T.GRAVEL,T.SWAMP,T.TUNDRA,T.SNOW]})};
  // continente central
  [[170,250,9],[330,215,8],[120,340,7],[290,400,9],[380,330,7],[210,170,6]].forEach(([x,y,r],i)=>lake(Q(x),Q(y),Math.round(r*1.2),900+i));
  river(Q(170),Q(259),Q(290),Q(391),1);river(Q(330),Q(223),Q(380),Q(323),2);river(Q(210),Q(176),Q(330),Q(207),3);river(Q(120),Q(347),Q(170),Q(241),4);
  // Darama: oasis unidos por un rio que no llega al mar
  const D=CONTS[2],oasis=[[D.cx-30,D.cy-60,7],[D.cx+40,D.cy+70,6],[D.cx-50,D.cy+110,5]];
  oasis.forEach(([ox,oy,r],i)=>lake(ox,oy,r,800+i));
  river(oasis[0][0],oasis[0][1]+7,oasis[1][0],oasis[1][1]-6,5);
  // norte: lagos helados
  [[220,70,7],[360,85,8]].forEach(([x,y,r],i)=>lake(Q(x),Q(y),Math.round(r*1.2),950+i,T.ICE));
  // istmo (paso por tierra) entre el continente central y Darama
  for(let x=Q(430);x<=Q(505);x++){const yy=Math.round(Q(270)+Math.sin(x*.12)*4);for(let dy=-4;dy<=4;dy++){const i=(yy+dy)*W+x;if(L.t[i]===T.WATER||Math.abs(dy)>=3)L.t[i]=Math.abs(dy)>=3?T.GRAVEL:T.DIRT}}
  const M=CONTS[0];L.start={x:(CITY_DEFS[0].cx+5.5)*TS,y:(CITY_DEFS[0].cy+3.5)*TS};/* plaza libre de la capital (antes caía en la puerta de la herrería) */
  L.t[Math.round(M.cy)*W+Math.round(M.cx)]=T.GRASS;
  L.arr.default=L.start;return L}
function buildWorld(){
  const LV={};
  LV.sur=emptySurface();CITY_DEFS.forEach(d=>{const n0=LV.sur.buildings.length;buildCity(LV.sur,d);if(d.theme!=='snow')for(let i=n0;i<LV.sur.buildings.length;i++)LV.sur.buildings[i].nosn=1});buildRoads(LV.sur);/*SPAWN*/CITY_DEFS.forEach(d=>{if(PORT_IDS.includes(d.id)&&!buildPort(LV.sur,d))console.warn('sin puerto',d.id)});  /* monstruos por región: 4 manchas alrededor de cada ciudad, cada ciudad con sus propias especies (ver REGIONES) */
  {const S=LV.sur;S.spawns=S.spawns||[];S.noSpawn=S.noSpawn||[];
   const BI={ciudad:'w_ciudad',bosque:'w_bosque',pantano:'w_pantano',montana:'w_montana',escarcha:'w_escarcha',ankra:'w_ankra',khet:'w_khet',darashia:'w_darashia',palma:'w_palma',brisa:'w_brisa'};
   CITY_DEFS.forEach(d=>{S.noSpawn.push([(d.cx-49)*TS,(d.cx+49)*TS,(d.cy-44)*TS,(d.cy+44)*TS]);
     const R=REGIONES[BI[d.id]];if(!R)return;
     [[d.cx-45,d.cy-78,d.cx+45,d.cy-46],[d.cx-45,d.cy+46,d.cx+45,d.cy+78],[d.cx+52,d.cy-36,d.cx+92,d.cy+36],[d.cx-92,d.cy-36,d.cx-52,d.cy+36]].forEach(r=>{
       S.spawns.push({n:6,x0:r[0]*TS,y0:r[1]*TS,x1:r[2]*TS,y1:r[3]*TS,lv:R.lv,bi:BI[d.id]})})
     const bd='wd_'+BI[d.id].slice(2),RD=REGIONES[bd];
     if(RD)[[d.cx-50,d.cy-130,d.cx+50,d.cy-88],[d.cx-50,d.cy+88,d.cx+50,d.cy+130],[d.cx+96,d.cy-42,d.cx+145,d.cy+42],[d.cx-145,d.cy-42,d.cx-96,d.cy+42]].forEach(r=>{
       S.spawns.push({n:5,x0:r[0]*TS,y0:r[1]*TS,x1:r[2]*TS,y1:r[3]*TS,lv:RD.lv,bi:bd})})})}
[['Selvas del Suroeste',0,395,160,528,'Nv 10+'],['Selvas del Sureste',390,385,505,528,'Nv 10+'],['Glaciar del Norte',100,0,480,138,'Nv 20+'],['Desierto de Darama',482,60,720,528,'Nv 15+'],['Tierras Salvajes',0,0,720,528,'Nv 1+']].forEach(z=>LV.sur.zones.push({n:z[0],x0:Math.round(z[1]*MS),y0:Math.round(z[2]*MS),x1:Math.round(z[3]*MS),y1:Math.round(z[4]*MS),pvp:'open',lv:z[5],ic:'⚔'}));/* mundo nuevo: mapa vacio, se construye por partes (empezando por el suelo) */
  LV.torre2=genTower2();
  LV.esm1=genIsla();
  LV.hie1=genIslaHielo();LV.vol1=genIslaVolcan();LV.pir1=genArchipielago();
  LV.hid1=genDungeon('hid1','Cripta de la Ventisca · Nivel 1',72,54,3101,{style:'mine',floor:T.ICE,nolava:1,n:9,upFrom:'hie1',downTo:'hid2',spikes:1,fires:1,mobs:2,lv:[32,38],lvTxt:'Nv 34-40',minLv:30});
  LV.hid2=genDungeon('hid2','Cripta de la Ventisca · Trono de la Reina',80,56,3102,{style:'mine',floor:T.ICE,nolava:1,n:10,upFrom:'hid1',boss:1,spikes:2,fires:1,mobs:2,lv:[36,42],lvTxt:'Nv 38-44 · Jefe',minLv:30});
  LV.vod1=genDungeon('vod1','Cámaras de Obsidiana · Nivel 1',76,56,3201,{style:'crypt',floor:T.ASH,n:10,upFrom:'vol1',downTo:'vod2',spikes:2,fires:3,mobs:2,lv:[38,44],lvTxt:'Nv 40-46',minLv:36});
  LV.vod2=genDungeon('vod2','Cámaras de Obsidiana · Corazón del Volcán',84,58,3202,{style:'crypt',floor:T.ASH,n:10,upFrom:'vod1',boss:1,spikes:2,fires:3,mobs:2,lv:[42,48],lvTxt:'Nv 44-50 · Jefe',minLv:36});
  LV.pid1=genDungeon('pid1','Bodega del Naufragio · Nivel 1',72,54,3301,{style:'crypt',floor:T.WOOD,nolava:1,n:9,upFrom:'pir1',downTo:'pid2',spikes:1,fires:2,mobs:2,lv:[36,42],lvTxt:'Nv 38-44',minLv:34});
  LV.pid2=genDungeon('pid2','Bodega del Naufragio · Tesoro del Capitán',80,56,3302,{style:'crypt',floor:T.WOOD,nolava:1,n:10,upFrom:'pid1',boss:1,spikes:2,fires:2,mobs:2,lv:[40,46],lvTxt:'Nv 42-48 · Jefe',minLv:34});
  LV.clo1=genDungeon('clo1','Cloacas · Nivel 1',72,54,777,{style:'sewer',floor:T.BRICK,n:9,upFrom:'sur',downTo:'clo2',spikes:1,fires:1,pits:2,pitTo:'clo2',mobs:2,lv:[3,8],lvTxt:'Nv 5-12'});
  LV.clo2=genDungeon('clo2','Cloacas · Nivel 2 (Guarida del Carcelero)',80,56,778,{style:'sewer',floor:T.BRICK,n:10,upFrom:'clo1',boss:1,spikes:2,fires:2,mobs:2,lv:[6,12],lvTxt:'Nv 12-20 · Jefe'});
  LV.min1=genDungeon('min1','Mina de Cristal · Nivel 1',76,56,901,{style:'mine',floor:T.CAVE,n:10,upFrom:'sur',downTo:'min2',spikes:1,fires:2,mobs:2,lv:[5,10],lvTxt:'Nv 20-26'});
  LV.gru1=genDungeon('gru1','Gruta Helada · Nivel 1',70,52,1101,{style:'mine',floor:T.ICE,nolava:1,n:9,upFrom:'sur',downTo:'gru2',spikes:1,fires:1,mobs:2,lv:[12,18],lvTxt:'Nv 26-30'});
  LV.gru2=genDungeon('gru2','Gruta Helada · Corazón de Hielo',78,56,1102,{style:'mine',floor:T.ICE,nolava:1,n:10,upFrom:'gru1',boss:1,spikes:2,fires:1,mobs:2,lv:[14,20],lvTxt:'Nv 30-36 · Jefe'});
  LV.tum1=genDungeon('tum1','Tumba del Sol · Nivel 1',72,54,1201,{style:'crypt',floor:T.SAND,n:10,upFrom:'sur',downTo:'tum2',spikes:2,fires:2,pits:1,pitTo:'tum2',mobs:2,lv:[14,20],lvTxt:'Nv 28-34'});
  LV.tum2=genDungeon('tum2','Tumba del Sol · Cámara del Faraón',80,56,1202,{style:'crypt',floor:T.SAND,n:10,upFrom:'tum1',boss:1,spikes:2,fires:2,mobs:2,lv:[16,24],lvTxt:'Nv 34-40 · Jefe'});
  LV.nau1=genDungeon('nau1','Cueva de los Naufragios',64,48,1301,{style:'mine',floor:T.CAVE,nolava:1,n:8,upFrom:'sur',boss:1,spikes:1,fires:1,mobs:2,lv:[8,13],lvTxt:'Nv 12-18 · Jefe'});
  LV.cri1=genDungeon('cri1','Cripta Olvidada · Nivel 1',72,54,1401,{style:'crypt',floor:T.BRICK,n:10,upFrom:'sur',downTo:'cri2',spikes:1,fires:2,mobs:2,lv:[10,16],lvTxt:'Nv 20-26'});
  LV.cri2=genDungeon('cri2','Cripta Olvidada · Trono del Rey Lich',80,56,1402,{style:'crypt',floor:T.BRICK,n:10,upFrom:'cri1',boss:1,spikes:2,fires:2,mobs:2,lv:[12,20],lvTxt:'Nv 26-32 · Jefe'});
  LV.for1=genDungeon('for1','Forja del Abismo · Nivel 1',76,56,1501,{style:'crypt',floor:T.ASH,n:10,upFrom:'sur',downTo:'for2',spikes:2,fires:3,mobs:2,lv:[20,28],lvTxt:'Nv 36-42'});
  LV.for2=genDungeon('for2','Forja del Abismo · Corazón de Magma',86,58,1502,{style:'crypt',floor:T.ASH,n:10,upFrom:'for1',boss:1,spikes:2,fires:3,mobs:2,lv:[24,32],lvTxt:'Nv 42+ · Jefe'});
  LV.min2=genDungeon('min2','Mina de Cristal · Corazón',84,58,902,{style:'mine',floor:T.CAVE,n:10,upFrom:'min1',boss:1,spikes:2,fires:2,mobs:2,lv:[7,12],lvTxt:'Nv 26-32 · Jefe'});
  LV.nid1=genDungeon('nid1','Nido de la Reina Araña · Nivel 1',68,50,1601,{style:'mine',floor:T.CAVE,nolava:1,n:9,upFrom:'sur',downTo:'nid2',spikes:1,fires:1,mobs:2,lv:[9,15],lvTxt:'Nv 14-20'});
  LV.nid2=genDungeon('nid2','Nido de la Reina Araña · Guarida',76,54,1602,{style:'mine',floor:T.CAVE,nolava:1,n:10,upFrom:'nid1',boss:1,spikes:2,fires:1,mobs:2,lv:[12,18],lvTxt:'Nv 18-24 · Jefe'});
  LV.tem1=genDungeon('tem1','Templo Hundido · Nivel 1',76,56,1701,{style:'crypt',floor:T.SAND,n:10,upFrom:'sur',downTo:'tem2',spikes:2,fires:2,pits:1,pitTo:'tem2',mobs:2,lv:[26,32],lvTxt:'Nv 40-46'});
  LV.tem2=genDungeon('tem2','Templo Hundido · Cámara del Kraken',84,58,1702,{style:'crypt',floor:T.SAND,n:10,upFrom:'tem1',boss:1,spikes:3,fires:2,mobs:2,lv:[30,38],lvTxt:'Nv 46-52 · Jefe'});
  LV.mor1=genDungeon('mor1','Fortaleza de Morgath · Muros Exteriores',80,56,1801,{style:'crypt',floor:T.BRICK,n:10,upFrom:'sur',downTo:'mor2',spikes:3,fires:3,pits:1,pitTo:'mor2',mobs:2,lv:[34,40],lvTxt:'Nv 46-52'});
  LV.mor2=genDungeon('mor2','Fortaleza de Morgath · Calabozos',86,58,1802,{style:'crypt',floor:T.ASH,n:11,upFrom:'mor1',downTo:'mor3',spikes:3,fires:3,pits:1,pitTo:'mor3',mobs:3,lv:[38,44],lvTxt:'Nv 52-56'});
  LV.mor3=genDungeon('mor3','Fortaleza de Morgath · Sala del Trono',92,60,1803,{style:'crypt',floor:T.BRICK,n:11,upFrom:'mor2',boss:1,spikes:4,fires:4,mobs:3,lv:[40,46],lvTxt:'Nv 56-60+ · Jefe'});
  /* letreros de camino y detalles únicos de plaza por ciudad */
  {const S=LV.sur,free=(x,y)=>{const q=S.get(x,y);return q!==T.WATER&&q!==T.WALL&&q!==T.ROCK&&q!==T.VOID&&!S.winfo.has(y*S.w+x)&&!S.spec.get(y*S.w+x)&&!S.buildings.some(b=>x>=b.tx-1&&x<b.tx+b.w+1&&y>=b.ty-1&&y<b.ty+b.h+1)&&!S.objs.some(o=>Math.abs(o.x-(x+.5)*TS)<TS*.7&&Math.abs(o.y-(y+.5)*TS)<TS*.7)};
    const near=(x,y,rad)=>{for(let r=0;r<=rad;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&free(x+dx,y+dy))return[x+dx,y+dy];return null};
    const AR=['→','↘','↓','↙','←','↖','↑','↗'];
    CITY_DEFS.forEach(d=>{try{const G=GEOM[d.id],w=G.wall;
      CITY_DEFS.filter(e=>e!==d).map(e=>({e,dist:Math.hypot(e.cx-d.cx,e.cy-d.cy)})).sort((a,b)=>a.dist-b.dist).slice(0,3).forEach(o=>{
        const dx=o.e.cx-d.cx,dy=o.e.cy-d.cy,hw=(w.x1-w.x0)/2,hh=(w.y1-w.y0)/2,tt=Math.min(hw/Math.max(1e-6,Math.abs(dx)),hh/Math.max(1e-6,Math.abs(dy)))*o.dist,k=(tt+7)/o.dist,
          p=near(Math.round(d.cx+dx*k),Math.round(d.cy+dy*k),4);if(!p)return;
        const ang=Math.atan2(dy,dx),ar=AR[(Math.round(ang/(Math.PI/4))+8)%8],sea=!!(typeof PORT_IDS!=='undefined'&&PORT_IDS.includes(o.e.id)&&o.dist>300);
        S.add({k:'sign',x:(p[0]+.5)*TS,y:(p[1]+.5)*TS,l1:ar+' '+o.e.name.toUpperCase(),l2:'~'+Math.round(o.dist)+' pasos',hw:90,up:90})});
      {const t=G.named.templo;S.dummies=S.dummies||[];[[t[0]-3,t[1]+t[3]+2],[t[0]+t[2]+2,t[1]+t[3]+2]].forEach(q=>{const p=near(q[0],q[1],4);if(p)S.dummies.push({x:(p[0]+.5)*TS,y:(p[1]+.5)*TS})});S.dummies.slice(-2).forEach(q=>S.add({k:'sign',x:q.x,y:q.y+TS*.9,l1:'ENTRENAMIENTO',l2:'Prueba tu daño aquí',hw:90,up:90}))}
      const pz=G.plaza,r=pz[2]+1,put=(f)=>{[[-r,-r],[r,-r],[-r,r],[r,r]].forEach(q=>{const x=pz[0]+q[0],y=pz[1]+q[1];if(free(x,y))f(x,y)})};
      if(d.theme==='snow'||d.theme==='rock')put((x,y)=>{S.add({k:'fire',t:'brazier',x:(x+.5)*TS,y:(y+.8)*TS,hw:40,up:110,dn:10});S.light((x+.5)*TS,(y+.8)*TS-30,170,[255,170,80],.55,1)});
      else if(d.theme==='desert'||d.theme==='tropic')put((x,y)=>S.add({k:'tree',jg:1,x:(x+.5)*TS,y:(y+.9)*TS,v:2+((x+y)&1),s:1.05,hw:60,up:150,dn:10,h:S.H(x,y)}));
      else if(d.theme==='swamp'||d.theme==='forest')put((x,y)=>{S.add({k:'prop',t:'barrel',x:(x+.5)*TS,y:(y+.7)*TS,w:40,d:26,hw:50,up:70,dn:10});if(free(x+1,y))S.add({k:'prop',t:'crate',x:(x+1.5)*TS,y:(y+.7)*TS,w:44,d:30,hw:50,up:70,dn:10})});
    }catch(e){console.warn('extras',d.id,e)}})}
  /* alcantarillas bajo cada ciudad: primer lugar de caza */
  CITY_DEFS.forEach((d,k)=>{try{const G=GEOM[d.id],N=G.named,S=LV.sur,RG=REGIONES['w_'+d.id],lv=RG?[Math.max(1,RG.lv[0]),Math.max(3,RG.lv[0]+3)]:[2,6],id='sw_'+d.id;
    LV[id]=genDungeon(id,'Alcantarillas de '+d.name,56,42,5200+k,{style:'sewer',floor:T.BRICK,n:6,upFrom:'sur',spikes:0,fires:0,mobs:2,lv:lv,lvTxt:'Nv '+lv[0]+'-'+lv[1]});
    const t=N.templo,ok=(x,y)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const q=S.get(x+dx,y+dy);if(q!==T.COBBLE&&q!==T.GRASS&&q!==T.SAND&&q!==T.SNOW&&q!==T.DIRT&&q!==T.TUNDRA)return false;if(S.buildings.some(b=>x+dx>=b.tx-1&&x+dx<b.tx+b.w+1&&y+dy>=b.ty-1&&y+dy<b.ty+b.h+1))return false}return !S.spec.get(y*S.w+x)};
    let px=null;for(let r=0;r<14&&!px;r++)for(let dy=-r;dy<=r&&!px;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=t[0]-4+dx,y=t[1]+t[3]+3+dy;if(ok(x,y)){px=[x,y];break}}
    if(px){S.setSpec(px[0],px[1],{k:'stairs',dir:'down',to:id,look:'hatch',label:'Alcantarilla'});S.arr[id]={x:(px[0]+.5)*TS,y:(px[1]+1.6)*TS};LV[id].minLv=0}
  }catch(e){console.warn('sewer',d.id,e)}});

  /* ---- Cámara de los Sellos: zona SELLADA en la capital, solo se abre al terminar las Crónicas del Vacío (crn11) ---- */
  try{const d=CITY_DEFS[0],G=GEOM[d.id],N=G.named,S=LV.sur,t=N.templo;
    LV.sel1=genDungeon('sel1','Cámara de los Sellos · Nivel 1',76,56,6101,{style:'crypt',floor:T.BRICK,n:10,upFrom:'sur',downTo:'sel2',spikes:2,fires:3,mobs:2,lv:[36,42],lvTxt:'Nv 36-42',minLv:34});
    LV.sel2=genDungeon('sel2','Cámara de los Sellos · El Décimo Sello',84,58,6102,{style:'crypt',floor:T.BRICK,n:10,upFrom:'sel1',boss:1,spikes:3,fires:3,mobs:2,lv:[40,46],lvTxt:'Nv 40-46 · Jefe',minLv:34});
    const ok=(x,y)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const q=S.get(x+dx,y+dy);if(q!==T.COBBLE&&q!==T.GRASS&&q!==T.DIRT)return false;if(S.buildings.some(b=>x+dx>=b.tx-1&&x+dx<b.tx+b.w+1&&y+dy>=b.ty-1&&y+dy<b.ty+b.h+1))return false}return !S.spec.get(y*S.w+x)};
    let px=null;for(let r=0;r<16&&!px;r++)for(let dy=-r;dy<=r&&!px;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=t[0]+12+dx,y=t[1]+t[3]+3+dy;if(ok(x,y)){px=[x,y];break}}
    if(px){S.setSpec(px[0],px[1],{k:'stairs',dir:'down',to:'sel1',look:'hatch',label:'Cámara de los Sellos',req:'crn11'});S.arr.sel1={x:(px[0]+.5)*TS,y:(px[1]+1.6)*TS}}
  }catch(e){console.warn('sellos',e)}

  /* ---- Grieta del Vacío: 5 reinos x 2 pisos (Nv 50-100). La salida del jefe lleva al siguiente reino ---- */
  LV.grA1=genDungeon('grA1','Grieta · Umbral del Vacío · Piso 1',84,58,2001,{style:'crypt',floor:T.ASH,n:11,upFrom:'sur',downTo:'grA2',spikes:3,fires:3,mobs:3,lv:[50,55],lvTxt:'Nv 50-60',minLv:48});
  LV.grA2=genDungeon('grA2','Grieta · Cámara del Heraldo',90,60,2002,{style:'crypt',floor:T.ASH,n:11,upFrom:'grA1',boss:1,spikes:4,fires:4,mobs:3,lv:[54,59],lvTxt:'Nv 50-60 · Jefe',minLv:48,downTo:'grB1'});
  LV.grB1=genDungeon('grB1','Grieta · Cementerio de Gigantes · Piso 1',84,58,2011,{style:'crypt',floor:T.BRICK,n:11,upFrom:'grA2',downTo:'grB2',spikes:3,fires:3,mobs:3,lv:[60,65],lvTxt:'Nv 60-70',minLv:58});
  LV.grB2=genDungeon('grB2','Grieta · Trono del Rey de los Huesos',90,60,2012,{style:'crypt',floor:T.BRICK,n:11,upFrom:'grB1',boss:1,spikes:4,fires:4,mobs:3,lv:[64,69],lvTxt:'Nv 60-70 · Jefe',minLv:58,downTo:'grC1'});
  LV.grC1=genDungeon('grC1','Grieta · Fortaleza de Hielo Negro · Piso 1',84,58,2021,{style:'mine',floor:T.ICE,n:11,upFrom:'grB2',downTo:'grC2',spikes:3,fires:3,mobs:3,lv:[70,75],lvTxt:'Nv 70-80',minLv:68,nolava:1});
  LV.grC2=genDungeon('grC2','Grieta · Salón de la Emperatriz',90,60,2022,{style:'mine',floor:T.ICE,n:11,upFrom:'grC1',boss:1,spikes:4,fires:4,mobs:3,lv:[74,79],lvTxt:'Nv 70-80 · Jefe',minLv:68,nolava:1,downTo:'grD1'});
  LV.grD1=genDungeon('grD1','Grieta · Núcleo del Magma · Piso 1',84,58,2031,{style:'crypt',floor:T.ASH,n:11,upFrom:'grC2',downTo:'grD2',spikes:3,fires:3,mobs:3,lv:[80,85],lvTxt:'Nv 80-90',minLv:78});
  LV.grD2=genDungeon('grD2','Grieta · Corazón del Núcleo',90,60,2032,{style:'crypt',floor:T.ASH,n:11,upFrom:'grD1',boss:1,spikes:4,fires:4,mobs:3,lv:[84,89],lvTxt:'Nv 80-90 · Jefe',minLv:78,downTo:'grE1'});
  LV.grE1=genDungeon('grE1','Grieta · Trono del Titán · Piso 1',84,58,2041,{style:'crypt',floor:T.BRICK,n:11,upFrom:'grD2',downTo:'grE2',spikes:3,fires:3,mobs:3,lv:[90,95],lvTxt:'Nv 90-100',minLv:88});
  LV.grE2=genDungeon('grE2','Grieta · Cámara del Titán',90,60,2042,{style:'crypt',floor:T.BRICK,n:11,upFrom:'grE1',boss:1,spikes:4,fires:4,mobs:3,lv:[94,99],lvTxt:'Nv 90-100 · Jefe',minLv:88,downTo:'grF1'});

  /* ---- Abismo Eterno: 20 reinos x 2 pisos (Nv 100-300), continúa la Grieta. Datos en ABISMO (bestiary.js) ---- */
  ABISMO.forEach((R,i)=>{const Lt='FGHIJKLMNOPQRSTUVWXY'[i],base=100+10*i,id1='gr'+Lt+'1',id2='gr'+Lt+'2',prev=i===0?'grE2':'gr'+'FGHIJKLMNOPQRSTUVWXY'[i-1]+'2',next=i===19?null:'gr'+'FGHIJKLMNOPQRSTUVWXY'[i+1]+'1',fl=T[R[1]],ice=R[1]==='ICE';
   LV[id1]=genDungeon(id1,'Abismo · '+R[0]+' · Piso 1',84,58,3000+i*10+1,{style:R[2],floor:fl,n:11,upFrom:prev,downTo:id2,spikes:3,fires:3,mobs:3,lv:[base,base+5],lvTxt:'Nv '+base+'-'+(base+10),minLv:base-2,nolava:ice?1:0});
   LV[id2]=genDungeon(id2,'Abismo · '+R[0]+' · Guarida del jefe',90,60,3000+i*10+2,{style:R[2],floor:fl,n:11,upFrom:id1,boss:1,spikes:4,fires:4,mobs:3,lv:[base+4,base+9],lvTxt:'Nv '+base+'-'+(base+10)+' · Jefe',minLv:base-2,nolava:ice?1:0,downTo:next})});
  return LV;
}
