import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, writeBatch, updateDoc, setDoc, serverTimestamp, collection, query, where, orderBy, limit, getDocs, getCountFromServer, getAggregateFromServer, sum } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app), db = getFirestore(app);
const $ = s => document.querySelector(s);
const cv = $('#cv'), cx = cv.getContext('2d');
const SKIN=['#ffd9b8','#f1b98a','#d39466','#a8693f','#6e4327'];
const SHIRT=['#ff5d5d','#ffc94d','#5fe0b5','#59a7ff','#b37bff','#f4f0ea','#2b2b38'];
const HCOL=['#2a1a12','#6b3f1f','#c98b3a','#f3d27a','#ff7aa8','#6fd0ff'];
const HAIR=['Corto','Rapado','Rizos','Coleta','Largo'];
const ACC=[['none','Nada',0],['gorra','Gorra',30],['lentes','Lentes',40],['audif','Audífonos',60],['corona','Corona',200]];
const BAR=[
 {id:'coral',n:'Barrio Coral',d:'Los más ruidosos de la ciudad',c:'#ff7a6e',g:'#3a2030'},
 {id:'neon',n:'Neón Norte',d:'Nunca duermen',c:'#c79bff',g:'#2a2140'},
 {id:'puerto',n:'El Puerto',d:'Gente de mar, gente dura',c:'#6fd0ff',g:'#1d2a3c'},
 {id:'colina',n:'La Colina',d:'Tranquilos… hasta que pierden',c:'#9be38a',g:'#22301f'}];
const BAD=['puta','puto','mierda','verga','pendej','culo','cono','pinga','chinga','marica','joto','nazi','hitler','sexo','porn','fuck','shit','bitch','nigg','idiota','estupid','imbecil','perra','zorra','pene','vagina','droga','narco','matar','muerte','violar','cabron','mamada','polla','gilipo','retrasad','kkk'];

let uid=null, registered=false, EVENT=null;
let S={name:'',look:{skin:1,shirt:0,hair:0,hcol:0,acc:'none'},barrio:null,coins:20,owned:['none'],pts:0,best:0};
let vote=null;

/* ---------- sonido ---------- */
let ac=null;
function snd(f=600,d=.08,type='sine',v=.08){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*1.5,ac.currentTime+d);g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const coin=()=>{snd(880,.07,'square',.04);setTimeout(()=>snd(1320,.12,'square',.04),70)};

/* ---------- personaje vectorial ---------- */
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)}
function drawChar(c,x,y,s,L,t,mov,dir,name,me){
 c.save();c.translate(x,y);c.scale(s,s);
 c.fillStyle='rgba(0,0,0,.32)';c.beginPath();c.ellipse(0,0,15,5,0,0,7);c.fill();
 const bob=mov?Math.abs(Math.sin(t*11))*2.2:Math.sin(t*2.2)*.7, sw=mov?Math.sin(t*11)*4:0;
 c.fillStyle='#2b2236';rr(c,-8,-15+Math.max(0,sw)*.5,6,15-Math.max(0,sw)*.5,3);c.fill();rr(c,2,-15+Math.max(0,-sw)*.5,6,15-Math.max(0,-sw)*.5,3);c.fill();
 const by=-bob, hc=HCOL[L.hcol]||HCOL[0], hy=-46+by;
 if(L.hair===4){c.fillStyle=hc;rr(c,-14,hy-4,28,26,9);c.fill()}
 if(L.hair===3){c.fillStyle=hc;c.beginPath();c.arc(-dir*13,hy+2,6,0,7);c.fill()}
 c.fillStyle=SHIRT[L.shirt]||SHIRT[0];rr(c,-12,-34+by,24,22,9);c.fill();
 c.save();c.clip();c.fillStyle='rgba(0,0,0,.18)';c.fillRect(4,-40+by,12,30);c.restore();
 c.fillStyle=SKIN[L.skin]||SKIN[0];c.beginPath();c.arc(0,hy,13.5,0,7);c.fill();
 c.save();c.clip();c.fillStyle='rgba(60,20,30,.16)';c.beginPath();c.arc(-9,hy,15,0,7);c.rect(30,-80,-60,100);c.fill('evenodd');c.restore();
 c.fillStyle=hc;
 if(L.hair===0||L.hair===3||L.hair===4){c.beginPath();c.arc(0,hy,14,Math.PI*1.02,Math.PI*1.98);c.fill();c.beginPath();c.ellipse(-dir*3,hy-9,12,6,0,0,7);c.fill()}
 if(L.hair===1){c.globalAlpha=.55;c.beginPath();c.arc(0,hy,13.6,Math.PI*1.08,Math.PI*1.92);c.fill();c.globalAlpha=1}
 if(L.hair===2){for(let i=0;i<7;i++){const a=Math.PI*(1.0+i/6);c.beginPath();c.arc(Math.cos(a)*11,hy+Math.sin(a)*11,6,0,7);c.fill()}}
 c.fillStyle='#231a2a';const ex=dir*2;c.beginPath();c.arc(-4.5+ex,hy+1,1.9,0,7);c.arc(4.5+ex,hy+1,1.9,0,7);c.fill();
 c.fillStyle='rgba(255,110,110,.35)';c.beginPath();c.arc(-8+ex,hy+5,2.4,0,7);c.arc(8+ex,hy+5,2.4,0,7);c.fill();
 if(L.acc==='gorra'){c.fillStyle='#ff5d5d';c.beginPath();c.arc(0,hy-2,14.5,Math.PI,0);c.fill();rr(c,dir>=0?0:-20,hy-5,20,5,3);c.fill()}
 if(L.acc==='lentes'){c.fillStyle='#1b1422';rr(c,-10+ex,hy-2,8,6,2);c.fill();rr(c,2+ex,hy-2,8,6,2);c.fill();c.fillRect(-2+ex,hy,4,1.5)}
 if(L.acc==='audif'){c.strokeStyle='#2b2b38';c.lineWidth=3;c.beginPath();c.arc(0,hy,15.5,Math.PI*1.05,Math.PI*1.95);c.stroke();c.fillStyle='#ffc94d';rr(c,-18,hy-4,6,11,3);c.fill();rr(c,12,hy-4,6,11,3);c.fill()}
 if(L.acc==='corona'){c.fillStyle='#ffc94d';c.beginPath();c.moveTo(-10,hy-9);c.lineTo(-10,hy-22);c.lineTo(-5,hy-15);c.lineTo(0,hy-24);c.lineTo(5,hy-15);c.lineTo(10,hy-22);c.lineTo(10,hy-9);c.closePath();c.fill();c.fillStyle='#ff5d5d';c.beginPath();c.arc(0,hy-13,2,0,7);c.fill()}
 c.restore();
 if(name){c.save();c.font='700 '+Math.round(11*Math.max(1,s))+'px Poppins,sans-serif';c.textAlign='center';const w=c.measureText(name).width+12,ty=y-70*s;
  c.fillStyle=me?'rgba(255,93,93,.92)':'rgba(20,12,30,.7)';rr(c,x-w/2,ty-12,w,17,8);c.fill();c.fillStyle='#fff';c.fillText(name,x,ty+1);c.restore()}
}

/* ---------- mundo ---------- */
const WW=1000,WH=1400;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const BLD=[
 {k:'vote',n:'Ayuntamiento',x:420,y:450,w:160,h:110,c:'#f4e3c9',r:'#ff5d5d',door:[500,585]},
 {k:'shop',n:'Tienda',x:610,y:560,w:120,h:84,c:'#ffe1a8',r:'#b37bff',door:[670,668]},
 {k:'rank',n:'Ranking',x:270,y:760,w:110,h:70,c:'#1f1830',r:'#ffc94d',door:[325,852],board:1}];
const STAD={x:500,y:1225,rx:210,ry:115,door:[500,1098]};
const solid=[];BLD.forEach(b=>solid.push([b.x,b.y,b.w,b.h]));solid.push([STAD.x-STAD.rx,STAD.y-STAD.ry+20,STAD.rx*2,STAD.ry*2-20]);
const inRoad=(x,y,p=0)=>Math.abs(x-500)<55+p||Math.abs(y-700)<55+p||Math.hypot(x-500,y-700)<150+p;
const hit=(x,y,w,h,p)=>solid.some(s=>x<s[0]+s[2]+p&&x+w>s[0]-p&&y<s[1]+s[3]+p&&y+h>s[1]-p);
const HOUSES=[],TREES=[],LAMPS=[];
for(let i=0;i<400&&HOUSES.length<34;i++){const w=60+rnd()*40,h=50+rnd()*30,x=30+rnd()*(WW-60-w),y=60+rnd()*(WH-60-h-120);
 if(inRoad(x+w/2,y+h/2,Math.max(w,h)/2+10)||hit(x,y,w,h,30))continue;
 const q=(x+w/2<500?0:1)+(y+h/2<700?0:2), bar=[3,1,2,0][q];
 HOUSES.push({x,y,w,h,c:['#f6d7c3','#e9d2ff','#cfe7ff','#dff3d2'][bar],r:BAR[bar].c,win:Math.floor(rnd()*3)+2});solid.push([x,y,w,h])}
for(let i=0;i<500&&TREES.length<60;i++){const x=20+rnd()*(WW-40),y=30+rnd()*(WH-180);if(inRoad(x,y,30)||hit(x-14,y-14,28,28,8))continue;TREES.push({x,y,s:.8+rnd()*.5})}
for(let y=80;y<WH-160;y+=150){LAMPS.push([440,y],[560,y])}
for(let x=80;x<WW;x+=150){if(Math.abs(x-500)>100)LAMPS.push([x,640],[x,760])}
const FLIES=Array.from({length:40},()=>({x:rnd()*WW,y:rnd()*WH,p:rnd()*7}));

/* ---------- vecinos: jugadores reales (posición simulada) + gente de la ciudad sin nombre ---------- */
const rl=()=>({skin:Math.floor(Math.random()*5),shirt:Math.floor(Math.random()*7),hair:Math.floor(Math.random()*5),hcol:Math.floor(Math.random()*6),acc:'none'});
const free=()=>{for(let i=0;i<50;i++){const x=40+Math.random()*(WW-80),y=40+Math.random()*(WH-200);if(!hit(x-10,y-10,20,20,6))return[x,y]}return[500,700]};
const mkWalker=(n,L)=>{const p=free();return{n,x:p[0],y:p[1],tx:p[0],ty:p[1],L,dir:1,mov:0,wait:Math.random()*3}};
let walkers=Array.from({length:6},()=>mkWalker('',rl()));
async function loadNeighbors(){try{const q=await getDocs(query(collection(db,'players'),orderBy('updated','desc'),limit(24)));
 const real=[];q.forEach(d=>{if(d.id!==uid){const v=d.data();if(v&&v.name&&v.look)real.push(mkWalker(v.name,v.look))}});
 walkers=real.concat(Array.from({length:Math.max(3,8-real.length)},()=>mkWalker('',rl())))}catch(e){}}

const P={x:500,y:620,tx:500,ty:620,dir:1,mov:0};
function step(o,sp,dt){const dx=o.tx-o.x,dy=o.ty-o.y,d=Math.hypot(dx,dy);if(d<3){o.mov=0;return true}
 const m=Math.min(d,sp*dt),nx=o.x+dx/d*m,ny=o.y+dy/d*m;o.mov=1;if(Math.abs(dx)>2)o.dir=dx>0?1:-1;
 const ok=(x,y)=>x>15&&x<WW-15&&y>20&&y<WH-15&&!hit(x-9,y-6,18,8,0);
 if(ok(nx,ny)){o.x=nx;o.y=ny}else if(ok(nx,o.y))o.x=nx;else if(ok(o.x,ny))o.y=ny;else{o.tx=o.x;o.ty=o.y;o.mov=0;return true}return false}

/* ---------- dibujar ---------- */
let W=0,H=0,DPR=1,cam={x:500,y:700},zoom=1,T=0,mode='intro';
function resize(){const r=cv.getBoundingClientRect();DPR=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;zoom=Math.max(.8,Math.min(1.5,W/400))}
new ResizeObserver(resize).observe(cv);resize();
function house(c,h){c.fillStyle='rgba(0,0,0,.28)';rr(c,h.x+8,h.y+10,h.w,h.h,10);c.fill();
 c.fillStyle=h.c;rr(c,h.x,h.y,h.w,h.h,10);c.fill();c.fillStyle='rgba(0,0,0,.12)';rr(c,h.x+h.w*.62,h.y,h.w*.38,h.h,10);c.fill();
 c.fillStyle=h.r;rr(c,h.x-4,h.y-6,h.w+8,h.h*.42,10);c.fill();c.fillStyle='rgba(255,255,255,.18)';rr(c,h.x-4,h.y-6,h.w+8,5,4);c.fill();
 for(let i=0;i<h.win;i++){const wx=h.x+10+i*((h.w-20)/h.win);c.fillStyle=(i+Math.floor(T*.2+h.x))%5?'#ffd77a':'#4a3a5a';rr(c,wx,h.y+h.h*.55,(h.w-20)/h.win-6,h.h*.25,3);c.fill()}}
function tree(c,t){c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(t.x+6,t.y+6,18*t.s,9*t.s,0,0,7);c.fill();c.fillStyle='#6b4a3a';c.fillRect(t.x-3,t.y-8,6,12);
 c.fillStyle='#3f8a5c';c.beginPath();c.arc(t.x,t.y-20*t.s,17*t.s,0,7);c.fill();c.fillStyle='#57a872';c.beginPath();c.arc(t.x-5*t.s,t.y-25*t.s,10*t.s,0,7);c.fill()}
function label(c,txt,x,y,size){c.font='800 '+size+'px Poppins,sans-serif';c.textAlign='center';const w=c.measureText(txt).width+18;c.fillStyle='rgba(20,12,30,.85)';rr(c,x-w/2,y-17,w,24,10);c.fill();c.fillStyle='#fff';c.fillText(txt,x,y)}
function bld(c,b){c.fillStyle='rgba(0,0,0,.3)';rr(c,b.x+10,b.y+12,b.w,b.h,12);c.fill();
 if(b.board){c.fillStyle='#6b4a3a';c.fillRect(b.x+20,b.y+b.h-4,8,30);c.fillRect(b.x+b.w-28,b.y+b.h-4,8,30)}
 c.fillStyle=b.c;rr(c,b.x,b.y,b.w,b.h,12);c.fill();c.fillStyle='rgba(0,0,0,.12)';rr(c,b.x+b.w*.65,b.y,b.w*.35,b.h,12);c.fill();
 if(b.board){c.fillStyle='#ffc94d';[0.6,1,0.4,.8].forEach((v,i)=>{c.fillRect(b.x+16+i*22,b.y+b.h-12-v*40,14,v*40)})}
 else{c.fillStyle=b.r;rr(c,b.x-6,b.y-10,b.w+12,30,10);c.fill();c.fillStyle='#4a2a3a';rr(c,b.door[0]-14,b.y+b.h-34,28,34,6);c.fill();
  const ww=(b.w-28)/3-10;[0,2].forEach(i=>{c.fillStyle='#ffd77a';rr(c,b.x+14+i*(b.w-28)/3,b.y+36,ww,22,4);c.fill()})}
 label(c,b.n,b.x+b.w/2,b.y-23,15)}
function stadium(c){const s=STAD;c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(s.x+10,s.y+14,s.rx,s.ry,0,0,7);c.fill();
 c.fillStyle='#e9e2f2';c.beginPath();c.ellipse(s.x,s.y,s.rx,s.ry,0,0,7);c.fill();c.fillStyle='#c9bfd9';c.beginPath();c.ellipse(s.x,s.y+8,s.rx-14,s.ry-12,0,0,7);c.fill();
 c.fillStyle='#3f9a62';c.beginPath();c.ellipse(s.x,s.y+10,s.rx-38,s.ry-34,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.ellipse(s.x,s.y+10,26,16,0,0,7);c.moveTo(s.x,s.y-s.ry+34);c.lineTo(s.x,s.y+s.ry-14);c.stroke();
 for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,lx=s.x+Math.cos(a)*(s.rx+6),ly=s.y+Math.sin(a)*(s.ry+6);c.fillStyle='#fff6d0';c.beginPath();c.arc(lx,ly,7,0,7);c.fill()}
 label(c,'Estadio',s.x,s.y-s.ry-13,16)}
function draw(){
 const c=cx;c.setTransform(DPR,0,0,DPR,0,0);c.fillStyle='#1c1328';c.fillRect(0,0,W,H);
 c.save();c.translate(W/2,H/2);c.scale(zoom,zoom);c.translate(-cam.x,-cam.y);
 BAR.forEach((b,i)=>{const q=[3,1,2,0].indexOf(i);c.fillStyle=b.g;c.fillRect(q%2?500:0,q<2?0:700,500,700)});
 c.fillStyle='#3b2f4a';c.fillRect(445,0,110,WH);c.fillRect(0,645,WW,110);c.beginPath();c.arc(500,700,150,0,7);c.fill();
 c.strokeStyle='rgba(255,230,180,.25)';c.lineWidth=4;c.setLineDash([22,18]);c.beginPath();c.moveTo(500,0);c.lineTo(500,550);c.moveTo(500,850);c.lineTo(500,WH);c.moveTo(0,700);c.lineTo(350,700);c.moveTo(650,700);c.lineTo(WW,700);c.stroke();c.setLineDash([]);
 c.fillStyle='#4a3c5c';c.beginPath();c.arc(500,700,70,0,7);c.fill();c.fillStyle='#59a7ff';c.beginPath();c.arc(500,700,44,0,7);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(500,700,10+Math.sin(T*3)*3,0,7);c.fill();
 BAR.forEach((b,i)=>{const q=[3,1,2,0].indexOf(i),x=q%2?750:250;c.font='800 22px Poppins,sans-serif';c.textAlign='center';c.fillStyle=b.c;c.globalAlpha=.85;c.fillText(b.n.toUpperCase(),x,q<2?40:WH-20);c.globalAlpha=1});
 stadium(c);
 const ents=[];HOUSES.forEach(h=>ents.push([h.y+h.h,()=>house(c,h)]));TREES.forEach(t=>ents.push([t.y,()=>tree(c,t)]));BLD.forEach(b=>ents.push([b.y+b.h,()=>bld(c,b)]));
 walkers.forEach(b=>ents.push([b.y,()=>drawChar(c,b.x,b.y,1,b.L,T+b.x,b.mov,b.dir,b.n,0)]));
 if(mode==='city')ents.push([P.y,()=>drawChar(c,P.x,P.y,1.1,S.look,T,P.mov,P.dir,S.name,1)]);
 ents.sort((a,b)=>a[0]-b[0]).forEach(e=>e[1]());
 if(mode==='city'&&P.mov){c.strokeStyle='rgba(255,201,77,.6)';c.lineWidth=3;c.beginPath();c.ellipse(P.tx,P.ty,12,5,0,0,7);c.stroke()}
 c.globalCompositeOperation='lighter';
 LAMPS.forEach(l=>{const g=c.createRadialGradient(l[0],l[1],0,l[0],l[1],80);g.addColorStop(0,'rgba(255,190,90,.35)');g.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=g;c.fillRect(l[0]-80,l[1]-80,160,160)});
 FLIES.forEach(f=>{const a=.4+.4*Math.sin(T*2+f.p);c.fillStyle='rgba(255,220,120,'+a+')';c.beginPath();c.arc(f.x+Math.sin(T*.5+f.p)*20,f.y+Math.cos(T*.4+f.p)*14,2.2,0,7);c.fill()});
 c.globalCompositeOperation='source-over';
 LAMPS.forEach(l=>{c.fillStyle='#fff1c4';c.beginPath();c.arc(l[0],l[1],4,0,7);c.fill()});
 c.restore()}

/* ---------- bucle ---------- */
let last=performance.now(),near=null;const keys={};
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
 walkers.forEach(b=>{if(b.wait>0){b.wait-=dt;b.mov=0;return}if(step(b,55,dt)){const p=Math.random()<.5?free():[b.x+(Math.random()-.5)*200,b.y+(Math.random()-.5)*200];b.tx=p[0];b.ty=p[1];b.wait=1+Math.random()*4}});
 if(mode==='city'){let kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),ky=(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0);if(kx||ky){P.tx=P.x+kx*30;P.ty=P.y+ky*30}
  step(P,140,dt);cam.x+=(P.x-cam.x)*Math.min(1,dt*5);cam.y+=(P.y-cam.y)*Math.min(1,dt*5);
  let n=null;BLD.concat([{k:'stadium',n:'Estadio',door:STAD.door}]).forEach(b=>{if(Math.hypot(P.x-b.door[0],P.y-b.door[1])<75)n=b});
  if(n!==near){near=n;const a=$('#act');if(n){a.textContent='Entrar: '+n.n;a.style.display='block'}else a.style.display='none'}}
 else{cam.x=500+Math.sin(T*.12)*260;cam.y=700+Math.cos(T*.09)*420}
 draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;keys[e.key.length===1?e.key.toLowerCase():e.key]=1});addEventListener('keyup',e=>{keys[e.key.length===1?e.key.toLowerCase():e.key]=0});
cv.addEventListener('pointerdown',e=>{if(mode!=='city')return;const r=cv.getBoundingClientRect();P.tx=cam.x+(e.clientX-r.left-W/2)/zoom;P.ty=cam.y+(e.clientY-r.top-H/2)/zoom});

/* ---------- guardado en la nube ---------- */
let lastWrite=0, saveTimer=null, saving=null, prevPts=0;
function scheduleSave(){clearTimeout(saveTimer);const ptsUp=S.pts>prevPts;const wait=Math.max(0,(ptsUp?11000:3500)-(Date.now()-lastWrite));saveTimer=setTimeout(doSave,wait+50)}
async function doSave(){if(!registered||!uid)return;if(saving){await saving;}
 saving=updateDoc(doc(db,'players',uid),{look:S.look,coins:S.coins,pts:S.pts,best:S.best,owned:S.owned,updated:serverTimestamp()})
  .then(()=>{lastWrite=Date.now();prevPts=S.pts}).catch(e=>{console.warn(e);toast('No se pudo guardar, reintentando…');setTimeout(scheduleSave,6000)}).finally(()=>{saving=null});
 return saving}
const waitSaved=()=>new Promise(r=>{const ck=()=>{if(!saving&&S.pts===prevPts)r();else setTimeout(ck,300)};ck()});

/* ---------- pantallas ---------- */
const show=id=>document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2000)}
$('#b-start').onclick=()=>{snd();show('s-create');buildCreator()};
$('#b-cont').onclick=()=>{snd();enterCity()};

const pv=$('#prev'),pc=pv.getContext('2d');
function drawPrev(){pc.setTransform(1,0,0,1,0,0);pc.clearRect(0,0,300,340);const g=pc.createRadialGradient(150,190,10,150,190,150);g.addColorStop(0,'rgba(255,190,90,.35)');g.addColorStop(1,'rgba(255,190,90,0)');pc.fillStyle=g;pc.fillRect(0,0,300,340);drawChar(pc,150,300,3.4,S.look,T,0,1,'',0);if(mode==='create')requestAnimationFrame(drawPrev)}
function swatches(el,arr,key){el.innerHTML=arr.map((c,i)=>'<button class="sw" aria-label="color '+(i+1)+'" data-i="'+i+'" style="background:'+c+'"></button>').join('');
 const upd=()=>el.querySelectorAll('.sw').forEach(b=>b.classList.toggle('sel',+b.dataset.i===S.look[key]));upd();
 el.onclick=e=>{const b=e.target.closest('.sw');if(!b)return;S.look[key]=+b.dataset.i;snd(500+S.look[key]*60);upd()}}
function opts(el,arr,cur,set,lock){el.innerHTML=arr.map((o,i)=>'<button class="opt" data-i="'+i+'">'+o+'</button>').join('');
 const upd=()=>el.querySelectorAll('.opt').forEach((b,i)=>{b.classList.toggle('sel',i===cur());if(lock)b.disabled=lock(i)});upd();
 el.onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;set(+b.dataset.i);snd(700);upd()}}
function buildCreator(){mode='create';const n=$('#nick');n.value=S.name;n.disabled=registered;$('#nwarn').textContent=registered?'Tu apodo ya quedó registrado.':'No uses tu nombre real. El apodo no se puede cambiar después.';
 $('#b-nick').textContent=registered?'Guardar y volver':'Elegir mi barrio';
 swatches($('#o-skin'),SKIN,'skin');swatches($('#o-shirt'),SHIRT,'shirt');swatches($('#o-hcol'),HCOL,'hcol');
 opts($('#o-hair'),HAIR,()=>S.look.hair,i=>S.look.hair=i);
 opts($('#o-acc'),ACC.map(a=>S.owned.includes(a[0])?a[1]:a[1]+' · '+a[2]+' monedas'),()=>ACC.findIndex(a=>a[0]===S.look.acc),i=>S.look.acc=ACC[i][0],i=>!S.owned.includes(ACC[i][0]));
 drawPrev()}
function checkNick(v){const raw=v.trim();if(raw.length<3)return'Mínimo 3 letras.';if(!/^[a-zA-Z0-9_.]+$/.test(raw))return'Solo letras, números, punto y guion bajo (sin espacios).';
 const n=raw.toLowerCase().replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t').replace(/[._]/g,'');
 if(BAD.some(b=>n.includes(b))||BAD.some(b=>raw.toLowerCase().includes(b)))return'Ese apodo no se permite. Elige otro.';return''}
$('#nick').oninput=()=>{$('#nerr').textContent=''};
$('#b-nick').onclick=async()=>{
 if(registered){scheduleSave();enterCity();return}
 const v=$('#nick').value.trim(),e=checkNick(v);if(e){$('#nerr').textContent=e;snd(200,.15,'sawtooth');return}
 const btn=$('#b-nick');btn.disabled=true;btn.textContent='Revisando…';
 try{const ex=await getDoc(doc(db,'names',v.toLowerCase()));if(ex.exists()&&ex.data().uid!==uid){$('#nerr').textContent='Ese apodo ya lo tiene otro vecino. Prueba otro.';snd(200,.15,'sawtooth');return}}
 catch(err){$('#nerr').textContent='Sin conexión. Revisa tu internet e intenta de nuevo.';return}
 finally{btn.disabled=false;btn.textContent='Elegir mi barrio'}
 S.name=v;snd();mode='barrio';show('s-barrio');buildBarrio()};
function buildBarrio(){const el=$('#o-barrio');el.innerHTML=BAR.map(b=>'<button class="bar" data-id="'+b.id+'" style="background:'+b.c+'"><b>'+b.n+'</b><span>'+b.d+'</span></button>').join('');
 el.onclick=e=>{const b=e.target.closest('.bar');if(!b)return;S.barrio=b.dataset.id;snd(600);el.querySelectorAll('.bar').forEach(x=>x.classList.toggle('sel',x===b));$('#b-go').disabled=false}}
$('#b-go').onclick=async()=>{const btn=$('#b-go');if(!uid){try{await signInAnonymously(auth);uid=auth.currentUser&&auth.currentUser.uid}catch(e){}}btn.disabled=true;btn.textContent='Creando tu vecino…';
 try{const bt=writeBatch(db),lower=S.name.toLowerCase();
  bt.set(doc(db,'names',lower),{uid});
  bt.set(doc(db,'players',uid),{name:S.name,nameLower:lower,barrio:S.barrio,look:S.look,coins:20,pts:0,best:0,owned:['none'],created:serverTimestamp(),updated:serverTimestamp()});
  await bt.commit();registered=true;lastWrite=Date.now();S.coins=20;S.pts=0;prevPts=0;enterCity();toast('+20 monedas de bienvenida');coin()}
 catch(e){console.warn(e);btn.disabled=false;btn.textContent='Entrar a la ciudad';show('s-create');buildCreator();$('#nerr').textContent=(e&&e.code==='permission-denied'?'Ese apodo ya lo tomó alguien o no se permite. Prueba otro.':'No se pudo crear tu vecino. Revisa tu internet e intenta de nuevo.')+' (código: '+((e&&(e.code||e.message))||'?')+(uid?'':' · sin sesión')+')'}};
const bInfo=()=>BAR.find(b=>b.id===S.barrio)||BAR[0];
function hud(){$('#h-coins').textContent=S.coins+' monedas';const b=bInfo(),h=$('#h-bar');h.innerHTML='<span class="dot" style="background:'+b.c+'"></span>';h.append(b.n);if(EVENT)$('#h-day').textContent='Día '+EVENT.day}
function enterCity(){mode='city';near=null;show('');['#hud','#nav'].forEach(s=>$(s).style.display='flex');hud();P.x=P.tx=420;P.y=P.ty=640;cam.x=P.x;cam.y=P.y;loadNeighbors()}

/* ---------- ventanas ---------- */
const M=$('#modal'),SH=$('#sheet');
function open(html){SH.innerHTML='<button class="x" aria-label="Cerrar">×</button>'+html;M.classList.add('on');SH.querySelector('.x').onclick=close;snd(520)}
function close(){M.classList.remove('on');pkStop()}
M.addEventListener('pointerdown',e=>{if(e.target===M)close()});
$('#nav').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.go)};
$('#act').onclick=()=>{if(near)go(near.k)};
function go(k){({vote:openVote,stadium:openStadium,shop:openShop,rank:openRank,me:openMe})[k]()}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function openVote(){
 if(!EVENT){open('<h2>Votación</h2><p class="soft">Hoy no hay votación abierta. Revisa los videos de @o_nlycrash.</p>');return}
 const E=EVENT;open('<span class="tag">DÍA '+esc(E.day)+' · VOTACIÓN</span><h2 style="margin-top:8px">'+esc(E.title)+'</h2><p class="soft">'+esc(E.text)+'</p><div class="vote"><button class="vbtn" data-v="0"><i class="fill"></i><span><b>A · '+esc(E.a[0])+'</b>'+esc(E.a[1])+'</span><span class="pc"></span></button><button class="vbtn" data-v="1"><i class="fill"></i><span><b>B · '+esc(E.b[0])+'</b>'+esc(E.b[1])+'</span><span class="pc"></span></button></div><p class="soft" id="vmsg">Vota y gana 15 monedas. El resultado sale en el próximo video de @o_nlycrash.</p>');
 const vcol=collection(db,'events','d'+E.day,'votes');
 const showRes=async()=>{try{const [a,b]=await Promise.all([0,1].map(ch=>getCountFromServer(query(vcol,where('choice','==',ch)))));const na=a.data().count,nb=b.data().count,t=Math.max(1,na+nb);
  SH.querySelectorAll('.vbtn').forEach((x,i)=>{const p=Math.round((i?nb:na)/t*100);x.querySelector('.fill').style.width=p+'%';x.querySelector('.pc').textContent=p+'%';x.classList.toggle('mine',vote===i)});
  const m=$('#vmsg');if(m)m.textContent='Ya votaste. '+((na+nb)===1?'Va 1 voto.':'Van '+(na+nb).toLocaleString('es')+' votos.')+' El resultado sale en el próximo video de @o_nlycrash.'}catch(e){}};
 if(vote===null){try{const v=await getDoc(doc(vcol,uid));if(v.exists())vote=v.data().choice}catch(e){}}
 if(vote!==null)showRes();
 SH.querySelector('.vote').onclick=async e=>{const b=e.target.closest('.vbtn');if(!b||vote!==null)return;const ch=+b.dataset.v;
  try{await setDoc(doc(vcol,uid),{choice:ch,at:serverTimestamp()});vote=ch;S.coins+=15;hud();coin();toast('+15 monedas por votar');scheduleSave();showRes()}
  catch(err){toast('Ya habías votado o no hay conexión');try{const v=await getDoc(doc(vcol,uid));if(v.exists()){vote=v.data().choice;showRes()}}catch(e){}}}}

function openShop(){open('<h2>Tienda</h2><p class="soft">Compra accesorios con tus monedas. Tienes <b>'+S.coins+'</b>.</p><div class="items" id="it"></div>');
 const el=$('#it');el.innerHTML=ACC.slice(1).map(a=>'<div class="item"><canvas width="180" height="180" data-a="'+a[0]+'"></canvas><b>'+a[1]+'</b><button class="btn'+(S.owned.includes(a[0])?' alt':'')+'" data-a="'+a[0]+'">'+(S.owned.includes(a[0])?(S.look.acc===a[0]?'Puesto':'Ponérmelo'):a[2]+' monedas')+'</button></div>').join('');
 el.querySelectorAll('canvas').forEach(c=>{const g=c.getContext('2d');drawChar(g,90,165,2.6,Object.assign({},S.look,{acc:c.dataset.a}),0,0,1,'',0)});
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=ACC.find(x=>x[0]===b.dataset.a);
  if(!S.owned.includes(a[0])){if(S.coins<a[2]){toast('Te faltan '+(a[2]-S.coins)+' monedas');snd(200,.15,'sawtooth');return}S.coins-=a[2];S.owned=S.owned.concat([a[0]]);coin();toast('¡Compraste '+a[1]+'!')}
  S.look.acc=a[0];hud();scheduleSave();openShop()}}

async function openRank(){open('<h2>Ranking</h2><p class="soft">El barrio ganador sale en los videos de @o_nlycrash.</p><div class="rk" id="rb"><p class="soft">Cargando…</p></div><div class="lbl">Mejores vecinos</div><div class="rk" id="rp"><p class="soft">Cargando…</p></div>');
 const pcol=collection(db,'players');
 getDocs(query(pcol,orderBy('pts','desc'),limit(10))).then(top=>{const rp=$('#rp');if(!rp)return;rp.innerHTML='';let i=0;
  top.forEach(d=>{const v=d.data();i++;const r=document.createElement('div');r.className='rrow'+(d.id===uid?' me':'');const a=document.createElement('span');a.textContent=i;const b=document.createElement('span');b.textContent=(v.name||'?')+(d.id===uid?' (tú)':'');const c=document.createElement('span');c.textContent=(v.pts||0)+' pts';r.append(a,b,c);rp.append(r)});
  if(!i)rp.innerHTML='<p class="soft">Todavía nadie ha jugado en el estadio. ¡Sé el primero!</p>'}).catch(()=>{const rp=$('#rp');if(rp)rp.innerHTML='<p class="soft">No se pudo cargar. Revisa tu conexión.</p>'});
 try{const sums=await Promise.all(BAR.map(b=>getAggregateFromServer(query(pcol,where('barrio','==',b.id)),{p:sum('pts')}).then(r=>[b,r.data().p||0])));
  sums.sort((a,b)=>b[1]-a[1]);const mx=Math.max(1,...sums.map(s=>s[1]));const rb=$('#rb');if(!rb)return;
  rb.innerHTML=sums.map((x,i)=>'<div class="rrow"><span>'+(i+1)+'</span><div><div>'+x[0].n+'</div><div class="track"><i style="width:'+(x[1]/mx*100)+'%;background:'+x[0].c+'"></i></div></div><span>'+Number(x[1]).toLocaleString('es')+'</span></div>').join('')}
 catch(e){const rb=$('#rb');if(rb)rb.innerHTML='<p class="soft">Los puntos de los barrios no cargaron. Intenta en un rato.</p>'}}

function openMe(){open('<h2></h2><canvas id="mec" width="300" height="320" style="width:150px;height:160px;display:block;margin:0 auto"></canvas><p class="soft" id="meinfo" style="text-align:center"></p><div style="display:grid;gap:10px;margin-top:12px"><button class="btn" id="b-edit">Cambiar mi look</button><a class="btn alt" style="text-align:center;text-decoration:none;display:flex;align-items:center;justify-content:center" href="https://www.tiktok.com/@o_nlycrash" target="_blank" rel="noopener">Ver la historia en TikTok</a></div>');
 SH.querySelector('h2').textContent=S.name;const g=$('#mec').getContext('2d');drawChar(g,150,300,3.2,S.look,0,0,1,'',0);
 $('#meinfo').textContent=bInfo().n+' · '+S.pts+' puntos · '+S.coins+' monedas · récord en penales: '+S.best+'/5';
 $('#b-edit').onclick=()=>{close();mode='create';['#hud','#nav','#act'].forEach(s=>$(s).style.display='none');show('s-create');buildCreator()}}

/* ---------- estadio: penales ---------- */
let pk=null;
function openStadium(){open('<span class="tag">ESTADIO</span><h2 style="margin-top:8px">Tanda de penales</h2><p class="soft">Toca la cancha para patear cuando la flecha apunte lejos del portero. Cada gol suma 20 puntos a '+bInfo().n+'.</p><canvas id="pk" width="720" height="960"></canvas><p class="soft" id="pkm" style="text-align:center;font-weight:700"></p>');
 const c=$('#pk'),g=c.getContext('2d');pk={c,g,shot:0,goals:0,aim:0,phase:'aim',t:0,kx:0,kdir:1,res:'',run:1};
 c.addEventListener('pointerdown',async()=>{if(!pk)return;if(pk.phase==='aim'){pk.phase='fly';pk.tx=pk.aim;pk.t=0;snd(180,.12,'triangle',.12);const r=Math.random();pk.kt=r<.35?Math.sin(pk.tx*.55)*560/220+(Math.random()-.5)*.4:(Math.random()*1.4-.7)}
  else if(pk.phase==='done'&&!pk.busy){pk.busy=1;$('#pkm').textContent='Guardando tus puntos…';await waitSaved();if(pk){pk.busy=0;pkStart()}}});pkStart();requestAnimationFrame(pkLoop)}
function pkStart(){Object.assign(pk,{shot:0,goals:0,phase:'aim',t:0,res:''});$('#pkm').textContent='Tiro 1 de 5'}
function pkStop(){if(pk)pk.run=0;pk=null}
function pkLoop(){if(!pk||!pk.run)return;const p=pk,g=p.g,Wd=720,Hd=960;p.t+=1/60;
 for(let i=0;i<8;i++){g.fillStyle=i%2?'#2f7d50':'#368a59';g.fillRect(0,i*120,Wd,120)}
 const gl=120,gr=600,gt=150,gb=330;g.fillStyle='rgba(255,255,255,.12)';g.fillRect(gl,gt,gr-gl,gb-gt);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=2;for(let x=gl;x<gr;x+=24){g.beginPath();g.moveTo(x,gt);g.lineTo(x,gb);g.stroke()}for(let y=gt;y<gb;y+=24){g.beginPath();g.moveTo(gl,y);g.lineTo(gr,y);g.stroke()}
 g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.moveTo(gl,gb);g.lineTo(gl,gt);g.lineTo(gr,gt);g.lineTo(gr,gb);g.stroke();g.lineWidth=4;g.strokeRect(60,gb,600,180);
 if(p.phase==='aim'){p.aim=Math.sin(p.t*2.6);p.kx+=p.kdir*.012;if(Math.abs(p.kx)>.55)p.kdir*=-1}
 let kx=p.kx;if(p.phase==='fly'||p.phase==='res'){const k=Math.min(1,p.t*2.2);kx=p.kx+(p.kt-p.kx)*k}
 const kcx=360+kx*220;drawChar(g,kcx,gb-2,2.6,{skin:2,shirt:1,hair:1,hcol:0,acc:'gorra'},p.t,0,1,'',0);
 const bx0=360,by0=820;let bx=bx0,by=by0,bs=26;
 if(p.phase==='aim'){g.save();g.translate(bx0,by0);g.rotate(p.aim*.55);g.fillStyle='rgba(255,93,93,.95)';g.beginPath();g.moveTo(0,-230);g.lineTo(-22,-180);g.lineTo(-8,-180);g.lineTo(-8,-40);g.lineTo(8,-40);g.lineTo(8,-180);g.lineTo(22,-180);g.closePath();g.fill();g.restore()}
 if(p.phase==='fly'){const k=Math.min(1,p.t*1.8),tx=360+Math.sin(p.tx*.55)*560;bx=bx0+(tx-bx0)*k;by=by0+(240-by0)*k;bs=26-k*10;
  if(k>=1){const inGoal=bx>gl+10&&bx<gr-10, saved=Math.abs(bx-kcx)<62;const goal=inGoal&&!saved;p.res=goal?'¡GOOOL!':(inGoal?'¡Atajada!':'¡Afuera!');if(goal){p.goals++;coin()}else snd(160,.25,'sawtooth',.06);p.phase='res';p.t=0;p.bx=bx}}
 if(p.phase==='res'){bx=p.bx;by=240;bs=16;if(p.t>1.2){p.shot++;if(p.shot>=5){pkEnd()}else{p.phase='aim';p.t=0;p.kx=0;$('#pkm').textContent='Tiro '+(p.shot+1)+' de 5 · goles: '+p.goals}}}
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(bx+4,by+bs*.8,bs,bs*.35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(bx,by,bs,0,7);g.fill();g.fillStyle='#2b2236';g.beginPath();g.arc(bx-bs*.25,by-bs*.2,bs*.32,0,7);g.fill();
 if(p.phase==='res'||p.phase==='done'){g.font='800 78px Poppins,sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText(p.phase==='done'?p.goals+' de 5':p.res,360,560);if(p.phase==='done'){g.font='700 34px Poppins,sans-serif';g.fillText('Toca para jugar otra vez',360,630)}}
 requestAnimationFrame(pkLoop)}
function pkEnd(){const p=pk;p.phase='done';const add=p.goals*20,cn=p.goals*5;S.pts+=add;S.coins+=cn;S.best=Math.max(S.best,p.goals);hud();$('#pkm').textContent='+'+add+' puntos para tu barrio · +'+cn+' monedas';if(cn)toast('+'+cn+' monedas');scheduleSave()}

/* ---------- arranque ---------- */
fetch('events.json',{cache:'no-store'}).then(r=>r.json()).then(e=>{EVENT=e;if(mode==='city')hud()}).catch(()=>{});
signInAnonymously(auth).catch(e=>{$('#load').textContent='No se pudo conectar. Revisa tu internet y recarga la página.'});
onAuthStateChanged(auth,async u=>{if(!u)return;uid=u.uid;
 try{const d=await getDoc(doc(db,'players',uid));if(d.exists()){const v=d.data();registered=true;Object.assign(S,{name:v.name,look:v.look,barrio:v.barrio,coins:v.coins,owned:v.owned,pts:v.pts,best:v.best});prevPts=S.pts;
   $('#b-cont').style.display='block';$('#b-cont').textContent='Seguir como '+v.name;$('#b-start').style.display='none'}}catch(e){console.warn(e)}
 $('#load').hidden=true;loadNeighbors()});
