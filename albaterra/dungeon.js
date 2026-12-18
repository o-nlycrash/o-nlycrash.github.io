// Mazmorras: portal en cada pueblo, sala de combate, puzle de runas y jefe con ataques marcados
(function(){
const BX=6,BY=6,DW=84,DH=34,FLOOR=10,WALL=11,LAVA=12;
const K={bh:4,bl:1,ra:1,c:3.74,bk:.85,tk:2.4};const sc=l=>K.c/(l+6.7)*(l<20?.5+.5*l/20:1);let DG=null,ENT=[],OWMON=null,SAVE=null,NO_S=0,TG=[],lastIdx=-1;
const FLASH=['#ff5a5a','#5aa8ff','#5adf7a','#ffd23c'],SYM=['▲','●','■','◆'],TONE=[262,330,392,523];
const tone=(f,d,t,v)=>{try{if(AC&&AC.state==='running'&&S.sfx)note(AC.currentTime,f,d||.25,t||'triangle',v||.14,sg)}catch(e){}};
const ix=(x,y)=>(BY+y)*WS+BX+x;
function fill(x0,y0,x1,y1,id,sol){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const k=ix(x,y);GR[k]=id;SOL[k]=sol?1:0;if(HB)HB[k]=0}}
function tierPool(lv){return lv<25?{p:[2,3,5,4],b:3}:lv<80?{p:[9,11,8,2],b:11}:{p:[11,9,7,8],b:7}}
// ---------- entradas ----------
function findEntrances(){ENT=[];META.towns.forEach((tw,i)=>{const cx=tw[1],cy=tw[2];let found=null;
 for(let d=15;d<=34&&!found;d+=1.5)for(let a=-.6;a<5.7&&!found;a+=.35){const x=Math.floor(cx+Math.cos(a)*d),y=Math.floor(cy+Math.sin(a)*d);let ok=true;
  for(let dy=-2;dy<=2&&ok;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx<3||yy<3||xx>=WS-3||yy>=WS-3||SOL[yy*WS+xx]||(HB&&HB[yy*WS+xx])||![0,1,2,3,9,14,15].includes(GR[yy*WS+xx])){ok=false;break}}
  if(ok)found=[x+.5,y+.5]}
 if(found){const lv=Math.max(6,Math.min(LVMAX,zoneLv(found[0],found[1])+3));const tier=lv<25?0:lv<80?1:2;ENT.push({i,x:found[0],y:found[1],lv,name:tw[0],pz:tier?(i+tier)%3:0,bp:tier?(i*2+tier)%3:0})}})}

function nearFree(cx,cy,d0,d1,a0){for(let d=d0;d<=d1;d+=1.5)for(let k=0;k<18;k++){const a=a0+k*.35,x=Math.floor(cx+Math.cos(a)*d),y=Math.floor(cy+Math.sin(a)*d);let ok=true;
  for(let dy=-2;dy<=2&&ok;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx<3||yy<3||xx>=WS-3||yy>=WS-3||SOL[yy*WS+xx]||(HB&&HB[yy*WS+xx])||![0,1,2,3,9,14,15].includes(GR[yy*WS+xx])){ok=false;break}}
  if(ok&&!ENT.some(e=>Math.hypot(e.x-x-.5,e.y-y-.5)<6))return [x+.5,y+.5]}return null}
function placeQuests(){ENT.sort((a,b)=>a.lv-b.lv);const dn=window.DNAMES||[];ENT.forEach((e,i)=>{e.nm=dn[Math.min(dn.length-1,Math.floor(i*dn.length/Math.max(1,ENT.length)))]||'Mazmorra'});
 const tw=META.towns.map((t,i)=>({i,t,z:zoneLv(t[1],t[2]),u:0}));
 for(const q of (window.QUESTS||[])){const cs=tw.slice().sort((a,b)=>(Math.abs(a.z-q.lv)+a.u*7)-(Math.abs(b.z-q.lv)+b.u*7)).slice(0,14);let done=0;
  for(const c of cs){const p=nearFree(c.t[1],c.t[2],6,26,q.lv*.7)||nearFree(c.t[1],c.t[2],26,55,q.lv*.3);if(!p)continue;c.u++;q.town=c.t[0];ENT.push({i:c.i,x:p[0],y:p[1],lv:q.lv,name:c.t[0],q,nm:q.name});done=1;break}}}
// ---------- construir / destruir ----------
const qf=()=>DG&&DG.q&&DG.lv>=60?1.7*Math.max(1,DG.lv/180):1;
function mk(t,x,y,lv,boss,room){const T=MT[t],hp=Math.round((boss?T.hp*K.bh:T.hp)*mHp(lv));return {lv,boss,t,x,y,hp,mhp:hp,st:0,dir:3,wt:0,cd:0,fl:0,dead:0,ph:Math.random()*9,wx:0,wy:0,wd:0,kx:0,ky:0,fr:0,mv:0,dgr:room,dk:boss?undefined:sc(lv)*qf()}}
function build(lv){
 SAVE={gr:[],sol:[],hb:[]};for(let y=0;y<DH;y++)for(let x=0;x<DW;x++){const k=ix(x,y);SAVE.gr.push(GR[k]);SAVE.sol.push(SOL[k]);SAVE.hb.push(HB?HB[k]:0)}
 fill(0,0,DW-1,DH-1,WALL,1);
 fill(2,10,13,20,FLOOR);fill(14,14,17,16,FLOOR);fill(18,8,32,22,FLOOR);
 for(const [x,y] of [[22,12],[22,18],[28,12],[28,18]])fill(x,y,x,y,WALL,1);
 fill(33,14,36,16,FLOOR);fill(37,8,49,22,FLOOR);fill(50,14,55,16,FLOOR);fill(56,6,76,26,FLOOR);
 for(const [x0,y0,x1,y1] of [[58,8,60,9],[72,8,74,9],[58,23,60,24],[72,23,74,24]])fill(x0,y0,x1,y1,LAVA,1);
 fill(33,14,33,16,WALL,1);fill(50,14,50,16,WALL,1); // rejas cerradas
 const seq=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[seq[i],seq[j]]=[seq[j],seq[i]]}
 DG={on:1,lv,pool:tierPool(lv),g1:0,g2:0,boss:null,bossSpawned:0,done:0,chest:null,
  plates:[[40,11],[46,11],[40,19],[46,19]].map(p=>({x:p[0]+.5,y:p[1]+.5})),altar:{x:43.5,y:15.5},seq,k:0,show:-1,showT:0,phase:'idle',pT:0,lit:[0,0,0,0],ph1:0,ph2:0,tT:3,t0:performance.now(),exitP:null,msgT:0}}
function spawnA(){const n=Math.round((6+Math.min(4,Math.floor(DG.lv/40)))*K.ra*(DG.q?(DG.lv<60?1:1.3):1));for(let i=0;i<n;i++){let x,y,t=0;do{x=19+Math.random()*13;y=9+Math.random()*13;t++}while(t<20&&(SOL[ix(Math.floor(x),Math.floor(y))]));MON.push(mk(DG.pool.p[i%DG.pool.p.length],BX+x,BY+y,Math.max(1,DG.lv-1+Math.floor(Math.random()*3)),false,'A'))}}
function enter(e){if(DG)return;DG={};build(e.lv);DG.ent=e;DG.q=e.q||null;DG.pz=e.q?e.q.pz:(e.pz||0);DG.bp=e.q?e.q.bp:(e.bp||0);if(e.q)DG.pool={p:DG.pool.p,b:e.q.bt};OWMON=MON.slice();MON.length=0;NO_S=NO;NO=0;TARGET=null;PATH=null;WANT=null;
 P.x=BX+7.5;P.y=BY+15.5;spawnA();say((e.q?'Quest «'+e.q.name+'»':(e.nm||'Mazmorra'))+' (Nv '+e.lv+'): elimina a todos para abrir la reja');hint()}
function exit(){if(!DG)return;const e=DG.ent;
 let n=0;for(let y=0;y<DH;y++)for(let x=0;x<DW;x++){const k=ix(x,y);GR[k]=SAVE.gr[n];SOL[k]=SAVE.sol[n];if(HB)HB[k]=SAVE.hb[n];n++}
 MON.length=0;for(const m of OWMON)MON.push(m);OWMON=null;NO=NO_S;SAVE=null;TG=[];TARGET=null;PATH=null;DG=null;P.x=e.x;P.y=e.y+2;setBtn()}
// ---------- botón ----------
let btn;function mkBtn(){btn=document.createElement('div');btn.id='dgB';btn.style.cssText='position:fixed;left:50%;top:132px;transform:translateX(-50%);padding:9px 14px;border-radius:12px;background:rgba(40,12,60,.88);border:2px solid #c9a2ff;color:#fff;font:bold 13px sans-serif;z-index:5;display:none;text-align:center;user-select:none;box-shadow:0 0 12px #000a;max-width:70vw';
 btn.addEventListener('pointerdown',e=>{e.preventDefault();act()});document.body.appendChild(btn)}
function near(){if(DG)return null;for(const e of ENT)if(Math.hypot(P.x-e.x,P.y-e.y)<2.6)return e;return null}
function act(){if(DG){if(DG.exitP&&Math.hypot(P.x-DG.exitP.x,P.y-DG.exitP.y)<3||confirmOut())exit();return}const e=near();if(e)enter(e)}
function confirmOut(){return DG&&(DG.done||window.confirm('¿Salir de la mazmorra? Perderás el avance.'))}
function setBtn(){if(!btn)return;const e=near();let t='';if(DG)t=DG.done?'🌀 Salir de la mazmorra':'🚪 Salir';else if(e){t=(e.q?'📜 Entrar a la quest «'+e.q.name+'»'+(QX.done(e.q.id)?' (ya hecha)':''):'🌀 Entrar a '+(e.nm||'la mazmorra'))+' · Nv '+e.lv+(LV<e.lv-5?'<br><span style="font-weight:normal;font-size:11px;color:#ffb0b0">⚠ Peligrosa para tu nivel</span>':'')}
 btn.style.display=t?'block':'none';if(btn._t!==t){btn.innerHTML=t;btn._t=t}}
function hint(){}
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'&&btn&&btn.style.display!=='none'&&!e.repeat&&!SHOP)act()});
// ---------- lógica ----------
function openGate(x0,y0,x1,y1){fill(x0,y0,x1,y1,FLOOR);shake=6;tone(196,.5,'sawtooth',.12);tone(262,.4,'triangle',.1)}
function reward(q){if(QX.done(q.id)){setTimeout(()=>say('Ya completaste esta quest: solo el oro y la experiencia.'),1200);return}
 const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:#000b;z-index:200;display:flex;align-items:center;justify-content:center;padding:10px';
 o.innerHTML='<div style="background:#1b1426;border:2px solid #ffd23c;border-radius:14px;padding:14px;max-width:420px;width:100%;color:#fff;font:13px sans-serif;text-align:center"><div style="font-weight:bold;font-size:15px;margin-bottom:4px">📜 '+q.name+' completada</div><div style="opacity:.8;margin-bottom:10px">Elige 1 recompensa (solo puedes llevarte una):</div>'+q.items.map((id,k)=>{const it=ITEMS[id];return '<button data-k="'+k+'" style="display:block;width:100%;margin:6px 0;padding:10px;border-radius:10px;border:1px solid #ffd23c88;background:#2a1f3d;color:#fff;font:13px sans-serif;text-align:left;cursor:pointer">'+it.e+' <b>'+it.n+'</b><br><span style="opacity:.75;font-size:11px">'+(it.t==='w'?'Ataque +'+it.v:it.t==='r'?'Regeneración de maná x'+it.mr.toFixed(2):'Defensa +'+it.v)+' · Nv '+it.req+' · '+SLOTN[it.t]+'</span></button>'}).join('')+'</div>';
 o.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const it=ITEMS[q.items[+b.dataset.k]];INV[it.n]=(INV[it.n]||0)+1;QX.mark(q.id);try{saveInv();invUp()}catch(_){}say('¡Quest completada! Recibiste: '+it.n);tone(784,.3);tone(1047,.4);o.remove()});document.body.appendChild(o)}
function bossFight(dt){const b=DG.boss;if(!b)return;
 if(b.dead||b.hp<=0){if(!DG.done){DG.done=1;const bonus=Math.round(MT[b.t].xp*mXp(DG.lv)*15*(DG.q?2:1));TXP+=partyXP(bonus);setLevel(true);fxText(b.x,b.y-1.8,'+'+bonus+' xp','#7cf');
   DG.chest={x:BX+66.5,y:BY+16.5,open:0};DG.exitP={x:BX+66.5,y:BY+19.5};say('¡Jefe derrotado! Abre el cofre y sal por el portal');shake=8;[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.4,'triangle',.18),i*120))}TG=[];return}
 const pct=b.hp/b.mhp;
 if(DG.q&&DG.lv>=40&&pct<.5&&!DG.ph3){DG.ph3=1;b.inv=1;summon(b,4);say('El jefe se cubre con un escudo: ¡elimina a sus súbditos para romperlo!')}
 if(b.inv&&!MON.some(m=>m.dgr==='B'&&!m.boss&&!m.dead&&m.hp>0)){b.inv=0;say('¡Escudo roto! Ataca al jefe');shake=5}
 if(DG.q&&DG.lv>=60&&pct<.2&&!DG.ph4){DG.ph4=1;b.dk*=1.35;say('¡El jefe entra en furia! Golpea más fuerte')}
 if(pct<.66&&!DG.ph1){DG.ph1=1;summon(b,3)}
 if(pct<.33&&!DG.ph2){DG.ph2=1;summon(b,3)}
 if(Math.hypot(P.x-b.x,P.y-b.y)<18){DG.tT-=dt;if(DG.tT<=0){DG.tT=pct<.33?2.8:pct<.66?3.6:4.6;if(DG.bp===1){const an=Math.atan2(P.y-b.y,P.x-b.x),n=pct<.33?9:7;for(let k=1;k<=n;k++)TG.push({x:b.x+Math.cos(an)*k*1.9,y:b.y+Math.sin(an)*k*1.9,t:-k*.09,r:1.25})}
  else if(DG.bp===2){TG.push({x:P.x,y:P.y,t:0,r:1.4});const n=pct<.33?7:5;for(let k=1;k<=n;k++)TG.push({x:P.x+(Math.random()-.5)*10,y:P.y+(Math.random()-.5)*8,t:-.1*k,r:1.3})}
  else{TG.push({x:P.x,y:P.y,t:0,r:1.7});if(pct<.33)TG.push({x:P.x+(Math.random()-.5)*5,y:P.y+(Math.random()-.5)*4,t:-.3,r:1.5})}}}
 for(let i=TG.length-1;i>=0;i--){const q=TG[i];q.t+=dt;if(q.t>=1.1){TG.splice(i,1);shake=Math.max(shake,5);for(let k=0;k<14;k++)PRJ.length<80&&0;
   if(Math.hypot(P.x-q.x,P.y-.2-q.y)<q.r&&HP>0){const T=MT[b.t],raw=T.dmg*mDm(DG.lv)*sc(DG.lv)*K.tk*qf()*1.1,dd=Math.max(1,Math.round(takeDmg(raw*(.8+Math.random()*.4))));HP-=dd;hurtT=.25;flash=.15;fxText(P.x,P.y-1.2,'-'+dd,'#f55');if(HP<=0){onDeath();return}}
   try{if(AC&&AC.state==='running')sfx('fire')}catch(e){}}}}
function summon(b,n){say('¡El jefe invoca refuerzos!');for(let i=0;i<n;i++){const a=i/n*6.283;const x=b.x+Math.cos(a)*2.5,y=b.y+Math.sin(a)*2.5;if(!SOL[Math.floor(y)*WS+Math.floor(x)])MON.push(mk(DG.pool.p[i%DG.pool.p.length],x,y,Math.max(1,DG.lv-2),false,'B'))}}
function trapRoom(dt){const D=DG;if(P.x<BX+36||D.g2)return;const T=D.trap||(D.trap={t:0,hit:[0,0,0],said:0});if(!T.said){T.said=1;say('Cruza el pasillo de pinchos: avanza cuando las franjas se apaguen')}
 T.t+=dt;for(let i=0;i<3;i++){const ph=(T.t+i*1.0)%3,on=ph>=2.4&&ph<2.9;if(on&&!T.hit[i]&&Math.abs(P.x-(BX+40.5+i*3))<.75&&HP>0){T.hit[i]=1;const dd=Math.max(1,Math.round(MAXHP*.06));HP-=dd;fxText(P.x,P.y-1.2,'-'+dd,'#f55');hurtT=.25;flash=.15;tone(120,.3,'sawtooth',.14);shake=Math.max(shake,4);if(HP<=0){onDeath();return}}if(!on&&ph<2.3)T.hit[i]=0}
 if(P.x>BX+48.3){D.g2=1;say('¡Pasaste las trampas! La reja se abre');openGate(50,14,50,16)}}
function waveRoom(dt){const D=DG;if(D.g2)return;const W=D.wv||(D.wv={n:0,st:0,cd:0});
 if(!W.st){if(P.x<BX+39.5)return;W.st=1;fill(36,14,36,16,WALL,1);say('¡La entrada se cierra! Derrota las '+(D.q?D.q.w:3)+' oleadas');tone(147,.6,'sawtooth',.14);W.cd=.8}
 if(MON.some(m=>m.dgr==='W'&&!m.dead&&m.hp>0))return;
 if(W.cd>0){W.cd-=dt;if(W.cd>0)return}
 if(W.n>=(D.q?D.q.w:3)){D.g2=1;fill(36,14,36,16,FLOOR);say('¡Oleadas vencidas! La reja se abre');openGate(50,14,50,16);return}
 W.n++;const cnt=4+Math.min(3,Math.floor(D.lv/60))+(W.n>2?1:0);if(W.n>1)say('Oleada '+W.n+'/'+(D.q?D.q.w:3));
 for(let i=0;i<cnt;i++){let x,y,t=0;do{x=39+Math.random()*10;y=9+Math.random()*12;t++}while(t<20&&SOL[Math.floor(BY+y)*WS+Math.floor(BX+x)]);MON.push(mk(D.pool.p[(i+W.n)%D.pool.p.length],BX+x,BY+y,Math.max(1,D.lv-2),false,'W'))}
 if(D.q&&D.q.el){const m=mk(D.pool.p[0],BX+44,BY+15,D.lv,false,'W');m.hp=m.mhp=Math.round(m.hp*3);m.rare=1;MON.push(m)}W.cd=2}
function addW(n,lvOff){const D=DG;for(let i=0;i<n;i++){let x,y,t=0;do{x=39+Math.random()*10;y=9+Math.random()*12;t++}while(t<20&&SOL[Math.floor(BY+y)*WS+Math.floor(BX+x)]);MON.push(mk(D.pool.p[i%D.pool.p.length],BX+x,BY+y,Math.max(1,D.lv-(lvOff||2)),false,'W'))}}
function hurtP(pc,why){const dd=Math.max(1,Math.round(MAXHP*pc));HP-=dd;fxText(P.x,P.y-1.2,'-'+dd,'#f55');hurtT=.25;flash=.15;shake=Math.max(shake,3);if(HP<=0){onDeath();return true}return false}
function oakRoom(dt){const D=DG;if(D.g2)return;const O=D.oak||(D.oak={pts:[[40,10],[46,10],[40,20],[46,20]].map(p=>({x:BX+p[0]+.5,y:BY+p[1]+.5,h:0,t:0})),said:0});if(P.x<BX+36)return;
 if(!O.said){O.said=1;say('Roble corrupto: quédate junto a cada uno de los 4 puntos para golpearlo (cada golpe te daña e invoca monstruos)')}
 for(const q of O.pts){if(q.h)continue;if(Math.hypot(P.x-q.x,P.y-q.y)<1.3){q.t+=dt;if(q.t>1.3){q.h=1;tone(110,.4,'sawtooth',.16);addW(2);if(hurtP(.06))return}}else q.t=Math.max(0,q.t-dt)}
 if(O.pts.every(q=>q.h)&&!MON.some(m=>m.dgr==='W'&&!m.dead&&m.hp>0)){D.g2=1;say('¡El roble cae! La reja se abre');openGate(50,14,50,16)}}
function leverRoom(dt){const D=DG;if(D.g2)return;const V=D.lev||(D.lev={L:[[39,10],[47,10],[39,20],[47,20]].map(p=>({x:BX+p[0]+.5,y:BY+p[1]+.5,on:0})),said:0,sp:0});if(P.x<BX+36)return;
 if(!V.said){V.said=1;say('Activa las 4 palancas a la vez: cada una se apaga a los 11 segundos');addW(3,3)}
 for(const q of V.L){if(q.on>0)q.on-=dt;else if(Math.hypot(P.x-q.x,P.y-q.y)<.9){q.on=11;tone(440,.2)}}
 if(V.L.every(q=>q.on>0)){D.g2=1;say('¡Todas las palancas activas! La reja se abre');openGate(50,14,50,16)}}
const LSAFE=[[37,14,41,16],[40,9,42,16],[40,9,46,11],[44,9,46,21],[44,19,49,21],[48,14,49,21]];
const lavaSafe=(x,y)=>{const tx=Math.floor(x-BX),ty=Math.floor(y-BY);return tx<37||LSAFE.some(r=>tx>=r[0]&&tx<=r[2]&&ty>=r[1]&&ty<=r[3])};
function lavaRoom(dt){const D=DG;if(D.g2)return;const Lv=D.lava||(D.lava={said:0,acc:0});if(P.x<BX+36.5)return;
 if(!Lv.said){Lv.said=1;say('Suelo de lava: sigue el camino de piedra clara hasta la reja')}
 if(P.x<BX+50&&!lavaSafe(P.x,P.y)){Lv.acc+=dt;if(Lv.acc>=.5){Lv.acc=0;if(hurtP(.05))return}}else Lv.acc=0;
 if(P.x>BX+48.4&&P.y>BY+13.9&&P.y<BY+17.1){D.g2=1;say('¡Cruzaste la lava! La reja se abre');openGate(50,14,50,16)}}
function puzzle(dt){const D=DG;if(D.pz===1)return trapRoom(dt);if(D.pz===2)return waveRoom(dt);if(D.pz===3)return oakRoom(dt);if(D.pz===4)return leverRoom(dt);if(D.pz===5)return lavaRoom(dt);if(P.x<BX+36||D.g2)return;
 if(D.phase==='idle'){D.phase='show';D.show=-1;D.showT=1.2;say('Memoriza el orden de las runas y písalas igual')}
 if(D.phase==='show'){D.showT-=dt;if(D.showT<=0){D.show++;if(D.show>=4){D.phase='input';D.show=-1;D.k=0;D.lit=[0,0,0,0]}else{D.showT=.75;tone(TONE[D.seq[D.show]],.5)}}}
 if(D.phase==='fail'){D.pT-=dt;if(D.pT<=0){D.phase='show';D.show=-1;D.showT=.8;D.lit=[0,0,0,0];D.k=0}}
 // altar: quédate encima ~1 s para repetir la secuencia (cruzarlo no la activa)
 const ad=Math.hypot(P.x-(BX+D.altar.x),P.y-(BY+D.altar.y));
 if(D.phase==='input'&&ad<.7){D.altT=(D.altT||0)+dt;if(D.altT>1){D.altT=0;D.phase='show';D.show=-1;D.showT=.6;D.lit=[0,0,0,0];D.k=0}}else D.altT=0;
 if(D.phase==='input'){let idx=-1;for(let i=0;i<4;i++)if(Math.hypot(P.x-(BX+D.plates[i].x),P.y-(BY+D.plates[i].y))<.75)idx=i;
  if(idx>=0&&idx!==lastIdx){if(idx===D.seq[D.k]){D.lit[idx]=1;D.k++;tone(TONE[idx],.4);if(D.k>=4){D.g2=1;D.phase='done';say('¡Las runas brillan! La reja se abre');openGate(50,14,50,16)}}
   else if(!D.lit[idx]||true){D.phase='fail';D.pT=1.6;tone(110,.5,'sawtooth',.16);const dd=Math.max(1,Math.round(MAXHP*.05));HP-=dd;fxText(P.x,P.y-1.2,'-'+dd,'#f55');hurtT=.2;flash=.12;say('Orden equivocado... mira otra vez');if(HP<=0){onDeath();return}}}
  lastIdx=idx}else lastIdx=-1}
function tick(dt){if(!DG){setBtn();return}
 const D=DG;
 if(!D.g1&&D.pool&&!MON.some(m=>m.dgr==='A'&&!m.dead&&m.hp>0)){D.g1=1;openGate(33,14,33,16);say('La reja se abre')}
 puzzle(dt);
 if(D.g2&&!D.bossSpawned&&P.x>BX+57){D.bossSpawned=1;const b=mk(D.pool.b,BX+66.5,BY+14,D.lv+K.bl,true,'B');b.mhp=b.hp=Math.round(b.hp*(D.lv<20?.6:1));b.dk=sc(D.lv)*K.bk*(D.lv<20?.7:1);if(D.q){b.dk*=(D.lv<60?.6:2.3)*Math.max(1,D.lv/150);b.nm=D.q.boss;b.mhp=b.hp=Math.round(b.hp*D.q.hard);b.rare=1}D.boss=b;MON.push(b);say(['¡El guardián despierta! Esquiva los círculos rojos','¡El guardián despierta! Esquiva la línea de golpes rojos','¡El guardián despierta! Llueven golpes rojos: no te quedes quieto'][D.bp]);shake=6;tone(98,.9,'sawtooth',.18)}
 bossFight(dt);
 if(D.chest&&!D.chest.open&&Math.hypot(P.x-D.chest.x,P.y-D.chest.y)<1.5){D.chest.open=1;const g=Math.round(300*Math.pow(D.lv,1.1)),p=3+Math.floor(Math.random()*3);GOLD+=g;const pn=POTS[POTS.reduce((a,n,i)=>(ITEMS[NM[n]]&&(ITEMS[NM[n]].req||0)<=D.lv?i:a),0)];INV[pn]=(INV[pn]||0)+p;fxText(P.x,P.y-1.5,'+'+g+' oro','#ffd23c');say('Cofre: '+g+' oro y '+p+' '+pn);if(D.q)reward(D.q);tone(784,.3);tone(1047,.4)}
 setBtn()}
const _sc=simCombat;simCombat=function(dt){_sc(dt);try{tick(dt)}catch(e){window.__err=(window.__err||'')+'dg:'+e}};
const _sp=spawnMon;spawnMon=function(){if(DG)return;return _sp()};
const _od=onDeath;onDeath=function(){if(DG){const e=DG.ent;exit();}return _od()};
// guardar la posición de la entrada, no la de la mazmorra
function keepPos(){if(DG)try{localStorage.setItem('pm_pos',JSON.stringify({x:DG.ent.x,y:DG.ent.y+2}))}catch(e){}}
setInterval(keepPos,700);addEventListener('pagehide',keepPos);addEventListener('beforeunload',keepPos);
// ---------- dibujo ----------
const _fx=drawFX;
drawFX=function(camx,camy,dt){
 const ZZ=g.getTransform().a||1,W=cv.width/ZZ,H=cv.height/ZZ,t=performance.now()/1000;
 try{if(DG){const cx=P.x*TS-camx,cy=(P.y-.5)*TS-camy,R=TS*(6.5+Math.sin(t*7)*.15+Math.sin(t*3.1)*.1);
   const gr=g.createRadialGradient(cx,cy,TS*1.5,cx,cy,R);gr.addColorStop(0,'rgba(8,4,16,0)');gr.addColorStop(.55,'rgba(8,4,16,.45)');gr.addColorStop(1,'rgba(6,3,12,.93)');g.fillStyle=gr;g.fillRect(0,0,W,H)}}catch(e){window.__err=(window.__err||'')+'dgd:'+e}
 _fx(camx,camy,dt);
 try{
  if(!DG){for(const e of ENT){const x=e.x*TS-camx,y=e.y*TS-camy;if(x<-60||y<-60||x>W+60||y>H+60)continue;portal(x,y,t,e.q?'#ffd23c':'#b080ff');const lb=(e.q?'📜 '+e.nm+(QX.done(e.q.id)?' ✔':''):(e.nm||'Mazmorra'))+' · Nv '+e.lv;g.font='bold 9px sans-serif';g.textAlign='center';g.fillStyle='#000';g.fillText(lb,x+1,y-34);g.fillStyle=LV<e.lv-5?'#ff8a80':(e.q?'#ffe9a0':'#e8d4ff');g.fillText(lb+(LV<e.lv-5?' ⚠':''),x,y-35)}return}
  const D=DG;
  // rejas
  for(const [gx,open] of [[33,D.g1],[50,D.g2]])if(!open){const x=(BX+gx)*TS-camx,y=(BY+14)*TS-camy;g.fillStyle='#3a3340';g.fillRect(x,y,TS,TS*3);g.strokeStyle='#9a92a8';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(x+4+i*8,y+2);g.lineTo(x+4+i*8,y+TS*3-2);g.stroke()}g.fillStyle='#ffd23c';g.fillRect(x+TS/2-4,y+TS*1.5-4,8,8)}
  // portal de salida (sala inicial) y tras el jefe
  portal((BX+3.5)*TS-camx,(BY+15.5)*TS-camy,t,'#8fd0ff');
  if(D.exitP)portal(D.exitP.x*TS-camx,D.exitP.y*TS-camy,t,'#ffd23c');
  // runas
  if(!D.pz&&(P.x>BX+34&&!D.g2||D.g2&&P.x<BX+52)){D.plates.forEach((p,i)=>{const x=(BX+p.x)*TS-camx,y=(BY+p.y)*TS-camy;const lit=D.show===-1?D.lit[i]:(D.seq[D.show]===i);
    g.save();g.globalAlpha=lit?1:.55;g.fillStyle=lit?FLASH[i]:'#2a2236';g.strokeStyle=FLASH[i];g.lineWidth=2;g.beginPath();g.roundRect?g.roundRect(x-11,y-9,22,18,4):g.rect(x-11,y-9,22,18);g.fill();g.stroke();
    if(lit){g.globalCompositeOperation='lighter';g.globalAlpha=.5;g.fillStyle=FLASH[i];g.beginPath();g.arc(x,y,20,0,7);g.fill()}g.restore();g.globalAlpha=1;g.fillStyle=lit?'#fff':FLASH[i];g.font='bold 12px sans-serif';g.textAlign='center';g.fillText(SYM[i],x,y+4)});
   const ax=(BX+D.altar.x)*TS-camx,ay=(BY+D.altar.y)*TS-camy;g.fillStyle='#463a5c';g.beginPath();g.arc(ax,ay,12,0,7);g.fill();g.strokeStyle='#c9a2ff';g.lineWidth=2;g.stroke();g.fillStyle='#fff';g.font='bold 9px sans-serif';g.textAlign='center';g.fillText('↻',ax,ay+3)}
  // círculos del jefe
  for(const q of TG){if(q.t<0)continue;const k=Math.min(1,q.t/1.1),x=q.x*TS-camx,y=q.y*TS-camy-4,R=q.r*TS;g.fillStyle='rgba(255,40,30,'+(.12+k*.3)+')';g.beginPath();g.ellipse(x,y,R,R*.7,0,0,7);g.fill();g.strokeStyle='rgba(255,90,60,.9)';g.lineWidth=2;g.stroke();g.fillStyle='rgba(255,60,40,.55)';g.beginPath();g.ellipse(x,y,R*k,R*.7*k,0,0,7);g.fill()}
  // cofre
  if(D.chest){const x=D.chest.x*TS-camx,y=D.chest.y*TS-camy;g.fillStyle=D.chest.open?'#6b4a22':'#b07a2c';g.fillRect(x-10,y-8,20,13);g.fillStyle='#e8c050';g.fillRect(x-10,y-8,20,4);g.fillRect(x-2,y-4,4,5);if(!D.chest.open){g.globalAlpha=.4+.3*Math.sin(t*5);g.fillStyle='#ffe9a0';g.beginPath();g.arc(x,y-2,16,0,7);g.fill();g.globalAlpha=1}}
  // barra del jefe
  const b=D.boss;if(b&&!b.dead&&b.hp>0){const bw=W*.6,bx=(W-bw)/2,by=H*.27;g.fillStyle='#000a';g.fillRect(bx-2,by-2,bw+4,12);g.fillStyle='#5a1010';g.fillRect(bx,by,bw,8);g.fillStyle='#e03a2a';g.fillRect(bx,by,bw*Math.max(0,b.hp/b.mhp),8);g.fillStyle='#fff';g.font='bold 8px sans-serif';g.textAlign='center';g.fillText((D.q?'Jefe de quest · ':'Guardián · ')+(b.nm||MT[b.t].n)+' Nv '+b.lv,W/2,by-4)}
 }catch(e){window.__err=(window.__err||'')+'dgf:'+e}};
function portal(x,y,t,c){g.save();g.translate(x,y);g.globalCompositeOperation='lighter';for(let i=0;i<3;i++){g.globalAlpha=.35-i*.08;g.strokeStyle=c;g.lineWidth=3-i*.7;g.beginPath();g.ellipse(0,-6,13-i*3+Math.sin(t*3+i)*1.2,19-i*4,t*.8*(i%2?1:-1)*.2,0,7);g.stroke()}
 g.globalAlpha=.25;g.fillStyle=c;g.beginPath();g.ellipse(0,-6,11,17,0,0,7);g.fill();g.restore();g.globalAlpha=1}
// iniciar
document.addEventListener('DOMContentLoaded',mkBtn);if(document.body)mkBtn();
const iv=setInterval(()=>{if(typeof META!=='undefined'&&META&&GR&&HB&&typeof zoneLv==='function'&&NO>0){clearInterval(iv);try{findEntrances();placeQuests()}catch(e){window.__err=(window.__err||'')+'ent:'+e}}},400);
const _fx2=drawFX;drawFX=function(camx,camy,dt){_fx2(camx,camy,dt);try{const D=DG;if(!D||D.pz!==1||D.g2&&P.x>BX+52)return;const T=D.trap;if(!T)return;
 for(let i=0;i<3;i++){const ph=(T.t+i*1.0)%3,on=ph>=2.4&&ph<2.9,wr=ph>=1.4&&ph<2.4,x=(BX+40+i*3)*TS-camx,y0=(BY+8)*TS-camy,h=15*TS;
  g.save();g.globalAlpha=on?.95:wr?.25+.35*((ph-1.4)):.2;g.fillStyle=on?'#ff3a2a':wr?'#ff7a3a':'#5a4a6a';g.fillRect(x,y0,TS,h);
  if(on){g.fillStyle='#fff';for(let k=0;k<30;k++){const yy=y0+k*TS*.5;g.beginPath();g.moveTo(x+2,yy+TS*.5);g.lineTo(x+TS/2,yy);g.lineTo(x+TS-2,yy+TS*.5);g.fill()}}g.restore()}}catch(e){window.__err=(window.__err||'')+'trp:'+e}};
const _fx3=drawFX;drawFX=function(camx,camy,dt){_fx3(camx,camy,dt);try{const D=DG;if(!D||D.pz<3||D.g2&&P.x>BX+52)return;const t=performance.now()/1000;g.save();
 if(D.pz===5){for(let ty=8;ty<=22;ty++)for(let tx=37;tx<=49;tx++){const safe=LSAFE.some(r=>tx>=r[0]&&tx<=r[2]&&ty>=r[1]&&ty<=r[3]);const x=(BX+tx)*TS-camx,y=(BY+ty)*TS-camy;if(safe){g.globalAlpha=.25;g.fillStyle='#d8d0c0'}else{g.globalAlpha=.55+.2*Math.sin(t*3+tx+ty);g.fillStyle='#ff4a1a'}g.fillRect(x,y,TS,TS)}}
 if(D.pz===3&&D.oak)for(const q of D.oak.pts){const x=q.x*TS-camx,y=q.y*TS-camy;g.globalAlpha=q.h?.35:1;g.fillStyle=q.h?'#3a2a20':'#7a3a1a';g.beginPath();g.arc(x,y-6,11,0,7);g.fill();g.strokeStyle=q.h?'#555':'#ff7a3a';g.lineWidth=2;g.stroke();if(!q.h&&q.t>0){g.beginPath();g.arc(x,y-6,15,-1.57,-1.57+q.t/1.3*6.283);g.strokeStyle='#ffe85a';g.stroke()}g.fillStyle='#fff';g.font='bold 10px sans-serif';g.textAlign='center';g.fillText(q.h?'✔':'🌳',x,y-2)}
 if(D.pz===4&&D.lev)for(const q of D.lev.L){const x=q.x*TS-camx,y=q.y*TS-camy;g.globalAlpha=1;g.fillStyle=q.on>0?'#2a6a3a':'#3a2a4a';g.beginPath();g.arc(x,y,11,0,7);g.fill();g.strokeStyle=q.on>0?'#7aff9a':'#a98adf';g.lineWidth=2;g.stroke();if(q.on>0){g.beginPath();g.arc(x,y,15,-1.57,-1.57+q.on/11*6.283);g.stroke()}g.fillStyle='#fff';g.font='bold 11px sans-serif';g.textAlign='center';g.fillText('⚡',x,y+4)}
 g.restore()}catch(e){window.__err=(window.__err||'')+'pz3:'+e}};
const _dm=dmgMon;dmgMon=function(m,d,c){if(m.inv){fxText(m.x,m.y-1.1,'¡Escudo!','#8cf');return}return _dm(m,d,c)};
window.DGX={K,enter,exit,get TG(){return TG},get DG(){return DG},get ENT(){return ENT}};
})();
