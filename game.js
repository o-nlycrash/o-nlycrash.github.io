import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged, GoogleAuthProvider, linkWithPopup, signInWithPopup, EmailAuthProvider, linkWithCredential, signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, writeBatch, updateDoc, setDoc, serverTimestamp, collection, query, where, orderBy, limit, getDocs, getCountFromServer, getAggregateFromServer, sum, onSnapshot, runTransaction, addDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-functions.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app), db = getFirestore(app), fns = getFunctions(app, "us-central1");
const $ = s => document.querySelector(s);
const cv = $('#cv'), cx = cv.getContext('2d');
const SKIN=['#ffd9b8','#f1b98a','#d39466','#a8693f','#6e4327'];
const SHIRT=['#ff5d5d','#ffc94d','#5fe0b5','#59a7ff','#b37bff','#f4f0ea','#2b2b38'];
const HCOL=['#2a1a12','#6b3f1f','#c98b3a','#f3d27a','#ff7aa8','#6fd0ff'];
const HAIR=['Corto','Rapado','Rizos','Coleta','Largo'];
const ACC=[['none','Nada',0,''],['gorra','Gorra',100,''],['lentes','Lentes',150,''],['audif','Audífonos',250,''],['corona','Corona',800,''],
 ['capa','Capa de héroe',2500,'+10% monedas y +10% de tope diario'],['alas','Alas de neón',3500,'+2 de energía en el gimnasio'],['aura','Aura de fuego',4500,'+10% puntos por gol'],['diamante','Corona de diamante',9000,'+20% monedas y +20% de tope diario']];
const ACCK=ACC.map(a=>a[0]);
const has=k=>S.owned.includes(k);
const coinMult=()=>1+(has('capa')?.1:0)+(has('diamante')?.2:0);
const ptsMult=()=>has('aura')?1.1:1;
const BAR=[
 {id:'coral',n:'Barrio Coral',d:'Los más ruidosos de la ciudad',c:'#ff7a6e',g:'#3a2030'},
 {id:'neon',n:'Neón Norte',d:'Nunca duermen',c:'#c79bff',g:'#2a2140'},
 {id:'puerto',n:'El Puerto',d:'Gente de mar, gente dura',c:'#6fd0ff',g:'#1d2a3c'},
 {id:'colina',n:'La Colina',d:'Tranquilos… hasta que pierden',c:'#9be38a',g:'#22301f'}];
const BAD=['puta','puto','mierda','verga','pendej','culo','cono','pinga','chinga','marica','joto','nazi','hitler','sexo','porn','fuck','shit','bitch','nigg','idiota','estupid','imbecil','perra','zorra','pene','vagina','droga','narco','matar','muerte','violar','cabron','mamada','polla','gilipo','retrasad','kkk'];

let uid=null, registered=false, EVENT=null;
let S={name:'',look:{skin:1,shirt:0,hair:0,hcol:0,acc:'none'},barrio:null,coins:20,owned:['none'],pts:0,best:0,stats:{pot:0,pun:0,ref:0},energy:5,eday:'',furn:[],pet:null,fam:'',rpg:null,loot:{},cday:0,cearn:0,paidSeen:0};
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
 if(L.acc==='aura'){const g=c.createRadialGradient(0,-30,4,0,-30,38);g.addColorStop(0,'rgba(255,140,40,.55)');g.addColorStop(1,'rgba(255,60,20,0)');c.fillStyle=g;c.beginPath();c.arc(0,-30,38+2*Math.sin(t*8),0,7);c.fill()}
 if(L.acc==='alas'){c.save();for(const sg of[-1,1]){c.fillStyle='rgba(120,220,255,.75)';c.beginPath();c.moveTo(sg*6,-28);c.quadraticCurveTo(sg*34,-62+3*Math.sin(t*6),sg*30,-18);c.quadraticCurveTo(sg*22,-24,sg*6,-20);c.fill()}c.restore()}
 if(L.acc==='capa'){c.fillStyle='#d6283c';c.beginPath();c.moveTo(-11,-32);c.lineTo(11,-32);c.lineTo(15+Math.sin(t*5)*2,-4);c.lineTo(-15,-4);c.closePath();c.fill()}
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
 if(L.acc==='diamante'){c.fillStyle='#7fe7ff';c.beginPath();c.moveTo(-11,hy-9);c.lineTo(-11,hy-24);c.lineTo(-5,hy-16);c.lineTo(0,hy-27);c.lineTo(5,hy-16);c.lineTo(11,hy-24);c.lineTo(11,hy-9);c.closePath();c.fill();c.fillStyle='#ffffff';c.beginPath();c.arc(0,hy-14,2.4,0,7);c.fill();c.fillStyle='rgba(127,231,255,.35)';c.beginPath();c.arc(0,hy-18,16,0,7);c.fill()}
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
 {k:'retos',n:'Salón de Juegos',x:120,y:540,w:150,h:84,c:'#d9f2ff',r:'#5fe0b5',door:[195,648]},
 {k:'dungeon',n:'Mazmorras',x:150,y:300,w:170,h:110,c:'#4a3c5c',r:'#1b1422',door:[235,420]},
 {k:'gym',n:'Gimnasio',x:740,y:820,w:140,h:84,c:'#ffe0e0',r:'#ff5d5d',door:[810,928]}];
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
function drawHouse(c,h){c.fillStyle='rgba(0,0,0,.28)';rr(c,h.x+8,h.y+10,h.w,h.h,10);c.fill();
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
 const ents=[];HOUSES.forEach(h=>ents.push([h.y+h.h,()=>drawHouse(c,h)]));TREES.forEach(t=>ents.push([t.y,()=>tree(c,t)]));BLD.forEach(b=>ents.push([b.y+b.h,()=>bld(c,b)]));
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
function loop(now){if(typeof DG!=='undefined'&&DG){last=now;requestAnimationFrame(loop);return}const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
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
let dirty=false;
const gapNeeded=()=>Math.max(0,(S.pts>prevPts?11000:3500)-(Date.now()-lastWrite));
function scheduleSave(){dirty=true;clearTimeout(saveTimer);saveTimer=setTimeout(()=>doSave().catch(()=>{}),gapNeeded()+50)}
async function doSave(){if(!registered||!uid)return;while(saving){try{await saving}catch(e){}}
 dayRoll();dirty=false;
 saving=updateDoc(doc(db,'players',uid),{look:S.look,coins:S.coins,pts:S.pts,best:S.best,owned:S.owned,stats:S.stats,energy:S.energy,eday:S.eday,furn:S.furn,pet:S.pet,fam:S.fam,rpg:rp(),loot:S.loot||{},cday:S.cday,cearn:S.cearn,paidSeen:S.paidSeen||0,updated:serverTimestamp()})
  .then(()=>{lastWrite=Date.now();prevPts=S.pts}).catch(e=>{console.warn(e);dirty=true;toast('No se pudo guardar, reintentando…');setTimeout(scheduleSave,6000);throw e}).finally(()=>{saving=null});
 return saving}
// guarda ya lo pendiente (respetando el tiempo mínimo entre guardados)
async function flushSave(force){clearTimeout(saveTimer);while(saving){try{await saving}catch(e){}}if(!dirty&&!force)return;
 const w=gapNeeded();if(w>0)await new Promise(r=>setTimeout(r,w+80));await doSave()}

/* ---------- economía: tope diario de monedas ganadas jugando ----------
   Las monedas compradas con dinero real NO cuentan para el tope. Las reglas de Firestore revisan lo mismo. */
const DAYN=()=>Math.floor(Date.now()/864e5);
function dayRoll(){const d=DAYN();if((S.cday||0)<d){S.cday=d;S.cearn=0}}
function dailyCap(){const l=Math.min(rp().lvl,60);return Math.floor((800+20*l)*(10+(has('capa')?1:0)+(has('diamante')?2:0))/10)}
function earnLeft(){dayRoll();return Math.max(0,dailyCap()-(S.cearn||0))}
// suma monedas ganadas jugando (con bonificación) sin pasar el tope del día; devuelve lo que sí se cobró
function earn(n,noMult){n=Math.round(n*(noMult?1:coinMult()));const g=Math.max(0,Math.min(n,earnLeft(),600));S.cearn=(S.cearn||0)+g;S.coins+=g;return g}
const capLine=()=>'<p class="soft" style="font-size:13px">Hoy ganaste <b>'+(dailyCap()-earnLeft()).toLocaleString('es-MX')+' / '+dailyCap().toLocaleString('es-MX')+'</b> monedas jugando. El tope sube con tu nivel y se reinicia cada día.</p>';
function capToast(){toast('🔒 Llegaste al tope de monedas de hoy. Tu botín se guarda: véndelo mañana')}
// todas las compras pasan por aquí: primero guarda lo pendiente y luego la compra sola (así lo piden las reglas)
let buying=false;
async function buy(price,apply,okMsg){if(buying){toast('Espera, guardando tu compra…');return false}
 if(S.coins<price){toast('Te faltan '+(price-S.coins).toLocaleString('es-MX')+' monedas');snd(200,.15,'sawtooth');return false}
 buying=true;const bak=JSON.stringify({coins:S.coins,owned:S.owned,furn:S.furn,pet:S.pet,fam:S.fam,rpg:S.rpg,look:S.look});
 try{if(dirty||Date.now()-lastWrite<3500)toast('Guardando…');await flushSave();S.coins-=price;apply();hud();await flushSave(true);coin();if(okMsg)toast(okMsg);return true}
 catch(e){Object.assign(S,JSON.parse(bak));hud();toast('No se pudo completar la compra. Intenta otra vez');return false}
 finally{buying=false}}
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
function enterCity(){setTimeout(()=>{if(mode==='city'&&!DG&&rp().lvl===1&&!rp().xp)toast('⚔️ ¡Las mazmorras te esperan! Toca Mazmorras abajo')},4500);if(!isSaved()&&(S.pts>0||S.coins>40||S.owned.length>1))setTimeout(()=>toast('⚠️ Guarda tu personaje en Más → Mi perfil'),2500);mode='city';near=null;show('');['#hud','#nav'].forEach(s=>$(s).style.display='flex');hud();P.x=P.tx=420;P.y=P.ty=640;cam.x=P.x;cam.y=P.y;loadNeighbors()}

/* ---------- ventanas ---------- */
const M=$('#modal'),SH=$('#sheet');
function open(html){if(typeof live!=='undefined'&&live&&!html.includes('id="lv"'))stopLive();SH.innerHTML='<button class="x" aria-label="Cerrar">×</button>'+html;M.classList.add('on');SH.querySelector('.x').onclick=close;snd(520)}
function close(){M.classList.remove('on');pkStop();stopLive()}
M.addEventListener('pointerdown',e=>{if(e.target===M)close()});
$('#nav').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.go)};
$('#act').onclick=()=>{if(near)go(near.k)};
function go(k){const f=({dungeon:openDungeons,vote:openVote,stadium:()=>openStadium(),shop:openShop,rank:openRank,me:openMe,retos:openRetos,house:()=>openHouse(uid,S.name),visit:openVisit,pet:openPet,gym:openGym,family:openFamily,more:openMore,catch:openCatch,memory:openMemory})[k];if(f)f()}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function openVote(){
 if(!EVENT){open('<h2>Votación</h2><p class="soft">Hoy no hay votación abierta. Revisa los videos de @o_nlycrash.</p>');return}
 const E=EVENT;open('<span class="tag">DÍA '+esc(E.day)+' · VOTACIÓN</span><h2 style="margin-top:8px">'+esc(E.title)+'</h2><p class="soft">'+esc(E.text)+'</p><div class="vote"><button class="vbtn" data-v="0"><i class="fill"></i><span><b>A · '+esc(E.a[0])+'</b>'+esc(E.a[1])+'</span><span class="pc"></span></button><button class="vbtn" data-v="1"><i class="fill"></i><span><b>B · '+esc(E.b[0])+'</b>'+esc(E.b[1])+'</span><span class="pc"></span></button></div><p class="soft" id="vmsg">Vota y gana 15 monedas. El resultado sale en el próximo video de @o_nlycrash.</p>');
 const vcol=collection(db,'events','d'+E.day,'votes');
 const showRes=async()=>{try{const [a,b]=await Promise.all([0,1].map(ch=>getCountFromServer(query(vcol,where('choice','==',ch)))));const na=a.data().count,nb=b.data().count,t=Math.max(1,na+nb);
  SH.querySelectorAll('.vbtn').forEach((x,i)=>{const p=Math.round((i?nb:na)/t*100);x.querySelector('.fill').style.width=p+'%';x.querySelector('.pc').textContent=p+'%';x.classList.toggle('mine',vote===i)});
  const m=$('#vmsg');if(m)m.textContent='Ya votaste. '+((na+nb)===1?'Va 1 voto.':'Van '+(na+nb).toLocaleString('es-MX')+' votos.')+' El resultado sale en el próximo video de @o_nlycrash.'}catch(e){}};
 if(vote===null){try{const v=await getDoc(doc(vcol,uid));if(v.exists())vote=v.data().choice}catch(e){}}
 if(vote!==null)showRes();
 SH.querySelector('.vote').onclick=async e=>{const b=e.target.closest('.vbtn');if(!b||vote!==null)return;const ch=+b.dataset.v;
  try{await setDoc(doc(vcol,uid),{choice:ch,at:serverTimestamp()});vote=ch;const g=earn(15,1);hud();coin();toast(g?'+'+g+' monedas por votar':'¡Gracias por votar!');scheduleSave();showRes()}
  catch(err){toast('Ya habías votado o no hay conexión');try{const v=await getDoc(doc(vcol,uid));if(v.exists()){vote=v.data().choice;showRes()}}catch(e){}}}}

function openShop(){open('<h2>Tienda</h2><p class="soft">Tienes <b>'+S.coins+'</b> monedas. Los objetos premium dan bonificaciones aunque no los traigas puestos.</p><div class="items" id="it"></div>'
 +'<div class="lbl">Muebles para tu casa</div><p class="soft">Se compran en <b>Mi casa → Muebles</b>.</p>'
 +'<div class="lbl">Comprar monedas</div>'+capLine()+'<div class="items" id="packs">'+PACKS.map(x=>'<div class="item">'+(x.tag?'<span class="tag" style="font-size:11px">'+x.tag+'</span>':'')+'<b style="font-size:22px;color:var(--gold);display:block">'+x.coins.toLocaleString('es-MX')+'</b><span class="soft">monedas'+(x.extra?' · <b style="color:var(--mint)">'+x.extra+'</b>':'')+'</span><button class="btn" data-pack="'+x.id+'">$'+x.usd+' USD</button></div>').join('')+'</div>'
 +'<p class="soft" style="font-size:12px">Las monedas compradas no cuentan para el tope diario. Si eres menor de edad, pide permiso a tus papás antes de comprar. <a href="#" id="terms" style="color:var(--mint)">Términos y reembolsos</a></p>');
 $('#packs').onclick=e=>{const b=e.target.closest('[data-pack]');if(b)buyPack(b.dataset.pack,b)};
 $('#terms').onclick=e=>{e.preventDefault();openTerms()};
 const el=$('#it');el.innerHTML=ACC.slice(1).map(a=>'<div class="item"><canvas width="180" height="180" data-a="'+a[0]+'"></canvas><b>'+a[1]+'</b>'+(a[3]?'<span class="soft" style="display:block;font-size:12px;color:var(--mint)">'+a[3]+'</span>':'')+'<button class="btn'+(has(a[0])?' alt':'')+'" data-a="'+a[0]+'">'+(has(a[0])?(S.look.acc===a[0]?'Puesto':'Ponérmelo'):a[2].toLocaleString('es-MX')+' monedas')+'</button></div>').join('');
 el.querySelectorAll('canvas').forEach(c=>{const g=c.getContext('2d');drawChar(g,90,165,2.6,Object.assign({},S.look,{acc:c.dataset.a}),0,0,1,'',0)});
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=ACC.find(x=>x[0]===b.dataset.a);
  if(!has(a[0])){buy(a[2],()=>{S.owned=S.owned.concat([a[0]]);S.look.acc=a[0]},'¡Compraste '+a[1]+'!').then(ok=>{if(ok)openShop()});return}
  S.look.acc=a[0];hud();scheduleSave();openShop()}}

/* ---------- monedas con dinero real (Stripe Checkout + Cloud Functions) ---------- */
const PACKS=[{id:'p399',coins:2500,usd:'3.99'},{id:'p999',coins:7000,usd:'9.99',extra:'+12%'},{id:'p1999',coins:15500,usd:'19.99',extra:'+24%',tag:'POPULAR'},{id:'p4999',coins:42000,usd:'49.99',extra:'+34%',tag:'MEJOR VALOR'}];
async function buyPack(id,b){if(!isSaved()){toast('Primero guarda tu personaje con correo en Más → Mi perfil, así no pierdes lo que compres');return}
 const t=b.textContent;b.disabled=true;b.textContent='Abriendo pago…';
 try{const r=await httpsCallable(fns,'crearPago')({pack:id});location.href=r.data.url}
 catch(e){console.warn(e);b.disabled=false;b.textContent=t;toast(e&&e.code==='functions/resource-exhausted'?e.message:e&&e.code==='functions/not-found'||e&&e.code==='functions/internal'?'La compra de monedas estará lista muy pronto':'No se pudo abrir el pago. Intenta otra vez')}}
// las monedas pagadas las suma el servidor en "paid"; aquí solo se pasan a tu monedero
let paidUnsub=null;
function watchPaid(){if(paidUnsub||!uid)return;paidUnsub=onSnapshot(doc(db,'players',uid),d=>{const v=d.data();if(!v)return;const paid=v.paid||0,seen=S.paidSeen||0;
 if(paid>seen){const add=paid-seen;S.paidSeen=paid;S.coins+=add;hud();coin();setTimeout(coin,250);toast('💎 ¡Llegaron tus '+add.toLocaleString('es-MX')+' monedas! Gracias por apoyar la ciudad');scheduleSave()}},()=>{})}
async function checkPayments(){try{await httpsCallable(fns,'revisarPagos')({})}catch(e){}}
function openTerms(){open('<h2>Términos de las monedas</h2><p class="soft">Las monedas de Ciudad OnlyCrash son virtuales: solo sirven dentro del juego, no son dinero, no se pueden cambiar por dinero ni pasar a otros jugadores.</p><p class="soft">El pago lo procesa Stripe de forma segura; el juego nunca ve los datos de tu tarjeta. Si cobramos algo por error o no te llegaron las monedas, escríbenos por mensaje a @o_nlycrash en TikTok o Instagram dentro de los 14 días y lo revisamos para reembolsarte. Si un pago se reembolsa, se quitan las monedas de ese paquete.</p><p class="soft">Si eres menor de edad necesitas permiso de tu mamá, papá o tutor para comprar.</p><button class="btn alt" id="t-back" style="width:100%">Volver a la tienda</button>');$('#t-back').onclick=openShop}

async function openRank(){open('<h2>Ranking</h2><p class="soft">El barrio ganador sale en los videos de @o_nlycrash.</p><div class="rk" id="rb"><p class="soft">Cargando…</p></div><div class="lbl">Mejores vecinos</div><div class="rk" id="rp"><p class="soft">Cargando…</p></div>');
 const pcol=collection(db,'players');
 getDocs(query(pcol,orderBy('pts','desc'),limit(10))).then(top=>{const rp=$('#rp');if(!rp)return;rp.innerHTML='';let i=0;
  top.forEach(d=>{const v=d.data();i++;const r=document.createElement('div');r.className='rrow'+(d.id===uid?' me':'');const a=document.createElement('span');a.textContent=i;const b=document.createElement('span');b.textContent=(v.name||'?')+(d.id===uid?' (tú)':'');const c=document.createElement('span');c.textContent=(v.pts||0)+' pts';r.append(a,b,c);rp.append(r)});
  if(!i)rp.innerHTML='<p class="soft">Todavía nadie ha jugado en el estadio. ¡Sé el primero!</p>'}).catch(()=>{const rp=$('#rp');if(rp)rp.innerHTML='<p class="soft">No se pudo cargar. Revisa tu conexión.</p>'});
 try{const sums=await Promise.all(BAR.map(b=>getAggregateFromServer(query(pcol,where('barrio','==',b.id)),{p:sum('pts')}).then(r=>[b,r.data().p||0])));
  sums.sort((a,b)=>b[1]-a[1]);const mx=Math.max(1,...sums.map(s=>s[1]));const rb=$('#rb');if(!rb)return;
  rb.innerHTML=sums.map((x,i)=>'<div class="rrow"><span>'+(i+1)+'</span><div><div>'+x[0].n+'</div><div class="track"><i style="width:'+(x[1]/mx*100)+'%;background:'+x[0].c+'"></i></div></div><span>'+Number(x[1]).toLocaleString('es-MX')+'</span></div>').join('')}
 catch(e){const rb=$('#rb');if(rb)rb.innerHTML='<p class="soft">Los puntos de los barrios no cargaron. Intenta en un rato.</p>'}}

function openMe(){open('<h2></h2><canvas id="mec" width="300" height="320" style="width:150px;height:160px;display:block;margin:0 auto"></canvas><p class="soft" id="meinfo" style="text-align:center"></p><div style="display:grid;gap:10px;margin-top:12px"><button class="btn" id="b-edit">Cambiar mi look</button><button class="btn alt" id="b-del" style="background:#3a1d28">Borrar mi personaje</button><a class="btn alt" style="text-align:center;text-decoration:none;display:flex;align-items:center;justify-content:center" href="https://www.tiktok.com/@o_nlycrash" target="_blank" rel="noopener">Ver la historia en TikTok</a></div><div id="acct"></div>');
 SH.querySelector('h2').textContent=S.name;$('#acct').innerHTML=accountBox();bindAccount();const g=$('#mec').getContext('2d');drawChar(g,150,300,3.2,S.look,0,0,1,'',0);
 $('#meinfo').textContent=bInfo().n+' · '+S.pts+' puntos · '+S.coins+' monedas · récord en penales: '+S.best+'/5';
 $('#b-del').onclick=()=>{const b=$('#b-del');if(!b.dataset.c){b.dataset.c=1;b.textContent='¿Seguro? Se borra todo y no se puede recuperar. Toca otra vez';return}
  b.disabled=true;b.textContent='Borrando…';(async()=>{try{await deleteDoc(doc(db,'houses',uid)).catch(()=>{});await deleteDoc(doc(db,'players',uid));await deleteDoc(doc(db,'names',S.name.toLowerCase()));toast('Personaje borrado');setTimeout(()=>location.reload(),900)}catch(e){b.disabled=false;b.textContent='No se pudo borrar, intenta de nuevo'}})()};
 $('#b-edit').onclick=()=>{close();mode='create';['#hud','#nav','#act'].forEach(s=>$(s).style.display='none');show('s-create');buildCreator()}}

/* ---------- estadio: penales ---------- */
let pk=null;
function openStadium(ch){open('<span class="tag">'+(ch?'RETO':'ESTADIO')+'</span><h2 style="margin-top:8px">'+(ch?esc(ch.title):'Tanda de penales')+'</h2><p class="soft">'+(ch?esc(ch.sub):'Toca la cancha para patear cuando la flecha apunte lejos del portero. Cada gol suma 20 puntos a '+bInfo().n+'.')+'</p><canvas id="pk" width="720" height="960"></canvas><p class="soft" id="pkm" style="text-align:center;font-weight:700"></p>');
 const c=$('#pk'),g=c.getContext('2d');pk={c,g,shot:0,goals:0,aim:0,phase:'aim',t:0,kx:0,kdir:1,res:'',run:1,ch:ch||null};
 c.addEventListener('pointerdown',async()=>{if(!pk)return;if(pk.phase==='aim'){pk.phase='fly';pk.tx=pk.aim;pk.t=0;snd(180,.12,'triangle',.12);const r=Math.random();pk.kt=r<.35*(1-S.stats.ref/200)?Math.sin(pk.tx*.55)*560/220+(Math.random()-.5)*.4:(Math.random()*1.4-.7)}
  else if(pk.phase==='done'&&!pk.busy){pk.busy=1;$('#pkm').textContent='Guardando tus puntos…';await waitSaved();if(pk){pk.busy=0;pkStart()}}});pkStart();requestAnimationFrame(pkLoop)}
function pkStart(){Object.assign(pk,{shot:0,goals:0,phase:'aim',t:0,res:''});$('#pkm').textContent='Tiro 1 de 5'}
function pkStop(){if(pk)pk.run=0;pk=null}
function pkLoop(){if(!pk||!pk.run)return;const p=pk,g=p.g,Wd=720,Hd=960;p.t+=1/60;
 for(let i=0;i<8;i++){g.fillStyle=i%2?'#2f7d50':'#368a59';g.fillRect(0,i*120,Wd,120)}
 const gl=120,gr=600,gt=150,gb=330;g.fillStyle='rgba(255,255,255,.12)';g.fillRect(gl,gt,gr-gl,gb-gt);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=2;for(let x=gl;x<gr;x+=24){g.beginPath();g.moveTo(x,gt);g.lineTo(x,gb);g.stroke()}for(let y=gt;y<gb;y+=24){g.beginPath();g.moveTo(gl,y);g.lineTo(gr,y);g.stroke()}
 g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.moveTo(gl,gb);g.lineTo(gl,gt);g.lineTo(gr,gt);g.lineTo(gr,gb);g.stroke();g.lineWidth=4;g.strokeRect(60,gb,600,180);
 if(p.phase==='aim'){p.aim=Math.sin(p.t*2.6*(1-S.stats.pun/250));p.kx+=p.kdir*.012;if(Math.abs(p.kx)>.55)p.kdir*=-1}
 let kx=p.kx;if(p.phase==='fly'||p.phase==='res'){const k=Math.min(1,p.t*2.2);kx=p.kx+(p.kt-p.kx)*k}
 const kcx=360+kx*220;drawChar(g,kcx,gb-2,2.6,{skin:2,shirt:1,hair:1,hcol:0,acc:'gorra'},p.t,0,1,'',0);
 const bx0=360,by0=820;let bx=bx0,by=by0,bs=26;
 if(p.phase==='aim'){g.save();g.translate(bx0,by0);g.rotate(p.aim*.55);g.fillStyle='rgba(255,93,93,.95)';g.beginPath();g.moveTo(0,-230);g.lineTo(-22,-180);g.lineTo(-8,-180);g.lineTo(-8,-40);g.lineTo(8,-40);g.lineTo(8,-180);g.lineTo(22,-180);g.closePath();g.fill();g.restore()}
 if(p.phase==='fly'){const k=Math.min(1,p.t*1.8),tx=360+Math.sin(p.tx*.55)*560;bx=bx0+(tx-bx0)*k;by=by0+(240-by0)*k;bs=26-k*10;
  if(k>=1){const inGoal=bx>gl+10&&bx<gr-10, saved=Math.abs(bx-kcx)<62*(1-S.stats.pot/250);const goal=inGoal&&!saved;p.res=goal?'¡GOOOL!':(inGoal?'¡Atajada!':'¡Afuera!');if(goal){p.goals++;coin()}else snd(160,.25,'sawtooth',.06);p.phase='res';p.t=0;p.bx=bx}}
 if(p.phase==='res'){bx=p.bx;by=240;bs=16;if(p.t>1.2){p.shot++;if(p.shot>=5){pkEnd()}else{p.phase='aim';p.t=0;p.kx=0;$('#pkm').textContent='Tiro '+(p.shot+1)+' de 5 · goles: '+p.goals}}}
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(bx+4,by+bs*.8,bs,bs*.35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(bx,by,bs,0,7);g.fill();g.fillStyle='#2b2236';g.beginPath();g.arc(bx-bs*.25,by-bs*.2,bs*.32,0,7);g.fill();
 if(p.phase==='res'||p.phase==='done'){g.font='800 78px Poppins,sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText(p.phase==='done'?p.goals+' de 5':p.res,360,560);if(p.phase==='done'&&!p.busy){g.font='700 34px Poppins,sans-serif';g.fillText('Toca para jugar otra vez',360,630)}}
 requestAnimationFrame(pkLoop)}
function pkEnd(){const p=pk;p.phase='done';if(p.ch){p.busy=1;$('#pkm').textContent='Metiste '+p.goals+' de 5';const f=p.ch.done;p.ch=null;f(p.goals);return}const add=Math.round(p.goals*20*ptsMult()),cn=earn(p.goals*5);S.pts+=add;S.best=Math.max(S.best,p.goals);hud();$('#pkm').textContent='+'+add+' puntos para tu barrio · +'+cn+' monedas';if(cn)toast('+'+cn+' monedas');scheduleSave()}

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
function prize(n,why){n=earn(n);hud();if(n){coin();toast('+'+n+' monedas · '+why)}else capToast();scheduleSave()}
let live=null; // partida en vivo abierta
function stopLive(){if(live&&live.unsub)live.unsub();if(live&&live.waitId&&live.status==='waiting'){deleteDoc(doc(db,'matches',live.waitId)).catch(()=>{})}live=null}
function openRetos(){stopLive();
 open('<span class="tag">SALÓN DE JUEGOS</span><h2 style="margin-top:8px">Juega con otros vecinos</h2>'
 +'<div class="lbl">En vivo contra alguien conectado</div><div class="row"><button class="btn" id="q-gato" style="flex:1">Gato</button><button class="btn" id="q-ppt" style="flex:1">Piedra, papel o tijera</button></div>'
 +'<div class="lbl">Solo</div><div class="row"><button class="btn alt" id="q-catch" style="flex:1">🪙 Atrapa monedas</button><button class="btn alt" id="q-mem" style="flex:1">🧠 Memoria</button></div>'
 +'<div class="lbl">Retar a un vecino por su apodo</div><input id="r-nick" maxlength="14" autocomplete="off" placeholder="Apodo del rival"><p class="err" id="r-err"></p>'
 +'<div class="row"><button class="btn alt" id="r-pen" style="flex:1">Reto de penales</button><button class="btn alt" id="r-tri" style="flex:1">Trivia en duelo</button></div>'
 +'<p class="soft">Tú juegas primero y tu rival tiene que superar tu marcador. El que gane se lleva monedas.</p>'
 +'<div class="lbl">Mis retos</div><div class="rk" id="r-list"><p class="soft">Cargando…</p></div>');
 $('#q-gato').onclick=()=>quickMatch('gato');$('#q-catch').onclick=openCatch;$('#q-mem').onclick=openMemory;$('#q-ppt').onclick=()=>quickMatch('ppt');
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

const isBad=v=>{const r=v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const n=r.replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t').replace(/[^a-z]/g,'');return BAD.some(b=>n.includes(b)||r.includes(b))};
/* ================= CASA PROPIA ================= */
const FURN={
 cama:['Cama',120,2,3,'#7fb4ff'], sillon:['Sillón',90,2,1,'#ff7a6e'], mesa:['Mesa',60,2,2,'#c98b5a'], silla:['Silla',30,1,1,'#e0a36a'],
 tele:['Tele',180,2,1,'#2b2b38'], planta:['Planta',45,1,1,'#4caf6a'], alfombra:['Alfombra',75,3,2,'#b37bff'], lampara:['Lámpara',60,1,1,'#ffd77a'],
 estante:['Librero',105,2,1,'#8a5a3c'], refri:['Refri',150,1,1,'#e8f0ff'], consola:['Consola gamer',400,1,1,'#5fe0b5'], pecera:['Pecera',450,2,1,'#59a7ff'],
 neon:['Letrero neón',600,2,1,'#ff4fd8'], dj:['Mesa de DJ',2000,2,1,'#c79bff'], trofeo:['Trofeo de oro',1500,1,1,'#ffc94d'], jacuzzi:['Jacuzzi',2800,3,2,'#7fe7ff'], trono:['Trono dorado',5000,2,2,'#ffb300']};
const RC=8,RR=10,CELL=80;
let house=null, houseOwner=null, houseSel=null, houseTimer=null;
const placedCount=k=>(house&&house.items||[]).filter(i=>i.k===k).length;
const ownCount=k=>S.furn.filter(x=>x===k).length;
function drawFurn(g,k,x,y,w,h,t){const f=FURN[k];if(!f)return;const px=x*CELL,py=y*CELL,pw=w*CELL,ph=h*CELL,col=f[4];
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.roundRect(px+10,py+12,pw-12,ph-12,14);g.fill();
 g.fillStyle=col;g.beginPath();g.roundRect(px+6,py+6,pw-12,ph-12,14);g.fill();
 g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.roundRect(px+6+(pw-12)*.62,py+6,(pw-12)*.38,ph-12,14);g.fill();
 g.fillStyle='rgba(255,255,255,.85)';
 if(k==='cama'){g.fillRect(px+16,py+16,pw-32,40);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(px+12,py+70,pw-24,ph-90)}
 if(k==='tele'){g.fillStyle='#59a7ff';g.fillRect(px+16,py+14,pw-32,ph-34);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(px+20,py+18,30,8)}
 if(k==='planta'){g.fillStyle='#2f7d4a';g.beginPath();g.arc(px+40,py+36,22,0,7);g.fill()}
 if(k==='lampara'){const gr=g.createRadialGradient(px+40,py+40,2,px+40,py+40,70);gr.addColorStop(0,'rgba(255,220,120,.6)');gr.addColorStop(1,'rgba(255,220,120,0)');g.fillStyle=gr;g.fillRect(px-30,py-30,140,140)}
 if(k==='pecera'){for(let i=0;i<3;i++){g.fillStyle=['#ffb347','#ff7a6e','#ffd77a'][i];g.beginPath();g.ellipse(px+30+((t*30+i*40)%(pw-50)),py+30+i*8,8,5,0,0,7);g.fill()}}
 if(k==='neon'){g.fillStyle='#1b1422';g.fillRect(px+10,py+12,pw-20,ph-26);g.font='800 28px Poppins';g.textAlign='center';g.fillStyle='rgba(255,79,216,'+(.75+.25*Math.sin(t*7))+')';g.fillText('CRASH',px+pw/2,py+52)}
 if(k==='consola'){g.fillStyle='#1b1422';g.fillRect(px+18,py+28,44,24);g.fillStyle='#ff5d5d';g.beginPath();g.arc(px+52,py+40,4,0,7);g.fill()}
 if(k==='trofeo'){g.fillStyle='#fff3b0';g.beginPath();g.moveTo(px+24,py+18);g.lineTo(px+56,py+18);g.lineTo(px+48,py+46);g.lineTo(px+32,py+46);g.closePath();g.fill()}
 if(k==='dj'){g.fillStyle='#1b1422';g.beginPath();g.arc(px+44,py+40,20,0,7);g.arc(px+pw-44,py+40,20,0,7);g.fill();g.fillStyle='#ffd77a';g.fillRect(px+pw/2-6,py+24,12,30)}
 if(k==='jacuzzi'){g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<8;i++){g.beginPath();g.arc(px+30+((i*37+t*20)%(pw-60)),py+30+((i*23)%(ph-60)),5,0,7);g.fill()}}
 if(k==='trono'){g.fillStyle='#d6283c';g.fillRect(px+30,py+40,pw-60,ph-60);g.fillStyle='#fff3b0';g.beginPath();g.arc(px+pw/2,py+24,10,0,7);g.fill()}
}
function drawRoom(g,t){g.clearRect(0,0,RC*CELL,RR*CELL);
 g.fillStyle='#8a5f45';g.fillRect(0,0,RC*CELL,RR*CELL);for(let r=0;r<RR*2;r++){g.fillStyle=r%2?'#946850':'#87604a';g.fillRect(0,r*40,RC*CELL,40)}
 g.fillStyle='#3a2b4d';g.fillRect(0,0,RC*CELL,24);g.fillRect(0,0,20,RR*CELL);g.fillRect(RC*CELL-20,0,20,RR*CELL);g.fillRect(0,RR*CELL-24,RC*CELL,24);
 g.fillStyle='#ffd77a';g.fillRect(RC*CELL/2-50,RR*CELL-24,100,24);
 if(houseSel){g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2;for(let x=1;x<RC;x++){g.beginPath();g.moveTo(x*CELL,0);g.lineTo(x*CELL,RR*CELL);g.stroke()}for(let y=1;y<RR;y++){g.beginPath();g.moveTo(0,y*CELL);g.lineTo(RC*CELL,y*CELL);g.stroke()}}
 (house&&house.items||[]).forEach(i=>{const f=FURN[i.k];if(f)drawFurn(g,i.k,i.x,i.y,f[2],f[3],t)});
 const pet=houseOwner===uid?S.pet:(house&&house.pet);if(pet)drawPet(g,pet,RC*CELL/2+Math.sin(t*.7)*120,RR*CELL*.55+Math.cos(t*.5)*60,t);
}
function fits(k,x,y,ignore){const f=FURN[k];if(x<0||y<0||x+f[2]>RC||y+f[3]>RR)return false;
 return !(house.items||[]).some((i,n)=>{if(n===ignore)return false;const g=FURN[i.k];return x<i.x+g[2]&&x+f[2]>i.x&&y<i.y+g[3]&&y+f[3]>i.y})}
async function openHouse(ownerId,ownerName){houseOwner=ownerId;houseSel=null;const mine=ownerId===uid;
 if(mine&&!S.furn.length){S.furn=['cama','planta','silla'];scheduleSave();setTimeout(()=>toast('🎁 Regalo de bienvenida: cama, planta y silla'),600)}
 open('<span class="tag">'+(mine?'MI CASA':'DE VISITA')+'</span><h2 style="margin-top:8px" id="hh"></h2><p class="soft" id="hs">Cargando…</p><canvas id="room" width="640" height="800" style="width:100%;max-width:380px;display:block;margin:8px auto;border-radius:18px;touch-action:none"></canvas><div id="hctl"></div>');
 $('#hh').textContent=mine?'Casa de '+S.name:'Casa de '+(ownerName||'…');
 try{const d=await getDoc(doc(db,'houses',ownerId));house=d.exists()?d.data():{owner:ownerId,name:mine?S.name:ownerName,items:[],open:true,likes:0};house.exists=d.exists()}catch(e){house={items:[],open:true,likes:0}}
 if(!mine&&house.name)$('#hh').textContent='Casa de '+house.name;
 if(!mine&&house.exists===false){$('#hs').textContent='Esta casa todavía está vacía.'}
 else if(!mine&&!house.open){$('#hs').textContent='La casa está cerrada. Vuelve otro día.';$('#room').style.display='none';return}
 else $('#hs').textContent=(house.likes||0)+' ❤️ de los vecinos';
 const cv2=$('#room'),g=cv2.getContext('2d');let alive=true;const loopH=t=>{if(!alive||!$('#room'))return;drawRoom(g,t/1000);requestAnimationFrame(loopH)};requestAnimationFrame(loopH);
 if(mine)houseControls(cv2);else visitControls(ownerId)}
function houseControls(cv2){const el=$('#hctl');
 const inv=Object.keys(FURN).filter(k=>ownCount(k)>placedCount(k));
 el.innerHTML='<div class="row"><button class="btn" id="h-furn" style="flex:1">Muebles</button><button class="btn alt" id="h-pet" style="flex:1">'+(S.pet?'Mi '+(S.pet.kind==='bebe'?'bebé':S.pet.kind):'Adoptar')+'</button></div>'
  +'<div class="lbl">Tus muebles guardados (toca uno y luego un lugar del cuarto)</div><div class="row" id="h-inv">'+(inv.length?inv.map(k=>'<button class="opt'+(houseSel===k?' sel':'')+'" data-k="'+k+'">'+FURN[k][0]+' ×'+(ownCount(k)-placedCount(k))+'</button>').join(''):'<span class="soft">Compra muebles para decorar.</span>')+'</div>'
  +'<p class="soft">Toca un mueble del cuarto para guardarlo otra vez.</p>'
  +'<div class="row"><button class="opt'+(house.open?' sel':'')+'" id="h-open">🔓 Abierta a visitas</button><button class="opt'+(!house.open?' sel':'')+'" id="h-close">🔒 Cerrada</button></div>';
 $('#h-inv').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;houseSel=houseSel===b.dataset.k?null:b.dataset.k;houseControls(cv2)};
 $('#h-open').onclick=()=>{house.open=true;saveHouse();houseControls(cv2)};$('#h-close').onclick=()=>{house.open=false;saveHouse();houseControls(cv2)};
 $('#h-furn').onclick=openFurnShop;$('#h-pet').onclick=openPet;
 cv2.onpointerdown=e=>{const r=cv2.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*RC),y=Math.floor((e.clientY-r.top)/r.height*RR);
  if(houseSel){const k=houseSel;const f=FURN[k];const px=Math.min(x,RC-f[2]),py=Math.min(y,RR-f[3]);if(!fits(k,px,py,-1)){toast('No cabe ahí');snd(200,.12,'sawtooth');return}
   house.items=(house.items||[]).concat([{k,x:px,y:py}]);snd(700);if(ownCount(k)<=placedCount(k))houseSel=null;saveHouse();houseControls(cv2);return}
  const n=(house.items||[]).findIndex(i=>{const f=FURN[i.k];return x>=i.x&&x<i.x+f[2]&&y>=i.y&&y<i.y+f[3]});
  if(n>=0){house.items=house.items.slice(0,n).concat(house.items.slice(n+1));snd(400);saveHouse();houseControls(cv2)}}}
function saveHouse(){clearTimeout(houseTimer);houseTimer=setTimeout(async()=>{try{const ref=doc(db,'houses',uid);
 if(!house.exists){await setDoc(ref,{owner:uid,name:S.name,items:house.items||[],open:!!house.open,likes:0,pet:S.pet||null,updated:serverTimestamp()});house.exists=true}
 else await updateDoc(ref,{items:house.items||[],open:!!house.open,pet:S.pet||null,updated:serverTimestamp()})}catch(e){toast('No se pudo guardar la casa')}},1200)}
function openFurnShop(){open('<span class="tag">MUEBLERÍA</span><h2 style="margin-top:8px">Muebles</h2><p class="soft">Tienes <b>'+S.coins+'</b> monedas.</p><div class="items" id="fi"></div><button class="btn alt" id="f-back" style="width:100%">Volver a mi casa</button>');
 const el=$('#fi');el.innerHTML=Object.entries(FURN).map(([k,f])=>'<div class="item"><canvas width="240" height="160" data-k="'+k+'" style="width:120px;height:80px"></canvas><b>'+f[0]+'</b><span class="soft" style="font-size:12px">Tienes '+ownCount(k)+'</span><button class="btn" data-k="'+k+'">'+f[1].toLocaleString('es-MX')+' monedas</button></div>').join('');
 el.querySelectorAll('canvas').forEach(c=>{const g=c.getContext('2d'),f=FURN[c.dataset.k];const sc=Math.min(240/(f[2]*CELL),160/(f[3]*CELL),1.2);g.translate((240-f[2]*CELL*sc)/2,(160-f[3]*CELL*sc)/2);g.scale(sc,sc);drawFurn(g,c.dataset.k,0,0,f[2],f[3],0)});
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,f=FURN[k];if(S.furn.length>=80){toast('Ya no te caben más muebles');return}
  buy(f[1],()=>{S.furn=S.furn.concat([k])},'¡Compraste '+f[0]+'! Ponlo en tu casa').then(ok=>{if(ok)openFurnShop()})};
 $('#f-back').onclick=()=>openHouse(uid,S.name)}
function visitControls(ownerId){const el=$('#hctl');
 el.innerHTML='<button class="btn" id="h-like" style="width:100%">❤️ Me gusta esta casa</button>';
 $('#h-like').onclick=async()=>{const b=$('#h-like');b.disabled=true;
  try{const lref=doc(db,'houses',ownerId,'likes',uid);const ex=await getDoc(lref);if(ex.exists()){b.textContent='Ya le diste ❤️';return}
   const bt=writeBatch(db);bt.set(lref,{at:serverTimestamp()});bt.update(doc(db,'houses',ownerId),{likes:(house.likes||0)+1});await bt.commit();house.likes=(house.likes||0)+1;$('#hs').textContent=house.likes+' ❤️ de los vecinos';b.textContent='¡Le diste ❤️!';coin()}
  catch(e){b.disabled=false;toast('No se pudo, intenta de nuevo')}}}
async function openVisit(){open('<span class="tag">VISITAS</span><h2 style="margin-top:8px">Visitar casas</h2><input id="v-nick" maxlength="14" placeholder="Apodo del vecino"><p class="err" id="v-err"></p><button class="btn" id="v-go" style="width:100%">Ir a su casa</button><div class="lbl">Casas más populares</div><div class="rk" id="v-top"><p class="soft">Cargando…</p></div>');
 $('#v-go').onclick=async()=>{const v=$('#v-nick').value.trim().toLowerCase();if(v.length<3)return;try{const n=await getDoc(doc(db,'names',v));if(!n.exists()){$('#v-err').textContent='No existe ese vecino.';return}openHouse(n.data().uid,$('#v-nick').value.trim())}catch(e){$('#v-err').textContent='Sin conexión.'}};
 try{const q=await getDocs(query(collection(db,'houses'),orderBy('likes','desc'),limit(10)));const el=$('#v-top');el.innerHTML='';let i=0;
  q.forEach(d=>{const v=d.data();i++;const r=document.createElement('div');r.className='rrow';const a=document.createElement('span');a.textContent=i;const b=document.createElement('span');b.textContent=(v.name||'?')+' · '+(v.likes||0)+' ❤️';const c=document.createElement('button');c.className='btn';c.style.cssText='min-height:40px;padding:4px 12px;font-size:13px';c.textContent='Visitar';c.onclick=()=>openHouse(d.id,v.name);r.append(a,b,c);el.append(r)});
  if(!i)el.innerHTML='<p class="soft">Todavía no hay casas decoradas.</p>'}catch(e){const el=$('#v-top');if(el)el.innerHTML='<p class="soft">No se pudo cargar.</p>'}}

/* ================= MASCOTA / BEBÉ ================= */
const PET_PRICE=1200, FAM_PRICE=200;
const PETS={perro:['Perrito','#c98b5a'],gato:['Gatito','#f3a35c'],bebe:['Bebé','#ffd9b8']};
const NEEDS=[['fed','Comida','🍼'],['bath','Baño','🛁'],['sleep','Sueño','😴'],['play','Jugar','⚽']];
const needVal=(p,k)=>Math.max(0,Math.min(100,100-((Date.now()-(p[k]||0))/36e5)*6));
function drawPet(g,p,x,y,t){const col=(PETS[p.kind]||PETS.perro)[1],happy=NEEDS.reduce((s,n)=>s+needVal(p,n[0]),0)/400;
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y+26,28,8,0,0,7);g.fill();
 g.fillStyle=col;g.beginPath();g.ellipse(x,y+8,26,20,0,0,7);g.fill();g.beginPath();g.arc(x,y-18,22,0,7);g.fill();
 if(p.kind==='perro'){g.beginPath();g.ellipse(x-20,y-20,8,14,.4,0,7);g.ellipse(x+20,y-20,8,14,-.4,0,7);g.fill()}
 if(p.kind==='gato'){g.beginPath();g.moveTo(x-18,y-30);g.lineTo(x-12,y-46);g.lineTo(x-4,y-34);g.moveTo(x+18,y-30);g.lineTo(x+12,y-46);g.lineTo(x+4,y-34);g.fill()}
 if(p.kind==='bebe'){g.fillStyle='#7fb4ff';g.beginPath();g.ellipse(x,y+10,24,18,0,0,7);g.fill()}
 g.fillStyle='#231a2a';g.beginPath();g.arc(x-7,y-20,2.6,0,7);g.arc(x+7,y-20,2.6,0,7);g.fill();
 g.strokeStyle='#231a2a';g.lineWidth=2;g.beginPath();if(happy>.5)g.arc(x,y-13,5,.2,Math.PI-.2);else g.arc(x,y-7,5,Math.PI+.3,-.3);g.stroke();
 if(happy<.3){g.fillStyle='rgba(120,190,255,.9)';g.beginPath();g.ellipse(x-10,y-12+((t*20)%10),2.5,4,0,0,7);g.fill()}}
function openPet(){if(!S.pet){open('<span class="tag">ADOPTAR</span><h2 style="margin-top:8px">¿A quién quieres cuidar?</h2><p class="soft">Vivirá en tu casa. Si lo cuidas te da monedas; si lo descuidas se pone triste.</p><div class="row" id="pk2">'+Object.entries(PETS).map(([k,v])=>'<button class="opt" data-k="'+k+'" style="flex:1;font-size:16px">'+v[0]+'</button>').join('')+'</div><input id="pet-n" maxlength="12" placeholder="Ponle nombre"><p class="err" id="pet-e"></p><button class="btn" id="pet-go" style="width:100%">Adoptar por 500 monedas</button>');
  let kind='perro';$('#pk2').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;kind=b.dataset.k;$('#pk2').querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b))};
  $('#pk2 .opt').classList.add('sel');
  $('#pet-go').onclick=async()=>{const n=$('#pet-n').value.trim();if(n.length<2||!/^[\p{L}0-9 ]+$/u.test(n)||isBad(n)){$('#pet-e').textContent='Ponle un nombre bonito (solo letras).';return}
   if(S.coins<PET_PRICE){$('#pet-e').textContent='Adoptar cuesta '+PET_PRICE.toLocaleString('es-MX')+' monedas. Te faltan '+(PET_PRICE-S.coins).toLocaleString('es-MX')+'.';return}
   const now=Date.now();const ok=await buy(PET_PRICE,()=>{S.pet={kind,name:n,fed:now,bath:now,sleep:now,play:now}},'¡Bienvenido a casa, '+n+'!');if(!ok)return;if(house&&houseOwner===uid)saveHouse();toast('¡Adoptaste a '+n+'!');coin();openPet()};return}
 const p=S.pet;open('<span class="tag">'+(p.kind==='bebe'?'MI BEBÉ':'MI MASCOTA')+'</span><h2 style="margin-top:8px" id="pn"></h2><canvas id="petc" width="300" height="220" style="width:200px;display:block;margin:0 auto"></canvas><div class="rk" id="needs"></div><div class="row" id="acts">'+NEEDS.map(n=>'<button class="btn alt" data-k="'+n[0]+'" style="flex:1;min-width:120px">'+n[2]+' '+n[1]+'</button>').join('')+'</div><button class="btn" id="p-home" style="width:100%">Ver en mi casa</button>');
 $('#pn').textContent=p.name;const g=$('#petc').getContext('2d');let alive=true;const lp=t=>{if(!$('#petc'))return;g.clearRect(0,0,300,220);g.save();g.translate(150,150);g.scale(2.4,2.4);drawPet(g,p,0,0,t/1000);g.restore();requestAnimationFrame(lp)};requestAnimationFrame(lp);
 const rn=()=>{$('#needs').innerHTML=NEEDS.map(n=>{const v=Math.round(needVal(p,n[0]));return '<div class="rrow" style="grid-template-columns:90px minmax(0,1fr) 46px"><span>'+n[1]+'</span><div class="track"><i style="width:'+v+'%;background:'+(v>50?'var(--mint)':v>25?'var(--gold)':'var(--coral)')+'"></i></div><span>'+v+'%</span></div>'}).join('')};rn();
 $('#acts').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,v=needVal(p,k);if(v>90){toast('Todavía no lo necesita');return}
  p[k]=Date.now();S.pet=Object.assign({},p);rn();snd(800);if(v<60)prize(3,'lo cuidaste');else scheduleSave()};
 $('#p-home').onclick=()=>openHouse(uid,S.name)}

/* ================= GIMNASIO ================= */
const today=()=>new Date().toISOString().slice(0,10);
const maxEnergy=()=>5+(has('alas')?2:0);
function refillEnergy(){if(S.eday!==today()){S.eday=today();S.energy=maxEnergy()}}
function openGym(){refillEnergy();open('<span class="tag">GIMNASIO</span><h2 style="margin-top:8px">Entrena tus habilidades</h2><p class="soft">Energía de hoy: <b>'+S.energy+'/'+maxEnergy()+'</b>. Se recarga cada día. Tus habilidades te ayudan en los penales.</p><div class="rk" id="gs"></div>'
 +'<div class="row"><button class="btn" data-g="pot" style="flex:1">💪 Potencia</button><button class="btn" data-g="pun" style="flex:1">🎯 Puntería</button><button class="btn" data-g="ref" style="flex:1">⚡ Reflejos</button></div><div id="gym"></div>');
 const ST=[['pot','Potencia','el portero ataja menos'],['pun','Puntería','la flecha va más lenta'],['ref','Reflejos','el portero adivina menos']];
 $('#gs').innerHTML=ST.map(s=>'<div class="rrow" style="grid-template-columns:96px minmax(0,1fr) 40px"><span>'+s[1]+'</span><div><div class="track"><i style="width:'+S.stats[s[0]]+'%;background:var(--mint)"></i></div><span class="soft" style="font-size:12px">'+s[2]+'</span></div><span>'+S.stats[s[0]]+'</span></div>').join('');
 SH.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(S.energy<=0){toast('Sin energía. Vuelve mañana 💤');return}train(b.dataset.g)})}
function train(k){const el=$('#gym');S.energy--;scheduleSave();let done=false;
 const finish=xp=>{if(done)return;done=true;xp=Math.max(1,Math.min(5,Math.round(xp)));S.stats[k]=Math.min(100,S.stats[k]+xp);scheduleSave();coin();toast('+'+xp+' de '+({pot:'potencia',pun:'puntería',ref:'reflejos'})[k]);setTimeout(openGym,900)};
 if(k==='pot'){let n=0,end=Date.now()+5000;el.innerHTML='<p style="font-weight:700;text-align:center">¡Toca lo más rápido que puedas! <span id="gt">5.0</span> s</p><button class="btn" id="tap" style="width:100%;min-height:120px;font-size:28px">💪 0</button>';
  $('#tap').onclick=()=>{if(Date.now()>end)return;n++;$('#tap').textContent='💪 '+n;snd(300+n*8,.04)};const iv=setInterval(()=>{const l=Math.max(0,(end-Date.now())/1000);const gt=$('#gt');if(gt)gt.textContent=l.toFixed(1);if(l<=0){clearInterval(iv);finish(n/8)}},100)}
 if(k==='pun'){let hits=0,tries=0,pos=0,dir=1;el.innerHTML='<p style="font-weight:700;text-align:center">Detén la barra en la zona verde (3 intentos)</p><div style="position:relative;height:44px;background:#1a1226;border-radius:12px;margin:10px 0"><i style="position:absolute;left:42%;width:16%;top:0;bottom:0;background:var(--mint);opacity:.6;border-radius:8px"></i><i id="mk" style="position:absolute;top:-6px;bottom:-6px;width:8px;background:#fff;border-radius:4px"></i></div><button class="btn" id="stop" style="width:100%">¡Alto!</button><p class="soft" id="ph" style="text-align:center"></p>';
  const iv=setInterval(()=>{pos+=dir*2.2;if(pos>100||pos<0)dir*=-1;const m=$('#mk');if(!m){clearInterval(iv);return}m.style.left='calc('+pos+'% - 4px)'},16);
  $('#stop').onclick=()=>{tries++;const ok=pos>42&&pos<58;if(ok){hits++;coin()}else snd(200,.12,'sawtooth');$('#ph').textContent='Aciertos: '+hits+' de '+tries;if(tries>=3){clearInterval(iv);finish(1+hits*1.4)}}}
 if(k==='ref'){let t0=0,state='wait';el.innerHTML='<button class="btn alt" id="rx" style="width:100%;min-height:160px;font-size:22px">Espera el verde…</button>';
  const go=setTimeout(()=>{state='go';t0=performance.now();const b=$('#rx');if(b){b.style.background='var(--mint)';b.style.color='#1c1328';b.textContent='¡YA!'}},1200+Math.random()*2200);
  $('#rx').onclick=()=>{if(state==='wait'){clearTimeout(go);$('#rx').textContent='¡Muy pronto! 😅';finish(1);return}const ms=performance.now()-t0;$('#rx').textContent=Math.round(ms)+' ms';finish(ms<300?5:ms<400?4:ms<500?3:2)}}}

/* ================= FAMILIAS ================= */
async function openFamily(){open('<span class="tag">FAMILIA</span><h2 style="margin-top:8px">Mi familia</h2><div id="fam"><p class="soft">Cargando…</p></div>');
 const el=$('#fam');
 try{if(S.fam){const d=await getDoc(doc(db,'families',S.fam));if(!d.exists()||!(d.data().members||[]).includes(uid)){S.fam='';scheduleSave()}else{
   const f=d.data();el.innerHTML='<h2 id="fn" style="color:var(--gold)"></h2><div class="rk" id="fm"></div><div class="lbl">Invitar a un vecino</div><input id="fi-n" maxlength="14" placeholder="Apodo"><p class="err" id="fi-e"></p><button class="btn" id="fi-go" style="width:100%">Invitar</button><button class="btn alt" id="f-leave" style="width:100%;margin-top:10px">Salir de la familia</button>';
   $('#fn').textContent='Familia '+f.name;const fm=$('#fm');let tot=0;
   for(let i=0;i<f.members.length;i++){let pts=0;try{const p=await getDoc(doc(db,'players',f.members[i]));pts=p.exists()?p.data().pts||0:0}catch(e){}tot+=pts;const r=document.createElement('div');r.className='rrow';const a=document.createElement('span');a.textContent=i+1;const b=document.createElement('span');b.textContent=(f.names[i]||'?')+(f.members[i]===f.owner?' 👑':'');const c=document.createElement('span');c.textContent=pts+' pts';r.append(a,b,c);fm.append(r)}
   const tr=document.createElement('p');tr.style.fontWeight='800';tr.textContent='Total de la familia: '+tot+' pts';fm.append(tr);
   $('#fi-go').onclick=async()=>{const v=$('#fi-n').value.trim().toLowerCase(),er=$('#fi-e');if(f.members.length>=5){er.textContent='La familia ya está llena (5).';return}
    try{const n=await getDoc(doc(db,'names',v));if(!n.exists()){er.textContent='No existe ese vecino.';return}const id=n.data().uid;if(f.members.includes(id)){er.textContent='Ya es de tu familia.';return}
     if(f.owner!==uid){er.textContent='Solo el jefe de familia 👑 puede invitar.';return}
     await updateDoc(doc(db,'families',S.fam),{invited:(f.invited||[]).filter(x=>x!==id).concat([id]).slice(-10)});er.style.color='var(--mint)';er.textContent='¡Invitación enviada!'}catch(e){er.textContent='No se pudo invitar.'}};
   $('#f-leave').onclick=async()=>{try{const i=f.members.indexOf(uid);await updateDoc(doc(db,'families',S.fam),{members:f.members.filter(x=>x!==uid),names:f.names.filter((x,k)=>k!==i)});S.fam='';scheduleSave();toast('Saliste de la familia');openFamily()}catch(e){toast('No se pudo')}};
   return}}
  const inv=await getDocs(query(collection(db,'families'),where('invited','array-contains',uid),limit(5)));
  el.innerHTML='<p class="soft">Junta a 2–5 vecinos como familia: tendrán apellido, un total de puntos juntos y saldrán en los videos.</p><div class="lbl">Invitaciones</div><div class="rk" id="finv"></div><div class="lbl">Crear mi familia ('+FAM_PRICE+' monedas)</div><input id="fc-n" maxlength="14" placeholder="Apellido de la familia"><p class="err" id="fc-e"></p><button class="btn" id="fc-go" style="width:100%">Crear familia</button>';
  const fi=$('#finv');if(!inv.size)fi.innerHTML='<p class="soft">No tienes invitaciones.</p>';
  inv.forEach(d=>{const f=d.data();const r=document.createElement('div');r.className='rrow';r.style.gridTemplateColumns='minmax(0,1fr) auto';const t=document.createElement('span');t.textContent='Familia '+f.name+' ('+f.members.length+'/5)';const b=document.createElement('button');b.className='btn';b.style.cssText='min-height:40px;padding:4px 12px;font-size:13px';b.textContent='Unirme';
   b.onclick=async()=>{try{await runTransaction(db,async tx=>{const s=await tx.get(d.ref);const x=s.data();if(!x||x.members.length>=5||!x.invited.includes(uid))throw 0;tx.update(d.ref,{members:x.members.concat([uid]),names:x.names.concat([S.name]),invited:x.invited.filter(y=>y!==uid)})});S.fam=d.id;scheduleSave();toast('¡Bienvenido a la familia '+f.name+'!');openFamily()}catch(e){toast('No se pudo unir')}};r.append(t,b);fi.append(r)});
  $('#fc-go').onclick=async()=>{const n=$('#fc-n').value.trim(),er=$('#fc-e');if(n.length<3||isBad(n)||!/^[\p{L}0-9 ]+$/u.test(n)){er.textContent='Elige otro apellido (3+ letras, sin groserías).';return}
   if(S.coins<FAM_PRICE){er.textContent='Necesitas '+FAM_PRICE+' monedas.';return}if(buying)return;
   try{const r=await addDoc(collection(db,'families'),{name:n,owner:uid,members:[uid],names:[S.name],invited:[],created:serverTimestamp()});const fid=r.id;const ok=await buy(FAM_PRICE,()=>{S.fam=fid},'¡Familia '+n+' creada!');if(ok)openFamily();else er.textContent='No se pudo cobrar. Intenta otra vez.'}catch(e){er.textContent='No se pudo crear.'}}}
 catch(e){el.innerHTML='<p class="soft">No se pudo cargar.</p>'}}

/* ================= MINIJUEGOS SOLOS ================= */
function openCatch(){open('<span class="tag">MINIJUEGO</span><h2 style="margin-top:8px">Atrapa monedas</h2><p class="soft">Mueve la canasta tocando la pantalla. ¡Cuidado con las bombas! 30 segundos.</p><canvas id="ct" width="720" height="960" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:16px;touch-action:none"></canvas><p class="soft" id="ctm" style="text-align:center;font-weight:700"></p>');
 const c=$('#ct'),g=c.getContext('2d');let bx=360,score=0,items=[],t0=performance.now(),last=t0,over=false;
 c.onpointerdown=c.onpointermove=e=>{if(e.type==='pointermove'&&!e.buttons&&e.pointerType!=='mouse')return;const r=c.getBoundingClientRect();bx=(e.clientX-r.left)/r.width*720};
 const step=now=>{if(!$('#ct'))return;const dt=Math.min(.05,(now-last)/1000);last=now;const el=(now-t0)/1000;
  if(!over&&Math.random()<dt*(2.2+el/10))items.push({x:40+Math.random()*640,y:-30,v:300+Math.random()*250+el*8,b:Math.random()<.18});
  g.fillStyle='#2a1d3b';g.fillRect(0,0,720,960);
  items.forEach(it=>{it.y+=it.v*dt;if(it.b){g.fillStyle='#1b1422';g.beginPath();g.arc(it.x,it.y,26,0,7);g.fill();g.fillStyle='#ff5d5d';g.fillRect(it.x-3,it.y-38,6,14)}else{g.fillStyle='#ffc94d';g.beginPath();g.arc(it.x,it.y,24,0,7);g.fill();g.strokeStyle='#d99b1f';g.lineWidth=5;g.beginPath();g.arc(it.x,it.y,15,0,7);g.stroke()}
   if(!over&&it.y>820&&it.y<880&&Math.abs(it.x-bx)<80){it.y=2000;if(it.b){score=Math.max(0,score-5);snd(150,.2,'sawtooth')}else{score++;snd(900,.04,'square',.04)}}});
  items=items.filter(i=>i.y<1000);
  g.fillStyle='#c98b5a';g.beginPath();g.roundRect(bx-80,840,160,60,16);g.fill();g.fillStyle='#8a5a3c';g.fillRect(bx-80,840,160,12);
  g.font='800 48px Poppins';g.textAlign='center';g.fillStyle='#fff';g.fillText(score+' 🪙',360,80);g.font='700 32px Poppins';g.fillText(Math.max(0,30-el).toFixed(0)+' s',360,130);
  if(!over&&el>=30){over=true;const won=Math.min(25,Math.round(score/2));$('#ctm').textContent='Atrapaste '+score+' · ganas '+won+' monedas';if(won)prize(won,'atrapa monedas');
   const b=document.createElement('button');b.className='btn';b.style.width='100%';b.textContent='Jugar otra vez';b.onclick=openCatch;$('#ctm').after(b)}
  requestAnimationFrame(step)};requestAnimationFrame(step)}
function openMemory(){open('<span class="tag">MINIJUEGO</span><h2 style="margin-top:8px">Memoria del barrio</h2><p class="soft">Repite la secuencia de colores. Cada ronda es más larga.</p><div id="mg" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:320px;margin:14px auto"></div><p class="soft" id="mm" style="text-align:center;font-weight:700"></p>');
 const cols=['#ff7a6e','#c79bff','#6fd0ff','#9be38a'],el=$('#mg');el.innerHTML=cols.map((c,i)=>'<button data-i="'+i+'" style="aspect-ratio:1;border:0;border-radius:22px;background:'+c+';opacity:.45;cursor:pointer"></button>').join('');
 const bs=[...el.children];let seq=[],inp=[],busy=true;
 const flash=i=>{bs[i].style.opacity=1;snd(330+i*110,.25);setTimeout(()=>{if(bs[i])bs[i].style.opacity=.45},300)};
 const play=async()=>{busy=true;$('#mm').textContent='Mira… (ronda '+seq.length+')';for(const i of seq){await new Promise(r=>setTimeout(r,520));if(!$('#mg'))return;flash(i)}await new Promise(r=>setTimeout(r,350));inp=[];busy=false;if($('#mm'))$('#mm').textContent='¡Tu turno!'};
 const next=()=>{seq.push(Math.floor(Math.random()*4));play()};
 el.onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;const i=+b.dataset.i;flash(i);inp.push(i);
  if(inp[inp.length-1]!==seq[inp.length-1]){busy=true;const lvl=seq.length-1,won=Math.min(25,lvl*3);$('#mm').textContent='Llegaste a la ronda '+lvl+' · ganas '+won+' monedas';if(won)prize(won,'memoria');
   const nb=document.createElement('button');nb.className='btn';nb.style.width='100%';nb.textContent='Jugar otra vez';nb.onclick=openMemory;$('#mm').after(nb);return}
  if(inp.length===seq.length){busy=true;setTimeout(next,500)}};
 setTimeout(next,500)}

/* ================= MENÚ "MÁS" ================= */
function openMore(){open('<h2>Más cosas que hacer</h2><div class="items" id="more"></div>');
 const L=[['dungeon','⚔️','Mazmorras'],['stadium','⚽','Estadio'],['house','🏠','Mi casa'],['visit','🏘️','Visitar casas'],['pet',S.pet?'🐾':'🍼',S.pet?'Mi mascota':'Adoptar'],['gym','💪','Gimnasio'],['family','👨‍👩‍👧','Familia'],['rank','📊','Ranking'],['me','👤','Mi perfil'],['vote','🏛️','Votación'],['shop','🛍️','Tienda']];
 $('#more').innerHTML=L.map(x=>'<button class="item" data-k="'+x[0]+'" style="border:0;color:var(--ink);cursor:pointer;font:700 15px Poppins;min-height:96px"><div style="font-size:34px">'+x[1]+'</div>'+x[2]+'</button>').join('');
 $('#more').onclick=e=>{const b=e.target.closest('[data-k]');if(b)go(b.dataset.k)}}


/* ======================= MAZMORRAS (PvE) ======================= */
const WEAP={escoba:['Palo de escoba',0,8,.45,62,'#c98b5a'],daga:['Daga',120,11,.30,56,'#cfd8e3'],espada:['Espada de hierro',500,17,.45,78,'#dfe6ee'],
 hacha:['Hacha de minero',1200,27,.70,82,'#a9b4c2'],lanza:['Lanza',2000,21,.50,112,'#e0c070'],fuego:['Espada de fuego',4500,35,.45,88,'#ff7b3a'],
 katana:['Katana neón',9000,44,.30,88,'#ff4fd8'],martillo:['Martillo del Rey',15000,62,.85,96,'#ffc94d']};
const ARMR={ropa:['Ropa normal',0,0,'#59a7ff'],cuero:['Armadura de cuero',300,4,'#a8693f'],hierro:['Armadura de hierro',1500,9,'#b8c2cc'],oro:['Armadura de oro',5000,16,'#ffc94d'],diamante:['Armadura de diamante',14000,26,'#7fe7ff']};
const LOOT={cola:['Cola de rata',2],baba:['Baba verde',3],ala:['Ala de murciélago',5],hueso:['Hueso',6],hierro:['Mineral de hierro',10],engrane:['Engrane',15],oro:['Lingote de oro',25],ecto:['Ectoplasma',30],gema:['Gema',45],
 diente:['Diente de Rata Reina',80],nucleo:['Núcleo de gólem',160],maletin:['Maletín del Licenciado',320],craneo:['Cráneo del Rey Liche',600]};
const EN={rata:{n:'Rata',hp:22,dmg:5,spd:115,r:18,col:'#8a7a8c',xp:6,drop:[['cola',.7]]},baba:{n:'Babosa',hp:38,dmg:7,spd:62,r:22,col:'#6fd06f',xp:8,drop:[['baba',.8]]},
 murcielago:{n:'Murciélago',hp:20,dmg:7,spd:175,r:16,col:'#6a5a8a',xp:10,erratic:1,drop:[['ala',.75]]},esqueleto:{n:'Esqueleto',hp:62,dmg:10,spd:80,r:22,col:'#e8e4da',xp:16,ranged:1,drop:[['hueso',.8],['hierro',.3]]},
 guardia:{n:'Guardia de oro',hp:120,dmg:16,spd:95,r:24,col:'#e6b23c',xp:32,drop:[['oro',.55],['engrane',.35]]},perrobot:{n:'Perro robot',hp:72,dmg:14,spd:185,r:20,col:'#9aa6b8',xp:26,drop:[['engrane',.7]]},
 fantasma:{n:'Fantasma',hp:130,dmg:20,spd:125,r:22,col:'#bfe8ff',xp:46,erratic:1,drop:[['ecto',.7]]},caballero:{n:'Caballero oscuro',hp:250,dmg:28,spd:88,r:26,col:'#4a4466',xp:72,ranged:1,drop:[['gema',.35],['hierro',.6]]},
 reina:{n:'Rata Reina',hp:520,dmg:14,spd:120,r:44,col:'#a0849c',xp:160,boss:1,drop:[['diente',1],['gema',.5]]},golem:{n:'Gólem de piedra',hp:1500,dmg:24,spd:75,r:54,col:'#8a7d6e',xp:420,boss:1,drop:[['nucleo',1],['gema',1]]},
 lic:{n:'El Licenciado',hp:3200,dmg:30,spd:135,r:46,col:'#e6b23c',xp:900,boss:1,drop:[['maletin',1],['oro',1],['gema',1]]},liche:{n:'Rey Liche',hp:7200,dmg:42,spd:105,r:52,col:'#7a6aa8',xp:2000,boss:1,drop:[['craneo',1],['gema',1],['ecto',1]]}};
const DUNG=[{id:'cloaca',n:'Cloacas de la ciudad',lvl:1,en:['rata','baba'],boss:'reina',floor:['#26332f','#2c3a35'],wall:'#16201d',light:'120,255,170',coins:[2,5]},
 {id:'mina',n:'Mina abandonada',lvl:5,en:['murcielago','esqueleto'],boss:'golem',floor:['#3a3128','#423830'],wall:'#1f1812',light:'255,190,90',coins:[4,9]},
 {id:'boveda',n:'Bóveda del Licenciado',lvl:10,en:['guardia','perrobot'],boss:'lic',floor:['#2e2840','#352e4a'],wall:'#17121f',light:'255,215,110',coins:[7,15]},
 {id:'cripta',n:'Cripta eterna',lvl:20,en:['fantasma','caballero'],boss:'liche',floor:['#1f2433','#252b3d'],wall:'#0d1018',light:'150,200,255',coins:[12,24]}];
const RPG0={lvl:1,xp:0,sp:0,fue:0,vel:0,def:0,vid:0,weap:'escoba',armr:'ropa',weaps:['escoba'],armrs:['ropa']};
const rp=()=>{if(!S.rpg)S.rpg=JSON.parse(JSON.stringify(RPG0));if(!S.loot)S.loot={};return S.rpg};
const xpNeed=l=>Math.round(60*Math.pow(l,1.55));
const pStats=()=>{const r=rp(),w=WEAP[r.weap]||WEAP.escoba;return{hp:100+r.vid*12+r.lvl*6,dmg:w[2]*(1+r.fue*.06),cd:w[3]*Math.max(.55,1-r.vel*.012),range:w[4],spd:190*(1+r.vel*.025),def:Math.min(.7,(ARMR[r.armr]||ARMR.ropa)[2]*.02+r.def*.015),crit:.05+r.fue*.004}};

/* ---------- hub ---------- */
function openDungeons(){const r=rp(),st=pStats(),need=xpNeed(r.lvl);
 open('<span class="tag">MAZMORRAS</span><h2 style="margin-top:8px">Nivel '+r.lvl+'</h2><div class="track"><i style="width:'+Math.min(100,r.xp/need*100)+'%;background:var(--gold)"></i></div><p class="soft">'+r.xp+' / '+need+' XP · ❤️ '+Math.round(st.hp)+' · ⚔️ '+Math.round(st.dmg)+' · 🛡️ '+Math.round(st.def*100)+'%</p>'
 +(r.sp?'<div class="lbl">Tienes '+r.sp+' puntos de habilidad</div>':'<div class="lbl">Habilidades</div>')+'<div class="rk" id="dsk"></div>'
 +'<div class="lbl">Elige mazmorra</div><div class="rk" id="dlist"></div>'
 +'<div class="row"><button class="btn alt" id="d-arm" style="flex:1">⚔️ Armería</button><button class="btn alt" id="d-sell" style="flex:1">💰 Vender botín</button></div>');
 const SK=[['fue','Fuerza','más daño y críticos'],['vel','Velocidad','te mueves y atacas más rápido'],['def','Defensa','recibes menos daño'],['vid','Vida','más corazones']];
 $('#dsk').innerHTML=SK.map(s=>'<div class="rrow" style="grid-template-columns:100px minmax(0,1fr) auto"><span>'+s[1]+' '+r[s[0]]+'</span><span class="soft" style="font-size:12px">'+s[2]+'</span>'+(r.sp?'<button class="btn" data-s="'+s[0]+'" style="min-height:40px;padding:2px 14px">+</button>':'<span></span>')+'</div>').join('');
 $('#dsk').onclick=e=>{const b=e.target.closest('[data-s]');if(!b||!r.sp)return;if(r[b.dataset.s]>=50){toast('Máximo 50');return}r[b.dataset.s]++;r.sp--;snd(800);scheduleSave();openDungeons()};
 $('#dlist').innerHTML=DUNG.map((d,i)=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><div><b>'+d.n+'</b><div class="soft" style="font-size:12px">Nivel recomendado '+d.lvl+' · Jefe: '+EN[d.boss].n+'</div></div><button class="btn'+(r.lvl<d.lvl?' alt':'')+'" data-d="'+i+'" style="min-height:44px;padding:4px 16px">'+(r.lvl<d.lvl?'⚠️ Entrar':'Entrar')+'</button></div>').join('');
 $('#dlist').onclick=e=>{const b=e.target.closest('[data-d]');if(b)startRun(DUNG[+b.dataset.d])};
 $('#d-arm').onclick=openArmory;$('#d-sell').onclick=openSell}
function openArmory(){const r=rp();
 const card=(k,v,kind)=>{const own=(kind==='w'?r.weaps:r.armrs).includes(k),eq=(kind==='w'?r.weap:r.armr)===k;
  return '<div class="item"><div style="height:60px;display:flex;align-items:center;justify-content:center"><div style="width:'+(kind==='w'?18:44)+'px;height:'+(kind==='w'?56:44)+'px;border-radius:'+(kind==='w'?'6px':'12px')+';background:'+(kind==='w'?v[5]:v[3])+'"></div></div><b>'+v[0]+'</b><span class="soft" style="font-size:12px;display:block">'+(kind==='w'?'Daño '+v[2]+' · alcance '+v[4]:'Defensa +'+v[2]*2+'%')+'</span><button class="btn'+(own?' alt':'')+'" data-k="'+k+'" data-t="'+kind+'">'+(eq?'Equipado':own?'Equipar':v[1].toLocaleString('es-MX')+' monedas')+'</button></div>'};
 open('<span class="tag">ARMERÍA</span><h2 style="margin-top:8px">Armas y armaduras</h2><p class="soft">Tienes <b>'+S.coins.toLocaleString('es-MX')+'</b> monedas.</p>'+capLine()+'<div class="lbl">Armas</div><div class="items">'+Object.entries(WEAP).map(([k,v])=>card(k,v,'w')).join('')+'</div><div class="lbl">Armaduras</div><div class="items">'+Object.entries(ARMR).map(([k,v])=>card(k,v,'a')).join('')+'</div><button class="btn alt" id="ar-back" style="width:100%">Volver</button>');
 SH.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,w=b.dataset.t==='w',v=(w?WEAP:ARMR)[k],list=w?'weaps':'armrs';
  if(!r[list].includes(k)){buy(v[1],()=>{const q=rp();q[list]=q[list].concat([k]);if(w)q.weap=k;else q.armr=k},'¡Compraste '+v[0]+'!').then(ok=>{if(ok)openArmory()});return}
  if(w)r.weap=k;else r.armr=k;hud();scheduleSave();openArmory()});
 $('#ar-back').onclick=openDungeons}
function openSell(){const L=S.loot||{},ks=Object.keys(L).filter(k=>L[k]>0&&LOOT[k]);const tot=ks.reduce((s,k)=>s+L[k]*LOOT[k][1],0);
 open('<span class="tag">COMPRADOR DE BOTÍN</span><h2 style="margin-top:8px">Vender botín</h2>'+capLine()+'<div class="rk" id="sl"></div><button class="btn" id="s-all" style="width:100%"'+(tot?'':' disabled')+'>Vender todo por '+tot.toLocaleString('es-MX')+' monedas</button><button class="btn alt" id="s-back" style="width:100%;margin-top:10px">Volver</button>');
 $('#sl').innerHTML=ks.length?ks.map(k=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto auto"><span>'+LOOT[k][0]+' ×'+L[k]+'</span><span class="soft">'+(L[k]*LOOT[k][1])+' 🪙</span><button class="btn alt" data-k="'+k+'" style="min-height:40px;padding:2px 12px">Vender</button></div>').join(''):'<p class="soft">No tienes botín. ¡Entra a una mazmorra!</p>';
 const sell=list=>{const left=Math.min(600,earnLeft());if(!left){capToast();return}if(list.reduce((a,k)=>a+S.loot[k]*LOOT[k][1],0)>left&&list.length===1){const k=list[0],n=Math.floor(left/LOOT[k][1]);if(!n){capToast();return}S.loot[k]-=n;const g=earn(n*LOOT[k][1],1);S.loot=Object.assign({},S.loot);hud();coin();toast('+'+g+' monedas · vendiste '+n+'. Lo demás, mañana');scheduleSave();openSell();return}let g=0;list.forEach(k=>{g+=S.loot[k]*LOOT[k][1];delete S.loot[k]});g=earn(g,1);S.loot=Object.assign({},S.loot);hud();coin();toast('+'+g.toLocaleString('es-MX')+' monedas');scheduleSave();openSell()};
 $('#sl').onclick=e=>{const b=e.target.closest('[data-k]');if(b)sell([b.dataset.k])};
 $('#s-all').onclick=()=>{const left=Math.min(600,earnLeft());let acc=0,list=[];for(const k of ks){if(acc+S.loot[k]*LOOT[k][1]>left)break;acc+=S.loot[k]*LOOT[k][1];list.push(k)}if(!list.length){sell([ks[0]]);return}sell(list);if(list.length<ks.length)setTimeout(()=>toast(earnLeft()?'Vende el resto en un momento':'Lo demás véndelo mañana'),900)};
 $('#s-back').onclick=openDungeons}

/* ---------- partida ---------- */
let DG=null;
function startRun(D){close();const st=pStats();
 const ov=document.createElement('div');ov.id='dg';ov.style.cssText='position:absolute;inset:0;z-index:25;background:#0b0810;touch-action:none;user-select:none;-webkit-user-select:none';
 ov.innerHTML='<canvas id="dgc" style="position:absolute;inset:0;width:100%;height:100%"></canvas>'
  +'<div style="position:absolute;top:10px;left:10px;right:10px;display:flex;gap:8px;align-items:center;pointer-events:none"><div style="flex:1;height:16px;background:#2a1d3b;border-radius:8px;overflow:hidden"><i id="dg-hp" style="display:block;height:100%;width:100%;background:#ff5d5d"></i></div><span class="pill" id="dg-info" style="pointer-events:auto">Sala 1</span><button class="pill" id="dg-exit" style="border:0;color:var(--ink);font:700 13px Poppins;pointer-events:auto;cursor:pointer">Salir</button></div>'
  +'<button id="dg-atk" style="position:absolute;right:22px;bottom:34px;width:96px;height:96px;border-radius:50%;border:0;background:rgba(255,93,93,.9);color:#fff;font:800 15px Poppins;box-shadow:0 6px 0 #b83a3a">ATACAR</button>'
  +'<button id="dg-dash" style="position:absolute;right:130px;bottom:30px;width:66px;height:66px;border-radius:50%;border:0;background:rgba(95,224,181,.9);color:#1c1328;font:800 12px Poppins">ESQUIVAR</button>'
  +'<div id="dg-msg" style="position:absolute;left:0;right:0;top:38%;text-align:center;font:800 34px Poppins;color:#fff;text-shadow:0 4px 12px #000;pointer-events:none"></div>';
 $('#app').append(ov);
 const cv3=$('#dgc'),g=cv3.getContext('2d');const AW=560,AH=860;
 DG={D,g,cv:cv3,ov,AW,AH,room:0,rooms:6,p:{x:AW/2,y:AH-140,hp:st.hp,max:st.hp,dir:0,cd:0,dash:0,dcd:0,inv:0,swing:0,face:-Math.PI/2},st,en:[],shots:[],drops:[],fx:[],nums:[],
  loot:{},coins:0,xp:0,kills:0,joy:null,atk:false,keys:{},t:0,last:performance.now(),state:'play',msgT:0,shake:0,doorOpen:false};
 const fit=()=>{const r=cv3.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv3.width=r.width*d;cv3.height=r.height*d;DG.sc=Math.min(cv3.width/AW,cv3.height/(AH+40));DG.ox=(cv3.width-AW*DG.sc)/2;DG.oy=(cv3.height-AH*DG.sc)/2+10*d};
 fit();DG.ro=new ResizeObserver(fit);DG.ro.observe(cv3);
 // controles
 const toW=(cx,cy)=>{const r=cv3.getBoundingClientRect(),d=cv3.width/r.width;return[((cx-r.left)*d-DG.ox)/DG.sc,((cy-r.top)*d-DG.oy)/DG.sc]};
 cv3.addEventListener('pointerdown',e=>{if(DG.joy)return;DG.joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};cv3.setPointerCapture(e.pointerId)});
 cv3.addEventListener('pointermove',e=>{const j=DG.joy;if(!j||j.id!==e.pointerId)return;let dx=e.clientX-j.x,dy=e.clientY-j.y;const m=Math.hypot(dx,dy),mx=60;if(m>mx){dx=dx/m*mx;dy=dy/m*mx}j.dx=dx/mx;j.dy=dy/mx});
 const up=e=>{if(DG.joy&&DG.joy.id===e.pointerId)DG.joy=null};cv3.addEventListener('pointerup',up);cv3.addEventListener('pointercancel',up);
 const atk=$('#dg-atk');atk.addEventListener('pointerdown',e=>{e.preventDefault();DG.atk=true});['pointerup','pointerleave','pointercancel'].forEach(ev=>atk.addEventListener(ev,()=>DG.atk=false));
 $('#dg-dash').addEventListener('pointerdown',e=>{e.preventDefault();dash()});
 $('#dg-exit').onclick=()=>{if(DG.state!=='play')return;if(DG.en.length&&!DG.doorOpen){toast('Termina la sala para salir con el botín, o pierde la mitad');DG.exitConfirm=(DG.exitConfirm||0)+1;if(DG.exitConfirm<2)return;endRun('flee')}else endRun('exit')};
 DG.kd=e=>{const k=e.key.toLowerCase();DG.keys[k]=1;if(k===' '||k==='j')DG.atk=true;if(k==='shift'||k==='k')dash()};DG.ku=e=>{const k=e.key.toLowerCase();DG.keys[k]=0;if(k===' '||k==='j')DG.atk=false};
 addEventListener('keydown',DG.kd);addEventListener('keyup',DG.ku);
 spawnRoom();requestAnimationFrame(dgLoop)}
function dash(){const p=DG&&DG.p;if(!p||p.dcd>0||DG.state!=='play')return;p.dash=.18;p.dcd=1.1;p.inv=Math.max(p.inv,.3);snd(500,.08,'triangle')}
function spawnRoom(){const d=DG,D=d.D;d.doorOpen=false;d.exitConfirm=0;d.shots=[];const boss=d.room===d.rooms-1;
 const scale=1+d.room*.12+Math.max(0,rp().lvl-D.lvl)*0;
 if(boss){addEnemy(D.boss,d.AW/2,220,1);msg('¡JEFE: '+EN[D.boss].n+'!')}
 else{const n=3+d.room*2;for(let i=0;i<n;i++){const k=D.en[i%D.en.length];addEnemy(k,70+Math.random()*(d.AW-140),110+Math.random()*(d.AH*.45),scale)}msg('Sala '+(d.room+1)+' de '+d.rooms)}
 $('#dg-info').textContent=boss?'Jefe':'Sala '+(d.room+1)+'/'+d.rooms}
function addEnemy(k,x,y,sc){const e=EN[k];DG.en.push({k,x,y,hp:e.hp*sc,max:e.hp*sc,dmg:e.dmg*(sc>1?1+(sc-1)*.6:1),spd:e.spd,r:e.r,vx:0,vy:0,cd:1+Math.random(),hit:0,t:Math.random()*9,kb:0})}
function msg(t){DG.msgT=1.8;const m=$('#dg-msg');if(m)m.textContent=t}
function dmgNum(x,y,v,col){DG.nums.push({x,y,v:typeof v==='number'?Math.round(v):v,t:0,col})}
function hurtPlayer(v){const p=DG.p;if(p.inv>0||DG.state!=='play')return;v=v*(1-DG.st.def);p.hp-=v;p.inv=.6;DG.shake=10;dmgNum(p.x,p.y-60,v,'#ff5d5d');snd(140,.15,'sawtooth',.08);
 if(p.hp<=0){p.hp=0;endRun('dead')}}
function killEnemy(e){const E=EN[e.k];DG.kills++;DG.xp+=Math.round(E.xp*(1+DG.room*.1));snd(260,.12,'square',.05);
 for(let i=0;i<10;i++)DG.fx.push({x:e.x,y:e.y,vx:(Math.random()-.5)*400,vy:(Math.random()-.5)*400,t:0,col:E.col});
 const c=DG.D.coins;DG.drops.push({x:e.x,y:e.y,k:'coin',v:Math.round((c[0]+Math.random()*(c[1]-c[0]))*(E.boss?12:1))});
 E.drop.forEach(([k,p])=>{if(Math.random()<p)DG.drops.push({x:e.x+(Math.random()-.5)*40,y:e.y+(Math.random()-.5)*40,k})})}
function swing(){const d=DG,p=d.p,st=d.st;if(p.cd>0)return;p.cd=st.cd;p.swing=.18;
 let tgt=null,best=1e9;d.en.forEach(e=>{const dd=Math.hypot(e.x-p.x,e.y-p.y);if(dd<best){best=dd;tgt=e}});
 if(tgt&&best<st.range+tgt.r+90)p.face=Math.atan2(tgt.y-p.y,tgt.x-p.x);
 snd(420,.06,'triangle',.05);
 d.en.forEach(e=>{const dx=e.x-p.x,dy=e.y-p.y,dist=Math.hypot(dx,dy);if(dist>st.range+e.r)return;let da=Math.atan2(dy,dx)-p.face;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>1.15&&dist>e.r+10)return;
  const crit=Math.random()<st.crit,v=st.dmg*(crit?2:1)*(.9+Math.random()*.2);e.hp-=v;e.hit=.12;e.kb=.12;e.vx=dx/dist*420;e.vy=dy/dist*420;dmgNum(e.x,e.y-e.r-10,crit?v:v,crit?'#ffc94d':'#fff');
  if((DG.p.weapon=rp().weap)==='fuego')e.burn=2})}
function dgLoop(now){const d=DG;if(!d)return;const dt=Math.min(.033,(now-d.last)/1000);d.last=now;d.t+=dt;
 if(d.state==='play')dgUpdate(dt);dgDraw();requestAnimationFrame(dgLoop)}
function dgUpdate(dt){const d=DG,p=d.p,st=d.st;
 let mx=0,my=0;if(d.joy){mx=d.joy.dx;my=d.joy.dy}const K=d.keys;mx+=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0);my+=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0);
 const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}
 const sp=st.spd*(p.dash>0?3.2:1);if(m>.1&&p.swing<=0)p.face=Math.atan2(my,mx);
 p.x=Math.max(50,Math.min(d.AW-50,p.x+mx*sp*dt));p.y=Math.max(70,Math.min(d.AH-50,p.y+my*sp*dt));p.mov=m>.1;
 p.cd-=dt;p.dash-=dt;p.dcd-=dt;p.inv-=dt;p.swing-=dt;if(d.atk)swing();
 d.en.forEach(e=>{const E=EN[e.k];e.t+=dt;e.hit-=dt;if(e.burn>0){e.burn-=dt;e.hp-=12*dt;if(Math.random()<dt*6)d.fx.push({x:e.x,y:e.y-10,vx:(Math.random()-.5)*60,vy:-120,t:0,col:'#ff7b3a'})}
  if(e.kb>0){e.kb-=dt;e.x+=e.vx*dt;e.y+=e.vy*dt}
  else{let dx=p.x-e.x,dy=p.y-e.y,dist=Math.hypot(dx,dy)||1;let vx=dx/dist,vy=dy/dist;
   if(E.erratic){vx+=Math.sin(e.t*4)*.8;vy+=Math.cos(e.t*3.3)*.8}
   if(E.ranged&&dist<260){vx=-vx*.6;vy=-vy*.6}
   if(E.boss&&e.charge>0){e.charge-=dt;vx*=3;vy*=3}
   e.x+=vx*E.spd*dt*(E.boss?1:1);e.y+=vy*E.spd*dt;
   e.cd-=dt;
   if(E.ranged&&e.cd<=0){e.cd=1.6+Math.random();d.shots.push({x:e.x,y:e.y,vx:dx/dist*300,vy:dy/dist*300,dmg:e.dmg,r:9,col:E.col})}
   if(E.boss&&e.cd<=0){e.cd=2.4;const n=e.k==='reina'?8:14;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+e.t;d.shots.push({x:e.x,y:e.y,vx:Math.cos(a)*240,vy:Math.sin(a)*240,dmg:e.dmg*.6,r:11,col:EN[e.k].col})}if(Math.random()<.5)e.charge=.6}
   if(dist<e.r+26)hurtPlayer(e.dmg)}
  e.x=Math.max(40,Math.min(d.AW-40,e.x));e.y=Math.max(60,Math.min(d.AH-40,e.y))});
 for(let i=0;i<d.en.length;i++)for(let j=i+1;j<d.en.length;j++){const a=d.en[i],b=d.en[j],dx=b.x-a.x,dy=b.y-a.y,dd=Math.hypot(dx,dy)||1,mn=a.r+b.r;if(dd<mn){const push=(mn-dd)/2;a.x-=dx/dd*push;a.y-=dy/dd*push;b.x+=dx/dd*push;b.y+=dy/dd*push}}
 d.en=d.en.filter(e=>{if(e.hp<=0){killEnemy(e);return false}return true});
 d.shots.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;if(Math.hypot(s.x-p.x,s.y-p.y)<s.r+20){hurtPlayer(s.dmg);s.dead=1}});
 d.shots=d.shots.filter(s=>!s.dead&&s.x>0&&s.x<d.AW&&s.y>0&&s.y<d.AH);
 d.drops.forEach(o=>{const dx=p.x-o.x,dy=p.y-o.y,dd=Math.hypot(dx,dy);if(dd<140){o.x+=dx/dd*420*dt;o.y+=dy/dd*420*dt}
  if(dd<28){o.got=1;if(o.k==='coin'){d.coins+=o.v;snd(1200,.04,'square',.03)}else{d.loot[o.k]=(d.loot[o.k]||0)+1;dmgNum(p.x,p.y-80,'+'+LOOT[o.k][0],'#5fe0b5');snd(900,.08)}}});
 d.drops=d.drops.filter(o=>!o.got);
 d.fx.forEach(f=>{f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.92;f.vy*=.92});d.fx=d.fx.filter(f=>f.t<.6);
 d.nums.forEach(n=>{n.t+=dt;n.y-=50*dt});d.nums=d.nums.filter(n=>n.t<.9);
 d.msgT-=dt;if(d.msgT<=0){const m=$('#dg-msg');if(m&&m.textContent)m.textContent=''}
 d.shake*=.85;
 if(!d.en.length&&!d.doorOpen){d.doorOpen=true;if(d.room===d.rooms-1){setTimeout(()=>{if(DG&&DG.state==='play')endRun('win')},1400);msg('¡Derrotaste al jefe!')}else msg('¡Sala limpia! Sube por la puerta ⬆️')}
 if(d.doorOpen&&d.room<d.rooms-1&&p.y<110&&Math.abs(p.x-d.AW/2)<70){d.room++;p.y=d.AH-110;p.hp=Math.min(p.max,p.hp+p.max*.15);spawnRoom()}
 const hb=$('#dg-hp');if(hb)hb.style.width=(p.hp/p.max*100)+'%'}
function dgDraw(){const d=DG,g=d.g,D=d.D,p=d.p,t=d.t;
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b0810';g.fillRect(0,0,d.cv.width,d.cv.height);
 const sx=d.shake?(Math.random()-.5)*d.shake:0,sy=d.shake?(Math.random()-.5)*d.shake:0;
 g.setTransform(d.sc,0,0,d.sc,d.ox+sx,d.oy+sy);
 for(let y=0;y<d.AH;y+=60)for(let x=0;x<d.AW;x+=60){g.fillStyle=D.floor[((x+y)/60)%2];g.fillRect(x,y,60,60)}
 g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<40;i++){const x=(i*137)%d.AW,y=(i*251)%d.AH;g.fillRect(x,y,14,6)}
 g.fillStyle=D.wall;g.fillRect(0,0,d.AW,46);g.fillRect(0,d.AH-30,d.AW,30);g.fillRect(0,0,30,d.AH);g.fillRect(d.AW-30,0,30,d.AH);
 // puerta
 g.fillStyle=d.doorOpen&&d.room<d.rooms-1?'#ffd77a':'#3a2b20';g.beginPath();g.roundRect(d.AW/2-60,0,120,52,[0,0,14,14]);g.fill();
 if(d.doorOpen&&d.room<d.rooms-1){g.fillStyle='rgba(255,215,120,'+(.3+.2*Math.sin(t*5))+')';g.beginPath();g.arc(d.AW/2,40,90,0,7);g.fill()}
 // antorchas
 [[60,90],[d.AW-60,90],[60,d.AH-80],[d.AW-60,d.AH-80]].forEach(([x,y],i)=>{const fl=.8+.2*Math.sin(t*12+i*2);const gr=g.createRadialGradient(x,y,4,x,y,180);gr.addColorStop(0,'rgba('+D.light+','+(.35*fl)+')');gr.addColorStop(1,'rgba('+D.light+',0)');g.fillStyle=gr;g.fillRect(x-180,y-180,360,360);
  g.fillStyle='#ffb347';g.beginPath();g.ellipse(x,y-8,7,12*fl,0,0,7);g.fill()});
 // botín
 d.drops.forEach(o=>{const b=Math.sin(t*6+o.x)*3;if(o.k==='coin'){g.fillStyle='#ffc94d';g.beginPath();g.arc(o.x,o.y+b,10,0,7);g.fill()}else{g.fillStyle='#5fe0b5';g.beginPath();g.roundRect(o.x-9,o.y-9+b,18,18,5);g.fill();g.fillStyle='rgba(95,224,181,.25)';g.beginPath();g.arc(o.x,o.y+b,20,0,7);g.fill()}});
 // enemigos
 d.en.forEach(e=>{const E=EN[e.k],bob=Math.sin(e.t*8)*3;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(e.x,e.y+e.r*.8,e.r,e.r*.35,0,0,7);g.fill();
  g.fillStyle=e.hit>0?'#ffffff':E.col;g.globalAlpha=e.k==='fantasma'?.75:1;g.beginPath();g.ellipse(e.x,e.y+bob,e.r,e.r*(E.erratic?.8:1),0,0,7);g.fill();
  if(e.k==='murcielago'){g.beginPath();g.ellipse(e.x-e.r*1.2,e.y-4+bob+Math.sin(e.t*30)*6,e.r*.9,e.r*.35,0,0,7);g.ellipse(e.x+e.r*1.2,e.y-4+bob+Math.sin(e.t*30)*6,e.r*.9,e.r*.35,0,0,7);g.fill()}
  if(e.k==='lic'){g.fillStyle='#1b1422';g.fillRect(e.x-e.r*.6,e.y-e.r*.35+bob,e.r*1.2,e.r*.3);g.fillStyle='#c8283c';g.fillRect(e.x-5,e.y+e.r*.1+bob,10,e.r*.6)}
  if(e.k==='golem'||e.k==='caballero'){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(e.x-e.r*.7,e.y-e.r*.1+bob,e.r*1.4,6)}
  g.globalAlpha=1;g.fillStyle=E.boss?'#ff3b3b':'#231a2a';const ey=e.y-e.r*.2+bob,ex=e.r*.35,er=Math.max(3,e.r*.13);g.beginPath();g.arc(e.x-ex,ey,er,0,7);g.arc(e.x+ex,ey,er,0,7);g.fill();
  if(e.hp<e.max){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(e.x-e.r,e.y-e.r-16,e.r*2,6);g.fillStyle=E.boss?'#ff5d5d':'#5fe0b5';g.fillRect(e.x-e.r,e.y-e.r-16,e.r*2*Math.max(0,e.hp/e.max),6)}});
 // jugador
 const blink=p.inv>0&&Math.floor(t*20)%2;if(!blink){g.save();drawChar(g,p.x,p.y+24,1.9,S.look,t,p.mov,Math.cos(p.face)>=0?1:-1,'',0);g.restore();
  const w=WEAP[rp().weap]||WEAP.escoba,sw=p.swing>0?(1-p.swing/.18):0,a=p.face-1+sw*2.2;
  g.save();g.translate(p.x,p.y-10);g.rotate(a);g.fillStyle=w[5];g.beginPath();g.roundRect(14,-4,w[4]*.55,8,4);g.fill();g.fillStyle='#5a3a2a';g.fillRect(6,-5,12,10);g.restore();
  if(p.swing>0){g.strokeStyle='rgba(255,255,255,'+(p.swing/.18*.7)+')';g.lineWidth=10;g.beginPath();g.arc(p.x,p.y-10,d.st.range*.85,p.face-1.1,p.face+1.1);g.stroke()}
  if(rp().armr!=='ropa'){g.strokeStyle=ARMR[rp().armr][3];g.lineWidth=4;g.beginPath();g.arc(p.x,p.y-20,30,0,7);g.globalAlpha=.35;g.stroke();g.globalAlpha=1}}
 // disparos y efectos
 d.shots.forEach(s=>{g.fillStyle=s.col;g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(s.x,s.y,s.r*.4,0,7);g.fill()});
 d.fx.forEach(f=>{g.globalAlpha=1-f.t/.6;g.fillStyle=f.col;g.beginPath();g.arc(f.x,f.y,5,0,7);g.fill()});g.globalAlpha=1;
 d.nums.forEach(n=>{g.globalAlpha=1-n.t/.9;g.font='800 '+(typeof n.v==='number'&&n.col==='#ffc94d'?34:26)+'px Poppins';g.textAlign='center';g.fillStyle='#000';g.fillText(n.v,n.x+2,n.y+2);g.fillStyle=n.col;g.fillText(n.v,n.x,n.y)});g.globalAlpha=1;
 // viñeta
 const vg=g.createRadialGradient(d.AW/2,d.AH/2,d.AH*.3,d.AW/2,d.AH/2,d.AH*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,d.AW,d.AH);
 // joystick
 if(d.joy){g.setTransform(1,0,0,1,0,0);const r=d.cv.getBoundingClientRect(),k=d.cv.width/r.width,jx=(d.joy.x-r.left)*k,jy=(d.joy.y-r.top)*k;g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(jx,jy,60*k,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(jx+d.joy.dx*60*k,jy+d.joy.dy*60*k,26*k,0,7);g.fill()}}
function endRun(why){const d=DG;if(!d||d.state!=='play')return;d.state='end';
 const keep=why==='dead'||why==='flee'?.5:1;const loot={};Object.entries(d.loot).forEach(([k,v])=>{const n=Math.floor(v*keep);if(n)loot[k]=n});const coins=Math.floor(d.coins*keep);
 const r=rp();let xp=d.xp,ups=0;r.xp+=xp;while(r.xp>=xpNeed(r.lvl)&&ups<3){r.xp-=xpNeed(r.lvl);r.lvl++;r.sp+=3;ups++}if(r.xp>=xpNeed(r.lvl))r.xp=xpNeed(r.lvl)-1;
 Object.entries(loot).forEach(([k,v])=>S.loot[k]=Math.min(9999,(S.loot[k]||0)+v));S.loot=Object.assign({},S.loot);
 const cg=earn(coins);const lostC=Math.round(coins*coinMult())-cg;hud();scheduleSave();if(lostC>0)setTimeout(capToast,1500);
 const t=why==='win'?'🏆 ¡Mazmorra completada!':why==='dead'?'💀 Caíste…':why==='flee'?'🏃 Huiste':'🚪 Saliste con tu botín';
 const box=document.createElement('div');box.style.cssText='position:absolute;inset:0;display:flex;align-items:flex-end;background:rgba(10,5,18,.6);z-index:2';
 box.innerHTML='<div class="sheet"><h2 id="er-t"></h2><p class="soft" id="er-s"></p><div class="rk" id="er-l"></div><button class="btn" id="er-go" style="width:100%">Volver a las mazmorras</button></div>';
 d.ov.append(box);$('#er-t').textContent=t;$('#er-s').textContent=(keep<1?'Perdiste la mitad del botín. ':'')+'+'+xp+' XP · +'+cg+' monedas · '+d.kills+' enemigos'+(ups?' · ⬆️ ¡Subiste a nivel '+r.lvl+'! (+'+ups*3+' puntos)':'');
 $('#er-l').innerHTML=Object.keys(loot).length?Object.entries(loot).map(([k,v])=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><span>'+LOOT[k][0]+'</span><span>×'+v+'</span></div>').join(''):'<p class="soft">Sin botín esta vez.</p>';
 if(why==='win'){coin();setTimeout(coin,200)}else snd(180,.4,'sawtooth',.06);
 $('#er-go').onclick=()=>{removeEventListener('keydown',d.kd);removeEventListener('keyup',d.ku);d.ro.disconnect();d.ov.remove();DG=null;openDungeons()}}

/* ================= CUENTA (guardar personaje / iniciar sesión) ================= */
const inApp=/FBAN|FBAV|Instagram|TikTok|musical_ly|Bytedance|Line\//i.test(navigator.userAgent);
const AUTHMSG={'auth/credential-already-in-use':'Esa cuenta de Google ya tiene otro personaje. Usa "Iniciar sesión" para entrar con ella.','auth/email-already-in-use':'Ese correo ya tiene otro personaje. Usa "Iniciar sesión" para entrar con él.','auth/invalid-email':'El correo no es válido.','auth/weak-password':'La contraseña debe tener al menos 6 caracteres.','auth/wrong-password':'Contraseña incorrecta.','auth/invalid-credential':'Correo o contraseña incorrectos.','auth/user-not-found':'No hay ninguna cuenta con ese correo.','auth/popup-blocked':'Tu navegador bloqueó la ventana. Ábrelo en Chrome o Safari.','auth/popup-closed-by-user':'Cerraste la ventana antes de terminar.','auth/too-many-requests':'Demasiados intentos. Espera un rato.','auth/operation-not-allowed':'Esta opción todavía no está activada.','auth/network-request-failed':'Sin conexión. Revisa tu internet.'};
const amsg=e=>AUTHMSG[e&&e.code]||'No se pudo. Intenta de nuevo.';
const isSaved=()=>auth.currentUser&&!auth.currentUser.isAnonymous;
function accountBox(){const u=auth.currentUser;
 if(isSaved()){const em=u.email||'tu cuenta';return '<div class="lbl">Cuenta</div><p class="soft">✅ Tu personaje está guardado en <b id="acc-em"></b>. Puedes entrar desde cualquier celular con "Ya tengo cuenta".</p><button class="btn alt" id="acc-out" style="width:100%">Cerrar sesión en este celular</button>'}
 return '<div class="lbl">⚠️ Tu personaje no está guardado</div><p class="soft">Si borras el navegador o cambias de celular, lo pierdes. Guárdalo para entrar desde cualquier lado.</p>'+(inApp?'<p class="err">Estás dentro de TikTok o Instagram: para usar Google abre el juego en Chrome o Safari (menú ··· → Abrir en navegador).</p>':'')
  +'<button class="btn" id="acc-g" style="width:100%">Guardar con Google</button><div class="lbl">o con correo</div><input id="acc-e" type="email" autocomplete="email" placeholder="Correo"><input id="acc-p" type="password" autocomplete="new-password" placeholder="Contraseña (6+ caracteres)" style="margin-top:8px"><p class="err" id="acc-err"></p><button class="btn alt" id="acc-go" style="width:100%">Guardar con correo</button>'}
function bindAccount(){const err=t=>{const e=$('#acc-err');if(e)e.textContent=t;else toast(t)};
 if(isSaved()){$('#acc-em').textContent=auth.currentUser.email||'tu cuenta';$('#acc-out').onclick=async()=>{await signOut(auth);location.reload()};return}
 $('#acc-g').onclick=async()=>{try{await linkWithPopup(auth.currentUser,new GoogleAuthProvider());toast('✅ Personaje guardado con Google');coin();openMe()}catch(e){err(amsg(e))}};
 $('#acc-go').onclick=async()=>{const em=$('#acc-e').value.trim(),pw=$('#acc-p').value;if(!em||pw.length<6){err('Escribe tu correo y una contraseña de 6+ caracteres.');return}
  try{await linkWithCredential(auth.currentUser,EmailAuthProvider.credential(em,pw));toast('✅ Personaje guardado');coin();openMe()}catch(e){err(amsg(e))}}}
function openLogin(){open('<span class="tag">YA TENGO CUENTA</span><h2 style="margin-top:8px">Entrar con mi personaje</h2><p class="soft">Usa la misma cuenta con la que guardaste tu personaje.</p>'+(inApp?'<p class="err">Estás dentro de TikTok o Instagram: para usar Google abre el juego en Chrome o Safari.</p>':'')
 +'<button class="btn" id="li-g" style="width:100%">Entrar con Google</button><div class="lbl">o con correo</div><input id="li-e" type="email" autocomplete="email" placeholder="Correo"><input id="li-p" type="password" autocomplete="current-password" placeholder="Contraseña" style="margin-top:8px"><p class="err" id="li-err"></p><button class="btn alt" id="li-go" style="width:100%">Entrar</button><button class="opt" id="li-fg" style="width:100%;margin-top:10px">Olvidé mi contraseña</button>');
 const err=t=>{$('#li-err').textContent=t};
 $('#li-g').onclick=async()=>{try{await signInWithPopup(auth,new GoogleAuthProvider());location.reload()}catch(e){err(amsg(e))}};
 $('#li-go').onclick=async()=>{try{await signInWithEmailAndPassword(auth,$('#li-e').value.trim(),$('#li-p').value);location.reload()}catch(e){err(amsg(e))}};
 $('#li-fg').onclick=async()=>{const em=$('#li-e').value.trim();if(!em){err('Escribe tu correo arriba.');return}try{await sendPasswordResetEmail(auth,em);err('Te mandamos un correo para cambiar tu contraseña.')}catch(e){err(amsg(e))}}}

/* ---------- arranque ---------- */
fetch('events.json',{cache:'no-store'}).then(r=>r.json()).then(e=>{EVENT=e;if(mode==='city')hud()}).catch(()=>{});
auth.authStateReady().then(()=>{if(!auth.currentUser)return signInAnonymously(auth)}).catch(e=>{$('#load').textContent='No se pudo conectar. Revisa tu internet y recarga la página.'});
$('#b-login').onclick=()=>{snd();openLogin()};
onAuthStateChanged(auth,async u=>{if(!u)return;uid=u.uid;
 try{const d=await getDoc(doc(db,'players',uid));if(d.exists()){const v=d.data();registered=true;Object.assign(S,{name:v.name,look:v.look,barrio:v.barrio,coins:v.coins,owned:v.owned,pts:v.pts,best:v.best,stats:v.stats||{pot:0,pun:0,ref:0},energy:v.energy??5,eday:v.eday||'',furn:v.furn||[],pet:v.pet||null,fam:v.fam||'',rpg:v.rpg||null,loot:v.loot||{},cday:v.cday||0,cearn:v.cearn||0,paidSeen:v.paidSeen||0});prevPts=S.pts;watchPaid();if(isSaved())checkPayments();if(/[?&]pago=ok/.test(location.search)){setTimeout(()=>toast('⏳ Revisando tu pago… tus monedas llegan en unos segundos'),1200);history.replaceState(null,'',location.pathname)}else if(/[?&]pago=cancelado/.test(location.search)){setTimeout(()=>toast('Pago cancelado. No se cobró nada'),1200);history.replaceState(null,'',location.pathname)}
   $('#b-cont').style.display='block';$('#b-cont').textContent='Seguir como '+v.name;$('#b-start').style.display='none'}}catch(e){console.warn(e)}
 $('#load').hidden=true;loadNeighbors()});
