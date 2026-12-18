// ---------- Vida del mundo: hora del dia con luces, aventureros y marcas de combate entre jugadores ----------
// ===== Hora del juego: 1 hora de juego = 1 minuto real (un dia = 24 min) =====
const gHour=()=>window.__gh!==undefined?window.__gh:(Date.now()/60000)%24;
function darkAmt(h){if(h>=7&&h<=18)return 0;if(h>18&&h<21)return(h-18)/3;if(h>=21||h<5)return 1;return 1-(h-5)/2}
const clockTxt=h=>{const H=Math.floor(h),M=Math.floor((h-H)*60);return String(H).padStart(2,'0')+':'+String(M).padStart(2,'0')};
let LAMPT=null;const OVC=document.createElement('canvas'),OVX=OVC.getContext('2d');
function lampSet(){if(LAMPT)return LAMPT;LAMPT=new Set();META.names.forEach((n,i)=>{if(/lamp|farol|antorch/i.test(n))LAMPT.add(i)});return LAMPT}
function drawNight(){const h=gHour(),d=darkAmt(h);if(d<=.01||!cv.width)return;
 const dpr=Math.min(2,window.devicePixelRatio||1),Z=zoom*dpr,sc=.25,w=Math.ceil(cv.width*sc),hh=Math.ceil(cv.height*sc);
 if(OVC.width!==w||OVC.height!==hh){OVC.width=w;OVC.height=hh}
 const dusk=h>=18&&h<21?1-(h-18)/3:h>=5&&h<7?(h-5)/2:0; // 1 = anaranjado, 0 = azul de noche
 const r=Math.round(10+(255-10)*dusk*.85),gg=Math.round(18+(130-18)*dusk*.85),bb=Math.round(54+(50-54)*dusk*.85);
 OVX.globalCompositeOperation='source-over';OVX.clearRect(0,0,w,hh);OVX.fillStyle=`rgba(${r},${gg},${bb},${.15+.6*d})`;OVX.fillRect(0,0,w,hh);
 OVX.globalCompositeOperation='destination-out';
 const hole=(wx,wy,rad,a)=>{const x=(wx*TS-CAM.x)*Z*sc,y=(wy*TS-CAM.y)*Z*sc,R=rad*Z*sc;if(x<-R||y<-R||x>w+R||y>hh+R)return;const gr=OVX.createRadialGradient(x,y,R*.1,x,y,R);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');OVX.fillStyle=gr;OVX.fillRect(x-R,y-R,R*2,R*2)};
 hole(P.x,P.y-.8,150,.85);
 for(const b of BOTA)hole(b.x,b.y-.8,90,.6);
 const lamps=[],LS=lampSet();const camx=CAM.x,camy=CAM.y,W=cv.width/Z,H=cv.height/Z;
 if(LS.size){const ya=lowerBound(OY,Math.max(0,(camy-80)*4/TS)),yb=lowerBound(OY,(camy+H+80)*4/TS+1);for(let i=ya;i<yb&&i<NO;i++){if(!LS.has(OT[i]))continue;const px=OX[i]/4*TS-camx;if(px<-100||px>W+100)continue;lamps.push([OX[i]/4,OY[i]/4-.8])}}
 for(const [x,y] of lamps)hole(x,y,130,.9);
 const g0=g;g.save();g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;g.drawImage(OVC,0,0,w,hh,0,0,cv.width,cv.height);
 // luces calidas por encima
 g.globalCompositeOperation='lighter';for(const [x,y] of lamps){const X=(x*TS-camx)*Z,Y=(y*TS-camy)*Z,R=70*Z,gr=g.createRadialGradient(X,Y,2,X,Y,R);gr.addColorStop(0,`rgba(255,190,90,${.38*d})`);gr.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=gr;g.fillRect(X-R,Y-R,R*2,R*2)}
 g.restore()}
const _drw=draw;draw=function(ts){_drw(ts);try{drawNight();const hd=$('hud');if(hd&&hd.textContent.indexOf('🕒')<0)hd.textContent+=' · 🕒 '+clockTxt(gHour())}catch(e){}};

// ===== Marcas de combate entre jugadores (nombres propios) =====
// Agresor (blanca): atacar a alguien que no te atacó. Sanguinario (roja): 3 muertes injustas en 24 h. Maldito (negra): 6.
if(!Array.isArray(MG.pkk))MG.pkk=[];if(!MG.agr)MG.agr=0;
function pkCount(){const t=Date.now();MG.pkk=MG.pkk.filter(x=>t-x<86400000);return MG.pkk.length}
function pkLevel(){const n=pkCount();return n>=6?3:n>=3?2:Date.now()<MG.agr?1:0}
const PKN=['','Agresor','Sanguinario','Maldito'],PKI=['','⚪','🔴','⚫'];
const _opSh=openShop;openShop=function(n){if(pkLevel()>=2){say('Los guardias no te atienden: llevas la marca de '+PKN[pkLevel()]);return}_opSh(n)};
const _odL=onDeath;onDeath=function(){if(pkLevel()>=2)MG.bless=0;_odL()};
const _rsb2=renderShop;renderShop=function(){_rsb2();if(SHOP&&SHOP.tipo==='ben'&&pkLevel()>=2&&SHT==='t')$('shopb').innerHTML+='<div style="color:#f88;margin-top:8px">Con la marca de '+PKN[pkLevel()]+' no se te conceden bendiciones.</div>'};
const _dmL=dmgMon;dmgMon=function(m,d,crit){if(m&&m.isBot){botHurt(m,d,crit);return}_dmL(m,d,crit)};
const _maL=monAt;monAt=function(wx,wy){let b=null,bd=1.1;for(const o of BOTA){if(o.dead)continue;const dd=Math.hypot(o.x-wx,o.y-.5-wy);if(dd<bd){bd=dd;b=o}}return b||_maL(wx,wy)};
const _hudB=hud;hud=function(){const T=TARGET;if(T&&T.isBot){TARGET=null;try{_hudB()}finally{TARGET=T}}else _hudB();if(T&&T.isBot&&!T.dead){const tg=$('uTgt');tg.style.display='block';tg.innerHTML=`<b>${PKI[T.pk?2:0]} ${T.n} <span style="opacity:.7;font-weight:normal">Nv ${T.lv}</span></b><div class="bar e"><i style="width:${Math.max(0,T.hp/T.mhp*100)}%"></i></div>`}
 const bf=$('aBuff');if(bf){const k=pkLevel();if(k){const left=k===1?Math.ceil((MG.agr-Date.now())/60000)+' min':'';bf.textContent+=' '+PKI[k]+PKN[k]+(left?' '+left:'')}}};

// ===== Aventureros: personajes controlados por el juego que viven en el mundo =====
const BN=['Nahuel','Kaelith','Lucho','Mirta','Dariel','Sofi','Axel','Brenda','Tomi','Valkyr','Ramiro','Ayelen','Gonzo','Luna','Iker','Camila','Ezequiel','Nora','Thiago','Xime','Matu','Aria','Santi','Yamila','Bruno','Dana','Franco','Mora','Joaco','Cleo','Lautaro','Abril','Dylan','Emi','Facu','Gala','Hugo','Ingrid','Jere','Kiara','Leo','Maite','Nico','Olivia','Pablo','Rocio','Seba','Tamara','Uri','Vera','Wally','Zoe','Ciro','Delfi','Eros','Fede','Gise','Hernan','Isa','Julian'];
const BS=['','_','x','xx','88','92','00','07','_pro','_ok','77','1','21','_ar','_mx','TV'];
const BLINES={town:['buenas','alguien vende pociones?','vendo espada, mp','busco party nv {l}','wtb pociones de vida','jaja que lag','donde esta el herrero?','ayer me mataron 3 veces','ke tal la zona del este?','necesito bendiciones','ya voy a cazar','hola a todos','uf, caro todo'],hunt:['uff casi muero','gg','que buen loot','mucho bicho aqui','a por mas','se me acaban las pociones','nada mal','cuidado con los jefes','vamos!'],die:['no puede ser','otra vez...','rip','ayy']};
let BR=[];try{BR=JSON.parse(localStorage.getItem('pm_bots')||'[]')}catch(e){}
const rr=(a)=>a[Math.floor(Math.random()*a.length)];
function botGear(lv,voc){const eq={w:'',a:'',h:'',s:'',b:'',r:''};for(const sl in eq){let best=null;for(const id in ITEMS){const it=ITEMS[id];if(it.t!==sl||!it.req)continue;if(sl==='w'&&voc==='m'&&it.n&&0)continue;if(it.req<=lv&&(!best||it.req>ITEMS[best].req))best=id}if(best&&Math.random()<.85)eq[sl]=best}return eq}
function newBot(i){const lv=Math.max(3,Math.round(4*Math.pow(70,Math.random())));const voc=rr(['g','g','a','m','s','a','m','g']);let n;do{n=rr(BN)+rr(BS)}while(BR.some(b=>b.n===n));
 return{id:i,n,voc,race:Math.floor(Math.random()*10),lv,xp:totXP(lv),gold:Math.round(lv*lv*.6),kills:0,deaths:0,eq:botGear(lv,voc),pk:lv>=25&&lv<=160&&Math.random()<.1,cool:0}}
if(BR.length<40){for(let i=BR.length;i<40;i++)BR.push(newBot(i))}
(function(){const seen=+localStorage.getItem('pm_botsT')||Date.now(),hrs=Math.min(48,(Date.now()-seen)/3600000);if(hrs>.05)for(const b of BR){let guard=0;let x=hrs;while(x>0&&guard++<60){const step=Math.min(x,1);x-=step;const need=totXP(b.lv+1)-totXP(b.lv);b.xp+=need*(2+Math.random()*3)*step/(1+b.lv/60);while(b.lv<LVMAX&&b.xp>=totXP(b.lv+1)){b.lv++;b.eq=botGear(b.lv,b.voc)}b.gold+=Math.round(b.lv*3*step)}}})();
function saveBots(){try{localStorage.setItem('pm_bots',JSON.stringify(BR.map(b=>({id:b.id,n:b.n,voc:b.voc,race:b.race,lv:b.lv,xp:b.xp,gold:b.gold,kills:b.kills,deaths:b.deaths,eq:b.eq,pk:b.pk,cool:0}))));localStorage.setItem('pm_botsT',Date.now())}catch(e){}}
setInterval(saveBots,15000);addEventListener('pagehide',saveBots);
const bfree=(x,y)=>{const r=.3;for(const [ox,oy] of [[-r,0],[r,0],[-r,.3],[r,.3]]){const tx=Math.floor(x+ox),ty=Math.floor(y+oy);if(tx<0||ty<0||tx>=WS||ty>=WS||SOL[ty*WS+tx]||HB&&HB[ty*WS+tx]||wallAt(tx,ty))return false}return true};
function bmove(b,tx,ty,spd,dt){const dx=tx-b.x,dy=ty-b.y,d=Math.hypot(dx,dy);if(d<.08){b.mv=false;return d}const vx=dx/d*spd*dt,vy=dy/d*spd*dt,ox=b.x,oy=b.y;
 if(b.sdT>0){b.sdT-=dt;const sx=-vy*(b.sd||1),sy=vx*(b.sd||1);if(bfree(b.x+sx,b.y))b.x+=sx;if(bfree(b.x,b.y+sy))b.y+=sy}
 else{if(bfree(b.x+vx,b.y))b.x+=vx;if(bfree(b.x,b.y+vy))b.y+=vy}
 const moved=Math.hypot(b.x-ox,b.y-oy),mv=moved>spd*dt*.5;b.mv=mv;if(mv){b.t+=dt*7;b.stuck=Math.max(0,(b.stuck||0)-dt*.5)}else{b.stuck=(b.stuck||0)+dt;if(b.stuck>.5&&!(b.sdT>0)){b.sd=Math.random()<.5?1:-1;b.sdT=.6}}
 if(Math.abs(dx)>Math.abs(dy)*.8)b.dir=dx>0?1:3;else b.dir=dy>0?2:0;return d}
function bsay(b,t){b.sp={t,l:4};if(Math.hypot(b.x-P.x,b.y-P.y)<12)logAdd(b.n+': '+t)}
const bmhp=b=>Math.round(100+(b.lv-1)*(VOCS[b.voc]?VOCS[b.voc].hp:12));
function nearTown(x,y){let best=null,bd=1e9;for(const t of META.towns){if(!t[4])continue;const d=Math.hypot(t[1]-x,t[2]-y);if(d<bd){bd=d;best=t}}return[best,bd]}
function spawnBot(){const [pt,pd]=nearTown(P.x,P.y);const inT=pt&&pd<pt[3]+12;const act=new Set(BOTA.map(b=>b.id));
 const zl=zoneLv(P.x,P.y);let c=BR.filter(b=>!act.has(b.id)&&b.cool<=Date.now());if(!inT)c=c.filter(b=>b.lv>=zl*.45&&b.lv<=zl*1.7+4&&(!b.pk||LV>=15)&&(b.voc!=='m'||b.lv>=6));if(!c.length)return;
 const b0=rr(c);let x=0,y=0,ok=false;for(let k=0;k<25&&!ok;k++){if(inT){const a=Math.random()*6.283,r=3+Math.random()*(pt[3]-2);x=pt[1]+Math.cos(a)*r;y=pt[2]+Math.sin(a)*r}else{const a=Math.random()*6.283,r=14+Math.random()*10;x=P.x+Math.cos(a)*r;y=P.y+Math.sin(a)*r}
  if(Math.hypot(x-P.x,y-P.y)<5)continue;const tx=Math.floor(x),ty=Math.floor(y);if(tx<2||ty<2||tx>=WS-2||ty>=WS-2||!bfree(x,y))continue;const gid=GR[ty*WS+tx];if([2,3,9,14,15,7,12].includes(gid))continue;if(!inT&&inTown(x,y,3))continue;ok=true}
 if(!ok)return;const mh=bmhp(b0);Object.assign(b0,{isBot:1,t:0,x,y,dir:2,mv:false,stuck:0,hp:mh,mhp:mh,dead:0,fl:0,st:inT?'town':'hunt',home:[x,y],wt:Math.random()*2,life:120+Math.random()*240,pots:3+Math.floor(b0.lv/8),inv:0,sp:null,foe:null,hostile:0,cast:0,lg:0,lootT:0,lastHit:0,tgt:null});BOTA.push(b0);
 if(Math.random()<.4)bsay(b0,rr(BLINES.town).replace('{l}',b0.lv+''))}
function botDie(b,killer){b.dead=1;b.deaths++;b.xp=Math.max(totXP(b.lv),b.xp-(b.xp-totXP(b.lv))*.1);b.cool=Date.now()+(60+Math.random()*120)*1000;const its=[];const gd=Math.round(b.gold*.1);b.gold-=gd;if(gd)its.push({k:'g',n:gd,e:'🪙'});
 if(b.inv>0&&Math.random()<.5){const it=ITEMS[rr(Object.keys(ITEMS))];if(it&&it.n)its.push({k:it.n,n:1,e:it.e})}if(its.length)CORPSES.push({x:b.x,y:b.y,items:its,t:0,ttl:120,own:'b',sh:0,man:0});
 if(b.tgt){b.tgt.bt=null;b.tgt=null}if(TARGET===b)TARGET=null;if(killer==='p'&&!b.hostile&&!b.pk){MG.pkk.push(Date.now());MG.agr=Date.now()+900000;saveMg();if(pkCount()>=3)say('¡Has recibido la marca de '+PKN[pkLevel()]+'!')}
 if(killer==='p'){TXP+=Math.round(b.lv*b.lv*.4*stamMul())}}
function botHurt(b,d,crit){if(b.dead)return;if(inTown(b.x,b.y,0)||inTown(P.x,P.y,0)){say('Zona segura: aquí no se puede combatir');return}
 if(!b.hostile&&!b.pk&&b.foe!=='p'){if(Date.now()>=MG.agr)say('¡Has atacado a '+b.n+'! Llevas la marca de Agresor');MG.agr=Date.now()+900000;saveMg()}
 d=Math.max(1,Math.round(d*(1-Math.min(.45,b.lv/500))));b.hp-=d;b.fl=.12;b.foe='p';b.lastHit=0;fxText(b.x,b.y-1.2,(crit?'¡':'')+d+(crit?'!':''),crit?'#ffd23c':'#fff');if(b.tgt){b.tgt.bt=null;b.tgt=null}
 if(b.hp<=0){fxText(b.x,b.y-1.6,'💀','#fff');bsay(b,rr(BLINES.die));botDie(b,'p')}}
function bDmgP(b){const v=b.voc,raw=(4+b.lv*1.45)*(v==='m'?1.15:v==='g'?1.1:1)*(.7+Math.random()*.6),fl=def()*.6+SK.def.l/10;return Math.max(1,Math.round(raw*(1-fl/(fl+1.5*raw))))}
botBusy=function(m){const b=m.bt;return!!(b&&!b.dead&&BOTA.includes(b))};
function botAI(b,dt){
 b.life-=dt;b.sp&&(b.sp.l-=dt)<=0&&(b.sp=null);if(b.fl>0)b.fl-=dt;b.lastHit+=dt;
 const dP=Math.hypot(b.x-P.x,b.y-P.y);
 if(b.life<=0&&!b.tgt||dP>46){if(b.tgt)b.tgt.bt=null;b.dead=2;return}
 // combate contra el jugador (defensa o bandido marcado)
 if(b.pk&&!b.hostile&&b.st==='hunt'&&dP<7&&LV>=15&&!inTown(P.x,P.y,2)&&!inTown(b.x,b.y,2)&&Math.random()<dt*.5){b.hostile=1;b.foe='p';bsay(b,'¡dame tu oro!')}
 if(b.foe==='p'&&!b.dead){if(b.lastHit>12&&!b.hostile){b.foe=null}else if(inTown(P.x,P.y,0)||inTown(b.x,b.y,0)||HP<=0){b.foe=null;b.hostile=0}else{
  const rng=b.voc==='g'?1.2:b.voc==='a'?4:3.5;if(b.hp<b.mhp*.2){const a=Math.atan2(b.y-P.y,b.x-P.x);bmove(b,b.x+Math.cos(a)*5,b.y+Math.sin(a)*5,3.6,dt);b.life=Math.min(b.life,6);return}
  if(dP>rng*.9)bmove(b,P.x,P.y,3.3,dt);else{b.mv=false;b.at=(b.at||0)+dt;if(b.at>=1.2){b.at=0;const dd=bDmgP(b);HP-=takeDmg(dd);hurtT=.25;flash=.1;fxText(P.x,P.y-1.2,'-'+dd,'#f55');b.lg=.18;calm=0;if(b.voc!=='g')PRJ.push({x0:b.x,y0:b.y-.6,x1:P.x,y1:P.y-.4,t:0,c:b.voc==='a'?'#d9c28a':'#9fd0ff'});if(HP<=0){onDeath();b.foe=null;b.hostile=0}}}
  if(b.lg>0)b.lg-=dt;return}}
 if(b.lg>0)b.lg-=dt;
 if(b.st==='town'){b.wt-=dt;if(b.wt<=0){b.wt=2+Math.random()*5;if(Math.random()<.35){const n=NPCS.filter(n=>n.x&&Math.hypot(n.x-b.x,n.y-b.y)<14);if(n.length){const o=rr(n);b.tx=o.x+(Math.random()-.5)*2;b.ty=o.y+1.1;b.trade=3+Math.random()*3}}else{b.tx=b.home[0]+(Math.random()-.5)*8;b.ty=b.home[1]+(Math.random()-.5)*8}if(Math.random()<.12)bsay(b,rr(BLINES.town).replace('{l}',b.lv+''))}
  if(b.tx!==undefined){const d=bmove(b,b.tx,b.ty,2.2,dt);if(d<.3||b.stuck>.7){b.tx=undefined;if(b.trade){b.wt=b.trade;b.trade=0;if(b.inv>0){b.gold+=b.inv;fxText(b.x,b.y-1.2,'+'+Math.round(b.inv),'#ffd23c');b.inv=0}}b.stuck=0}}else b.mv=false;return}
 // cazar
 const T=b.tgt;
 if(T&&(T.dead||T.hp<=0||!MON.includes(T))){b.tgt=null}
 if(!b.tgt){let best=null,bd=10;for(const m of MON){if(m.dead||m.bt||m.boss||m.lv>b.lv*1.6+6||(b.ign&&(b.ign.get(m)||0)>Date.now()))continue;const d=Math.hypot(m.x-b.x,m.y-b.y);if(d<bd){bd=d;best=m}}
  if(best){b.tgt=best;best.bt=b;b.fightT=0;b.tx=undefined}
  else{b.wt-=dt;if(b.wt<=0||b.tx===undefined||b.stuck>.6){b.wt=3+Math.random()*4;const a=Math.random()*6.283,r=3+Math.random()*7;b.tx=b.x+Math.cos(a)*r;b.ty=b.y+Math.sin(a)*r;b.stuck=0}bmove(b,b.tx,b.ty,2.1,dt);if(inTown(b.x,b.y,0)){b.tx=b.x+(b.x-P.x);b.ty=b.y+(b.y-P.y)}return}}
 const m=b.tgt,rng=b.voc==='g'?1.1:b.voc==='a'?4:b.voc==='m'?3.5:3,d=Math.hypot(m.x-b.x,m.y-b.y);
 if(d>rng){bmove(b,m.x,m.y,3.2,dt);m.bt=b;if(b.stuck>2.2){(b.ign=b.ign||new Map).set(m,Date.now()+25000);m.bt=null;b.tgt=null;b.stuck=0;b.tx=undefined;b.wt=0}return}
 b.mv=false;if(m.x>b.x+.3)b.dir=1;else if(m.x<b.x-.3)b.dir=3;else b.dir=m.y>b.y?2:0;
 // monstruo y aventurero se pelean (modelo abstracto, mismo ritmo que contra el jugador)
 const MTT=MT[m.t],tk=Math.min(30,Math.max(2,4*Math.pow(m.lv/Math.max(1,b.lv),1.2)*(.85+.3*Math.random())));
 m.hp-=m.mhp/tk*dt;m.fl=Math.max(m.fl||0,.05);m.st=1;b.fightT=(b.fightT||0)+dt;
 b.at=(b.at||0)+dt;if(b.at>=1.2){b.at=0;b.lg=.18;if(b.voc!=='g')PRJ.push({x0:b.x,y0:b.y-.6,x1:m.x,y1:m.y-.4,t:0,c:b.voc==='a'?'#d9c28a':'#9fd0ff'});
  const raw=MTT.dmg*mDm(m.lv||1)*(.7+Math.random()*.6),fl=b.lv*.25,dd=Math.max(1,Math.round(raw*(1-fl/(fl+1.5*raw))));b.hp-=dd;fxText(b.x,b.y-1.1,'-'+dd,'#f77');fxText(m.x,m.y-1.1,String(Math.round(m.mhp/tk*1.2)),'#fff')}
 if(b.hp<b.mhp*.45&&b.pots>0){b.pots--;b.hp=Math.min(b.mhp,b.hp+b.mhp*.4);fxText(b.x,b.y-1.3,'+','#5f5')}
 if(b.hp<=0){bsay(b,rr(BLINES.die));botDie(b,'m');return}
 if(m.hp<=0){m.hp=0;m.dead=.6;const T2=MT[m.t];b.xp+=T2.xp*mXp(m.lv||1)*3;b.kills++;b.inv+=Math.round(T2.xp*Math.pow(m.lv||1,1.05)*.7);b.gold+=Math.round(T2.xp*Math.pow(m.lv||1,1.1)*.6);dropLoot(m);const c=CORPSES[CORPSES.length-1];if(c&&Math.hypot(c.x-m.x,c.y-m.y)<.5){c.bot=b;c.lootAt=2.2+Math.random()*2}
  while(b.lv<LVMAX&&b.xp>=totXP(b.lv+1)){b.lv++;b.mhp=bmhp(b);b.eq=botGear(b.lv,b.voc);if(Math.random()<.5)bsay(b,'subi al nivel '+b.lv+'!')}
  b.tgt=null;m.bt=null;if(Math.random()<.08)bsay(b,rr(BLINES.hunt));if(b.pots<2&&b.gold>200){b.gold-=100;b.pots+=2}}
 if(b.hp<b.mhp&&!b.tgt)b.hp=Math.min(b.mhp,b.hp+b.mhp*.01*dt)}
// los aventureros saquean sus cadaveres a los pocos segundos (si no lo hizo antes el jugador)
function botLoot(dt){for(const c of CORPSES){if(c.bot&&c.items.length){c.lootAt-=dt;if(c.lootAt<=0){for(const it of c.items.splice(0))if(it.k==='g')c.bot.gold+=it.n;else c.bot.inv+=15;c.bot=null}}}}
let botT=0,botSpT=0;
const _sc2=simCombat;simCombat=function(dt){_sc2(dt);try{
 for(let i=BOTA.length-1;i>=0;i--){const b=BOTA[i];if(b.dead){BOTA.splice(i,1);b.dead=0;continue}botAI(b,dt)}
 botLoot(dt);botSpT-=dt;if(botSpT<=0){botSpT=1.5+Math.random()*2;const [pt,pd]=nearTown(P.x,P.y);const want=pt&&pd<pt[3]+12?9:5;if(BOTA.length<want)spawnBot()}
}catch(e){window.__lifeErr=(window.__lifeErr||'')+e.message+'\n'}};
// ----- dibujo del aventurero -----
drawBot=function(b,camx,camy){const sx=Math.round(b.x*TS-camx),sy=Math.round(b.y*TS-camy+10);
 g.globalAlpha=.35;g.fillStyle='#000';g.beginPath();g.ellipse(sx,sy-1,9,3.2,0,0,7);g.fill();g.globalAlpha=1;
 if(TARGET===b){g.strokeStyle='#f44';g.lineWidth=1.5;g.beginPath();g.ellipse(sx,sy-1,14,6,0,0,6.3);g.stroke()}
 const s={race,eq:Object.assign({},EQ),t:P.t,mv:P.moving,ct:castT,lg:lunge};
 race=b.race;for(const k in EQ)EQ[k]=b.eq[k]||'';P.t=b.t;P.moving=!!b.mv;castT=0;lunge=b.lg>0?b.lg:0;
 try{if(b.fl>0){g.globalAlpha=.85}drawSprite(sx,sy,b.dir,b.mv?(Math.floor(b.t)%4):0)}finally{race=s.race;Object.assign(EQ,s.eq);P.t=s.t;P.moving=s.mv;castT=s.ct;lunge=s.lg;g.globalAlpha=1}
 if(S.names){g.font='8px monospace';g.textAlign='center';const txt=(b.pk&&b.hostile?'🔴 ':'')+gtag(b)+b.n;g.fillStyle='#000';g.fillText(txt,sx+1,sy-55);g.fillStyle=b.pk&&b.hostile?'#f66':'#6f6';g.fillText(txt,sx,sy-56)}
 if(b.hp<b.mhp){const w=22,x=sx-w/2,y=sy-62;g.fillStyle='#000a';g.fillRect(x-1,y-1,w+2,5);g.fillStyle='#3c3';g.fillRect(x,y,Math.max(0,w*b.hp/b.mhp),3)}
 if(b.sp){g.font='9px monospace';const tw=Math.min(120,g.measureText(b.sp.t).width+8),y=sy-76;g.globalAlpha=Math.min(1,b.sp.l);g.fillStyle='#000a';g.fillRect(sx-tw/2,y-9,tw,13);g.fillStyle='#fff';g.fillText(b.sp.t.slice(0,22),sx,y);g.globalAlpha=1}};
// ----- estadisticas para equilibrar -----
function BOTSTAT(){const L=BR,n=L.length,k=L.reduce((a,b)=>a+b.kills,0),d=L.reduce((a,b)=>a+b.deaths,0);return{bots:n,activos:BOTA.length,nivelMedio:Math.round(L.reduce((a,b)=>a+b.lv,0)/n),maxNivel:Math.max(...L.map(b=>b.lv)),kills:k,muertes:d,porVoc:['g','a','m','s'].map(v=>{const x=L.filter(b=>b.voc===v);return v+': n='+x.length+' lv='+Math.round(x.reduce((a,b)=>a+b.lv,0)/(x.length||1))+' k='+x.reduce((a,b)=>a+b.kills,0)+' m='+x.reduce((a,b)=>a+b.deaths,0)}),pks:L.filter(b=>b.pk).length}}
