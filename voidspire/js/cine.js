/* ============================================================
   MODO CINE — herramienta interna para grabar videos. Solo se carga con ?cine=1.
   No cambia nada del juego público: sin esa dirección este archivo ni se descarga.
   Un guion JSON (ver voidspire/cine/LEEME.md) manda sobre la cámara, los actores y el reloj.
   El reloj es virtual: cada cuadro avanza 1/fps exacto, así que el video sale sin lag aunque el equipo vaya lento.
   ============================================================ */
(function(){
const CINE=window.CINE={on:false};
window.__simPause=true;window.CINE_NOPLATE=true;
let clock=1000;performance.now=()=>clock;          /* reloj virtual (el juego lo usa para brillos y respiración) */
const ease={lin:u=>u,in:u=>u*u,out:u=>1-(1-u)*(1-u),inout:u=>u*u*(3-2*u),in3:u=>u*u*u,out3:u=>1-Math.pow(1-u,3),inout3:u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2};
const E=n=>ease[n||'inout']||ease.inout,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const px=t=>(t+.5)*TS,pos=a=>Array.isArray(a)?[px(a[0]),px(a[1])]:null;

let S=null;          /* estado del guion cargado */
CINE.kinds=()=>Object.keys(ANIM.K||{});

const css=document.createElement('style');css.textContent='body.cine>*:not(canvas#c){display:none!important}';document.head.appendChild(css);

/* ---------- actores ---------- */
function mkMob(id,def){
  const m=MOBS[id];if(!m)throw new Error('monstruo desconocido: '+id);
  const lv=def.lv||m.lv&&m.lv[0]||5,hp0=Math.round((20+lv*9)*m.hp),x=px(def.tx),y=px(def.ty);
  const b={mob:id,sp:null,lv,shiny:false,x,y,hp:hp0,max:hp0,base:0,vx:0,vy:0,t:0,flash:0,frozen:true,flee:0,bob:Math.random()*6,lvl:LV.id,homeL:LV,st:'idle',stun:0,tele:null,cdE:9,kx:0,ky:0,aggro:0,ph:0,dir:def.dir||'s',n:0,id:null,cine:1,spw:{lv:[lv,lv],x0:x,x1:x+1,y0:y,y1:y+1}};
  wild.push(b);return b}
function mkPeer(name,def){
  const lk=def.look||null;
  return {id:'cine_'+name,n:name,k:(def.race||hero.race)+'_'+(def.g||hero.g),w:def.w===undefined?hero.eq.weapon:def.w,lk,x:px(def.tx),y:px(def.ty),dir:def.dir||'s',ph:0,mvNow:false,seen:1e12,exp:1e15,cs:null}}
function ref(n){return n==='hero'?S.A.hero:S.A[n]}
function xy(a){const o=a.o;return[o.x,o.y]}
function faceDir(o,dx,dy){o.yaw=Math.atan2(dy,dx);o.dir=(Math.abs(dx)>Math.abs(dy)*.5)?(dx>=0?'e':'w'):(dy>=0?'s':'n')}
function target(t){if(Array.isArray(t))return pos(t);const a=ref(t);return a?xy(a):null}

/* acciones por actor, en orden */
function startAct(a,act){
  const o=a.o,A=Object.assign({},act),mob=a.type==='mob';
  const done=()=>true;
  if(A.move||A.path){
    const pts=(A.path||[A.move]).map(p=>Array.isArray(p)?pos(p):target(p));let i=0;const sp=A.speed||(mob?110:150);let tt=0;
    const dur=A.dur;let from=[o.x,o.y],totalLen=0,p0=from;pts.forEach(p=>{totalLen+=Math.hypot(p[0]-p0[0],p[1]-p0[1]);p0=p});
    const spd=dur?totalLen/dur:sp;
    return dg=>{let rem=spd*dg;
      while(rem>0&&i<pts.length){const p=pts[i],dx=p[0]-o.x,dy=p[1]-o.y,d=Math.hypot(dx,dy);
        if(d<=rem){o.x=p[0];o.y=p[1];rem-=d;i++}else{o.x+=dx/d*rem;o.y+=dy/d*rem;faceDir(o,dx,dy);rem=0}}
      a.mv=i<pts.length;if(!mob){o.mvNow=a.mv;o.ph=(o.ph||0)+dg*(spd/190)*6.2}
      if(a.type==='hero'){hero.moving=a.mv;hero.phase+=dg*(spd/190)*6.2}
      return i>=pts.length}}
  if(A.wait!==undefined){let t=0;return dg=>{t+=dg;return t>=A.wait}}
  if(A.until!==undefined)return()=>S.vt>=A.until;
  if(A.face!==undefined){const t=target(A.face);if(t)faceDir(o,t[0]-o.x,t[1]-o.y);else if('nsew'.includes(A.face)){o.dir=A.face;o.yaw={e:0,s:Math.PI/2,w:Math.PI,n:-Math.PI/2}[A.face]}return done}
  if(A.say!==undefined){const dur=A.dur||2.4;S.bubbles.push({a,txt:A.say,t0:S.vt,t1:S.vt+dur,c:A.c});return done}
  if(A.fx){fx(A,a);return done}
  if(A.hurt!==undefined){hurtAct(a,A.from);return done}
  if(A.die!==undefined){dieAct(a,A.from);return done}
  if(A.remove!==undefined){removeActor(a);return done}
  if(A.anim||A.attack!==undefined){
    const tg=A.attack!==undefined&&A.attack!==true&&A.attack!==false?target(A.attack):(A.at?target(A.at):null);
    if(tg)faceDir(o,tg[0]-o.x,tg[1]-o.y);
    const ang=tg?Math.atan2(tg[1]-o.y,tg[0]-o.x):({e:0,s:Math.PI/2,w:Math.PI,n:-Math.PI/2}[o.dir]);
    const kind=A.anim||'slashA',d=A.d||(ANIM.K[kind]&&ANIM.K[kind].d)||.34;
    if(mob){const dx=(tg?tg[0]-o.x:Math.cos(ang)),dy=(tg?tg[1]-o.y:Math.sin(ang)),dd=Math.hypot(dx,dy)||1;o.an={k:'strike',t0:T0,d:MOBS[o.mob].boss?.42:.32,ax:dx/dd,ay:dy/dd*.75,rg:0,boss:MOBS[o.mob].boss?1:0}}
    else ANIM.playOn(o,kind,{ang,d,c:A.c});
    if(A.hit){const v=ref(A.hit);if(v){const w=(A.delay||d*.45);S.later.push({t:S.gt+w,f:()=>{hurtAct(v,a);if(A.dmg!==false){const tx=String(A.dmg||Math.round(8+Math.random()*20));floaters.push({x:v.o.x,y:v.o.y-60,t:0,txt:tx,c:A.dc||'#ffd24a'});S.pops.push({x:v.o.x,y:v.o.y,txt:tx,t0:S.vt,c:A.dc||'#ffd24a'})}if(A.fx)fx({fx:A.fx,at:A.hit,c:A.c},a)}})}}
    return A.hold?(()=>{A.hold-=1/S.fps;return A.hold<=0}):done}
  throw new Error('acción desconocida: '+JSON.stringify(act))}

function hurtAct(a,from){const o=a.o,f=from?target(from):null,hx=hero.x,hy=hero.y;
  if(a.type==='mob'){if(f){hero.x=f[0];hero.y=f[1]}ANIM.hurt(o,1.2);hero.x=hx;hero.y=hy;o.flash=.14}
  else{o.hurt=.3;if(a.type==='hero')hero.hurt=.3}}
function dieAct(a,from){const f=from?target(from):null,hx=hero.x,hy=hero.y;
  if(a.type==='mob'){if(f){hero.x=f[0];hero.y=f[1]}ANIM.die(a.o);hero.x=hx;hero.y=hy;removeActor(a,true)}
  else a.o.dead=1}
function removeActor(a,keep){if(keep)a.diedAt=S.gt;if(a.type==='mob'){const i=wild.indexOf(a.o);if(i>=0)wild.splice(i,1)}else if(a.type==='peer'){const i=S.peers.indexOf(a.o);if(i>=0)S.peers.splice(i,1)}if(!keep)a.gone=1;if(keep)a.gone=1}
function fx(A,a){const t=A.at?target(A.at):(a?xy(a):[hero.x,hero.y]);if(!t)return;const c=A.c||'#ffffff',r=A.r||60;
  if(CINE.r3)CINE.r3.fx(A.fx,t[0],t[1],c,r);
  switch(A.fx){case'puff':VFX.puff(t[0],t[1]-10,c,A.n||12,r);break;case'shock':VFX.shock(t[0],t[1],r*3,c);break;case'rune':VFX.rune(t[0],t[1],r*2,c,.6);break;case'stars':VFX.stars(t[0],t[1]-60);break;case'shake':VFX.shake(A.amp||5,A.dur||.3);break;
    default:try{VFX[A.fx](t[0],t[1],c)}catch(e){throw new Error('efecto desconocido: '+A.fx)}}}

/* ---------- cámara ---------- */
function camSet(c){S.cam.x=c.x;S.cam.y=c.y;S.cam.z=c.z}
function camEvent(ev){const C=ev.cam,cur={x:S.cam.x,y:S.cam.y,z:S.cam.z};
  if(C.shake){VFX.shake(C.shake[0],C.shake[1]);return}
  S.drv=null;
  if(C.cut){const p=C.cut==='hero'?[hero.x,hero.y]:target(C.cut);S.cam.x=p[0]+(C.ox||0)*TS;S.cam.y=p[1]+(C.oy||0)*TS;if(C.z)S.cam.z=C.z;S.follow=null;return}
  if(C.follow!==undefined){S.follow={who:C.follow,ox:(C.ox||0)*TS,oy:(C.oy||0)*TS,k:C.k===undefined?5:C.k,z:C.z,zk:C.zk||3};if(C.k===0||C.snap)S.follow.snap=1;return}
  S.follow=null;
  if(C.to!==undefined||C.zoom!==undefined){const p=C.to!==undefined?(C.to==='hero'?[hero.x,hero.y]:target(C.to)):[cur.x,cur.y];
    S.drv={t0:S.vt,dur:C.dur||2,from:cur,to:{x:p[0]+(C.ox||0)*TS,y:p[1]+(C.oy||0)*TS,z:C.zoom||C.z||cur.z},e:E(C.ease)};return}
  if(C.orbit){const O=C.orbit,ctr=O.around==='hero'?null:target(O.around);
    S.drv={orbit:1,t0:S.vt,dur:O.dur||4,around:O.around,ctr,r:(O.r||3)*TS,a0:(O.from||0)*Math.PI/180,turns:O.turns===undefined?.5:O.turns,sq:O.squash||.6,z0:cur.z,z1:O.z||cur.z,e:E(O.ease||'lin')}}}
function camTick(dg,dt){
  const d=S.drv;
  if(d){const u=clamp((S.vt-d.t0)/d.dur,0,1),k=d.e(u);
    if(d.orbit){const c=d.ctr||(d.around==='hero'?[hero.x,hero.y]:xy(ref(d.around))),an=d.a0+d.turns*2*Math.PI*k;
      S.cam.x=c[0]+Math.cos(an)*d.r;S.cam.y=c[1]+Math.sin(an)*d.r*d.sq;S.cam.z=d.z0+(d.z1-d.z0)*k}
    else{S.cam.x=d.from.x+(d.to.x-d.from.x)*k;S.cam.y=d.from.y+(d.to.y-d.from.y)*k;S.cam.z=d.from.z+(d.to.z-d.from.z)*k}
    if(u>=1)S.drv=null}
  else if(S.follow){const f=S.follow,a=f.who==='hero'?{o:hero}:ref(f.who);if(a){const tx=a.o.x+f.ox,ty=a.o.y+f.oy,k=f.snap?1:1-Math.exp(-f.k*dt);S.cam.x+=(tx-S.cam.x)*k;S.cam.y+=(ty-S.cam.y)*k;if(f.z)S.cam.z+=(f.z-S.cam.z)*(1-Math.exp(-f.zk*dt))}}
  /* no salir del mapa (si el mapa es más chico que la vista, se queda centrado) */
  if(S.clamp){const hw=W/2/S.cam.z,hh=H/2/S.cam.z,WP=LV.w*TS,HP=LV.h*TS;S.cam.x=WP<hw*2?WP/2:clamp(S.cam.x,hw,WP-hw);S.cam.y=HP<hh*2?HP/2:clamp(S.cam.y,hh,HP-hh)}}

/* ---------- carga ---------- */
CINE.load=function(sc){
  const o=sc.out||{};S={sc,fps:o.fps||30,vt:0,gt:0,fr:0,ts:1,tsD:null,bars:{v:sc.bars||0,d:null},fade:{v:0,c:'#000',d:null},cam:{x:0,y:0,z:1.5},drv:null,follow:null,A:{},peers:[],bubbles:[],pops:[],later:[],tl:(sc.tl||[]).slice().sort((a,b)=>a.t-b.t),ti:0,clamp:sc.clamp!==false};
  S.total=Math.round((sc.dur||10)*S.fps);
  window.CINE_NOPLATE=!sc.names;document.body.classList.add('cine');const ld=document.getElementById('loading');if(ld)ld.style.display='none';
  const q=sc.hero||{};
  if(q.race)hero.race=q.race;if(q.g)hero.g=q.g;if(q.name)hero.name=q.name;if(q.set!==undefined){applyPreset(hero.eq,+q.set);syncEq()}
  if(sc.mood!==undefined)mood=+sc.mood;
  const st=sc.start||{tx:LV.start.x/TS,ty:LV.start.y/TS};
  goTo(sc.level||LV.id,px(st.tx),px(st.ty),true);fade=0;fadeDir=0;
  if(sc.npcs===false&&LV.npcs&&LV.npcs.length){LV._npcs=LV.npcs;LV.npcs=[]}
  wild.splice(0,wild.length);                 /* sin monstruos sueltos: solo salen los de tu guion */
  hero.tut=99;hero.x=px(st.tx);hero.y=px(st.ty);hero.dir=st.dir||'s';hero.hp=hero.mhp;hero.inv=1e9;hero.target=null;
  S.A.hero={type:'hero',o:hero,q:[],cur:null,mv:false};
  for(const[n,d]of Object.entries(sc.actors||{})){
    if(d.mob)S.A[n]={type:'mob',o:mkMob(d.mob,d),q:[],cur:null};
    else{const p=mkPeer(n,d);S.peers.push(p);S.A[n]={type:'peer',o:p,q:[],cur:null}}}
  ONL.list=()=>S.peers;
  for(const[n,list]of Object.entries(sc.script||{})){const a=ref(n);if(!a)throw new Error('actor sin definir: '+n);a.q=list.slice()}
  const c0=sc.cam0||{};const p0=c0.at?pos(c0.at):[hero.x,hero.y];S.cam={x:p0[0],y:p0[1],z:c0.z||1.5};
  camSet(S.cam);chunkBudget=1e4;CS=2;
  CINE.on=true;stepWorld(0);render();render();
  return{frames:S.total,fps:S.fps,w:cv.width,h:cv.height}};

/* un paso del mundo (dg = segundos de juego) */
function stepWorld(dg){
  hero.vx=0;hero.vy=0;hero.hp=hero.mhp;hero.inv=1e9;hero.dodgeT=0;
  const ox=hero.x,oy=hero.y;update(dg);hero.x=ox;hero.y=oy;hero.moving=false}

CINE.frame=function(){
  if(!S)throw new Error('falta CINE.load');
  const dt=1/S.fps;let r;
  /* eventos de la línea de tiempo */
  while(S.ti<S.tl.length&&S.tl[S.ti].t<=S.vt+1e-9){const ev=S.tl[S.ti++];
    if(ev.cam)camEvent(ev);
    if(ev.cam3&&CINE.r3)CINE.r3.event(ev,S);
    if(ev.speed!==undefined){const v=typeof ev.speed==='object'?ev.speed:{to:ev.speed,dur:0};S.tsD={t0:S.vt,dur:v.dur||0,from:S.ts,to:v.to,e:E(v.ease)};if(!v.dur)S.ts=v.to}
    if(ev.bars!==undefined){const v=typeof ev.bars==='object'?ev.bars:{to:ev.bars,dur:0};S.bars.d={t0:S.vt,dur:v.dur||0,from:S.bars.v,to:v.to};if(!v.dur)S.bars.v=v.to}
    if(ev.fade!==undefined){const v=typeof ev.fade==='object'?ev.fade:{to:ev.fade,dur:0};if(v.c)S.fade.c=v.c;S.fade.d={t0:S.vt,dur:v.dur||0,from:S.fade.v,to:v.to};if(!v.dur)S.fade.v=v.to}
    if(ev.fx)fx(ev,ev.actor?ref(ev.actor):null);
    if(ev.say!==undefined){const a=ref(ev.actor||'hero');S.bubbles.push({a,txt:ev.say,t0:S.vt,t1:S.vt+(ev.dur||2.4),c:ev.c})}}
  if(S.tsD){const u=S.tsD.dur?clamp((S.vt-S.tsD.t0)/S.tsD.dur,0,1):1;S.ts=S.tsD.from+(S.tsD.to-S.tsD.from)*S.tsD.e(u);if(u>=1)S.tsD=null}
  for(const k of['bars','fade']){const d=S[k].d;if(d){const u=d.dur?clamp((S.vt-d.t0)/d.dur,0,1):1;S[k].v=d.from+(d.to-d.from)*u;if(u>=1)S[k].d=null}}
  /* tiempo de juego (cámara lenta afecta a actores y partículas, no a la cámara) */
  const dg=dt*S.ts;S.gt+=dg;clock+=dt*1000*S.ts;
  for(const a of Object.values(S.A)){if(a.gone)continue;let guard=0;
    while(guard++<8){if(!a.cur){if(!a.q.length)break;a.cur=startAct(a,a.q.shift())}
      const fin=a.cur(dg);if(fin)a.cur=null;else break}
    if(!a.cur&&a.type==='hero')hero.moving=false}
  for(let i=S.later.length-1;i>=0;i--)if(S.gt>=S.later[i].t){const f=S.later[i].f;S.later.splice(i,1);f()}
  const hp=[hero.x,hero.y,hero.phase,S.A.hero.mv];stepWorld(dg);hero.x=hp[0];hero.y=hp[1];hero.phase=hp[2];hero.moving=!!hp[3];
  camTick(dg,dt);cam.x=S.cam.x;cam.y=S.cam.y;cam.z=S.cam.z;cam.tz=S.cam.z;
  chunkBudget=1e4;if(CINE.r3)CINE.r3.draw(S,dt,dg);else render();overlay();
  S.vt+=dt;S.fr++;return S.fr<S.total};

/* barras negras, fundidos y globos de texto (se dibujan sobre el cuadro final) */
let OUT=null;
function overlay(){
  if(!OUT||OUT.width!==cv.width||OUT.height!==cv.height){OUT=document.createElement('canvas');OUT.width=cv.width;OUT.height=cv.height}
  const c=OUT.getContext('2d'),w=cv.width,h=cv.height;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);c.drawImage(CINE.r3?CINE.r3.canvas:cv,0,0);
  for(let i=S.bubbles.length-1;i>=0;i--){const b=S.bubbles[i];if(S.vt>b.t1||b.a.gone){S.bubbles.splice(i,1);continue}if(S.vt<b.t0)continue;
    let z=cam.z*DPR,x=(b.a.o.x-cam.x)*z+w/2,y=(b.a.o.y-cam.y)*z+h/2-(b.a.type==='mob'?mobH(b.a.o):78)*z,fs=Math.round(15*z);
    if(CINE.r3){const P=CINE.r3.proj(b.a.o,1.9);if(!P)continue;x=P.x;y=P.y;fs=Math.round(w*.032)}
    const a=clamp(Math.min((S.vt-b.t0)/.15,(b.t1-S.vt)/.2),0,1);
    c.save();c.globalAlpha=a;c.font='700 '+fs+'px system-ui';c.textAlign='center';c.textBaseline='middle';
    const tw=c.measureText(b.txt).width,pw=tw+fs*1.2,ph=fs*1.9;
    c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='#111';c.lineWidth=Math.max(2,fs*.12);c.beginPath();c.roundRect(x-pw/2,y-ph-fs*.6,pw,ph,fs*.7);c.fill();c.stroke();
    c.beginPath();c.moveTo(x-fs*.4,y-fs*.62);c.lineTo(x,y);c.lineTo(x+fs*.4,y-fs*.62);c.closePath();c.fill();c.stroke();
    c.fillStyle='#111';c.fillText(b.txt,x,y-fs*.6-ph/2+fs*.06);c.restore()}
  if(CINE.r3)for(let i=S.pops.length-1;i>=0;i--){const p=S.pops[i],u=(S.vt-p.t0)/1.1;if(u>1){S.pops.splice(i,1);continue}const P=CINE.r3.proj({x:p.x,y:p.y},1.6+u*.7);if(!P)continue;c.save();c.globalAlpha=1-u*u;c.font='800 '+Math.round(w*.05)+'px system-ui';c.textAlign='center';c.lineWidth=Math.round(w*.008);c.strokeStyle='#000';c.strokeText(p.txt,P.x,P.y);c.fillStyle=p.c;c.fillText(p.txt,P.x,P.y);c.restore()}
  if(S.fade.v>0){c.globalAlpha=clamp(S.fade.v,0,1);c.fillStyle=S.fade.c;c.fillRect(0,0,w,h);c.globalAlpha=1}
  if(S.bars.v>0){const bh=Math.round(h*S.bars.v);c.fillStyle='#000';c.fillRect(0,0,w,bh);c.fillRect(0,h-bh,w,bh)}}
/* modo 3D (prueba): carga three.js y la escena 3D del mapa */
CINE.load3d=async function(sc){const info=CINE.load(sc);if(!window.__c3){await new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/cine3d.js?'+Date.now();s.onload=ok;s.onerror=()=>no(new Error('no cargó cine3d.js'));document.head.appendChild(s)})}await CINE.r3init(S);return info};
CINE.jpeg=q=>OUT.toDataURL('image/jpeg',q||.93).split(',')[1];
CINE.png=()=>OUT.toDataURL('image/png').split(',')[1];
CINE.info=()=>S&&{bars:S.bars.v,fade:S.fade.v,bub:S.bubbles.length,vt:S.vt,fr:S.fr,total:S.total,ts:S.ts,cam:S.cam,w:cv.width,h:cv.height,level:LV.id};
})();
