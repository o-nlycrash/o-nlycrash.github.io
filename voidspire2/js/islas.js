/* =========================================================
   MAPAS NUEVOS DE BARCO: Isla de Hielo, Isla Volcánica y Archipiélago Pirata
   (usan los helpers de world.js: Level, paint, disc, road, segDist, vnoise, mulberry, T, TS)
   ========================================================= */
function islaBase(id,name,W,H){const L=new Level(id,name,W,H);L.wallStyle='city';L.zoneLabels=1;L.t.fill(T.WATER);return L}
/* anillo de orilla: todo terreno firme a 2 casillas del agua pasa a 'type' */
function islaOrilla(L,type,keep){const W=L.w,H=L.h,ring=[];
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const t=L.t[y*W+x];if(t===T.WATER||t===type||(keep&&keep.includes(t)))continue;let near=false;
    for(let dy=-2;dy<=2&&!near;dy++)for(let dx=-2;dx<=2;dx++)if(L.get(x+dx,y+dy)===T.WATER){near=true;break}if(near)ring.push(y*W+x)}
  ring.forEach(i=>{L.t[i]=type})}
/* muelle + barco + Capitán Ragnar + farolas + cartel + guía. Devuelve el centro del puerto */
function islaPuerto(L,o){
  const dx=o.dx,sy=o.sy,id=L.id;
  for(let y=sy+3;y<=sy+10;y++)for(let x=dx+3;x<=dx+10;x++)L.set(x,y,T.WATER);
  for(let y=sy-2;y<=sy+9;y++)for(let x=dx-1;x<=dx+2;x++)L.set(x,y,T.WOOD);
  for(let y=sy+7;y<=sy+9;y++)for(let x=dx-2;x<=dx+3;x++)L.set(x,y,T.WOOD);
  L.add({k:'ship',x:(dx+6.6)*TS,y:(sy+8.2)*TS,hw:260,up:300,dn:50});
  L.light((dx+9)*TS,(sy+7)*TS-90,170,[255,200,110],.5);
  for(let k=0;k<3;k++)L.add({k:'prop',t:'barrel',x:(dx-1.4+k*.9)*TS,y:(sy+7.3)*TS,w:40,d:26,hw:50,up:70,dn:10});
  [[dx-1.6,sy+2],[dx+2.6,sy+2]].forEach(p=>{L.add({k:'lamp',x:p[0]*TS,y:p[1]*TS,hw:30,up:100});L.light(p[0]*TS,p[1]*TS-74,150,[255,200,110],.5)});
  L.add({k:'sign',x:(dx-2.2)*TS,y:(sy-2.8)*TS,l1:o.s1,l2:o.s2,hw:90,up:90});
  L.add({k:'prop',t:'crate',x:(dx-4)*TS,y:(sy-3.2)*TS,w:44,d:30,hw:50,up:70,dn:10});L.add({k:'prop',t:'sacks',x:(dx-3.1)*TS,y:(sy-3)*TS,w:54,d:30,hw:60,up:60,dn:10});
  L.npcs.push({lvl:id,k:'dwarf_m',n:'Capitán Ragnar · Barco',set:3,sc:1.05,x:(dx+1.7)*TS,y:(sy+7.9)*TS,home:[(dx+1.7)*TS,(sy+7.9)*TS]});
  L.npcs.push({lvl:id,k:o.gk||'human_f',n:o.gn,set:o.gs||1,sc:1,x:(dx-3.2)*TS,y:(sy-5.4)*TS,home:[(dx-3.2)*TS,(sy-5.4)*TS],say:o.say});
  if(o.fish){const ok=(x,y)=>!SOLIDT[L.get(Math.floor(x),Math.floor(y))]&&!SOLIDT[L.get(Math.floor(x)+1,Math.floor(y))]&&!SOLIDT[L.get(Math.floor(x)-1,Math.floor(y))]&&!SOLIDT[L.get(Math.floor(x),Math.floor(y)+1)],
    c=[[dx-6.4,sy-.2],[dx-5.4,sy-4.4],[dx-6.2,sy-6.4],[dx+6.2,sy-5.2],[dx-4.6,sy-7]].find(p=>ok(p[0],p[1]))||[dx-4,sy-5];
    L.npcs.push({lvl:id,k:o.fish.k,n:o.fish.n,set:o.fish.set||1,sc:1,x:c[0]*TS,y:c[1]*TS,home:[c[0]*TS,c[1]*TS],say:o.fish.say})}
  if(o.n2)L.npcs.push({lvl:id,k:o.n2.k,n:o.n2.n,set:o.n2.set||1,sc:1,x:(dx+2.8)*TS,y:(sy-6.2)*TS,home:[(dx+2.8)*TS,(sy-6.2)*TS],say:o.n2.say});
  const fireAt=(t,x,y,r,c)=>{L.add({k:'fire',t,x,y,hw:40,up:110,dn:10});L.light(x,y-30,r||170,c||[255,160,70],.6,1)};
  fireAt('camp',(dx-2.4)*TS,(sy-3.1)*TS,200);fireAt('bonfire',(dx+4.4)*TS,(sy-2.2)*TS,240);
  L.arr.ferry={x:(dx+.5)*TS,y:(sy+5.6)*TS};L.arr.default=L.arr.ferry;L.start=L.arr.ferry;
}
/* esparcidor de decoración con semilla (igual que el de la Isla Esmeralda) */
function islaScatter(L,R,road0,pts){const W=L.w,placed=[];
  const nearRoad=(px,py,d)=>{for(let i=0;i<road0.length-1;i++)if(segDist(px/TS,py/TS,road0[i],road0[i+1])<d)return true;return !!(pts&&pts.some(p=>Math.hypot(px/TS-p[0],py/TS-p[1])<d+1))};
  const near=(px,py,d)=>placed.some(q=>Math.hypot(q[0]-px,q[1]-py)<d);
  return (n,types,mk,minD,area,rej)=>{let c=0;for(let tries=0;tries<n*16&&c<n;tries++){
    const px=area[0]*TS+R()*(area[2]-area[0])*TS,py=area[1]*TS+R()*(area[3]-area[1])*TS,tx=px/TS|0,ty=py/TS|0;let ok=true;
    for(let a=-1;a<=0&&ok;a++)for(let b=-1;b<=1;b++)if(!types.includes(L.get(tx+b,ty+a))){ok=false;break}
    if(!ok||L.spec.has(ty*W+tx)||near(px,py,minD)||nearRoad(px,py,2.2)||(rej&&rej(px,py)))continue;
    L.add(mk(px,py,tx,ty));placed.push([px,py]);c++}}}
const islaZ=L=>(n,x0,y0,x1,y1,pvp,lv,ic)=>L.zones.push({n,x0,y0,x1,y1,pvp,lv,ic});
const islaSP=L=>(n,x0,y0,x1,y1,lo,hi)=>L.spawns.push({n,x0:x0*TS,y0:y0*TS,x1:x1*TS,y1:y1*TS,lv:[lo,hi]});
function islaEntrada(L,id,x,y,label,glow){disc(L,x,y,2.3,T.BRICK,{});L.set(x,y,T.STAIRS);L.setSpec(x,y,{k:'stairs',dir:'down',to:id,look:'cave',label});L.arr[id]={x:(x+.5)*TS,y:(y+1.6)*TS};L.light((x+.5)*TS,(y+.5)*TS,130,glow,.32);return [x,y]}
function islaPuertoY(L,dx,y0){let sy=y0;while(sy<L.h-12&&L.get(dx,sy)!==T.WATER)sy++;return sy}

/* ---------------------------------------------------------
   1) ISLA DE HIELO  (Nv 30-42) · taiga nevada + glaciar con templo helado
   --------------------------------------------------------- */
function genIslaHielo(){
  const W=84,H=68,L=islaBase('hie1','Isla de Hielo',W,H),R=mulberry(4242),LAND=[T.SNOW,T.TUNDRA];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-42)/32,(y-30)/23),n=vnoise(x*.09,y*.09,31)*.7+vnoise(x*.22,y*.22,32)*.3;if(d+(n-.5)*.36<1)L.t[y*W+x]=T.SNOW}
  islaOrilla(L,T.ICE);
  for(let i=0;i<9;i++)disc(L,10+R()*64,16+R()*30,2+R()*3,T.TUNDRA,{j:2,seed:900+i,only:[T.SNOW]});
  for(let i=0;i<5;i++){const cx=10+R()*64,cy=22+R()*22;if(Math.abs(cx-42)<9)continue;disc(L,cx,cy,2+R()*2.4,T.ICE,{j:2,seed:940+i,only:LAND})}
  paint(L,23,5,61,17,T.ICE,{seed:81,j:3,only:LAND});                                  // glaciar del norte
  const dx=42,sy=islaPuertoY(L,dx,36),road0=[[dx+.5,sy-3],[dx+.5,sy-10],[40,34],[43,24],[42,17]];
  road(L,road0,1.1,T.GRAVEL);
  islaPuerto(L,{dx,sy,s1:'ISLA DE HIELO',s2:'Taiga y glaciar · Nv 30+',fish:{k:'human_f',n:'Ulla · Pescadora',set:2,say:'Pesca con paciencia.'},n2:{k:'dwarf_m',n:'Anciano Skarn',set:2,say:'La reina Isolde gobernó esta isla antes de Morgath. Él le prometió salvar a su pueblo del frío y, a cambio, le clavó un sello con un ojo en el corazón. Ahora congela todo lo que ama. Si la liberas, no la odies: dile al Vigía Dorian, en la ciudad, que el sello de aquí es solo uno de tres.'},gn:'Cazadora Ingrid',say:'Aquí el frío mata más que los lobos… y los lobos matan bastante. Al norte hay un glaciar con yetis y un templo helado donde algo antiguo todavía vigila. Abrígate y cuida tu espalda. Para volver, el Capitán Ragnar te lleva (cada viaje se paga).'});
  // templo helado: columnas, altar y luces azules
  const col=(tx,ty)=>{if(L.get(tx,ty)===T.ICE)L.add({k:'prop',t:'column',x:(tx+.5)*TS,y:(ty+.8)*TS,w:44,d:30,hw:50,up:150,dn:10})};
  for(let k=0;k<5;k++){col(31+k*2,9);col(31+k*2,13);col(51-k*2+(k%2),11)}
  L.add({k:'prop',t:'altar',x:42.5*TS,y:11*TS,w:130,d:60,hw:100,up:140,dn:10});L.light(42.5*TS,11*TS-40,240,[120,200,255],.55,1);
  [[34,8],[50,8],[34,14],[50,14]].forEach(p=>L.light(p[0]*TS,p[1]*TS,160,[150,220,255],.3,1));
  // vegetación: pinos nevados, árboles secos, rocas y arbustos de nieve
  const ent=islaEntrada(L,'hid1',47,15,'Cripta de la Ventisca',[130,200,255]);const scatter=islaScatter(L,R,road0,[ent]),inPort=(px,py)=>py/TS>sy-9;
  scatter(190,[T.SNOW,T.TUNDRA],(px,py,tx,ty)=>({k:'tree',x:px,y:py,v:(R()*4|0),s:.9+R()*.55,hw:60,up:150,dn:10,h:L.H(tx,ty)}),70,[5,6,80,sy],inPort);
  scatter(26,[T.SNOW,T.TUNDRA],(px,py)=>({k:'deadtree',x:px,y:py,s:.9+R()*.4,v:R()*3|0,hw:50,up:130,dn:10}),110,[6,18,78,sy-8],inPort);
  scatter(46,[T.SNOW,T.TUNDRA,T.ICE],(px,py,tx,ty)=>({k:'rock',sn:1,x:px,y:py,s:.9+R()*1.2,v:R()*3|0,hw:50,up:80,dn:10,h:L.H(tx,ty)}),100,[5,5,80,sy],inPort);
  scatter(90,[T.SNOW,T.TUNDRA],(px,py,tx,ty)=>({k:'bush',kind:'snow',x:px,y:py,s:.85+R()*.5,v:R()*3|0,hw:50,up:60,dn:10,h:L.H(tx,ty)}),60,[5,6,80,sy],inPort);
  const Z=islaZ(L);
  Z('Puerto Escarcha',dx-14,sy-8,dx+14,H,'safe','Zona segura','🛡');
  Z('Glaciar Cristalino',21,3,63,18,'open','Nv 34-42','⚔');
  Z('Taiga Helada',3,3,81,H,'open','Nv 30-38','⚔');
  L.wb={mob:'yeti_alfa',x:38,y:16};
  const SP=islaSP(L);SP(16,9,19,76,sy-10,30,38);SP(9,24,5,60,17,34,42);
  L.amb={day:true};return L}

/* ---------------------------------------------------------
   2) ISLA VOLCÁNICA  (Nv 36-48) · laderas de ceniza y cráter con lagos de lava
   --------------------------------------------------------- */
function genIslaVolcan(){
  const W=84,H=68,L=islaBase('vol1','Isla Volcánica',W,H),R=mulberry(5353),LAND=[T.ASH,T.GRAVEL,T.CAVE];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-42)/32,(y-30)/23),n=vnoise(x*.09,y*.09,41)*.7+vnoise(x*.22,y*.22,42)*.3;if(d+(n-.5)*.34<1)L.t[y*W+x]=T.ASH}
  islaOrilla(L,T.GRAVEL);
  for(let i=0;i<10;i++)disc(L,10+R()*64,14+R()*32,2+R()*3.2,T.GRAVEL,{j:2,seed:1000+i,only:[T.ASH]});
  paint(L,24,4,60,22,T.CAVE,{seed:91,j:3,only:LAND});                                  // suelo oscuro del cráter
  const dx=42,sy=islaPuertoY(L,dx,36),road0=[[dx+.5,sy-3],[dx+.5,sy-10],[40,34],[43,26],[42,18]];
  // lagos de lava (los dos grandes dejan libre el camino central)
  const lava=[[29,12,3.6],[55,12,3.6],[35,6.6,2.6],[49,6.6,2.6],[22,20,2.2],[62,21,2.4]];
  lava.forEach((p,i)=>{disc(L,p[0],p[1],p[2],T.LAVA,{j:2,seed:1050+i,only:LAND});L.light(p[0]*TS,p[1]*TS,p[2]*TS*1.7+70,[255,110,40],.5,1)});
  for(let i=0;i<7;i++){const cx=10+R()*64,cy=22+R()*20;if(Math.abs(cx-42)<9)continue;disc(L,cx,cy,1.2+R()*1.6,T.LAVA,{j:2,seed:1080+i,only:[T.ASH,T.GRAVEL]});L.light(cx*TS,cy*TS,150,[255,110,40],.4,1)}
  road(L,road0,1.1,T.GRAVEL);
  islaPuerto(L,{dx,sy,s1:'ISLA VOLCÁNICA',s2:'Ceniza y lava · Nv 36+',fish:{k:'dwarf_m',n:'Brasco · Pescador',set:1,say:'Pesca con cuidado.'},n2:{k:'human_f',n:'Herrera Brasa',set:3,say:'Mi abuelo forjó al Coloso para proteger el pueblo del volcán. Morgath le puso un sello con un ojo y desde entonces solo sabe quemar. Ese sello alimenta algo más allá de la grieta. Cuando lo rompas, cuéntaselo al Vigía Dorian: los tres sellos son una sola cerradura.'},gn:'Vigía Cenizo',gk:'dwarf_m',gs:2,say:'El volcán lleva despierto tres noches. Los salamandras salen a cazar de las laderas y en el cráter, junto a la forja, caminan elementales de magma. No pises la lava: no es una forma de hablar. Para volver, el Capitán Ragnar te lleva (cada viaje se paga).'});
  // forja del volcán en el cráter
  L.add({k:'prop',t:'forge',x:42.5*TS,y:13*TS,w:110,d:56,hw:90,up:130,dn:10});L.light(42.5*TS,13*TS-40,230,[255,130,50],.6,1);
  L.add({k:'prop',t:'anvil',x:40*TS,y:14.4*TS,w:50,d:30,hw:50,up:60,dn:10});L.add({k:'prop',t:'coal',x:45*TS,y:14.4*TS,w:50,d:30,hw:50,up:50,dn:10});
  const fireAt=(t,x,y,r,c)=>{L.add({k:'fire',t,x,y,hw:40,up:110,dn:10});L.light(x,y-30,r||170,c||[255,160,70],.6,1)};
  fireAt('brazier',38.5*TS,12.2*TS,190,[255,120,50]);fireAt('brazier',46.5*TS,12.2*TS,190,[255,120,50]);
  const ent=islaEntrada(L,'vod1',34,18,'Cámaras de Obsidiana',[255,120,50]);const scatter=islaScatter(L,R,road0,[ent]),inPort=(px,py)=>py/TS>sy-9;
  scatter(60,[T.ASH,T.GRAVEL],(px,py)=>({k:'deadtree',x:px,y:py,s:.9+R()*.5,v:R()*3|0,burnt:1,hw:50,up:130,dn:10}),90,[5,5,80,sy],inPort);
  scatter(70,[T.ASH,T.GRAVEL,T.CAVE],(px,py,tx,ty)=>({k:'rock',dark:1,x:px,y:py,s:1+R()*1.3,v:R()*3|0,hw:50,up:80,dn:10,h:L.H(tx,ty)}),90,[5,5,80,sy],inPort);
  scatter(40,[T.ASH,T.GRAVEL],(px,py,tx,ty)=>({k:'bush',kind:'dry',x:px,y:py,s:.85+R()*.5,v:R()*3|0,hw:50,up:60,dn:10,h:L.H(tx,ty)}),90,[5,5,80,sy],inPort);
  const Z=islaZ(L);
  Z('Puerto Ceniza',dx-14,sy-8,dx+14,H,'safe','Zona segura','🛡');
  Z('Cráter del Volcán',22,3,62,24,'open','Nv 40-48','⚔');
  Z('Laderas de Ceniza',3,3,81,H,'open','Nv 36-44','⚔');
  L.wb={mob:'titan_ceniza',x:42,y:21};
  const SP=islaSP(L);SP(16,9,25,76,sy-10,36,44);SP(10,24,4,60,23,40,48);
  L.amb={day:true};return L}

/* ---------------------------------------------------------
   3) ARCHIPIÉLAGO PIRATA  (Nv 34-46) · islotes unidos por puentes de madera
   --------------------------------------------------------- */
function genArchipielago(){
  const W=96,H=76,L=islaBase('pir1','Archipiélago Pirata',W,H),R=mulberry(6464);
  const isl=[[48,50,11],[20,40,10],[76,40,10],[48,22,13],[16,16,7],[80,16,7]];
  isl.forEach((p,i)=>{disc(L,p[0],p[1],p[2],T.SAND,{j:4,seed:1200+i});disc(L,p[0],p[1],p[2]-3,T.GRASS,{j:3,seed:1230+i,only:[T.SAND]})});
  disc(L,48,22,7,T.CAVE,{j:3,seed:1260,only:[T.GRASS,T.SAND]});                         // Isla Calavera
  // puentes de madera (solo sobre agua)
  const bridge=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*3);for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;
    for(let yy=Math.floor(y-2);yy<=y+2;yy++)for(let xx=Math.floor(x-2);xx<=x+2;xx++)if(Math.hypot(xx+.5-x,yy+.5-y)<=1.15&&L.get(xx,yy)===T.WATER)L.set(xx,yy,T.WOOD)}};
  [[[44,46],[26,43]],[[52,46],[70,43]],[[24,34],[40,27]],[[72,34],[56,27]],[[40,17],[21,16]],[[56,17],[75,16]]].forEach(s=>bridge(s[0],s[1]));
  const dx=48,sy=islaPuertoY(L,dx,50),road0=[[dx+.5,sy-3],[dx+.5,sy-8],[48,44]];
  road(L,road0,1.1,T.DIRT);
  islaPuerto(L,{dx,sy,s1:'ARCHIPIÉLAGO PIRATA',s2:'Islotes y puentes · Nv 34+',fish:{k:'human_m',n:'Rufo · Pescador',set:1,say:'Pesca y calla.'},n2:{k:'orc_m',n:'Marinero Tuerto',set:2,say:'Barbaverde era un capitán honrado hasta que Morgath le ofreció no morir nunca. Aceptó. El sello con el ojo le cierra el pecho y no lo deja descansar. Hunde el sello, hunde la maldición, y avisa al Vigía Dorian: ya van dos islas con la misma marca.'},gn:'Contramaestre Bruno',gk:'orc_m',gs:2,say:'Cuidado con los puentes: del otro lado te esperan cangrejos grandes como botes, sirenas que no cantan por gusto y piratas que ya no respiran. En la Isla Calavera, al norte, manda un capitán que no quiere irse. Para volver, el Capitán Ragnar te lleva (cada viaje se paga).'});
  // Isla Calavera: columnas, altar y luces verdosas
  const col=(tx,ty)=>{if(L.get(tx,ty)===T.CAVE)L.add({k:'prop',t:'column',x:(tx+.5)*TS,y:(ty+.8)*TS,w:44,d:30,hw:50,up:150,dn:10})};
  [[43,19],[53,19],[43,25],[53,25]].forEach(p=>col(p[0],p[1]));
  L.add({k:'prop',t:'altar',x:48.5*TS,y:21.5*TS,w:130,d:60,hw:100,up:140,dn:10});L.light(48.5*TS,21.5*TS-40,230,[90,255,190],.5,1);
  L.add({k:'prop',t:'chest',x:48.5*TS,y:26*TS,w:50,d:34,hw:50,up:60,dn:10});L.add({k:'prop',t:'goldpile',x:45.5*TS,y:26.4*TS,w:60,d:34,hw:50,up:40,dn:10});
  const fireAt=(t,x,y,r,c)=>{L.add({k:'fire',t,x,y,hw:40,up:110,dn:10});L.light(x,y-30,r||170,c||[255,160,70],.6,1)};
  fireAt('brazier',44.5*TS,22.6*TS,190,[110,255,190]);fireAt('brazier',52.5*TS,22.6*TS,190,[110,255,190]);
  // campamentos piratas en las islas laterales (barriles, cajas, hoguera)
  [[20,40],[76,40],[16,16],[80,16]].forEach((p,i)=>{fireAt('camp',p[0]*TS,p[1]*TS,190);
    L.add({k:'prop',t:'barrel',x:(p[0]-2.2)*TS,y:(p[1]+.8)*TS,w:40,d:26,hw:50,up:70,dn:10});L.add({k:'prop',t:'crate',x:(p[0]+2.4)*TS,y:(p[1]+.4)*TS,w:44,d:30,hw:50,up:70,dn:10})});
  const ent=islaEntrada(L,'pid1',55,28,'Bodega del Naufragio',[110,255,190]);const scatter=islaScatter(L,R,road0,[ent]),inPort=(px,py)=>py/TS>sy-9&&Math.abs(px/TS-dx)<14;
  scatter(70,[T.SAND],(px,py,tx,ty)=>({k:'tree',jg:1,x:px,y:py,v:2+(R()*2|0),s:.8+R()*.4,hw:60,up:150,dn:10,h:L.H(tx,ty)}),90,[4,6,92,sy],inPort);
  scatter(50,[T.GRASS],(px,py,tx,ty)=>({k:'tree',jg:1,x:px,y:py,v:2+(R()*2|0),s:.85+R()*.4,hw:60,up:150,dn:10,h:L.H(tx,ty)}),80,[4,6,92,sy],inPort);
  scatter(34,[T.SAND,T.GRASS,T.CAVE],(px,py,tx,ty)=>({k:'rock',x:px,y:py,s:.9+R()*1.1,v:R()*3|0,hw:50,up:80,dn:10,h:L.H(tx,ty)}),100,[4,6,92,sy],inPort);
  scatter(50,[T.GRASS,T.SAND],(px,py,tx,ty)=>({k:'bush',kind:'green',x:px,y:py,s:.85+R()*.5,v:R()*3|0,hw:50,up:60,dn:10,h:L.H(tx,ty)}),60,[4,6,92,sy],inPort);
  const Z=islaZ(L);
  Z('Puerto Pirata',dx-14,sy-8,dx+14,H,'safe','Zona segura','🛡');
  Z('Isla Calavera',34,8,62,36,'open','Nv 38-46','⚔');
  Z('Islotes Piratas',2,2,94,H,'open','Nv 34-42','⚔');
  L.wb={mob:'cangrejo_rey',x:46,y:30};
  const SP=islaSP(L);SP(5,10,31,30,50,34,42);SP(5,66,31,86,50,34,42);SP(3,9,9,23,23,36,42);SP(3,73,9,87,23,36,42);SP(8,36,10,60,34,38,46);
  L.amb={day:true};return L}
