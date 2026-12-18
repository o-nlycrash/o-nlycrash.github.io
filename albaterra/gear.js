// ---------- equipo por rangos, pociones y tiendas regionales ----------
const MATS=[[20,'Bronce'],[35,'Hierro negro'],[50,'Acero azul'],[70,'Plata lunar'],[95,'Obsidiana'],[125,'Mithril'],[160,'Adamantita'],[200,'Orichalco'],[245,'Éter'],[295,'Solaris'],[350,'Abismo'],[410,'Eclipse'],[470,'Celestial']];
const GSL=[['w','Espada',null,'⚔️',22,.0],['a','Armadura',null,'🛡️',60,1],['h','Yelmo',null,'⛑️',16,.3],['s','Escudo',null,'🔰',28,.6],['b','Botas',null,'🥾',12,.2]];
for(const [R,mat] of MATS){const A=Math.round(8+.5*R),atkv=Math.round(10+.8*R);
 for(const [t,nm,,em,wt,f] of GSL){const v=t==='w'?atkv:Math.max(1,Math.round(A*f)),pr=t==='w'?800:t==='a'?600:t==='h'?250:t==='s'?450:250;
  const id='g'+R+t,it={n:nm+' de '+mat,t,v,p:Math.round(pr*Math.pow(R,1.1)),e:em,wt,req:R};if(t==='b'&&R>=35)it.sp=1.12+Math.min(.18,R/3000);ITEMS[id]=it;NM[it.n]=id;SELLP[it.n]=Math.round(it.p*.4)}}
// pociones de vida por rangos (se usa la mejor que no desperdicie curación)
const PTS=[[15,'Poción fuerte',200,150],[40,'Poción superior',600,500],[80,'Poción mayor',1600,1500],[150,'Poción magna',4000,4000],[250,'Poción suprema',9000,9500],[400,'Poción divina',20000,24000]];
for(const [R,nm,hv,pr] of PTS){const id='p'+R;ITEMS[id]={n:nm,t:'p',v:hv,p:pr,e:'🧪',wt:2,req:R};NM[nm]=id}
const POTS=['Poción de vida',...PTS.map(a=>a[1])];
usePot=function(){if(HP<=0||HP>=MAXHP)return;const miss=MAXHP-HP;let best=null;for(const n of POTS){if(!INV[n])continue;const v=ITEMS[NM[n]].v;if(!best||(v<=miss?v>best[1]:best[1]>miss&&v<best[1]))best=[n,v];}
 if(!best)return;const n=best[0],v=best[1];INV[n]--;if(!INV[n])delete INV[n];const h=Math.min(MAXHP-HP,v);HP+=h;fxText(P.x,P.y-1.4,'+'+h,'#5f5');saveInv();invUp()};
// nivel mínimo para equipar
const _eq=equip;equip=function(n){const id=NM[n],it=id&&ITEMS[id];if(it&&it.req&&LV<it.req){say(n+': necesitas nivel '+it.req);return}_eq(n)};
const _by=buy;buy=function(k){const it=ITEMS[k];if(it&&it.req&&LV<it.req){say(it.n+': necesitas nivel '+it.req);return}_by(k)};
// descripciones en tienda: nivel requerido
// ---------- tiendas en ciudades seguras ----------
function townLv(t){return zoneLv(t[1],t[2])}
let shopsDone=false;function addTownShops(){if(shopsDone)return;shopsDone=true;let k=0;for(let i=1;i<META.towns.length;i++){const t=META.towns[i];if(!t[4])continue;const zl=townLv(t);
  const gs=[],ps=[];for(const id in ITEMS){const it=ITEMS[id];if(!it.req||id[0]!=='g')continue;if(it.req<=zl*1.15+12&&it.req>=zl*.45-8)gs.push(id)}
  for(const id in ITEMS){const it=ITEMS[id];if(id[0]==='p'&&it.req&&it.req<=zl*1.3+15&&it.req>=zl*.3)ps.push(id)}
  ps.unshift('pot');ps.push('pan','car');
  NPCS.push({n:'Herrero de '+t[0],tipo:'arm',sp:0,ox:-5,oy:3,town:i,stock:gs.length?gs:['dag'],txt:'Forjamos para quien se atreve a cruzar las montañas. Buen acero para ti, viajero.'});
  NPCS.push({n:'Boticario de '+t[0],tipo:'mer',sp:7,ox:5,oy:4,town:i,stock:ps,txt:'Pociones, pan y carne. Lo que necesita un aventurero antes de salir al camino.'});k++}}
const _in=initNpcs;initNpcs=function(){addTownShops();const c0=META.towns[0];for(const n of NPCS){let c=n.town?META.towns[n.town]:c0;let best=null;for(let r=0;r<12&&!best;r++)for(let dy=-r;dy<=r&&!best;dy++)for(let dx=-r;dx<=r;dx++){const x=Math.floor(c[1])+n.ox+dx,y=Math.floor(c[2])+n.oy+dy;if(free(x,y)&&free(x+1,y)&&free(x-1,y)&&free(x,y+1)&&free(x,y-1)&&!NPCS.some(o=>o.x&&Math.hypot(o.x-x-.5,o.y-y-.5)<2)){best=[x+.5,y+.5];break}}
  if(best){n.x=best[0];n.y=best[1]}}};

function spf(){return 1+atk()/45}
const SPB=SPELLS.map(x=>x.mp),VSB={};for(const k in VSP)VSB[k]=VSP[k].mp;
function spScale(){const f=1+(LV-1)*.04;SPELLS.forEach((x,i)=>{if(SPB[i])x.mp=Math.round(SPB[i]*f)});for(const k in VSP)VSP[k].mp=Math.round(VSB[k]*f)}
const _rc=recalc;recalc=function(f){_rc(f);spScale()};spScale();
