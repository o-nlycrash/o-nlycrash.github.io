// ---------- Magia: hechizos aprendidos, runas con cargas, barra de atajos, regeneracion, promocion ----------
const MGK='pm_mg';
let MG={known:[],bar:null,page:0,promo:0};
try{Object.assign(MG,JSON.parse(localStorage.getItem(MGK)||'{}'))}catch(e){}
if(!MG.bar||!MG.bar[2])MG.bar=[['L0','L1','L2','L3','pot','eat'],[null,null,null,null,null,null],[null,null,null,null,null,null]];
function saveMg(){try{localStorage.setItem(MGK,JSON.stringify(MG))}catch(e){}}
const NOW=()=>performance.now();
const HASTE={t:0,f:1},WARD={t:0},MCD={};
// ----- vocaciones: nombre al promocionar y ritmo de regeneracion (segundos por punto) -----
const PRN={g:'Caballero',a:'Cazador real',m:'Hechicero',s:'Sabio'},BASEN={};
for(const k in PRN){if(VOCS[k]){BASEN[k]=VOCS[k].n}}
function applyPromo(){for(const k in PRN)if(VOCS[k])VOCS[k].n=MG.promo?PRN[k]:BASEN[k]}
applyPromo();
const MRG={g:{h:6,m:6,n:4},a:{h:8,m:4,n:4},m:{h:12,m:3,n:4},s:{h:12,m:3,n:4}};
let rgH=0,rgM=0;
function tibiaRegen(dt){if(FED<=0||HP<=0||!VOC)return;const R=MRG[VOC],f=MG.promo?.67:1;rgH+=dt;rgM+=dt*mpRegen();
 while(rgH>=R.h*f){rgH-=R.h*f;if(HP<MAXHP)HP++}
 while(rgM>=R.m*f){rgM-=R.m*f;if(MP<MAXMP)MP=Math.min(MAXMP,MP+R.n)}
 if(HP>MAXHP)HP=MAXHP;if(MP>MAXMP)MP=MAXMP}
// ----- escudo / prisa -----
const _sm=spdMul;spdMul=function(){return _sm()*(NOW()<HASTE.t?HASTE.f:1)};
takeDmg=function(d){if(NOW()<WARD.t&&d>0){const a=Math.min(MP,d);MP-=a;d-=a;if(a>0)fxText(P.x+.4,P.y-1.1,'-'+Math.round(a)+' maná','#7bf')}return d};
// ----- muros magicos -----
const WALLS=[];
const wallAt=(x,y)=>{const t=NOW();for(const w of WALLS)if(w.x===x&&w.y===y&&w.t>t)return true;return false};
const _free=free;free=function(x,y){return _free(x,y)&&!wallAt(x,y)};
const _mb=monBlocked;monBlocked=function(x,y){const r=.3;for(const [ox,oy] of [[-r,0],[r,0],[-r,.3],[r,.3]])if(wallAt(Math.floor(x+ox),Math.floor(y+oy)))return true;return _mb(x,y)};
const _dfx=drawFX;drawFX=function(camx,camy,dt){const t=NOW();for(let i=WALLS.length-1;i>=0;i--)if(WALLS[i].t<t)WALLS.splice(i,1);
 for(const w of WALLS){const x=w.x*TS-camx,y=w.y*TS-camy,left=(w.t-t)/1000,a=left<3?.4+.6*Math.abs(Math.sin(t/90)):1,p=1+Math.sin(t/260+w.x)*.5;
  g.globalAlpha=a;g.fillStyle='#4a2f8a';g.fillRect(x+2,y+4,28,26);g.fillStyle='#7a5ad0';g.fillRect(x+4,y+6,24,22);g.fillStyle='#b9a0ff';g.fillRect(x+4,y+6,24,3);g.fillRect(x+4,y+6,3,22);
  g.fillStyle='#e8dcff';g.fillRect(x+10+p*2,y+14,3,3);g.fillRect(x+19,y+20-p,3,3);g.strokeStyle='#241447';g.lineWidth=1;g.strokeRect(x+2.5,y+4.5,27,25);g.globalAlpha=1}
 _dfx(camx,camy,dt)};
// ----- utilidades de combate -----
const rnd=()=>.6+Math.random()*.4;
function mlv(){return SK.mag.l}
function mbase(k){const m=Math.max(mlv()+3,VOC==='g'?SK.mel.l/2:0);return Math.max(1,Math.round((LV*.5+m*4)*spf()*k*rnd()))}
function tgt(range){let m=TARGET&&!TARGET.dead&&Math.hypot(TARGET.x-P.x,TARGET.y-P.y)<=range?TARGET:null;if(!m){let bd=range;for(const o of MON){if(o.dead)continue;const d=Math.hypot(o.x-P.x,o.y-P.y);if(d<bd){bd=d;m=o}}}return m}
function areaHit(cx,cy,r,k,col){let n=0;PRJ.push({x0:cx,y0:cy,x1:cx,y1:cy,t:0,c:col,ring:1});for(const o of MON.slice())if(!o.dead&&Math.hypot(o.x-cx,o.y-cy)<=r){n++;dmgMon(o,mbase(k),false)}return n}
function bolt(m,col){PRJ.push({x0:P.x,y0:P.y-.6,x1:m.x,y1:m.y-.4,t:0,c:col});lunge=.18}
function healSelf(h,col){h=Math.round(h);HP=Math.min(MAXHP,HP+h);fxText(P.x,P.y-1.3,'+'+h,col||'#5f5')}
// ----- hechizos que se aprenden (nombres propios, no copiados) -----
// voc: letras de las vocaciones que pueden aprenderlo; promo: exige promocion
const MSP={
 prisa:{n:'Prisa',e:'💨',lv:14,mp:60,cd:2,pr:600,voc:'gams',d:'+30 % de velocidad durante 30 s',run(){HASTE.f=1.3;HASTE.t=NOW()+30000;fxText(P.x,P.y-1.3,'¡Prisa!','#9ff');return 1}},
 prisa2:{n:'Gran prisa',e:'⚡',lv:20,mp:100,cd:2,pr:2500,voc:'gams',promo:1,d:'+70 % de velocidad durante 21 s',run(){HASTE.f=1.7;HASTE.t=NOW()+21000;fxText(P.x,P.y-1.3,'¡Gran prisa!','#9ff');return 1}},
 escudo:{n:'Escudo mágico',e:'🔮',lv:14,mp:50,cd:3,pr:450,voc:'ms',d:'El daño gasta maná antes que vida durante 3 min',run(){WARD.t=NOW()+180000;fxText(P.x,P.y-1.3,'Escudo mágico','#7bf');return 1}},
 cura2:{n:'Curación media',e:'💗',lv:20,mp:70,cd:1,pr:1000,voc:'gams',d:'Cura bastante vida',run(){if(HP>=MAXHP)return 0;healSelf(LV*2+(mlv()+3)*8+40);return 1}},
 cura3:{n:'Curación mayor',e:'💖',lv:30,mp:160,cd:1,pr:2000,voc:'ms',d:'Cura muchísima vida',run(){if(HP>=MAXHP)return 0;healSelf(LV*3.5+(mlv()+3)*14+60);return 1}},
 golpef:{n:'Golpe de fuego',e:'🔥',lv:14,mp:35,cd:2,pr:800,voc:'ams',d:'Daño a un objetivo (alcance 5)',run(){const m=tgt(5);if(!m){say('Sin objetivo');return 0}bolt(m,'#ff7a2a');dmgMon(m,mbase(1.7),false);return 1}},
 ola:{n:'Ola de fuego',e:'🌋',lv:18,mp:45,cd:3,pr:800,voc:'ams',d:'Daño a todos a tu alrededor (radio 3)',run(){if(!MON.some(o=>!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)<=3)){say('Nadie cerca');return 0}shake=4;areaHit(P.x,P.y,3,.95,'#ff7a2a');return 1}},
 rayog:{n:'Rayo mayor',e:'🌩️',lv:23,mp:80,cd:4,pr:1800,voc:'ms',d:'Gran daño a un objetivo (alcance 6)',run(){const m=tgt(6);if(!m){say('Sin objetivo');return 0}bolt(m,'#9fd0ff');dmgMon(m,mbase(2.6),false);return 1}},
 furia:{n:'Furia',e:'💢',lv:35,mp:115,cd:4,pr:1500,voc:'g',d:'Golpea a todos los que estén pegados a ti',run(){if(!MON.some(o=>!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)<=1.8)){say('Nadie cerca');return 0}shake=6;lunge=.2;const d0=atk();PRJ.push({x0:P.x,y0:P.y,x1:P.x,y1:P.y,t:0,c:'#ff5a3c',ring:1});for(const o of MON.slice())if(!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)<=1.8)dmgMon(o,Math.max(1,Math.round((d0*1.4+LV)*rnd())),true);return 1}},
 furia2:{n:'Gran furia',e:'🔱',lv:90,mp:340,cd:6,pr:6000,voc:'g',promo:1,d:'Golpe enorme a todos los de alrededor',run(){if(!MON.some(o=>!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)<=2.2)){say('Nadie cerca');return 0}shake=8;lunge=.2;const d0=atk();PRJ.push({x0:P.x,y0:P.y,x1:P.x,y1:P.y,t:0,c:'#ff3a2a',ring:1});for(const o of MON.slice())if(!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)<=2.2)dmgMon(o,Math.max(1,Math.round((d0*3+LV*2)*rnd())),true);return 1}}
};
const VOCL={g:'Guerrero',a:'Arquero',m:'Mago',s:'Sanador'};
const vocTxt=s=>s.length>=4?'todas':[...s].map(c=>VOCL[c]).join('/');
function canLearn(id){const s=MSP[id];return s&&VOC&&s.voc.includes(VOC)&&(!s.promo||MG.promo)}
function learnSp(id){const s=MSP[id];if(!s||MG.known.includes(id))return;if(!canLearn(id)){say('Tu vocación no puede aprender '+s.n+(s.promo&&!MG.promo?' sin Promoción':''));return}if(LV<s.lv){say(s.n+': nivel '+s.lv);return}if(GOLD<s.pr){say('Te faltan monedas');return}GOLD-=s.pr;MG.known.push(id);const f=MG.bar.flat();const free_=[];for(let p=0;p<3;p++)for(let i=0;i<6;i++)if(!MG.bar[p][i])free_.push([p,i]);if(free_.length)MG.bar[free_[0][0]][free_[0][1]]='S:'+id;say('Aprendiste '+s.n);saveMg();saveInv();renderShop();invUp()}
function mcast(id){const s=MSP[id];if(!s||HP<=0||!VOC)return;if(LV<s.lv){say(s.n+': nivel '+s.lv);return}if((MCD[id]||0)>NOW())return;if(MP<s.mp){say('Sin maná');return}
 if(!s.run())return;MP-=s.mp;MCD[id]=NOW()+s.cd*1000;calm=0;castT=.45;addTry('mag',s.mp*.6);saveInv()}
// ----- runas: INV[nombre] = cargas; cada uso gasta una -----
const RUNES={
 'Runa Bola de Fuego':{e:'🔥',lv:27,ml:4,p:30,d:'Fuego en área (radio 1,6) sobre el objetivo',run(m){return areaHit(m.x,m.y,1.6,1.5,'#ff8a3c')},tg:1},
 'Runa Gran Bola de Fuego':{e:'☄️',lv:30,ml:4,p:64,d:'Fuego en área grande (radio 2,6)',run(m){return areaHit(m.x,m.y,2.6,1.6,'#ff6a2c')},tg:1},
 'Runa Explosiva':{e:'💣',lv:31,ml:6,p:31,d:'Explosión (radio 2)',run(m){return areaHit(m.x,m.y,2,1.2,'#ffc83c')},tg:1},
 'Runa Muerte Súbita':{e:'💀',lv:45,ml:15,p:162,d:'Daño enorme a un objetivo',run(m){bolt(m,'#b04aff');dmgMon(m,mbase(4),true);return 1},tg:1},
 'Runa Curación Máxima':{e:'💖',lv:24,ml:4,p:175,d:'Cura mucha vida',run(){if(HP>=MAXHP)return 0;healSelf(LV*3+(mlv()+3)*12+60,'#ff8fd0');return 1}},
 'Runa Muro Mágico':{e:'🧱',lv:32,ml:9,p:116,d:'Levanta un muro que bloquea el paso 20 s',run(){return putWall()}}
};
for(const k in RUNES)DMAP[k]=RUNES[k].e;
const _wOm=wOf;wOf=function(n){return RUNES[n]?.3:_wOm(n)};
function putWall(){const D=[[0,-1],[1,0],[0,1],[-1,0]][P.dir||0];const px=Math.floor(P.x),py=Math.floor(P.y);
 for(const n of [2,1]){const x=px+D[0]*n,y=py+D[1]*n;if(!free(x,y)||HB&&HB[y*WS+x])continue;if(MON.some(o=>!o.dead&&Math.floor(o.x)===x&&Math.floor(o.y)===y))continue;WALLS.push({x,y,t:NOW()+20000});return 1}
 say('No hay sitio para el muro');return 0}
function rcast(name){const r=RUNES[name];if(!r||HP<=0||!VOC)return;if(!INV[name]){say('No te quedan cargas de '+name);return}if(LV<r.lv){say(name+': nivel '+r.lv);return}if(mlv()<r.ml){say(name+': nivel de magia '+r.ml);return}if((MCD.rune||0)>NOW())return;
 let m=null;if(r.tg){m=tgt(6);if(!m){say('Sin objetivo');return}}if(!r.run(m))return;INV[name]--;if(!INV[name]){delete INV[name]}MCD.rune=NOW()+1000;calm=0;castT=.45;addTry('mag',8);saveInv();invUp()}
function buyRune(name,n){const r=RUNES[name];if(!r)return;const c=r.p*n;if(GOLD<c){say('Te faltan monedas');return}GOLD-=c;INV[name]=(INV[name]||0)+n;say('Compraste '+n+' × '+name);saveInv();renderShop();invUp()}
// ----- barra de atajos -----
function slotInfo(id){const t=NOW();
 if(!id)return null;
 if(id[0]==='L'){const i=+id[1],sp=i===3?vsp():SPELLS[i];if(!sp||!sp.e)return null;return{e:sp.e,n:sp.n,lock:LV<sp.lv?'Nv'+sp.lv:'',no:LV<sp.lv||MP<sp.mp,cd:SCD[i]>0?Math.min(1,SCD[i]/sp.cd):0}}
 if(id==='pot'){const n=POTS.reduce((a,k)=>a+(INV[k]||0),0);return{e:'🧪',n:'Poción',lock:'',no:!n,cd:0,c:n}}
 if(id==='eat'){const n=(INV['Pan']||0)+(INV['Carne']||0);return{e:'🍖',n:'Comida',lock:'',no:!n,cd:0,c:n}}
 if(id[0]==='S'){const s=MSP[id.slice(2)];if(!s)return null;const cd=Math.max(0,((MCD[id.slice(2)]||0)-t)/(s.cd*1000));return{e:s.e,n:s.n,lock:LV<s.lv?'Nv'+s.lv:'',no:LV<s.lv||MP<s.mp,cd}}
 if(id[0]==='R'){const k=id.slice(2),r=RUNES[k];if(!r)return null;const cd=Math.max(0,((MCD.rune||0)-t)/1000);return{e:r.e,n:k,lock:'',no:!INV[k]||LV<r.lv||mlv()<r.ml,cd,c:INV[k]||0}}
 return null}
function useSlot(i){const id=MG.bar[MG.page][i];if(!id)return;if(id[0]==='L')castSpell(+id[1]);else if(id==='pot')usePot();else if(id==='eat')eat();else if(id[0]==='S')mcast(id.slice(2));else if(id[0]==='R')rcast(id.slice(2))}
function pageTo(p){MG.page=((p%3)+3)%3;saveMg();barUpd()}
(function(){const A=$('uAct');for(let i=0;i<6;i++){const b=$('a'+i);b.onclick=()=>useSlot(i)}
 const pg=document.createElement('button');pg.id='aPg';pg.textContent='⇄ 1/3';pg.style.cssText='position:absolute;top:-24px;right:0;height:20px;padding:0 7px;border-radius:10px;background:#0b0e14e6;border:1px solid #fff4;color:#fff;font:bold 10px monospace;z-index:6';pg.onclick=()=>pageTo(MG.page+1);if(getComputedStyle(A).position==='static')A.style.position='absolute';A.appendChild(pg);
 const bf=document.createElement('div');bf.id='aBuff';bf.style.cssText='position:absolute;top:-24px;left:0;height:20px;font:bold 10px monospace;color:#9ff;text-shadow:0 0 3px #000;white-space:nowrap;line-height:20px;pointer-events:none';A.appendChild(bf)})();
addEventListener('keydown',e=>{if(e.repeat&&e.key==='Tab')return;if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='Tab'){e.preventDefault();pageTo(MG.page+1);return}if(e.key>='1'&&e.key<='6'){useSlot(+e.key-1)}});
function barUpd(){const bar=MG.bar[MG.page];for(let i=0;i<6;i++){const id=bar[i],inf=slotInfo(id),b=$('a'+i);if(!b)continue;const em=$('ai'+i),lk=$('al'+i),cd=$('ac'+i),sm=b.querySelector('small');
  if(!inf){em.textContent='';lk.textContent='';cd.style.height='0';sm.textContent=isPC()?''+(i+1):'';b.classList.add('no');b.title='Casilla vacía';continue}
  em.textContent=inf.e;lk.textContent=inf.lock;b.classList.toggle('no',!!inf.no);cd.style.height=(inf.cd>0?Math.min(100,inf.cd*100):0)+'%';sm.textContent=(isPC()?(i+1)+' ':'')+(inf.c?inf.c:'');b.title=inf.n}
 const pg=$('aPg');if(pg)pg.textContent='⇄ '+(MG.page+1)+'/3';
 const t=NOW(),bf=$('aBuff');if(bf){let s='';if(t<HASTE.t)s+='💨'+Math.ceil((HASTE.t-t)/1000)+'s ';if(t<WARD.t)s+='🔮'+Math.ceil((WARD.t-t)/1000)+'s';bf.textContent=s}}
const _hud=hud;hud=function(){_hud();barUpd()};
// ----- pestana Magia: asignar casillas -----
let MGSEL=null;
function mgSel(id){MGSEL=MGSEL===id?null:id;winRender()}
function mgPut(p,i){if(MGSEL){for(let a=0;a<3;a++)for(let b=0;b<6;b++)if(MG.bar[a][b]===MGSEL&&MGSEL!=='pot'&&MGSEL!=='eat')MG.bar[a][b]=null;MG.bar[p][i]=MGSEL;MGSEL=null}else MG.bar[p][i]=null;saveMg();winRender();barUpd()}
function mgList(){const L=[];for(let i=0;i<4;i++){const sp=i===3?vsp():SPELLS[i];if(sp&&sp.e)L.push(['L'+i,sp.e,sp.n,'Nv '+sp.lv+' · '+sp.mp+' maná'])}
 for(const id of MG.known){const s=MSP[id];if(s)L.push(['S:'+id,s.e,s.n,'Nv '+s.lv+' · '+s.mp+' maná · '+s.d])}
 for(const k in RUNES)if(INV[k]){const r=RUNES[k];L.push(['R:'+k,r.e,k,INV[k]+' cargas · Nv '+r.lv+' · magia '+r.ml+' · '+r.d])}
 L.push(['pot','🧪','Poción de vida','Cura 50 de vida']);L.push(['eat','🍖','Comida','Come pan o carne']);return L}
function rMg(){const L=mgList();let h='<div style="opacity:.75;font-size:11px">1) Toca un hechizo, runa o consumible. 2) Toca la casilla donde quieres ponerlo. Tocar una casilla sin nada elegido la vacía.</div><h5>Disponibles</h5><div class="grid" style="grid-template-columns:repeat(4,1fr)">';
 for(const [id,e] of L)h+=`<div class="cell${MGSEL===id?' on':''}" onclick="mgSel('${id.replace(/'/g,"\\'")}')">${e}</div>`;h+='</div>';
 const s=L.find(x=>x[0]===MGSEL);h+=`<div class="det">${s?`<b>${s[1]} ${s[2]}</b><div style="opacity:.8">${s[3]}</div>`:'<span style="opacity:.6">Elige algo de arriba para verlo y colocarlo.</span>'}</div>`;
 for(let p=0;p<3;p++){h+=`<h5>Página ${p+1}${MG.page===p?' (activa)':''}</h5><div class="grid" style="grid-template-columns:repeat(6,1fr)">`;for(let i=0;i<6;i++){const inf=slotInfo(MG.bar[p][i]);h+=`<div class="cell${inf?'':' empty'}" onclick="mgPut(${p},${i})">${inf?inf.e:''}<small>${i+1}</small></div>`}h+='</div>'}
 h+=`<div style="margin-top:8px"><button class="btn" onclick="pageTo(MG.page+1);winRender()">Cambiar de página activa</button></div>`;
 return h}
// ----- tienda del mago: hechizos, runas y promocion -----
const PROMO_COST=20000,PROMO_LV=20;
function promote(){if(MG.promo||LV<PROMO_LV||GOLD<PROMO_COST)return;GOLD-=PROMO_COST;MG.promo=1;applyPromo();say('¡Promoción! Ahora eres '+VOCS[VOC].n);saveMg();saveInv();renderShop();invUp()}
const _rsm=renderShop;renderShop=function(){_rsm();if(!SHOP||SHOP.tipo!=='mag'||SHT!=='t')return;const el=$('shopb');let h='<div style="margin-top:10px;font-weight:bold">Hechizos</div>';
 for(const id in MSP){const s=MSP[id];if(!s.voc.includes(VOC||'g'))continue;const kn=MG.known.includes(id),bad=LV<s.lv||(s.promo&&!MG.promo);
  h+=`<div class="row"><span>${s.e} ${s.n}<small> Nv ${s.lv} · ${s.mp} maná · ${s.d}${s.promo?' · requiere Promoción':''}</small></span><button ${kn||bad||GOLD<s.pr?'disabled':''} onclick="learnSp('${id}')">${kn?'✔':s.pr+' 🪙'}</button></div>`}
 h+='<div style="margin-top:10px;font-weight:bold">Runas (cada uso gasta una carga)</div>';
 for(const k in RUNES){const r=RUNES[k],bad=LV<r.lv||mlv()<r.ml;h+=`<div class="row"><span>${r.e} ${k}<small> Nv ${r.lv} · magia ${r.ml} · ${r.d} · tienes ${INV[k]||0}</small></span><span><button ${GOLD<r.p?'disabled':''} onclick="buyRune('${k}',1)">1 · ${r.p}🪙</button> <button ${GOLD<r.p*5?'disabled':''} onclick="buyRune('${k}',5)">5</button></span></div>${bad?'<div style="opacity:.6;font-size:10px">Aún no puedes usarla (nivel '+r.lv+', magia '+r.ml+')</div>':''}`}
 h+='<div style="margin-top:10px;font-weight:bold">Promoción</div>';
 h+=MG.promo?'<div style="color:#9f9">Ya estás promocionado ✔ (regeneras más rápido y puedes aprender hechizos mayores)</div>':`<div class="row"><span>Regeneración más rápida y hechizos mayores<small> Nivel ${PROMO_LV} · una sola vez</small></span><button ${LV<PROMO_LV||GOLD<PROMO_COST?'disabled':''} onclick="promote()">${PROMO_COST} 🪙</button></div>`;
 el.innerHTML+=h};
// ----- un mago en cada pueblo seguro -----
let magDone=false;function addMages(){if(magDone)return;magDone=true;const nm=['Ilario','Selene','Bruno','Calíope','Teo','Nerea','Osian','Lumi','Arvel','Zaira','Dante','Iris','Kael','Mara','Evo','Noa','Rúa','Sael','Tuli'];let k=0;
 for(let i=1;i<META.towns.length;i++){const t=META.towns[i];if(!t[4])continue;NPCS.push({n:'Mago '+nm[k++%nm.length]+' · '+t[0],tipo:'mag',sp:3,ox:-7,oy:-3,town:i,stock:[],txt:'Aquí se enseñan los hechizos y se venden runas. Cada carga se gasta al usarla, así que lleva las que necesites.'})}}
const _inm=initNpcs;initNpcs=function(){addMages();_inm()};
// ---------- Estamina: baja al matar, regenera fuera de linea ----------
const STMAX=2520; // 42 h en minutos
if(typeof MG.stam!=='number')MG.stam=STMAX;
if(!MG.kills)MG.kills=0;
MG.lastKill=0;
function stamMul(){const s=MG.stam;return s<=0?0:s<=840?.5:s>2340?1.5:1}
function stamKill(){const t=NOW(),gap=MG.lastKill?(t-MG.lastKill)/60000:0;MG.lastKill=t;const drain=Math.min(5,Math.max(2,gap));const was=MG.stam;MG.stam=Math.max(0,MG.stam-drain);MG.kills++;
 if(MG.train){MG.train=null}
 if(was>840&&MG.stam<=840)say('Estamina baja: ganas la mitad de experiencia. Descansa fuera de línea para recuperarla.');
 if(was>0&&MG.stam<=0)say('Estamina agotada: no ganas experiencia hasta que descanses.');saveMg()}
const stamTxt=()=>{const m=Math.floor(MG.stam),h=Math.floor(m/60);return h+':'+String(m%60).padStart(2,'0')+' h'};
// ----- fuera de linea: descanso de estamina y entrenamiento en estatuas -----
if(typeof MG.pool!=='number')MG.pool=43200;
const dayKey=()=>new Date().toISOString().slice(0,10);
function applyOffline(){const now=Date.now(),seen=MG.seen||now,off=Math.max(0,(now-seen)/1000);MG.seen=now;
 if(MG.poolDay!==dayKey()){MG.poolDay=dayKey();MG.pool=43200}
 if(off>=600){const g=Math.min(STMAX-MG.stam,off/60/3);if(g>=1){MG.stam+=g;say('Descansaste y recuperaste '+Math.floor(g/60)+' h '+Math.floor(g%60)+' min de estamina')}}
 if(MG.train&&off>=60){const sec=Math.min(off,MG.pool),k=MG.train.sk,rate=k==='mag'?.45:.3;MG.pool-=sec;const before=SK[k].l;addTry(k,sec*rate);MG.train=null;
  const h=Math.floor(sec/3600),mi=Math.floor(sec%3600/60);say('Entrenaste '+h+' h '+mi+' min: '+SKN[k]+' '+before+' → '+SK[k].l+(sec<off?' (se acabó tu reserva diaria)':''))}
 saveMg();saveInv()}
setTimeout(()=>{try{applyOffline()}catch(e){}},900);
setInterval(()=>{MG.seen=Date.now();saveMg()},20000);
addEventListener('pagehide',()=>{MG.seen=Date.now();saveMg()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){MG.seen=Date.now();saveMg()}else applyOffline()});
// ----- maestro de entrenamiento (estatuas) -----
const STAT=[['mel','⚔️','Estatua de espada','Combate'],['dist','🏹','Estatua de arco','Distancia'],['def','🛡️','Estatua de escudo','Defensa'],['mag','🔮','Estatua de magia','Magia']];
function startTrain(k){MG.train={sk:k};MG.seen=Date.now();saveMg();saveInv();renderShop()}
function cancelTrain(){MG.train=null;saveMg();renderShop()}
function logoutTrain(){MG.seen=Date.now();saveMg();saveInv();location.replace('salida.html')}
const _rst=renderShop;renderShop=function(){_rst();if(!SHOP||SHOP.tipo!=='ent'||SHT!=='t')return;const el=$('shopb');const ph=Math.floor(MG.pool/3600),pm=Math.floor(MG.pool%3600/60);
 let h=`<div style="margin-top:10px;opacity:.8">Reserva de entrenamiento de hoy: <b>${ph} h ${pm} min</b> · Estamina: <b>${stamTxt()}</b></div>`;
 if(MG.train){const t=STAT.find(x=>x[0]===MG.train.sk);h+=`<div style="margin-top:8px;color:#9f9">Entrenando en la ${t[2]} (${t[3]}). Sal del juego para que cuente; al volver verás tu progreso.</div><div class="row"><span></span><span><button onclick="logoutTrain()">Salir del juego</button> <button onclick="cancelTrain()">Cancelar</button></span></div>`}
 else{h+='<div style="margin-top:10px;font-weight:bold">Estatuas</div>';for(const [k,e,n,sn] of STAT){if(k==='dist'&&VOC!=='a'&&SK.dist.l<=10)continue;h+=`<div class="row"><span>${e} ${n}<small> ${sn} Nv ${SK[k].l}</small></span><button onclick="startTrain('${k}')">Entrenar</button></div>`}}
 el.innerHTML+=h};
let entDone=false;function addTrainers(){if(entDone)return;entDone=true;const nm=['Garro','Brisa','Haldor','Ysolda','Brenn','Taro','Mirel','Kuno','Isaura','Dagna','Fenn','Orla','Brum','Alka','Tiber','Selva','Rolf','Cira','Valen','Nilo'];let k=0;
 for(let i=0;i<META.towns.length;i++){const t=META.towns[i];if(!t[4])continue;NPCS.push({n:'Maestro '+nm[k++%nm.length]+' · Entrenamiento',tipo:'ent',sp:0,ox:8,oy:4,town:i,stock:[],txt:'Aquí hay estatuas de entrenamiento. Elige una, sal del juego y tu personaje seguirá practicando mientras no estás (hasta 12 horas al día).'})}}
const _int=initNpcs;initNpcs=function(){addTrainers();_int()};
// ----- pantalla de estadisticas dentro de Personaje -----
const _rPj=rPj;rPj=function(){let h=_rPj();const R=MRG[VOC||'g'],f=MG.promo?.67:1,st=MG.stam,col=st<=0?'#f66':st<=840?'#fc6':st>2340?'#7f7':'#ddd';
 const spd=Math.round(spdMul()*100);let s='<h5>Estadísticas</h5><div class="det">';
 const kv=(a,b)=>`<div class="kv"><span>${a}</span><b>${b}</b></div>`;
 s+=kv('Estamina',`<span style="color:${col}">${stamTxt()}</span>`)+kv('Experiencia',stamMul()===1.5?'+50 % (estamina llena)':stamMul()===.5?'mitad (estamina baja)':stamMul()===0?'ninguna (sin estamina)':'normal');
 s+=kv('Vida',Math.ceil(HP)+' / '+MAXHP)+kv('Maná',Math.floor(MP)+' / '+MAXMP)+kv('Regeneración','1 vida / '+(R.h*f).toFixed(1)+' s · 1 maná / '+(R.m*f/mpRegen()).toFixed(1)+' s'+(FED>0?'':' (hambre)'));
 s+=kv('Ataque','+'+atk())+kv('Defensa','+'+def())+kv('Velocidad',spd+' %'+(NOW()<HASTE.t?' (prisa)':''))+kv('Capacidad',capUsed().toFixed(0)+' / '+capMax()+' oz');
 s+=kv('Nivel de magia',SK.mag.l)+kv('Promoción',MG.promo?'Sí':'No')+kv('Monstruos derrotados',MG.kills)+kv('Experiencia total',Math.floor(XP)+' / '+xpNeed(LV));
 s+='</div>';
 return h+s};
