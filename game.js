import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, writeBatch, updateDoc, setDoc, serverTimestamp, collection, query, where, orderBy, limit, getDocs, getCountFromServer, getAggregateFromServer, sum, onSnapshot, runTransaction, addDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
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
 {k:'rank',n:'Ranking',x:270,y:760,w:110,h:70,c:'#1f1830',r:'#ffc94d',door:[325,852],board:1},
 {k:'retos',n:'Salón de Juegos',x:120,y:540,w:150,h:84,c:'#d9f2ff',r:'#5fe0b5',door:[195,648]}];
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
async function loadNeighbors(){try{const q=await getDocs(query(collection(db,'players'),orderBy('updated','desc'),limit(16)));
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
$('#b-start').onclick=()=>{snd();musicStart();show('s-create');buildCreator()};
$('#b-cont').onclick=()=>{snd();musicStart();enterCity()};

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
function open(html){if(typeof live!=='undefined'&&live&&!html.includes('id="lv"'))stopLive();SH.innerHTML='<button class="x" aria-label="Cerrar">×</button>'+html;M.classList.add('on');SH.querySelector('.x').onclick=close;snd(520)}
function close(){M.classList.remove('on');pkStop();stopLive()}
M.addEventListener('pointerdown',e=>{if(e.target===M)close()});
$('#nav').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.go)};
$('#act').onclick=()=>{if(near)go(near.k)};
function go(k){({vote:openVote,stadium:()=>openStadium(),shop:openShop,rank:openRank,me:openMe,retos:openRetos})[k]()}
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
function openStadium(ch){open('<span class="tag">'+(ch?'RETO':'ESTADIO')+'</span><h2 style="margin-top:8px">'+(ch?esc(ch.title):'Tanda de penales')+'</h2><p class="soft">'+(ch?esc(ch.sub):'Toca la cancha para patear cuando la flecha apunte lejos del portero. Cada gol suma 20 puntos a '+bInfo().n+'.')+'</p><canvas id="pk" width="720" height="960"></canvas><p class="soft" id="pkm" style="text-align:center;font-weight:700"></p>');
 const c=$('#pk'),g=c.getContext('2d');pk={c,g,shot:0,goals:0,aim:0,phase:'aim',t:0,kx:0,kdir:1,res:'',run:1,ch:ch||null};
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
 if(p.phase==='res'||p.phase==='done'){g.font='800 78px Poppins,sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText(p.phase==='done'?p.goals+' de 5':p.res,360,560);if(p.phase==='done'&&!p.busy){g.font='700 34px Poppins,sans-serif';g.fillText('Toca para jugar otra vez',360,630)}}
 requestAnimationFrame(pkLoop)}
function pkEnd(){const p=pk;p.phase='done';if(p.ch){p.busy=1;$('#pkm').textContent='Metiste '+p.goals+' de 5';const f=p.ch.done;p.ch=null;f(p.goals);return}const add=p.goals*20,cn=p.goals*5;S.pts+=add;S.coins+=cn;S.best=Math.max(S.best,p.goals);hud();$('#pkm').textContent='+'+add+' puntos para tu barrio · +'+cn+' monedas';if(cn)toast('+'+cn+' monedas');scheduleSave()}

/* ---------- música de fondo (sintetizada, sin archivos) ---------- */
let musOn=true,musTimer=null,musGain=null,musStep=0,musNext=0;
try{musOn=localStorage.getItem('oc-music')!=='off'}catch(e){}
const CH=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]];
const hz=m=>440*Math.pow(2,(m-69)/12);
function musNote(f,t,d,type,v){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.08,d/3));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(musGain);o.start(t);o.stop(t+d+.05)}
function musHat(t,v){const n=ac.sampleRate*.05,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='highpass';f.frequency.value=7000;g.gain.value=v;s.buffer=b;s.connect(f).connect(g).connect(musGain);s.start(t)}
function musTick(){if(!ac||!musGain)return;const spb=60/84/2;while(musNext<ac.currentTime+.4){const t=musNext,bar=Math.floor(musStep/8)%4,st=musStep%8,ch=CH[bar];
  if(st===0){ch.forEach(m=>musNote(hz(m),t,spb*8,'triangle',.05));musNote(hz(ch[0]-24),t,spb*3,'sine',.16)}
  if(st===4)musNote(hz(ch[0]-24),t,spb*3,'sine',.12);
  if(st%2===1)musHat(t,.05);
  if([0,3,5,6].includes(st)&&Math.random()<.75)musNote(hz(ch[(st+musStep)%4]+12),t,spb*1.6,'sine',.045);
  musNext+=spb;musStep++}}
function musicStart(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
 if(!musGain){musGain=ac.createGain();musGain.gain.value=musOn?.55:0;musGain.connect(ac.destination);musNext=ac.currentTime+.1;musTimer=setInterval(musTick,150)}}catch(e){}musLbl()}
function musLbl(){const b=$('#h-mus');if(b)b.textContent=musOn?'♪ On':'♪ Off'}
$('#h-mus').onclick=()=>{musOn=!musOn;try{localStorage.setItem('oc-music',musOn?'on':'off')}catch(e){}musicStart();if(musGain)musGain.gain.setTargetAtTime(musOn?.55:0,ac.currentTime,.2);musLbl()};
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else if(musOn)ac.resume()});

/* ---------- Salón de Juegos: retos y partidas entre vecinos ---------- */
const TRIVIA=[
 ['¿Cuántos barrios tiene Ciudad OnlyCrash?',['3','4','5','6'],1],
 ['¿Cómo se llama el barrio que "nunca duerme"?',['El Puerto','La Colina','Neón Norte','Barrio Coral'],2],
 ['¿Dónde se vota la historia del día?',['Estadio','Tienda','Ayuntamiento','Plaza'],2],
 ['¿Cuántas monedas da votar?',['5','10','15','50'],2],
 ['¿Cuántos puntos da cada gol en el estadio?',['5','10','20','100'],2],
 ['¿Cuánto cuesta la corona en la tienda?',['60','100','150','200'],3],
 ['¿Quién quiere comprar el estadio?',['El Licenciado','El Alcalde','Don Rulo','El Profe'],0],
 ['¿Cuál es el usuario del creador de la ciudad?',['@onlycrash','@o_nlycrash','@crash_city','@only.crash'],1],
 ['¿Qué barrio es "gente de mar, gente dura"?',['El Puerto','Neón Norte','La Colina','Barrio Coral'],0],
 ['¿Cuántos tiros tiene una tanda de penales?',['3','5','7','10'],1],
 ['¿Cuántos lados tiene un hexágono?',['5','6','7','8'],1],
 ['¿Cuál es el planeta más grande del sistema solar?',['Saturno','Tierra','Júpiter','Neptuno'],2],
 ['¿Cuántas patas tiene una araña?',['6','8','10','12'],1],
 ['¿Qué animal es el más rápido en tierra?',['León','Caballo','Guepardo','Galgo'],2],
 ['¿Cuántos minutos tiene una hora y media?',['60','90','100','150'],1],
 ['¿De qué color es la caja negra de un avión?',['Negra','Naranja','Roja','Gris'],1],
 ['¿Cuál es el océano más grande?',['Atlántico','Índico','Pacífico','Ártico'],2],
 ['¿Cuántos jugadores tiene un equipo de fútbol en la cancha?',['9','10','11','12'],2],
 ['¿Qué se derrite más rápido: hielo o chocolate al sol?',['El hielo','El chocolate','Igual','Ninguno'],0],
 ['¿Cuántos días tiene un año bisiesto?',['364','365','366','367'],2],
 ['¿Qué país tiene forma de bota?',['España','Italia','Chile','Grecia'],1],
 ['¿Cuántos colores tiene el arcoíris?',['5','6','7','8'],2],
 ['¿Cuál es el hueso más largo del cuerpo?',['Fémur','Tibia','Húmero','Columna'],0],
 ['¿Qué gas respiramos para vivir?',['Helio','Oxígeno','Nitrógeno','Hidrógeno'],1]];
const PRIZE={penales:20,trivia:20,gato:15,ppt:10};
const claimedKey='oc-claimed';
const claimedLocal=()=>{try{return JSON.parse(localStorage.getItem(claimedKey)||'[]')}catch(e){return[]}};
const markClaimed=id=>{try{const a=claimedLocal();a.push(id);localStorage.setItem(claimedKey,JSON.stringify(a.slice(-200)))}catch(e){}};
function prize(n,why){S.coins+=n;hud();coin();toast('+'+n+' monedas · '+why);scheduleSave()}
let live=null; // partida en vivo abierta
function stopLive(){if(live&&live.unsub)live.unsub();if(live&&live.waitId&&live.status==='waiting'){deleteDoc(doc(db,'matches',live.waitId)).catch(()=>{})}live=null}
function openRetos(){stopLive();
 open('<span class="tag">SALÓN DE JUEGOS</span><h2 style="margin-top:8px">Juega con otros vecinos</h2>'
 +'<div class="lbl">En vivo contra alguien conectado</div><div class="row"><button class="btn" id="q-gato" style="flex:1">Gato</button><button class="btn" id="q-ppt" style="flex:1">Piedra, papel o tijera</button></div>'
 +'<div class="lbl">Retar a un vecino por su apodo</div><input id="r-nick" maxlength="14" autocomplete="off" placeholder="Apodo del rival"><p class="err" id="r-err"></p>'
 +'<div class="row"><button class="btn alt" id="r-pen" style="flex:1">Reto de penales</button><button class="btn alt" id="r-tri" style="flex:1">Trivia en duelo</button></div>'
 +'<p class="soft">Tú juegas primero y tu rival tiene que superar tu marcador. El que gane se lleva monedas.</p>'
 +'<div class="lbl">Mis retos</div><div class="rk" id="r-list"><p class="soft">Cargando…</p></div>');
 $('#q-gato').onclick=()=>quickMatch('gato');$('#q-ppt').onclick=()=>quickMatch('ppt');
 const send=async type=>{const v=$('#r-nick').value.trim(),er=$('#r-err');er.textContent='';if(v.length<3){er.textContent='Escribe el apodo de tu rival.';return}
  if(v.toLowerCase()===S.name.toLowerCase()){er.textContent='No te puedes retar a ti mismo 😅';return}
  try{const n=await getDoc(doc(db,'names',v.toLowerCase()));if(!n.exists()){er.textContent='No existe ningún vecino con ese apodo.';return}
   const to=n.data().uid,p=await getDoc(doc(db,'players',to)),toName=p.exists()?p.data().name:v;
   playChallenge(type,'Reto contra '+toName,'Tú juegas primero. '+toName+' tendrá que superarte.',async score=>{
    try{await addDoc(collection(db,'challenges'),{type,from:uid,fromName:S.name,to,toName,fromScore:score,toScore:null,status:'open',seed:Math.floor(Math.random()*1e6),claimedFrom:false,claimedTo:false,created:serverTimestamp()});toast('Reto enviado a '+toName)}
    catch(e){toast('No se pudo enviar el reto')}setTimeout(openRetos,1400)})}
  catch(e){er.textContent='Sin conexión. Intenta de nuevo.'}};
 $('#r-pen').onclick=()=>send('penales');$('#r-tri').onclick=()=>send('trivia');
 loadChallenges()}
async function loadChallenges(){const el=$('#r-list');if(!el)return;
 try{const col=collection(db,'challenges');const [a,b]=await Promise.all([getDocs(query(col,where('to','==',uid),limit(20))),getDocs(query(col,where('from','==',uid),limit(20)))]);
  const rows=[];a.forEach(d=>rows.push([d.id,d.data(),'to']));b.forEach(d=>rows.push([d.id,d.data(),'from']));
  rows.sort((x,y)=>((y[1].created&&y[1].created.seconds)||0)-((x[1].created&&x[1].created.seconds)||0));
  el.innerHTML='';if(!rows.length){el.innerHTML='<p class="soft">Todavía no tienes retos. ¡Reta a alguien!</p>';return}
  rows.slice(0,12).forEach(([id,c,side])=>{const r=document.createElement('div');r.className='rrow';r.style.gridTemplateColumns='minmax(0,1fr) auto';
   const t=document.createElement('div'),rival=side==='to'?c.fromName:c.toName,kind=c.type==='penales'?'Penales':'Trivia';
   const b=document.createElement('button');b.className='btn';b.style.cssText='min-height:44px;padding:6px 12px;font-size:13px';
   let txt=kind+' vs '+rival+' · ';
   if(c.status==='open'){if(side==='to'){txt+='tu rival hizo '+c.fromScore+'/5';b.textContent='Jugar';b.onclick=()=>acceptChallenge(id,c)}else{txt+='hiciste '+c.fromScore+'/5, esperando…';b.style.display='none'}}
   else{const mine=side==='from'?c.fromScore:c.toScore,his=side==='from'?c.toScore:c.fromScore,res=mine>his?'Ganaste':mine<his?'Perdiste':'Empate';txt+=res+' '+mine+'–'+his;
    const claimed=side==='from'?c.claimedFrom:c.claimedTo,amt=mine>his?PRIZE[c.type]:mine===his?Math.round(PRIZE[c.type]/2):2;
    if(claimed||claimedLocal().includes(id)){b.textContent='Cobrado';b.className='btn alt';b.disabled=true}
    else{b.textContent='Cobrar '+amt;b.onclick=async()=>{b.disabled=true;try{await updateDoc(doc(db,'challenges',id),side==='from'?{claimedFrom:true}:{claimedTo:true});markClaimed(id);prize(amt,res);b.textContent='Cobrado';b.className='btn alt'}catch(e){b.disabled=false;toast('No se pudo cobrar, intenta otra vez')}}}}
   t.textContent=txt;r.append(t,b);el.append(r)})}
 catch(e){el.innerHTML='<p class="soft">No se pudieron cargar tus retos.</p>'}}
function playChallenge(type,title,sub,done){if(type==='penales')openStadium({title,sub,done});else openTrivia(title,sub,Math.floor(Math.random()*1e6),done)}
function acceptChallenge(id,c){const title='Reto de '+c.fromName,sub=c.fromName+' hizo '+c.fromScore+' de 5. ¡Supéralo!';
 const fin=async score=>{try{await updateDoc(doc(db,'challenges',id),{status:'done',toScore:score});const res=score>c.fromScore?'¡Ganaste el reto!':score<c.fromScore?'Perdiste el reto':'Empate';toast(res)}catch(e){toast('No se pudo guardar el resultado')}setTimeout(openRetos,1400)};
 if(c.type==='penales')openStadium({title,sub,done:fin});else openTrivia(title,sub,c.seed||1,fin)}
function openTrivia(title,sub,seed,done){let r=seed;const rn=()=>(r=(r*16807+11)%2147483647)/2147483647;
 const pool=TRIVIA.map((q,i)=>[rn(),i]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(x=>TRIVIA[x[1]]);
 open('<span class="tag">TRIVIA</span><h2 style="margin-top:8px">'+esc(title)+'</h2><p class="soft">'+esc(sub)+' 5 preguntas, 10 segundos cada una.</p><div id="tq"></div>');
 let i=0,score=0,timer=null;const tq=$('#tq');
 const next=()=>{clearInterval(timer);if(!$('#tq'))return;if(i>=pool.length){tq.innerHTML='';const h=document.createElement('h2');h.style.textAlign='center';h.textContent=score+' de 5';tq.append(h);done(score);return}
  const q=pool[i];tq.innerHTML='<p style="font-weight:700;margin:10px 0">'+(i+1)+'. '+esc(q[0])+'</p><div class="track" style="margin-bottom:12px"><i id="tt" style="width:100%;background:var(--gold)"></i></div><div class="vote" style="margin:0">'+q[1].map((o,k)=>'<button class="vbtn" data-k="'+k+'" style="padding-right:14px!important"><span><b>'+esc(o)+'</b></span></button>').join('')+'</div>';
  let left=100;timer=setInterval(()=>{left-=1;const tt=$('#tt');if(tt)tt.style.width=left+'%';if(left<=0){clearInterval(timer);i++;snd(200,.15,'sawtooth');next()}},100);
  tq.querySelector('.vote').onclick=e=>{const b=e.target.closest('.vbtn');if(!b)return;clearInterval(timer);const ok=+b.dataset.k===q[2];if(ok){score++;coin()}else snd(200,.15,'sawtooth');
   b.style.borderColor=ok?'var(--mint)':'var(--coral)';tq.querySelectorAll('.vbtn')[q[2]].style.borderColor='var(--mint)';tq.querySelector('.vote').onclick=null;i++;setTimeout(next,700)}};
 next()}

/* partidas en vivo (gato y piedra-papel-tijera) */
const STALE=90; // segundos sin movimiento = partida abandonada
const secs=ts=>ts&&ts.seconds?ts.seconds:0;
async function quickMatch(type){stopLive();
 open('<span class="tag">EN VIVO</span><h2 style="margin-top:8px">'+(type==='gato'?'Gato':'Piedra, papel o tijera')+'</h2><div id="lv"><p class="soft">Buscando rival…</p></div>');
 live={type,unsub:null,status:'searching'};const me=live;
 try{const now=Date.now()/1000;const qs=await getDocs(query(collection(db,'matches'),where('type','==',type),where('status','==','waiting'),limit(8)));
  let joined=null;
  for(const d of qs.docs){const v=d.data();if(v.a===uid||now-secs(v.updated)>STALE)continue;
   try{await runTransaction(db,async tx=>{const s=await tx.get(d.ref);const x=s.data();if(!x||x.status!=='waiting'||x.b)throw 0;tx.update(d.ref,{b:uid,bName:S.name,status:'playing',updated:serverTimestamp()})});joined=d.id;break}catch(e){}}
  if(live!==me)return;
  if(!joined){const base={type,a:uid,aName:S.name,b:null,bName:'',status:'waiting',turn:'a',winner:'',created:serverTimestamp(),updated:serverTimestamp()};
   if(type==='gato')base.board=[0,0,0,0,0,0,0,0,0];else Object.assign(base,{ca:'',cb:'',sa:0,sb:0,last:''});
   const ref=await addDoc(collection(db,'matches'),base);joined=ref.id;me.waitId=ref.id;me.status='waiting'}
  watch(joined,type)}
 catch(e){const lv=$('#lv');if(lv)lv.innerHTML='<p class="soft">No se pudo conectar. Intenta de nuevo.</p>'}}
function watch(id,type){const me=live;const ref=doc(db,'matches',id);me.id=id;
 me.unsub=onSnapshot(ref,s=>{if(live!==me)return;const m=s.data();if(!m)return;me.status=m.status;me.m=m;me.side=m.a===uid?'a':'b';render(me)},()=>{});
 me.tick=setInterval(()=>{if(live!==me){clearInterval(me.tick);return}if(me.m){render(me);if(me.m.status==='waiting'&&me.side==='a'&&(me.hb=(me.hb||0)+1)%6===0)updateDoc(ref,{updated:serverTimestamp()}).catch(()=>{})}},5000)}
function render(L){const lv=$('#lv');if(!lv)return;const m=L.m,side=L.side,opp=side==='a'?m.bName:m.aName;
 if(m.status==='waiting'){lv.innerHTML='<p class="soft">Esperando a que entre otro vecino… Comparte el juego para que alguien se conecte.</p>';return}
 const stale=m.status==='playing'&&Date.now()/1000-secs(m.updated)>STALE;
 const head='<p style="font-weight:700">Contra: <span id="lv-opp"></span></p>';
 if(m.type==='gato'){const myTurn=m.turn===side&&m.status==='playing';
  let h=head+'<p class="soft" id="lv-st"></p><div id="gb" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:300px;margin:10px auto">'
   +m.board.map((v,i)=>'<button class="opt" data-i="'+i+'" style="aspect-ratio:1;font-size:44px;font-weight:800;color:'+(v===1?'var(--coral)':'var(--mint)')+'">'+(v===1?'X':v===2?'O':'')+'</button>').join('')+'</div>';
  lv.innerHTML=h;$('#lv-opp').textContent=opp||'…';
  $('#lv-st').textContent=m.status==='done'?resultText(m,side):myTurn?'Tu turno ('+(side==='a'?'X':'O')+')':'Turno de tu rival…';
  $('#gb').onclick=e=>{const b=e.target.closest('button');if(!b||!myTurn)return;gatoMove(L,+b.dataset.i)}}
 else{const mine=side==='a'?m.ca:m.cb,ms=side==='a'?m.sa:m.sb,os=side==='a'?m.sb:m.sa;
  lv.innerHTML=head+'<p style="font-size:28px;font-weight:800;text-align:center;margin:6px 0">'+ms+' – '+os+'</p><p class="soft" id="lv-st" style="text-align:center"></p>'
   +'<div class="row" id="pp" style="justify-content:center">'+['piedra','papel','tijera'].map(k=>'<button class="opt" data-k="'+k+'" style="font-size:16px;min-width:92px'+(mine===k?';border-color:var(--coral)':'')+'">'+{piedra:'✊ Piedra',papel:'✋ Papel',tijera:'✌️ Tijera'}[k]+'</button>').join('')+'</div>';
  $('#lv-opp').textContent=opp||'…';
  $('#lv-st').textContent=m.status==='done'?resultText(m,side):(m.last?m.last+' · ':'')+(mine?'Esperando a tu rival…':'Elige. Gana el primero en llegar a 2.');
  $('#pp').onclick=e=>{const b=e.target.closest('button');if(!b||mine||m.status!=='playing')return;pptMove(L,b.dataset.k)}}
 if(m.status==='done')finishLive(L);
 else if(stale){const b=document.createElement('button');b.className='btn alt';b.style.width='100%';b.textContent='Tu rival se fue · cobrar victoria';b.onclick=()=>abandonWin(L);lv.append(b)}}
function resultText(m,side){return m.winner==='tie'?'¡Empate!':m.winner===side?'¡Ganaste! 🎉':'Perdiste esta vez'}
function finishLive(L){if(L.paid)return;L.paid=1;const m=L.m,side=L.side,id=L.id;if(claimedLocal().includes(id))return;markClaimed(id);
 const amt=m.winner==='tie'?Math.round(PRIZE[m.type]/2):m.winner===side?PRIZE[m.type]:2;prize(amt,m.winner==='tie'?'empate':m.winner===side?'ganaste':'por jugar');
 const lv=$('#lv');if(lv){const b=document.createElement('button');b.className='btn';b.style.cssText='width:100%;margin-top:10px';b.textContent='Jugar otra';b.onclick=()=>quickMatch(m.type);lv.append(b)}}
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
async function gatoMove(L,i){const ref=doc(db,'matches',L.id);
 try{await runTransaction(db,async tx=>{const m=(await tx.get(ref)).data();if(!m||m.status!=='playing'||m.turn!==L.side||m.board[i])throw 0;
  const bd=m.board.slice();bd[i]=L.side==='a'?1:2;let w='';for(const l of LINES){if(bd[l[0]]&&bd[l[0]]===bd[l[1]]&&bd[l[1]]===bd[l[2]])w=bd[l[0]]===1?'a':'b'}if(!w&&bd.every(x=>x))w='tie';
  tx.update(ref,{board:bd,turn:L.side==='a'?'b':'a',status:w?'done':'playing',winner:w,updated:serverTimestamp()})});snd(700)}catch(e){}}
const BEATS={piedra:'tijera',papel:'piedra',tijera:'papel'};
async function pptMove(L,k){const ref=doc(db,'matches',L.id);
 try{await runTransaction(db,async tx=>{const m=(await tx.get(ref)).data();if(!m||m.status!=='playing')throw 0;const mk=L.side==='a'?'ca':'cb',ok=L.side==='a'?'cb':'ca';if(m[mk])throw 0;
  const other=m[ok];if(!other){tx.update(ref,{[mk]:k,updated:serverTimestamp()});return}
  const ca=L.side==='a'?k:other,cb=L.side==='a'?other:k;let sa=m.sa,sb=m.sb,last;
  if(ca===cb)last='Los dos sacaron '+ca;else if(BEATS[ca]===cb){sa++;last=ca+' le gana a '+cb}else{sb++;last=cb+' le gana a '+ca}
  const w=sa>=2?'a':sb>=2?'b':'';tx.update(ref,{ca:'',cb:'',sa,sb,last:last.charAt(0).toUpperCase()+last.slice(1),status:w?'done':'playing',winner:w,updated:serverTimestamp()})});snd(700)}catch(e){}}
async function abandonWin(L){try{await updateDoc(doc(db,'matches',L.id),{status:'done',winner:L.side,updated:serverTimestamp()})}catch(e){toast('No se pudo, intenta otra vez')}}

/* ---------- arranque ---------- */
fetch('events.json',{cache:'no-store'}).then(r=>r.json()).then(e=>{EVENT=e;if(mode==='city')hud()}).catch(()=>{});
signInAnonymously(auth).catch(e=>{$('#load').textContent='No se pudo conectar. Revisa tu internet y recarga la página.'});
onAuthStateChanged(auth,async u=>{if(!u)return;uid=u.uid;
 try{const d=await getDoc(doc(db,'players',uid));if(d.exists()){const v=d.data();registered=true;Object.assign(S,{name:v.name,look:v.look,barrio:v.barrio,coins:v.coins,owned:v.owned,pts:v.pts,best:v.best});prevPts=S.pts;
   $('#b-cont').style.display='block';$('#b-cont').textContent='Seguir como '+v.name;$('#b-start').style.display='none'}}catch(e){console.warn(e)}
 $('#load').hidden=true;loadNeighbors()});
