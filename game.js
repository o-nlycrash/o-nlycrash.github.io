import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged, GoogleAuthProvider, linkWithPopup, signInWithPopup, EmailAuthProvider, linkWithCredential, signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, writeBatch, updateDoc, setDoc, serverTimestamp, collection, query, where, orderBy, limit, getDocs, getCountFromServer, getAggregateFromServer, sum, onSnapshot, runTransaction, addDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-functions.js";
import { getDatabase, ref as rRef, set as rSet, update as rUpdate, remove as rRemove, get as rGet, push as rPush, onValue as rOnValue, onChildAdded as rOnChildAdded, onChildChanged as rOnChildChanged, onChildRemoved as rOnChildRemoved, onDisconnect as rOnDisconnect, serverTimestamp as rServerTime, runTransaction as rTx, query as rQuery, limitToLast as rLimitLast } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js";

// iPhone: evita el zoom por doble toque o pellizco al tocar rápido
(()=>{let lt=0;document.addEventListener('touchend',e=>{const n=Date.now(),t=e.target;if(n-lt<350&&!(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))){e.preventDefault();const b=t&&t.closest&&t.closest('button,a,[data-k],[data-e],[data-p],[data-t]');if(b)b.click()}lt=n},{passive:false});
 ['gesturestart','gesturechange','gestureend','dblclick'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}))})();
const app = initializeApp(firebaseConfig);
const auth = getAuth(app), db = getFirestore(app), fns = getFunctions(app, "us-central1");
const MUST={on:0};const NORANK=['BqVlkuZvBNOIuGkfzPxVlv9NnN03'];// el creador no sale en los rankings
let rdb=null;try{rdb=getDatabase(app)}catch(e){console.warn(e)}
const $ = s => document.querySelector(s);
const cv = $('#cv'), cx = cv.getContext('2d');
const SKIN=['#ffd9b8','#f1b98a','#d39466','#a8693f','#6e4327'];
const SHIRT=['#ff5d5d','#ffc94d','#5fe0b5','#59a7ff','#b37bff','#f4f0ea','#2b2b38'];
const HCOL=['#2a1a12','#6b3f1f','#c98b3a','#f3d27a','#ff7aa8','#6fd0ff'];
const HAIR=['Corto','Rapado','Rizos','Coleta','Largo','Chongo','Trenzas','Afro','Mohicano'];
// [clave, nombre, precio, bonificación]
const ACC=[['none','Nada',0,''],['gorra','Gorra',100,''],['mono','Moño',90,''],['flor','Flor en el pelo',110,''],['gorrolana','Gorro de lana',120,''],['bandana','Bandana',140,''],['lentes','Lentes',150,''],
 ['audif','Audífonos',250,''],['chef','Gorro de chef',250,''],['sombrero','Sombrero vaquero',300,''],['gafasneon','Gafas neón',350,''],['orejasgato','Orejas de gato',400,''],['mochila','Mochila',500,''],
 ['cuernos','Cuernos de diablito',600,''],['aureola','Aureola de ángel',600,''],['mascara','Máscara de luchador',700,''],['corona','Corona',800,''],['casco','Casco vikingo',900,''],
 ['fundador','Corona Fundadora',0,'Exclusiva de los primeros 50 vecinos'],['capa','Capa de héroe',2500,'+10% monedas y +10% de tope diario'],['alas','Alas de neón',3500,'+2 de energía en el gimnasio'],['aura','Aura de fuego',4500,'+10% puntos por gol'],['diamante','Corona de diamante',9000,'+20% monedas y +20% de tope diario']];
const ACCK=ACC.map(a=>a[0]);
const has=k=>S.owned.includes(k);
const coinMult=()=>1+(has('capa')?.1:0)+(has('diamante')?.2:0)+compCoin()+(typeof petHappy==='function'&&petHappy()?.05:0);
const ptsMult=()=>has('aura')?1.1:1;
const BAR=[
 {id:'coral',n:'Barrio Coral',d:'Los más ruidosos de la ciudad',c:'#ff7a6e',g:'#3a2030'},
 {id:'neon',n:'Neón Norte',d:'Nunca duermen',c:'#c79bff',g:'#2a2140'},
 {id:'puerto',n:'El Puerto',d:'Gente de mar, gente dura',c:'#6fd0ff',g:'#1d2a3c'},
 {id:'colina',n:'La Colina',d:'Tranquilos… hasta que pierden',c:'#9be38a',g:'#22301f'}];
const BAD=['puta','puto','mierda','verga','pendej','culo','cono','pinga','chinga','marica','joto','nazi','hitler','sexo','porn','fuck','shit','bitch','nigg','idiota','estupid','imbecil','perra','zorra','pene','vagina','droga','narco','matar','muerte','violar','cabron','mamada','polla','gilipo','retrasad','kkk'];

let uid=null, registered=false, EVENT=null;
let S={name:'',look:{skin:1,shirt:0,hair:0,hcol:0,acc:'none',sex:0},barrio:null,coins:20,owned:['none'],pts:0,best:0,stats:{pot:0,pun:0,ref:0},energy:5,eday:'',furn:[],pet:null,fam:'',rpg:null,loot:{},cday:0,cearn:0,paidSeen:0,
 job:'',jx:{},pacc:[],bichos:[],buddy:'',nets:0,dex:[],plot:''};
let vote=null;

/* ---------- sonido ---------- */
let ac=null;
function snd(f=600,d=.08,type='sine',v=.08){v*=(window.__sfxV??1);if(v<=.0002)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*1.5,ac.currentTime+d);g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const coin=()=>{snd(880,.07,'square',.04);setTimeout(()=>snd(1320,.12,'square',.04),70)};

/* ---------- personaje vectorial ---------- */
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)}
function crownPath(c,y,w,h){c.beginPath();c.moveTo(-w,y);c.lineTo(-w,y-h);c.lineTo(-w/2,y-h*.55);c.lineTo(0,y-h*1.15);c.lineTo(w/2,y-h*.55);c.lineTo(w,y-h);c.lineTo(w,y);c.closePath()}
// L.uni = uniforme de vocación (solo se dibuja; no se guarda)
function drawChar(c,x,y,s,L,t,mov,dir,name,me){
 c.save();c.translate(x,y);c.scale(s,s);
 const fem=L.sex===1, acc=L.acc, uni=L.uni||'';
 c.fillStyle='rgba(0,0,0,.32)';c.beginPath();c.ellipse(0,0,15,5,0,0,7);c.fill();
 if(acc==='aura'){const g=c.createRadialGradient(0,-30,4,0,-30,38);g.addColorStop(0,'rgba(255,140,40,.55)');g.addColorStop(1,'rgba(255,60,20,0)');c.fillStyle=g;c.beginPath();c.arc(0,-30,38+2*Math.sin(t*8),0,7);c.fill()}
 if(acc==='alas'){for(const sg of[-1,1]){c.fillStyle='rgba(120,220,255,.75)';c.beginPath();c.moveTo(sg*6,-28);c.quadraticCurveTo(sg*34,-62+3*Math.sin(t*6),sg*30,-18);c.quadraticCurveTo(sg*22,-24,sg*6,-20);c.fill()}}
 if(acc==='pase_capa'){const g=c.createLinearGradient(-15,-32,15,-4);g.addColorStop(0,'#2a1d6a');g.addColorStop(1,'#ff4fd8');c.fillStyle=g;c.beginPath();c.moveTo(-11,-32);c.lineTo(11,-32);c.lineTo(16+Math.sin(t*5)*2,-2);c.lineTo(-16,-2);c.closePath();c.fill();c.fillStyle='#fff';for(let i=0;i<5;i++){c.beginPath();c.arc(-8+i*4,-26+((i*7)%20),1,0,7);c.fill()}}
 if(acc==='pase_alas'){for(const sg of[-1,1]){c.fillStyle='rgba(255,140,40,.85)';c.beginPath();c.moveTo(sg*6,-28);c.quadraticCurveTo(sg*40,-70+4*Math.sin(t*7),sg*34,-14);c.quadraticCurveTo(sg*22,-22,sg*6,-20);c.fill();c.fillStyle='rgba(255,220,90,.8)';c.beginPath();c.moveTo(sg*8,-26);c.quadraticCurveTo(sg*28,-56,sg*24,-18);c.fill()}}
 if(acc==='pase_aura'){for(let i=0;i<6;i++){c.strokeStyle='hsla('+((t*120+i*60)%360)+',90%,65%,.6)';c.lineWidth=3;c.beginPath();c.arc(0,-30,30+i*2+Math.sin(t*4+i)*2,i,i+2.2);c.stroke()}}
 if(acc==='capa'){c.fillStyle='#d6283c';c.beginPath();c.moveTo(-11,-32);c.lineTo(11,-32);c.lineTo(15+Math.sin(t*5)*2,-4);c.lineTo(-15,-4);c.closePath();c.fill()}
 if(acc==='mochila'){c.fillStyle='#e0703c';rr(c,-dir*10-8,-34,16,20,6);c.fill()}
 if(L.ta){for(let i=0;i<8;i++){const a=t*2+i*.785;c.fillStyle='rgba(255,201,77,'+(.5+.4*Math.sin(t*5+i))+')';c.beginPath();c.arc(Math.cos(a)*26,-30+Math.sin(a)*34,2.4,0,7);c.fill()}}
 if(L.va){for(let i=0;i<3;i++){c.strokeStyle='rgba(180,80,255,'+(.35+.2*Math.sin(t*3+i))+')';c.lineWidth=2;c.beginPath();c.ellipse(0,-30,22+i*5,40+i*6,t*(i%2?1:-1)*.8,0,5.2);c.stroke()}}if(L.rz)raceBack(c,L,t,dir,mov);
 const bob=mov?Math.abs(Math.sin(t*11))*2.2:Math.sin(t*2.2)*.7, sw=mov?Math.sin(t*11)*4:0;
 const lw=fem?5:6,PC=L.sk&&SKM[L.sk]?SKM[L.sk][4]:PANTS[L.pants|0];c.fillStyle=fem?SKIN[L.skin]||SKIN[0]:PC;
 rr(c,-7.5,-15+Math.max(0,sw)*.5,lw,15-Math.max(0,sw)*.5,3);c.fill();rr(c,2.5,-15+Math.max(0,-sw)*.5,lw,15-Math.max(0,-sw)*.5,3);c.fill();
 if(fem){c.fillStyle='#2b2236';rr(c,-8.5,-3,7,3.5,2);c.fill();rr(c,1.5,-3,7,3.5,2);c.fill()}
 const by=-bob, hc=HCOL[L.hcol]||HCOL[0], hy=-46+by, H=L.hair|0;
 if(L.sk)skinBack(c,L.sk,t,by,dir);
 // pelo de atrás
 c.fillStyle=hc;
 if(H===4){rr(c,-14,hy-4,28,fem?30:26,9);c.fill()}
 if(H===3){c.beginPath();c.arc(-dir*13,hy+2,6,0,7);c.fill()}
 if(H===6){for(const sg of[-1,1]){rr(c,sg*13-3,hy-2,6,24,3);c.fill();c.beginPath();c.arc(sg*13,hy+23,3.5,0,7);c.fill()}}
 if(H===7){c.beginPath();c.arc(0,hy-3,20,0,7);c.fill()}
 // cuerpo (mujer: vestido con falda)
 const shc=uni==='policia'?'#2f5fb8':uni==='bombero'?'#e0442e':uni==='doctor'?'#f4f0ea':uni==='ladron'?'#2b2b38':L.sk&&SKM[L.sk]?SKM[L.sk][3]:SHIRT[L.shirt]||SHIRT[0];
 c.fillStyle=shc;
 if(fem){c.beginPath();c.moveTo(-10,-34+by);c.lineTo(10,-34+by);c.quadraticCurveTo(12,-30+by,11,-24+by);c.lineTo(15,-10+by);c.quadraticCurveTo(0,-6+by,-15,-10+by);c.lineTo(-11,-24+by);c.quadraticCurveTo(-12,-30+by,-10,-34+by);c.fill()}
 else{rr(c,-12,-34+by,24,22,9);c.fill()}
 c.save();c.clip();c.fillStyle='rgba(0,0,0,.18)';c.fillRect(4,-40+by,14,34);
 if(uni==='ladron'){c.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<3;i++)c.fillRect(-14,-31+by+i*7,30,3)}
 if(uni==='policia'){c.fillStyle='#ffc94d';c.beginPath();c.arc(-5,-27+by,2.6,0,7);c.fill()}
 if(uni==='doctor'){c.fillStyle='#ff5d5d';c.fillRect(3,-29+by,6,2);c.fillRect(5,-31+by,2,6)}
 c.restore();
 if(fem&&(L.pants!==undefined||L.sk)){c.fillStyle=PC;c.beginPath();c.moveTo(-11.3,-21+by);c.lineTo(11.3,-21+by);c.lineTo(15,-10+by);c.quadraticCurveTo(0,-6+by,-15,-10+by);c.closePath();c.fill()}
 if(fem){c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-11,-24+by,22,2.5)}
 drawArms(c,L,t,mov,dir,by,shc,SKIN[L.skin]||SKIN[0]);
 // cabeza
 c.fillStyle=SKIN[L.skin]||SKIN[0];c.beginPath();c.arc(0,hy,13.5,0,7);c.fill();
 c.save();c.clip();c.fillStyle='rgba(60,20,30,.16)';c.beginPath();c.arc(-9,hy,15,0,7);c.rect(30,-80,-60,100);c.fill('evenodd');c.restore();
 // pelo de arriba
 c.fillStyle=hc;
 if(H===0||H===3||H===4||H===6||H===5){c.beginPath();c.arc(0,hy,14,Math.PI*1.02,Math.PI*1.98);c.fill();c.beginPath();c.ellipse(-dir*3,hy-9,12,6,0,0,7);c.fill()}
 if(H===5){c.beginPath();c.arc(0,hy-17,7.5,0,7);c.fill()}
 if(H===1){c.globalAlpha=.55;c.beginPath();c.arc(0,hy,13.6,Math.PI*1.08,Math.PI*1.92);c.fill();c.globalAlpha=1}
 if(H===2){for(let i=0;i<7;i++){const a=Math.PI*(1.0+i/6);c.beginPath();c.arc(Math.cos(a)*11,hy+Math.sin(a)*11,6,0,7);c.fill()}}
 if(H===7){c.beginPath();c.arc(0,hy-8,15,Math.PI*.95,Math.PI*2.05);c.fill()}
 if(H===8){rr(c,-3.5,hy-24,7,18,3);c.fill();c.globalAlpha=.4;c.beginPath();c.arc(0,hy,13.6,Math.PI*1.1,Math.PI*1.9);c.fill();c.globalAlpha=1}
 if(fem&&(H===0||H===1||H===2||H===8)){c.beginPath();c.ellipse(dir*-11,hy+6,4,9,0,0,7);c.ellipse(dir*11,hy+6,4,9,0,0,7);c.fill()}
 // cara
 const ex=dir*2;c.fillStyle='#231a2a';if(CFX?CFX.bl:(t%1!==0&&((t+Math.abs(x)*.37)%3.7)<.11)){c.strokeStyle='#231a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(-6.3+ex,hy+1);c.lineTo(-2.7+ex,hy+1);c.moveTo(2.7+ex,hy+1);c.lineTo(6.3+ex,hy+1);c.stroke()}else{c.beginPath();c.arc(-4.5+ex,hy+1,CFX&&CFX.md==='sorpresa'?2.4:1.9,0,7);c.arc(4.5+ex,hy+1,CFX&&CFX.md==='sorpresa'?2.4:1.9,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-4+ex,hy+.3,.6,0,7);c.arc(5+ex,hy+.3,.6,0,7);c.fill()}
 if(fem){c.strokeStyle='#231a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(-6.3+ex,hy-.6);c.lineTo(-7.6+ex,hy-2.2);c.moveTo(6.3+ex,hy-.6);c.lineTo(7.6+ex,hy-2.2);c.stroke();
  c.fillStyle='#e0566e';c.beginPath();c.ellipse(ex,hy+6.3,2.2,1.2,0,0,7);c.fill()}
 else{c.strokeStyle=hc;c.lineWidth=1.6;c.beginPath();c.moveTo(-6.5+ex,hy-3.4);c.lineTo(-2.6+ex,hy-3.8);c.moveTo(2.6+ex,hy-3.8);c.lineTo(6.5+ex,hy-3.4);c.stroke()}
 c.fillStyle='rgba(255,110,110,.35)';c.beginPath();c.arc(-8+ex,hy+5,2.4,0,7);c.arc(8+ex,hy+5,2.4,0,7);c.fill();
 if(CFX)cfxFace(c,ex,hy,fem,hc);
 // accesorios
 const A=uni?{policia:'gpoli',bombero:'gbombero',doctor:'gdoctor',repartidor:'gpizza',granjero:'gpaja',pescador:'gpesca',cientifico:'gciencia',ladron:'antifaz'}[uni]||acc:acc;
 if(A==='gorra'||A==='gpizza'||A==='gpoli'){c.fillStyle=A==='gpoli'?'#1f3f80':'#ff5d5d';c.beginPath();c.arc(0,hy-2,14.5,Math.PI,0);c.fill();rr(c,dir>=0?0:-20,hy-5,20,5,3);c.fill();
  if(A==='gpoli'){c.fillStyle='#ffc94d';c.beginPath();c.arc(0,hy-9,2.8,0,7);c.fill()}if(A==='gpizza'){c.fillStyle='#fff';c.font='800 9px Poppins,sans-serif';c.textAlign='center';c.fillText('P',0,hy-6)}}
 if(A==='lentes'||A==='gafasneon'||A==='gciencia'){c.fillStyle=A==='gafasneon'?'#ff4fd8':A==='gciencia'?'rgba(120,230,255,.85)':'#1b1422';rr(c,-10+ex,hy-2,8,6,2);c.fill();rr(c,2+ex,hy-2,8,6,2);c.fill();c.fillRect(-2+ex,hy,4,1.5);if(A==='gciencia'){c.fillStyle='#3a2b4d';c.fillRect(-14,hy-1,4,3);c.fillRect(10,hy-1,4,3)}}
 if(A==='antifaz'){c.fillStyle='#14101c';rr(c,-12+ex,hy-3,24,7,3);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-4.5+ex,hy+.5,1.4,0,7);c.arc(4.5+ex,hy+.5,1.4,0,7);c.fill();c.fillStyle='#2b2b38';c.beginPath();c.arc(0,hy-4,14.6,Math.PI,0);c.fill()}
 if(A==='audif'){c.strokeStyle='#2b2b38';c.lineWidth=3;c.beginPath();c.arc(0,hy,15.5,Math.PI*1.05,Math.PI*1.95);c.stroke();c.fillStyle='#ffc94d';rr(c,-18,hy-4,6,11,3);c.fill();rr(c,12,hy-4,6,11,3);c.fill()}
 if(A==='diamante'){c.fillStyle='#7fe7ff';crownPath(c,hy-9,11,15);c.fill();c.fillStyle='#ffffff';c.beginPath();c.arc(0,hy-14,2.4,0,7);c.fill();c.fillStyle='rgba(127,231,255,.35)';c.beginPath();c.arc(0,hy-18,16,0,7);c.fill()}
 if(A==='fundador'){c.fillStyle='#ffc94d';crownPath(c,hy-9,12,16);c.fill();c.fillStyle='#d6283c';c.beginPath();c.arc(0,hy-15,3,0,7);c.fill();c.fillStyle='rgba(255,230,120,'+(.5+.5*Math.sin(t*5))+')';c.font='10px sans-serif';c.textAlign='center';c.fillText('✦',-14,hy-24);c.fillText('✦',14,hy-26)}
 if(A==='pase_corona'){c.shadowColor='#ff4fd8';c.shadowBlur=8;c.fillStyle='#7fe7ff';crownPath(c,hy-9,11,15);c.fill();c.shadowBlur=0;c.fillStyle='#ff4fd8';c.beginPath();c.arc(0,hy-15,2.5,0,7);c.fill()}
 if(A==='pase_gafas'){const g=c.createLinearGradient(-12,0,12,0);g.addColorStop(0,'#ff4fd8');g.addColorStop(1,'#59a7ff');c.fillStyle=g;rr(c,-12+ex,hy-3,24,7,3);c.fill()}
 if(A==='corona'){c.fillStyle='#ffc94d';crownPath(c,hy-9,10,13);c.fill();c.fillStyle='#ff5d5d';c.beginPath();c.arc(0,hy-13,2,0,7);c.fill()}
 if(A==='mono'){c.fillStyle='#ff4f8b';c.beginPath();c.moveTo(dir*6,hy-12);c.lineTo(dir*14,hy-19);c.lineTo(dir*14,hy-7);c.closePath();c.moveTo(dir*6,hy-12);c.lineTo(dir*-2,hy-19);c.lineTo(dir*-2,hy-7);c.closePath();c.fill();c.beginPath();c.arc(dir*6,hy-12,2.6,0,7);c.fill()}
 if(A==='flor'){c.fillStyle='#fff';for(let i=0;i<5;i++){const a=i*1.256+t;c.beginPath();c.arc(dir*-9+Math.cos(a)*3.4,hy-9+Math.sin(a)*3.4,2.8,0,7);c.fill()}c.fillStyle='#ffc94d';c.beginPath();c.arc(dir*-9,hy-9,2,0,7);c.fill()}
 if(A==='gorrolana'){c.fillStyle='#5fa8ff';c.beginPath();c.arc(0,hy-3,14.8,Math.PI,0);c.fill();c.fillStyle='#e9f1ff';c.fillRect(-15,hy-5,30,4);c.beginPath();c.arc(0,hy-18,4,0,7);c.fill()}
 if(A==='bandana'){c.fillStyle='#d6283c';c.beginPath();c.arc(0,hy-2,14.6,Math.PI*1.05,Math.PI*1.95);c.fill();c.fillRect(-14,hy-6,28,4);c.beginPath();c.moveTo(-dir*13,hy-4);c.lineTo(-dir*21,hy+2);c.lineTo(-dir*17,hy-6);c.fill()}
 if(A==='chef'){c.fillStyle='#fff';c.fillRect(-10,hy-14,20,8);c.beginPath();c.arc(-6,hy-18,6,0,7);c.arc(0,hy-21,7,0,7);c.arc(6,hy-18,6,0,7);c.fill()}
 if(A==='sombrero'||A==='gpaja'){c.fillStyle=A==='gpaja'?'#e8c46a':'#8a5a3c';c.beginPath();c.ellipse(0,hy-8,22,5,0,0,7);c.fill();rr(c,-9,hy-21,18,14,5);c.fill();c.fillStyle=A==='gpaja'?'#d6283c':'#3a2418';c.fillRect(-9,hy-11,18,3)}
 if(A==='gpesca'){c.fillStyle='#4f8a5c';c.beginPath();c.ellipse(0,hy-8,18,4.5,0,0,7);c.fill();c.beginPath();c.arc(0,hy-8,12,Math.PI,0);c.fill()}
 if(A==='orejasgato'){c.fillStyle=hc;for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*5,hy-12);c.lineTo(sg*12,hy-24);c.lineTo(sg*14,hy-9);c.fill()}c.fillStyle='#ffb3c8';for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*7.5,hy-12);c.lineTo(sg*11.5,hy-19);c.lineTo(sg*12.3,hy-11);c.fill()}}
 if(A==='cuernos'){c.fillStyle='#e0303c';for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*4,hy-12);c.quadraticCurveTo(sg*14,hy-16,sg*13,hy-27);c.quadraticCurveTo(sg*9,hy-18,sg*10,hy-10);c.fill()}}
 if(A==='aureola'){c.strokeStyle='rgba(255,230,120,.95)';c.lineWidth=3;c.beginPath();c.ellipse(0,hy-22+Math.sin(t*3),10,3.5,0,0,7);c.stroke()}
 if(A==='mascara'){c.fillStyle='#3b6fe0';c.beginPath();c.arc(0,hy,13.8,Math.PI*1.0,Math.PI*2.0);c.fill();rr(c,-13.8,hy-1,27.6,7,4);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(-4.5+ex,hy+1,3.6,2.6,0,0,7);c.ellipse(4.5+ex,hy+1,3.6,2.6,0,0,7);c.fill();c.fillStyle='#231a2a';c.beginPath();c.arc(-4.5+ex,hy+1,1.7,0,7);c.arc(4.5+ex,hy+1,1.7,0,7);c.fill();c.fillStyle='#ffc94d';c.beginPath();c.moveTo(0,hy-13);c.lineTo(3,hy-4);c.lineTo(-3,hy-4);c.fill()}
 if(A==='casco'){c.fillStyle='#9aa6b8';c.beginPath();c.arc(0,hy-3,15,Math.PI,0);c.fill();c.fillRect(-15,hy-5,30,4);c.fillStyle='#f4ecd8';for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*12,hy-8);c.quadraticCurveTo(sg*24,hy-14,sg*22,hy-26);c.quadraticCurveTo(sg*18,hy-16,sg*10,hy-13);c.fill()}}
 if(A==='gbombero'){c.fillStyle='#e0442e';c.beginPath();c.arc(0,hy-3,15.5,Math.PI,0);c.fill();c.beginPath();c.ellipse(0,hy-4,20,4,0,0,7);c.fill();c.fillStyle='#ffc94d';c.beginPath();c.arc(0,hy-11,3,0,7);c.fill()}
 if(A==='gdoctor'){c.fillStyle='#f4f0ea';c.fillRect(-14,hy-8,28,4);c.fillStyle='#cfe7ff';c.beginPath();c.arc(-dir*2,hy-10,4.5,0,7);c.fill()}
 if(L.sk)skinFront(c,L.sk,t,by,hy,dir,ex);drawAccX(c,A,hy,ex,dir,t,hc);drawAccV(c,A,hy,ex,dir,t,hc);if(L.rz)raceFront(c,L,t,dir,hy,ex);if(L.xh&&isXmas())xmHat(c,hy,dir);
 c.restore();
 if(name){nameTag(c,name,x,y,s,me);if(L.rz)raceBadge(c,L,x,y,s);if(L.ts){c.save();c.font=Math.round(13*Math.max(1,s))+'px sans-serif';c.textAlign='center';c.fillText('🏅',x+(L.rz?18:0)*Math.max(1,s),y-70*s-12*Math.max(1,s));c.restore()}}
}
function nameTag(c,name,x,y,s,me,lv,tit){c.save();const fs=Math.round(11*Math.max(1,s));c.font='700 '+fs+'px Poppins,sans-serif';c.textAlign='center';const w=c.measureText(name).width+12+(lv?20:0),ty=y-70*s;
  c.fillStyle=me?'rgba(255,93,93,.92)':'rgba(20,12,30,.7)';rr(c,x-w/2,ty-12,w,17,8);c.fill();c.fillStyle='#fff';c.fillText(name,x+(lv?10:0),ty+1);
  if(lv){c.fillStyle='#ffc94d';c.beginPath();c.arc(x-w/2+9,ty-3.5,8,0,7);c.fill();c.fillStyle='#1c1328';c.font='800 9px Poppins,sans-serif';c.fillText(lv,x-w/2+9,ty-.5)}
  if(tit){const tt=titleOf(tit);if(tt){c.font='700 9px Poppins,sans-serif';const tw=c.measureText(tt).width+10;c.fillStyle='rgba(20,12,30,.75)';rr(c,x-tw/2,ty-27,tw,13,6);c.fill();c.fillStyle='#ffc94d';c.fillText(tt,x,ty-17)}}c.restore()}

/* ---------- mundo ----------
   Centro de 2000×2000 con calles cada 500. Afuera, colonias por barrio (cada cuadra = 6 casas) que se
   agregan solas en anillos conforme entran vecinos: cada jugador reclama su lote en /plots. */
const CORE=2000, BS=500, CX=1000, CY=1000;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const barAt=(x,y)=>[3,1,2,0][(x<CX?0:1)+(y<CY?0:2)];
const mkB=(k,n,x,y,w,h,c,r,ic,ex)=>Object.assign({k,n,x,y,w,h,c,r,ic,door:[x+w/2,y+h]},ex||{});
const BLD=[
 mkB('dungeon','Mazmorras',120,140,210,130,'#4a3c5c','#1b1422','⚔️'),
 mkB('comisaria','Comisaría',600,140,200,120,'#dfe8ff','#2f5fb8','👮'),
 mkB('bomberos','Bomberos',1100,140,190,120,'#ffe0d6','#e0442e','🚒'),
 mkB('lab','Lab. de Bichos',1600,130,200,120,'#dffbf2','#3ccf9e','🧪'),
 mkB('pizzeria','Pizzería',110,620,170,100,'#fff0d6','#e0703c','🍕',{store:1}),
 mkB('kiosko','Kiosko',300,820,110,70,'#e6f7ff','#59a7ff','🗞️',{store:1}),
 mkB('vote','Ayuntamiento',600,600,220,140,'#f4e3c9','#ff5d5d','🏛️'),
 mkB('shop','Tienda',1090,590,150,100,'#ffe1a8','#b37bff','🛍️',{store:1}),
 mkB('joyeria','Joyería',1290,580,130,90,'#fff6d0','#ffc94d','💎',{store:1}),
 mkB('armory','Armería',1180,790,150,95,'#e4e4ee','#6a6a80','🗡️',{store:1}),
 mkB('empleo','Bolsa de Trabajo',1600,600,190,110,'#f0e6ff','#8a5cff','💼'),
 mkB('guarida','Guarida',1700,820,140,95,'#3a3344','#1b1422','🦹'),
 mkB('retos','Salón de Juegos',560,1110,180,100,'#d9f2ff','#5fe0b5','🎮'),
 mkB('panaderia','Panadería',790,1260,130,85,'#ffe9d0','#c98b5a','🥐',{store:1}),
 mkB('rank','Ranking',600,1320,120,75,'#1f1830','#ffc94d','',{board:1}),
 mkB('gym','Gimnasio',1120,1180,160,100,'#ffe0e0','#ff5d5d','💪'),
 mkB('hospital','Hospital',1280,1320,170,120,'#f4fbff','#ff5d5d','🏥'),
 mkB('granja','Granja',80,1100,180,110,'#f6e3c8','#b8442e','🌽'),
 mkB('muelle','Muelle',1640,1600,140,80,'#d8eefc','#3f7fbf','🎣')];
const BK=Object.fromEntries(BLD.map(b=>[b.k,b]));
const STAD={x:740,y:1770,rx:200,ry:110,door:[740,1655]};
const LAKE={x:1760,y:1830,rx:200,ry:120}, PIER=[1737,1676,26,160], FISH=[1750,1820];
const PARKS=[[0,1535,465,465],[1050,1535,415,465]];
const FIELD=[60,1250,370,190];
const PATCH=[];for(let j=0;j<3;j++)for(let i=0;i<4;i++)PATCH.push({x:FIELD[0]+20+i*88,y:FIELD[1]+20+j*58,w:68,h:40});
const inRect=(x,y,r,p=0)=>x>r[0]-p&&x<r[0]+r[2]+p&&y>r[1]-p&&y<r[1]+r[3]+p;
const inLake=(x,y)=>((x-LAKE.x)/LAKE.rx)**2+((y-LAKE.y)/LAKE.ry)**2<1&&!inRect(x,y,PIER);
const coreSolid=[];BLD.forEach(b=>coreSolid.push([b.x,b.y,b.w,b.h]));coreSolid.push([STAD.x-STAD.rx+10,STAD.y-STAD.ry+20,STAD.rx*2-20,STAD.ry*2-30]);coreSolid.push([CX-62,CY-62,124,124]);
const nearLine=(v,p)=>{const m=((v%BS)+BS)%BS;const k=Math.round(v/BS)*BS;return Math.min(m,BS-m)<(k===1000?50:35)+p};
const inRoad=(x,y,p=0)=>nearLine(x,p)||nearLine(y,p)||Math.hypot(x-CX,y-CY)<150+p;
const isCore=(bx,by)=>bx>=0&&bx<4&&by>=0&&by<4;
/* colonias: cuadras por anillo y por barrio */
let RING=1;const QL=[[],[],[],[]],BMAP=new Map();let builtR=0;
function buildRings(R){for(let r=builtR+1;r<=R;r++){const per=[[],[],[],[]];
  for(let by=-r;by<=3+r;by++)for(let bx=-r;bx<=3+r;bx++){if(bx!==-r&&bx!==3+r&&by!==-r&&by!==3+r)continue;const cx=(bx+.5)*BS,cy=(by+.5)*BS;per[barAt(cx,cy)].push([bx,by,Math.atan2(cy-CY,cx-CX)])}
  per.forEach((L,b)=>{L.sort((a,c)=>(Math.hypot(a[0]-1.5,a[1]-1.5)-Math.hypot(c[0]-1.5,c[1]-1.5))||(a[2]-c[2]));L.forEach(q=>{BMAP.set(q[0]+','+q[1],{bar:b,base:QL[b].length*6});QL[b].push([q[0],q[1]])})})}builtR=Math.max(builtR,R)}
buildRings(1);
const ringFor=c=>{let need=Math.ceil((c+6)/6),r=0,tot=0;while(tot<need){r++;tot+=3+2*r}return r};
const HCACHE=new Map();
function blockHouses(bx,by){const key=bx+','+by;if(HCACHE.has(key))return HCACHE.get(key);const m=BMAP.get(key);let L=[];
 if(m){for(let s=0;s<6;s++){const row=s/3|0,col=s%3,x=bx*BS+55+col*140,y=by*BS+(row?285:75),bar=m.bar,n=m.base+s;L.push({x,y,w:110,h:90,bar,n,id:BAR[bar].id+'_'+n,door:[x+55,y+90],win:2+((n*7)%3)})}}
 HCACHE.set(key,L);return L}
const plotHouse=(barId,n)=>{const b=BAR.findIndex(x=>x.id===barId);if(b<0)return null;const q=QL[b][Math.floor(n/6)];if(!q)return null;return blockHouses(q[0],q[1])[n%6]};
const bounds=()=>[-BS*RING+20,-BS*RING+20,CORE+BS*RING-20,CORE+BS*RING-20];
function hit(x,y,w,h,p){if(coreSolid.some(s=>x<s[0]+s[2]+p&&x+w>s[0]-p&&y<s[1]+s[3]+p&&y+h>s[1]-p))return true;
 if(inLake(x+w/2,y+h/2))return true;
 const b0=Math.floor((x-p)/BS),b1=Math.floor((x+w+p)/BS),c0=Math.floor((y-p)/BS),c1=Math.floor((y+h+p)/BS);
 for(let by=c0;by<=c1;by++)for(let bx=b0;bx<=b1;bx++){if(isCore(bx,by))continue;for(const s of blockHouses(bx,by))if(x<s.x+s.w+p&&x+w>s.x-p&&y<s.y+s.h+p&&y+h>s.y-p)return true}return false}
const TREES=[];
for(let i=0;i<4000&&TREES.length<230;i++){const x=20+rnd()*(CORE-40),y=30+rnd()*(CORE-40),pk=PARKS.some(r=>inRect(x,y,r));if(!pk&&rnd()<.55)continue;
 if(inRoad(x,y,30)||hit(x-14,y-14,28,28,10)||inRect(x,y,FIELD,20)||Math.hypot(x-LAKE.x,y-LAKE.y)<240||Math.abs(x-STAD.x)<230&&Math.abs(y-STAD.y)<140)continue;TREES.push({x,y,s:.8+rnd()*.5})}
const blockTrees=(bx,by)=>{const L=[];for(let i=0;i<4;i++)L.push({x:bx*BS+70+i*120,y:by*BS+235+((bx*31+by*17+i*13)%20),s:.7+((bx+by+i)%3)*.15});return L};
const FLIES=Array.from({length:50},()=>({x:rnd()*1400,y:rnd()*1400,p:rnd()*7}));

/* ---------- lotes (casas de los jugadores) ---------- */
const PL={},PLT={};
function fetchBlockPlots(bx,by){const m=BMAP.get(bx+','+by);if(!m)return;const key='b'+bx+','+by;if(PLT[key]&&Date.now()-PLT[key]<300000)return;PLT[key]=Date.now();
 for(let s=0;s<6;s++){const id=BAR[m.bar].id+'_'+(m.base+s);getDoc(doc(db,'plots',id)).then(d=>{PL[id]=d.exists()?d.data():null}).catch(()=>{})}}
async function loadRings(){try{const cs=await Promise.all(BAR.map(b=>getCountFromServer(query(collection(db,'plots'),where('barrio','==',b.id))).then(r=>r.data().count).catch(()=>0)));
 RING=Math.max(1,...cs.map(ringFor));buildRings(RING);return cs}catch(e){return[0,0,0,0]}}
async function claimPlot(){if(!registered||S.plot||claimPlot.busy)return;claimPlot.busy=1;
 try{const mine=await getDocs(query(collection(db,'plots'),where('uid','==',uid),limit(1)));if(!mine.empty){S.plot=mine.docs[0].id;PL[S.plot]=mine.docs[0].data();scheduleSave();return}
  const b=S.barrio,cnt=(await getCountFromServer(query(collection(db,'plots'),where('barrio','==',b)))).data().count;
  for(let n=cnt;n<cnt+8;n++){const id=b+'_'+n;try{const wb=writeBatch(db);wb.set(doc(db,'plots',id),{uid,name:S.name,barrio:b,n});wb.set(doc(db,'plotOwners',uid),{plot:id});await wb.commit();S.plot=id;PL[id]={uid,name:S.name,barrio:b,n};
    RING=Math.max(RING,ringFor(n+1));buildRings(RING);scheduleSave();toast('🏠 ¡Te tocó tu casa en '+bInfo().n+'! Búscala en el mapa');break}catch(e){}}}
 catch(e){}finally{claimPlot.busy=0}}
const myHouse=()=>S.plot?plotHouse(S.plot.split('_')[0],+S.plot.split('_')[1]):null;

/* ---------- vecinos: jugadores reales (posición simulada) + gente de la ciudad sin nombre ---------- */
const rl=()=>({skin:Math.floor(Math.random()*5),shirt:Math.floor(Math.random()*7),hair:Math.floor(Math.random()*9),hcol:Math.floor(Math.random()*6),acc:'none',sex:Math.random()<.5?1:0});
function freeNear(cx,cy,rad){const B=bounds();for(let i=0;i<60;i++){const x=cx+(Math.random()*2-1)*rad,y=cy+(Math.random()*2-1)*rad;if(x>B[0]+20&&x<B[2]-20&&y>B[1]+20&&y<B[3]-20&&!hit(x-10,y-10,20,20,6))return[x,y]}return[CX,CY+180]}
const mkWalker=(n,L,near,pet)=>{const c=near||[P.x,P.y],p=freeNear(c[0],c[1],near?160:650);return{n,x:p[0],y:p[1],tx:p[0],ty:p[1],L,dir:1,mov:0,wait:Math.random()*3,home:near,pet:pet&&pet.out?Object.assign({},pet,{fx:p[0],fy:p[1]}):null}};
let walkers=[];
async function loadNeighbors(){walkers=Array.from({length:9},()=>mkWalker('',rl()))}

const P={x:CX,y:CY+200,dir:1,mov:0,vx:0,vy:0};
const okPos=(x,y)=>{const B=bounds();return x>B[0]&&x<B[2]&&y>B[1]&&y<B[3]&&!hit(x-9,y-6,18,8,0)};
function moveBy(o,mx,my,sp,dt){const nx=o.x+mx*sp*dt,ny=o.y+my*sp*dt;if(Math.abs(mx)>.05)o.dir=mx>0?1:-1;
 if(okPos(nx,ny)){o.x=nx;o.y=ny;return 1}if(okPos(nx,o.y)){o.x=nx;return 1}if(okPos(o.x,ny)){o.y=ny;return 1}return 0}
function step(o,sp,dt){const dx=o.tx-o.x,dy=o.ty-o.y,d=Math.hypot(dx,dy);if(d<3){o.mov=0;return true}
 const m=Math.min(d,sp*dt)/(sp*dt||1);o.mov=1;if(!moveBy(o,dx/d*m,dy/d*m,sp,dt)){o.tx=o.x;o.ty=o.y;o.mov=0;return true}return false}

/* ---------- dibujar ---------- */
let W=0,H=0,DPR=1,cam={x:CX,y:CY},zoom=1,T=0,mode='intro';
// rendimiento: tope de partículas y, en modo ligero, sin sombras difuminadas (muy caras en celulares)
const FXMAX=LITE()?80:220;if(LITE()){try{Object.defineProperty(CanvasRenderingContext2D.prototype,'shadowBlur',{set(){},get(){return 0},configurable:true})}catch(e){}}
function resize(){const r=cv.getBoundingClientRect();DPR=Math.min(LITE()?1:2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;zoom=W>=700?Math.max(1,Math.min(1.3,H/640)):Math.max(.8,Math.min(1.4,W/420))}
new ResizeObserver(resize).observe(cv);resize();
function drawHouse(c,h){const own=PL[h.id],mine=S.plot===h.id,col=['#ffd9cc','#e9d2ff','#cfe7ff','#dff3d2'][h.bar];
 c.fillStyle='rgba(0,0,0,.28)';rr(c,h.x+8,h.y+10,h.w,h.h,10);c.fill();
 c.fillStyle=own?col:'#cfc6d8';rr(c,h.x,h.y,h.w,h.h,10);c.fill();c.fillStyle='rgba(0,0,0,.12)';rr(c,h.x+h.w*.62,h.y,h.w*.38,h.h,10);c.fill();
 c.fillStyle=own?BAR[h.bar].c:'#7a7088';rr(c,h.x-4,h.y-6,h.w+8,h.h*.42,10);c.fill();c.fillStyle='rgba(255,255,255,.18)';rr(c,h.x-4,h.y-6,h.w+8,5,4);c.fill();
 for(let i=0;i<h.win;i++){const wx=h.x+10+i*((h.w-20)/h.win);c.fillStyle=LIGHT>.55?(own?'#cfe8ff':'#a99fb8'):own&&(i+Math.floor(T*.2+h.x))%5?'#ffd77a':'#4a3a5a';rr(c,wx,h.y+h.h*.55,(h.w-20)/h.win-6,h.h*.22,3);c.fill()}
 c.fillStyle='#4a2a3a';rr(c,h.door[0]-11,h.y+h.h-24,22,24,5);c.fill();
 if(fires&&fires.some(f=>f.h===h&&f.hp>0))return;
 if(mine)label(c,'🏠 TU CASA',h.x+h.w/2,h.y-14,13,'rgba(255,93,93,.95)');else if(own)label(c,own.name,h.x+h.w/2,h.y-14,12);
 else{c.fillStyle='#fff6d0';rr(c,h.x+h.w-34,h.y+h.h-2,32,16,4);c.fill();c.fillStyle='#1c1328';c.font='800 9px Poppins,sans-serif';c.textAlign='center';c.fillText('LIBRE',h.x+h.w-18,h.y+h.h+9)}}
function tree(c,t){c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(t.x+6,t.y+6,18*t.s,9*t.s,0,0,7);c.fill();c.fillStyle='#6b4a3a';c.fillRect(t.x-3,t.y-8,6,12);
 c.fillStyle='#3f8a5c';c.beginPath();c.arc(t.x,t.y-20*t.s,17*t.s,0,7);c.fill();c.fillStyle='#57a872';c.beginPath();c.arc(t.x-5*t.s,t.y-25*t.s,10*t.s,0,7);c.fill()}
function label(c,txt,x,y,size,bg){c.font='800 '+size+'px Poppins,sans-serif';c.textAlign='center';const w=c.measureText(txt).width+18;c.fillStyle=bg||'rgba(20,12,30,.85)';rr(c,x-w/2,y-17,w,24,10);c.fill();c.fillStyle='#fff';c.fillText(txt,x,y)}
function bld(c,b){c.fillStyle='rgba(0,0,0,.3)';rr(c,b.x+10,b.y+12,b.w,b.h,12);c.fill();
 if(b.board){c.fillStyle='#6b4a3a';c.fillRect(b.x+20,b.y+b.h-4,8,30);c.fillRect(b.x+b.w-28,b.y+b.h-4,8,30)}
 c.fillStyle=b.c;rr(c,b.x,b.y,b.w,b.h,12);c.fill();c.fillStyle='rgba(0,0,0,.12)';rr(c,b.x+b.w*.65,b.y,b.w*.35,b.h,12);c.fill();
 if(b.board){c.fillStyle='#ffc94d';[0.6,1,0.4,.8].forEach((v,i)=>{c.fillRect(b.x+16+i*22,b.y+b.h-12-v*40,14,v*40)})}
 else{c.fillStyle=b.r;rr(c,b.x-6,b.y-10,b.w+12,30,10);c.fill();c.fillStyle='#4a2a3a';rr(c,b.door[0]-14,b.y+b.h-34,28,34,6);c.fill();
  const ww=(b.w-28)/3-10;[0,2].forEach(i=>{c.fillStyle=b.k==='guarida'?'#6a5a7a':LIGHT>.55?'#cfe8ff':'#ffd77a';rr(c,b.x+14+i*(b.w-28)/3,b.y+36,ww,22,4);c.fill()});
  if(b.ic){c.font='26px sans-serif';c.textAlign='center';c.fillText(b.ic,b.x+b.w/2,b.y+b.h-42)}}
 const jb=JOBS&&Object.entries(JOBS).find(j=>j[1].place===b.k);
 label(c,b.n,b.x+b.w/2,b.y-23,15,jb&&S.job===jb[0]?'rgba(255,93,93,.95)':null)}
function stadium(c){const s=STAD;c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(s.x+10,s.y+14,s.rx,s.ry,0,0,7);c.fill();
 c.fillStyle='#e9e2f2';c.beginPath();c.ellipse(s.x,s.y,s.rx,s.ry,0,0,7);c.fill();c.fillStyle='#c9bfd9';c.beginPath();c.ellipse(s.x,s.y+8,s.rx-14,s.ry-12,0,0,7);c.fill();
 c.fillStyle='#3f9a62';c.beginPath();c.ellipse(s.x,s.y+10,s.rx-38,s.ry-34,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.ellipse(s.x,s.y+10,26,16,0,0,7);c.moveTo(s.x,s.y-s.ry+34);c.lineTo(s.x,s.y+s.ry-14);c.stroke();
 for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,lx=s.x+Math.cos(a)*(s.rx+6),ly=s.y+Math.sin(a)*(s.ry+6);c.fillStyle='#fff6d0';c.beginPath();c.arc(lx,ly,7,0,7);c.fill()}
 label(c,'Estadio',s.x,s.y-s.ry-13,16)}
const vis=(x,y,m=160)=>{const hw=W/2/zoom+m,hh=H/2/zoom+m;return Math.abs(x-cam.x)<hw&&Math.abs(y-cam.y)<hh};
function draw(){
 LIGHT=lightAt(gameHour());const Lk=.38+.62*LIGHT;const c=cx;c.setTransform(DPR,0,0,DPR,0,0);c.fillStyle=mixC('#120c1a','#9cc48e',Lk);c.fillRect(0,0,W,H);
 c.save();c.translate(W/2,H/2);c.scale(zoom,zoom);c.translate(-cam.x,-cam.y);
 const B=bounds(),L=-BS*RING,R=CORE+BS*RING;
 BAR.forEach((b,i)=>{const q=[3,1,2,0].indexOf(i);c.fillStyle=mixC(b.g,DAYG[b.id],Lk);c.fillRect(q%2?CX:L,q<2?L:CY,q%2?R-CX:CX-L,q<2?CY-L:R-CY)});
 PARKS.forEach(p=>{c.fillStyle=mixC('#2d4a2e','#78c06a',Lk);rr(c,p[0]+12,p[1]+12,p[2]-24,p[3]-24,26);c.fill();c.fillStyle='rgba(120,200,110,.35)';for(let i=0;i<70;i++){const x=p[0]+30+((i*97)%(p[2]-60)),y=p[1]+30+((i*61)%(p[3]-60));c.beginPath();c.moveTo(x,y);c.lineTo(x+4,y-12+Math.sin(T*2+i)*2);c.lineTo(x+8,y);c.fill()}});
 c.fillStyle='#5a4030';rr(c,FIELD[0],FIELD[1],FIELD[2],FIELD[3],16);c.fill();
 c.fillStyle=mixC('#2d5f9a','#4fa8e8',Lk);c.beginPath();c.ellipse(LAKE.x,LAKE.y,LAKE.rx,LAKE.ry,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<6;i++){c.beginPath();c.ellipse(LAKE.x-120+i*45,LAKE.y-30+(i%3)*30+Math.sin(T+i)*4,16,3,0,0,7);c.fill()}
 c.fillStyle='#8a6448';c.fillRect(PIER[0],PIER[1],PIER[2],PIER[3]);c.fillStyle='rgba(0,0,0,.2)';for(let y=PIER[1];y<PIER[1]+PIER[3];y+=14)c.fillRect(PIER[0],y,PIER[2],3);
 // calles
 const x0=cam.x-W/2/zoom-200,x1=cam.x+W/2/zoom+200,y0=cam.y-H/2/zoom-200,y1=cam.y+H/2/zoom+200;
 c.fillStyle=mixC('#3b2f4a','#8d8798',Lk);for(let k=Math.ceil(Math.max(L,x0)/BS)*BS;k<=Math.min(R,x1);k+=BS){const hw=k===1000?50:35;c.fillRect(k-hw,Math.max(L,y0),hw*2,Math.min(R,y1)-Math.max(L,y0))}
 for(let k=Math.ceil(Math.max(L,y0)/BS)*BS;k<=Math.min(R,y1);k+=BS){const hw=k===1000?50:35;c.fillRect(Math.max(L,x0),k-hw,Math.min(R,x1)-Math.max(L,x0),hw*2)}
 c.beginPath();c.arc(CX,CY,150,0,7);c.fill();
 c.strokeStyle='rgba(255,230,180,.22)';c.lineWidth=4;c.setLineDash([22,18]);c.beginPath();c.moveTo(CX,Math.max(L,y0));c.lineTo(CX,CY-150);c.moveTo(CX,CY+150);c.lineTo(CX,Math.min(R,y1));c.moveTo(Math.max(L,x0),CY);c.lineTo(CX-150,CY);c.moveTo(CX+150,CY);c.lineTo(Math.min(R,x1),CY);c.stroke();c.setLineDash([]);
 c.fillStyle=mixC('#4a3c5c','#c9c1d4',.38+.62*LIGHT);c.beginPath();c.arc(CX,CY,70,0,7);c.fill();c.fillStyle='#59a7ff';c.beginPath();c.arc(CX,CY,44,0,7);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(CX,CY,10+Math.sin(T*3)*3,0,7);c.fill();
 BAR.forEach((b,i)=>{const q=[3,1,2,0].indexOf(i),x=q%2?CX+500:CX-500,y=q<2?CY-470:CY+500;if(!vis(x,y,300))return;c.font='800 26px Poppins,sans-serif';c.textAlign='center';c.fillStyle=b.c;c.globalAlpha=.5;c.fillText(b.n.toUpperCase(),x,y);c.globalAlpha=1});
 if(vis(STAD.x,STAD.y,260))stadium(c);
 farmDraw(c);
 for(let lx=Math.ceil(x0/250)*250;lx<=x1;lx+=250)for(let ly=Math.ceil(y0/250)*250;ly<=y1;ly+=250){if(!(lx%BS===0||ly%BS===0)||lx<L||lx>R||ly<L||ly>R)continue;const px=lx+(lx%BS===0?(lx===1000?62:46):0),py=ly+(ly%BS===0&&lx%BS!==0?46:0);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(px+4,py+3,6,3,0,0,7);c.fill();c.fillStyle='#4a3c5c';c.fillRect(px-2,py-26,4,26);c.fillStyle=LIGHT<.6?'#fff1c4':'#d8d2e0';c.beginPath();c.arc(px,py-28,5,0,7);c.fill()}
 const ents=[];
 TREES.forEach(t=>{if(vis(t.x,t.y))ents.push([t.y,()=>tree(c,t)])});
 BLD.forEach(b=>{if(vis(b.x+b.w/2,b.y+b.h/2,260))ents.push([b.y+b.h,()=>bld(c,b)])});
 const bx0=Math.floor(x0/BS),bx1=Math.floor(x1/BS),by0=Math.floor(y0/BS),by1=Math.floor(y1/BS);
 for(let by=by0;by<=by1;by++)for(let bx=bx0;bx<=bx1;bx++){if(isCore(bx,by)||!BMAP.has(bx+','+by))continue;if(Math.max(Math.abs(bx-1.5),Math.abs(by-1.5))>RING+1.6)continue;fetchBlockPlots(bx,by);
  blockHouses(bx,by).forEach(h=>ents.push([h.y+h.h,()=>drawHouse(c,h)]));blockTrees(bx,by).forEach(t=>ents.push([t.y,()=>tree(c,t)]))}
 walkers.forEach(b=>{if(!vis(b.x,b.y))return;ents.push([b.y,()=>drawChar(c,b.x,b.y,1,b.L,T+b.x,b.mov,b.dir,b.n,0)]);if(b.pet)ents.push([b.pet.fy,()=>drawPetOut(c,b.pet,b.pet.fx,b.pet.fy,T,b.pet.mv)])});
 apgEnts(c,ents);vnEnts(c,ents);ptEnts(c,ents);eggEnts(c,ents);{const xt=xmTree(c);if(xt)ents.push(xt)}vmEnts(c,ents);plEnts(c,ents);jobEnts(c,ents);bichoEnts(c,ents);afkEnts(c,ents);liveEnts(c,ents);if(mode==='city')trailEnts(c,ents);
 if(mode==='city'){const L2=Object.assign({},S.look,raceL(),{wp:rp().weap},MS?{uni:MS.job}:{});ents.push([P.y,()=>{const vv=S.vh&&vehMult()>1&&P.mov;if(vv)drawVeh(c,S.vh,P.x,P.y,P.dir,T);drawWithEmote(c,P.x,P.y-(vv?6:0),1.1,L2,T,vv?0:P.mov,P.dir,S.name+(S.job&&JOBS[S.job]?' '+JOBS[S.job].ic:''),1,MYE.e,MYE.et,rp().lvl,S.tit);sayDraw(c,P.x,P.y,uid)}]);wbDraw(c,ents);coinRainDraw(c,ents);if(WBS.on&&(WBS.sw>0||(WBS.pr&&WBS.pr.length)||(WBS.nm&&WBS.nm.length)))ents.push([P.y+1,()=>wbFx(c)]);compEnts(c,ents);qEnts(c,ents);ents.push([1e9,()=>copMarks(c)]);petEnts(c,ents)}
 ents.sort((a,b)=>a[0]-b[0]).forEach(e=>e[1]());
 jobOver(c);
 // nubes de día, oscuridad de noche y luces
 if(Lk>0){c.fillStyle='rgba(30,40,70,'+(.07*Lk)+')';for(let i=0;i<5;i++){const cx2=((T*14+i*620)%3000)-600+Math.floor(cam.x/3000)*3000,cy2=cam.y-500+i*260;c.beginPath();c.ellipse(cx2,cy2,220,90,0,0,7);c.ellipse(cx2+120,cy2+30,160,70,0,0,7);c.fill()}}
 const nk=1-Lk;if(nk>0){c.fillStyle='rgba(14,8,40,'+(.45*nk)+')';c.fillRect(x0,y0,x1-x0,y1-y0)}
 c.globalCompositeOperation='lighter';
 if(nk>0&&!APG.on){BLD.forEach(b=>{if(!vis(b.x+b.w/2,b.y+b.h/2,260)||b.board)return;const g=c.createRadialGradient(b.x+b.w/2,b.y+b.h,10,b.x+b.w/2,b.y+b.h,b.w*.9);g.addColorStop(0,'rgba(255,200,110,'+(.35*nk)+')');g.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=g;c.fillRect(b.x-b.w*.4,b.y-b.w*.4,b.w*1.8,b.h+b.w*.9);
   const ng=c.createRadialGradient(b.x+b.w/2,b.y-5,4,b.x+b.w/2,b.y-5,b.w*.7);ng.addColorStop(0,b.r+'66');ng.addColorStop(1,b.r+'00');c.globalAlpha=nk;c.fillStyle=ng;c.fillRect(b.x-b.w*.3,b.y-b.w*.7,b.w*1.6,b.w*1.4);c.globalAlpha=1});
  for(let by=Math.floor(y0/BS);by<=Math.floor(y1/BS);by++)for(let bx=Math.floor(x0/BS);bx<=Math.floor(x1/BS);bx++){if(isCore(bx,by))continue;blockHouses(bx,by).forEach(h=>{if(!PL[h.id])return;const g=c.createRadialGradient(h.x+h.w/2,h.y+h.h*.6,4,h.x+h.w/2,h.y+h.h*.6,90);g.addColorStop(0,'rgba(255,210,120,'+(.3*nk)+')');g.addColorStop(1,'rgba(255,210,120,0)');c.fillStyle=g;c.fillRect(h.x-40,h.y-30,h.w+80,h.h+80)})}}
 if(nk>.05&&!APG.on)
 for(let lx=Math.ceil(x0/250)*250;lx<=x1;lx+=250)for(let ly=Math.ceil(y0/250)*250;ly<=y1;ly+=250){if(!(lx%BS===0||ly%BS===0)||lx<L||lx>R||ly<L||ly>R)continue;const px=lx+(lx%BS===0?(lx===1000?62:46):0),py=ly+(ly%BS===0&&lx%BS!==0?46:0);
  const g=c.createRadialGradient(px,py,0,px,py,95);g.addColorStop(0,'rgba(255,190,90,'+(.45*nk)+')');g.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=g;c.fillRect(px-95,py-95,190,190)}
 if(nk>.3)FLIES.forEach(f=>{const a=(.4+.4*Math.sin(T*2+f.p))*nk,fx=cam.x-700+((f.x-cam.x*.3)%1400+1400)%1400,fy=cam.y-700+((f.y-cam.y*.3)%1400+1400)%1400;c.fillStyle='rgba(255,220,120,'+a+')';c.beginPath();c.arc(fx+Math.sin(T*.5+f.p)*20,fy+Math.cos(T*.4+f.p)*14,2.2,0,7);c.fill()});
 c.globalCompositeOperation='source-over';
 c.restore();
 apgDark(c);
 // flecha a lo que sigue en la misión + joystick (en pantalla)
 if(!LITE())weatherDraw(c);wbOverlay(c);jobArrow(c);qArrow(c);vnArrow(c);tutArrow(c);
 if(mode==='city'){const j=JOY;c.save();if(j){c.fillStyle='rgba(255,255,255,.13)';c.beginPath();c.arc(j.x,j.y,58,0,7);c.fill();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(j.x+j.dx*58,j.y+j.dy*58,26,0,7);c.fill()}
  else if(!M.classList.contains('on')){const gx=86,gy=H-170;c.globalAlpha=.35+.1*Math.sin(T*3);c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(gx,gy,48,0,7);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(gx,gy,20,0,7);c.fill();c.globalAlpha=.6;c.font='700 12px Poppins,sans-serif';c.textAlign='center';c.fillText('Arrastra para moverte',gx+30,gy+70)}c.restore()}}

/* ---------- bucle y controles ---------- */
let last=performance.now(),near=null;const keys={};let JOY=null,ACT={down:false,cur:null};
function computeAct(){let a=apgAct()||jobAct()||copAct()||wbAct()||ptAct()||fshAct()||vmAct()||plAct()||vnAct()||qAct()||bichoAct()||liveAct()||afkAct();if(a)return a;
 let n=null,bd=80;BLD.concat([{k:'stadium',n:'Estadio',door:STAD.door}]).forEach(b=>{const d=Math.hypot(P.x-b.door[0],P.y-b.door[1]);if(d<bd){bd=d;n=b}});
 if(n)return{id:'d'+n.k,label:'Entrar: '+n.n,fn:()=>go(n.k)};
 const bx=Math.floor(P.x/BS),by=Math.floor(P.y/BS);if(!isCore(bx,by))for(const h of blockHouses(bx,by)){if(Math.hypot(P.x-h.door[0],P.y-h.door[1])<60){const o=PL[h.id];
  if(S.plot===h.id)return{id:'h'+h.id,label:'🏠 Entrar a mi casa',fn:()=>go('house')};
  if(o)return{id:'h'+h.id,label:'Visitar a '+o.name,fn:()=>openHouse(o.uid,o.name)};return{id:'h'+h.id,label:'Lote libre',fn:()=>toast('Aquí va a vivir el próximo vecino de '+BAR[h.bar].n)}}}
 return null}
function loop(now){if(typeof DG!=='undefined'&&DG){last=now;requestAnimationFrame(loop);return}const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
 walkers.forEach(b=>{if(b.wait>0){b.wait-=dt;b.mov=0}else if(step(b,55,dt)){const c=b.home||[P.x,P.y];const p=b.home?freeNear(c[0],c[1],200):Math.random()<.5?freeNear(P.x,P.y,650):[b.x+(Math.random()-.5)*200,b.y+(Math.random()-.5)*200];b.tx=p[0];b.ty=p[1];b.wait=1+Math.random()*4}
  if(!b.home&&mode==='city'&&Math.hypot(b.x-P.x,b.y-P.y)>1300){const p=freeNear(P.x,P.y,650);b.x=b.tx=p[0];b.y=b.ty=p[1]}
  if(b.pet){const dx=b.x-b.dir*22-b.pet.fx,dy=b.y+6-b.pet.fy,d=Math.hypot(dx,dy);b.pet.mv=d>4;if(d>4){b.pet.fx+=dx*Math.min(1,dt*4);b.pet.fy+=dy*Math.min(1,dt*4)}}});
 if(mode==='city'){let kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),ky=(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0);
  let mx=kx,my=ky;if(JOY){mx+=JOY.dx;my+=JOY.dy}if(M.classList.contains('on')){mx=0;my=0}const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}
  P.mov=m>.12&&moveBy(P,mx,my,210*vehMult()*compSpd()*(1+.25*jobPerk('repartidor'))*(1+bBon('spd')),dt);
  cam.x+=(P.x-cam.x)*Math.min(1,dt*5);cam.y+=(P.y-cam.y)*Math.min(1,dt*5);
  apgTick(dt);jobTick(dt);bichoTick(dt);petTick(dt);liveTick(dt);if(!loop.h||T-loop.h>1){loop.h=T;const on=$('#h-on');if(on)on.textContent='🟢 '+Math.max(onCount,onlineN+1);hud();xpBar();achCheck();schedTick();const vg=$('.vig');if(vg)vg.style.opacity=(.18+.32*(1-LIGHT)).toFixed(2)}
  const a=computeAct(),el=$('#act');
  if((a&&a.id)!==(ACT.cur&&ACT.cur.id)||(a&&a.label!==el.dataset.l)){ACT.cur=a;if(a){el.textContent=a.label;el.dataset.l=a.label;el.style.display='block';el.classList.toggle('hold',!!a.hold)}else{el.style.display='none';el.dataset.l='';ACT.down=false}}
  if(a&&a.hold&&ACT.down)a.hold(dt)}
 else{cam.x=CX+Math.sin(T*.12)*600;cam.y=CY+Math.cos(T*.09)*600}
 draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key.length===1?e.key.toLowerCase():e.key;keys[k]=1;if((k==='e'||k===' '||k==='Enter')&&mode==='city'&&!DG&&!FUT&&!M.classList.contains('on')&&ACT.cur){e.preventDefault();if(ACT.cur.hold)ACT.down=true;else if(!e.repeat)ACT.cur.fn()}});
addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;keys[k]=0;if(k==='e'||k===' '||k==='Enter')ACT.down=false});
// joystick flotante: pon el dedo en cualquier parte y arrastra
cv.addEventListener('pointerdown',e=>{if(mode!=='city'||JOY)return;const r=cv.getBoundingClientRect();JOY={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top,dx:0,dy:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{const j=JOY;if(!j||j.id!==e.pointerId)return;const r=cv.getBoundingClientRect();let dx=e.clientX-r.left-j.x,dy=e.clientY-r.top-j.y;const m=Math.hypot(dx,dy);if(m>58){dx=dx/m*58;dy=dy/m*58}j.dx=dx/58;j.dy=dy/58});
const joyUp=e=>{if(JOY&&JOY.id===e.pointerId)JOY=null};cv.addEventListener('pointerup',joyUp);cv.addEventListener('pointercancel',joyUp);
(()=>{const a=$('#act');a.addEventListener('pointerdown',e=>{e.preventDefault();const c=ACT.cur;if(!c||DG)return;if(c.hold)ACT.down=true;else c.fn()});['pointerup','pointerleave','pointercancel'].forEach(ev=>a.addEventListener(ev,()=>ACT.down=false))})();

/* ---------- guardado en la nube ---------- */
let lastWrite=0, saveTimer=null, saving=null, prevPts=0;
let dirty=false;
// SV = lo último que el servidor ya aceptó (para no mandar más de lo que permiten las reglas en un solo guardado)
let SV=null,saveFails=0,saveRep=0;
function svSet(v){SV={coins:v.coins|0,paidSeen:v.paidSeen||0,cearn:v.cearn||0,cov:v.cov||0,cday:v.cday||0,pts:v.pts||0}}
const gapNeeded=()=>Math.max(0,(S.pts>prevPts?11000:3500)-(Date.now()-lastWrite));
function buildD(){return {look:S.look,coins:S.coins,pts:S.pts,best:S.best,owned:S.owned,stats:S.stats,energy:S.energy,eday:S.eday,furn:S.furn,...(S.pet?{pet:S.pet}:{}),fam:S.fam,rpg:rp(),loot:S.loot||{},cday:S.cday,cearn:S.cearn,cov:S.cov||0,paidSeen:S.paidSeen||0,job:S.job||'',jx:S.jx||{},pacc:S.pacc||[],bichos:S.bichos||[],buddy:S.buddy||'',nets:S.nets||0,dex:S.dex||[],...(S.plot?{plot:S.plot}:{}),...(S.st&&Object.keys(S.st).length?{st:S.st}:{}),...(S.tit?{tit:S.tit}:{}),...(S.veh&&S.veh.length?{veh:S.veh,vh:S.vh||''}:{}),...(S.rd&&Object.keys(S.rd).length?{rd:S.rd}:{}),...(S.pxp?{pxp:S.pxp}:{}),...(S.pcl&&S.pcl.length?{pcl:S.pcl}:{}),...(S.cp&&S.cp.length?{cp:S.cp}:{}),...(S.cpo||S.cpo0?{cpo:S.cpo||''}:{}),...(S.afk?{afk:S.afk}:{}),...(S.tr||S.tr0?{tr:S.tr||''}:{}),...(S.pvp?{pvp:S.pvp}:{}),...(pgOut()?{pg:pgOut()}:{}),}}
// copia de seguridad en este aparato: si el juego se cierra o el celular lo mata antes de guardar, se recupera al volver a entrar
let bakT=0;
function backupNow(){if(!registered||!uid)return;try{dayRoll();localStorage.setItem('oc-pend-'+uid,JSON.stringify({t:Date.now(),d:buildD()}));bakT=Date.now()}catch(_){}}
function scheduleSave(){dirty=true;if(Date.now()-bakT>4000)backupNow();clearTimeout(saveTimer);saveTimer=setTimeout(()=>doSave().catch(e=>{window.__saveErr=String(e&&e.stack||e).slice(0,600);console.warn('save',e)}),gapNeeded()+50)}
// las reglas solo aceptan hasta 600 monedas ganadas y 150 puntos por guardado: si juntaste más, se sube en partes
function splitD(D){if(!SV)return false;let more=false;const same=D.cday===SV.cday,bE=same?SV.cearn:0,bC=same?SV.cov:0,paidD=(D.paidSeen||0)-SV.paidSeen,gain=D.coins-SV.coins-paidD;
 if(gain>600){const dE=D.cearn-bE,dC=(D.cov||0)-bC;if(dE>=0&&dC>=0&&dE+dC===gain){const e=Math.min(dE,600),c=Math.min(dC,600-e);D.cearn=bE+e;D.cov=bC+c;D.coins=SV.coins+paidD+e+c;more=true}}
 if(D.pts-SV.pts>150){D.pts=SV.pts+150;more=true}
 return more}
function saveReport(e,D){if(saveRep>=1||!uid)return;saveRep++;try{const ks=SV?Object.keys(D).filter(k=>['coins','cearn','cov','cday','paidSeen','pts'].includes(k)).map(k=>k+':'+(SV[k]??'-')+'→'+D[k]).join(' '):'sinSV';
 addDoc(collection(db,'reportes'),{u:uid,n:S.name||'?',tipo:'guardado',txt:('Error al guardar ('+(e&&e.code||'')+'): '+String(e&&e.message||e)).slice(0,600),img:'',info:('v'+(((document.querySelector('script[src*="game.js"]')||{}).src||'').split('v=')[1]||'')+' · '+ks+' · nivel '+(rp().lvl)+' · fallos '+saveFails).slice(0,300),obj:'',on:'',msgs:'',t:serverTimestamp()}).catch(()=>{})}catch(_){}}
async function doSave(){if(!registered||!uid)return;while(saving){try{await saving}catch(e){}}
 dayRoll();dirty=false;
 const D=buildD(),more=splitD(D);
 saving=updateDoc(doc(db,'players',uid),{...D,updated:serverTimestamp()})
  .then(()=>{lastWrite=Date.now();prevPts=D.pts;svSet(D);saveFails=0;window.__saveErr='';if(more){dirty=true;scheduleSave()}else if(!dirty){try{localStorage.removeItem('oc-pend-'+uid)}catch(_){}}})
  .catch(e=>{console.warn(e);dirty=true;saveFails++;backupNow();window.__saveErr=String(e&&e.code||e).slice(0,200);
   if(saveFails===1)toast('No se pudo guardar, reintentando…');
   if(e&&e.code==='permission-denied'){if(saveFails>=3)saveReport(e,D);getDoc(doc(db,'players',uid)).then(x=>{if(x.exists()){const v=x.data();svSet(v);if(tms(v.updated))lastWrite=Math.min(Date.now(),Math.max(lastWrite,tms(v.updated)));srvMerge(v)}}).catch(()=>{})}
   setTimeout(scheduleSave,Math.min(30000,6000*saveFails));throw e}).finally(()=>{saving=null});
 return saving}
// guarda ya todo lo pendiente (respetando el tiempo mínimo entre guardados; si hay que subirlo en partes, sigue hasta terminar)
async function flushSave(force){clearTimeout(saveTimer);while(saving){try{await saving}catch(e){}}if(!dirty&&!force)return;
 let n=0;do{clearTimeout(saveTimer);const w=gapNeeded();if(w>0)await new Promise(r=>setTimeout(r,w+80));await doSave()}while(dirty&&++n<8)}
// al salir del juego, cambiar de app o apagar la pantalla: copia en el aparato + intento de guardar
function onLeave(){if(!registered||!uid)return;if(dirty||saving)backupNow();if(dirty&&!saving){clearTimeout(saveTimer);if(gapNeeded()<=0)doSave().catch(()=>{});else scheduleSave()}}
addEventListener('pagehide',onLeave);document.addEventListener('visibilitychange',()=>{if(document.hidden)onLeave()});

// si un guardado falló o el juego se cerró antes de guardar, lo que no se subió queda en este aparato y se vuelve a intentar al entrar
function pendRestore(v){try{const p=JSON.parse(localStorage.getItem('oc-pend-'+uid)||'null');if(!p||!p.d)return;const srv=tms(v.updated);
 if(p.t<=srv||Date.now()-p.t>3*86400000){localStorage.removeItem('oc-pend-'+uid);return}
 const d=p.d;for(const k in d){if(k==='rpg')S.rpg=d.rpg;else S[k]=d[k]}if(d.pg)pgLoad(d.pg);srvMerge(v);setTimeout(()=>{scheduleSave();toast('💾 Recuperamos tu progreso que no se había guardado')},2500)}catch(e){}}
/* ---------- economía: tope diario de monedas ganadas jugando ----------
   Las monedas compradas con dinero real NO cuentan para el tope. Las reglas de Firestore revisan lo mismo. */
const DAYN=()=>Math.floor(Date.now()/864e5);
function dayRoll(){const d=DAYN();if((S.cday||0)<d){S.cday=d;S.cearn=0;S.cov=0;if((S.nets||0)<10){S.nets=Math.min(13,(S.nets||0)+3)}}}
function dailyCap(){const l=Math.min(rp().lvl,60);return Math.floor((1500+80*l)*(10+(has('capa')?1:0)+(has('diamante')?2:0))/10)}
function earnLeft(){dayRoll();return Math.max(0,dailyCap()-(S.cearn||0))}
// suma monedas ganadas jugando (con bonificación) sin pasar el tope del día; devuelve lo que sí se cobró
const COVMAX=3000;// lo máximo que se gana al día después del tope (al 20%)
// suma monedas ganadas jugando: hasta el tope del día al 100%; después, al 20% (tope suave)
function earn(n,noMult){n=Math.round(n*(noMult?1:coinMult()));if(n<=0)return 0;const full=Math.max(0,Math.min(n,earnLeft(),600));let over=0;
 if(n>full){over=Math.max(0,Math.min(Math.round((n-full)*.2),600-full,COVMAX-(S.cov||0)));if(!S.capW||S.capW!==S.cday){S.capW=S.cday;setTimeout(()=>toast('🔓 Llegaste al tope de hoy: desde ahora ganas el 20% de las monedas hasta las 7 pm'),900)}}
 S.cearn=(S.cearn||0)+full;S.cov=(S.cov||0)+over;S.coins+=full+over;return full+over}
const sellCap=()=>{const l=earnLeft();return l>0?Math.min(600,l):Math.min(3000,Math.max(0,(COVMAX-(S.cov||0))*5))};
const capLine=()=>'<p class="soft" style="font-size:13px">Hoy ganaste <b>'+(dailyCap()-earnLeft()).toLocaleString('es-MX')+' / '+dailyCap().toLocaleString('es-MX')+'</b> monedas jugando'+((S.cov||0)?' + <b>'+S.cov.toLocaleString('es-MX')+'</b> después del tope (al 20%)':'')+'. '+(earnLeft()?'El tope sube con tu nivel y se reinicia en <b>'+hms((resetAt()-Date.now())/1000)+'</b> (a las '+usT(resetAt())+' hora de EE. UU.).':'<b>Ya pasaste el tope:</b> lo que ganes ahora vale el 20%. Si puedes, guarda tu botín para venderlo mañana.')+'</p>';
function capToast(){toast('🔒 Llegaste al tope de hoy. Se reinicia en '+hms((resetAt()-Date.now())/1000)+' · tu botín se guarda')}
// todas las compras pasan por aquí: primero guarda lo pendiente y luego la compra sola (así lo piden las reglas)
let buying=false;
async function buy(price,apply,okMsg){if(buying){toast('Espera, guardando tu compra…');return false}
 if(S.coins<price){toast('Te faltan '+(price-S.coins).toLocaleString('es-MX')+' monedas');snd(200,.15,'sawtooth');return false}
 if(price>0&&!(await buyConfirm(price,okMsg)))return false;
 buying=true;const bak=JSON.stringify({coins:S.coins,owned:S.owned,furn:S.furn,pet:S.pet,fam:S.fam,rpg:S.rpg,look:S.look,pacc:S.pacc,nets:S.nets,energy:S.energy,veh:S.veh,vh:S.vh,rd:S.rd,pcl:S.pcl,cp:S.cp,cpo:S.cpo});
 try{if(dirty||Date.now()-lastWrite<3500)toast('Guardando…');await flushSave();S.coins-=price;apply();hud();await flushSave(true);coin();if(okMsg)toast(okMsg);return true}
 catch(e){Object.assign(S,JSON.parse(bak));hud();try{localStorage.removeItem('oc-pend-'+uid)}catch(_){}toast('No se pudo completar la compra. Intenta otra vez');return false}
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
 swatches($('#o-skin'),SKIN,'skin');swatches($('#o-shirt'),SHIRT,'shirt');swatches($('#o-pants'),PANTS,'pants');swatches($('#o-hcol'),HCOL,'hcol');
 opts($('#o-sex'),['🙋‍♂️ Hombre','🙋‍♀️ Mujer'],()=>S.look.sex|0,i=>{S.look.sex=i});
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
  bt.set(doc(db,'players',uid),{name:S.name,nameLower:lower,barrio:S.barrio,look:Object.assign({},S.look,{acc:'none',sex:S.look.sex|0}),coins:20,pts:0,best:0,owned:['none'],created:serverTimestamp(),updated:serverTimestamp()});
  await bt.commit();registered=true;lastWrite=Date.now();S.coins=20;S.pts=0;prevPts=0;svSet({coins:20,pts:0,cday:0,cearn:0,cov:0,paidSeen:0});sorryCreated=Date.now();enterCity();setTimeout(invRegister,4000);toast('+20 monedas de bienvenida');coin()}
 catch(e){console.warn(e);btn.disabled=false;btn.textContent='Entrar a la ciudad';show('s-create');buildCreator();$('#nerr').textContent=(e&&e.code==='permission-denied'?'Ese apodo ya lo tomó alguien o no se permite. Prueba otro.':'No se pudo crear tu vecino. Revisa tu internet e intenta de nuevo.')+' (código: '+((e&&(e.code||e.message))||'?')+(uid?'':' · sin sesión')+')'}};
const bInfo=()=>BAR.find(b=>b.id===S.barrio)||BAR[0];
function hud(){$('#h-coins').textContent=S.coins.toLocaleString('es-MX')+' 🪙';const b=bInfo(),h=$('#h-bar');h.innerHTML='<span class="dot" style="background:'+b.c+'"></span>';h.append(clockTxt()+' '+(weatherNow()[1]==='☀️'&&LIGHT<.5?'':weatherNow()[1])+(evNow()?' 🎉':'')+(miniNow()?' '+miniNow()[1].split(' ')[0]:'')+(bichoHour()?' '+bichoHour()[4].split(' ')[0]:''));}
function enterCity(){setTimeout(premSync,3000);setTimeout(()=>{if(tutoMaybe())return;if(mode==='city'&&!DG&&rp().lvl===1&&!rp().xp)toast('⚔️ ¡Las mazmorras te esperan! Toca Mazmorras abajo')},1800);if(!isSaved()&&(S.pts>0||S.coins>40||S.owned.length>1))setTimeout(()=>toast('⚠️ Guarda tu personaje en Más → Mi perfil'),2500);mode='city';near=null;show('');['#hud','#nav','#xpb'].forEach(s=>$(s).style.display='flex');hud();P.x=CX-120;P.y=CY+180;cam.x=P.x;cam.y=P.y;
 loadRings().then(()=>{const h=myHouse();if(h&&mode==='city'){P.x=h.door[0];P.y=h.door[1]+30;cam.x=P.x;cam.y=P.y}if(!S.plot)claimPlot();loadNeighbors()});loadNeighbors();setTimeout(claimTrades,3000);listenInvites();listenArrests();chatStart();setTimeout(mustSave,1200);myZone=null;setTimeout(()=>livePublish(true),300);onStart();xpBar();setTimeout(founderCheck,5000);const ev=evNow();if(ev)setTimeout(()=>toast('🎉 '+ev.titulo),1500)}

/* ---------- ventanas ---------- */
const M=$('#modal'),SH=$('#sheet');
function open(html){if(MUST.on&&!/PASO OBLIGATORIO|YA TENGO CUENTA/.test(html))setTimeout(()=>{if(MUST.on)mustSave()},0);JOY=null;ACT.down=false;if(!html.includes('id="room"'))roomLeave();if(typeof live!=='undefined'&&live&&!html.includes('id="lv"'))stopLive();SH.scrollTop=0;SH.innerHTML='<button class="x" aria-label="Cerrar">×</button>'+html;SH.scrollTop=0;M.classList.add('on');requestAnimationFrame(()=>{SH.scrollTop=0});SH.querySelector('.x').onclick=close;snd(520)}
function close(force){if(MUST.on&&force!==true)return;M.classList.remove('on');pkStop();stopLive();JOY=null;roomLeave()}
M.addEventListener('pointerdown',e=>{if(e.target===M)close()});
$('#nav').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.go)};
function go(k){tutFlag(k);if(k==='tuto'){openTuto(0);return}if(k==='mundos'){openWorlds();return}if(k==='temporada'){openSeason();return}if(k==='novato'){openTutPath();return}if(k==='historias'){openStoryHub();return}if(k==='raza'){openRace();return}if(k==='diario'){openDaily();return}if(k==='social'){openSocial();return}if(k==='pantalla'){openScreen();return}if(k==='reporte'){openReport('bug');return}if(k==='invitar'){openInvite();return}if(k==='vip'){openVip();return}if(k==='videos'){openVids();return}if(k==='apoyo'){openSupport();return}if(k==='anuncio'){openSponsor();return}if(k==='privacidad'){open('<span class="tag">📜 LEGAL</span><h2 style="margin-top:8px">Privacidad y términos</h2><p>Aquí explicamos qué datos guarda el juego, cómo se usan y las reglas de la ciudad.</p><a class="btn" href="privacidad.html" target="_blank" style="display:block;text-align:center;text-decoration:none">📜 Política de privacidad</a><a class="btn alt" href="terminos.html" target="_blank" style="display:block;text-align:center;text-decoration:none;margin-top:6px">📋 Términos y reglas</a>');return}if(k==='mochila'){openBag();return}if(k==='misiones'){openMissions();return}if(k==='pesca'){close();const lx=LAKE.x,ly=LAKE.y+LAKE.ry*1.18;if(MS){toast('Termina tu turno primero');return}taxi([lx,ly]);setTimeout(()=>toast('🎣 Acércate a la orilla y toca “Pesca libre”'),1500);return}if(k==='huerto'){openFarm();return}if(k==='cocina'){openCook();return}if(k==='carreras'){openRace2();return}if(k==='guerra'){openWar();return}if(k==='creador'){openCreator();return}if(k==='navidad'){openXmas();return}if(k==='libro'){openBook();return}if(k==='jugadores'){openPlayers();return}if(k==='bosque'){openGather();return}if(k==='taller'){openCraft();return}if(k==='guia'){openGuide();return}if(k==='news'){openNews();return}if(k==='lab'){openTrainers();return}if(JOBPLACE[k]){openJob(JOBPLACE[k]);return}const f=({comp:()=>{open('<span class="tag">🦋 COMPAÑEROS</span><h2 style="margin-top:8px">Tus mascotas compañeras</h2><div id="cpw"></div>');const box=$('#cpw');const re=()=>{box.innerHTML='';box.append(openComp(re))};re()},afk:openAfkSet,vender:openSell,eventos:openEvents,inv:openInv,online:openOnline,pase:openPass,logros:openMe,jefe:openWorldBoss,entrenadores:openTrainers,vehiculos:()=>openShop('veh'),armory:openArmory,empleo:openEmpleo,trabajo:openTrabajo,joyeria:openSell,kiosko:()=>openShop('redes'),panaderia:openBakery,map:openMap,bichos:openBichos,dungeon:openDungeons,vote:openVote,stadium:openFutLobbies,emotes:()=>openEmotes(),shop:openShop,rank:()=>openRank2(),me:openMe,retos:openRetos,house:()=>openHouse(uid,S.name),visit:openVisit,pet:openPet,gym:openGym,family:openFamily,more:openMore,catch:openCatch,memory:openMemory})[k];if(f)f()}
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

const NETP=[[5,50],[15,140],[40,350]];
function openShop(tab){tutFlag('shop');tab=typeof tab==='string'?tab:'acc';
 const T=[['acc','🎩 Accesorios'],['armas','🗡️ Armas'],['poderes','⚡ Poderes'],['skins','🧥 Skins'],['estelas','✨ Estelas'],['comp','🐾 Mascotas'],['veh','🛵 Vehículos'],['mascota','🎀 Para tu mascota'],['redes','🕸️ Redes'],['monedas','💎 Monedas']];
 const G=[['👕 Ropa',['acc','skins']],['✨ Estilo',['estelas','veh']],['⚔️ Combate',['armas','poderes']],['🐾 Mascotas',['comp','mascota']],['🕸️ Redes',['redes']],['💎 Monedas',['monedas']]],cg=G.find(g=>g[1].includes(tab))||G[0];
 open('<h2>Tienda</h2><p class="soft">Tienes <b>'+S.coins.toLocaleString('es-MX')+'</b> monedas.</p><div class="row" id="stab" style="flex-wrap:wrap">'+G.map(g=>'<button class="opt'+(g===cg?' sel':'')+'" data-t="'+g[1][0]+'"'+(g[0].includes('Monedas')?' style="border-color:var(--gold)"':'')+'>'+g[0]+'</button>').join('')+'</div>'+(cg[1].length>1?'<div class="row" style="margin-top:2px;gap:6px">'+cg[1].map(k=>{const t=T.find(x=>x[0]===k);return '<button class="opt'+(k===tab?' sel':'')+'" data-t="'+k+'" style="font-size:12px;padding:4px 10px;min-height:32px">'+t[1]+'</button>'}).join('')+'</div>':'')+'<div id="sbody"></div>');
 document.querySelectorAll('#modal .row [data-t]').forEach(b=>b.onclick=()=>openShop(b.dataset.t));
 $('#stab').onclick=e=>{const b=e.target.closest('[data-t]');if(b)openShop(b.dataset.t)};
 const el=$('#sbody');
 if(tab==='acc'){el.innerHTML='<p class="soft">Los premium (abajo) dan bonificaciones aunque no los traigas puestos.</p><div class="items" id="it"></div><p class="soft">Los muebles se compran en <b>Mi casa → Muebles</b>.</p>';
  const it=$('#it');it.innerHTML=ACC.slice(1).filter(a=>a[2]>0||has(a[0])).map(a=>'<div class="item"><canvas width="180" height="180" data-a="'+a[0]+'"></canvas><b>'+a[1]+'</b>'+(a[3]?'<span class="soft" style="display:block;font-size:12px;color:var(--mint)">'+a[3]+'</span>':'')+'<button class="btn'+(has(a[0])?' alt':'')+'" data-a="'+a[0]+'">'+(has(a[0])?(S.look.acc===a[0]?'Puesto ✓':'Ponérmelo'):a[2].toLocaleString('es-MX')+' monedas')+'</button></div>').join('');
  it.querySelectorAll('canvas').forEach(c=>{const g=c.getContext('2d');drawChar(g,90,165,2.6,Object.assign({},S.look,{acc:c.dataset.a}),0,0,1,'',0)});
  it.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=ACC.find(x=>x[0]===b.dataset.a);
   if(!has(a[0])){buy(a[2],()=>{S.owned=S.owned.concat([a[0]]);S.look.acc=a[0]},'¡Compraste '+a[1]+'!').then(ok=>{if(ok)openShop('acc')});return}
   S.look.acc=S.look.acc===a[0]?'none':a[0];hud();scheduleSave();openShop('acc')}}
 if(tab==='veh'){el.append(openVeh(()=>openShop('veh')))}
 if(tab==='comp'){el.append(openComp(()=>openShop('comp')))}
 if(tab==='skins'){el.append(openSkins(()=>openShop('skins')))}
 if(tab==='estelas'){el.append(openTrails(()=>openShop('estelas')))}
 if(tab==='poderes'){el.innerHTML='<div id="pwc"></div>';powCards($('#pwc'),()=>openShop('poderes'))}
 if(tab==='armas'){el.innerHTML=capLine()+'<div id="wc"></div>';weaponCards($('#wc'),()=>openShop('armas'));wCards2($('#wc'),()=>openShop('armas'))}
 if(tab==='mascota'){el.innerHTML='<p class="soft">'+(S.pet?'Accesorios para '+esc(S.pet.name)+'. Sácalo a pasear desde <b>Mi mascota</b> y todos lo verán en la ciudad.':'Primero adopta un perrito, gatito o bebé ('+PET_PRICE+' monedas).')+'</p><div class="items" id="pa"></div><button class="btn" id="sp-pet" style="width:100%">'+(S.pet?'Ir a mi mascota':'Adoptar')+'</button>';
  $('#pa').innerHTML=PACC.map(a=>{const own=(S.pacc||[]).includes(a[0]),on=S.pet&&S.pet.acc===a[0];return '<div class="item"><canvas width="200" height="160" data-p="'+a[0]+'" style="width:100px;height:80px"></canvas><b>'+a[1]+'</b><button class="btn'+(own?' alt':'')+'" data-p="'+a[0]+'"'+(S.pet?'':' disabled')+'>'+(on?'Puesto ✓':own?'Ponérselo':a[2].toLocaleString('es-MX')+' monedas')+'</button></div>'}).join('');
  $('#pa').querySelectorAll('canvas').forEach(c=>{const g=c.getContext('2d');g.translate(100,105);g.scale(1.5,1.5);drawPet(g,Object.assign({kind:'perro',fed:Date.now(),bath:Date.now(),sleep:Date.now(),play:Date.now()},S.pet||{},{acc:c.dataset.p}),0,0,0)});
  $('#pa').onclick=e=>{const b=e.target.closest('button');if(b)petAccClick(b.dataset.p,()=>openShop('mascota'))};$('#sp-pet').onclick=openPet}
 if(tab==='redes'){el.innerHTML='<p class="soft">Tienes <b>'+(S.nets||0)+'</b> 🕸️ redes para atrapar bichos raros. Cada día te regalamos 3.</p><div class="items" id="nt"></div>';
  $('#nt').innerHTML=NETP.map((n,i)=>'<div class="item"><div style="font-size:40px">🕸️</div><b>'+n[0]+' redes</b><button class="btn" data-n="'+i+'">'+n[1]+' monedas</button></div>').join('');
  $('#nt').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=NETP[+b.dataset.n];buy(n[1],()=>{S.nets=(S.nets||0)+n[0]},'+'+n[0]+' redes 🕸️').then(ok=>{if(ok)openShop('redes')})};
  el.insertAdjacentHTML('beforeend','<div class="lbl">Redes mejores (para bichos raros y míticos)</div><p class="soft">Súper red ×'+((S.rd||{}).s||0)+' · Ultra red ×'+((S.rd||{}).u||0)+' · Red maestra ×'+((S.rd||{}).m||0)+'. La Ultra atrapa mucho mejor; la Maestra atrapa casi seguro (míticos: 50%).</p><div class="items" id="nt2">'+RDP.map((n,i)=>{const nn=NETS.find(x=>x[0]===n[0]);return '<div class="item"><div style="font-size:34px">'+nn[2]+'</div><b>'+n[1]+' × '+nn[1]+'</b><button class="btn" data-r="'+i+'">'+n[2].toLocaleString('es-MX')+' monedas</button></div>'}).join('')+'</div>');
  $('#nt2').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;const n=RDP[+b.dataset.r];buy(n[2],()=>{S.rd=Object.assign({},S.rd||{});S.rd[n[0]]=(S.rd[n[0]]||0)+n[1]},'+'+n[1]+' '+NETS.find(x=>x[0]===n[0])[1]).then(ok=>{if(ok)openShop('redes')})}}
 if(tab==='monedas'){el.innerHTML=offersHtml()+capLine()+'<p class="soft" style="font-size:12.5px;border-left:3px solid var(--gold);padding-left:8px">💛 Cada compra ayuda a que la ciudad siga creciendo. Si eres menor de edad, <b>pide permiso a un adulto</b> antes de comprar.</p>'+'<div class="items" id="packs">'+PACKS.map(x=>'<div class="item">'+(x.tag?'<span class="tag" style="font-size:11px">'+x.tag+'</span>':'')+'<b style="font-size:22px;color:var(--gold);display:block">'+x.coins.toLocaleString('es-MX')+'</b><span class="soft">monedas'+(x.extra?' · <b style="color:var(--mint)">'+x.extra+'</b>':'')+'</span><button class="btn" data-pack="'+x.id+'">$'+x.usd+' USD</button></div>').join('')+'</div>'
  +'<p class="soft" style="font-size:12px">Las monedas compradas no cuentan para el tope diario. Si eres menor de edad, pide permiso a tus papás antes de comprar. <a href="#" id="terms" style="color:var(--mint)">Términos y reembolsos</a></p>';
  $('#packs').onclick=e=>{const b=e.target.closest('[data-pack]');if(b)buyPack(b.dataset.pack,b)};offersBind();$('#terms').onclick=e=>{e.preventDefault();openTerms()}}}

/* ---------- monedas con dinero real (Stripe Checkout + Cloud Functions) ---------- */
const PACKS_ALL={dragon:1};const PACKS=[{id:'p399',coins:2500,usd:'3.99'},{id:'p999',coins:7000,usd:'9.99',extra:'+12%'},{id:'p1999',coins:15500,usd:'19.99',extra:'+24%',tag:'POPULAR'},{id:'p4999',coins:42000,usd:'49.99',extra:'+34%',tag:'MEJOR VALOR'}];
async function buyPack(id,b){if(!isSaved()){toast('Primero guarda tu personaje con correo en Más → Mi perfil, así no pierdes lo que compres');return}
 const t=b.textContent;b.disabled=true;b.textContent='Abriendo pago…';
 try{const r=await httpsCallable(fns,'crearPago')({pack:id});location.href=r.data.url}
 catch(e){console.warn(e);b.disabled=false;b.textContent=t;toast(e&&e.code==='functions/resource-exhausted'?e.message:e&&e.code==='functions/not-found'||e&&e.code==='functions/internal'?'La compra de monedas estará lista muy pronto':'No se pudo abrir el pago. Intenta otra vez')}}
// las monedas pagadas las suma el servidor en "paid"; aquí solo se pasan a tu monedero
let paidUnsub=null;
function watchPaid(){if(paidUnsub||!uid)return;paidUnsub=onSnapshot(doc(db,'players',uid),d=>{const v=d.data();if(!v)return;const paid=v.paid||0,seen=S.paidSeen||0;
 if(v.prem&&JSON.stringify(v.prem)!==JSON.stringify(S.prem||[])){const nw=(v.prem||[]).filter(k=>!(S.prem||[]).includes(k));S.prem=v.prem;if(nw.length){coin();setTimeout(coin,250);const nk=nw[0],nm=POW[nk]?POW[nk].n:TRAIL[nk]?TRAIL[nk][0]:WEAP[nk.slice(2)]&&nk.startsWith('w_')?WEAP[nk.slice(2)][0]:nk;toast('💎 ¡Ya tienes '+nm+'!'+(TRAIL[nk]?' Póntela en Tienda → Estelas':' Equípalo en la Armería'));if(TRAIL[nk]){S.tr=nk;scheduleSave()}premSync();const q=rp();if((q.eq||[]).length<3&&!(q.eq||[]).includes(nw[0])){q.eq=(q.eq||[]).concat([nw[0]]);scheduleSave()}}}
 if(paid>seen){const add=paid-seen;S.paidSeen=paid;S.coins+=add;hud();coin();setTimeout(coin,250);toast('💎 ¡Llegaron tus '+add.toLocaleString('es-MX')+' monedas! Gracias por apoyar la ciudad');scheduleSave()}},()=>{})}
async function checkPayments(){try{await httpsCallable(fns,'revisarPagos')({})}catch(e){}}
function openTerms(){open('<h2>Términos de las monedas</h2><p class="soft">Las monedas de Ciudad OnlyCrash son virtuales: solo sirven dentro del juego, no son dinero, no se pueden cambiar por dinero ni pasar a otros jugadores.</p><p class="soft">El pago lo procesa Stripe de forma segura; el juego nunca ve los datos de tu tarjeta. Si cobramos algo por error o no te llegaron las monedas, escríbenos por mensaje a @o_nlycrash en TikTok o Instagram dentro de los 14 días y lo revisamos para reembolsarte. Si un pago se reembolsa, se quitan las monedas de ese paquete.</p><p class="soft">Si eres menor de edad necesitas permiso de tu mamá, papá o tutor para comprar.</p><button class="btn alt" id="t-back" style="width:100%">Volver a la tienda</button>');$('#t-back').onclick=()=>openShop('monedas')}

async function openRank(){open('<h2>Ranking</h2><p class="soft">El barrio ganador sale en los videos de @o_nlycrash.</p><div class="rk" id="rb"><p class="soft">Cargando…</p></div><div class="lbl">Mejores vecinos</div><div class="rk" id="rp"><p class="soft">Cargando…</p></div>');
 const pcol=collection(db,'players');
 getDocs(query(pcol,orderBy('pts','desc'),limit(11))).then(top=>{const rp=$('#rp');if(!rp)return;rp.innerHTML='';let i=0;const T0=top;top={forEach:f=>{let k=0;T0.forEach(d=>{if(!NORANK.includes(d.id)&&k<10){k++;f(d)}})}};
  top.forEach(d=>{const v=d.data();i++;const r=document.createElement('div');r.className='rrow'+(d.id===uid?' me':'');const a=document.createElement('span');a.textContent=i;const b=document.createElement('span');b.textContent=(v.name||'?')+(d.id===uid?' (tú)':'');const c=document.createElement('span');c.textContent=(v.pts||0)+' pts';r.append(a,b,c);rp.append(r)});
  if(!i)rp.innerHTML='<p class="soft">Todavía nadie ha jugado en el estadio. ¡Sé el primero!</p>'}).catch(()=>{const rp=$('#rp');if(rp)rp.innerHTML='<p class="soft">No se pudo cargar. Revisa tu conexión.</p>'});
 try{const sums=await Promise.all(BAR.map(b=>getAggregateFromServer(query(pcol,where('barrio','==',b.id)),{p:sum('pts')}).then(r=>[b,r.data().p||0])));
  sums.sort((a,b)=>b[1]-a[1]);const mx=Math.max(1,...sums.map(s=>s[1]));const rb=$('#rb');if(!rb)return;
  rb.innerHTML=sums.map((x,i)=>'<div class="rrow"><span>'+(i+1)+'</span><div><div>'+x[0].n+'</div><div class="track"><i style="width:'+(x[1]/mx*100)+'%;background:'+x[0].c+'"></i></div></div><span>'+Number(x[1]).toLocaleString('es-MX')+'</span></div>').join('')}
 catch(e){const rb=$('#rb');if(rb)rb.innerHTML='<p class="soft">Los puntos de los barrios no cargaron. Intenta en un rato.</p>'}}

function openMe(){open('<h2></h2><canvas id="mec" width="300" height="320" style="width:150px;height:160px;display:block;margin:0 auto"></canvas><p class="soft" id="meinfo" style="text-align:center"></p><div style="display:grid;gap:10px;margin-top:12px"><button class="btn" id="b-edit">Cambiar mi look</button><button class="btn alt" id="b-del" style="background:#3a1d28">Borrar mi personaje</button><a class="btn alt" style="text-align:center;text-decoration:none;display:flex;align-items:center;justify-content:center" href="https://www.tiktok.com/@o_nlycrash" target="_blank" rel="noopener">Ver la historia en TikTok</a></div><div id="acct"></div>');
 SH.querySelector('h2').textContent=S.name;const r0=rp(),dn=achDone();$('#meinfo').insertAdjacentHTML('afterend','<p style="text-align:center;margin:4px 0">'+esc(jobTag(S.job,S.job?jlvl(S.job):0))+(compCur()?' · '+compCur()[4]+' '+compCur()[1]:'')+'</p><p style="text-align:center;font-weight:800;margin:4px 0">Nivel '+r0.lvl+(r0.lvl>=MAXLV?' (máximo)':'')+'</p><div class="track"><i style="width:'+(r0.lvl>=MAXLV?100:Math.round(r0.xp/xpNeed(r0.lvl)*100))+'%;background:var(--gold)"></i></div><div class="lbl">Título debajo de tu nombre</div><div class="row" id="me-tit"><button class="opt'+(!S.tit?' sel':'')+'" data-t="">Ninguno</button>'+dn.map(a=>'<button class="opt'+(S.tit===a[0]?' sel':'')+'" data-t="'+a[0]+'">'+a[4]+'</button>').join('')+'</div><div class="lbl">Estadísticas</div><div class="rk">'+STATN.map(([k,n,ic])=>'<div class="rrow" style="grid-template-columns:28px minmax(0,1fr) auto"><span>'+ic+'</span><span>'+n+'</span><b>'+(ST()[k]||0).toLocaleString('es-MX')+'</b></div>').join('')+'</div><div class="lbl">Logros ('+dn.length+'/'+ACH.length+')</div><div class="rk">'+ACH.map(a=>'<div class="rrow" style="grid-template-columns:28px minmax(0,1fr)"><span>'+(dn.includes(a)?'🏆':'🔒')+'</span><span><b>'+a[1]+'</b> <span class="soft" style="font-size:12px">'+a[2]+'</span></span></div>').join('')+'</div>');
 $('#me-tit').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;S.tit=b.dataset.t;scheduleSave();livePublish(true);openMe()};$('#acct').innerHTML=accountBox();bindAccount();const g=$('#mec').getContext('2d');drawChar(g,150,300,3.2,Object.assign({},S.look,raceL()),0,0,1,'',0);
 $('#meinfo').textContent=bInfo().n+' · '+S.pts+' puntos · '+S.coins+' monedas · récord en penales: '+S.best+'/5';
 $('#b-del').onclick=()=>{const b=$('#b-del');if(!b.dataset.c){b.dataset.c=1;b.textContent='¿Seguro? Se borra todo y no se puede recuperar. Toca otra vez';return}
  b.disabled=true;b.textContent='Borrando…';(async()=>{try{await deleteDoc(doc(db,'houses',uid)).catch(()=>{});if(S.plot)await deleteDoc(doc(db,'plots',S.plot)).catch(()=>{});await deleteDoc(doc(db,'players',uid));await deleteDoc(doc(db,'names',S.name.toLowerCase()));toast('Personaje borrado');setTimeout(()=>location.reload(),900)}catch(e){b.disabled=false;b.textContent='No se pudo borrar, intenta de nuevo'}})()};
 $('#b-edit').onclick=()=>{close();if(MS)endMission('quit',1);mode='create';['#hud','#nav','#act','#xpb'].forEach(s=>$(s).style.display='none');show('s-create');buildCreator()}}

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
function musTick(){if(!ac||!musGain)return;if(typeof mus2Tick==='function'){try{mus2Tick();return}catch(e){}}if(musMode!=='city'){musTickDungeon(musMode==='boss');return}const spb=60/84/2;while(musNext<ac.currentTime+.4){const t=musNext,bar=Math.floor(musStep/8)%4,st=musStep%8,ch=CH[bar];
  if(st===0){ch.forEach(m=>musNote(hz(m),t,spb*8,'triangle',.05));musNote(hz(ch[0]-24),t,spb*3,'sine',.16)}
  if(st===4)musNote(hz(ch[0]-24),t,spb*3,'sine',.12);
  if(st%2===1)musHat(t,.05);
  if([0,3,5,6].includes(st)&&Math.random()<.75)musNote(hz(ch[(st+musStep)%4]+12),t,spb*1.6,'sine',.045);
  musNext+=spb;musStep++}}
function musicStart(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
 if(!musGain){musGain=ac.createGain();musGain.gain.value=musOn?.36*(typeof VOL!=='undefined'?VOL.m:1):0;musGain.connect(ac.destination);musNext=ac.currentTime+.1;musTimer=setInterval(musTick,150)}}catch(e){}musLbl()}
function musLbl(){const b=$('#h-mus');if(b)b.textContent=musOn?'♪ On':'♪ Off'}
$('#h-map').onclick=()=>{if(mode==='city')openMap()};
$('#h-emo').onclick=()=>{if(mode==='city')openEmotes()};
$('#h-on').onclick=()=>{if(mode==='city')openOnline()};
$('#h-chat').onclick=()=>{if(mode==='city')openChat('g')};
$('#h-mus').onclick=()=>{musOn=!musOn;try{localStorage.setItem('oc-music',musOn?'on':'off')}catch(e){}musicStart();if(musGain)musGain.gain.setTargetAtTime(musOn?.36*(typeof VOL!=='undefined'?VOL.m:1):0,ac.currentTime,.2);musLbl()};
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
  const lr=pptLast(m,side);if(lr){lv.insertAdjacentHTML('beforeend','<div style="display:flex;align-items:center;justify-content:center;gap:14px;margin:10px 0 2px;padding:8px;border-radius:14px;background:rgba(255,255,255,.06)"><div style="text-align:center"><div style="font-size:38px">'+PPTI[lr.me]+'</div><div class="soft" style="font-size:11px">Tú</div></div><b style="font-size:13px;color:'+lr.col+'">'+lr.txt+'</b><div style="text-align:center"><div style="font-size:38px">'+PPTI[lr.op]+'</div><div class="soft" style="font-size:11px" id="lv-op2"></div></div></div>');$('#lv-op2').textContent=opp||'Rival';if(L.pptR===undefined)L.pptR=lr.n;else if(lr.n!==L.pptR){L.pptR=lr.n;pptAnim(lr,opp)}}else if(L.pptR===undefined)L.pptR=0;
  $('#lv-st').textContent=m.status==='done'?resultText(m,side):(mine?'Elegiste '+PPTI[mine]+' '+mine+'. Esperando a tu rival…':'Elige. Gana el primero en llegar a 2.');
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
  if(ca===cb){}else if(BEATS[ca]===cb)sa++;else sb++;last=ca+'|'+cb+'|'+((parseInt(String(m.last||'').split('|')[2])||0)+1);
  const w=sa>=2?'a':sb>=2?'b':'';tx.update(ref,{ca:'',cb:'',sa,sb,last,status:w?'done':'playing',winner:w,updated:serverTimestamp()})});snd(700)}catch(e){}}
async function abandonWin(L){try{await updateDoc(doc(db,'matches',L.id),{status:'done',winner:L.side,updated:serverTimestamp()})}catch(e){toast('No se pudo, intenta otra vez')}}

const isBad=v=>{const r=v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const n=r.replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t').replace(/[^a-z]/g,'');return BAD.some(b=>n.includes(b)||r.includes(b))};
/* ================= CASA PROPIA ================= */
const FURN={
 cama:['Cama',120,2,3,'#7fb4ff'], sillon:['Sillón',90,2,1,'#ff7a6e'], mesa:['Mesa',60,2,2,'#c98b5a'], silla:['Silla',30,1,1,'#e0a36a'],
 tele:['Tele',180,2,1,'#2b2b38'], planta:['Planta',45,1,1,'#4caf6a'], alfombra:['Alfombra',75,3,2,'#b37bff'], lampara:['Lámpara',60,1,1,'#ffd77a'],
 estante:['Librero',105,2,1,'#8a5a3c'], refri:['Refri',150,1,1,'#e8f0ff'], consola:['Consola gamer',400,1,1,'#5fe0b5'], pecera:['Pecera',450,2,1,'#59a7ff'],
 neon:['Letrero neón',600,2,1,'#ff4fd8'], muneco:['🎯 Muñeco de entrenamiento',3000,1,2,'#c98b5a'], yunque:['🔨 Yunque de forja',6000,1,1,'#5a5f6b'], alquimia:['🧪 Mesa de alquimia',4000,2,1,'#6a4fb3'], dj:['Mesa de DJ',2000,2,1,'#c79bff'], trofeo:['Trofeo de oro',1500,1,1,'#ffc94d'], jacuzzi:['Jacuzzi',2800,3,2,'#7fe7ff'], trono:['Trono dorado',5000,2,2,'#ffb300']};
let RC=8,RR=10;const CELL=80;
let house=null, houseOwner=null, houseSel=null, houseTimer=null;
const placedCount=k=>(house&&house.items||[]).filter(i=>i.k===k).length;
const ownCount=k=>S.furn.filter(x=>x===k).length||((typeof TOOLF!=='undefined'&&TOOLF.includes(k)&&(S.prem||[]).includes('taller'))?1:0);
function drawFurn(g,k,x,y,w,h,t){const f=FURN[k];if(!f)return;const px=x*CELL,py=y*CELL,pw=w*CELL,ph=h*CELL,col=f[4];if(FURNX2[k]){FURNX2[k](g,px,py,pw,ph,t);return}if(drawFurnX(g,k,px,py,pw,ph,t))return;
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
 const pet=houseOwner===uid?S.pet:(house&&house.pet);if(pet&&!pet.out)petHouse(g,pet,t);
 houseAfkDraw(g,t);drawRoomPeople(g,t);
 if(HJOY){g.fillStyle='rgba(255,255,255,.15)';const r=g.canvas.getBoundingClientRect(),k=g.canvas.width/r.width;g.beginPath();g.arc(HJOY.x*k,HJOY.y*k,40*k,0,7);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc((HJOY.x+HJOY.dx*40)*k,(HJOY.y+HJOY.dy*40)*k,18*k,0,7);g.fill()}
}
function fits(k,x,y,ignore){const f=FURN[k];if(x<0||y<0||x+f[2]>RC||y+f[3]>RR)return false;
 return !(house.items||[]).some((i,n)=>{if(n===ignore)return false;const g=FURN[i.k];return x<i.x+g[2]&&x+f[2]>i.x&&y<i.y+g[3]&&y+f[3]>i.y})}
async function openHouse(ownerId,ownerName){houseOwner=ownerId;houseSel=null;const mine=ownerId===uid;
 if(mine&&!S.furn.length){S.furn=['cama','planta','silla'];scheduleSave();setTimeout(()=>toast('🎁 Regalo de bienvenida: cama, planta y silla'),600)}
 open('<span class="tag">'+(mine?'MI CASA':'DE VISITA')+'</span><h2 style="margin-top:8px" id="hh"></h2><p class="soft" id="hs">Cargando…</p><canvas id="room" width="640" height="800" style="width:100%;max-width:380px;display:block;margin:8px auto;border-radius:18px;touch-action:none"></canvas><div id="hctl"></div>');
 $('#hh').textContent=mine?'Casa de '+S.name:'Casa de '+(ownerName||'…');
 try{const d=await getDoc(doc(db,'houses',ownerId));house=d.exists()?d.data():{owner:ownerId,name:mine?S.name:ownerName,items:[],open:true,likes:0};house.exists=d.exists()}catch(e){house={items:[],open:true,likes:0}}
 houseExpire(mine);houseSize(house.sz|0);{const cvR=$('#room');if(cvR){cvR.width=RC*CELL;cvR.height=RR*CELL}}if(!mine&&house.name)$('#hh').textContent='Casa de '+house.name;
 if(!mine&&house.exists===false){$('#hs').textContent='Esta casa todavía está vacía.'}
 else if(!mine&&!house.open){$('#hs').textContent='La casa está cerrada. Vuelve otro día.';$('#room').style.display='none';return}
 else $('#hs').textContent=(house.likes||0)+' ❤️ de los vecinos';
 houseAfkLoad(ownerId);
 const cv2=$('#room'),g=cv2.getContext('2d');let alive=true,lt=performance.now();houseMode='walk';roomEnter(ownerId);roomJoystick(cv2);const loopH=t=>{if(!alive||!$('#room'))return;const dt=Math.min(.05,(t-lt)/1000);lt=t;roomTick(dt);drawRoom(g,t/1000);requestAnimationFrame(loopH)};requestAnimationFrame(loopH);
 if(mine)houseControls(cv2);else visitControls(ownerId)}
function houseControls(cv2){const el=$('#hctl');luxMaybe();
 const inv=Object.keys(FURN).filter(k=>ownCount(k)>placedCount(k));
 el.innerHTML='<div class="row"><button class="btn" id="h-furn" style="flex:1">Muebles</button><button class="btn alt" id="h-pet" style="flex:1">'+(S.pet?'Mi '+(S.pet.kind==='bebe'?'bebé':S.pet.kind):'Adoptar')+'</button></div>'
  +'<div class="row"><button class="opt'+(houseMode==='walk'?' sel':'')+'" id="h-walk" style="flex:1">🚶 Caminar</button><button class="opt'+(houseMode==='deco'?' sel':'')+'" id="h-deco" style="flex:1">🛋️ Decorar</button><button class="opt" id="hs-emo">😀</button></div>'
  +'<div class="lbl">Tus muebles guardados (toca uno y luego un lugar del cuarto)</div><div class="row" id="h-inv">'+(inv.length?inv.map(k=>'<button class="opt'+(houseSel===k?' sel':'')+'" data-k="'+k+'">'+FURN[k][0]+' ×'+(ownCount(k)-placedCount(k))+'</button>').join(''):'<span class="soft">Compra muebles para decorar.</span>')+'</div>'
  +'<p class="soft">'+(houseMode==='deco'?'Toca un mueble del cuarto para guardarlo otra vez.':'Arrastra el dedo sobre el cuarto para caminar. Las visitas te ven en vivo.')+'</p>'
  +'<div class="row"><button class="opt'+(house.open?' sel':'')+'" id="h-open">🔓 Abierta a visitas</button><button class="opt'+(!house.open?' sel':'')+'" id="h-close">🔒 Cerrada</button></div>';
 $('#h-walk').onclick=()=>{houseMode='walk';houseSel=null;houseControls(cv2)};$('#h-deco').onclick=()=>{houseMode='deco';HJOY=null;houseControls(cv2)};$('#hs-emo').onclick=()=>emoteInline();
 $('#h-inv').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;houseSel=houseSel===b.dataset.k?null:b.dataset.k;if(houseSel)houseMode='deco';houseControls(cv2)};
 $('#h-open').onclick=()=>{house.open=true;saveHouse();houseControls(cv2)};$('#h-close').onclick=()=>{house.open=false;saveHouse();houseControls(cv2)};
 $('#h-furn').onclick=openFurnShop;$('#h-pet').onclick=openPet;
 cv2.onpointerdown=e=>{if(houseMode!=='deco')return;const r=cv2.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*RC),y=Math.floor((e.clientY-r.top)/r.height*RR);
  if(houseSel){const k=houseSel;const f=FURN[k];const px=Math.min(x,RC-f[2]),py=Math.min(y,RR-f[3]);if(!fits(k,px,py,-1)){toast('No cabe ahí');snd(200,.12,'sawtooth');return}
   house.items=(house.items||[]).concat([{k,x:px,y:py}]);snd(700);if(ownCount(k)<=placedCount(k))houseSel=null;saveHouse();houseControls(cv2);return}
  const n=(house.items||[]).findIndex(i=>{const f=FURN[i.k];return x>=i.x&&x<i.x+f[2]&&y>=i.y&&y<i.y+f[3]});
  if(n>=0){house.items=house.items.slice(0,n).concat(house.items.slice(n+1));snd(400);saveHouse();houseControls(cv2)}}}
function saveHouse(){clearTimeout(houseTimer);houseTimer=setTimeout(async()=>{try{const ref=doc(db,'houses',uid);
 if(!house.exists){await setDoc(ref,{owner:uid,name:S.name,items:house.items||[],open:!!house.open,likes:0,pet:S.pet||null,updated:serverTimestamp()});house.exists=true}
 else await updateDoc(ref,{items:house.items||[],open:!!house.open,pet:S.pet||null,updated:serverTimestamp()})}catch(e){toast('No se pudo guardar la casa')}},1200)}
function openFurnShop(){open('<span class="tag">MUEBLERÍA</span><h2 style="margin-top:8px">Muebles</h2><p class="soft">Tienes <b>'+S.coins+'</b> monedas.</p><div class="items" id="fi"></div><button class="btn alt" id="f-back" style="width:100%">Volver a mi casa</button>');
 const el=$('#fi');el.innerHTML=Object.entries(FURN).map(([k,f])=>'<div class="item"><canvas width="240" height="160" data-k="'+k+'" style="width:120px;height:80px"></canvas><b>'+f[0]+'</b><span class="soft" style="font-size:12px">'+(TOOLF.includes(k)?toolTxt(k):'Tienes '+ownCount(k))+'</span>'+(TOOLF.includes(k)&&tlPerm()?'<button class="btn alt" disabled>♾️ Para siempre</button>':'<button class="btn" data-k="'+k+'">'+f[1].toLocaleString('es-MX')+' monedas'+(TOOLF.includes(k)?' · 30 días':'')+'</button>')+'</div>').join('');
 el.insertAdjacentHTML('beforebegin',tlPerm()?'':'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center;border:2px solid #8a5cff;border-radius:12px;padding:8px;margin-bottom:8px"><span style="font-size:28px">🛠️</span><span><b>Taller permanente</b><div class="soft" style="font-size:12px">Muñeco, Yunque y Mesa de alquimia para siempre. Con monedas duran 30 días.</div></span><button class="btn" id="f-taller" style="min-height:44px;padding:4px 12px;background:linear-gradient(90deg,#ff4fd8,#8a5cff)">US$4.99</button></div>');if($('#f-taller'))$('#f-taller').onclick=e=>buyPack('taller',e.target);
 el.querySelectorAll('canvas').forEach(c=>{const g=c.getContext('2d'),f=FURN[c.dataset.k];const sc=Math.min(240/(f[2]*CELL),160/(f[3]*CELL),1.2);g.translate((240-f[2]*CELL*sc)/2,(160-f[3]*CELL*sc)/2);g.scale(sc,sc);drawFurn(g,c.dataset.k,0,0,f[2],f[3],0)});
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,f=FURN[k];
  if(TOOLF.includes(k)){const has=(S.furn||[]).includes(k);if(!has&&S.furn.length>=80){toast('Ya no te caben más muebles');return}
   buy(f[1],()=>{if(!has)S.furn=S.furn.concat([k]);const fu=Object.assign({},XH().fu||{});fu[k]=Math.max(Date.now(),fu[k]||0)+30*864e5;setXH({fu})},has?'🔁 ¡'+f[0]+' renovado 30 días más!':'¡Compraste '+f[0]+' por 30 días! Ponlo en tu casa').then(ok=>{if(ok)openFurnShop()});return}
  if(S.furn.length>=80){toast('Ya no te caben más muebles');return}
  buy(f[1],()=>{S.furn=S.furn.concat([k])},'¡Compraste '+f[0]+'! Ponlo en tu casa').then(ok=>{if(ok)openFurnShop()})};
 $('#f-back').onclick=()=>openHouse(uid,S.name)}
function visitControls(ownerId){const el=$('#hctl');
 el.innerHTML='<p class="soft">Arrastra el dedo sobre el cuarto para caminar.</p><div class="row"><button class="btn" id="h-like" style="flex:1">❤️ Me gusta esta casa</button><button class="btn alt" id="hs-emo" style="flex:0 0 64px">😀</button></div>';$('#hs-emo').onclick=()=>emoteInline();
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
const PET_PRICE=500, FAM_PRICE=200;
const PACC=[['mono','Moño',80],['panuelo','Pañuelo',100],['collar','Collar de picos',120],['gorrito','Gorrito de fiesta',150],['lentesp','Lentes de sol',200],['capita','Capita',400],['coronita','Coronita',900],['alitas','Alitas',1200]];
const PETS={perro:['Perrito','#c98b5a'],gato:['Gatito','#f3a35c'],bebe:['Bebé','#ffd9b8']};
function petAccClick(k,back){if(!S.pet){toast('Primero adopta');return}const a=PACC.find(x=>x[0]===k);if(!(S.pacc||[]).includes(k)){buy(a[2],()=>{S.pacc=(S.pacc||[]).concat([k]);S.pet=Object.assign({},S.pet,{acc:k})},'¡'+S.pet.name+' estrena '+a[1]+'!').then(ok=>{if(ok){if(houseOwner===uid&&house)saveHouse();back()}});return}
 S.pet=Object.assign({},S.pet,{acc:S.pet.acc===k?'':k});scheduleSave();if(house&&houseOwner===uid)saveHouse();back()}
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
 if(happy<.3){g.fillStyle='rgba(120,190,255,.9)';g.beginPath();g.ellipse(x-10,y-12+((t*20)%10),2.5,4,0,0,7);g.fill()}
 const A=p.acc;
 if(A==='mono'){g.fillStyle='#ff4f8b';g.beginPath();g.moveTo(x+8,y-36);g.lineTo(x+20,y-44);g.lineTo(x+20,y-28);g.closePath();g.moveTo(x+8,y-36);g.lineTo(x-4,y-44);g.lineTo(x-4,y-28);g.closePath();g.fill()}
 if(A==='panuelo'){g.fillStyle='#d6283c';g.beginPath();g.moveTo(x-16,y-2);g.lineTo(x+16,y-2);g.lineTo(x,y+14);g.fill()}
 if(A==='collar'){g.fillStyle='#2b2236';g.fillRect(x-17,y-4,34,6);g.fillStyle='#e8e4da';for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*7-3,y+2);g.lineTo(x+i*7,y+8);g.lineTo(x+i*7+3,y+2);g.fill()}}
 if(A==='gorrito'){g.fillStyle='#59a7ff';g.beginPath();g.moveTo(x-10,y-36);g.lineTo(x+10,y-36);g.lineTo(x+2,y-62);g.fill();g.fillStyle='#ffc94d';g.beginPath();g.arc(x+2,y-62,4,0,7);g.fill()}
 if(A==='lentesp'){g.fillStyle='#1b1422';g.beginPath();g.roundRect(x-14,y-24,11,7,3);g.roundRect(x+3,y-24,11,7,3);g.fill();g.fillRect(x-3,y-22,6,2)}
 if(A==='capita'){g.fillStyle='#d6283c';g.globalAlpha=.9;g.beginPath();g.moveTo(x-14,y-4);g.lineTo(x+14,y-4);g.lineTo(x+24+Math.sin(t*5)*3,y+22);g.lineTo(x-4,y+24);g.fill();g.globalAlpha=1}
 if(A==='coronita'){g.fillStyle='#ffc94d';g.save();g.translate(x,y-36);crownPath(g,0,10,12);g.fill();g.restore()}
 if(A==='alitas'){g.fillStyle='rgba(255,255,255,.85)';for(const sg of[-1,1]){g.beginPath();g.ellipse(x+sg*28,y-2+Math.sin(t*9)*3,14,7,sg*.5,0,7);g.fill()}}}
// mascota afuera: el bebé va en carriola
const PETIDLE=new WeakMap();
function drawPetOut(g,p,x,y,t,mv,dir){if(mv||!PETIDLE.has(p))PETIDLE.set(p,t);const idl=t-PETIDLE.get(p),slp=p.kind!=='bebe'&&idl>9;g.save();g.translate(x,y);g.scale(.55,slp?.47:.55);if(p.kind==='bebe'&&dir>0)g.scale(-1,1);const hop=mv?Math.abs(Math.sin(t*10))*6:0;
 if(p.kind==='bebe'){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,28,34,8,0,0,7);g.fill();g.fillStyle='#ff7aa8';g.beginPath();g.roundRect(-34,-6,68,30,12);g.fill();g.fillStyle='#2b2236';g.beginPath();g.arc(-22,28,7,0,7);g.arc(22,28,7,0,7);g.fill();g.strokeStyle='#2b2236';g.lineWidth=4;g.beginPath();g.moveTo(30,-4);g.lineTo(44,-26);g.stroke();drawPet(g,p,0,-14,t)}
 else drawPet(g,p,0,-hop,t);g.restore();
 if(slp){g.save();g.font='800 12px Poppins,sans-serif';g.fillStyle='rgba(207,231,255,.9)';const z=(t*.8)%1;g.globalAlpha=1-z;g.fillText('z',x+14+z*8,y-30-z*16);g.restore()}else if(idl>2&&((t*.5+x*.01)%4)<1.2){const z=((t*.5+x*.01)%4)/1.2;g.save();g.globalAlpha=1-z;g.font='13px sans-serif';g.textAlign='center';g.fillText('❤️',x+6,y-34-z*18);g.restore()}
 if(p.name){g.save();g.font='700 10px Poppins,sans-serif';g.textAlign='center';g.fillStyle='rgba(255,255,255,.85)';g.fillText(p.name,x,y+20);g.restore()}}
function openPet(){if(!S.pet){open('<span class="tag">ADOPTAR</span><h2 style="margin-top:8px">¿A quién quieres cuidar?</h2><p class="soft">Vivirá en tu casa. Si lo cuidas te da monedas; si lo descuidas se pone triste.</p><div class="row" id="pk2">'+Object.entries(PETS).map(([k,v])=>'<button class="opt" data-k="'+k+'" style="flex:1;font-size:16px">'+v[0]+'</button>').join('')+'</div><input id="pet-n" maxlength="12" placeholder="Ponle nombre"><p class="err" id="pet-e"></p><button class="btn" id="pet-go" style="width:100%">Adoptar por '+PET_PRICE+' monedas</button>');
  let kind='perro';$('#pk2').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;kind=b.dataset.k;$('#pk2').querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b))};
  $('#pk2 .opt').classList.add('sel');
  $('#pet-go').onclick=async()=>{const n=$('#pet-n').value.trim();if(n.length<2||!/^[\p{L}0-9 ]+$/u.test(n)||isBad(n)){$('#pet-e').textContent='Ponle un nombre bonito (solo letras).';return}
   if(S.coins<PET_PRICE){$('#pet-e').textContent='Adoptar cuesta '+PET_PRICE.toLocaleString('es-MX')+' monedas. Te faltan '+(PET_PRICE-S.coins).toLocaleString('es-MX')+'.';return}
   const now=Date.now();const ok=await buy(PET_PRICE,()=>{S.pet={kind,name:n,fed:now,bath:now,sleep:now,play:now,acc:'',out:false}},'¡Bienvenido a casa, '+n+'!');if(!ok)return;if(house&&houseOwner===uid)saveHouse();toast('¡Adoptaste a '+n+'!');coin();openPet()};return}
 const p=S.pet;open('<span class="tag">'+(p.kind==='bebe'?'MI BEBÉ':'MI MASCOTA')+'</span><h2 style="margin-top:8px" id="pn"></h2><canvas id="petc" width="300" height="220" style="width:220px;display:block;margin:0 auto"></canvas><p class="soft" id="pet-st" style="text-align:center;min-height:20px;margin:2px 0"></p><div class="rk" id="needs"></div><div class="row" id="acts">'+NEEDS.map(n=>'<button class="btn alt" data-k="'+n[0]+'" style="flex:1;min-width:120px">'+n[2]+' '+n[1]+'</button>').join('')+'</div><div class="row"><button class="btn alt" id="p-ren" style="flex:1">✏️ Cambiar nombre</button></div><div class="row"><button class="btn" id="p-out" style="flex:1">'+(p.out?'🏠 Dejarlo en casa':'🦮 Sacar a pasear')+'</button><button class="btn alt" id="p-home" style="flex:1">Ver en mi casa</button></div><div class="lbl">Accesorios</div><div class="row" id="p-acc">'+PACC.map(a=>'<button class="opt'+(p.acc===a[0]?' sel':'')+'" data-p="'+a[0]+'">'+a[1]+((S.pacc||[]).includes(a[0])?'':' · '+a[2])+'</button>').join('')+'</div>');
 $('#p-out').onclick=()=>{S.pet=Object.assign({},S.pet,{out:!S.pet.out});PETF.x=P.x-30;PETF.y=P.y;scheduleSave();if(house&&houseOwner===uid)saveHouse();toast(S.pet.out?'🦮 '+S.pet.name+' sale contigo por la ciudad':'🏠 '+S.pet.name+' se quedó en casa');close()};
 $('#p-ren').onclick=petRename;$('#p-acc').onclick=e=>{const b=e.target.closest('[data-p]');if(b)petAccClick(b.dataset.p,openPet)};
 $('#pn').textContent=p.name;const g=$('#petc').getContext('2d');let alive=true;const lp=t=>{if(!$('#petc'))return;if($('#petc').dataset.anim){requestAnimationFrame(lp);return}g.clearRect(0,0,300,220);g.save();g.translate(150,178);g.scale(2.2,2.2);drawPet(g,p,0,0,t/1000);g.restore();requestAnimationFrame(lp)};requestAnimationFrame(lp);
 const rn=()=>{$('#needs').innerHTML=NEEDS.map(n=>{const v=Math.round(needVal(p,n[0]));return '<div class="rrow" style="grid-template-columns:90px minmax(0,1fr) 46px"><span>'+n[1]+'</span><div class="track"><i style="width:'+v+'%;background:'+(v>50?'var(--mint)':v>25?'var(--gold)':'var(--coral)')+'"></i></div><span>'+v+'%</span></div>'}).join('')};rn();
 $('#acts').onclick=e=>{const b=e.target.closest('button');if(!b||$('#petc').dataset.anim)return;const k=b.dataset.k,v=needVal(p,k);if(v>90){toast('Todavía no lo necesita');return}
  $('#acts').querySelectorAll('button').forEach(x=>x.disabled=true);careAnim(p,k,()=>{const own=(S.furn||[]).includes(CARE[k]);p[k]=Date.now()+(own?2*3600e3:0);S.pet=Object.assign({},p);rn();coin();if(v<60)prize(3,'lo cuidaste');else scheduleSave();if($('#acts'))$('#acts').querySelectorAll('button').forEach(x=>x.disabled=false)})};
 $('#needs').insertAdjacentHTML('afterend','<p class="soft" style="font-size:12px;text-align:center">'+Object.entries(CARE).map(([k,f])=>((S.furn||[]).includes(f)?'✅ ':'🛒 ')+FURN[f][0]).join(' · ')+'<br>Con sus muebles (en la Tienda → Muebles) cada cuidado le dura más.</p>');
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
  const G=gymScene('pot');$('#tap').onpointerdown=e=>{e.preventDefault();if(Date.now()>end)return;n++;G.tap=Math.min(1.2,G.tap+.38);$('#tap').textContent='💪 '+n;snd(300+n*8,.04)};const iv=setInterval(()=>{const l=Math.max(0,(end-Date.now())/1000);const gt=$('#gt');if(gt)gt.textContent=l.toFixed(1);if(l<=0){clearInterval(iv);G.res=n>=30?'¡BESTIA! 💪':n>=18?'¡Bien!':'¡Sigue así!';G.resT=performance.now();setTimeout(()=>finish(n/8),900)}},100)}
 if(k==='pun'){let hits=0,tries=0,pos=0,dir=1;el.innerHTML='<p style="font-weight:700;text-align:center">Detén la barra en la zona verde (3 intentos)</p><div style="position:relative;height:44px;background:#1a1226;border-radius:12px;margin:10px 0"><i style="position:absolute;left:42%;width:16%;top:0;bottom:0;background:var(--mint);opacity:.6;border-radius:8px"></i><i id="mk" style="position:absolute;top:-6px;bottom:-6px;width:8px;background:#fff;border-radius:4px"></i></div><button class="btn" id="stop" style="width:100%">¡Alto!</button><p class="soft" id="ph" style="text-align:center"></p>';
  const G=gymScene('pun');const iv=setInterval(()=>{pos+=dir*2.2;if(pos>100||pos<0)dir*=-1;const m=$('#mk');if(!m){clearInterval(iv);return}m.style.left='calc('+pos+'% - 4px)'},16);
  $('#stop').onclick=()=>{if(G.ball&&performance.now()-G.ball.t0<700)return;tries++;const ok=pos>42&&pos<58;G.ball={t0:performance.now(),ok,tx:ok?520:(pos<42?440+pos*.4:600),ty:ok?160:(pos<42?250:90+Math.random()*40)};G.res='';setTimeout(()=>{G.res=ok?'¡GOL! ⚽':'¡Fuera!';G.resC=ok?'#5fe0b5':'#ff5d5d';G.resT=performance.now()},650);if(ok){hits++;setTimeout(coin,650)}else setTimeout(()=>snd(200,.12,'sawtooth'),650);$('#ph').textContent='Aciertos: '+hits+' de '+tries;if(tries>=3){clearInterval(iv);setTimeout(()=>finish(1+hits*1.4),1300)}}}
 if(k==='ref'){let t0=0,state='wait';el.innerHTML='<button class="btn alt" id="rx" style="width:100%;min-height:110px;font-size:22px">Espera el verde… y atrapa la pelota</button>';const G=gymScene('ref');
  const go=setTimeout(()=>{state='go';t0=performance.now();const b=$('#rx');if(b){b.style.background='var(--mint)';b.style.color='#1c1328';b.textContent='¡YA!'}G.state='go';G.t0=performance.now()},1200+Math.random()*2200);
  $('#rx').onclick=()=>{if(state==='done')return;if(state==='wait'){state='done';clearTimeout(go);$('#rx').textContent='¡Muy pronto! 😅';G.res='¡Muy pronto!';G.resC='#ff5d5d';G.resT=performance.now();setTimeout(()=>finish(1),1100);return}state='done';const ms=performance.now()-t0;$('#rx').textContent=Math.round(ms)+' ms';G.state='caught';G.res=ms<300?'¡Atrapada! ⚡':ms<450?'¡Atrapada!':'Uff, por poco';G.resC=ms<450?'#5fe0b5':'#ffc94d';G.resT=performance.now();snd(900,.08,'square',.05);setTimeout(()=>finish(ms<300?5:ms<400?4:ms<500?3:2),1100)}}}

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
function openMore(){const R0=(()=>{try{return JSON.parse(localStorage.getItem('oc_recent')||'[]')}catch(e){return[]}})();
 const SEC=[['⭐ Hoy',[...(tutOn()?[['novato','🧭','Camino del novato']]:[]),['diario','🎁','Diario'],['misiones','📋','Mis misiones'],['mundos','🌀','Mundos del Vacío'],['temporada','🏆','Temporada '+SEAS().n],['news','📰','Novedades'+(newsUnseen()?' 🔴':'')],['eventos','📅','Próximos eventos'],['jefe','🌍','Jefe mundial'],...(isXmas()?[['navidad','🎄','Navidad']]:[])]],
  ['👤 Yo',[['me','👤','Mi perfil y logros'],['raza','🧬','Mi raza'],['mochila','🎒','Mochila'],['inv','👕','Mis cosas'],['house','🏠','Mi casa'],['pet',S.pet?'🐾':'🍼',S.pet?'Mi mascota':'Adoptar'],['family','👨‍👩‍👧','Familia'],['comp','🦋','Compañeros'],['vehiculos','🛵','Vehículos'],['emotes','😀','Emotes'],['pase','🎟️','Pase de temporada']]],
  ['🎮 Actividades',[['dungeon','⚔️','Mazmorras'],['bosque','⛏️','Bosque y Mina'],['taller','🔨','Taller'],['cocina','🍳','Cocina'],['huerto','🌱','Mi huerto'],['pesca','🎣','Pesca'],['carreras','🏁','Carreras'],['gym','💪','Gimnasio'],['retos','🎮','Juegos'],['stadium','⚽','Fútbol'],['bichos','🐛','Bichos'],['entrenadores','🥊','Batallas de bichos'],['trabajo','💼','Mi trabajo'],['empleo','📋','Vocaciones']]],
  ['🏙️ Ciudad',[['historias','💞','Historias y amor'],['online','🟢','Conectados'],['visit','🏘️','Visitar casas'],['guerra','⚔️','Guerra de barrios'],['rank','📊','Ranking'],['vote','🏛️','Votación del barrio'],['map','🗺️','Mapa'],['shop','🛍️','Tienda']]],
  ['💛 Apoya la ciudad',[['videos','📺','Mis videos'],['vip','👑','VIP'+(vipOn()?' ✓':'')],['apoyo','💛','Apoya al creador'],['anuncio','📢','Anúnciate en la ciudad'],['invitar','🤝','Invita a tus amigos']]],
  ['⚙️ Ayuda y ajustes',[['guia','📖','Guía'],['tuto','❓','Cómo jugar'],['pantalla','🧹','Pantalla'],['reporte','🐞','Reportar un problema'],['afk','💤','Mi modo AFK'],['privacidad','📜','Privacidad y términos'],['social','📱','Síguenos'+(!(PG().ck|0)?' 🔴':'')],...(NORANK.includes(uid)?[['creador','🎬','Panel del creador']]:[])]]];
 const ALL={};SEC.forEach(s=>s[1].forEach(x=>ALL[x[0]]=x));const rec=R0.filter(k=>ALL[k]).slice(0,4);
 const btn=x=>'<button class="item" data-k="'+x[0]+'" style="border:0;color:var(--ink);cursor:pointer;font:700 13px Poppins;min-height:78px;padding:8px 4px"><div style="font-size:27px">'+x[1]+'</div>'+x[2]+'</button>';
 open('<h2 style="margin-bottom:4px">Más cosas que hacer</h2><div id="more">'+(rec.length?'<div class="lbl">🕘 Usados hace poco</div><div class="items" style="grid-template-columns:repeat(4,1fr)">'+rec.map(k=>btn(ALL[k])).join('')+'</div>':'')+
  SEC.map(s=>'<div class="lbl" style="margin-top:10px">'+s[0]+'</div><div class="items" style="grid-template-columns:repeat(auto-fill,minmax(92px,1fr))">'+s[1].map(btn).join('')+'</div>').join('')+'</div>');
 $('#more').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;try{const r=[k].concat(R0.filter(x=>x!==k)).slice(0,8);localStorage.setItem('oc_recent',JSON.stringify(r))}catch(x){}go(k)}}



/* ======================= MAZMORRAS (PvE) ======================= */
// [nombre, precio, daño, recarga, alcance, color, tipo m=cuerpo a cuerpo / r=a distancia, especial]
const WEAP={escoba:['Palo de escoba',0,8,.45,62,'#c98b5a','m'],daga:['Daga',120,11,.30,56,'#cfd8e3','m'],bate:['Bate de béisbol',300,14,.50,72,'#d9a066','m','kb'],
 espada:['Espada de hierro',500,17,.45,78,'#dfe6ee','m'],nunchaku:['Nunchaku',900,12,.20,62,'#8a5a3c','m'],hacha:['Hacha de minero',1200,27,.70,82,'#a9b4c2','m'],
 lanza:['Lanza',2000,21,.50,112,'#e0c070','m'],guadana:['Guadaña',3200,30,.62,104,'#b8c2cc','m','wide'],fuego:['Espada de fuego',4500,35,.45,88,'#ff7b3a','m','burn'],
 katana:['Katana neón',9000,44,.30,88,'#ff4fd8','m'],martillo:['Martillo del Rey',15000,62,.85,96,'#ffc94d','m','stun'],
 honda:['Resortera',150,7,.50,380,'#c98b5a','r','piedra'],bumeran:['Bumerán',700,12,.75,330,'#ffb347','r','bumeran'],arco:['Arco',1000,15,.55,520,'#a8693f','r','flecha'],
 shuriken:['Shurikens',2400,9,.45,420,'#cfd8e3','r','shuriken'],ballesta:['Ballesta',3800,32,.95,600,'#6b4a3a','r','virote'],varita:['Varita mágica',6000,22,.50,480,'#b37bff','r','magia'],
 confeti:['Cañón de confeti',11000,40,1.1,460,'#ff4fd8','r','bomba'],trueno:['Bastón del trueno',18000,30,.55,560,'#7fe7ff','r','rayo']};
const WDESC={kb:'empuja lejos',wide:'golpe muy ancho',burn:'quema',stun:'aturde a todos alrededor',piedra:'tiro rápido',bumeran:'regresa y atraviesa',flecha:'flecha precisa',shuriken:'3 estrellas a la vez',virote:'atraviesa 3 enemigos',magia:'persigue al enemigo',bomba:'explota en área',rayo:'atraviesa a todos'};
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
const xpNeed=l=>Math.round(60*Math.pow(l,1.55)*(1+Math.max(0,l-10)*.06));
const dimS=x=>x<=40?x:40+(x-40)*.4;// después de 40 puntos, cada punto vale 40%
const pStats=()=>{const r=rp(),w=WEAP[r.weap]||WEAP.escoba,fu=dimS(r.fue|0),ve=dimS(r.vel|0),de=dimS(r.def|0),vi=dimS(r.vid|0),rb=(()=>{const a=raceB(),m=mealB();for(const k in m)a[k]=(a[k]||0)+m[k];return a})();return{hp:Math.round((100+vi*10+r.lvl*4)*(1+rb.hp)*(1+.25*jobPerk('bombero'))*(1+bBon('hp'))),dmg:w[2]*(1+fu*.04)*(1+.08*upLv(r.weap))*(1+rb.dmg)*(1+.15*jobPerk('policia'))*(1+bBon('dmg')),cd:w[3]*Math.max(.55,1-ve*.012)*(1-rb.cd),range:w[4],spd:190*(1+Math.min(40,ve)*.025)*(1+rb.spd),def:Math.min(.7,(ARMR[r.armr]||ARMR.ropa)[2]*.022*(1+.06*armUp(r.armr))+de*.009+rb.def),crit:Math.min(.5,.05+fu*.004+rb.crit)}};

/* ---------- hub ---------- */
// poder: resume arma, armadura, vida y puntos en un número; cada mazmorra pide un poder recomendado
function powOf(st){return Math.round(Math.sqrt((st.dmg/Math.max(.1,st.cd))*(1+st.crit)*st.hp/(1-Math.min(.7,st.def))))}
function myPow(){return powOf(pStats())}
function recPow(L,hard){L=Math.max(1,L);const k=dimS((L-1)*.75),dps=18*Math.pow(1.06,L);const st={dmg:dps*(1+k*.04)*.45,cd:Math.max(.55,1-k*.012)*.45,crit:Math.min(.5,.05+k*.004),hp:100+k*10+L*4,def:Math.min(.7,Math.min(26,L*.6)*.022+k*.009)};return Math.round(powOf(st)*(hard?1.6:1))}
function powTag(d){if(d.duel||d.gather)return'';const rq=recPow(d.lvl||1,!!d.hard),me=myPow(),ok=me>=rq*.85;return ' · <span style="color:'+(ok?'var(--mint)':'var(--coral)')+'">⚡ Poder '+rq.toLocaleString('es-MX')+(ok?'':' (te falta: mejora tu arma o armadura)')+'</span>'}
function openDungeons(tab){const r=rp(),st=pStats(),need=xpNeed(r.lvl);tab=typeof tab==='string'?tab:(openDungeons.t||'av');openDungeons.t=tab;
 const NORM=DUNG.map((d,i)=>[d,i]).filter(([d])=>!d.hard&&!d.waves&&!d.horror&&!d.gather&&!d.duel&&!d.world),HARD=DUNG.map((d,i)=>[d,i]).filter(([d])=>d.hard&&!d.world),SPEC=DUNG.map((d,i)=>[d,i]).filter(([d])=>(d.waves||d.horror)&&!d.dlc);
 const rec=NORM.filter(([d])=>d.lvl<=r.lvl).sort((a,b)=>a[0].lvl-b[0].lvl).find(([d])=>!bzHas(d.id))||NORM.filter(([d])=>d.lvl<=r.lvl).pop();
 const T=[['av','⚔️ Aventura'],['mu','🌀 Mundos'],['x','💀 Mazmorras II'],['es','👻 Especiales'],['ar','🎨 Arena']];
 const row=(d,i,extra,style)=>{const low=r.lvl<d.lvl;return '<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;'+(style||'')+(low&&!d.hard?'opacity:.6;':'')+'"><div><b>'+d.n+(bzHas(d.id)?' ✅':'')+'</b>'+(rec&&rec[1]===i?' <span class="tag" style="font-size:10px;background:var(--gold);color:#1c1328">⭐ RECOMENDADA</span>':'')+'<div class="soft" style="font-size:12px">'+extra+powTag(d)+'</div></div><button class="btn'+(low?' alt':'')+'" data-d="'+i+'" style="min-height:44px;padding:4px 16px">'+(low?'⚠️ Nv '+d.lvl:'Entrar')+'</button></div>'};
 let h='';
 h='<p style="margin:2px 0 6px;font-weight:800">⚡ Tu poder: '+myPow().toLocaleString('es-MX')+' <span class="soft" style="font-weight:400;font-size:12px">(sube con mejor arma, armadura, nivel y puntos)</span></p>'+(tab==='x'||tab==='mu'?'<p class="soft" style="font-size:12px;margin:0 0 6px">🎟️ Entradas difíciles hoy (Mazmorras II y Pesadilla): <b>'+hardLeft()+' / '+hardMax()+'</b>'+(vipOn()?' 👑':'')+'</p>':'');
 if(tab==='av')h+='<p class="soft" style="font-size:13px;margin:4px 0">Empieza por la ⭐ recomendada. Vence a los 8 jefes para abrir las Mazmorras II.</p>'+NORM.map(([d,i])=>row(d,i,'Nivel '+d.lvl+'+ · Jefe: '+EN[d.boss].n,rec&&rec[1]===i?'border:2px solid var(--gold);border-radius:12px;padding:8px;':'')).join('');
 if(tab==='x'){const ok=hardUnlocked();h+=(ok?'<p class="soft" style="font-size:13px;margin:4px 0">Versiones corruptas: jefes mucho más fuertes, más XP y materiales del Vacío. Lleva pociones.</p>'+HARD.map(([d,i])=>row(d,i,'Nivel '+d.lvl+'+ · jefe corrupto')).join(''):
   '<div class="rk" style="text-align:center"><div style="font-size:40px">🔒</div><p>Vence a los jefes de las 8 mazmorras normales para entrar.</p><p style="font-size:20px;font-weight:800">'+BASE8.filter(bzHas).length+' / 8 jefes</p><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">'+BASE8.map(id=>{const D=DUNG.find(x=>x.id===id);return '<span class="tag" style="background:'+(bzHas(id)?'#5fe0b5':'rgba(255,255,255,.12)')+';color:'+(bzHas(id)?'#1c1328':'var(--ink)')+'">'+(bzHas(id)?'✅ ':'')+(D?D.n:id)+'</span>'}).join('')+'</div></div><div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;border:2px solid var(--gold);border-radius:12px;padding:8px"><div><b>🗝️ Llave del Vacío</b><div class="soft" style="font-size:12px">Entra ya sin vencer a los 8 jefes</div></div><button class="btn" data-key="1" style="min-height:44px;padding:4px 14px;background:linear-gradient(90deg,#ff4fd8,#8a5cff)">US$2.49</button></div>')}
 if(tab==='es')h+=nocheCard()+SPEC.map(([d,i])=>row(d,i,d.waves?'🧟 Oleadas en equipo, jefe cada 5 · récord: '+(ST().zi||0):'🔦 Terror con linterna · Jefe: El Acechador')).join('')+'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;border:2px solid var(--gold);border-radius:12px;padding:8px"><div><b>🗼 Torre infinita</b><div class="soft" style="font-size:12px">Pisos cada vez más difíciles · premio cada 10 pisos · récord: piso '+(ST().tw||0)+'</div></div><button class="btn" data-d="t" style="min-height:44px;padding:4px 16px">Subir</button></div>';
 if(tab==='mu')h+='<p class="soft" style="font-size:13px;margin:4px 0">El Vacío se tragó 5 mundos. Entra por el Portal del Vacío (en la plaza o aquí) y libéralos.</p>'+WORLDS.map(w=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center"><span style="font-size:24px">'+w.ic+'</span><span><b>'+w.n+(wdDone(w.id)?' ✅':'')+'</b><div class="soft" style="font-size:12px">Nivel '+w.lvl+'+ · '+wdSt(w.id)+'/4</div></span><span>'+(wdOpen(w)||wdDone(w.id)?'🔓':'🔒')+'</span></div>').join('')+'<button class="btn" data-wo="1" style="width:100%;margin-top:6px">🌀 Abrir el Portal del Vacío</button>';
 if(tab==='ar')h+='<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;border:2px solid #ff4fd8;border-radius:12px;padding:8px"><div><b>🎨 Arena de pintura</b><div class="soft" style="font-size:12px">Shooter en vivo de 2 a 4 jugadores, o practica con bots · victorias: '+(ST().pa||0)+'</div></div><button class="btn" data-d="pb" style="min-height:44px;padding:4px 16px;background:#ff4fd8">Jugar</button></div><p class="soft" style="font-size:12px">Para duelos 1 contra 1, toca a otro jugador en la ciudad y elige ⚔️ Duelo.</p>';
 open('<span class="tag">⚔️ MAZMORRAS</span><div style="display:flex;align-items:center;gap:8px;margin-top:8px"><b style="font-size:18px">Nivel '+r.lvl+'</b><div class="track" style="flex:1;margin:0"><i style="width:'+Math.min(100,r.xp/need*100)+'%;background:var(--gold)"></i></div></div><p class="soft" style="margin:4px 0;font-size:13px">❤️ '+Math.round(st.hp)+' · ⚔️ '+Math.round(st.dmg)+' · 🛡️ '+Math.round(st.def*100)+'% · Poderes: '+((rp().eq||[]).filter(hasPow).map(k=>POW[k].ic).join(' ')||'ninguno')+'</p>'+
  '<div class="row" style="gap:6px"><button class="btn'+(r.sp?'':' alt')+'" id="d-sk" style="flex:1;min-height:40px;font-size:13px">'+(r.sp?'⭐ '+r.sp+' puntos':'📈 Habilidades')+'</button><button class="btn alt" id="d-arm" style="flex:1;min-height:40px;font-size:13px">🗡️ Armería</button><button class="btn alt" id="d-sell" style="flex:1;min-height:40px;font-size:13px">💰 Vender</button></div>'+
  '<div class="row" id="d-tab" style="flex-wrap:wrap;margin-top:6px">'+T.map(([k,n])=>'<button class="opt'+(k===tab?' sel':'')+'" data-t="'+k+'">'+n+'</button>').join('')+'</div><div class="rk" id="dlist">'+h+'</div>');
 $('#d-tab').onclick=e=>{const b=e.target.closest('[data-t]');if(b)openDungeons(b.dataset.t)};$('#d-arm').onclick=openArmory;$('#d-sell').onclick=openSell;$('#d-sk').onclick=openSkills;
 $('#dlist').onclick=e=>{if(e.target.closest('[data-wo]')){openWorlds();return}const k=e.target.closest('[data-key]');if(k){buyPack('llave_vacio',k);return}const b=e.target.closest('[data-d]');if(!b)return;if(b.dataset.d==='pb'){openPaint();return}startRun(b.dataset.d==='t'?TOWER:DUNG[+b.dataset.d])}}
function openSkills(){const r=rp();const SK=[['fue','💪 Fuerza','más daño y críticos'],['vel','💨 Velocidad','te mueves y atacas más rápido'],['def','🛡️ Defensa','recibes menos daño'],['vid','❤️ Vida','más corazones'],['sue','🍀 Suerte','más botín y monedas'],['rec','🪓 Recolección','más materiales al talar y minar']];
 open('<span class="tag">📈 HABILIDADES</span><h2 style="margin-top:8px">'+(r.sp?'Tienes '+r.sp+' puntos':'Habilidades')+'</h2><p class="soft" style="font-size:13px">Ganas 3 puntos por nivel. Después de 40 puntos en una habilidad, cada punto rinde menos.</p><div class="rk" id="dsk">'+SK.map(s=>'<div class="rrow" style="grid-template-columns:120px minmax(0,1fr) auto;align-items:center"><span><b>'+s[1]+'</b> '+(r[s[0]]|0)+'</span><span class="soft" style="font-size:12px">'+s[2]+'</span>'+(r.sp?'<button class="btn" data-s="'+s[0]+'" style="min-height:40px;padding:2px 14px">+</button>':'<span></span>')+'</div>').join('')+'</div><button class="btn alt" id="sk-b" style="width:100%">◂ Volver a Mazmorras</button>');
 $('#sk-b').onclick=()=>openDungeons();$('#dsk').onclick=e=>{const b=e.target.closest('[data-s]');if(!b||!r.sp)return;if((r[b.dataset.s]|0)>=50){toast('Máximo 50');return}r[b.dataset.s]=(r[b.dataset.s]|0)+1;r.sp--;snd(800);scheduleSave();openSkills()}}
function drawWIcon(g,k,x,y,sc){const w=WEAP[k];k=WALIAS[k]||k;g.save();g.translate(x,y);g.scale(sc,sc);g.rotate(-.7);g.fillStyle=w[5];if(GUNS[k]){drawGun(g,k);g.restore();return}
 if(w[6]==='m'){g.fillStyle='#5a3a2a';g.fillRect(-4,10,8,18);g.fillStyle=w[5];if(k==='martillo'||k==='hacha'){g.fillRect(-3,-22,6,34);g.fillRect(-14,-30,28,14)}else if(k==='nunchaku'){g.fillRect(-12,-20,7,22);g.fillRect(5,-8,7,22)}else if(k==='guadana'){g.fillRect(-2,-26,5,40);g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(26,-28,24,-6);g.quadraticCurveTo(18,-20,0,-18);g.fill()}else{g.beginPath();g.roundRect(-4,-30,8,40,3);g.fill()}}
 else{if(k==='arco'){g.strokeStyle=w[5];g.lineWidth=4;g.beginPath();g.arc(0,0,22,-1.2,1.2);g.stroke();g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.moveTo(Math.cos(-1.2)*22,Math.sin(-1.2)*22);g.lineTo(Math.cos(1.2)*22,Math.sin(1.2)*22);g.stroke()}
  else if(k==='shuriken'){g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?6:20;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill()}
  else if(k==='bumeran'){g.beginPath();g.moveTo(-20,6);g.quadraticCurveTo(0,-26,20,6);g.quadraticCurveTo(0,-12,-20,6);g.fill()}
  else if(k==='ballesta'||k==='honda'){g.fillRect(-3,-6,6,30);g.strokeStyle=w[5];g.lineWidth=4;g.beginPath();g.arc(0,-4,16,Math.PI+.4,-.4);g.stroke()}
  else{g.fillRect(-3,-18,6,44);g.fillStyle=k==='confeti'?'#ffc94d':'#fff';g.beginPath();g.arc(0,-22,8,0,7);g.fill()}}
 g.restore()}
function weaponCards(el,back){const r=rp();
 const card=(k,v,kind)=>{const own=(kind==='w'?r.weaps:r.armrs).includes(k),eq=(kind==='w'?r.weap:r.armr)===k;
  return '<div class="item">'+(kind==='w'?'<canvas width="120" height="120" data-w="'+k+'" style="width:60px;height:60px"></canvas>':'<div style="height:60px;display:flex;align-items:center;justify-content:center"><div style="width:44px;height:44px;border-radius:12px;background:'+v[3]+'"></div></div>')
   +'<b>'+v[0]+'</b><span class="soft" style="font-size:12px;display:block">'+(kind==='w'?'Daño '+v[2]+(v[7]&&WDESC[v[7]]?' · '+WDESC[v[7]]:'')+(v[9]?' · '+EFD[v[9]]:''):'Defensa +'+v[2]*2+'%')+'</span><button class="btn'+(own?' alt':'')+'" data-k="'+k+'" data-t="'+kind+'">'+(eq?'Equipado':own?'Equipar':v[1].toLocaleString('es-MX')+' monedas')+'</button></div>'};
 const W=Object.entries(WEAP).filter(x=>!WPREM[x[0]]);
 el.innerHTML='<div class="lbl">🗡️ Cuerpo a cuerpo</div><div class="items">'+W.filter(x=>x[1][6]==='m').map(([k,v])=>card(k,v,'w')).join('')+'</div><div class="lbl">🔫 Pistolas · NUEVO (arrastra ATACAR para apuntar tú)</div><div class="items">'+W.filter(x=>GUNS[x[0]]).map(([k,v])=>card(k,v,'w')).join('')+'</div><div class="lbl">🏹 A distancia (apuntan solas al enemigo más cercano)</div><div class="items">'+W.filter(x=>x[1][6]==='r'&&!GUNS[x[0]]).map(([k,v])=>card(k,v,'w')).join('')+'</div><div class="lbl">🛡️ Armaduras</div><div class="items">'+Object.entries(ARMR).map(([k,v])=>card(k,v,'a')).join('')+'</div>';
 el.querySelectorAll('canvas[data-w]').forEach(c=>drawWIcon(c.getContext('2d'),c.dataset.w,60,64,1.9));
 el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,w=b.dataset.t==='w',v=(w?WEAP:ARMR)[k],list=w?'weaps':'armrs';
  if(!r[list].includes(k)){buy(v[1],()=>{const q=rp();q[list]=q[list].concat([k]);if(w)q.weap=k;else q.armr=k},'¡Compraste '+v[0]+'!').then(ok=>{if(ok)back()});return}
  if(w)r.weap=k;else r.armr=k;hud();scheduleSave();back()})}
function openArmory(){open('<span class="tag">ARMERÍA</span><h2 style="margin-top:8px">Armas y armaduras</h2><p class="soft">Tienes <b>'+S.coins.toLocaleString('es-MX')+'</b> monedas.</p>'+capLine()+'<div id="wc"></div><button class="btn alt" id="ar-back" style="width:100%">Ir a las mazmorras</button>');
 weaponCards($('#wc'),openArmory);wCards2($('#wc'),openArmory);const pw=document.createElement('div');pw.innerHTML='<div class="lbl">⚡ Poderes</div><div id="pwc"></div>';$('#wc').prepend(pw);powCards($('#pwc'),openArmory);$('#ar-back').onclick=openDungeons}
function openSell(){const L=S.loot||{},ks=Object.keys(L).filter(k=>L[k]>0&&LOOT[k]);const tot=ks.reduce((s,k)=>s+L[k]*LOOT[k][1],0),F=earnLeft()?1:.2,pr=v=>Math.round(v*F).toLocaleString('es-MX');
 open('<span class="tag">COMPRADOR DE BOTÍN</span><h2 style="margin-top:8px">Vender botín</h2>'+capLine()+'<div class="rk" id="sl"></div><button class="btn" id="s-all" style="width:100%"'+(tot?'':' disabled')+'>Vender todo por '+pr(tot)+' monedas'+(F<1?' (al 20%)':'')+'</button><button class="btn alt" id="s-back" style="width:100%;margin-top:10px">Volver</button>');
 $('#sl').innerHTML=ks.length?ks.map(k=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto auto"><span>'+LOOT[k][0]+' ×'+L[k]+'</span><span class="soft">'+pr(L[k]*LOOT[k][1])+' 🪙</span><button class="btn alt" data-k="'+k+'" style="min-height:40px;padding:2px 12px">Vender</button></div>').join(''):'<p class="soft">No tienes botín. ¡Entra a una mazmorra!</p>';
 const sell=list=>{const left=sellCap();if(!left){capToast();return}if(list.reduce((a,k)=>a+S.loot[k]*LOOT[k][1],0)>left&&list.length===1){const k=list[0],n=Math.floor(left/LOOT[k][1]);if(!n){capToast();return}S.loot[k]-=n;const g=earn(n*LOOT[k][1],1);S.loot=Object.assign({},S.loot);hud();coin();toast('+'+g+' monedas · vendiste '+n+(sellCap()?'. Vende lo demás en un momento':'. Lo demás, mañana'));scheduleSave();openSell();return}let g=0;list.forEach(k=>{g+=S.loot[k]*LOOT[k][1];delete S.loot[k]});g=earn(g,1);S.loot=Object.assign({},S.loot);hud();coin();toast('+'+g.toLocaleString('es-MX')+' monedas');scheduleSave();openSell()};
 $('#sl').onclick=e=>{const b=e.target.closest('[data-k]');if(b)sell([b.dataset.k])};
 $('#s-all').onclick=()=>{const left=sellCap();let acc=0,list=[];for(const k of ks){if(acc+S.loot[k]*LOOT[k][1]>left)break;acc+=S.loot[k]*LOOT[k][1];list.push(k)}if(!list.length){sell([ks[0]]);return}sell(list);if(list.length<ks.length)setTimeout(()=>toast(sellCap()?'Vende el resto en un momento':'Lo demás véndelo mañana'),900)};
 $('#s-back').onclick=openDungeons}

/* ---------- partida ---------- */
let DG=null;
// contenido difícil (Mazmorras II y Pesadilla): 3 entradas gratis al día; después, 1 gema por entrada
const HARDMAX=3;let hardOK=null;
const isHardD=D=>!!D&&!D.tower&&!D.duel&&!D.waves&&(!!D.hard||String(D.id||'').startsWith('x_'));
const hardMax=()=>HARDMAX+(vipOn()?1:0);
function hardLeft(){const e=((PG().x2||{}).e)||[0,0];return e[0]===DAYN()?Math.max(0,hardMax()-e[1]):hardMax()}
function hardUse(){const g=PG(),d=DAYN(),e=((g.x2||{}).e)||[0,0];g.x2=Object.assign({},g.x2||{},{e:[d,(e[0]===d?e[1]:0)+1]});scheduleSave()}
function hardGate(D){if(!isHardD(D)||hardOK===D){hardOK=null;return false}
 if(hardLeft()>0){hardUse();setTimeout(()=>toast('🎟️ Te quedan '+hardLeft()+' de '+hardMax()+' entradas difíciles hoy'),1200);return false}
 const gm=(S.loot||{}).gema|0;open('<span class="tag">🎟️ ENTRADAS DE HOY</span><h2 style="margin-top:8px">Ya usaste tus '+HARDMAX+' entradas</h2><p>Las Mazmorras II y el modo Pesadilla tienen '+HARDMAX+' entradas gratis al día. Se reinician mañana a las '+usT(resetAt())+' (hora de EE. UU.).</p><p class="soft">Puedes entrar otra vez usando <b>1 💎 Gema</b> (tienes '+gm+'). Las gemas salen de los enemigos élite, del Jefe Mundial y de la tienda del día.</p><button class="btn" id="hg-g" style="width:100%"'+(gm?'':' disabled')+'>Entrar con 1 💎 Gema</button><button class="btn alt" id="hg-n" style="width:100%;margin-top:8px">Volver</button>');
 $('#hg-g').onclick=()=>{if(((S.loot||{}).gema|0)<1)return;const L=Object.assign({},S.loot);L.gema--;if(!L.gema)delete L.gema;S.loot=L;scheduleSave();hardOK=D;close();startRun(D)};$('#hg-n').onclick=()=>{close();openDungeons()};return true}
function startRun(D){if(hardGate(D))return;try{swirlFx(D)}catch(e){}ACT.cur=null;ACT.down=false;{const ae=$('#act');if(ae){ae.style.display='none';ae.dataset.l=''}}close();liveStop(true);onPublish();const st=pStats();if(D&&!D.duel)try{houseBuffApply(st)}catch(e){}if(D&&D.duel){const dps=st.dmg/Math.max(.1,st.cd),CAP=150;if(dps>CAP)st.dmg*=CAP/dps;st.def=Math.min(st.def,.45);st.hp=Math.min(st.hp,900)}
 const ov=document.createElement('div');ov.id='dg';ov.style.cssText='position:absolute;inset:0;z-index:25;background:#0b0810;touch-action:none;user-select:none;-webkit-user-select:none';
 ov.innerHTML='<canvas id="dgc" style="position:absolute;inset:0;width:100%;height:100%"></canvas>'
  +'<div style="position:absolute;top:10px;left:10px;right:10px;display:flex;gap:8px;align-items:center;pointer-events:none"><div style="flex:1;height:16px;background:#2a1d3b;border-radius:8px;overflow:hidden"><i id="dg-hp" style="display:block;height:100%;width:100%;background:#ff5d5d"></i></div><span class="pill" id="dg-info" style="pointer-events:auto">Sala 1</span><button class="pill" id="dg-exit" style="border:0;color:var(--ink);font:700 13px Poppins;pointer-events:auto;cursor:pointer">Salir</button></div>'
  +'<button id="dg-atk" style="position:absolute;right:22px;bottom:34px;width:96px;height:96px;border-radius:50%;border:0;background:rgba(255,93,93,.9);color:#fff;font:800 15px Poppins;box-shadow:0 6px 0 #b83a3a">ATACAR</button>'
  +'<button id="dg-dash" style="position:absolute;right:130px;bottom:30px;width:66px;height:66px;border-radius:50%;border:0;background:rgba(95,224,181,.9);color:#1c1328;font:800 12px Poppins">ESQUIVAR</button>'
  +'<div id="dg-msg" style="position:absolute;left:0;right:0;top:38%;text-align:center;font:800 34px Poppins;color:#fff;text-shadow:0 4px 12px #000;pointer-events:none"></div>';
 $('#app').append(ov);
 const cv3=$('#dgc'),g=cv3.getContext('2d');const AW=560,AH=860;
 DG={pshots:[],skcd:{},met:[],zap:[],drag:null,pud:[],emet:[],bossK:0,D,g,cv:cv3,ov,AW,AH,room:0,rooms:D.tower||D.waves?9999:6,p:{x:AW/2,y:AH-140,hp:st.hp,max:st.hp,dir:0,cd:0,dash:0,dcd:0,inv:0,swing:0,face:-Math.PI/2},st,en:[],shots:[],drops:[],fx:[],nums:[],
  loot:{},coins:0,xp:0,kills:0,joy:null,atk:false,keys:{},t:0,last:performance.now(),state:'play',msgT:0,shake:0,doorOpen:false};
 const fit=()=>{const r=cv3.getBoundingClientRect(),d=Math.min(LITE()?1:1.5,devicePixelRatio||1);cv3.width=r.width*d;cv3.height=r.height*d;DG.sc=Math.min(cv3.width/AW,cv3.height/(AH+40));DG.ox=(cv3.width-AW*DG.sc)/2;DG.oy=(cv3.height-AH*DG.sc)/2+10*d};
 fit();DG.ro=new ResizeObserver(fit);DG.ro.observe(cv3);
 // controles
 const toW=(cx,cy)=>{const r=cv3.getBoundingClientRect(),d=cv3.width/r.width;return[((cx-r.left)*d-DG.ox)/DG.sc,((cy-r.top)*d-DG.oy)/DG.sc]};
 cv3.addEventListener('pointerdown',e=>{if(DG.joy)return;DG.joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};cv3.setPointerCapture(e.pointerId)});
 cv3.addEventListener('pointermove',e=>{const j=DG.joy;if(!j||j.id!==e.pointerId)return;let dx=e.clientX-j.x,dy=e.clientY-j.y;const m=Math.hypot(dx,dy),mx=60;if(m>mx){dx=dx/m*mx;dy=dy/m*mx}j.dx=dx/mx;j.dy=dy/mx});
 const up=e=>{if(DG.joy&&DG.joy.id===e.pointerId)DG.joy=null};cv3.addEventListener('pointerup',up);cv3.addEventListener('pointercancel',up);
 const atk=$('#dg-atk');aimSetup(atk);
 $('#dg-dash').addEventListener('pointerdown',e=>{e.preventDefault();dash()});powButtons(ov);setTimeout(()=>potButtons(ov),0);mealStart(DG);setMusic('dungeon');
 $('#dg-exit').onclick=()=>{if(DG.state!=='play')return;if(DG.en.length&&!DG.doorOpen){toast('Termina la sala para salir con el botín, o pierde la mitad');DG.exitConfirm=(DG.exitConfirm||0)+1;if(DG.exitConfirm<2)return;endRun('flee')}else endRun('exit')};
 DG.kd=e=>{const k=e.key.toLowerCase();DG.keys[k]=1;if(k==='1'||k==='2'||k==='3')castPow(+k-1);if(k===' '||k==='j')DG.atk=true;if(k==='shift'||k==='k')dash()};DG.ku=e=>{const k=e.key.toLowerCase();DG.keys[k]=0;if(k===' '||k==='j')DG.atk=false};
 addEventListener('keydown',DG.kd);addEventListener('keyup',DG.ku);
 spawnRoom();requestAnimationFrame(dgLoop)}
function dash(){const p=DG&&DG.p;if(!p||p.dcd>0||DG.state!=='play')return;p.dash=.18;p.dcd=1.1;p.inv=Math.max(p.inv,.3);snd(500,.08,'triangle')}
function spawnRoom(){const d=DG,D=d.D;if(D.duel){$('#dg-info').textContent='⚔️ Duelo';return}d.doorOpen=false;d.exitConfirm=0;d.shots=[];d.pud=[];d.emet=[];
 if(D.waves){waveSpawn();return}
 if(D.tower){d.floor=d.room+1;const fl=d.floor,boss=fl%5===0,sc=1+fl*.18;
  if(boss){const BL=['reina','golem','lic','hidra','magmor','liche','yetirey','devorador'],bk=BL[Math.min(BL.length-1,fl/5-1)];addEnemy(bk,d.AW/2,220,1+Math.max(0,fl-5)*.05);msg('🗼 Piso '+fl+' · ¡JEFE: '+EN[bk].n+'!');setMusic('boss')}
  else{const n=Math.min(14,3+Math.floor(fl/2));for(let i=0;i<n;i++)addEnemy(pick(D.en),70+Math.random()*(d.AW-140),110+Math.random()*(d.AH*.45),sc,1);msg('🗼 Piso '+fl);setMusic('dungeon')}
  $('#dg-info').textContent='Piso '+fl;return}
 const boss=d.room===d.rooms-1;
 const scale=(1+d.room*.15)*(D.hard||1);
 if(boss){addEnemy(D.boss,d.AW/2,220,1);if(D.hard)setTimeout(()=>{if(DG===d)msg('💀 ¡Cuidado! Jefe corrupto')},1900);msg('¡JEFE: '+EN[D.boss].n+'!');setMusic('boss')}
 else{const n=3+d.room*2;for(let i=0;i<n;i++){const k=D.en[i%D.en.length];addEnemy(k,70+Math.random()*(d.AW-140),110+Math.random()*(d.AH*.45),scale,1)}msg('Sala '+(d.room+1)+' de '+d.rooms)}
 $('#dg-info').textContent=boss?'Jefe':'Sala '+(d.room+1)+'/'+d.rooms}
function addEnemy(k,x,y,sc,canElite){const e=EN[k],el=canElite&&!e.boss&&elitePick(sc-1);const m=el?2.6:1;DG.en.push({id:++ENID,k,x,y,hp:e.hp*sc*m,max:e.hp*sc*m,dmg:e.dmg*(sc>1?1+(sc-1)*.6:1)*(el?1.4:1),spd:e.spd,r:e.r*(el?1.15:1),vx:0,vy:0,cd:1+Math.random(),hit:0,t:Math.random()*9,kb:0,elite:el})}
function msg(t){DG.msgT=1.8;const m=$('#dg-msg');if(m)m.textContent=t}
function dmgNum(x,y,v,col){const d=DG;if(!d)return;const hit=typeof v==='number'&&(col==='#fff'||col==='#ffc94d');if(hit){const cr=col==='#ffc94d';d.hs=Math.max(d.hs||0,cr?.07:.03);if(cr){d.shake=Math.max(d.shake,7);d.flash=Math.max(d.flash||0,.18)}}d.nums.push({x:x+(Math.random()-.5)*18,y,v:typeof v==='number'?Math.round(v):v,t:0,col,vx:(Math.random()-.5)*60,cr:col==='#ffc94d'})}
function hurtPlayer(v){const p=DG.p;if(p.inv>0||DG.state!=='play')return;v=v*(1-DG.st.def);p.hp-=v;p.inv=.6;DG.shake=10;dmgNum(p.x,p.y-60,v,'#ff5d5d');snd(140,.15,'sawtooth',.08);
 if(p.hp<=0){if(compRevive())return;p.hp=0;endRun('dead')}}
function killEnemy(e){const E=EN[e.k];DG.kills++;if(E.boss)DG.bossK++;if(E.split)for(let i=0;i<2;i++)addEnemy('minislime',e.x+(i?30:-30),e.y,1);DG.xp+=Math.round(E.xp*Math.min(2.5,1+DG.room*.1)*(e.elite?3:1)*(DG.D.tower?1.2:1)*(DG.D.hard?1.5:1));if(e.elite)DG.drops.push({x:e.x,y:e.y,k:'gema'});snd(260,.12,'square',.05);
 for(let i=0;i<(E.boss?36:14);i++){const a=Math.random()*6.28,sp=150+Math.random()*(E.boss?520:320);DG.fx.push({x:e.x,y:e.y-e.r*.3,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,t:0,col:i%3?E.col:'#ffffff'})}DG.fx.push({ring:1,x:e.x,y:e.y,t:0,col:E.boss?'#ffc94d':'rgba(255,255,255,.8)'});
 if(E.boss){DG.hs=.32;DG.shake=16;DG.flash=.5;snd(90,.5,'sawtooth',.08);setTimeout(()=>snd(660,.25),250)}
 const c=DG.D.coins;DG.drops.push({x:e.x,y:e.y,k:'coin',v:Math.round((c[0]+Math.random()*(c[1]-c[0]))*(E.boss?12:1)*(1+.4*jobPerk('ladron'))*(1+bBon('coin')))});
 E.drop.forEach(([k,p])=>{if(Math.random()<p*(DG.luck?1.5:1)*(1+.015*(rp().sue|0)))DG.drops.push({x:e.x+(Math.random()-.5)*40,y:e.y+(Math.random()-.5)*40,k})});hardDrops(e);{const gr=E.boss?.35:.03;if(Math.random()<gr)DG.drops.push({x:e.x+20,y:e.y,k:'golosina'});if(E.boss&&Math.random()<.08)DG.drops.push({x:e.x-20,y:e.y,k:'golosina_x'})}}
function swing(){const d=DG,p=d.p,st=d.st;if(d.pb){pbFire();return}if(p.cd>0)return;if(d.gt&&gatherSwing())return;p.cd=st.cd;p.swing=.18;
 let tgt=null,best=1e9;d.en.forEach(e=>{const dd=Math.hypot(e.x-p.x,e.y-p.y);if(dd<best){best=dd;tgt=e}});
 const w=WEAP[rp().weap]||WEAP.escoba;
 if(w[6]==='r'){if(d.aim!=null)p.face=d.aim;else if(tgt)p.face=Math.atan2(tgt.y-p.y,tgt.x-p.x);fire(w);return}
 if(d.aim!=null)p.face=d.aim;else if(tgt&&best<st.range+tgt.r+90)p.face=Math.atan2(tgt.y-p.y,tgt.x-p.x);
 if(w[7]==='stun'){snd(160,.2,'square',.07);d.shake=8;d.fx.push({ring:1,x:p.x,y:p.y-10,t:0,col:w[5]});d.en.forEach(e=>{const dx=e.x-p.x,dy=e.y-p.y,dist=Math.hypot(dx,dy)||1;if(dist>st.range+e.r+20)return;const crit=Math.random()<st.crit,v=st.dmg*(crit?2:1)*(.9+Math.random()*.2);e.hp-=v;e.hit=.12;e.stun=.8;e.kb=.1;e.vx=dx/dist*300;e.vy=dy/dist*300;dmgNum(e.x,e.y-e.r-10,v,crit?'#ffc94d':'#fff');elemHit(e,w,v)});return}
 const arc=w[7]==='wide'||w[7]==='wind'?1.9:1.15,kbv=w[7]==='kb'?820:w[7]==='wind'?1150:420;if(w[7]==='wind')for(let i=0;i<10;i++){const a=p.face+(Math.random()-.5)*2.4;d.fx.push({x:p.x,y:p.y-10,vx:Math.cos(a)*520,vy:Math.sin(a)*520,t:0,col:'#c8ffe4'})}
 snd(420,.06,'triangle',.05);
 d.en.forEach(e=>{const dx=e.x-p.x,dy=e.y-p.y,dist=Math.hypot(dx,dy);if(dist>st.range+e.r)return;let da=Math.atan2(dy,dx)-p.face;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>arc&&dist>e.r+10)return;
  const crit=Math.random()<st.crit,v=st.dmg*(crit?2:1)*(.9+Math.random()*.2);e.hp-=v;e.hit=.12;e.kb=.12;e.vx=dx/dist*kbv;e.vy=dy/dist*kbv;dmgNum(e.x,e.y-e.r-10,crit?v:v,crit?'#ffc94d':'#fff');
  DG.p.weapon=rp().weap;elemHit(e,w,v)})}
function fire(w){const d=DG,p=d.p,st=d.st,a=p.face,sp={piedra:620,bumeran:460,flecha:760,shuriken:560,virote:860,magia:420,bomba:430,rayo:1100,pint:700,laser:1300,esc:760,blast:900,plasma:1500}[w[7]]||600;
 const mk=ang=>d.pshots.push({x:p.x+Math.cos(ang)*20,y:p.y-14+Math.sin(ang)*20,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,k:w[7],col:w[5],dmg:st.dmg,left:st.range,pierce:w[7]==='plasma'?5:w[7]==='virote'?3:w[7]==='rayo'?99:w[7]==='bumeran'?99:1,hitL:[],t:0,back:0});
 if(w[7]==='shuriken'){[-.22,0,.22].forEach(o=>mk(a+o))}else if(w[7]==='esc'){[-.32,-.16,0,.16,.32].forEach(o=>mk(a+o))}else if(w[7]==='blast')mk(a+(Math.random()-.5)*.12);else mk(a);if(GUNK[w[7]]){gunFx(w);gunSnd(w[7]);return}
 snd(w[7]==='bomba'?140:w[7]==='magia'?900:640,.07,w[7]==='rayo'?'sawtooth':'triangle',.05)}
function shotHit(s,e){const crit=Math.random()<DG.st.crit,v=s.dmg*(crit?2:1)*(.9+Math.random()*.2);e.hp-=v;e.hit=.12;e.kb=.08;const dd=Math.hypot(s.vx,s.vy)||1;e.vx=s.vx/dd*260;e.vy=s.vy/dd*260;dmgNum(e.x,e.y-e.r-10,v,crit?'#ffc94d':'#fff');if(s.k==='pint')splatAdd(e.x,e.y+10,s.col);elemHit(e,WEAP[rp().weap],v)}
function shotsUpdate(dt){const d=DG,p=d.p;
 d.pshots.forEach(s=>{s.t+=dt;
  if(s.k==='magia'){let tg=null,b=1e9;d.en.forEach(e=>{const q=Math.hypot(e.x-s.x,e.y-s.y);if(q<b){b=q;tg=e}});if(tg){const a=Math.atan2(tg.y-s.y,tg.x-s.x),cur=Math.atan2(s.vy,s.vx);let da=Math.atan2(Math.sin(a-cur),Math.cos(a-cur));const na=cur+Math.max(-6*dt,Math.min(6*dt,da)),v=Math.hypot(s.vx,s.vy);s.vx=Math.cos(na)*v;s.vy=Math.sin(na)*v}}
  if(s.k==='bumeran'&&s.back){const a=Math.atan2(p.y-14-s.y,p.x-s.x),v=520;s.vx=Math.cos(a)*v;s.vy=Math.sin(a)*v;if(Math.hypot(p.x-s.x,p.y-14-s.y)<26)s.dead=1}
  s.x+=s.vx*dt;s.y+=s.vy*dt;s.left-=Math.hypot(s.vx,s.vy)*dt;
  if(s.left<=0){if(s.k==='bumeran'&&!s.back){s.back=1;s.hitL=[]}else if(s.k==='bomba'){boom(s)}else if(s.k!=='bumeran')s.dead=1}
  if(s.x<30||s.x>d.AW-30||s.y<46||s.y>d.AH-30){if(s.k==='bomba')boom(s);else if(s.k==='bumeran'){s.back=1;s.x=Math.max(31,Math.min(d.AW-31,s.x));s.y=Math.max(47,Math.min(d.AH-31,s.y))}else s.dead=1}
  if(s.dead)return;
  for(const e of d.en){if(s.hitL.includes(e))continue;if(Math.hypot(e.x-s.x,e.y-s.y)<e.r+10){if(s.k==='bomba'){boom(s);break}shotHit(s,e);s.hitL.push(e);if(--s.pierce<=0){s.dead=1;break}}}});
 d.pshots=d.pshots.filter(s=>!s.dead)}
function boom(s){if(s.dead)return;s.dead=1;const d=DG;d.shake=9;snd(120,.25,'square',.07);for(let i=0;i<24;i++)d.fx.push({x:s.x,y:s.y,vx:(Math.random()-.5)*600,vy:(Math.random()-.5)*600,t:0,col:['#ff4fd8','#ffc94d','#5fe0b5','#59a7ff'][i%4]});
 d.en.forEach(e=>{if(Math.hypot(e.x-s.x,e.y-s.y)<110+e.r)shotHit(s,e)})}
function dgLoop(now){const d=DG;if(!d)return;const dt=Math.min(.033,(now-d.last)/1000);d.last=now;d.t+=dt;
 if(d.state==='play'){if(d.hs>0)d.hs-=dt;else dgUpdate(dt)}dgDraw();requestAnimationFrame(dgLoop)}
function dgUpdate(dt){const d=DG,p=d.p,st=d.st;
 let mx=0,my=0;if(d.joy){mx=d.joy.dx;my=d.joy.dy}const K=d.keys;mx+=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0);my+=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0);
 const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}
 const sp=st.spd*(p.dash>0?3.2:1)*(p.slow>0?.55:1)*compSpd();if(m>.1&&p.swing<=0)p.face=Math.atan2(my,mx);
 p.x=Math.max(50,Math.min(d.AW-50,p.x+mx*sp*dt));p.y=Math.max(70,Math.min(d.AH-50,p.y+my*sp*dt));p.mov=m>.1;
 p.cd-=dt;p.dash-=dt;p.dcd-=dt;p.inv-=dt;p.swing-=dt;if(d.atk)swing();shotsUpdate(dt);powUpdate(dt);enemyFxUpdate(dt);compDgUpdate(dt);if(netTick(dt))return;if(xPre(dt))return;
 d.en.forEach(e=>{const E=EN[e.k];e.t+=dt;e.hit-=dt;if(e.burn>0){e.burn-=dt;e.hp-=12*dt;if(Math.random()<dt*6)d.fx.push({x:e.x,y:e.y-10,vx:(Math.random()-.5)*60,vy:-120,t:0,col:'#ff7b3a'})}
  if(e.stun>0)e.stun-=dt;if(e.frz>0)e.frz-=dt;
  if(e.kb>0){e.kb-=dt;e.x+=e.vx*dt;e.y+=e.vy*dt}else if(e.stun>0||e.frz>0){}
  else{const TG=e.tg||p;let dx=TG.x-e.x,dy=TG.y-e.y,dist=Math.hypot(dx,dy)||1;let vx=dx/dist,vy=dy/dist;
   if(E.erratic){vx+=Math.sin(e.t*4)*.8;vy+=Math.cos(e.t*3.3)*.8}
   if(E.ranged&&dist<260){vx=-vx*.6;vy=-vy*.6}
   if(E.boss&&e.charge>0){e.charge-=dt;vx*=3;vy*=3}
   e.x+=vx*E.spd*dt*(E.boss?1:1);e.y+=vy*E.spd*dt;
   e.cd-=dt;
   if(E.ranged&&e.cd<=0){e.cd=1.6+Math.random();d.shots.push({x:e.x,y:e.y,vx:dx/dist*300,vy:dy/dist*300,dmg:e.dmg,r:9,col:E.col})}
   if(E.boss&&e.cd<=0){e.cd=2.4;const n=e.k==='reina'?8:14;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+e.t;d.shots.push({x:e.x,y:e.y,vx:Math.cos(a)*240,vy:Math.sin(a)*240,dmg:e.dmg*.6,r:11,col:EN[e.k].col})}if(Math.random()<.5)e.charge=.6}
   enemySpecial(e,dt,dist,dx,dy);if(dist<e.r+26&&!E.boom){if(TG===p)hurtPlayer(e.dmg);else netHitGuest(e,e.dmg)}}
  if(E.shield){if(e.shOn&&e.lastHp!==undefined&&e.hp<e.lastHp&&e.hp>0)e.hp+=(e.lastHp-e.hp)*.65;e.lastHp=e.hp}
  e.x=Math.max(40,Math.min(d.AW-40,e.x));e.y=Math.max(60,Math.min(d.AH-40,e.y))});
 for(let i=0;i<d.en.length;i++)for(let j=i+1;j<d.en.length;j++){const a=d.en[i],b=d.en[j],dx=b.x-a.x,dy=b.y-a.y,dd=Math.hypot(dx,dy)||1,mn=a.r+b.r;if(dd<mn){const push=(mn-dd)/2;a.x-=dx/dd*push;a.y-=dy/dd*push;b.x+=dx/dd*push;b.y+=dy/dd*push}}
 d.en=d.en.filter(e=>{if(e.hp<=0){killEnemy(e);return false}return true});
 d.shots.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;if(Math.hypot(s.x-p.x,s.y-p.y)<s.r+20){hurtPlayer(s.dmg);s.dead=1}});
 d.shots=d.shots.filter(s=>!s.dead&&s.x>0&&s.x<d.AW&&s.y>0&&s.y<d.AH);
 d.drops.forEach(o=>{const dx=p.x-o.x,dy=p.y-o.y,dd=Math.hypot(dx,dy);if(dd<140){o.x+=dx/dd*420*dt;o.y+=dy/dd*420*dt}
  if(dd<28){o.got=1;if(o.k==='coin'){d.coins+=o.v;snd(1200,.04,'square',.03)}else{d.loot[o.k]=(d.loot[o.k]||0)+1;dmgNum(p.x,p.y-80,'+'+LOOT[o.k][0],'#5fe0b5');snd(900,.08)}}});
 d.drops=d.drops.filter(o=>!o.got);
 d.fx.forEach(f=>{f.t+=dt;if(!f.ring){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.92;f.vy*=.92}});d.fx=d.fx.filter(f=>f.t<.6);if(d.fx.length>FXMAX)d.fx.splice(0,d.fx.length-FXMAX);
 d.nums.forEach(n=>{n.t+=dt;n.y-=(n.t<.15?160:40)*dt;n.x+=(n.vx||0)*dt});d.nums=d.nums.filter(n=>n.t<.9);
 d.msgT-=dt;if(d.msgT<=0){const m=$('#dg-msg');if(m&&m.textContent)m.textContent=''}
 d.shake*=.85;
 if(!d.en.length&&!d.doorOpen){d.doorOpen=true;if(d.room===d.rooms-1){setTimeout(()=>{if(DG&&DG.state==='play')endRun('win')},1400);msg('¡Derrotaste al jefe!')}else msg('¡Sala limpia! Sube por la puerta ⬆️')}
 if(d.doorOpen&&d.room<d.rooms-1&&p.y<110&&Math.abs(p.x-d.AW/2)<70){if(d.D.tower){stMax('tw',d.floor);towerMile(d.floor)}d.room++;p.y=d.AH-110;p.hp=Math.min(p.max,p.hp+p.max*.15);spawnRoom()}
 xPost(dt);
 const hb=$('#dg-hp');if(hb)hb.style.width=(p.hp/p.max*100)+'%'}
function dgDraw(){const d=DG,g=d.g,D=d.D,p=d.p,t=d.t;
 g.setTransform(1,0,0,1,0,0);g.fillStyle=D.dark?'#0b0810':(D.wall||'#0b0810');g.fillRect(0,0,d.cv.width,d.cv.height);if(!D.dark){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,0,d.cv.width,d.cv.height)}
 const sx=d.shake?(Math.random()-.5)*d.shake:0,sy=d.shake?(Math.random()-.5)*d.shake:0;
 g.setTransform(d.sc,0,0,d.sc,d.ox+sx,d.oy+sy);
 for(let y=0;y<d.AH;y+=60)for(let x=0;x<d.AW;x+=60){g.fillStyle=D.floor[((x+y)/60)%2];g.fillRect(x,y,60,60)}
 if(!D.dark){g.fillStyle='rgba(255,245,230,.06)';g.fillRect(0,0,d.AW,d.AH)}g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<40;i++){const x=(i*137)%d.AW,y=(i*251)%d.AH;g.fillRect(x,y,14,6)}
 g.fillStyle=D.wall;g.fillRect(0,0,d.AW,46);g.fillRect(0,d.AH-30,d.AW,30);g.fillRect(0,0,30,d.AH);g.fillRect(d.AW-30,0,30,d.AH);
 // puerta
 g.fillStyle=d.doorOpen&&d.room<d.rooms-1?'#ffd77a':'#3a2b20';g.beginPath();g.roundRect(d.AW/2-60,0,120,52,[0,0,14,14]);g.fill();
 if(d.doorOpen&&d.room<d.rooms-1){g.fillStyle='rgba(255,215,120,'+(.3+.2*Math.sin(t*5))+')';g.beginPath();g.arc(d.AW/2,40,90,0,7);g.fill()}
 // antorchas
 [[60,90],[d.AW-60,90],[60,d.AH-80],[d.AW-60,d.AH-80]].forEach(([x,y],i)=>{const fl=.8+.2*Math.sin(t*12+i*2);const gr=g.createRadialGradient(x,y,4,x,y,180);gr.addColorStop(0,'rgba('+D.light+','+(.35*fl)+')');gr.addColorStop(1,'rgba('+D.light+',0)');g.fillStyle=gr;g.fillRect(x-180,y-180,360,360);
  g.fillStyle='#ffb347';g.beginPath();g.ellipse(x,y-8,7,12*fl,0,0,7);g.fill()});
 // botín
 splatDraw(g);d.drops.forEach(o=>{const b=Math.sin(t*6+o.x)*3;if(o.k==='coin'){g.fillStyle='#ffc94d';g.beginPath();g.arc(o.x,o.y+b,10,0,7);g.fill()}else{const val=(LOOT[o.k]||[0,0])[1],rc=val>=150?'255,201,77':val>=60?'179,123,255':val>=25?'89,167,255':'95,224,181',hop=o.t0===undefined?(o.t0=t):0,age=t-o.t0,jy=age<.5?-Math.sin(age/.5*Math.PI)*28:0;
  if(val>=25){g.save();g.globalAlpha=.35+.2*Math.sin(t*5+o.x);g.fillStyle='rgba('+rc+',.5)';g.beginPath();g.moveTo(o.x-6,o.y+b+jy);g.lineTo(o.x-2,o.y-70+b+jy);g.lineTo(o.x+2,o.y-70+b+jy);g.lineTo(o.x+6,o.y+b+jy);g.fill();g.restore()}
  g.fillStyle='rgb('+rc+')';g.beginPath();g.roundRect(o.x-9,o.y-9+b+jy,18,18,5);g.fill();g.fillStyle='rgba('+rc+',.28)';g.beginPath();g.arc(o.x,o.y+b+jy,val>=60?26:20,0,7);g.fill();if(val>=60){g.fillStyle='#fff';g.globalAlpha=.6+.4*Math.sin(t*8+o.y);g.fillText('✦',o.x+12,o.y-12+b+jy);g.globalAlpha=1}}});
 // enemigos
 d.en.forEach(e=>{if(e.pl){const n=DG.net;drawOther(g,Object.assign({},n&&n.o||{},{x:e.x,y:e.y,n:n&&n.oName||'Rival'}),t);return}const E=EN[e.k],bob=Math.sin(e.t*8)*3,HP=e.shp!==undefined?e.shp:e.hp;if(!/^capitan/.test(e.k)){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(e.x,e.y+e.r*.8,e.r,e.r*.35,0,0,7);g.fill()}
  const drawn=monDraw(g,e,E,t,bob);if(E&&E.boss)DG.saysQ=(DG.saysQ||[]).concat([e]);if(!drawn){g.fillStyle=e.hit>0?'#ffffff':E.col;g.globalAlpha=e.k==='fantasma'?.75:1;g.beginPath();g.ellipse(e.x,e.y+bob,e.r,e.r*(E.erratic?.8:1),0,0,7);g.fill()}g.globalAlpha=1;
  if(!drawn&&e.k==='murcielago'){g.beginPath();g.ellipse(e.x-e.r*1.2,e.y-4+bob+Math.sin(e.t*30)*6,e.r*.9,e.r*.35,0,0,7);g.ellipse(e.x+e.r*1.2,e.y-4+bob+Math.sin(e.t*30)*6,e.r*.9,e.r*.35,0,0,7);g.fill()}
  if(!drawn&&e.k==='lic'){g.fillStyle='#1b1422';g.fillRect(e.x-e.r*.6,e.y-e.r*.35+bob,e.r*1.2,e.r*.3);g.fillStyle='#c8283c';g.fillRect(e.x-5,e.y+e.r*.1+bob,10,e.r*.6)}
  if(!drawn&&e.k==='golem'||e.k==='caballero'){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(e.x-e.r*.7,e.y-e.r*.1+bob,e.r*1.4,6)}
  if(e.elite){g.strokeStyle='rgba(255,201,77,'+(.6+.4*Math.sin(t*6))+')';g.lineWidth=4;g.beginPath();g.arc(e.x,e.y+bob,e.r+7,0,7);g.stroke()}
  if(!drawn&&e.k==='mago'||e.k==='chaman'){g.fillStyle=e.k==='mago'?'#3a2b6a':'#c98b3a';g.beginPath();g.moveTo(e.x-e.r*.8,e.y-e.r*.5+bob);g.lineTo(e.x,e.y-e.r*1.9+bob);g.lineTo(e.x+e.r*.8,e.y-e.r*.5+bob);g.fill()}
  if(!drawn&&e.k==='bomba'){g.fillStyle='#ffc94d';g.beginPath();g.arc(e.x,e.y-e.r-6+bob,4+Math.random()*3,0,7);g.fill()}
  if(e.k==='escudo'&&e.shOn){g.strokeStyle='rgba(180,200,230,.9)';g.lineWidth=7;g.beginPath();g.arc(e.x,e.y+bob,e.r+6,-2.4,-.7);g.stroke()}
  if(!drawn&&e.k==='arana'){g.strokeStyle='#1b1422';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(e.x,e.y+bob);g.lineTo(e.x-e.r*1.5,e.y-10+i*8+Math.sin(e.t*20+i)*3);g.moveTo(e.x,e.y+bob);g.lineTo(e.x+e.r*1.5,e.y-10+i*8+Math.cos(e.t*20+i)*3);g.stroke()}}
  if(!drawn&&(e.k==='lava'||e.k==='magmor')){g.fillStyle='rgba(255,200,80,.5)';g.beginPath();g.arc(e.x,e.y+bob,e.r*.5,0,7);g.fill()}
  if(e.frz>0){g.fillStyle='rgba(159,224,255,.55)';g.beginPath();g.arc(e.x,e.y+bob,e.r+5,0,7);g.fill()}
  g.globalAlpha=1;if(!drawn){g.fillStyle=E.boss?'#ff3b3b':'#231a2a';const ey=e.y-e.r*.2+bob,ex=e.r*.35,er=Math.max(3,e.r*.13);g.beginPath();g.arc(e.x-ex,ey,er,0,7);g.arc(e.x+ex,ey,er,0,7);g.fill()}
  if(HP<e.max){const hy=drawn?e.y+bob-e.r*1.95-8:e.y-e.r-16;g.fillStyle='rgba(0,0,0,.5)';g.fillRect(e.x-e.r,hy,e.r*2,6);g.fillStyle=E.boss?'#ff5d5d':'#5fe0b5';g.fillRect(e.x-e.r,hy,e.r*2*Math.max(0,HP/e.max),6)}});
 if(DG.saysQ){DG.saysQ.forEach(e=>bossSay(g,e,t));DG.saysQ=null}
 powDraw(g);enemyFxDraw(g);compDgDraw(g);if(d.net&&d.net.mode==='coop'&&d.net.o)drawOther(g,d.net.sm&&d.net.sm.x!==undefined?Object.assign({},d.net.o,{x:d.net.sm.x,y:d.net.sm.y}):d.net.o,t);
 // jugador
 const blink=p.inv>0&&Math.floor(t*20)%2;if(!blink){const wk=d.pb?'ppintura':(d.gt&&d.tool)||rp().weap,w=WEAP[wk]||WEAP.escoba,sw=p.swing>0?(1-p.swing/.18):0;g.save();drawChar(g,p.x,p.y+24,1.9,Object.assign({},S.look,raceL(),{hold:WEAP[wk]?wk:'escoba',aim:p.face,sw}),t,p.mov,Math.cos(p.face)>=0?1:-1,'',0);g.restore();
  if(p.swing>0&&w[6]==='m'&&w[7]!=='stun'){g.strokeStyle='rgba(255,255,255,'+(p.swing/.18*.7)+')';g.lineWidth=10;g.beginPath();g.arc(p.x,p.y-10,d.st.range*.85,p.face-1.1,p.face+1.1);g.stroke()}
  if(rp().armr!=='ropa'){g.strokeStyle=ARMR[rp().armr][3];g.lineWidth=4;g.beginPath();g.arc(p.x,p.y-20,30,0,7);g.globalAlpha=.35;g.stroke();g.globalAlpha=1}}
 // disparos y efectos
 d.shots.forEach(s=>{g.fillStyle=s.col;g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(s.x,s.y,s.r*.4,0,7);g.fill()});
 d.pshots.forEach(s=>{g.save();g.translate(s.x,s.y);const a=Math.atan2(s.vy,s.vx);g.rotate(a);g.fillStyle=s.col;
  if(s.k==='flecha'||s.k==='virote'){g.fillRect(-18,-2,30,4);g.fillStyle='#fff';g.beginPath();g.moveTo(16,0);g.lineTo(6,-6);g.lineTo(6,6);g.fill()}
  else if(s.k==='shuriken'||s.k==='bumeran'){g.rotate(s.t*24);if(s.k==='bumeran'){g.beginPath();g.moveTo(-14,5);g.quadraticCurveTo(0,-18,14,5);g.quadraticCurveTo(0,-8,-14,5);g.fill()}else{g.beginPath();for(let i=0;i<8;i++){const b=i*Math.PI/4,r=i%2?4:13;g.lineTo(Math.cos(b)*r,Math.sin(b)*r)}g.fill()}}
  else if(s.k==='rayo'){g.strokeStyle='#bff4ff';g.lineWidth=4;g.beginPath();g.moveTo(-26,0);g.lineTo(-12,-6);g.lineTo(0,5);g.lineTo(14,-5);g.lineTo(24,0);g.stroke()}
  else if(GUNK[s.k])gunShotDraw(g,s);
  else{const r=s.k==='bomba'?12:s.k==='magia'?10:7;g.globalAlpha=.35;g.beginPath();g.arc(0,0,r*2,0,7);g.fill();g.globalAlpha=1;g.beginPath();g.arc(0,0,r,0,7);g.fill()}
  g.restore()});
 d.fx.forEach(f=>{g.globalAlpha=1-f.t/.6;if(f.ring){g.strokeStyle=f.col;g.lineWidth=8;g.beginPath();g.arc(f.x,f.y,40+f.t*260,0,7);g.stroke()}else{g.fillStyle=f.col;g.beginPath();g.arc(f.x,f.y,5,0,7);g.fill()}});g.globalAlpha=1;
 xDraw(g);
 d.nums.forEach(n=>{g.globalAlpha=Math.min(1,(1-n.t/.9)*1.6);const pop=n.t<.14?1+(.14-n.t)*(n.cr?6:3.5):1,fs=(typeof n.v==='number'&&n.cr?34:26)*pop;g.font='900 '+fs+'px Poppins';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(20,10,30,.9)';const tx=n.cr&&typeof n.v==='number'?n.v+'!':n.v;g.strokeText(tx,n.x,n.y);g.fillStyle=n.col;g.fillText(tx,n.x,n.y)});g.globalAlpha=1;
 if(d.flash>0){g.fillStyle='rgba(255,255,255,'+d.flash+')';g.fillRect(0,0,d.AW,d.AH);d.flash*=.82;if(d.flash<.01)d.flash=0}
 // viñeta
 const vg=g.createRadialGradient(d.AW/2,d.AH/2,d.AH*.3,d.AW/2,d.AH/2,d.AH*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,'+(D.dark||D.horror?.6:.32)+')');g.fillStyle=vg;g.fillRect(0,0,d.AW,d.AH);
 // joystick
 if(d.joy){g.setTransform(1,0,0,1,0,0);const r=d.cv.getBoundingClientRect(),k=d.cv.width/r.width,jx=(d.joy.x-r.left)*k,jy=(d.joy.y-r.top)*k;g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(jx,jy,60*k,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(jx+d.joy.dx*60*k,jy+d.joy.dy*60*k,26*k,0,7);g.fill()}}
function endRun(why){const d=DG;if(!d||d.state!=='play')return;if(d.net&&d.net.mode==='duel')return;d.state='end';
 if(d.net&&d.net.mode==='coop'&&d.net.role==='h'){rSet(netRef('end'),{why,xp:d.xp,coins:d.coins,kills:d.kills,loot:d.loot,b:d.bossK||0}).catch(()=>{});netCleanup()}
 const keep=why==='dead'||why==='flee'?.5:1;const loot={};Object.entries(d.loot).forEach(([k,v])=>{const n=Math.floor(v*keep);if(n)loot[k]=n});const coins=Math.floor(d.coins*keep);
 const r=rp(),lv0=r.lvl;let xp=d.xp;addXP(xp,1);const ups=r.lvl-lv0;stAdd('k',d.kills);if(d.bossK){stAdd('b',Math.min(3,d.bossK));warAdd(3*Math.min(3,d.bossK))}if(why==='dead')stAdd('d',1);if(why==='win'){stAdd('w',1);bzMark(d.D);if(d.D.id==='cloaca')try{firstWin()}catch(e){}if(d.D.dlc)try{nocheWin(d.D)}catch(e){}if(d.D.pes)pesAdvance(d.D);else if(d.D.world)wdAdvance(d.D);if(!d.D.duel&&!d.D.gather&&!d.pb)warAdd(5)}if(d.D.tower)stMax('tw',Math.max(0,(d.floor||1)-(d.doorOpen?0:1)));if(d.D.waves)stMax('zi',d.room+(d.doorOpen?1:0));
 Object.entries(loot).forEach(([k,v])=>S.loot[k]=Math.min(9999,(S.loot[k]||0)+v));S.loot=Object.assign({},S.loot);
 const cg=earn(coins);const lostC=Math.round(coins*coinMult())-cg;hud();scheduleSave();if(lostC>0)setTimeout(capToast,1500);
 const t=d.D.gather?'🎒 Regresaste con tus materiales':why==='win'?'🏆 ¡Mazmorra completada!':why==='dead'?'💀 Caíste…':why==='flee'?'🏃 Huiste':'🚪 Saliste con tu botín';
 const box=document.createElement('div');box.style.cssText='position:absolute;inset:0;display:flex;align-items:flex-end;background:rgba(10,5,18,.6);z-index:2';
 box.innerHTML='<div class="sheet"><h2 id="er-t"></h2><p class="soft" id="er-s"></p><div class="rk" id="er-l"></div><button class="btn" id="er-go" style="width:100%">Volver a las mazmorras</button><button class="btn alt" id="er-sell" style="width:100%;margin-top:8px">💰 Vender mi botín</button></div>';
 d.ov.append(box);$('#er-t').textContent=t;$('#er-s').textContent=(d.D.waves?'🧟 Aguantaste '+(d.room+(d.doorOpen?1:0))+' oleadas · ':'')+(keep<1?'Perdiste la mitad del botín. ':'')+'+'+xp+' XP · +'+cg+' monedas · '+d.kills+' enemigos'+(ups?' · ⬆️ ¡Subiste a nivel '+r.lvl+'! (+'+ups*3+' puntos)':'');
 $('#er-l').innerHTML=Object.keys(loot).length?Object.entries(loot).map(([k,v])=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><span>'+LOOT[k][0]+'</span><span>×'+v+'</span></div>').join(''):'<p class="soft">Sin botín esta vez.</p>';
 if(why==='win'){coin();setTimeout(coin,200)}else snd(180,.4,'sawtooth',.06);
 const leave=()=>{removeEventListener('keydown',d.kd);removeEventListener('keyup',d.ku);d.ro.disconnect();d.ov.remove();DG=null;setMusic('city');myZone=null;livePublish(true)};
 if(d.D.gather)$('#er-go').textContent='⛏️ Seguir recolectando';$('#er-go').onclick=()=>{leave();(d.D.gather?openGather:openDungeons)()};$('#er-sell').onclick=()=>{leave();openSell()}}

/* ======================= VOCACIONES Y MISIONES ======================= */
const JOBS={
 policia:{n:'Policía',ic:'👮',place:'comisaria',d:'Hay ladrones robando tiendas y casas. Atrápalos antes de que se escapen.',goal:'Atrapa ladrones',per:18,t:150},
 ladron:{n:'Ladrón',ic:'🦹',place:'guarida',d:'Asalta tiendas y llega a tu guarida sin que te atrape la policía.',goal:'Asalta tiendas',per:26,t:180},
 bombero:{n:'Bombero',ic:'🚒',place:'bomberos',d:'Se están quemando casas. Apágalas antes de que sea tarde.',goal:'Apaga incendios',per:16,t:150},
 doctor:{n:'Doctor',ic:'🩺',place:'hospital',d:'Hay vecinos enfermos por la ciudad. Encuéntralos y cúralos.',goal:'Cura vecinos',per:14,t:150},
 repartidor:{n:'Repartidor',ic:'🍕',place:'pizzeria',d:'Lleva las pizzas a las casas antes de que se enfríen.',goal:'Entrega pizzas',per:16,t:200},
 granjero:{n:'Granjero',ic:'🌽',place:'granja',d:'Cosecha el maíz antes de que se lo coman los cuervos.',goal:'Cosecha maíz',per:7,t:120},
 pescador:{n:'Pescador',ic:'🎣',place:'muelle',d:'Pesca en la punta del muelle. Los peces grandes pelean.',goal:'Pesca peces',per:20,t:160},
 cientifico:{n:'Cazabichos',ic:'🧪',place:'lab',d:'El laboratorio necesita bichos raros. Durante tu turno salen más y se atrapan más fácil.',goal:'Atrapa bichos',per:24,t:200}};
const JOBPLACE=Object.fromEntries(Object.entries(JOBS).map(([k,v])=>[v.place,k]));
const RANKS=[[1,'Novato'],[3,'Aprendiz'],[6,'Profesional'],[10,'Experto'],[15,'Maestro'],[22,'Leyenda']];
const jxp=j=>(S.jx||{})[j]||0, jlvl=j=>Math.min(30,Math.floor(Math.sqrt(jxp(j)/40))+1), jnext=l=>40*l*l;
const rank=l=>RANKS.filter(r=>l>=r[0]).pop()[1];
let MS=null,fires=null;
const ringHouses=()=>[].concat(...QL.map(L=>L.slice(0,5).flatMap(q=>blockHouses(q[0],q[1]))));
const STORES=()=>BLD.filter(b=>b.store);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function npcL(uni){return Object.assign(rl(),{uni})}
function openEmpleo(){open('<span class="tag">BOLSA DE TRABAJO</span><h2 style="margin-top:8px">Elige tu vocación</h2><p class="soft">Cada vocación tiene su lugar en la ciudad y sus propias misiones. Puedes cambiar cuando quieras; tu experiencia en cada una se guarda.</p><div class="rk" id="jl"></div>');
 $('#jl').innerHTML=Object.entries(JOBS).map(([k,j])=>{const l=jlvl(k);return '<div class="rrow" style="grid-template-columns:44px minmax(0,1fr) auto"><span style="font-size:30px">'+j.ic+'</span><div><b>'+j.n+'</b> <span class="soft" style="font-size:12px">· Nv '+l+' '+rank(l)+' · '+BK[j.place].n+'</span><div class="soft" style="font-size:12px">'+j.d+'</div><div style="font-size:12px;color:var(--gold);margin-top:2px">'+jPerkTxt(k)+'</div></div><button class="btn'+(S.job===k?'':' alt')+'" data-j="'+k+'" style="min-height:44px;padding:4px 14px">'+(S.job===k?'Tu trabajo':'Elegir')+'</button></div>'}).join('');
 $('#jl').onclick=e=>{const b=e.target.closest('[data-j]');if(b)openJob(b.dataset.j)}}
function openTrabajo(){if(!S.job)openEmpleo();else openJob(S.job)}
function openJob(id){const j=JOBS[id],l=jlvl(id),xp=jxp(id),mine=S.job===id,b=BK[j.place],nearB=Math.hypot(P.x-b.door[0],P.y-b.door[1])<220;
 open('<span class="tag">'+j.ic+' '+b.n.toUpperCase()+'</span><h2 style="margin-top:8px">'+j.n+'</h2><p class="soft">'+j.d+'</p><p style="font-size:13px;color:var(--gold);margin:4px 0">⭐ Bono de tu vocación: '+jPerkTxt(id)+(mine?'':' (se activa si la eliges)')+'</p><p style="font-weight:700;margin:6px 0">Nivel '+l+' · '+rank(l)+'</p><div class="track"><i style="width:'+Math.min(100,(xp-jnext(l-1))/(jnext(l)-jnext(l-1))*100)+'%;background:var(--gold)"></i></div><p class="soft" style="font-size:13px">'+xp+' / '+jnext(l)+' XP de '+j.n.toLowerCase()+'. Subir de nivel da más monedas por misión (+5% por nivel) y misiones más grandes.</p>'+capLine()+'<div id="jb" style="display:grid;gap:10px"></div>');
 const el=$('#jb');
 if(MS&&MS.job===id){el.innerHTML='<button class="btn alt" id="j-end">Terminar turno ahora</button>';$('#j-end').onclick=()=>{endMission('quit');}}
 else if(!mine){el.innerHTML='<button class="btn" id="j-pick">'+j.ic+' Ser '+j.n.toLowerCase()+'</button>';$('#j-pick').onclick=()=>{if(MS)endMission('quit',1);S.job=id;scheduleSave();coin();toast('¡Ahora eres '+j.n.toLowerCase()+'!');openJob(id)}}
 else if(nearB||mode!=='city'){el.innerHTML='<button class="btn" id="j-go">Empezar turno · '+j.goal.toLowerCase()+'</button>';$('#j-go').onclick=()=>{close();startMission(id)}}
 else{el.innerHTML='<button class="btn" id="j-taxi">🚕 Ir a '+b.n+' y empezar</button><p class="soft" style="font-size:12px">El turno empieza en '+b.n+'.</p>';$('#j-taxi').onclick=()=>{close();taxi(b.door);startMission(id)}}}
function startMission(id){if(MS)endMission('quit',1);const j=JOBS[id],l=jlvl(id);const m={job:id,l,got:0,fail:0,t:j.t,prog:0,npc:[],heat:0};MS=m;fires=null;
 if(id==='policia'){m.need=Math.min(8,3+Math.floor(l/2));for(let i=0;i<Math.min(m.need,3);i++)spawnThief()}
 if(id==='ladron'){m.need=Math.min(5,2+Math.floor(l/3));m.shops=shuffle(STORES()).slice(0,m.need).map(b=>({b,done:0}));for(let i=0;i<Math.min(5,2+Math.floor(l/3));i++){const p=freeNear(CX,CY,700);m.npc.push({x:p[0],y:p[1],tx:p[0],ty:p[1],L:npcL('policia'),dir:1,mov:0,wait:0,cop:1})}}
 if(id==='bombero'){m.need=Math.min(7,3+Math.floor(l/3));m.pool=shuffle(ringHouses().concat(STORES().map(b=>({x:b.x,y:b.y,w:b.w,h:b.h,door:b.door,bld:1})))).slice(0,m.need);m.fires=[];fires=m.fires;fireSpawn();fireSpawn()}
 if(id==='doctor'){m.need=Math.min(8,3+Math.floor(l/2));for(let i=0;i<m.need;i++){const p=freeNear(CX,CY,900);m.npc.push({x:p[0],y:p[1],L:rl(),sick:1,dir:1,ph:Math.random()*6})}}
 if(id==='repartidor'){m.need=Math.min(7,3+Math.floor(l/3));nextPizza()}
 if(id==='granjero'){m.need=Math.min(16,8+l);m.crops=PATCH.map(p=>({p,ripe:0,rt:1+Math.random()*6,crow:null}))}
 if(id==='pescador'){m.need=Math.min(6,3+Math.floor(l/3))}
 if(id==='cientifico'){m.need=Math.min(6,2+Math.floor(l/3))}
 $('#mis').style.display='block';snd(660,.1);setTimeout(()=>snd(880,.12),110);toast(j.ic+' ¡Turno empezado! '+j.goal+': '+m.need)}
function spawnThief(){const m=MS;const spots=STORES().map(b=>b.door).concat(ringHouses().slice(0,40).map(h=>h.door));const d=pick(spots);m.npc.push({x:d[0]+(Math.random()-.5)*30,y:d[1]+22,L:npcL('ladron'),st:'rob',rt:8+Math.random()*10,dir:1,mov:0,a:Math.random()*6})}
function fireSpawn(){const m=MS;if(!m.pool.length)return;const h=m.pool.shift();m.fires.push({h,hp:1,burn:Math.max(35,70-m.l*2)})}
function nextPizza(){const m=MS;const hs=ringHouses().filter(h=>PL[h.id]&&PL[h.id].uid!==uid);const h=pick(hs.length>3?hs:ringHouses());const d=Math.hypot(P.x-h.door[0],P.y-h.door[1]);m.cur={h,tl:Math.round(20+d/150)}}
const holdOn=(m,sec,dt,done)=>{m.prog+=dt/sec;if(m.prog>=1){m.prog=0;done()}};
function jobTick(dt){const m=MS;if(!m)return;m.t-=dt;if(m.t<=0){endMission('time');return}
 const dP=o=>Math.hypot(o.x-P.x,o.y-P.y);if(!ACT.down)m.prog=Math.max(0,m.prog-dt*.6);
 if(m.job==='policia'){m.npc.forEach(n=>{const d=dP(n);n.a+=dt;
   if(n.st==='rob'){n.rt-=dt;n.mov=0;if(d<190||n.rt<=0){n.st='run';if(d<260)toast('🚨 ¡Te vio! ¡Corre tras él!')}}
   else{let vx,vy;if(d<420){vx=(n.x-P.x)/d;vy=(n.y-P.y)/d}else{vx=Math.cos(n.a*.4);vy=Math.sin(n.a*.3)}vx+=Math.sin(n.a*2.3)*.35;vy+=Math.cos(n.a*1.9)*.35;const q=Math.hypot(vx,vy)||1;
    const sp=Math.min(185,150+m.l*2);n.mov=1;if(!moveBy(n,vx/q,vy/q,sp,dt)){const s=Math.random()<.5?1:-1;moveBy(n,-vy/q*s,vx/q*s,sp,dt)}
    if(d>1300){n.dead=1;m.fail++;toast('Un ladrón se escapó… pero ya hay otro robando')}}
   if(d<34){n.dead=1;m.got++;coin();burst(n.x,n.y-30,'#ffc94d');toast('🚔 ¡Atrapado! '+m.got+'/'+m.need)}});
  m.npc=m.npc.filter(n=>!n.dead);if(m.got>=m.need){endMission('ok');return}while(m.npc.length<Math.min(3,m.need-m.got))spawnThief()}
 if(m.job==='ladron'){m.heat=Math.max(0,m.heat-dt);
  m.npc.forEach(n=>{const d=dP(n);if(m.heat>0&&d<300){n.tx=P.x;n.ty=P.y;n.wait=0;step(n,172,dt);n.chase=1}else{n.chase=0;if(n.wait>0){n.wait-=dt;n.mov=0}else if(step(n,60,dt)){const p=freeNear(P.x,P.y,500);n.tx=p[0];n.ty=p[1];n.wait=1+Math.random()*3}}
   if(d<30){endMission('caught');}});
  if(!MS)return;if(m.shops.every(s=>s.done)&&Math.hypot(P.x-BK.guarida.door[0],P.y-BK.guarida.door[1])<70){endMission('ok');return}}
 if(m.job==='bombero'){m.fires.forEach(f=>{f.burn-=dt;if(f.burn<=0&&f.hp>0){f.hp=0;f.lost=1;m.fail++;toast('🔥 Esa casa se quemó…')}});
  const act=m.fires.filter(f=>f.hp>0).length;if(act<2&&m.pool.length)fireSpawn();if(m.got+m.fail>=m.need){endMission(m.got?'ok':'time');return}}
 if(m.job==='doctor'){m.npc.forEach(n=>n.ph+=dt);if(m.got>=m.need){endMission('ok');return}}
 if(m.job==='repartidor'){m.cur.tl-=dt;if(Math.hypot(P.x-m.cur.h.door[0],P.y-m.cur.h.door[1])<60){m.got++;if(m.cur.tl>8)m.bonus=(m.bonus||0)+1;coin();toast('🍕 ¡Entregada'+(m.cur.tl>8?' calientita!':'!')+' '+m.got+'/'+m.need);if(m.got+m.fail>=m.need){endMission('ok');return}nextPizza()}
  else if(m.cur.tl<=0){m.fail++;toast('🥶 Se enfrió la pizza…');if(m.got+m.fail>=m.need){endMission(m.got?'ok':'time');return}nextPizza()}}
 if(m.job==='granjero'){m.crops.forEach(c=>{if(!c.ripe){c.rt-=dt;if(c.rt<=0){c.ripe=1;c.ct=3+Math.random()*5}}else if(!c.crow){c.ct-=dt;if(c.ct<=0)c.crow={x:c.p.x+c.p.w/2+(Math.random()<.5?-400:400),y:c.p.y-300,eat:2.6}}
   if(c.crow){const cr=c.crow,tx=c.p.x+c.p.w/2,ty=c.p.y+10,dd=Math.hypot(tx-cr.x,ty-cr.y);if(dd>6){cr.x+=(tx-cr.x)/dd*Math.min(dd,230*dt);cr.y+=(ty-cr.y)/dd*Math.min(dd,230*dt)}else{cr.eat-=dt;if(cr.eat<=0){c.ripe=0;c.rt=2+Math.random()*5;c.crow=null;m.fail++;snd(220,.2,'sawtooth',.05)}}
    if(c.crow&&Math.hypot(cr.x-P.x,cr.y-P.y)<80){c.crow=null;c.ct=4+Math.random()*4;snd(900,.06)}}});
  if(m.got>=m.need){endMission('ok');return}}
 if((m.job==='pescador'||m.job==='cientifico')&&m.got>=m.need){endMission('ok');return}
 if(!jobTick.h||T-jobTick.h>.25){jobTick.h=T;const j=JOBS[m.job],mm=Math.floor(m.t/60),ss=Math.floor(m.t%60);let x=j.ic+' '+j.goal+' '+m.got+'/'+m.need;
  if(m.job==='ladron')x=m.shops.every(s=>s.done)?'🦹 ¡Corre a tu guarida!':x+(m.heat>0?' · 🚨 te buscan':'');if(m.job==='repartidor')x+=' · 🍕 '+Math.max(0,Math.ceil(m.cur.tl))+' s';
  $('#mis').textContent=x+' · ⏱ '+mm+':'+String(ss).padStart(2,'0')}}
function burst(x,y,col){for(let i=0;i<10;i++)SPARK.push({x,y,vx:(Math.random()-.5)*240,vy:(Math.random()-.5)*240-60,t:0,col})}
const SPARK=[];
function jobAct(){const m=MS;if(!m)return null;const near=(x,y,r)=>Math.hypot(P.x-x,P.y-y)<r;const pct=()=>m.prog>0?' '+Math.round(m.prog*100)+'%':'';
 if(m.job==='ladron'){for(const s of m.shops){if(!s.done&&near(s.b.door[0],s.b.door[1],75))return{id:'hs'+s.b.k,label:'💰 Mantén: asaltar '+s.b.n+pct(),hold:dt=>{m.heat=Math.max(m.heat,4);holdOn(m,2.6,dt,()=>{s.done=1;m.got++;m.heat=22;coin();snd(300,.3,'square',.06);toast('💰 ¡Botín! '+(m.got<m.need?'Sigue: '+m.got+'/'+m.need:'¡Ahora a la guarida!')+' 🚨 La policía te busca')})}}}}
 if(m.job==='bombero'){for(const f of m.fires){if(f.hp>0&&near(f.h.door[0],f.h.door[1],100))return{id:'fi',label:'🧯 Mantén: apagar'+(' '+Math.round((1-f.hp)*100)+'%'),hold:dt=>{f.hp-=dt/2.4;if(f.hp<=0){f.hp=0;m.got++;coin();toast('🧯 ¡Apagado! '+m.got+'/'+m.need)}}}}}
 if(m.job==='doctor'){for(const n of m.npc){if(n.sick&&near(n.x,n.y,60))return{id:'dr',label:'🩺 Mantén: curar'+pct(),hold:dt=>holdOn(m,1.5,dt,()=>{n.sick=0;m.got++;coin();burst(n.x,n.y-40,'#ff7aa8');toast('💖 ¡Curado! '+m.got+'/'+m.need)})}}}
 if(m.job==='granjero'){for(const c of m.crops){if(c.ripe&&near(c.p.x+c.p.w/2,c.p.y+c.p.h/2,55))return{id:'gr',label:'🌽 Mantén: cosechar'+pct(),hold:dt=>holdOn(m,.8,dt,()=>{c.ripe=0;c.crow=null;c.rt=2+Math.random()*6;m.got++;snd(700,.06)})}}}
 if(m.job==='pescador'&&near(FISH[0],FISH[1],70))return{id:'fs',label:'🎣 Pescar',fn:openFishing};
 return null}
function jobTargets(){const m=MS;if(!m)return[];
 if(m.job==='policia'){const L=m.npc.map(n=>[n.x,n.y]);OTH.forEach(o=>{if(o.j==='ladron')L.push([o.rx,o.ry])});return L}
 if(m.job==='ladron')return m.shops.every(s=>s.done)?[BK.guarida.door]:m.shops.filter(s=>!s.done).map(s=>s.b.door);
 if(m.job==='bombero')return m.fires.filter(f=>f.hp>0).map(f=>f.h.door);
 if(m.job==='doctor')return m.npc.filter(n=>n.sick).map(n=>[n.x,n.y]);
 if(m.job==='repartidor')return[m.cur.h.door];
 if(m.job==='granjero')return Math.hypot(P.x-240,P.y-1340)>400?[[240,1250]]:[];
 if(m.job==='pescador')return[FISH];
 if(m.job==='cientifico')return WILD.map(w=>[w.x,w.y]);return[]}
function jobEnts(c,ents){const m=MS;
 SPARK.forEach(s=>ents.push([s.y+2000,()=>{c.globalAlpha=Math.max(0,1-s.t);c.fillStyle=s.col;c.beginPath();c.arc(s.x,s.y,4,0,7);c.fill();c.globalAlpha=1}]));
 if(!m)return;
 if(m.job==='policia')m.npc.forEach(n=>{if(!vis(n.x,n.y))return;ents.push([n.y,()=>{drawChar(c,n.x,n.y,1,n.L,T+n.x,n.mov,n.dir,'',0);c.font='20px sans-serif';c.textAlign='center';c.fillText(n.st==='rob'?'💰':'💨',n.x,n.y-64+Math.sin(T*6)*3)}])});
 if(m.job==='ladron')m.npc.forEach(n=>{if(!vis(n.x,n.y))return;ents.push([n.y,()=>{drawChar(c,n.x,n.y,1,n.L,T+n.x,n.mov,n.dir,'',0);if(n.chase){c.font='20px sans-serif';c.textAlign='center';c.fillText('🚨',n.x,n.y-64)}}])});
 if(m.job==='doctor')m.npc.forEach(n=>{if(!vis(n.x,n.y))return;ents.push([n.y,()=>{drawChar(c,n.x+(n.sick?Math.sin(n.ph*3)*1.5:0),n.y,1,n.L,n.ph,0,1,'',0);c.font='20px sans-serif';c.textAlign='center';c.fillText(n.sick?'🤒':'😊',n.x,n.y-64)}])});
 if(m.job==='bombero')m.fires.forEach(f=>{if(f.hp<=0&&!f.lost)return;const h=f.h;ents.push([h.y+h.h+1,()=>{if(f.lost){c.fillStyle='rgba(30,20,20,.75)';rr(c,h.x,h.y-6,h.w,h.h+6,10);c.fill();return}
  c.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const fx=h.x+12+i*(h.w-24)/5,fh=(26+Math.sin(T*9+i*1.7)*10)*(.4+.6*f.hp);c.fillStyle='rgba(255,'+(110+i*15)+',40,.75)';c.beginPath();c.moveTo(fx-10,h.y+10);c.quadraticCurveTo(fx,h.y-fh*1.6,fx+10,h.y+10);c.fill()}c.globalCompositeOperation='source-over';
  c.fillStyle='rgba(60,50,60,.4)';c.beginPath();c.arc(h.x+h.w/2+Math.sin(T)*8,h.y-50-(T*30%40),18,0,7);c.fill();label(c,'🔥 '+Math.ceil(f.burn)+' s',h.x+h.w/2,h.y-62,12,'rgba(224,68,46,.95)')}])})}
function farmDraw(c){if(!vis(FIELD[0]+180,FIELD[1]+90,300))return;const m=MS&&MS.job==='granjero'?MS:null;
 PATCH.forEach((p,i)=>{c.fillStyle='#6b4a32';rr(c,p.x,p.y,p.w,p.h,8);c.fill();const cr=m&&m.crops[i],ripe=cr?cr.ripe:1;
  for(let k=0;k<3;k++){const x=p.x+14+k*20,y=p.y+p.h-6;c.fillStyle='#4caf6a';c.fillRect(x-2,y-(ripe?30:14),4,ripe?30:14);if(ripe){c.fillStyle='#ffd84d';c.beginPath();c.ellipse(x+5,y-20,4,8,.3,0,7);c.fill()}}
  if(cr&&cr.crow){const w=cr.crow;c.fillStyle='#1b1422';c.beginPath();c.ellipse(w.x,w.y,12,8,0,0,7);c.fill();c.beginPath();c.ellipse(w.x-12,w.y-4+Math.sin(T*20)*5,12,4,.4,0,7);c.ellipse(w.x+12,w.y-4+Math.sin(T*20)*5,12,4,-.4,0,7);c.fill();c.fillStyle='#ffc94d';c.beginPath();c.moveTo(w.x+10,w.y);c.lineTo(w.x+18,w.y+2);c.lineTo(w.x+10,w.y+4);c.fill()}})}
function jobOver(c){SPARK.forEach(s=>{s.t+=1/60;s.x+=s.vx/60;s.y+=s.vy/60;s.vy+=4});for(let i=SPARK.length-1;i>=0;i--)if(SPARK[i].t>1)SPARK.splice(i,1);
 if(!MS||mode!=='city')return;
 jobTargets().forEach(t=>{if(!vis(t[0],t[1],0))return;c.fillStyle='rgba(255,201,77,.95)';const y=t[1]-92+Math.sin(T*5)*6;c.beginPath();c.moveTo(t[0]-10,y);c.lineTo(t[0]+10,y);c.lineTo(t[0],y+14);c.fill()});
 if(MS.prog>0){c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=7;c.beginPath();c.arc(P.x,P.y-40,40,0,7);c.stroke();c.strokeStyle='#ffc94d';c.beginPath();c.arc(P.x,P.y-40,40,-Math.PI/2,-Math.PI/2+MS.prog*Math.PI*2);c.stroke()}}
function jobArrow(c){if(!MS||mode!=='city')return;let best=null,bd=1e9;jobTargets().forEach(t=>{const d=Math.hypot(t[0]-P.x,t[1]-P.y);if(d<bd){bd=d;best=t}});if(!best)return;
 const sx=W/2+(best[0]-cam.x)*zoom,sy=H/2+(best[1]-cam.y)*zoom;if(sx>30&&sx<W-30&&sy>120&&sy<H-110)return;
 const a=Math.atan2(sy-H/2,sx-W/2),r=Math.min(W/2-36,(H/2-110));const ax=W/2+Math.cos(a)*r,ay=H/2+Math.sin(a)*Math.min(r,H/2-120);
 c.save();c.translate(ax,ay);c.rotate(a);c.fillStyle='rgba(255,201,77,.95)';c.beginPath();c.moveTo(22,0);c.lineTo(-10,-14);c.lineTo(-4,0);c.lineTo(-10,14);c.fill();c.restore();
 c.save();c.font='800 12px Poppins,sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText(Math.round(bd/10)+' m',ax,ay+30);c.restore()}
function endMission(why,silent){const m=MS;if(!m)return;MS=null;fires=null;$('#mis').style.display='none';ACT.down=false;
 const j=JOBS[m.job],ok=m.got>=m.need,lm=1+.05*(m.l-1);let coins=Math.round(m.got*j.per*lm*(ok?1.3:1)+(m.bonus||0)*5);let xp=m.got*10+(ok?25:0);
 if(why==='caught'){coins=0;xp=Math.round(xp*.3)}if(why==='quit'&&!ok){coins=Math.round(coins*.5)}if(m.job==='ladron'&&why==='time'){coins=Math.round(coins*.5)}
 addXP(Math.round(xp*.8),1);if(m.got>0){const g2=PG();g2.x3=Object.assign({},g2.x3||{},{js:((g2.x3||{}).js|0)+1})}const before=jlvl(m.job);S.jx=Object.assign({},S.jx||{},{[m.job]:jxp(m.job)+xp});const after=jlvl(m.job);
 const g=coins?earn(coins):0;hud();scheduleSave();if(silent)return;
 if(ok){coin();setTimeout(coin,200)}else snd(180,.4,'sawtooth',.06);
 const T2={ok:'🏆 ¡Misión cumplida!',time:'⏱ Se acabó el tiempo',caught:'🚔 ¡Te atraparon!',quit:'Turno terminado'}[why]||'Turno terminado';
 open('<span class="tag">'+j.ic+' '+j.n.toUpperCase()+'</span><h2 style="margin-top:8px">'+T2+'</h2><p style="font-size:18px;font-weight:700">'+j.goal+': '+m.got+' de '+m.need+'</p><p class="soft">+'+g+' monedas · +'+xp+' XP de '+j.n.toLowerCase()+(after>before?' · ⬆️ ¡Subiste a nivel '+after+' ('+rank(after)+')!':'')+(coins>g?' · llegaste al tope de monedas de hoy':'')+'</p>'+(why==='caught'?'<p class="soft">La policía te quitó el botín. Escápate más rápido: los policías son más lentos que tú.</p>':'')+'<div class="row"><button class="btn" id="m-again" style="flex:1">Otro turno</button><button class="btn alt" id="m-close" style="flex:1">Seguir paseando</button></div>');
 $('#m-again').onclick=()=>{close();startMission(m.job)};$('#m-close').onclick=close}
/* pesca: mantén para subir la zona verde y que el pez quede dentro */
function openFishing(){open('<span class="tag">🎣 MUELLE</span><h2 style="margin-top:8px">¡Picó algo!</h2><p class="soft">Mantén presionado para subir la red verde y mantén al pez adentro hasta llenar la barra.</p><canvas id="fsh" width="360" height="560" style="width:180px;height:280px;display:block;margin:0 auto;border-radius:14px;touch-action:none;background:#1d3a5c"></canvas><p class="soft" id="fm" style="text-align:center;font-weight:700"></p>');
 const c=$('#fsh'),g=c.getContext('2d');let hold=0,zone=300,zv=0,fish=300,fv=0,meter=.3,last=performance.now(),done=false,diff=1+Math.random()*.6+(MS?MS.l*.03:0);
 c.onpointerdown=e=>{hold=1;e.preventDefault()};c.onpointerup=c.onpointerleave=c.onpointercancel=()=>hold=0;
 const st=now=>{if(!$('#fsh'))return;const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!done){zv+=(hold?-900:700)*dt;zv*=.92;zone=Math.max(60,Math.min(500,zone+zv*dt));if(Math.random()<dt*1.6*diff)fv=(Math.random()-.5)*700*diff;fish=Math.max(70,Math.min(490,fish+fv*dt));fv*=.97;
   const inside=Math.abs(fish-zone)<55;meter+=(inside?.32:-.22)*dt;meter=Math.max(0,Math.min(1,meter));
   if(meter>=1||meter<=0){done=true;const win=meter>=1;$('#fm').textContent=win?'🐟 ¡Lo sacaste!':'Se escapó…';if(win){coin();if(MS&&MS.job==='pescador'){MS.got++;toast('🐟 '+MS.got+'/'+MS.need)}else prize(4,'pescaste')}else snd(200,.2,'sawtooth');setTimeout(()=>{if($('#fsh'))close()},900)}}
  g.fillStyle='#1d3a5c';g.fillRect(0,0,360,560);g.fillStyle='#16304d';g.fillRect(110,40,90,480);
  g.fillStyle='rgba(95,224,181,.55)';g.fillRect(112,zone-55,86,110);
  g.font='44px sans-serif';g.textAlign='center';g.fillText('🐟',155,fish+15);
  g.fillStyle='#2a1d3b';g.fillRect(250,40,40,480);g.fillStyle=meter>.5?'#5fe0b5':'#ffc94d';g.fillRect(250,40+480*(1-meter),40,480*meter);
  requestAnimationFrame(st)};requestAnimationFrame(st)}

/* ======================= TAXI, MAPA Y PANADERÍA ======================= */
function taxi(d){P.x=d[0];P.y=d[1]+50;if(!okPos(P.x,P.y)){const p=freeNear(d[0],d[1]+40,60);P.x=p[0];P.y=p[1]}cam.x=P.x;cam.y=P.y;snd(520,.08);setTimeout(()=>snd(780,.1),90)}
function openMap(){const B=bounds();open('<span class="tag">🗺️ MAPA</span><h2 style="margin-top:8px">Ciudad OnlyCrash</h2><canvas id="mapc" width="680" height="680" style="width:100%;max-width:340px;display:block;margin:6px auto;border-radius:16px;touch-action:none"></canvas><p class="soft" style="text-align:center;font-size:13px">Toca un lugar del mapa o de la lista para ir en taxi 🚕'+(MS?' (durante un turno no hay taxi)':'')+'</p><div class="rk" id="mapl"></div>');
 const c=$('#mapc'),g=c.getContext('2d'),L=B[0]-20,R=B[2]+20,sc=680/(R-L),tx=x=>(x-L)*sc;
 const t0=performance.now();vnInit();const fr=()=>{if(!$('#mapc'))return;mapPaint(g,sc,tx,L,R,(performance.now()-t0)/1000);requestAnimationFrame(fr)};fr();const h=myHouse();
 const places=BLD.map(b=>[b.ic||'📊',b.n,b.door]).concat([['🏟️','Estadio',STAD.door],['🌳','Parque de Bichos',[230,1600]]]);if(h)places.unshift(['🏠','Mi casa',h.door]);
 $('#mapl').innerHTML=places.map((p,i)=>'<div class="rrow" style="grid-template-columns:30px minmax(0,1fr) auto"><span style="font-size:20px">'+p[0]+'</span><span>'+p[1]+'</span><button class="btn alt" data-i="'+i+'" style="min-height:40px;padding:2px 14px"'+(MS?' disabled':'')+'>Ir</button></div>').join('');
 const goTo=d=>{if(MS){toast('Termina tu turno para usar el taxi');return}close();taxi(d)};
 $('#mapl').onclick=e=>{const b=e.target.closest('[data-i]');if(b)goTo(places[+b.dataset.i][2])};
 c.onpointerdown=e=>{const r=c.getBoundingClientRect(),wx=L+(e.clientX-r.left)/r.width*680/sc,wy=L+(e.clientY-r.top)/r.height*680/sc;let best=null,bd=1e9;places.forEach(p=>{const d=Math.hypot(p[2][0]-wx,p[2][1]-wy);if(d<bd){bd=d;best=p}});if(best&&bd<300)goTo(best[2])}}
function openBakery(){const mx=maxEnergy();refillEnergy();const IT=[['cafe','☕ Café con pan',60,1],['pastel','🎂 Pastel completo',160,3]];
 open('<span class="tag">🥐 PANADERÍA</span><h2 style="margin-top:8px">Recarga energía</h2><p class="soft">Energía del gimnasio: <b>'+S.energy+'/'+mx+'</b>. Come algo y entrena más hoy.</p><div class="items" id="bk"></div>');
 $('#bk').innerHTML=IT.map(x=>'<div class="item"><div style="font-size:40px">'+x[1].split(' ')[0]+'</div><b>'+x[1].slice(2)+'</b><span class="soft" style="display:block;font-size:12px">+'+x[3]+' energía</span><button class="btn" data-k="'+x[0]+'"'+(S.energy>=mx?' disabled':'')+'>'+x[2]+' monedas</button></div>').join('');
 $('#bk').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const x=IT.find(y=>y[0]===b.dataset.k);buy(x[2],()=>{S.energy=Math.min(mx,S.energy+x[3])},'¡Ñam! +'+x[3]+' energía').then(ok=>{if(ok)openBakery()})}}

/* ======================= MASCOTA Y BICHO QUE TE SIGUEN ======================= */
const PETF={x:0,y:0,mv:0,walk:0},BUDF={x:0,y:0,mv:0};
function follow(f,tx,ty,dt){const dx=tx-f.x,dy=ty-f.y,d=Math.hypot(dx,dy);if(d>400){f.x=tx;f.y=ty}f.mv=d>6;if(d>6){f.x+=dx*Math.min(1,dt*4);f.y+=dy*Math.min(1,dt*4)}}
function petTick(dt){if(S.pet&&S.pet.out){follow(PETF,S.pet.kind==='bebe'?P.x+P.dir*34:P.x-P.dir*28,S.pet.kind==='bebe'?P.y+4:P.y+8,dt);if(P.mov){PETF.walk+=dt;if(PETF.walk>30){PETF.walk=0;S.pet=Object.assign({},S.pet,{play:Date.now()});scheduleSave();toast('🐾 A '+S.pet.name+' le encantó el paseo')}}}
 const bd=buddy();if(bd)follow(BUDF,P.x+P.dir*30,P.y+12,dt)}
function petEnts(c,ents){if(S.pet&&S.pet.out)ents.push([PETF.y,()=>drawPetOut(c,S.pet,PETF.x,PETF.y,T,PETF.mv,P.dir)]);const bd=buddy();if(bd)ents.push([BUDF.y,()=>drawBicho(c,BSP[bd.s],BUDF.x,BUDF.y-(BUDF.mv?Math.abs(Math.sin(T*9))*6:0),.5,T,bd.sh)])}

/* ======================= BICHOS RAROS ======================= */
// [id, nombre, elemento, color, color2, forma, rareza 0-3]
const BSPEC=[['chispin','Chispín','rayo','#ffd84d','#ff9f1c','bola',0],['burbujo','Burbujo','agua','#6fd0ff','#2d8bd6','blob',0],['hojarin','Hojarín','planta','#8be07a','#3f9a52','bola',0],
 ['tizon','Tizón','fuego','#ff8a4d','#d6402a','bola',0],['piedrolo','Piedrolo','roca','#a89c90','#6e6258','cuernos',0],['sombrito','Sombrito','sombra','#8a6ac8','#4a3a7a','alado',0],
 ['gusanin','Gusanín','planta','#b6e05a','#6a9a2a','gusano',0],['charquin','Charquín','agua','#7fe7ff','#3aa0c8','gusano',0],['nubeco','Nubeco','aire','#f4f0ff','#b9b0d8','blob',0],
 ['volteon','Voltéon','rayo','#fff06a','#c9a400','pinchos',1],['coralito','Coralito','agua','#ff9ab8','#d6587a','pinchos',1],['brasilla','Brasilla','fuego','#ff5d5d','#a8202c','alado',1],
 ['musguin','Musguín','planta','#5fbf7a','#2d6a3e','blob',1],['cristalo','Cristalo','roca','#9ff4ff','#4ab8d0','pinchos',1],['murcillo','Murcillo','sombra','#5a4a7a','#2a1f3a','alado',1],
 ['dracocho','Dracocho','fuego','#ff7b3a','#ffc94d','cuernos',2],['tifonchu','Tifonchu','agua','#4f7dff','#9fe0ff','cuernos',2],['neonix','Neonix','rayo','#ff4fd8','#7fe7ff','alado',2],['golemcin','Golemcín','roca','#8a7d6e','#ffc94d','blob',2],
 ['crashon','Crashón','cosmos','#ff5d5d','#ffc94d','alado',3],['lunarix','Lunarix','cosmos','#2a2140','#c79bff','bola',3],['solaris','Solaris','fuego','#ffe14d','#ff7b3a','pinchos',3]];
const BSP=Object.fromEntries(BSPEC.map(b=>[b[0],{id:b[0],n:b[1],el:b[2],c1:b[3],c2:b[4],sh:b[5],rar:b[6]}]));
const RARN=['Común','Raro','Épico','Legendario'],RARC=['#cdbfd9','#59a7ff','#b37bff','#ffc94d'];
const HAB={agua:['agua'],planta:['parque','ciudad'],aire:['parque','ciudad'],rayo:['parque','ciudad'],fuego:['ciudad','oscuro'],roca:['oscuro','ciudad','parque'],sombra:['oscuro'],cosmos:['parque','agua','oscuro','ciudad']};
const HABN={agua:'cerca del agua (lago y fuente)',parque:'en los parques y la granja',ciudad:'en las calles',oscuro:'en lugares oscuros (mazmorras y guarida)'};
function zoneAt(x,y){if(Math.hypot(x-LAKE.x,y-LAKE.y)<330||Math.hypot(x-CX,y-CY)<200)return'agua';if(PARKS.some(r=>inRect(x,y,r))||inRect(x,y,FIELD,40))return'parque';
 if(Math.hypot(x-BK.dungeon.door[0],y-BK.dungeon.door[1])<380||Math.hypot(x-BK.guarida.door[0],y-BK.guarida.door[1])<330)return'oscuro';return'ciudad'}
function drawBicho(g,sp,x,y,s,t,shiny){if(!sp)return;if(shiny){g.save();for(let i=0;i<4;i++){const a=t*2+i*1.57,r=30*s;g.globalAlpha=.5+.5*Math.sin(t*6+i);g.fillStyle=i%2?'#fff6c8':'#ffe14d';g.font=Math.round(9*s)+'px sans-serif';g.textAlign='center';g.fillText('✦',x+Math.cos(a)*r,y-22*s+Math.sin(a)*r*.6)}g.restore()}if(BX[sp.sh]){drawBichoX(g,sp,x,y,s,t,shiny);return}const c1=shiny?'#ffe680':sp.c1,c2=shiny?'#e0a020':sp.c2,b=Math.sin(t*4)*2;
 g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,4,26,7,0,0,7);g.fill();g.translate(0,b);
 if(sp.sh==='alado'||sp.id==='dracocho'){g.fillStyle=c2;for(const sg of[-1,1]){g.beginPath();g.moveTo(sg*10,-30);g.quadraticCurveTo(sg*46,-62+Math.sin(t*12)*8,sg*40,-18);g.quadraticCurveTo(sg*26,-26,sg*10,-18);g.fill()}}
 if(sp.sh==='gusano'){g.fillStyle=c2;for(let i=3;i>=1;i--){g.beginPath();g.arc(-i*13,-12+Math.sin(t*6+i)*3,12-i,0,7);g.fill()}}
 g.fillStyle=c1;if(sp.sh==='blob'){g.beginPath();g.moveTo(-26,0);g.quadraticCurveTo(-28,-44,0,-46);g.quadraticCurveTo(28,-44,26,0);g.quadraticCurveTo(0,6,-26,0);g.fill()}else{g.beginPath();g.arc(0,-22,sp.sh==='gusano'?17:23,0,7);g.fill()}
 g.save();g.clip();g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.arc(12,-22,24,0,7);g.fill();g.restore();
 if(sp.sh==='pinchos'){g.fillStyle=c2;for(let i=0;i<5;i++){const a=Math.PI*(1.1+i*.2);g.beginPath();g.moveTo(Math.cos(a-.18)*20,-22+Math.sin(a-.18)*20);g.lineTo(Math.cos(a)*36,-22+Math.sin(a)*36);g.lineTo(Math.cos(a+.18)*20,-22+Math.sin(a+.18)*20);g.fill()}}
 if(sp.sh==='cuernos'){g.fillStyle=c2;for(const sg of[-1,1]){g.beginPath();g.moveTo(sg*8,-40);g.quadraticCurveTo(sg*20,-50,sg*18,-62);g.quadraticCurveTo(sg*12,-50,sg*16,-38);g.fill()}}
 g.fillStyle=c2;g.beginPath();g.ellipse(0,-12,12,7,0,0,7);g.fill();
 if(sp.el==='fuego'){g.fillStyle='#ffb347';g.beginPath();g.moveTo(-7,-42);g.quadraticCurveTo(0,-64-Math.sin(t*10)*4,7,-42);g.fill()}
 if(sp.el==='planta'){g.fillStyle='#3f9a52';g.beginPath();g.ellipse(6,-48,6,12,.6,0,7);g.fill()}
 if(sp.el==='agua'){g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(-9,-31,4,0,7);g.fill()}
 if(sp.el==='rayo'){g.strokeStyle=c2;g.lineWidth=4;g.beginPath();g.moveTo(22,-12);g.lineTo(34,-22);g.lineTo(30,-10);g.lineTo(42,-20);g.stroke()}
 if(sp.el==='cosmos'){g.fillStyle='#fff';for(let i=0;i<4;i++){const a=t*1.5+i*1.57;g.beginPath();g.arc(Math.cos(a)*34,-24+Math.sin(a)*14,2.4,0,7);g.fill()}}
 if(sp.el==='sombra'){g.fillStyle='rgba(30,10,40,.25)';g.beginPath();g.arc(0,-22,32,0,7);g.fill()}
 g.fillStyle='#fff';g.beginPath();g.arc(-8,-25,6,0,7);g.arc(8,-25,6,0,7);g.fill();g.fillStyle='#231a2a';g.beginPath();g.arc(-7,-24,3.2,0,7);g.arc(9,-24,3.2,0,7);g.fill();
 g.fillStyle='rgba(255,110,110,.4)';g.beginPath();g.arc(-15,-16,3,0,7);g.arc(15,-16,3,0,7);g.fill();
 if(shiny){g.fillStyle='#fff';g.globalAlpha=.6+.4*Math.sin(t*6);g.font='14px sans-serif';g.textAlign='center';g.fillText('✨',22,-44);g.globalAlpha=1}
 g.restore()}
let WILD=[],wildT=0;const rid=()=>Math.random().toString(36).slice(2,8);
const buddy=()=>S.buddy&&(S.bichos||[]).find(b=>b.id===S.buddy);
function bichoTick(dt){wildT-=dt;const shift=MS&&MS.job==='cientifico',mx=shift?7:4;
 WILD.forEach(w=>{w.t+=dt;w.life-=dt;if(w.wait>0)w.wait-=dt;else{w.tx=w.tx||w.x;if(Math.hypot(w.tx-w.x,w.ty-w.y)<4){w.tx=w.x+(Math.random()-.5)*120;w.ty=w.y+(Math.random()-.5)*120;w.wait=1+Math.random()*3}else{const d=Math.hypot(w.tx-w.x,w.ty-w.y);const nx=w.x+(w.tx-w.x)/d*40*dt,ny=w.y+(w.ty-w.y)/d*40*dt;if(okPos(nx,ny)){w.x=nx;w.y=ny}else{w.tx=w.x;w.ty=w.y}}}});
 WILD=WILD.filter(w=>w.life>0&&Math.hypot(w.x-P.x,w.y-P.y)<1100);
 if(wildT<=0){wildT=shift?1.2:2.5;if(WILD.length<mx){const p=freeNear(P.x,P.y,480);if(Math.hypot(p[0]-P.x,p[1]-P.y)<140)return;const z=zoneAt(p[0],p[1]);
  if(Math.random()<({parque:.9,agua:.7,oscuro:.6,ciudad:.3}[z])*(shift?1.5:1)){const wz=weatherNow()[0],wb=WBOOST[wz]||{},mythOk=LIGHT<.3||wz==='tormenta'||evOn('legendarios');if(bxSpecialTry(p,z))return;const pool=BSPEC.filter(b=>HAB[b[2]].includes(z)&&(b[6]<4||mythOk)&&!BSPC[b[0]]);const RB=(bichoHour()&&bichoHour()[3]==='rare')||evOn('bichos')?3:1;const wt=[60,28*(RB>1?1.5:1),10*RB,2*RB*(evOn('legendarios')?8:1),.6*(wb._myth||1)*(evOn('legendarios')?4:1)];const wf=b=>wt[b[6]]*(wb[b[2]]||1);let tot=pool.reduce((s,b)=>s+wf(b),0),r=Math.random()*tot,sp=pool[0];for(const b of pool){r-=wf(b);if(r<=0){sp=b;break}}
   WILD.push({id:rid(),s:sp[0],x:p[0],y:p[1],tx:p[0],ty:p[1],t:Math.random()*6,life:70+Math.random()*30,wait:Math.random()*2});
   if(sp[6]>=2){toast((sp[6]>=4?'🌟 ¡Apareció un bicho MÍTICO':sp[6]===3?'💛 ¡Apareció un bicho LEGENDARIO':'💜 ¡Apareció un bicho ÉPICO')+' cerca de ti: '+BSP[sp[0]].n+'!');snd(1200,.1);setTimeout(()=>snd(1500,.12),120)}}}}}
function bichoAct(){let n=null,bd=62;WILD.forEach(w=>{const d=Math.hypot(w.x-P.x,w.y-P.y);if(d<bd){bd=d;n=w}});if(!n)return null;return{id:'w'+n.id,label:'🕸️ Atrapar a '+BSP[n.s].n,fn:()=>openCapture(n)}}
function bichoEnts(c,ents){WILD.forEach(w=>{if(!vis(w.x,w.y))return;const sp=BSP[w.s];ents.push([w.y,()=>{drawBicho(c,sp,w.x,w.y,.62,w.t,0);if(sp.rar>=1){c.globalCompositeOperation='lighter';const g=c.createRadialGradient(w.x,w.y-14,2,w.x,w.y-14,40);g.addColorStop(0,RARC[sp.rar]+'66');g.addColorStop(1,RARC[sp.rar]+'00');c.fillStyle=g;c.fillRect(w.x-40,w.y-54,80,80);c.globalCompositeOperation='source-over'}
  if(Math.hypot(w.x-P.x,w.y-P.y)<220){c.font='700 10px Poppins,sans-serif';c.textAlign='center';c.fillStyle=RARC[sp.rar];c.fillText(sp.n,w.x,w.y+16)}}])})}
function openCapture(w){const sp=BSP[w.s];
 open('<span class="tag" style="background:'+RARC[sp.rar]+'">'+RARN[sp.rar].toUpperCase()+' · '+sp.el.toUpperCase()+'</span><h2 style="margin-top:8px">¡Un '+sp.n+' salvaje!</h2><p class="soft">Elige tu red y toca cuando el círculo esté chiquito.'+(sp.rar===4?' <b style="color:#ff4fd8">Es MÍTICO: con red normal casi nunca se deja.</b>':'')+'</p><div class="row" id="cnet"></div><canvas id="cap" width="640" height="640" style="width:100%;max-width:320px;display:block;margin:0 auto;border-radius:18px;touch-action:none;background:radial-gradient(circle at 50% 60%,#2f5a3a,#1a2a1e)"></canvas><p class="soft" id="cmsg" style="text-align:center;font-weight:700;min-height:22px"></p><div class="row"><button class="btn alt" id="c-run" style="flex:1">Huir</button><button class="btn alt" id="c-buy" style="flex:1">Comprar redes</button></div>');
 const c=$('#cap'),g=c.getContext('2d');let st='aim',t0=0,ringR=1,res=null,t=0,last=performance.now(),net=0,NT='n';
 const drawNets=()=>{$('#cnet').innerHTML=NETS.map(n=>'<button class="opt'+(NT===n[0]?' sel':'')+'" data-n="'+n[0]+'" '+(netCount(n[0])?'':'disabled')+'>'+n[2]+' '+n[1]+' ×'+netCount(n[0])+'</button>').join('')};if(!netCount('n')){const f=NETS.find(n=>netCount(n[0]));if(f)NT=f[0]}drawNets();$('#cnet').onclick=e=>{const b=e.target.closest('[data-n]');if(b&&!b.disabled){NT=b.dataset.n;drawNets()}};
 $('#c-run').onclick=close;$('#c-buy').onclick=()=>openShop('redes');
 c.onpointerdown=()=>{if(st!=='aim')return;if((S.bichos||[]).length>=150){$('#cmsg').textContent='Ya tienes 150 bichos. Libera algunos.';return}if(netCount(NT)<=0){$('#cmsg').textContent='No tienes de esas redes. Cómpralas en el Kiosko o la Tienda (cada día te regalamos 3 normales).';return}
  netUse(NT);drawNets();scheduleSave();st='throw';t0=t;net=ringR;snd(500,.1,'triangle')};
 const base=[.72,.45,.24,.09,.02][sp.rar];
 const lp=now=>{if(!$('#cap'))return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;if(st==='aim')ringR=.25+.75*Math.abs(Math.sin(t*(1.6+sp.rar*.5)));
  g.clearRect(0,0,640,640);
  if(st!=='got')drawBicho(g,sp,320,430+(st==='shake'?0:Math.sin(t*3)*8),3,t,0);
  if(st==='aim'){const col=ringR<.45?'#5fe0b5':ringR<.7?'#ffc94d':'#ff5d5d';g.strokeStyle=col;g.lineWidth=8;g.beginPath();g.arc(320,360,40+ringR*170,0,7);g.stroke()}
  if(st==='throw'){const k=Math.min(1,(t-t0)/.45);g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(320,640-k*280,20+k*30,0,7);g.fill();if(k>=1){st='shake';t0=t;
    const nm=NETS.find(n=>n[0]===NT)[3];let ch=Math.min(.97,base*nm*compCap()*(1+(1-net)*.9)*(S.job==='cientifico'?1.15:1)*(MS&&MS.job==='cientifico'?1.25:1));if(NT==='m')ch=sp.rar===4?.5:.99;res=Math.random()<ch}}
  if(st==='shake'){g.save();g.translate(320,380);g.rotate(Math.sin((t-t0)*14)*.25*(t-t0<1.5?1:0));g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*30,-120);g.lineTo(i*30,110);g.stroke();g.beginPath();g.moveTo(-110,i*32);g.lineTo(110,i*32);g.stroke()}g.restore();
   if(t-t0>1.6){if(res){st='got';caught(w,sp)}else{const flee=Math.random()<[.15,.25,.35,.5,.6][sp.rar]*(1-.5*jobPerk('cientifico'))*(1-bBon('flee'));st=flee?'fled':'aim';$('#cmsg').textContent=flee?'¡'+sp.n+' se escapó!':'¡Casi! Se soltó de la red…';snd(220,.2,'sawtooth');if(flee){WILD=WILD.filter(x=>x!==w);setTimeout(()=>{if($('#cap'))close()},1100)}}}}
  if(st==='got'){g.font='800 60px Poppins,sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText('¡Atrapado!',320,300);drawBicho(g,sp,320,470,2.2,t,res&&res.sh)}
  requestAnimationFrame(lp)};requestAnimationFrame(lp)}
function caught(w,sp){const b={id:rid(),s:sp.id,lv:1+sp.rar*6+Math.floor(Math.random()*6),sh:Math.random()<1/64?1:0};{const r=Math.random(),bump=r<.0005?50:r<.003?20:r<.013?15:r<.043?10:r<.123?5:0;if(bump>b.lv){b.lv=bump;setTimeout(()=>toast(bump>=50?'🔥🔥 ¡INCREÍBLE! Venía con NIVEL MÁXIMO':'🔥 ¡Este bicho ya venía entrenado: nivel '+bump+'!'),600)}}
 S.bichos=(S.bichos||[]).concat([b]);const nw=!(S.dex||[]).includes(sp.id);if(nw)S.dex=(S.dex||[]).concat([sp.id]);WILD=WILD.filter(x=>x!==w);scheduleSave();coin();setTimeout(coin,200);
 $('#cmsg').textContent=(b.sh?'✨ ¡ES BRILLANTE! ':'')+sp.n+' nivel '+b.lv+(nw?' · ¡Nuevo en tu bichodex!':'');
 stAdd('c',1);addXP(sp.rar===4?150:12+sp.rar*15,1);if(MS&&MS.job==='cientifico'){MS.got++;toast('🧪 '+MS.got+'/'+MS.need)}
 const r=$('#c-run');if(r){r.textContent='Listo';r.className='btn'}}
function openBichos(tab){tab=typeof tab==='string'?tab:'mis';const L=S.bichos||[];
 open('<span class="tag">🐛 BICHOS RAROS</span><h2 style="margin-top:8px">Mis bichos</h2><p class="soft">'+L.length+' bichos · bichodex '+(S.dex||[]).length+'/'+BSPEC.length+' · 🕸️ '+(S.nets||0)+' redes. Búscalos caminando por la ciudad: cada uno vive en un lugar distinto.</p><div class="row" id="btab">'+[['mis','Mis bichos'],['huevos','🥚 Huevos'],['dex','Bichodex'],['cambios','Intercambios']].map(t=>'<button class="opt'+(t[0]===tab?' sel':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>').join('')+'</div><div id="bbody"></div>');
 $('#btab').onclick=e=>{const b=e.target.closest('[data-t]');if(b)openBichos(b.dataset.t)};const el=$('#bbody');
 if(tab==='mis'){if(!L.length){el.innerHTML='<p class="soft">Todavía no atrapas ninguno. Ve al Parque de Bichos (abajo a la izquierda en el mapa) y acércate a uno.</p><button class="btn" id="b-map" style="width:100%">Ver mapa</button>';$('#b-map').onclick=openMap;return}
  const sorted=L.slice().sort((a,b)=>BSP[b.s].rar-BSP[a.s].rar||b.lv-a.lv);
  el.innerHTML='<div class="items" id="bl">'+sorted.map(b=>{const sp=BSP[b.s];return '<button class="item" data-id="'+b.id+'" style="border:2px solid '+RARC[sp.rar]+'55;color:var(--ink);cursor:pointer;font:inherit"><canvas width="180" height="150" data-s="'+b.s+'" data-sh="'+b.sh+'" data-ev="'+(b.ev|0)+'" style="width:90px;height:75px"></canvas><b>'+(b.sh?'✨ ':'')+bxName(b)+(S.buddy===b.id?' 👣':'')+'</b><span class="soft" style="font-size:12px">Nv '+b.lv+' · '+RARN[sp.rar]+'</span></button>'}).join('')+'</div>';
  el.querySelectorAll('canvas').forEach(c=>drawBichoE(c.getContext('2d'),{s:c.dataset.s,ev:+c.dataset.ev},90,135,1.6,0,+c.dataset.sh));
  $('#bl').onclick=e=>{const b=e.target.closest('[data-id]');if(b)openBicho(b.dataset.id)}}
 if(tab==='dex'){el.innerHTML='<div class="items">'+BSPEC.map(b=>{const sp=BSP[b[0]],got=(S.dex||[]).includes(sp.id);return '<div class="item" style="border:2px solid '+RARC[sp.rar]+'44"><canvas width="160" height="130" data-s="'+sp.id+'" data-g="'+(got?1:0)+'" style="width:80px;height:65px"></canvas><b>'+(got?sp.n:'???')+'</b><span class="soft" style="font-size:11px;display:block">'+RARN[sp.rar]+' · '+(got?sp.el:(BSPC[sp.id]?'':'vive '+HABN[HAB[sp.el][0]]))+'</span>'+(BSPC[sp.id]?'<span style="font-size:10px;display:block;color:var(--gold)">'+esc(BSPC[sp.id][7])+'</span>':'')+(BBON[sp.id]?'<span style="font-size:10px;display:block;color:#5fe0b5">✨ '+esc(bBonTxt(sp.id))+'</span>':'')+'</div>'}).join('')+'</div>';
  el.querySelectorAll('canvas').forEach(c=>{const g=c.getContext('2d');drawBicho(g,BSP[c.dataset.s],80,120,1.4,0,0);if(c.dataset.g==='0'){g.globalCompositeOperation='source-atop';g.fillStyle='#4a3866';g.fillRect(0,0,160,130)}})}
 if(tab==='cambios')tradesTab(el);if(tab==='huevos')el.innerHTML='<p class="soft" style="font-size:13px">Los huevos nacen solos mientras caminas por la ciudad. Se ganan con el entrenador del día, la liga semanal, las misiones diarias, la racha, la tienda del día y eventos (máximo 3 a la vez).</p><div class="rk">'+eggsHtml()+'</div>'}
function openBicho(id){const b=(S.bichos||[]).find(x=>x.id===id);if(!b){openBichos();return}const sp=BSP[b.s];
 open('<span class="tag" style="background:'+RARC[sp.rar]+'">'+RARN[sp.rar].toUpperCase()+'</span><h2 style="margin-top:8px">'+(b.sh?'✨ ':'')+bxName(b)+'</h2><canvas id="bc" width="400" height="300" style="width:200px;display:block;margin:0 auto"></canvas><p class="soft" style="text-align:center">Nivel '+b.lv+' · tipo '+sp.el+(b.sh?' · ¡brillante! (1 de cada 64)':'')+'</p>'
  +'<div style="display:grid;gap:10px"><button class="btn" id="bb-bud">'+(S.buddy===id?'Dejar de llevarlo':'👣 Llevarlo conmigo por la ciudad')+'</button><button class="btn alt" id="bb-tr">🔄 Ofrecerlo en intercambio</button><button class="btn alt" id="bb-rel" style="background:#3a1d28">Liberar</button><button class="btn alt" id="bb-back">Volver</button></div>');
 const g=$('#bc').getContext('2d');const lp=t=>{if(!$('#bc'))return;g.clearRect(0,0,400,300);drawBichoE(g,b,200,270,3,t/1000,b.sh);requestAnimationFrame(lp)};requestAnimationFrame(lp);
 $('#bb-bud').onclick=()=>{S.buddy=S.buddy===id?'':id;BUDF.x=P.x;BUDF.y=P.y;scheduleSave();toast(S.buddy?'👣 '+sp.n+' te acompaña':'Listo');openBicho(id)};
 bxBichoExtras(b);$('#bb-back').onclick=()=>openBichos();$('#bb-tr').onclick=()=>offerTrade(b);
 $('#bb-rel').onclick=()=>{const x=$('#bb-rel');if(!x.dataset.c){x.dataset.c=1;x.textContent='¿Seguro? Toca otra vez para liberarlo';return}S.bichos=S.bichos.filter(y=>y.id!==id);if(S.buddy===id)S.buddy='';scheduleSave();toast('👋 '+sp.n+' regresó a la naturaleza');openBichos()}}
/* intercambios: el que ofrece deja su bicho "en depósito" hasta que el otro acepte, rechace o se cancele */
function offerTrade(b){const sp=BSP[b.s];open('<span class="tag">🔄 INTERCAMBIO</span><h2 style="margin-top:8px">Ofrecer a '+sp.n+'</h2><p class="soft">Tu vecino elige qué bicho te da a cambio. Mientras espera, tu '+sp.n+' queda guardado en el intercambio.</p><input id="tr-n" maxlength="14" autocomplete="off" placeholder="Apodo del vecino"><p class="err" id="tr-e"></p><button class="btn" id="tr-go" style="width:100%">Mandar oferta</button>');
 $('#tr-go').onclick=async()=>{const v=$('#tr-n').value.trim(),er=$('#tr-e');if(v.length<3){er.textContent='Escribe su apodo.';return}if(v.toLowerCase()===S.name.toLowerCase()){er.textContent='No puedes cambiar contigo mismo 😅';return}
  const bt=$('#tr-go');bt.disabled=true;
  try{const n=await getDoc(doc(db,'names',v.toLowerCase()));if(!n.exists()){er.textContent='No existe ese vecino.';bt.disabled=false;return}const to=n.data().uid,p=await getDoc(doc(db,'players',to)),toName=p.exists()?p.data().name:v;
   if(!(S.bichos||[]).some(x=>x.id===b.id)){er.textContent='Ese bicho ya no está.';return}
   await addDoc(collection(db,'trades'),{from:uid,fromName:S.name,to,toName,give:{id:b.id,s:b.s,lv:b.lv,sh:b.sh|0},back:null,status:'open',claimedFrom:false,created:serverTimestamp()});
   S.bichos=S.bichos.filter(x=>x.id!==b.id);if(S.buddy===b.id)S.buddy='';scheduleSave();coin();toast('🔄 Oferta enviada a '+toName);openBichos('cambios')}
  catch(e){bt.disabled=false;er.textContent='No se pudo mandar. Revisa tu conexión.'}}}
async function tradesTab(el){el.innerHTML='<p class="soft">Cargando…</p>';
 try{const col=collection(db,'trades');const [a,b]=await Promise.all([getDocs(query(col,where('to','==',uid),limit(20))),getDocs(query(col,where('from','==',uid),limit(20)))]);
  const rows=[];a.forEach(d=>rows.push([d.id,d.data(),'in']));b.forEach(d=>rows.push([d.id,d.data(),'out']));rows.sort((x,y)=>secs(y[1].created)-secs(x[1].created));
  el.innerHTML='<p class="soft">Para ofrecer un bicho: tócalo en "Mis bichos" → Ofrecerlo en intercambio.</p><div class="rk" id="trl"></div>';const tl=$('#trl');
  if(!rows.length){tl.innerHTML='<p class="soft">No tienes intercambios todavía.</p>';return}
  rows.slice(0,15).forEach(([id,t,side])=>{const r=document.createElement('div');r.className='rrow';r.style.gridTemplateColumns='minmax(0,1fr) auto';const tx=document.createElement('span'),sp=BSP[t.give.s]||{n:'?'},bk=t.back&&BSP[t.back.s];
   const bt=document.createElement('button');bt.className='btn';bt.style.cssText='min-height:40px;padding:4px 12px;font-size:13px';
   if(side==='in'){tx.textContent=t.fromName+' te ofrece '+sp.n+' Nv '+t.give.lv+(t.give.sh?' ✨':'')+(t.status==='open'?'':' · '+({done:'cambiado por '+(bk?bk.n:'?'),no:'rechazado',cancel:'cancelado'}[t.status]||''));
    if(t.status==='open'){bt.textContent='Ver';bt.onclick=()=>answerTrade(id,t)}else bt.style.display='none'}
   else{tx.textContent='Ofreciste '+sp.n+' a '+t.toName+' · '+({open:'esperando…',done:'¡te dio '+(bk?bk.n:'?')+'!',no:'lo rechazó',cancel:'cancelado'}[t.status]||'');
    if(t.status==='open'){bt.textContent='Cancelar';bt.className='btn alt';bt.onclick=async()=>{bt.disabled=true;try{await updateDoc(doc(db,'trades',id),{status:'cancel'});await claimTrades();openBichos('cambios')}catch(e){bt.disabled=false;toast('No se pudo')}}}
    else if(!t.claimedFrom){bt.textContent='Recibir';bt.onclick=async()=>{bt.disabled=true;await claimTrades();openBichos('cambios')}}else bt.style.display='none'}
   r.append(tx,bt);tl.append(r)})}
 catch(e){el.innerHTML='<p class="soft">No se pudieron cargar los intercambios.</p>'}}
function answerTrade(id,t){const sp=BSP[t.give.s];const L=(S.bichos||[]);
 open('<span class="tag">🔄 OFERTA DE '+esc(t.fromName).toUpperCase()+'</span><h2 style="margin-top:8px">'+(t.give.sh?'✨ ':'')+sp.n+' Nv '+t.give.lv+'</h2><canvas id="ta" width="300" height="220" style="width:150px;display:block;margin:0 auto"></canvas><p class="soft">'+RARN[sp.rar]+' · tipo '+sp.el+'. Elige cuál de tus bichos le das a cambio:</p><div class="row" id="tpick">'+(L.length?L.map(b=>'<button class="opt" data-id="'+b.id+'">'+(b.sh?'✨':'')+BSP[b.s].n+' Nv '+b.lv+'</button>').join(''):'<span class="soft">No tienes bichos para dar.</span>')+'</div><div class="row"><button class="btn" id="t-ok" style="flex:1" disabled>Aceptar cambio</button><button class="btn alt" id="t-no" style="flex:1">Rechazar</button></div>');
 drawBicho($('#ta').getContext('2d'),sp,150,200,2.2,0,t.give.sh);let sel=null;
 $('#tpick').onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;sel=b.dataset.id;$('#tpick').querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b));$('#t-ok').disabled=false};
 $('#t-no').onclick=async()=>{try{await updateDoc(doc(db,'trades',id),{status:'no'});toast('Rechazado');openBichos('cambios')}catch(e){toast('No se pudo')}};
 $('#t-ok').onclick=async()=>{const mine=(S.bichos||[]).find(x=>x.id===sel);if(!mine)return;$('#t-ok').disabled=true;
  try{const ref=doc(db,'trades',id);await runTransaction(db,async tx=>{const s=(await tx.get(ref)).data();if(!s||s.status!=='open')throw 0;tx.update(ref,{status:'done',back:{id:mine.id,s:mine.s,lv:mine.lv,sh:mine.sh|0}})});
   S.bichos=S.bichos.filter(x=>x.id!==mine.id).concat([Object.assign({},t.give)]);if(S.buddy===mine.id)S.buddy='';if(!(S.dex||[]).includes(t.give.s))S.dex=(S.dex||[]).concat([t.give.s]);scheduleSave();coin();setTimeout(coin,200);toast('🔄 ¡Cambiaste tu '+BSP[mine.s].n+' por '+sp.n+'!');openBichos()}
  catch(e){toast('Esa oferta ya no está disponible');openBichos('cambios')}}}
// recoge lo que te toca de tus ofertas terminadas (máximo 2 por vez para guardar bien)
async function claimTrades(){if(!uid||!registered||claimTrades.busy)return;claimTrades.busy=1;
 try{const q=await getDocs(query(collection(db,'trades'),where('from','==',uid),limit(20)));let n=0;
  for(const d of q.docs){const t=d.data();if(n>=2||t.claimedFrom||t.status==='open')continue;try{await updateDoc(d.ref,{claimedFrom:true})}catch(e){continue}
   const got=t.status==='done'&&t.back?t.back:t.give;S.bichos=(S.bichos||[]).filter(x=>x.id!==got.id).concat([got]);if(!(S.dex||[]).includes(got.s))S.dex=(S.dex||[]).concat([got.s]);n++;
   toast(t.status==='done'?'🔄 ¡'+t.toName+' te dio a '+BSP[got.s].n+'!':'↩️ Regresó tu '+BSP[got.s].n)}
  if(n)scheduleSave()}catch(e){}finally{claimTrades.busy=0}}

/* ======================= EN VIVO (Realtime Database) =======================
   live/{zona}/{uid}: posición de cada jugador en la ciudad (zonas de 1500 px; cada quien escucha 3×3 zonas)
   room/{dueño}/{uid}: quién está dentro de cada casa · inv/{uid}/{de}: invitaciones · fut/{id}: partidos de fútbol */
const ZS=1500, zoneOf=(x,y)=>Math.floor(x/ZS)+'_'+Math.floor(y/ZS);
const OTH=new Map(); let myZone=null, zoneSubs=new Map(), liveOn=false, lastPub=0, lastFull=0, pubBusy=false, MYE={e:'',et:0}, onlineN=0;
const EMOTES=[['wave','👋','Saludar',3],['dance','💃','Bailar',6],['spin','🕺','Breakdance',5],['laugh','😂','Reír',3],['heart','❤️','Amor',3],['clap','👏','Aplaudir',3],['flex','💪','Presumir',3],['cry','😭','Llorar',3],['angry','😡','Enojo',3],['sleep','😴','Dormir',5]];
const EMO=Object.fromEntries(EMOTES.map(e=>[e[0],e]));
const emoActive=(e,et)=>e&&EMO[e]&&Date.now()-et<EMO[e][3]*1000;
function liveData(full){const d={x:Math.round(P.x),y:Math.round(P.y),d:P.dir,m:P.mov?1:0,t:rServerTime()};const np=npcShare();if(np){d.np=np;liveData.np=1}else if(liveData.np){d.np=null;liveData.np=0}
 if(full){Object.assign(d,{n:S.name,l:Object.assign({},S.look,raceL(),{wp:rp().weap}),e:MYE.e||'',et:MYE.et||0,jb:S.job||'',jl:S.job?jlvl(S.job):0,c:compCur()?compCur()[0]:'',lv:rp().lvl,ti:S.tit||'',tr:S.tr&&hasTr(S.tr)?S.tr:'',vh:vehMult()>1?S.vh:'',j:MS?MS.job:'',p:S.pet&&S.pet.out?{k:S.pet.kind,a:S.pet.acc||'',n:S.pet.name}:null,b:buddy()?{s:buddy().s,sh:buddy().sh|0}:null})}return d}
function livePublish(force){if(!rdb||!uid||!registered||mode!=='city'||document.hidden||DG||FUT||inRoom())return;const now=Date.now();
 const z=zoneOf(P.x,P.y);
 if(z!==myZone){const old=myZone;myZone=z;if(liveStop.bz&&liveStop.bz!==z)rRemove(rRef(rdb,'live/'+liveStop.bz+'/'+uid)).catch(()=>{});liveStop.bz=null;if(old)rRemove(rRef(rdb,'live/'+old+'/'+uid)).catch(()=>{});const r=rRef(rdb,'live/'+z+'/'+uid);rOnDisconnect(r).remove().catch(()=>{});rSet(r,liveData(true)).catch(()=>{});lastPub=lastFull=now;liveSubscribe();return}
 const jj=MS?MS.job:'';if(force||jj!==livePublish.j||now-lastFull>15000){livePublish.j=jj;lastFull=lastPub=now;rUpdate(rRef(rdb,'live/'+z+'/'+uid),liveData(true)).catch(()=>{});return}
 if((P.mov&&now-lastPub>180)||(!P.mov&&P.wasMov)||(liveData.np&&now-lastPub>250)){lastPub=now;P.wasMov=P.mov;rUpdate(rRef(rdb,'live/'+z+'/'+uid),liveData(false)).catch(()=>{})}}
function liveSubscribe(){if(!myZone)return;const [zx,zy]=myZone.split('_').map(Number),want=new Set();for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)want.add((zx+i)+'_'+(zy+j));
 zoneSubs.forEach((un,z)=>{if(!want.has(z)){un.forEach(f=>f());zoneSubs.delete(z);OTH.forEach((o,k)=>{if(o.z===z)OTH.delete(k)})}});
 want.forEach(z=>{if(zoneSubs.has(z))return;const r=rRef(rdb,'live/'+z);const put=s=>{if(s.key===uid)return;const v=s.val();if(v&&v.busy){OTH.delete(s.key);return}if(!v||!v.n)return;const o=OTH.get(s.key)||{rx:v.x,ry:v.y,uid:s.key};Object.assign(o,v,{z,seen:Date.now()});OTH.set(s.key,o)};
  zoneSubs.set(z,[rOnChildAdded(r,put),rOnChildChanged(r,put),rOnChildRemoved(r,s=>{const o=OTH.get(s.key);if(o&&o.z===z)OTH.delete(s.key)})])})}
function liveStop(busy){if(!rdb||!uid)return;if(myZone){const r=rRef(rdb,'live/'+myZone+'/'+uid);if(busy){liveStop.bz=myZone;rSet(r,{busy:1,n:S.name,x:-9999,y:-9999,t:rServerTime()}).catch(()=>{})}else rRemove(r).catch(()=>{})}myZone=null;zoneSubs.forEach(un=>un.forEach(f=>f()));zoneSubs.clear();OTH.clear()}
function liveTick(dt){compCity(dt);qTick(dt);vnTick(dt);eggTick();afkTick(dt);trailCity(dt);thiefTick();coinRainTick(dt);OTH.forEach((o,k)=>{const k2=Math.min(1,dt*9),dx=o.x-o.rx,dy=o.y-o.ry;if(Math.hypot(dx,dy)>400){o.rx=o.x;o.ry=o.y}else{o.rx+=dx*k2;o.ry+=dy*k2}o.mv=o.m||Math.hypot(dx,dy)>3;
  if(o.p){o.pfx=o.pfx??o.rx;o.pfy=o.pfy??o.ry;const bb=o.p.k==='bebe';o.pfx+=(o.rx+(bb?o.d*34:-o.d*24)-o.pfx)*Math.min(1,dt*4);o.pfy+=(o.ry+(bb?4:6)-o.pfy)*Math.min(1,dt*4)}
  const ts=o.t||0;if(Date.now()-o.seen>40000&&Date.now()-ts>40000)OTH.delete(k)});livePublish(false);onlineN=OTH.size}
// dibujo con emote (baile, giro, etc.) y burbuja
function drawWithEmote(c,x,y,s,L,t,mov,dir,name,me,e,et,lv,tit){const on=emoActive(e,et),k=(Date.now()-et)/1000;c.save();
 if(on){const W=Math.abs(Math.sin(k*14));CFX={dance:{md:'feliz',m:.4*W},spin:{md:'sorpresa',m:.6},laugh:{md:'feliz',m:Math.abs(Math.sin(k*22))},heart:{md:'feliz'},clap:{md:'feliz',m:.5*W},flex:{md:'enojo'},cry:{md:'triste',m:.3*W,tear:1,k},angry:{md:'enojo',m:.5*W},sleep:{bl:1},wave:{md:'feliz',m:.35*W}}[e]||null}
 if(on&&e==='dance'){c.translate(x+Math.sin(k*9)*6,y-Math.abs(Math.sin(k*9))*8);c.scale(Math.sin(k*4.5)>0?1:-1,1);drawChar(c,0,0,s,L,k*2,1,1,'',0)}
 else if(on&&e==='spin'){c.translate(x,y-20*s);c.rotate(Math.sin(k*3)*Math.PI*(k<4?2:0));c.translate(0,20*s);drawChar(c,0,0,s,L,k,1,dir,'',0)}
 else if(on&&e==='sleep'){c.translate(x,y);c.rotate(-Math.PI/2*Math.min(1,k*3));drawChar(c,0,0,s,L,0,0,dir,'',0)}
 else if(on&&e==='flex'){const p=1+.08*Math.abs(Math.sin(k*6));c.translate(x,y);c.scale(p,p);drawChar(c,0,0,s,L,t,0,dir,'',0)}
 else if(on&&(e==='laugh'||e==='angry')){c.translate(x+Math.sin(k*40)*1.5,y);drawChar(c,0,0,s,L,t,0,dir,'',0)}
 else if(on&&e==='clap'){c.translate(x,y-Math.abs(Math.sin(k*10))*3);drawChar(c,0,0,s,L,t,0,dir,'',0)}
 else drawChar(c,x,y,s,L,t,mov,dir,'',0);
 c.restore();CFX=null;
 if(on&&e==='wave'){c.fillStyle=SKIN[L.skin]||SKIN[0];c.beginPath();c.arc(x+dir*20*s,y-56*s+Math.sin(k*14)*4,5*s,0,7);c.fill()}
 if(name)nameTag(c,name,x,y,s,me,lv,tit);
 if(on){const by=y-(name?92:76)*s-Math.min(1,k*4)*6;c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(x,by,17,0,7);c.fill();c.beginPath();c.moveTo(x-6,by+13);c.lineTo(x,by+22);c.lineTo(x+6,by+13);c.fill();c.font='20px sans-serif';c.textAlign='center';c.fillText(EMO[e][1],x,by+7);
  if(e==='sleep'){c.font='800 14px Poppins,sans-serif';c.fillStyle='#cfe7ff';c.fillText('z z z',x+24,by-14-((k*10)%10))}
  if(e==='dance'||e==='spin'){c.font='16px sans-serif';c.fillText('🎵',x-26,by+4+Math.sin(k*6)*4);c.fillText('🎶',x+26,by-4-Math.sin(k*6)*4)}}}
function liveEnts(c,ents){npcEnts(c,ents);OTH.forEach(o=>{if(!vis(o.rx,o.ry))return;const L=Object.assign({},o.l||{},o.j?{uni:o.j}:{});
 ents.push([o.ry,()=>{if(o.vh&&o.mv)drawVeh(c,o.vh,o.rx,o.ry,o.d||1,T);drawWithEmote(c,o.rx,o.ry-(o.vh&&o.mv?6:0),1,L,T+o.rx,o.vh?0:o.mv,o.d||1,o.n+(o.jb&&JOBS[o.jb]?' '+JOBS[o.jb].ic:''),0,o.e,o.et,o.lv,o.ti);sayDraw(c,o.rx,o.ry,o.uid)}]);
 if(o.p)ents.push([o.pfy,()=>drawPetOut(c,{kind:o.p.k,acc:o.p.a,name:o.p.n,fed:Date.now(),bath:Date.now(),sleep:Date.now(),play:Date.now()},o.pfx,o.pfy,T,o.mv,o.d||1)]);
 if(o.b&&BSP[o.b.s])ents.push([o.ry+10,()=>drawBicho(c,BSP[o.b.s],o.rx+(o.d||1)*30,o.ry+12,.5,T,o.b.sh)])})}
function liveAct(){let n=null,bd=70;OTH.forEach(o=>{const d=Math.hypot(o.rx-P.x,o.ry-P.y);if(d<bd){bd=d;n=o}});if(!n)return null;return{id:'p'+n.uid,label:'👋 '+n.n,fn:()=>openPlayerMenu(n.uid)}}
function doEmote(e){MYE={e,et:Date.now()};snd(700,.06);if(roomOn)roomPublish(true);else livePublish(true);close()}
function openEmotes(back){open('<span class="tag">EMOTES</span><h2 style="margin-top:8px">¿Qué quieres hacer?</h2><p class="soft">Todos los que estén cerca te ven en vivo.</p><div class="items" id="emo">'+EMOTES.map(e=>'<button class="item" data-e="'+e[0]+'" style="border:0;color:var(--ink);cursor:pointer;font:700 15px Poppins;min-height:86px"><div style="font-size:34px">'+e[1]+'</div>'+e[2]+'</button>').join('')+'</div>');
 $('#emo').onclick=ev=>{const b=ev.target.closest('[data-e]');if(!b)return;doEmote(b.dataset.e);if(back)setTimeout(back,50)}}
function openPlayerMenu(pid){const o=OTH.get(pid);if(o)modAdd(pid,o.n||o.name||'');if(!o){if(!DG&&!M.classList.contains('on'))toast('Ese vecino ya se fue');return}
 open('<span class="tag">🟢 EN VIVO</span><h2 style="margin-top:8px" id="pm-n"></h2><canvas id="pm-c" width="300" height="300" style="width:150px;height:150px;display:block;margin:0 auto"></canvas>'
  +'<div class="lbl">Jugar ahora juntos</div><div class="row"><button class="btn" data-g="gato" style="flex:1">❌⭕ Gato</button><button class="btn" data-g="ppt" style="flex:1">✊ Piedra, papel…</button></div><div class="row"><button class="btn" data-g="futbol" style="flex:1">⚽ Fútbol</button><button class="btn" data-g="batalla" style="flex:1">🐛 Batalla</button></div><div class="row"><button class="btn" data-g="duelo" style="flex:1">⚔️ Duelo</button><button class="btn" data-g="coop" style="flex:1">🏰 Mazmorra juntos</button></div><div class="row"><button class="btn" data-g="pinta" style="flex:1;background:#ff4fd8">🎨 Arena de pintura</button></div>'
  +'<div class="lbl">Saludar</div><div class="row" id="pm-e">'+EMOTES.slice(0,6).map(e=>'<button class="opt" data-e="'+e[0]+'" style="font-size:18px">'+e[1]+'</button>').join('')+'</div>'
  +'<div class="row"><button class="btn alt" id="pm-m" style="flex:1">💬 Mensaje</button></div><div class="row"><button class="btn alt" id="pm-h" style="flex:1">🏠 Ver su casa</button><button class="btn alt" id="pm-r" style="flex:1">🎯 Retos</button></div>');
 $('#pm-n').textContent=o.n;const g=$('#pm-c').getContext('2d');drawChar(g,150,280,3,o.l||{},0,0,1,'',0);
 SH.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>sendInvite(pid,o.n,b.dataset.g));
 $('#pm-e').onclick=ev=>{const b=ev.target.closest('[data-e]');if(b)doEmote(b.dataset.e)};
 $('#pm-m').onclick=()=>openChat('p',pid,o.n);$('#pm-h').onclick=()=>openHouse(pid,o.n);$('#pm-r').onclick=()=>{openRetos();setTimeout(()=>{const i=$('#r-nick');if(i)i.value=o.n},50)}}
/* invitaciones en vivo */
async function sendInvite(to,toName,g){if(!rdb)return;if(g==='duelo'||g==='coop'){netInvite(g==='duelo'?'duel':'coop',to,toName);return}if(g==='pinta'){pbInvite(to,toName);return}
 try{if(g==='batalla'){if(!(S.bichos||[]).length){toast('Primero atrapa bichos');return}const id=await batInviteCreate();await rSet(rRef(rdb,'inv/'+to+'/'+uid),{n:S.name,g,id,t:Date.now()});toast('🐛 Invitaste a '+toName+' a una batalla');batLive(id,'a');return}
  if(g==='futbol'){const id=await futCreate();await rSet(rRef(rdb,'inv/'+to+'/'+uid),{n:S.name,g,id,t:Date.now()});toast('⚽ Invitaste a '+toName);return}
  stopLive();open('<span class="tag">EN VIVO</span><h2 style="margin-top:8px">'+(g==='gato'?'Gato':'Piedra, papel o tijera')+'</h2><div id="lv"><p class="soft">Invitando a '+esc(toName)+'…</p></div>');
  const base={type:g,a:uid,aName:S.name,b:null,bName:'',status:'waiting',turn:'a',winner:'',created:serverTimestamp(),updated:serverTimestamp()};if(g==='gato')base.board=[0,0,0,0,0,0,0,0,0];else Object.assign(base,{ca:'',cb:'',sa:0,sb:0,last:''});
  const ref=await addDoc(collection(db,'matches'),base);live={type:g,unsub:null,status:'waiting',waitId:ref.id,invName:toName};watch(ref.id,g);
  await rSet(rRef(rdb,'inv/'+to+'/'+uid),{n:S.name,g,id:ref.id,t:Date.now()})}
 catch(e){toast('No se pudo invitar')}}
let invUnsub=null;const invSeen=new Set();
function listenInvites(){if(!rdb||!uid||invUnsub)return;invUnsub=rOnChildAdded(rRef(rdb,'inv/'+uid),s=>{const v=s.val(),from=s.key;if(!v||Date.now()-v.t>90000||invSeen.has(from+v.t)){rRemove(s.ref).catch(()=>{});return}invSeen.add(from+v.t);showInvite(from,v,s.ref)})}
function showInvite(from,v,r){const name={gato:'Gato',ppt:'Piedra, papel o tijera',futbol:'un partido de fútbol ⚽',batalla:'una batalla de bichos 🐛',duelo:'un duelo ⚔️',coop:'una mazmorra en equipo 🏰',pinta:'la Arena de pintura 🎨'}[v.g]||v.g;snd(880,.1);setTimeout(()=>snd(1100,.12),120);
 const bx=document.createElement('div');bx.className='invb';bx.innerHTML='<b></b><div class="row" style="margin:8px 0 0"><button class="btn" style="flex:1;min-height:44px">Aceptar</button><button class="btn alt" style="flex:1;min-height:44px">No</button></div>';
 bx.querySelector('b').textContent='🎮 '+v.n+' te invita a '+name;$('#app').append(bx);const kill=()=>{bx.remove();rRemove(r).catch(()=>{})};const tm=setTimeout(kill,25000);
 const [ok,no]=bx.querySelectorAll('button');no.onclick=()=>{clearTimeout(tm);kill()};
 ok.onclick=()=>{clearTimeout(tm);kill();if(DG){toast('Sal de la mazmorra primero');return}if(v.g==='duelo'||v.g==='coop'){netAccept(v);return}if(v.g==='pinta'){pblLeave();pbJoin(v.id);return}if(v.g==='futbol')futJoin(v.id);else if(v.g==='batalla'){if(!(S.bichos||[]).length){toast('No tienes bichos para pelear');return}rUpdate(rRef(rdb,'bat/'+v.id),{b:uid,bn:S.name}).then(()=>batLive(v.id,'b')).catch(()=>toast('Esa batalla ya no está'))}else joinMatch(v.id,v.g)}}
async function joinMatch(id,type){stopLive();open('<span class="tag">EN VIVO</span><h2 style="margin-top:8px">'+(type==='gato'?'Gato':'Piedra, papel o tijera')+'</h2><div id="lv"><p class="soft">Entrando…</p></div>');
 live={type,unsub:null,status:'searching'};const me=live;const ref=doc(db,'matches',id);
 try{await runTransaction(db,async tx=>{const s=await tx.get(ref);const x=s.data();if(!x||x.status!=='waiting'||x.b)throw 0;tx.update(ref,{b:uid,bName:S.name,status:'playing',updated:serverTimestamp()})});if(live===me)watch(id,type)}
 catch(e){const lv=$('#lv');if(lv)lv.innerHTML='<p class="soft">La partida ya no está disponible.</p>'}}

/* ======================= DENTRO DE LAS CASAS (en vivo) ======================= */
let roomOn=null,roomSubs=[],ROOM=new Map(),HP={x:320,y:720,dir:1,mov:0},houseMode='walk',HJOY=null,roomLast=0;
const furnBlock=(x,y)=>(house&&house.items||[]).some(i=>{const f=FURN[i.k];if(!f||i.k==='alfombra')return false;return x>i.x*CELL+8&&x<(i.x+f[2])*CELL-8&&y>i.y*CELL+20&&y<(i.y+f[3])*CELL-4});
function roomEnter(owner){roomLeave();if(!rdb||!uid||!registered)return;roomOn=owner;HP={x:RC*CELL/2,y:RR*CELL-60,dir:1,mov:0};const r=rRef(rdb,'room/'+owner);
 const me=rRef(rdb,'room/'+owner+'/'+uid);rOnDisconnect(me).remove().catch(()=>{});roomPublish(true);
 const put=s=>{if(s.key===uid)return;const v=s.val();if(!v)return;const o=ROOM.get(s.key)||{rx:v.x,ry:v.y};Object.assign(o,v);ROOM.set(s.key,o)};
 roomSubs=[rOnChildAdded(r,put),rOnChildChanged(r,put),rOnChildRemoved(r,s=>ROOM.delete(s.key))]}
function roomLeave(){if(roomOn&&rdb)rRemove(rRef(rdb,'room/'+roomOn+'/'+uid)).catch(()=>{});roomSubs.forEach(f=>f());roomSubs=[];ROOM.clear();roomOn=null;HJOY=null}
function roomPublish(full){if(!roomOn)return;roomLast=Date.now();const d={x:Math.round(HP.x),y:Math.round(HP.y),d:HP.dir,m:HP.mov?1:0};if(full)Object.assign(d,{n:S.name,l:S.look,e:MYE.e||'',et:MYE.et||0});
 (full?rSet:rUpdate)(rRef(rdb,'room/'+roomOn+'/'+uid),full?d:d).catch(()=>{})}
function roomTick(dt){if(!roomOn)return;let mx=0,my=0;if(HJOY){mx=HJOY.dx;my=HJOY.dy}const K=keys;mx+=(K.ArrowRight||K.d?1:0)-(K.ArrowLeft||K.a?1:0);my+=(K.ArrowDown||K.s?1:0)-(K.ArrowUp||K.w?1:0);const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}
 HP.mov=m>.12;if(HP.mov){const sp=260,nx=HP.x+mx*sp*dt,ny=HP.y+my*sp*dt,ok=(x,y)=>x>40&&x<RC*CELL-40&&y>70&&y<RR*CELL-30&&!furnBlock(x,y);if(Math.abs(mx)>.05)HP.dir=mx>0?1:-1;if(ok(nx,ny)){HP.x=nx;HP.y=ny}else if(ok(nx,HP.y))HP.x=nx;else if(ok(HP.x,ny))HP.y=ny}
 if((HP.mov&&Date.now()-roomLast>180)||(!HP.mov&&HP.was)){roomPublish(false)}HP.was=HP.mov;
 ROOM.forEach(o=>{o.rx+=(o.x-o.rx)*Math.min(1,dt*9);o.ry+=(o.y-o.ry)*Math.min(1,dt*9);o.mv=o.m})}
function drawRoomPeople(g,t){const L=[];if(roomOn)L.push([HP.y,()=>drawWithEmote(g,HP.x,HP.y,1.7,Object.assign({},S.look,raceL()),t,HP.mov,HP.dir,S.name,1,MYE.e,MYE.et)]);
 ROOM.forEach(o=>L.push([o.ry,()=>drawWithEmote(g,o.rx,o.ry,1.7,o.l||{},t+o.rx,o.mv,o.d||1,o.n,0,o.e,o.et)]));L.sort((a,b)=>a[0]-b[0]).forEach(e=>e[1]())}
function roomJoystick(cv2){const pos=e=>{const r=cv2.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv2.addEventListener('pointerdown',e=>{if(houseMode!=='walk'||HJOY)return;const p=pos(e);HJOY={id:e.pointerId,x:p[0],y:p[1],dx:0,dy:0};try{cv2.setPointerCapture(e.pointerId)}catch(_){}});
 cv2.addEventListener('pointermove',e=>{if(!HJOY||HJOY.id!==e.pointerId)return;const p=pos(e);let dx=p[0]-HJOY.x,dy=p[1]-HJOY.y;const m=Math.hypot(dx,dy),mx=40;if(m>mx){dx=dx/m*mx;dy=dy/m*mx}HJOY.dx=dx/mx;HJOY.dy=dy/mx});
 const up=e=>{if(HJOY&&HJOY.id===e.pointerId)HJOY=null};cv2.addEventListener('pointerup',up);cv2.addEventListener('pointercancel',up)}

function emoteInline(){let bar=$('#emobar');if(bar){bar.remove();return}bar=document.createElement('div');bar.id='emobar';bar.className='row';bar.innerHTML=EMOTES.map(e=>'<button class="opt" data-e="'+e[0]+'" style="font-size:20px">'+e[1]+'</button>').join('');$('#hctl').prepend(bar);bar.onclick=ev=>{const b=ev.target.closest('[data-e]');if(!b)return;MYE={e:b.dataset.e,et:Date.now()};snd(700,.06);roomPublish(true)}}
/* ======================= FÚTBOL EN VIVO (2 a 4 jugadores) =======================
   El anfitrión simula el balón y los bots; cada jugador manda su posición y sus patadas. */
const FW=560,FH=860,GW=180,PR=22,BR=13,FUTLEN=90;
let FUT=null;
async function futCreate(){if(FUT)futLeave();const r=rPush(rRef(rdb,'fut'));const id=r.key;
 await rSet(r,{host:uid,st:'lobby',created:Date.now(),sc:{a:0,b:0},b:{x:FW/2,y:FH/2,vx:0,vy:0},pl:{[uid]:{n:S.name,l:S.look,tm:0,x:FW/2,y:FH-140}}});
 rOnDisconnect(r).remove().catch(()=>{});const lb=rRef(rdb,'futlobby/'+id);await rSet(lb,{h:uid,n:S.name,c:1,t:Date.now()});rOnDisconnect(lb).remove().catch(()=>{});
 futOpen(id);return id}
async function futJoin(id){try{const s=await rGet(rRef(rdb,'fut/'+id));const v=s.val();if(!v||v.st!=='lobby'){toast('Ese partido ya empezó o terminó');return}
  const pl=v.pl||{},n=Object.keys(pl).length;if(n>=4){toast('El partido ya está lleno (4)');return}
  const t0=Object.values(pl).filter(p=>p.tm===0).length,tm=t0<=n-t0?0:1;const me=rRef(rdb,'fut/'+id+'/pl/'+uid);rOnDisconnect(me).remove().catch(()=>{});
  await rSet(me,{n:S.name,l:S.look,tm,x:FW/2,y:tm?140:FH-140});futOpen(id)}catch(e){toast('No se pudo entrar al partido')}}
function futOpen(id){close();if(FUT)futLeave(1);if(mode==='city')liveStop(true);
 const ov=document.createElement('div');ov.id='fut';ov.style.cssText='position:absolute;inset:0;z-index:25;background:#0b0810;touch-action:none;user-select:none;-webkit-user-select:none';
 ov.innerHTML='<canvas id="fc" style="position:absolute;inset:0;width:100%;height:100%"></canvas><div style="position:absolute;top:10px;left:10px;right:10px;display:flex;gap:8px;align-items:center;pointer-events:none"><span class="pill" id="f-sc" style="flex:1;justify-content:center;font-size:16px">⚽</span><button class="pill" id="f-exit" style="border:0;color:var(--ink);font:700 13px Poppins;pointer-events:auto;cursor:pointer">Salir</button></div>'
  +'<button id="f-kick" style="position:absolute;right:22px;bottom:34px;width:96px;height:96px;border-radius:50%;border:0;background:rgba(255,93,93,.9);color:#fff;font:800 15px Poppins;box-shadow:0 6px 0 #b83a3a">PATEAR</button>'
  +'<div id="f-lobby" style="position:absolute;left:12px;right:12px;bottom:20px;background:var(--card);border-radius:20px;padding:16px;display:none"></div><div id="f-msg" style="position:absolute;left:0;right:0;top:36%;text-align:center;font:800 40px Poppins;color:#fff;text-shadow:0 4px 12px #000;pointer-events:none"></div>';
 $('#app').append(ov);const cv=$('#fc'),g=cv.getContext('2d');
 FUT={id,ov,cv,g,me:{x:FW/2,y:FH-140,vx:0,vy:0,dir:1,mov:0},data:null,rend:{},ball:{x:FW/2,y:FH/2,vx:0,vy:0},lastSend:0,lastBall:0,joy:null,keys:{},kq:[],kSeen:{},bots:{},last:performance.now(),host:false,ended:false,goalT:0,lastSc:'0-0',unsub:null};
 const F=FUT;const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(LITE()?1:1.5,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;F.sc=Math.min(cv.width/FW,cv.height/(FH+60));F.ox=(cv.width-FW*F.sc)/2;F.oy=(cv.height-FH*F.sc)/2+20*d};fit();F.ro=new ResizeObserver(fit);F.ro.observe(cv);
 cv.addEventListener('pointerdown',e=>{if(F.joy)return;F.joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{const j=F.joy;if(!j||j.id!==e.pointerId)return;let dx=e.clientX-j.x,dy=e.clientY-j.y;const m=Math.hypot(dx,dy);if(m>60){dx=dx/m*60;dy=dy/m*60}j.dx=dx/60;j.dy=dy/60});
 const up=e=>{if(F.joy&&F.joy.id===e.pointerId)F.joy=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 $('#f-kick').addEventListener('pointerdown',e=>{e.preventDefault();futKick()});
 F.kd=e=>{const k=e.key.toLowerCase();F.keys[k]=1;if(k===' '||k==='j')futKick()};F.ku=e=>{F.keys[e.key.toLowerCase()]=0};addEventListener('keydown',F.kd);addEventListener('keyup',F.ku);
 $('#f-exit').onclick=()=>futLeave();
 F.unsub=rOnValue(rRef(rdb,'fut/'+id),s=>{if(FUT!==F)return;const v=s.val();if(!v){if(!F.ended){toast('El partido terminó');futLeave(1)}return}F.data=v;F.host=v.host===uid;
  const mine=v.pl&&v.pl[uid];if(!mine&&!F.joinedOnce){}if(mine)F.joinedOnce=1;else if(F.joinedOnce&&!F.ended){toast('Saliste del partido');futLeave(1);return}
  if(!F.host&&v.b){F.ball.tx=v.b.x;F.ball.ty=v.b.y;F.ball.vx=v.b.vx;F.ball.vy=v.b.vy}
  if(F.host&&v.pl)Object.entries(v.pl).forEach(([k,p])=>{if(p.k&&p.k.t&&F.kSeen[k]!==p.k.t){F.kSeen[k]=p.k.t;F.kq.push([k,p.k])}});
  const sc=(v.sc?v.sc.a:0)+'-'+(v.sc?v.sc.b:0);if(sc!==F.lastSc&&v.st==='play'){F.lastSc=sc;F.goalT=1.6;snd(900,.2,'square',.06);setTimeout(()=>snd(1200,.3,'square',.06),180)}
  if(v.st==='play'&&!F.started){F.started=1;const mp=v.pl[uid];if(mp){F.me.x=mp.x;F.me.y=mp.y}}
  if(v.st==='end'&&!F.ended)futEnd(v);futLobbyUI()});
 requestAnimationFrame(futLoop)}
function futLobbyUI(){const F=FUT;if(!F||!F.data)return;const v=F.data,el=$('#f-lobby');if(!el)return;if(v.st!=='lobby'){el.style.display='none';return}el.style.display='block';
 const pl=Object.entries(v.pl||{});el.innerHTML='<b style="font-size:18px">⚽ Sala del partido ('+pl.length+'/4)</b><p class="soft" style="margin:4px 0 8px">Partido de '+FUTLEN+' segundos. Invita vecinos tocándolos en la ciudad, o juega contra bots.</p>'
  +'<div class="rk" style="margin:6px 0">'+pl.map(([k,p])=>'<div class="rrow" style="grid-template-columns:16px minmax(0,1fr)"><span class="dot" style="background:'+(p.tm?'#59a7ff':'#ff7a6e')+'"></span><span>'+esc(p.n)+(k===v.host?' 👑':'')+(k.startsWith('bot')?' 🤖':'')+'</span></div>').join('')+'</div>'
  +'<div class="row"><button class="btn alt" id="fl-tm" style="flex:1">Cambiar de equipo</button>'+(F.host?'<button class="btn alt" id="fl-bot" style="flex:1"'+(pl.length>=4?' disabled':'')+'>+ Bot normal</button><button class="btn alt" id="fl-bot2" style="flex:1"'+(pl.length>=4?' disabled':'')+'>+ Bot difícil</button>':'')+'</div>'
  +(F.host?'<button class="btn" id="fl-go" style="width:100%"'+(pl.length<2?' disabled':'')+'>'+(pl.length<2?'Esperando jugadores…':'¡Empezar partido!')+'</button>':'<p class="soft" style="text-align:center">Esperando a que el anfitrión empiece…</p>');
 $('#fl-tm').onclick=()=>{const p=v.pl[uid];if(p)rUpdate(rRef(rdb,'fut/'+F.id+'/pl/'+uid),{tm:p.tm?0:1,y:p.tm?FH-140:140}).catch(()=>{})};
 if(F.host){const addBot=lvl=>{const n=Object.keys(v.pl).length;if(n>=4)return;const t0=Object.values(v.pl).filter(p=>p.tm===0).length,tm=t0<=n-t0?0:1,id='bot'+n+Date.now()%1000;rSet(rRef(rdb,'fut/'+F.id+'/pl/'+id),{n:(lvl==='h'?'😈 ':'🙂 ')+['Robotín','Chatarra','Tornillo'][n%3],l:{skin:1,shirt:6,hair:1,hcol:0,acc:'gafasneon',sex:0},tm,x:FW/2+(Math.random()-.5)*100,y:tm?140:FH-140,bot:1,bl:lvl}).catch(()=>{})};$('#fl-bot').onclick=()=>addBot('n');$('#fl-bot2').onclick=()=>addBot('h');
  $('#fl-go').onclick=()=>{const pls=Object.entries(v.pl);const up={st:'play',te:Date.now()+FUTLEN*1000,sc:{a:0,b:0},b:{x:FW/2,y:FH/2,vx:0,vy:0}};let i0=0,i1=0;pls.forEach(([k,p])=>{const i=p.tm?i1++:i0++;up['pl/'+k+'/x']=FW/2+(i?110:-50)+(p.tm?0:0);up['pl/'+k+'/y']=p.tm?160+i*60:FH-160-i*60});
   const has=new Set(pls.map(([,p])=>p.tm));rUpdate(rRef(rdb,'fut/'+F.id),up).catch(()=>{});rRemove(rRef(rdb,'futlobby/'+F.id)).catch(()=>{});F.ball={x:FW/2,y:FH/2,vx:0,vy:0}}}
 if(F.host)rUpdate(rRef(rdb,'futlobby/'+F.id),{c:pl.length,t:Date.now()}).catch(()=>{})}
function futKick(){const F=FUT;if(!F||!F.data||F.data.st!=='play')return;const me=F.me,tm=(F.data.pl[uid]||{}).tm|0;let ax=me.mx||0,ay=me.my||0;if(Math.hypot(ax,ay)<.2){ax=0;ay=tm?1:-1}
 snd(300,.06,'triangle',.06);me.kickT=.2;if(F.host)F.kq.push([uid,{t:Date.now(),x:ax,y:ay}]);else rUpdate(rRef(rdb,'fut/'+F.id+'/pl/'+uid),{k:{t:Date.now(),x:+ax.toFixed(2),y:+ay.toFixed(2)}}).catch(()=>{})}
function futLoop(now){const F=FUT;if(!F)return;const dt=Math.min(.033,(now-F.last)/1000);F.last=now;const v=F.data;
 if(v&&v.st==='play'){const me=F.me;let mx=0,my=0;if(F.joy){mx=F.joy.dx;my=F.joy.dy}const K=F.keys;mx+=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0);my+=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0);const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}
  me.mx=mx;me.my=my;me.mov=m>.1;if(Math.abs(mx)>.05)me.dir=mx>0?1:-1;me.x=Math.max(PR+8,Math.min(FW-PR-8,me.x+mx*230*dt));me.y=Math.max(PR+8,Math.min(FH-PR-8,me.y+my*230*dt));me.kickT=Math.max(0,(me.kickT||0)-dt);
  if(now-F.lastSend>100){F.lastSend=now;rUpdate(rRef(rdb,'fut/'+F.id+'/pl/'+uid),{x:Math.round(me.x),y:Math.round(me.y),m:me.mov?1:0,d:me.dir}).catch(()=>{})}
  if(F.host)futSim(dt,now);else{const b=F.ball;if(b.tx!==undefined){b.x+=(b.tx-b.x)*Math.min(1,dt*12);b.y+=(b.ty-b.y)*Math.min(1,dt*12);b.tx+=b.vx*dt;b.ty+=b.vy*dt}}}
 Object.entries((v&&v.pl)||{}).forEach(([k,p])=>{if(k===uid)return;const r=F.rend[k]||(F.rend[k]={x:p.x,y:p.y});r.x+=(p.x-r.x)*Math.min(1,dt*10);r.y+=(p.y-r.y)*Math.min(1,dt*10);r.mov=p.m||p.bot});
 F.goalT=Math.max(0,F.goalT-dt);futDraw();requestAnimationFrame(futLoop)}
function futPlayers(){const F=FUT,v=F.data,L=[];Object.entries(v.pl||{}).forEach(([k,p])=>{const pos=k===uid?F.me:(F.host&&p.bot?F.bots[k]||(F.bots[k]={x:p.x,y:p.y,vx:0,vy:0}):F.rend[k]||p);L.push({k,p,x:pos.x,y:pos.y,tm:p.tm|0})});return L}
function futSim(dt,now){const F=FUT,v=F.data,b=F.ball;
 // bots: corren al balón y patean hacia la portería rival
 Object.entries(v.pl||{}).forEach(([k,p])=>{if(!p.bot)return;const B=F.bots[k]||(F.bots[k]={x:p.x,y:p.y});const hard=p.bl==='h',gy=p.tm?FH:0;B.rt=(B.rt||0)-dt;if(B.rt<=0||B.tx===undefined){B.rt=hard?.08:.45;B.tx=b.x+(b.x-FW/2)*.05+(hard?0:(Math.random()-.5)*50);B.ty=b.y+(p.tm?-22:22)}const tx=B.tx,ty=B.ty;const dx=tx-B.x,dy=ty-B.y,d=Math.hypot(dx,dy)||1,sp=hard?175:115;B.x+=dx/d*Math.min(d,sp*dt);B.y+=dy/d*Math.min(d,sp*dt);
  if(Math.hypot(b.x-B.x,b.y-B.y)<PR+BR+6&&(!B.kt||now-B.kt>(hard?700:1500))){B.kt=now;const ax=FW/2-b.x+(Math.random()-.5)*(hard?120:300),ay=gy-b.y,q=Math.hypot(ax,ay)||1,pw=hard?560:400;b.vx=ax/q*pw;b.vy=ay/q*pw}});
 // patadas
 const PL=futPlayers();F.kq.splice(0).forEach(([k,kk])=>{const p=PL.find(q=>q.k===k);if(!p)return;if(Math.hypot(b.x-p.x,b.y-p.y)<PR+BR+26){const q=Math.hypot(kk.x,kk.y)||1;b.vx=kk.x/q*640+(b.x-p.x)*2;b.vy=kk.y/q*640+(b.y-p.y)*2}});
 // choques jugador-balón (conducir)
 PL.forEach(p=>{const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy)||1;if(d<PR+BR){const push=(PR+BR-d);b.x+=dx/d*push;b.y+=dy/d*push;b.vx+=dx/d*180;b.vy+=dy/d*180}});
 b.x+=b.vx*dt;b.y+=b.vy*dt;const fr=Math.pow(.45,dt);b.vx*=fr;b.vy*=fr;
 const gl=FW/2-GW/2,gr=FW/2+GW/2;
 if(b.x<BR){b.x=BR;b.vx=Math.abs(b.vx)*.8}if(b.x>FW-BR){b.x=FW-BR;b.vx=-Math.abs(b.vx)*.8}
 let goal=null;if(b.y<BR){if(b.x>gl&&b.x<gr)goal='a';else{b.y=BR;b.vy=Math.abs(b.vy)*.8}}if(b.y>FH-BR){if(b.x>gl&&b.x<gr)goal='b';else{b.y=FH-BR;b.vy=-Math.abs(b.vy)*.8}}
 const ended=Date.now()>=(v.te||0);
 if(goal){const sc=Object.assign({a:0,b:0},v.sc);sc[goal]++;F.ball={x:FW/2,y:FH/2,vx:0,vy:0};rUpdate(rRef(rdb,'fut/'+F.id),{sc,b:F.ball}).catch(()=>{});F.lastBall=now;return}
 if(ended&&!F.endSent){F.endSent=1;rUpdate(rRef(rdb,'fut/'+F.id),{st:'end'}).catch(()=>{});setTimeout(()=>{rRemove(rRef(rdb,'fut/'+F.id)).catch(()=>{})},12000);return}
 if(now-F.lastBall>70){F.lastBall=now;const up={b:{x:Math.round(b.x),y:Math.round(b.y),vx:Math.round(b.vx),vy:Math.round(b.vy)}};Object.entries(F.bots).forEach(([k,B])=>{if(v.pl[k]){up['pl/'+k+'/x']=Math.round(B.x);up['pl/'+k+'/y']=Math.round(B.y)}});rUpdate(rRef(rdb,'fut/'+F.id),up).catch(()=>{})}}
function futDraw(){const F=FUT,g=F.g,v=F.data;g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b0810';g.fillRect(0,0,F.cv.width,F.cv.height);g.setTransform(F.sc,0,0,F.sc,F.ox,F.oy);
 for(let i=0;i<10;i++){g.fillStyle=i%2?'#2f7d50':'#368a59';g.fillRect(0,i*FH/10,FW,FH/10)}
 g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=4;g.strokeRect(6,6,FW-12,FH-12);g.beginPath();g.moveTo(6,FH/2);g.lineTo(FW-6,FH/2);g.stroke();g.beginPath();g.arc(FW/2,FH/2,70,0,7);g.stroke();
 g.strokeRect(FW/2-130,6,260,110);g.strokeRect(FW/2-130,FH-116,260,110);
 g.fillStyle='rgba(255,255,255,.9)';g.fillRect(FW/2-GW/2,-14,GW,16);g.fillRect(FW/2-GW/2,FH-2,GW,16);g.fillStyle='#ff7a6e';g.fillRect(FW/2-GW/2,-18,GW,5);g.fillStyle='#59a7ff';g.fillRect(FW/2-GW/2,FH+12,GW,5);
 if(!v){g.font='800 30px Poppins';g.fillStyle='#fff';g.textAlign='center';g.fillText('Conectando…',FW/2,FH/2);return}
 const L=futPlayers().sort((a,b)=>a.y-b.y),b=F.ball;
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(b.x+3,b.y+8,BR,5,0,0,7);g.fill();
 L.forEach(p=>{g.strokeStyle=p.tm?'#59a7ff':'#ff7a6e';g.lineWidth=5;g.beginPath();g.ellipse(p.x,p.y,24,9,0,0,7);g.stroke();const me=p.k===uid;
  drawChar(g,p.x,p.y,1.25,Object.assign({},p.p.l||{},{shirt:p.tm?3:0}),performance.now()/1000+p.x,me?F.me.mov:(F.rend[p.k]||{}).mov,me?F.me.dir:(p.p.d||1),p.p.n,me)});
 g.fillStyle='#fff';g.beginPath();g.arc(b.x,b.y,BR,0,7);g.fill();g.fillStyle='#2b2236';g.beginPath();g.arc(b.x-3,b.y-3,4.5,0,7);g.arc(b.x+5,b.y+3,3,0,7);g.fill();
 if(F.joy){g.setTransform(1,0,0,1,0,0);const r=F.cv.getBoundingClientRect(),k=F.cv.width/r.width,jx=(F.joy.x-r.left)*k,jy=(F.joy.y-r.top)*k;g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(jx,jy,60*k,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(jx+F.joy.dx*60*k,jy+F.joy.dy*60*k,26*k,0,7);g.fill()}
 const sc=v.sc||{a:0,b:0},tl=v.st==='play'?Math.max(0,Math.ceil(((v.te||0)-Date.now())/1000)):FUTLEN;const el=$('#f-sc');if(el)el.innerHTML='<span style="color:#ff7a6e">● '+sc.a+'</span>&nbsp;–&nbsp;<span style="color:#59a7ff">'+sc.b+' ●</span>&nbsp;&nbsp;⏱ '+tl+'s';
 const m=$('#f-msg');if(m)m.textContent=F.goalT>0?'¡GOOOL!':v.st==='lobby'?'':''}
function futEnd(v){const F=FUT;F.ended=1;const tm=((v.pl||{})[uid]||{}).tm|0,sc=v.sc||{a:0,b:0},mine=tm?sc.b:sc.a,his=tm?sc.a:sc.b,res=mine>his?'win':mine<his?'lose':'draw';
 const bots=Object.values(v.pl||{}).some(p=>p.bot),humans=Object.values(v.pl||{}).filter(p=>!p.bot).length;
 let coins=bots&&humans<2?{win:10,draw:5,lose:2}[res]:{win:30,draw:15,lose:5}[res],pts=bots&&humans<2?0:{win:30,draw:15,lose:0}[res];
 const g=earn(coins);S.pts+=pts;if(res==='win'&&humans>=2)stAdd('fw',1);addXP(res==='win'?25:res==='draw'?12:6,1);hud();scheduleSave();if(res==='win'){coin();setTimeout(coin,200)}
 const box=document.createElement('div');box.style.cssText='position:absolute;inset:0;display:flex;align-items:flex-end;background:rgba(10,5,18,.6);z-index:3';
 box.innerHTML='<div class="sheet"><h2>'+({win:'🏆 ¡Ganaron!',lose:'Perdieron esta vez',draw:'🤝 Empate'}[res])+'</h2><p style="font-size:22px;font-weight:800">'+mine+' – '+his+'</p><p class="soft">+'+g+' monedas'+(pts?' · +'+pts+' puntos para '+bInfo().n:'')+'</p><button class="btn" id="fe-go" style="width:100%">Volver a la ciudad</button></div>';
 F.ov.append(box);$('#fe-go').onclick=()=>futLeave(1)}
function futLeave(silent){const F=FUT;if(!F)return;FUT=null;try{F.unsub&&F.unsub()}catch(e){}removeEventListener('keydown',F.kd);removeEventListener('keyup',F.ku);F.ro.disconnect();F.ov.remove();
 if(rdb){if(F.host){rRemove(rRef(rdb,'fut/'+F.id)).catch(()=>{});rRemove(rRef(rdb,'futlobby/'+F.id)).catch(()=>{})}else rRemove(rRef(rdb,'fut/'+F.id+'/pl/'+uid)).catch(()=>{})}
 if(mode==='city'){myZone=null;livePublish(true)}}
async function openFutLobbies(){open('<span class="tag">⚽ ESTADIO</span><h2 style="margin-top:8px">Partido rápido</h2><p class="soft">Partidos de 90 segundos de 2 a 4 jugadores, en vivo. Ganar da monedas y puntos para tu barrio.</p><button class="btn" id="fz-new" style="width:100%">Crear partido</button><div class="lbl">Partidos esperando jugadores</div><div class="rk" id="fz-l"><p class="soft">Buscando…</p></div><button class="btn alt" id="fz-pen" style="width:100%">🥅 Tanda de penales (solo)</button>');
 $('#fz-new').onclick=()=>futCreate().catch(()=>toast('No se pudo crear el partido'));$('#fz-pen').onclick=()=>openStadium();
 try{const s=await rGet(rRef(rdb,'futlobby'));const L=Object.entries(s.val()||{}).filter(([k,x])=>Date.now()-x.t<120000&&x.c<4);const el=$('#fz-l');if(!el)return;
  el.innerHTML=L.length?'':'<p class="soft">No hay partidos ahorita. ¡Crea uno e invita a alguien!</p>';
  L.forEach(([k,x])=>{const r=document.createElement('div');r.className='rrow';r.style.gridTemplateColumns='minmax(0,1fr) auto';const t=document.createElement('span');t.textContent='Partido de '+x.n+' ('+x.c+'/4)';const b=document.createElement('button');b.className='btn';b.style.cssText='min-height:40px;padding:4px 14px;font-size:13px';b.textContent='Unirme';b.onclick=()=>futJoin(k);r.append(t,b);el.append(r)})}
 catch(e){const el=$('#fz-l');if(el)el.innerHTML='<p class="soft">No se pudo cargar.</p>'}}

/* ======================= PODERES DE MAZMORRA ======================= */
const POW={onda:{n:'Onda expansiva',ic:'💥',p:800,cd:6,d:'Golpe en área que empuja a todos los que estén cerca'},
 cura:{n:'Curación',ic:'💚',p:1200,cd:14,d:'Recuperas 35% de tu vida'},
 escudo:{n:'Escudo mágico',ic:'🛡️',p:1500,cd:16,d:'3 segundos sin recibir daño'},
 hielo:{n:'Nova de hielo',ic:'❄️',p:2500,cd:10,d:'Congela a los enemigos cercanos 3 segundos'},
 meteoros:{n:'Lluvia de meteoros',ic:'☄️',p:4000,cd:14,d:'8 meteoros caen sobre los enemigos'},
 cadena:{n:'Rayo en cadena',ic:'⚡',p:6000,cd:9,d:'Un rayo salta entre 6 enemigos'},
 torbellino:{n:'Torbellino',ic:'🌪️',p:9000,cd:15,d:'Giras 4 segundos golpeando todo alrededor'},
 dragon:{n:'Furia del Dragón',ic:'🐉',usd:'6.99',cd:22,prem:1,d:'Invocas un dragón 10 segundos: quema a todos con fuego y te va curando. El poder más fuerte del juego'}};
const hasPow=k=>!!POW[k]&&(POW[k].prem?(S.prem||[]).includes(k):(rp().sk||[]).includes(k));
function powCards(el,back){const r=rp(),eq=r.eq||[];
 el.innerHTML='<p class="soft">Equipa hasta 3 poderes. En la mazmorra salen como botones arriba de ATACAR (o teclas 1, 2 y 3).</p><div class="items">'+Object.entries(POW).map(([k,v])=>{const own=hasPow(k),on=eq.includes(k);
  return '<div class="item" style="'+(v.prem?'border:2px solid var(--gold);background:linear-gradient(160deg,#3a2a10,#1a1226)':'')+'"><div style="font-size:40px">'+v.ic+'</div>'+(v.prem?'<span class="tag" style="font-size:11px">PREMIUM</span>':'')+'<b>'+v.n+'</b><span class="soft" style="font-size:12px;display:block">'+v.d+' · recarga '+v.cd+' s</span>'
   +'<button class="btn'+(own?' alt':'')+'" data-p="'+k+'">'+(own?(on?'Equipado ✓':'Equipar'):v.prem?'US$'+v.usd:v.p.toLocaleString('es-MX')+' monedas')+'</button></div>'}).join('')+'</div>'
   +'<p class="soft" style="font-size:12px">La Furia del Dragón se paga una sola vez con dinero real (Stripe) y es tuya para siempre. Si eres menor de edad, pide permiso a tus papás.</p>';
 el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const k=b.dataset.p,v=POW[k];
  if(!hasPow(k)){if(v.prem){buyPack('dragon',b);return}buy(v.p,()=>{const q=rp();q.sk=(q.sk||[]).concat([k]);if((q.eq||[]).length<3)q.eq=(q.eq||[]).concat([k])},'¡Aprendiste '+v.n+'!').then(ok=>{if(ok)back()});return}
  const q=rp();let e=(q.eq||[]).slice();if(e.includes(k))e=e.filter(x=>x!==k);else{if(e.length>=3){toast('Solo puedes equipar 3. Quita uno primero');return}e.push(k)}q.eq=e;scheduleSave();back()})}
function castPow(i){const d=DG;if(!d||d.state!=='play')return;const k=(rp().eq||[])[i];if(!k||!hasPow(k))return;if((d.skcd[k]||0)>0){snd(200,.06,'sawtooth',.03);return}
 const v=POW[k],p=d.p,st=d.st;d.skcd[k]=v.cd;msg(v.ic+' '+v.n);
 const near=r=>d.en.filter(e=>Math.hypot(e.x-p.x,e.y-p.y)<r+e.r);
 const hit=(e,mult,col)=>{const val=st.dmg*mult*(.9+Math.random()*.2);e.hp-=val;e.hit=.12;dmgNum(e.x,e.y-e.r-10,val,col||'#ffc94d')};
 if(k==='onda'){d.fx.push({ring:1,x:p.x,y:p.y-10,t:0,col:'#ffb347'});d.shake=10;snd(140,.3,'square',.08);near(200).forEach(e=>{hit(e,2.2);const dx=e.x-p.x,dy=e.y-p.y,q=Math.hypot(dx,dy)||1;e.kb=.25;e.vx=dx/q*650;e.vy=dy/q*650})}
 if(k==='cura'){p.hp=Math.min(p.max,p.hp+p.max*.35);dmgNum(p.x,p.y-80,'+'+Math.round(p.max*.35),'#5fe0b5');for(let i=0;i<18;i++)d.fx.push({x:p.x+(Math.random()-.5)*60,y:p.y,vx:(Math.random()-.5)*60,vy:-160-Math.random()*120,t:0,col:'#5fe0b5'});snd(660,.3);setTimeout(()=>snd(990,.3),120)}
 if(k==='escudo'){p.shield=3;p.inv=Math.max(p.inv,3);snd(500,.4,'triangle',.07)}
 if(k==='hielo'){d.fx.push({ring:1,x:p.x,y:p.y-10,t:0,col:'#9fe0ff'});snd(1400,.4,'sine',.06);near(270).forEach(e=>{hit(e,1,'#9fe0ff');e.frz=3})}
 if(k==='meteoros'){const T0=d.t;for(let i=0;i<8;i++){const tg=d.en[i%Math.max(1,d.en.length)];const x=tg?tg.x+(Math.random()-.5)*50:60+Math.random()*(d.AW-120),y=tg?tg.y+(Math.random()-.5)*50:120+Math.random()*(d.AH-240);d.met.push({x,y,at:T0+.5+i*.18})}snd(90,.5,'sawtooth',.05)}
 if(k==='cadena'){let cur={x:p.x,y:p.y-20},used=[];for(let i=0;i<6;i++){let best=null,bd=i?240:420;d.en.forEach(e=>{if(used.includes(e))return;const q=Math.hypot(e.x-cur.x,e.y-cur.y);if(q<bd){bd=q;best=e}});if(!best)break;d.zap.push({x1:cur.x,y1:cur.y,x2:best.x,y2:best.y,t:.35});hit(best,2,'#7fe7ff');used.push(best);cur=best}snd(1800,.15,'sawtooth',.05)}
 if(k==='torbellino'){p.whirl=4;p.wt=0;snd(300,.6,'triangle',.05)}
 if(k==='dragon'){d.drag={t:10,a:0,x:p.x,y:p.y-80,ft:0,fire:[]};snd(80,.8,'sawtooth',.09);setTimeout(()=>snd(60,.6,'sawtooth',.08),300);d.shake=14}}
function powUpdate(dt){const d=DG,p=d.p,st=d.st;Object.keys(d.skcd).forEach(k=>d.skcd[k]=Math.max(0,d.skcd[k]-dt));
 if(p.shield>0)p.shield-=dt;
 d.met=d.met.filter(m=>{if(d.t<m.at)return true;d.fx.push({ring:1,x:m.x,y:m.y,t:.25,col:'#ff7b3a'});for(let i=0;i<10;i++)d.fx.push({x:m.x,y:m.y,vx:(Math.random()-.5)*420,vy:(Math.random()-.5)*420,t:0,col:i%2?'#ff7b3a':'#ffc94d'});d.shake=Math.max(d.shake,7);snd(120,.18,'square',.05);
  d.en.forEach(e=>{if(Math.hypot(e.x-m.x,e.y-m.y)<75+e.r){const v=st.dmg*2.5*(.9+Math.random()*.2);e.hp-=v;e.hit=.12;e.burn=Math.max(e.burn||0,1.5);dmgNum(e.x,e.y-e.r-10,v,'#ff7b3a')}});return false});
 d.zap.forEach(z=>z.t-=dt);d.zap=d.zap.filter(z=>z.t>0);
 if(p.whirl>0){p.whirl-=dt;p.wt-=dt;if(p.wt<=0){p.wt=.22;d.en.forEach(e=>{if(Math.hypot(e.x-p.x,e.y-p.y)<130+e.r){const v=st.dmg*.8;e.hp-=v;e.hit=.1;dmgNum(e.x,e.y-e.r-10,v,'#cfd8e3');const dx=e.x-p.x,dy=e.y-p.y,q=Math.hypot(dx,dy)||1;e.kb=.08;e.vx=dx/q*300;e.vy=dy/q*300}})}}
 const g=d.drag;if(g){g.t-=dt;g.a+=dt*1.6;g.x+=(p.x+Math.cos(g.a)*110-g.x)*Math.min(1,dt*3);g.y+=(p.y-90+Math.sin(g.a)*50-g.y)*Math.min(1,dt*3);p.hp=Math.min(p.max,p.hp+p.max*.025*dt);
  let tg=null,bd=360;d.en.forEach(e=>{const q=Math.hypot(e.x-g.x,e.y-g.y);if(q<bd){bd=q;tg=e}});g.tg=tg;g.ft-=dt;
  if(tg&&g.ft<=0){g.ft=.12;const a=Math.atan2(tg.y-g.y,tg.x-g.x);for(let i=0;i<3;i++){const s=a+(Math.random()-.5)*.35;g.fire.push({x:g.x,y:g.y,vx:Math.cos(s)*520,vy:Math.sin(s)*520,t:0})}
   d.en.forEach(e=>{const dx=e.x-g.x,dy=e.y-g.y,q=Math.hypot(dx,dy);if(q>380)return;let da=Math.atan2(dy,dx)-a;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)<.45){const v=st.dmg*.55;e.hp-=v;e.hit=.08;e.burn=Math.max(e.burn||0,2);if(Math.random()<.4)dmgNum(e.x,e.y-e.r-10,v,'#ff7b3a')}})}
  g.fire.forEach(f=>{f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt});g.fire=g.fire.filter(f=>f.t<.6);if(g.t<=0)d.drag=null}
 // botones con recarga
 (rp().eq||[]).forEach((k,i)=>{const b=$('#dg-s'+i);if(!b)return;const cd=d.skcd[k]||0,txt=cd>0?Math.ceil(cd)+'':POW[k].ic;if(b.dataset.t!==txt){b.dataset.t=txt;b.textContent=txt;b.style.opacity=cd>0?.55:1}})}
function powDraw(g){const d=DG,p=d.p,t=d.t;
 d.met.forEach(m=>{const k=Math.max(0,Math.min(1,1-(m.at-d.t)/.5));g.strokeStyle='rgba(255,90,40,'+(.3+.5*k)+')';g.lineWidth=3;g.beginPath();g.arc(m.x,m.y,75*(1-k*.3),0,7);g.stroke();
  if(k>0){const yy=m.y-400*(1-k);g.fillStyle='#ff7b3a';g.beginPath();g.arc(m.x+(1-k)*120,yy,16,0,7);g.fill();g.fillStyle='rgba(255,201,77,.6)';g.beginPath();g.arc(m.x+(1-k)*120+10,yy-16,10,0,7);g.fill()}});
 d.zap.forEach(z=>{g.strokeStyle='rgba(191,244,255,'+(z.t/.35)+')';g.lineWidth=5;g.beginPath();g.moveTo(z.x1,z.y1);const n=6;for(let i=1;i<n;i++){const k=i/n;g.lineTo(z.x1+(z.x2-z.x1)*k+(Math.random()-.5)*18,z.y1+(z.y2-z.y1)*k+(Math.random()-.5)*18)}g.lineTo(z.x2,z.y2);g.stroke()});
 if(p.shield>0){g.strokeStyle='rgba(127,231,255,'+(.5+.3*Math.sin(t*12))+')';g.fillStyle='rgba(127,231,255,.12)';g.lineWidth=4;g.beginPath();g.arc(p.x,p.y-20,52,0,7);g.fill();g.stroke()}
 if(p.whirl>0){for(let i=0;i<3;i++){g.strokeStyle='rgba(230,240,255,'+(.35-i*.08)+')';g.lineWidth=6;g.beginPath();g.arc(p.x,p.y-14,70+i*28,t*14+i,t*14+i+3.6);g.stroke()}}
 const dr=d.drag;if(dr){dr.fire.forEach(f=>{g.fillStyle='rgba(255,'+Math.round(200-f.t*250)+',60,'+(1-f.t/.6)+')';g.beginPath();g.arc(f.x,f.y,10+f.t*30,0,7);g.fill()});
  const fl=dr.tg?(dr.tg.x>dr.x?1:-1):1;g.save();g.translate(dr.x,dr.y);g.scale(fl*1.2,1.2);g.globalAlpha=Math.min(1,dr.t);
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,110,40,10,0,0,7);g.fill();
  const wf=Math.sin(t*10)*14;g.fillStyle='#b8202c';g.beginPath();g.moveTo(-6,-10);g.quadraticCurveTo(-40,-60-wf,-70,-30-wf);g.quadraticCurveTo(-40,-25,-10,0);g.fill();g.beginPath();g.moveTo(6,-10);g.quadraticCurveTo(-10,-70-wf,-30,-55-wf);g.quadraticCurveTo(-10,-30,10,0);g.fill();
  g.fillStyle='#e0442e';g.beginPath();g.ellipse(0,0,34,20,0,0,7);g.fill();g.beginPath();g.moveTo(-30,4);g.quadraticCurveTo(-60,20+Math.sin(t*6)*6,-74,0);g.lineTo(-28,-6);g.fill();
  g.beginPath();g.ellipse(34,-14,18,13,-.3,0,7);g.fill();g.fillStyle='#ffc94d';g.beginPath();g.moveTo(26,-26);g.lineTo(30,-40);g.lineTo(36,-26);g.fill();g.beginPath();g.ellipse(4,4,22,10,0,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(38,-17,4,0,7);g.fill();g.fillStyle='#231a2a';g.beginPath();g.arc(39,-17,2,0,7);g.fill();g.restore();g.globalAlpha=1}}
function powButtons(ov){(rp().eq||[]).forEach((k,i)=>{if(!hasPow(k))return;const b=document.createElement('button');b.id='dg-s'+i;const pos=[[30,146],[104,134],[168,106]][i];
 b.style.cssText='position:absolute;right:'+pos[0]+'px;bottom:'+pos[1]+'px;width:58px;height:58px;border-radius:50%;border:3px solid '+(POW[k].prem?'#ffc94d':'rgba(255,255,255,.5)')+';background:rgba(42,29,59,.92);color:#fff;font:800 22px Poppins,sans-serif;touch-action:none';
 b.textContent=POW[k].ic;b.addEventListener('pointerdown',e=>{e.preventDefault();castPow(i)});ov.append(b)})}

/* ======================= DÍA Y NOCHE ======================= */
// 1 minuto real = 1 hora del juego (un día completo dura 24 minutos y es igual para todos)
const gameHour=()=>window.__hour??(Date.now()/60000)%24;
let LIGHT=1;
function lightAt(h){if(h>=7&&h<17)return 1;if(h>=17&&h<20)return 1-(h-17)/3;if(h>=5&&h<7)return(h-5)/2;return 0}
const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const mixC=(a,b,k)=>{const A=hx(a),B=hx(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'};
const DAYG={coral:'#efcdb9',neon:'#d6c8ee',puerto:'#c6dcec',colina:'#cbe3bd'};
function clockTxt(){const h=gameHour(),hh=Math.floor(h),mm=Math.floor((h-hh)*60/10)*10;return(LIGHT>.5?'☀️ ':LIGHT>0?'🌅 ':'🌙 ')+String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')}

/* ======================= MÚSICA DE MAZMORRA ======================= */
let musMode='city';
const DCH=[[45,48,52],[41,45,48],[43,46,50],[40,44,47]];
function setMusic(m){if(musMode===m)return;musMode=m;musStep=0;if(ac)musNext=Math.max(musNext,ac.currentTime+.05)}
function musTickDungeon(boss){const spb=60/(boss?118:72)/2;while(musNext<ac.currentTime+.4){const t=musNext,bar=Math.floor(musStep/8)%4,st=musStep%8,ch=DCH[bar];
  if(st===0){ch.forEach(m=>musNote(hz(m),t,spb*8,'sawtooth',.012));musNote(hz(ch[0]-12),t,spb*8,'triangle',.07)}
  if(st===0||st===4||(boss&&st===6))musNote(58,t,.28,'sine',.3);
  if(st===6&&!boss)musNote(92,t,.2,'sine',.16);
  if(boss&&st%2===1)musHat(t,.04);
  if([2,5,7].includes(st)&&Math.random()<.8)musNote(hz(ch[(st+bar)%3]+24),t,spb*2.4,'triangle',.028);
  musNext+=spb;musStep++}}

/* ======================= NIVEL (hasta 100) Y XP ======================= */
const MAXLV=100;
function addXP(n,quiet){n=Math.round(n*(evOn('doblexp')?2:1)*(boostOn()?2:1)*(vipOn()?1.1:1)*compXP()*wXP()*relXP()*(1+bBon('xp')));if(n<=0)return 0;try{budXP(n)}catch(e){}const r=rp();if(r.lvl>=MAXLV){r.xp=0;hud();return n}
 r.xp+=n;let ups=0;while(r.lvl<MAXLV&&r.xp>=xpNeed(r.lvl)&&ups<1){r.xp-=xpNeed(r.lvl);r.lvl++;r.sp+=3;ups++}if(r.lvl>=MAXLV)r.xp=0;else if(r.xp>=xpNeed(r.lvl)*.3&&ups)r.xp=Math.floor(xpNeed(r.lvl)*.3);else if(r.xp>=xpNeed(r.lvl))r.xp=xpNeed(r.lvl)-1;
 if(ups){try{lvlFx(r.lvl)}catch(e){}if(!quiet){coin();setTimeout(coin,180);toast('⬆️ ¡Subiste a nivel '+r.lvl+'! +'+ups*3+' puntos de habilidad')}}hud();scheduleSave();return n}
function xpBar(){const el=$('#xpb');if(!el)return;const r=rp(),need=xpNeed(r.lvl),k=r.lvl>=MAXLV?1:r.xp/need;el.querySelector('i').style.width=Math.round(k*100)+'%';el.querySelector('b').textContent=r.lvl>=MAXLV?'Nv '+MAXLV+' MÁX':'Nv '+r.lvl;el.querySelector('span').textContent=r.lvl>=MAXLV?'¡Nivel máximo!':r.xp+' / '+need+' XP'}
const ST=()=>S.st||(S.st={});
function stAdd(k,v){const s=Object.assign({},ST());s[k]=(s[k]||0)+v;S.st=s;if(k==='w')passAdd(20*v);else if(k==='wb')passAdd(100*v)}
// puntos del pase de temporada (misiones, mazmorras, jefe mundial, entrar cada día)
function passAdd(n){n=Math.round(n*(typeof boostOn==='function'&&boostOn('pase')?1.5:1));if(n<=0)return;const pt0=passTier();S.pxp=Math.min(99999,(S.pxp||0)+n);const pt1=passTier();if(pt1>pt0)setTimeout(()=>{try{passTierFx(pt1)}catch(e){}},2400)}
function stMax(k,v){const s=Object.assign({},ST());if(v>(s[k]||0)){s[k]=v;S.st=s}}

/* ======================= CONECTADOS (lista desplegable) ======================= */
let onTimer=null,onCount=1;
function onPublish(){if(!rdb||!uid||!registered)return;const r=rRef(rdb,'on/'+uid);rOnDisconnect(r).remove().catch(()=>{});rSet(r,{n:S.name,lv:rp().lvl,...(vipOn()?{v:1}:{}),b:S.barrio,jb:S.job||'',jl:S.job?jlvl(S.job):0,z:myZone||'',t:rServerTime()}).catch(()=>{})}
async function onRefresh(){if(!rdb)return[];try{const s=await rGet(rRef(rdb,'on'));const now=Date.now()+(onSkew|0);const L=Object.entries(s.val()||{}).filter(([k,v])=>v&&v.n&&now-(v.t||0)<95000);onCount=Math.max(1,L.length);return L}catch(e){return[]}}
// hora del servidor (si el reloj del celular está mal, ya no cuenta como conectados a quienes ya se fueron)
let onSkew=0;try{setTimeout(()=>{try{rOnValue(rRef(rdb,'.info/serverTimeOffset'),x=>{onSkew=x.val()||0})}catch(e){}},3000)}catch(e){}
// si cambias de app o apagas la pantalla, sales de la lista; al volver, entras otra vez
document.addEventListener('visibilitychange',()=>{try{if(!rdb||!uid||!registered)return;if(document.hidden)rRemove(rRef(rdb,'on/'+uid)).catch(()=>{});else{onPublish();onRefresh()}}catch(e){}});
function onStart(){if(onTimer)return;onPublish();onRefresh();onTimer=setInterval(()=>{if(document.hidden)return;onPublish();onRefresh()},40000)}
async function openOnline(){open('<span class="tag">🟢 EN LÍNEA</span><h2 style="margin-top:8px">Vecinos conectados</h2><div class="rk" id="onl"><p class="soft">Cargando…</p></div>');
 const L=await onRefresh();const el=$('#onl');if(!el)return;L.sort((a,b)=>(a[0]===uid?-1:b[0]===uid?1:0)||(b[1].lv||1)-(a[1].lv||1));
 el.innerHTML='';L.forEach(([k,v])=>{const r=document.createElement('button');r.className='rrow';r.style.cssText='grid-template-columns:16px minmax(0,1fr) auto;border:0;background:#1a1226;border-radius:12px;padding:10px;color:var(--ink);font:600 14px Poppins;cursor:pointer;text-align:left';
  const b=BAR.find(x=>x.id===v.b)||BAR[0],near=OTH.has(k);r.innerHTML='<span class="dot" style="background:'+b.c+'"></span><span></span><span class="soft" style="font-size:12px">'+(k===uid?'tú':near?'cerca 📍':'')+'</span>';r.children[1].textContent='Nv '+(v.lv||1)+' · '+(v.v?'👑 ':'')+v.n;
  if(k!==uid)r.onclick=()=>openOnlineUser(k,v);el.append(r)});
 if(L.length<=1)el.insertAdjacentHTML('beforeend','<p class="soft">Por ahora solo estás tú. ¡Comparte el juego!</p>')}
function openOnlineUser(k,v){modAdd(k,v.n);open('<span class="tag">🟢 EN LÍNEA</span><h2 style="margin-top:8px" id="ou-n"></h2><p class="soft" id="ou-i"></p><div style="display:grid;gap:10px"><button class="btn" id="ou-go">🚕 Ir donde está</button><button class="btn alt" id="ou-p">👤 Ver su perfil</button><div class="row" style="margin:0"><button class="btn alt" data-g="gato" style="flex:1">❌⭕ Gato</button><button class="btn alt" data-g="ppt" style="flex:1">✊ PPT</button></div><div class="row" style="margin:0"><button class="btn alt" data-g="futbol" style="flex:1">⚽ Fútbol</button><button class="btn alt" data-g="batalla" style="flex:1">🐛 Batalla de bichos</button></div><div class="row" style="margin:0"><button class="btn alt" data-g="duelo" style="flex:1">⚔️ Duelo</button><button class="btn alt" data-g="coop" style="flex:1">🏰 Mazmorra juntos</button></div><button class="btn alt" data-g="pinta">🎨 Arena de pintura</button><button class="btn alt" id="ou-m">💬 Mandarle mensaje</button><button class="btn alt" id="ou-h">🏠 Ver su casa</button></div>');
 $('#ou-n').textContent=v.n;$('#ou-i').textContent='Nivel '+(v.lv||1)+' · '+((BAR.find(x=>x.id===v.b)||BAR[0]).n)+' · '+jobTag(v.jb,v.jl);
 $('#ou-go').onclick=async()=>{if(MS){toast('Termina tu turno para usar el taxi');return}try{const s=await rGet(rRef(rdb,'live/'+v.z+'/'+k));const p=s.val();if(!p||p.busy){toast('Ahorita no está en la ciudad (puede estar en una mazmorra o en una casa)');return}close();taxi([p.x+30,p.y-50]);toast('🚕 Llegaste con '+v.n)}catch(e){toast('No se pudo')}};
 $('#ou-p').onclick=()=>openProfile(k);$('#ou-m').onclick=()=>openChat('p',k,v.n);$('#ou-h').onclick=()=>openHouse(k,v.n);
 SH.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>sendInvite(k,v.n,b.dataset.g))}
async function openProfile(pid){open('<span class="tag">PERFIL</span><h2 style="margin-top:8px" id="pf-n">…</h2><canvas id="pf-c" width="300" height="300" style="width:150px;height:150px;display:block;margin:0 auto"></canvas><div id="pf-b"></div>');
 try{const d=await getDoc(doc(db,'players',pid));const v=d.data();if(!v||!$('#pf-n'))return;const r=v.rpg||RPG0,st=v.st||{};$('#pf-n').textContent=v.name;drawChar($('#pf-c').getContext('2d'),150,280,3,v.look||{},0,0,1,'',0);
  $('#pf-b').innerHTML='<p style="text-align:center;margin:4px 0">'+esc(jobTag(v.job,v.job?jlvlOf(v.jx,v.job):0))+(v.cpo&&COMPM[v.cpo]?' · '+COMPM[v.cpo][4]+' '+COMPM[v.cpo][1]:'')+'</p><p style="text-align:center;font-weight:800;margin:0">Nivel '+(r.lvl||1)+(v.tit?' · <span style="color:var(--gold)">'+esc((ACH.find(a=>a[0]===v.tit)||[])[4]||'')+'</span>':'')+'</p><div class="rk">'+STATN.map(([k,n,ic])=>'<div class="rrow" style="grid-template-columns:28px minmax(0,1fr) auto"><span>'+ic+'</span><span>'+n+'</span><b>'+(st[k]||0).toLocaleString('es-MX')+'</b></div>').join('')+'</div>'}catch(e){}}

/* ======================= REDES MEJORES, MÍTICOS Y CLIMA ======================= */
const NETS=[['n','Red','🕸️',1],['s','Súper red','🟦',1.7],['u','Ultra red','🟨',2.6],['m','Red maestra','🟪',9]];
const RDP=[['s',5,120],['s',15,330],['u',5,300],['u',15,820],['m',1,900]];
const netCount=k=>k==='n'?(S.nets||0):((S.rd||{})[k]||0);
const netUse=k=>{if(k==='n')S.nets--;else{S.rd=Object.assign({},S.rd||{});S.rd[k]--}};
const MYTH=[['fenixo','Fénixo','fuego','#ffb347','#ff4f8b','alado',4],['abismor','Abismor','sombra','#1b1422','#ff4fd8','cuernos',4],['krakenito','Krakenito','agua','#2a3f9a','#7fe7ff','pinchos',4],['titanix','Titanix','roca','#5a4a3a','#ffc94d','cuernos',4],['glitchy','Glitchy','cosmos','#5fe0b5','#ff4fd8','blob',4]];
MYTH.forEach(b=>{BSPEC.push(b);BSP[b[0]]={id:b[0],n:b[1],el:b[2],c1:b[3],c2:b[4],sh:b[5],rar:b[6]}});
RARN.push('Mítico');RARC.push('#ff4fd8');
const WEATHERS=[['sol','☀️','Despejado'],['lluvia','🌧️','Lluvia'],['niebla','🌫️','Niebla'],['tormenta','⛈️','Tormenta'],['nieve','❄️','Nieve']];
function weatherNow(){if(isXmas()&&Math.floor(Date.now()/360000)%3!==2&&!evOn('tormenta'))return WEATHERS[4];const blk=Math.floor(Date.now()/60000/6);let h=(blk*2654435761)>>>0;h=(h^(h>>>13))*1274126177>>>0;const r=(h%1000)/1000;const forced=evOn('lluvia')?'lluvia':evOn('tormenta')?'tormenta':null;if(forced)return WEATHERS.find(w=>w[0]===forced);
 return r<.55?WEATHERS[0]:r<.75?WEATHERS[1]:r<.87?WEATHERS[2]:r<.95?WEATHERS[3]:WEATHERS[4]}
const WBOOST={lluvia:{agua:3},tormenta:{rayo:3,_myth:3},niebla:{sombra:3,cosmos:1.5},nieve:{aire:3,roca:1.5},sol:{fuego:1.5,planta:1.5}};
const RAIN=Array.from({length:120},()=>({x:Math.random(),y:Math.random(),s:.6+Math.random()*.6}));
function weatherDraw(c){const w=weatherNow()[0];if(w==='sol')return;c.save();
 if(w==='lluvia'||w==='tormenta'){c.strokeStyle='rgba(180,210,255,.45)';c.lineWidth=1.4;c.beginPath();RAIN.forEach(d=>{const x=(d.x*W+T*40*d.s)%W,y=(d.y*H+T*700*d.s)%H;c.moveTo(x,y);c.lineTo(x-4,y+14)});c.stroke();
  if(w==='tormenta'){const f=Math.sin(T*.9)*Math.sin(T*2.3);if(f>.93){c.fillStyle='rgba(230,240,255,'+((f-.93)*8)+')';c.fillRect(0,0,W,H)}}}
 if(w==='nieve'){c.fillStyle='rgba(255,255,255,.8)';RAIN.forEach(d=>{const x=(d.x*W+Math.sin(T+d.y*9)*20)%W,y=(d.y*H+T*60*d.s)%H;c.beginPath();c.arc(x,y,1.5+d.s,0,7);c.fill()})}
 if(w==='niebla'){const g=c.createRadialGradient(W/2,H/2,H*.12,W/2,H/2,H*.7);g.addColorStop(0,'rgba(200,200,215,0)');g.addColorStop(1,'rgba(200,200,215,.55)');c.fillStyle=g;c.fillRect(0,0,W,H)}
 c.restore()}

/* ======================= EVENTOS (los anuncias en los videos) ======================= */
function evOn(k){const mn=miniNow();if(mn&&mn[0]===k)return true;if(k==='legendarios'){const bh=bichoHour();if(bh&&bh[3]==='myth')return true}const e=EVENT&&EVENT.evento;if(!e||e.tipo!==k)return false;const n=Date.now();return n>=Date.parse(e.desde)&&n<=Date.parse(e.hasta)}
function evNow(){const e=EVENT&&EVENT.evento;if(!e)return null;const n=Date.now();return n>=Date.parse(e.desde)&&n<=Date.parse(e.hasta)?e:null}

/* ======================= VEHÍCULOS ======================= */
const VEH={patineta:['Patineta','🛹',1500,1.35],bici:['Bicicleta','🚲',4000,1.7],moto:['Moto eléctrica','🛵',12000,2.2]};
const vehMult=()=>S.vh&&VEH[S.vh]&&(S.veh||[]).includes(S.vh)?VEH[S.vh][3]:1;
function drawVeh(c,k,x,y,dir,t){if(!k||!VEH[k])return;c.save();c.translate(x,y);c.scale(dir||1,1);
 if(k==='patineta'){c.fillStyle='#ff5d5d';c.beginPath();c.roundRect(-20,-6,40,6,3);c.fill();c.fillStyle='#231a2a';c.beginPath();c.arc(-13,2,3.5,0,7);c.arc(13,2,3.5,0,7);c.fill()}
 if(k==='bici'){c.strokeStyle='#59a7ff';c.lineWidth=3;c.beginPath();c.arc(-16,-2,9,0,7);c.arc(16,-2,9,0,7);c.stroke();c.beginPath();c.moveTo(-16,-2);c.lineTo(-2,-16);c.lineTo(16,-2);c.moveTo(-2,-16);c.lineTo(10,-18);c.stroke()}
 if(k==='moto'){c.fillStyle='#231a2a';c.beginPath();c.arc(-17,0,8,0,7);c.arc(17,0,8,0,7);c.fill();c.fillStyle='#5fe0b5';c.beginPath();c.roundRect(-20,-18,40,13,6);c.fill();c.fillStyle='#ffc94d';c.beginPath();c.arc(22,-12,3,0,7);c.fill()}
 c.restore()}
function openVeh(back){const el=document.createElement('div');el.innerHTML='<p class="soft">Te mueves más rápido por la ciudad. Todos te ven en vivo.</p><div class="items">'+Object.entries(VEH).map(([k,v])=>{const own=(S.veh||[]).includes(k),on=S.vh===k;return '<div class="item"><canvas width="140" height="80" data-v="'+k+'" style="width:70px;height:40px"></canvas><b>'+v[0]+'</b><span class="soft" style="font-size:12px;display:block">+'+Math.round((v[3]-1)*100)+'% velocidad</span><button class="btn'+(own?' alt':'')+'" data-v="'+k+'">'+(on?'Usando ✓':own?'Usar':v[2].toLocaleString('es-MX')+' monedas')+'</button></div>'}).join('')+'</div>';
 el.querySelectorAll('canvas').forEach(c=>{const g=c.getContext('2d');g.translate(70,55);g.scale(1.6,1.6);drawVeh(g,c.dataset.v,0,0,1,0)});
 el.querySelectorAll('button[data-v]').forEach(b=>b.onclick=()=>{const k=b.dataset.v,v=VEH[k];if(!(S.veh||[]).includes(k)){buy(v[2],()=>{S.veh=(S.veh||[]).concat([k]);S.vh=k},'¡Estrenas '+v[0]+'! '+v[1]).then(ok=>{if(ok)back()});return}S.vh=S.vh===k?'':k;scheduleSave();livePublish(true);back()});return el}

/* ======================= LOGROS Y TÍTULOS ======================= */
const STATN=[['k','Monstruos derrotados','👹'],['b','Jefes derrotados','💀'],['w','Mazmorras completadas','🏰'],['tw','Piso más alto de la torre','🗼'],['c','Bichos atrapados','🐛'],['tr','Entrenadores vencidos','🥊'],['fw','Partidos ganados','⚽'],['wb','Jefes mundiales','🌍'],['ar','Ladrones arrestados','🚓'],['pv','Duelos ganados','⚔️'],['d','Veces que caíste','☠️']];
// [id, nombre, descripción, cumple(S), título]
const ACH=[['k100','Cazador','Derrota 100 monstruos',s=>(s.st.k||0)>=100,'Cazador'],['k1000','Exterminador','Derrota 1,000 monstruos',s=>(s.st.k||0)>=1000,'Exterminador'],
 ['b1','Matajefes','Derrota a tu primer jefe',s=>(s.st.b||0)>=1,'Matajefes'],['b25','Pesadilla de jefes','Derrota 25 jefes',s=>(s.st.b||0)>=25,'Pesadilla'],
 ['w10','Explorador','Completa 10 mazmorras',s=>(s.st.w||0)>=10,'Explorador'],['tw10','Escalador','Llega al piso 10 de la Torre',s=>(s.st.tw||0)>=10,'Escalador'],['tw30','Rey de la torre','Llega al piso 30',s=>(s.st.tw||0)>=30,'Rey de la Torre'],
 ['c10','Coleccionista','Atrapa 10 bichos',s=>(s.st.c||0)>=10,'Coleccionista'],['myth','Domador mítico','Atrapa un bicho mítico',s=>(s.dex||[]).some(k=>BSP[k]&&BSP[k].rar===4),'Domador mítico'],['dex','Maestro bicho','Completa el bichodex',s=>(s.dex||[]).length>=BSPEC.length,'Maestro Bicho'],
 ['tr6','Campeón bicho','Vence a los 6 entrenadores',s=>(s.st.tr||0)>=6,'Campeón'],['fw10','Goleador','Gana 10 partidos de fútbol',s=>(s.st.fw||0)>=10,'Goleador'],['wb1','Matagigantes','Ayuda a derrotar al Jefe Mundial',s=>(s.st.wb||0)>=1,'Matagigantes'],
 ['lv10','Veterano','Llega a nivel 10',s=>rp().lvl>=10,'Veterano'],['lv25','Leyenda','Llega a nivel 25',s=>rp().lvl>=25,'Leyenda'],['rich','Millonario','Junta 10,000 monedas',s=>s.coins>=10000,'Millonario'],
 ['fund','Fundador','Uno de los primeros 50 vecinos',s=>has('fundador'),'Fundador 🏅']];
// títulos exclusivos que regala @o_nlycrash (solo se ven en la cuenta a la que se le dieron)
const TIT_X={leyenda1:'BvNUts2DVtZlHc2tBfFDSrNNlDi1'};
ACH.push(['leyenda1','Primer Leyenda','Regalo de @o_nlycrash al jugador que más le metió en el día 1',s=>uid===TIT_X.leyenda1,'🏆 Primer Leyenda']);
const achDone=()=>ACH.filter(a=>{try{return a[3](Object.assign({st:{}},S))}catch(e){return false}});
let achSeen=null;function achCheck(){const d=achDone().map(a=>a[0]);if(!achSeen){achSeen=new Set(d);return}d.forEach(id=>{if(!achSeen.has(id)){achSeen.add(id);const a=ACH.find(x=>x[0]===id);toast('🏆 Logro: '+a[1]+' · nuevo título');coin()}})}
const titleOf=id=>{const a=ACH.find(x=>x[0]===id);return a?a[4]:''};

/* ======================= FUNDADORES (primeros 50) ======================= */
const FOUNDER_FROM=1795910400;// cuentas creadas desde el 29-nov-2026 (UTC)
async function founderCheck(){if(!registered||founderCheck.done)return;if(has('fundador')){founderCheck.done=1;return butterflyCheck()}founderCheck.done=1;
 try{const me=await getDoc(doc(db,'players',uid));const cr=me.exists()&&me.data().created;if(!cr||!cr.seconds||cr.seconds<FOUNDER_FROM)return;const mine=await getDoc(doc(db,'founders',uid));if(!mine.exists()){const meta=doc(db,'meta','founders');
   await runTransaction(db,async tx=>{const m=await tx.get(meta);const c=m.exists()?m.data().count:0;if(c>=50)throw 'full';tx.set(doc(db,'founders',uid),{n:c+1,name:S.name});if(m.exists())tx.update(meta,{count:c+1});else tx.set(meta,{count:1})})}
  const ok=await buy(0,()=>{S.owned=S.owned.concat(['fundador']);S.look.acc='fundador'},'🏅 ¡Eres uno de los primeros 50 vecinos! Te regalamos la Corona Fundadora, exclusiva para siempre');
  if(ok){coin();setTimeout(coin,250);setTimeout(coin,500);setTimeout(butterflyCheck,4500)}}catch(e){}}
async function butterflyCheck(){if((S.cp||[]).includes('mariposa'))return;try{const d=await getDoc(doc(db,'founders',uid));if(!d.exists()||d.data().n>25)return;
 const ok=await buy(0,()=>{S.cp=(S.cp||[]).concat(['mariposa']);S.cpo='mariposa'},'🦋 ¡Eres de los primeros 25! Te regalamos una Mariposa compañera (+5% XP)');if(ok)livePublish(true)}catch(e){}}

/* ======================= PASE DE TEMPORADA ======================= */
const PASS_T=20,PASS_XP=1800;
const PASS={f:{2:60,4:80,6:100,8:120,10:150,12:150,14:200,16:200,18:250,20:300},p:{1:'pase_gafas',3:100,5:'pase_capa',7:'pase_estela',9:'pase_alas',11:200,13:'pase_aura',15:'pase_llamas',17:300,19:400,20:'pase_corona'}};
const PASSACC={pase_gafas:['Gafas de temporada',1],pase_capa:['Capa galáctica',5],pase_alas:['Alas de fénix',9],pase_aura:['Aura arcoíris',13],pase_corona:['Corona Neón',20]};
PASSACC&&Object.entries(PASSACC).forEach(([k,v])=>ACC.push([k,v[0]+' (pase)',0,'Exclusivo del pase de temporada']));
const passTier=()=>Math.min(PASS_T,Math.floor((S.pxp||0)/PASS_XP)+(passSkip()?10:0));
const hasPass=()=>(S.prem||[]).includes('pase1')||(S.prem||[]).includes('pase1p'),passSkip=()=>(S.prem||[]).includes('pase1p')||(S.prem||[]).includes('pase1s');
function openPass(){const t=passTier(),cl=S.pcl||[],k=t>=PASS_T?1:((S.pxp||0)%PASS_XP)/PASS_XP,left=t>=PASS_T?0:PASS_XP-((S.pxp||0)%PASS_XP),prem=hasPass();
 const nxt=(()=>{for(let i=t+1;i<=PASS_T;i++){const v=PASS.p[i]!==undefined&&typeof PASS.p[i]!=='number'?PASS.p[i]:null;if(v)return[i,v]}return null})();
 const canClaim=(tr,i)=>{const v=PASS[tr][i];return v!==undefined&&i<=t&&(tr==='f'||prem)&&!cl.includes(tr+i)};const pend=[...Array(PASS_T)].reduce((a,_,i)=>a+(canClaim('f',i+1)?1:0)+(canClaim('p',i+1)?1:0),0);
 const nm=v=>passInfo(v).n;
 const card=(tr,i)=>{const v=PASS[tr][i];if(v===undefined)return '<div class="pz-c pz-e"></div>';const id=tr+i,done=cl.includes(id),ok=canClaim(tr,i),lock=!done&&!ok;
  const PI=passInfo(v),big=PI.k!=='c';const inner=PI.k==='c'?'<div class="pz-ic">🪙</div><div class="pz-v">'+v+'</div>':PI.k==='b'?'<canvas class="pz-cv" data-bx="'+PI.id+'" data-sh="'+(PI.sh?1:0)+'" width="120" height="120"></canvas><div class="pz-n">'+esc(PI.n)+'</div>':PI.e?'<div class="pz-ic">'+PI.e+'</div><div class="pz-n">'+esc(PI.n)+'</div>':(TRAIL[v]?'<canvas class="pz-cv" data-tr="'+v+'" width="120" height="120"></canvas>':'<canvas class="pz-cv" data-acc="'+v+'" width="120" height="120"></canvas>')+'<div class="pz-n">'+esc(nm(v))+'</div>';
  return '<button class="pz-c'+(tr==='p'?' pz-p':'')+(big?' pz-big':'')+(done?' pz-done':ok?' pz-ok':' pz-lock')+'" data-c="'+id+'" '+(lock||done?'data-x="1"':'')+'>'+inner+(done?'<div class="pz-st">✓</div>':ok?'<div class="pz-st pz-go">¡Reclamar!</div>':tr==='p'&&!prem?'<div class="pz-st">💎</div>':'<div class="pz-st">🔒</div>')+'</button>'};
 let cols='';for(let i=1;i<=PASS_T;i++)cols+='<div class="pz-col'+(i===t+1?' pz-now':'')+'" data-i="'+i+'"><div class="pz-lv'+(i<=t?' pz-lvok':'')+'">'+i+'</div>'+card('f',i)+card('p',i)+'</div>';
 open('<span class="tag" style="background:linear-gradient(90deg,#ff4fd8,#59a7ff);color:#fff">🎟️ TEMPORADA 1 · NEÓN</span>'
  +'<div class="pz-hero"><div class="pz-big-n"><span>NIVEL</span><b>'+t+'</b><span>de '+PASS_T+'</span></div><div style="flex:1;min-width:0"><div style="font:800 17px Poppins">Pase de temporada</div><div class="soft" style="font-size:12px;margin:2px 0 6px">Subes con misiones diarias y semanales, entrando cada día, completando mazmorras y contra el Jefe Mundial.</div>'
  +'<div class="pz-bar"><i style="width:'+Math.round(k*100)+'%"></i></div><div style="font-size:12px;margin-top:4px">'+(t>=PASS_T?'🏆 ¡Pase completo!':'Faltan <b>'+left+'</b> puntos para el nivel '+(t+1))+'</div></div>'
  +(nxt?'<div class="pz-next"><canvas class="pz-cv" '+(TRAIL[nxt[1]]?'data-tr':'data-acc')+'="'+nxt[1]+'" width="120" height="120"></canvas><div style="font-size:10px">Nivel '+nxt[0]+'</div></div>':'')+'</div>'
  +(pend?'<div class="pz-pend">🎁 Tienes <b>'+pend+'</b> premio'+(pend>1?'s':'')+' por reclamar</div>':'')
  +(prem?'<p style="color:var(--gold);font-weight:800;text-align:center;margin:6px 0">💎 Tienes el pase premium</p>':'<div class="pz-buy"><div style="font:800 14px Poppins">💎 Pase premium</div><div style="display:flex;gap:4px;justify-content:center;margin:6px 0">'+'<canvas class="pz-cv" data-bx="neoncito" data-sh="1" width="96" height="96" style="width:44px;height:44px"></canvas>'+Object.keys(PASSACC).concat(['pase_estela','pase_llamas']).map(a=>'<canvas class="pz-cv" '+(TRAIL[a]?'data-tr':'data-acc')+'="'+a+'" width="96" height="96" style="width:44px;height:44px"></canvas>').join('')+'</div><div class="soft" style="font-size:12px">Exclusivo de la Temporada 1: <b>Neoncito</b> (bicho que no sale en ningún otro lado, también en versión ✨ brillante), el título <b>💎 Neón T1</b>, 5 accesorios y 2 estelas que no se venden + golosinas, huevos y 1,000 monedas. Se paga una vez por temporada.</div><button class="btn" id="ps-buy" style="width:100%;margin-top:8px;background:linear-gradient(90deg,#ff4fd8,#8a5cff)">Desbloquear premium · US$4.99</button></div>')
  +'<div class="pz-rows"><span>Gratis</span><span>💎 Premium</span></div><div class="pz-track" id="ps-l">'+cols+'</div>');
 const L=$('#ps-l');{const now=L.querySelector('.pz-now');if(now)L.scrollLeft=Math.max(0,now.offsetLeft-60)}
 passPreviews();
 L.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const id=b.dataset.c,tr=id[0],i=+id.slice(1),v=PASS[tr][i];
  if(b.dataset.x){if(cl.includes(id))return;toast(tr==='p'&&!prem?'💎 Es del pase premium':'🔒 Se desbloquea en el nivel '+i+' del pase');return}
  if(typeof v==='number'){S.pcl=(S.pcl||[]).concat([id]);prize(v,'pase de temporada');passClaimFx(v,()=>openPass())}
  else if(/^[gbet]:/.test(v)){S.pcl=(S.pcl||[]).concat([id]);passGrant(v);scheduleSave();passClaimFx(v,()=>openPass())}
  else buy(0,()=>{S.pcl=(S.pcl||[]).concat([id]);if(!has(v))S.owned=S.owned.concat([v]);if(TRAIL[v])S.tr=v;else S.look.acc=v},'').then(ok=>{if(ok)passClaimFx(v,()=>openPass());else openPass()})};
 const bb=$('#ps-buy');if(bb)bb.onclick=()=>buyPack('pase1',bb)}
// dibuja los premios del pase (personaje con el accesorio o con la estela) y los anima mientras la ventana esté abierta
function passPreviews(){const L=[...document.querySelectorAll('.pz-cv')];if(!L.length)return;const base=Object.assign({},S.look||{},{sk:''});
 const lp=now=>{if(!L.some(c=>c.isConnected))return;const t=now/1000;L.forEach(c=>{if(!c.isConnected)return;const g=c.getContext('2d'),W=c.width,H=c.height;g.clearRect(0,0,W,H);
  const gl=g.createRadialGradient(W/2,H*.55,4,W/2,H*.55,W*.5);gl.addColorStop(0,'rgba(255,79,216,.35)');gl.addColorStop(1,'rgba(89,167,255,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
  if(c.dataset.bx){try{drawBicho(g,BSP[c.dataset.bx],W/2,H-14,W/90,t,c.dataset.sh==='1')}catch(e){}return}if(c.dataset.tr){const e=(TRAIL[c.dataset.tr]||['','✨'])[1];g.font=Math.round(W*.16)+'px sans-serif';g.textAlign='center';for(let i=0;i<6;i++){const a=t*1.6+i*1.05,r=W*.34;g.globalAlpha=.5+.5*Math.sin(t*3+i);g.fillText(e,W/2+Math.cos(a)*r,H*.6+Math.sin(a)*r*.5)}g.globalAlpha=1}
  try{drawChar(g,W/2,H-8,W/52,Object.assign({},base,c.dataset.acc?{acc:c.dataset.acc}:{}),t+0.001,0,1,'',0)}catch(e){}})
  requestAnimationFrame(lp)};requestAnimationFrame(lp)}
// animación al reclamar un premio del pase
function passClaimFx(v,after){const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:9200;background:rgba(10,5,18,.75);display:flex;align-items:center;justify-content:center;flex-direction:column;cursor:pointer';
 const PI=passInfo(v),isC=PI.k==='c'||!!PI.e,nm=PI.n;
 w.innerHTML='<div style="position:relative;width:240px;height:240px"><div style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,79,216,.0),rgba(255,79,216,.55),rgba(89,167,255,0),rgba(255,201,77,.55),rgba(255,79,216,0));animation:pzSpin 3s linear infinite"></div>'
  +(isC?'<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:90px;animation:pzPop .6s cubic-bezier(.2,1.6,.4,1)">'+(PI.e||'🪙')+'</div>':'<canvas id="pz-fx" width="240" height="240" style="position:absolute;inset:0;animation:pzPop .6s cubic-bezier(.2,1.6,.4,1)"></canvas>')+'</div>'
  +'<div style="font:900 14px Poppins;letter-spacing:3px;color:#ff9ff0;margin-top:6px">¡PREMIO DEL PASE!</div><div style="font:900 26px Poppins;color:#ffc94d;text-shadow:0 0 18px rgba(255,201,77,.7)">'+esc(nm)+'</div><div style="font:600 12px Poppins;color:#fff;opacity:.7;margin-top:10px">Toca para seguir</div>';
 document.body.append(w);[784,988,1175,1568].forEach((f,i)=>setTimeout(()=>snd(f,.15,'triangle',.06),i*90));
 if(!isC){const c=w.querySelector('#pz-fx'),g=c.getContext('2d');const base=Object.assign({},S.look||{},{sk:''});const lp=now=>{if(!c.isConnected)return;const t=now/1000;g.clearRect(0,0,240,240);if(PI.k==='b'){try{drawBicho(g,BSP[PI.id],120,210,3,t,PI.sh)}catch(e){}requestAnimationFrame(lp);return}if(TRAIL[v]){g.font='26px sans-serif';g.textAlign='center';for(let i=0;i<8;i++){const a=t*1.8+i*.8;g.fillText(TRAIL[v][1],120+Math.cos(a)*80,150+Math.sin(a)*40)}}try{drawChar(g,120,226,3.4,Object.assign({},base,TRAIL[v]?{}:{acc:v}),t+.001,0,1,'',0)}catch(e){}requestAnimationFrame(lp)};requestAnimationFrame(lp)}
 const done=()=>{w.remove();if(after)after()};w.onclick=done;setTimeout(()=>{if(w.isConnected)done()},4000)}
// aviso cuando subes de nivel en el pase
function passTierFx(t){const v=PASS.p[t],f=PASS.f[t];const items=[f!==undefined?(typeof f==='number'?'🪙 '+f:'🎁 '+passInfo(f).n):'',v!==undefined?'💎 '+passInfo(v).n:''].filter(Boolean).join(' · ');
 const w=document.createElement('div');w.style.cssText='position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:9100;background:linear-gradient(90deg,#ff4fd8,#8a5cff,#59a7ff);color:#fff;border-radius:16px;padding:10px 16px;font:800 14px Poppins,sans-serif;box-shadow:0 6px 24px rgba(255,79,216,.5);text-align:center;cursor:pointer;animation:pzDrop .5s cubic-bezier(.2,1.5,.4,1);max-width:92vw';
 w.innerHTML='🎟️ ¡Nivel '+t+' del pase!'+(items?'<div style="font-weight:600;font-size:12px;margin-top:2px">'+esc(items)+' · toca para reclamar</div>':'');document.body.append(w);snd(880,.12,'triangle',.05);setTimeout(()=>snd(1320,.18,'triangle',.05),120);
 w.onclick=()=>{w.remove();openPass()};setTimeout(()=>{w.style.transition='opacity .5s';w.style.opacity='0';setTimeout(()=>w.remove(),600)},5000)}
(()=>{const st=document.createElement('style');st.textContent=
 '@keyframes pzSpin{to{transform:rotate(360deg)}}@keyframes pzPop{0%{transform:scale(.2);opacity:0}100%{transform:scale(1);opacity:1}}@keyframes pzDrop{0%{transform:translate(-50%,-40px);opacity:0}100%{transform:translate(-50%,0);opacity:1}}'
 +'@keyframes pzGlow{0%,100%{box-shadow:0 0 0 2px #ffc94d,0 0 10px rgba(255,201,77,.6)}50%{box-shadow:0 0 0 2px #ffc94d,0 0 22px rgba(255,201,77,1)}}@keyframes pzShine{0%{background-position:-200px 0}100%{background-position:400px 0}}'
 +'.pz-hero{display:flex;gap:10px;align-items:center;margin:10px 0;padding:12px;border-radius:18px;background:linear-gradient(135deg,rgba(255,79,216,.25),rgba(89,167,255,.2));border:1px solid rgba(255,255,255,.12)}'
 +'.pz-big-n{width:70px;height:70px;border-radius:50%;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle,#3a2266,#1c1328);border:3px solid #ff4fd8;box-shadow:0 0 16px rgba(255,79,216,.6);font:700 9px Poppins;letter-spacing:1px}.pz-big-n b{font:900 28px/1 Poppins;color:#ffc94d}'
 +'.pz-bar{height:12px;border-radius:8px;background:rgba(0,0,0,.35);overflow:hidden}.pz-bar i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#ff4fd8,#59a7ff),linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent);background-blend-mode:screen;background-size:100% 100%,200px 100%;background-repeat:no-repeat;animation:pzShine 2s linear infinite}'
 +'.pz-next{width:64px;text-align:center;flex:none}.pz-next canvas{width:60px;height:60px;border-radius:12px;background:rgba(0,0,0,.25)}'
 +'.pz-pend{text-align:center;background:rgba(255,201,77,.15);border:1px solid rgba(255,201,77,.6);border-radius:12px;padding:6px;font-size:13px;margin-bottom:6px;animation:pzGlow 1.6s ease-in-out infinite}'
 +'.pz-buy{text-align:center;padding:12px;border-radius:16px;margin:8px 0;background:linear-gradient(135deg,rgba(255,79,216,.18),rgba(138,92,255,.18));border:1px dashed rgba(255,79,216,.6)}'
 +'.pz-rows{display:flex;justify-content:space-between;font-size:11px;font-weight:800;opacity:.75;margin:6px 2px 2px}'
 +'.pz-track{display:flex;gap:8px;overflow-x:auto;padding:6px 2px 10px;scroll-behavior:smooth;-webkit-overflow-scrolling:touch}'
 +'.pz-col{flex:none;width:92px;display:flex;flex-direction:column;gap:6px;align-items:center}.pz-now .pz-lv{background:#ff4fd8;color:#fff;transform:scale(1.15)}'
 +'.pz-lv{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 13px Poppins;background:rgba(255,255,255,.1)}.pz-lvok{background:#ffc94d;color:#1c1328}'
 +'.pz-c{position:relative;width:92px;height:104px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;cursor:pointer;font-family:Poppins,sans-serif}'
 +'.pz-p{background:linear-gradient(160deg,rgba(255,79,216,.22),rgba(89,167,255,.16));border-color:rgba(255,79,216,.5)}.pz-e{background:transparent;border:1px dashed rgba(255,255,255,.08);cursor:default}'
 +'.pz-ic{font-size:30px}.pz-v{font:800 14px Poppins;color:#ffc94d}.pz-cv{width:62px;height:62px}.pz-n{font:700 10px/1.1 Poppins;text-align:center;margin-top:2px}'
 +'.pz-st{position:absolute;top:4px;right:6px;font-size:12px}.pz-go{position:absolute;left:0;right:0;top:auto;bottom:-9px;margin:auto;width:max-content;background:#ffc94d;color:#1c1328;border-radius:8px;padding:1px 6px;font:800 10px Poppins}'
 +'.pz-ok{animation:pzGlow 1.4s ease-in-out infinite}.pz-done{opacity:.45}.pz-lock{filter:grayscale(.6);opacity:.75}';document.head.append(st)})();

/* ======================= BATALLAS DE BICHOS ======================= */
const BEAT={fuego:['planta','aire'],planta:['agua','roca'],agua:['fuego','roca'],rayo:['agua','aire'],roca:['rayo','fuego'],sombra:['cosmos','planta'],cosmos:['sombra','rayo'],aire:['planta','sombra']};
const effk=(a,d)=>(BEAT[a]||[]).includes(d)?1.6:(BEAT[d]||[]).includes(a)?.7:1;
const bstats=b=>{const sp=BSP[b.s]||{rar:0},n=natOf(b),m=1+.15*((b&&b.ev)|0);return{hp:Math.round((40+b.lv*6+sp.rar*14)*n[3]*m),atk:(6+b.lv*1.25+sp.rar*3)*m}};
const TRAINERS=[['Novata Lula',[['chispin',5],['burbujo',6]]],['Profe Ramiro',[['hojarin',10],['tizon',11],['charquin',10]]],['Capitana Neo',[['volteon',15],['coralito',16],['brasilla',15]]],
 ['Dr. Sombra',[['murcillo',22],['sombrito',22],['cristalo',23]]],['Campeón Crash',[['dracocho',30],['tifonchu',30],['neonix',31]]],['Leyenda X',[['crashon',40],['lunarix',40],['solaris',42]]]];
let BAT=null;
function openTrainers(){const done=ST().tr||0;open('<span class="tag">🧪 LAB. DE BICHOS</span><h2 style="margin-top:8px">Batallas de bichos</h2><p class="soft">Arma un equipo de hasta 3 bichos y vence a los entrenadores en orden. Cada victoria sube de nivel a tus bichos. Fuego le gana a planta, planta a agua, agua a fuego, rayo a agua, roca a rayo…</p><div class="rk" id="trl"></div><button class="btn alt" id="tr-cz" style="width:100%">🧪 Trabajar de Cazabichos</button>');
 $('#trl').innerHTML=TRAINERS.map((t,i)=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><div><b>'+(i<done?'✅ ':'')+t[0]+'</b><div class="soft" style="font-size:12px">'+t[1].map(x=>BSP[x[0]].n+' Nv'+x[1]).join(', ')+'</div></div><button class="btn'+(i>done?' alt':'')+'" data-i="'+i+'" style="min-height:42px;padding:4px 14px" '+(i>done?'disabled':'')+'>'+(i>done?'🔒':'Pelear')+'</button></div>').join('');
 $('#trl').onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!b.disabled)pickTeam(t=>batStart(t,TRAINERS[+b.dataset.i][1].map(([s,lv])=>({id:'npc'+s,s,lv,sh:0})),{npc:+b.dataset.i,name:TRAINERS[+b.dataset.i][0]}))};
 $('#tr-cz').onclick=()=>openJob('cientifico');bxTrainerExtras()}
function pickTeam(cb){const L=(S.bichos||[]).slice().sort((a,b)=>b.lv-a.lv);if(!L.length){toast('Primero atrapa bichos');return}let sel=L.slice(0,3).map(b=>b.id);
 open('<span class="tag">TU EQUIPO</span><h2 style="margin-top:8px">Elige hasta 3 bichos</h2><div class="row" id="pt"></div><button class="btn" id="pt-go" style="width:100%">¡A pelear!</button>');
 const draw=()=>{$('#pt').innerHTML=L.map(b=>'<button class="opt'+(sel.includes(b.id)?' sel':'')+'" data-id="'+b.id+'">'+(b.sh?'✨':'')+BSP[b.s].n+' Nv'+b.lv+'</button>').join('')};draw();
 $('#pt').onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;const id=b.dataset.id;if(sel.includes(id))sel=sel.filter(x=>x!==id);else if(sel.length<3)sel.push(id);draw()};
 $('#pt-go').onclick=()=>{if(!sel.length)return;cb(sel.map(id=>Object.assign({},L.find(b=>b.id===id))))}}
function batStart(mine,foe,opt){const mk=b=>Object.assign({},b,bstats(b),{max:bstats(b).hp,df:0});BAT=Object.assign({A:mine.map(mk),B:foe.map(mk),ia:0,ib:0,log:'¡Empieza la batalla!',busy:false,t0:performance.now()},opt);batUI()}
function batUI(){const B=BAT;if(!B)return;const a=B.A[B.ia],b=B.B[B.ib];
 open('<span class="tag">⚔️ BATALLA'+(B.name?' · '+esc(B.name).toUpperCase():'')+'</span><canvas id="bc2" width="640" height="420" style="width:100%;max-width:340px;display:block;margin:8px auto;border-radius:16px;background:linear-gradient(#3a6a4a,#25402f)"></canvas><p style="font-weight:700;text-align:center;min-height:24px" id="blog"></p>'
  +'<p class="soft" style="text-align:center;font-size:12px;margin:0 0 6px">'+BSP[a.s].n+' · '+cap(BSP[a.s].el)+' · '+RARN[Math.min(3,BSP[a.s].rar)]+' · Naturaleza '+natOf(a)[0]+' ('+natOf(a)[1]+')'+(a.brn?' · 🔥':'')+(a.par?' · ⚡paralizado':'')+(a.ab?' · 💢':'')+'</p><div id="bmv" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+movesOf(a).map(k=>{const i=mvInfo(k,a),sg=k.startsWith('sig_');return '<button class="btn'+(i[5]==='def'||i[5]==='heal'||i[5]==='wall'||i[5]==='atkup'?' alt':'')+'" data-m="'+k+'" style="min-height:50px;padding:4px 8px;font-size:13px;line-height:1.15'+(sg?';grid-column:1/-1;background:linear-gradient(90deg,#ffc94d,#ff4fd8);color:#1c1328':'')+'">'+i[1]+' '+i[0]+'<br><span style="font-size:10px;opacity:.8">'+(i[2]?cap(i[2]):'Normal')+(i[3]?' · poder '+Math.round(i[3]*50):'')+(i[5]&&!['def','heal','wall','atkup'].includes(i[5])?' · '+({burn:'quema',par:'paraliza',flinch:'asusta',drain:'roba vida',multi:'varios golpes',multi2:'3 golpes',crit:'crítico'})[i[5]]:'')+'</span></button>'}).join('')+'</div><div class="row" id="bsw">'+B.A.map((x,i)=>'<button class="opt'+(i===B.ia?' sel':'')+'" data-i="'+i+'" '+(x.hp<=0?'disabled':'')+'>'+BSP[x.s].n+' '+Math.max(0,Math.round(x.hp))+'❤️</button>').join('')+'</div>'+(B.pvp?'':'<button class="btn alt" id="b-run" style="width:100%">Huir</button>'));
 $('#blog').textContent=B.log;const g=$('#bc2').getContext('2d');let alive=true;
 const lp=t=>{if(!$('#bc2'))return;const a2=B.A[B.ia],b2=B.B[B.ib];g.clearRect(0,0,640,420);g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(170,360,110,26,0,0,7);g.ellipse(470,170,100,24,0,0,7);g.fill();
  const hit=B.anim&&t-B.anim.t<450?B.anim:null;drawBichoE(g,a2,170+(hit&&hit.who==='A'?Math.sin((t-hit.t)/30)*6:0),360,2.6,t/1000,a2.sh);g.save();g.translate(470,170);g.scale(-1,1);drawBichoE(g,b2,(hit&&hit.who==='B'?Math.sin((t-hit.t)/30)*6:0),0,2.2,t/1000,b2.sh);g.restore();if(hit)batFx(g,hit,t);
  const bar=(x,y,o,nm)=>{g.fillStyle='rgba(20,12,30,.8)';g.beginPath();g.roundRect(x,y,240,54,12);g.fill();g.fillStyle='#fff';g.font='800 20px Poppins';g.textAlign='left';g.fillText(nm+' Nv'+o.lv,x+12,y+24);g.fillStyle='#2a1d3b';g.fillRect(x+12,y+34,216,10);g.fillStyle=o.hp/o.max>.5?'#5fe0b5':o.hp/o.max>.2?'#ffc94d':'#ff5d5d';g.fillRect(x+12,y+34,216*Math.max(0,o.hp/o.max),10)};
  bar(370,300,a2,BSP[a2.s].n);bar(20,20,b2,BSP[b2.s].n);requestAnimationFrame(lp)};requestAnimationFrame(lp);
 $('#bmv').onclick=e=>{const b2=e.target.closest('[data-m]');if(b2)batTurn(b2.dataset.m)};
 $('#bsw').onclick=e=>{const b2=e.target.closest('[data-i]');if(!b2||b2.disabled||B.busy)return;B.ia=+b2.dataset.i;B.log='¡Adelante, '+BSP[B.A[B.ia].s].n+'!';if(B.pvp)B.pvp.switchTo(B.ia);batUI()};
 const r=$('#b-run');if(r)r.onclick=()=>{BAT=null;close()}}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function batTurn(m){const B=BAT;if(!B||B.busy)return;if(B.pvp){B.pvp.send(m);return}B.busy=true;const a=B.A[B.ia],b=B.B[B.ib];
 const r1=batHit(a,b,m);B.anim={who:'B',t:performance.now(),el:(mvInfo(m,a)||[])[2]||''};snd(m==='esp'?900:500,.1);let txt=r1.txt;
 if(b.hp<=0){txt+=' · ¡'+BSP[b.s].n+' cayó!';B.ib++;if(B.ib>=B.B.length)return batEnd(true,txt)}
 else{const mv=batAI(b,a);const r2=batHit(b,a,mv);txt+=' · '+r2.txt;setTimeout(()=>{if(BAT===B)B.anim={who:'A',t:performance.now(),el:(mvInfo(mv,b)||[])[2]||''}},400);if(a.hp<=0){txt+=' · ¡'+BSP[a.s].n+' cayó!';const nx=B.A.findIndex(x=>x.hp>0);if(nx<0)return batEnd(false,txt);B.ia=nx}}
 B.log=txt;B.busy=false;batUI()}
function batEnd(win,txt){const B=BAT;BAT=null;let extra='';
 if(win){const ids=B.A.map(x=>x.id);S.bichos=(S.bichos||[]).map(b=>ids.includes(b.id)&&b.lv<50?Object.assign({},b,{lv:b.lv+1}):b);extra=' Tus bichos subieron de nivel.';
  if(B.npc!==undefined&&B.npc>=(ST().tr||0)){stMax('tr',B.npc+1);prize(40+B.npc*30,'venciste a '+B.name)}else prize(15,'batalla ganada');addXP(25+(B.npc||0)*10)}else addXP(8);
 scheduleSave();open('<span class="tag">⚔️ BATALLA</span><h2 style="margin-top:8px">'+(win?'🏆 ¡Ganaste!':'Perdiste esta vez')+'</h2><p class="soft"></p><button class="btn" id="be-ok" style="width:100%">Seguir</button>');SH.querySelector('.soft').textContent=txt+extra;$('#be-ok').onclick=B.pvp?close:openTrainers;if(B.bx)bxEnd(B,win)}
// batalla en vivo contra otro jugador (cada quien elige su movimiento; el anfitrión resuelve)
async function batInviteCreate(){const r=rPush(rRef(rdb,'bat'));await rSet(r,{a:uid,an:S.name,st:'inv',t:Date.now()});rOnDisconnect(r).remove().catch(()=>{});return r.key}
function batLive(id,me){const R=rRef(rdb,'bat/'+id),ot=me==='a'?'b':'a';let V=null,un=null,raf=0,anim=null,lastN=0,picked=false,sel=null,ended=false,tmo=0;
 const L=(S.bichos||[]).slice().sort((x,y)=>y.lv-x.lv);if(!L.length){toast('Primero atrapa bichos');return}sel=L.slice(0,3).map(b=>b.id);
 rOnDisconnect(rRef(rdb,'bat/'+id+'/x'+me)).set(1).catch(()=>{});
 const mk=b=>{const s=bstats(b);return{id:b.id,s:b.s,lv:b.lv,sh:b.sh|0,ev:b.ev|0,hp:s.hp,max:s.hp,atk:s.atk,df:0}};
 const nm=x=>bxName(x);const name=s=>s===me?'Tú':(V&&V[s+'n'])||'Rival';
 const leave=()=>{cancelAnimationFrame(raf);if(un){un();un=null}};
 const finish=(win,why)=>{if(ended)return;ended=true;leave();let txt='';
  if(win){const rid=V&&V[ot]||'x',ok=pvpOk(rid);if(ok.ok){pvpMark(rid);const ids=(V&&V.S?V.S[me]:[]).map(x=>x.id);S.bichos=(S.bichos||[]).map(b=>ids.includes(b.id)&&b.lv<50?Object.assign({},b,{lv:b.lv+1}):b);prize(lvC(80),'ganaste la batalla');addXP(lvX(40),1);txt='Tus bichos subieron de nivel. +monedas'}else txt=ok.why}else{addXP(lvX(10),1);txt='¡Suerte para la próxima!'}
  scheduleSave();open('<span class="tag">⚔️ BATALLA EN VIVO</span><h2 style="margin-top:8px;text-align:center">'+(win?'🏆 ¡Ganaste!':'😵 Perdiste')+'</h2><p style="text-align:center">'+esc(why||'')+'</p><p class="soft" style="text-align:center">'+esc(txt)+'</p><button class="btn" id="bl-ok" style="width:100%">Seguir</button>');$('#bl-ok').onclick=close;
  if(me==='a')setTimeout(()=>rRemove(R).catch(()=>{}),6000)};
 const act=async(m,sw)=>{if(!V||V.st!=='fight'||V.turn.who!==me||anim)return;const S2=JSON.parse(JSON.stringify(V.S)),ix={a:V.ia|0,b:V.ib|0};let last;
  if(sw!==undefined){ix[me]=sw;last={by:me,sw:1,txt:'¡'+name(me)+' cambia a '+nm(S2[me][sw])+'!'}}
  else{const A=S2[me][ix[me]],D=S2[ot][ix[ot]],h0=D.hp,a0=A.hp;const r=batHit(A,D,m);const mi=mvInfo(m==='atk'?movesOf(A)[0]:m,A);last={by:me,m,txt:r.txt,dmg:Math.max(0,Math.round(h0-D.hp)),heal:Math.max(0,Math.round(A.hp-a0)),ic:mi[1],el:mi[2]||BSP[A.s].el,crit:/Crítico/.test(r.txt),sup:/Súper/.test(r.txt)}}
  [me,ot].forEach(s=>{const T=S2[s];if(T[ix[s]].hp<=0){T[ix[s]].hp=0;const nx=T.findIndex(x=>x.hp>0);if(nx>=0){ix[s]=nx;last.txt+=' · ¡'+nm(T[ix[s]===nx?nx:0])+' sale a pelear!'}}});
  const winS=S2[ot].every(x=>x.hp<=0)?me:S2[me].every(x=>x.hp<=0)?ot:'';const n=(V.turn.n|0)+1;last.n=n;
  await rUpdate(R,{S:S2,ia:ix.a,ib:ix.b,last,turn:{n,who:ot},dl:Date.now()+25000,...(winS?{st:'end',win:winS}:{}),['to'+me]:0}).catch(()=>toast('No se pudo enviar el movimiento'))};
 // pantalla
 const draw=()=>{const v=V;if(!v)return;if(v.st==='inv'){open('<span class="tag">⚔️ BATALLA EN VIVO</span><h2 style="margin-top:8px;text-align:center">Esperando que tu rival acepte…</h2><p class="soft" style="text-align:center">Si no acepta en 1 minuto, se cancela.</p><button class="btn alt" id="bl-x" style="width:100%">Cancelar</button>');$('#bl-x').onclick=()=>{leave();rRemove(R).catch(()=>{});close()};return}
  if(v.st==='pick'){const mine=!!v['t'+me],his=!!v['t'+ot];open('<span class="tag">⚔️ BATALLA EN VIVO · '+esc(name(ot)).toUpperCase()+'</span><h2 style="margin-top:8px">Elige hasta 3 bichos</h2><div class="rk"><div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><span>Tú</span><b>'+(mine?'✅ Listo':'Eligiendo…')+'</b></div><div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><span>'+esc(name(ot))+'</span><b>'+(his?'✅ Listo':'⏳ Eligiendo…')+'</b></div></div>'+
   (mine?'<p class="soft" style="text-align:center">Esperando a que '+esc(name(ot))+' elija su equipo…</p>':'<div class="row" id="bl-t" style="flex-wrap:wrap">'+L.map(b=>'<button class="opt'+(sel.includes(b.id)?' sel':'')+'" data-id="'+b.id+'">'+(b.sh?'✨':'')+nm(b)+' Nv'+b.lv+'</button>').join('')+'</div><button class="btn" id="bl-go" style="width:100%;margin-top:6px">¡Listo!</button>')+'<button class="btn alt" id="bl-x" style="width:100%;margin-top:6px">Salir</button>');
   $('#bl-x').onclick=()=>{leave();rUpdate(R,{['x'+me]:1}).catch(()=>{});close()};
   if(!mine){$('#bl-t').onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;const i=b.dataset.id;if(sel.includes(i))sel=sel.filter(x=>x!==i);else if(sel.length<3)sel.push(i);draw()};
    $('#bl-go').onclick=()=>{if(!sel.length){toast('Elige al menos 1');return}rUpdate(R,{['t'+me]:sel.map(i=>mk(L.find(b=>b.id===i)))}).catch(()=>{})}}return}
  if(v.st==='fight'||v.st==='end'){if(!$('#bl-c')){open('<span class="tag">⚔️ BATALLA EN VIVO · TÚ VS '+esc(name(ot)).toUpperCase()+'</span><canvas id="bl-c" width="640" height="420" style="width:100%;max-width:340px;display:block;margin:6px auto;border-radius:16px;background:linear-gradient(#3a6a4a,#25402f)"></canvas><div id="bl-tn" style="text-align:center;font-weight:800;font-size:17px;min-height:26px"></div><p id="bl-log" style="text-align:center;min-height:40px;font-size:14px;margin:4px 0"></p><div id="bl-mv" style="display:grid;grid-template-columns:1fr 1fr;gap:8px"></div><div class="row" id="bl-sw" style="margin-top:6px;flex-wrap:wrap"></div><button class="btn alt" id="bl-x" style="width:100%;margin-top:6px">Rendirse</button>');
    $('#bl-x').onclick=()=>{if(!confirm('¿Rendirte? Pierdes la batalla.'))return;rUpdate(R,{st:'end',win:ot,why:name(me)+' se rindió'}).catch(()=>{})};loop()}ui()}};
 const ui=()=>{const v=V;if(!v||!v.S||!$('#bl-mv'))return;const my=v.S[me][me==='a'?v.ia|0:v.ib|0],myT=v.turn.who===me&&!anim&&v.st==='fight';
  $('#bl-mv').innerHTML=movesOf(my).map(k=>{const i=mvInfo(k,my);return '<button class="btn'+(myT?'':' alt')+'" data-m="'+k+'" '+(myT?'':'disabled')+' style="min-height:46px;font-size:14px">'+i[1]+' '+i[0]+'</button>'}).join('');
  $('#bl-sw').innerHTML=v.S[me].map((x,i)=>'<button class="opt" data-i="'+i+'" '+(!myT||x.hp<=0||i===(me==='a'?v.ia|0:v.ib|0)?'disabled':'')+'>'+nm(x)+' '+Math.max(0,Math.round(x.hp))+'/'+x.max+'</button>').join('');
  $('#bl-mv').onclick=e=>{const b=e.target.closest('[data-m]');if(b&&!b.disabled)act(b.dataset.m)};$('#bl-sw').onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!b.disabled)act(null,+b.dataset.i)};
  if(!anim)$('#bl-log').textContent=v.last?v.last.txt:'¡Empieza la batalla! Empieza '+name(v.turn.who)+'.'};
 const loop=()=>{const c=$('#bl-c');if(!c||!V||!V.S){raf=requestAnimationFrame(loop);return}const g=c.getContext('2d'),t=performance.now(),v=V;g.clearRect(0,0,640,420);
  g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(170,360,110,26,0,0,7);g.ellipse(470,170,100,24,0,0,7);g.fill();
  const my=v.S[me][me==='a'?v.ia|0:v.ib|0],fo=v.S[ot][me==='a'?v.ib|0:v.ia|0];let mx=0,fx=0,flashF=0,flashM=0;
  if(anim){const k=(t-anim.t0)/1600;if(k>=1){anim=null;ui()}else{const mine=anim.by===me;const lunge=k<.25?Math.sin(k/.25*Math.PI)*40:0;if(mine)mx=lunge;else fx=-lunge;
    if(k>.2&&k<.6&&!anim.sw&&!anim.heal){const p=(k-.2)/.4,sx=mine?200:450,sy=mine?300:180,ex=mine?450:200,ey=mine?180:300;const px=sx+(ex-sx)*p,py=sy+(ey-sy)*p-Math.sin(p*Math.PI)*60;const col={fuego:'#ff7b3a',agua:'#59a7ff',planta:'#5fe0b5',rayo:'#ffe14d',roca:'#c9a46a',sombra:'#8a5cff',cosmos:'#ff4fd8',aire:'#dff6ff'}[anim.el]||'#fff';
     g.fillStyle=col;g.globalAlpha=.35;g.beginPath();g.arc(px,py,30,0,7);g.fill();g.globalAlpha=1;g.font='44px sans-serif';g.textAlign='center';g.fillText(anim.ic||'✦',px,py+15)}
    if(k>.55&&k<.85&&anim.dmg>0){const sh=Math.sin(t/25)*8;if(mine)fx=sh;else mx=sh;if(mine)flashF=1;else flashM=1}
    if(k>.55){const p=(k-.55)/.45,tx=mine?470:170,ty=(mine?110:300)-p*50;g.globalAlpha=1-p;g.font='900 '+(anim.crit?42:34)+'px Poppins';g.textAlign='center';g.fillStyle=anim.heal?'#5fe0b5':anim.crit?'#ffc94d':'#fff';g.strokeStyle='#1c1328';g.lineWidth=6;const tx2=anim.heal?'+'+anim.heal:anim.dmg>0?'-'+anim.dmg:anim.sw?'':'¡Falló!';g.strokeText(tx2,tx,ty);g.fillText(tx2,tx,ty);if(anim.sup&&p<.8){g.font='800 20px Poppins';g.strokeText('¡Súper efectivo!',tx,ty+30);g.fillText('¡Súper efectivo!',tx,ty+30)}g.globalAlpha=1}}}
  if(my){g.save();if(flashM)g.globalAlpha=.5+.5*Math.sin(t/30);drawBichoE(g,my,170+mx,360,2.6,t/1000,my.sh);g.restore()}
  if(fo){g.save();g.translate(470+fx,170);g.scale(-1,1);if(flashF)g.globalAlpha=.5+.5*Math.sin(t/30);drawBichoE(g,fo,0,0,2.2,t/1000,fo.sh);g.restore()}
  const bar=(x,y,o,lbl)=>{if(!o)return;g.fillStyle='rgba(20,12,30,.82)';g.beginPath();g.roundRect(x,y,250,58,12);g.fill();g.fillStyle='#fff';g.font='800 18px Poppins';g.textAlign='left';g.fillText(lbl+': '+nm(o)+' Nv'+o.lv,x+12,y+24);g.fillStyle='#2a1d3b';g.fillRect(x+12,y+36,226,10);const r=Math.max(0,o.hp/o.max);g.fillStyle=r>.5?'#5fe0b5':r>.2?'#ffc94d':'#ff5d5d';g.fillRect(x+12,y+36,226*r,10)};
  bar(370,300,my,'Tú');bar(20,20,fo,(name(ot)||'').slice(0,8));
  // turno y reloj
  const tn=$('#bl-tn');if(tn&&v.st==='fight'){const left=Math.max(0,Math.ceil(((v.dl||0)-Date.now())/1000));const txt=anim?'⚔️ …':v.turn.who===me?'🟢 ¡TU TURNO! Elige un ataque · '+left+' s':'⏳ Turno de '+name(ot)+'… '+left+' s';if(tn.textContent!==txt){tn.textContent=txt;tn.style.color=v.turn.who===me?'#5fe0b5':'#ffc94d'}
   // si se acaba el tiempo: ataque básico automático (el que espera también puede hacerlo por el otro si no responde)
   if(!anim&&Date.now()>(v.dl||0)&&Date.now()-tmo>3000){tmo=Date.now();if(v.turn.who===me)act('atk');else if(Date.now()>(v.dl||0)+8000){const miss=(v['to'+ot]|0)+1;if(miss>=3)rUpdate(R,{st:'end',win:me,why:name(ot)+' dejó de responder'}).catch(()=>{});else rUpdate(R,{['to'+ot]:miss,dl:Date.now()+25000}).catch(()=>{})}}}
  raf=requestAnimationFrame(loop)};
 un=rOnValue(R,s=>{const v=s.val();if(!v){if(!ended){leave();if(V&&V.st==='fight')finish(true,'Tu rival se fue');else{toast('La batalla se canceló');close()}}return}V=v;
  if(v['x'+ot]&&!ended&&v.st!=='end'){if(v.st==='fight'){rUpdate(R,{st:'end',win:me,why:name(ot)+' se salió'}).catch(()=>{})}else{leave();toast(name(ot)+' salió de la batalla');rRemove(R).catch(()=>{});close();return}}
  if(me==='a'&&v.st==='inv'&&v.b)rUpdate(R,{st:'pick'}).catch(()=>{});
  if(me==='a'&&v.st==='pick'&&v.ta&&v.tb){const first=(v.ta[0].lv>=v.tb[0].lv)?'a':'b';rUpdate(R,{st:'fight',S:{a:v.ta,b:v.tb},ia:0,ib:0,turn:{n:0,who:first},dl:Date.now()+25000}).catch(()=>{});return}
  if(v.last&&(v.last.n|0)>lastN){lastN=v.last.n;anim=Object.assign({t0:performance.now()},v.last);if(v.last.by!==me||true){snd(v.last.dmg>0?500:800,.1)}if($('#bl-log'))$('#bl-log').textContent=v.last.txt}
  if(v.st==='end'&&!ended){draw();setTimeout(()=>finish(v.win===me,v.why||''),anim?1700:300);return}
  draw()});
 if(me==='a')setTimeout(()=>{if(V&&V.st==='inv'){leave();rRemove(R).catch(()=>{});toast('Tu rival no aceptó la batalla');close()}},60000)}


/* ======================= MAZMORRAS: MONSTRUOS NUEVOS Y TORRE INFINITA ======================= */
Object.assign(EN,{
 bomba:{n:'Bombardilla',hp:45,dmg:30,spd:150,r:18,col:'#ff5d5d',xp:20,boom:1,drop:[['magma',.4]]},
 mago:{n:'Brujo',hp:90,dmg:18,spd:70,r:22,col:'#8a5cff',xp:40,ranged:1,tele:1,drop:[['esencia',.35]]},
 escudo:{n:'Escudero',hp:200,dmg:22,spd:70,r:26,col:'#9aa6b8',xp:45,shield:1,drop:[['hierro',.8]]},
 slime:{n:'Slime gigante',hp:160,dmg:14,spd:55,r:30,col:'#5fe0b5',xp:30,split:1,drop:[['veneno',.6]]},
 minislime:{n:'Slime',hp:40,dmg:8,spd:95,r:16,col:'#8ff0cf',xp:8,drop:[]},
 chaman:{n:'Chamán',hp:110,dmg:10,spd:60,r:22,col:'#e0a36a',xp:42,heal:1,ranged:1,drop:[['esencia',.3]]},
 arana:{n:'Araña venenosa',hp:60,dmg:12,spd:200,r:18,col:'#3a2b20',xp:24,erratic:1,web:1,drop:[['veneno',.7]]},
 lava:{n:'Elemental de lava',hp:180,dmg:24,spd:80,r:26,col:'#ff7b3a',xp:50,trail:1,drop:[['magma',.8]]},
 yeti:{n:'Yeti',hp:260,dmg:26,spd:95,r:30,col:'#e8f4ff',xp:60,ice:1,ranged:1,drop:[['cristal',.7]]},
 hidra:{n:'Hidra del pantano',hp:4200,dmg:26,spd:80,r:56,col:'#3f9a52',xp:1100,boss:1,summon:'slime',drop:[['escama',1],['gema',1]]},
 magmor:{n:'Señor del Magma',hp:6000,dmg:34,spd:90,r:56,col:'#e0442e',xp:1500,boss:1,meteor:1,drop:[['corazon',1],['gema',1]]},
 yetirey:{n:'Rey Yeti',hp:8500,dmg:40,spd:100,r:58,col:'#cfe8ff',xp:2200,boss:1,ice:1,summon:'yeti',drop:[['colmillo',1],['gema',1]]},
 devorador:{n:'El Devorador',hp:13000,dmg:48,spd:110,r:62,col:'#2a1d3b',xp:3500,boss:1,summon:'mago',meteor:1,drop:[['ojo',1],['gema',1],['esencia',1]]}});
Object.assign(LOOT,{veneno:['Frasco de veneno',12],magma:['Roca de magma',22],cristal:['Cristal de hielo',30],esencia:['Esencia del abismo',50],escama:['Escama de hidra',700],corazon:['Corazón de magma',1000],colmillo:['Colmillo de Rey Yeti',1300],ojo:['Ojo del Devorador',2000]});
DUNG.splice(3,0,{id:'pantano',n:'Pantano tóxico',lvl:13,en:['slime','arana','chaman'],boss:'hidra',floor:['#24321f','#2b3a25'],wall:'#121a10',light:'160,255,120',coins:[9,18]},
 {id:'volcan',n:'Volcán de lava',lvl:17,en:['lava','bomba','esqueleto'],boss:'magmor',floor:['#3a1f1a','#44251e'],wall:'#1a0c08',light:'255,120,60',coins:[11,22]});
DUNG.push({id:'glaciar',n:'Glaciar eterno',lvl:22,en:['yeti','mago','escudo'],boss:'yetirey',floor:['#2a3a4a','#314455'],wall:'#121c26',light:'170,220,255',coins:[14,28]},
 {id:'abismo',n:'El Abismo',lvl:25,en:['mago','chaman','escudo','bomba','fantasma'],boss:'devorador',floor:['#160f22','#1c1430'],wall:'#07040c',light:'200,120,255',coins:[18,34]});
const TOWER={id:'torre',n:'Torre infinita',lvl:5,tower:1,en:Object.keys(EN).filter(k=>!EN[k].boss&&k!=='minislime'),boss:'reina',floor:['#2a2238','#30283f'],wall:'#120c1a',light:'255,201,77',coins:[6,14]};
// habilidades de los monstruos (se llama cada cuadro por enemigo)
function enemySpecial(e,dt,dist,dx,dy){const d=DG,E=EN[e.k],p=d.p;
 if(E.boom&&dist<e.r+40&&!e.dead2){e.dead2=1;e.hp=0;d.fx.push({ring:1,x:e.x,y:e.y,t:0,col:'#ff5d5d'});d.shake=10;snd(100,.3,'square',.08);if(Math.hypot(p.x-e.x,p.y-e.y)<110)hurtPlayer(e.dmg)}
 if(E.tele){e.tt=(e.tt||3+Math.random()*2)-dt;if(e.tt<=0){e.tt=3+Math.random()*2;for(let i=0;i<8;i++)d.fx.push({x:e.x,y:e.y,vx:(Math.random()-.5)*200,vy:(Math.random()-.5)*200,t:0,col:'#b37bff'});e.x=60+Math.random()*(d.AW-120);e.y=100+Math.random()*(d.AH*.5)}}
 if(E.heal){e.ht=(e.ht||2)-dt;if(e.ht<=0){e.ht=2.5;d.en.forEach(o=>{if(o!==e&&o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<220){o.hp=Math.min(o.max,o.hp+o.max*.12);dmgNum(o.x,o.y-o.r-10,'+','#5fe0b5')}})}}
 if(E.shield){e.sht=(e.sht||0)+dt;e.shOn=(e.sht%5)<2.5}
 if(E.web&&dist<e.r+30)p.slow=1.2;
 if(E.trail){e.trt=(e.trt||0)-dt;if(e.trt<=0){e.trt=.35;d.pud.push({x:e.x,y:e.y,t:3})}}
 if(E.ice&&dist<e.r+30)p.slow=1.5;
 if(E.summon){e.smt=(e.smt||6)-dt;if(e.smt<=0&&d.en.length<12){e.smt=8;for(let i=0;i<2;i++)addEnemy(E.summon,e.x+(Math.random()-.5)*160,e.y+60,1+(d.D.tower?d.floor*.15:0));msg('¡'+E.n+' invoca refuerzos!')}}
 if(E.meteor){e.mtt=(e.mtt||5)-dt;if(e.mtt<=0){e.mtt=6;for(let i=0;i<5;i++)d.emet.push({x:p.x+(Math.random()-.5)*220,y:p.y+(Math.random()-.5)*220,at:d.t+.9+i*.2,dmg:e.dmg*.8})}}}
function enemyFxUpdate(dt){const d=DG,p=d.p;p.slow=Math.max(0,(p.slow||0)-dt);
 d.pud.forEach(u=>u.t-=dt);d.pud=d.pud.filter(u=>u.t>0);if(d.pud.some(u=>Math.hypot(u.x-p.x,u.y-p.y)<26))hurtPlayer(6);
 d.emet=d.emet.filter(m=>{if(d.t<m.at)return true;d.fx.push({ring:1,x:m.x,y:m.y,t:.2,col:'#ff5d5d'});if(Math.hypot(m.x-p.x,m.y-p.y)<70)hurtPlayer(m.dmg);return false})}
function enemyFxDraw(g){const d=DG;d.pud.forEach(u=>{g.fillStyle='rgba(255,110,40,'+(.35*Math.min(1,u.t))+')';g.beginPath();g.arc(u.x,u.y,24,0,7);g.fill()});
 d.emet.forEach(m=>{const k=Math.max(0,Math.min(1,1-(m.at-d.t)/.9));g.strokeStyle='rgba(255,60,60,'+(.3+.6*k)+')';g.lineWidth=3;g.beginPath();g.arc(m.x,m.y,70,0,7);g.stroke();g.fillStyle='rgba(255,60,60,'+(.15*k)+')';g.fill()})}
function elitePick(sc){return Math.random()<Math.min(.25,.04+sc*.03)}

/* ======================= JEFE MUNDIAL (fines de semana o en eventos) ======================= */
const WB={x:CX,y:CY-260,max:80000};
const wbWeek=()=>Math.floor((Date.now()/864e5+4)/7);
const wbActive=()=>!!wbWin();
let WBS={hp:WB.max,on:false,sub:null,dmg:0,hitT:0,claim:false,win:null};
function wbStart(){const w=wbWin();if(!rdb||!w||(WBS.on&&WBS.win===w))return;if(WBS.sub)WBS.sub();WBS={hp:WB.max,on:true,sub:null,dmg:0,hitT:0,claim:false,win:w};const R=rRef(rdb,'wb/'+w+'/hp');
 WBS.sub=rOnValue(R,s=>{const v=s.val();if(v===null){rTx(R,cur=>cur===null?WB.max:cur).catch(()=>{});return}WBS.hp=v;if(v<=0)wbReward()})}
function wbAct(){if(!WBS.on||WBS.hp<=0)return null;if(Math.hypot(P.x-WB.x,P.y-WB.y)>230)return null;return{id:'wb',label:'⚔️ Mantén: atacar con '+((WEAP[rp().weap]||WEAP.escoba)[0]),hold:dt=>{WBS.hitT-=dt;if(WBS.hitT>0)return;const st=pStats(),wk=rp().weap,w=WEAP[wk]||WEAP.escoba;WBS.hitT=Math.max(.3,st.cd);const crit=Math.random()<st.crit,dmg=Math.min(380,Math.round(st.dmg*2.2*(.8+Math.random()*.4)*(crit?1.6:1)));P.dir=WB.x>=P.x?1:-1;WBS.sw=.22;if(w[6]==='r')(WBS.pr=WBS.pr||[]).push({x:P.x+P.dir*20,y:P.y-34,t:0,col:w[5]});(WBS.nm=WBS.nm||[]).push({x:WB.x+(Math.random()-.5)*120,y:WB.y-90,v:dmg,c:crit,t:0});
  rTx(rRef(rdb,'wb/'+WBS.win+'/hp'),cur=>cur===null?null:Math.max(0,cur-dmg)).then(r=>{if(r.committed){WBS.dmg+=dmg;burst(WB.x+(Math.random()-.5)*100,WB.y-60,'#ffc94d');snd(400,.05,'square',.04);rSet(rRef(rdb,'wb/'+WBS.win+'/d/'+uid),{v:WBS.dmg,n:S.name,b:S.barrio}).catch(()=>{});if(Math.random()<.15)addXP(5,1)}}).catch(()=>{})}}}
function wbFx(c){const dt=1/60,wk=rp().weap,w=WEAP[wk]||WEAP.escoba;WBS.sw=Math.max(0,(WBS.sw||0)-dt);const face=Math.atan2(WB.y-30-(P.y-30),WB.x-P.x);
 if(WBS.sw>0){const k=1-WBS.sw/.22;c.save();c.translate(P.x,P.y-30);
  if(w[6]==='r'){c.translate(Math.cos(face)*22,Math.sin(face)*22);drawWIcon(c,wk,0,0,.8)}
  else{c.rotate(face-1+k*2.2);c.fillStyle=w[5];c.beginPath();c.roundRect(12,-4,Math.min(70,w[4]*.5),8,4);c.fill();c.fillStyle='#5a3a2a';c.fillRect(4,-5,12,10)}c.restore();
  if(w[6]==='m'){c.strokeStyle='rgba(255,255,255,'+(WBS.sw/.22*.7)+')';c.lineWidth=8;c.beginPath();c.arc(P.x,P.y-30,Math.min(80,w[4]*.6),face-1.1,face+1.1);c.stroke()}}
 WBS.pr=(WBS.pr||[]).filter(p=>{p.t+=dt;const dx=WB.x-p.x,dy=WB.y-40-p.y,d=Math.hypot(dx,dy)||1;p.x+=dx/d*700*dt;p.y+=dy/d*700*dt;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,6,0,7);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(p.x,p.y,2.5,0,7);c.fill();return d>40&&p.t<1.5});
 WBS.nm=(WBS.nm||[]).filter(n=>{n.t+=dt;c.save();c.globalAlpha=Math.max(0,1-n.t);c.font='900 '+(n.c?26:20)+'px Poppins,sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#1c1328';const tx=(n.c?'¡'+n.v+'!':''+n.v);c.strokeText(tx,n.x,n.y-n.t*50);c.fillStyle=n.c?'#ff5d5d':'#ffc94d';c.fillText(tx,n.x,n.y-n.t*50);c.restore();return n.t<1})}
function wbDraw(c,ents){if(!WBS.on||!vis(WB.x,WB.y,300))return;ents.push([WB.y+61,()=>xmWB(c)]);ents.push([WB.y+60,()=>{const t=T,dead=WBS.hp<=0;c.save();c.translate(WB.x,WB.y);if(dead)c.globalAlpha=.3;
 wbMonster(c,t,dead,Math.max(0,WBS.hp)/WB.max);
 c.restore();label(c,'🌀 EL DEVORADOR · '+Math.max(0,WBS.hp).toLocaleString('es-MX')+' ❤️'+(wbLeft()!==null&&WBS.hp>0?' · ⏱ '+Math.floor(wbLeft()/60)+':'+String(wbLeft()%60).padStart(2,'0'):''),WB.x,WB.y-265,14,'rgba(120,10,40,.95)');
 c.fillStyle='rgba(0,0,0,.5)';c.fillRect(WB.x-110,WB.y-255,220,8);c.fillStyle='#ff2a4a';c.fillRect(WB.x-110,WB.y-255,220*Math.max(0,WBS.hp)/WB.max,8)}])}
async function wbReward(){if(WBS.claim||!WBS.dmg)return;WBS.claim=true;const k='oc-wb-'+WBS.win;try{if(localStorage.getItem(k))return;localStorage.setItem(k,'1')}catch(e){}
 wbGift()}
async function openWorldBoss(){open('<span class="tag">🌍 JEFE MUNDIAL</span><h2 style="margin-top:8px">El Devorador, General del Vacío</h2><p class="soft">'+(wbActive()?'¡Está en la plaza ahorita! Todos le pegan a la misma vida en vivo y solo hay 20 minutos. Si lo derrotan, cada uno que ayudó recibe un regalo: monedas, XP, gemas y puntos para su barrio.':'Aparece todos los días a la 1 pm, 5 pm y 9 pm (hora del centro de México) y solo se queda 20 minutos. Si lo derrotan a tiempo, cada uno que ayudó recibe un regalo.')+'</p>'+(()=>{let L=null;try{L=JSON.parse(localStorage.getItem('oc-wb-last')||'null')}catch(e){}return L?'<div class="lbl">🎁 Tu último regalo ('+new Date(L.t).toLocaleString('es-MX',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})+')</div><div class="rk"><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>🪙 +'+L.g+' monedas · ⭐ +300 XP · 💎 2 Gemas · 🏆 +30 puntos para tu barrio</span></div></div>':''})()+'<div class="lbl">Barrios que más daño hicieron</div><div class="rk" id="wbr"><p class="soft">Cargando…</p></div>'+(wbActive()?'<button class="btn" id="wb-go" style="width:100%">🚕 Ir a la plaza</button>':''));
 const g=$('#wb-go');if(g)g.onclick=()=>{close();taxi([WB.x,WB.y+120])};
 try{const s=await rGet(rRef(rdb,'wb/'+(WBS.win||wbWin())+'/d'));const sums={};Object.values(s.val()||{}).forEach(x=>{sums[x.b]=(sums[x.b]||0)+(x.v||0)});const el=$('#wbr');if(!el)return;const L=BAR.map(b=>[b,sums[b.id]||0]).sort((a,b)=>b[1]-a[1]);
  el.innerHTML=L.map(([b,v],i)=>'<div class="rrow"><span>'+(i+1)+'</span><span><span class="dot" style="background:'+b.c+'"></span> '+b.n+'</span><span>'+v.toLocaleString('es-MX')+'</span></div>').join('')}catch(e){}}

/* ======================= RANKINGS ======================= */
const RANKS2=[['pts','⚽ Puntos','pts'],['lvl','⭐ Nivel','rpg.lvl'],['k','👹 Monstruos','st.k'],['b','💀 Jefes','st.b'],['w','🏰 Mazmorras','st.w'],['tw','🗼 Torre','st.tw'],['c','🐛 Bichos','st.c'],['tr','🥊 Entrenadores','st.tr'],['fw','⚽ Partidos','st.fw'],['ar','🚓 Arrestos','st.ar'],['pv','⚔️ Duelos','st.pv'],['d','☠️ Caídas','st.d']];
async function openRank2(tab){tab=tab||'pts';const R=RANKS2.find(r=>r[0]===tab);
 open('<h2>Rankings</h2><div class="row" id="rkt">'+RANKS2.map(r=>'<button class="opt'+(r[0]===tab?' sel':'')+'" data-t="'+r[0]+'" style="font-size:13px">'+r[1]+'</button>').join('')+'</div>'+(tab==='pts'?'<div class="lbl">Barrios</div><div class="rk" id="rb"><p class="soft">Cargando…</p></div>':'')+'<div class="lbl">Top 15</div><div class="rk" id="rp2"><p class="soft">Cargando…</p></div>');
 $('#rkt').onclick=e=>{const b=e.target.closest('[data-t]');if(b)openRank2(b.dataset.t)};
 if(tab==='pts'){try{const pcol=collection(db,'players');const sums=await Promise.all(BAR.map(b=>getAggregateFromServer(query(pcol,where('barrio','==',b.id)),{p:sum('pts')}).then(r=>[b,r.data().p||0])));sums.sort((a,b)=>b[1]-a[1]);const mx=Math.max(1,...sums.map(s=>s[1]));const rb=$('#rb');if(rb)rb.innerHTML=sums.map((x,i)=>'<div class="rrow"><span>'+(i+1)+'</span><div><div>'+x[0].n+'</div><div class="track"><i style="width:'+(x[1]/mx*100)+'%;background:'+x[0].c+'"></i></div></div><span>'+Number(x[1]).toLocaleString('es-MX')+'</span></div>').join('')}catch(e){}}
 try{const q=await getDocs(query(collection(db,'players'),orderBy(R[2],'desc'),limit(16)));const el=$('#rp2');if(!el)return;el.innerHTML='';let i=0;
  q.forEach(d=>{if(NORANK.includes(d.id)||i>=15)return;const v=d.data();i++;const val=R[2].split('.').reduce((o,k)=>o&&o[k],v)||0;const r=document.createElement('div');r.className='rrow'+(d.id===uid?' me':'');r.innerHTML='<span>'+(i<=3?['🥇','🥈','🥉'][i-1]:i)+'</span><span></span><b></b>';r.children[1].textContent='Nv'+((v.rpg&&v.rpg.lvl)||1)+' · '+(v.name||'?')+(d.id===uid?' (tú)':'');r.children[2].textContent=Number(val).toLocaleString('es-MX');r.style.cursor='pointer';r.onclick=()=>openProfile(d.id);el.append(r)});
  if(!i)el.innerHTML='<p class="soft">Todavía nadie. ¡Sé el primero!</p>'}catch(e){const el=$('#rp2');if(el)el.innerHTML='<p class="soft">No se pudo cargar.</p>'}}


/* ======================= COMPAÑEROS (mascotas con bonos) ======================= */
// [id, nombre, precio monedas (0 = regalo o dinero real), tipo c/p/g, emoji, bonos, descripción]
// bonos: spd velocidad, xp experiencia, coin monedas, cap captura, f = pelea en mazmorras (daño base), rev = revive 1 vez por mazmorra
const COMP=[
 ['mariposa','Mariposa',0,'g','🦋',{xp:.05},'Regalo exclusivo de los primeros 25 vecinos'],
 ['conejo','Conejo veloz',8000,'c','🐰',{spd:.10},'+10% velocidad en la ciudad y mazmorras'],
 ['perico','Perico',12000,'c','🦜',{cap:.12},'+12% de probabilidad al atrapar bichos'],
 ['buho','Búho sabio',15000,'c','🦉',{xp:.12},'+12% de experiencia en todo'],
 ['zorro','Zorro astuto',20000,'c','🦊',{coin:.08},'+8% monedas en todo lo que ganas'],
 ['lobo','Lobo guardián',45000,'c','🐺',{f:22,spd:.05},'Pelea contigo en las mazmorras · +5% velocidad'],
 ['unicornio','Unicornio',0,'p','🦄',{spd:.25,xp:.10},'Raro · +25% velocidad y +10% experiencia'],
 ['dragoncito','Dragoncito',0,'p','🐉',{f:34,xp:.15},'Raro · lanza fuego en las mazmorras · +15% experiencia'],
 ['fenix','Fénix',0,'p','🔥',{f:28,rev:1,coin:.05},'Raro · pelea, te revive una vez por mazmorra · +5% monedas']];
const COMPM=Object.fromEntries(COMP.map(c=>[c[0],c]));
const COMP_PRICE={unicornio:'$3.99',dragoncito:'$4.99',fenix:'$6.99'};
const compOwned=k=>{const c=COMPM[k];if(!c)return false;return c[3]==='p'?(S.prem||[]).includes('pet_'+k):(S.cp||[]).includes(k)};
const compCur=()=>S.cpo&&compOwned(S.cpo)?COMPM[S.cpo]:null;
const compB=k=>{const c=compCur();return c?(c[5][k]||0):0};
const compSpd=()=>1+compB('spd'), compXP=()=>1+compB('xp'), compCoin=()=>compB('coin'), compCap=()=>1+compB('cap');
const CPF={x:0,y:0,ok:0};

function drawComp(c,k,x,y,t,dir,sc){if(!COMPM[k])return;c.save();c.translate(x,y);c.scale((sc||1)*(dir<0?-1:1),sc||1);
 const fl=Math.sin(t*9),hov=Math.sin(t*3)*3;
 const sh=(w)=>{c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(0,0,w,w*.32,0,0,7);c.fill()};
 const eye=(ex,ey,r)=>{c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,r,0,7);c.fill();c.fillStyle='#1c1328';c.beginPath();c.arc(ex+r*.25,ey,r*.55,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ex+r*.45,ey-r*.3,r*.22,0,7);c.fill()};
 if(k==='mariposa'){sh(6);c.translate(0,-30+hov);const w=.55+.45*Math.abs(fl);
  for(const sg of[-1,1]){const g=c.createLinearGradient(0,-12,sg*16,6);g.addColorStop(0,'#ff9bd2');g.addColorStop(1,'#7fb4ff');c.fillStyle=g;
   c.beginPath();c.ellipse(sg*8*w,-5,9*w,8,sg*.5,0,7);c.fill();c.beginPath();c.ellipse(sg*6*w,5,6*w,5,-sg*.4,0,7);c.fill();
   c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(sg*9*w,-6,2.2*w,0,7);c.fill()}
  c.fillStyle='#3a2b4d';rr(c,-1.6,-9,3.2,16,1.6);c.fill();c.strokeStyle='#3a2b4d';c.lineWidth=1;c.beginPath();c.moveTo(0,-9);c.quadraticCurveTo(-3,-15,-5,-16);c.moveTo(0,-9);c.quadraticCurveTo(3,-15,5,-16);c.stroke()}
 if(k==='conejo'){const hop=Math.abs(Math.sin(t*6))*5;sh(11);c.translate(0,-hop);
  c.fillStyle='#f4ecf2';c.beginPath();c.ellipse(0,-11,12,10,0,0,7);c.fill();c.beginPath();c.arc(8,-20,8,0,7);c.fill();
  for(const o of[0,5]){c.fillStyle='#f4ecf2';c.beginPath();c.ellipse(5+o,-34,3,9,-.2+o*.03,0,7);c.fill();c.fillStyle='#ffb3c8';c.beginPath();c.ellipse(5+o,-34,1.4,6,-.2+o*.03,0,7);c.fill()}
  c.fillStyle='#fff';c.beginPath();c.arc(-12,-12,4,0,7);c.fill();eye(11,-21,2.4);c.fillStyle='#ff8fb1';c.beginPath();c.arc(15.5,-18,1.6,0,7);c.fill()}
 if(k==='perico'){sh(8);c.translate(0,-30+hov);c.fillStyle='#3fc96a';c.beginPath();c.ellipse(0,0,8,11,0,0,7);c.fill();
  c.fillStyle='#ffd84d';c.beginPath();c.arc(1,-11,7,0,7);c.fill();c.fillStyle='#e8453c';c.beginPath();c.moveTo(-4,8);c.lineTo(-9,22);c.lineTo(0,10);c.fill();
  c.fillStyle='#2b9e55';c.beginPath();c.ellipse(-5,0,4,9*(.6+.4*Math.abs(fl)),.3,0,7);c.fill();c.fillStyle='#ff9a3c';c.beginPath();c.moveTo(6,-12);c.quadraticCurveTo(12,-10,7,-6);c.fill();eye(3,-13,2.2)}
 if(k==='buho'){sh(10);c.translate(0,-28+hov*.6);c.fillStyle='#8a5a3c';c.beginPath();c.ellipse(0,0,11,13,0,0,7);c.fill();
  c.fillStyle='#d9b38c';c.beginPath();c.ellipse(0,4,7,8,0,0,7);c.fill();c.fillStyle='#8a5a3c';c.beginPath();c.moveTo(-10,-9);c.lineTo(-7,-17);c.lineTo(-3,-10);c.moveTo(10,-9);c.lineTo(7,-17);c.lineTo(3,-10);c.fill();
  c.fillStyle='#ffd84d';c.beginPath();c.arc(-4.5,-5,4.6,0,7);c.arc(4.5,-5,4.6,0,7);c.fill();c.fillStyle='#1c1328';c.beginPath();c.arc(-4.5,-5,2.4,0,7);c.arc(4.5,-5,2.4,0,7);c.fill();
  c.fillStyle='#ff9a3c';c.beginPath();c.moveTo(-1.5,-1);c.lineTo(1.5,-1);c.lineTo(0,3);c.fill();c.strokeStyle='#5e3b26';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.arc(-2+i*2,5+i*2,1.4,0,Math.PI);c.stroke()}}
 if(k==='zorro'){const wk=Math.sin(t*10)*2;sh(12);c.fillStyle='#ff8a3c';c.beginPath();c.ellipse(0,-10,13,8,0,0,7);c.fill();
  c.beginPath();c.moveTo(-11,-10);c.quadraticCurveTo(-26,-22+wk,-24,-6);c.quadraticCurveTo(-18,-4,-11,-8);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-24,-8,3.5,0,7);c.fill();
  c.fillStyle='#ff8a3c';c.beginPath();c.arc(11,-17,8,0,7);c.fill();c.beginPath();c.moveTo(6,-22);c.lineTo(7,-31);c.lineTo(12,-23);c.moveTo(12,-23);c.lineTo(16,-31);c.lineTo(17,-21);c.fill();
  c.fillStyle='#fff';c.beginPath();c.ellipse(15,-14,5,3.5,0,0,7);c.fill();c.fillStyle='#1c1328';c.beginPath();c.arc(19.5,-15,1.6,0,7);c.fill();eye(12,-19,1.9);
  c.fillStyle='#3a2418';for(const lx of[-7,-2,4,8])rr(c,lx,-4,3,5+(lx%2?wk:-wk)*.5,1.5),c.fill()}
 if(k==='lobo'){const wk=Math.sin(t*10)*2;sh(15);c.fillStyle='#7d8798';c.beginPath();c.ellipse(0,-13,16,10,0,0,7);c.fill();
  c.beginPath();c.moveTo(-14,-14);c.quadraticCurveTo(-28,-20+wk,-26,-8);c.quadraticCurveTo(-20,-10,-14,-10);c.fill();
  c.fillStyle='#c8d0dc';c.beginPath();c.ellipse(2,-8,9,5,0,0,7);c.fill();c.fillStyle='#7d8798';c.beginPath();c.arc(14,-22,10,0,7);c.fill();
  c.beginPath();c.moveTo(8,-28);c.lineTo(9,-40);c.lineTo(15,-30);c.moveTo(15,-30);c.lineTo(21,-40);c.lineTo(22,-27);c.fill();
  c.fillStyle='#c8d0dc';c.beginPath();c.ellipse(20,-18,7,4.5,0,0,7);c.fill();c.fillStyle='#1c1328';c.beginPath();c.arc(26,-19,2,0,7);c.fill();
  c.fillStyle='#7fe7ff';c.beginPath();c.arc(15,-24,2.2,0,7);c.fill();c.fillStyle='#d6283c';rr(c,7,-15,12,3,1.5);c.fill();c.fillStyle='#ffc94d';c.beginPath();c.arc(13,-12,2,0,7);c.fill();
  c.fillStyle='#4a5160';for(const lx of[-10,-4,5,10])rr(c,lx,-6,4,6+(lx%2?wk:-wk)*.5,2),c.fill()}
 if(k==='unicornio'){const wk=Math.sin(t*9)*2;sh(15);
  for(let i=0;i<5;i++){c.fillStyle='hsla('+(i*60+t*90)%360+',90%,65%,.35)';c.beginPath();c.arc(-24-i*7,-10+Math.sin(t*6+i)*2,4-i*.5,0,7);c.fill()}
  c.fillStyle='#fbf6ff';c.beginPath();c.ellipse(0,-15,16,10,0,0,7);c.fill();c.fillStyle='#e9e0f5';for(const lx of[-11,-5,5,11])rr(c,lx,-8,4,9+(lx%2?wk:-wk)*.5,2),c.fill();
  c.fillStyle='#fbf6ff';c.beginPath();c.moveTo(8,-20);c.quadraticCurveTo(14,-34,22,-32);c.quadraticCurveTo(28,-28,22,-22);c.quadraticCurveTo(16,-18,12,-14);c.fill();
  const hg=c.createLinearGradient(18,-46,22,-34);hg.addColorStop(0,'#ffd84d');hg.addColorStop(1,'#ff9bd2');c.fillStyle=hg;c.beginPath();c.moveTo(18,-34);c.lineTo(21,-48);c.lineTo(23,-33);c.fill();
  ['#ff6b8b','#ffb347','#ffe066','#7be495','#7fb4ff','#b37bff'].forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.ellipse(9-i*1.5,-30+i*3,3.2,5,.6,0,7);c.fill()});
  c.fillStyle='#ff9bd2';c.beginPath();c.moveTo(-15,-17);c.quadraticCurveTo(-26,-22+wk,-24,-8);c.quadraticCurveTo(-20,-12,-15,-12);c.fill();eye(21,-28,2.1)}
 if(k==='dragoncito'){sh(12);c.translate(0,-26+hov);const w=.5+.5*Math.abs(fl);
  for(const sg of[-1,1]){c.fillStyle='#7b4dff';c.beginPath();c.moveTo(-2,-6);c.quadraticCurveTo(-12,-24*w-4,-22,-10*w-4);c.quadraticCurveTo(-14,-8,-2,-2);c.fill()}
  c.fillStyle='#3fc96a';c.beginPath();c.ellipse(0,0,12,9,0,0,7);c.fill();c.beginPath();c.moveTo(-10,2);c.quadraticCurveTo(-22,6,-24,-4);c.lineTo(-20,2);c.quadraticCurveTo(-16,6,-10,6);c.fill();
  c.fillStyle='#b8f0a8';c.beginPath();c.ellipse(2,3,6,5,0,0,7);c.fill();c.fillStyle='#3fc96a';c.beginPath();c.arc(11,-9,8,0,7);c.fill();
  c.fillStyle='#ffd84d';c.beginPath();c.moveTo(7,-15);c.lineTo(5,-22);c.lineTo(10,-16);c.moveTo(12,-16);c.lineTo(13,-23);c.lineTo(15,-15);c.fill();
  c.fillStyle='#2b9e55';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-6+i*5,-8);c.lineTo(-4+i*5,-13);c.lineTo(-2+i*5,-8);c.fill()}
  eye(13,-11,2.4);c.fillStyle='#1c1328';c.beginPath();c.arc(18.5,-7,.9,0,7);c.fill();
  if(Math.sin(t*2)>.85){c.fillStyle='rgba(255,140,40,.8)';c.beginPath();c.arc(23,-6,3+Math.random()*2,0,7);c.fill();c.fillStyle='rgba(255,220,90,.9)';c.beginPath();c.arc(22,-6,1.6,0,7);c.fill()}}
 if(k==='fenix'){sh(10);c.translate(0,-32+hov);const w=.5+.5*Math.abs(fl);
  const gl=c.createRadialGradient(0,0,2,0,0,26);gl.addColorStop(0,'rgba(255,180,60,.45)');gl.addColorStop(1,'rgba(255,80,20,0)');c.fillStyle=gl;c.beginPath();c.arc(0,0,26,0,7);c.fill();
  for(const sg of[-1,1]){const g=c.createLinearGradient(0,0,sg*24,-14);g.addColorStop(0,'#ff5a1f');g.addColorStop(1,'#ffd84d');c.fillStyle=g;c.beginPath();c.moveTo(sg*3,-2);c.quadraticCurveTo(sg*18,-24*w,sg*26,-6*w-4);c.quadraticCurveTo(sg*14,-2,sg*3,4);c.fill()}
  c.fillStyle='#ff6a2a';c.beginPath();c.ellipse(0,2,7,10,0,0,7);c.fill();for(let i=0;i<3;i++){c.fillStyle=['#ffd84d','#ff9a3c','#ff5a1f'][i];c.beginPath();c.moveTo(-3+i*3,10);c.quadraticCurveTo(-6+i*4,22+Math.sin(t*8+i)*3,-1+i*3,26);c.quadraticCurveTo(1+i*2,18,1+i*3,10);c.fill()}
  c.fillStyle='#ff9a3c';c.beginPath();c.arc(2,-9,6,0,7);c.fill();c.fillStyle='#ffd84d';c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(-2,-22,2,-24);c.quadraticCurveTo(4,-18,4,-14);c.fill();
  c.fillStyle='#ffe9a8';c.beginPath();c.moveTo(7,-10);c.lineTo(12,-8);c.lineTo(7,-6);c.fill();eye(4,-10,1.9)}
 c.restore()}

// en la ciudad: sigue al jugador
function compCity(dt){const c=compCur();if(!c){CPF.ok=0;return}const tx=P.x-P.dir*34,ty=P.y+8;if(!CPF.ok||Math.hypot(tx-CPF.x,ty-CPF.y)>500){CPF.x=tx;CPF.y=ty;CPF.ok=1}
 const k=Math.min(1,dt*5);CPF.x+=(tx-CPF.x)*k;CPF.y+=(ty-CPF.y)*k}
function compEnts(c,ents){const cc=compCur();if(cc&&CPF.ok)ents.push([CPF.y,()=>drawComp(c,cc[0],CPF.x,CPF.y,T,P.dir)]);
 OTH.forEach(o=>{if(!o.c||!COMPM[o.c])return;o.cfx=o.cfx??o.rx;o.cfy=o.cfy??o.ry;o.cfx+=(o.rx-(o.d||1)*34-o.cfx)*.08;o.cfy+=(o.ry+8-o.cfy)*.08;ents.push([o.cfy,()=>drawComp(c,o.c,o.cfx,o.cfy,T+o.rx,o.d||1)])})}

// en mazmorras: los que pelean atacan al enemigo más cercano
function compDgUpdate(dt){const c=compCur(),d=DG;if(!c||!d)return;const p=d.p;d.cp=d.cp||{x:p.x-40,y:p.y+10,cd:1,sh:[]};const q=d.cp;
 q.x+=(p.x-(p.dir||1)*44-q.x)*Math.min(1,dt*5);q.y+=(p.y+10-q.y)*Math.min(1,dt*5);const f=c[5].f;if(!f||d.state!=='play')return;q.cd-=dt;
 if(q.cd<=0){let best=null,bd=c[0]==='lobo'?220:420;d.en.forEach(e=>{if(e.hp<=0)return;const dd=Math.hypot(e.x-q.x,e.y-q.y);if(dd<bd){bd=dd;best=e}});
  if(best){const dmg=f*(1+rp().lvl*.08);q.cd=c[0]==='lobo'?.8:1.25;
   if(c[0]==='lobo'){q.x+=(best.x-q.x)*.6;q.y+=(best.y-q.y)*.6;best.hp-=dmg;best.hit=.15;dmgNum(best.x,best.y-best.r,dmg,'#c8d0dc');snd(220,.06,'square',.04)}
   else q.sh.push({x:q.x,y:q.y-20,tx:best,t:0,dmg,col:c[0]==='fenix'?'#ffd84d':'#ff8a3c'})}else q.cd=.3}
 q.sh=q.sh.filter(s=>{s.t+=dt;const e=s.tx,dx=e.x-s.x,dy=e.y-s.y,dd=Math.hypot(dx,dy)||1;s.x+=dx/dd*520*dt;s.y+=dy/dd*520*dt;
  if(dd<e.r+6||e.hp<=0){if(e.hp>0){e.hp-=s.dmg;e.hit=.15;dmgNum(e.x,e.y-e.r,s.dmg,s.col);burst&&burst(e.x,e.y,s.col)}return false}return s.t<2})}
function compDgDraw(g){const c=compCur(),d=DG;if(!c||!d||!d.cp)return;const q=d.cp;
 q.sh.forEach(s=>{const gr=g.createRadialGradient(s.x,s.y,1,s.x,s.y,12);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.4,s.col);gr.addColorStop(1,'rgba(255,90,30,0)');g.fillStyle=gr;g.beginPath();g.arc(s.x,s.y,12,0,7);g.fill()});
 drawComp(g,c[0],q.x,q.y,T,d.p.dir||1,1.1)}
function compRevive(){const c=compCur(),d=DG;if(!c||!c[5].rev||!d||d.revived)return false;d.revived=1;d.p.hp=pStats().hp*.5;d.p.inv=2;toast('🔥 ¡Tu Fénix te revivió!');burst&&burst(d.p.x,d.p.y-30,'#ffd84d');return true}

function openComp(back){const el=document.createElement('div');
 const row=c=>{const own=compOwned(c[0]),on=S.cpo===c[0],gift=c[3]==='g',prem=c[3]==='p';
  return '<div class="item" style="position:relative'+(prem?';border:2px solid #ff4fd8':'')+'"><canvas data-cv="'+c[0]+'" width="160" height="120" style="width:80px;height:60px;display:block;margin:0 auto"></canvas><b>'+c[1]+'</b><div class="soft" style="font-size:11px;min-height:30px">'+c[6]+'</div>'
   +(own?'<button class="btn'+(on?' alt':'')+'" data-use="'+c[0]+'">'+(on?'Guardar':'Llevar')+'</button>'
    :gift?'<button class="btn alt" disabled>🎁 Solo regalo</button>'
    :prem?'<button class="btn" data-pay="'+c[0]+'">'+COMP_PRICE[c[0]]+' USD</button>'
    :'<button class="btn" data-buy="'+c[0]+'">'+c[2].toLocaleString('es-MX')+' monedas</button>')+'</div>'};
 el.innerHTML='<p class="soft">Tu mascota compañera te sigue por la ciudad y te da bonos. Solo cuenta la que llevas puesta. Las que pelean también entran contigo a las mazmorras.</p><div class="items">'+COMP.filter(c=>c[3]!=='g'||compOwned(c[0])).map(row).join('')+'</div>';
 setTimeout(()=>{el.querySelectorAll('[data-cv]').forEach(cv=>{const g=cv.getContext('2d');let raf;const f=()=>{if(!cv.isConnected){cancelAnimationFrame(raf);return}g.clearRect(0,0,160,120);drawComp(g,cv.dataset.cv,80,108,performance.now()/1000,1,1.6);raf=requestAnimationFrame(f)};f()})},0);
 el.onclick=e=>{const u=e.target.closest('[data-use]'),b=e.target.closest('[data-buy]'),p=e.target.closest('[data-pay]');
  if(u){S.cpo=S.cpo===u.dataset.use?'':u.dataset.use;scheduleSave();livePublish(true);back();return}
  if(b){const c=COMPM[b.dataset.buy];buy(c[2],()=>{S.cp=(S.cp||[]).concat([c[0]]);S.cpo=c[0]},c[4]+' ¡'+c[1]+' es tu nuevo compañero!').then(ok=>{if(ok){livePublish(true);back()}});return}
  if(p)buyPack('pet_'+p.dataset.pay,p)};
 return el}

/* ======================= POLICÍAS VS LADRONES (jugadores reales) ======================= */
const ARR={id:null,prog:0},ARRCD={};let arrUnsub=null,thiefWarn=0;
function copAct(){if(S.job!=='policia'||!rdb)return null;let n=null,bd=95;OTH.forEach(o=>{if(o.j!=='ladron'||(ARRCD[o.uid]||0)>Date.now())return;const d=Math.hypot(o.rx-P.x,o.ry-P.y);if(d<bd){bd=d;n=o}});
 if(!n){ARR.id=null;ARR.prog=0;return null}if(ARR.id!==n.uid){ARR.id=n.uid;ARR.prog=0}
 return{id:'arr'+n.uid,label:'🚓 Mantén: arrestar a '+n.n+(ARR.prog>0?' '+Math.round(ARR.prog*100)+'%':''),hold:dt=>{ARR.prog+=dt/1.5;if(ARR.prog>=1){ARR.prog=0;arrest(n)}}}}
async function arrest(o){ARRCD[o.uid]=Date.now()+90000;try{await rSet(rRef(rdb,'arr/'+o.uid+'/'+uid),{n:S.name,t:Date.now()})}catch(e){toast('No se pudo arrestar, intenta otra vez');return}
 const g=earn(90);addXP(60,1);stAdd('ar',1);if(MS&&MS.job==='policia'){MS.got++;}scheduleSave();coin();snd(880,.1,'square',.06);setTimeout(()=>snd(660,.1,'square',.06),140);
 burst&&burst(o.rx,o.ry-40,'#59a7ff');toast('🚓 ¡Arrestaste a '+o.n+'! +'+g+' monedas · +60 XP')}
function listenArrests(){if(!rdb||!uid||arrUnsub)return;arrUnsub=rOnChildAdded(rRef(rdb,'arr/'+uid),s=>{const v=s.val()||{};rRemove(s.ref).catch(()=>{});
 if(MS&&MS.job==='ladron'&&Date.now()-(v.t||0)<60000){toast('🚓 ¡El policía '+(v.n||'')+' te atrapó! Perdiste el botín');snd(200,.4,'sawtooth',.08);endMission('caught')}})}
function thiefTick(){if(!(MS&&MS.job==='ladron')||Date.now()<thiefWarn)return;let near=null;OTH.forEach(o=>{if(o.jb==='policia'&&Math.hypot(o.rx-P.x,o.ry-P.y)<320)near=o});
 if(near){thiefWarn=Date.now()+12000;toast('🚨 ¡El policía '+near.n+' anda cerca! Corre');snd(500,.15,'square',.05)}}
function copMarks(c){if(S.job!=='policia')return;OTH.forEach(o=>{if(o.j!=='ladron'||!vis(o.rx,o.ry))return;c.save();c.font='22px sans-serif';c.textAlign='center';c.fillText('🦹',o.rx,o.ry-96+Math.sin(T*6)*3);
 c.strokeStyle='rgba(255,93,93,'+(.5+.5*Math.sin(T*8))+')';c.lineWidth=3;c.beginPath();c.ellipse(o.rx,o.ry,26,9,0,0,7);c.stroke();c.restore()})}
const jobTag=(j,l)=>j&&JOBS[j]?JOBS[j].ic+' '+JOBS[j].n+' · Nv '+(l||1)+' ('+rank(l||1)+')':'Sin vocación todavía';
const jlvlOf=(jx,j)=>Math.min(30,Math.floor(Math.sqrt(((jx||{})[j]||0)/40))+1);

/* ======================= MÁS ACCESORIOS ======================= */
ACC.push(['gorrofiesta','Gorro de fiesta',300,''],['antenas','Antenas brillantes',380,''],['gafascorazon','Lentes de corazón',420,''],['bufanda','Bufanda',450,''],
 ['ninja','Máscara ninja',650,''],['bruja','Sombrero de bruja',900,''],['gorrapirata','Sombrero pirata',1100,''],['tiara','Tiara de cristal',1200,''],['vikingo','Casco vikingo',1600,'']);
function drawAccX(c,A,hy,ex,dir,t,hc){
 const shine=(x,y,r)=>{c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(x,y,r,r*.45,-.5,0,7);c.fill()};
 if(A==='gorrofiesta'){const g=c.createLinearGradient(-9,hy-12,9,hy-34);g.addColorStop(0,'#ff4fd8');g.addColorStop(1,'#59a7ff');c.fillStyle=g;c.beginPath();c.moveTo(-9,hy-10);c.lineTo(9,hy-10);c.lineTo(2,hy-34);c.closePath();c.fill();
  c.fillStyle='#ffe066';for(let i=0;i<3;i++){c.beginPath();c.arc(-3+i*3,hy-14-i*6,1.6,0,7);c.fill()}c.fillStyle='#fff';c.beginPath();c.arc(2,hy-35,3.2+Math.sin(t*6)*.4,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1;c.beginPath();c.moveTo(-9,hy-10);c.lineTo(-9,hy+4);c.stroke()}
 if(A==='antenas'){c.strokeStyle='#2b2236';c.lineWidth=1.6;for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*4,hy-12);c.quadraticCurveTo(sg*8,hy-22,sg*10+Math.sin(t*4+sg)*2,hy-28);c.stroke();
   const g=c.createRadialGradient(sg*10,hy-28,0,sg*10,hy-28,6);g.addColorStop(0,'#fff');g.addColorStop(.4,'#7fe7ff');g.addColorStop(1,'rgba(127,231,255,0)');c.fillStyle=g;c.beginPath();c.arc(sg*10+Math.sin(t*4+sg)*2,hy-28,6,0,7);c.fill()}}
 if(A==='gafascorazon'){c.fillStyle='#ff3f7a';for(const sx of[-5,5]){const x=sx+ex;c.beginPath();c.moveTo(x,hy+4);c.bezierCurveTo(x-8,hy-1,x-5,hy-6,x,hy-2);c.bezierCurveTo(x+5,hy-6,x+8,hy-1,x,hy+4);c.fill();shine(x-2,hy-2,1.6)}c.fillStyle='#2b2236';c.fillRect(-1.5+ex,hy-1,3,1.4)}
 if(A==='bufanda'){c.fillStyle='#e0442e';rr(c,-12,hy+10,24,6,3);c.fill();c.fillStyle='#ffe9a8';for(let i=0;i<4;i++)c.fillRect(-10+i*6,hy+10,2.5,6);
  c.fillStyle='#e0442e';rr(c,-dir*8-3,hy+13,7,16+Math.sin(t*4)*1.5,3);c.fill();c.fillStyle='#ffe9a8';c.fillRect(-dir*8-3,hy+21,7,2);c.fillRect(-dir*8-3,hy+26,7,2)}
 if(A==='ninja'){c.fillStyle='#22202e';c.beginPath();c.arc(0,hy,14.2,Math.PI*1.02,Math.PI*1.98);c.fill();rr(c,-14.2,hy+2,28.4,12,5);c.fill();
  c.fillStyle='#d6283c';c.fillRect(-14.5,hy-6,29,3.4);c.beginPath();c.moveTo(-dir*13,hy-5);c.quadraticCurveTo(-dir*22,hy-2+Math.sin(t*6)*2,-dir*25,hy+6);c.lineTo(-dir*21,hy-1);c.closePath();c.fill();
  c.fillStyle='#231a2a';c.beginPath();c.arc(-4.5+ex,hy+1,1.9,0,7);c.arc(4.5+ex,hy+1,1.9,0,7);c.fill()}
 if(A==='bruja'){c.fillStyle='#3a2b6a';c.beginPath();c.ellipse(0,hy-8,23,5,0,0,7);c.fill();c.beginPath();c.moveTo(-11,hy-9);c.quadraticCurveTo(-4,hy-26,dir*6,hy-38);c.quadraticCurveTo(dir*14,hy-36,dir*18,hy-30);c.quadraticCurveTo(dir*8,hy-30,8,hy-24);c.lineTo(11,hy-9);c.closePath();c.fill();
  c.fillStyle='#b37bff';c.fillRect(-11,hy-13,22,3.5);c.fillStyle='#ffe066';c.beginPath();c.arc(0,hy-11.3,2,0,7);c.fill();shine(-5,hy-18,2.5)}
 if(A==='gorrapirata'){c.fillStyle='#1e1a24';c.beginPath();c.moveTo(-20,hy-9);c.quadraticCurveTo(0,hy-3,20,hy-9);c.quadraticCurveTo(14,hy-30,0,hy-26);c.quadraticCurveTo(-14,hy-30,-20,hy-9);c.fill();
  c.strokeStyle='#ffc94d';c.lineWidth=1.4;c.beginPath();c.moveTo(-19,hy-9);c.quadraticCurveTo(0,hy-3,19,hy-9);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(0,hy-17,3.2,0,7);c.fill();
  c.fillStyle='#1e1a24';c.beginPath();c.arc(-1.2,hy-17.5,.8,0,7);c.arc(1.2,hy-17.5,.8,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.moveTo(-3,hy-12);c.lineTo(3,hy-14.5);c.moveTo(3,hy-12);c.lineTo(-3,hy-14.5);c.stroke()}
 if(A==='tiara'){c.strokeStyle='#d8e6ff';c.lineWidth=2;c.beginPath();c.arc(0,hy+2,14,Math.PI*1.15,Math.PI*1.85);c.stroke();
  const pts=[[-8,-14],[-4,-18],[0,-21],[4,-18],[8,-14]];pts.forEach(([x,y],i)=>{const g=c.createLinearGradient(x,hy+y-4,x,hy+y+4);g.addColorStop(0,'#fff');g.addColorStop(1,'#9fd8ff');c.fillStyle=g;c.beginPath();c.moveTo(x,hy+y-(i===2?6:4));c.lineTo(x+2.6,hy+y);c.lineTo(x,hy+y+3);c.lineTo(x-2.6,hy+y);c.closePath();c.fill()});
  c.fillStyle='#ff4fd8';c.beginPath();c.arc(0,hy-20,1.8,0,7);c.fill();c.fillStyle='rgba(255,255,255,'+(.4+.6*Math.max(0,Math.sin(t*5)))+')';c.font='8px sans-serif';c.textAlign='center';c.fillText('✦',7,hy-24)}
 if(A==='vikingo'){const g=c.createLinearGradient(0,hy-20,0,hy-2);g.addColorStop(0,'#d7dde8');g.addColorStop(1,'#8b95a8');c.fillStyle=g;c.beginPath();c.arc(0,hy-3,15,Math.PI,0);c.fill();
  c.fillStyle='#c98b3a';c.fillRect(-15.5,hy-6,31,4);c.fillStyle='#8a5a3c';for(let i=-12;i<=12;i+=6){c.beginPath();c.arc(i,hy-4,1,0,7);c.fill()}rr(c,-1.5,hy-18,3,14,1.5);c.fill();
  c.fillStyle='#f4ecd8';for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*13,hy-9);c.quadraticCurveTo(sg*25,hy-12,sg*24,hy-28);c.quadraticCurveTo(sg*20,hy-16,sg*11,hy-14);c.fill()}shine(-6,hy-12,3)}
 // brillos y detalles extra para los accesorios de antes
 if(A==='gorra'){shine(-5,hy-11,3.5);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc(0,hy-16,1.8,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.beginPath();c.arc(0,hy-2,10,Math.PI*1.2,Math.PI*1.8);c.stroke()}
 if(A==='lentes'||A==='gafasneon'){shine(-7+ex,hy,1.6);shine(5+ex,hy,1.6)}
 if(A==='corona'||A==='diamante'||A==='fundador'){c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(-7,hy-14,1.3,0,7);c.arc(7,hy-14,1.3,0,7);c.fill();c.strokeStyle='rgba(120,70,0,.35)';c.lineWidth=1;c.beginPath();c.moveTo(-11,hy-9);c.lineTo(11,hy-9);c.stroke()}
 if(A==='sombrero'){shine(-4,hy-17,2.6);c.fillStyle='#ffc94d';c.beginPath();c.arc(dir*6,hy-10,1.4,0,7);c.fill()}
 if(A==='audif'){c.fillStyle='#2b2236';rr(c,-17,hy-1,3,5,1.5);c.fill();rr(c,14,hy-1,3,5,1.5);c.fill();shine(-15,hy-2,1.4);shine(15,hy-2,1.4)}
 if(A==='gorrolana'){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;for(let i=-10;i<=10;i+=5){c.beginPath();c.moveTo(i,hy-6);c.lineTo(i*.6,hy-15);c.stroke()}}
}

/* ======================= MÁS DECORACIONES PARA LA CASA ======================= */
Object.assign(FURN,{cactus:['Cactus en maceta',140,1,1,'#4caf6a'],cuadro:['Cuadro',350,1,1,'#c98b5a'],reloj:['Reloj de pie',650,1,1,'#8a5a3c'],arbolito:['Arbolito con luces',800,1,1,'#2f7d4a'],
 sofagrande:['Sofá grande',900,3,1,'#59a7ff'],tocadiscos:['Tocadiscos',950,1,1,'#c98b5a'],hamaca:['Hamaca',1200,3,1,'#e8c46a'],arcade:['Máquina arcade',1800,1,1,'#7b4dff'],
 chimenea:['Chimenea',2200,2,1,'#b0563a'],billar:['Mesa de billar',3000,3,2,'#2f8a4a'],piano:['Piano de cola',3500,2,2,'#1b1422'],cohete:['Lámpara cohete',4200,1,1,'#ff5d5d']});
// dibujo con más detalle (vista desde arriba); devuelve true si lo dibujó
function drawFurnX(g,k,px,py,pw,ph,t){const R=(x,y,w,h,r,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},C=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const shadow=()=>R(px+10,py+12,pw-12,ph-12,14,'rgba(0,0,0,.25)');
 switch(k){
 case 'cama':shadow();R(px+6,py+6,pw-12,ph-12,12,'#6b4a36');R(px+10,py+10,pw-20,ph-20,10,'#fdfbff');R(px+16,py+16,pw-32,34,10,'#ffffff');R(px+18,py+18,pw-36,30,9,'#eef2ff');
  R(px+10,py+62,pw-20,ph-72,10,'#7fb4ff');g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<4;i++)g.fillRect(px+16,py+74+i*30,pw-32,6);R(px+10,py+62,pw-20,14,8,'#a9ccff');return true;
 case 'sillon':shadow();R(px+6,py+6,pw-12,ph-12,14,'#d9534a');R(px+6,py+6,pw-12,22,12,'#b9403a');R(px+6,py+6,18,ph-12,10,'#b9403a');R(px+pw-24,py+6,18,ph-12,10,'#b9403a');
  R(px+26,py+30,(pw-52)/2-3,ph-42,8,'#ff7a6e');R(px+pw/2+1,py+30,(pw-52)/2-3,ph-42,8,'#ff7a6e');return true;
 case 'mesa':shadow();R(px+6,py+6,pw-12,ph-12,16,'#a8703f');g.strokeStyle='rgba(80,40,10,.25)';g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();g.moveTo(px+14,py+20+i*24);g.quadraticCurveTo(px+pw/2,py+26+i*24,px+pw-14,py+18+i*24);g.stroke()}
  C(px+pw/2-14,py+ph/2-6,9,'#fff');C(px+pw/2-14,py+ph/2-6,6,'#6b3a1f');R(px+pw/2+6,py+ph/2+4,26,18,4,'#ffe066');return true;
 case 'silla':shadow();R(px+14,py+14,pw-28,ph-28,10,'#c98b5a');R(px+14,py+10,pw-28,14,6,'#8a5a3c');g.fillStyle='#8a5a3c';for(let i=0;i<3;i++)g.fillRect(px+22+i*14,py+10,5,22);return true;
 case 'tele':shadow();R(px+8,py+ph-22,pw-16,14,6,'#5b4a6e');R(px+12,py+8,pw-24,ph-30,8,'#16121e');
  {const gr=g.createLinearGradient(px,py+12,px+pw,py+ph-26);gr.addColorStop(0,'hsl('+(t*40%360)+',70%,55%)');gr.addColorStop(1,'hsl('+((t*40+120)%360)+',70%,45%)');R(px+16,py+12,pw-32,ph-38,5,gr)}
  g.fillStyle='rgba(255,255,255,.35)';g.fillRect(px+20,py+15,22,5);return true;
 case 'planta':shadow();C(px+40,py+46,22,'#b0563a');C(px+40,py+46,17,'#5e3b26');for(let i=0;i<7;i++){const a=i*.9+Math.sin(t+i)*.08;g.fillStyle=i%2?'#3faa5a':'#2f7d4a';g.beginPath();g.ellipse(px+40+Math.cos(a)*14,py+40+Math.sin(a)*14,13,6,a,0,7);g.fill()}C(px+40,py+40,6,'#4fc76f');return true;
 case 'alfombra':R(px+6,py+6,pw-12,ph-12,10,'#9a63e8');R(px+14,py+14,pw-28,ph-28,8,'#b37bff');g.strokeStyle='#ffe066';g.lineWidth=3;g.beginPath();g.roundRect(px+22,py+22,pw-44,ph-44,6);g.stroke();
  g.fillStyle='#ffe066';for(let i=0;i<5;i++){g.beginPath();g.arc(px+pw/2,py+ph/2,10+i*12,0,7);g.globalAlpha=.08;g.fill()}g.globalAlpha=1;g.fillStyle='#fff';for(let x=px+12;x<px+pw-10;x+=10){g.fillRect(x,py+2,3,6);g.fillRect(x,py+ph-8,3,6)}return true;
 case 'lampara':{const gr=g.createRadialGradient(px+40,py+40,2,px+40,py+40,80);gr.addColorStop(0,'rgba(255,220,120,.55)');gr.addColorStop(1,'rgba(255,220,120,0)');g.fillStyle=gr;g.fillRect(px-40,py-40,160,160)}
  C(px+40,py+40,24,'#ffd77a');C(px+40,py+40,17,'#fff0b8');C(px+40,py+40,6,'#ffffff');g.strokeStyle='#c99a3a';g.lineWidth=2;g.beginPath();g.arc(px+40,py+40,24,0,7);g.stroke();return true;
 case 'estante':shadow();R(px+6,py+6,pw-12,ph-12,8,'#6b4a36');R(px+10,py+10,pw-20,ph-20,6,'#8a5a3c');{const cols=['#ff5d5d','#59a7ff','#ffe066','#4caf6a','#b37bff','#ff9a3c'];let x=px+14;for(let i=0;x<px+pw-20;i++){const w=7+(i*5)%8;R(x,py+14,w,ph-28,2,cols[i%6]);x+=w+2}}return true;
 case 'refri':shadow();R(px+10,py+6,pw-20,ph-12,10,'#e8f0ff');R(px+10,py+6,pw-20,(ph-12)*.4,10,'#d4e1f7');g.fillStyle='#9aa6b8';g.fillRect(px+pw-22,py+14,4,12);g.fillRect(px+pw-22,py+40,4,18);
  C(px+24,py+44,3.5,'#ff5d5d');C(px+34,py+50,3.5,'#ffe066');C(px+26,py+58,3.5,'#59a7ff');return true;
 case 'consola':shadow();R(px+12,py+16,pw-24,ph-32,10,'#2b2236');R(px+18,py+24,pw-36,10,4,'#3c3150');C(px+pw-24,py+ph-26,3,'hsl('+(t*90%360)+',90%,60%)');
  R(px+20,py+ph-30,24,12,6,'#5fe0b5');C(px+26,py+ph-24,2,'#1b1422');C(px+38,py+ph-24,2,'#ff5d5d');return true;
 case 'pecera':shadow();R(px+6,py+6,pw-12,ph-12,12,'#d8ecff');{const gr=g.createLinearGradient(0,py+10,0,py+ph-10);gr.addColorStop(0,'#7fd0ff');gr.addColorStop(1,'#2f7fd0');R(px+10,py+10,pw-20,ph-20,10,gr)}
  R(px+10,py+ph-22,pw-20,12,6,'#e8d29a');for(let i=0;i<3;i++){const fx=px+30+((t*30+i*40)%(pw-60)),fy=py+26+i*10;g.fillStyle=['#ffb347','#ff7a6e','#ffd77a'][i];g.beginPath();g.ellipse(fx,fy,8,5,0,0,7);g.fill();g.beginPath();g.moveTo(fx-7,fy);g.lineTo(fx-13,fy-4);g.lineTo(fx-13,fy+4);g.fill()}
  g.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<4;i++){g.beginPath();g.arc(px+pw-30,py+ph-24-((t*24+i*14)%(ph-40)),2+i%2,0,7);g.fill()}C(px+22,py+ph-26,6,'#3faa5a');return true;
 case 'trofeo':shadow();R(px+22,py+52,36,14,4,'#8a5a3c');R(px+30,py+42,20,12,3,'#ffc94d');{const gr=g.createLinearGradient(px+20,0,px+60,0);gr.addColorStop(0,'#ffe9a8');gr.addColorStop(.5,'#ffc94d');gr.addColorStop(1,'#c9932a');g.fillStyle=gr;g.beginPath();g.moveTo(px+22,py+12);g.lineTo(px+58,py+12);g.quadraticCurveTo(px+56,py+40,px+40,py+42);g.quadraticCurveTo(px+24,py+40,px+22,py+12);g.fill()}
  g.strokeStyle='#ffc94d';g.lineWidth=3;g.beginPath();g.arc(px+20,py+22,7,Math.PI*.5,Math.PI*1.5);g.stroke();g.beginPath();g.arc(px+60,py+22,7,-Math.PI*.5,Math.PI*.5);g.stroke();g.fillStyle='rgba(255,255,255,'+(.5+.5*Math.sin(t*4))+')';g.fillRect(px+30,py+16,4,16);return true;
 case 'jacuzzi':shadow();R(px+6,py+6,pw-12,ph-12,30,'#e8eef8');{const gr=g.createRadialGradient(px+pw/2,py+ph/2,10,px+pw/2,py+ph/2,pw/2);gr.addColorStop(0,'#bff4ff');gr.addColorStop(1,'#3fb6e0');R(px+16,py+16,pw-32,ph-32,24,gr)}
  g.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<12;i++){g.beginPath();g.arc(px+30+((i*37+t*20)%(pw-60)),py+28+((i*23+Math.sin(t*3+i)*6)%(ph-56)),3+i%3,0,7);g.fill()}return true;
 case 'trono':shadow();{const gr=g.createLinearGradient(px,py,px+pw,py+ph);gr.addColorStop(0,'#ffe066');gr.addColorStop(1,'#c9932a');R(px+8,py+6,pw-16,ph-12,14,gr)}R(px+26,py+36,pw-52,ph-54,10,'#d6283c');R(px+30,py+40,pw-60,ph-62,8,'#ff4d5e');
  [[px+pw/2,py+20,'#59a7ff'],[px+20,py+30,'#4caf6a'],[px+pw-20,py+30,'#ff4fd8']].forEach(([x,y,c2])=>{C(x,y,6,c2);C(x-2,y-2,2,'rgba(255,255,255,.8)')});return true;
 case 'cactus':shadow();C(px+40,py+46,20,'#c86b3c');C(px+40,py+46,15,'#8a4a26');C(px+40,py+40,12,'#4caf6a');C(px+28,py+36,6,'#4caf6a');C(px+52,py+32,6,'#4caf6a');g.fillStyle='#e8ffe8';for(let i=0;i<8;i++){const a=i*.8;g.fillRect(px+40+Math.cos(a)*8,py+40+Math.sin(a)*8,1.6,1.6)}C(px+40,py+29,4,'#ff6b9a');return true;
 case 'cuadro':R(px+10,py+12,pw-20,ph-24,4,'#c9932a');R(px+16,py+18,pw-32,ph-36,2,'#bfe6ff');g.fillStyle='#4caf6a';g.beginPath();g.moveTo(px+16,py+ph-18);g.lineTo(px+34,py+30);g.lineTo(px+50,py+ph-18);g.fill();g.fillStyle='#2f7d4a';g.beginPath();g.moveTo(px+34,py+ph-18);g.lineTo(px+52,py+38);g.lineTo(px+pw-16,py+ph-18);g.fill();C(px+pw-26,py+28,5,'#ffe066');return true;
 case 'reloj':shadow();R(px+20,py+6,pw-40,ph-12,8,'#8a5a3c');C(px+40,py+24,13,'#fff7e0');g.strokeStyle='#3a2418';g.lineWidth=2;g.beginPath();g.moveTo(px+40,py+24);g.lineTo(px+40+Math.cos(t)*9,py+24+Math.sin(t)*9);g.moveTo(px+40,py+24);g.lineTo(px+40+Math.cos(t/12)*6,py+24+Math.sin(t/12)*6);g.stroke();
  C(px+40+Math.sin(t*3)*6,py+56,5,'#ffc94d');return true;
 case 'arbolito':shadow();C(px+40,py+42,26,'#2f7d4a');C(px+40,py+42,18,'#3faa5a');C(px+40,py+42,9,'#4fc76f');for(let i=0;i<10;i++){const a=i*.63,r=i%2?22:14;C(px+40+Math.cos(a)*r,py+42+Math.sin(a)*r,3,'hsl('+((i*50+t*120)%360)+',95%,62%)')}
  g.fillStyle='#ffe066';g.font='16px sans-serif';g.textAlign='center';g.fillText('★',px+40,py+48);return true;
 case 'sofagrande':shadow();R(px+6,py+6,pw-12,ph-12,14,'#3f86d8');R(px+6,py+6,pw-12,20,12,'#2f6fbf');R(px+6,py+6,18,ph-12,10,'#2f6fbf');R(px+pw-24,py+6,18,ph-12,10,'#2f6fbf');
  for(let i=0;i<3;i++)R(px+26+i*(pw-52)/3+2,py+28,(pw-52)/3-4,ph-40,8,'#59a7ff');R(px+40,py+30,22,16,6,'#ffe066');R(px+pw-62,py+30,22,16,6,'#ff7a9a');return true;
 case 'tocadiscos':shadow();R(px+10,py+10,pw-20,ph-20,8,'#8a5a3c');C(px+38,py+40,22,'#1b1422');g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1;for(let r=8;r<22;r+=4){g.beginPath();g.arc(px+38,py+40,r,0,7);g.stroke()}
  C(px+38,py+40,6,'#ff5d5d');g.save();g.translate(px+38,py+40);g.rotate(t*3);g.fillStyle='#fff';g.fillRect(2,-1,4,2);g.restore();g.strokeStyle='#c8d0dc';g.lineWidth=3;g.beginPath();g.moveTo(px+62,py+18);g.lineTo(px+50,py+40);g.stroke();
  if(Math.sin(t*4)>0){g.fillStyle='#ffe066';g.font='14px sans-serif';g.fillText('♪',px+60,py+20-((t*20)%14))}return true;
 case 'hamaca':g.strokeStyle='#8a5a3c';g.lineWidth=4;g.beginPath();g.moveTo(px+6,py+ph/2);g.lineTo(px+22,py+ph/2);g.moveTo(px+pw-6,py+ph/2);g.lineTo(px+pw-22,py+ph/2);g.stroke();
  {const sw=Math.sin(t*1.5)*3;g.fillStyle='#e8c46a';g.beginPath();g.moveTo(px+22,py+ph/2-14);g.quadraticCurveTo(px+pw/2,py+ph/2-4+sw,px+pw-22,py+ph/2-14);g.lineTo(px+pw-22,py+ph/2+14);g.quadraticCurveTo(px+pw/2,py+ph/2+24+sw,px+22,py+ph/2+14);g.fill();
  g.fillStyle='#e0442e';for(let i=0;i<5;i++)g.fillRect(px+40+i*30,py+ph/2-10,8,22+sw*.5);g.fillStyle='#59a7ff';for(let i=0;i<5;i++)g.fillRect(px+52+i*30,py+ph/2-10,6,22+sw*.5)}return true;
 case 'arcade':shadow();R(px+12,py+6,pw-24,ph-12,8,'#5a35c8');R(px+16,py+10,pw-32,26,4,'#120e1a');{const gr=g.createLinearGradient(0,py+12,0,py+34);gr.addColorStop(0,'#ff4fd8');gr.addColorStop(1,'#7b4dff');R(px+19,py+13,pw-38,20,3,gr)}
  C(px+28+((t*30)%24),py+23,3,'#ffe066');C(px+30,py+52,5,'#ff5d5d');C(px+46,py+50,3.5,'#59a7ff');C(px+54,py+55,3.5,'#ffe066');R(px+18,py+64,pw-36,4,2,'#ff4fd8');return true;
 case 'chimenea':shadow();R(px+6,py+6,pw-12,ph-12,6,'#9a4a32');g.fillStyle='rgba(0,0,0,.18)';for(let r=0;r<4;r++)for(let c2=0;c2<6;c2++)g.fillRect(px+8+c2*24+(r%2)*12,py+8+r*16,22,1.5);
  R(px+40,py+22,pw-80,ph-30,8,'#1b1422');for(let i=0;i<5;i++){const fx=px+56+i*12,h=14+Math.sin(t*9+i*1.7)*6;g.fillStyle=['#ff5a1f','#ff9a3c','#ffd84d'][i%3];g.beginPath();g.moveTo(fx-6,py+ph-12);g.quadraticCurveTo(fx,py+ph-12-h*1.6,fx+6,py+ph-12);g.fill()}
  {const gr=g.createRadialGradient(px+pw/2,py+ph,4,px+pw/2,py+ph,90);gr.addColorStop(0,'rgba(255,150,60,.35)');gr.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=gr;g.fillRect(px-40,py,pw+80,ph+80)}return true;
 case 'billar':shadow();R(px+6,py+6,pw-12,ph-12,14,'#6b3a1f');R(px+16,py+16,pw-32,ph-32,8,'#2f8a4a');[[16,16],[pw/2,14],[pw-16,16],[16,ph-16],[pw/2,ph-14],[pw-16,ph-16]].forEach(([x,y])=>C(px+x,py+y,7,'#120e1a'));
  ['#ffe066','#ff5d5d','#59a7ff','#b37bff','#ff9a3c','#1b1422'].forEach((c2,i)=>{const r=Math.floor((Math.sqrt(8*i+1)-1)/2),j=i-r*(r+1)/2;C(px+pw*.68+r*11,py+ph/2-r*6+j*12,5.5,c2)});C(px+pw*.28,py+ph/2,5.5,'#fff');
  g.strokeStyle='#e8c46a';g.lineWidth=3;g.beginPath();g.moveTo(px+pw*.1,py+ph*.75);g.lineTo(px+pw*.26,py+ph/2+2);g.stroke();return true;
 case 'piano':shadow();g.fillStyle='#16121e';g.beginPath();g.moveTo(px+10,py+10);g.lineTo(px+pw-10,py+10);g.lineTo(px+pw-10,py+ph*.55);g.quadraticCurveTo(px+pw-14,py+ph-10,px+pw*.45,py+ph-12);g.quadraticCurveTo(px+10,py+ph-18,px+10,py+ph*.5);g.closePath();g.fill();
  g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(px+pw*.55,py+ph*.45,pw*.28,ph*.22,-.4,0,7);g.fill();R(px+12,py+12,pw-24,16,3,'#fff');g.fillStyle='#16121e';for(let i=0;i<13;i++)if(i%7!==2&&i%7!==6)g.fillRect(px+20+i*9.6,py+12,5,10);
  if(Math.sin(t*3)>.3){g.fillStyle='#ffe066';g.font='14px sans-serif';g.fillText('♫',px+pw-30,py+40-((t*16)%12))}return true;
 case 'cohete':{const gr=g.createRadialGradient(px+40,py+40,2,px+40,py+40,70);gr.addColorStop(0,'rgba(255,120,90,.35)');gr.addColorStop(1,'rgba(255,120,90,0)');g.fillStyle=gr;g.fillRect(px-30,py-30,140,140)}
  g.fillStyle='#f4f0ea';g.beginPath();g.ellipse(px+40,py+38,12,26,0,0,7);g.fill();g.fillStyle='#ff5d5d';g.beginPath();g.moveTo(px+40,py+8);g.quadraticCurveTo(px+50,py+16,px+51,py+24);g.lineTo(px+29,py+24);g.quadraticCurveTo(px+30,py+16,px+40,py+8);g.fill();
  C(px+40,py+36,5,'#59a7ff');C(px+38.5,py+34.5,1.6,'#fff');g.fillStyle='#ff5d5d';for(const sg of[-1,1]){g.beginPath();g.moveTo(px+40+sg*11,py+46);g.lineTo(px+40+sg*18,py+62);g.lineTo(px+40+sg*8,py+58);g.fill()}
  g.fillStyle=Math.sin(t*20)>0?'#ffd84d':'#ff9a3c';g.beginPath();g.moveTo(px+34,py+63);g.quadraticCurveTo(px+40,py+78+Math.sin(t*20)*3,px+46,py+63);g.fill();return true;
 }
 return false}

/* ======================= PANTALONES, SKINS COMPLETAS, BRAZOS Y ARMAS EN MANO ======================= */
const PANTS=['#2b2236','#3b5bdb','#6b4a36','#5a5f6e','#2f7d4a','#c93a3a','#f4f0ea','#ff7aa8'];
// [id, nombre, precio, camisa, pantalón, descripción]
const SKINS=[
 ['sk_zombie','Zombie',2500,'#6f8f5a','#4a3b2e','Ropa rota y piel verdosa'],
 ['sk_ninja','Ninja',3000,'#22202e','#22202e','Traje negro con cinta roja'],
 ['sk_pirata','Pirata',3200,'#f4f0ea','#6b4a36','Camisa a rayas, faja y sombrero'],
 ['sk_princesa','Princesa',3500,'#ff9bd2','#ff6fb8','Vestido rosa con tiara'],
 ['sk_astronauta','Astronauta',4500,'#eef2f8','#d9dee8','Traje espacial con casco'],
 ['sk_dino','Dinosaurio',5500,'#4caf6a','#3f9a5a','Disfraz completo con cola'],
 ['sk_robot','Robot',6500,'#9aa6b8','#7d8798','Armadura metálica con luces'],
 ['sk_heroe','Superhéroe',8000,'#2f6fd8','#2f6fd8','Traje con capa y emblema']];
const SKM=Object.fromEntries(SKINS.map(s=>[s[0],s]));
function skinBack(c,sk,t,by,dir){
 if(sk==='sk_heroe'){c.fillStyle='#d6283c';c.beginPath();c.moveTo(-11,-33+by);c.lineTo(11,-33+by);c.lineTo(16+Math.sin(t*5)*2,-1);c.lineTo(-16,-1);c.closePath();c.fill()}
 if(sk==='sk_astronauta'){c.fillStyle='#c8d0dc';rr(c,-dir*8-9,-36+by,18,22,5);c.fill();c.fillStyle='#ff5d5d';c.beginPath();c.arc(-dir*8,-30+by,2,0,7);c.fill()}
 if(sk==='sk_dino'){c.fillStyle='#3f9a5a';c.beginPath();c.moveTo(-dir*6,-14+by);c.quadraticCurveTo(-dir*26,-10+Math.sin(t*4)*3,-dir*30,-2);c.quadraticCurveTo(-dir*18,-4,-dir*4,-8+by);c.fill();
  c.fillStyle='#ffe066';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-dir*(12+i*6),-11+i*2);c.lineTo(-dir*(14+i*6),-16+i*2);c.lineTo(-dir*(16+i*6),-10+i*2);c.fill()}}
}
function skinFront(c,sk,t,by,hy,dir,ex){
 if(sk==='sk_ninja'){c.fillStyle='#22202e';c.beginPath();c.arc(0,hy,14.2,Math.PI*1.02,Math.PI*1.98);c.fill();rr(c,-14.2,hy+2,28.4,12,5);c.fill();c.fillStyle='#d6283c';c.fillRect(-14.5,hy-6,29,3.4);c.fillRect(-12,-22+by,24,3);
  c.beginPath();c.moveTo(-dir*13,hy-5);c.quadraticCurveTo(-dir*22,hy-2+Math.sin(t*6)*2,-dir*25,hy+6);c.lineTo(-dir*21,hy-1);c.closePath();c.fill();c.fillStyle='#231a2a';c.beginPath();c.arc(-4.5+ex,hy+1,1.9,0,7);c.arc(4.5+ex,hy+1,1.9,0,7);c.fill()}
 if(sk==='sk_pirata'){c.fillStyle='#d6283c';c.fillRect(-12,-22+by,24,4);c.fillStyle='#1e1a24';c.beginPath();c.moveTo(-20,hy-9);c.quadraticCurveTo(0,hy-3,20,hy-9);c.quadraticCurveTo(14,hy-30,0,hy-26);c.quadraticCurveTo(-14,hy-30,-20,hy-9);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,hy-17,3,0,7);c.fill()}
 if(sk==='sk_princesa'){const pts=[[-8,-14],[-4,-18],[0,-21],[4,-18],[8,-14]];c.fillStyle='#ffe9a8';c.fillRect(-9,hy-12,18,3);pts.forEach(([x,y])=>{c.beginPath();c.moveTo(x,hy+y-3);c.lineTo(x+2.4,hy+y+2);c.lineTo(x-2.4,hy+y+2);c.fill()});c.fillStyle='#ff4fd8';c.beginPath();c.arc(0,hy-19,1.8,0,7);c.fill()}
 if(sk==='sk_astronauta'){c.strokeStyle='rgba(200,225,255,.95)';c.lineWidth=2.5;c.fillStyle='rgba(170,215,255,.22)';c.beginPath();c.arc(0,hy,18,0,7);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(-7,hy-8,4,2,-.6,0,7);c.fill();
  c.fillStyle='#59a7ff';c.fillRect(-6,-30+by,5,4);c.fillStyle='#ff5d5d';c.fillRect(1,-30+by,5,4)}
 if(sk==='sk_dino'){c.fillStyle='#4caf6a';c.beginPath();c.arc(0,hy-2,16,Math.PI*1.05,Math.PI*1.95);c.fill();c.fillStyle='#fff';for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*4-2,hy-6);c.lineTo(i*4,hy-1.5);c.lineTo(i*4+2,hy-6);c.fill()}
  c.fillStyle='#ffe066';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-6+i*6,hy-16);c.lineTo(-4+i*6,hy-23);c.lineTo(-2+i*6,hy-16);c.fill()}c.fillStyle='#fff';c.beginPath();c.arc(-6,hy-12,2.5,0,7);c.arc(6,hy-12,2.5,0,7);c.fill();c.fillStyle='#1c1328';c.beginPath();c.arc(-6,hy-12,1.2,0,7);c.arc(6,hy-12,1.2,0,7);c.fill()}
 if(sk==='sk_robot'){c.fillStyle='#9aa6b8';c.beginPath();c.arc(0,hy-2,15,Math.PI,0);c.fill();c.fillStyle='#1c1328';rr(c,-11+ex,hy-2,22,7,3);c.fill();c.fillStyle='rgba(127,231,255,'+(.6+.4*Math.sin(t*6))+')';rr(c,-9+ex,hy,18,3,1.5);c.fill();
  c.strokeStyle='#5a5f6e';c.lineWidth=1.5;c.beginPath();c.moveTo(0,hy-17);c.lineTo(0,hy-25);c.stroke();c.fillStyle=Math.sin(t*4)>0?'#ff5d5d':'#ffc94d';c.beginPath();c.arc(0,hy-26,2.5,0,7);c.fill();
  c.fillStyle='rgba(127,231,255,.9)';c.beginPath();c.arc(0,-26+by,3,0,7);c.fill()}
 if(sk==='sk_heroe'){c.fillStyle='#ffe066';c.beginPath();c.moveTo(0,-31+by);c.lineTo(5,-27+by);c.lineTo(0,-22+by);c.lineTo(-5,-27+by);c.closePath();c.fill();c.fillStyle='#d6283c';c.font='800 6px Poppins,sans-serif';c.textAlign='center';c.fillText('C',0,-25+by);
  c.fillStyle='#2f6fd8';rr(c,-12+ex,hy-3,24,6,3);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-4.5+ex,hy,1.6,0,7);c.arc(4.5+ex,hy,1.6,0,7);c.fill()}
 if(sk==='sk_zombie'){c.fillStyle='rgba(120,160,90,.45)';c.beginPath();c.arc(0,hy,13.6,0,7);c.fill();c.fillStyle='#4a3b2e';c.fillRect(-9,-18+by,4,3);c.fillRect(4,-26+by,4,3);c.strokeStyle='#8a2b2b';c.lineWidth=1;c.beginPath();c.moveTo(4,hy+4);c.lineTo(8,hy+8);c.stroke()}
}
// brazos con manga y mano; el arma comprada va en la mano del frente
function drawArms(c,L,t,mov,dir,by,shc,skc){if(L.noArms)return;const sw=mov?Math.sin(t*11)*.5:Math.sin(t*2.2)*.06;
 for(const sg of[-1,1]){if(L.hold&&sg===dir){holdArm(c,L,sg,by,shc,skc);continue}c.save();c.translate(sg*11.5,-31+by);c.rotate(sg*.12+(sg===dir?sw:-sw));c.fillStyle=shc;rr(c,-3,0,6,12,3);c.fill();c.fillStyle='rgba(0,0,0,.12)';rr(c,sg>0?0:-3,0,3,12,2);c.fill();c.fillStyle=skc;c.beginPath();c.arc(0,13,3.1,0,7);c.fill();
  if(sg===dir&&L.wp&&L.wp!=='escoba'&&WEAP[L.wp]){c.translate(0,13);c.rotate(sg*.9);drawWIcon(c,L.wp,sg*6,-2,.42)}c.restore()}}

/* ======================= MIS COSAS (inventario) ======================= */
function openInv(){const r=rp(),own=k=>S.owned.includes(k);
 const row=(ic,name,on,act,lbl)=>'<div class="rrow" style="grid-template-columns:30px minmax(0,1fr) auto;align-items:center"><span style="font-size:20px">'+ic+'</span><span><b>'+esc(name)+'</b>'+(on?' <span style="color:#5fe0b5;font-size:12px;font-weight:800">✅ Equipado</span>':'')+'</span>'+(act?'<button class="btn'+(on?' alt':'')+'" style="min-height:38px;padding:4px 12px" data-a="'+act+'">'+(lbl||(on?'Quitar':'Equipar'))+'</button>':'<span></span>')+'</div>';
 const sec=(t,rows,empty)=>'<div class="lbl">'+t+'</div><div class="rk">'+(rows.length?rows.join(''):'<p class="soft" style="margin:4px 0">'+empty+'</p>')+'</div>';
 const skins=SKINS.filter(s=>own(s[0])).map(s=>row('🧥',s[1],S.look.sk===s[0],'sk:'+s[0]));
 const accs=ACC.slice(1).filter(a=>own(a[0])).map(a=>row('🎩',a[1],S.look.acc===a[0],'acc:'+a[0]));
 const trs=Object.entries(TRAIL).filter(([k])=>hasTr(k)).map(([k,v])=>row(v[1],v[0],S.tr===k,'tr:'+k));
 const weaps=(r.weaps||[]).map(k=>row(WEAP[k]&&WEAP[k][6]==='r'?'🏹':'🗡️',(WEAP[k]||[k])[0],r.weap===k,r.weap===k?'':'w:'+k));
 const armrs=(r.armrs||[]).map(k=>row('🛡️',(ARMR[k]||[k])[0],r.armr===k,r.armr===k?'':'a:'+k));
 const pows=Object.keys(POW).filter(k=>hasPow(k)).map(k=>row(POW[k].ic,POW[k].n,(r.eq||[]).includes(k),'p:'+k));
 const comps=COMP.filter(c=>compOwned(c[0])).map(c=>row(c[4],c[1],S.cpo===c[0],'c:'+c[0],S.cpo===c[0]?'Guardar':'Llevar'));
 const vehs=(S.veh||[]).map(k=>{const v=VEH[k]||[k,'🛵'];return row(v[1],v[0],S.vh===k,'v:'+k,S.vh===k?'Bajarme':'Usar')});
 const paccs=(S.pacc||[]).map(k=>{const p=PACC.find(x=>x[0]===k)||[k,k];return row('🎀',p[1],S.pet&&S.pet.acc===k,S.pet?'pa:'+k:'')});
 const fc={};S.furn.forEach(k=>fc[k]=(fc[k]||0)+1);const furn=Object.entries(fc).map(([k,n])=>row('🛋️',(FURN[k]||[k])[0]+' ×'+n,false,''));
 const nets='<div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>'+NETS.map(n=>n[2]+' '+n[1]+' ×'+netCount(n[0])).join(' · ')+'</span></div>';
 open('<span class="tag">🎒 MIS COSAS</span><h2 style="margin-top:8px">Todo lo que tienes</h2><p class="soft">Lo que dice ✅ es lo que traes puesto. Toca para equipar o quitar.</p><div id="inv">'
  +sec('Skins completas',skins,'Aún no tienes skins. Están en la Tienda → Skins.')
  +sec('Accesorios',accs,'Aún no tienes accesorios.')
  +sec('Estelas y auras',trs,'Aún no tienes estelas (Tienda → Estelas).')
  +sec('Armas',weaps,'—')+sec('Armaduras',armrs,'—')
  +sec('Poderes (máximo 3 equipados)',pows,'Aún no tienes poderes. Cómpralos en la Armería.')
  +sec('Mascotas compañeras',comps,'Aún no tienes. Están en la Tienda → Mascotas.')
  +sec('Vehículos',vehs,'Aún no tienes vehículos.')
  +sec('Accesorios de tu mascota',paccs,'—')
  +sec('Muebles',furn,'Aún no tienes muebles.')
  +'<div class="lbl">Botín de mazmorras</div><div class="rk"><div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><span>'+(Object.entries(S.loot||{}).filter(([k,v])=>v>0&&LOOT[k]).map(([k,v])=>LOOT[k][0]+' ×'+v).join(' · ')||'Vacío')+'</span><button class="btn" id="inv-sell" style="min-height:38px;padding:4px 12px">💰 Vender</button></div></div>'
  +'<div class="lbl">Redes</div><div class="rk">'+nets+'</div></div>');$('#inv-sell').onclick=openSell;
 $('#inv').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const [k,v]=b.dataset.a.split(':');
  if(k==='sk')S.look.sk=S.look.sk===v?'':v;
  if(k==='acc')S.look.acc=S.look.acc===v?'none':v;
  if(k==='tr'){S.tr=S.tr===v?'':v;livePublish(true)}
  if(k==='w')r.weap=v;
  if(k==='a')r.armr=v;
  if(k==='p'){r.eq=r.eq||[];if(r.eq.includes(v))r.eq=r.eq.filter(x=>x!==v);else{if(r.eq.length>=3){toast('Solo puedes llevar 3 poderes. Quita uno primero');return}r.eq=r.eq.concat([v])}}
  if(k==='c')S.cpo=S.cpo===v?'':v;
  if(k==='v')S.vh=S.vh===v?'':v;
  if(k==='pa'&&S.pet)S.pet.acc=S.pet.acc===v?'':v;
  snd(700);scheduleSave();livePublish(true);const st=$('.sheet')?$('.sheet').scrollTop:0;openInv();if($('.sheet'))$('.sheet').scrollTop=st}}

function openSkins(back){const el=document.createElement('div');
 el.innerHTML='<p class="soft">Una skin cambia todo tu atuendo. Puedes quitártela cuando quieras en Más → Mis cosas.</p><div class="items">'+SKINS.map(s=>{const own=S.owned.includes(s[0]),on=S.look.sk===s[0];
  return '<div class="item"><canvas data-sk="'+s[0]+'" width="160" height="200" style="width:80px;height:100px;display:block;margin:0 auto"></canvas><b>'+s[1]+'</b><div class="soft" style="font-size:11px;min-height:28px">'+s[5]+'</div>'+(own?'<button class="btn'+(on?' alt':'')+'" data-use="'+s[0]+'">'+(on?'Quitar':'Ponerme')+'</button>':'<button class="btn" data-buy="'+s[0]+'">'+s[2].toLocaleString('es-MX')+' monedas</button>')+'</div>'}).join('')+'</div>';
 setTimeout(()=>el.querySelectorAll('[data-sk]').forEach(cv=>{const g=cv.getContext('2d');drawChar(g,80,190,2.1,Object.assign({},S.look,{sk:cv.dataset.sk,acc:'none'}),1,0,1,'',0)}),0);
 el.onclick=e=>{const u=e.target.closest('[data-use]'),b=e.target.closest('[data-buy]');
  if(u){S.look.sk=S.look.sk===u.dataset.use?'':u.dataset.use;scheduleSave();livePublish(true);back();return}
  if(b){const s=SKM[b.dataset.buy];buy(s[2],()=>{S.owned=S.owned.concat([s[0]]);S.look.sk=s[0]},'🧥 ¡Ya tienes la skin '+s[1]+'!').then(ok=>{if(ok){livePublish(true);back()}})}};
 return el}

/* ======================= PVP (DUELOS) Y MAZMORRA EN EQUIPO ======================= */
EN.rival={n:'Rival',hp:1e6,dmg:0,spd:0,r:22,col:'#ffffff',xp:0,drop:[]};
const ARENA={id:'arena',n:'Arena de duelos',lvl:1,en:[],boss:null,duel:1,floor:['#3a2b4d','#33264a'],wall:'#1c1328',light:'255,140,90',coins:[0,0]};
let ENID=0;const SENT=1e6;
const netRef=p=>rRef(rdb,DG.net.root+'/'+DG.net.id+(p?'/'+p:''));
// ---------- invitaciones ----------
async function netInvite(kind,to,toName){if(!rdb)return;if(DG){toast('Sal de la mazmorra primero');return}
 if(kind==='coop'){openCoopPick(to,toName);return}
 const r=rPush(rRef(rdb,'duel'));await rSet(r,{a:uid,an:S.name,t:Date.now()});rOnDisconnect(r).remove().catch(()=>{});
 await rSet(rRef(rdb,'inv/'+to+'/'+uid),{n:S.name,g:'duelo',id:r.key,t:Date.now()});netWait('duel',r.key,toName,'⚔️ Duelo')}
function openCoopPick(to,toName){const lv=rp().lvl;open('<span class="tag">🏰 MAZMORRA EN EQUIPO</span><h2 style="margin-top:8px">¿A cuál van?</h2><p class="soft">Tú eres el líder. Entran juntos, pelean juntos y los dos se llevan la experiencia y las monedas.</p><div class="rk" id="cp-l">'
  +DUNG.map((D,i)=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><span><b>'+D.n+'</b> <span class="soft" style="font-size:12px">nivel '+D.lvl+'+</span></span><button class="btn" data-i="'+i+'" style="min-height:40px;padding:4px 14px"'+(lv<D.lvl?' disabled':'')+'>Ir</button></div>').join('')+'</div>');
 $('#cp-l').onclick=async e=>{const b=e.target.closest('[data-i]');if(!b||b.disabled)return;const r=rPush(rRef(rdb,'coop'));await rSet(r,{h:uid,hn:S.name,d:+b.dataset.i,t:Date.now()});rOnDisconnect(r).remove().catch(()=>{});
  await rSet(rRef(rdb,'inv/'+to+'/'+uid),{n:S.name,g:'coop',id:r.key,t:Date.now()});netWait('coop',r.key,toName,'🏰 '+DUNG[+b.dataset.i].n)}}
function netWait(root,id,toName,title){open('<span class="tag">EN VIVO</span><h2 style="margin-top:8px">'+title+'</h2><p class="soft">Esperando a que '+esc(toName)+' acepte…</p><button class="btn alt" id="nw-x" style="width:100%">Cancelar</button>');
 const ref=rRef(rdb,root+'/'+id+'/'+(root==='duel'?'b':'gu'));let un=null;const stop=()=>{if(un)un();clearTimeout(tm)};
 const tm=setTimeout(()=>{stop();rRemove(rRef(rdb,root+'/'+id)).catch(()=>{});if($('#nw-x')){close();toast(toName+' no contestó')}},30000);
 $('#nw-x').onclick=()=>{stop();rRemove(rRef(rdb,root+'/'+id)).catch(()=>{});close()};
 un=rOnValue(ref,s=>{const v=s.val();if(!v)return;stop();close();if(root==='duel')duelStart(id,'a');else rGet(rRef(rdb,'coop/'+id)).then(x=>coopStart(id,'h',x.val()))})}
async function netAccept(v){if(DG){toast('Sal de la mazmorra primero');return}
 if(v.g==='duelo'){try{const s=await rGet(rRef(rdb,'duel/'+v.id));if(!s.val()||s.val().b){toast('Ese duelo ya no está');return}await rUpdate(rRef(rdb,'duel/'+v.id),{b:uid,bn:S.name});duelStart(v.id,'b')}catch(e){toast('Ese duelo ya no está')}}
 if(v.g==='coop'){try{const s=await rGet(rRef(rdb,'coop/'+v.id));const c=s.val();if(!c||c.gu){toast('Esa mazmorra ya no está');return}if(rp().lvl<DUNG[c.d].lvl){toast('Necesitas nivel '+DUNG[c.d].lvl+' para esa mazmorra');return}
  await rUpdate(rRef(rdb,'coop/'+v.id),{gu:uid,gn:S.name});coopStart(v.id,'g',c)}catch(e){toast('Esa mazmorra ya no está')}}}

// ---------- común ----------
function netSetup(mode,root,id,role){const d=DG;d.net={mode,root,id,role,o:null,subs:[],pubT:0,t0:Date.now(),hitQ:0};
 const mine=(role==='a'||role==='h')?'h':'g';d.net.mine=mine;
 $('#dg-exit').onclick=()=>{if(d.state!=='play')return;if(mode==='duel'){if(!d.net.ex){d.net.ex=1;toast('Si sales pierdes el duelo. Toca otra vez para salir');return}rSet(netRef('w'),d.net.other).catch(()=>{});return}
  if(role==='h'){endRun(d.en.length&&!d.doorOpen?'flee':'exit')}else{rUpdate(netRef(),{gleft:1}).catch(()=>{});netEndGuest('exit',null)}}}
function netPub(dt){const d=DG,n=d.net,p=d.p;n.pubT-=dt;if(n.pubT>0)return;n.pubT=.05;
 const me={x:Math.round(p.x),y:Math.round(p.y),f:+p.face.toFixed(2),hp:Math.round(p.hp),max:Math.round(p.max),mv:p.mov?1:0,sw:p.swing>0?1:0,t:Date.now(),down:n.down?1:0};
 if(!n.sentL){n.sentL=1;me.l=Object.assign({},S.look,raceL(),{wp:rp().weap,tr:myTr()});me.n=S.name}
 rUpdate(netRef(n.mode==='duel'?'p/'+uid:n.mine==='h'?'hp':'g'),me).catch(()=>{});
 if(n.mode==='coop'&&n.role==='h'){const s={r:d.room,dr:d.doorOpen?1:0,en:d.en.map(e=>[e.id,e.k,Math.round(e.x),Math.round(e.y),Math.round(e.hp),Math.round(e.max),e.elite?1:0,Math.round(e.r)]),sh:d.shots.slice(0,40).map(s=>[Math.round(s.x),Math.round(s.y),Math.round(s.r),s.col]),t:Date.now()};rSet(netRef('s'),s).catch(()=>{})}}
function netHurt(v){const d=DG,p=d.p,n=d.net;if(d.state!=='play'||n.down)return;if(p.inv>0&&n.mode!=='duel')return;v=v*(1-d.st.def);p.hp-=v;p.inv=n.mode==='duel'?.15:.5;d.shake=8;dmgNum(p.x,p.y-60,v,'#ff5d5d');snd(140,.15,'sawtooth',.08);
 if(p.hp<=0){p.hp=0;if(n.mode==='duel'){rSet(netRef('w'),n.other).catch(()=>{})}else{n.down=1;msg('💀 Caíste… te reviven en la siguiente sala')}}}
function drawOther(g,o,t){if(!o||!o.l)return;const L=o.l;g.save();if(o.down)g.globalAlpha=.4;drawChar(g,o.x,o.y+24,1.9,Object.assign({},L,{wp:'',hold:L.wp&&WEAP[L.wp]?L.wp:'',aim:o.f||0,sw:o.sw?.6:0}),t,o.mv,Math.cos(o.f||0)>=0?1:-1,'',0);g.restore();
 g.font='800 16px Poppins';g.textAlign='center';g.fillStyle='rgba(20,12,30,.8)';const nm=o.n||'';const tw=g.measureText(nm).width+14;g.beginPath();g.roundRect(o.x-tw/2,o.y-112,tw,22,10);g.fill();g.fillStyle='#fff';g.fillText(nm,o.x,o.y-95);
 g.fillStyle='rgba(0,0,0,.5)';g.fillRect(o.x-34,o.y-86,68,8);g.fillStyle='#5fe0b5';g.fillRect(o.x-34,o.y-86,68*Math.max(0,(o.hp||0)/(o.max||1)),8)}
function netLocalFx(dt){const d=DG,p=d.p;d.fx.forEach(f=>{f.t+=dt;if(!f.ring){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.92;f.vy*=.92}});d.fx=d.fx.filter(f=>f.t<.6);if(d.fx.length>FXMAX)d.fx.splice(0,d.fx.length-FXMAX);
 d.nums.forEach(n=>{n.t+=dt;n.y-=50*dt});d.nums=d.nums.filter(n=>n.t<.9);d.msgT-=dt;if(d.msgT<=0){const m=$('#dg-msg');if(m&&m.textContent)m.textContent=''}d.shake*=.85;
 const hb=$('#dg-hp');if(hb)hb.style.width=(p.hp/p.max*100)+'%'}
// se llama desde dgUpdate; devuelve true si ya no hay que correr la lógica normal de enemigos
function netTick(dt){const d=DG,n=d.net;if(!n)return false;netPub(dt);if(n.o&&n.mode==='coop')smoothRemote(n.o,dt,n.sm||(n.sm={}));
 if(n.mode==='duel'){const o=n.o,r=d.en[0];if(o)smoothRemote(o,dt,n.sm||(n.sm={}));if(r){if(o){r.x=n.sm.x;r.y=n.sm.y}const dealt=SENT-r.hp;r.hp=SENT;if(dealt>0.5)Promise.resolve(rPush(netRef('h/'+n.other),{d:Math.round(dealt*.5),t:Date.now()})).catch(()=>{})}
  const left=Math.max(0,120-(Date.now()-n.t0)/1000);$('#dg-info').textContent='⚔️ '+Math.ceil(left)+'s';
  if(left<=0&&n.role==='a'&&!n.tout){n.tout=1;const mine=d.p.hp/d.p.max,his=o?o.hp/o.max:0;rSet(netRef('w'),mine>=his?uid:n.other).catch(()=>{})}
  netLocalFx(dt);return true}
 if(n.role==='g'){const S2=n.s;if(S2){if(n.room!==undefined&&S2.r!==n.room){d.p.y=d.AH-110;d.p.x=d.AW/2;if(n.down){n.down=0;d.p.hp=d.p.max*.5;msg('¡Te revivieron!')}else d.p.hp=Math.min(d.p.max,d.p.hp+d.p.max*.15)}n.room=S2.r;d.room=S2.r;d.doorOpen=!!S2.dr}
  d.en.forEach(e=>{if(e.tx!==undefined){const k=Math.min(1,dt*15);if(Math.hypot(e.tx-e.x,e.ty-e.y)>200){e.x=e.tx;e.y=e.ty}else{e.x+=(e.tx-e.x)*k;e.y+=(e.ty-e.y)*k}}e.t+=dt;e.hit-=dt;const dealt=SENT-e.hp;if(dealt>.5){Promise.resolve(rPush(netRef('dmg'),{i:e.id,d:Math.round(dealt)})).catch(()=>{});e.hp=SENT;e.shp=Math.max(0,e.shp-dealt)}});
  if(n.down){d.atk=false;d.p.mov=false}
  netLocalFx(dt);return true}
 // líder de la mazmorra en equipo: los enemigos también persiguen y pegan al compañero
 const o=n.o,alive=o&&!o.down&&Date.now()-(o.t||0)<4000&&!n.gleft;
 d.en.forEach(e=>{e.tg=d.p;if(alive){const a=Math.hypot(e.x-d.p.x,e.y-d.p.y),b=Math.hypot(e.x-o.x,e.y-o.y);if(b<a)e.tg=o}e.gcd=(e.gcd||0)-dt});
 if(alive)d.shots.forEach(s=>{if(!s.dead&&Math.hypot(s.x-o.x,s.y-o.y)<s.r+20){s.dead=1;Promise.resolve(rPush(netRef('gh'),{d:Math.round(s.dmg)})).catch(()=>{})}});
 return false}
function netHitGuest(e,v){if(e.gcd>0)return;e.gcd=.7;Promise.resolve(rPush(netRef('gh'),{d:Math.round(v)})).catch(()=>{})}
function netCleanup(){const d=DG;if(!d||!d.net)return;d.net.subs.forEach(f=>{try{f()}catch(e){}});d.net.subs=[]}

// ---------- duelo ----------
function duelStart(id,role){startRun(ARENA);const d=DG;netSetup('duel','duel',id,role);const n=d.net;
 d.p.y=role==='a'?d.AH-150:180;d.p.x=d.AW/2;d.p.face=role==='a'?-Math.PI/2:Math.PI/2;d.p.hp=d.p.max;
 d.en.push({id:++ENID,k:'rival',pl:1,x:d.AW/2,y:role==='a'?180:d.AH-150,hp:SENT,max:SENT,r:22,vx:0,vy:0,cd:9,hit:0,t:0,kb:0,dmg:0,spd:0});
 msg('⚔️ ¡Duelo! Gana quien deje sin vida al otro');setMusic('boss');
 rGet(rRef(rdb,'duel/'+id)).then(s=>{const v=s.val()||{};n.other=role==='a'?v.b:v.a;n.oName=role==='a'?v.bn:v.an;
  n.subs.push(rOnValue(rRef(rdb,'duel/'+id+'/p/'+n.other),x=>{const o=x.val();if(o){n.o=Object.assign(n.o||{},o)}}));
  n.subs.push(rOnChildAdded(rRef(rdb,'duel/'+id+'/h/'+uid),x=>{const h=x.val()||{};rRemove(x.ref).catch(()=>{});if(Date.now()-(h.t||0)<5000)netHurt(h.d||0)}));
  n.subs.push(rOnValue(rRef(rdb,'duel/'+id+'/w'),x=>{const w=x.val();if(w)duelEnd(w===uid)}))})}
function duelEnd(won){const d=DG;if(!d||d.state!=='play')return;d.state='end';netCleanup();
 let g=0,why='';const dur=(Date.now()-(d.net.t0||0))/1000,ok=pvpOk(d.net.other);if(won){if(dur<20)why='El duelo duró muy poco: no da premio.';else if(!ok.ok)why=ok.why;if(!why){g=earn(60);addXP(40,1);stAdd('pv',1);pvpMark(d.net.other)}}else if(dur>=20&&ok.ok)addXP(10,1);hud();scheduleSave();
 const box=document.createElement('div');box.style.cssText='position:absolute;inset:0;display:flex;align-items:flex-end;background:rgba(10,5,18,.6);z-index:2';
 box.innerHTML='<div class="sheet"><h2>'+(won?'🏆 ¡Ganaste el duelo!':'💀 Perdiste el duelo')+'</h2><p class="soft">'+(won?(why?esc(why):'+'+g+' monedas · +40 XP'):'+10 XP · ¡a la revancha!')+'</p><button class="btn" id="du-go" style="width:100%">Volver a la ciudad</button></div>';
 d.ov.append(box);if(won){coin();setTimeout(coin,200)}else snd(180,.4,'sawtooth',.06);
 $('#du-go').onclick=()=>{removeEventListener('keydown',d.kd);removeEventListener('keyup',d.ku);d.ro.disconnect();d.ov.remove();DG=null;setMusic('city');myZone=null;livePublish(true);if(d.net.role==='a')rRemove(rRef(rdb,'duel/'+d.net.id)).catch(()=>{})}}

// ---------- mazmorra en equipo ----------
function coopStart(id,role,c){const D=DUNG[c.d];startRun(D);const d=DG;netSetup('coop','coop',id,role);const n=d.net;n.other=role==='h'?c.gu:c.h;
 if(role==='g'){d.en=[];d.p.x=d.AW/2+60;
  n.subs.push(rOnValue(rRef(rdb,'coop/'+id+'/s'),x=>{const s=x.val();if(!s)return;n.s=s;const old={};d.en.forEach(e=>old[e.id]=e);
   d.en=(s.en||[]).map(a=>{const e=old[a[0]]||{t:Math.random()*9,hit:0,vx:0,vy:0,kb:0,cd:9};const nw=!old[a[0]];return Object.assign(e,{id:a[0],k:a[1],tx:a[2],ty:a[3],x:nw?a[2]:e.x,y:nw?a[3]:e.y,shp:a[4],max:a[5],elite:!!a[6],r:a[7],hp:SENT,dmg:0,spd:0})});
   d.shots=(s.sh||[]).map(a=>({x:a[0],y:a[1],r:a[2],col:a[3],vx:0,vy:0,dmg:0}))}));
  n.subs.push(rOnValue(rRef(rdb,'coop/'+id+'/hp'),x=>{const o=x.val();if(o)n.o=Object.assign(n.o||{},o)}));
  n.subs.push(rOnChildAdded(rRef(rdb,'coop/'+id+'/gh'),x=>{const h=x.val()||{};rRemove(x.ref).catch(()=>{});netHurt(h.d||0)}));
  n.subs.push(rOnValue(rRef(rdb,'coop/'+id+'/end'),x=>{const e=x.val();if(e)netEndGuest(e.why,e)}));
  msg('🏰 Mazmorra en equipo con '+(c.hn||'tu amigo'))}
 else{n.subs.push(rOnValue(rRef(rdb,'coop/'+id+'/g'),x=>{const o=x.val();if(o)n.o=Object.assign(n.o||{},o)}));
  n.subs.push(rOnValue(rRef(rdb,'coop/'+id+'/gleft'),x=>{if(x.val()){n.gleft=1;toast('Tu compañero salió de la mazmorra')}}));
  n.subs.push(rOnChildAdded(rRef(rdb,'coop/'+id+'/dmg'),x=>{const h=x.val()||{};rRemove(x.ref).catch(()=>{});const e=d.en.find(q=>q.id===h.i);if(e&&e.hp>0){e.hp-=Math.min(h.d||0,5000);e.hit=.12;dmgNum(e.x,e.y-e.r-10,h.d,'#7fe7ff')}}));
  msg('🏰 Mazmorra en equipo con '+(c.gn||'tu amigo'))}}
function netEndGuest(why,e){const d=DG;if(!d||d.state!=='play')return;if(why==='dead')why='flee';if(e){d.xp=e.xp||0;d.coins=e.coins||0;d.kills=e.kills||0;d.loot=e.loot||{};d.bossK=e.b||0}else{d.xp=0;d.coins=0;d.loot={};d.kills=0}
 netCleanup();endRun(why)}

/* ======================= HORARIOS: JEFE MUNDIAL, HORAS DE BICHOS Y MINI EVENTOS (hora CDMX) ======================= */
const cdmx=()=>{const t=Date.now()-6*3600e3,d=new Date(t);return{h:d.getUTCHours(),m:d.getUTCMinutes(),s:d.getUTCSeconds(),day:Math.floor(t/864e5)}};
const WBH=[13,17,21],WBMIN=20;
function wbWin(){const c=cdmx();if(evOn('jefemundial'))return 'ev'+c.day;for(const h of WBH)if(c.h===h&&c.m<WBMIN)return String(c.day*100+h);return null}
function wbLeft(){const c=cdmx();if(evOn('jefemundial'))return null;return Math.max(0,(WBMIN-1-c.m)*60+(60-c.s))}
const BHOURS=[[15,0,30,'rare','✨ Hora de bichos raros','Salen el triple de bichos raros y épicos'],[20,0,30,'myth','🌟 Hora legendaria','Salen bichos legendarios y míticos (¡lleva tus mejores redes!)']];
function bichoHour(){const c=cdmx();for(const b of BHOURS)if(c.h===b[0]&&c.m>=b[1]&&c.m<b[2])return b;return null}
const MINI=[['doblexp','⚡ Doble XP','Toda la experiencia vale doble'],['monedas','🪙 Lluvia de monedas','Caen monedas en la plaza: ¡ve por ellas!'],['bichos','🐛 Fiesta de bichos','Salen muchos más bichos raros']];
function miniNow(){const c=cdmx();if(c.m<30||c.m>=40)return null;return MINI[(c.day*24+c.h)%MINI.length]}
const fmtH=h=>(h%12||12)+(h<12?' am':' pm');
let SCHED={};
function schedTick(){if(mode!=='city')return;const now={wb:wbWin(),bh:bichoHour()&&bichoHour()[3],mini:miniNow()&&miniNow()[0]};
 if(now.wb&&now.wb!==SCHED.wb){toast('🌍 ¡Apareció el Jefe Mundial en la plaza! Tienen 20 minutos para derrotarlo');snd(300,.3,'sawtooth',.06)}
 if(now.bh&&now.bh!==SCHED.bh){const b=bichoHour();toast(b[4]+' · '+b[5]+' (30 min)');snd(1000,.15)}
 if(now.mini&&now.mini!==SCHED.mini){const m=miniNow();toast(m[1]+' · '+m[2]+' (10 min)');snd(900,.15)}
 SCHED=now;
 if(WBS.on&&WBS.win!==wbWin())wbStop(WBS.hp>0);if(!WBS.on&&wbWin())wbStart()}
function wbStop(fled){if(WBS.sub)WBS.sub();WBS={hp:WB.max,on:false,sub:null,dmg:0,hitT:0,claim:false,win:null};if(fled)toast('🌍 El Jefe Mundial escapó… vuelve en el siguiente horario')}
// lluvia de monedas en la plaza
let CRAIN=[],rainT=0;
function coinRainTick(dt){const m=miniNow();if(!m||m[0]!=='monedas'||mode!=='city'){if(CRAIN.length)CRAIN=[];return}
 rainT-=dt;if(rainT<=0&&CRAIN.length<24){rainT=1.2;const a=Math.random()*7,r=80+Math.random()*520,x=CX+Math.cos(a)*r,y=CY+Math.sin(a)*r;if(okPos(x,y))CRAIN.push({x,y,t:0})}
 CRAIN.forEach(o=>o.t+=dt);CRAIN=CRAIN.filter(o=>{if(Math.hypot(o.x-P.x,o.y-P.y)<34){const g=earn(6);if(g){coin();burst(o.x,o.y-20,'#ffc94d')}else capToast();scheduleSave();return false}return o.t<40})}
function coinRainDraw(c,ents){CRAIN.forEach(o=>{if(!vis(o.x,o.y))return;ents.push([o.y,()=>{const b=Math.sin(T*5+o.x)*4,fall=Math.max(0,1-o.t*2)*200;c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(o.x,o.y+6,9,3,0,0,7);c.fill();
 c.fillStyle='#ffc94d';c.beginPath();c.arc(o.x,o.y-10+b-fall,9,0,7);c.fill();c.fillStyle='#fff3b0';c.beginPath();c.arc(o.x-3,o.y-13+b-fall,3,0,7);c.fill()}])})}
async function wbGift(){const g=earn(400,1);warAdd(10);tpAdd(20,'Devorador');addXP(lvX(300),1);S.loot=Object.assign({},S.loot,{gema:(S.loot.gema||0)+2});stAdd('wb',1);S.pts+=30;hud();scheduleSave();coin();setTimeout(coin,200);setTimeout(coin,400);
 try{localStorage.setItem('oc-wb-last',JSON.stringify({t:Date.now(),g}))}catch(e){}toast('🎁 ¡Derrotaron al Jefe Mundial! +'+g+' monedas, +300 XP, 2 gemas y +30 puntos');
 const show=()=>{if(M.classList.contains('on')||DG){setTimeout(show,1500);return}wbGiftShow(g)};setTimeout(show,DG?0:600)}
function wbGiftShow(g){
 open('<span class="tag">🎁 REGALO</span><h2 style="margin-top:8px">¡Derrotaron al Jefe Mundial!</h2><p class="soft">Gracias por ayudar. Tu regalo:</p><div class="rk"><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>🪙 +'+g+' monedas</span></div><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>⭐ +'+lvX(300)+' XP</span></div><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>💎 2 Gemas (véndelas en la Joyería)</span></div><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>🏆 +30 puntos para tu barrio</span></div></div><button class="btn" id="wg-ok" style="width:100%">¡Genial!</button>');$('#wg-ok').onclick=close}

/* ======================= CHAT GLOBAL Y PRIVADO ======================= */
const CHAT={seen:new Set(),dseen:new Set(),g:[],sub:null,ib:{},ibSub:null,unread:0,last:0,tab:'g',dm:null,dmSub:null,dmMsgs:[]};
const SAY={};// uid -> {m,t} globos de texto sobre la cabeza
const pairId=(a,b)=>a<b?a+'_'+b:b+'_'+a;
function cleanMsg(m){m=modMsg(String(m||'').replace(/\s+/g,' ').trim().slice(0,140));let low=m.toLowerCase();BAD.forEach(b=>{let i;while((i=low.indexOf(b))>=0){m=m.slice(0,i)+'*'.repeat(b.length)+m.slice(i+b.length);low=m.toLowerCase()}});return m}
function chatStart(){if(!rdb||!uid||CHAT.sub)return;const t0=Date.now();
 CHAT.sub=rOnChildAdded(rQuery(rRef(rdb,'chat/global'),rLimitLast(40)),s=>{const v=s.val();if(!v||!v.m||CHAT.seen.has(s.key))return;CHAT.seen.add(s.key);CHAT.g.push(v);if(CHAT.g.length>60)CHAT.g.shift();
  if((v.t||0)>t0-2000){if(!muted(v.u))SAY[v.u]={m:v.m,t:Date.now()};if(v.u!==uid&&!(CHAT.open&&CHAT.tab==='g')){CHAT.unread++;chatBadge()}}if(CHAT.open&&CHAT.tab==='g')chatRender()});
 CHAT.ibSub=rOnValue(rRef(rdb,'inbox/'+uid),s=>{const v=s.val()||{};const old=CHAT.ib;CHAT.ib=v;let nw=0;Object.entries(v).forEach(([k,x])=>{if(x&&x.new&&!(old[k]&&old[k].t===x.t)){nw++;if(!(CHAT.open&&CHAT.dm===k))toast('💬 '+x.n+': '+x.m.slice(0,40))}});if(nw){CHAT.unread+=nw;chatBadge()}if(CHAT.open&&CHAT.tab==='p'&&!CHAT.dm)chatRender()})}
function chatBadge(){const b=$('#h-chat');if(!b)return;const n=CHAT.unread+Object.values(CHAT.ib||{}).filter(x=>x&&x.new).length;b.textContent='💬'+(n?' '+Math.min(99,n):'');b.style.background=n?'rgba(255,93,93,.9)':''}
async function chatSend(text,to,toName){if(BANNED){toast('⛔ Tu cuenta está bloqueada');return false}text=cleanMsg(text);if(!text)return false;if(Date.now()-CHAT.last<1500){toast('Espera un segundo para mandar otro mensaje');return false}CHAT.last=Date.now();
 const msg={u:uid,n:S.name,m:text,t:Date.now(),lv:rp().lvl,...(vipOn()?{vip:1}:{})};
 try{if(to){await rSet(rPush(rRef(rdb,'chat/dm/'+pairId(uid,to))),msg);await rSet(rRef(rdb,'inbox/'+to+'/'+uid),{n:S.name,m:text,t:msg.t,new:1});await rSet(rRef(rdb,'inbox/'+uid+'/'+to),{n:toName||'',m:text,t:msg.t,new:0})}
  else{await rSet(rPush(rRef(rdb,'chat/global')),msg)}snd(900,.05);return true}catch(e){toast('No se pudo mandar');return false}}
function openChat(tab,dm,dmName){CHAT.tab=tab||CHAT.tab||'g';if(dm!==undefined)CHAT.dm=dm;if(dmName)CHAT.dmName=dmName;CHAT.open=1;if(CHAT.tab==='g')CHAT.unread=0;
 open('<span class="tag">💬 CHAT</span><div class="row" id="ch-t" style="margin-top:8px"><button class="opt'+(CHAT.tab==='g'?' sel':'')+'" data-t="g">🌎 Global</button><button class="opt'+(CHAT.tab==='p'?' sel':'')+'" data-t="p">✉️ Privados</button></div><div id="ch-b" style="max-height:52vh;overflow-y:auto;margin:8px 0"></div><div id="ch-in"></div><p class="soft" style="font-size:11px;margin:6px 0 0">Sé buena onda: nada de groserías ni datos personales (teléfono, dirección).</p>');
 $('#ch-t').onclick=e=>{const b=e.target.closest('[data-t]');if(b){CHAT.dm=b.dataset.t==='p'?null:CHAT.dm;openChat(b.dataset.t)}};
 SH.querySelector('.x').addEventListener('click',()=>{CHAT.open=0;chatStopDm()});chatRender();chatBadge()}
function chatInput(to,toName){const el=$('#ch-in');if(!el)return;el.innerHTML='<div class="row" style="margin:0;flex-wrap:nowrap"><input id="ch-m" maxlength="140" autocomplete="off" placeholder="'+(to?'Mensaje para '+esc(toName||''):'Escribe a todos…')+'" style="flex:1"><button class="btn" id="ch-s" style="min-height:44px;padding:4px 16px">➤</button></div>';
 const send=async()=>{const i=$('#ch-m');if(!i||!i.value.trim())return;const v=i.value;i.value='';if(!await chatSend(v,to,toName))i.value=v;i.focus()};$('#ch-s').onclick=send;$('#ch-m').onkeydown=e=>{if(e.key==='Enter')send()}}
const bubble=(v,mine,pv)=>'<div style="display:flex;justify-content:'+(mine?'flex-end':'flex-start')+';margin:4px 0"><div style="max-width:80%;background:'+(pv?(mine?'#7a5cff':'#1c2740'):(mine?'var(--coral,#ff5d5d)':'#1a1226'))+';border-radius:14px;padding:6px 10px'+(pv&&!mine?';border:1px solid rgba(127,231,255,.35)':'')+'"><div style="font-size:11px;font-weight:800;color:'+(mine?'#fff':pv?'#7fe7ff':'var(--gold)')+';cursor:pointer" data-u="'+v.u+'" data-n="'+esc(v.n)+'">'+(v.lv?'Nv'+v.lv+' · ':'')+(v.vip?'👑 ':'')+esc(v.n)+(v.t?'<span style="opacity:.6;font-weight:600;margin-left:6px">'+chatTime(v.t)+'</span>':'')+'</div><div class="cm" data-notr data-m="'+esc(v.m)+'" style="font-size:14px;word-break:break-word">'+esc(v.m)+'</div></div></div>';
function chatRender(){const b=$('#ch-b');if(!b)return;chatTheme(CHAT.tab!=='g');
 if(CHAT.tab==='g'){const GG=CHAT.g.filter(v=>!muted(v.u)&&(!v.t||Date.now()-v.t<864e5));b.innerHTML=GG.length?GG.map(v=>bubble(v,v.u===uid)).join(''):'<p class="soft">Nadie ha escrito todavía. ¡Saluda!</p>';b.scrollTop=b.scrollHeight;chatInput();
  b.onclick=e=>{const n=e.target.closest('[data-u]');if(n&&n.dataset.u!==uid)openChat('p',n.dataset.u,n.dataset.n)};return}
 if(CHAT.dm){chatDm();return}
 const L=Object.entries(CHAT.ib||{}).filter(([k,x])=>x&&x.t).sort((a,b)=>b[1].t-a[1].t);
 b.innerHTML=L.length?'<div class="rk">'+L.map(([k,x])=>'<button class="rrow" data-k="'+k+'" data-n="'+esc(x.n)+'" style="grid-template-columns:minmax(0,1fr) auto;border:0;background:#1a1226;border-radius:12px;padding:10px;color:var(--ink);text-align:left;font:600 14px Poppins;cursor:pointer"><span><b>'+esc(x.n)+'</b><div class="soft" style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(x.m)+'</div></span>'+(x.new?'<span style="background:#ff5d5d;border-radius:10px;padding:2px 8px;font-size:11px">nuevo</span>':'<span></span>')+'</button>').join('')+'</div>':'<p class="soft">Aún no tienes mensajes privados. Toca el nombre de alguien en el chat global o en "Conectados" para escribirle.</p>';
 $('#ch-in').innerHTML='';b.onclick=e=>{const r=e.target.closest('[data-k]');if(r)openChat('p',r.dataset.k,r.dataset.n)}}
function chatStopDm(){if(CHAT.dmSub){CHAT.dmSub();CHAT.dmSub=null}}
function chatDm(){const b=$('#ch-b'),to=CHAT.dm,nm=CHAT.dmName||(CHAT.ib[to]&&CHAT.ib[to].n)||'';chatStopDm();CHAT.dmMsgs=[];CHAT.dseen=new Set();
 if(CHAT.ib[to]&&CHAT.ib[to].new)rUpdate(rRef(rdb,'inbox/'+uid+'/'+to),{new:0}).catch(()=>{});
 b.innerHTML='<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px"><button class="opt" id="ch-back">← Privados</button><span style="background:#7a5cff;border-radius:10px;padding:3px 10px;font-size:12px;font-weight:800">🔒 Privado con '+esc(nm)+'</span></div><div id="ch-dm"></div>';$('#ch-back').onclick=()=>{CHAT.dm=null;chatStopDm();chatRender()};
 CHAT.dmSub=rOnChildAdded(rQuery(rRef(rdb,'chat/dm/'+pairId(uid,to)),rLimitLast(50)),s=>{const v=s.val();if(!v||CHAT.dseen.has(s.key))return;CHAT.dseen.add(s.key);CHAT.dmMsgs.push(v);const d=$('#ch-dm');if(d){d.innerHTML=CHAT.dmMsgs.map(x=>bubble(x,x.u===uid,1)).join('');b.scrollTop=b.scrollHeight}
  if(v.u!==uid)setTimeout(()=>rUpdate(rRef(rdb,'inbox/'+uid+'/'+to),{new:0}).catch(()=>{}),0)});
 chatInput(to,nm)}
// globo de texto sobre la cabeza (5 s)
function sayDraw(c,x,y,u){const s=SAY[u];if(!s)return;const a=(Date.now()-s.t)/1000;if(a>6){delete SAY[u];return}c.save();c.globalAlpha=Math.min(1,(6-a)*2);c.font='600 12px Poppins,sans-serif';
 const words=s.m.split(' '),lines=[];let ln='';words.forEach(w=>{if(c.measureText(ln+' '+w).width>150&&ln){lines.push(ln);ln=w}else ln=ln?ln+' '+w:w});lines.push(ln);const L2=lines.slice(0,3);
 const w=Math.max(...L2.map(l=>c.measureText(l).width))+16,h=L2.length*15+10,by=y-110-h;c.fillStyle='#fff';c.beginPath();c.roundRect(x-w/2,by,w,h,10);c.fill();c.beginPath();c.moveTo(x-6,by+h);c.lineTo(x,by+h+7);c.lineTo(x+6,by+h);c.fill();
 c.fillStyle='#1c1328';c.textAlign='center';L2.forEach((l,i)=>c.fillText(l,x,by+17+i*15));c.restore()}

/* ======================= MISIONES SECUNDARIAS CON NPCs ======================= */
// NPCs con historia repartidos por la ciudad. Cada uno da una misión corta (XP + monedas). Se repiten cada 15 min.
const QNPC=[
 {id:'lupita',n:'Doña Lupita',dx:-260,dy:300,L:{skin:1,shirt:4,hair:4,hcol:5,acc:'flor',sex:1},kind:'pet',
  talk:['¡Ay, mijo! Mi gato Michi se escapó por la ventana…','Lo vi correr hacia el parque. Es naranja y muy chillón.','¿Me ayudas a traerlo? Te hago unos tamales… bueno, te pago.'],done:'¡Michi! Gracias, corazón. Toma, por tu buena obra.',xp:70,c:90},
 {id:'pancho',n:'Don Pancho',dx:340,dy:-220,L:{skin:3,shirt:2,hair:8,hcol:0,acc:'sombrero',sex:0},kind:'deliver',to:'rosy',
  talk:['Oye, chamaco, ven acá.','Le prometí este pastel a Rosy, la de la florería, y mi rodilla ya no da.','Llévaselo antes de que se derrita el betún, ¿va?'],done:'¿Ya se lo diste? ¡Eres un crack!',xp:60,c:80},
 {id:'rosy',n:'Rosy',dx:-480,dy:-380,L:{skin:0,shirt:0,hair:6,hcol:4,acc:'mono',sex:1},kind:'find',items:4,
  talk:['¡Qué coraje! Se me rompió la bolsa y se me cayeron mis llaves, mi cartera y mis lentes…','Andaban por aquí cerquita, brillan cuando les da el sol.','Si me ayudas a juntarlos te doy algo.'],done:'¡Están todos! Me salvaste el día.',xp:80,c:100},
 {id:'beto',n:'Beto',dx:520,dy:420,L:{skin:2,shirt:6,hair:2,hcol:0,acc:'gorra',sex:0},kind:'bully',
  talk:['¡Ayuda! Unos bravucones le están quitando la mochila a mi hermanito.','Están por la calle de enfrente, son tres y muy mandones.','Tú que eres fuerte, ¡dales su merecido!'],done:'¡Los hiciste correr! Mi hermanito dice que eres su héroe.',xp:120,c:140},
 {id:'tomas',n:'Tomás el viejito',dx:-120,dy:-520,L:{skin:1,shirt:5,hair:1,hcol:0,acc:'lentes',sex:0},kind:'help',
  talk:['Disculpa, joven… mi perrito Canelo se metió en una alcantarilla.','Escucho que llora, pero yo ya no me puedo agachar.','¿Lo sacas con cuidado? Mantén apretado para jalarlo.'],done:'Canelo, ¡ya estás bien! Gracias, que Dios te bendiga.',xp:90,c:110}];
const QCD=15*60000;let QS={cur:null,npcs:null,bad:[],items:[],pet:null,prog:0,bullyT:120,hold:0};
const qKey=id=>'oc-q-'+id;
const qReady=id=>{try{return Date.now()-(+localStorage.getItem(qKey(id))||0)>QCD}catch(e){return true}};
function qInit(){if(QS.npcs)return;QS.npcs=QNPC.map(q=>{let x=CX+q.dx,y=CY+q.dy;if(!okPos(x,y)){const p=freeNear(x,y,160);x=p[0];y=p[1]}return Object.assign({},q,{x,y,t:Math.random()*9})})}
const qNpc=id=>QS.npcs.find(n=>n.id===id);
function qTalk(n){const q=QS.cur;
 if(q&&q.id===n.id){if(q.ready){qFinish(n);return}vnTalk({name:n.n,L:n.L,tag:'🏘️ MISIÓN EN CURSO',lines:[({pet:'¿Ya encontraste a Michi? Sigue la flecha amarilla.',deliver:'¡Apúrale con el pastel! Rosy está por la florería.',find:'Faltan cosas por juntar: '+(QS.items.length)+'. Sigue las flechas.',bully:'¡Siguen ahí! Sigue la flecha y dales su merecido.',help:'Canelo sigue en la alcantarilla. Mantén apretado para sacarlo.'}[q.kind])||'¿Cómo vas?'],choices:[{t:'¡Voy!'},{t:'Abandonar misión',alt:1,fn:()=>{QS.cur=null;QS.bad=[];QS.items=[];QS.pet=null;toast('Misión abandonada')}}]});return;open('<span class="tag">💬 '+esc(n.n).toUpperCase()+'</span><h2 style="margin-top:8px">'+esc(n.n)+'</h2><p>'+({pet:'¿Ya encontraste a Michi? Sigue la flecha amarilla.',deliver:'¡Apúrale con el pastel! Rosy está por la florería.',find:'Faltan cosas por juntar: '+(QS.items.length)+'. Sigue las flechas.',bully:'¡Siguen ahí! Sigue la flecha y dales su merecido.',help:'Canelo sigue en la alcantarilla. Mantén apretado para sacarlo.'}[q.kind])+'</p><button class="btn alt" id="q-x" style="width:100%">Abandonar misión</button>');$('#q-x').onclick=()=>{QS.cur=null;QS.bad=[];QS.items=[];QS.pet=null;close();toast('Misión abandonada')};return}
 if(q&&q.kind==='deliver'&&q.to===n.id){qFinish(qNpc(q.id),n);return}
 if(q){toast('Termina primero la misión de '+qNpc(q.id).n);return}
 if(!qReady(n.id)){toast(n.n+': ¡Gracias otra vez! Vuelve más tarde, a lo mejor necesito algo.');return}
 vnTalk({name:n.n,L:n.L,lines:n.talk,tag:'🏘️ MISIÓN DE VECINO',foot:'Recompensa: +'+n.xp+' XP · +'+n.c+' monedas',choices:[{t:'¡Va, te ayudo!',fn:()=>qStart(n)},{t:'Ahorita no',alt:1}]});return;
 let i=0;const step=()=>{open('<span class="tag">💬 '+esc(n.n).toUpperCase()+'</span><canvas id="q-c" width="200" height="220" style="width:100px;height:110px;display:block;margin:0 auto"></canvas><p style="font-size:17px;min-height:52px">'+esc(n.talk[i])+'</p>'+(i<n.talk.length-1?'<button class="btn" id="q-n" style="width:100%">Siguiente ▸</button>':'<div class="row"><button class="btn" id="q-ok" style="flex:1">¡Va, te ayudo!</button><button class="btn alt" id="q-no" style="flex:1">Ahorita no</button></div><p class="soft" style="text-align:center;margin:6px 0 0">Recompensa: +'+n.xp+' XP · +'+n.c+' monedas</p>'));
  drawChar($('#q-c').getContext('2d'),100,205,2.2,n.L,0,0,1,'',0);
  if($('#q-n'))$('#q-n').onclick=()=>{i++;step()};if($('#q-no'))$('#q-no').onclick=close;if($('#q-ok'))$('#q-ok').onclick=()=>{close();qStart(n)}};step()}
function qStart(n){QS.cur={id:n.id,kind:n.kind,to:n.to,ready:false};QS.prog=0;
 if(n.kind==='pet'){const p=freeNear(n.x+(Math.random()<.5?-1:1)*700,n.y+(Math.random()-.5)*600,250);QS.pet={x:p[0],y:p[1],run:0,t:0};toast('🐱 Busca a Michi y acércate para atraparlo')}
 if(n.kind==='deliver'){toast('🎂 Llévale el pastel a Rosy (sigue la flecha)')}
 if(n.kind==='find'){QS.items=[];const IT=['🔑','👛','👓','💍'];for(let k=0;k<n.items;k++){const p=freeNear(n.x+(Math.random()-.5)*900,n.y+(Math.random()-.5)*900,200);QS.items.push({x:p[0],y:p[1],e:IT[k%4]})}toast('🔎 Junta las '+n.items+' cosas que se le cayeron a Rosy')}
 if(n.kind==='bully'){qBullies(n.x+(Math.random()<.5?-1:1)*600,n.y+300,true)}
 if(n.kind==='help'){const p=freeNear(n.x+300,n.y+200,150);QS.pet={x:p[0],y:p[1],hole:1,t:0};toast('🐶 Ve a la alcantarilla y mantén apretado para sacar a Canelo')}
 snd(800,.1)}
function qBullies(x0,y0,forQuest){const p=freeNear(x0,y0,250);QS.bad=[[-58,8],[58,8],[96,-34]].map((o,k)=>({x:p[0]+o[0],y:p[1]+o[1],hp:3,max:3,L:Object.assign(rl(),{shirt:6,acc:k===1?'bandana':'gorra'}),t:Math.random()*9,hit:0}));QS.victim={x:p[0],y:p[1],L:rl(),t:0};QS.badQuest=forQuest;
 toast(forQuest?'👊 Encuentra a los bravucones y defiende a la víctima':'🚨 ¡Unos bravucones están molestando a alguien cerca! Ve a defenderlo (+XP)')}
function qFinish(n,via){const q=QS.cur;QS.cur=null;QS.bad=[];QS.items=[];QS.pet=null;try{localStorage.setItem(qKey(n.id),Date.now())}catch(e){}
 const g=earn(lvC(n.c));addXP(lvX(n.xp),1);hud();scheduleSave();coin();setTimeout(coin,200);
 {const W=via||n;vnTalk({name:W.n,L:W.L,tag:'✅ MISIÓN CUMPLIDA',lines:[(via&&via.id==='rosy'&&q&&q.kind==='deliver')?'¡Ay, un pastel de Don Pancho! Dile que gracias. 💐':n.done],foot:'+'+lvX(n.xp)+' XP · +'+g+' monedas',choices:[{t:'¡De nada!'}]});if(!g)setTimeout(capToast,800);return}
 open('<span class="tag">✅ MISIÓN CUMPLIDA</span><canvas id="q-c" width="200" height="220" style="width:100px;height:110px;display:block;margin:0 auto"></canvas><p style="font-size:17px">'+esc((via&&via.id==='rosy'&&q&&q.kind==='deliver')?'Rosy: ¡Ay, un pastel de Don Pancho! Dile que gracias. 💐':n.done)+'</p><p style="font-weight:800;text-align:center">+'+lvX(n.xp)+' XP · +'+g+' monedas</p><button class="btn" id="q-ok" style="width:100%">¡De nada!</button>');
 drawChar($('#q-c').getContext('2d'),100,205,2.2,(via||n).L,1,0,1,'',0);$('#q-ok').onclick=close;if(!g)setTimeout(capToast,800)}
function qTick(dt){if(mode!=='city')return;qInit();QS.npcs.forEach(n=>n.t+=dt);const q=QS.cur;
 // bravucones al azar en la ciudad
 if(!QS.bad.length&&!(q&&q.kind==='bully')){QS.bullyT-=dt;if(QS.bullyT<=0){QS.bullyT=240+Math.random()*240;const a=Math.random()*7;qBullies(P.x+Math.cos(a)*700,P.y+Math.sin(a)*700,false)}}
 QS.bad.forEach(b=>{b.t+=dt;b.hit=Math.max(0,b.hit-dt)});if(QS.victim)QS.victim.t+=dt;
 if(QS.pet&&!QS.pet.hole){const p=QS.pet;p.t+=dt;const d=Math.hypot(P.x-p.x,P.y-p.y);if(d<200&&d>40){const a=Math.atan2(p.y-P.y,p.x-P.x),nx=p.x+Math.cos(a)*150*dt,ny=p.y+Math.sin(a)*150*dt;if(okPos(nx,ny)&&p.run<6){p.x=nx;p.y=ny;p.run+=dt}}
  if(d<46){QS.pet=null;q.ready=true;toast('🐱 ¡Atrapaste a Michi! Regrésalo con Doña Lupita');snd(1200,.1)}}
 if(q&&q.kind==='find'){QS.items=QS.items.filter(it=>{if(Math.hypot(P.x-it.x,P.y-it.y)<40){coin();toast('¡Encontraste '+it.e+'! '+(QS.items.length-1?'Faltan '+(QS.items.length-1):'¡Ya están todos! Regrésalos con Rosy'));return false}return true});if(!QS.items.length)q.ready=true}}
function qAct(){if(mode!=='city'||!QS.npcs)return null;
 // pegarle a los bravucones (usa tu arma)
 const b=QS.bad.find(x=>x.hp>0&&Math.hypot(P.x-x.x,P.y-x.y)<90);
 if(b)return{id:'bully',label:'👊 Mantén: pelear con los bravucones',hold:dt=>{QS.hold-=dt;if(QS.hold>0)return;const st=pStats();QS.hold=Math.max(.35,st.cd);b.hp-=1;b.hit=.25;P.dir=b.x>=P.x?1:-1;burst(b.x,b.y-40,'#ffc94d');snd(300,.08,'square',.05);
  if(b.hp<=0){toast('💥 ¡Uno menos!');if(QS.bad.every(x=>x.hp<=0)){const was=QS.badQuest;QS.bad=[];QS.victim=null;if(was&&QS.cur&&QS.cur.kind==='bully'){QS.cur.ready=true;toast('🦸 ¡Los hiciste correr! Regresa con Beto')}else{const g=earn(lvC(50));addXP(lvX(50),1);scheduleSave();coin();toast('🦸 ¡Salvaste al vecino! +'+lvX(50)+' XP · +'+g+' monedas')}}}}};
 if(QS.pet&&QS.pet.hole&&Math.hypot(P.x-QS.pet.x,P.y-QS.pet.y)<70)return{id:'hole',label:'🐶 Mantén: sacar a Canelo'+(QS.prog>0?' '+Math.round(QS.prog*100)+'%':''),hold:dt=>{QS.prog+=dt/2.5;if(QS.prog>=1){QS.prog=0;QS.pet=null;QS.cur.ready=true;snd(1200,.1);toast('🐶 ¡Sacaste a Canelo! Llévale la buena noticia a Tomás')}}};
 let n=null,bd=70;QS.npcs.forEach(x=>{const d=Math.hypot(P.x-x.x,P.y-x.y);if(d<bd){bd=d;n=x}});if(!n)return null;
 return{id:'q'+n.id,label:'💬 Hablar con '+n.n,fn:()=>qTalk(n)}}
function qTargets(){const q=QS.cur,L=[];if(QS.bad.length)L.push([QS.bad[1]?QS.bad[1].x:QS.bad[0].x,QS.bad[0].y]);if(!q)return L;
 if(q.ready||q.kind==='deliver'){const n=qNpc(q.kind==='deliver'&&!q.ready?q.to:q.id);if(n)L.push([n.x,n.y])}
 if(QS.pet)L.push([QS.pet.x,QS.pet.y]);QS.items.forEach(it=>L.push([it.x,it.y]));return L}
function qArrow(c){if(mode!=='city'||MS)return;let best=null,bd=1e9;qTargets().forEach(t=>{const d=Math.hypot(t[0]-P.x,t[1]-P.y);if(d<bd){bd=d;best=t}});if(!best)return;
 const sx=W/2+(best[0]-cam.x)*zoom,sy=H/2+(best[1]-cam.y)*zoom;if(sx>30&&sx<W-30&&sy>120&&sy<H-110)return;
 const a=Math.atan2(sy-H/2,sx-W/2),r=Math.min(W/2-36,(H/2-110));c.save();c.translate(W/2+Math.cos(a)*r,H/2+Math.sin(a)*Math.min(r,H/2-120));c.rotate(a);c.fillStyle='rgba(255,201,77,.95)';c.beginPath();c.moveTo(22,0);c.lineTo(-10,-14);c.lineTo(-4,0);c.lineTo(-10,14);c.fill();c.restore()}
function qEnts(c,ents){if(!QS.npcs)return;const q=QS.cur;
 QS.npcs.forEach(n=>{if(!vis(n.x,n.y))return;ents.push([n.y,()=>{drawChar(c,n.x,n.y,1,n.L,n.t,0,1,n.n,0);const mark=q&&(q.id===n.id&&q.ready||q.kind==='deliver'&&q.to===n.id&&!q.ready)?'✅':!q&&qReady(n.id)?'❗':'';
  if(mark){c.font='22px sans-serif';c.textAlign='center';c.fillText(mark,n.x,n.y-92+Math.sin(T*5)*4)}}])});
 QS.bad.forEach(b=>{if(!vis(b.x,b.y))return;ents.push([b.y,()=>{c.save();if(b.hit>0)c.globalAlpha=.6;drawChar(c,b.x+(b.hit>0?Math.sin(T*60)*3:0),b.y,1,b.L,b.t*2,1,QS.victim&&QS.victim.x>b.x?1:-1,'Bravucón',0);c.restore();
  c.fillStyle='rgba(0,0,0,.5)';c.fillRect(b.x-20,b.y-96,40,5);c.fillStyle='#ff5d5d';c.fillRect(b.x-20,b.y-96,40*b.hp/b.max,5);if(Math.sin(b.t*6)>.6){c.font='16px sans-serif';c.textAlign='center';c.fillText('💢',b.x+12,b.y-60)}}])});
 if(QS.victim&&QS.bad.length&&vis(QS.victim.x,QS.victim.y)){const v=QS.victim;ents.push([v.y,()=>{drawChar(c,v.x,v.y,1,v.L,v.t,0,1,'',0);c.font='18px sans-serif';c.textAlign='center';c.fillText('😭',v.x,v.y-80+Math.sin(T*8)*3)}])}
 if(QS.pet&&vis(QS.pet.x,QS.pet.y)){const p=QS.pet;ents.push([p.y,()=>{if(p.hole){c.fillStyle='#2b2236';c.beginPath();c.ellipse(p.x,p.y,26,10,0,0,7);c.fill();c.strokeStyle='#5a5f6e';c.lineWidth=3;c.stroke();c.font='18px sans-serif';c.textAlign='center';c.fillText('🐶',p.x,p.y-6+Math.sin(T*6)*3)}
  else{drawPetOut(c,{kind:'gato',name:'Michi'},p.x,p.y,T,p.run>0);c.font='14px sans-serif';c.textAlign='center';c.fillText('😾',p.x,p.y-40)}}])}
 QS.items.forEach(it=>{if(!vis(it.x,it.y))return;ents.push([it.y,()=>{const g=c.createRadialGradient(it.x,it.y-10,1,it.x,it.y-10,22);g.addColorStop(0,'rgba(255,240,160,.8)');g.addColorStop(1,'rgba(255,240,160,0)');c.fillStyle=g;c.beginPath();c.arc(it.x,it.y-10,22,0,7);c.fill();c.font='20px sans-serif';c.textAlign='center';c.fillText(it.e,it.x,it.y-4+Math.sin(T*4+it.x)*3)}])})}
/* ======================= ARMAS ELEMENTALES, ARMAS PREMIUM, ESTELAS/AURAS Y BICHOS NUEVOS ======================= */
// [nombre, precio, daño, cadencia, alcance, color, tipo, especial, elemento, efecto al golpear]
Object.assign(WEAP,{
 viento:['Abanico del viento',6500,26,.40,100,'#9ff0c8','m','wind','viento'],
 hielosw:['Espada de hielo',7000,36,.45,88,'#9fe8ff','m','','hielo','frz'],
 bfuego:['Báculo de fuego',8000,24,.55,500,'#ff7b3a','r','magia','fuego','burn'],
 ahielo:['Arco de escarcha',9500,22,.50,560,'#bfefff','r','flecha','hielo','frz'],
 lava:['Hacha de lava',10000,46,.70,90,'#ff5a1f','m','','fuego','burn'],
 relampago:['Lanza relámpago',12000,38,.45,116,'#ffe14d','m','','rayo','zap'],
 // premium (dinero real)
 dragonsw:['Espada del Dragón',0,72,.42,104,'#ff4f2b','m','wide','fuego','burn'],
 tormenta:['Martillo de la Tormenta',0,82,.80,100,'#7fe7ff','m','stun','rayo','zap'],
 invierno:['Arco del Invierno Eterno',0,40,.45,640,'#d6f6ff','r','virote','hielo','frz'],
 galaxsw:['Guadaña Galáctica',0,68,.55,112,'#b37bff','m','wide','galaxia','zap']});
Object.assign(WDESC,{wind:'ráfaga que empuja a todos'});
const EFD={burn:'🔥 quema',frz:'❄️ congela',zap:'⚡ rebota a 2 enemigos'};
const WPREM={dragonsw:['4.99','+10% XP'],tormenta:['4.99','+10% XP'],invierno:['4.99','+10% XP'],galaxsw:['5.99','+15% XP']};
const ELC={fuego:['#ff7b3a','#ffd84d'],hielo:['#9fe8ff','#ffffff'],viento:['#9ff0c8','#e8fff4'],rayo:['#ffe14d','#7fe7ff'],galaxia:['#b37bff','#ff4fd8']};
const wXP=()=>{const w=WPREM[rp().weap];return w?(w[1].includes('15')?1.15:1.1):1};
// brillo y partículas del arma según su elemento (en la mano, en la mazmorra y en la tienda)
function wGlow(g,k,sc){const w=WEAP[k];if(!w||!w[8])return;const C=ELC[w[8]],t=Date.now()/1000;g.save();g.globalCompositeOperation='lighter';
 for(let i=0;i<5;i++){const ph=(t*1.4+i*.2)%1,a=i*1.3+t*2;g.globalAlpha=(1-ph)*.8;g.fillStyle=i%2?C[1]:C[0];
  const x=Math.sin(a)*8,y=-30*ph-10;g.beginPath();
  if(w[8]==='hielo'){g.save();g.translate(x,y);g.rotate(a);g.fillRect(-3,-1,6,2);g.fillRect(-1,-3,2,6);g.restore()}
  else if(w[8]==='rayo'){g.strokeStyle=C[i%2];g.lineWidth=1.5;g.moveTo(x,y);g.lineTo(x+4,y-5);g.lineTo(x-2,y-8);g.lineTo(x+3,y-13);g.stroke()}
  else if(w[8]==='viento'){g.strokeStyle=C[0];g.lineWidth=1.5;g.arc(x,y,5,a,a+2.4);g.stroke()}
  else{g.arc(x,y,w[8]==='galaxia'?1.8:3*(1-ph)+1,0,7);g.fill()}}
 g.globalAlpha=.35+.15*Math.sin(t*6);g.fillStyle=C[0];g.beginPath();g.ellipse(0,-12,9,26,0,0,7);g.fill();g.restore()}
// arma en la mano dentro de la mazmorra, con la forma real de la tienda
function drawHeldW(g,k,x,y,a,swing){const w=WEAP[k];if(!w)return;const len=Math.max(46,w[4]*.5+20),sc=len/56;
 g.save();g.translate(x+Math.cos(a)*14,y+Math.sin(a)*14);g.rotate(a+Math.PI/2+.7);g.translate(0,-18*sc);
 if(w[8]){g.save();g.rotate(-.7);g.scale(sc,sc);wGlow(g,k,1);g.restore()}
 drawWIcon(g,k,0,0,sc);g.restore()}
// efecto elemental al pegarle a un enemigo
function elemHit(e,w,v){if(!w)return;const d=DG,ef=w[9]||(w===WEAP.fuego?'burn':'');if(!ef)return;
 if(ef==='burn')e.burn=Math.max(e.burn||0,2);
 if(ef==='frz'){if(!e.boss&&!(EN[e.k]&&EN[e.k].boss))e.frz=Math.max(e.frz||0,.9);else e.frz=Math.max(e.frz||0,.25);for(let i=0;i<5;i++)d.fx.push({x:e.x,y:e.y-10,vx:(Math.random()-.5)*160,vy:(Math.random()-.5)*160,t:0,col:'#bfefff'})}
 if(ef==='zap'&&!e.zapT){let n=0;d.en.filter(o=>o!==e&&o.hp>0).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y)).forEach(o=>{if(n>=2||Math.hypot(o.x-e.x,o.y-e.y)>180)return;n++;const vv=v*.5;o.hp-=vv;o.hit=.12;dmgNum(o.x,o.y-o.r-10,vv,'#ffe14d');
  for(let i=0;i<=8;i++){const q=i/8;d.fx.push({x:e.x+(o.x-e.x)*q+(Math.random()-.5)*14,y:e.y-10+(o.y-e.y)*q+(Math.random()-.5)*14,vx:0,vy:0,t:.25,col:i%2?'#ffe14d':'#7fe7ff'})}})}}
function wCards2(el,back){const r=rp(),ks=Object.keys(WPREM);
 el.insertAdjacentHTML('beforeend','<div class="lbl">💎 Armas legendarias (dinero real) · más daño + bonus de XP</div><div class="items" id="wpr">'+ks.map(k=>{const w=WEAP[k],own=r.weaps.includes(k),eq=r.weap===k;
  return '<div class="item"><canvas width="120" height="120" data-w="'+k+'" style="width:60px;height:60px"></canvas><b>'+w[0]+'</b><span class="soft" style="font-size:12px;display:block">Daño '+w[2]+(w[7]?' · '+WDESC[w[7]]:'')+(w[9]?' · '+EFD[w[9]]:'')+'<br><span style="color:var(--mint)">'+WPREM[k][1]+'</span></span><button class="btn'+(own?' alt':'')+'" data-pk="'+k+'"'+(own?'':' style="background:linear-gradient(90deg,#ff4fd8,#8a5cff)"')+'>'+(eq?'Equipado':own?'Equipar':'US$'+WPREM[k][0])+'</button></div>'}).join('')+'</div>');
 const anim=()=>{if(!el.isConnected)return;el.querySelectorAll('canvas[data-w]').forEach(c=>{const k=c.dataset.w;if(!WEAP[k][8])return;const g=c.getContext('2d');g.clearRect(0,0,120,120);g.save();g.translate(60,64);g.rotate(-.7);g.scale(1.9,1.9);wGlow(g,k,1);g.restore();drawWIcon(g,k,60,64,1.9)});requestAnimationFrame(anim)};anim();
 el.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{const k=b.dataset.pk;if(r.weaps.includes(k)){r.weap=k;hud();scheduleSave();back();return}buyPack('w_'+k,b)})}
// cuando llega un arma pagada, se agrega a tus armas
function premSync(){const r=rp(),pr=S.prem||[];let ch=0;try{starterSync()}catch(e){}pr.filter(k=>k.startsWith('w_')&&WEAP[k.slice(2)]&&!WPREM[k.slice(2)]).forEach(x=>{const k=x.slice(2);if(!r.weaps.includes(k)){r.weaps=r.weaps.concat([k]);r.weap=k;ch=1}});Object.keys(WPREM).forEach(k=>{if(pr.includes('w_'+k)&&!r.weaps.includes(k)){r.weaps=r.weaps.concat([k]);r.weap=k;ch=1}});if(ch){hud();scheduleSave()}}

/* ---------- estelas y auras ---------- */
// [nombre, emoji, de dónde sale, precio US$]
const TRAIL={pase_estela:['Estela de estrellas','⭐','pase'],pase_llamas:['Aura de llamas','🔥','pase'],tr_hielo:['Aura de hielo','❄️','usd','1.99'],tr_arcoiris:['Estela arcoíris','🌈','usd','1.99'],tr_corazones:['Estela de corazones','💖','usd','1.99'],tr_sakura:['Pétalos de sakura','🌸','usd','1.99'],tr_rayos:['Aura eléctrica','⚡','usd','2.99'],tr_galaxia:['Aura galáctica','🌌','usd','2.99']};
const hasTr=k=>(S.prem||[]).includes(k)||has(k);
let TRP=[];
function trailSpawn(k,x,y,mov,dt,key,arr){arr=arr||TRP;if(!TRAIL[k]||arr.length>420)return;const now=performance.now()/1000;trailSpawn.l=trailSpawn.l||{};const last=trailSpawn.l[key]||0;if(now-last<(mov?.03:.11))return;trailSpawn.l[key]=now;
 const R=()=>Math.random()-.5,P2={x:x+R()*(mov?14:30),y:y-2+R()*8,vx:R()*20,vy:mov?-10+R()*10:-30-Math.random()*25,t:0,life:mov?.9:1.1,k,h:Math.random()*360,s:.6+Math.random()*.7};arr.push(P2)}
const trailStep=(A,dt)=>{A.forEach(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.96});return A.filter(p=>p.t<p.life)};
function trailTick(dt){TRP=trailStep(TRP,dt)}
function trailAura(c,k,x,y){const t=Date.now()/1000,C={pase_estela:'255,225,120',pase_llamas:'255,120,60',tr_hielo:'159,232,255',tr_arcoiris:'255,120,220',tr_corazones:'255,93,160',tr_sakura:'255,180,210',tr_rayos:'255,225,77',tr_galaxia:'179,123,255'}[k];if(!C)return;
 c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,4,x,y,50);g.addColorStop(0,'rgba('+C+','+(.55+.15*Math.sin(t*4))+')');g.addColorStop(1,'rgba('+C+',0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,50,20,0,0,7);c.fill();
 if(k==='tr_arcoiris'){c.lineWidth=3;for(let i=0;i<3;i++){c.strokeStyle='hsla('+((t*120+i*120)%360)+',90%,65%,.6)';c.beginPath();c.ellipse(x,y,30+i*4,11+i*1.5,0,t*2+i,t*2+i+2.2);c.stroke()}}
 if(k==='tr_rayos'&&Math.sin(t*9)>.6){c.strokeStyle='rgba(255,240,120,.9)';c.lineWidth=2;const a=t*7;c.beginPath();c.moveTo(x+Math.cos(a)*30,y+Math.sin(a)*10);c.lineTo(x+Math.cos(a)*16,y-30);c.lineTo(x+Math.cos(a)*24,y-44);c.lineTo(x+Math.cos(a)*10,y-70);c.stroke()}
 if(k==='tr_galaxia'){for(let i=0;i<6;i++){const a=t*1.6+i*1.05;c.fillStyle=i%2?'rgba(255,255,255,.9)':'rgba(255,79,216,.8)';c.beginPath();c.arc(x+Math.cos(a)*34,y-30+Math.sin(a)*12-Math.sin(a)*20,1.8+(i%3),0,7);c.fill()}}
 c.restore()}
function trailDraw(c){trailDrawNoVis(c,TRP.filter(p=>vis(p.x,p.y)))}
function star(c,x,y,R,r){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()}
function trailCity(dt){trailTick(dt);if(mode!=='city')return;if(S.tr&&hasTr(S.tr))trailSpawn(S.tr,P.x,P.y,P.mov,dt,'me');OTH.forEach(o=>{if(o.tr&&TRAIL[o.tr]&&vis(o.rx,o.ry))trailSpawn(o.tr,o.rx,o.ry,o.mv,dt,o.uid)})}
function trailEnts(c,ents){ents.push([-1e9,()=>trailDraw(c)]);if(S.tr&&hasTr(S.tr)&&!P.mov)ents.push([P.y-1,()=>trailAura(c,S.tr,P.x,P.y)]);OTH.forEach(o=>{if(o.tr&&TRAIL[o.tr]&&!o.mv&&vis(o.rx,o.ry))ents.push([o.ry-1,()=>trailAura(c,o.tr,o.rx,o.ry)])})}
function openTrails(back){const d=document.createElement('div');
 d.innerHTML='<p class="soft">Se ven detrás de ti cuando caminas y como aura cuando estás quieto. Todos los que están cerca la ven. Solo se consiguen en el pase, con VIP o con dinero real. ⏳ Cada semana hay una estela de temporada distinta.</p><div class="items" id="trl">'+Object.entries(TRAIL).filter(([k,v])=>(v[2]!=='lim'&&v[2]!=='vip')||hasTr(k)||(v[2]==='lim'&&limNow()===k)||v[2]==='vip').map(([k,v])=>{const own=hasTr(k),on=S.tr===k;
  return '<div class="item"><canvas width="240" height="200" data-tr="'+k+'" style="width:120px;height:100px"></canvas><b>'+v[1]+' '+v[0]+'</b><button class="btn'+(own?' alt':'')+'" data-k="'+k+'"'+(own||v[2]==='pase'?'':' style="background:linear-gradient(90deg,#ff4fd8,#8a5cff)"')+'>'+(on?'Puesta ✓':own?'Ponérmela':v[2]==='pase'?'🎟️ En el pase':v[2]==='vip'?'👑 Con VIP':v[2]==='lim'?'⏳ US$'+v[3]+' · '+limLeft():'US$'+v[3])+'</button></div>'}).join('')+'</div>';
 const cs=[...d.querySelectorAll('canvas[data-tr]')],loc=cs.map(()=>[]);let lt=performance.now();
 let born=performance.now();const anim=()=>{if(!d.isConnected&&performance.now()-born>3000)return;const now=performance.now(),dt=Math.min(.05,(now-lt)/1000);lt=now;
  cs.forEach((cv,i)=>{const k=cv.dataset.tr,g=cv.getContext('2d'),x=30+((now/1000*30)%70),mov=(now/2500|0)%2===0;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,240,200);g.setTransform(1.9,0,0,1.9,0,0);
   trailSpawn(k,mov?x:63,98,mov,dt,'c'+i,loc[i]);loc[i]=trailStep(loc[i],dt);trailDrawNoVis(g,loc[i]);if(!mov)trailAura(g,k,63,98);drawChar(g,mov?x:63,98,.95,S.look,now/1000,mov,1,'',0)});requestAnimationFrame(anim)};requestAnimationFrame(anim);
 d.querySelector('#trl').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,v=TRAIL[k];
  if(hasTr(k)){S.tr=S.tr===k?'':k;scheduleSave();livePublish(true);back();return}
  if(v[2]==='pase'){openPass();return}if(v[2]==='vip'){openVip();return}buyPack(k,b)};
 return d}
function trailDrawNoVis(g,A){g.save();A.forEach(p=>{const a=1-p.t/p.life;g.globalAlpha=a;const s=1.5*p.s*(p.k==='pase_llamas'?1+p.t:1);
 if(p.k==='pase_estela'){g.fillStyle='#ffe178';star(g,p.x,p.y,6*s,2.6*s)}else if(p.k==='pase_llamas'){g.fillStyle=p.t<.3?'#ffd84d':'#ff7b3a';g.beginPath();g.arc(p.x,p.y,7*s*a+2,0,7);g.fill()}
 else if(p.k==='tr_hielo'){g.fillStyle='#bfefff';g.save();g.translate(p.x,p.y);g.rotate(p.h);g.fillRect(-5*s,-1,10*s,2);g.fillRect(-1,-5*s,2,10*s);g.restore()}
 else if(p.k==='tr_arcoiris'){g.fillStyle='hsl('+((p.h+p.t*200)%360)+',90%,65%)';g.beginPath();g.arc(p.x,p.y,6*s,0,7);g.fill()}
 else if(p.k==='tr_corazones'){g.font=Math.round(14*s)+'px sans-serif';g.textAlign='center';g.fillText('💖',p.x,p.y)}
 else if(p.k==='tr_sakura'){g.fillStyle='#ffb7d5';g.save();g.translate(p.x+Math.sin(p.t*5+p.h)*6,p.y);g.rotate(p.h+p.t*3);g.beginPath();g.ellipse(0,0,6*s,3*s,0,0,7);g.fill();g.restore()}
 else if(p.k==='tr_rayos'){g.strokeStyle='#ffe14d';g.lineWidth=2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+5,p.y-6);g.lineTo(p.x-2,p.y-9);g.lineTo(p.x+4,p.y-15);g.stroke()}
 else if(p.k==='tr_galaxia'){g.fillStyle=p.h>180?'#ff4fd8':'#b37bff';g.beginPath();g.arc(p.x,p.y,3*s,0,7);g.fill()}});g.restore()}

/* ---------- bichos nuevos con formas de verdad ---------- */
const BNEW=[['pulpito','Pulpito','agua','#ff8fb1','#c2557a','pulpo',1],['aleteo','Aletéo','aire','#ffd36e','#ff6fa8','mariposa',1],['tortugon','Tortugón','roca','#8fd18a','#6e5a3a','tortuga',1],
 ['escarabot','Escarabot','rayo','#4fd2ff','#1f4f8a','escarabajo',1],['zorrillama','Zorrillama','fuego','#ff8a3d','#fff1dc','zorro',2],['medusin','Medusín','agua','#c9a8ff','#7fe7ff','medusa',2],
 ['serpentin','Serpentín','planta','#7bd36a','#ffd84d','serpiente',2],['buholuna','Búho Lunar','sombra','#6a5a9a','#ffe14d','buho',2],['cometin','Cometín','cosmos','#ffe680','#7fe7ff','estrella',3],['escarchon','Escarchón','aire','#bfefff','#5a9ad6','dragon',3]];
BNEW.forEach(b=>{BSPEC.push(b);BSP[b[0]]={id:b[0],n:b[1],el:b[2],c1:b[3],c2:b[4],sh:b[5],rar:b[6]}});
function bEyes(g,x,y,r,gap){g.fillStyle='#fff';g.beginPath();g.arc(x-gap,y,r,0,7);g.arc(x+gap,y,r,0,7);g.fill();g.fillStyle='#231a2a';g.beginPath();g.arc(x-gap+1,y+1,r*.55,0,7);g.arc(x+gap+1,y+1,r*.55,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-gap+2,y-1,r*.2,0,7);g.arc(x+gap+2,y-1,r*.2,0,7);g.fill()}
const BX={
 pulpo(g,a,b,t){for(let i=0;i<6;i++){const x0=-18+i*7.2;g.strokeStyle=i%2?b:a;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(x0,-14);g.quadraticCurveTo(x0+Math.sin(t*5+i)*10,-2,x0+Math.sin(t*5+i+1)*12,4);g.stroke()}
  g.fillStyle=a;g.beginPath();g.ellipse(0,-30,22,24,0,0,7);g.fill();g.fillStyle=b;[[-10,-42],[8,-46],[12,-30],[-14,-26]].forEach(p=>{g.beginPath();g.arc(p[0],p[1],3,0,7);g.fill()});bEyes(g,0,-28,5.5,8)},
 mariposa(g,a,b,t){const f=Math.abs(Math.sin(t*9));for(const s of[-1,1]){g.save();g.scale(s*(.35+.65*f),1);g.fillStyle=a;g.beginPath();g.ellipse(22,-38,22,17,-.4,0,7);g.fill();g.fillStyle=b;g.beginPath();g.ellipse(18,-14,14,11,.5,0,7);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(24,-40,6,0,7);g.fill();g.fillStyle=b;g.beginPath();g.arc(24,-40,3,0,7);g.fill();g.restore()}
  g.fillStyle='#3a2b4d';g.beginPath();g.ellipse(0,-24,6,20,0,0,7);g.fill();g.strokeStyle='#3a2b4d';g.lineWidth=2;g.beginPath();g.moveTo(-2,-42);g.quadraticCurveTo(-8,-56,-12,-58);g.moveTo(2,-42);g.quadraticCurveTo(8,-56,12,-58);g.stroke();g.fillStyle=b;g.beginPath();g.arc(-12,-58,3,0,7);g.arc(12,-58,3,0,7);g.fill();bEyes(g,0,-36,3.2,4)},
 tortuga(g,a,b,t){const w=Math.sin(t*4)*3;g.fillStyle=a;[[-20,-4],[20,-4],[-14,2],[14,2]].forEach((p,i)=>{g.beginPath();g.ellipse(p[0]+(i%2?w:-w)*.4,p[1],7,5,0,0,7);g.fill()});g.beginPath();g.arc(28,-16+w*.3,11,0,7);g.fill();
  g.fillStyle=b;g.beginPath();g.ellipse(0,-18,26,20,0,Math.PI,0);g.lineTo(26,-12);g.lineTo(-26,-12);g.fill();g.strokeStyle='rgba(255,230,160,.55)';g.lineWidth=2;g.beginPath();g.moveTo(-8,-34);g.lineTo(-14,-14);g.moveTo(8,-34);g.lineTo(14,-14);g.moveTo(-20,-24);g.lineTo(20,-24);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(31,-19+w*.3,3.4,0,7);g.fill();g.fillStyle='#231a2a';g.beginPath();g.arc(32,-19+w*.3,1.8,0,7);g.fill()},
 escarabajo(g,a,b,t){g.strokeStyle='#1c1328';g.lineWidth=3;for(let i=0;i<3;i++){const y0=-8-i*8,k=Math.sin(t*12+i)*3;g.beginPath();g.moveTo(-14,y0);g.lineTo(-26,y0+4+k);g.moveTo(14,y0);g.lineTo(26,y0+4-k);g.stroke()}
  g.fillStyle=b;g.beginPath();g.ellipse(0,-22,18,22,0,0,7);g.fill();g.fillStyle=a;g.beginPath();g.ellipse(-8,-20,9,19,-.1,0,7);g.ellipse(8,-20,9,19,.1,0,7);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(-10,-28,3,7,-.2,0,7);g.fill();
  g.fillStyle=b;g.beginPath();g.arc(0,-44,9,0,7);g.fill();g.beginPath();g.moveTo(-3,-50);g.quadraticCurveTo(0,-70,10,-72);g.quadraticCurveTo(4,-62,4,-50);g.fill();bEyes(g,0,-44,3,4.5);
  if(Math.sin(t*7)>.5){g.strokeStyle='#ffe14d';g.lineWidth=2;g.beginPath();g.moveTo(10,-72);g.lineTo(16,-80);g.lineTo(12,-82);g.lineTo(18,-90);g.stroke()}},
 zorro(g,a,b,t){const w=Math.sin(t*5);g.fillStyle=a;g.save();g.translate(-20,-16);g.rotate(-.6+w*.25);g.beginPath();g.ellipse(-10,-8,18,9,-.3,0,7);g.fill();g.fillStyle='#ffd84d';g.beginPath();g.moveTo(-26,-14);g.quadraticCurveTo(-40,-30-Math.sin(t*12)*5,-30,-4);g.fill();g.fillStyle='#ff4f2b';g.beginPath();g.moveTo(-24,-12);g.quadraticCurveTo(-32,-24,-28,-6);g.fill();g.restore();
  g.fillStyle=a;g.beginPath();g.ellipse(0,-16,18,13,0,0,7);g.fill();g.fillRect(-12,-8,5,10);g.fillRect(8,-8,5,10);g.beginPath();g.arc(10,-34,15,0,7);g.fill();
  for(const s of[-1,1]){g.fillStyle=a;g.beginPath();g.moveTo(10+s*12,-42);g.lineTo(10+s*14,-60);g.lineTo(10+s*3,-47);g.fill();g.fillStyle='#3a2b4d';g.beginPath();g.moveTo(10+s*11,-45);g.lineTo(10+s*12.5,-55);g.lineTo(10+s*6,-47);g.fill()}
  g.fillStyle=b;g.beginPath();g.ellipse(14,-28,9,6,0,0,7);g.fill();g.fillStyle='#231a2a';g.beginPath();g.arc(22,-29,2.4,0,7);g.fill();bEyes(g,10,-37,3.6,5.5)},
 medusa(g,a,b,t){g.globalAlpha=.85;for(let i=0;i<5;i++){const x0=-14+i*7;g.strokeStyle=i%2?b:a;g.lineWidth=2.5;g.beginPath();g.moveTo(x0,-22);for(let k=1;k<=4;k++)g.lineTo(x0+Math.sin(t*4+i+k)*5,-22+k*7);g.stroke()}g.globalAlpha=1;
  const p=1+Math.sin(t*3)*.08;g.fillStyle=a;g.beginPath();g.ellipse(0,-36,22*p,18/p,0,Math.PI,0);g.quadraticCurveTo(14,-26,0,-24);g.quadraticCurveTo(-14,-26,-22*p,-36);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-8,-44,6,4,-.4,0,7);g.fill();
  g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(127,231,255,'+(.25+.2*Math.sin(t*5))+')';g.beginPath();g.arc(0,-34,28,0,7);g.fill();g.restore();bEyes(g,0,-36,4,7)},
 serpiente(g,a,b,t){g.lineCap='round';for(let i=0;i<9;i++){const x=-30+i*6,y=-6-Math.sin(t*5-i*.7)*7-(i>6?(i-6)*6:0);g.fillStyle=i%2?a:b;g.beginPath();g.arc(x,y,7.5-i*.25,0,7);g.fill()}
  const hy=-6-Math.sin(t*5-8.4)*7-14;g.fillStyle=a;g.beginPath();g.ellipse(26,hy-8,12,9,0,0,7);g.fill();g.fillStyle=b;g.beginPath();g.moveTo(20,hy-16);g.lineTo(24,hy-26);g.lineTo(28,hy-16);g.fill();
  if(Math.sin(t*6)>0){g.strokeStyle='#ff4f6d';g.lineWidth=2;g.beginPath();g.moveTo(37,hy-6);g.lineTo(44,hy-6);g.lineTo(47,hy-9);g.moveTo(44,hy-6);g.lineTo(47,hy-3);g.stroke()}bEyes(g,28,hy-10,3,4)},
 buho(g,a,b,t){const f=Math.sin(t*2)>.95;g.fillStyle=a;g.beginPath();g.ellipse(0,-26,22,26,0,0,7);g.fill();for(const s of[-1,1]){g.beginPath();g.moveTo(s*10,-46);g.lineTo(s*20,-60);g.lineTo(s*20,-42);g.fill();g.save();g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(s*20,-22,7,16,s*.2,0,7);g.fill();g.restore()}
  g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.ellipse(0,-16,13,14,0,0,7);g.fill();for(let i=0;i<3;i++){g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.5;g.beginPath();g.arc(0,-20+i*6,5,.3,2.8);g.stroke()}
  for(const s of[-1,1]){g.fillStyle=b;g.beginPath();g.arc(s*9,-34,8.5,0,7);g.fill();g.fillStyle=f?b:'#231a2a';g.beginPath();g.arc(s*9,-34,f?1:4.5,0,7);g.fill()}g.fillStyle='#ffb347';g.beginPath();g.moveTo(-3,-28);g.lineTo(3,-28);g.lineTo(0,-22);g.fill();
  g.fillStyle='#ffe14d';g.beginPath();g.arc(16,-58,5,0,7);g.fill();g.fillStyle=a;g.beginPath();g.arc(18,-60,4.4,0,7);g.fill()},
 estrella(g,a,b,t){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const q=i/7;g.fillStyle='rgba(127,231,255,'+(.35*(1-q))+')';g.beginPath();g.arc(-14-i*7,-14+i*3+Math.sin(t*8+i)*2,9-i,0,7);g.fill()}g.restore();
  g.save();g.translate(0,-28);g.rotate(Math.sin(t*2)*.25);g.fillStyle=a;star(g,0,0,26,12);g.fillStyle='rgba(255,255,255,.45)';star(g,-3,-3,12,5);g.restore();bEyes(g,0,-28,3.8,6);g.fillStyle='rgba(255,110,110,.5)';g.beginPath();g.arc(-11,-21,3,0,7);g.arc(11,-21,3,0,7);g.fill()},
 dragon(g,a,b,t){const f=Math.sin(t*6);g.fillStyle=b;for(const s of[-1,1]){g.beginPath();g.moveTo(s*4,-34);g.quadraticCurveTo(s*40,-74+f*10,s*48,-30);g.lineTo(s*36,-36);g.lineTo(s*30,-26);g.lineTo(s*20,-30);g.closePath();g.fill()}
  g.fillStyle=a;g.beginPath();g.moveTo(-14,-14);g.quadraticCurveTo(-40,-6,-46,-22+Math.sin(t*4)*4);g.quadraticCurveTo(-34,-4,-10,-4);g.fill();g.beginPath();g.ellipse(0,-18,18,14,0,0,7);g.fill();
  g.beginPath();g.moveTo(6,-28);g.quadraticCurveTo(10,-46,18,-50);g.lineTo(26,-44);g.quadraticCurveTo(16,-40,14,-24);g.fill();g.beginPath();g.ellipse(22,-50,12,9,.2,0,7);g.fill();
  g.fillStyle='#fff';for(const s of[-1,1]){g.beginPath();g.moveTo(18+s*4,-56);g.lineTo(16+s*7,-68);g.lineTo(22+s*2,-57);g.fill()}g.fillStyle='rgba(255,255,255,.4)';for(let i=0;i<4;i++){g.beginPath();g.moveTo(-12+i*7,-30);g.lineTo(-9+i*7,-36);g.lineTo(-6+i*7,-30);g.fill()}
  bEyes(g,24,-52,3,4.5);if(Math.sin(t*1.5)>.7){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){g.fillStyle='rgba(191,239,255,'+(.8-i*.12)+')';g.beginPath();g.arc(36+i*7,-48+Math.sin(t*20+i)*3,3+i,0,7);g.fill()}g.restore()}}};
function drawBichoX(g,sp,x,y,s,t,shiny){const c1=shiny?'#ffe680':sp.c1,c2=shiny?'#e0a020':sp.c2,bob=Math.sin(t*4)*2;g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,4,26,7,0,0,7);g.fill();g.translate(0,sp.sh==='mariposa'||sp.sh==='medusa'||sp.sh==='estrella'?bob*2-8:bob);
 BX[sp.sh](g,c1,c2,t,sp);if(shiny){g.fillStyle='#fff';g.globalAlpha=.6+.4*Math.sin(t*6);g.font='14px sans-serif';g.textAlign='center';g.fillText('✨',22,-50);g.globalAlpha=1}g.restore()}
/* ======================= BICHOS: ATAQUES POR ELEMENTO, NATURALEZAS Y ATAQUE FIRMA ======================= */
// [nombre, emoji, elemento ('' = normal), poder, precisión, efecto]
const MV={
 placaje:['Placaje','👊','',1,1,''],defensa:['Defensa','🛡️','',0,1,'def'],
 aranazo:['Arañazo','🐾','',1,1,''],llamarada:['Llamarada','🔥','fuego',1.35,.92,''],quemar:['Fuego fatuo','🕯️','fuego',.6,.95,'burn'],furia:['Furia','💢','',0,1,'atkup'],
 chorro:['Chorro de agua','💧','agua',1.35,.92,''],burbujas:['Burbujas','🫧','agua',.45,1,'multi'],lluvia:['Lluvia sanadora','🌧️','agua',0,1,'heal'],
 navaja:['Hoja navaja','🍃','planta',1.25,.95,'crit'],drenar:['Drenadoras','🌱','planta',.8,1,'drain'],foto:['Fotosíntesis','☀️','planta',0,1,'heal'],
 impact:['Impactrueno','⚡','rayo',1.35,.92,''],onda:['Onda trueno','〰️','rayo',.5,.9,'par'],carga:['Carga','🔋','rayo',0,1,'atkup'],
 cabezazo:['Cabezazo','🪨','',1.1,.95,''],rocas:['Lanzarrocas','⛰️','roca',1.35,.9,''],muro:['Muro de piedra','🧱','roca',0,1,'wall'],terremoto:['Terremoto','🌋','roca',1.75,.72,''],
 mordisco:['Mordisco','🦷','',1.05,1,''],sombra:['Bola sombra','🌑','sombra',1.35,.92,''],susto:['Susto','👻','sombra',.6,.95,'flinch'],roba:['Robavida','🩸','sombra',.85,1,'drain'],
 picotazo:['Picotazo','🪶','',1,1,''],tornado:['Tornado','🌪️','aire',1.35,.92,''],rafaga:['Ráfaga','💨','aire',.45,1,'multi'],brisa:['Viento sanador','🍃','aire',0,1,'heal'],
 estelar:['Rayo estelar','🌟','cosmos',1.4,.92,''],meteoro:['Meteoro','☄️','cosmos',1.85,.7,''],gravedad:['Gravedad','🪐','cosmos',.5,.9,'par']};
const MVSET={fuego:['aranazo','llamarada','quemar','furia'],agua:['placaje','chorro','burbujas','lluvia'],planta:['placaje','navaja','drenar','foto'],rayo:['placaje','impact','onda','carga'],
 roca:['cabezazo','rocas','muro','terremoto'],sombra:['mordisco','sombra','susto','roba'],aire:['picotazo','tornado','rafaga','brisa'],cosmos:['placaje','estelar','gravedad','meteoro']};
const SIGEF={fuego:'burn',agua:'drain',planta:'drain',rayo:'par',roca:'',sombra:'flinch',aire:'multi2',cosmos:'crit'};
const SIGN={fuego:'Infierno',agua:'Maremoto',planta:'Selva viva',rayo:'Tormenta',roca:'Avalancha',sombra:'Pesadilla',aire:'Huracán',cosmos:'Supernova'};
// naturaleza: sale del id del bicho (cada bicho tiene la suya para siempre)
const NAT=[['Valiente','+10% ataque, −5% vida',1.1,.95,0],['Robusto','+12% vida, −5% ataque',.95,1.12,0],['Audaz','+12% golpes críticos',1,1,.12],['Tranquilo','+6% vida y ataque',1.06,1.06,0],
 ['Alocado','+15% ataque, −10% vida',1.15,.9,0],['Firme','+8% vida, +5% críticos',1,1.08,.05],['Pícaro','+5% ataque, +8% críticos',1.05,1,.08],['Tímido','+15% vida, −8% ataque',.92,1.15,0]];
const natOf=b=>NAT[hsh(b.id||b.s)%NAT.length];
function movesOf(b){const sp=BSP[b.s]||{el:'aire',rar:0};const set=(MVSET[sp.el]||MVSET.aire).slice();let L=sp.rar===0?[set[0],set[1],set[2],'defensa']:set;
 if(sp.rar>=2)L=L.concat(['sig_'+b.s]);return L}
function mvInfo(k,b){if(k.startsWith('sig_')){const sp=BSP[k.slice(4)]||{el:'aire',n:'?',rar:2};return[SIGN[sp.el]+' de '+sp.n,'✦',sp.el,1.55+(sp.rar-2)*.15,.9,SIGEF[sp.el]]}return MV[k]||MV.placaje}
// golpe con efectos (quemar, paralizar, curar, drenar, golpes múltiples, críticos…)
function batHit(att,def,m){if(m==='atk')m=movesOf(att)[0];if(m==='esp')m=movesOf(att)[1];if(m==='def')m='defensa';
 const nm=BSP[att.s].n,mi=mvInfo(m,att),eff=mi[5],nat=natOf(att);
 if(att.par&&Math.random()<.25){return{txt:nm+' está paralizado y no se mueve',dmg:0}}
 if(att.fl){att.fl=0;return{txt:nm+' se asustó y no atacó',dmg:0}}
 const tick=()=>{let t='';if(att.brn>0){att.brn--;const v=att.max*.06;att.hp-=v;t=' · 🔥 la quemadura le hace daño'}if(att.ab>0)att.ab--;if(att.wl>0)att.wl--;return t};
 if(eff==='def'){att.df=1;att.hp=Math.min(att.max,att.hp+att.max*.1);return{txt:nm+' se defiende y se cura'+tick(),dmg:0}}
 if(eff==='heal'){att.hp=Math.min(att.max,att.hp+att.max*.35);return{txt:nm+' usó '+mi[0]+' y se curó '+mi[1]+tick(),dmg:0}}
 if(eff==='atkup'){att.ab=3;return{txt:nm+' usó '+mi[0]+': ¡su ataque sube!'+tick(),dmg:0}}
 if(eff==='wall'){att.wl=2;att.df=1;return{txt:nm+' levantó un '+mi[0]+tick(),dmg:0}}
 if(Math.random()>mi[4])return{txt:nm+' usó '+mi[0]+' pero falló'+tick(),dmg:0};
 const k=mi[2]?effk(mi[2],BSP[def.s].el)*(mi[2]===BSP[att.s].el?1.1:1):1,hits=eff==='multi'?2+(Math.random()<.5?1:0):eff==='multi2'?3:1;
 let tot=0,crit=false;for(let i=0;i<hits;i++){let d=att.atk*nat[2]*mi[3]*(eff==='multi2'?.45:1)*k*(att.ab>0?1.3:1)*(.85+Math.random()*.3);const cc=(eff==='crit'?.25:.06)+nat[4];if(Math.random()<cc){d*=1.6;crit=true}if(def.df){d*=def.wl>0?.3:.45}tot+=d}
 if(def.df&&!(def.wl>0))def.df=0;def.hp-=tot;let txt=nm+' usó '+mi[1]+' '+mi[0]+(hits>1?' ×'+hits:'')+(crit?' ¡Crítico!':'')+(k>1.2?' ¡Súper efectivo!':k<.9?' (poco efectivo)':'');
 if(eff==='burn'&&!def.brn&&Math.random()<.7){def.brn=3;txt+=' · ¡'+BSP[def.s].n+' se quemó!'}
 if(eff==='par'&&!def.par&&Math.random()<.6){def.par=1;txt+=' · ¡'+BSP[def.s].n+' quedó paralizado!'}
 if(eff==='flinch'&&Math.random()<.35){def.fl=1}
 if(eff==='drain'){const h=tot*.5;att.hp=Math.min(att.max,att.hp+h);txt+=' y recuperó vida'}
 return{txt:txt+tick(),dmg:tot}}
// la compu elige: cura si va perdiendo, si no ataca con lo mejor que tiene
function batAI(b,foe){const L=movesOf(b);const low=b.hp/b.max<.35;const heal=L.find(k=>['heal'].includes(mvInfo(k,b)[5]));if(low&&heal&&Math.random()<.6)return heal;
 const sc=L.map(k=>{const i=mvInfo(k,b);return[k,(i[3]||.3)*(i[2]?effk(i[2],BSP[foe.s].el):1)*i[4]+Math.random()*.5]});sc.sort((x,y)=>y[1]-x[1]);return sc[0][0]}
/* ======================= MONSTRUOS DE MAZMORRA CON DISEÑO ======================= */
function shade(h,f){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);let r=n>>16,g=n>>8&255,b=n&255;const m=v=>Math.max(0,Math.min(255,Math.round(f<1?v*f:v+(255-v)*(f-1))));return'rgb('+m(r)+','+m(g)+','+m(b)+')'}
function mEyes(g,x,y,r,gap,col,glow){if(glow){g.save();g.shadowColor=col;g.shadowBlur=10;}g.fillStyle=col||'#fff';g.beginPath();g.arc(x-gap,y,r,0,7);g.arc(x+gap,y,r,0,7);g.fill();if(glow){g.restore();return}g.fillStyle='#1c1328';g.beginPath();g.arc(x-gap+r*.25,y+r*.15,r*.55,0,7);g.arc(x+gap+r*.25,y+r*.15,r*.55,0,7);g.fill()}
const ell=(g,x,y,a,b,r)=>{g.beginPath();g.ellipse(x,y,a,b,r||0,0,7);g.fill()};
const MONX={
 rata(g,c,d,t,f){const w=Math.sin(t*16);g.strokeStyle=shade(c,1.3);g.lineWidth=3;g.beginPath();g.moveTo(-16,4);g.quadraticCurveTo(-34,-2+w*4,-40,10);g.stroke();g.fillStyle=d;ell(g,-8,14+w*2,4,3);ell(g,8,14-w*2,4,3);g.fillStyle=c;ell(g,-2,2,18,13);ell(g,14,-4,11,9,-.3);g.fillStyle='#ffb3c7';ell(g,6,-14,5,6);ell(g,16,-15,4,5);g.fillStyle='#ff8fa8';ell(g,25,-2,3,3);mEyes(g,17,-6,2.6,0,'#ff4f4f',1);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;g.beginPath();g.moveTo(24,0);g.lineTo(32,-3);g.moveTo(24,1);g.lineTo(32,3);g.stroke()},
 baba(g,c,d,t){const p=Math.sin(t*5)*2;g.fillStyle=d;ell(g,0,10,26,8);g.fillStyle=c;g.beginPath();g.moveTo(-24,12);g.quadraticCurveTo(-22,-12-p,0,-16+p);g.quadraticCurveTo(22,-14,26,12);g.closePath();g.fill();g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(-4,-12);g.lineTo(-8,-26+p);g.moveTo(6,-12);g.lineTo(9,-27-p);g.stroke();g.fillStyle='#fff';ell(g,-8,-27+p,4,4);ell(g,9,-28-p,4,4);g.fillStyle='#1c1328';ell(g,-7,-27+p,2,2);ell(g,10,-28-p,2,2);g.fillStyle='rgba(255,255,255,.35)';ell(g,-8,-4,6,3,-.4);g.fillStyle=c;ell(g,-16,16+(t*20%8),2.5,3.5)},
 murcielago(g,c,d,t){const f=Math.sin(t*30)*10;g.fillStyle=d;for(const s of[-1,1]){g.beginPath();g.moveTo(s*6,-4);g.quadraticCurveTo(s*24,-24+f,s*44,-10+f);g.lineTo(s*36,-2+f*.6);g.lineTo(s*30,4+f*.4);g.lineTo(s*20,0+f*.3);g.lineTo(s*14,8);g.closePath();g.fill()}g.fillStyle=c;ell(g,0,0,13,15);g.beginPath();g.moveTo(-9,-10);g.lineTo(-11,-22);g.lineTo(-3,-13);g.moveTo(9,-10);g.lineTo(11,-22);g.lineTo(3,-13);g.fill();mEyes(g,0,-3,3,5,'#ffe14d',1);g.fillStyle='#fff';g.beginPath();g.moveTo(-4,5);g.lineTo(-2,10);g.lineTo(0,5);g.moveTo(1,5);g.lineTo(3,10);g.lineTo(5,5);g.fill()},
 esqueleto(g,c,d,t){const w=Math.sin(t*10)*3;g.strokeStyle=c;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-5,6);g.lineTo(-7+w,20);g.moveTo(5,6);g.lineTo(7-w,20);g.moveTo(-9,-8);g.lineTo(-16,4+w);g.moveTo(9,-8);g.lineTo(18,-2-w);g.stroke();g.lineWidth=2.5;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-8,-6+i*5);g.quadraticCurveTo(0,-3+i*5,8,-6+i*5);g.stroke()}g.beginPath();g.moveTo(0,-10);g.lineTo(0,8);g.stroke();
  g.fillStyle=c;ell(g,0,-22,11,10);g.fillRect(-6,-15,12,6);g.fillStyle='#1c1328';ell(g,-4,-23,3.2,3.6);ell(g,4,-23,3.2,3.6);g.fillRect(-4,-13,1.5,3);g.fillRect(-1,-13,1.5,3);g.fillRect(2,-13,1.5,3);mEyes(g,0,-23,1.4,4,'#ff4f4f',1);g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(18,-2-w);g.lineTo(26,-12-w);g.stroke();g.fillStyle=c;ell(g,27,-13-w,3,3)},
 guardia(g,c,d,t){const w=Math.sin(t*10)*2;g.fillStyle=d;g.fillRect(-9,8,6,12+w);g.fillRect(3,8,6,12-w);g.fillStyle=c;g.beginPath();g.roundRect(-14,-14,28,26,6);g.fill();g.fillStyle=shade(c,1.4);g.fillRect(-12,-12,6,22);g.fillStyle=c;ell(g,0,-22,12,11);g.fillStyle='#1c1328';g.fillRect(-9,-24,18,4);mEyes(g,0,-22,1.6,4,'#7fe7ff',1);g.fillStyle='#c8283c';g.beginPath();g.moveTo(-3,-32);g.quadraticCurveTo(6,-44,10,-34);g.lineTo(3,-31);g.fill();
  g.strokeStyle='#7a5434';g.lineWidth=3;g.beginPath();g.moveTo(18,22);g.lineTo(18,-34);g.stroke();g.fillStyle='#dfe6ee';g.beginPath();g.moveTo(14,-34);g.lineTo(18,-46);g.lineTo(22,-34);g.fill()},
 perrobot(g,c,d,t){const w=Math.sin(t*18)*3;g.fillStyle=d;[-12,-4,6,14].forEach((x,i)=>g.fillRect(x-2,6,4,12+(i%2?w:-w)));g.fillStyle=c;g.beginPath();g.roundRect(-18,-8,32,16,5);g.fill();g.beginPath();g.roundRect(8,-20,18,15,4);g.fill();g.fillStyle='#ff4f4f';g.save();g.shadowColor='#ff4f4f';g.shadowBlur=8;g.fillRect(12,-16,12,4);g.restore();g.fillStyle=d;g.fillRect(-14,-4,20,3);g.strokeStyle=d;g.lineWidth=2;g.beginPath();g.moveTo(12,-20);g.lineTo(10,-30);g.stroke();g.fillStyle='#ffe14d';ell(g,10,-31,2.5,2.5);g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(-18,-4);g.lineTo(-26,-12+w);g.stroke()},
 fantasma(g,c,d,t){g.globalAlpha*=.85;g.fillStyle=c;g.beginPath();g.moveTo(-18,10);g.quadraticCurveTo(-20,-30,0,-30);g.quadraticCurveTo(20,-30,18,10);for(let i=0;i<4;i++){const x=18-i*12;g.quadraticCurveTo(x-3,18+Math.sin(t*8+i)*4,x-6,10);g.quadraticCurveTo(x-9,4,x-12,10)}g.fill();g.fillStyle='#1c1328';ell(g,-6,-14,4,6);ell(g,6,-14,4,6);ell(g,0,-1,5,4+Math.sin(t*4));g.fillStyle='rgba(255,255,255,.4)';ell(g,-9,-22,4,2,-.5);g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(-16,-6);g.quadraticCurveTo(-26,-8,-30,-2+Math.sin(t*6)*3);g.moveTo(16,-6);g.quadraticCurveTo(26,-8,30,-2-Math.sin(t*6)*3);g.stroke()},
 caballero(g,c,d,t){const w=Math.sin(t*9)*2;g.fillStyle=d;g.fillRect(-9,8,7,13+w);g.fillRect(2,8,7,13-w);g.fillStyle=c;g.beginPath();g.roundRect(-15,-14,30,26,6);g.fill();g.fillStyle='#ff4f4f';ell(g,0,-2,4,4);g.fillStyle=c;g.beginPath();g.roundRect(-12,-36,24,22,8);g.fill();g.fillStyle='#1c1328';g.fillRect(-8,-28,16,4);mEyes(g,0,-26,1.6,4,'#ff4f4f',1);g.fillStyle='#8a1f2c';g.beginPath();g.moveTo(0,-36);g.quadraticCurveTo(-14,-52,-20,-38+w);g.quadraticCurveTo(-8,-42,0,-34);g.fill();
  g.fillStyle=shade(c,1.6);g.beginPath();g.moveTo(-26,-12);g.lineTo(-12,-12);g.lineTo(-12,6);g.quadraticCurveTo(-19,16,-26,6);g.fill();g.fillStyle='#ff4f4f';ell(g,-19,-3,2.5,2.5);g.strokeStyle='#cfd8e3';g.lineWidth=4;g.beginPath();g.moveTo(16,4);g.lineTo(28,-26);g.stroke()},
 bomba(g,c,d,t){g.fillStyle='#1c1328';ell(g,-7,14,5,3);ell(g,7,14,5,3);g.fillStyle=c;ell(g,0,-2,17,17);g.fillStyle='rgba(255,255,255,.35)';ell(g,-7,-9,5,3,-.6);g.fillStyle=d;g.fillRect(-4,-22,8,5);g.strokeStyle='#7a5434';g.lineWidth=2;g.beginPath();g.moveTo(0,-22);g.quadraticCurveTo(6,-30,4,-34);g.stroke();g.fillStyle=Math.random()<.5?'#ffe14d':'#ff7b3a';ell(g,4,-35,3+Math.random()*3,3+Math.random()*3);mEyes(g,0,-3,3.5,6);g.strokeStyle='#1c1328';g.lineWidth=2;g.beginPath();g.moveTo(-9,-9);g.lineTo(-3,-7);g.moveTo(9,-9);g.lineTo(3,-7);g.stroke();g.beginPath();g.arc(0,6,4,0,Math.PI);g.stroke()},
 mago(g,c,d,t){g.fillStyle=d;g.beginPath();g.moveTo(-16,16);g.lineTo(-10,-12);g.lineTo(10,-12);g.lineTo(16,16);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(-13,-8);g.quadraticCurveTo(0,-44,12,-10);g.fill();g.fillStyle='#1c1328';ell(g,0,-14,8,7);mEyes(g,0,-15,1.8,3.5,'#7fe7ff',1);g.fillStyle='#ffe14d';ell(g,-3,-1,2,2);ell(g,3,4,2,2);
  g.strokeStyle='#7a5434';g.lineWidth=3;g.beginPath();g.moveTo(18,18);g.lineTo(20,-24);g.stroke();g.save();g.shadowColor=c;g.shadowBlur=14;g.fillStyle=shade(c,1.5);ell(g,20,-28,5+Math.sin(t*6),5+Math.sin(t*6));g.restore()},
 escudo(g,c,d,t){const w=Math.sin(t*8)*2;g.fillStyle=d;g.fillRect(-9,8,7,12+w);g.fillRect(2,8,7,12-w);g.fillStyle=c;g.beginPath();g.roundRect(-14,-14,28,26,6);g.fill();ell(g,0,-22,11,10);g.fillStyle='#1c1328';g.fillRect(-7,-24,14,4);mEyes(g,0,-22,1.5,3.5,'#ffe14d',1);g.fillStyle=shade(c,1.25);g.beginPath();g.moveTo(8,-18);g.lineTo(30,-18);g.lineTo(30,4);g.quadraticCurveTo(19,22,8,4);g.closePath();g.fill();g.strokeStyle=d;g.lineWidth=2;g.stroke();g.fillStyle='#c8283c';g.fillRect(17,-12,4,16);g.fillRect(11,-6,16,4)},
 slime(g,c,d,t){const p=Math.sin(t*6);g.globalAlpha*=.9;g.fillStyle=c;g.beginPath();g.moveTo(-24,14);g.quadraticCurveTo(-26-p*2,-18,0,-22+p*3);g.quadraticCurveTo(26+p*2,-18,24,14);g.quadraticCurveTo(0,20,-24,14);g.fill();g.fillStyle='rgba(255,255,255,.3)';ell(g,-10,-10,6,4,-.5);g.fillStyle=d;ell(g,6,4,3,3);ell(g,-12,8,2,2);ell(g,12,-6,2.5,2.5);mEyes(g,0,-5,4,8);g.strokeStyle='#1c1328';g.lineWidth=2;g.beginPath();g.arc(0,3,5,.2,Math.PI-.2);g.stroke()},
 chaman(g,c,d,t){g.fillStyle=d;g.beginPath();g.moveTo(-14,16);g.lineTo(-10,-8);g.lineTo(10,-8);g.lineTo(14,16);g.fill();g.fillStyle=c;ell(g,0,-16,13,14);g.fillStyle='#fff1dc';g.beginPath();g.roundRect(-9,-24,18,20,6);g.fill();g.fillStyle='#c8283c';g.fillRect(-9,-12,18,3);mEyes(g,0,-17,2,4,'#ff4f4f',1);['#ff4f4f','#ffe14d','#5fe0b5','#59a7ff'].forEach((q,i)=>{g.fillStyle=q;g.save();g.translate(-9+i*6,-28);g.rotate(-.5+i*.33+Math.sin(t*4+i)*.08);ell(g,0,-8,3,9);g.restore()});
  g.strokeStyle='#7a5434';g.lineWidth=3;g.beginPath();g.moveTo(-18,18);g.lineTo(-20,-22);g.stroke();g.fillStyle='#5fe0b5';g.save();g.shadowColor='#5fe0b5';g.shadowBlur=10;ell(g,-20,-25,4,4);g.restore()},
 arana(g,c,d,t){g.strokeStyle=shade(c,1.7);g.lineWidth=3;g.lineCap='round';for(let i=0;i<4;i++)for(const s of[-1,1]){const a=Math.sin(t*20+i*1.6+(s>0?1:0))*4;g.beginPath();g.moveTo(s*6,-4+i*3);g.quadraticCurveTo(s*20,-18+i*6+a,s*28,4+i*5+a);g.stroke()}g.fillStyle=c;ell(g,0,4,14,12);g.fillStyle='#c8283c';g.beginPath();g.moveTo(0,-2);g.lineTo(4,4);g.lineTo(0,10);g.lineTo(-4,4);g.fill();g.fillStyle=c;ell(g,0,-12,9,8);g.fillStyle='#ff4f4f';[[-4,-14],[4,-14],[-2,-10],[2,-10],[-6,-10],[6,-10]].forEach(p=>ell(g,p[0],p[1],1.6,1.6));g.fillStyle='#fff';g.beginPath();g.moveTo(-3,-6);g.lineTo(-2,-1);g.lineTo(-1,-6);g.moveTo(1,-6);g.lineTo(2,-1);g.lineTo(3,-6);g.fill()},
 lava(g,c,d,t){g.save();g.shadowColor='#ff7b3a';g.shadowBlur=16;g.fillStyle='#4a2a22';g.beginPath();g.moveTo(-18,14);g.lineTo(-22,-6);g.lineTo(-10,-20);g.lineTo(8,-22);g.lineTo(22,-6);g.lineTo(18,14);g.closePath();g.fill();g.restore();g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(-14,-8);g.lineTo(-4,0);g.lineTo(-8,10);g.moveTo(10,-14);g.lineTo(4,-2);g.lineTo(12,8);g.stroke();
  for(let i=0;i<4;i++){const h=10+Math.sin(t*10+i*2)*5;g.fillStyle=i%2?'#ffe14d':c;g.beginPath();g.moveTo(-14+i*9,-18);g.quadraticCurveTo(-10+i*9,-22-h,-6+i*9,-18);g.fill()}mEyes(g,0,-8,3,6,'#ffe14d',1)},
 yeti(g,c,d,t){const w=Math.sin(t*8)*2;g.fillStyle=c;ell(g,-8,14,6,5);ell(g,8,14,6,5);ell(g,0,-4,20,20);for(let i=0;i<7;i++){g.beginPath();g.moveTo(-20+i*6,10);g.lineTo(-17+i*6,18);g.lineTo(-14+i*6,10);g.fill()}g.fillStyle='#7fb6e0';ell(g,0,-8,11,10);mEyes(g,0,-10,2.8,5,'#1c1328');g.fillStyle='#fff';g.fillRect(-5,-3,3,4);g.fillRect(2,-3,3,4);g.fillStyle=c;ell(g,-22,0+w,7,10);ell(g,22,0-w,7,10);g.fillStyle='#dfe6ee';for(const s of[-1,1]){g.beginPath();g.moveTo(s*10,-20);g.quadraticCurveTo(s*20,-30,s*16,-38);g.quadraticCurveTo(s*14,-28,s*6,-22);g.fill()}},
 hidra(g,c,d,t){g.fillStyle=d;ell(g,0,10,30,14);for(let i=-1;i<=1;i++){const x=i*18,sw=Math.sin(t*3+i*2)*6;g.strokeStyle=c;g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(x*.6,4);g.quadraticCurveTo(x+sw,-14,x+sw*.5,-32+Math.abs(i)*6);g.stroke();g.fillStyle=c;ell(g,x+sw*.5,-36+Math.abs(i)*6,10,8);g.fillStyle='#ffe14d';ell(g,x+sw*.5-4,-38+Math.abs(i)*6,2,2);ell(g,x+sw*.5+4,-38+Math.abs(i)*6,2,2);g.fillStyle='#fff';g.beginPath();g.moveTo(x+sw*.5-4,-31+Math.abs(i)*6);g.lineTo(x+sw*.5-2,-27+Math.abs(i)*6);g.lineTo(x+sw*.5,-31+Math.abs(i)*6);g.fill()}g.fillStyle=shade(c,1.3);for(let i=0;i<5;i++)ell(g,-16+i*8,2,3,2)},
 golem(g,c,d,t){const w=Math.sin(t*5)*2;g.fillStyle=d;ell(g,-10,14,8,6);ell(g,10,14,8,6);g.fillStyle=c;g.beginPath();g.moveTo(-20,8);g.lineTo(-22,-14);g.lineTo(-8,-22);g.lineTo(10,-22);g.lineTo(22,-12);g.lineTo(20,8);g.closePath();g.fill();g.fillStyle=shade(c,.8);ell(g,-26,-4+w,8,11);ell(g,26,-4-w,8,11);g.fillStyle=c;g.beginPath();g.roundRect(-10,-36,20,15,4);g.fill();g.strokeStyle='#ffe14d';g.save();g.shadowColor='#ffe14d';g.shadowBlur=10;g.lineWidth=2;g.beginPath();g.moveTo(-6,-14);g.lineTo(0,-6);g.lineTo(-2,4);g.moveTo(8,-16);g.lineTo(4,-8);g.stroke();g.restore();mEyes(g,0,-29,2.4,4.5,'#ffe14d',1);g.fillStyle='#5f8a4a';ell(g,-8,-21,5,2);ell(g,12,-20,4,2)},
 lic(g,c,d,t){const w=Math.sin(t*10)*2;g.fillStyle='#1c1328';g.fillRect(-9,8,7,13+w);g.fillRect(2,8,7,13-w);g.fillStyle='#2a2440';g.beginPath();g.roundRect(-15,-14,30,26,6);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(-5,-14);g.lineTo(0,-2);g.lineTo(5,-14);g.fill();g.fillStyle='#c8283c';g.beginPath();g.moveTo(-2,-12);g.lineTo(2,-12);g.lineTo(3,4);g.lineTo(0,7);g.lineTo(-3,4);g.fill();g.fillStyle='#f1b98a';ell(g,0,-24,11,11);g.fillStyle='#1c1328';g.beginPath();g.roundRect(-10,-28,20,6,3);g.fill();g.fillStyle='#3a2b20';ell(g,0,-33,11,5);g.fillStyle='#7a5434';g.beginPath();g.roundRect(14,0+w,14,11,2);g.fill();g.fillStyle=c;g.fillRect(19,-2+w,4,3);g.strokeStyle='#1c1328';g.lineWidth=1.5;g.beginPath();g.moveTo(-4,-18);g.quadraticCurveTo(0,-15,4,-18);g.stroke()},
 liche(g,c,d,t){g.fillStyle=d;g.beginPath();g.moveTo(-18,18);g.lineTo(-12,-14);g.lineTo(12,-14);g.lineTo(18,18);g.fill();g.fillStyle=shade(c,1.3);g.fillRect(-2,-14,4,30);g.fillStyle='#e8e4da';ell(g,0,-24,11,10);g.fillStyle='#1c1328';ell(g,-4,-25,3.2,3.6);ell(g,4,-25,3.2,3.6);mEyes(g,0,-25,1.5,4,'#7fe7ff',1);g.fillStyle='#ffc94d';g.beginPath();g.moveTo(-10,-31);g.lineTo(-10,-40);g.lineTo(-5,-35);g.lineTo(0,-42);g.lineTo(5,-35);g.lineTo(10,-40);g.lineTo(10,-31);g.fill();
  g.strokeStyle='#4a3a2a';g.lineWidth=3;g.beginPath();g.moveTo(-20,18);g.lineTo(-22,-30);g.stroke();g.save();g.shadowColor='#b37bff';g.shadowBlur=16;g.fillStyle='#b37bff';ell(g,-22,-34,6+Math.sin(t*5)*1.5,6+Math.sin(t*5)*1.5);g.restore()},
 magmor(g,c,d,t){MONX.lava(g,c,d,t);g.fillStyle='#2a1612';for(const s of[-1,1]){g.beginPath();g.moveTo(s*10,-20);g.quadraticCurveTo(s*26,-30,s*22,-46);g.quadraticCurveTo(s*18,-32,s*4,-22);g.fill()}},
 yetirey(g,c,d,t){MONX.yeti(g,c,d,t);g.save();g.shadowColor='#7fe7ff';g.shadowBlur=12;g.fillStyle='#bfefff';[-10,-5,0,5,10].forEach((x,i)=>{g.beginPath();g.moveTo(x-3,-22);g.lineTo(x,-34-(i%2?0:6));g.lineTo(x+3,-22);g.fill()});g.restore()},
 devorador(g,c,d,t){for(let i=0;i<6;i++){const a=i/6*Math.PI*2+t*.6;g.strokeStyle=shade(c,1.5);g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(Math.cos(a)*16,Math.sin(a)*12);g.quadraticCurveTo(Math.cos(a)*30+Math.sin(t*3+i)*6,Math.sin(a)*24,Math.cos(a+.4)*38,Math.sin(a+.4)*30);g.stroke()}g.fillStyle=c;ell(g,0,-4,24,22);g.fillStyle='#ff4f6d';ell(g,0,4,14,8+Math.sin(t*4)*3);g.fillStyle='#fff';for(let i=0;i<6;i++){g.beginPath();g.moveTo(-12+i*5,-3);g.lineTo(-10+i*5,3);g.lineTo(-8+i*5,-3);g.fill()}
  [[-12,-16,3],[0,-20,4],[12,-16,3],[-18,-6,2],[18,-6,2]].forEach(e=>mEyes(g,e[0],e[1],e[2],0,'#ffe14d',1))}};
MONX.minislime=MONX.slime;MONX.reina=(g,c,d,t)=>{MONX.rata(g,c,d,t);g.fillStyle='#ffc94d';g.beginPath();g.moveTo(8,-18);g.lineTo(9,-28);g.lineTo(13,-22);g.lineTo(17,-30);g.lineTo(19,-21);g.lineTo(23,-26);g.lineTo(22,-16);g.fill();g.fillStyle='#8a1f2c';g.beginPath();g.moveTo(-14,-6);g.quadraticCurveTo(-26,6,-22,16);g.lineTo(-6,10);g.fill()};
function monDraw(g,e,E,t,bob){const f=MONX[e.k];if(!f)return false;const k=e.r/22,face=(DG&&DG.p&&DG.p.x<e.x)?-1:1,c=e.hit>0?'#ffffff':E.col,d=e.hit>0?'#e8e8e8':shade(E.col,.6);
 g.save();g.translate(e.x,e.y+bob);const sq=e.hit>0?Math.min(1,e.hit/.12):0;g.scale(k*face*(1+.14*sq),k*(1-.12*sq));if(e.k==='fantasma')g.globalAlpha=.8;f(g,c,d,e.t||0);g.restore();return true}
/* ======================= VECINOS AFK (personajes que se quedan en la ciudad cuando su dueño no está) ======================= */
const AFKA={canta:['🎤','Cantando en la plaza'],baila:['💃','Bailando en la fiesta'],camina:['🚶','Paseando'],saluda:['👋','Saludando a todos'],protesta:['📢','En una protesta'],pesca:['🎣','Pescando en la fuente'],duerme:['🌳','Dormido bajo un árbol'],casa:['🏠','Descansando en su casa'],trabaja:['💼','Trabajando']};
const AFKR=['canta','baila','camina','saluda','protesta','pesca','duerme'];// los que se eligen al azar
const PROT=['¡Más tacos en la ciudad!','¡Queremos piscina!','¡Abajo los lunes!','¡Recreo de 3 horas!','¡Wifi gratis ya!','¡Más perritos en el parque!','¡Pizza los martes!','¡Que llueva helado!'];
const AFKMAX=30,AFKDAYS=3;
let AFK=[],afkAt=0,afkBusy=0,afkGreetChecked=0;
const tms=u=>!u?0:u.toMillis?u.toMillis():u.seconds?u.seconds*1000:0;
function hsh(s){let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h}
function afkParse(v,id){const raw=String(v.afk||'');let [a,m]=raw.split('|');if(!AFKA[a])a=AFKR[hsh(id)%AFKR.length];if(a==='trabaja'&&!v.job)a='camina';return{a,m:cleanMsg(m||'').slice(0,60)}}
function afkHours(ms){const h=Math.floor((Date.now()-ms)/3600000);return h<1?'hace un rato':h<24?'hace '+h+' h':'hace '+Math.floor(h/24)+(h<48?' día':' días')}
// dónde se pone cada vecino según su actividad
function afkSpot(o,i,cnt){const r=hsh(o.id),ang=(r%360)*Math.PI/180;
 if(o.a==='canta'){const a=ang;return[CX+Math.cos(a)*150,CY+Math.sin(a)*120+20]}
 if(o.a==='baila'){const k=cnt.baila++;return[CX+260+(k%4)*46-70,CY+230+Math.floor(k/4)*40]}
 if(o.a==='pesca'){return[CX+Math.cos(ang)*98,CY+Math.sin(ang)*80+12]}
 if(o.a==='protesta'){const b=BLD.find(x=>x.k==='vote')||BLD[0],k=cnt.prot++;return b?[b.door[0]-90+(k%5)*46,b.door[1]+150+Math.floor(k/5)*44]:[CX-260,CY+260]}
 if(o.a==='duerme'&&TREES.length){const t=TREES[r%TREES.length];return[t.x+26,t.y+18]}
 if(o.a==='saluda'){const P4=[[CX-200,CY],[CX+200,CY],[CX,CY-200],[CX,CY+200]],p=P4[r%4];return[p[0]+((r>>3)%60)-30,p[1]+((r>>5)%40)-20]}
 return freeNear(CX+((r%900)-450),CY+((r>>4)%700)-350,250)}
// que nadie quede encima de un edificio ni tapando una puerta
function afkFix(p,soft){const bad=q=>!soft&&hit(q[0]-10,q[1]-10,20,20,6)||BLD.some(b=>b.door&&Math.hypot(q[0]-b.door[0],q[1]-b.door[1])<95)||Math.hypot(q[0]-STAD.door[0],q[1]-STAD.door[1])<95;
 if(!bad(p))return p;for(let i=0;i<12;i++){const q=freeNear(p[0],p[1],90+i*25);if(!bad(q))return q}return p}
async function afkLoad(){if(afkBusy||!db)return;afkBusy=1;try{
 const q=await getDocs(query(collection(db,'players'),orderBy('updated','desc'),limit(80)));
 const onl=new Set((await onRefresh()).map(x=>x[0])),cut=Date.now()-AFKDAYS*86400000,L=[];
 q.forEach(d=>{if(d.id===uid||L.length>=AFKMAX)return;const v=d.data();if(!v||!v.name||!v.look)return;const t=tms(v.updated);if(!t)return;if(t<cut||onl.has(d.id)||Date.now()-t<120000)return;
  const p=afkParse(v,d.id);if(p.a==='casa')return;L.push({id:d.id,n:v.name,L:Object.assign({},v.look,p.a==='trabaja'?{uni:v.job}:{}),lv:(v.rpg&&v.rpg.lvl)||1,tit:v.tit||'',job:v.job||'',t,a:p.a,m:p.m,b:v.barrio,ph:Math.random()*9,say:0,sayT:3+Math.random()*12})});
 const cnt={baila:0,prot:0};L.forEach((o,i)=>{const s=afkFix(afkSpot(o,i,cnt),o.a==='duerme');o.x=o.hx=s[0];o.y=o.hy=s[1];o.tx=o.x;o.ty=o.y;o.wait=Math.random()*3;o.dir=(hsh(o.id)%2)?1:-1;o.mov=0;if(o.a==='pesca'||o.a==='canta'){o.dir=o.x<CX?1:-1}});
 AFK=L;afkAt=Date.now()}catch(e){console.warn('afk',e)}afkBusy=0}
function afkGreetText(){const h=cdmx().h;return h>=5&&h<12?'¡Buenos días a todos!':h<19?'¡Buenas tardes, vecinos!':'¡Buenas noches a todos!'}
function afkTick(dt){if(mode!=='city')return;if(Date.now()-afkAt>180000)afkLoad();
 if(!afkGreetChecked&&registered&&rdb&&uid){afkGreetChecked=1;setTimeout(afkWelcome,9000)}
 AFK.forEach(o=>{if(OTH.has(o.id)){o.gone=1;return}o.ph+=dt;
  if(o.a==='camina'||o.a==='trabaja'){if(o.wait>0){o.wait-=dt;o.mov=0}else if(step(o,o.a==='trabaja'?60:40,dt)){const p=freeNear(o.hx,o.hy,260);o.tx=p[0];o.ty=p[1];o.wait=2+Math.random()*5}if(o.tx!==o.x)o.dir=o.tx>o.x?1:-1}
  if(o.a==='protesta'){o.x=o.hx+Math.sin(o.ph*.8)*30;o.dir=Math.cos(o.ph*.8)>0?1:-1;o.mov=1}
  o.sayT-=dt;if(o.sayT<=0){o.sayT=9+Math.random()*14;if(AFK.some(b=>b!==o&&b.say>0&&Math.hypot(b.x-o.x,b.y-o.y)<170))return;o.say=4;o.txt=o.m||(o.a==='saluda'?afkGreetText():o.a==='protesta'?PROT[(hsh(o.id)+Math.floor(o.ph))%PROT.length]:o.a==='canta'?'♪ La la la ♪':o.a==='baila'?'¡Esta canción es mía!':o.a==='pesca'?'¿Pican o no pican?':o.a==='duerme'?'Zzz… cinco minutitos más…':o.a==='trabaja'?'¡A trabajar!':'¡Qué bonito día!')}
  if(o.say>0)o.say-=dt});
 if(AFK.some(o=>o.gone))AFK=AFK.filter(o=>!o.gone)}
function afkBubble(c,x,y,txt,a){c.save();c.globalAlpha=Math.min(1,a*2)*.95;c.font='600 12px Poppins,sans-serif';const words=txt.split(' '),lines=[];let ln='';words.forEach(w=>{if(c.measureText(ln+' '+w).width>150&&ln){lines.push(ln);ln=w}else ln=ln?ln+' '+w:w});lines.push(ln);const L2=lines.slice(0,3);
 const w=Math.max(...L2.map(l=>c.measureText(l).width))+16,h=L2.length*15+10,by=y-118-h;c.fillStyle='#e9e4f2';c.beginPath();c.roundRect(x-w/2,by,w,h,10);c.fill();c.beginPath();c.moveTo(x-6,by+h);c.lineTo(x,by+h+7);c.lineTo(x+6,by+h);c.fill();c.fillStyle='#3a2f4a';c.textAlign='center';L2.forEach((l,i)=>c.fillText(l,x,by+17+i*15));c.restore()}
function afkSign(c,x,y,txt,k){c.save();c.translate(x+8,y-60+Math.sin(k*4)*3);c.fillStyle='#7a5434';c.fillRect(-2,-8,4,46);c.font='800 9px Poppins,sans-serif';const tw=Math.min(110,c.measureText(txt).width+12);c.fillStyle='#fffbe8';c.fillRect(-tw/2,-38,tw,30);c.strokeStyle='#c9a46a';c.lineWidth=2;c.strokeRect(-tw/2,-38,tw,30);c.fillStyle='#c0392b';c.textAlign='center';
 const w2=txt.split(' ');let l1='',l2='';w2.forEach(w=>{if(c.measureText(l1+' '+w).width<tw-8&&!l2)l1=l1?l1+' '+w:w;else l2=l2?l2+' '+w:w});c.fillText(l1,0,l2?-26:-20);if(l2)c.fillText(l2.slice(0,22),0,-14);c.restore()}
function afkDrawOne(c,o){const k=o.ph,x=o.x,y=o.y;c.save();c.globalAlpha=.62;
 if(o.a==='baila'){c.save();c.translate(x+Math.sin(k*7)*5,y-Math.abs(Math.sin(k*7))*7);c.scale(Math.sin(k*3.5)>0?1:-1,1);drawChar(c,0,0,1,o.L,k*2,1,1,'',0);c.restore()}
 else if(o.a==='duerme'){c.save();c.translate(x,y);c.rotate(-Math.PI/2);drawChar(c,0,0,1,o.L,0,0,o.dir,'',0);c.restore()}
 else if(o.a==='canta'){c.save();c.translate(x,y-Math.abs(Math.sin(k*3))*2);drawChar(c,0,0,1,o.L,k,0,o.dir,'',0);c.restore()}
 else if(o.a==='saluda'){drawChar(c,x,y,1,o.L,k,0,o.dir,'',0);c.fillStyle=SKIN[o.L.skin]||SKIN[0];c.beginPath();c.arc(x+o.dir*20,y-56+Math.sin(k*10)*4,5,0,7);c.fill()}
 else drawChar(c,x,y,1,o.L,k+x,o.mov,o.dir,'',0);
 c.globalAlpha=.8;
 if(o.a==='canta'){c.font='16px sans-serif';c.textAlign='center';c.fillText('🎤',x+o.dir*16,y-44);c.fillText('🎵',x-20+Math.sin(k*2)*6,y-84-(k*12%18));c.fillText('🎶',x+22,y-78-((k*12+9)%18))}
 if(o.a==='baila'&&Math.sin(k*1.3)>.6){c.font='15px sans-serif';c.textAlign='center';c.fillText('✨',x+18,y-70)}
 if(o.a==='pesca'){const tx=x+o.dir*58,ty=y-8+Math.sin(k*2)*2;c.strokeStyle='#6b4a2e';c.lineWidth=3;c.beginPath();c.moveTo(x+o.dir*12,y-34);c.lineTo(x+o.dir*46,y-62);c.stroke();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1;c.beginPath();c.moveTo(x+o.dir*46,y-62);c.lineTo(tx,ty);c.stroke();c.fillStyle='#ff5d5d';c.beginPath();c.arc(tx,ty,4,0,7);c.fill()}
 if(o.a==='protesta')afkSign(c,x,y,o.m||PROT[hsh(o.id)%PROT.length],k);
 c.restore();
 // señal de AFK: nombre gris, etiqueta AFK y zzz
 c.save();c.globalAlpha=.85;nameTag(c,o.n,x,y-(o.a==='duerme'?-22:0),1,0,o.lv,'');const ty=y-(o.a==='duerme'?48:70)-26;c.font='800 10px Poppins,sans-serif';c.textAlign='center';c.fillStyle='rgba(120,120,135,.9)';rr(c,x-24,ty-10,48,15,7);c.fill();c.fillStyle='#fff';c.fillText('💤 AFK',x,ty+1);c.restore();
 if(o.say>0&&o.txt)afkBubble(c,x,y+(o.a==='duerme'?40:0),o.txt,o.say)}
function afkEnts(c,ents){if(mode!=='city')return;AFK.forEach(o=>{if(vis(o.x,o.y))ents.push([o.y,()=>afkDrawOne(c,o)])})}
function afkAct(){let n=null,bd=70;AFK.forEach(o=>{const d=Math.hypot(o.x-P.x,o.y-P.y);if(d<bd){bd=d;n=o}});return n?{id:'afk'+n.id,label:'💤 '+n.n+' (AFK)',fn:()=>openAfk(n)}:null}
function openAfk(o){const A=AFKA[o.a]||AFKA.camina;
 open('<span class="tag" style="background:#55506a">💤 AFK</span><h2 style="margin-top:8px" id="af-n"></h2><p class="soft" id="af-i"></p><canvas id="af-c" width="300" height="300" style="width:150px;height:150px;display:block;margin:0 auto;opacity:.75"></canvas><p class="soft" style="font-size:13px">No está conectado ahora: es su personaje paseando por la ciudad. Tu saludo y tus mensajes le llegan cuando vuelva.</p><div class="row"><button class="btn" id="af-s" style="flex:1">👋 Saludar</button><button class="btn alt" id="af-m" style="flex:1">💬 Dejar mensaje</button></div><div class="row"><button class="btn alt" id="af-h" style="flex:1">🏠 Ver su casa</button></div>');
 $('#af-n').textContent=o.n;$('#af-i').textContent=A[0]+' '+A[1]+' · Nv '+o.lv+' · AFK '+afkHours(o.t);
 drawChar($('#af-c').getContext('2d'),150,280,3,o.L,0,0,1,'',0);
 const key='oc-afkg-'+o.id,day=DAYN();if(+localStorage.getItem(key)===day){$('#af-s').textContent='✅ Ya lo saludaste hoy';$('#af-s').disabled=true}
 $('#af-s').onclick=async()=>{if(!rdb||!registered){toast('Guarda tu personaje para saludar');return}try{await rSet(rRef(rdb,'afkg/'+o.id+'/'+uid),{n:S.name.slice(0,20),t:rServerTime()});localStorage.setItem(key,day);o.say=4;o.txt='💤 (te saluda en sueños)';$('#af-s').textContent='✅ ¡Saludo enviado!';$('#af-s').disabled=true;snd(700,.06)}catch(e){toast('No se pudo enviar, intenta otra vez')}};
 $('#af-m').onclick=()=>openChat('p',o.id,o.n);$('#af-h').onclick=()=>openHouse(o.id,o.n)}
// al volver: cuántos te saludaron mientras no estabas
async function afkWelcome(){try{const r=rRef(rdb,'afkg/'+uid),s=await rGet(r),v=s.val();if(!v)return;const L=Object.values(v).filter(x=>x&&x.n);if(!L.length)return;
 const names=L.slice(0,3).map(x=>x.n).join(', ');toast('👋 Mientras no estabas, '+L.length+(L.length===1?' persona te saludó':' personas te saludaron')+': '+names+(L.length>3?' y más':''));rRemove(r).catch(()=>{})}catch(e){}}
// elegir qué hace tu personaje cuando no estás
function openAfkSet(){const [a0,m0]=String(S.afk||'').split('|');
 open('<span class="tag">💤 MODO AFK</span><h2 style="margin-top:8px">¿Qué hace tu personaje cuando no juegas?</h2><p class="soft">Cuando cierres el juego, tu personaje se queda en la ciudad (hasta 3 días) haciendo esto. Los demás lo ven medio transparente y con la etiqueta 💤 AFK.</p><div class="items" id="afs">'
  +[['',' 🎲','Sorpresa']].concat(Object.entries(AFKA).map(([k,v])=>[k,v[0],v[1]])).map(x=>'<button class="item" data-a="'+x[0]+'" style="border:'+(((a0||'')===x[0])?'2px solid #ffc94d':'0')+';color:var(--ink);cursor:pointer;font:700 13px Poppins;min-height:86px"><div style="font-size:30px">'+x[1]+'</div>'+x[2]+'</button>').join('')
  +'</div><div class="lbl">Tu frase (opcional)</div><input id="afm" maxlength="60" placeholder="Ej: ¡Vuelvo en la noche, vecinos!" style="width:100%"><p class="soft" style="font-size:12px">🏠 "En su casa": te ven en tu casa cuando alguien la visita. 💼 "Trabajando" necesita que tengas vocación.</p><button class="btn" id="afok" style="width:100%">Guardar</button>');
 let sel=a0||'';$('#afm').value=m0||'';
 $('#afs').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sel=b.dataset.a;$('#afs').querySelectorAll('[data-a]').forEach(x=>x.style.border=x===b?'2px solid #ffc94d':'0')};
 $('#afok').onclick=()=>{if(sel==='trabaja'&&!S.job){toast('Primero elige una vocación para poder trabajar en AFK');return}const m=cleanMsg($('#afm').value).slice(0,60).replace(/\|/g,'/');S.afk=(sel||'')+'|'+m;if(S.afk==='|')S.afk='';scheduleSave();toast('💤 Listo: así te verán cuando no estés');close()}}
// dueño AFK dentro de su casa (si eligió "En su casa")
let HOUSEAFK=null;
async function houseAfkLoad(ownerId){HOUSEAFK=null;if(ownerId===uid)return;try{const d=await getDoc(doc(db,'players',ownerId));const v=d.data();if(!v||!v.look)return;const t=tms(v.updated);if(!t)return;if(Date.now()-t>AFKDAYS*86400000||Date.now()-t<120000)return;
 const onl=new Set((await onRefresh()).map(x=>x[0]));if(onl.has(ownerId)||houseOwner!==ownerId)return;const p=afkParse(v,ownerId);if(p.a!=='casa')return;
 const it=(house&&house.items||[]).find(i=>/sofa|sillon|cama/.test(i.k));HOUSEAFK={n:v.name,L:v.look,t,m:p.m,x:it?(it.x+(FURN[it.k]?FURN[it.k][2]:2)/2)*CELL:RC*CELL/2,y:it?(it.y+(FURN[it.k]?FURN[it.k][3]:1))*CELL-6:RR*CELL*.45}}catch(e){}}
function houseAfkDraw(g,t){const o=HOUSEAFK;if(!o||!roomOn&&houseOwner===uid)return;g.save();g.globalAlpha=.65;drawChar(g,o.x,o.y,1.7,o.L,0,0,1,'',0);g.restore();
 g.save();g.font='800 18px Poppins,sans-serif';g.textAlign='center';g.fillStyle='rgba(85,80,106,.92)';rr(g,o.x-46,o.y-152,92,26,12);g.fill();g.fillStyle='#fff';g.fillText('💤 AFK',o.x,o.y-133);g.font='800 22px Poppins,sans-serif';g.fillStyle='#cfe7ff';g.fillText('z z z',o.x+52,o.y-120-((t*14)%14));
 if(o.m){g.font='600 16px Poppins,sans-serif';const w=Math.min(300,g.measureText(o.m).width+20);g.fillStyle='rgba(233,228,242,.95)';rr(g,o.x-w/2,o.y-196,w,30,12);g.fill();g.fillStyle='#3a2f4a';g.fillText(o.m.slice(0,40),o.x,o.y-175)}g.restore()}
/* ================= CUENTA (guardar personaje / iniciar sesión) ================= */
const inApp=/FBAN|FBAV|Instagram|TikTok|musical_ly|Bytedance|Line\//i.test(navigator.userAgent);
const AUTHMSG={'auth/credential-already-in-use':'Esa cuenta de Google ya tiene otro personaje. Usa "Iniciar sesión" para entrar con ella.','auth/email-already-in-use':'Ese correo ya tiene otro personaje. Usa "Iniciar sesión" para entrar con él.','auth/invalid-email':'El correo no es válido.','auth/weak-password':'La contraseña debe tener al menos 6 caracteres.','auth/wrong-password':'Contraseña incorrecta.','auth/invalid-credential':'Correo o contraseña incorrectos.','auth/user-not-found':'No hay ninguna cuenta con ese correo.','auth/popup-blocked':'Tu navegador bloqueó la ventana. Ábrelo en Chrome o Safari.','auth/popup-closed-by-user':'Cerraste la ventana antes de terminar.','auth/too-many-requests':'Demasiados intentos. Espera un rato.','auth/operation-not-allowed':'Esta opción todavía no está activada.','auth/network-request-failed':'Sin conexión. Revisa tu internet.'};
const amsg=e=>AUTHMSG[e&&e.code]||'No se pudo. Intenta de nuevo.';
const isSaved=()=>auth.currentUser&&!auth.currentUser.isAnonymous;
// cuenta obligatoria: sin correo o Google no se puede jugar (así nadie pierde su personaje ni se duplica)
// antes se pedía apenas creabas el personaje y muchos se iban: ahora se pide después de ganar la primera mazmorra, al llegar a nivel 3 o tras 10 minutos jugando
const mustDue=()=>!!((PG().x2||{}).fw)||rp().lvl>=3||Date.now()-(mustSave.t0||Date.now())>10*60000;
function mustSave(force){if(isSaved()||!registered){MUST.on=0;return}if(!mustSave.t0)mustSave.t0=Date.now();if(!force&&!mustDue()){MUST.on=0;clearTimeout(mustSave.tm);mustSave.tm=setTimeout(()=>mustSave(),60000);return}MUST.on=1;const won=!!((PG().x2||{}).fw);
 open('<span class="tag">🔒 PASO OBLIGATORIO</span><h2 style="margin-top:8px">'+(won?'¡Ya vas muy bien! Guarda tu cuenta':'Guarda tu cuenta para seguir jugando')+'</h2><p class="soft">'+(won?'Ya ganaste monedas y experiencia. Guarda tu cuenta para no perderlas nunca':'Así nunca pierdes tus monedas, tu nivel ni tu casa')+' y para entrar desde cualquier celular o computadora. Solo toma un momento.</p>'+accountBox()+'<div class="lbl">¿Ya tenías otra cuenta?</div><button class="opt" id="ms-li" style="width:100%">Entrar con mi cuenta</button>');
 SH.querySelector('.x').style.display='none';bindAccount();$('#ms-li').onclick=()=>{MUST.on=0;openLogin();SH.querySelector('.x').onclick=()=>{close(true);setTimeout(mustSave,50)}}}
function afterSaved(msg){toast(msg);coin();if(MUST.on){MUST.on=0;close(true);setTimeout(()=>toast('🎉 ¡Cuenta guardada! Ya puedes jugar'),900)}else openMe()}
function accountBox(){const u=auth.currentUser;
 if(isSaved()){const em=u.email||'tu cuenta';return '<div class="lbl">Cuenta</div><p class="soft">✅ Tu personaje está guardado en <b id="acc-em"></b>. Puedes entrar desde cualquier celular con "Ya tengo cuenta".</p><button class="btn alt" id="acc-out" style="width:100%">Cerrar sesión en este celular</button>'}
 return '<div class="lbl">⚠️ Tu personaje no está guardado</div><p class="soft">Si borras el navegador o cambias de celular, lo pierdes. Guárdalo para entrar desde cualquier lado.</p>'+(inApp?'<p class="err">Estás dentro de TikTok o Instagram: para usar Google abre el juego en Chrome o Safari (menú ··· → Abrir en navegador).</p>':'')
  +'<button class="btn" id="acc-g" style="width:100%">Guardar con Google</button><div class="lbl">o con correo</div><input id="acc-e" type="email" autocomplete="email" placeholder="Correo"><input id="acc-p" type="password" autocomplete="new-password" placeholder="Contraseña (6+ caracteres)" style="margin-top:8px"><p class="err" id="acc-err"></p><button class="btn alt" id="acc-go" style="width:100%">Guardar con correo</button>'}
function bindAccount(){const err=t=>{const e=$('#acc-err');if(e)e.textContent=t;else toast(t)};
 if(isSaved()){$('#acc-em').textContent=auth.currentUser.email||'tu cuenta';$('#acc-out').onclick=async()=>{await signOut(auth);location.reload()};return}
 $('#acc-g').onclick=async()=>{try{await linkWithPopup(auth.currentUser,new GoogleAuthProvider());afterSaved('✅ Personaje guardado con Google')}catch(e){err(amsg(e))}};
 $('#acc-go').onclick=async()=>{const em=$('#acc-e').value.trim(),pw=$('#acc-p').value;if(!em||pw.length<6){err('Escribe tu correo y una contraseña de 6+ caracteres.');return}
  try{await linkWithCredential(auth.currentUser,EmailAuthProvider.credential(em,pw));afterSaved('✅ Personaje guardado')}catch(e){err(amsg(e))}}}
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
 try{const d=await getDoc(doc(db,'players',uid));if(d.exists()){const v=d.data();registered=true;pgLoad(v.pg);sorryCreated=v.created&&v.created.seconds?v.created.seconds*1000:0;Object.assign(S,{pvp:v.pvp||null,name:v.name,look:v.look,barrio:v.barrio,coins:v.coins,owned:v.owned,pts:v.pts,best:v.best,stats:v.stats||{pot:0,pun:0,ref:0},energy:v.energy??5,eday:v.eday||'',furn:v.furn||[],pet:v.pet||null,fam:v.fam||'',rpg:v.rpg||null,loot:v.loot||{},cday:v.cday||0,cearn:v.cearn||0,cov:v.cov||0,paidSeen:v.paidSeen||0,prem:v.prem||[],st:v.st||{},tit:v.tit||'',veh:v.veh||[],vh:v.vh||'',rd:v.rd||{},pxp:v.pxp||0,pcl:v.pcl||[],cp:v.cp||[],cpo:v.cpo||'',cpo0:v.cpo||'',afk:v.afk||'',tr:v.tr||'',tr0:v.tr||'',job:v.job||'',jx:v.jx||{},pacc:v.pacc||[],bichos:v.bichos||[],buddy:v.buddy||'',nets:v.nets||0,dex:v.dex||[],plot:v.plot||''});svSet(v);if(tms(v.updated))lastWrite=Math.min(Date.now(),tms(v.updated));pendRestore(v);if(S.look.sex===undefined)S.look.sex=0;prevPts=S.pts;watchPaid();setTimeout(()=>{try{premSync()}catch(e){}},3000);if(isSaved())checkPayments();if(/[?&]pago=ok/.test(location.search)){setTimeout(()=>toast('⏳ Revisando tu pago… tus monedas llegan en unos segundos'),1200);history.replaceState(null,'',location.pathname)}else if(/[?&]pago=cancelado/.test(location.search)){setTimeout(()=>toast('Pago cancelado. No se cobró nada'),1200);history.replaceState(null,'',location.pathname)}
   $('#b-cont').style.display='block';$('#b-cont').textContent='Seguir como '+v.name;$('#b-start').style.display='none'}}catch(e){console.warn(e)}
 $('#load').hidden=true;loadNeighbors()});

/* ======================= v26: SHOOTER, TERROR, APAGÓN Y TUTORIAL ======================= */
// ---------- 1) pistolas con apuntado manual (arrastra el botón ATACAR) ----------
Object.assign(WEAP,{
 ppintura:['Pistola de pintura',1800,10,.22,430,'#ff4fd8','r','pint'],
 plaser:['Pistola láser',3000,15,.26,560,'#ff3b5c','r','laser'],
 escopeta:['Escopeta de energía',5200,11,.80,320,'#ffc94d','r','esc'],
 blaster:['Blaster rápido',7800,9,.11,470,'#59a7ff','r','blast'],
 plasma:['Rifle de plasma',12500,78,1.15,900,'#7fe7ff','r','plasma']});
Object.assign(WDESC,{pint:'pinta el piso de colores',laser:'láser rápido y preciso',esc:'5 balas en abanico',blast:'dispara rapidísimo',plasma:'atraviesa a 5 enemigos'});
const GUNS={ppintura:1,plaser:1,escopeta:1,blaster:1,plasma:1};
const GUNK={pint:1,laser:1,esc:1,blast:1,plasma:1};
const GUNSP={pint:700,laser:1300,esc:760,blast:900,plasma:1500};
function drawGunShape(g,k){const w=WEAP[k],c=w[5],len={ppintura:10,plaser:14,escopeta:16,blaster:12,plasma:24}[k]||12;
 g.fillStyle='#2a2238';g.beginPath();g.roundRect(-4,4,8,14,3);g.fill();// mango
 g.fillStyle='#3a3150';g.beginPath();g.roundRect(-12,-7,30,13,5);g.fill();// cuerpo
 g.fillStyle=c;g.fillRect(-10,-3,24,3);// franja de color
 if(k==='escopeta'){g.fillStyle='#4a405e';g.fillRect(16,-7,len,5);g.fillRect(16,0,len,5)}else{g.fillStyle='#4a405e';g.fillRect(16,-4,len,7)}
 if(k==='ppintura'){g.fillStyle=c;g.beginPath();g.arc(2,-12,7,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(0,-14,2.5,0,7);g.fill()}
 if(k==='plasma'){g.strokeStyle=c;g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.arc(22+i*6,0,5,0,7);g.stroke()}}
 if(k==='blaster'){g.fillStyle=c;g.fillRect(-2,-12,10,5)}
 g.save();g.globalCompositeOperation='lighter';g.fillStyle=c;g.globalAlpha=.55+.25*Math.sin(Date.now()/150);g.beginPath();g.arc(16+len,k==='escopeta'?-1:-.5,4,0,7);g.fill();g.restore()}
function drawGun(g,k){g.rotate(.7);g.scale(1.25,1.25);g.translate(-4,0);drawGunShape(g,k)}
function drawGunHeld(g,k,a){g.save();g.rotate(a);if(Math.cos(a)<0)g.scale(1,-1);g.scale(.9,.9);drawGunShape(g,k);g.restore()}
function gunShotDraw(g,s){const c=s.col;g.save();g.globalCompositeOperation='lighter';
 if(s.k==='laser'||s.k==='plasma'){const L=s.k==='plasma'?46:30,T=s.k==='plasma'?7:4;g.globalAlpha=.35;g.fillStyle=c;g.fillRect(-L,-T*1.6,L+6,T*3.2);g.globalAlpha=1;g.fillRect(-L,-T/2,L+4,T);g.fillStyle='#fff';g.fillRect(-L*.6,-T/4,L*.6+2,T/2)}
 else if(s.k==='pint'){g.globalAlpha=.4;g.fillStyle=c;g.beginPath();g.arc(0,0,13,0,7);g.fill();g.globalAlpha=1;g.beginPath();g.ellipse(0,0,9,7,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(2,-2,2.5,0,7);g.fill()}
 else{g.globalAlpha=.35;g.fillStyle=c;g.beginPath();g.ellipse(-4,0,16,8,0,0,7);g.fill();g.globalAlpha=1;g.beginPath();g.ellipse(0,0,8,4,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(2,0,2,0,7);g.fill()}
 g.restore()}
function gunFx(w){const d=DG,p=d.p;if(!GUNK[w[7]])return;const a=p.face,mx=p.x+Math.cos(a)*40,my=p.y-14+Math.sin(a)*40;
 for(let i=0;i<4;i++){const b=a+(Math.random()-.5)*.8;d.fx.push({x:mx,y:my,vx:Math.cos(b)*260,vy:Math.sin(b)*260,t:.3,col:w[5]})}
 if(w[7]==='plasma'||w[7]==='esc')d.shake=Math.max(d.shake,5)}
function gunSnd(k){if(k==='laser')snd(1400,.07,'sawtooth',.035);else if(k==='blast')snd(980,.04,'square',.025);else if(k==='esc'){snd(110,.16,'square',.07);snd(70,.2,'sawtooth',.05)}else if(k==='plasma'){snd(220,.3,'sawtooth',.06);snd(660,.25,'sine',.05)}else if(k==='pint')snd(520,.05,'triangle',.05)}
function splatLayer(){const d=DG;if(!d)return null;if(!d.splatC){const c=document.createElement('canvas');c.width=Math.ceil(d.AW||1400);c.height=Math.ceil(d.AH||900);d.splatC=c;d.splatG=c.getContext('2d');d.splatG.globalAlpha=.75}return d.splatG}
function splatAdd(x,y,col){const g=splatLayer();if(!g)return;g.fillStyle=col;g.beginPath();g.arc(x,y,12,0,7);for(let i=0;i<7;i++){const ax=x+(Math.random()-.5)*30,ay=y+(Math.random()-.5)*30,r=4+Math.random()*9;g.moveTo(ax+r,ay);g.arc(ax,ay,r,0,7)}g.fill()}
function splatDraw(g){const d=DG;if(!d)return;if(d.gt)gatherBg(g);dgTrails(g);if(d.splatC)g.drawImage(d.splatC,0,0)}
// apuntado: si arrastras el botón ATACAR, apuntas tú; si solo lo dejas presionado, apunta solo
function aimSetup(atk){let st=null;
 atk.addEventListener('pointerdown',e=>{e.preventDefault();if(!DG)return;DG.atk=true;st={id:e.pointerId,x:e.clientX,y:e.clientY};try{atk.setPointerCapture(e.pointerId)}catch(_){}});
 atk.addEventListener('pointermove',e=>{if(!st||st.id!==e.pointerId||!DG)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(Math.hypot(dx,dy)>16)DG.aim=Math.atan2(dy,dx)});
 const up=e=>{if(st&&e.pointerId!==st.id)return;st=null;if(DG){DG.atk=false;DG.aim=null}};['pointerup','pointercancel','lostpointercapture'].forEach(ev=>atk.addEventListener(ev,up))}
function aimDraw(g){const d=DG,p=d.p;if(d.aim==null)return;g.save();g.strokeStyle='rgba(255,90,120,.55)';g.lineWidth=2.5;g.setLineDash([10,10]);g.lineDashOffset=-d.t*60;g.beginPath();g.moveTo(p.x+Math.cos(d.aim)*30,p.y-14+Math.sin(d.aim)*30);g.lineTo(p.x+Math.cos(d.aim)*420,p.y-14+Math.sin(d.aim)*420);g.stroke();g.setLineDash([]);
 g.fillStyle='rgba(255,90,120,.8)';g.beginPath();g.arc(p.x+Math.cos(d.aim)*420,p.y-14+Math.sin(d.aim)*420,6,0,7);g.fill();g.restore()}

// ---------- monstruos nuevos (sin sangre, estilo caricatura) ----------
Object.assign(EN,{
 maniqui:{n:'Maniquí',hp:80,dmg:16,spd:250,r:22,col:'#e8d9c4',xp:22,still:1,drop:[['cabeza',.6]]},
 enfermera:{n:'Enfermera sombra',hp:60,dmg:12,spd:100,r:21,col:'#cfe3de',xp:18,behind:1,drop:[['jeringa',.7]]},
 sombra:{n:'Sombra',hp:45,dmg:10,spd:150,r:20,col:'#1a1626',xp:16,erratic:1,drop:[['ecto',.4]]},
 acechador:{n:'El Acechador',hp:3000,dmg:28,spd:140,r:50,col:'#2a2030',xp:850,boss:1,stalk:1,drop:[['llave',1],['gema',1]]},
 infectado:{n:'Infectado',hp:40,dmg:9,spd:72,r:21,col:'#7fd36a',xp:9,drop:[['viral',.5]]},
 corredor:{n:'Corredor',hp:26,dmg:8,spd:205,r:18,col:'#a6e35a',xp:10,drop:[['viral',.4]]},
 escupidor:{n:'Escupidor',hp:55,dmg:10,spd:60,r:22,col:'#5fbf8a',xp:14,ranged:1,drop:[['viral',.6]]},
 gordo:{n:'Gordo explosivo',hp:120,dmg:26,spd:50,r:32,col:'#6aa85a',xp:24,boom:1,drop:[['viral',.8]]},
 coloso:{n:'Coloso infectado',hp:2200,dmg:28,spd:95,r:52,col:'#4f9a46',xp:600,boss:1,summon:'infectado',drop:[['suero',1],['gema',1]]}});
Object.assign(LOOT,{jeringa:['Jeringa rota',10],cabeza:['Cabeza de maniquí',18],llave:['Llave del Acechador',380],viral:['Muestra viral',8],suero:['Suero del Coloso',420]});
Object.assign(MONX,{
 maniqui(g,c,d,t){g.fillStyle='#6b5a48';g.fillRect(-2,8,4,16);ell(g,0,24,10,3);g.fillStyle=c;g.beginPath();g.moveTo(-11,-12);g.lineTo(11,-12);g.lineTo(8,10);g.lineTo(-8,10);g.closePath();g.fill();g.fillStyle=d;ell(g,-12,-9,3,3);ell(g,12,-9,3,3);g.strokeStyle=c;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-12,-9);g.lineTo(-16,6);g.moveTo(12,-9);g.lineTo(16,6);g.stroke();g.fillRect(-2,-16,4,5);g.fillStyle=c;ell(g,0,-24,9,10);g.fillStyle='rgba(0,0,0,.55)';ell(g,-3.5,-25,1.6,1.6);ell(g,3.5,-25,1.6,1.6);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.beginPath();g.moveTo(4,-33);g.lineTo(1,-27);g.lineTo(5,-22);g.stroke()},
 enfermera(g,c,d,t){const s=Math.sin(t*3)*2;g.fillStyle='#dfeee9';g.beginPath();g.moveTo(-12,-8);g.lineTo(12,-8);g.lineTo(15,16);g.lineTo(-15,16);g.closePath();g.fill();g.fillStyle='#ff5d5d';g.fillRect(-2,-4,4,10);g.fillRect(-5,-1,10,4);g.strokeStyle=c;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-11,-6);g.lineTo(-20,6+s);g.moveTo(11,-6);g.lineTo(20,6-s);g.stroke();g.fillStyle=c;ell(g,0,-20,10,11);g.fillStyle='#fff';g.fillRect(-9,-32,18,6);g.fillStyle='#ff5d5d';g.fillRect(-1.5,-31,3,4);g.fillStyle='#1c1328';ell(g,-4,-20,3,4);ell(g,4,-20,3,4);mEyes(g,0,-20,1.2,4,'#ff4f4f',1);g.fillStyle='#1c1328';g.fillRect(-4,-12,8,2)},
 sombra(g,c,d,t){g.fillStyle=c;g.beginPath();g.moveTo(-18,12);g.quadraticCurveTo(-22,-32,0,-32);g.quadraticCurveTo(22,-32,18,12);for(let i=0;i<4;i++){const x=18-i*12;g.quadraticCurveTo(x-3,20+Math.sin(t*9+i)*4,x-6,12);g.quadraticCurveTo(x-9,6,x-12,12)}g.fill();mEyes(g,0,-14,3.2,6,'#ffffff',1)},
 acechador(g,c,d,t){const s=Math.sin(t*2)*3;g.fillStyle=c;g.beginPath();g.moveTo(-9,-10);g.lineTo(9,-10);g.lineTo(6,20);g.lineTo(-6,20);g.closePath();g.fill();g.strokeStyle=c;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-8,-8);g.quadraticCurveTo(-24,4,-22,26+s);g.moveTo(8,-8);g.quadraticCurveTo(24,4,22,26-s);g.stroke();g.lineWidth=2.5;for(const sx of[-1,1])for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(sx*22,26+(sx<0?s:-s));g.lineTo(sx*(24+i*3),33+(sx<0?s:-s));g.stroke()}
  g.fillStyle=c;ell(g,0,-24,11,14);mEyes(g,0,-27,2.6,5,'#ff2b4a',1);g.fillStyle='#fff';g.beginPath();g.moveTo(-8,-18);g.quadraticCurveTo(0,-11,8,-18);g.quadraticCurveTo(0,-14,-8,-18);g.fill()},
 infectado(g,c,d,t){const w=Math.sin(t*6)*3;g.fillStyle='#4a6a8a';g.beginPath();g.moveTo(-11,-8);g.lineTo(11,-8);g.lineTo(10,12);g.lineTo(4,9);g.lineTo(-2,13);g.lineTo(-10,10);g.closePath();g.fill();g.strokeStyle=c;g.lineWidth=4.5;g.lineCap='round';g.beginPath();g.moveTo(-9,-5);g.lineTo(18,-6+w);g.moveTo(9,-2);g.lineTo(22,0-w);g.moveTo(-5,12);g.lineTo(-7,22);g.moveTo(5,12);g.lineTo(7,22);g.stroke();g.fillStyle=c;ell(g,0,-20,11,11);mEyes(g,1,-22,2.4,4.5,'#e8ff5a',1);g.fillStyle='#1c3a1a';ell(g,2,-13,4,2.5)},
 corredor(g,c,d,t){g.rotate(.25);MONX.infectado(g,c,d,t*1.8)},
 escupidor(g,c,d,t){MONX.infectado(g,c,d,t);g.fillStyle=c;ell(g,-8,-15,5,4);ell(g,10,-15,5,4);g.fillStyle='#b8ff6a';ell(g,3,-9+((t*30)%10),2,3)},
 gordo(g,c,d,t){const p=Math.sin(t*4)*1.5;g.fillStyle=c;ell(g,0,2,22+p,20+p);g.fillStyle='rgba(200,255,120,.8)';ell(g,-10,-2,3.5,3.5);ell(g,8,6,3,3);ell(g,12,-8,2.5,2.5);g.fillStyle=d;ell(g,0,-20,9,8);mEyes(g,0,-21,2,3.6,'#e8ff5a',1);g.fillStyle='#ffc94d';ell(g,0,-31+Math.random()*2,3,3)},
 coloso(g,c,d,t){const w=Math.sin(t*3)*3;g.strokeStyle=c;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(-14,-6);g.lineTo(-24,14+w);g.moveTo(14,-6);g.lineTo(24,14-w);g.stroke();g.fillStyle='#3c5a78';g.beginPath();g.moveTo(-16,-12);g.lineTo(16,-12);g.lineTo(13,16);g.lineTo(-13,16);g.closePath();g.fill();g.fillStyle=c;ell(g,-24,16+w,6,6);ell(g,24,16-w,6,6);ell(g,0,-24,13,12);mEyes(g,0,-26,3,5.5,'#e8ff5a',1);g.fillStyle='#1c3a1a';ell(g,0,-16,6,3);g.fillStyle='rgba(200,255,120,.7)';ell(g,-8,0,3,3);ell(g,7,6,2.5,2.5)}});

// ---------- 3) Hospital abandonado y 5) Zona infectada ----------
DUNG.push({id:'hospital',n:'👻 Hospital abandonado',lvl:8,en:['maniqui','enfermera','sombra'],boss:'acechador',floor:['#2b2f33','#30353a'],wall:'#121518',light:'200,255,220',coins:[7,14],dark:.965,horror:1},
 {id:'zona',n:'🧟 Zona infectada (oleadas)',lvl:4,waves:1,en:['infectado','corredor','escupidor','gordo'],boss:'coloso',floor:['#263026','#2b352b'],wall:'#111811',light:'160,255,120',coins:[3,8],dark:.86,fog:1});
const lit=e=>{const d=DG,p=d.p;if(!d.D.dark)return Math.hypot(e.x-p.x,e.y-p.y)<400;if(d.blk>0||d.flick>0)return false;const dx=e.x-p.x,dy=e.y-p.y,dist=Math.hypot(dx,dy);if(dist<100)return true;if(dist>420)return false;let da=Math.atan2(dy,dx)-p.face;da=Math.atan2(Math.sin(da),Math.cos(da));return Math.abs(da)<.55};
function scream(big){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime;[1,1.48,2.1].forEach((m,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=i?'sawtooth':'square';o.frequency.setValueAtTime(900*m,t);o.frequency.exponentialRampToValueAtTime(260*m,t+(big?.9:.5));g.gain.setValueAtTime(big?.09:.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+(big?.95:.55));o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1)})}catch(e){}}
function thump(){snd(55,.12,'sine',.12);setTimeout(()=>snd(48,.12,'sine',.09),180)}
function scareFlash(){const d=DG;if(!d)return;d.scare=.35;d.shake=14;scream(1);try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}}
// se llama cada cuadro antes de mover a los enemigos; si devuelve true, la lógica normal no corre
function xPre(dt){const d=DG,p=d.p,D=d.D;if(d.gt)gatherTick(dt);buffTick(dt);if(d.pb)return pbUpdate(dt);
 if(d.aim!=null)p.face=d.aim;
 if(D.horror&&!d.hint0){d.hint0=1;setTimeout(()=>{if(DG===d)msg('🔦 Los maniquís solo se mueven cuando NO los alumbras')},2000)}
 if(D.dark){d.blk=Math.max(0,(d.blk||0)-dt);d.flick=Math.max(0,(d.flick||0)-dt);if(Math.random()<dt*(D.horror?.12:.05))d.flick=.08+Math.random()*.15;
  d.amb=(d.amb||4)-dt;if(d.amb<=0){d.amb=6+Math.random()*7;const r=Math.random();if(D.horror){if(r<.4)snd(80+Math.random()*40,1.2,'sine',.05);else if(r<.7){snd(1800,.4,'sine',.012);setTimeout(()=>snd(1700,.4,'sine',.01),300)}else snd(300,.25,'triangle',.03)}else snd(120,.8,'sawtooth',.02)}
  let near=1e9;d.en.forEach(e=>{near=Math.min(near,Math.hypot(e.x-p.x,e.y-p.y))});d.hb=(d.hb||0)-dt;if(near<240&&d.hb<=0){d.hb=near<120?.45:.8;thump()}}
 d.en.forEach(e=>{const E=EN[e.k];if(!E)return;const L=lit(e);
  if(E.still){if(L){e.stun=Math.max(e.stun||0,.06);e.seen=1}else if(!e.sc&&Math.hypot(e.x-p.x,e.y-p.y)<80){e.sc=1;scareFlash()}}
  if(E.behind){e.bt=(e.bt===undefined?2+Math.random()*3:e.bt)-dt;if(e.bt<=0){e.bt=4+Math.random()*3;for(let i=0;i<8;i++)d.fx.push({x:e.x,y:e.y,vx:(Math.random()-.5)*200,vy:(Math.random()-.5)*200,t:0,col:'#cfe3de'});e.x=Math.max(50,Math.min(d.AW-50,p.x-Math.cos(p.face)*130));e.y=Math.max(70,Math.min(d.AH-50,p.y-Math.sin(p.face)*130));snd(1600,.15,'sine',.03)}}
  if(E.stalk){if(!e.hint){e.hint=1;setTimeout(()=>{if(DG===d)msg('🔦 Solo le haces daño si lo alumbras')},2000)}if(e.lastHp!==undefined&&e.hp<e.lastHp&&!e.litNow){e.hp+=(e.lastHp-e.hp)*.75;if(Math.random()<.08)dmgNum(e.x,e.y-e.r-20,'¡ALÚMBRALO!','#ffe14d')}e.lastHp=e.hp;e.litNow=L;e.px=e.x;e.py=e.y;
   e.bk=(e.bk===undefined?7:e.bk)-dt;if(e.bk<=0){e.bk=9+Math.random()*4;d.blk=1.6;scream(0);msg('🔦 ¡Se apagó tu linterna!')}}});
 return false}
// se llama al final de cada cuadro de mazmorra
function xPost(dt){const d=DG,p=d.p,D=d.D;bxDgUpdate(dt);
 d.en.forEach(e=>{const E=EN[e.k];if(E&&E.stalk&&e.litNow&&e.px!==undefined){e.x=e.px+(e.x-e.px)*.3;e.y=e.py+(e.y-e.py)*.3}});
 if(d.scare>0)d.scare-=dt;
 if(D.waves&&d.doorOpen&&!d.en.length&&d.state==='play'){if(d.wt===undefined){d.wt=3.2;coin()}d.wt-=dt;msg('✅ Oleada '+(d.room+1)+' superada · la siguiente en '+Math.max(1,Math.ceil(d.wt))+'…');
  if(d.wt<=0){d.wt=undefined;d.room++;p.hp=Math.min(p.max,p.hp+p.max*.12);spawnRoom()}}}
function waveSpawn(){const d=DG,D=d.D,w=d.room+1,sc=1+w*.13,boss=w%5===0;d.wt=undefined;
 const pos=()=>{const s=Math.floor(Math.random()*3);return s===0?[60+Math.random()*(d.AW-120),70]:s===1?[50,80+Math.random()*d.AH*.55]:[d.AW-50,80+Math.random()*d.AH*.55]};
 const pool=['infectado'].concat(w>=2?['corredor']:[],w>=3?['escupidor']:[],w>=4?['gordo']:[]);
 if(boss){addEnemy('coloso',d.AW/2,200,1+(w/5-1)*.4);for(let i=0;i<Math.min(8,2+w/2);i++){const q=pos();addEnemy('infectado',q[0],q[1],sc,0)}msg('☣️ Oleada '+w+' · ¡JEFE: Coloso infectado!');setMusic('boss')}
 else{const n=Math.min(18,Math.floor(3+w*1.6));for(let i=0;i<n;i++){const q=pos();addEnemy(pick(pool),q[0],q[1],sc,1)}msg('🧟 Oleada '+w);setMusic('dungeon')}
 $('#dg-info').textContent='Oleada '+w}
// oscuridad con linterna (hospital y zona)
function darkDraw(g){const d=DG,D=d.D,p=d.p;if(!D.dark)return;if(!d.dk){d.dk=document.createElement('canvas');d.dk.width=d.AW;d.dk.height=d.AH}const k=d.dk.getContext('2d');k.globalCompositeOperation='source-over';k.clearRect(0,0,d.AW,d.AH);
 k.fillStyle=D.fog?'rgba(6,16,8,'+D.dark+')':'rgba(2,2,6,'+D.dark+')';k.fillRect(0,0,d.AW,d.AH);k.globalCompositeOperation='destination-out';
 const hole=(x,y,r,a)=>{const gr=k.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=gr;k.fillRect(x-r,y-r,r*2,r*2)};
 const on=!(d.blk>0)&&!(d.flick>0);hole(p.x,p.y-10,on?120:60,on?1:.7);
 if(on){const R=430,gr=k.createRadialGradient(p.x,p.y-10,20,p.x,p.y-10,R);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.7,'rgba(0,0,0,.85)');gr.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=gr;k.beginPath();k.moveTo(p.x,p.y-10);k.arc(p.x,p.y-10,R,p.face-.55,p.face+.55);k.closePath();k.fill()}
 try{if(buddySp()==='sombrita')d.en.forEach(e=>{if(Math.hypot(e.x-p.x,e.y-p.y)<320)hole(e.x,e.y-8,48,.8)})}catch(_){}
 if(d.net&&d.net.o&&!d.net.o.down)hole(d.net.o.x,d.net.o.y-10,150,.9);
 d.shots.forEach(s=>hole(s.x,s.y,40,.9));d.pshots.forEach(s=>hole(s.x,s.y,50,.8));d.fx.forEach(f=>{if(f.ring)hole(f.x,f.y,120,.6)});
 if(d.doorOpen)hole(d.AW/2,30,140,.9);
 g.drawImage(d.dk,0,0);
 // ojos que brillan en la oscuridad
 d.en.forEach(e=>{if(lit(e))return;const E=EN[e.k];if(!E)return;const a=.55+.35*Math.sin(d.t*3+e.id);g.save();g.globalCompositeOperation='lighter';g.fillStyle=E.stalk||E.behind?'rgba(255,50,80,'+a+')':D.fog?'rgba(220,255,90,'+a+')':'rgba(255,255,255,'+a*.8+')';const r=Math.max(2.5,e.r*.11),gp=e.r*.22,y=e.y-e.r*(E.stalk?1.15:.9);g.beginPath();g.arc(e.x-gp,y,r,0,7);g.arc(e.x+gp,y,r,0,7);g.fill();g.restore()});
 if(d.scare>0){g.fillStyle='rgba(255,255,255,'+Math.min(.85,d.scare*2.4)+')';g.fillRect(0,0,d.AW,d.AH)}}
function xDraw(g){const d=DG;splatLate(g);bxDgDraw(g);hardAura(g);if(d.pb)pbDraw(g);aimDraw(g);darkDraw(g)}
function splatLate(g){}
function xHubCards(){const el=$('#dlist');if(!el)return;el.insertAdjacentHTML('beforebegin','<div class="row"><button class="btn alt" id="d-gat" style="flex:1">⛏️ Recolectar</button><button class="btn alt" id="d-cft" style="flex:1">🔨 Taller</button></div>');$('#d-gat').onclick=openGather;$('#d-cft').onclick=()=>openCraft();
 el.insertAdjacentHTML('beforeend','<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;border:2px solid #ff4fd8;border-radius:12px;padding:8px;margin-top:6px"><div><b>🎨 Arena de pintura</b> <span class="tag" style="font-size:10px">NUEVO</span><div class="soft" style="font-size:12px">Shooter en vivo de 2 a 4 jugadores, o practica con bots · tus victorias: '+(ST().pa||0)+'</div></div><button class="btn" data-d="pb" style="min-height:44px;padding:4px 16px;background:#ff4fd8">Jugar</button></div>');
 const zr=ST().zi||0;el.querySelectorAll('[data-d]').forEach(b=>{const D=DUNG[+b.dataset.d];if(D&&D.waves){const s=b.parentElement.querySelector('.soft');if(s)s.textContent='Aguanta oleadas en equipo, jefe cada 5 · tu récord: '+zr+' oleadas'}if(D&&D.horror){const s=b.parentElement.querySelector('.soft');if(s)s.textContent='Nivel '+D.lvl+'+ · solo con linterna · Jefe: El Acechador'}if(D&&D.hard){const s=b.parentElement.querySelector('.soft');const ok=hardUnlocked();if(s)s.textContent=(ok?'':'🔒 Vence a los 8 jefes normales ('+BASE8.filter(bzHas).length+'/8) · ')+'Nivel '+D.lvl+'+ · jefe corrupto · lleva pociones'+(bzHas(D.id)?' · ✅ vencido':'');if(!ok){b.dataset.lock='1';b.textContent='🔒';b.classList.add('alt')}}if(D&&!D.hard&&BASE8.includes(D.id)&&bzHas(D.id)){const s=b.parentElement.querySelector('.soft');if(s)s.textContent+=' · ✅ jefe vencido'}});if(!hardUnlocked())el.insertAdjacentHTML('beforeend','<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;border:2px solid var(--gold);border-radius:12px;padding:8px"><div><b>🗝️ Llave del Vacío</b><div class="soft" style="font-size:12px">Entra ya a las Mazmorras II sin vencer a los 8 jefes</div></div><button class="btn" data-key="1" style="min-height:44px;padding:4px 14px;background:linear-gradient(90deg,#ff4fd8,#8a5cff)">US$2.49</button></div>')}

// ---------- 2) Arena de pintura (PvP en vivo de 2 a 4, o contra bots) ----------
const PAINT={id:'pinta',n:'Arena de pintura',lvl:1,en:[],boss:null,duel:1,floor:['#2f3a4a','#34404f'],wall:'#1a2230',light:'255,120,220',coins:[0,0]};
const PBCOL=['#ff4fd8','#5fe0b5','#ffc94d','#59a7ff'],PBDUR=90,PBBOX=[[130,250,70,70],[360,250,70,70],[245,420,70,70],[90,560,90,44],[380,560,90,44],[245,680,70,60]];
const PBSPAWN=[[80,110],[480,110],[80,780],[480,780]];
const BOTN=['Bot Pinky','Bot Menta','Bot Limón','Bot Azul'];
function openPaint(){const online=!!(rdb&&uid&&registered);
 open('<span class="tag">🎨 ARENA DE PINTURA</span><h2 style="margin-top:8px">Shooter de pintura</h2><p class="soft">Partidas de 90 segundos. Cada jugador tiene 3 vidas por ronda: si te pintan 3 veces caes y reapareces. Gana quien pinte a más rivales.</p>'
 +'<div class="rk"><div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span>🕹️</span><span class="soft">Muévete con el dedo izquierdo. <b>Arrastra el botón ATACAR</b> hacia donde quieras disparar.</span></div><div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span>🧱</span><span class="soft">Escóndete detrás de los bloques: la pintura no los atraviesa.</span></div><div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span>🏆</span><span class="soft">Ganar en vivo: +60 monedas, +30 XP y puntos para tu barrio.</span></div></div>'
 +'<button class="btn" id="pb-on" style="width:100%"'+(online?'':' disabled')+'>🔍 Buscar partida en vivo</button>'+(online?'':'<p class="soft" style="font-size:12px">Para jugar en vivo necesitas estar conectado con tu personaje guardado.</p>')
 +'<button class="btn alt" id="pb-bot" style="width:100%;margin-top:10px">🤖 Practicar contra 3 bots</button><button class="btn alt" id="pb-back" style="width:100%;margin-top:10px">Volver</button>');
 $('#pb-on').onclick=pbFind;$('#pb-bot').onclick=()=>{close();pbStart(null,{[uid||'yo']:{n:S.name,l:Object.assign({},S.look,raceL()),s:0}},Date.now()+2500,true)};$('#pb-back').onclick=openDungeons}
let PBL=null;// sala de espera
// buscar partida: entra a la sala abierta más antigua; si no hay, crea una (y sigue buscando por si alguien creó otra al mismo tiempo)
async function pbFind(){if(DG){toast('Sal de la mazmorra primero');return}pblLeave();
 pbLobbyUI('Buscando jugadores…');const id=await pbScan();if(id){if(!await pbJoin(id))pbCreate(true)}else pbCreate(true)}
async function pbScan(not){let best=null;try{const s=await rGet(rRef(rdb,'palobby'));const now=Date.now();s.forEach(ch=>{const v=ch.val();if(!v||v.go||v.h===uid||ch.key===not||(v.c||1)>=4||now-(v.t||0)>45000)return;if(!best||ch.key<best)best=ch.key})}catch(e){}
 if(best){try{const r=await rGet(rRef(rdb,'pa/'+best));const v=r.val();if(!v||v.st!=='wait'||Object.keys(v.pl||{}).length>=4)best=null}catch(e){best=null}}return best}
async function pbCreate(pub){const me={n:S.name,l:Object.assign({},S.look,raceL(),{tr:myTr()}),t:Date.now()};
 try{const r=rPush(rRef(rdb,'pa'));const id=r.key;await rSet(r,{h:uid,t:Date.now(),st:'wait',pl:{[uid]:me}});rOnDisconnect(r).remove().catch(()=>{});
  if(pub){await rSet(rRef(rdb,'palobby/'+id),{h:uid,n:S.name,c:1,t:Date.now()});rOnDisconnect(rRef(rdb,'palobby/'+id)).remove().catch(()=>{})}
  PBL={id,host:1,pub,subs:[],t0:Date.now()};pbWatch();return id}catch(e){toast('No se pudo conectar a la arena');close();return null}}
async function pbJoin(id){const me={n:S.name,l:Object.assign({},S.look,raceL(),{tr:myTr()}),t:Date.now()};
 try{const r=await rGet(rRef(rdb,'pa/'+id));const v=r.val();if(!v||v.st!=='wait'){toast('Esa sala ya empezó o se cerró');return false}if(Object.keys(v.pl||{}).length>=4){toast('Esa sala ya está llena');return false}
  await rSet(rRef(rdb,'pa/'+id+'/pl/'+uid),me);rOnDisconnect(rRef(rdb,'pa/'+id+'/pl/'+uid)).remove().catch(()=>{});
  PBL={id,host:0,subs:[],t0:Date.now()};if(!$('#pbl-l'))pbLobbyUI('Sala de la arena');pbWatch();return true}catch(e){toast('No se pudo entrar a la sala');return false}}
function pbLobbyUI(title){open('<span class="tag">🎨 ARENA DE PINTURA</span><h2 style="margin-top:8px">'+title+'</h2><div class="rk" id="pbl-l"></div><p class="soft" id="pbl-s">Conectando…</p><button class="btn" id="pbl-go" style="width:100%;display:none">¡Empezar ya!</button><button class="btn alt" id="pbl-inv" style="width:100%;margin-top:10px">👥 Invitar a un amigo conectado</button><div class="rk" id="pbl-fr"></div><button class="btn alt" id="pbl-bot" style="width:100%;margin-top:10px;display:none">🤖 Jugar contra bots mientras</button><button class="btn alt" id="pbl-x" style="width:100%;margin-top:10px">Cancelar</button>');
 $('#pbl-x').onclick=()=>{pblLeave();close()};$('#pbl-bot').onclick=()=>{pblLeave();close();pbStart(null,{[uid]:{n:S.name,l:Object.assign({},S.look,raceL()),s:0}},Date.now()+2500,true)};$('#pbl-go').onclick=pbGo;
 $('#pbl-inv').onclick=async()=>{const box=$('#pbl-fr');box.innerHTML='<p class="soft">Buscando conectados…</p>';const L=(await onRefresh()).filter(([k])=>k!==uid);
  box.innerHTML=L.length?L.slice(0,20).map(([k,v])=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><span>'+esc(v.n)+' <span class="soft" style="font-size:12px">Nv '+(v.lv||1)+'</span></span><button class="btn" data-u="'+k+'" data-n="'+esc(v.n)+'" style="min-height:38px;padding:2px 14px">Invitar</button></div>').join(''):'<p class="soft">No hay nadie más conectado ahorita.</p>';
  box.onclick=async e=>{const b=e.target.closest('[data-u]');if(!b||!PBL)return;b.disabled=true;b.textContent='Invitado ✓';try{await rSet(rRef(rdb,'inv/'+b.dataset.u+'/'+uid),{n:S.name,g:'pinta',id:PBL.id,t:Date.now()})}catch(_){toast('No se pudo invitar')}}}}
function pbWatch(){const L=PBL;if(!L)return;const id=L.id;
 L.subs.push(rOnValue(rRef(rdb,'pa/'+id),s=>{const v=s.val();if(PBL!==L||!$('#pbl-l'))return;if(!v){if(!L.host){toast('El anfitrión cerró la sala');pblLeave();close()}return}
  const pl=v.pl||{},ids=Object.keys(pl);L.pl=pl;$('#pbl-l').innerHTML=ids.map((u,i)=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span style="width:16px;height:16px;border-radius:50%;background:'+PBCOL[i%4]+';display:inline-block"></span><span>'+esc(pl[u].n||'?')+(u===v.h?' 👑':'')+(u===uid?' (tú)':'')+'</span></div>').join('');
  if(v.st==='play'&&v.start){if(!L.started){L.started=1;pblLeave(true);close();pbStart(id,pl,v.start,false,v.h)}return}
  if(L.host){if(L.pub)rUpdate(rRef(rdb,'palobby/'+id),{c:ids.length,t:Date.now()}).catch(()=>{});$('#pbl-go').style.display=ids.length>=2?'block':'none';$('#pbl-s').textContent=ids.length<2?'Esperando a otro jugador… Invita a un amigo o espera a que alguien entre.':ids.length+' jugadores listos. Empieza cuando quieras (máx. 4).';if(ids.length>=4)pbGo()}
  else $('#pbl-s').textContent='Esperando a que el anfitrión empiece…'}));
 L.tm=setInterval(async()=>{if(PBL!==L||!$('#pbl-l')){clearInterval(L.tm);return}const n=L.pl?Object.keys(L.pl).length:1,w=(Date.now()-L.t0)/1000;if(w>25)$('#pbl-bot').style.display='block';
  if(L.host){if(L.pub&&Math.floor(w)%8===0)rUpdate(rRef(rdb,'palobby/'+id),{t:Date.now()}).catch(()=>{});// sigue apareciendo en la búsqueda
   if(n>=2&&w>40)pbGo();
   // si estoy solo y hay otra sala abierta más antigua, me paso a esa (los dos buscaron al mismo tiempo)
   if(L.pub&&n<2&&!L.moving&&Math.floor(w)%3===0){const o=await pbScan(id);if(o&&o<id&&PBL===L&&!L.started&&(L.pl?Object.keys(L.pl).length:1)<2){L.moving=1;pblLeave();if(!await pbJoin(o))pbFind()}}}},1000)}
function pbGo(){const L=PBL;if(!L||!L.host||L.going)return;L.going=1;rUpdate(rRef(rdb,'pa/'+L.id),{st:'play',start:Date.now()+3500}).catch(()=>{L.going=0});if(L.pub){rUpdate(rRef(rdb,'palobby/'+L.id),{go:1}).catch(()=>{});setTimeout(()=>rRemove(rRef(rdb,'palobby/'+L.id)).catch(()=>{}),4000)}}
function pblLeave(keep){const L=PBL;if(!L)return;L.subs.forEach(f=>{try{f()}catch(e){}});clearInterval(L.tm);if(!keep){if(L.host){rRemove(rRef(rdb,'palobby/'+L.id)).catch(()=>{});rRemove(rRef(rdb,'pa/'+L.id)).catch(()=>{})}else rRemove(rRef(rdb,'pa/'+L.id+'/pl/'+uid)).catch(()=>{})}PBL=null}
// invitar desde el menú de un vecino
async function pbInvite(to,toName){if(DG){toast('Sal de la mazmorra primero');return}pblLeave();pbLobbyUI('Arena con '+esc(toName));const id=await pbCreate(false);if(!id)return;try{await rSet(rRef(rdb,'inv/'+to+'/'+uid),{n:S.name,g:'pinta',id,t:Date.now()});toast('🎨 Invitaste a '+toName)}catch(e){toast('No se pudo invitar')}}
function pbStart(id,pl,start,bots,host){startRun(PAINT);const d=DG;d.p.max=3;d.p.hp=3;const me=uid||'yo';
 const ids=Object.keys(pl);if(bots)for(let i=1;i<4;i++)ids.push('bot'+i);
 const E={};ids.forEach((u,i)=>{const sp=PBSPAWN[i%4],isBot=u.startsWith('bot');E[u]={u,n:isBot?BOTN[i]:(pl[u].n||'?'),l:Object.assign({},isBot?{skin:i%5,shirt:(i*3)%8,hair:i%5,hcol:i%4,acc:'none',sex:i%2}:pl[u].l||{},{wp:'ppintura'}),col:PBCOL[i%4],x:sp[0],y:sp[1],f:0,hp:3,max:3,alive:1,score:0,bot:isBot,inv:1.5,cd:1,tx:sp[0],ty:sp[1],sx:sp[0],sy:sp[1],rt:0,t:Date.now()}});
 const mine=E[me];d.p.x=mine.x;d.p.y=mine.y;
 d.pb={id,bots,host:host===uid,E,me,shots:[],start,ko:new Set(),subs:[],pubT:0,ended:0,dead:0};
 $('#dg-info').textContent='🎨 Preparados…';setMusic('boss');
 const sb=document.createElement('div');sb.id='pb-sb';sb.style.cssText='position:absolute;top:34px;left:10px;right:10px;display:flex;gap:6px;justify-content:center;pointer-events:none;flex-wrap:wrap';d.ov.append(sb);
 $('#dg-exit').onclick=()=>{if(d.state!=='play')return;if(!d.pb.ex){d.pb.ex=1;toast('Si sales ahora no ganas premio. Toca otra vez para salir');return}pbFinish(1)};
 if(id&&rdb){d.pb.subs.push(rOnValue(rRef(rdb,'pa/'+id+'/p'),s=>{const v=s.val()||{};Object.entries(v).forEach(([u,o])=>{const e=d.pb.E[u];if(!e||u===me||!o)return;e.raw={x:o.x,y:o.y,t:o.t,mv:o.mv};e.tx2=o.x;e.ty2=o.y;e.f=o.f||0;e.hp=o.hp;e.alive=o.a?1:0;e.mv=o.mv;e.t=Date.now();if(o.left)e.left=1})}));
  d.pb.subs.push(rOnChildAdded(rRef(rdb,'pa/'+id+'/s'),s=>{const v=s.val();if(!v||v.u===me||Date.now()-(v.t||0)>2500)return;const e=d.pb.E[v.u];d.pb.shots.push({u:v.u,x:v.x,y:v.y,vx:Math.cos(v.a)*760,vy:Math.sin(v.a)*760,left:520,col:e?e.col:'#fff'})}));
  d.pb.subs.push(rOnChildAdded(rRef(rdb,'pa/'+id+'/ko'),s=>{const v=s.val();if(!v||d.pb.ko.has(s.key))return;d.pb.ko.add(s.key);const b=d.pb.E[v.by];if(b)b.score++;const vi=d.pb.E[v.v];if(vi&&b&&v.v!==me)dmgNum(vi.x||d.AW/2,(vi.y||d.AH/2)-90,'🎨 '+b.n,b.col)}));
  rOnDisconnect(rRef(rdb,'pa/'+id+'/p/'+me)).remove().catch(()=>{})}}
function pbBlocked(x,y,r){return PBBOX.some(b=>x>b[0]-r&&x<b[0]+b[2]+r&&y>b[1]-r&&y<b[1]+b[3]+r)}
function pbPush(o){PBBOX.forEach(b=>{const r=20;if(o.x>b[0]-r&&o.x<b[0]+b[2]+r&&o.y>b[1]-r&&o.y<b[1]+b[3]+r){const l=o.x-(b[0]-r),R=b[0]+b[2]+r-o.x,t=o.y-(b[1]-r),B=b[1]+b[3]+r-o.y,m=Math.min(l,R,t,B);if(m===l)o.x=b[0]-r;else if(m===R)o.x=b[0]+b[2]+r;else if(m===t)o.y=b[1]-r;else o.y=b[1]+b[3]+r}})}
function pbFire(){const d=DG,p=d.p,pb=d.pb,me=pb.E[pb.me];if(p.cd>0||!me.alive||Date.now()<pb.start)return;p.cd=.3;p.swing=.1;
 let a=d.aim;if(a==null){let best=640,tg=null;Object.values(pb.E).forEach(e=>{if(e.u===pb.me||!e.alive||e.left)return;const q=Math.hypot(e.x-p.x,e.y-p.y);if(q<best){best=q;tg=e}});a=tg?Math.atan2(tg.y-p.y,tg.x-p.x):p.face}
 p.face=a;const sx=p.x+Math.cos(a)*24,sy=p.y-14+Math.sin(a)*24;pb.shots.push({u:pb.me,x:sx,y:sy,vx:Math.cos(a)*760,vy:Math.sin(a)*760,left:520,col:me.col});gunSnd('pint');
 for(let i=0;i<3;i++)d.fx.push({x:sx,y:sy,vx:Math.cos(a+(Math.random()-.5))*200,vy:Math.sin(a+(Math.random()-.5))*200,t:.3,col:me.col});
 if(pb.id&&rdb){const r=rPush(rRef(rdb,'pa/'+pb.id+'/s'));rSet(r,{u:pb.me,x:Math.round(sx),y:Math.round(sy),a:+a.toFixed(3),t:Date.now()}).catch(()=>{});setTimeout(()=>rRemove(r).catch(()=>{}),1500)}}
function pbHit(e,by){const d=DG,pb=d.pb;e.hp--;e.inv=.35;splatAdd(e.x,e.y+10,pb.E[by]?pb.E[by].col:'#fff');
 if(e.u===pb.me){d.p.hp=e.hp;d.shake=10;snd(160,.15,'sawtooth',.07)}else snd(700,.06,'square',.04);
 if(e.hp<=0){e.alive=0;e.rt=2.5;const b=pb.E[by];
  if(pb.id){if(e.u===pb.me&&rdb){Promise.resolve(rPush(rRef(rdb,'pa/'+pb.id+'/ko'),{v:pb.me,by,t:Date.now()})).catch(()=>{})}}
  else{if(b)b.score++}
  for(let i=0;i<18;i++)d.fx.push({x:e.x,y:e.y-10,vx:(Math.random()-.5)*500,vy:(Math.random()-.5)*500,t:0,col:b?b.col:'#fff'});
  if(e.u===pb.me){msg('🎨 ¡Te pintó '+(b?b.n:'alguien')+'!');d.p.inv=9}else if(by===pb.me){msg('🎯 ¡Pintaste a '+e.n+'!');coin()}}}
function pbUpdate(dt){const d=DG,p=d.p,pb=d.pb,now=Date.now(),me=pb.E[pb.me];
 if(d.aim!=null)p.face=d.aim;if(me.alive){pbPush(p);me.x=p.x;me.y=p.y;me.f=p.face}
 const pre=now<pb.start,left=Math.max(0,PBDUR-(now-pb.start)/1000);
 $('#dg-info').textContent=pre?'🎨 Empieza en '+Math.ceil((pb.start-now)/1000):'🎨 '+Math.ceil(left)+'s';
 if(pre){p.x=me.sx;p.y=me.sy;me.x=p.x;me.y=p.y}
 // reaparecer
 Object.values(pb.E).forEach(e=>{e.inv=Math.max(0,(e.inv||0)-dt);if(!e.alive&&(e.u===pb.me||e.bot)){e.rt-=dt;if(e.rt<=0){const sp=PBSPAWN[Math.floor(Math.random()*4)];e.alive=1;e.hp=3;e.inv=1.5;e.x=sp[0];e.y=sp[1];if(e.u===pb.me){p.x=e.x;p.y=e.y;p.hp=3;p.inv=1.5;msg('¡Otra vez a la pelea!')}}}
  if(!e.bot&&e.u!==pb.me&&e.raw){const q=smoothRemote(e.raw,dt,e.sm||(e.sm={}));e.x=q.x;e.y=q.y}});
 if(!me.alive){p.x=-999;p.y=-999}
 // bots
 if(pb.bots&&!pre)Object.values(pb.E).forEach(b=>{if(!b.bot||!b.alive)return;let tg=null,best=1e9;Object.values(pb.E).forEach(o=>{if(o===b||!o.alive)return;const q=Math.hypot(o.x-b.x,o.y-b.y);if(q<best){best=q;tg=o}});
  b.wt=(b.wt||0)-dt;if(b.wt<=0||Math.hypot(b.tx-b.x,b.ty-b.y)<20){b.wt=1+Math.random()*1.5;if(tg&&best>260){b.tx=tg.x+(Math.random()-.5)*200;b.ty=tg.y+(Math.random()-.5)*200}else{b.tx=60+Math.random()*(d.AW-120);b.ty=80+Math.random()*(d.AH-160)}}
  const dx=b.tx-b.x,dy=b.ty-b.y,dd=Math.hypot(dx,dy)||1;b.x+=dx/dd*165*dt;b.y+=dy/dd*165*dt;b.mv=1;b.x=Math.max(50,Math.min(d.AW-50,b.x));b.y=Math.max(70,Math.min(d.AH-50,b.y));pbPush(b);
  b.cd-=dt;if(tg&&best<520&&b.cd<=0){b.cd=.55+Math.random()*.6;const a=Math.atan2(tg.y-b.y,tg.x-b.x)+(Math.random()-.5)*.35;b.f=a;pb.shots.push({u:b.u,x:b.x+Math.cos(a)*24,y:b.y-14+Math.sin(a)*24,vx:Math.cos(a)*760,vy:Math.sin(a)*760,left:520,col:b.col});snd(480,.04,'triangle',.02)}});
 // disparos
 pb.shots.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;s.left-=760*dt;if(s.left<=0||s.x<30||s.x>d.AW-30||s.y<46||s.y>d.AH-30||pbBlocked(s.x,s.y,0)){s.dead=1;splatAdd(s.x,s.y,s.col);return}
  for(const e of Object.values(pb.E)){if(e.u===s.u||!e.alive||e.left)continue;if(Math.hypot(e.x-s.x,e.y-14-s.y)<24){s.dead=1;
    const auth=pb.id?e.u===pb.me:true;if(auth&&e.inv<=0&&!pre)pbHit(e,s.u);else splatAdd(s.x,s.y,s.col);break}}});
 pb.shots=pb.shots.filter(s=>!s.dead);
 // publicar
 if(pb.id&&rdb){pb.pubT-=dt;if(pb.pubT<=0){pb.pubT=.05;rUpdate(rRef(rdb,'pa/'+pb.id+'/p/'+pb.me),{x:Math.round(me.alive?p.x:me.x),y:Math.round(me.alive?p.y:me.y),f:+p.face.toFixed(2),hp:me.hp,a:me.alive?1:0,mv:p.mov?1:0,t:now}).catch(()=>{})}}
 // marcador
 const sb=$('#pb-sb');if(sb){const key=Object.values(pb.E).map(e=>e.u+e.score).join();if(key!==pb.sbk){pb.sbk=key;sb.innerHTML=Object.values(pb.E).filter(e=>!e.left).sort((a,b)=>b.score-a.score).map(e=>'<span class="pill" style="background:'+e.col+';color:#1c1328;font:800 12px Poppins">'+esc(e.u===pb.me?'Tú':e.n)+' '+e.score+'</span>').join('')}}
 if(!pre&&left<=0&&!pb.ended)pbFinish(0);
 netLocalFx(dt);const hb=$('#dg-hp');if(hb)hb.style.width=(me.alive?me.hp/3*100:0)+'%';return true}
function pbDraw(g){const d=DG,pb=d.pb,t=d.t;
 PBBOX.forEach(b=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(b[0]+6,b[1]+10,b[2],b[3],10);g.fill();g.fillStyle='#4a5a70';g.beginPath();g.roundRect(b[0],b[1],b[2],b[3],10);g.fill();g.fillStyle='#5d6f88';g.beginPath();g.roundRect(b[0],b[1],b[2],b[3]*.4,[10,10,0,0]);g.fill()});
 Object.values(pb.E).forEach(e=>{if(e.u===pb.me||!e.alive||e.left)return;if(e.inv>0&&Math.floor(t*20)%2)return;g.save();g.fillStyle=e.col;g.globalAlpha=.35;g.beginPath();g.ellipse(e.x,e.y+24,26,9,0,0,7);g.fill();g.restore();drawOther(g,{x:e.x,y:e.y,f:e.f,l:e.l,n:e.n,hp:e.hp,max:3,mv:e.mv},t)});
 pb.shots.forEach(s=>{g.save();g.translate(s.x,s.y);g.rotate(Math.atan2(s.vy,s.vx));gunShotDraw(g,{k:'pint',col:s.col});g.restore()});
 const me=pb.E[pb.me];if(me&&me.alive){g.save();g.strokeStyle=me.col;g.lineWidth=3;g.globalAlpha=.7;g.beginPath();g.ellipse(d.p.x,d.p.y+24,26,9,0,0,7);g.stroke();g.restore()}}
function pbFinish(quit){const d=DG,pb=d.pb;if(!d||pb.ended)return;pb.ended=1;d.state='end';pb.subs.forEach(f=>{try{f()}catch(e){}});
 const all=Object.values(pb.E).filter(e=>!e.left).sort((a,b)=>b.score-a.score),top=all.length?all[0].score:0,me=pb.E[pb.me],tie=all.filter(e=>e.score===top).length>1,won=!quit&&me.score===top&&top>0&&!tie,draw=!quit&&me.score===top&&top>0&&tie,humans=pb.id?Object.values(pb.E).filter(e=>!e.bot).length:1;
 let txt='';const rk=Object.values(pb.E).filter(e=>!e.bot&&e.u!==pb.me).map(e=>e.u).sort().join('_'),pok=pvpOk('pa'+hsh(rk)),early=(Date.now()-pb.start)/1000<PBDUR-1;if(!quit&&pb.id&&humans>=2&&(!pok.ok||early)){quit=2;txt=early?'Tus rivales se salieron antes de tiempo: esta ronda no da premio.':pok.why}if(!quit){const online=pb.id&&humans>=2;if(online)pvpMark('pa'+hsh(rk));const c=earn(online?(won?60:draw?35:20):(won?15:draw?10:5));addXP(online?(won?30:draw?20:15):(won?10:5),1);if(online){S.pts+=Math.round((won?40:draw?20:10)*ptsMult());if(won)stAdd('pa',1)}hud();scheduleSave();txt='+'+c+' monedas'+(online?' · puntos para tu barrio':' · (en práctica el premio es menor)');if(won){coin();setTimeout(coin,200)}}
 if(pb.id&&rdb){rRemove(rRef(rdb,'pa/'+pb.id+'/p/'+pb.me)).catch(()=>{});if(pb.host)setTimeout(()=>rRemove(rRef(rdb,'pa/'+pb.id)).catch(()=>{}),8000)}
 const box=document.createElement('div');box.style.cssText='position:absolute;inset:0;display:flex;align-items:flex-end;background:rgba(10,5,18,.6);z-index:2';
 box.innerHTML='<div class="sheet"><h2>'+(quit===2?'🎨 Fin de la ronda':quit?'🚪 Saliste de la arena':won?'🏆 ¡Ganaste la ronda!':draw?'🤝 ¡Empate en primer lugar!':'🎨 Fin de la ronda')+'</h2><p class="soft">'+txt+'</p><div class="rk">'+all.map((e,i)=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto"><span>'+(i===0&&e.score>0?'🥇':'#'+(i+1))+'</span><span style="color:'+e.col+'"><b>'+esc(e.u===pb.me?'Tú':e.n)+'</b></span><span>'+e.score+' 🎯</span></div>').join('')+'</div><button class="btn" id="pb-again" style="width:100%">Otra ronda</button><button class="btn alt" id="pb-exit2" style="width:100%;margin-top:8px">Volver a la ciudad</button></div>';
 d.ov.append(box);
 const leave=()=>{removeEventListener('keydown',d.kd);removeEventListener('keyup',d.ku);d.ro.disconnect();d.ov.remove();DG=null;setMusic('city');myZone=null;livePublish(true)};
 $('#pb-again').onclick=()=>{leave();openPaint()};$('#pb-exit2').onclick=leave}

// ---------- 4) Evento "Apagón" en la ciudad ----------
const APG={on:false,cyc:-1,gen:[0,0,0,0],un:null,helped:0,caught:0,m:null,js:0,warned:-1,hb:0,wt:0,banner:null};
const GENS=[[CX,CY-420],[CX+420,CY],[CX,CY+420],[CX-420,CY]];
const apgDay=()=>Math.floor(Date.now()/1440000);
function apgActive(){if(window.__apg!==undefined)return!!window.__apg;const h=gameHour();return apgDay()%3===0&&h>=21}
function apgTick(dt){const cur=window.__apg!==undefined?'test':apgDay(),act=apgActive();
 const h=gameHour();if(!APG.on&&apgDay()%3===0&&h>=20&&h<21&&APG.warned!==apgDay()){APG.warned=apgDay();toast('⚠️ En un minuto se va la luz en toda la ciudad… 🔦')}
 if(act&&!APG.on&&APG.doneCyc!==cur)apgStart();else if(!act&&APG.on)apgEnd(false);
 if(!APG.on)return;
 const rep=APG.gen.filter(v=>v>=100).length;
 if(APG.banner){const left=Math.max(0,Math.round((24-gameHour())*60));APG.banner.textContent='🔌 APAGÓN · Generadores '+rep+'/4 · '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
 if(rep===4){APG.doneCyc=APG.cyc;apgEnd(true);return}
 APG.js=Math.max(0,APG.js-dt);
 const busy=M.classList.contains('on')||mode!=='city';if(busy)return;
 const m=APG.m;if(!m)return;m.cd=Math.max(0,m.cd-dt);
 const safe=GENS.some((g,i)=>APG.gen[i]>=100&&Math.hypot(P.x-g[0],P.y-g[1])<240);
 const dx=P.x-m.x,dy=P.y-m.y,dd=Math.hypot(dx,dy)||1;
 if(m.cd>0){m.x-=dx/dd*60*dt;m.y-=dy/dd*60*dt;return}
 const sp=safe?-110:dd>900?260:138;m.x+=dx/dd*sp*dt+Math.sin(T*2)*30*dt;m.y+=dy/dd*sp*dt;m.mv=1;
 APG.hb-=dt;if(dd<380&&APG.hb<=0){APG.hb=dd<180?.45:.85;thump()}
 if(!safe&&dd<42){APG.caught++;APG.js=.9;scream(1);try{navigator.vibrate&&navigator.vibrate([100,50,150])}catch(e){}
  setTimeout(()=>{P.x=CX;P.y=CY+200;cam.x=P.x;cam.y=P.y;toast('😱 ¡La Sombra te atrapó! Repara los generadores para estar a salvo')},700);
  const a=Math.random()*7;m.x=CX+Math.cos(a)*900;m.y=CY+Math.sin(a)*900;m.cd=8}}
function apgStart(){APG.on=true;APG.cyc=window.__apg!==undefined?'test':apgDay();APG.gen=[0,0,0,0];APG.helped=0;APG.caught=0;const a=Math.random()*7;APG.m={x:P.x+Math.cos(a)*700,y:P.y+Math.sin(a)*700,cd:4,mv:0};
 if(rdb&&uid){try{APG.un=rOnValue(rRef(rdb,'apg/'+APG.cyc),s=>{const v=s.val()||{};for(let i=0;i<4;i++)APG.gen[i]=Math.max(APG.gen[i],v['g'+i]||0)})}catch(e){}}
 const b=document.createElement('div');b.style.cssText='position:absolute;top:100px;left:50%;transform:translateX(-50%);z-index:6;background:rgba(20,8,20,.85);color:#ffe14d;font:800 13px Poppins;padding:6px 14px;border-radius:999px;border:2px solid #ff3b5c;pointer-events:none;white-space:nowrap';$('#app').append(b);APG.banner=b;
 scream(0);setMusic('dungeon');toast('🔌 ¡APAGÓN! Repara los 4 generadores ⚡ y no dejes que te atrape La Sombra')}
function apgEnd(won){if(APG.un){try{APG.un()}catch(e){}APG.un=null}if(APG.banner){APG.banner.remove();APG.banner=null}APG.on=false;APG.m=null;if(!DG)setMusic('city');
 if(won){const g=APG.helped?earn(150):0;if(APG.helped)stAdd('ap',1);hud();scheduleSave();coin();setTimeout(coin,200);toast(APG.helped?'💡 ¡Volvió la luz! +'+g+' monedas por ayudar':'💡 ¡Los vecinos repararon los generadores y volvió la luz!')}
 else if(APG.helped){const g=earn(40);hud();scheduleSave();toast('💡 Volvió la luz · +'+g+' monedas por ayudar')}else toast('💡 Volvió la luz')}
function apgAct(){if(!APG.on)return null;for(let i=0;i<4;i++){const g=GENS[i];if(Math.hypot(P.x-g[0],P.y-g[1])<80&&APG.gen[i]<100)return{id:'apg'+i+'_'+Math.floor(APG.gen[i]),label:'🔧 Reparar generador '+Math.floor(APG.gen[i])+'% (mantén)',fn:()=>toast('Mantén presionado para reparar'),hold:dt=>apgRepair(i,dt)}}return null}
function apgRepair(i,dt){APG.acc=(APG.acc||0)+dt;APG.helped=1;if(Math.random()<dt*8)snd(300+Math.random()*500,.04,'square',.02);if(APG.acc<.4)return;APG.acc=0;const nv=Math.min(100,Math.floor(APG.gen[i])+6);APG.gen[i]=nv;if(nv>=100){coin();toast('⚡ ¡Generador reparado! Su luz te protege')}
 if(rdb&&uid)rSet(rRef(rdb,'apg/'+APG.cyc+'/g'+i),nv).catch(()=>{})}
function apgEnts(c,ents){GENS.forEach((g,i)=>{if(!vis(g[0],g[1]))return;ents.push([g[1],()=>{const v=APG.gen[i],ok=!APG.on||v>=100;c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(g[0]+4,g[1]+4,26,9,0,0,7);c.fill();c.fillStyle='#5a6070';rr(c,g[0]-22,g[1]-34,44,36,6);c.fill();c.fillStyle=ok?'#ffe14d':'#ff3b5c';c.font='800 18px Poppins,sans-serif';c.textAlign='center';c.fillText('⚡',g[0],g[1]-10);
  if(APG.on){c.fillStyle='rgba(0,0,0,.6)';c.fillRect(g[0]-26,g[1]-46,52,7);c.fillStyle=v>=100?'#5fe0b5':'#ffc94d';c.fillRect(g[0]-26,g[1]-46,52*v/100,7)}}])});
 const m=APG.m;if(APG.on&&m&&vis(m.x,m.y))ents.push([m.y,()=>{const s=Math.sin(T*3)*3;c.save();c.translate(m.x,m.y);c.globalAlpha=.92;c.fillStyle='#120a18';c.beginPath();c.moveTo(-14,-10);c.quadraticCurveTo(-18,-70,0,-74);c.quadraticCurveTo(18,-70,14,-10);for(let i=0;i<4;i++){const x=14-i*7;c.quadraticCurveTo(x-2,2+Math.sin(T*9+i)*4,x-3.5,-6);c.quadraticCurveTo(x-5,-10,x-7,-4)}c.fill();c.strokeStyle='#120a18';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-12,-46);c.quadraticCurveTo(-30,-30,-28,-8+s);c.moveTo(12,-46);c.quadraticCurveTo(30,-30,28,-8-s);c.stroke();c.restore()}])}
function apgDark(c){if(!APG.on)return;if(!APG.dk)APG.dk=document.createElement('canvas');const k0=APG.dk;if(k0.width!==Math.round(W*DPR)||k0.height!==Math.round(H*DPR)){k0.width=Math.round(W*DPR);k0.height=Math.round(H*DPR)}const k=k0.getContext('2d');
 k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='source-over';k.clearRect(0,0,k0.width,k0.height);k.fillStyle='rgba(3,2,10,.94)';k.fillRect(0,0,k0.width,k0.height);k.globalCompositeOperation='destination-out';
 const sx=x=>(W/2+(x-cam.x)*zoom)*DPR,sy=y=>(H/2+(y-cam.y)*zoom)*DPR;
 const hole=(x,y,r,a)=>{const X=sx(x),Y=sy(y),R=r*zoom*DPR;if(X<-R||Y<-R||X>k0.width+R||Y>k0.height+R)return;const gr=k.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(.6,'rgba(0,0,0,'+a*.8+')');gr.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=gr;k.fillRect(X-R,Y-R,R*2,R*2)};
 hole(P.x,P.y-20,210+Math.sin(T*9)*4,1);OTH.forEach(o=>hole(o.rx,o.ry-20,140,.85));GENS.forEach((g,i)=>{if(APG.gen[i]>=100)hole(g[0],g[1],260,1);else hole(g[0],g[1]-20,50,.6)});
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(k0,0,0);
 const m=APG.m;if(m){const X=sx(m.x),Y=sy(m.y-60);if(X>-50&&Y>-50&&X<k0.width+50&&Y<k0.height+50){const a=.6+.35*Math.sin(T*5);c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,40,70,'+a+')';c.shadowColor='#ff2b4a';c.shadowBlur=14*DPR;c.beginPath();c.arc(X-6*zoom*DPR,Y,3.5*zoom*DPR,0,7);c.arc(X+6*zoom*DPR,Y,3.5*zoom*DPR,0,7);c.fill();c.shadowBlur=0;c.globalCompositeOperation='source-over'}}
 if(APG.js>0){const w=k0.width,h=k0.height,q=APG.js;c.fillStyle='rgba(0,0,0,'+Math.min(1,q*2)+')';c.fillRect(0,0,w,h);const S2=Math.min(w,h)*(.6+(.9-q)*.5),j=(Math.random()-.5)*20*DPR;c.save();c.translate(w/2+j,h/2+j);c.fillStyle='#120a18';c.beginPath();c.ellipse(0,0,S2*.42,S2*.55,0,0,7);c.fill();c.fillStyle='#ff2b4a';c.shadowColor='#ff2b4a';c.shadowBlur=30;c.beginPath();c.ellipse(-S2*.15,-S2*.12,S2*.07,S2*.05,0,0,7);c.ellipse(S2*.15,-S2*.12,S2*.07,S2*.05,0,0,7);c.fill();c.shadowBlur=0;c.fillStyle='#fff';c.beginPath();c.moveTo(-S2*.22,S2*.12);c.quadraticCurveTo(0,S2*.34,S2*.22,S2*.12);c.quadraticCurveTo(0,S2*.22,-S2*.22,S2*.12);c.fill();c.restore()}
 c.restore()}

// ---------- 7) mini tutorial para gente nueva ----------
const TUTO=[
 ['👋','¡Bienvenido a Ciudad OnlyCrash!','Es la ciudad de la comunidad de @o_nlycrash. Aquí juegas en vivo con otros seguidores: peleas en mazmorras, ganas monedas y subes de nivel. Te enseño lo básico en 30 segundos.'],
 ['🕹️','Muévete','Pon el dedo en cualquier parte de la pantalla y arrástralo. En computadora usa las flechas o W A S D. Cuando estés junto a un edificio aparece un botón para entrar.',null],
 ['⚔️','Lo principal: las mazmorras','Toca <b>Mazmorras</b> abajo. Peleas contra monstruos sala por sala, juntas botín y lo vendes por monedas. Con la experiencia subes de nivel y te haces más fuerte.','dungeon'],
 ['🔫','Shooter y terror','En la Armería hay pistolas: <b>arrastra el botón ATACAR</b> para apuntar tú. Prueba la <b>Arena de pintura</b> contra otros jugadores, la <b>Zona infectada</b> con oleadas y el <b>Hospital abandonado</b>… solo con linterna 👻.','dungeon'],
 ['🛍️','Gasta tus monedas','En la <b>Tienda</b> compras ropa y accesorios para tu personaje. En la Armería, armas, armaduras y poderes. También puedes adoptar una mascota y decorar tu casa.','shop'],
 ['🏘️','Tu barrio y la ciudad','Eres de un barrio-equipo. Gana puntos para él en el Estadio (penales y fútbol en vivo) y vota cada día en el Ayuntamiento. Elige una vocación en <b>Trabajo</b> y atrapa bichos raros.','trabajo'],
 ['🔌','Ojo con el Apagón','Algunas noches se va la luz en toda la ciudad. Repara los 4 generadores ⚡ con los demás vecinos y no dejes que te atrape La Sombra.',null],
 ['🎯','Tus primeros pasos','Completa estas 4 cosas y te regalo <b>100 monedas</b>. Las puedes ver otra vez en Más → Cómo jugar.',null]];
function tutoSteps(){return[['Entra a una mazmorra y derrota a un enemigo',(ST().k||0)>0],['Compra algo en la Tienda',(S.owned||[]).length>1],['Elige una vocación en Trabajo',!!S.job],['Atrapa un bicho raro',((S.bichos||[]).length||0)>0]]}
function tutoMaybe(n){let seen=0;try{seen=+localStorage.getItem('oc_tuto')||0}catch(e){}if(seen||rp().lvl>3)return false;n=n||0;
 if(MUST.on||mode!=='city'||DG||M.classList.contains('on')){if(n<300)setTimeout(()=>tutoMaybe(n+1),2000);return true}// espera a que termine de crear/vincular su cuenta
 openWelcome();return true}
function openTuto(i){i=i||0;try{localStorage.setItem('oc_tuto','1')}catch(e){}const s=TUTO[i],last=i===TUTO.length-1;
 document.querySelectorAll('#nav button.tuto-hi').forEach(b=>b.classList.remove('tuto-hi'));if(s[3]){const b=document.querySelector('#nav button[data-go="'+s[3]+'"]');if(b)b.classList.add('tuto-hi')}
 const steps=last?'<div class="rk">'+tutoSteps().map(x=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span>'+(x[1]?'✅':'⬜')+'</span><span'+(x[1]?' class="soft"':'')+'>'+x[0]+'</span></div>').join('')+'</div>':'';
 open('<div style="text-align:center"><div style="font-size:64px;line-height:1.1;animation:tutoPop .5s">'+s[0]+'</div><h2 style="margin-top:6px">'+s[1]+'</h2><p class="soft" style="font-size:15px">'+s[2]+'</p></div>'+steps
  +'<div style="display:flex;gap:6px;justify-content:center;margin:12px 0">'+TUTO.map((_,k)=>'<i style="width:'+(k===i?20:8)+'px;height:8px;border-radius:4px;background:'+(k===i?'var(--gold)':'rgba(255,255,255,.25)')+';display:block"></i>').join('')+'</div>'
  +'<div class="row">'+(i>0?'<button class="btn alt" id="tu-b" style="flex:1">Atrás</button>':'<button class="btn alt" id="tu-s" style="flex:1">Saltar</button>')+'<button class="btn" id="tu-n" style="flex:2">'+(last?'¡A jugar!':'Siguiente')+'</button></div>');
 const done=()=>{document.querySelectorAll('#nav button.tuto-hi').forEach(b=>b.classList.remove('tuto-hi'));close()};
 if($('#tu-b'))$('#tu-b').onclick=()=>openTuto(i-1);if($('#tu-s'))$('#tu-s').onclick=()=>openTuto(TUTO.length-1);
 $('#tu-n').onclick=()=>{if(last){done();tutoCheck();const b=document.querySelector('#nav button[data-go="dungeon"]');if(b&&!(ST().k>0)){b.classList.add('tuto-hi');b.addEventListener('click',()=>b.classList.remove('tuto-hi'),{once:true})}}else openTuto(i+1)}}
// recompensa de primeros pasos y recordatorio suave
function tutoCheck(){let st='';try{st=localStorage.getItem('oc_tuto_ok')||''}catch(e){}if(st)return;const S2=tutoSteps(),n=S2.filter(x=>x[1]).length;
 if(n===4){try{localStorage.setItem('oc_tuto_ok','1')}catch(e){}const g=earn(100,1);hud();scheduleSave();coin();setTimeout(coin,200);toast('🎯 ¡Completaste tus primeros pasos! +'+g+' monedas');return}
 if(!tutoCheck.k||tutoCheck.k!==n){if(tutoCheck.k!==undefined&&n>tutoCheck.k)toast('🎯 Primeros pasos: '+n+'/4 · '+(S2.find(x=>!x[1])||[''])[0]);tutoCheck.k=n}}
setInterval(()=>{try{if(mode==='city'&&!DG&&localStorage.getItem('oc_tuto'))tutoCheck()}catch(e){}},5000);
(()=>{const st=document.createElement('style');st.textContent='@keyframes tutoPop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.15)}100%{transform:scale(1)}}@keyframes tutoHi{0%,100%{box-shadow:0 0 0 0 rgba(255,201,77,.9)}50%{box-shadow:0 0 0 8px rgba(255,201,77,0)}}#nav button.tuto-hi{animation:tutoHi 1s infinite;outline:3px solid #ffc94d}';document.head.append(st)})();

// ---------- movimiento suave del otro jugador (quita el "lag" visual) ----------
// o: último dato recibido {x,y,t,mv}; st: estado de dibujo. Predice con la velocidad y se desliza suave hacia ahí.
function smoothRemote(o,dt,st){if(!o)return st;const now=performance.now();
 if(o.t!==st.lt){if(st.lt&&o.t>st.lt){const q=(o.t-st.lt)/1000;if(q>.01&&q<1){const vx=(o.x-st.px)/q,vy=(o.y-st.py)/q;if(Math.hypot(vx,vy)<900){st.vx=vx;st.vy=vy}}}
  st.lt=o.t;st.px=o.x;st.py=o.y;st.rt=now;if(st.x===undefined){st.x=o.x;st.y=o.y}}
 if(o.mv===0){st.vx=0;st.vy=0}
 const age=Math.min(.14,(now-(st.rt||now))/1000),tx=o.x+(st.vx||0)*age,ty=o.y+(st.vy||0)*age;
 if(st.x===undefined||Math.hypot(tx-st.x,ty-st.y)>240){st.x=tx;st.y=ty}else{const k=Math.min(1,dt*16);st.x+=(tx-st.x)*k;st.y+=(ty-st.y)*k}
 return st}

/* ======================= v27: RELOJ DE EE. UU., REINICIO DE MONEDAS Y PRÓXIMOS EVENTOS ======================= */
const usFmt=new Intl.DateTimeFormat('es-MX',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit',hour12:true});
const usDayFmt=new Intl.DateTimeFormat('es-MX',{timeZone:'America/New_York',weekday:'long'});
let myFmt=null;try{myFmt=new Intl.DateTimeFormat('es-MX',{hour:'numeric',minute:'2-digit',hour12:true})}catch(e){}
const usT=ms=>usFmt.format(new Date(ms)).replace(/\s?a\.\s?m\./i,' am').replace(/\s?p\.\s?m\./i,' pm');
const myT=ms=>myFmt?myFmt.format(new Date(ms)).replace(/\s?a\.\s?m\./i,' am').replace(/\s?p\.\s?m\./i,' pm'):'';
const sameTZ=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone==='America/New_York'}catch(e){return true}})();
const resetAt=()=>(DAYN()+1)*864e5;// las monedas diarias se reinician a la medianoche UTC
const hms=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const leftTxt=ms=>{const s=Math.max(0,Math.round((ms-Date.now())/1000));if(s<60)return'en '+s+' s';const m=Math.round(s/60);return m<60?'en '+m+' min':'en '+Math.floor(m/60)+' h '+(m%60?m%60+' min':'')};
// lista de lo que viene en las próximas 24 horas
function upcoming(){const now=Date.now(),L=[],c=cdmx(),base=c.day*864e5+6*3600e3;// medianoche CDMX en hora real
 for(let dd=0;dd<2;dd++){const b=base+dd*864e5;
  WBH.forEach(h=>L.push({t:b+h*3600e3,e:b+h*3600e3+WBMIN*60e3,ic:'🌍',n:'Jefe Mundial',d:'Derrótenlo entre todos en la plaza. Regalo para cada uno que ayude.'}));
  BHOURS.forEach(x=>L.push({t:b+x[0]*3600e3+x[1]*60e3,e:b+x[0]*3600e3+x[2]*60e3,ic:x[4].split(' ')[0],n:x[4].slice(x[4].indexOf(' ')+1),d:x[5]}))}
 // mini eventos: cada hora de :30 a :40 (los próximos 3)
 let h0=Math.floor((now-6*3600e3)/3600e3);let k=0;for(let i=0;i<6&&k<3;i++){const hs=(h0+i)*3600e3+6*3600e3,t=hs+30*60e3;if(t+10*60e3<now)continue;const day=Math.floor((hs-6*3600e3)/864e5),hh=(h0+i)%24;const m=MINI[(day*24+((hh%24)+24)%24)%MINI.length];L.push({t,e:t+10*60e3,ic:m[1].split(' ')[0],n:m[1].slice(m[1].indexOf(' ')+1),d:m[2]});k++}
 // apagón: cada 3 días del juego, de las 21:00 a las 24:00 del juego (3 minutos reales)
 let d=apgDay();let n2=0;while(n2<2&&d<apgDay()+40){if(d%3===0){const t=d*1440000+21*60000,e=(d+1)*1440000;if(e>now){L.push({t,e,ic:'🔌',n:'Apagón',d:'Se va la luz: reparen los 4 generadores y que no los atrape La Sombra.'});n2++}}d++}
 // evento especial del día (events.json)
 const ev=EVENT&&EVENT.evento;if(ev&&ev.desde&&ev.hasta){const t=Date.parse(ev.desde),e=Date.parse(ev.hasta);if(e>now)L.push({t,e,ic:'🎉',n:ev.titulo||'Evento especial',d:ev.texto||ev.desc||''})}
 return L.filter(x=>x.e>now&&x.t<now+864e5).sort((a,b)=>a.t-b.t)}
function openEvents(){const draw=()=>{const now=Date.now(),L=upcoming(),el=$('#ev-l');if(!el)return false;
  $('#ev-us').textContent=usT(now);$('#ev-rst').textContent=hms((resetAt()-now)/1000);
  el.innerHTML=L.map(x=>{const on=now>=x.t;return'<div class="rrow" style="grid-template-columns:30px minmax(0,1fr) auto;align-items:center'+(on?';border:2px solid var(--mint);border-radius:12px;padding:6px':'')+'"><span style="font-size:20px">'+x.ic+'</span><span><b>'+esc(x.n)+'</b> · '+usT(x.t)+' 🇺🇸'+(!sameTZ?' <span class="soft" style="font-size:12px">(tu hora: '+myT(x.t)+')</span>':'')+'<div class="soft" style="font-size:12px">'+esc(x.d)+'</div></span><span style="font-size:12px;text-align:right;white-space:nowrap">'+(on?'<b style="color:#5fe0b5">¡AHORA!</b><br><span class="soft">termina '+leftTxt(x.e)+'</span>':leftTxt(x.t))+'</span></div>'}).join('')||'<p class="soft">No hay eventos en las próximas horas.</p>';return true};
 open('<span class="tag">📅 PRÓXIMOS EVENTOS</span><h2 style="margin-top:8px">Horarios</h2>'
  +'<div class="rk"><div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center"><span style="font-size:22px">🇺🇸</span><span><b>Hora de EE. UU.</b><div class="soft" style="font-size:12px">Hora del Este (Nueva York, Miami). Todos los horarios del juego usan este reloj.</div></span><b id="ev-us" style="font-size:20px;white-space:nowrap"></b></div>'
  +(!sameTZ?'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center"><span style="font-size:22px">📍</span><span><b>Tu hora</b><div class="soft" style="font-size:12px">La de tu celular</div></span><b id="ev-me" style="font-size:16px;white-space:nowrap"></b></div>':'')
  +'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center"><span style="font-size:22px">🔄</span><span><b>Reinicio de monedas diarias</b><div class="soft" style="font-size:12px">Hoy ganaste '+(dailyCap()-earnLeft()).toLocaleString('es-MX')+' de '+dailyCap().toLocaleString('es-MX')+'. Se reinicia a las '+usT(resetAt())+' 🇺🇸'+(!sameTZ?' ('+myT(resetAt())+' tu hora)':'')+'</div></span><b id="ev-rst" style="font-size:18px;color:var(--gold);white-space:nowrap"></b></div></div>'
  +'<div class="lbl">Lo que viene (próximas 24 horas)</div><div class="rk" id="ev-l"></div><p class="soft" style="font-size:12px">También te avisamos en la pantalla cuando empieza cada uno.</p>');
 const tick=()=>{if(!draw())return;const me=$('#ev-me');if(me)me.textContent=myT(Date.now());setTimeout(tick,1000)};tick()}
// barrita fija arriba: reinicio de monedas, hora de EE. UU. y el siguiente evento
(()=>{const st=document.createElement('style');st.textContent='#evb{position:absolute;top:70px;left:50%;transform:translateX(-50%);z-index:6;display:none;gap:6px;align-items:center;background:rgba(28,19,40,.82);border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:4px 10px;font:700 11.5px Poppins,sans-serif;color:var(--ink);white-space:nowrap;cursor:pointer;max-width:96%;overflow:hidden}#evb b{color:var(--gold)}#mis{top:100px}@media (min-width:700px){#evb{top:76px}}';document.head.append(st);
 const b=document.createElement('button');b.id='evb';b.setAttribute('aria-label','Próximos eventos y reinicio de monedas');b.onclick=()=>{snd();openEvents()};$('#app').append(b);
 setInterval(()=>{const xp=$('#xpb');const show=xp&&getComputedStyle(xp).display!=='none'&&mode==='city';b.style.display=show?'flex':'none';if(!show)return;const now=Date.now(),L=upcoming(),nx=L.find(x=>x.t>now)||null,on=L.find(x=>x.t<=now);
  b.innerHTML='<span>🔄 <b>'+hms((resetAt()-now)/1000)+'</b></span><span>· 🇺🇸 '+usT(now)+'</span><span>· '+(on?on.ic+' ¡'+esc(on.n)+' ahora!':nx?nx.ic+' '+esc(nx.n)+' '+leftTxt(nx.t):'📅 Eventos')+'</span>'},1000)})();
// brazo del frente apuntando hacia donde mira, con el arma agarrada en la mano
function holdArm(c,L,sg,by,shc,skc){const k=L.hold,w=WEAP[k];if(!w)return;const a=L.aim||0,melee=w[6]==='m',sw=L.sw||0;
 const aa=melee?(sw>0?a-1.1+sw*2.3:a-.35):a,r=aa-Math.PI/2;
 c.save();c.translate(sg*11.5,-31+by);c.rotate(r);
 // arma (va detrás de la mano para que se vea agarrada)
 c.save();c.translate(0,13);
 if(GUNS[k]){c.rotate(-r+a);if(Math.cos(a)<0)c.scale(1,-1);c.scale(.9,.9);c.translate(0,-11);drawGunShape(c,k)}
 else{const len=Math.max(46,w[4]*.5+20),sc=Math.min(1.15,len/56/1.9*1.2);c.translate(0,(w[6]==='m'?19:6)*sc);c.rotate(Math.PI+.7);
  if(w[8]){c.save();c.rotate(-.7);c.scale(sc,sc);wGlow(c,k,1);c.restore()}drawWIcon(c,k,0,0,sc)}
 c.restore();
 // manga y mano encima del mango
 c.fillStyle=shc;rr(c,-3,0,6,12,3);c.fill();c.fillStyle='rgba(0,0,0,.12)';rr(c,sg>0?0:-3,0,3,12,2);c.fill();
 c.fillStyle=skc;c.beginPath();c.arc(0,13,3.4,0,7);c.fill();c.fillStyle='rgba(0,0,0,.15)';c.beginPath();c.arc(0,14,3.4,0,Math.PI);c.fill();c.restore()}
// anti-farmeo en duelos y arena: se guarda en la cuenta (Firebase) y el servidor no deja borrarlo.
// Con el mismo rival: premio 1 vez cada 30 min y máximo 3 al día. En total: máximo 10 premios de duelos/arena al día.
function pvpLoad(){let o=S.pvp;if(!o||o.d!==DAYN())o={d:DAYN(),n:0,r:{}};return JSON.parse(JSON.stringify(o))}
function pvpOk(rid){const o=pvpLoad();if(o.n>=10)return{ok:false,why:'Ya ganaste 10 premios de duelos y arena hoy. Se reinicia en '+hms((resetAt()-Date.now())/1000)+'.'};const r=o.r[rid];if(!r)return{ok:true};if(r[0]>=3)return{ok:false,why:'Ya ganaste premio 3 veces hoy contra este rival. Sigue jugando por diversión o reta a alguien más.'};const w=r[1]+30*60e3-Date.now();if(w>0)return{ok:false,why:'Contra el mismo rival solo hay premio cada 30 min (faltan '+Math.ceil(w/60e3)+' min). Reta a alguien más.'};return{ok:true}}
function pvpMark(rid){const o=pvpLoad(),r=o.r[rid]||[0,0];o.r[rid]=[r[0]+1,Date.now()];o.n++;S.pvp=o;scheduleSave()}
// si estás en mazmorra, duelo, arena, fútbol, tu casa u otro lado, en la ciudad apareces como ocupado (no se te ve)
setInterval(()=>{try{if(myZone&&(DG||mode!=='city'||FUT||inRoom()))liveStop(true);else if(!myZone&&mode==='city'&&!DG&&!FUT&&!inRoom())livePublish(true)}catch(e){}},1000);
function inRoom(){return M.classList.contains('on')&&!!document.getElementById('room')}
// piedra, papel o tijera: animación de cada ronda (qué sacó cada uno y quién ganó)
const PPTI={piedra:'✊',papel:'✋',tijera:'✌️'};
function pptLast(m,side){const p=String(m.last||'').split('|');if(p.length<3||!PPTI[p[0]]||!PPTI[p[1]])return null;const me=side==='a'?p[0]:p[1],op=side==='a'?p[1]:p[0],n=+p[2]||0;
 const r=me===op?'tie':BEATS[me]===op?'win':'lose';return{me,op,n,r,txt:r==='tie'?'Empate':r==='win'?'¡Ganaste la ronda!':'Perdiste la ronda',col:r==='tie'?'#cfc6dd':r==='win'?'#5fe0b5':'#ff5d5d'}}
function pptAnim(lr,opp){const old=document.getElementById('ppt-an');if(old)old.remove();const o=document.createElement('div');o.id='ppt-an';
 o.style.cssText='position:absolute;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(12,6,22,.82);pointer-events:none;font-family:Poppins,sans-serif;color:#fff';
 const hand=(id,lab,flip)=>'<div style="text-align:center;width:42%"><div id="'+id+'" style="font-size:86px;line-height:1;transform:'+(flip?'scaleX(-1)':'none')+';transition:transform .15s">✊</div><div style="margin-top:6px;font-weight:800;font-size:15px;opacity:.9">'+lab+'</div></div>';
 o.innerHTML='<div id="ppt-say" style="font-size:30px;font-weight:800;height:44px">Piedra…</div><div style="display:flex;justify-content:space-between;width:min(92%,420px);margin:18px 0">'+hand('ppt-me','Tú',0)+'<div style="align-self:center;font-weight:800;opacity:.6">VS</div>'+hand('ppt-op',esc(opp||'Rival'),1)+'</div><div id="ppt-res" style="font-size:30px;font-weight:800;height:44px;opacity:0;transition:opacity .25s, transform .25s;transform:scale(.6)"></div>';
 $('#app').append(o);const me=o.querySelector('#ppt-me'),op=o.querySelector('#ppt-op'),say=o.querySelector('#ppt-say'),res=o.querySelector('#ppt-res');
 const words=['Piedra…','Papel…','¡Tijera!'];let i=0;
 const bounce=()=>{if(!o.isConnected)return;if(i<3){say.textContent=words[i];[me,op].forEach((h,k)=>{h.style.transform=(k?'scaleX(-1) ':'')+'translateY(-26px)';setTimeout(()=>h.style.transform=(k?'scaleX(-1) ':'')+'translateY(0)',170)});snd(300+i*120,.08,'triangle',.05);i++;setTimeout(bounce,380);return}
  me.textContent=PPTI[lr.me];op.textContent=PPTI[lr.op];say.textContent=lr.me===lr.op?'¡Los dos sacaron lo mismo!':(lr.r==='win'?{piedra:'La piedra rompe la tijera',papel:'El papel envuelve la piedra',tijera:'La tijera corta el papel'}[lr.me]:{piedra:'La piedra rompe la tijera',papel:'El papel envuelve la piedra',tijera:'La tijera corta el papel'}[lr.op]);say.style.fontSize='18px';
  const win=lr.r==='win'?me:lr.r==='lose'?op:null,lose=lr.r==='win'?op:lr.r==='lose'?me:null;if(win){win.style.transform=(win===op?'scaleX(-1) ':'')+'scale(1.25)';win.style.filter='drop-shadow(0 0 14px '+(lr.r==='win'?'#5fe0b5':'#ff5d5d')+')'}if(lose){lose.style.opacity='.35'}
  res.textContent=lr.r==='tie'?'🤝 Empate':lr.r==='win'?'🎉 ¡Ganaste la ronda!':'😵 Perdiste la ronda';res.style.color=lr.col;res.style.opacity='1';res.style.transform='scale(1)';
  if(lr.r==='win'){coin()}else if(lr.r==='lose')snd(180,.25,'sawtooth',.05);else snd(500,.12);
  setTimeout(()=>{o.style.transition='opacity .4s';o.style.opacity='0';setTimeout(()=>o.remove(),420)},1900)};
 bounce()}

/* ======================= v31: MUEBLES DE MASCOTA/BEBÉ, ANIMACIONES DE CUIDADO Y GIMNASIO ======================= */
Object.assign(FURN,{comedero:['Comedero / biberones',150,1,1,'#ff9f6e'],camamasc:['Camita / cuna',250,1,1,'#b37bff'],tina:['Tinita de baño',300,1,1,'#7fe7ff'],juguetes:['Caja de juguetes',200,1,1,'#ffc94d']});
const CARE={fed:'comedero',sleep:'camamasc',bath:'tina',play:'juguetes'};// mueble que mejora cada cuidado
const FURNX2={
 comedero(g,px,py,pw,ph,t){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(px+42,py+58,30,9,0,0,7);g.fill();g.fillStyle='#ff9f6e';g.beginPath();g.ellipse(px+40,py+50,28,12,0,0,7);g.fill();g.fillStyle='#e07a4a';g.beginPath();g.ellipse(px+40,py+46,22,7,0,0,7);g.fill();g.fillStyle='#8a5a3c';for(let i=0;i<7;i++){g.beginPath();g.arc(px+26+i*4.5,py+45+((i*3)%4)-2,3,0,7);g.fill()}
  g.fillStyle='#ffffff';g.beginPath();g.roundRect(px+56,py+14,12,26,5);g.fill();g.fillStyle='#ffe9b0';g.fillRect(px+57,py+26,10,13);g.fillStyle='#ff7aa8';g.beginPath();g.roundRect(px+58,py+8,8,8,3);g.fill()},
 camamasc(g,px,py,pw,ph,t){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(px+42,py+60,34,10,0,0,7);g.fill();g.fillStyle='#8a5cff';g.beginPath();g.ellipse(px+40,py+46,34,22,0,0,7);g.fill();g.fillStyle='#d9c8ff';g.beginPath();g.ellipse(px+40,py+46,24,14,0,0,7);g.fill();g.fillStyle='#ffffff';g.beginPath();g.ellipse(px+30,py+42,9,6,-.3,0,7);g.fill();
  g.strokeStyle='#ffe066';g.lineWidth=2;g.beginPath();g.moveTo(px+40,py+6);g.lineTo(px+40,py+20);g.stroke();g.fillStyle='#ffe066';[[-10,22],[0,26],[10,22]].forEach(([dx,dy],i)=>{g.beginPath();g.arc(px+40+dx+Math.sin(t*1.5+i)*2,py+dy,4,0,7);g.fill()})},
 tina(g,px,py,pw,ph,t){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(px+42,py+62,32,9,0,0,7);g.fill();g.fillStyle='#ffffff';g.beginPath();g.roundRect(px+10,py+30,60,30,[6,6,16,16]);g.fill();g.fillStyle='#7fe7ff';g.beginPath();g.roundRect(px+14,py+32,52,10,4);g.fill();g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<5;i++){g.beginPath();g.arc(px+20+i*10,py+31-((t*12+i*7)%14),3+(i%2),0,7);g.fill()}
  g.fillStyle='#ffd400';g.beginPath();g.ellipse(px+56,py+30,7,5,0,0,7);g.fill();g.beginPath();g.arc(px+52,py+24,4,0,7);g.fill();g.fillStyle='#ff8a00';g.fillRect(px+47,py+23,3,2)},
 juguetes(g,px,py,pw,ph,t){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(px+42,py+62,32,9,0,0,7);g.fill();g.fillStyle='#e0a336';g.beginPath();g.roundRect(px+14,py+30,52,30,6);g.fill();g.fillStyle='#c98b20';g.fillRect(px+14,py+30,52,8);
  g.fillStyle='#ff5d5d';g.beginPath();g.arc(px+28,py+26+Math.sin(t*3)*2,9,0,7);g.fill();g.fillStyle='#fff';g.fillRect(px+19,py+24+Math.sin(t*3)*2,18,3);g.fillStyle='#59a7ff';g.fillRect(px+42,py+14,12,14);g.fillStyle='#5fe0b5';g.beginPath();g.moveTo(px+58,py+30);g.lineTo(px+66,py+14);g.lineTo(px+72,py+30);g.fill()}};
// cuerpo de la mascota haciendo algo: 'fed','sleep','bath','play','' · prog 0..1
function petPose(g,p,x,y,t,act,prog){const kid=p.kind==='bebe',col=(PETS[p.kind]||PETS.perro)[1];let jy=0,sx=1,sy=1;
 if(act==='play'){jy=-Math.abs(Math.sin(t*7))*16;const s=Math.abs(Math.cos(t*7));sy=1-.08*s;sx=1+.08*s}
 if(act==='fed')jy=Math.sin(t*14)*1.6;
 if(act==='sleep'){sy=.94+Math.sin(t*2)*.03;jy=6}
 if(act==='bath')jy=Math.sin(t*6)*2+4;
 // fondo de cada acción
 if(act==='sleep'){g.fillStyle='#8a5cff';g.beginPath();g.ellipse(x,y+22,40,15,0,0,7);g.fill();g.fillStyle='#d9c8ff';g.beginPath();g.ellipse(x,y+20,30,10,0,0,7);g.fill()}
 g.save();g.translate(x,y+jy);g.scale(sx,sy);drawPet(g,p,0,0,t);g.restore();
 const ey=y+jy-20;
 if(act==='sleep'){g.fillStyle=col;g.beginPath();g.arc(x-7,ey,3.6,0,7);g.arc(x+7,ey,3.6,0,7);g.fill();g.strokeStyle='#231a2a';g.lineWidth=2;g.beginPath();g.arc(x-7,ey-1,3,.3,Math.PI-.3);g.moveTo(x+10,ey);g.arc(x+7,ey-1,3,.3,Math.PI-.3);g.stroke();
  g.fillStyle='rgba(255,255,255,.9)';g.font='800 '+(12+((t*1.2)%1)*8)+'px Poppins';g.globalAlpha=1-((t*1.2)%1);g.fillText('Z',x+22+((t*1.2)%1)*14,y-30-((t*1.2)%1)*26);g.globalAlpha=1;
  g.fillStyle='rgba(20,10,60,.5)';g.beginPath();g.moveTo(x+40,y-56);g.arc(x+46,y-56,9,0,7);g.fill();g.fillStyle='#ffe066';g.beginPath();g.arc(x+46,y-56,8,0,7);g.fill();g.fillStyle='rgba(20,10,60,1)';g.beginPath();g.arc(x+50,y-59,7,0,7);g.fill();
  if(kid){g.strokeStyle='#c8a0ff';g.lineWidth=3;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(x+i*12,y+8);g.lineTo(x+i*12,y+30);g.stroke()}}}
 if(act==='fed'){if(kid){g.save();g.translate(x+12,y+jy-10);g.rotate(-.8+Math.sin(t*6)*.08);g.fillStyle='#ffffff';g.beginPath();g.roundRect(-4,0,9,22,4);g.fill();g.fillStyle='#ffe9b0';g.fillRect(-3,8+prog*10,7,13-prog*10);g.fillStyle='#ff7aa8';g.beginPath();g.roundRect(-3,-6,7,7,3);g.fill();g.restore()}
  else{g.fillStyle='#ff9f6e';g.beginPath();g.ellipse(x,y+26,22,8,0,0,7);g.fill();g.fillStyle='#8a5a3c';const n=Math.max(0,Math.round(6*(1-prog)));for(let i=0;i<n;i++){g.beginPath();g.arc(x-10+i*4,y+23,2.6,0,7);g.fill()}}
  if(Math.sin(t*14)>0){g.fillStyle='#231a2a';g.beginPath();g.ellipse(x,ey+10,4,3,0,0,7);g.fill()}
  g.fillStyle='#8a5a3c';for(let i=0;i<3;i++){const q=(t*2+i/3)%1;g.globalAlpha=1-q;g.beginPath();g.arc(x+(i-1)*8,ey+12+q*16,1.8,0,7);g.fill()}g.globalAlpha=1}
 if(act==='bath'){g.fillStyle='#ffffff';g.beginPath();g.roundRect(x-34,y+4,68,26,[4,4,14,14]);g.fill();g.fillStyle='#7fe7ff';g.beginPath();g.roundRect(x-31,y+5,62,8,4);g.fill();
  g.fillStyle='rgba(255,255,255,.95)';for(let i=0;i<9;i++){const q=(t*.8+i*.13)%1;g.globalAlpha=1-q;g.beginPath();g.arc(x-26+i*6.5+Math.sin(t*3+i)*3,y+4-q*48,2.5+(i%3),0,7);g.fill()}g.globalAlpha=1;
  g.fillStyle='rgba(127,231,255,.8)';for(let i=0;i<3;i++){const q=(t*1.6+i/3)%1;g.beginPath();g.arc(x-30+q*-14,y+2-Math.sin(q*3.1)*16,2.2,0,7);g.arc(x+30+q*14,y+2-Math.sin(q*3.1)*16,2.2,0,7);g.fill()}}
 if(act==='play'){if(kid){g.save();g.translate(x+20,y+jy-4);g.rotate(Math.sin(t*16)*.5);g.strokeStyle='#ff4fd8';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.lineTo(8,-12);g.stroke();g.fillStyle='#ffc94d';g.beginPath();g.arc(9,-15,6,0,7);g.fill();g.restore()}
  else{const bx=x+Math.sin(t*3.5)*34,by=y+18-Math.abs(Math.sin(t*7))*30;g.fillStyle='#ff5d5d';g.beginPath();g.arc(bx,by,8,0,7);g.fill();g.fillStyle='#fff';g.fillRect(bx-8,by-1.5,16,3)}}
 if(act&&prog>.75){g.fillStyle='#ff4f8b';for(let i=0;i<3;i++){const q=((prog-.75)*4+i*.25)%1;g.globalAlpha=1-q;g.font='16px sans-serif';g.fillText('❤',x-20+i*18,y-44-q*24)}g.globalAlpha=1}}
// la mascota en la casa usa sus muebles: va a uno, lo usa un rato y luego pasea
function petHouse(g,pet,t){const items=(house&&house.items||[]).filter(i=>Object.values(CARE).includes(i.k));const W=RC*CELL,H=RR*CELL;
 const wander=()=>[W/2+Math.sin(t*.7)*120,H*.55+Math.cos(t*.5)*60];
 if(!items.length){const q=wander();petPose(g,pet,q[0],q[1],t,'',0);return}
 const cyc=12,ph=Math.floor(t/cyc),f=(t%cyc)/cyc,seq=[null].concat(items),it=seq[ph%seq.length];
 if(!it){const q=wander();petPose(g,pet,q[0],q[1],t,'',0);return}
 const act=Object.keys(CARE).find(k=>CARE[k]===it.k),tx=it.x*CELL+40,ty=it.y*CELL+(act==='bath'||act==='sleep'?30:-6),q=wander();
 const m=Math.min(1,f/.25),x=q[0]+(tx-q[0])*m,y=q[1]+(ty-q[1])*m;petPose(g,pet,x,y,t,m>=1?act:'',m>=1?(f-.25)/.75:0)}
// ---- cuidar con animación ----
function careAnim(p,k,done){const cv=$('#petc');if(!cv){done();return}cv.dataset.anim='1';const g=cv.getContext('2d'),t0=performance.now(),D=2600,it=CARE[k],owned=(S.furn||[]).includes(it);
 const lbl={fed:p.kind==='bebe'?'Tomando su biberón…':'Comiendo…',sleep:'Durmiendo…',bath:'Bañándose…',play:'Jugando…'}[k];const st=$('#pet-st');if(st)st.textContent=lbl;
 const sounds={fed:()=>snd(500+Math.random()*200,.05,'triangle',.03),sleep:()=>snd(220,.3,'sine',.02),bath:()=>snd(900+Math.random()*500,.04,'sine',.03),play:()=>snd(600,.06,'square',.03)};let ls=0;
 const lp=now=>{const e=now-t0,pr=Math.min(1,e/D);if(!$('#petc'))return;g.clearRect(0,0,300,220);if(k==='sleep'){g.fillStyle='rgba(20,10,60,'+(.35*Math.sin(pr*Math.PI))+')';g.fillRect(0,0,300,220)}
  g.save();g.translate(150,150);g.scale(2,2);petPose(g,p,0,0,now/1000,k,pr);g.restore();if(e-ls>(k==='sleep'?700:220)){ls=e;sounds[k]()}
  if(e<D)requestAnimationFrame(lp);else{cv.dataset.anim='';if(st)st.textContent=owned?'¡Le encantó! Con su '+FURN[it][0].toLowerCase()+' le dura más':'¡Le encantó!';done()}};requestAnimationFrame(lp)}

// ---- gimnasio con animación ----
function gymScene(k){const el=$('#gym');el.insertAdjacentHTML('afterbegin','<canvas id="gymc" width="600" height="300" style="width:100%;max-width:340px;display:block;margin:4px auto 8px;border-radius:16px;background:linear-gradient(#3a2b4d,#2a1f3a)"></canvas>');
 const G={k,lift:0,tap:0,kick:null,ball:null,res:'',resT:0,state:'',cv:$('#gymc')};const g=G.cv.getContext('2d');
 const arm=(x0,y0,x1,y1,shc,skc)=>{g.strokeStyle=shc;g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo((x0+x1)/2,(y0+y1)/2);g.stroke();g.strokeStyle=SKIN[S.look.skin]||SKIN[0];g.lineWidth=9;g.beginPath();g.moveTo((x0+x1)/2,(y0+y1)/2);g.lineTo(x1,y1);g.stroke();g.fillStyle=skc;g.beginPath();g.arc(x1,y1,6,0,7);g.fill()};
 const shc=SHIRT[S.look.shirt]||SHIRT[0],skc=SKIN[S.look.skin]||SKIN[0];
 const lp=now=>{if(!G.cv.isConnected)return;const t=now/1000;g.clearRect(0,0,600,300);g.fillStyle='#4a3a5c';g.fillRect(0,240,600,60);g.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<6;i++)g.fillRect(i*110,240,50,60);
  if(k==='pot'){G.lift+=(Math.min(1,G.tap)-G.lift)*.25;G.tap=Math.max(0,G.tap-.03);const cx=300,base=246,s=2.4,lift=G.lift;
   drawChar(g,cx,base,s,Object.assign({},S.look,{noArms:1}),t,0,1,'',0);const shY=base-31*s,sw=11.5*s,by=base-80-95*lift;
   arm(cx-sw,shY,cx-38,by,shc,skc);arm(cx+sw,shY,cx+38,by,shc,skc);g.fillStyle='#9aa6b8';g.fillRect(cx-110,by-4,220,8);g.fillStyle='#2b2238';[[-110,-1],[110,1]].forEach(([dx])=>{g.beginPath();g.roundRect(cx+dx-(dx<0?0:18),by-26,18,52,5);g.fill();g.beginPath();g.roundRect(cx+dx-(dx<0?-18:36),by-18,14,36,4);g.fill()});
   if(lift>.6){g.fillStyle='rgba(127,231,255,.9)';for(let i=0;i<2;i++){const q=(t*1.5+i/2)%1;g.beginPath();g.ellipse(cx+(i?24:-24),base-120+q*30,3,5,0,0,7);g.fill()}}}
  if(k==='pun'){const px=150,base=246;drawChar(g,px,base,2.2,S.look,t,0,1,'',0);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(470,120,100,120);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1;for(let i=1;i<8;i++){g.beginPath();g.moveTo(470+i*12.5,120);g.lineTo(470+i*12.5,240);g.moveTo(470,120+i*15);g.lineTo(570,120+i*15);g.stroke()}
   g.fillStyle='rgba(95,224,181,.35)';g.beginPath();g.arc(520,160,22,0,7);g.fill();
   let b=G.ball;if(!b){g.fillStyle='#fff';g.beginPath();g.arc(px+44,base-8,10,0,7);g.fill()}else{const q=Math.min(1,(now-b.t0)/650),x=px+44+(b.tx-px-44)*q,y=base-8+(b.ty-base+8)*q-Math.sin(q*Math.PI)*90;g.fillStyle='#fff';g.beginPath();g.arc(x,y,10,0,7);g.fill();g.fillStyle='#1c1328';g.beginPath();g.arc(x+3,y-2,3,0,7);g.fill();if(q>=1&&b.ok){g.strokeStyle='rgba(255,255,255,'+(.5+.5*Math.sin(now/40))+')';g.lineWidth=3;g.strokeRect(470+Math.sin(now/30)*2,120,100,120)}}}
  if(k==='ref'){const cx=200,base=246,s=2.4;drawChar(g,cx,base,s,Object.assign({},S.look,{noArms:1}),t,0,1,'',0);const shY=base-31*s,sw=11.5*s;const up=G.state==='caught'?1:G.state==='go'?.4:0;
   const hx=cx+40+up*30,hy=shY-10-up*30;arm(cx-sw,shY,hx-6,hy+14,shc,skc);arm(cx+sw,shY,hx+8,hy-4,shc,skc);g.fillStyle='#ff5d5d';g.beginPath();g.arc(hx-6,hy+14,13,0,7);g.arc(hx+8,hy-4,13,0,7);g.fill();
   g.fillStyle=G.state==='go'||G.state==='caught'?'#5fe0b5':'#ff5d5d';g.beginPath();g.arc(540,60,16,0,7);g.fill();g.fillStyle='#2b2238';g.fillRect(534,76,12,40);
   if(G.state==='go'||G.state==='caught'||G.state==='miss'){const q=G.state==='caught'?1:Math.min(1,(now-G.t0)/700),x=540+(hx+30-540)*q,y=110+(hy+4-110)*q;if(G.state!=='miss'||q<1){g.fillStyle='#ffc94d';g.beginPath();g.arc(x,y,12,0,7);g.fill()}}}
  if(G.res){const a=Math.min(1,(now-G.resT)/200);g.globalAlpha=a;g.font='800 40px Poppins';g.textAlign='center';g.fillStyle='#000';g.fillText(G.res,302,62);g.fillStyle=G.resC||'#ffe066';g.fillText(G.res,300,60);g.globalAlpha=1}
  requestAnimationFrame(lp)};requestAnimationFrame(lp);return G}
// ---------- los ladrones (o policías) de la misión de alguien se ven para todos ----------
function npcShare(){const m=MS;if(!m||(m.job!=='policia'&&m.job!=='ladron')||!m.npc)return null;return{k:m.job==='policia'?'l':'p',a:m.npc.slice(0,8).map(n=>[Math.round(n.x),Math.round(n.y),n.dir>0?1:-1,n.mov?1:0,n.st==='rob'?1:0])}}
function npcEnts(c,ents){const dt=Math.min(.05,(performance.now()-(npcEnts.lt||performance.now()))/1000);npcEnts.lt=performance.now();
 OTH.forEach(o=>{const np=o.np;if(!np||!np.a){o.npr=null;return}if(!o.npr||o.npr.length!==np.a.length)o.npr=np.a.map(a=>({x:a[0],y:a[1]}));
  np.a.forEach((a,i)=>{const r=o.npr[i];const k=Math.min(1,dt*8);if(Math.hypot(a[0]-r.x,a[1]-r.y)>300){r.x=a[0];r.y=a[1]}else{r.x+=(a[0]-r.x)*k;r.y+=(a[1]-r.y)*k}if(!vis(r.x,r.y))return;
   const thief=np.k==='l',L={skin:(i*2)%5,shirt:6,hair:i%5,hcol:i%4,acc:'none',sex:0,uni:thief?'ladron':'policia'};
   ents.push([r.y,()=>{drawChar(c,r.x,r.y,1,L,T+r.x,a[3],a[2],'',0);c.font='18px sans-serif';c.textAlign='center';c.fillText(thief?(a[4]?'💰':'🦹'):'🚨',r.x,r.y-64+Math.sin(T*6)*3);
    c.font='700 10px Poppins,sans-serif';c.fillStyle='rgba(255,255,255,.75)';c.fillText(thief?'Ladrón de '+(o.n||'?'):'Policía de '+(o.n||'?'),r.x,r.y+14)}])})})}
// ---------- cambiar el nombre de la mascota o el bebé ----------
function petRename(){if(!S.pet)return;open('<span class="tag">✏️ NOMBRE</span><h2 style="margin-top:8px">¿Cómo se va a llamar?</h2><input id="pr-n" maxlength="12" placeholder="Nombre"><p class="err" id="pr-e"></p><button class="btn" id="pr-go" style="width:100%">Guardar</button><button class="btn alt" id="pr-x" style="width:100%;margin-top:8px">Cancelar</button>');
 $('#pr-n').value=S.pet.name||'';$('#pr-x').onclick=openPet;
 $('#pr-go').onclick=()=>{const n=$('#pr-n').value.trim();if(n.length<2||!/^[\p{L}0-9 ]+$/u.test(n)||isBad(n)){$('#pr-e').textContent='Ponle un nombre bonito (solo letras).';return}S.pet=Object.assign({},S.pet,{name:n});scheduleSave();if(house&&houseOwner===uid)saveHouse();toast('¡Ahora se llama '+n+'!');openPet()}}
// ---------- estelas también en mazmorras, duelos y arena ----------
const myTr=()=>S.tr&&hasTr(S.tr)?S.tr:'';
function dgTrails(g){const d=DG,now=d.t;const dt=Math.min(.05,Math.max(0,now-(d.trT||now)));d.trT=now;d.trp=trailStep(d.trp||[],dt);
 const L=[];const k=myTr();if(k&&!(d.pb&&!d.pb.E[d.pb.me].alive))L.push([k,d.p.x,d.p.y+24,d.p.mov,'me']);
 if(d.net&&d.net.o&&d.net.o.l&&d.net.o.l.tr){const o=d.net.o,q=d.net.sm&&d.net.sm.x!==undefined?d.net.sm:o;L.push([o.l.tr,q.x,q.y+24,o.mv,'o'])}
 if(d.pb)Object.values(d.pb.E).forEach(e=>{if(e.u!==d.pb.me&&e.alive&&e.l&&e.l.tr&&TRAIL[e.l.tr])L.push([e.l.tr,e.x,e.y+24,e.mv,e.u])});
 L.forEach(([k,x,y,mv,key])=>{trailSpawn(k,x,y,mv,dt,'dg'+key,d.trp);if(!mv){g.save();g.translate(x,y);g.scale(1.6,1.6);trailAura(g,k,0,0);g.restore()}});
 g.save();g.translate(0,0);trailDrawNoVis(g,d.trp);g.restore()}
// ---------- botón rápido para subirte o bajarte del vehículo ----------
(()=>{const b=document.createElement('button');b.id='vehq';b.setAttribute('aria-label','Subirme o bajarme del vehículo');
 b.style.cssText='position:absolute;left:12px;bottom:96px;z-index:7;display:none;width:52px;height:52px;border-radius:50%;border:2px solid rgba(255,255,255,.25);background:rgba(28,19,40,.85);font-size:26px;cursor:pointer;touch-action:manipulation';
 b.onclick=e=>{e.stopPropagation();const own=(S.veh||[]).filter(k=>VEH[k]);if(!own.length)return;if(S.vh&&own.includes(S.vh)){S.vhLast=S.vh;S.vh='';toast('🚶 Te bajaste')}else{S.vh=own.includes(S.vhLast)?S.vhLast:own[own.length-1];toast(VEH[S.vh][1]+' ¡A rodar!')}snd(700,.06);scheduleSave();livePublish(true)};
 $('#app').append(b);
 setInterval(()=>{const own=(S.veh||[]).filter(k=>VEH[k]),hd=$('#nav');const show=own.length&&mode==='city'&&!DG&&hd&&getComputedStyle(hd).display!=='none'&&!M.classList.contains('on');b.style.display=show?'block':'none';if(!show)return;const ar=$('#app').getBoundingClientRect(),nr=hd.getBoundingClientRect();b.style.bottom=Math.round(ar.bottom-nr.top+14)+'px';const on=S.vh&&own.includes(S.vh);b.textContent=VEH[on?S.vh:(own.includes(S.vhLast)?S.vhLast:own[own.length-1])][1];b.style.opacity=on?'1':'.5';b.style.borderColor=on?'var(--mint)':'rgba(255,255,255,.25)'},400)})();
// ---------- decoración de lujo (solo la cuenta del creador) ----------
const LUX=[['chimenea',0,0],['planta',2,0],['neon',3,0],['planta',5,0],['estante',6,0],
 ['cama',0,1],['trofeo',2,1],['trono',3,1],['trofeo',5,1],['piano',6,1],['lampara',2,2],['lampara',5,2],
 ['alfombra',2,3],['refri',5,3],['tele',6,3],['lampara',0,4],['cactus',1,4],['juguetes',5,4],['consola',6,4],['arcade',7,4],
 ['cuadro',0,5],['camamasc',1,5],['sofagrande',2,5],['billar',5,5],['jacuzzi',0,6],['arbolito',5,7],['comedero',6,7],['reloj',7,7],
 ['dj',0,8],['tocadiscos',2,8],['pecera',5,8],['cohete',7,8],['cactus',0,9],['tina',6,9],['arbolito',7,9]].map(([k,x,y])=>({k,x,y}));
function luxApply(){if(!house)return;house.items=LUX.filter(i=>FURN[i.k]).map(i=>Object.assign({},i));house.open=true;saveHouse();toast('✨ ¡Casa decorada de lujo!');coin();setTimeout(coin,200)}
function luxMaybe(){if(houseOwner!==uid||!NORANK.includes(uid))return;let done=0;try{done=+localStorage.getItem('oc_lux1')||0}catch(e){}
 if(!done){try{localStorage.setItem('oc_lux1','1')}catch(e){}luxApply()}
 setTimeout(()=>{const el=$('#hctl');if(el&&!$('#h-lux'))el.insertAdjacentHTML('beforeend','<button class="btn alt" id="h-lux" style="width:100%;margin-top:8px">✨ Poner decoración de lujo</button>');const b=$('#h-lux');if(b)b.onclick=luxApply},50)}
// lo que te dieron en el servidor (skins, vehículos, mascota…) se junta con lo de tu celular en vez de borrarse
function srvMerge(v){if(!v)return;const U=(a,b)=>{const r=(a||[]).slice();(b||[]).forEach(x=>{if(!r.includes(x))r.push(x)});return r};if(v.pg&&v.pg.bz)S.bz=U(S.bz,v.pg.bz);
 ['owned','veh','cp','pacc','dex','pcl'].forEach(k=>{if(v[k])S[k]=U(S[k],v[k])});
 if(v.prem)S.prem=v.prem;if(v.pet&&!S.pet)S.pet=v.pet;
 if(v.rpg&&S.rpg){['weaps','armrs','sk'].forEach(k=>{if(v.rpg[k])S.rpg[k]=U(S.rpg[k],v.rpg[k])})}
 if(typeof hud==='function')hud()}
// ---------- si sale una versión nueva del juego, se actualiza sola (evita jugar con una versión vieja guardada en caché) ----------
(()=>{let mine=0;try{mine=+new URL(import.meta.url).searchParams.get('v')||0}catch(e){}if(!mine)return;let asked=0;
 const check=async()=>{try{const h=await fetch('index.html?'+Date.now(),{cache:'no-store'}).then(r=>r.text());const m=h.match(/game\.js\?v=(\d+)/);const v=m?+m[1]:0;if(v>mine&&!asked){asked=1;
   const go=()=>{
   // aviso con cuenta regresiva de 5 minutos: nadie pierde lo que está haciendo; si estás en una mazmorra o partido, espera a que termines
   const doIt=()=>{toast('🔄 Actualizando… guardando tu progreso');(async()=>{backupNow();try{await Promise.race([flushSave(),new Promise(r=>setTimeout(r,25000))])}catch(e){}backupNow();setTimeout(()=>location.replace(location.pathname+'?v='+v),600)})()};
   const end=Date.now()+5*60000;const bar=document.createElement('div');bar.id='upd-bar';bar.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 54px);transform:translateX(-50%);z-index:9998;background:rgba(28,19,40,.95);border:2px solid var(--gold,#ffc94d);color:#fff;border-radius:14px;padding:8px 12px;font:700 13px Poppins,sans-serif;display:flex;gap:10px;align-items:center;max-width:94vw;box-shadow:0 6px 20px rgba(0,0,0,.4)';
   bar.innerHTML='<span id="upd-t"></span><button id="upd-now" style="border:0;border-radius:10px;padding:6px 10px;background:var(--gold,#ffc94d);color:#1c1328;font:800 12px Poppins,sans-serif;cursor:pointer">Actualizar ya</button>';document.body.append(bar);
   let waiting=false;bar.querySelector('#upd-now').onclick=()=>{if(DG||FUT){toast('Termina tu partida y se actualiza solo');return}bar.remove();doIt()};
   const tick=()=>{const left=Math.max(0,end-Date.now()),busy=DG||FUT;const T=bar.querySelector('#upd-t');if(!T)return;
    if(left>0){T.textContent='🔄 ¡Nueva actualización! El juego se actualiza en '+Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0')+' · termina lo que estás haciendo';setTimeout(tick,1000);return}
    if(busy){T.textContent='🔄 Actualización lista: se aplica en cuanto termines tu partida';setTimeout(tick,2000);return}
    bar.remove();doIt()};
   toast('🔄 ¡Nueva actualización! El juego se actualiza en 5 minutos');snd(880,.12);setTimeout(()=>snd(1320,.14),150);tick()};go()}}catch(e){}};
 setTimeout(check,8000);setInterval(check,120000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})})();
// en tu casa la ciudad de atrás queda tapada
(()=>{const st=document.createElement('style');st.textContent='#modal:has(#room){background:rgba(10,5,18,.94)}';document.head.append(st)})();

/* ======================= v41: FASE 1 — RECOLECCIÓN, TALLER, POCIONES, GUÍA Y NOVEDADES ======================= */
// ---------- materiales nuevos (se guardan como botín y se pueden vender) ----------
Object.assign(LOOT,{madera:['Madera',3],roble:['Madera de roble',8],resina:['Resina',6],flor:['Flor silvestre',4],baya:['Bayas',3],piedra:['Piedra',2],carbon:['Carbón',5],cuarzo:['Cuarzo',35],diamante:['Diamante en bruto',90],hongo:['Hongo brillante',12],
 p_vida:['Poción de vida',15],p_fuerza:['Poción de fuerza',25],p_vel:['Poción de velocidad',20],p_escudo:['Poción de escudo',30],p_suerte:['Poción de suerte',40]});
const MATS=['madera','roble','resina','flor','baya','piedra','carbon','hierro','oro','cuarzo','diamante','hongo'];
// ---------- herramientas ----------
const TOOLS={h:['Hacha','🪓'],p:['Pico','⛏️']};
const TLV=[['De piedra',0,{}],['De hierro',800,{madera:20,piedra:15,hierro:6}],['De oro',3000,{roble:15,hierro:15,oro:6}],['De diamante',9000,{roble:20,oro:12,cuarzo:8,diamante:2}]];
const tl=k=>(S.prem||[]).includes('tl_cel')?5:Math.max(1,((S.tl||{})[k])|0);
// ---------- armas y armaduras que solo se craftean ----------
Object.assign(WEAP,{
 c_hacharoble:['Hacha de roble',300,24,.55,84,'#a0703c','m','kb'],
 c_arcoroble:['Arco de roble',600,24,.50,560,'#c0843c','r','flecha'],
 c_lanzacuarzo:['Lanza de cuarzo',1500,36,.50,116,'#e8d8ff','m','','hielo','frz'],
 c_hachamagma:['Hacha de magma',2500,50,.65,90,'#ff5a1f','m','','fuego','burn'],
 c_baston:['Bastón de cristal',3000,32,.50,520,'#bfefff','r','magia','hielo','frz'],
 c_espadiamante:['Espada de diamante',4000,60,.42,92,'#9ff6ff','m','wide','rayo','zap']});
Object.assign(WDESC,{});
const WALIAS={c_hacharoble:'hacha',c_arcoroble:'arco',c_lanzacuarzo:'lanza',c_hachamagma:'hacha',c_baston:'varita',c_espadiamante:'espada'};
Object.assign(ARMR,{c_roble:['Armadura de roble',300,6,'#a0703c'],c_cuarzo:['Armadura de cuarzo',2000,13,'#e8d8ff'],c_obsidiana:['Armadura de obsidiana',6000,22,'#3a2b4d']});
const CRAFT_W={c_hacharoble:{roble:15,resina:5,hierro:3},c_arcoroble:{roble:12,resina:8,flor:4},c_lanzacuarzo:{cuarzo:8,roble:10,hierro:10},c_hachamagma:{magma:10,carbon:15,hierro:15},c_baston:{cuarzo:10,roble:8,esencia:3},c_espadiamante:{diamante:5,oro:10,cuarzo:6}};
const CRAFT_A={c_roble:{roble:20,resina:10},c_cuarzo:{cuarzo:12,hierro:15,piedra:20},c_obsidiana:{magma:15,carbon:20,diamante:3}};
// ---------- pociones ----------
const POT={p_vida:['❤️','Recupera 50% de tu vida',{baya:3,flor:2},20],p_fuerza:['💪','+40% de daño por 30 s',{hongo:2,magma:1,hierro:2},40],p_vel:['💨','+35% de velocidad por 30 s',{flor:3,ala:2},35],p_escudo:['🛡️','Recibes la mitad de daño por 20 s',{piedra:5,cuarzo:1,resina:2},50],p_suerte:['🍀','+50% de botín por 60 s',{hongo:3,cuarzo:2,gema:1},70]};
// ---------- utilidades de materiales ----------
const have=k=>(S.loot||{})[k]|0;
const canPay=req=>Object.entries(req).every(([k,n])=>have(k)>=n);
const payMats=req=>{const L=Object.assign({},S.loot||{});Object.entries(req).forEach(([k,n])=>{L[k]=(L[k]|0)-n;if(L[k]<=0)delete L[k]});S.loot=L};
const reqHtml=req=>Object.entries(req).map(([k,n])=>'<span style="color:'+(have(k)>=n?'var(--mint)':'var(--coral)')+'">'+(LOOT[k]?LOOT[k][0]:k)+' '+have(k)+'/'+n+'</span>').join(' · ');
const upLv=k=>((S.up||{})[k])|0;

// ======================= BOSQUE, MINA Y CUEVA =======================
const GZ={
 bosque:{n:'🌲 Bosque',floor:['#3f7d3a','#467f40'],wall:'#24421f',light:'255,240,180',dark:0,
  nodes:[['arbol',90,190],['roble',260,150],['arbol',440,210],['arbusto',200,300],['arbol',140,400],['roble',410,420],['arbusto',350,330],['arbol',90,640],['arbusto',480,540],['roble',300,620],['arbol',460,720],['arbusto',220,770]]},
 mina:{n:'⛏️ Mina',floor:['#5b4a3c','#625040'],wall:'#2a2018',light:'255,200,120',dark:0,
  nodes:[['roca',100,180],['hierro',260,160],['roca',440,190],['carbon',180,320],['oro',400,330],['roca',100,480],['hierro',300,470],['carbon',460,500],['roca',200,640],['oro',420,660],['hierro',120,760],['roca',330,770]]},
 cueva:{n:'🦇 Cueva profunda',floor:['#2a2238','#30283f'],wall:'#120c1a',light:'190,170,255',dark:.88,
  nodes:[['cuarzo',110,190],['hongo',260,240],['cuarzo',440,170],['hongo',140,420],['diamante',300,360],['cuarzo',450,460],['hongo',380,620],['cuarzo',150,640],['diamante',300,760],['hongo',470,760]]}};
// tipo: [nombre, golpes, herramienta, nivel mínimo, minutos para volver, botín]
const NODE={arbol:['Árbol',4,'h',1,4,[['madera',3,5],['resina',0,1]]],roble:['Roble',6,'h',2,6,[['roble',2,3],['resina',1,2]]],arbusto:['Arbusto',1,'h',1,3,[['flor',1,2],['baya',1,3]]],
 roca:['Roca',4,'p',1,4,[['piedra',3,5],['carbon',0,1]]],carbon:['Veta de carbón',4,'p',1,5,[['carbon',2,4]]],hierro:['Veta de hierro',5,'p',1,6,[['hierro',2,3]]],oro:['Veta de oro',6,'p',2,10,[['oro',1,2]]],
 cuarzo:['Cristal de cuarzo',6,'p',3,12,[['cuarzo',1,2]]],diamante:['Veta de diamante',9,'p',4,25,[['diamante',1,1]]],hongo:['Hongos brillantes',1,'h',1,5,[['hongo',1,3]]]};
const gKey=(z,i)=>'oc_gn_'+uid+'_'+z+'_'+i;
const gReady=(z,i)=>{let t=0;try{t=+localStorage.getItem(gKey(z,i))||0}catch(e){}return Date.now()>=t};
function openGather(){const tH=tl('h'),tP=tl('p'),lv=rp().lvl;
 const DESC={bosque:'madera, roble, flores, bayas, ámbar y madera ancestral',mina:'piedra, carbón, hierro, oro, plata y obsidiana',cueva:'cuarzo, diamantes, hongos, amatista y mithril'};
 open('<span class="tag">⛏️ RECOLECCIÓN</span><h2 style="margin-top:8px">Bosque, mina y cueva</h2><p class="soft">Junta materiales para craftear armas, armaduras y pociones en el Taller. Lo que talas o minas vuelve a salir en unos minutos. Los pisos de abajo tienen materiales mejores… y monstruos más duros.</p>'
 +'<div class="rk"><div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span>🪓</span><span>Hacha '+TLV[tH-1][0].toLowerCase()+'</span></div><div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span>⛏️</span><span>Pico '+TLV[tP-1][0].toLowerCase()+'</span></div></div>'
 +['bosque','mina','cueva'].map(b=>'<div class="lbl" style="margin-top:10px">'+GZ[b].n+' · <span class="soft" style="font-weight:600">'+DESC[b]+'</span></div>'+gFloors(b).map(([k,z])=>{const lock=lv<(z.lvl||1);return '<button class="btn'+(z.fl>1?' alt':'')+'" data-z="'+k+'" style="width:100%;margin-top:6px'+(lock?';opacity:.55':'')+'">'+(lock?'🔒 ':'')+'Piso '+(z.fl||1)+(z.fl>1?' · '+z.sub:'')+(lock?' · nivel '+z.lvl:'')+(z.en&&!lock?' · ⚠️ '+z.warn:'')+'</button>'}).join('')).join('')
 +'<button class="btn alt" id="g-taller" style="width:100%;margin-top:10px">🔨 Ir al Taller</button>');
 SH.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const z=GZ[b.dataset.z];if(rp().lvl<(z.lvl||1)){toast('🔒 Necesitas nivel '+z.lvl+' para bajar a este piso');return}gatherStart(b.dataset.z)});$('#g-taller').onclick=()=>openCraft('t')}
const gFloors=b=>Object.entries(GZ).filter(([k,z])=>(z.base||k)===b).sort((a,c)=>(a[1].fl||1)-(c[1].fl||1));
function gatherD(z){const Z=GZ[z];return{id:'g_'+z,n:Z.n,gather:z,duel:1,en:[],boss:null,lvl:1,floor:Z.floor,wall:Z.wall,light:Z.light,coins:[1,3],dark:Z.dark}}
function gatherStart(z){startRun(gatherD(z));const d=DG;d.doorOpen=true;d.rooms=1;d.gt={z};gatherZone(z)}
function gatherZone(z){const d=DG;d.D=gatherD(z);d.gt.z=z;d.en=[];d.shots=[];d.dk=null;
 d.gt.nodes=GZ[z].nodes.map(([t,x,y],i)=>({t,x,y,i,hp:NODE[t][1],ok:gReady(z,i)}));
 const Zg=GZ[z];d.gt.rsp=Zg.rsp||25;if(z==='cueva'){for(let i=0;i<4;i++)addEnemy(i%2?'murcielago':'arana',80+Math.random()*400,120+Math.random()*500,1+rp().lvl*.05,0)}
 if(Zg.en){for(let i=0;i<Zg.enN;i++)gSpawn(Zg,80+Math.random()*400,120+Math.random()*420)}
 setMusic(z==='cueva'||Zg.en?'dungeon':'city');msg(GZ[z].n);$('#dg-info').textContent=GZ[z].n;
 let bar=$('#g-zones');if(!bar){bar=document.createElement('div');bar.id='g-zones';bar.style.cssText='position:absolute;top:40px;left:0;right:0;display:flex;gap:6px;justify-content:center';d.ov.append(bar)}
 const zb=GZ[z].base||z;bar.style.flexWrap='wrap';bar.innerHTML=['bosque','mina','cueva'].map(k=>'<button class="pill" data-gz="'+k+'" style="border:0;font:700 12px Poppins;color:var(--ink);cursor:pointer;'+(k===zb?'background:var(--gold);color:#1c1328':'')+'">'+GZ[k].n+'</button>').join('')+'<span style="flex-basis:100%;height:0"></span>'+gFloors(zb).map(([k,v])=>'<button class="pill" data-gz="'+k+'" style="border:0;font:700 11px Poppins;color:var(--ink);cursor:pointer;'+(k===z?'background:#b37bff;color:#fff':'')+(rp().lvl<(v.lvl||1)?';opacity:.5':'')+'">'+(rp().lvl<(v.lvl||1)?'🔒 ':'')+'Piso '+(v.fl||1)+'</button>').join('');
 bar.onclick=e=>{const b=e.target.closest('[data-gz]');if(b&&rp().lvl<(GZ[b.dataset.gz].lvl||1)){toast('🔒 Necesitas nivel '+GZ[b.dataset.gz].lvl+' para ese piso');return}if(b&&b.dataset.gz!==d.gt.z){d.p.x=d.AW/2;d.p.y=d.AH-140;gatherZone(b.dataset.gz)}}}
function gatherNear(){const d=DG,p=d.p;let best=null,bd=86;d.gt.nodes.forEach(n=>{if(!n.ok)return;const q=Math.hypot(n.x-p.x,n.y-(p.y+10));if(q<bd){bd=q;best=n}});return best}
function gatherSwing(){const d=DG,p=d.p,n=gatherNear();if(!n)return false;const N=NODE[n.t],lv=tl(N[2]);
 p.cd=.42;p.swing=.18;p.face=Math.atan2(n.y-p.y,n.x-p.x);d.tool=N[2]==='h'?'hacha':'martillo';
 if(lv<N[3]){msg('Necesitas '+(N[2]==='h'?'hacha':'pico')+' '+TLV[N[3]-1][0].toLowerCase()+' (Taller)');snd(180,.12,'sawtooth',.04);return true}
 n.hp-=lv;n.shk=.15;d.shake=3;const col=N[2]==='h'?'#c98b5a':n.t==='cuarzo'?'#e8d8ff':n.t==='diamante'?'#9ff6ff':'#9a8a7a';
 for(let i=0;i<6;i++)d.fx.push({x:n.x,y:n.y-20,vx:(Math.random()-.5)*300,vy:-Math.random()*250,t:0,col});
 snd(N[2]==='h'?260:520,.06,N[2]==='h'?'triangle':'square',.05);
 if(n.hp<=0){n.ok=false;try{localStorage.setItem(gKey(d.gt.z,n.i),String(Date.now()+N[4]*60000))}catch(e){}
  const extra=(lv>N[3]?1:0)+(Math.random()<.02*(rp().rec|0)?1:0);N[5].forEach(([k,a,b])=>{let q=a+Math.floor(Math.random()*(b-a+1));if(q>0)q+=extra*(Math.random()<.5?1:0);if(q>0){d.loot[k]=(d.loot[k]||0)+q;dmgNum(n.x,n.y-50-(Math.random()*20),'+'+q+' '+LOOT[k][0],'#5fe0b5')}});
  d.xp+=N[1]*2;coin();for(let i=0;i<12;i++)d.fx.push({x:n.x,y:n.y-20,vx:(Math.random()-.5)*400,vy:(Math.random()-.5)*400,t:0,col})}
 return true}
function gatherTick(dt){const d=DG;{const Zg=GZ[d.gt.z];if(Zg&&Zg.en&&d.state==='play'){d.gt.rsp-=dt;if(d.gt.rsp<=0){d.gt.rsp=Zg.rsp||25;if(d.en.length<Zg.enN){const p=d.p,x=p.x<d.AW/2?d.AW-90:90;gSpawn(Zg,x,120+Math.random()*300)}}}}d.gt.nodes.forEach(n=>{n.shk=Math.max(0,(n.shk||0)-dt);if(!n.ok&&gReady(d.gt.z,n.i)){n.ok=true;n.hp=NODE[n.t][1]}});
 const n=gatherNear(),b=$('#dg-atk');if(b){const want=n?(NODE[n.t][2]==='h'?(n.t==='arbusto'||n.t==='hongo'?'JUNTAR':'TALAR'):'MINAR'):'ATACAR';if(b.textContent!==want)b.textContent=want}
 d.tool=n?(NODE[n.t][2]==='h'?'hacha':'martillo'):null}
function gatherBg(g){const d=DG,zr=d.gt.z,z=(GZ[zr]&&GZ[zr].base)||zr,t=d.t;
 if(z==='bosque'){g.fillStyle='#4a8a42';g.fillRect(0,0,d.AW,d.AH);g.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<60;i++){const x=(i*97)%d.AW,y=(i*173)%d.AH;g.beginPath();g.ellipse(x,y,14,6,0,0,7);g.fill()}
  g.fillStyle='#7a5a3a';g.beginPath();g.moveTo(d.AW/2-40,d.AH);g.quadraticCurveTo(d.AW/2+60,d.AH*.6,d.AW/2-20,0);g.lineTo(d.AW/2+30,0);g.quadraticCurveTo(d.AW/2+110,d.AH*.6,d.AW/2+40,d.AH);g.fill()}
 else if(z==='mina'){g.fillStyle='#5b4a3c';g.fillRect(0,0,d.AW,d.AH);g.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<50;i++){const x=(i*131)%d.AW,y=(i*211)%d.AH;g.beginPath();g.arc(x,y,6+(i%4)*3,0,7);g.fill()}
  g.strokeStyle='#8a6a4a';g.lineWidth=4;g.beginPath();g.moveTo(d.AW/2-14,d.AH);g.lineTo(d.AW/2-14,0);g.moveTo(d.AW/2+14,d.AH);g.lineTo(d.AW/2+14,0);g.stroke();g.fillStyle='#6b4a2a';for(let y=10;y<d.AH;y+=24)g.fillRect(d.AW/2-20,y,40,6)}
 else{g.fillStyle='#231c30';g.fillRect(0,0,d.AW,d.AH);g.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<40;i++){const x=(i*151)%d.AW,y=(i*97)%d.AH;g.beginPath();g.moveTo(x,y);g.lineTo(x+10,y+20);g.lineTo(x-8,y+18);g.fill()}}
 {const Zg=GZ[zr];if(Zg&&Zg.tint){g.fillStyle=Zg.tint;g.fillRect(0,0,d.AW,d.AH)}}
 d.gt.nodes.slice().sort((a,b)=>a.y-b.y).forEach(n=>{const sx=n.shk>0?Math.sin(t*90)*3:0;gNodeDraw(g,n,n.x+sx,n.y,t)});
 const n=gatherNear();if(n){const N=NODE[n.t];g.font='700 13px Poppins';g.textAlign='center';g.fillStyle='rgba(20,12,30,.75)';const txt=N[0]+(tl(N[2])<N[3]?' · necesitas '+(N[2]==='h'?'hacha':'pico')+' '+TLV[N[3]-1][0].toLowerCase():'');const w=g.measureText(txt).width+16;g.beginPath();g.roundRect(n.x-w/2,n.y-112,w,22,10);g.fill();g.fillStyle='#fff';g.fillText(txt,n.x,n.y-96);
  g.fillStyle='rgba(0,0,0,.5)';g.fillRect(n.x-24,n.y-84,48,6);g.fillStyle='#5fe0b5';g.fillRect(n.x-24,n.y-84,48*Math.max(0,n.hp/N[1]),6)}}
function gNodeDraw(g,n,x,y,t){const ok=n.ok;g.save();g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y+6,26,8,0,0,7);g.fill();
 if(n.t==='arbol'||n.t==='roble'||n.t==='ambar'||n.t==='ancestral'){g.fillStyle=n.t==='ancestral'?'#4a3a5a':'#6b4a2a';g.fillRect(x-7,y-30,14,36);if(ok){const c=n.t==='roble'?['#2f6b2a','#3d8a35']:n.t==='ambar'?['#b8752a','#f0a83a']:n.t==='ancestral'?['#2a5a6a','#5fd0c0']:['#3f9a3a','#5bbf4e'];g.fillStyle=c[0];g.beginPath();g.arc(x,y-58,30,0,7);g.arc(x-20,y-44,20,0,7);g.arc(x+20,y-44,20,0,7);g.fill();g.fillStyle=c[1];g.beginPath();g.arc(x-8,y-66,14,0,7);g.fill();if(n.t==='roble'){g.fillStyle='#c98b3a';g.beginPath();g.arc(x+12,y-50,3,0,7);g.arc(x-14,y-40,3,0,7);g.fill()}if(n.t==='ambar'){g.fillStyle='rgba(255,200,80,'+(.6+.3*Math.sin(t*3))+')';g.beginPath();g.ellipse(x+5,y-18,4,6,0,0,7);g.fill()}if(n.t==='ancestral'){g.fillStyle='rgba(150,255,230,'+(.5+.4*Math.sin(t*2+x))+')';[[-14,-60],[12,-48],[2,-74]].forEach(([a,b])=>{g.beginPath();g.arc(x+a,y+b,2.5,0,7);g.fill()})}}else{g.fillStyle='#8a6a4a';g.beginPath();g.ellipse(x,y-30,9,4,0,0,7);g.fill()}}
 else if(n.t==='arbusto'||n.t==='hongo'){if(ok){if(n.t==='arbusto'){g.fillStyle='#3f8a3a';g.beginPath();g.arc(x,y-12,18,0,7);g.arc(x-14,y-6,12,0,7);g.arc(x+14,y-6,12,0,7);g.fill();g.fillStyle='#ff5d8a';[[-8,-16],[6,-20],[12,-8]].forEach(([a,b])=>{g.beginPath();g.arc(x+a,y+b,3.5,0,7);g.fill()});g.fillStyle='#7a5cff';g.beginPath();g.arc(x-12,y-4,3,0,7);g.fill()}
   else{[[-10,0,1],[6,-4,1.3],[14,4,.8]].forEach(([a,b,s])=>{g.fillStyle='#e8e0d0';g.fillRect(x+a-2*s,y+b-10*s,4*s,10*s);g.fillStyle='rgba(120,255,220,'+(.7+.3*Math.sin(t*3+a))+')';g.beginPath();g.ellipse(x+a,y+b-10*s,9*s,6*s,0,Math.PI,0);g.fill()})}}else{g.fillStyle='rgba(255,255,255,.15)';g.beginPath();g.arc(x,y-4,6,0,7);g.fill()}}
 else{const C={roca:['#8a8a8a','#a5a5a5'],carbon:['#4a4a4a','#2b2b2b'],hierro:['#8a7a6a','#d9a080'],oro:['#8a7a6a','#ffc94d'],cuarzo:['#5b4a7a','#e8d8ff'],diamante:['#3a3a4a','#9ff6ff'],plata:['#6a6a76','#e6eef6'],obsidiana:['#1c1424','#7a4aa8'],amatista:['#4a3a6a','#c47bff'],mithril:['#2f3a4a','#9fffe0']}[n.t]||['#888','#aaa'];
  if(ok){g.fillStyle=C[0];g.beginPath();g.moveTo(x-28,y+4);g.lineTo(x-20,y-24);g.lineTo(x+2,y-34);g.lineTo(x+26,y-20);g.lineTo(x+28,y+4);g.closePath();g.fill();
   if(n.t==='cuarzo'||n.t==='diamante'||n.t==='amatista'||n.t==='mithril'||n.t==='obsidiana'){g.fillStyle=C[1];[[-12,-10,8,22],[4,-16,9,28],[16,-6,6,16]].forEach(([a,b,w,h])=>{g.beginPath();g.moveTo(x+a-w/2,y+b+h/2);g.lineTo(x+a,y+b-h/2);g.lineTo(x+a+w/2,y+b+h/2);g.fill()});g.globalCompositeOperation='lighter';g.fillStyle='rgba(200,240,255,'+(.2+.15*Math.sin(t*4))+')';g.beginPath();g.arc(x,y-14,30,0,7);g.fill();g.globalCompositeOperation='source-over'}
   else if(n.t!=='roca'){g.fillStyle=C[1];[[-10,-14],[6,-22],[12,-8],[-2,-4]].forEach(([a,b])=>{g.beginPath();g.arc(x+a,y+b,4,0,7);g.fill()})}
   else{g.fillStyle='rgba(255,255,255,.15)';g.beginPath();g.moveTo(x-16,y-18);g.lineTo(x+2,y-28);g.lineTo(x-2,y-14);g.fill()}}
  else{g.fillStyle='rgba(120,110,100,.6)';[[-10,0],[4,-4],[12,2]].forEach(([a,b])=>{g.beginPath();g.arc(x+a,y+b,5,0,7);g.fill()})}}
 g.restore()}

// ======================= TALLER (CRAFTEO) =======================
function openCraft(tab){tab=tab||'t';const T=[['t','🪓 Herramientas'],['w','⚔️ Armas'],['a','🛡️ Armaduras'],['u','✨ Mejorar'],['p','🧪 Pociones']];
 open('<span class="tag">🔨 TALLER</span><h2 style="margin-top:8px">Craftear</h2><p class="soft">Tienes <b>'+S.coins.toLocaleString('es-MX')+'</b> monedas. Los materiales se consiguen en el Bosque, la Mina, la Cueva y las mazmorras.</p><div class="row" id="cr-t" style="flex-wrap:wrap">'+T.map(([k,n])=>'<button class="opt'+(k===tab?' sel':'')+'" data-t="'+k+'">'+n+'</button>').join('')+'</div><div class="rk" id="cr-l"></div><button class="btn alt" id="cr-g" style="width:100%;margin-top:10px">⛏️ Ir a recolectar</button>');
 $('#cr-t').onclick=e=>{const b=e.target.closest('[data-t]');if(b)openCraft(b.dataset.t)};$('#cr-g').onclick=openGather;
 const L=$('#cr-l'),row=(icon,title,sub,req,coins,btn,id,dis)=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center"><span style="font-size:24px">'+icon+'</span><span><b>'+title+'</b><div class="soft" style="font-size:12px">'+sub+'</div><div style="font-size:12px">'+(req?reqHtml(req):'')+(coins?' · <span style="color:'+(S.coins>=coins?'var(--gold)':'var(--coral)')+'">'+coins.toLocaleString('es-MX')+' 🪙</span>':'')+'</div></span><button class="btn" data-c="'+id+'" style="min-height:40px;padding:2px 12px"'+(dis?' disabled':'')+'>'+btn+'</button></div>';
 if(tab==='t')L.innerHTML=premRow('tl_cel')+Object.entries(TOOLS).map(([k,v])=>{const lv=tl(k);if(lv>=4)return row(v[1],v[0]+' '+TLV[lv-1][0].toLowerCase(),'¡Ya tienes la mejor!',null,0,'Máximo','x',1);const nx=TLV[lv];return row(v[1],v[0]+' '+nx[0].toLowerCase(),(k==='h'?'Talas más rápido y puedes cortar robles':'Minas más rápido y puedes sacar oro, cuarzo y diamantes')+' (ahora: '+TLV[lv-1][0].toLowerCase()+')',nx[2],nx[1],'Craftear','t:'+k,!canPay(nx[2])||S.coins<nx[1])}).join('');
 if(tab==='w')L.innerHTML=Object.entries(CRAFT_W).map(([k,req])=>{const w=WEAP[k],own=rp().weaps.includes(k);return row(w[6]==='r'?'🏹':'⚔️',w[0],'Daño '+w[2]+(w[7]&&WDESC[w[7]]?' · '+WDESC[w[7]]:'')+(w[9]?' · '+EFD[w[9]]:''),own?null:req,own?0:w[1],own?(rp().weap===k?'Equipada':'Equipar'):'Craftear','w:'+k,own?rp().weap===k:(!canPay(req)||S.coins<w[1]))}).join('');
 if(tab==='a')L.innerHTML=Object.entries(CRAFT_A).map(([k,req])=>{const a=ARMR[k],own=rp().armrs.includes(k);return row('🛡️',a[0],'Defensa +'+a[2]*2+'%',own?null:req,own?0:a[1],own?(rp().armr===k?'Puesta':'Ponérmela'):'Craftear','a:'+k,own?rp().armr===k:(!canPay(req)||S.coins<a[1]))}).join('');
 if(tab==='u'){const ws=rp().weaps.filter(k=>WEAP[k]);L.innerHTML='<p class="soft">Cada mejora da +8% de daño a esa arma (hasta +5).</p>'+ws.map(k=>{const lv=upLv(k),w=WEAP[k];if(lv>=5)return row('✨',w[0]+' +5','¡Al máximo!',null,0,'Máx','x',1);const req=lv<2?{hierro:4*(lv+1),piedra:6}:lv<4?{oro:3*(lv),hierro:6}:{cuarzo:4,oro:6},c=200*(lv+1)*(lv+1);return row('✨',w[0]+(lv?' +'+lv:'')+' → +'+(lv+1),'Daño '+Math.round(w[2]*(1+.08*lv))+' → '+Math.round(w[2]*(1+.08*(lv+1))),req,c,'Mejorar','u:'+k,!canPay(req)||S.coins<c)}).join('')}
 if(tab==='p')L.innerHTML=premRow('alq_maestro')+'<p class="soft">En las mazmorras salen como botones a la izquierda. Puedes usar hasta '+(hasP('alq_maestro')?5:3)+' por partida.</p>'+Object.entries(POT).map(([k,v])=>row(v[0],LOOT[k][0]+' (tienes '+have(k)+')',v[1],v[2],v[3],'Preparar','p:'+k,!canPay(v[2])||S.coins<v[3])).join('');
 L.onclick=async e=>{const pb=e.target.closest('[data-pk]');if(pb&&!pb.disabled){buyPack(pb.dataset.pk,pb);return}const b=e.target.closest('[data-c]');if(!b||b.disabled)return;const [ty,k]=b.dataset.c.split(':');if(ty==='x')return;
  if(ty==='t'){const nx=TLV[tl(k)];if(!canPay(nx[2]))return;const ok=await buy(nx[1],()=>{payMats(nx[2]);S.tl=Object.assign({},S.tl||{},{[k]:tl(k)+1})},'¡Tu '+TOOLS[k][0].toLowerCase()+' ahora es '+nx[0].toLowerCase()+'! '+TOOLS[k][1]);if(ok)openCraft('t')}
  if(ty==='w'){const r=rp();if(r.weaps.includes(k)){r.weap=k;hud();scheduleSave();openCraft('w');return}const req=CRAFT_W[k];if(!canPay(req))return;const ok=await buy(WEAP[k][1],()=>{payMats(req);const q=rp();q.weaps=q.weaps.concat([k]);q.weap=k},'⚒️ ¡Crafteaste '+WEAP[k][0]+'!');if(ok)openCraft('w')}
  if(ty==='a'){const r=rp();if(r.armrs.includes(k)){r.armr=k;hud();scheduleSave();openCraft('a');return}const req=CRAFT_A[k];if(!canPay(req))return;const ok=await buy(ARMR[k][1],()=>{payMats(req);const q=rp();q.armrs=q.armrs.concat([k]);q.armr=k},'⚒️ ¡Crafteaste '+ARMR[k][0]+'!');if(ok)openCraft('a')}
  if(ty==='u'){const lv=upLv(k),req=lv<2?{hierro:4*(lv+1),piedra:6}:lv<4?{oro:3*lv,hierro:6}:{cuarzo:4,oro:6},c=200*(lv+1)*(lv+1);if(!canPay(req))return;const ok=await buy(c,()=>{payMats(req);S.up=Object.assign({},S.up||{},{[k]:lv+1})},'✨ ¡'+WEAP[k][0]+' ahora es +'+(lv+1)+'!');if(ok)openCraft('u')}
  if(ty==='p'){const v=POT[k];if(!canPay(v[2]))return;const ok=await buy(v[3],()=>{payMats(v[2]);S.loot=Object.assign({},S.loot,{[k]:have(k)+1})},'🧪 ¡Preparaste '+LOOT[k][0]+'!');if(ok)openCraft('p')}}}

// ======================= POCIONES EN LA MAZMORRA =======================
function potButtons(ov){const d=DG;if(!d||d.pb||(d.D&&d.D.duel&&!d.D.gather))return;const ks=Object.keys(POT).filter(k=>have(k)>0);if(!ks.length)return;d.potUsed=0;
 const box=document.createElement('div');box.id='dg-pot';box.style.cssText='position:absolute;left:10px;bottom:120px;display:flex;flex-direction:column;gap:6px';
 box.innerHTML=ks.map(k=>'<button data-pt="'+k+'" style="width:52px;height:52px;border-radius:14px;border:2px solid rgba(255,255,255,.35);background:rgba(42,29,59,.9);color:#fff;font:800 20px Poppins;position:relative">'+POT[k][0]+'<span style="position:absolute;right:-4px;bottom:-4px;background:var(--gold);color:#1c1328;border-radius:8px;font-size:11px;padding:0 5px">'+have(k)+'</span></button>').join('');
 box.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-pt]');if(!b)return;e.preventDefault();e.stopPropagation();usePot(b.dataset.pt,b)});ov.append(box)}
function usePot(k,b){const d=DG;if(!d||d.state!=='play')return;const mx=hasP('alq_maestro')?5:3;if(d.potUsed>=mx){toast('Máximo '+mx+' pociones por partida');return}if(have(k)<=0)return;
 const L=Object.assign({},S.loot);L[k]--;if(L[k]<=0)delete L[k];S.loot=L;scheduleSave();d.potUsed++;const p=d.p,st=d.st;d.buffs=d.buffs||[];
 if(k==='p_vida'){p.hp=Math.min(p.max,p.hp+p.max*(.5+.3*jobPerk('doctor')));dmgNum(p.x,p.y-80,'+VIDA','#5fe0b5')}
 if(k==='p_fuerza'){st.dmg*=1.4;d.buffs.push({t:30,undo:()=>st.dmg/=1.4,ic:'💪'})}
 if(k==='p_vel'){st.spd*=1.35;d.buffs.push({t:30,undo:()=>st.spd/=1.35,ic:'💨'})}
 if(k==='p_escudo'){const old=st.def;st.def=Math.min(.85,st.def+.5);d.buffs.push({t:20,undo:()=>st.def=old,ic:'🛡️'})}
 if(k==='p_suerte'){d.luck=(d.luck||0)+1;d.buffs.push({t:60,undo:()=>d.luck--,ic:'🍀'})}
 snd(700,.1,'sine',.06);setTimeout(()=>snd(1050,.12,'sine',.05),90);for(let i=0;i<14;i++)d.fx.push({x:p.x,y:p.y-20,vx:(Math.random()-.5)*260,vy:-Math.random()*260,t:0,col:'#b37bff'});
 if(b){const n=have(k);const s=b.querySelector('span');if(n<=0)b.remove();else if(s)s.textContent=n}}
function buffTick(dt){const d=DG;if(!d||!d.buffs)return;d.buffs.forEach(b=>{b.t-=dt;if(b.t<=0&&!b.done){b.done=1;b.undo()}});d.buffs=d.buffs.filter(b=>!b.done);
 const el=$('#dg-buff');const txt=d.buffs.map(b=>b.ic+Math.ceil(b.t)).join(' ');if(!el){if(!txt)return;const e=document.createElement('div');e.id='dg-buff';e.style.cssText='position:absolute;top:40px;left:10px;font:800 13px Poppins;color:#fff;text-shadow:0 2px 4px #000;pointer-events:none';d.ov.append(e)}else el.textContent=txt}

// ======================= GUÍA DEL JUEGO (se arma sola con los datos del juego) =======================
function openGuide(tab){tab=tab||'inicio';const T=[['inicio','🏁 Empezar'],['mazmorras','⚔️ Mazmorras'],['materiales','⛏️ Materiales'],['taller','🔨 Taller'],['armas','🗡️ Armas'],['pociones','🧪 Pociones'],['vacio','🌀 El Vacío'],['historias','💞 Historias'],['razas','🧬 Razas'],['ciudad','🏙️ Ciudad'],['vocaciones','💼 Vocaciones'],['bichos','🐛 Bichos'],['pase','🎟️ Pase'],['secretos','🔍 Secretos'],['eventos','📅 Eventos']];
 open('<span class="tag">📖 GUÍA</span><h2 style="margin-top:8px">Cómo funciona todo</h2><div class="row" id="gu-t" style="flex-wrap:wrap">'+T.map(([k,n])=>'<button class="opt'+(k===tab?' sel':'')+'" data-t="'+k+'">'+n+'</button>').join('')+'</div><div id="gu-b"></div>');
 $('#gu-t').onclick=e=>{const b=e.target.closest('[data-t]');if(b)openGuide(b.dataset.t)};
 const R=(a,b,c)=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr);align-items:start"><span style="font-size:20px">'+a+'</span><span><b>'+b+'</b><div class="soft" style="font-size:12.5px">'+c+'</div></span></div>';
 const lootN=k=>LOOT[k]?LOOT[k][0]:k;let h='';
 if(tab==='inicio')h=R('🕹️','Moverte','Arrastra el dedo en cualquier parte. En compu: flechas o WASD.')+R('⚔️','Lo principal','Mazmorras: peleas, juntas botín, lo vendes por monedas y subes de nivel.')+R('⛏️','Recolectar','En Más → Bosque y Mina juntas materiales para craftear en el Taller.')+R('🪙','Monedas del día','Lo que ganas jugando tiene un tope diario que se reinicia a las '+usT(resetAt())+' (hora de EE. UU.). La barrita de arriba muestra cuánto falta.')+R('🏘️','Barrios','Eres de un barrio-equipo: gana puntos para él en el estadio, la arena y los eventos.')+'<button class="btn alt" id="gu-tuto" style="width:100%;margin-top:8px">Ver el tutorial otra vez</button>';
 if(tab==='mazmorras')h=DUNG.concat([TOWER]).map(D=>{const ens=(D.en||[]).filter(k=>EN[k]);const dr=new Set();ens.concat(D.boss?[D.boss]:[]).forEach(k=>(EN[k].drop||[]).forEach(x=>dr.add(x[0])));return R('🏰',D.n+(D.lvl?' · nivel '+D.lvl+'+':''),(D.waves?'Oleadas infinitas, jefe cada 5. ':'')+(D.tower?'Pisos infinitos, jefe cada 5. ':'')+'Enemigos: '+ens.slice(0,6).map(k=>EN[k].n).join(', ')+(D.boss&&!D.tower?'. Jefe: '+EN[D.boss].n:'')+'. Botín: '+[...dr].map(lootN).join(', ')+'.')}).join('');
 if(tab==='materiales')h='<p class="soft">Dónde sale cada material (Más → Bosque y Mina):</p>'+Object.entries(NODE).map(([k,N])=>R(N[2]==='h'?'🪓':'⛏️',N[0],'Da '+N[5].map(x=>lootN(x[0])).join(' y ')+'. Necesita '+(N[2]==='h'?'hacha':'pico')+' '+TLV[N[3]-1][0].toLowerCase()+'. Vuelve a salir en '+N[4]+' min.')).join('')+R('💰','Vender','Todo se puede vender en Mazmorras → Vender botín, pero conviene guardarlo para craftear.');
 if(tab==='taller')h=R('🪓','Herramientas','Hacha y pico de piedra → hierro → oro → diamante. Mejores herramientas = más rápido y materiales raros.')+R('⚔️','Armas crafteadas','Solo se consiguen en el Taller: '+Object.keys(CRAFT_W).map(k=>WEAP[k][0]).join(', ')+'.')+R('🛡️','Armaduras crafteadas',Object.keys(CRAFT_A).map(k=>ARMR[k][0]).join(', ')+'.')+R('✨','Mejorar armas','Cualquier arma tuya puede subir hasta +5 (+8% de daño cada nivel).');
 if(tab==='armas')h=Object.entries(WEAP).map(([k,w])=>R(w[6]==='r'?'🏹':'⚔️',w[0]+' · daño '+w[2],(WPREM[k]?'Arma legendaria (dinero real) en la Armería.':CRAFT_W[k]?'Se craftea en el Taller.':'Se compra en la Armería por '+w[1].toLocaleString('es-MX')+' monedas.')+(w[7]&&WDESC[w[7]]?' '+WDESC[w[7]]+'.':''))).join('');
 if(tab==='pociones')h=Object.entries(POT).map(([k,v])=>R(v[0],LOOT[k][0],v[1]+'. Receta: '+Object.entries(v[2]).map(([m,n])=>n+' '+lootN(m)).join(', ')+' + '+v[3]+' monedas (Taller → Pociones).')).join('')+R('📌','Uso','En la mazmorra salen a la izquierda. Máximo 3 por partida.');
 if(tab==='ciudad')h=R('💼','Vocaciones','Trabajo: policía, ladrón, bombero, doctor, repartidor y más. Cada una con misiones y su propia experiencia.')+R('🐛','Bichos raros','Atrápalos con redes, súbelos de nivel y pelea en batallas o intercámbialos.')+R('🏠','Tu casa','Decórala con muebles de la Tienda. Las visitas te ven en vivo.')+R('🐶','Mascota o bebé','Adóptalo por 500 monedas. Cuídalo (comida, baño, sueño y juego) y sácalo a pasear. Sus muebles hacen que cada cuidado dure más.')+R('🎨','Arena de pintura','Shooter en vivo de 2 a 4 jugadores, o contra bots.')+R('⚽','Estadio','Penales y fútbol en vivo para ganar puntos para tu barrio.');
 if(tab==='vacio')h=R('🌀','La meta del juego','El Vacío se está tragando el mundo. Ciudad OnlyCrash es el último lugar a salvo. Tu misión: cerrar los portales y liberar los 5 mundos.')+R('⭐','Historia principal','Empieza con Hosias (⭐ sobre su cabeza). Tiene 9 capítulos y no cuenta para el límite de 3 historias pendientes.')+R('🌀','Portal del Vacío','Está en la plaza. Se abre en el capítulo 4. Cada mundo tiene 3 zonas y un Guardián; al vencerlo sellas el portal y se abre el siguiente.')+WORLDS.map(w=>R(w.ic,w.n+' · nivel '+w.lvl+'+',w.story+' Suelta '+w.mat[1]+'.')).join('')+R('🔨','Armas de los mundos','Arco de savia, Cimitarra del desierto, Lanza de escarcha, Sable pirata y Hoja del Corazón: se hacen en el Taller con los materiales de cada mundo.')+R('🧭','Camino del novato','Los jugadores nuevos tienen 13 pasos guiados con flecha dorada hasta el nivel 10.');
 if(tab==='razas')h=Object.values(RACES).map(r=>R(r.ic,r.n+' · '+r.bn,r.d+' Bono por etapa (nivel 1, 15, 35, 60): '+r.b.map(v=>'+'+Math.round(v*100)+'%').join(', ')+'. Subrazas al nivel 35: '+Object.values(r.subs).map(v=>v[0]+' (+'+Math.round(v[3]*100)+'% '+v[4]+')').join(' o ')+'.')).join('')+R('🔄','Cambiar de raza','Cuesta 5,000 monedas y pierdes tu subraza. Lo ves en Más → Mi raza.');
 if(tab==='historias')h=R('💞','Personajes','Hosias, el Abuelo, Mika, David, Valentina, Doña Carmen, Nico, Fofo, Don Herman, Benito y Don Fortuano viven en la ciudad. Los de ❗ tienen un capítulo nuevo para ti.')+R('📜','Historias','8 historias con misiones: juntar cosas, perseguir sombras, llevar materiales o vencer jefes. Algunas solo avanzan de noche 🌙 y tienen giros inesperados.')+R('💬','Amistad','Platica una vez al día (+3) y da un regalo al día (+2 a +10; cada quien tiene cosas favoritas y odiadas). Niveles: Desconocido, Conocido, Amigo, Mejor amigo.')+R('💘','Citas y boda','Con Mika, David, Valentina, Nico o Benito: siendo Mejor amigo puedes tener 1 cita al día (elige lugar y contesta 3 preguntas según su personalidad). Al llegar a 100 de amor, pide matrimonio con un anillo de 2,500 monedas: tu pareja te da +5% de XP y un regalo diario.')+R('👻','Cuentos de terror','Al terminar historias se desbloquean cuentos en Más → Historias y amor → Libro.');
 if(tab==='eventos')h=R('🌍','Jefe Mundial','Tres veces al día en la plaza. Todos le pegan juntos.')+R('✨','Horas de bichos','Salen bichos raros o legendarios.')+R('⚡','Mini eventos','Cada hora: doble XP, lluvia de monedas o fiesta de bichos.')+R('🔌','Apagón','Algunas noches se va la luz: reparen los 4 generadores.')+'<button class="btn alt" id="gu-ev" style="width:100%;margin-top:8px">📅 Ver horarios de hoy</button>';
 h+=guideExtra(tab,R,lootN);
 $('#gu-b').innerHTML='<div class="rk">'+h+'</div>';if($('#gu-tuto'))$('#gu-tuto').onclick=()=>openTuto(0);if($('#gu-ev'))$('#gu-ev').onclick=openEvents}

// ======================= NOVEDADES =======================
const NEWS=[
 ['2026-11-29','⛏️ Recolección, Taller y pociones',['Bosque, Mina y Cueva profunda: tala árboles, mina rocas y vetas, junta flores, bayas y hongos.','Taller: hachas y picos de hierro, oro y diamante; 6 armas y 3 armaduras que solo se craftean; mejora tus armas hasta +5.','Pociones de vida, fuerza, velocidad, escudo y suerte (hasta 3 por partida).','📖 Guía del juego y 📰 Novedades en el menú Más.']],
 ['2026-11-29','🐶 Mascotas, gimnasio y casa',['Muebles para mascotas y bebés (comedero, camita, tinita y juguetes) y animaciones al cuidarlos.','El gimnasio ahora tiene animaciones: pesas, gol y reflejos.','El bebé se pasea en carriola y puedes cambiarle el nombre a tu mascota.','Los ladrones y policías de las misiones ahora los ven todos.']],
 ['2026-11-29','🔫 Shooter, terror y Apagón',['Pistolas con apuntado manual (arrastra ATACAR).','Arena de pintura en vivo (2 a 4 jugadores) o contra bots.','Hospital abandonado (terror con linterna) y Zona infectada (oleadas).','Evento Apagón en la ciudad, reloj de EE. UU. y próximos eventos.','Estelas también en mazmorras, duelos y arena; botón rápido de vehículo.']]];
function newsUnseen(){let s='';try{s=localStorage.getItem('oc_news')||''}catch(e){}return s!==NEWS[0][1]}
function openNews(){try{localStorage.setItem('oc_news',NEWS[0][1])}catch(e){}newsBadge();
 open('<span class="tag">📰 NOVEDADES</span><h2 style="margin-top:8px">Lo nuevo en la ciudad</h2>'+NEWS.map((n,i)=>'<div class="rk" style="'+(i?'opacity:.85':'')+'"><div class="lbl">'+n[1]+' <span class="soft" style="font-size:11px">'+n[0]+'</span></div>'+n[2].map(x=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span>•</span><span style="font-size:13px">'+x+'</span></div>').join('')+'</div>').join('')+'<button class="btn" id="nw-g" style="width:100%">📖 Abrir la guía</button>');$('#nw-g').onclick=()=>openGuide()}
function newsBadge(){const b=document.querySelector('#nav button[data-go="more"]');if(!b)return;let dot=b.querySelector('.nbadge');if(newsUnseen()){if(!dot){dot=document.createElement('i');dot.className='nbadge';dot.style.cssText='position:absolute;top:4px;right:10px;width:10px;height:10px;border-radius:50%;background:#ff4f6b;box-shadow:0 0 0 2px #1c1328';b.style.position='relative';b.append(dot)}}else if(dot)dot.remove()}
setTimeout(newsBadge,3000);
// a los que ya vieron el tutorial, una vez avisarles de lo nuevo
setTimeout(()=>{try{if(mode==='city'&&!DG&&!M.classList.contains('on')&&localStorage.getItem('oc_tuto')&&newsUnseen())toast('📰 ¡Hay novedades! Míralas en Más → Novedades')}catch(e){}},9000);
// ---------- extras de pago (dinero real) de la Fase 1 ----------
TLV.push(['Celestial ✨',0,{}]);
Object.assign(WEAP,{almasw:['Espada del Alma',0,70,.40,98,'#c99bff','m','wide','rayo','zap']});
Object.assign(WPREM,{almasw:['4.99','+15% XP']});
const PREM1={tl_cel:['🌟','Herramientas celestiales','Hacha y pico al máximo nivel (más que diamante): talas y minas de un golpe y sacan +1 material extra. Se pagan una sola vez.','2.99'],alq_maestro:['⚗️','Maestro alquimista','Puedes usar 5 pociones por partida en vez de 3.','1.99']};
const hasP=k=>(S.prem||[]).includes(k);
TUTO.splice(4,0,['⛏️','Recolecta y craftea','En Más → <b>Bosque y Mina</b> talas, minas y juntas materiales. En el <b>Taller</b> creas herramientas, armas, armaduras y pociones que no se venden en ninguna tienda.',null]);
function premRow(k){const v=PREM1[k],own=hasP(k);return '<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center;border:2px solid var(--gold);border-radius:12px;padding:6px"><span style="font-size:24px">'+v[0]+'</span><span><b>'+v[1]+'</b><div class="soft" style="font-size:12px">'+v[2]+'</div></span><button class="btn" data-pk="'+k+'" style="min-height:40px;padding:2px 12px;'+(own?'':'background:linear-gradient(90deg,#ff4fd8,#8a5cff)')+'"'+(own?' disabled':'')+'>'+(own?'¡Ya lo tienes!':'US$'+v[3])+'</button></div>'}

/* ======================= v42: FASE 2 — NIVEL 100, SUERTE Y RECOLECCIÓN, MAZMORRAS II ======================= */
ACH.push(['lv50','Héroe de la ciudad','Llega a nivel 50',s=>rp().lvl>=50,'Héroe'],['lv75','Campeón legendario','Llega a nivel 75',s=>rp().lvl>=75,'Campeón legendario'],['lv100','Inmortal','Llega a nivel 100',s=>rp().lvl>=100,'Inmortal 👑'],
 ['x8','Vencedor del Vacío','Derrota a los 8 jefes corruptos de Mazmorras II',s=>(s.bz||[]).filter(k=>k.startsWith('x_')).length>=8,'Vencedor del Vacío']);
// botín exclusivo del modo difícil
Object.assign(LOOT,{esencia_x:['Esencia corrupta',150],fragmento:['Fragmento del vacío',300]});
// equipo del Vacío (Taller)
Object.assign(WEAP,{c_vacio:['Hoja del Vacío',12000,82,.42,100,'#8a3cff','m','wide','galaxia','zap'],vaciosw:['Guadaña del Rey del Vacío',0,95,.45,110,'#b066ff','m','wide','galaxia','zap']});
WALIAS.c_vacio='espada';Object.assign(WPREM,{vaciosw:['5.99','+15% XP']});
Object.assign(ARMR,{c_vacioarm:['Armadura del Vacío',15000,30,'#6a2cff']});
Object.assign(CRAFT_W,{c_vacio:{fragmento:5,esencia_x:10,diamante:3}});Object.assign(CRAFT_A,{c_vacioarm:{fragmento:6,esencia_x:12,c_obs_req:0}});delete CRAFT_A.c_vacioarm.c_obs_req;
// las 8 mazmorras normales tienen su versión corrupta
const BASE8=['cloaca','mina','boveda','pantano','volcan','cripta','glaciar','abismo'];
BASE8.forEach(id=>{const D=DUNG.find(x=>x.id===id);if(!D||!EN[D.boss])return;const B=EN[D.boss],bk=D.boss+'_x';
 const xl=Math.max(30,D.lvl+25),avg=D.en.reduce((a,k)=>a+(EN[k]?EN[k].hp:100),0)/D.en.length;
 EN[bk]=Object.assign({},B,{n:B.n+' corrupto',hp:Math.round(Math.max(B.hp*4,15000*(1+(xl-30)*.06))),dmg:Math.round(Math.max(B.dmg*2,50+(xl-30)*2)),xp:Math.round(B.xp*1.5),col:shade(B.col,.55),drop:(B.drop||[]).concat([['fragmento',1]])});if(MONX[D.boss])MONX[bk]=MONX[D.boss];
 DUNG.push({id:'x_'+id,n:'💀 '+D.n+' II',lvl:Math.max(30,D.lvl+25),en:D.en,boss:bk,floor:D.floor.map(c=>shade(c,.6)),wall:shade(D.wall,.5),light:'190,80,255',coins:[D.coins[0]*3,D.coins[1]*3],hard:+(2.4*Math.min(5,Math.max(1,150/avg))).toFixed(2),base:id})});
const bzHas=id=>(S.bz||[]).includes(id);
const hardUnlocked=()=>BASE8.every(bzHas)||(S.prem||[]).includes('llave_vacio');
function hardDrops(e){const d=DG;if(!d||!d.D.hard)return;const E=EN[e.k];if(Math.random()<.3*(1+.015*(rp().sue|0)))d.drops.push({x:e.x,y:e.y,k:'esencia_x'});if(E.boss)for(let i=0;i<2;i++)d.drops.push({x:e.x+(i?30:-30),y:e.y,k:'fragmento'})}
// al ganar una mazmorra se guarda que venciste a su jefe
function bzMark(D){if(!D||D.tower||D.waves||D.gather||D.duel)return;if(!bzHas(D.id)){S.bz=(S.bz||[]).concat([D.id]);if(D.id.startsWith('x_'))toast('💀 ¡Venciste a '+EN[D.boss].n+'!');else if(BASE8.every(bzHas))setTimeout(()=>toast('💀 ¡Desbloqueaste las Mazmorras II!'),1500)}}
function hardAura(g){const d=DG;if(!d||!d.D.hard)return;g.save();g.globalCompositeOperation='lighter';d.en.forEach(e=>{const r=e.r*1.6,gr=g.createRadialGradient(e.x,e.y,e.r*.4,e.x,e.y,r);gr.addColorStop(0,'rgba(140,40,255,.25)');gr.addColorStop(1,'rgba(140,40,255,0)');g.fillStyle=gr;g.fillRect(e.x-r,e.y-r,r*2,r*2)});g.restore()}
// extras de pago de la Fase 2
PREM1.llave_vacio=['🗝️','Llave del Vacío','Entra a las Mazmorras II sin tener que vencer antes a los 8 jefes.','2.49'];
NEWS.unshift(['2026-11-29','💀 Mazmorras II y nivel 100',['El nivel máximo sube de 25 a 100, con títulos al llegar a 50, 75 y 100.','Nuevas habilidades: Suerte (más botín y monedas) y Recolección (más materiales).','Mazmorras II: versiones corruptas de las 8 mazmorras, con jefes 4 veces más fuertes, más XP y botín exclusivo (Esencia corrupta y Fragmento del vacío). Se desbloquean al vencer a los 8 jefes normales.','Equipo del Vacío en el Taller: Hoja del Vacío y Armadura del Vacío.']]);

/* ======================= v43: FASE 3 — PERSONAJES, HISTORIAS, AMISTAD Y AMOR ======================= */
// progreso extra en un solo campo "pg" (herramientas, mejoras, jefes vencidos, relaciones e historias)
const PG=()=>{if(!S.pg||typeof S.pg!=='object')S.pg={};return S.pg};
const PGJ=['dly','egg','frm'];// tienen listas dentro de listas (Firestore no las acepta): se guardan como texto
function pgLoad(v){if(!v||typeof v!=='object')return;S.pg=JSON.parse(JSON.stringify(v));PGJ.forEach(k=>{if(typeof S.pg[k]==='string'){try{S.pg[k]=JSON.parse(S.pg[k])}catch(e){delete S.pg[k]}}});if(v.tl)S.tl=v.tl;if(v.up)S.up=v.up;if(v.bz)S.bz=(S.bz||[]).concat(v.bz.filter(x=>!(S.bz||[]).includes(x)))}
function pgOut(){const g=Object.assign({},S.pg||{});delete g.tl;delete g.up;delete g.bz;if(S.tl&&Object.keys(S.tl).length)g.tl=S.tl;if(S.up&&Object.keys(S.up).length)g.up=S.up;if(S.bz&&S.bz.length)g.bz=S.bz;PGJ.forEach(k=>{if(g[k]&&typeof g[k]!=='string')g[k]=JSON.stringify(g[k])});return Object.keys(g).length?g:null}

// ---------- personajes de los videos de @o_nlycrash ----------
// rom: se puede llegar a pareja · tr: rasgos que le gustan (para las citas) · pl: lugar favorito para citas
const VNPC=[
 {id:'hosias',n:'Hosias',r:'El creador de la ciudad',dx:60,dy:230,rom:0,L:{skin:1,shirt:3,hair:0,hcol:0,acc:'lentes',sex:0,pants:1},
  love:['diamante','gema','pastel'],like:['madera','engrane','cafe','libro'],hate:['baba','cola'],
  chat:[['¡Qué onda! Soy Hosias. Yo hice esta ciudad… bueno, con ayuda de todos los vecinos.','¿Ya fuiste a las mazmorras? Las diseñé de noche, con mucho café.','Si ves algo raro en la ciudad, avísame. Últimamente pasan cosas.'],
        ['Tú sí le echas ganas. Eso me gusta.','A veces grabo videos de lo que pasa aquí. Igual y sales en uno.','¿Sabías que el abuelo fue el primer vecino? Llegó antes que las calles.'],
        ['Eres de las personas que hacen que valga la pena esta ciudad.','Te voy a contar un secreto: tengo ideas para mil cosas más. Tú las vas a probar primero.','Cuando la ciudad crezca, quiero una estatua tuya en la plaza. Bueno… una chiquita.']],
  bio:['Hosias es el de la playera azul y los lentes. Un día dibujó un mapa en una servilleta y dijo: "aquí va a vivir gente". Así nació Ciudad OnlyCrash.','Tiene tatuajes de línea en los dos brazos: cada uno es un dibujo de algo que salió mal y le enseñó algo. Dice que el brazo izquierdo ya casi no tiene espacio.','Lo que casi nadie sabe: Hosias le teme a la oscuridad. Por eso puso faroles en toda la ciudad… y por eso el Apagón es el evento que más odia.']},
 {id:'abuelo',n:'El Abuelo',r:'El vecino más antiguo',dx:-420,dy:110,rom:0,L:{skin:2,shirt:5,hair:1,hcol:3,acc:'sombrero',sex:0,pants:2},
  love:['flor','baya','cafe'],like:['madera','hongo','pastel'],hate:['ecto','baba'],
  chat:[['Buenas, mijo. ¿Ya comiste? Uno no pelea bien con la panza vacía.','Estas plantitas las sembré antes de que existiera la ciudad.','En mis tiempos las mazmorras se llamaban sótanos y daban más miedo.'],
        ['Tú me recuerdas a mí de joven: igual de terco.','Riega tus plantas, cuida a tu gente y no le prestes dinero a Don Fortuano.','Si un día escuchas que alguien te llama desde el bosque… no contestes. Hazme caso.'],
        ['Ya eres como de la familia. Tienes un lugar en mi mesa cuando quieras.','Te voy a heredar mi sombrero. Bueno, cuando me compre otro.','Cuídate mucho, mijo. Esta ciudad te necesita más de lo que crees.']],
  bio:['Nadie sabe la edad del Abuelo. Él dice que 70, pero lleva diciendo 70 desde hace muchos años.','Llegó a esta tierra cuando era puro monte. Sembró el primer árbol de la ciudad, y dice que todavía le habla en las noches.','Tuvo un hermano gemelo que se perdió en un pozo cuando eran niños. Nunca lo encontraron. A veces, cuando llueve, el Abuelo se sienta junto al pozo y platica solo… o eso parece.']},
 {id:'mika',n:'Mika',r:'Exploradora hiperactiva',dx:440,dy:90,rom:1,tr:['aventura','risa'],pl:'feria',L:{skin:1,shirt:0,hair:0,hcol:5,acc:'flor',sex:1,pants:6},
  love:['gema','baya','peluche'],like:['hongo','flor','pastel'],hate:['libro','cafe'],
  chat:[['¡Hola! ¡Soy Mika! ¿Te gustan las aventuras? ¡A mí me ENCANTAN!','Esta ranita en mi cabeza se llama Pepa. No la toques, muerde. Es broma. O no.','¿Ya fuiste a la cueva profunda? ¡Vamos! ¡Ahorita!'],
        ['¡Tú y yo deberíamos explorar el mundo entero!','Una vez crucé un río con un remo y una sandía. No preguntes.','Pepa dice que le caes bien. Pepa casi nunca dice eso.'],
        ['Contigo hasta las aventuras aburridas son divertidas… y eso que no existen aventuras aburridas.','¿Sabes qué es lo más emocionante? Que siempre regresas.','Si un día me pierdo en una cueva, sé que tú me vas a encontrar.']],
  bio:['Mika tiene el pelo color turquesa y una flor detrás de la oreja. Siempre trae su chaqueta de lluvia, aunque haga sol.','Pepa, la ranita que vive en su cabeza, la encontró en una expedición. Desde entonces no se separan. Dice que Pepa le avisa cuando hay peligro croando dos veces.','Mika no le tiene miedo a nada… excepto a quedarse quieta. Cuando era niña la castigaban sin salir, y se escapaba por la ventana para ver las estrellas.']},
 {id:'david',n:'David',r:'Inventor tranquilo',dx:280,dy:-440,rom:1,tr:['ciencia','tierno'],pl:'cine',L:{skin:1,shirt:1,hair:2,hcol:1,acc:'lentes',sex:0,pants:4},
  love:['engrane','cuarzo','libro'],like:['hierro','diamante','cafe'],hate:['baba','flor'],
  chat:[['Hola. Perdón, estaba pensando en tornillos.','¿Sabías que con un engrane y una liga puedes hacer casi cualquier cosa?','Tengo los lentes en la frente porque así pienso mejor.'],
        ['Me caes bien. Eres de las pocas personas que no me interrumpe cuando hablo de inventos.','Estoy haciendo algo que va a cambiar la ciudad… o la va a hacer explotar. 50 y 50.','Si quieres te enseño a soldar. Con cuidado.'],
        ['Contigo no tengo que fingir que soy normal. Gracias por eso.','Inventé muchas cosas… pero nunca pude inventar un amigo como tú.','Le puse tu nombre a mi mejor invento. Bueno, le puse “Proyecto 7”, pero en mi cabeza se llama como tú.']],
  bio:['David trae un suéter mostaza con el bolsillo lleno de lápices y un cinturón de herramientas que nunca se quita.','Su primer invento fue un despertador que te lanzaba agua. Funcionó demasiado bien: inundó su cuarto.','Es muy callado porque de niño se burlaban de él por hablar de ciencia. Ahora habla poco… pero cuando confía en alguien, no para.']},
 {id:'valentina',n:'Valentina',r:'Artista soñadora',dx:-320,dy:-220,rom:1,tr:['arte','tierno'],pl:'parque',L:{skin:0,shirt:5,hair:6,hcol:4,acc:'mono',sex:1,pants:6},
  love:['flor','peluche','gema'],like:['pastel','baya','libro'],hate:['hueso','ecto'],
  chat:[['Hola… perdón por las manos llenas de pintura.','Estoy pintando un mural de la ciudad. ¿Quieres salir en él?','De noche no salgo mucho. Tengo mis razones.'],
        ['Me gusta platicar contigo. Siento que puedo pintar con tus colores.','A veces sueño con lugares que no existen y luego los pinto.','Si escuchas que tocan una puerta a las 3:07… no abras. Es un consejo.'],
        ['Te pinté en mi mural. No te digo dónde, búscalo.','Contigo la noche ya no me da tanto miedo.','Eres mi color favorito. Y eso que tengo muchísimos.']],
  bio:['Valentina tiene el pelo lavanda en una trenza de lado, un pincel detrás de la oreja y un overol blanco lleno de manchas de pintura.','Pinta desde que tiene memoria. Su mamá guardaba todos sus dibujos en una caja… hasta el día en que encontró un dibujo que Valentina juraba no haber hecho.','Vive sola desde hace poco. Su única vecina es Doña Carmen, una señora muy amable que siempre le dice lo mismo: “mija, de noche no abras la puerta”.']},
 {id:'carmen',n:'Doña Carmen',r:'La vecina de Valentina',dx:-160,dy:-340,rom:0,L:{skin:2,shirt:4,hair:5,hcol:3,acc:'lentes',sex:1,pants:2},
  love:['flor','cafe','pastel'],like:['baya','libro'],hate:['ala','ecto'],
  chat:[['Buenas, mijo. ¿Has visto a mi niña Valentina? Cuídamela.','En esta calle se escuchan cosas de noche. No hagas caso.','Yo duermo temprano. A las 3 de la mañana uno debe estar dormido.'],
        ['Qué muchacho tan educado. Ya no hay como tú.','Hace muchos años esta calle tenía más casas. Ya casi nadie se acuerda.','Si algún día no me ves… no te preocupes. Aquí sigo.'],
        ['Te quiero como a un nieto. Gracias por visitar a esta vieja.','Hay puertas que nunca hay que abrir. Y hay otras que sí. Tú sabrás cuál es cuál.','Cuando ya no esté, sigue cuidando a mi niña.']],
  bio:['Doña Carmen siempre trae un rebozo morado y unos lentes enormes. Huele a café de olla y a canela.','Conoce la historia de cada casa de la calle. Dice que la casa de Valentina tuvo muchos dueños… y que ninguno duró más de un año.','Nadie en la tienda de la esquina recuerda haberle vendido algo a Doña Carmen. Ni una sola vez.']},
 {id:'nico',n:'Nico',r:'El que escucha voces',dx:540,dy:-160,rom:1,tr:['miedo','musica'],pl:'cine',L:{skin:1,shirt:6,hair:0,hcol:1,acc:'audif',sex:0,pants:0},
  love:['ecto','ala','libro'],like:['hueso','cafe','resina'],hate:['flor','peluche'],
  chat:[['Hola. Perdón si no te escucho bien, traigo los audífonos puestos. Siempre.','No es que me guste la música… es que así no escucho otras cosas.','¿Tú también escuchas que te llaman de noche? ¿No? Qué suerte.'],
        ['Contigo me siento más tranquilo. Eres real, ¿verdad? Es broma. Creo.','Mi mamá dice que no salga al bosque. Pero mi mamá… bueno, ya te contaré.','Me gustan las historias de miedo. Las de verdad dan más miedo que las inventadas.'],
        ['Cuando estoy contigo, me quito los audífonos. Eso significa mucho.','Si algún día te llamo con una voz rara… pregúntame algo que solo tú y yo sepamos.','Ya no tengo tanto miedo. Creo que es por ti.']],
  bio:['Nico siempre trae audífonos y ropa oscura. Se sienta lejos de los árboles y nunca da la espalda al bosque.','Una noche escuchó a su mamá llamándolo desde el bosque. Su mamá estaba dormida en el cuarto de al lado. Desde ese día no se quita los audífonos.','Nico guarda una grabación en su celular: es la voz que lo llamó esa noche. La ha escuchado cientos de veces. Dice que cada vez suena un poquito más cerca.']},
 {id:'fofo',n:'Fofo',r:'Vigilante nocturno',dx:-560,dy:400,rom:0,L:{skin:3,shirt:6,hair:1,hcol:0,acc:'gorra',sex:0,pants:0},
  love:['cafe','pastel','resina'],like:['hierro','madera'],hate:['ecto','ala'],
  chat:[['Buenas. Soy Fofo, el vigilante del centro comercial. Turno de noche.','No me preguntes por el maniquí del pasillo 3.','Llevo tres días sin dormir. Bueno, sin dormir bien.'],
        ['Qué bueno que viniste. De día todo es más bonito.','Las reglas del turno son raras, pero funcionan. Casi siempre.','Una vez el radio me habló con mi propia voz. Lo aventé al bote de basura.'],
        ['Eres el único que me cree. Gracias, de verdad.','Si me ves en el centro comercial pidiéndote ayuda… asegúrate de que soy yo.','Cuando junte para mi casa, te invito a la inauguración. De día.']],
  bio:['Fofo es el vigilante nocturno del centro comercial. Trae su gorra, una linterna vieja y una lista de reglas que no le deja ver a nadie.','Consiguió el trabajo porque nadie más lo quería. El último vigilante renunció un martes a las 3 de la mañana y nunca regresó por su cheque.','Lo que más le asusta no es el maniquí ni las luces. Es que, a veces, cuando llega a su turno, encuentra su café ya servido y todavía caliente.']},
 {id:'herman',n:'Don Herman',r:'Jefe del centro comercial',dx:-440,dy:540,rom:0,L:{skin:1,shirt:5,hair:1,hcol:0,acc:'lentes',sex:0,pants:0},
  love:['oro','cafe','diamante'],like:['libro','engrane'],hate:['baba','hongo'],
  chat:[['Buenas tardes. Don Herman, gerente. ¿Busca trabajo?','Las reglas son las reglas. No las inventé yo, ya estaban cuando llegué.','El centro comercial cierra a las 10. Lo que pase después… no es mi asunto.'],
        ['Usted es responsable. Me cae bien.','Fofo es buen muchacho. Algo distraído, pero bueno.','Llevo 30 años de gerente. Nunca he entrado de noche. Nunca.'],
        ['Si un día necesita trabajo, aquí tiene uno. De día, claro.','Le voy a confesar algo: yo tampoco sé quién escribió las reglas.','Gracias por cuidar a mi gente.']],
  bio:['Don Herman siempre anda de camisa blanca planchada y lentes. Revisa todo dos veces y nunca llega tarde.','Heredó el centro comercial de su padre, junto con una carpeta que decía: "REGLAS DEL TURNO DE NOCHE. NO CAMBIAR NINGUNA".','En 30 años ha tenido 41 vigilantes nocturnos. Tiene sus fotos en una pared de su oficina. En todas las fotos, detrás de ellos, se ve el mismo maniquí.']},
 {id:'benito',n:'Benito',r:'El que cruzó la piscina',dx:640,dy:330,rom:1,tr:['risa','comida'],pl:'restaurante',L:{skin:2,shirt:2,hair:0,hcol:0,acc:'gorra',sex:0,pants:1},
  love:['pastel','choco','oro'],like:['baya','cafe','hueso'],hate:['libro','flor'],
  chat:[['¿Tú no me empujaste, verdad? Perdón, es que todavía no sé quién fue.','Gané un millón de dólares cruzando una piscina con cocodrilos. Pregúntame cómo. No sé.','Ya no me meto ni a la regadera.'],
        ['Tú me caes bien. Tienes cara de no empujar gente.','Me gasté la mitad del millón en tacos. La otra mitad también.','Si Don Fortuano te invita a un concurso, di que no. Créeme.'],
        ['Si algún día gano otro millón, la mitad es tuya. Bueno, un cuarto.','Contigo me río tanto que se me olvidan los cocodrilos.','Eres mi persona favorita de esta ciudad. Y eso que conozco a un cocodrilo muy simpático.']],
  bio:['Benito era un muchacho normal hasta el día del concurso de Don Fortuano: cruzar nadando una piscina con cocodrilos para ganar un millón.','Él no se iba a meter. Estaba viendo el agua cuando… ¡splash! Alguien lo empujó. Nadó por su vida y llegó al otro lado. Ganó.','Cuando Don Fortuano corrió a darle el dinero, Benito solo gritó una cosa: “¿¡QUIÉN ME EMPUJÓ!?”. Desde entonces busca al culpable.']},
 {id:'fortuano',n:'Don Fortuano',r:'El millonario',dx:760,dy:120,rom:0,L:{skin:1,shirt:1,hair:1,hcol:3,acc:'corona',sex:0,pants:0},
  love:['oro','diamante','gema'],like:['perfume','choco'],hate:['baba','cola','hongo'],
  chat:[['¡Ajá! Un nuevo concursante. Bienvenido, bienvenido.','Tengo una piscina, tres cocodrilos y mucho tiempo libre.','El dinero no compra la felicidad… pero compra cocodrilos, que es casi lo mismo.'],
        ['Usted tiene madera de millonario. Bueno, de madera sí tiene.','Estoy preparando un concurso nuevo. Ya verá.','Hosias no me quiso vender la ciudad. Hombre necio. Me cae bien.'],
        ['Usted es de las pocas personas que me habla y no me pide dinero.','Le voy a confesar algo: los cocodrilos no muerden. Están jubilados.','Si algún día hago otro concurso, usted es el juez. Con sueldo.']],
  bio:['Don Fortuano heredó una fortuna y decidió gastarla en lo más importante de la vida: concursos ridículos.','Su concurso más famoso fue el de la piscina con cocodrilos. Lo ganó Benito… aunque nadie sabe quién lo empujó.','Lo que nadie sabe es que Don Fortuano creció muy pobre. Hace los concursos para que alguien más tenga la suerte que él nunca tuvo.']}];
const VN=id=>VNPC.find(v=>v.id===id);
const VS={npcs:null,items:[],sh:null,hold:0,said:0};
// regalos que se compran con monedas
const CGIFT={cafe:['☕','Café',60],ramo:['💐','Ramo de flores',120],choco:['🍫','Chocolates',180],libro:['📚','Libro',200],pastel:['🎂','Pastel',250],peluche:['🧸','Peluche',350],perfume:['🌸','Perfume',600]};
const giftName=k=>CGIFT[k]?CGIFT[k][0]+' '+CGIFT[k][1]:(LOOT[k]?LOOT[k][0]:k);

// ---------- relaciones ----------
const rel=id=>{const R=PG().rel||{};return R[id]||[0,0,0,0,0]};// [afinidad, día plática, día regalo, día cita, citas hoy]
function relSet(id,a){const g=PG();g.rel=Object.assign({},g.rel||{});g.rel[id]=a;scheduleSave()}
const aff=id=>rel(id)[0]|0;
const spouse=()=>PG().sp||'';
function affAdd(id,n){const v=VN(id),a=rel(id).slice(),cap=v.rom?100:80;const before=stage(id);a[0]=Math.max(0,Math.min(cap,(a[0]|0)+n));relSet(id,a);const af=stage(id);
 if(af!==before&&n>0)setTimeout(()=>{toast('💞 '+v.n+' ahora es: '+af);snd(1046,.15);snd(1318,.2)},400);return a[0]}
function stage(id){const v=VN(id),a=aff(id);if(spouse()===id)return v.L.sex?'Esposa 💍':'Esposo 💍';if(a<10)return 'Desconocido';if(a<30)return 'Conocido';if(a<55)return 'Amigo';if(a<80)return 'Mejor amigo';if(!v.rom)return 'Familia';return a<100?(v.L.sex?'Enamorada 💗':'Enamorado 💗'):'Pareja ❤️'}
const stIdx=id=>{const a=aff(id);return a<30?0:a<55?1:2};
function relXP(){return spouse()?(hasP('anillo_lux')?1.10:1.05):1}
const datesMax=()=>hasP('cita_vip')?3:1;

// ---------- historias (arcos con capítulos) ----------
// obj.t: talk (habla con otro NPC) · find (junta cosas cerca) · mat (lleva materiales) · chase (atrapa algo que huye) · boss (vence un jefe) · none
const ARCS={
 hosias:{n:'La ciudad de Hosias',ic:'🏙️',npc:'hosias',tit:'s_hos',ch:[
  {talk:['¡Hey! Necesito tu ayuda con algo raro.','Alguien está dejando notas por la ciudad que dicen: “ESTA CIUDAD ES MÍA”.','Encuentra las 3 notas antes de que las vea más gente.'],obj:{t:'find',n:3,e:'📜',txt:'Junta las 3 notas misteriosas'},end:['Mira la letra… es cursiva, con tinta dorada.','Solo conozco a una persona que escribe con pluma de oro… Don Fortuano.'],xp:90,c:100},
  {talk:['Ve con Don Fortuano y pregúntale por las notas.','Pero con cuidado: si te ofrece un concurso, di que no.'],obj:{t:'talk',npc:'fortuano',txt:'Habla con Don Fortuano',lines:['¿Notas? ¿Yo? ¡Jajaja! Yo compro cosas, no rayo paredes.','Aunque… sí le ofrecí a Hosias un millón por su ciudad. Me dijo que no.','¿Quiere saber quién anda de noche por ahí? Pregúntele al Abuelo. Ese viejo lo ve todo desde su jardín.']},xp:90,c:100},
  {by:'abuelo',night:1,talk:['Sí, mijo, anoche vi a alguien con gorra y una lata de pintura.','Caminaba rapidito… ¡mira, ahí va otra vez! ¡Atrápalo!'],obj:{t:'chase',e:'👤',txt:'Atrapa a la sombra con gorra',lines:['¡Es Beto, el de la gorra!','“¡Perdón, perdón! Yo solo pegaba las notas… Hosias me pagó para hacerlo.”','¿¡Hosias!?']},xp:120,c:120},
  {talk:['…Ok. Me cachaste.','Yo le pagué a Beto para pegar las notas.','Quería saber si alguien en esta ciudad de verdad se preocupaba por ella. Y tú fuiste el único que hizo algo.','A partir de hoy eres el Guardián de la ciudad. Toma, te lo ganaste.'],obj:{t:'none'},xp:200,c:250,twist:1}]},
 abuelo:{n:'Las plantas del Abuelo',ic:'🌿',npc:'abuelo',tit:'s_abu',tale:'pozo',ch:[
  {talk:['Mijo, alguien se está comiendo mis plantitas.','Amanecen todas mordidas. Tráeme 5 flores del bosque para volver a sembrar.'],obj:{t:'mat',m:{flor:5},txt:'Lleva 5 flores al Abuelo (Bosque y Mina)'},end:['¡Qué bonitas! Ahora vamos a cachar al culpable.','Vuelve de noche, que de día no sale.'],xp:80,c:90},
  {night:1,talk:['Shhh… ¿escuchas? Algo se mueve entre las macetas.','Busca huellas por aquí cerquita.'],obj:{t:'find',n:4,e:'👣',txt:'Busca las 4 huellas'},end:['Huellas chiquitas… con cuatro dedos.','No es un ratón, mijo. Esto camina parado.'],xp:100,c:100},
  {night:1,talk:['¡Ahí está! ¡Ese arbusto se está moviendo solo! ¡Atrápalo!'],obj:{t:'chase',e:'🌿',txt:'Atrapa al arbusto que camina',lines:['¡Es Canelo, el perrito de Tomás, disfrazado de hojas!','Trae una maceta en el hocico… y detrás de él huye el ratón más gordo que has visto en tu vida.']},end:['Canelo no se comía mis plantas… ¡las estaba salvando del ratón!','Ese perro tiene más corazón que mucha gente.','Ven, siéntate. Te voy a contar algo que me pasó de joven, junto al pozo…'],xp:160,c:180,twist:1}]},
 valentina:{n:'3:07 a. m.',ic:'🚪',npc:'valentina',tit:'s_val',tale:'307',horror:1,ch:[
  {talk:['Hace una semana alguien toca mi puerta a las 3:07 de la madrugada.','Siempre a la misma hora. Cuando abro… no hay nadie.','¿Me ayudas? Pregúntale a Doña Carmen si vio algo.'],obj:{t:'talk',npc:'carmen',txt:'Pregúntale a Doña Carmen',lines:['Ay, mijo… yo duermo como piedra, no escucho nada.','Pero dile a mi niña una cosa: que no abra.','Nunca. A las 3:07. Nunca.']},xp:90,c:100},
  {night:1,talk:['Ya casi son las 3… quédate conmigo.','Busca si dejaron algo afuera de la puerta.'],obj:{t:'find',n:3,e:'✉️',txt:'Busca las 3 cartas sin remitente'},end:['Las cartas están dirigidas a Doña Carmen…','Pero tienen fecha de hace 10 años.'],xp:110,c:110},
  {night:1,talk:['Fui a devolverle las cartas a Doña Carmen.','Su casa está vacía. Llena de polvo. El de la tienda dice que se mudó hace 10 años.','Entonces… ¿con quién platicamos todos los días?','¡Mira! Una señora va caminando hacia esa casa. ¡Alcánzala!'],obj:{t:'chase',e:'👵',txt:'Alcanza a la señora del rebozo',lines:['La señora voltea. Es Doña Carmen. Sonríe.','“Gracias por cuidar a mi niña.”','“Yo era la que tocaba la puerta… para que nunca abriera a lo que viene a las 3:08.”','Y desaparece.']},end:['…Ya no voy a abrir la puerta. Nunca.','Gracias por quedarte conmigo. De verdad.'],xp:180,c:200,twist:1}]},
 nico:{n:'La voz de mamá',ic:'🎧',npc:'nico',tit:'s_nic',tale:'voz',horror:1,ch:[
  {night:1,talk:['Anoche escuché a mi mamá llamarme desde el bosque.','Pero mi mamá estaba dormida en el cuarto de al lado.','Ve a buscar de dónde vienen los susurros. Yo… yo te espero aquí.'],obj:{t:'find',n:3,e:'🔊',txt:'Sigue los 3 susurros'},end:['¿Lo escuchaste? Dicen mi nombre…','…con la voz de MI mamá. Algo la está copiando.'],xp:110,c:110},
  {lvl:10,talk:['Dicen que esa cosa le teme a la luz.','Tráeme 4 resinas del bosque para hacer antorchas.'],obj:{t:'mat',m:{resina:4},txt:'Lleva 4 resinas a Nico'},end:['Listo. Esta noche la buscamos.'],xp:100,c:100},
  {night:1,talk:['¡Ahí! ¡Dos ojos entre los árboles! ¡Ve con la antorcha!'],obj:{t:'chase',e:'👁️',txt:'Alcanza a los ojos del bosque',lines:['La criatura se encoge con la luz. Es flaca, altísima, sin cara.','Abre la boca… y habla con TU voz:','“Nico, ven. Soy yo. Tu amigo.”','Y se pierde entre los árboles.']},end:['…Espera.','Si ya aprendió tu voz…','¿cómo sé que el que me está hablando ahora eres tú?'],xp:200,c:200,twist:1}]},
 fofo:{n:'Turno de noche',ic:'🔦',npc:'herman',tit:'s_fof',tale:'turno',horror:1,ch:[
  {lvl:5,talk:['Necesito alguien que acompañe a Fofo en el turno de noche.','Las reglas son fáciles: no mires el maniquí del pasillo 3, apaga la luz del baño a las 2…','…y si escuchas tu nombre, no contestes. Ve con Fofo.'],obj:{t:'talk',npc:'fofo',txt:'Preséntate con Fofo',lines:['¿Te mandó Don Herman? Qué bueno… ya no quería estar solo.','Las reglas están pegadas en la puerta. Léelas bien.']},xp:80,c:90},
  {by:'fofo',night:1,talk:['Primera ronda.','Alguien dejó linternas tiradas por todos lados. Júntalas antes de que se apaguen.'],obj:{t:'find',n:4,e:'🔦',txt:'Junta las 4 linternas'},end:['Bien… oye, ¿notaste que el maniquí se movió?','No lo mires. Regla número uno.'],xp:110,c:110},
  {by:'fofo',night:1,talk:['Oye… hay una regla 7 en la hoja.','Está escrita con mi letra. Pero yo no la escribí.','Dice: “Si Fofo te pide ayuda, no es Fofo”.','…Ayúdame a preguntarle a Don Herman. Por favor.'],obj:{t:'talk',npc:'herman',txt:'Pregúntale a Don Herman por la regla 7',lines:['¿Regla 7? Solo hay 6 reglas. Siempre han sido 6.','¿Y cuál Fofo?','Fofo renunció ayer en la tarde.','Hoy entró usted solo al turno.']},xp:200,c:200,twist:1}]},
 benito:{n:'¿Quién empujó a Benito?',ic:'🐊',npc:'benito',tit:'s_ben',ch:[
  {talk:['Gané un millón cruzando la piscina con cocodrilos de Don Fortuano…','…¡pero alguien me empujó! ¡Y quiero saber quién!','Busca pistas por aquí.'],obj:{t:'find',n:3,e:'🔍',txt:'Busca 3 pistas del empujón'},end:['A ver… una chancla mojada, un bigote postizo y… ¿una dentadura?','¿Quién usa dentadura?'],xp:90,c:100},
  {talk:['Don Fortuano estaba ahí ese día. Ve a preguntarle.'],obj:{t:'talk',npc:'fortuano',txt:'Interroga a Don Fortuano',lines:['¡Yo no fui! Yo estaba contando billetes.','Pero a mi lado había un viejito muy emocionado gritando “¡ese es mi muchacho!”.','Traía sombrero. Y le faltaban dientes.']},xp:90,c:100},
  {talk:['Sombrero… sin dientes… ¡ya sé quién es!','Ve tú, que a mí me da pena.'],obj:{t:'talk',npc:'abuelo',txt:'Habla con el Abuelo',lines:['…Ok, sí fui yo.','Ese muchacho llevaba media hora viendo el agua. ¡Alguien tenía que darle un empujoncito!','Y mira: ganó un millón. De nada.','Ahora devuélveme mi dentadura.']},end:[],xp:180,c:220,twist:1}]},
 mika:{n:'El mapa de Pepa',ic:'🐸',npc:'mika',tit:'s_mik',ch:[
  {talk:['¡Ayuda! ¡Pepa, mi ranita, saltó de mi cabeza y se fue!','Es verde y salta rapidísimo. ¡Atrápala!'],obj:{t:'chase',e:'🐸',txt:'Atrapa a Pepa',lines:['¡La atrapaste!','Pepa trae algo en la boca… un papel viejo enrollado.']},end:['¡Es un mapa! ¡Tiene una X en la cueva profunda!','¡Esto es lo más emocionante que me ha pasado HOY!'],xp:90,c:100},
  {lvl:8,talk:['Para una expedición de verdad necesitamos provisiones.','Tráeme 3 hongos y 3 bayas.'],obj:{t:'mat',m:{hongo:3,baya:3},txt:'Lleva 3 hongos y 3 bayas a Mika'},end:['¡Perfecto! ¡Vámonos de aventura!'],xp:100,c:100},
  {talk:['Según el mapa, el tesoro está repartido en 4 lugares por aquí.','¡Sigue las X!'],obj:{t:'find',n:4,e:'💎',txt:'Encuentra los 4 tesoros del mapa'},end:['¡Son gemas de verdad!','Espera… atrás del mapa dice algo: “Para Mika, de tu mamá. Sabía que algún día lo ibas a encontrar.”','…Este mapa lo dibujó mi mamá cuando yo era bebé. Pepa lo guardó todo este tiempo.'],xp:180,c:250,twist:1}]},
 david:{n:'El radar de David',ic:'📡',npc:'david',tit:'s_dav',ch:[
  {talk:['Estoy armando un radar que detecta cosas bajo la ciudad.','Me faltan piezas: 5 de mineral de hierro y 3 engranes.'],obj:{t:'mat',m:{hierro:5,engrane:3},txt:'Lleva 5 hierros y 3 engranes a David'},end:['¡Funciona!','Y marca algo enorme moviéndose debajo de la ciudad… por la mina.'],xp:90,c:100},
  {lvl:12,talk:['Necesito cuarzo para el cristal del radar. Así veré qué es.'],obj:{t:'mat',m:{cuarzo:3},txt:'Lleva 3 cuarzos a David'},end:['Ya se ve mejor… es grande, tiene muchas patas y está debajo de la Mina abandonada.'],xp:110,c:120},
  {talk:['Ve a la Mina abandonada y vence a lo que vive ahí abajo.','Yo te sigo con el radar. Desde aquí. Bien lejos.'],obj:{t:'boss',d:'mina',txt:'Vence al jefe de la Mina abandonada'},end:['¡El radar ya no marca nada!','…Espera. Ahora marca algo justo detrás de ti.','Ah, no. Eres tú. Perdón, lo calibré con tu olor.'],xp:220,c:220,twist:1}]}};
const ARCK=Object.keys(ARCS);
const styI=a=>((PG().sty||{})[a])|0;// capítulos terminados
const arcDone=a=>styI(a)>=ARCS[a].ch.length;
const QMAX=3;// máximo de historias pendientes a la vez
const qList=()=>{const v=PG().sq;return Array.isArray(v)?v:v&&v.a?[v]:[]};
const curQ=()=>qList()[0]||null;// la que sigues (flecha morada)
const qOf=a=>qList().find(x=>x.a===a)||null;
function qSet(L){PG().sq=L.length?L:null;scheduleSave()}
function qTrack(a){const L=qList(),q=L.find(x=>x.a===a);if(!q)return;qSet([q].concat(L.filter(x=>x!==q)));VS.items=[];VS.sh=null}
function qDrop(a){qSet(qList().filter(x=>x.a!==a));VS.items=[];VS.sh=null}
function chGiver(a,i){const C=ARCS[a].ch[i];return C.by||ARCS[a].npc}
function chNeed(a,i){const C=ARCS[a].ch[i];if(!C)return 'fin';if(C.wo&&!wdOpen(WN(C.wo))&&!wdSt(C.wo))return wdWhy(C.wo);if(C.lvl&&rp().lvl<C.lvl)return 'Nivel '+C.lvl;if(C.night&&LIGHT>0)return 'De noche 🌙';return ''}
function arcFor(id){// capítulo disponible (o en curso) que da este NPC
 const L=qList(),mine=L.filter(q=>chGiver(q.a,q.i)===id);const ok=mine.find(q=>q.ok);if(ok)return ok.a;const run=mine.find(q=>!chNeed(q.a,q.i));if(run)return run.a;
 let lock=mine[0]?mine[0].a:null;for(const a of ARCK){const i=styI(a);if(i<ARCS[a].ch.length&&chGiver(a,i)===id&&!qOf(a)){if(!chNeed(a,i))return a;if(!lock)lock=a}}return lock}

// ---------- cuentos de terror (se desbloquean con las historias) ----------
const TALES={
 pozo:['🕳️','El pozo del Abuelo',['Cuando el Abuelo tenía 9 años, él y su hermano gemelo jugaban a gritar dentro de un pozo seco para escuchar el eco.','Un día, su hermano gritó su nombre dentro del pozo… y el eco no regresó con su voz. Regresó con la voz del Abuelo.','Su hermano se asomó para ver quién le contestaba. Y ya no salió.','El Abuelo lo esperó toda la noche junto al pozo. A las 3 de la mañana, escuchó desde abajo: “Ya voy, hermano. Ya casi aprendo a caminar como tú.”','Por eso el Abuelo tapó el pozo con una piedra. Y por eso, cuando llueve, se sienta encima. Para que no se mueva.']],
 '307':['🚪','3:07 a. m.',['Doña Carmen vivió sola en esa calle muchos años. Cada noche, a las 3:08, algo tocaba la puerta de la casa de enfrente.','La familia que vivía ahí siempre abría. Siempre. Y cada año, la casa quedaba vacía.','Una noche, Doña Carmen cruzó la calle a las 3:07 y tocó primero. Cuando la familia abrió, les dijo: “No abran a lo que viene después de mí.”','Esa familia se salvó. Doña Carmen no regresó a su casa.','Dicen que por eso sigue tocando. Un minuto antes. Para que nadie abra a las 3:08.']],
 voz:['🎧','La voz de mamá',['Las criaturas que imitan voces no tienen voz propia. Necesitan robarla.','Primero escuchan. Semanas, meses. Aprenden cómo dices “mamá”, cómo dices “ven”, cómo dices tu nombre.','Después llaman. Al principio desde lejos. Luego más cerca. Luego desde la ventana.','Nico aprendió la regla: si una voz conocida te llama de noche, pregúntale algo que solo esa persona sepa.','La última vez que lo hizo, la voz se quedó callada un rato… y luego contestó bien.']],
 turno:['🔦','La regla número 7',['El centro comercial tiene 6 reglas para el turno de noche. Todos los vigilantes las memorizan.','Pero cada vigilante, tarde o temprano, encuentra una regla 7 escrita con su propia letra.','Nadie recuerda haberla escrito. Siempre dice algo distinto. Siempre tiene sentido demasiado tarde.','El último vigilante encontró esta: “Si lees esto, ya llevas tres noches en el turno. Tú solo empezaste uno.”','Don Herman jura que nunca ha contratado a nadie para más de una noche.']],
 foto:['📷','La foto de la plaza',['Hosias tomó una foto de la plaza para un video. Salieron todos los vecinos sonriendo.','Al revisarla, contó las caras: 23. Pero en la plaza solo había 22 personas.','La cara de más estaba al fondo, junto al farol. Sonreía igual que todos.','Hosias amplió la foto. La cara no estaba mirando a la cámara.','Estaba mirando a la persona que veía la foto.']],
 vecino:['🏚️','El vecino 0',['En el registro de la ciudad hay una lista con todos los vecinos que se han mudado aquí. Tú también estás.','Pero la lista no empieza en el número 1. Empieza en el 0.','El vecino 0 no tiene nombre, ni casa, ni barrio. Solo una fecha: el día en que se fundó la ciudad.','Hosias dice que es un error del sistema.','El Abuelo dice que no. Que el vecino 0 ya estaba aquí antes de que llegara nadie. Y que todavía elige quién se puede quedar.']]};
const taleOpen=k=>{if(k==='foto')return ARCK.filter(arcDone).length>=3;if(k==='vecino')return ARCK.every(arcDone);const a=ARCK.find(x=>ARCS[x].tale===k);return a?arcDone(a):false};

// historias cortas de los vecinos de las misiones (se desbloquean al ayudarlos)
const QBIO={lupita:'Doña Lupita vende tamales desde que llegó a la ciudad. Michi, su gato, apareció un día en su puerta en plena tormenta… y desde entonces cada vez que llueve se escapa, como si buscara algo.',
 pancho:'Don Pancho fue bombero 30 años. Su rodilla mala es de cuando sacó a tres niños de un incendio. Nunca lo cuenta; dice que se cayó de la bici.',
 rosy:'Rosy tiene la florería más bonita del barrio. Lo que pocos saben es que Don Pancho le manda un pastel cada semana desde hace años… y ella nunca le ha dicho que es alérgica al betún.',
 beto:'Beto es el hermano mayor de cinco. Defiende a todos los niños del barrio porque a él nadie lo defendió. Y sí: es el de la gorra que pegaba notas por la ciudad.',
 tomas:'Don Tomás perdió la vista de un ojo hace años, por eso no ve bien dónde se mete Canelo. Canelo es, en realidad, el que lo cuida a él.'};

// ---------- NPCs en la ciudad ----------
function vnInit(){if(VS.npcs)return;VS.npcs=VNPC.map(v=>{let x=CX+v.dx,y=CY+v.dy;if(!okPos(x,y)){const p=freeNear(x,y,180);x=p[0];y=p[1]}return{id:v.id,x,y,t:Math.random()*9,x0:x,y0:y}})}
const vnPos=id=>VS.npcs&&VS.npcs.find(n=>n.id===id);
const vnShown=id=>!(id==='carmen'&&arcDone('valentina')&&LIGHT>0);// tras la historia, Doña Carmen solo sale de noche
function vnSpawnFind(q){const C=ARCS[q.a].ch[q.i],g=vnPos(chGiver(q.a,q.i));VS.items=[];const left=C.obj.n-(q.p|0);for(let k=0;k<left;k++){const p=freeNear(g.x+(Math.random()-.5)*800,g.y+(Math.random()-.5)*800,220);VS.items.push({x:p[0],y:p[1],e:C.obj.e})}}
function vnSpawnChase(q){const C=ARCS[q.a].ch[q.i],g=vnPos(chGiver(q.a,q.i));const p=freeNear(g.x+(Math.random()<.5?-1:1)*650,g.y+(Math.random()-.5)*500,250);VS.sh={x:p[0],y:p[1],e:C.obj.e,run:0,t:0}}
function vnTick(dt){if(mode!=='city')return;vnInit();VS.npcs.forEach(n=>{n.t+=dt});const q=curQ();
 if(q&&!q.ok){const C=ARCS[q.a].ch[q.i];
  if(C.obj.t==='find'){if(!VS.items.length)vnSpawnFind(q);VS.items=VS.items.filter(it=>{if(Math.hypot(P.x-it.x,P.y-it.y)<42){q.p=(q.p|0)+1;coin();burst(it.x,it.y-20,'#ffc94d');const left=C.obj.n-q.p;toast(it.e+' '+(left>0?'¡Encontraste una! Faltan '+left:'¡Ya están todas! Regresa con '+VN(chGiver(q.a,q.i)).n));if(left<=0){q.ok=1;scheduleSave()}return false}return true})}
  if(C.obj.t==='chase'){if(!VS.sh)vnSpawnChase(q);const s=VS.sh;s.t+=dt;const d=Math.hypot(P.x-s.x,P.y-s.y);
   if(d<220&&d>40){const a=Math.atan2(s.y-P.y,s.x-P.x)+Math.sin(s.t*3)*.6,sp=(s.run<7?165:90),nx=s.x+Math.cos(a)*sp*dt,ny=s.y+Math.sin(a)*sp*dt;if(okPos(nx,ny)){s.x=nx;s.y=ny;s.run+=dt}else s.run+=dt*2}
   if(d<46){VS.sh=null;q.ok=1;scheduleSave();snd(1200,.1);burst(s.x,s.y-30,'#b37bff');setTimeout(()=>vnLines(chGiver(q.a,q.i),C.obj.lines,()=>{if(!C.end||!C.end.length)chFinish();else toast('Regresa con '+VN(chGiver(q.a,q.i)).n)},s.e+' ¡LO ATRAPASTE!'),200)}}}
 // frases sueltas cuando pasas cerca
 VS.said-=dt;if(VS.said<=0&&!M.classList.contains('on')){VS.said=18+Math.random()*14;const n=VS.npcs.filter(n=>vnShown(n.id)&&Math.hypot(P.x-n.x,P.y-n.y)<260)[0];if(n){const v=VN(n.id),L=v.chat[stIdx(n.id)];SAY['vn_'+n.id]={m:L[Math.floor(Math.random()*L.length)],t:Date.now()}}}}
function vnMark(id){const L=qList(),a=arcFor(id);if(L.some(q=>q.ok&&chGiver(q.a,q.i)===id))return'✅';if(L.some(q=>!q.ok&&ARCS[q.a].ch[q.i].obj.t==='talk'&&ARCS[q.a].ch[q.i].obj.npc===id))return'❓';
 if(L.some(q=>!q.ok&&chGiver(q.a,q.i)===id&&['mat','boss'].includes(ARCS[q.a].ch[q.i].obj.t)&&(ARCS[q.a].ch[q.i].obj.t==='mat'?canPay(ARCS[q.a].ch[q.i].obj.m):bzHas(ARCS[q.a].ch[q.i].obj.d))))return'✅';
 if(L.some(q=>!q.ok&&chGiver(q.a,q.i)===id&&objDone(ARCS[q.a].ch[q.i].obj)))return'✅';
 if(a&&!qOf(a)&&!chNeed(a,styI(a))&&(a==='vacio'||_qLen()<QMAX))return a==='vacio'?'⭐':'❗';if(rel(id)[1]!==DAYN())return'💬';return''}
function vnEnts(c,ents){if(mode!=='city'||!VS.npcs)return;VS.npcs.forEach(n=>{if(!vnShown(n.id)||!vis(n.x,n.y))return;const v=VN(n.id);
  ents.push([n.y,()=>{const dir=P.x>=n.x?1:-1;drawChar(c,n.x,n.y,1,v.L,n.t,0,dir,v.n,0);sayDraw(c,n.x,n.y,'vn_'+n.id);
   const mk=spouse()===n.id?'💍':vnMark(n.id);if(mk){c.font=(mk==='💬'?'16px':'22px')+' sans-serif';c.textAlign='center';c.globalAlpha=mk==='💬'?.75:1;c.fillText(mk,n.x,n.y-92+Math.sin(T*5)*4);c.globalAlpha=1}}])});
 VS.items.forEach(it=>{if(!vis(it.x,it.y))return;ents.push([it.y,()=>{c.save();c.globalAlpha=.35+.25*Math.sin(T*4);c.fillStyle='#ffe27a';c.beginPath();c.ellipse(it.x,it.y,20,7,0,0,7);c.fill();c.restore();c.font='22px sans-serif';c.textAlign='center';c.fillText(it.e,it.x,it.y-8+Math.sin(T*4+it.x)*4)}])});
 if(VS.sh&&vis(VS.sh.x,VS.sh.y)){const s=VS.sh;ents.push([s.y,()=>{c.save();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(s.x,s.y,16,5,0,0,7);c.fill();c.font='34px sans-serif';c.textAlign='center';c.fillText(s.e,s.x,s.y-10-Math.abs(Math.sin(s.t*10))*8);c.restore()}])}}
function vnTargets(){const q=curQ();if(!q)return[];const C=ARCS[q.a].ch[q.i];if(!q.ok&&chNeed(q.a,q.i)){if(C.wo){const p=ptPos();return[[p.x,p.y]]}return[]}if((C.obj.t==='world'||C.obj.t==='zone')&&!q.ok&&!objDone(C.obj)){const p=ptPos();return[[p.x,p.y]]}if(q.ok||C.obj.t==='mat'||C.obj.t==='boss'){const g=vnPos(chGiver(q.a,q.i));return g?[[g.x,g.y]]:[]}
 if(C.obj.t==='talk'){const g=vnPos(C.obj.npc);return g?[[g.x,g.y]]:[]}if(C.obj.t==='find')return VS.items.map(i=>[i.x,i.y]);if(C.obj.t==='chase'&&VS.sh)return[[VS.sh.x,VS.sh.y]];return[]}
function vnArrow(c){if(mode!=='city'||MS)return;let best=null,bd=1e9;vnTargets().forEach(t=>{const d=Math.hypot(t[0]-P.x,t[1]-P.y);if(d<bd){bd=d;best=t}});if(!best)return;
 const sx=W/2+(best[0]-cam.x)*zoom,sy=H/2+(best[1]-cam.y)*zoom;if(sx>30&&sx<W-30&&sy>120&&sy<H-110)return;
 const a=Math.atan2(sy-H/2,sx-W/2),r=Math.min(W/2-36,(H/2-110));c.save();c.translate(W/2+Math.cos(a)*r,H/2+Math.sin(a)*Math.min(r,H/2-120));c.rotate(a);c.fillStyle='rgba(179,123,255,.95)';c.beginPath();c.moveTo(22,0);c.lineTo(-10,-14);c.lineTo(-4,0);c.lineTo(-10,14);c.fill();c.restore()}
function vnAct(){if(mode!=='city'||!VS.npcs)return null;let n=null,bd=70;VS.npcs.forEach(x=>{if(!vnShown(x.id))return;const d=Math.hypot(P.x-x.x,P.y-x.y);if(d<bd){bd=d;n=x}});if(!n)return null;
 return{id:'vn'+n.id,label:'💬 Hablar con '+VN(n.id).n,fn:()=>vnOpen(n.id)}}

// ---------- diálogo tipo novela (con retrato) ----------
function portrait(id,sel,mood){const c=$(sel);if(!c)return;const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);drawChar(g,c.width/2,c.height-12,2.2,VN(id).L,mood?1:0,0,1,'',0)}
function vnLines(id,lines,after,tag){const v=VN(id);vnTalk({name:v.n,L:v.L,lines,after,tag:tag||''})}

// ---------- panel del personaje ----------
function heartBar(id){const a=aff(id),v=VN(id),cap=v.rom?100:80;return '<div style="height:12px;border-radius:8px;background:rgba(255,255,255,.12);overflow:hidden"><div style="height:100%;width:'+Math.round(a/cap*100)+'%;background:linear-gradient(90deg,#ff7aa8,#ff4f6b)"></div></div><div class="soft" style="font-size:12px;text-align:center;margin-top:2px">'+stage(id)+' · '+a+'/'+cap+'</div>'}
function vnOpen(id){const v=VN(id),r=rel(id),d=DAYN(),a=arcFor(id),q=a?qOf(a):null;
 // si vienes por una misión de "habla con…"
 {const tq=qList().find(x=>!x.ok&&ARCS[x.a].ch[x.i].obj.t==='talk'&&ARCS[x.a].ch[x.i].obj.npc===id);if(tq){const C=ARCS[tq.a].ch[tq.i];tq.ok=1;vnLines(id,C.obj.lines,()=>chFinish(tq),'❓ '+ARCS[tq.a].n.toUpperCase());return}}
 const can={talk:r[1]!==d,gift:r[2]!==d,date:v.rom&&aff(id)>=55&&(r[3]!==d||(r[4]|0)<datesMax()),prop:v.rom&&aff(id)>=100&&!spouse()};
 let sb='';if(a){const i=q&&q.a===a?q.i:styI(a),need=chNeed(a,i),act=q&&q.a===a;sb='<button class="btn" id="vn-s" style="width:100%;margin-top:6px;'+(need&&!act?'opacity:.6':'background:linear-gradient(90deg,#b37bff,#ff4fd8)')+'">'+ARCS[a].ic+' Historia: '+esc(ARCS[a].n)+' · cap. '+(i+1)+(act?(q.ok?' ✅ Entregar':' (en curso)'):need?' · 🔒 '+need:' ❗')+'</button>'}
 open('<span class="tag">💞 '+esc(v.r.toUpperCase())+'</span><canvas id="vn-c" width="200" height="220" style="width:100px;height:110px;display:block;margin:0 auto"></canvas><h2 style="margin:2px 0;text-align:center">'+esc(v.n)+'</h2>'+heartBar(id)+sb+
  '<div class="row" style="margin-top:8px"><button class="btn alt" id="vn-t" '+(can.talk?'':'disabled')+'>💬 Platicar'+(can.talk?'':' ✓')+'</button><button class="btn alt" id="vn-g" '+(can.gift?'':'disabled')+'>🎁 Regalar'+(can.gift?'':' ✓')+'</button></div>'+
  (v.rom?'<div class="row" style="margin-top:6px"><button class="btn alt" id="vn-d" '+(can.date?'':'disabled')+'>💘 Invitar a una cita'+(aff(id)<55?' (Mejor amigo)':can.date?'':' ✓')+'</button></div>':'')+
  (can.prop?'<button class="btn" id="vn-p" style="width:100%;margin-top:6px;background:linear-gradient(90deg,#ffc94d,#ff7aa8)">💍 Pedir matrimonio</button>':'')+
  (spouse()===id?'<p class="soft" style="text-align:center;font-size:12px">💍 Tu pareja te da +'+(hasP('anillo_lux')?10:5)+'% de XP en todo · <a href="#" id="vn-x" style="color:var(--soft)">separarse</a></p>':'')+
  '<button class="btn alt" id="vn-b" style="width:100%;margin-top:6px">📖 Conocer su historia</button>');
 portrait(id,'#vn-c');
 if($('#vn-s'))$('#vn-s').onclick=()=>storyTalk(id,a);
 $('#vn-t').onclick=()=>{const L=v.chat[stIdx(id)],x=rel(id).slice();x[1]=d;relSet(id,x);const before=aff(id);affAdd(id,3);
  vnLines(id,[L[Math.floor(Math.random()*L.length)]],()=>{if(spouse()===id){const M2=['madera','flor','baya','piedra','hongo','hierro'],k=M2[Math.floor(Math.random()*M2.length)];S.loot=Object.assign({},S.loot||{});S.loot[k]=(S.loot[k]|0)+2;scheduleSave();toast('💍 '+v.n+' te regaló 2 '+LOOT[k][0])}else toast('💞 +3 amistad con '+v.n);vnOpen(id)})};
 $('#vn-g').onclick=()=>giftOpen(id);if($('#vn-d'))$('#vn-d').onclick=()=>dateOpen(id);if($('#vn-p'))$('#vn-p').onclick=()=>propose(id);
 if($('#vn-x'))$('#vn-x').onclick=e=>{e.preventDefault();if(!confirm('¿Seguro que quieres separarte de '+v.n+'? Su amor bajará a Mejor amigo.'))return;PG().sp='';const x=rel(id).slice();x[0]=60;relSet(id,x);toast('💔 Te separaste de '+v.n);vnOpen(id)};
 $('#vn-b').onclick=()=>openBook('p',id)}
function giftOpen(id){const v=VN(id),mats=Object.keys(S.loot||{}).filter(k=>(S.loot[k]|0)>0&&LOOT[k]&&!POT[k]);
 const fav=k=>v.love.includes(k)?' ❤️':v.like.includes(k)?' 🙂':'';
 open('<span class="tag">🎁 REGALO PARA '+esc(v.n.toUpperCase())+'</span><p class="soft" style="font-size:13px">Un regalo al día. A cada quien le gustan cosas distintas: descubre qué le encanta.</p><div class="lbl">Comprar y regalar</div><div class="grid" id="gf-c">'+
  Object.entries(CGIFT).map(([k,g])=>'<button class="item" data-k="'+k+'" style="border:0;cursor:pointer;color:var(--ink)"><div style="font-size:28px">'+g[0]+'</div><b style="font-size:13px">'+g[1]+'</b><div class="soft" style="font-size:12px">🪙 '+g[2]+'</div></button>').join('')+
  '</div><div class="lbl">De tus materiales</div><div class="grid" id="gf-m">'+(mats.length?mats.map(k=>'<button class="item" data-k="'+k+'" style="border:0;cursor:pointer;color:var(--ink)"><b style="font-size:13px">'+esc(LOOT[k][0])+'</b><div class="soft" style="font-size:12px">tienes '+S.loot[k]+'</div></button>').join(''):'<p class="soft">Aún no tienes materiales. Consíguelos en mazmorras o en Bosque y Mina.</p>')+'</div><button class="btn alt" id="gf-b" style="width:100%">Volver</button>');
 const give=k=>{const x=rel(id).slice();x[2]=DAYN();relSet(id,x);const p=v.love.includes(k)?10:v.like.includes(k)?5:v.hate.includes(k)?-4:2;affAdd(id,p);
  const said=p>=10?'¡¿Para mí?! ¡Me encanta! Es justo lo que quería.':p>=5?'¡Qué detalle! Gracias.':p<0?'Eh… gracias… supongo. No es lo mío.':'Gracias, muy amable.';
  snd(p>0?988:220,.15);vnLines(id,[said],()=>{toast(p>0?'💞 +'+p+' amistad':'💔 '+p+' amistad');vnOpen(id)},'🎁 '+giftName(k))};
 $('#gf-c').onclick=async e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;const ok=await buy(CGIFT[k][2],()=>{},'');if(ok)give(k)};
 $('#gf-m').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;payMats({[k]:1});give(k)};$('#gf-b').onclick=()=>vnOpen(id)}

// ---------- citas ----------
const DPL={parque:['🌳','Parque','#7cc576'],cine:['🎬','Cine','#3a2b55'],restaurante:['🍝','Restaurante','#c0703a'],feria:['🎡','Feria','#ff7aa8']};
const DQ=[['¿Qué plan te late para el sábado?',[['aventura','Explorar la cueva profunda'],['arte','Pintar un mural juntos'],['ciencia','Armar un robot'],['miedo','Maratón de pelis de terror'],['comida','Ir por tacos'],['risa','Hacer bromas en la plaza'],['musica','Ir a un concierto']]],
 ['¿Qué regalo te gustaría recibir?',[['aventura','Una brújula'],['arte','Pinceles nuevos'],['ciencia','Una caja de herramientas'],['miedo','Un libro de leyendas'],['musica','Unos audífonos'],['comida','Una pizza gigante'],['tierno','Una carta escrita a mano']]],
 ['Si fueras un animal, ¿cuál serías?',[['aventura','Un águila'],['tierno','Un gatito'],['ciencia','Un pulpo, son listísimos'],['miedo','Un búho de medianoche'],['risa','Un mono'],['comida','Un panda'],['arte','Un pavo real']]],
 ['¿Qué canción ponemos?',[['musica','Rock a todo volumen'],['tierno','Una balada'],['risa','Una cumbia para bailar'],['arte','Algo tranquilo para dibujar'],['aventura','Música épica de película'],['miedo','Una de terror con eco']]],
 ['¿Qué superpoder tendrías?',[['aventura','Volar'],['ciencia','Inventar cualquier cosa'],['tierno','Hacer feliz a la gente'],['miedo','Ver fantasmas'],['comida','Comer sin llenarte nunca'],['risa','Hacer reír a cualquiera'],['arte','Que lo que pintes cobre vida']]],
 ['¿Qué haces en un día de lluvia?',[['arte','Pintar viendo la ventana'],['tierno','Cobija y chocolate caliente'],['aventura','¡Saltar en los charcos!'],['miedo','Contar historias de miedo'],['ciencia','Desarmar el tostador'],['comida','Cocinar algo rico'],['musica','Escuchar música bajo la lluvia']]]];
function dateOpen(id){const v=VN(id);open('<span class="tag">💘 CITA CON '+esc(v.n.toUpperCase())+'</span><h2 style="margin-top:8px">¿A dónde la invitas?</h2><div class="grid" id="dt-p">'+Object.entries(DPL).map(([k,p])=>'<button class="item" data-k="'+k+'" style="border:0;cursor:pointer;color:var(--ink)"><div style="font-size:34px">'+p[0]+'</div><b>'+p[1]+'</b></button>').join('')+'</div><button class="btn alt" id="dt-b" style="width:100%">Volver</button>');
 if(!v.L.sex)$('#modal h2').textContent='¿A dónde lo invitas?';
 $('#dt-b').onclick=()=>vnOpen(id);$('#dt-p').onclick=e=>{const b=e.target.closest('[data-k]');if(b)dateRun(id,b.dataset.k)}}
function dateRun(id,pl){const v=VN(id),P0=DPL[pl],fav=pl===v.pl||hasP('cita_vip');const x=rel(id).slice();const d=DAYN();x[4]=x[3]===d?(x[4]|0)+1:1;x[3]=d;relSet(id,x);
 const qs=DQ.slice().sort(()=>Math.random()-.5).slice(0,3);let i=0,pts=fav?4:2,raf=0;
 const scene=(mood)=>{const c=$('#dt-c');if(!c)return;const g=c.getContext('2d'),t0=performance.now();cancelAnimationFrame(raf);const fr=()=>{if(!$('#dt-c'))return;const t=(performance.now()-t0)/1000;g.clearRect(0,0,c.width,c.height);
   const gr=g.createLinearGradient(0,0,0,c.height);gr.addColorStop(0,P0[2]);gr.addColorStop(1,'#1c1328');g.fillStyle=gr;g.fillRect(0,0,c.width,c.height);g.font='60px sans-serif';g.textAlign='center';g.globalAlpha=.35;g.fillText(P0[0],c.width/2,80);g.globalAlpha=1;
   drawChar(g,c.width/2-70,c.height-14,2,Object.assign({},S.look,raceL(),{wp:''}),t,0,1,'',0);drawChar(g,c.width/2+70,c.height-14,2,v.L,t+1,0,-1,'',0);
   if(mood>0)for(let k=0;k<5;k++){const hy=(t*60+k*40)%160;g.globalAlpha=Math.max(0,1-hy/160);g.font='20px sans-serif';g.fillText('💗',c.width/2+Math.sin(t*2+k)*40,c.height-120-hy)}
   if(mood<0){g.font='26px sans-serif';g.fillText('💧',c.width/2+90,c.height-140+Math.sin(t*4)*3)}g.globalAlpha=1;raf=requestAnimationFrame(fr)};fr()};
 const ask=()=>{const Q=qs[i],good=Q[1].filter(o=>v.tr.includes(o[0])),bad=Q[1].filter(o=>!v.tr.includes(o[0])).sort(()=>Math.random()-.5).slice(0,2),ops=[good[0]||Q[1][0]].concat(bad).sort(()=>Math.random()-.5);
  open('<span class="tag">'+P0[0]+' CITA EN EL '+P0[1].toUpperCase()+' · '+(i+1)+'/3</span><canvas id="dt-c" width="420" height="230" style="width:100%;max-width:420px;border-radius:14px;display:block;margin:0 auto"></canvas><p style="font-size:17px;text-align:center"><b>'+esc(v.n)+':</b> '+esc(Q[0])+'</p><div id="dt-o">'+ops.map(o=>'<button class="btn alt" data-t="'+o[0]+'" style="width:100%;margin-top:6px">'+esc(o[1])+'</button>').join('')+'</div>');
  scene(0);$('#dt-o').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const ok=v.tr.includes(b.dataset.t);pts+=ok?5:1;snd(ok?1046:330,.12);$('#dt-o').innerHTML='<p style="text-align:center;font-size:16px">'+(ok?'😍 ¡'+esc(v.n)+' sonríe mucho!':'🙂 '+esc(v.n)+' se ríe, pero no tanto.')+'</p>';scene(ok?1:-1);
   setTimeout(()=>{i++;if(i<3)ask();else end()},1300)}};
 const end=()=>{cancelAnimationFrame(raf);affAdd(id,pts);open('<span class="tag">💘 FIN DE LA CITA</span><canvas id="dt-c" width="420" height="230" style="width:100%;max-width:420px;border-radius:14px;display:block;margin:0 auto"></canvas><h2 style="text-align:center">'+(pts>=14?'¡Cita perfecta!':pts>=9?'¡Buena cita!':'Cita tranquila')+'</h2><p style="text-align:center">'+(fav?'¡Era su lugar favorito! ':'')+'+'+pts+' de amor con '+esc(v.n)+'</p><button class="btn" id="dt-ok" style="width:100%">Listo</button>');scene(1);addXP(40,1);$('#dt-ok').onclick=()=>{cancelAnimationFrame(raf);vnOpen(id)}};
 ask()}
async function propose(id){const v=VN(id),free=hasP('anillo_lux');if(!confirm('¿Quieres pedirle matrimonio a '+v.n+'?'+(free?'':' El anillo cuesta 2,500 monedas.')))return;
 const ok=free?true:await buy(2500,()=>{},'');if(!ok)return;PG().sp=id;scheduleSave();snd(784,.2);setTimeout(()=>snd(1046,.3),200);setTimeout(()=>snd(1318,.4),400);
 vnLines(id,['¿En serio? …¡SÍ! ¡Claro que sí!','Desde hoy vamos juntos en todo. 💍'],()=>{toast('💍 ¡Te casaste con '+v.n+'! +'+(free?10:5)+'% de XP en todo');vnOpen(id)},'💍 ¡BODA!')}

// ---------- historias: iniciar, avanzar y terminar ----------
function storyTalk(id,a){const q=qOf(a);
 if(q){const C=ARCS[a].ch[q.i];
  if(C.obj.t==='mat'){if(canPay(C.obj.m)){payMats(C.obj.m);q.ok=1}else{open('<span class="tag">🎒 TE FALTA</span><h2 style="margin-top:8px">'+esc(C.obj.txt||'Materiales')+'</h2><div class="rk">'+matHelp(C.obj.m)+'</div><button class="btn" id="mh-ok" style="width:100%">Entendido</button>');$('#mh-ok').onclick=close;return}}
  if(C.obj.t==='boss'&&bzHas(C.obj.d))q.ok=1;if(objDone(C.obj))q.ok=1;
  if(!q.ok){qTrack(a);toast('📌 '+C.obj.txt+objHint(C.obj));return}
  chFinish(q);return}
 if(a!=='vacio'&&_qLen()>=QMAX){toast('📋 Ya tienes '+QMAX+' historias pendientes. Termina o abandona una en Más → Mis misiones');return}
 const i=styI(a),need=chNeed(a,i);if(need){toast('🔒 Este capítulo se desbloquea: '+need);return}
 const C=ARCS[a].ch[i];vnLines(chGiver(a,i),C.talk,()=>{const nq={a,i,p:0,ok:C.obj.t==='none'?1:0};qSet([nq].concat(qList().filter(x=>x.a!==a)));VS.items=[];VS.sh=null;
  if(C.obj.t==='none'){chFinish(nq);return}if(objDone(C.obj)||(C.obj.t==='boss'&&bzHas(C.obj.d))){nq.ok=1;scheduleSave();toast('Ya lo venciste antes: regresa con '+VN(chGiver(a,i)).n)}else toast('📌 '+C.obj.txt+objHint(C.obj));snd(800,.1)},ARCS[a].ic+' '+ARCS[a].n.toUpperCase()+' · CAPÍTULO '+(i+1))}
function chFinish(q0){const q=q0||curQ();if(!q)return;const A=ARCS[q.a],C=A.ch[q.i],g=chGiver(q.a,q.i);const fin=()=>{const g2=PG();g2.sty=Object.assign({},g2.sty||{});g2.sty[q.a]=q.i+1;const rest=qList().filter(x=>x.a!==q.a);g2.sq=rest.length?rest:null;if(q===curQ()||!rest.length){VS.items=[];VS.sh=null}
  const c=earn(lvC(C.c));addXP(lvX(C.xp),1);tpAdd(A.main?30:15,'historia');hud();scheduleSave();coin();affAdd(A.npc,6);const last=q.i+1>=A.ch.length;
  open('<span class="tag">'+(C.twist?'😱 GIRO EN LA HISTORIA':'✅ CAPÍTULO TERMINADO')+'</span><h2 style="margin-top:8px">'+A.ic+' '+esc(A.n)+'</h2><p style="text-align:center;font-weight:800">+'+lvX(C.xp)+' XP · +'+c+' monedas · 💞 +6 con '+esc(VN(A.npc).n)+'</p>'+
   (last?'<p style="text-align:center">🏆 ¡Historia completa! Nuevo título en Perfil y logros.'+(A.tale?'<br>📖 Nuevo cuento de terror en el Libro de historias.':'')+'</p>':'<p class="soft" style="text-align:center">El siguiente capítulo te espera con '+esc(VN(chGiver(q.a,q.i+1)).n)+(chNeed(q.a,q.i+1)?' ('+chNeed(q.a,q.i+1)+')':'')+'.</p>')+
   '<div class="row"><button class="btn alt" id="sf-b">📖 Libro</button><button class="btn" id="sf-ok">Listo</button></div>');$('#sf-ok').onclick=close;$('#sf-b').onclick=()=>openBook(last&&A.tale?'t':'h');if(!c)setTimeout(capToast,800);achCheck()};
 if(C.end&&C.end.length)vnLines(g,C.end,fin,A.ic+' '+A.n.toUpperCase());else fin()}

// ---------- libro de historias ----------
function openBook(tab,pid){tab=tab||'p';const T=[['p','💞 Personajes'],['h','📜 Historias'],['t','👻 Terror'],['v','🏘️ Vecinos']];
 const R=(a,b,c)=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr);align-items:start"><span style="font-size:20px">'+a+'</span><span><b>'+b+'</b><div class="soft" style="font-size:12.5px">'+c+'</div></span></div>';let h='';
 if(tab==='p'){if(pid){const v=VN(pid),a=aff(pid),U=[0,30,55];h='<canvas id="bk-c" width="200" height="220" style="width:100px;height:110px;display:block;margin:0 auto"></canvas><h3 style="text-align:center;margin:0">'+esc(v.n)+'</h3><p class="soft" style="text-align:center;margin:0 0 6px">'+esc(v.r)+'</p>'+heartBar(pid)+
   v.bio.map((b,i)=>a>=U[i]?'<p style="font-size:14px">'+esc(b)+'</p>':'<p class="soft" style="font-size:13px">🔒 Llega a <b>'+(U[i]>=55?'Mejor amigo':'Amigo')+'</b> para conocer más de su historia.</p>').join('')+
   '<p class="soft" style="font-size:12px">Le encanta: '+v.love.map(giftName).join(', ')+(a>=30?'':' (pista)')+'</p><button class="btn alt" id="bk-back" style="width:100%">◂ Todos los personajes</button>'}
  else h='<p class="soft" style="font-size:13px">Personajes de los videos de @o_nlycrash que viven en la ciudad. Platica con ellos cada día, dales regalos y descubre su historia. Con algunos puedes tener citas y hasta casarte.</p><div class="rk" id="bk-l">'+VNPC.map(v=>'<div class="rrow" data-p="'+v.id+'" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center;cursor:pointer"><span style="font-size:20px">'+(spouse()===v.id?'💍':v.rom?'💗':'🤝')+'</span><span><b>'+esc(v.n)+'</b><div class="soft" style="font-size:12px">'+esc(v.r)+' · '+stage(v.id)+'</div></span><span class="soft">'+aff(v.id)+'</span></div>').join('')+'</div>'}
 if(tab==='h'){h=msHtml(1)+
  '<div class="rk">'+ARCK.map(a=>{const A=ARCS[a],i=styI(a),done=i>=A.ch.length;return R(A.ic,A.n+(A.horror?' 👻':''),(done?'✅ Completa':'Capítulo '+(i+1)+' de '+A.ch.length+' · con '+VN(chGiver(a,i)).n+(chNeed(a,i)?' · 🔒 '+chNeed(a,i):''))+' · '+A.ch.length+' capítulos')}).join('')+'</div><p class="soft" style="font-size:12px">Busca el ❗ sobre los personajes. Algunos capítulos solo pasan de noche 🌙.</p>'}
 if(tab==='t')h='<p class="soft" style="font-size:13px">Cuentos de miedo de la ciudad. Se desbloquean al terminar historias.</p><div class="rk" id="bk-t">'+Object.entries(TALES).map(([k,t])=>taleOpen(k)?'<div class="rrow" data-t="'+k+'" style="grid-template-columns:auto minmax(0,1fr);cursor:pointer"><span style="font-size:20px">'+t[0]+'</span><span><b>'+t[1]+'</b><div class="soft" style="font-size:12px">Toca para leer</div></span></div>':R('🔒','???',k==='foto'?'Termina 3 historias':k==='vecino'?'Termina todas las historias':'Termina la historia “'+ARCS[ARCK.find(x=>ARCS[x].tale===k)].n+'”')).join('')+'</div>';
 if(tab==='v')h='<div class="rk">'+QNPC.map(n=>{let ok=false;try{ok=!!localStorage.getItem(qKey(n.id))}catch(e){}return R('🏠',n.n,ok?QBIO[n.id]:'🔒 Ayúdale con su misión para conocer su historia.')}).join('')+'</div>';
 open('<span class="tag">📖 LIBRO DE HISTORIAS</span><div class="row" id="bk-tb" style="flex-wrap:wrap;margin-top:8px">'+T.map(([k,n])=>'<button class="opt'+(k===tab?' sel':'')+'" data-t="'+k+'">'+n+'</button>').join('')+'</div><div id="bk-b">'+h+'</div>');
 $('#bk-tb').onclick=e=>{const b=e.target.closest('[data-t]');if(b)openBook(b.dataset.t)};msBind(()=>openBook(tab,pid));
 if(pid)portrait(pid,'#bk-c');if($('#bk-back'))$('#bk-back').onclick=()=>openBook('p');
 if($('#bk-l'))$('#bk-l').onclick=e=>{const b=e.target.closest('[data-p]');if(b)openBook('p',b.dataset.p)};
 if($('#bk-t'))$('#bk-t').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const t=TALES[b.dataset.t];open('<span class="tag">👻 CUENTO DE TERROR</span><h2 style="margin-top:8px">'+t[0]+' '+t[1]+'</h2>'+t[2].map(p=>'<p style="font-size:15px">'+esc(p)+'</p>').join('')+'<button class="btn alt" id="tl-b" style="width:100%">◂ Volver</button>');$('#tl-b').onclick=()=>openBook('t')}}

// ---------- lista de jugadores (solo el creador) ----------
async function openPlayers(){if(!NORANK.includes(uid)){toast('Solo el creador puede ver esto');return}
 open('<span class="tag">👥 JUGADORES REGISTRADOS</span><h2 style="margin-top:8px">Todos los vecinos</h2><p class="soft" id="pl-n">Cargando…</p>');
 try{const snap=await getDocs(query(collection(db,'players'),orderBy('created','desc'),limit(3000)));const L=[];snap.forEach(d=>{const v=d.data();if(!v.name)return;L.push({n:v.name,b:v.barrio||'',l:(v.rpg&&v.rpg.lvl)||1,c:v.created&&v.created.seconds?v.created.seconds*1000:0,u:v.updated&&v.updated.seconds?v.updated.seconds*1000:0})});
  const F=ms=>ms?new Date(ms).toLocaleDateString('es-MX',{day:'2-digit',month:'short'}):'—';
  const draw=f=>{const R=L.filter(p=>!f||p.n.toLowerCase().includes(f));$('#pl-l').innerHTML=R.map((p,i)=>'<div class="rrow" style="grid-template-columns:2.2em minmax(0,1fr) auto"><span class="soft">'+(i+1)+'</span><span><b>'+esc(p.n)+'</b><div class="soft" style="font-size:11.5px">'+esc(p.b)+' · nivel '+p.l+'</div></span><span class="soft" style="font-size:11px;text-align:right">entró '+F(p.c)+'<br>jugó '+F(p.u)+'</span></div>').join('')};
  $('#pl-n').outerHTML='<p style="text-align:center;font-weight:800">'+L.length+' jugadores registrados</p><p class="soft" style="font-size:12px;text-align:center">La lista se actualiza sola cada vez que la abres (los más nuevos primero).</p><input id="pl-f" placeholder="Buscar nombre…" style="width:100%;margin-bottom:6px"><div class="row"><button class="btn" id="pl-cp">📋 Copiar nombres</button><button class="btn alt" id="pl-csv">⬇️ Descargar CSV</button></div><div class="rk" id="pl-l" style="max-height:52vh;overflow:auto"></div>';
  draw('');$('#pl-f').oninput=e=>draw(e.target.value.trim().toLowerCase());
  $('#pl-cp').onclick=()=>{navigator.clipboard.writeText(L.map(p=>p.n).join('\n')).then(()=>toast('📋 '+L.length+' nombres copiados')).catch(()=>toast('No se pudo copiar'))};
  $('#pl-csv').onclick=()=>{const q=s=>'"'+String(s).replace(/"/g,'""')+'"';const csv='nombre,barrio,nivel,registro,ultima_vez\n'+L.map(p=>[q(p.n),q(p.b),p.l,p.c?new Date(p.c).toISOString().slice(0,10):'',p.u?new Date(p.u).toISOString().slice(0,10):''].join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+csv],{type:'text/csv'}));a.download='jugadores-ciudad-onlycrash.csv';a.click()}}
 catch(e){console.warn(e);$('#pl-n').textContent='No se pudo cargar la lista: '+(e.code||e.message)}}

// ---------- extras de pago de la Fase 3 ----------
PREM1.anillo_lux=['💎','Anillo de diamante','Cásate sin pagar las 2,500 monedas del anillo y tu pareja te da +10% de XP en vez de +5%.','1.99'];
PREM1.cita_vip=['💘','Citas VIP','Hasta 3 citas al día y todos los lugares cuentan como el favorito de tu cita.','1.99'];
ACH.push(['s_hos','Guardián de la ciudad','Termina “La ciudad de Hosias”',s=>arcDone('hosias'),'Guardián'],['s_abu','Amigo del jardín','Termina “Las plantas del Abuelo”',s=>arcDone('abuelo'),'Jardinero'],
 ['s_val','Cazafantasmas','Termina “3:07 a. m.”',s=>arcDone('valentina'),'Cazafantasmas'],['s_nic','Sin miedo','Termina “La voz de mamá”',s=>arcDone('nico'),'Sin miedo'],['s_fof','Vigilante nocturno','Termina “Turno de noche”',s=>arcDone('fofo'),'Vigilante'],
 ['s_ben','Detective','Descubre quién empujó a Benito',s=>arcDone('benito'),'Detective'],['s_mik','Aventurero','Termina “El mapa de Pepa”',s=>arcDone('mika'),'Aventurero'],['s_dav','Inventor','Termina “El radar de David”',s=>arcDone('david'),'Inventor'],
 ['s_all','Leyenda de la ciudad','Termina todas las historias',s=>ARCK.every(arcDone),'Leyenda'],['s_wed','Recién casados','Cásate con alguien de la ciudad',s=>!!spouse(),'Recién casado 💍']);
TUTO.splice(5,0,['💞','Personajes e historias','Los personajes con <b>❗</b> tienen historias con misiones, giros y hasta terror. Platica con ellos cada día, dales regalos, invítalos a citas… y quién sabe, igual y te casas.',null]);
function openStoryHub(){open('<span class="tag">💞 HISTORIAS Y AMOR</span><h2 style="margin-top:8px">Personajes de la ciudad</h2><p class="soft" style="font-size:13px">Busca a los personajes por la ciudad (los de ❗ tienen historia nueva). Platica una vez al día (+3), regala algo (+2 a +10) y, si es tu mejor amigo, invítalo a una cita.</p>'+
 msHtml(1)+
 '<div class="row"><button class="btn" id="sh-b">📖 Libro de historias</button><button class="btn alt" id="sh-m">🗺️ ¿Dónde están?</button></div><div class="lbl" style="margin-top:8px">Extras</div>'+premRow('anillo_lux')+premRow('cita_vip'));
 msBind(openStoryHub);$('#sh-b').onclick=()=>openBook('p');$('#sh-m').onclick=()=>{vnInit();const n=VS.npcs.map(n=>[n,Math.hypot(n.x-P.x,n.y-P.y)]).filter(x=>vnShown(x[0].id)).sort((a,b)=>a[1]-b[1]);
  open('<span class="tag">🗺️ PERSONAJES CERCA</span><div class="rk">'+n.map(([x,d])=>{const ang=Math.atan2(x.y-P.y,x.x-P.x);const dirs=['➡️','↘️','⬇️','↙️','⬅️','↖️','⬆️','↗️'];return '<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto"><span>'+(vnMark(x.id)||'·')+'</span><span><b>'+esc(VN(x.id).n)+'</b></span><span>'+dirs[(Math.round(ang/(Math.PI/4))+8)%8]+' '+Math.round(d/10)+' m</span></div>'}).join('')+'</div><button class="btn alt" id="sm-b" style="width:100%">Volver</button>');$('#sm-b').onclick=openStoryHub};
 document.querySelectorAll('#modal [data-pk]').forEach(b=>b.onclick=()=>{if(!b.disabled)buyPack(b.dataset.pk,b)})}
NEWS.unshift(['2026-11-29','🌍 Regalo del Jefe Mundial',['Al derrotar al Jefe Mundial ahora sale un aviso con tu regalo y la ventana del regalo espera a que cierres lo que tengas abierto.','En Más → Jefe mundial puedes volver a ver tu último regalo.']]);
NEWS.unshift(['2026-11-29','💞 Personajes, historias y amor',['Llegan a la ciudad los personajes de los videos de @o_nlycrash: Hosias, el Abuelo, Mika, David, Valentina, Doña Carmen, Nico, Fofo, Don Herman, Benito y Don Fortuano.','8 historias con misiones y giros inesperados (3 de terror que pasan de noche 🌙).','Amistad y amor: platica cada día, da regalos, ten citas con preguntas y cásate (+5% de XP).','📖 Libro de historias: la historia de cada personaje, cuentos de terror y los secretos de los vecinos.']]);

/* ======================= v45: EQUILIBRIO ======================= */
// daño de armas recalculado: el daño sube parejo con el precio; lo crafteado un poco mejor; lo de pago al nivel de lo mejor que se gana jugando
const WBAL={"daga":9,"bate":17,"espada":18,"nunchaku":9,"hacha":35,"lanza":30,"guadana":33,"fuego":36,"katana":31,"martillo":84,"honda":18,"bumeran":21,"arco":31,"shuriken":17,"ballesta":52,"varita":43,"confeti":73,"trueno":45,"viento":26,"hielosw":38,"bfuego":49,"ahielo":57,"lava":69,"relampago":48,"dragonsw":40,"tormenta":78,"invierno":41,"galaxsw":54,"ppintura":15,"plaser":21,"escopeta":32,"blaster":13,"plasma":80,"c_hacharoble":22,"c_arcoroble":29,"c_lanzacuarzo":30,"c_hachamagma":46,"c_baston":37,"c_espadiamante":27,"almasw":39,"c_vacio":44,"vaciosw":47};for(const k in WBAL)if(WEAP[k])WEAP[k][2]=WBAL[k];
// recompensas de misiones según tu nivel
const lvX=x=>Math.round(x*Math.max(1,Math.pow(rp().lvl/5,.9)));
const lvC=c=>Math.round(c*(1+.05*(rp().lvl-1)));
// Torre infinita: premio la primera vez que llegas a cada piso múltiplo de 10
function towerMile(fl){if(fl%10||fl<10)return;const g=PG(),got=g.twc|0;if(fl<=got)return;tpAdd(15,'Torre');g.twc=fl;const n=fl/10;
 const c=earn(300*n,1),xp=lvX(150+30*n);addXP(xp,1);const L=Object.assign({},S.loot||{}),add=(k,q)=>{L[k]=(L[k]|0)+q};add('gema',n);if(fl>=30){add('esencia_x',Math.min(10,n));add('fragmento',Math.floor(n/3))}if(fl>=50)add('diamante',2);S.loot=L;scheduleSave();coin();
 msg('🗼 ¡Piso '+fl+'! +'+c+' monedas, +'+xp+' XP, '+n+' gemas'+(fl>=30?' y materiales del Vacío':''));toast('🗼 Premio del piso '+fl)}

/* ======================= v45: RAZAS QUE EVOLUCIONAN ======================= */
// b: bono por etapa (hp, dmg, cd = ataque más rápido, spd, def = menos daño recibido, crit)
const RACES={
 soul:{n:'Soul',ic:'🪽',col:'#bfe6ff',d:'Nacen con alitas que crecen hasta ser alas enormes de luz, con aureola y un brillo en el pecho.',bn:'más vida',k:'hp',b:[.04,.08,.12,.15],
  st:['Alma naciente','Alma alada','Alma radiante','Alma eterna'],subs:{luz:['Soul de Luz','#ffe27a','def',.03,'menos daño recibido'],sombra:['Soul Sombrío','#8a5cff','dmg',.05,'más daño']}},
 demonio:{n:'Demonio',ic:'😈',col:'#ff4f4f',d:'Cuernitos al inicio; luego cola, marcas en la cara, alas de murciélago y al final fuego en la cabeza.',bn:'más daño',k:'dmg',b:[.03,.06,.09,.12],
  st:['Diablillo','Demonio','Archidemonio','Señor del Infierno'],subs:{infernal:['Demonio Infernal','#ff7a1a','crit',.04,'más críticos'],abismal:['Demonio Abismal','#b0306a','spd',.05,'más velocidad']}},
 elfo:{n:'Elfo',ic:'🧝',col:'#7cd67c',d:'Orejas puntiagudas que crecen, corona de hojas, runas brillantes en cara y cuerpo y al final alas de hada.',bn:'atacan más rápido',k:'cd',b:[.03,.05,.07,.09],
  st:['Elfo joven','Elfo guardián','Elfo sabio','Elfo ancestral'],subs:{bosque:['Elfo del Bosque','#3fae5a','spd',.04,'más velocidad'],lunar:['Elfo Lunar','#bcd7ff','crit',.04,'más críticos']}},
 bestia:{n:'Bestia',ic:'🐺',col:'#c98b5a',d:'Orejas y colita; luego nariz, bigotes, rayas y garras; al final una melena y una cola enorme.',bn:'más velocidad',k:'spd',b:[.04,.07,.10,.12],
  st:['Cachorro','Cazador','Alfa','Bestia legendaria'],subs:{lobo:['Bestia Lobo','#8a8f9c','dmg',.04,'más daño'],felino:['Bestia Felina','#ffb347','crit',.05,'más críticos']}},
 cyborg:{n:'Cyborg',ic:'🤖',col:'#7fe7ff',d:'Un ojo robótico; luego antena y brazo de metal, núcleo brillante en el pecho y mochila; al final visor, propulsores y drones.',bn:'menos daño recibido',k:'def',b:[.02,.04,.06,.08],
  st:['Prototipo','Androide','Cyborg avanzado','Máquina perfecta'],subs:{titan:['Cyborg Titán','#ffc94d','hp',.08,'más vida'],nano:['Cyborg Nano','#59ffb0','cd',.04,'ataca más rápido']}},
 draco:{n:'Dracónido',ic:'🐉',col:'#ff9f1c',d:'Escamas en la cara; luego cuernos y cola; escamas en el cuerpo, cola con púas y alas; al final alas enormes y echa fuego.',bn:'más críticos',k:'crit',b:[.02,.04,.06,.08],
  st:['Cría de dragón','Dracónido','Dragón joven','Dragón ancestral'],subs:{fuego:['Dragón de Fuego','#ff5a1f','dmg',.05,'más daño'],hielo:['Dragón de Hielo','#9fe8ff','def',.03,'menos daño recibido']}}};
const RLV=[1,15,35,60];// niveles en que evoluciona
const rStage=lv=>lv>=60?3:lv>=35?2:lv>=15?1:0;
const myRace=()=>PG().rz||'';
function raceB(){const o={hp:0,dmg:0,cd:0,spd:0,def:0,crit:0},R=RACES[myRace()];if(!R)return o;const st=rStage(rp().lvl);o[R.k]+=R.b[st];const sb=R.subs[PG().rs];if(sb&&st>=2)o[sb[2]]+=sb[3];return o}
function raceL(){const R=RACES[myRace()],xh=PG().nav&&PG().nav.on&&isXmas()?1:0,va=arcDone('vacio')&&!(PG().x3&&PG().x3.off)?1:0,ts=hasTier(3)?1:0,ta=hasTier(5)?1:0;if(!R)return Object.assign(xh?{xh}:{},va?{va}:{},ts?{ts}:{},ta?{ta}:{});return{xh,va,ts,ta,rz:myRace(),rst:rStage(rp().lvl),rs:PG().rs||'',ra:hasP('raza_aura')?1:0}}
const pct=v=>Math.round(v*100)+'%';
function rCol(L){const R=RACES[L.rz];if(!R)return'#fff';const sb=R.subs[L.rs];return sb&&L.rst>=2?sb[1]:R.col}
function raceBack(c,L,t,dir,mov){const R=RACES[L.rz];if(!R)return;const st=L.rst|0,col=rCol(L);c.save();
 if(L.ra){for(let i=0;i<5;i++){const a=t*1.6+i*1.256;c.fillStyle=col;c.globalAlpha=.5+.4*Math.sin(t*4+i);c.beginPath();c.arc(Math.cos(a)*22,-30+Math.sin(a)*10,1.8,0,7);c.fill()}c.globalAlpha=1}
 const sw=Math.sin(t*(mov?10:3))*5;
 const tail=(len,w,tip,fluff)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';const ex=-dir*(10+len),ey=-22-len*.3+sw;c.beginPath();c.moveTo(-dir*6,-14);c.quadraticCurveTo(-dir*(12+len*.4),-10+sw*.3,ex,ey);c.stroke();
  if(fluff){c.fillStyle=col;c.beginPath();c.ellipse(ex,ey,fluff,fluff*.7,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(ex-dir*fluff*.4,ey-fluff*.2,fluff*.45,fluff*.35,0,0,7);c.fill()}
  if(tip==='spade'){c.fillStyle=col;c.beginPath();c.moveTo(ex,ey-6);c.lineTo(ex-dir*7,ey);c.lineTo(ex,ey+6);c.lineTo(ex+dir*2,ey);c.fill()}
  if(tip==='spikes'){c.fillStyle='#e8d8b0';for(let i=1;i<4;i++){const k=i/4,px=-dir*(6+(len+4)*k),py=-14+(ey+14)*k-2;c.beginPath();c.moveTo(px-3,py);c.lineTo(px,py-5);c.lineTo(px+3,py);c.fill()}}
  if(tip==='fire'){c.fillStyle='rgba(255,'+(140+Math.floor(80*Math.random()))+',40,.9)';c.beginPath();c.arc(ex,ey-2,4+Math.random()*2,0,7);c.fill()}};
 const wing=(sz,a1,a2,type)=>{const fl=Math.sin(t*(mov?12:5))*4*sz;for(const sg of[-1,1]){const g=c.createLinearGradient(0,-40,sg*36*sz,-20);g.addColorStop(0,a1);g.addColorStop(1,a2);c.fillStyle=g;c.beginPath();c.moveTo(sg*6,-30);
  if(type==='bat'){c.lineTo(sg*30*sz,-58*sz-fl+10);c.lineTo(sg*26*sz,-30*sz-6);c.lineTo(sg*34*sz,-26*sz-4);c.lineTo(sg*22*sz,-14);c.lineTo(sg*8,-20)}
  else if(type==='fairy'){c.ellipse(sg*18*sz,-40*sz-fl*.5,13*sz,20*sz,sg*.5,0,7);c.moveTo(sg*6,-24);c.ellipse(sg*14*sz,-18,8*sz,11*sz,-sg*.4,0,7)}
  else{c.quadraticCurveTo(sg*34*sz,-60*sz-fl,sg*32*sz,-16);c.quadraticCurveTo(sg*20*sz,-26,sg*6,-20)}c.closePath();c.fill()}};
 if(L.rz==='soul'){const sz=[.62,.8,1.05,1.35][st];if(st>=2){c.shadowColor=col;c.shadowBlur=st>=3?18:10}wing(sz,'rgba(255,255,255,.95)',col);c.shadowBlur=0;
  if(st>=3){c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1;for(const sg of[-1,1])for(let i=1;i<4;i++){c.beginPath();c.moveTo(sg*8,-26);c.lineTo(sg*(10+i*8),-30-i*9+Math.sin(t*5)*2);c.stroke()}}}
 if(L.rz==='demonio'){tail([6,12,18,24][st],[1.6,2.2,2.8,3.4][st],st>=1?'spade':0);if(st>=2){c.globalAlpha=.85;wing(st>=3?1.15:.6,'#3a1020',col,'bat');c.globalAlpha=1}
  if(st>=3){for(let i=0;i<6;i++){const a=t*3+i;c.fillStyle='rgba(255,'+(80+i*20)+',30,'+(.35+.3*Math.sin(t*7+i))+')';c.beginPath();c.arc(Math.cos(a)*14,-4-((t*40+i*12)%40),3,0,7);c.fill()}}}
 if(L.rz==='bestia')tail([6,12,18,24][st],[3,4,5,6][st],0,[3,5,8,11][st]);
 if(L.rz==='draco'){tail([5,12,18,26][st],[2.5,3.5,4.5,5.5][st],st>=2?'spikes':0);if(st>=3){tail(0,0,'fire')}if(st>=2)wing(st>=3?1.25:.55,col,'#5a1a0a','bat')}
 if(L.rz==='cyborg'){if(st>=2){c.fillStyle='#5a5f6e';rr(c,-dir*12-5,-36,10,18,3);c.fill();c.fillStyle=col;c.fillRect(-dir*12-2,-32,4,3)}
  if(st>=3){for(const sg of[-1,1]){c.fillStyle='rgba(127,231,255,'+(.5+.4*Math.sin(t*20))+')';c.beginPath();c.moveTo(-dir*12-4+sg*3,-18);c.lineTo(-dir*12+sg*3,-6-Math.random()*6);c.lineTo(-dir*12+4+sg*3,-18);c.fill()}
   for(let i=0;i<2;i++){const a=t*1.5+i*3.14,dx=Math.cos(a)*24,dy=-56+Math.sin(a*2)*4;c.fillStyle='#5a5f6e';rr(c,dx-5,dy-3,10,6,3);c.fill();c.fillStyle=col;c.beginPath();c.arc(dx,dy+4,1.6,0,7);c.fill()}}}
 if(L.rz==='elfo'){if(st>=3){c.globalAlpha=.75;wing(1.1,'rgba(255,255,255,.9)',col,'fairy');c.globalAlpha=1}if(st>=2)for(let i=0;i<(st>=3?7:4);i++){const a=t*.8+i*1.05;c.fillStyle=col;c.globalAlpha=.7;c.beginPath();c.ellipse(Math.cos(a)*20,-20+Math.sin(a*1.3)*16,3,1.5,a,0,7);c.fill()}c.globalAlpha=1}
 c.restore()}
function raceFront(c,L,t,dir,hy,ex){const R=RACES[L.rz];if(!R)return;const st=L.rst|0,col=rCol(L),cy=hy+26;c.save();
 if(L.rz==='soul'){if(st>=1){c.strokeStyle=st>=3?'#fff6b0':col;c.lineWidth=st>=2?2.6:1.8;if(st>=2){c.shadowColor=col;c.shadowBlur=8}c.beginPath();c.ellipse(0,hy-20+Math.sin(t*3)*1.5,9+st,3,0,0,7);c.stroke();c.shadowBlur=0}
  if(st>=2){c.fillStyle=col;c.globalAlpha=.5+.3*Math.sin(t*3);c.beginPath();c.moveTo(0,cy-6);c.lineTo(3,cy-2);c.lineTo(0,cy+2);c.lineTo(-3,cy-2);c.fill();c.globalAlpha=1}
  if(st>=3){c.globalAlpha=.35;c.fillStyle='#fff';c.beginPath();c.arc(0,hy+8,26,0,7);c.fill();c.globalAlpha=1}}
 if(L.rz==='demonio'){const h=[5,9,13,18][st];c.fillStyle=st>=2?'#2a1020':'#8a1f2a';for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*5,hy-11);c.quadraticCurveTo(sg*(8+h*.6),hy-12-h*.6,sg*(7+h*.7),hy-12-h);c.lineTo(sg*10,hy-9);c.closePath();c.fill()}
  if(st>=1){c.strokeStyle=col;c.lineWidth=1;c.globalAlpha=.7;for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*9+ex,hy+3);c.lineTo(sg*11+ex,hy+7);c.stroke()}c.globalAlpha=1}
  if(st>=2){c.fillStyle=col;c.beginPath();c.arc(-4.5+ex,hy+1,1.4,0,7);c.arc(4.5+ex,hy+1,1.4,0,7);c.fill();c.strokeStyle=col;c.lineWidth=1.2;c.globalAlpha=.7;c.beginPath();c.moveTo(-6,cy-6);c.lineTo(0,cy);c.lineTo(6,cy-6);c.stroke();c.globalAlpha=1}
  if(st>=3){c.fillStyle='rgba(255,120,30,'+(.6+.4*Math.sin(t*9))+')';c.beginPath();c.moveTo(-5,hy-12);c.quadraticCurveTo(0,hy-28-Math.random()*4,5,hy-12);c.fill()}}
 if(L.rz==='elfo'){const el=[8,10,12,14][st];c.fillStyle=SKIN[L.skin]||SKIN[0];for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*12,hy-2);c.lineTo(sg*(12+el),hy-6-el*.5);c.lineTo(sg*12,hy+4);c.fill()}
  if(st>=1){c.fillStyle=col;for(let i=0;i<5+st;i++){const a=Math.PI*(1.1+i*.8/(4+st));c.beginPath();c.ellipse(Math.cos(a)*13,hy+Math.sin(a)*13-1,4,2,a+1.57,0,7);c.fill()}if(st>=3){c.fillStyle='#ffe27a';c.beginPath();c.arc(0,hy-15,2.5,0,7);c.fill()}}
  if(st>=2){c.fillStyle=col;c.globalAlpha=.6+.4*Math.sin(t*3);c.fillRect(-9+ex,hy+3,3,1.2);c.fillRect(6+ex,hy+3,3,1.2);c.strokeStyle=col;c.lineWidth=1.2;c.beginPath();c.moveTo(-9,cy-8);c.quadraticCurveTo(-4,cy-2,-8,cy+4);c.moveTo(9,cy-8);c.quadraticCurveTo(4,cy-2,8,cy+4);c.stroke();c.globalAlpha=1}}
 if(L.rz==='bestia'){const e=[5,7,9,11][st];c.fillStyle=col;for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*5,hy-11);c.lineTo(sg*(8+e*.3),hy-12-e*1.4);c.lineTo(sg*12,hy-7);c.fill()}
  c.fillStyle='#ffd9e0';for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*7,hy-11);c.lineTo(sg*(8.5+e*.2),hy-10-e);c.lineTo(sg*10.5,hy-8);c.fill()}
  if(st>=1){c.fillStyle='#2b1d16';c.beginPath();c.ellipse(ex,hy+4,1.8,1.3,0,0,7);c.fill()}
  if(st>=2){c.strokeStyle='rgba(40,25,20,.6)';c.lineWidth=.8;for(const sg of[-1,1])for(let i=0;i<2;i++){c.beginPath();c.moveTo(sg*8+ex,hy+4+i*2);c.lineTo(sg*15+ex,hy+3+i*3);c.stroke()}
   c.fillStyle=col;c.globalAlpha=.55;for(let i=0;i<3;i++)c.fillRect(-10,cy-8+i*5,20,2);c.globalAlpha=1;c.fillStyle='#fff';for(const sg of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(sg*16+i*sg*2,-16);c.lineTo(sg*17+i*sg*2,-11);c.lineTo(sg*18+i*sg*2,-16);c.fill()}}
  if(st>=3){c.fillStyle=col;c.globalAlpha=.9;for(let i=0;i<9;i++){const a=Math.PI*(.05+i*.1125);c.beginPath();c.ellipse(Math.cos(a)*14,hy+3+Math.sin(a)*12,4,7,a-1.57,0,7);c.fill()}c.globalAlpha=1;c.fillStyle='#ffe14d';c.beginPath();c.arc(-4.5+ex,hy+1,1.1,0,7);c.arc(4.5+ex,hy+1,1.1,0,7);c.fill()}}
 if(L.rz==='cyborg'){c.fillStyle=col;c.globalAlpha=.8+.2*Math.sin(t*6);if(st<3){c.beginPath();c.arc(4.5+ex,hy+1,2.6,0,7);c.fill()}else{rr(c,-11+ex,hy-2,22,5,2);c.fill()}c.globalAlpha=1;
  c.strokeStyle='#8a90a0';c.lineWidth=1;c.beginPath();c.arc(4.5+ex,hy+1,4,0,7);c.stroke();
  if(st>=1){c.strokeStyle='#8a90a0';c.lineWidth=1.4;c.beginPath();c.moveTo(dir*7,hy-12);c.lineTo(dir*10,hy-22);c.stroke();c.fillStyle=st>=2?col:'#ff5d5d';c.beginPath();c.arc(dir*10,hy-23,2,0,7);c.fill();
   c.fillStyle='#8a90a0';rr(c,dir*12-3,cy-8,6,14,2);c.fill();c.fillStyle=col;c.fillRect(dir*12-1,cy-5,2,8)}
  if(st>=2){c.strokeStyle=col;c.lineWidth=.8;c.globalAlpha=.7;c.beginPath();c.moveTo(-12,hy+2);c.lineTo(-8,hy+2);c.lineTo(-6,hy+6);c.stroke();c.globalAlpha=1;c.fillStyle=col;c.shadowColor=col;c.shadowBlur=8;c.beginPath();c.arc(0,cy-4,3.2+Math.sin(t*5)*.6,0,7);c.fill();c.shadowBlur=0;
   c.strokeStyle=col;c.globalAlpha=.6;c.beginPath();c.moveTo(-3,cy-4);c.lineTo(-9,cy-4);c.lineTo(-9,cy+2);c.moveTo(3,cy-4);c.lineTo(9,cy-4);c.lineTo(9,cy+2);c.stroke();c.globalAlpha=1}
  if(st>=3){c.fillStyle='#8a90a0';rr(c,-dir*12-3,cy-8,6,14,2);c.fill();c.fillStyle=col;c.fillRect(-dir*12-1,cy-5,2,8)}}
 if(L.rz==='draco'){c.fillStyle=col;c.globalAlpha=.75;for(const sg of[-1,1])for(let i=0;i<2+st;i++){c.beginPath();c.arc(sg*(8+i*1.5)+ex,hy+2+i*1.6,1.3,0,7);c.fill()}c.globalAlpha=1;
  if(st>=1){const h=[0,7,10,14][st];c.fillStyle='#e8d8b0';for(const sg of[-1,1]){c.beginPath();c.moveTo(sg*6,hy-10);c.quadraticCurveTo(sg*12,hy-12,sg*(10+h*.8),hy-10-h*.7);c.lineTo(sg*10,hy-7);c.closePath();c.fill()}}
  if(st>=2){c.fillStyle=col;c.globalAlpha=.7;for(let i=0;i<5;i++)for(let j=0;j<2;j++){c.beginPath();c.arc(-6+i*3+j*1.5,cy-8+j*4+(i%2)*2,1.5,0,7);c.fill()}for(const sg of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.arc(sg*15,-28+i*5,1.6,0,7);c.fill()}c.globalAlpha=1}
  if(st>=3){c.fillStyle='#ffe14d';c.beginPath();c.arc(-4.5+ex,hy+1,1.2,0,7);c.arc(4.5+ex,hy+1,1.2,0,7);c.fill();if(Math.sin(t*1.3)>.7){c.fillStyle='rgba(255,140,40,.55)';c.beginPath();c.arc(dir*(16+Math.random()*4),hy+6,4+Math.random()*3,0,7);c.fill()}}}
 c.restore()}
function raceBadge(c,L,x,y,s){const R=RACES[L.rz];if(!R)return;const ty=y-70*s-17*Math.max(1,s);c.save();c.fillStyle=rCol(L);c.globalAlpha=.9;c.beginPath();c.arc(x,ty,8*Math.max(1,s),0,7);c.fill();c.globalAlpha=1;c.font=Math.round(10*Math.max(1,s))+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(R.ic,x,ty+.5);
 c.fillStyle='#fff';for(let i=0;i<=(L.rst|0);i++){c.beginPath();c.arc(x-6+i*4,ty+10*Math.max(1,s),1.3,0,7);c.fill()}c.restore()}

// ---------- elegir / evolucionar raza ----------
function raceBonusTxt(k,st){const R=RACES[k];return '+'+pct(R.b[st])+' '+R.bn}
function openRace(force){const cur=myRace(),lv=rp().lvl;
 if(cur&&!force){const R=RACES[cur],st=rStage(lv),sb=R.subs[PG().rs],nx=RLV[st+1];
  open('<span class="tag">'+R.ic+' TU RAZA</span><canvas id="rc-c" width="240" height="250" style="width:120px;height:125px;display:block;margin:0 auto"></canvas><h2 style="text-align:center;margin:2px 0">'+esc(sb&&st>=2?sb[0]:R.n)+'</h2><p class="soft" style="text-align:center;margin:0">Etapa '+(st+1)+' de 4: <b>'+R.st[st]+'</b></p>'+
   '<div class="rk">'+R.st.map((n,i)=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;opacity:'+(i<=st?1:.55)+'"><span>'+(i<=st?'✅':'🔒')+'</span><span><b>'+n+'</b><div class="soft" style="font-size:12px">Nivel '+RLV[i]+' · '+raceBonusTxt(cur,i)+'</div></span><canvas data-st="'+i+'" width="90" height="100" style="width:45px;height:50px"></canvas></div>').join('')+'</div>'+
   (nx?'<p class="soft" style="text-align:center;font-size:13px">Siguiente evolución al nivel '+nx+'</p>':'<p style="text-align:center">👑 ¡Evolución final!</p>')+
   (st>=2&&!sb?'<div class="lbl">🔀 Elige tu subraza (para siempre)</div><div class="row">'+Object.entries(R.subs).map(([k,v])=>'<button class="btn" data-sub="'+k+'" style="background:'+v[1]+';color:#1c1328">'+v[0]+'<br><small>+'+pct(v[3])+' '+v[4]+'</small></button>').join('')+'</div>':st<2?'<p class="soft" style="font-size:12px;text-align:center">🔀 Al nivel 35 eliges una subraza: '+Object.values(R.subs).map(v=>v[0]).join(' o ')+'.</p>':'<p class="soft" style="text-align:center;font-size:12px">Subraza: '+sb[0]+' (+'+pct(sb[3])+' '+sb[4]+')</p>')+
   '<div class="lbl">Extra</div>'+premRow('raza_aura')+'<button class="btn alt" id="rc-ch" style="width:100%;margin-top:6px">Cambiar de raza (5,000 🪙)</button>');
  const g=$('#rc-c').getContext('2d');drawChar(g,120,235,2.6,Object.assign({},S.look,raceL()),0,0,1,'',0);
  document.querySelectorAll('#modal canvas[data-st]').forEach(cv=>drawChar(cv.getContext('2d'),45,95,1.4,Object.assign({},S.look,raceL(),{rst:+cv.dataset.st}),1,0,1,'',0));
  document.querySelectorAll('#modal [data-sub]').forEach(b=>b.onclick=()=>{const v=R.subs[b.dataset.sub];if(!confirm('¿Ser '+v[0]+'? No se puede cambiar después (salvo cambiando de raza).'))return;PG().rs=b.dataset.sub;scheduleSave();livePublish(true);toast('🔀 ¡Ahora eres '+v[0]+'!');snd(1046,.2);openRace()});
  document.querySelectorAll('#modal [data-pk]').forEach(b=>b.onclick=()=>{if(!b.disabled)buyPack(b.dataset.pk,b)});
  $('#rc-ch').onclick=()=>openRace(true);return}
 let sel=cur||'soul';const draw=()=>{const R=RACES[sel];
  open('<span class="tag">🧬 '+(cur?'CAMBIAR DE RAZA':'ELIGE TU RAZA')+'</span><h2 style="margin-top:6px">'+(cur?'¿Nueva raza?':'¿Qué raza eres?')+'</h2><p class="soft" style="font-size:13px">Cada raza evoluciona al subir de nivel (1, 15, 35 y 60): su aspecto cambia y su bono crece. Al nivel 35 eliges una subraza.</p>'+
   '<div class="grid" id="rc-l">'+Object.entries(RACES).map(([k,v])=>'<button class="item" data-r="'+k+'" style="border:'+(k===sel?'3px solid '+v.col:'0')+';cursor:pointer;color:var(--ink)"><div style="font-size:28px">'+v.ic+'</div><b>'+v.n+'</b><div class="soft" style="font-size:11px">'+v.bn+'</div></button>').join('')+'</div>'+
   '<div class="rk" style="border:2px solid '+R.col+'"><div style="display:flex;justify-content:space-around">'+[0,1,2,3].map(i=>'<div style="text-align:center"><canvas data-st="'+i+'" width="110" height="130" style="width:55px;height:65px"></canvas><div class="soft" style="font-size:10px">Nv '+RLV[i]+'</div></div>').join('')+'</div>'+
   '<p style="margin:6px 0;font-size:14px"><b>'+R.ic+' '+R.n+':</b> '+esc(R.d)+'</p><p class="soft" style="font-size:12.5px;margin:0">Bono: '+R.b.map((v,i)=>'+'+pct(v)).join(' → ')+' '+R.bn+'. Subrazas: '+Object.values(R.subs).map(v=>v[0]+' (+'+pct(v[3])+' '+v[4]+')').join(' o ')+'.</p></div>'+
   '<button class="btn" id="rc-ok" style="width:100%">'+(cur?(cur===sel?'Es tu raza actual':'Cambiar a '+R.n+' · 5,000 🪙'):'¡Soy '+R.n+'!')+'</button>'+(cur?'<button class="btn alt" id="rc-b" style="width:100%;margin-top:6px">Volver</button>':''));
  document.querySelectorAll('#modal canvas[data-st]').forEach(cv=>drawChar(cv.getContext('2d'),55,124,1.55,Object.assign({},S.look,{rz:sel,rst:+cv.dataset.st,rs:''}),1,0,1,'',0));
  $('#rc-l').onclick=e=>{const b=e.target.closest('[data-r]');if(b){sel=b.dataset.r;draw()}};if($('#rc-b'))$('#rc-b').onclick=()=>openRace();
  $('#rc-ok').onclick=async()=>{if(cur===sel)return;if(cur){if(!confirm('¿Cambiar a '+RACES[sel].n+' por 5,000 monedas? Pierdes tu subraza.'))return;const ok=await buy(5000,()=>{},'');if(!ok)return}
   PG().rz=sel;PG().rs='';scheduleSave();livePublish(true);snd(784,.15);setTimeout(()=>snd(1175,.25),150);toast(RACES[sel].ic+' ¡Ahora eres '+RACES[sel].n+'!');close();setTimeout(()=>openRace(),300)}};draw()}
// a los que no tienen raza les sale el menú (nuevos y los que ya jugaban)
setInterval(()=>{try{if(registered&&mode==='city'&&!DG&&!FUT&&!M.classList.contains('on')&&!myRace()&&(localStorage.getItem('oc_tuto')||rp().lvl>3))openRace()}catch(e){}},4000);
PREM1.raza_aura=['✨','Aura de raza','Chispas animadas del color de tu raza alrededor de tu personaje. Solo se ve bonito, no da poder.','1.99'];
ACH.push(['rz1','Elegido','Elige tu raza',s=>!!(s.pg&&s.pg.rz),'Elegido'],['rz4','Evolución final','Llega a la última etapa de tu raza (nivel 60)',s=>!!(s.pg&&s.pg.rz)&&rp().lvl>=60,'Evolucionado']);
TUTO.splice(1,0,['🧬','Tu raza','Eres Soul, Demonio, Elfo, Bestia, Cyborg o Dracónido. Tu raza <b>evoluciona</b> al subir de nivel (1, 15, 35 y 60): cambia tu aspecto y crece su bono. La ves en Más → Mi raza.',null]);

NEWS.unshift(['2026-11-29','🧬 Razas y gran equilibrio',['¡Elige tu raza! Soul, Demonio, Elfo, Bestia, Cyborg o Dracónido. Evolucionan al nivel 15, 35 y 60: cambia su aspecto y crece su bono. Al nivel 35 eliges subraza. Míralo en Más → Mi raza.','Armas reajustadas: el daño ahora sube parejo con el precio (la Trueno, el Martillo y las armas a distancia pegan mucho más; algunas que estaban rotas pegan menos).','Las habilidades rinden menos después de 40 puntos y la velocidad de caminar tiene tope.','Torre infinita: premio cada 10 pisos (y materiales del Vacío desde el 30).','Mazmorras II más parejas: los jefes de las primeras ya no son tan fáciles.','Las misiones de vecinos, historias y el Jefe Mundial dan más experiencia y monedas según tu nivel.','Arreglado: ya no sale “Ese vecino ya se fue” al atacar en una mazmorra.']]);

/* ======================= v46: BICHOS — EVOLUCIÓN, ENTRENADOR DEL DÍA, LIGA, HUEVOS Y COMPAÑERO ======================= */
const evM=b=>1+.15*((b&&b.ev)|0);
const bxName=b=>{const n=(BSP[b.s]||{n:'?'}).n,e=b.ev|0;return e>=2?'Ultra '+n:e===1?'Mega '+n:n};
const EVLV=[20,40],EVC=[400,1500];
function drawBichoE(g,b,x,y,s,t,sh){const sp=BSP[b.s];if(!sp)return;const e=b.ev|0;
 if(e){g.save();const r=34*s*(1+.12*e),gr=g.createRadialGradient(x,y-r*.6,2,x,y-r*.6,r);gr.addColorStop(0,sp.c1+'88');gr.addColorStop(1,sp.c1+'00');g.fillStyle=gr;g.beginPath();g.arc(x,y-r*.6,r*(1+.05*Math.sin(t*4)),0,7);g.fill();g.restore()}
 drawBicho(g,sp,x,y,s*(1+.12*e),t,sh);
 if(e>=2){g.save();g.translate(x,y-58*s*(1+.12*e)+Math.sin(t*3)*2*s);g.scale(s*.9,s*.9);g.fillStyle='#ffc94d';g.beginPath();g.moveTo(-12,6);g.lineTo(-12,-6);g.lineTo(-6,0);g.lineTo(0,-10);g.lineTo(6,0);g.lineTo(12,-6);g.lineTo(12,6);g.closePath();g.fill();g.restore()}
 if(e>=1){g.save();for(let i=0;i<4;i++){const a=t*2+i*1.57;g.fillStyle='#fff';g.globalAlpha=.6+.4*Math.sin(t*5+i);g.beginPath();g.arc(x+Math.cos(a)*30*s,y-30*s+Math.sin(a)*12*s,1.6*s,0,7);g.fill()}g.restore()}}
function bxEvolve(b){const e=b.ev|0;if(e>=2)return;if(b.lv<EVLV[e]){toast('Necesita nivel '+EVLV[e]+' para evolucionar');return}
 buy(EVC[e],()=>{S.bichos=(S.bichos||[]).map(x=>x.id===b.id?Object.assign({},x,{ev:e+1}):x)},'').then(ok=>{if(!ok)return;const nb=S.bichos.find(x=>x.id===b.id);snd(660,.15);setTimeout(()=>snd(990,.2),150);setTimeout(()=>snd(1320,.3),300);
  let k=0;open('<span class="tag">✨ EVOLUCIÓN</span><canvas id="ev-c" width="400" height="300" style="width:200px;display:block;margin:0 auto"></canvas><h2 style="text-align:center" id="ev-t">¿Qué está pasando?</h2><button class="btn" id="ev-ok" style="width:100%;display:none">¡Genial!</button>');
  const g=$('#ev-c').getContext('2d'),t0=performance.now();const lp=()=>{if(!$('#ev-c'))return;const t=(performance.now()-t0)/1000;g.clearRect(0,0,400,300);const ph=Math.min(1,t/2.5),flick=t<2.5&&Math.sin(t*(6+t*14))>0;
   drawBichoE(g,flick?b:nb,200,270,3,t,b.sh);if(t<2.5){g.fillStyle='rgba(255,255,255,'+(ph*.7)+')';g.beginPath();g.arc(200,170,40+ph*120,0,7);g.fill()}
   if(t>2.5&&!k){k=1;$('#ev-t').textContent='¡'+BSP[b.s].n+' evolucionó a '+bxName(nb)+'!';$('#ev-ok').style.display='block';burst(P.x,P.y-40,'#fff')}requestAnimationFrame(lp)};lp();
  $('#ev-ok').onclick=()=>openBicho(b.id)})}
function bxBichoExtras(b){const e=b.ev|0,box=document.createElement('div');box.style.cssText='display:grid;gap:10px;margin-bottom:10px';
 box.innerHTML=(e<2?'<button class="btn" id="bb-ev" style="background:linear-gradient(90deg,#b37bff,#ff4fd8)">✨ Evolucionar a '+(e?'Ultra':'Mega')+' · '+(b.lv>=EVLV[e]?EVC[e].toLocaleString('es-MX')+' 🪙':'nivel '+EVLV[e])+'</button>':'<p style="text-align:center;margin:0">👑 Evolución máxima</p>')+
  (b.lv<50?'<button class="btn alt" id="bb-gl">🍬 Dar golosina (+1 nivel) · tienes '+have('golosina')+(have('golosina_x')?' · 🍭 Súper (+5): '+have('golosina_x'):'')+'</button>':'<p style="text-align:center;margin:0">⭐ Nivel máximo</p>')+(BBON[b.s]?'<p style="text-align:center;margin:0;color:var(--gold);font-size:13px">✨ Bono de compañero: '+bBonTxt(b.s)+'</p>':'')+'<button class="btn alt" id="bb-cp">'+(PG().bcp===b.id?'⚔️ Ya es tu compañero de mazmorra (quitar)':'⚔️ Llevarlo a las mazmorras')+'</button><p class="soft" style="font-size:12px;margin:0;text-align:center">Fuerza '+Math.round(bstats(b).atk)+' · Vida '+bstats(b).hp+(e?' · +'+(15*e)+'% por evolución':'')+'</p>';
 const grid=$('#bb-bud').parentElement;grid.parentElement.insertBefore(box,grid);
 if($('#bb-ev'))$('#bb-ev').onclick=()=>bxEvolve(b);if($('#bb-gl'))$('#bb-gl').onclick=()=>bxFeed(b);$('#bb-cp').onclick=()=>{PG().bcp=PG().bcp===b.id?'':b.id;scheduleSave();toast(PG().bcp?'⚔️ '+bxName(b)+' pelea contigo en las mazmorras':'Listo');openBicho(b.id)}}

// ---------- compañero de mazmorra ----------
function bxComp(){const id=PG().bcp;return id?(S.bichos||[]).find(b=>b.id===id):null}
function bxDgUpdate(dt){const d=DG,b=bxComp();if(!d||!b||d.D.duel||d.pb||d.D.gather)return;const p=d.p;d.bx=d.bx||{x:p.x+40,y:p.y+10,cd:1.5,sh:[]};const q=d.bx;
 q.x+=(p.x+(p.dir||1)*44-q.x)*Math.min(1,dt*4);q.y+=(p.y-6-q.y)*Math.min(1,dt*4);if(d.state!=='play')return;q.cd-=dt;
 if(q.cd<=0){let best=null,bd=460;d.en.forEach(e=>{if(e.hp<=0)return;const dd=Math.hypot(e.x-q.x,e.y-q.y);if(dd<bd){bd=dd;best=e}});
  if(best){q.cd=1.4;q.sh.push({x:q.x,y:q.y-18,tx:best,t:0,dmg:bstats(b).atk*.9*(1+rp().lvl*.02),col:BSP[b.s].c1})}else q.cd=.3}
 q.sh=q.sh.filter(s=>{s.t+=dt;const e=s.tx,dx=e.x-s.x,dy=e.y-s.y,dd=Math.hypot(dx,dy)||1;s.x+=dx/dd*480*dt;s.y+=dy/dd*480*dt;if(dd<18||e.hp<=0){if(e.hp>0){e.hp-=s.dmg;e.hit=.15;dmgNum(e.x,e.y-e.r,s.dmg,s.col)}return false}return s.t<2})}
function bxDgDraw(g){const d=DG,q=d&&d.bx,b=bxComp();if(!q||!b)return;drawBichoE(g,b,q.x,q.y+14,.75,T,b.sh);q.sh.forEach(s=>{g.fillStyle=s.col;g.beginPath();g.arc(s.x,s.y,6,0,7);g.fill();g.globalAlpha=.4;g.beginPath();g.arc(s.x,s.y,11,0,7);g.fill();g.globalAlpha=1})}

// ---------- huevos (nacen caminando) ----------
const EGGN=[[8000,'Huevo común','#cdbfd9'],[15000,'Huevo raro','#59a7ff'],[25000,'Huevo épico','#b37bff'],[40000,'Huevo legendario','#ffc94d']];
const eggs=()=>(PG().egg||[]).slice();
function eggGive(r,why){const E=eggs();if(E.length>=3){toast('🥚 Ya tienes 3 huevos: deja nacer alguno primero');return false}E.push([r,0]);PG().egg=E;scheduleSave();toast('🥚 ¡'+EGGN[r][1]+'!'+(why?' '+why:'')+' Camina para que nazca');return true}
let eggLast=null,eggSave=0;
function eggTick(){if(mode!=='city'||!PG().egg||!PG().egg.length){eggLast=null;return}const cur=[P.x,P.y];if(eggLast){const d=Math.hypot(cur[0]-eggLast[0],cur[1]-eggLast[1]);if(d>0&&d<120){const E=eggs();E.forEach(e=>e[1]+=Math.round(d));PG().egg=E;
  const ready=E.findIndex(e=>e[1]>=EGGN[e[0]][0]);if(ready>=0)eggHatch(ready);else if(Date.now()-eggSave>20000){eggSave=Date.now();scheduleSave()}}}eggLast=cur}
function eggHatch(i){const E=eggs(),r=E[i][0];E.splice(i,1);PG().egg=E;const pool=BSPEC.filter(b=>b[6]===r);const sp=BSP[pool[Math.floor(Math.random()*pool.length)][0]];
 const b={id:rid(),s:sp.id,lv:1+r*6,sh:Math.random()<1/32?1:0};S.bichos=(S.bichos||[]).concat([b]);if(!(S.dex||[]).includes(sp.id))S.dex=(S.dex||[]).concat([sp.id]);scheduleSave();snd(880,.1);setTimeout(()=>snd(1320,.2),120);
 open('<span class="tag" style="background:'+RARC[r]+'">🐣 ¡NACIÓ!</span><canvas id="eg-c" width="400" height="300" style="width:200px;display:block;margin:0 auto"></canvas><h2 style="text-align:center">'+(b.sh?'✨ ':'')+sp.n+'</h2><p class="soft" style="text-align:center">'+RARN[r]+' · nivel '+b.lv+(b.sh?' · ¡brillante!':'')+'</p><button class="btn" id="eg-ok" style="width:100%">Ver mis bichos</button>');
 const g=$('#eg-c').getContext('2d'),t0=performance.now();const lp=()=>{if(!$('#eg-c'))return;const t=(performance.now()-t0)/1000;g.clearRect(0,0,400,300);if(t<1.2){g.save();g.translate(200,230);g.rotate(Math.sin(t*30)*.2*(1-t/1.2));g.fillStyle=EGGN[r][2];g.beginPath();g.ellipse(0,-40,40,52,0,0,7);g.fill();g.restore()}else drawBicho(g,sp,200,270,3,t,b.sh);requestAnimationFrame(lp)};lp();$('#eg-ok').onclick=()=>openBichos()}
function eggsHtml(){const E=eggs();return E.length?E.map(e=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto"><span style="font-size:22px">🥚</span><span><b style="color:'+EGGN[e[0]][2]+'">'+EGGN[e[0]][1]+'</b><div style="height:8px;border-radius:6px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:4px"><div style="height:100%;width:'+Math.min(100,e[1]/EGGN[e[0]][0]*100)+'%;background:'+EGGN[e[0]][2]+'"></div></div></span><span class="soft">'+Math.round(e[1]/10)+'/'+EGGN[e[0]][0]/10+' m</span></div>').join(''):'<p class="soft">No tienes huevos. Se ganan con el entrenador del día, la liga semanal y eventos.</p>'}
const eggRoll=()=>{const x=Math.random();return x<.03?3:x<.15?2:x<.45?1:0};

// ---------- entrenador del día ----------
function srand(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647}
const BXNAMES=['Profe Tavo','Doña Bicha','El Güero Rayo','La Capitana Lodo','Míster Chispa','Tía Escamas','El Niño Volcán','Sor Sombra'];
function dailyTrainer(){const r=srand(DAYN()*97+13),best=Math.max(5,...(S.bichos||[]).map(b=>b.lv)),lv=Math.min(52,best+2);const pool=BSPEC.filter(b=>b[6]<=2);
 const team=[0,1,2].map(i=>{const sp=pool[Math.floor(r()*pool.length)];return{id:'dly'+i,s:sp[0],lv:Math.max(3,lv-(2-i)),sh:0,ev:lv>=40?1:0}});return{name:BXNAMES[Math.floor(r()*BXNAMES.length)],team}}
// ---------- liga semanal (contra los equipos guardados de otros jugadores) ----------
const WKN=()=>Math.floor((DAYN()+3)/7);
const lgRef=w=>rRef(rdb,'blg/'+w);
function lgFightsLeft(){const k=PG().bwk||{};return k.d===DAYN()?Math.max(0,5-(k.n|0)):5}
async function lgOpen(){open('<span class="tag">🏆 LIGA SEMANAL DE BICHOS</span><h2 style="margin-top:8px">Liga de la semana</h2><p class="soft" style="font-size:13px">Pelea contra los equipos de otros vecinos. Gana = +3 puntos. Tienes 5 peleas al día. El lunes se reparten premios: 🥇 3,000 monedas + huevo legendario, 🥈🥉 1,500 + huevo épico, top 10: 500 + huevo raro.</p><div class="rk" id="lg-l"><p class="soft">Cargando…</p></div><button class="btn" id="lg-go" style="width:100%">⚔️ Buscar rival ('+lgFightsLeft()+' hoy)</button><button class="btn alt" id="lg-b" style="width:100%;margin-top:6px">Volver</button>');
 $('#lg-b').onclick=openTrainers;$('#lg-go').onclick=lgFight;
 try{await lgClaim();const s=await rGet(lgRef(WKN()));const v=s.val()||{};const L=Object.entries(v).map(([u,x])=>[u,x]).sort((a,b)=>(b[1].p|0)-(a[1].p|0)).slice(0,20);
  $('#lg-l').innerHTML=L.length?L.map(([u,x],i)=>'<div class="rrow'+(u===uid?' me':'')+'"><span>'+(['🥇','🥈','🥉'][i]||i+1)+'</span><span>'+esc(x.n||'?')+'</span><span>'+(x.p|0)+' pts</span></div>').join(''):'<p class="soft">Nadie ha peleado esta semana. ¡Sé el primero!</p>'}catch(e){$('#lg-l').innerHTML='<p class="soft">No se pudo cargar la liga.</p>'}}
async function lgFight(){if(!lgFightsLeft()){toast('Ya hiciste tus 5 peleas de hoy. Vuelve mañana');return}
 pickTeam(async team=>{const w=WKN();const mine=team.map(b=>({s:b.s,lv:b.lv,ev:b.ev|0,sh:b.sh|0}));let foe=null,fn='';
  try{const s=await rGet(lgRef(w));const v=s.val()||{};const L=Object.entries(v).filter(([u,x])=>u!==uid&&x.b&&x.b.length);if(L.length){const [u,x]=L[Math.floor(Math.random()*L.length)];foe=x.b.map((b,i)=>Object.assign({id:'lg'+i},b));fn=x.n}}catch(e){}
  if(!foe){const t=dailyTrainer();foe=t.team.map(b=>Object.assign({},b,{lv:Math.max(3,b.lv-3)}));fn='Retador de la liga'}
  const k=PG().bwk||{};PG().bwk={d:DAYN(),n:(k.d===DAYN()?k.n|0:0)+1};scheduleSave();
  rUpdate(rRef(rdb,'blg/'+w+'/'+uid),{n:S.name,b:mine,t:Date.now()}).catch(()=>{});
  batStart(team,foe,{name:fn,bx:'lg'})})}
async function lgClaim(){const w=WKN(),last=w-1,got=PG().blg|0;if(got>=last)return;PG().blg=last;scheduleSave();
 try{const s=await rGet(lgRef(last));const v=s.val()||{};const L=Object.entries(v).sort((a,b)=>(b[1].p|0)-(a[1].p|0));const i=L.findIndex(([u])=>u===uid);if(i<0||!(L[i][1].p>0))return;
  const [c,r]=i===0?[3000,3]:i<3?[1500,2]:i<10?[500,1]:[150,0];const g=earn(c,1);eggGive(r);open('<span class="tag">🏆 PREMIO DE LA LIGA</span><h2 style="margin-top:8px">¡Quedaste en el lugar '+(i+1)+'!</h2><p style="text-align:center">+'+g+' monedas · 🥚 '+EGGN[r][1]+'</p><button class="btn" id="lc-ok" style="width:100%">¡Genial!</button>');$('#lc-ok').onclick=lgOpen}catch(e){}}
function bxEnd(B,win){if(B.bx==='lg'&&win){const w=WKN();rTx(rRef(rdb,'blg/'+w+'/'+uid+'/p'),p=>Math.min(300,(p|0)+3)).catch(()=>{});setTimeout(()=>toast('🏆 +3 puntos de liga'),600)}
 if(B.bx==='dly'&&win){PG().btd=DAYN();scheduleSave();const g=earn(lvC(150));addXP(lvX(80),1);const egg=Math.random()<.5;if(egg)eggGive(eggRoll(),'del entrenador del día');
  setTimeout(()=>toast('🌟 Entrenador del día vencido: +'+g+' monedas'+(egg?' y un huevo':'')),700)}}
function bxTrainerExtras(){const host=$('#trl');if(!host)return;const box=document.createElement('div');const dt=dailyTrainer(),done=PG().btd===DAYN();
 box.innerHTML='<div class="lbl" style="margin-top:8px">Más batallas</div><div class="rk">'+
  '<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><div><b>🌟 Entrenador del día: '+dt.name+'</b><div class="soft" style="font-size:12px">'+dt.team.map(x=>BSP[x.s].n+' Nv'+x.lv).join(', ')+' · premio + 50% de huevo</div></div><button class="btn" id="bx-d" style="min-height:42px;padding:4px 14px" '+(done?'disabled':'')+'>'+(done?'✅ Hoy':'Pelear')+'</button></div>'+
  '<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><div><b>🏆 Liga semanal</b><div class="soft" style="font-size:12px">Contra equipos de otros vecinos · premios cada lunes</div></div><button class="btn" id="bx-l" style="min-height:42px;padding:4px 14px">Entrar</button></div></div>'+
  '<div class="lbl">🥚 Mis huevos</div><div class="rk">'+eggsHtml()+'</div>';
 host.parentElement.insertBefore(box,host.nextSibling);$('#bx-l').onclick=lgOpen;if(!done)$('#bx-d').onclick=()=>pickTeam(t=>batStart(t,dt.team,{name:dt.name,bx:'dly'}))}
NEWS.unshift(['2026-11-29','🐛 Bichos al siguiente nivel',['Evoluciones: tus bichos evolucionan a Mega (nivel 20) y Ultra (nivel 40), más grandes y 15% más fuertes cada vez.','Entrenador del día: un rival nuevo cada día con premio y 50% de probabilidad de huevo.','Liga semanal: pelea contra los equipos de otros vecinos (5 al día). Premios cada lunes.','Huevos: camina para que nazcan bichos (común, raro, épico o legendario).','Compañero de mazmorra: lleva un bicho que dispara a los enemigos.','Las razas ahora cambian mucho más el cuerpo al evolucionar.']]);

/* ======================= v47: RACHA, MISIONES DIARIAS/SEMANALES, TIENDA DEL DÍA Y NAVIDAD ======================= */
// ---------- racha de días seguidos ----------
const RCHP=[100,150,200,250,300,400,600];
function rchCheck(){const g=PG(),d=DAYN(),r=g.rch||{d:0,n:0};if(r.d===d)return null;const n=r.d===d-1?(r.n|0)+1:1;g.rch={d,n};const day=((n-1)%7)+1;const c=earn(lvC(RCHP[day-1]),1);passAdd(60);let egg='';if(day===7&&eggGive(1))egg=' y un 🥚 huevo raro';scheduleSave();return{n,day,c,egg}}
// ---------- misiones diarias y semanales (usan tus estadísticas) ----------
const DQP=[['js',[2,2,3],'Completa {n} turnos de tu vocación','💼'],['k',[30,50,70],'Derrota {n} monstruos','👹'],['b',[1,2,3],'Vence {n} jefes','💀'],['w',[2,3,4],'Completa {n} mazmorras','🏰'],['c',[2,3,5],'Atrapa {n} bichos','🐛'],['ar',[1,2,3],'Arresta {n} ladrones (policía)','🚓'],['wb',[1,1,1],'Ayuda contra el Jefe Mundial','🌍']];
const WQP=[['js',[5,7,10],'Completa {n} turnos de tu vocación esta semana','💼'],['k',[300,450,600],'Derrota {n} monstruos esta semana','👹'],['b',[10,15,20],'Vence {n} jefes esta semana','💀'],['w',[12,18,25],'Completa {n} mazmorras esta semana','🏰'],['c',[12,18,25],'Atrapa {n} bichos esta semana','🐛']];
const stv=k=>k==='js'?(((PG().x3||{}).js)|0):(ST()[k]|0);
function dlyGen(){const g=PG(),d=DAYN(),w=WKN();let D=g.dly||{};let ch=false;
 if(D.d!==d){const r=srand(d*31+(uid||'x').length*7),pool=DQP.filter(x=>(x[0]!=='ar'||S.job==='policia')&&x[0]!=='js').slice();const q=[];if(S.job&&JOBS[S.job]){const x=DQP.find(y=>y[0]==='js'),tier=Math.min(2,Math.floor(rp().lvl/20));q.push([x[0],x[1][tier],stv(x[0]),0])}while(q.length<3&&pool.length){const i=Math.floor(r()*pool.length),x=pool.splice(i,1)[0];const tier=Math.min(2,Math.floor(rp().lvl/20));q.push([x[0],x[1][tier],stv(x[0]),0])}D=Object.assign({},D,{d,q,all:0});ch=true}
 if(!D.w||D.w.w!==w){const r=srand(w*53+11),WP=WQP.filter(y=>y[0]!=='js'||S.job),x=WP[Math.floor(r()*WP.length)],tier=Math.min(2,Math.floor(rp().lvl/20));D=Object.assign({},D,{w:{w,q:[x[0],x[1][tier],stv(x[0]),0]}});ch=true}
 if(S.job&&JOBS[S.job]&&D.q&&D.q.length===3&&!D.q.some(x=>x[0]==='js')&&!D.q[2][3]){const tier=Math.min(2,Math.floor(rp().lvl/20));D=Object.assign({},D,{q:D.q.slice(0,2).concat([['js',[2,2,3][tier],stv('js'),0]])});ch=true}
 if(ch){g.dly=D;scheduleSave()}return D}
const qProg=q=>Math.min(q[1],stv(q[0])-q[2]);
const qTxt=(P0,q)=>{const x=P0.find(y=>y[0]===q[0]);if(q[0]==='js'&&S.job&&JOBS[S.job])return JOBS[S.job].ic+' '+x[2].replace('{n}',q[1]).replace('tu vocación',JOBS[S.job].n);return x?x[3]+' '+x[2].replace('{n}',q[1]):q[0]};
function dlyClaim(i){const D=dlyGen();const q=i==='w'?D.w.q:D.q[i];if(!q||q[3]||qProg(q)<q[1])return;q[3]=1;let c,x;
 if(i==='w'){c=earn(lvC(800),1);x=lvX(500);addXP(x,1);passAdd(600);eggGive(Math.random()<.3?2:1,'de la misión semanal')}else{c=earn(lvC(150),1);x=lvX(100);addXP(x,1);passAdd(120)}
 if(i!=='w'&&!D.all&&D.q.every(y=>y[3])){D.all=1;passAdd(150);eggGive(Math.random()<.25?1:0,'por completar las 3 misiones del día')}
 PG().dly=D;warAdd(2);tpAdd(5);scheduleSave();coin();toast('✅ +'+c+' monedas · +'+x+' XP');openDaily()}
// ---------- tienda del día ----------
const SHPOOL=[['golosina',3,450],['golosina_x',1,1500,20],['diamante',3,600],['cuarzo',5,500],['oro',8,450],['p_vida',3,120],['p_fuerza',2,160],['p_escudo',2,200],['p_suerte',2,260],['resina',8,120],['hongo',6,200],['esencia_x',3,900,30],['fragmento',1,1200,30],['egg1',1,900],['egg2',1,2500,20]];
function shopToday(){const r=srand(DAYN()*13+7),pool=SHPOOL.filter(x=>!x[3]||rp().lvl>=x[3]).slice(),L=[];while(L.length<4&&pool.length)L.push(pool.splice(Math.floor(r()*pool.length),1)[0]);return L}
function shopBuy(i){const it=shopToday()[i],g=PG(),sh=g.shp&&g.shp.d===DAYN()?g.shp:{d:DAYN(),b:[]};if(sh.b.includes(i))return;
 buy(it[2],()=>{if(it[0].startsWith('egg')){}else{const L=Object.assign({},S.loot||{});L[it[0]]=(L[it[0]]|0)+it[1];S.loot=L}PG().shp={d:DAYN(),b:sh.b.concat([i])}},'').then(ok=>{if(!ok)return;if(it[0].startsWith('egg'))eggGive(+it[0][3]);toast('🛒 ¡Comprado!');openDaily('t')})}
const shName=it=>it[0]==='egg1'?'🥚 Huevo raro':it[0]==='egg2'?'🥚 Huevo épico':it[1]+' × '+(LOOT[it[0]]?LOOT[it[0]][0]:it[0]);
function openDaily(tab){tab=tab||'m';const D=dlyGen(),r=PG().rch||{n:0};const T0=[['m','✅ Misiones'],['t','🛒 Tienda del día'],['r','🔥 Racha']];let h='';
 if(tab==='m'){h=D.q.map((q,i)=>{const p=qProg(q),ok=p>=q[1];return '<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><span><b>'+qTxt(DQP,q)+'</b><div class="soft" style="font-size:12px">'+Math.max(0,p)+'/'+q[1]+' · +'+lvC(150)+' 🪙 +'+lvX(100)+' XP</div></span><button class="btn" data-q="'+i+'" style="min-height:40px;padding:2px 12px" '+(q[3]||!ok?'disabled':'')+'>'+(q[3]?'✅':ok?'Cobrar':'…')+'</button></div>'}).join('')+
  '<p class="soft" style="font-size:12px">Completa las 3 del día para ganar un 🥚 huevo. Se renuevan a medianoche.</p><div class="lbl">📅 Misión de la semana</div>'+(()=>{const q=D.w.q,p=qProg(q),ok=p>=q[1];return '<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><span><b>'+qTxt(WQP,q)+'</b><div class="soft" style="font-size:12px">'+Math.max(0,p)+'/'+q[1]+' · +'+lvC(800)+' 🪙 +'+lvX(500)+' XP + 🥚</div></span><button class="btn" data-q="w" style="min-height:40px;padding:2px 12px" '+(q[3]||!ok?'disabled':'')+'>'+(q[3]?'✅':ok?'Cobrar':'…')+'</button></div>'})()}
 if(tab==='t'){const sh=PG().shp&&PG().shp.d===DAYN()?PG().shp.b:[];h='<p class="soft" style="font-size:13px">Ofertas que cambian cada día. Cada una se compra una vez.</p>'+shopToday().map((it,i)=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><span><b>'+shName(it)+'</b></span><button class="btn" data-s="'+i+'" style="min-height:40px;padding:2px 12px" '+(sh.includes(i)?'disabled':'')+'>'+(sh.includes(i)?'✅':it[2].toLocaleString('es-MX')+' 🪙')+'</button></div>').join('')}
 if(tab==='r')h='<p style="text-align:center;font-size:18px">🔥 Llevas <b>'+(r.n|0)+'</b> día'+((r.n|0)===1?'':'s')+' seguidos</p><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">'+RCHP.map((v,i)=>{const cur=(((r.n|0)-1)%7)+1;return '<div class="item" style="padding:6px 2px;'+(i+1<=cur?'background:rgba(255,201,77,.25)':'')+'"><b style="font-size:12px">Día '+(i+1)+'</b><div class="soft" style="font-size:11px">'+(i===6?'🥚+'+lvC(v):lvC(v))+'</div></div>'}).join('')+'</div><p class="soft" style="font-size:12px">Entra cada día para no perder tu racha. El día 7 da un huevo raro y vuelve a empezar.</p>';
 open('<span class="tag">🎁 DIARIO</span><div class="row" id="dl-t" style="flex-wrap:wrap;margin-top:8px">'+T0.map(([k,n])=>'<button class="opt'+(k===tab?' sel':'')+'" data-t="'+k+'">'+n+'</button>').join('')+'</div><div class="rk">'+h+'</div>');
 $('#dl-t').onclick=e=>{const b=e.target.closest('[data-t]');if(b)openDaily(b.dataset.t)};document.querySelectorAll('#modal [data-q]').forEach(b=>b.onclick=()=>dlyClaim(b.dataset.q==='w'?'w':+b.dataset.q));document.querySelectorAll('#modal [data-s]').forEach(b=>b.onclick=()=>shopBuy(+b.dataset.s))}
// al entrar cada día: racha + aviso
setInterval(()=>{try{if(!registered||mode!=='city'||DG||FUT||M.classList.contains('on')||!myRace())return;const res=rchCheck();if(!res)return;dlyGen();
 open('<span class="tag">🔥 RACHA DIARIA</span><h2 style="margin-top:8px;text-align:center">¡Día '+res.n+' seguido!</h2><p style="text-align:center;font-size:17px">+'+res.c+' monedas'+res.egg+'</p><p class="soft" style="text-align:center">Tienes 3 misiones nuevas y ofertas en la tienda del día.</p><div class="row"><button class="btn" id="rc-d">🎁 Ver diario</button>'+(isXmas()?'<button class="btn alt" id="rc-x">🎄 Calendario</button>':'')+'</div>');coin();
 $('#rc-d').onclick=()=>openDaily();if($('#rc-x'))$('#rc-x').onclick=openXmas}catch(e){}},5000);

// ---------- NAVIDAD (todo diciembre) ----------
const isXmas=()=>window.__xmas??(new Date().getMonth()===11);
const xmDay=()=>window.__xday??new Date().getDate();
const XREW=d=>d===25?['🎁 Huevo legendario + 3,000 monedas','egg',3,3000]:d===1?['🎅 Gorro navideño (para siempre)','hat',0,200]:d%7===0?['🥚 Huevo épico','egg',2,300]:d%5===0?['💎 2 diamantes','mat','diamante',2]:d%3===0?['🥚 Huevo raro','egg',1,150]:d%2===0?['🧪 3 pociones de vida','mat','p_vida',3]:['🪙 Monedas',null,0,250+d*20];
function xmClaim(d){const g=PG(),N=Object.assign({d:[]},g.nav||{});if(N.d.includes(d)||d!==xmDay())return;const r=XREW(d);N.d=N.d.concat([d]);
 if(r[1]==='hat'){N.g=1;N.on=1}if(r[1]==='egg')eggGive(r[2]);if(r[1]==='mat'){const L=Object.assign({},S.loot||{});L[r[2]]=(L[r[2]]|0)+r[3];S.loot=L}
 const c=r[1]==='mat'?0:earn(r[3],1);g.nav=N;scheduleSave();livePublish(true);snd(1046,.15);setTimeout(()=>snd(1568,.2),150);toast('🎄 '+r[0]+(c?' · +'+c+' monedas':''));openXmas()}
function openXmas(){if(!isXmas()){toast('🎄 El calendario navideño abre en diciembre');return}const N=PG().nav||{d:[]},today=xmDay();
 open('<span class="tag">🎄 NAVIDAD EN LA CIUDAD</span><h2 style="margin-top:8px">Calendario de regalos</h2><p class="soft" style="font-size:13px">Del 1 al 25 de diciembre abre una casilla cada día. Nieva en la ciudad y el Jefe Mundial viene vestido de Santa (y de malas).</p><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px" id="xm-g">'+
  Array.from({length:25},(_,i)=>{const d=i+1,got=(N.d||[]).includes(d),can=d===today&&!got;return '<button class="item" data-d="'+d+'" style="border:0;padding:6px 2px;cursor:'+(can?'pointer':'default')+';color:var(--ink);background:'+(got?'rgba(95,224,181,.25)':can?'linear-gradient(135deg,#d6283c,#2f7d4a)':'rgba(255,255,255,.06)')+'"><b>'+d+'</b><div style="font-size:16px">'+(got?'✅':can?'🎁':d<today?'❌':'🔒')+'</div></button>'}).join('')+'</div>'+
  (N.g?'<button class="btn alt" id="xm-h" style="width:100%;margin-top:8px">🎅 '+(N.on?'Quitarme':'Ponerme')+' el gorro navideño</button>':'')+'<p class="soft" style="font-size:12px;margin-top:6px">Hoy: '+(today<=25?XREW(today)[0]:'¡Feliz Navidad!')+'</p>');
 $('#xm-g').onclick=e=>{const b=e.target.closest('[data-d]');if(b)xmClaim(+b.dataset.d)};if($('#xm-h'))$('#xm-h').onclick=()=>{const g=PG();g.nav=Object.assign({},g.nav,{on:g.nav.on?0:1});scheduleSave();livePublish(true);openXmas()}}
function xmHat(c,hy,dir){c.fillStyle='#d6283c';c.beginPath();c.moveTo(-14,hy-6);c.quadraticCurveTo(0,hy-30,dir*-20,hy-24);c.lineTo(14,hy-6);c.closePath();c.fill();c.fillStyle='#fff';rr(c,-15,hy-9,30,6,3);c.fill();c.beginPath();c.arc(dir*-20,hy-24,4,0,7);c.fill()}
function xmTree(c){if(!isXmas()||mode!=='city')return null;const x=CX+135,y=CY+20;if(!vis(x,y,200))return null;return[y,()=>{c.save();c.translate(x,y);c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,0,50,12,0,0,7);c.fill();c.fillStyle='#6b3f1f';c.fillRect(-8,-24,16,24);
 [[0,-150,40],[0,-110,56],[0,-66,72]].forEach(([tx,ty,w])=>{c.fillStyle='#1f7a3f';c.beginPath();c.moveTo(tx,ty-50);c.lineTo(tx+w,ty+30);c.lineTo(tx-w,ty+30);c.closePath();c.fill()});
 const cols=['#ff4f4f','#ffc94d','#59a7ff','#ff4fd8','#5fe0b5'];for(let i=0;i<18;i++){const ty=-180+i*9,tw=10+i*3.6;c.fillStyle=cols[(i+Math.floor(T*3))%5];c.beginPath();c.arc(Math.sin(i*2.3)*tw*.8,ty+14,3.4,0,7);c.fill()}
 c.fillStyle='#ffe14d';c.save();c.translate(0,-204);c.rotate(T*.6);c.beginPath();for(let i=0;i<10;i++){const r=i%2?6:14,a=i*Math.PI/5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill();c.restore();
 [[-40,-6,'#d6283c'],[34,-4,'#59a7ff'],[6,6,'#ffc94d']].forEach(([gx,gy,gc])=>{c.fillStyle=gc;c.fillRect(gx-10,gy-14,20,16);c.fillStyle='#fff';c.fillRect(gx-2,gy-14,4,16)});c.restore()}]}
function xmWB(c){if(!isXmas())return;c.save();c.translate(WB.x,WB.y-135);const b=Math.sin(T*2)*6;c.fillStyle='#d6283c';c.beginPath();c.moveTo(-70,-80+b);c.quadraticCurveTo(10,-210+b,90,-150+b);c.lineTo(70,-80+b);c.closePath();c.fill();c.fillStyle='#fff';rr(c,-80,-92+b,160,22,11);c.fill();c.beginPath();c.arc(92,-150+b,16,0,7);c.fill();
 c.beginPath();c.ellipse(0,40+b,70,36,0,0,Math.PI);c.fill();c.restore()}
NEWS.unshift(['2026-11-29','🎁 Diario y Navidad',['Racha diaria: entra cada día por monedas; el día 7 da huevo raro.','3 misiones diarias y 1 semanal con monedas, XP y huevos (Más → Diario).','Tienda del día con ofertas que cambian cada día.','🎄 En diciembre: nieve, árbol en la plaza, Jefe Mundial vestido de Santa y calendario de regalos del 1 al 25 (el día 1 te da un gorro navideño para siempre).']]);

/* ======================= v48: VECINO DEL MES, VOTACIONES Y GUERRA DE BARRIOS ======================= */
const CFG={vm:null,poll:null,loaded:0};
async function cfgLoad(){try{const d=await getDoc(doc(db,'ciudad','config'));const v=d.exists()?d.data():{};CFG.vm=v.vm||null;CFG.poll=v.poll||null;CFG.loaded=Date.now()}catch(e){}}
setTimeout(cfgLoad,4000);setInterval(cfgLoad,5*60000);
const isMe=()=>NORANK.includes(uid);
// ---------- vecino del mes (aparece en la plaza) ----------
const VMP={x:0,y:0,set:0};
function vmPos(){if(!VMP.set){let x=CX-150,y=CY+60;if(!okPos(x,y)){const p=freeNear(x,y,150);x=p[0];y=p[1]}VMP.x=x;VMP.y=y;VMP.set=1}return VMP}
function vmEnts(c,ents){const v=CFG.vm;if(!v||mode!=='city')return;const p=vmPos();if(!vis(p.x,p.y))return;ents.push([p.y,()=>{const g=c.createRadialGradient(p.x,p.y-40,4,p.x,p.y-40,60);g.addColorStop(0,'rgba(255,201,77,.35)');g.addColorStop(1,'rgba(255,201,77,0)');c.fillStyle=g;c.beginPath();c.arc(p.x,p.y-40,60,0,7);c.fill();
 drawChar(c,p.x,p.y,1.15,Object.assign({},v.l||{}),T,0,P.x>=p.x?1:-1,v.n,0);c.font='20px sans-serif';c.textAlign='center';c.fillText('⭐',p.x,p.y-104+Math.sin(T*4)*3);c.font='800 10px Poppins,sans-serif';c.fillStyle='#ffc94d';c.fillText('VECINO DEL MES',p.x,p.y-118);
 if(v.f&&Math.hypot(P.x-p.x,P.y-p.y)<300&&!SAY['vm']&&Math.random()<.004)SAY['vm']={m:v.f,t:Date.now()};sayDraw(c,p.x,p.y,'vm')}])}
function vmAct(){const v=CFG.vm;if(!v||mode!=='city')return null;const p=vmPos();if(Math.hypot(P.x-p.x,P.y-p.y)>70)return null;return{id:'vm',label:'⭐ '+v.n+' · Vecino del mes',fn:openVM}}
function openVM(){const v=CFG.vm;if(!v)return;open('<span class="tag">⭐ VECINO DEL MES</span><canvas id="vm-c" width="240" height="250" style="width:120px;height:125px;display:block;margin:0 auto"></canvas><h2 style="text-align:center;margin:2px 0">'+esc(v.n)+'</h2>'+(v.f?'<p style="text-align:center;font-size:17px">“'+esc(v.f)+'”</p>':'')+'<p class="soft" style="text-align:center;font-size:13px">Cada mes @o_nlycrash elige a un vecino que aparece en la plaza… y en los videos. ¡Juega, ayuda a tu barrio y quizá el próximo seas tú!</p><button class="btn" id="vm-ok" style="width:100%">¡Qué chido!</button>');
 drawChar($('#vm-c').getContext('2d'),120,235,2.6,v.l||{},0,0,1,'',0);$('#vm-ok').onclick=close}
// ---------- votaciones (para las historias de los videos) ----------
const PLP={x:0,y:0,set:0};
function plPos(){if(!PLP.set){let x=CX+150,y=CY+130;if(!okPos(x,y)){const p=freeNear(x,y,150);x=p[0];y=p[1]}PLP.x=x;PLP.y=y;PLP.set=1}return PLP}
const pollOn=()=>CFG.poll&&CFG.poll.open;
const myVote=()=>{const v=PG().vt||{};return CFG.poll&&v.p===CFG.poll.id?v.c:''};
function plEnts(c,ents){if(!pollOn()||mode!=='city')return;const p=plPos();if(!vis(p.x,p.y))return;ents.push([p.y,()=>{c.save();c.translate(p.x,p.y);c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,0,26,8,0,0,7);c.fill();c.fillStyle='#59a7ff';rr(c,-22,-44,44,44,8);c.fill();c.fillStyle='#2f5fb8';c.fillRect(-12,-46,24,5);c.fillStyle='#fff';c.font='22px sans-serif';c.textAlign='center';c.fillText('🗳️',0,-14);
 if(!myVote()){c.font='22px sans-serif';c.fillText('❗',0,-62+Math.sin(T*5)*4)}c.restore()}])}
function plAct(){if(!pollOn()||mode!=='city')return null;const p=plPos();if(Math.hypot(P.x-p.x,P.y-p.y)>70)return null;return{id:'pl',label:'🗳️ Votación: '+CFG.poll.q.slice(0,24)+'…',fn:openPoll}}
async function pollCounts(id){try{const col=collection(db,'votos');const [a,b]=await Promise.all(['a','b'].map(c=>getCountFromServer(query(col,where('p','==',id),where('c','==',c)))));return[a.data().count,b.data().count]}catch(e){return null}}
async function openPoll(){const P0=CFG.poll;if(!P0){toast('No hay votación abierta');return}const mv=myVote();
 open('<span class="tag">🗳️ VOTACIÓN DE LA CIUDAD</span><h2 style="margin-top:8px">'+esc(P0.q)+'</h2><p class="soft" style="font-size:13px">Tu voto decide lo que pasa en el próximo video de @o_nlycrash. Votar te da monedas.</p><div id="pl-o"></div>'+(P0.open?'':'<p class="soft">La votación ya cerró.</p>'));
 const render=async()=>{const n=mv||!P0.open?await pollCounts(P0.id):null;const tot=n?n[0]+n[1]:0;
  $('#pl-o').innerHTML=['a','b'].map((k,i)=>{const pc=n&&tot?Math.round(n[i]/tot*100):0;return '<button class="btn'+(mv===k?'':' alt')+'" data-c="'+k+'" style="width:100%;margin-top:6px;position:relative;overflow:hidden" '+(mv||!P0.open?'disabled':'')+'>'+(n?'<span style="position:absolute;left:0;top:0;bottom:0;width:'+pc+'%;background:rgba(255,255,255,.18)"></span>':'')+'<span style="position:relative">'+k.toUpperCase()+') '+esc(P0[k])+(n?' · '+pc+'%':'')+(mv===k?' ✓':'')+'</span></button>'}).join('')+(n?'<p class="soft" style="text-align:center;font-size:12px">'+tot+' votos</p>':'');
  document.querySelectorAll('#pl-o [data-c]').forEach(b=>b.onclick=()=>vote(b.dataset.c))};
 const vote=async c=>{try{await setDoc(doc(db,'votos',P0.id+'_'+uid),{p:P0.id,c,t:serverTimestamp()});PG().vt=Object.assign({},PG().vt||{},{p:P0.id,c});const g=earn(lvC(100),1);scheduleSave();coin();toast('🗳️ ¡Votaste! +'+g+' monedas');openPoll()}catch(e){toast('Ya votaste en esta o no se pudo votar')}};
 render()}
let plSeen='';setInterval(()=>{try{if(pollOn()&&!myVote()&&plSeen!==CFG.poll.id&&registered&&mode==='city'&&!DG&&!M.classList.contains('on')){plSeen=CFG.poll.id;toast('🗳️ ¡Nueva votación en la plaza! Tu voto decide el próximo video')}}catch(e){}},15000);
// ---------- panel del creador: vecino del mes y votaciones ----------
async function cfgSave(patch){await setDoc(doc(db,'ciudad','config'),patch,{merge:true});await cfgLoad()}
function openCreator(){if(!isMe())return;const P0=CFG.poll;
 open('<span class="tag">🎬 PANEL DEL CREADOR</span><h2 style="margin-top:8px">Vecino del mes y votaciones</h2><div class="lbl">⭐ Vecino del mes</div><p class="soft" style="font-size:13px">'+(CFG.vm?'Ahora: <b>'+esc(CFG.vm.n)+'</b>':'Nadie todavía')+'</p><input id="cr-n" maxlength="14" placeholder="Apodo exacto del jugador"><input id="cr-f" maxlength="60" placeholder="Su frase (opcional)" style="margin-top:6px"><div class="row"><button class="btn" id="cr-vm">Poner vecino del mes</button><button class="btn alt" id="cr-vx">Quitar</button></div><p class="err" id="cr-e"></p>'+
  '<div class="lbl">🗳️ Votación</div>'+(P0?'<p class="soft" style="font-size:13px">'+(P0.open?'🟢 Abierta':'🔴 Cerrada')+': '+esc(P0.q)+'</p><div class="row"><button class="btn alt" id="cr-pr">Ver resultados</button>'+(P0.open?'<button class="btn alt" id="cr-pc">Cerrar</button>':'')+'</div>':'')+
  '<input id="cr-q" maxlength="80" placeholder="Pregunta (ej. ¿Qué hace Fofo?)" style="margin-top:6px"><input id="cr-a" maxlength="50" placeholder="Opción A" style="margin-top:6px"><input id="cr-b" maxlength="50" placeholder="Opción B" style="margin-top:6px"><button class="btn" id="cr-po" style="width:100%;margin-top:6px">Abrir votación nueva</button><button class="btn alt" id="cr-pl" style="width:100%;margin-top:6px">👥 Lista de jugadores</button><button class="btn alt" id="cr-gf" style="width:100%;margin-top:6px">🎁 Regalar un bicho</button><button class="btn alt" id="cr-rp" style="width:100%;margin-top:6px">🚩 Reportes y bloqueos</button>');$('#cr-rp').onclick=openReports;
 $('#cr-pl').onclick=openPlayers;$('#cr-gf').onclick=openGiftSend;
 $('#cr-vm').onclick=async()=>{const n=$('#cr-n').value.trim(),e=$('#cr-e');if(n.length<3){e.textContent='Escribe el apodo';return}e.textContent='Buscando…';
  try{const s=await getDocs(query(collection(db,'players'),where('nameLower','==',n.toLowerCase()),limit(1)));if(s.empty){e.textContent='No encontré a ese jugador';return}const v=s.docs[0].data();
   await cfgSave({vm:{u:s.docs[0].id,n:v.name,l:v.look||{},f:cleanMsg($('#cr-f').value).slice(0,60),t:Date.now()}});toast('⭐ '+v.name+' es el vecino del mes');openCreator()}catch(x){e.textContent='Error: '+(x.code||x.message)}};
 $('#cr-vx').onclick=async()=>{await cfgSave({vm:null});openCreator()};
 if($('#cr-pc'))$('#cr-pc').onclick=async()=>{await cfgSave({poll:Object.assign({},P0,{open:false})});openCreator()};
 if($('#cr-pr'))$('#cr-pr').onclick=async()=>{const n=await pollCounts(P0.id);toast(n?'A: '+n[0]+' votos · B: '+n[1]+' votos':'No se pudieron contar')};
 $('#cr-po').onclick=async()=>{const q=$('#cr-q').value.trim(),a=$('#cr-a').value.trim(),b=$('#cr-b').value.trim();if(!q||!a||!b){toast('Llena pregunta y las 2 opciones');return}
  await cfgSave({poll:{id:'p'+Date.now().toString(36),q,a,b,open:true,t:Date.now()}});toast('🗳️ Votación abierta');openCreator()}}

// ---------- guerra semanal de barrios ----------
const warRef=w=>rRef(rdb,'war/'+w);
function warAdd(n){if(!rdb||!registered||!S.barrio||!n)return;rTx(rRef(rdb,'war/'+WKN()+'/'+S.barrio),v=>(v|0)+Math.min(20,n)).catch(()=>{})}
async function openWar(){open('<span class="tag">⚔️ GUERRA DE BARRIOS</span><h2 style="margin-top:8px">Semana '+WKN()+'</h2><p class="soft" style="font-size:13px">Tu barrio gana puntos cuando completas mazmorras (+5), vences jefes (+3), ayudas contra el Jefe Mundial (+10) y cumples misiones diarias (+2). El lunes, todos los del barrio ganador reciben 500+ monedas y un huevo raro.</p><div class="rk" id="wr-l"><p class="soft">Cargando…</p></div><p class="soft" id="wr-p" style="font-size:12px"></p>');
 try{await warClaim();const [now,prev]=await Promise.all([rGet(warRef(WKN())),rGet(warRef(WKN()-1))]);const v=now.val()||{},pv=prev.val()||{};const L=BAR.map(b=>[b,v[b.id]|0]).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,...L.map(x=>x[1]));
  $('#wr-l').innerHTML=L.map(([b,n],i)=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto"><span>'+(['🥇','🥈','🥉'][i]||'4')+'</span><span><b style="color:'+b.c+'">'+b.n+(b.id===S.barrio?' (tú)':'')+'</b><div style="height:8px;border-radius:6px;background:rgba(255,255,255,.1);overflow:hidden"><div style="height:100%;width:'+n/mx*100+'%;background:'+b.c+'"></div></div></span><span>'+n.toLocaleString('es-MX')+'</span></div>').join('');
  const pw=BAR.map(b=>[b,pv[b.id]|0]).sort((a,b)=>b[1]-a[1])[0];if(pw&&pw[1])$('#wr-p').textContent='🏆 Ganador de la semana pasada: '+pw[0].n}catch(e){$('#wr-l').innerHTML='<p class="soft">No se pudo cargar.</p>'}}
async function warClaim(){const g=PG(),last=WKN()-1,v=g.vt||{};if((v.w|0)>=last||!S.barrio)return;g.vt=Object.assign({},v,{w:last});scheduleSave();
 try{const s=await rGet(warRef(last));const x=s.val()||{};const win=BAR.map(b=>[b.id,x[b.id]|0]).sort((a,b)=>b[1]-a[1])[0];if(!win||!win[1]||win[0]!==S.barrio)return;const c=earn(lvC(500),1);eggGive(1,'por ganar la guerra de barrios');toast('⚔️ ¡Tu barrio ganó la guerra! +'+c+' monedas')}catch(e){}}
setTimeout(()=>{try{if(registered)warClaim()}catch(e){}},12000);
NEWS.unshift(['2026-11-29','⭐ Vecino del mes y votaciones',['Vecino del mes: cada mes un jugador aparece en la plaza (y en los videos de @o_nlycrash).','Votaciones en la plaza 🗳️: tu voto decide lo que pasa en el próximo video y te da monedas.','Guerra semanal de barrios: mazmorras, jefes, Jefe Mundial y misiones suman puntos para tu barrio. El barrio ganador se lleva premio.']]);

/* ======================= v49: PESCA LIBRE, HUERTO, COCINA Y CARRERAS ======================= */
Object.assign(LOOT,{pez_sol:['Pez sol',5],carpa:['Carpa',9],trucha:['Trucha',16],pez_globo:['Pez globo',28],salmon:['Salmón',40],pez_dorado:['Pez dorado',140],pez_abismo:['Pez del abismo',260],
 maiz:['Maíz',6],tomate:['Tomate',9],calabaza:['Calabaza',20],fresa:['Fresa',30],
 f_tacos:['Tacos de pescado',60],f_sopa:['Sopa de hongos',60],f_pay:['Pay de fresa',80],f_ensalada:['Ensalada del huerto',70],f_banquete:['Gran banquete',260]});
// ---------- pesca libre en el lago ----------
const FSHT=[['pez_sol',40,'🐟'],['carpa',26,'🐟'],['trucha',16,'🐠'],['pez_globo',9,'🐡'],['salmon',6,'🐟'],['pez_dorado',2.5,'✨'],['pez_abismo',0,'🦑']];
const lakeD=()=>Math.hypot((P.x-LAKE.x)/LAKE.rx,(P.y-LAKE.y)/LAKE.ry);
function fshAct(){if(mode!=='city'||MS)return null;const d=lakeD();if(d<1||d>1.45||Math.hypot(P.x-FISH[0],P.y-FISH[1])<120)return null;return{id:'fsh',label:'🎣 Pesca libre',fn:openFsh}}
function fshRoll(){const night=LIGHT<=0,rain=['lluvia','tormenta'].includes(weatherNow()[0]);const T0=FSHT.map(f=>[f,f[0]==='pez_abismo'?(night?3:0):f[1]*(rain&&f[1]<10?1.6:1)*(1+.01*(rp().sue|0))]);const tot=T0.reduce((a,x)=>a+x[1],0);let r=Math.random()*tot;for(const [f,w] of T0){r-=w;if(r<=0)return f}return FSHT[0]}
function openFsh(){let st='wait',t0=performance.now(),bite=1.6+Math.random()*3,zone=.35+Math.random()*.3,cur=0,dir=1,raf=0,fish=null;
 open('<span class="tag">🎣 PESCA LIBRE</span><canvas id="fs-c" width="420" height="300" style="width:100%;max-width:420px;border-radius:14px;display:block;margin:0 auto"></canvas><p id="fs-t" style="text-align:center;font-weight:800;min-height:24px">Esperando a que pique…</p><button class="btn" id="fs-b" style="width:100%">🎣 ¡Jalar!</button><p class="soft" style="font-size:12px;text-align:center">Cuando pique, toca ¡Jalar! con la rayita dentro de la zona verde. De noche sale el pez del abismo; con lluvia pican más.</p>');
 const c=$('#fs-c').getContext('2d');const lp=()=>{if(!$('#fs-c')){cancelAnimationFrame(raf);return}const t=(performance.now()-t0)/1000;c.clearRect(0,0,420,300);const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,LIGHT>0?'#7cc6ff':'#1d2a4a');g.addColorStop(1,LIGHT>0?'#2d6fb0':'#0d1428');c.fillStyle=g;c.fillRect(0,0,420,300);
  c.strokeStyle='rgba(255,255,255,.25)';for(let i=0;i<6;i++){c.beginPath();c.moveTo(0,60+i*40+Math.sin(t+i)*4);c.bezierCurveTo(140,50+i*40,280,70+i*40,420,60+i*40+Math.cos(t+i)*4);c.stroke()}
  const by=150+(st==='bite'?Math.sin(t*30)*6+10:Math.sin(t*2)*3);c.strokeStyle='#fff';c.beginPath();c.moveTo(210,0);c.lineTo(210,by-8);c.stroke();c.fillStyle='#ff4f4f';c.beginPath();c.arc(210,by,8,0,Math.PI);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(210,by,8,Math.PI,0);c.fill();
  if(st==='wait'&&t>bite){st='bite';fish=fshRoll();$('#fs-t').textContent='❗ ¡ESTÁ PICANDO!';snd(880,.08);t0b=t}
  if(st==='bite'){cur+=dir*(.9+FSHT.indexOf(fish)*.18)/60;if(cur>1||cur<0){dir*=-1;cur=Math.max(0,Math.min(1,cur))}const w=Math.min(.6,Math.max(.12,.3-FSHT.indexOf(fish)*.03)*(1+.6*jobPerk('pescador')));c.fillStyle='rgba(0,0,0,.4)';c.fillRect(40,260,340,18);c.fillStyle='#5fe0b5';c.fillRect(40+zone*340,260,w*340,18);c.fillStyle='#fff';c.fillRect(40+cur*340-2,254,4,30);fsW=w;if(t-t0b>4){st='lost';$('#fs-t').textContent='Se escapó… 🐟💨';$('#fs-b').textContent='Volver a lanzar'}}
  if(st==='got'){c.font='70px sans-serif';c.textAlign='center';c.fillText(fish[2],210,140+Math.sin(t*4)*6)}
  raf=requestAnimationFrame(lp)};let t0b=0,fsW=.3;lp();
 $('#fs-b').onclick=()=>{if(st==='bite'){if(cur>=zone&&cur<=zone+fsW){st='got';const L=Object.assign({},S.loot||{});L[fish[0]]=(L[fish[0]]|0)+1;S.loot=L;const f=Object.assign({},PG().fsh||{});f[fish[0]]=(f[fish[0]]|0)+1;PG().fsh=f;scheduleSave();addXP(lvX(12),1);coin();
   $('#fs-t').textContent='¡Pescaste '+LOOT[fish[0]][0]+'!';$('#fs-b').textContent='Volver a lanzar'}else{st='lost';$('#fs-t').textContent='¡Jalaste a destiempo! Se escapó';$('#fs-b').textContent='Volver a lanzar';snd(200,.2)}return}
  if(st==='got'||st==='lost'){cancelAnimationFrame(raf);openFsh();return}toast('Espera a que pique…')}}
// ---------- huerto ----------
const SEEDS={maiz:['🌽','Maíz',20,10,3],tomate:['🍅','Tomate',35,20,3],calabaza:['🎃','Calabaza',60,40,2],fresa:['🍓','Fresa',90,60,3]};// [ic,nombre,precio,minutos,cosecha]
const PLOTS=()=>hasP('huerto_xl')?8:4;
function frm(){const f=(PG().frm||[]).slice();while(f.length<PLOTS())f.push(0);return f}
function openFarm(){const F=frm(),now=Date.now();
 open('<span class="tag">🌱 MI HUERTO</span><h2 style="margin-top:8px">Mi huerto</h2><p class="soft" style="font-size:13px">Siembra, espera y cosecha. Lo que cosechas sirve para cocinar o venderlo.</p><div class="grid" id="fm-g">'+F.map((p,i)=>{if(!p)return '<button class="item" data-i="'+i+'" style="border:2px dashed #6b4a36;cursor:pointer;color:var(--ink);background:#3a2a20"><div style="font-size:28px">🟫</div><b style="font-size:12px">Vacío · sembrar</b></button>';
  const S0=SEEDS[p[0]],ready=now>=p[1]+S0[3]*60000,pc=Math.min(1,(now-p[1])/(S0[3]*60000));return '<button class="item" data-i="'+i+'" style="border:0;cursor:pointer;color:var(--ink);background:#3a2a20"><div style="font-size:'+(ready?30:14+pc*12)+'px">'+(ready?S0[0]:'🌱')+'</div><b style="font-size:12px">'+S0[1]+'</b><div class="soft" style="font-size:11px">'+(ready?'¡Cosechar!':Math.ceil((p[1]+S0[3]*60000-now)/60000)+' min')+'</div></button>'}).join('')+'</div>'+
  (hasP('huerto_xl')?'':'<div class="lbl">Extra</div>'+premRow('huerto_xl')));
 document.querySelectorAll('#modal [data-pk]').forEach(b=>b.onclick=()=>{if(!b.disabled)buyPack(b.dataset.pk,b)});
 $('#fm-g').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i,p=F[i];
  if(p){const S0=SEEDS[p[0]];if(Date.now()<p[1]+S0[3]*60000){toast('Todavía no está listo');return}const n=S0[4]+(Math.random()<.02*(rp().rec|0)?1:0)+(Math.random()<.6*jobPerk('granjero')?1:0);const L=Object.assign({},S.loot||{});L[p[0]]=(L[p[0]]|0)+n;S.loot=L;F[i]=0;PG().frm=F;addXP(lvX(10),1);scheduleSave();coin();toast(S0[0]+' +'+n+' '+S0[1]);openFarm();return}
  open('<span class="tag">🌱 SEMBRAR</span><div class="grid" id="fm-s">'+Object.entries(SEEDS).map(([k,v])=>'<button class="item" data-k="'+k+'" style="border:0;cursor:pointer;color:var(--ink)"><div style="font-size:28px">'+v[0]+'</div><b>'+v[1]+'</b><div class="soft" style="font-size:11px">🪙 '+v[2]+' · '+v[3]+' min · da '+v[4]+'</div></button>').join('')+'</div><button class="btn alt" id="fm-b" style="width:100%">Volver</button>');
  $('#fm-b').onclick=openFarm;$('#fm-s').onclick=async e2=>{const b2=e2.target.closest('[data-k]');if(!b2)return;const k=b2.dataset.k;const ok=await buy(SEEDS[k][2],()=>{const F2=frm();F2[i]=[k,Date.now()];PG().frm=F2},'');if(ok){toast(SEEDS[k][0]+' ¡Sembrado!');openFarm()}}}}
// ---------- cocina (comidas que te dan un bono en tu siguiente mazmorra) ----------
const FOOD={f_tacos:['🌮','+12% de daño',{trucha:2,maiz:2},'dmg',.12],f_sopa:['🍲','+20% de vida',{hongo:3,carpa:2,tomate:1},'hp',.2],f_pay:['🥧','+12% de velocidad',{fresa:2,baya:4},'spd',.12],
 f_ensalada:['🥗','+8% de críticos',{tomate:2,maiz:2,calabaza:1},'crit',.08],f_banquete:['🍱','+10% daño, +10% vida y menos daño recibido',{salmon:2,calabaza:2,fresa:2,pez_dorado:1},'all',.1]};
let MEAL='';// comida elegida para la siguiente mazmorra
function mealB(){const o={hp:0,dmg:0,spd:0,crit:0,def:0};const d=DG;if(!d||!d.meal)return o;const F=FOOD[d.meal];if(F[3]==='all'){o.dmg=.1;o.hp=.1;o.def=.05}else o[F[3]]=F[4];return o}
function openCook(){open('<span class="tag">🍳 COCINA</span><h2 style="margin-top:8px">Cocina</h2><p class="soft" style="font-size:13px">Cocina con lo que pescas y cosechas. Antes de entrar a una mazmorra, come algo: el bono dura toda la partida (1 comida por partida).</p><div class="rk" id="ck-l">'+
 Object.entries(FOOD).map(([k,f])=>{const ok=canPay(f[2]);return '<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center"><span style="font-size:24px">'+f[0]+'</span><span><b>'+LOOT[k][0]+'</b> <span class="soft">(tienes '+have(k)+')</span><div class="soft" style="font-size:12px">'+f[1]+' · '+Object.entries(f[2]).map(([m,n])=>n+' '+LOOT[m][0]+' ('+have(m)+')').join(', ')+'</div></span><span style="display:grid;gap:4px"><button class="btn" data-c="'+k+'" style="min-height:36px;padding:2px 10px" '+(ok?'':'disabled')+'>Cocinar</button>'+(have(k)?'<button class="btn alt" data-e="'+k+'" style="min-height:36px;padding:2px 10px">'+(MEAL===k?'✅ Lista':'Comer')+'</button>':'')+'</span></div>'}).join('')+'</div>'+(MEAL?'<p style="text-align:center">🍽️ Comerás <b>'+LOOT[MEAL][0]+'</b> en tu siguiente mazmorra</p>':''));
 $('#ck-l').onclick=e=>{const c2=e.target.closest('[data-c]'),e2=e.target.closest('[data-e]');if(c2&&!c2.disabled){const k=c2.dataset.c;payMats(FOOD[k][2]);const L=Object.assign({},S.loot||{});L[k]=(L[k]|0)+1;S.loot=L;scheduleSave();snd(700,.1);toast(FOOD[k][0]+' ¡Listo!');openCook()}
  if(e2){MEAL=MEAL===e2.dataset.e?'':e2.dataset.e;toast(MEAL?'🍽️ Te la comerás al entrar a la mazmorra':'Listo');openCook()}}}
function mealStart(d){if(!MEAL||have(MEAL)<=0||d.D.duel||d.pb||d.D.gather){return}payMats({[MEAL]:1});d.meal=MEAL;MEAL='';scheduleSave();setTimeout(()=>{if(DG===d){msg(FOOD[d.meal][0]+' '+FOOD[d.meal][1]);const st=pStats();d.st=st;d.p.max=st.hp;d.p.hp=st.hp}},300)}
// ---------- carreras de vehículos ----------
function openRace2(){const best=PG().car?PG().car.b:0;open('<span class="tag">🏁 CARRERAS</span><h2 style="margin-top:8px">Pista de la ciudad</h2><p class="soft" style="font-size:13px">3 vueltas contra 3 corredores. Tu vehículo te da más velocidad. Premio según tu lugar (1° 250, 2° 150, 3° 80 monedas).</p>'+(best?'<p style="text-align:center">⏱️ Tu mejor tiempo: <b>'+(best/1000).toFixed(2)+' s</b></p>':'')+'<button class="btn" id="rc-go" style="width:100%">🏁 ¡A correr!</button>');$('#rc-go').onclick=raceRun}
function raceRun(){const W0=420,H0=560,cxT=210,cyT=280,RX=150,RY=210;const vm=vehMult(),base=1.15*(vm>1?Math.min(1.5,vm):1);
 const cars=[{n:S.name,me:1,a:Math.PI/2,lane:0,sp:0,lap:0,col:'#ff4fd8'},{n:'Beto',a:Math.PI/2,lane:-22,sp:0,lap:0,col:'#59a7ff',sk:.98+Math.random()*.12},{n:'Mika',a:Math.PI/2,lane:22,sp:0,lap:0,col:'#5fe0b5',sk:.95+Math.random()*.12},{n:'Benito',a:Math.PI/2,lane:-11,sp:0,lap:0,col:'#ffc94d',sk:.92+Math.random()*.12}];
 let st='cd',t0=performance.now(),raf=0,steer=0,boost=0,fin=[],tEnd=0;const me=cars[0];
 open('<span class="tag">🏁 CARRERA</span><canvas id="rc-c" width="'+W0+'" height="'+H0+'" style="width:100%;max-width:340px;border-radius:14px;display:block;margin:0 auto;touch-action:none"></canvas><div class="row"><button class="btn alt" id="rc-l" style="font-size:22px">⬅️ Adentro</button><button class="btn alt" id="rc-r" style="font-size:22px">Afuera ➡️</button></div><p class="soft" style="text-align:center;font-size:12px">Ve por adentro para ir más rápido, pero si te sales de la pista frenas. Recoge ⚡ para turbo.</p>');
 const c=$('#rc-c').getContext('2d');const hold=(id,v)=>{const b=$(id);b.onpointerdown=e=>{e.preventDefault();steer=v};b.onpointerup=b.onpointerleave=()=>{if(steer===v)steer=0}};hold('#rc-l',-1);hold('#rc-r',1);
 const kd=e=>{if(e.key==='ArrowLeft'||e.key==='a')steer=-1;if(e.key==='ArrowRight'||e.key==='d')steer=1},ku=()=>steer=0;addEventListener('keydown',kd);addEventListener('keyup',ku);
 const pads=[0,2.1,4.2].map(a=>({a,on:1}));let last=performance.now();
 const pos=car=>[cxT+Math.cos(car.a)*(RX+car.lane),cyT+Math.sin(car.a)*(RY+car.lane*1.3)];
 const lp=()=>{if(!$('#rc-c')){removeEventListener('keydown',kd);removeEventListener('keyup',ku);cancelAnimationFrame(raf);return}const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;
  c.fillStyle='#3a8a4a';c.fillRect(0,0,W0,H0);c.strokeStyle='#4a4a58';c.lineWidth=90;c.beginPath();c.ellipse(cxT,cyT,RX,RY,0,0,7);c.stroke();c.strokeStyle='#fff';c.lineWidth=2;c.setLineDash([12,12]);c.beginPath();c.ellipse(cxT,cyT,RX,RY,0,0,7);c.stroke();c.setLineDash([]);
  c.fillStyle='#fff';for(let i=0;i<9;i++)c.fillRect(cxT-4+((i%2)*4),cyT+RY-45+i*10,4,10);
  pads.forEach(p=>{if(!p.on)return;c.font='20px sans-serif';c.textAlign='center';c.fillText('⚡',cxT+Math.cos(p.a)*(RX+20),cyT+Math.sin(p.a)*(RY+26)+6)});
  if(st==='cd'){const n=3-Math.floor(t);c.font='800 80px Poppins';c.fillStyle='#fff';c.textAlign='center';c.fillText(n>0?n:'¡YA!',cxT,cyT+28);if(t>3.3){st='go';t0=performance.now()}}
  if(st==='go'){cars.forEach(car=>{if(car.done)return;let v;if(car.me){car.lane=Math.max(-40,Math.min(40,car.lane+steer*70*dt));const off=Math.abs(car.lane)>34;v=base*(1-car.lane*.004)*(off?.55:1)*(boost>0?1.5:1);boost-=dt;
     const [px,py]=pos(car);pads.forEach(p=>{const qx=cxT+Math.cos(p.a)*(RX+20),qy=cyT+Math.sin(p.a)*(RY+26);if(p.on&&Math.hypot(px-qx,py-qy)<22){p.on=0;boost=1.6;snd(1200,.1);setTimeout(()=>p.on=1,4000)}})}
    else{v=1.12*car.sk*(1+.05*Math.sin(t+car.lane))}const pa=car.a;car.a+=v*dt*.62;if(Math.floor((pa-Math.PI/2)/(2*Math.PI))<Math.floor((car.a-Math.PI/2)/(2*Math.PI))){car.lap++;if(car.lap>=3){car.done=1;fin.push(car);if(car.me){tEnd=performance.now()-t0}}}});
   if(me.done||fin.length>=3&&!me.done&&fin.length===3){}if(me.done&&st==='go'){st='end';setTimeout(raceEnd,900)}}
  cars.slice().sort((a,b)=>pos(a)[1]-pos(b)[1]).forEach(car=>{const [x,y]=pos(car),ang=car.a+Math.PI/2;c.save();c.translate(x,y);c.rotate(ang);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(-10,-14,22,30);c.fillStyle=car.col;rr(c,-11,-16,22,32,6);c.fill();c.fillStyle='#1c1328';c.fillRect(-8,-6,16,8);if(car.me&&boost>0){c.fillStyle='#ffc94d';c.beginPath();c.moveTo(-6,16);c.lineTo(0,28+Math.random()*6);c.lineTo(6,16);c.fill()}c.restore();c.font='700 11px Poppins';c.fillStyle='#fff';c.textAlign='center';c.fillText(car.me?'TÚ':car.n,x,y-22)});
  c.fillStyle='rgba(0,0,0,.5)';c.fillRect(0,0,W0,34);c.fillStyle='#fff';c.font='800 16px Poppins';c.textAlign='left';c.fillText('Vuelta '+Math.min(3,me.lap+1)+'/3',12,23);const place=1+cars.filter(x=>x!==me&&(x.a>me.a)).length;c.textAlign='right';c.fillText('Lugar '+(me.done?fin.indexOf(me)+1:place)+'° · '+(st==='go'?((performance.now()-t0)/1000).toFixed(1):'0.0')+' s',W0-12,23);
  raf=requestAnimationFrame(lp)};lp();
 const raceEnd=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku);cancelAnimationFrame(raf);const pl=fin.indexOf(me)+1;const prize0=[250,150,80,30][pl-1];const g=earn(lvC(prize0));addXP(lvX(30),1);const C=PG().car||{};const nb=!C.b||tEnd<C.b;PG().car={b:nb?Math.round(tEnd):C.b,w:(C.w|0)+(pl===1?1:0)};scheduleSave();coin();
  open('<span class="tag">🏁 META</span><h2 style="text-align:center;margin-top:8px">'+['🥇 ¡Primer lugar!','🥈 Segundo lugar','🥉 Tercer lugar','Cuarto lugar'][pl-1]+'</h2><p style="text-align:center">⏱️ '+(tEnd/1000).toFixed(2)+' s'+(nb?' · ¡nuevo récord!':'')+'<br>+'+g+' monedas</p><div class="row"><button class="btn" id="rc-a">Otra vez</button><button class="btn alt" id="rc-x">Salir</button></div>');$('#rc-a').onclick=raceRun;$('#rc-x').onclick=close}}
PREM1.huerto_xl=['🌻','Huerto grande','8 parcelas en vez de 4 para sembrar más.','1.99'];
NEWS.unshift(['2026-11-29','🎣 Pesca, huerto, cocina y carreras',['Pesca libre en la orilla del lago: 7 peces (de noche sale el pez del abismo; con lluvia pican más).','Mi huerto: siembra maíz, tomate, calabaza y fresa y cosecha en minutos.','Cocina: platillos que te dan un bono durante toda tu siguiente mazmorra.','Carreras de vehículos: 3 vueltas contra 3 corredores, con turbos y premio.']]);
/* ======================= v49: REDES SOCIALES Y APOYO ======================= */
const SOC={tt:'https://www.tiktok.com/@o_nlycrash',ig:'https://www.instagram.com/o_nlycrash'};
function openSocial(){open('<span class="tag">📱 SÍGUENOS</span><h2 style="margin-top:8px;text-align:center">@o_nlycrash</h2><p style="text-align:center;font-size:15px">Ahí salen los videos, las historias de los personajes de la ciudad, los avances del juego… y a veces los jugadores. 👀</p>'+
 '<a class="btn" href="'+SOC.tt+'" target="_blank" rel="noopener" id="so-tt" style="display:block;text-align:center;text-decoration:none;background:linear-gradient(90deg,#25f4ee,#000 50%,#fe2c55);color:#fff;margin-top:8px">🎵 Ver en TikTok</a>'+
 '<a class="btn" href="'+SOC.ig+'" target="_blank" rel="noopener" id="so-ig" style="display:block;text-align:center;text-decoration:none;background:linear-gradient(90deg,#feda75,#d62976,#4f5bd5);color:#fff;margin-top:8px">📸 Ver en Instagram</a>'+
 '<div class="rk" style="margin-top:12px;border:2px solid var(--gold)"><p style="margin:4px 0;font-size:14px">💛 <b>¿Te gusta la ciudad?</b> Cada compra de monedas o extras ayuda a que el juego siga creciendo: más mazmorras, más historias, más eventos y nuevos personajes.</p><button class="btn" id="so-c" style="width:100%">💎 Apoyar comprando monedas</button></div>');
 const seen=()=>{const g=PG();if(!(g.ck|0)){g.ck=1;const c=earn(100,1);scheduleSave();if(c)setTimeout(()=>toast('📱 ¡Gracias por seguirnos! +'+c+' monedas'),400)}};$('#so-tt').onclick=seen;$('#so-ig').onclick=seen;$('#so-c').onclick=()=>openShop('monedas')}
// botón fijo de redes (arriba a la derecha, debajo del reloj)
(()=>{const b=document.createElement('button');b.id='soc-b';b.textContent='📱';b.title='Síguenos en TikTok e Instagram';b.style.cssText='position:fixed;right:10px;top:124px;z-index:5;width:40px;height:40px;border-radius:50%;border:0;background:linear-gradient(135deg,#fe2c55,#d62976,#4f5bd5);color:#fff;font-size:19px;box-shadow:0 3px 10px rgba(0,0,0,.4);cursor:pointer';b.onclick=()=>openSocial();document.body.append(b);
 setInterval(()=>{b.style.display=(mode==='city'&&!DG&&!FUT&&registered&&!isPhone())?'block':'none'},1000)})();
// recordatorio de vez en cuando
setInterval(()=>{try{if(mode==='city'&&!DG&&!M.classList.contains('on')&&registered&&Math.random()<.25)toast(Math.random()<.5?'📱 Sigue a @o_nlycrash en TikTok e Instagram para ver las historias de la ciudad':'💛 Comprar monedas ayuda a que la ciudad siga creciendo')}catch(e){}},12*60000);
NEWS.unshift(['2026-11-29','📱 Síguenos',['Nuevo botón 📱 arriba a la derecha: entra a TikTok e Instagram de @o_nlycrash para ver los videos, las historias de la ciudad y las novedades del juego (la primera vez te regala 100 monedas).','Si te gusta la ciudad, comprar monedas o extras ayuda a que siga creciendo. 💛']]);
/* ======================= v50: BARRIO VISIBLE Y REGALOS DEL CREADOR ======================= */
// chip con tu barrio arriba a la izquierda
(()=>{const b=document.createElement('button');b.id='bar-chip';b.style.cssText='position:fixed;left:10px;top:128px;z-index:5;border:0;border-radius:14px;padding:4px 10px;font:800 12px Poppins,sans-serif;color:#1c1328;box-shadow:0 3px 10px rgba(0,0,0,.35);cursor:pointer;display:none';
 b.onclick=()=>openWar();document.body.append(b);setInterval(()=>{const B=BAR.find(x=>x.id===S.barrio);const on=B&&registered&&mode==='city'&&!DG&&!FUT;b.style.display=on?'block':'none';if(on&&b.dataset.k!==B.id){b.dataset.k=B.id;b.textContent='🏘️ '+B.n;b.style.background=B.c}},1000)})();
// regalos que manda el creador (bichos y monedas) — se reclaman solos al entrar
async function giftsClaim(){if(!registered||!uid)return;try{const s=await getDocs(query(collection(db,'regalos'),where('to','==',uid),limit(10)));if(s.empty)return;
 for(const d of s.docs){const v=d.data();await deleteDoc(d.ref);if(v.c||v.x||v.e||v.tb){giftOther(v);continue}if(v.b&&BSP[v.b.s]){const b={id:rid(),s:v.b.s,lv:Math.max(1,Math.min(50,v.b.lv|0)),sh:v.b.sh?1:0};S.bichos=(S.bichos||[]).concat([b]);if(!(S.dex||[]).includes(b.s))S.dex=(S.dex||[]).concat([b.s]);
   open('<span class="tag" style="background:'+RARC[Math.min(3,BSP[b.s].rar)]+'">🎁 REGALO DE @o_nlycrash</span><canvas id="gf-cv" width="400" height="300" style="width:200px;display:block;margin:0 auto"></canvas><h2 style="text-align:center">'+(b.sh?'✨ ':'')+BSP[b.s].n+'</h2><p style="text-align:center">'+esc(v.m||'¡Un regalo para ti!')+'</p><button class="btn" id="gf-ok" style="width:100%">¡Gracias!</button>');
   const g=$('#gf-cv').getContext('2d');const lp=t=>{if(!$('#gf-cv'))return;g.clearRect(0,0,400,300);drawBicho(g,BSP[b.s],200,270,3,t/1000,b.sh);requestAnimationFrame(lp)};requestAnimationFrame(lp);$('#gf-ok').onclick=close}}
 scheduleSave()}catch(e){console.warn(e)}}
setTimeout(giftsClaim,8000);setInterval(giftsClaim,3*60000);
function openGiftSend(){if(!isMe())return;open('<span class="tag">🎁 REGALAR</span><h2 style="margin-top:8px">Regalar un bicho</h2><input id="gs-n" maxlength="14" placeholder="Apodo exacto del jugador"><select id="gs-s" style="width:100%;margin-top:6px">'+BSPEC.map(b=>'<option value="'+b[0]+'">'+b[1]+' ('+RARN[Math.min(3,b[6])]+')</option>').join('')+'</select><input id="gs-l" type="number" min="1" max="50" value="20" style="margin-top:6px" placeholder="Nivel"><label style="display:block;margin-top:6px"><input type="checkbox" id="gs-sh"> ✨ Brillante</label><input id="gs-m" maxlength="80" placeholder="Mensaje (opcional)" style="margin-top:6px"><p class="err" id="gs-e"></p><button class="btn" id="gs-go" style="width:100%">Mandar regalo</button><button class="btn alt" id="gs-b" style="width:100%;margin-top:6px">Volver</button>');
 $('#gs-b').onclick=openCreator;$('#gs-go').onclick=async()=>{const n=$('#gs-n').value.trim(),e=$('#gs-e');if(n.length<3){e.textContent='Escribe el apodo';return}e.textContent='Buscando…';
  try{const s=await getDocs(query(collection(db,'players'),where('nameLower','==',n.toLowerCase()),limit(1)));if(s.empty){e.textContent='No encontré a ese jugador';return}
   await addDoc(collection(db,'regalos'),{to:s.docs[0].id,b:{s:$('#gs-s').value,lv:Math.max(1,Math.min(50,+$('#gs-l').value||1)),sh:$('#gs-sh').checked?1:0},m:$('#gs-m').value.trim().slice(0,80),t:serverTimestamp()});
   e.textContent='';toast('🎁 Regalo enviado a '+s.docs[0].data().name+'. Le llega al entrar (o en unos minutos)');openCreator()}catch(x){e.textContent='Error: '+(x.code||x.message)}}}
NEWS.unshift(['2026-11-29','🏘️ Tu barrio a la vista',['Arriba a la izquierda ahora ves en qué barrio estás (tócalo para ver la guerra de barrios).','@o_nlycrash ahora puede mandar regalos de bichos a los jugadores.']]);
window.__ocDbg=()=>({saving:!!saving,lastWrite,dirty,registered,uid:(uid||'').slice(0,6),err:window.__saveErr||'',pend:!!saveTimer});
/* ======================= v53: REGALO DE DISCULPAS (falla de guardado del 29 de nov) ======================= */
let sorryCreated=0;
function sorryGift(){try{const g=PG();if(!registered||mode!=='city'||DG||M.classList.contains('on'))return false;if((g.vt||{}).s)return true;if(Date.now()>Date.parse('2026-12-01T05:00:00Z'))return true;
 if(sorryCreated&&sorryCreated>Date.parse('2026-11-30T00:05:00Z'))return true;
 g.vt=Object.assign({},g.vt||{},{s:1});const L=Object.assign({},S.loot||{});L.p_vida=(L.p_vida|0)+3;L.diamante=(L.diamante|0)+2;L.gema=(L.gema|0)+3;S.loot=L;const egg=eggGive(1);const c=earn(500,1);const x=lvX(300);addXP(x,1);scheduleSave();coin();setTimeout(coin,200);
 open('<span class="tag">💛 PERDÓN, VECINO</span><h2 style="margin-top:8px;text-align:center">Una disculpa de @o_nlycrash</h2><p style="font-size:15px">El 29 de noviembre, de 6:45 a 7:05 pm (hora del este de EE. UU.), el juego tuvo una falla y no guardó el progreso de algunos vecinos. Ya está arreglado. Para compensarte, aquí va un regalo:</p><div class="rk">'+
  ['🪙 +'+c+' monedas','⭐ +'+x+' XP','🥚 Huevo raro'+(egg?'':' (no cupo: ya tienes 3 huevos)'),'💎 2 diamantes y 3 gemas','🧪 3 pociones de vida'].map(t=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>'+t+'</span></div>').join('')+'</div><p class="soft" style="text-align:center">¡Gracias por jugar y por tu paciencia! 💛</p><button class="btn" id="sr-ok" style="width:100%">¡Gracias!</button>');$('#sr-ok').onclick=close;return true}catch(e){return false}}
const sorryT=setInterval(()=>{if(sorryGift())clearInterval(sorryT)},6000);
/* ======================= v91: REGALO DE DISCULPAS 2 (cierres y progreso sin guardar, 29-30 de nov) ======================= */
function sorryGift2(){try{const g=PG();if(!registered||mode!=='city'||DG||FUT||M.classList.contains('on'))return false;if((g.vt||{}).s2)return true;if(Date.now()>Date.parse('2026-12-07T05:00:00Z'))return true;
 if(sorryCreated&&sorryCreated>Date.parse('2026-11-30T11:30:00Z'))return true;
 g.vt=Object.assign({},g.vt||{},{s2:1});const L=Object.assign({},S.loot||{});L.p_vida=(L.p_vida|0)+5;L.diamante=(L.diamante|0)+3;L.gema=(L.gema|0)+5;L.golosina_x=(L.golosina_x|0)+2;S.loot=L;const egg=eggGive(1);const c=earn(600,1);const x=lvX(500);addXP(x,1);scheduleSave();coin();setTimeout(coin,200);setTimeout(coin,400);
 open('<span class="tag">💛 PERDÓN, VECINO</span><h2 style="margin-top:8px;text-align:center">Una disculpa de @o_nlycrash</h2><p style="font-size:15px">Estos días a varios se les cerraba el juego y no se les guardaba el progreso. Fue culpa nuestra y lo sentimos mucho. 🙏</p><p style="font-size:15px">Ya lo arreglamos: ahora el juego guarda una copia en tu celular por si se cierra, guarda cuando sales y ya no se actualiza a media partida sin guardar. Gracias por tenernos paciencia; aquí va un regalo para ti:</p><div class="rk">'+
  ['🪙 +'+c+' monedas','⭐ +'+x+' XP','🥚 Huevo raro'+(egg?'':' (no cupo: ya tienes 3 huevos)'),'💎 3 diamantes y 5 gemas','🧪 5 pociones de vida','🍭 2 súper golosinas para tus bichos'].map(t=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>'+t+'</span></div>').join('')+'</div><p class="soft" style="text-align:center">Si algo vuelve a fallar, avísanos en Más → Reportar un problema. ¡Gracias por jugar! 💛</p><button class="btn" id="sr2-ok" style="width:100%">¡Gracias!</button>');$('#sr2-ok').onclick=close;return true}catch(e){return false}}
const sorryT2=setInterval(()=>{if(sorryGift2())clearInterval(sorryT2)},7000);
/* ---------- mochila: todo lo que tienes (pociones, comida, materiales, peces, botín, huevos) ---------- */
function openBag(){const L=S.loot||{},ks=Object.keys(L).filter(k=>(L[k]|0)>0&&LOOT[k]);const grp=[['🧪 Pociones (se usan dentro de la mazmorra: botones a la izquierda, máx. 3 por partida)',k=>!!POT[k]],['🍽️ Comida (elígela en Más → Cocina antes de entrar a una mazmorra)',k=>!!FOOD[k]],['🎣 Peces y cosechas',k=>/^(pez_|carpa|trucha|salmon|maiz|tomate|calabaza|fresa)/.test(k)],['⛏️ Materiales',k=>['madera','roble','resina','flor','baya','piedra','carbon','cuarzo','diamante','hongo','hierro','oro','gema','esencia_x','fragmento','ambar','madera_a','plata','obsidiana','amatista','mithril'].includes(k)],['💰 Botín de monstruos (se vende)',k=>true]];const used=new Set();
 open('<span class="tag">🎒 MOCHILA</span><h2 style="margin-top:8px">Mi mochila</h2>'+(eggs().length?'<div class="lbl">🥚 Huevos (nacen caminando)</div><div class="rk">'+eggsHtml()+'</div>':'')+grp.map(([t,f])=>{const g=ks.filter(k=>!used.has(k)&&f(k));g.forEach(k=>used.add(k));return g.length?'<div class="lbl">'+t+'</div><div class="rk">'+g.map(k=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto"><span>'+(POT[k]?POT[k][0]:FOOD[k]?FOOD[k][0]:'•')+'</span><span>'+esc(LOOT[k][0])+(POT[k]?'<div class="soft" style="font-size:11.5px">'+POT[k][1]+'</div>':FOOD[k]?'<div class="soft" style="font-size:11.5px">'+FOOD[k][1]+'</div>':'')+'</span><b>×'+L[k]+'</b></div>').join('')+'</div>':''}).join('')+(ks.length||eggs().length?'':'<p class="soft">Tu mochila está vacía. Juega mazmorras, recolecta, pesca o siembra.</p>'))}
NEWS.unshift(['2026-11-29','🎒 Mochila',['Nuevo en Más → Mochila: ve tus huevos, pociones, comida, peces, materiales y botín en un solo lugar.','En Bichos hay una pestaña nueva de 🥚 Huevos.']]);
// mapa bonito: calles redondeadas, parques con árboles, lago con muelle, edificios con techo e ícono, personajes con historia y tu marcador
function mapPaint(g,sc,tx,L,R,t){const W2=680;g.clearRect(0,0,W2,W2);
 const bg=g.createLinearGradient(0,0,W2,W2);bg.addColorStop(0,'#2a2140');bg.addColorStop(1,'#1d2a3c');g.fillStyle=bg;g.fillRect(0,0,W2,W2);
 BAR.forEach((b,i)=>{const q=[3,1,2,0].indexOf(i),x0=q%2?tx(CX):0,y0=q<2?0:tx(CY),gr=g.createRadialGradient(x0+170,y0+170,20,x0+170,y0+170,260);gr.addColorStop(0,b.c+'55');gr.addColorStop(1,b.g);g.fillStyle=gr;g.fillRect(x0,y0,340,340);
  g.save();g.globalAlpha=.16;g.fillStyle=b.c;g.font='900 30px Poppins,sans-serif';g.textAlign='center';g.fillText(b.n.toUpperCase(),x0+170,y0+(q<2?40:322));g.restore()});
 const rw=Math.max(8,70*sc);g.lineCap='round';
 for(let k=Math.ceil(L/BS)*BS;k<=R;k+=BS){[[tx(k),0,tx(k),W2],[0,tx(k),W2,tx(k)]].forEach(([a,b,c2,d])=>{g.strokeStyle='#14101c';g.lineWidth=rw+4;g.beginPath();g.moveTo(a,b);g.lineTo(c2,d);g.stroke();g.strokeStyle='#4a4458';g.lineWidth=rw;g.stroke();g.strokeStyle='rgba(255,230,140,.45)';g.lineWidth=1.2;g.setLineDash([6,7]);g.stroke();g.setLineDash([])})}
 PARKS.forEach(p=>{const x=tx(p[0]),y=tx(p[1]),w=p[2]*sc,h=p[3]*sc;g.fillStyle='#3f7a4a';g.beginPath();g.roundRect(x,y,w,h,10);g.fill();g.strokeStyle='#2b5a34';g.lineWidth=2;g.stroke();
  for(let i=0;i<14;i++){const tx2=x+8+((i*37)%Math.max(10,w-16)),ty2=y+10+((i*53)%Math.max(10,h-20));g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(tx2,ty2+5,6,2.5,0,0,7);g.fill();g.fillStyle=i%3?'#5fbf6a':'#4fa85a';g.beginPath();g.arc(tx2,ty2,5.5,0,7);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.arc(tx2-1.5,ty2-1.5,2,0,7);g.fill()}});
 {const lx=tx(LAKE.x),ly=tx(LAKE.y),rx=LAKE.rx*sc,ry=LAKE.ry*sc;g.fillStyle='#c9b48a';g.beginPath();g.ellipse(lx,ly,rx+5,ry+5,0,0,7);g.fill();const lg=g.createRadialGradient(lx-rx*.3,ly-ry*.3,2,lx,ly,rx);lg.addColorStop(0,'#7fd0ff');lg.addColorStop(1,'#2d6fb0');g.fillStyle=lg;g.beginPath();g.ellipse(lx,ly,rx,ry,0,0,7);g.fill();
  g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1.2;for(let i=0;i<3;i++){g.beginPath();g.arc(lx+Math.sin(t+i)*rx*.3,ly+i*ry*.25-ry*.2,6+((t*8+i*5)%10),.2,2.6);g.stroke()}
  g.fillStyle='#8a5a3c';g.fillRect(tx(PIER[0]),tx(PIER[1]),Math.max(3,PIER[2]*sc),PIER[3]*sc)}
 {const sx=tx(STAD.x),sy=tx(STAD.y),rx=STAD.rx*sc,ry=STAD.ry*sc;g.fillStyle='#e9e2f2';g.beginPath();g.ellipse(sx,sy,rx,ry,0,0,7);g.fill();g.fillStyle='#4fae5a';g.beginPath();g.ellipse(sx,sy,rx*.72,ry*.62,0,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.moveTo(sx,sy-ry*.62);g.lineTo(sx,sy+ry*.62);g.stroke();g.beginPath();g.arc(sx,sy,ry*.22,0,7);g.stroke()}
 {const fx=tx(CX),fy=tx(CY);g.fillStyle='#8a8fa0';g.beginPath();g.arc(fx,fy,16,0,7);g.fill();g.fillStyle='#59a7ff';g.beginPath();g.arc(fx,fy,12,0,7);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(fx,fy,3+Math.sin(t*4),0,7);g.fill()}
 {const p=ptPos();g.font='20px sans-serif';g.textAlign='center';g.fillText('🌀',tx(p.x),tx(p.y)+4)}
 BMAP.forEach((m,key)=>{const [bx,by]=key.split(',').map(Number);if(Math.max(Math.abs(bx-1.5),Math.abs(by-1.5))>RING+1.6)return;blockHouses(bx,by).forEach(h=>{const x=tx(h.x),y=tx(h.y),w=Math.max(5,h.w*sc),hh=Math.max(5,h.h*sc),mine=S.plot===h.id,own=PL[h.id];
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(x+1.5,y+2,w,hh,2.5);g.fill();g.fillStyle=mine?'#ff5d5d':own?BAR[h.bar].c:'#5a5268';g.beginPath();g.roundRect(x,y,w,hh,2.5);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x+1,y+1,w-2,Math.max(1.5,hh*.3))})});
 g.textAlign='center';BLD.forEach(b=>{const x=tx(b.x),y=tx(b.y),w=b.w*sc,h=b.h*sc;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.roundRect(x+2,y+3,w,h,5);g.fill();g.fillStyle=b.r;g.beginPath();g.roundRect(x,y,w,h,5);g.fill();g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.roundRect(x,y,w,h*.35,[5,5,0,0]);g.fill();
  if(b.ic){g.fillStyle='rgba(20,14,30,.8)';g.beginPath();g.arc(x+w/2,y+h/2,15,0,7);g.fill();g.font='19px sans-serif';g.fillText(b.ic,x+w/2,y+h/2+7)}g.font='800 11.5px Poppins,sans-serif';g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=2.5;g.strokeText(b.n,x+w/2,y+h+12);g.fillText(b.n,x+w/2,y+h+12)});
 const hs=myHouse();if(hs){g.font='16px sans-serif';g.fillText('🏠',tx(hs.x+hs.w/2),tx(hs.y)-3)}
 if(VS.npcs)VS.npcs.forEach(n=>{if(!vnShown(n.id))return;const mk=vnMark(n.id);if(mk!=='❗'&&mk!=='✅'&&mk!=='❓'&&mk!=='⭐')return;g.font='13px sans-serif';g.fillText(mk,tx(n.x),tx(n.y)+4)});
 vnTargets().slice(0,1).forEach(([x,y])=>{g.strokeStyle='#b37bff';g.lineWidth=2.5;g.beginPath();g.arc(tx(x),tx(y),9+Math.sin(t*5)*2,0,7);g.stroke()});
 const px=tx(P.x),py=tx(P.y);g.fillStyle='rgba(255,93,93,'+(.35-.3*((t*1.5)%1))+')';g.beginPath();g.arc(px,py,8+((t*1.5)%1)*16,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(px,py,7.5,0,7);g.fill();g.fillStyle='#ff5d5d';g.beginPath();g.arc(px,py,5,0,7);g.fill();g.font='800 10px Poppins,sans-serif';g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=2.5;g.strokeText('TÚ',px,py-11);g.fillText('TÚ',px,py-11);
 g.save();g.translate(W2-26,26);g.fillStyle='rgba(20,14,30,.7)';g.beginPath();g.arc(0,0,18,0,7);g.fill();g.fillStyle='#ff5d5d';g.beginPath();g.moveTo(0,-13);g.lineTo(5,0);g.lineTo(-5,0);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(0,13);g.lineTo(5,0);g.lineTo(-5,0);g.fill();g.font='800 9px Poppins';g.fillText('N',0,-14+0);g.restore()}
/* ======================= v55: MIS MISIONES (lista de pendientes) Y MAPA NUEVO ======================= */
function msObj(q){const C=ARCS[q.a].ch[q.i],o=C.obj,g=VN(chGiver(q.a,q.i)).n;if(q.ok)return '✅ ¡Listo! Regresa con '+g;{const nd=chNeed(q.a,q.i);if(nd)return '🔒 '+esc(nd)}
 if(o.t==='mat')return '🎒 Lleva a '+g+': '+Object.entries(o.m).map(([k,n])=>(have(k)>=n?'✅ ':'')+Math.min(have(k),n)+'/'+n+' '+LOOT[k][0]).join(' · ')+Object.entries(o.m).filter(([k,n])=>have(k)<n).map(([k])=>{const w=whereTxt(k);return w?'<br>📍 '+esc(LOOT[k][0])+': '+esc(w):''}).join('');
 if(o.t==='find')return '🔎 '+o.txt+' ('+(q.p|0)+'/'+o.n+')'+(curQ()===q?'':' — toca 📍 Seguir para que aparezcan');
 if(o.t==='chase')return '🏃 '+o.txt+(C.night&&LIGHT>0?' (de noche 🌙)':'')+(curQ()===q?'':' — toca 📍 Seguir');
 if(o.t==='zone')return '🌀 '+o.txt+(objDone(o)?' ✅ — regresa con '+g:' ('+Math.min(wdSt(o.w),o.z)+'/'+o.z+' · Portal del Vacío)');if(o.t==='world')return '🌀 '+o.txt+(wdDone(o.w)?' ✅ — regresa con '+g:' ('+wdSt(o.w)+'/4 · Portal del Vacío)');if(o.t==='talk')return '💬 Habla con '+VN(o.npc).n;if(o.t==='boss'){const D=DUNG.find(x=>x.id===o.d);return '⚔️ '+o.txt+(bzHas(o.d)?' ✅ — regresa con '+g:(D?'<br>📍 Más → Mazmorras → '+esc(D.n)+' (nivel '+(D.lvl||1)+')':''))}return o.txt||''}
function msHtml(big){const L=qList();return '<div class="rk" style="border:2px solid #b37bff"><div class="lbl">📜 Historias pendientes ('+L.length+'/'+QMAX+')</div>'+(L.length?L.map((q,i)=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><span><b>'+ARCS[q.a].ic+' '+esc(ARCS[q.a].n)+' · cap. '+(q.i+1)+(i===0?' 📍':'')+'</b><div class="soft" style="font-size:12.5px">'+msObj(q)+'</div></span>'+(big?'<span style="display:grid;gap:4px">'+(i?'<button class="btn" data-tk="'+q.a+'" style="min-height:34px;padding:2px 10px">📍 Seguir</button>':'')+'<button class="btn alt" data-dr="'+q.a+'" style="min-height:34px;padding:2px 10px">Abandonar</button></span>':'')+'</div>').join(''):'<p class="soft" style="margin:4px 0">No tienes historias pendientes. Busca a los personajes con ❗.</p>')+'</div>'}
function msBind(re){document.querySelectorAll('#modal [data-tk]').forEach(b=>b.onclick=()=>{qTrack(b.dataset.tk);toast('📍 Ahora sigues esta historia (flecha morada)');re()});
 document.querySelectorAll('#modal [data-dr]').forEach(b=>b.onclick=()=>{if(!confirm('¿Abandonar este capítulo? Podrás volver a tomarlo con el personaje (empezarás de nuevo este capítulo).'))return;qDrop(b.dataset.dr);toast('Capítulo abandonado');re()})}
function openMissions(){const D=dlyGen(),qn=QS.cur?qNpc(QS.cur.id):null;
 const QD={pet:'Encuentra a Michi (gato naranja) y regrésalo con Doña Lupita',deliver:'Llévale el pastel a Rosy',find:'Junta las cosas que se le cayeron a Rosy',bully:'Ahuyenta a los bravucones y regresa con Beto',help:'Saca a Canelo de la alcantarilla y avísale a Tomás'};
 open('<span class="tag">📋 MIS MISIONES</span><h2 style="margin-top:8px">Mis misiones</h2><p class="soft" style="font-size:13px">Puedes tener hasta '+QMAX+' historias pendientes. La que tiene 📍 es la que sigue la flecha morada.</p>'+msHtml(1)+
  '<div class="rk"><div class="lbl">🏘️ Misión de vecino</div>'+(qn?'<p style="margin:4px 0"><b>'+esc(qn.n)+':</b> '+(QS.cur.ready?'✅ ¡Listo! Regresa con '+esc(qn.n):QD[QS.cur.kind]||'')+' <span class="soft">(flecha amarilla)</span></p>':'<p class="soft" style="margin:4px 0">Ninguna. Los vecinos con ❗ te piden ayuda.</p>')+'</div>'+
  (MS&&JOBS[MS.job]?'<div class="rk"><div class="lbl">💼 Turno de trabajo</div><p style="margin:4px 0">'+JOBS[MS.job].ic+' '+JOBS[MS.job].n+': '+JOBS[MS.job].goal+'</p></div>':'')+
  '<div class="rk"><div class="lbl">✅ Misiones de hoy</div>'+D.q.map(q=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><span style="font-size:13px">'+qTxt(DQP,q)+'</span><span class="soft">'+(q[3]?'✅':Math.max(0,qProg(q))+'/'+q[1])+'</span></div>').join('')+'<button class="btn alt" id="ms-d" style="width:100%;margin-top:6px">🎁 Ir al Diario</button></div>');
 msBind(openMissions);$('#ms-d').onclick=()=>openDaily()}
// recuadro fijo con la misión que sigues
(()=>{const b=document.createElement('button');b.id='ms-hud';b.style.cssText='position:fixed;left:10px;top:162px;z-index:5;max-width:min(62vw,300px);text-align:left;border:0;border-radius:12px;padding:6px 10px;font:600 11.5px Poppins,sans-serif;color:#fff;background:rgba(28,19,40,.82);border-left:4px solid #b37bff;box-shadow:0 3px 10px rgba(0,0,0,.35);cursor:pointer;display:none;line-height:1.3';b.onclick=()=>tutOn()?openTutPath():openMissions();document.body.append(b);
 setInterval(()=>{try{const q=curQ(),tu=tutOn()&&TUTS[tutI()],on=(q||tu)&&registered&&mode==='city'&&!DG&&!FUT&&!M.classList.contains('on')&&uiPref('mis')&&!(isPhone()&&(P.mov||Date.now()-msLastMove<700));b.style.display=on?'block':'none';if(on&&!isPhone()){const t=tu?'<b>🧭 Camino del novato '+(tutI()+1)+'/'+TUTS.length+'</b><br>'+tu.ic+' '+esc(tu.t):'<b>📍 '+esc(ARCS[q.a].n)+'</b><br>'+msObj(q).replace(/ — toca 📍 Seguir.*$/,'')+(qList().length>1?'<br><span style="opacity:.7">+'+(qList().length-1)+' más · toca para ver</span>':'');if(b.dataset.t!==t){b.dataset.t=t;b.innerHTML=t}}}catch(e){}},700)})();
NEWS.unshift(['2026-11-29','📋 Mis misiones y mapa nuevo',['Nuevo en Más → Mis misiones: tus historias pendientes (hasta 3 a la vez), qué te falta, la misión de vecino y las misiones del día.','Arriba a la izquierda verás siempre la misión que estás siguiendo (tócala para ver todas). Puedes cambiar cuál seguir o abandonar una.','El mapa ahora se ve mucho más bonito: calles, parques con árboles, lago, estadio, edificios con nombre y los personajes con historia.']]);
/* ---------- minimapa (brújula) ---------- */
(()=>{const sz=window.innerWidth<700?112:150,c=document.createElement('canvas');c.id='mini';c.width=sz*2;c.height=sz*2;c.style.cssText='position:fixed;right:10px;top:172px;z-index:5;width:'+sz+'px;height:'+sz+'px;border-radius:50%;box-shadow:0 3px 12px rgba(0,0,0,.45);border:2px solid rgba(255,255,255,.55);cursor:pointer;display:none;opacity:.92';
 c.onclick=()=>openMap();document.body.append(c);const g=c.getContext('2d'),S2=sz*2,RW=1100,k=S2/(RW*2);
 const draw=()=>{const on=registered&&mode==='city'&&!DG&&!FUT&&!M.classList.contains('on')&&uiPref('mini');c.style.display=on?'block':'none';if(!on)return;const t=performance.now()/1000,X=x=>S2/2+(x-P.x)*k,Y=y=>S2/2+(y-P.y)*k;
  g.save();g.clearRect(0,0,S2,S2);g.beginPath();g.arc(S2/2,S2/2,S2/2,0,7);g.clip();g.fillStyle='rgba(30,22,44,.92)';g.fillRect(0,0,S2,S2);
  BAR.forEach((b,i)=>{const q=[3,1,2,0].indexOf(i),x0=q%2?CX:-4000,y0=q<2?-4000:CY;g.fillStyle=b.g;g.fillRect(X(x0),Y(y0),4000*k,4000*k)});
  g.strokeStyle='#5a5468';g.lineWidth=Math.max(5,70*k);for(let s0=Math.floor((P.x-RW)/BS)*BS;s0<=P.x+RW;s0+=BS){g.beginPath();g.moveTo(X(s0),0);g.lineTo(X(s0),S2);g.stroke()}for(let s0=Math.floor((P.y-RW)/BS)*BS;s0<=P.y+RW;s0+=BS){g.beginPath();g.moveTo(0,Y(s0));g.lineTo(S2,Y(s0));g.stroke()}
  PARKS.forEach(p=>{g.fillStyle='#3f7a4a';g.fillRect(X(p[0]),Y(p[1]),p[2]*k,p[3]*k)});g.fillStyle='#3a86c8';g.beginPath();g.ellipse(X(LAKE.x),Y(LAKE.y),LAKE.rx*k,LAKE.ry*k,0,0,7);g.fill();g.fillStyle='#e9e2f2';g.beginPath();g.ellipse(X(STAD.x),Y(STAD.y),STAD.rx*k,STAD.ry*k,0,0,7);g.fill();
  g.fillStyle='#59a7ff';g.beginPath();g.arc(X(CX),Y(CY),40*k+3,0,7);g.fill();
  const hs=myHouse();g.textAlign='center';g.font=Math.round(S2*.09)+'px sans-serif';
  BLD.forEach(b=>{const x=X(b.x),y=Y(b.y),w=b.w*k,h=b.h*k;if(x>S2||y>S2||x+w<0||y+h<0)return;g.fillStyle=b.r;g.fillRect(x,y,w,h);if(b.ic)g.fillText(b.ic,x+w/2,y+h/2+S2*.03)});
  if(hs){g.fillText('🏠',X(hs.x+hs.w/2),Y(hs.y+hs.h/2)+S2*.03)}{const p=ptPos();g.fillText('🌀',X(p.x),Y(p.y))}{const tt=tutTarget&&tutTarget();if(tt){let x=X(tt[0]),y=Y(tt[1]);const dx=x-S2/2,dy=y-S2/2,d=Math.hypot(dx,dy),r=S2/2-10;if(d>r){x=S2/2+dx/d*r;y=S2/2+dy/d*r}g.fillStyle='#ffc94d';g.beginPath();g.arc(x,y,7,0,7);g.fill();g.strokeStyle='#1c1328';g.lineWidth=2;g.stroke()}}
  if(VS.npcs)VS.npcs.forEach(n=>{const m=vnMark(n.id);if(m==='❗'||m==='✅'||m==='❓'||m==='⭐'){g.font=Math.round(S2*.08)+'px sans-serif';g.fillText(m,X(n.x),Y(n.y))}});
  const tg=[...vnTargets().slice(0,1).map(p=>[p,'#b37bff']),...(typeof qTargets==='function'?qTargets():[]).slice(0,1).map(p=>[p,'#ffc94d'])];
  tg.forEach(([p,col])=>{let x=X(p[0]),y=Y(p[1]);const dx=x-S2/2,dy=y-S2/2,d=Math.hypot(dx,dy),r=S2/2-10;if(d>r){x=S2/2+dx/d*r;y=S2/2+dy/d*r}g.fillStyle=col;g.beginPath();g.arc(x,y,6+Math.sin(t*5)*1.5,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()});
  g.translate(S2/2,S2/2);g.fillStyle='rgba(255,93,93,.35)';g.beginPath();g.arc(0,0,10+((t*1.5)%1)*10,0,7);g.fill();g.rotate(P.dir<0?-Math.PI/2:Math.PI/2);g.fillStyle='#fff';g.beginPath();g.moveTo(0,-11);g.lineTo(8,8);g.lineTo(0,3);g.lineTo(-8,8);g.closePath();g.fill();g.fillStyle='#ff5d5d';g.beginPath();g.moveTo(0,-7);g.lineTo(5,5);g.lineTo(0,2);g.lineTo(-5,5);g.closePath();g.fill();
  g.restore();g.font='800 '+Math.round(S2*.07)+'px Poppins,sans-serif';g.fillStyle='#fff';g.textAlign='center';g.fillText('N',S2/2,S2*.09)};
 setInterval(()=>{try{draw()}catch(e){}},200)})();
/* ======================= v56: PANTALLA MÁS LIMPIA EN CELULAR ======================= */
const isPhone=()=>window.innerWidth<700;
const uiPref=k=>{try{return localStorage.getItem('oc_ui_'+k)!=='0'}catch(e){return true}};
function uiSet(k,v){try{localStorage.setItem('oc_ui_'+k,v?'1':'0')}catch(e){}}
let msLastMove=0;
setInterval(()=>{try{const ph=isPhone(),city=registered&&mode==='city'&&!DG&&!FUT&&!M.classList.contains('on');
 const bc=$('#bar-chip'),sb=$('#soc-b'),mh=$('#ms-hud'),mm=$('#mini');
 if(ph){if(bc)bc.style.display='none';if(sb)sb.style.display='none'}
 if(mm){if(!uiPref('mini'))mm.style.display='none';else if(ph){mm.style.top='124px';mm.style.width=mm.style.height='96px';mm.style.opacity='.8'}}
 if(mh){if(P.mov)msLastMove=Date.now();if(!uiPref('mis')||(ph&&Date.now()-msLastMove<700))mh.style.display='none';
  if(ph&&mh.style.display!=='none'){mh.style.top='126px';mh.style.maxWidth='calc(100vw - 130px)';mh.style.whiteSpace='nowrap';mh.style.overflow='hidden';mh.style.textOverflow='ellipsis';mh.style.padding='5px 9px';const q=curQ(),tu=tutOn()&&TUTS[tutI()];if(q||tu){const t=tu?'🧭 '+tu.ic+' '+tu.t:'📍 '+msObj(q).replace(/ — toca 📍 Seguir.*$/,'').replace(/<[^>]+>/g,'');if(mh.dataset.p!==t){mh.dataset.p=t;mh.textContent=t}}}}}catch(e){}},150);
function openScreen(){open('<span class="tag">🧹 PANTALLA</span><h2 style="margin-top:8px">¿Qué quieres ver en pantalla?</h2><p class="soft" style="font-size:13px">Esto se guarda solo en este dispositivo.</p>'+
 [['mini','🧭 Mapa chiquito (brújula)'],['mis','📍 La misión que estás siguiendo']].map(([k,n])=>'<label class="rrow" style="grid-template-columns:auto minmax(0,1fr);align-items:center;cursor:pointer"><input type="checkbox" data-u="'+k+'" '+(uiPref(k)?'checked':'')+' style="width:22px;height:22px"><span>'+n+'</span></label>').join('')+
 '<button class="btn alt" id="sc-clean" style="width:100%;margin-top:8px">✨ Pantalla limpia (quitar todo)</button>');
 document.querySelectorAll('#modal [data-u]').forEach(b=>b.onchange=()=>uiSet(b.dataset.u,b.checked));$('#modal .rk')?0:0;{const l=document.createElement('label');l.className='rrow';l.style.cssText='grid-template-columns:auto minmax(0,1fr);align-items:center;cursor:pointer;margin-top:6px';l.innerHTML='<input type="checkbox" id="lt-c" '+(LITE()?'checked':'')+' style="width:22px;height:22px"><span>🐢 Modo ligero (para celulares lentos: menos calidad, sin clima)</span>';$('#sc-clean').before(l);$('#lt-c').onchange=e=>{try{localStorage.setItem('oc_ui_lite',e.target.checked?'1':'0')}catch(x){}toast('Se aplica al recargar…');setTimeout(()=>location.reload(),800)}}$('#sc-clean').onclick=()=>{uiSet('mini',0);uiSet('mis',0);toast('✨ Pantalla limpia. Puedes volver a activarlos aquí');openScreen()}}
NEWS.unshift(['2026-11-29','🧹 Pantalla más limpia en celular',['En celular ya no estorban el barrio ni el botón de redes (ahora en Más → Síguenos).','La misión que sigues ocupa una sola línea y se esconde mientras caminas.','Nuevo en Más → Pantalla: elige si ver el mapa chiquito y la misión, o deja la pantalla limpia.']]);
NEWS.unshift(['2026-11-29','🧭 Menús más limpios y batallas por turnos',['Más: ahora está ordenado por secciones (Hoy, Yo, Actividades, Ciudad y Ayuda) y arriba salen los que usaste hace poco.','Mazmorras: pestañas Aventura (con la ⭐ recomendada para tu nivel), Mazmorras II, Especiales y Arena. Las habilidades se reparten en su propio botón.','Tienda: agrupada en Ropa, Estilo, Combate, Mascotas, Redes y Monedas.','Batallas de bichos en vivo: ahora son por turnos, con reloj de 25 s, animaciones de cada ataque y se ve claro de quién es el turno.']]);
/* ======================= v58: ELEGIR JUGADOR DE UNA LISTA (en vez de escribir el apodo exacto) ======================= */
// a cualquier cajita de "Apodo…" le sale una lista: conectados primero y, al escribir, sugerencias de todos los jugadores
function nickHelp(inp){if(inp.dataset.nh)return;inp.dataset.nh=1;inp.setAttribute('autocomplete','off');
 const box=document.createElement('div');box.style.cssText='display:none;max-height:220px;overflow:auto;background:#1a1226;border:2px solid #b37bff;border-radius:12px;margin:4px 0;padding:4px';inp.after(box);
 const hint=document.createElement('div');hint.className='soft';hint.style.cssText='font-size:12px;margin:2px 0 0';hint.textContent='👥 Toca la cajita para elegir de la lista o escribe las primeras letras';box.before(hint);
 let on=[],seq=0;const row=(n,sub,u)=>'<button type="button" data-n="'+esc(n)+'" style="display:flex;justify-content:space-between;gap:8px;width:100%;border:0;background:transparent;color:var(--ink);font:600 14px Poppins;padding:8px;border-radius:8px;cursor:pointer;text-align:left"><span>'+esc(n)+'</span><span class="soft" style="font-size:12px">'+sub+'</span></button>';
 const render=async()=>{const q=inp.value.trim().toLowerCase(),my=++seq;let h='';const onl=on.filter(([k,v])=>k!==uid&&(!q||v.n.toLowerCase().includes(q)));
  if(onl.length)h+='<div class="lbl" style="margin:4px 6px">🟢 Conectados</div>'+onl.slice(0,12).map(([k,v])=>row(v.n,'Nv '+(v.lv||1)+(OTH.has(k)?' · cerca 📍':''),k)).join('');
  box.innerHTML=h||'<p class="soft" style="margin:6px">'+(q.length<2?'Nadie conectado. Escribe 2 letras para buscar.':'Buscando…')+'</p>';box.style.display='block';
  if(q.length>=2){try{const s=await getDocs(query(collection(db,'players'),orderBy('nameLower'),where('nameLower','>=',q),where('nameLower','<=',q+''),limit(8)));if(my!==seq)return;const names=new Set(onl.map(([k,v])=>v.n.toLowerCase()));const L=[];s.forEach(d=>{const v=d.data();if(d.id!==uid&&v.name&&!names.has(v.name.toLowerCase()))L.push(row(v.name,'Nv '+((v.rpg&&v.rpg.lvl)||1),d.id))});
   if(L.length)box.innerHTML=(h||'')+'<div class="lbl" style="margin:4px 6px">🔎 Jugadores</div>'+L.join('');else if(!h)box.innerHTML='<p class="soft" style="margin:6px">No encontré a nadie con “'+esc(q)+'”.</p>'}catch(e){}}};
 inp.addEventListener('focus',async()=>{on=await onRefresh();render()});let tmr=0;inp.addEventListener('input',()=>{clearTimeout(tmr);tmr=setTimeout(render,250)});
 box.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-n]');if(!b)return;e.preventDefault();inp.value=b.dataset.n;box.style.display='none';inp.dispatchEvent(new Event('change'))});
 inp.addEventListener('blur',()=>setTimeout(()=>{box.style.display='none'},200))}
new MutationObserver(()=>{document.querySelectorAll('#modal input[placeholder*="podo"]').forEach(nickHelp)}).observe(document.getElementById('modal'),{childList:true,subtree:true});
NEWS.unshift(['2026-11-29','👥 Elegir jugadores de una lista',['Ya no tienes que escribir el apodo exacto: al tocar la cajita salen los conectados, y al escribir 2 letras te sugiere jugadores (intercambios, retos, visitas, familia y más).']]);

/* ======================= v59: EL VACÍO — HISTORIA PRINCIPAL, MUNDOS Y CAMINO DEL NOVATO ======================= */
// ---------- mundos que se tragó el Vacío ----------
const WORLDS=[
 {id:'bosque',n:'Bosque Encantado',ic:'🌲',lvl:10,mat:['savia','Savia del Vacío',40],floor:['#1f3a26','#24412c'],wall:'#0f1f14',light:'160,255,140',
  en:[['lobo_s','perrobot','Lobo sombra',110,15,'#3a5a3a'],['hongo_v','slime','Hongo del Vacío',150,13,'#8a5cff'],['arana_b','arana','Araña de bruma',90,14,'#5a4a7a']],g:['ent_v','golem','Ent Corrompido',5200,30,'#4a3a6a'],
  story:'Los árboles más viejos del mundo se volvieron grises. Algo los hace caminar de noche.'},
 {id:'desierto',n:'Desierto de los Faraones',ic:'🏜️',lvl:18,mat:['arena_v','Arena negra',70],floor:['#7a5f34','#82663a'],wall:'#3a2816',light:'255,210,120',
  en:[['momia','esqueleto','Momia',220,22,'#d8c8a0'],['escarabajo','arana','Escarabajo de obsidiana',150,24,'#2a6a7a'],['djinn','mago','Djinn perdido',170,26,'#59a7ff']],g:['faraon','liche','Faraón del Vacío',9000,40,'#ffc94d'],
  story:'Una pirámide salió de la arena de la noche a la mañana. Dentro, un faraón que nadie recuerda.'},
 {id:'hielo',n:'Pueblo Helado',ic:'❄️',lvl:26,mat:['cristal_h','Cristal de ventisca',110],floor:['#4f6f86','#577a92'],wall:'#22323f',light:'200,240,255',
  en:[['lobo_h','perrobot','Lobo de hielo',300,30,'#bfe6ff'],['golem_h','escudo','Gólem de escarcha',420,28,'#9fe8ff'],['espiritu','fantasma','Espíritu helado',260,32,'#e8f6ff']],g:['reina_h','yetirey','Reina de la Ventisca',14000,48,'#9fd8ff'],
  story:'Un pueblo entero quedó congelado a mitad de una fiesta. Todos siguen sonriendo.'},
 {id:'isla',n:'Isla Pirata',ic:'🏴‍☠️',lvl:34,mat:['perla','Perla negra',160],floor:['#6f603f','#776845'],wall:'#24414f',light:'120,220,255',
  en:[['pirata_z','caballero','Pirata zombi',520,38,'#6a8a5a'],['cangrejo','escudo','Cangrejo gigante',650,34,'#ff6a4a'],['loro','murcielago','Loro maldito',300,40,'#5fe0b5']],g:['capitan','caballero','Capitán Sin Sombra',20000,58,'#3a2a4a'],
  story:'Un barco sin tripulación llegó a la orilla. Su capitán perdió la sombra… y la quiere de vuelta.'},
 {id:'corazon',n:'Corazón del Vacío',ic:'🌌',lvl:45,mat:['nucleo','Núcleo del Vacío',250],floor:['#1a1028','#211434'],wall:'#0a0612',light:'180,80,255',
  en:[['eco','sombra','Eco del Vacío',700,48,'#8a5cff'],['devorito','slime','Devorito',900,44,'#3a1a5a'],['olvidado','fantasma','El Olvidado',650,52,'#b0a0c0']],g:['vecino0','devorador','El Vecino 0',32000,66,'#2a1a3a'],
  story:'El lugar donde termina todo. Aquí vive el que estuvo antes que nadie.'}];
const WN=id=>WORLDS.find(w=>w.id===id);
// clonar monstruos con nombre y color nuevos (mismo dibujo base)
WORLDS.forEach(w=>{LOOT[w.mat[0]]=[w.mat[1],w.mat[2]];
 w.en.forEach(([k,src,n,hp,dmg,col])=>{EN[k]=Object.assign({},EN[src],{n,hp,dmg,col,xp:Math.round(hp/10),drop:[[w.mat[0],.35]],boss:0});if(MONX[src])MONX[k]=MONX[src]});
 const [gk,gs,gn,ghp,gd,gc]=w.g;EN[gk]=Object.assign({},EN[gs],{n:gn,hp:ghp,dmg:gd,col:gc,xp:Math.round(ghp/8),drop:[[w.mat[0],1],['sello',1]],boss:1});if(MONX[gs])MONX[gk]=MONX[gs];
 EN[gk+'_m']=Object.assign({},EN[gk],{n:'Heraldo: '+gn,hp:Math.round(ghp*.3),dmg:Math.round(gd*.8),xp:Math.round(ghp/24),drop:[[w.mat[0],1]]});if(MONX[gs])MONX[gk+'_m']=MONX[gs];
 for(let z=1;z<=4;z++)DUNG.push({id:'w_'+w.id+'_'+z,n:w.ic+' '+w.n+(z<4?' · Zona '+z:' · Guardián'),lvl:w.lvl+(z-1)*2,en:w.en.map(e=>e[0]),boss:z<4?gk+'_m':gk,floor:w.floor,wall:w.wall,light:w.light,coins:[Math.round(w.lvl*.6),Math.round(w.lvl*1.2)],world:w.id,wz:z})});
LOOT.sello=['Sello de portal',500];
const wdSt=id=>((PG().wd||{})[id])|0;// zonas completadas (4 = mundo liberado)
const wdDone=id=>wdSt(id)>=4;
const wdOpen=w=>{const i=WORLDS.indexOf(w);return styI('vacio')>=4&&rp().lvl>=w.lvl&&(i===0||wdDone(WORLDS[i-1].id))};
function wdAdvance(D){const w=WN(D.world);if(!w)return;incChest(D);tpAdd(D.wz===4?30:10,'mundo');const g=PG();g.wd=Object.assign({},g.wd||{});const cur=g.wd[w.id]|0;if(D.wz<=cur)return;g.wd[w.id]=D.wz;
 const c=earn(lvC(200*D.wz),1);scheduleSave();warAdd(5*D.wz);
 if(D.wz>=4)setTimeout(()=>{snd(660,.2);setTimeout(()=>snd(990,.3),200);setTimeout(()=>snd(1320,.4),400);open('<span class="tag">🌀 PORTAL SELLADO</span><div style="font-size:60px;text-align:center">'+w.ic+'</div><h2 style="text-align:center">¡Liberaste el '+w.n+'!</h2><p style="text-align:center">El Vacío retrocede. +'+c+' monedas · 🔖 Sello de portal'+(WORLDS[WORLDS.indexOf(w)+1]?'<br>Se abre el siguiente mundo: <b>'+WORLDS[WORLDS.indexOf(w)+1].n+'</b> (nivel '+WORLDS[WORLDS.indexOf(w)+1].lvl+')':'<br>🏆 ¡Salvaste la ciudad!')+'</p><button class="btn" id="wd-ok" style="width:100%">¡Vamos!</button>');$('#wd-ok').onclick=close;achCheck()},1800);
 else setTimeout(()=>toast(w.ic+' Zona '+D.wz+' de '+w.n+' despejada · +'+c+' monedas'),1500)}
// ---------- armas de cada mundo (Taller) ----------
Object.assign(WEAP,{c_savia:['Arco de savia',3500,0,.5,330,'#7cd67c','r','virote','viento',''],c_cimitarra:['Cimitarra del desierto',6500,0,.4,95,'#ffc94d','m','wide','fuego','burn'],
 c_escarcha:['Lanza de escarcha',10000,0,.45,120,'#9fe8ff','m','kb','hielo','frz'],c_sable:['Sable pirata',14000,0,.36,92,'#c0c8d0','m','wide','',''],c_corazon:['Hoja del Corazón',20000,0,.42,105,'#b37bff','m','wide','galaxia','zap']});
{const SPM={wide:1.3,kb:1.05,virote:1.6},FX={burn:1.1,frz:1.1,zap:1.1},TT={c_savia:105,c_cimitarra:120,c_escarcha:135,c_sable:148,c_corazon:160};
 for(const k in TT){const w=WEAP[k],m=(SPM[w[7]]||1)*(FX[w[9]]||1)*(w[6]==='r'?.85:1);w[2]=Math.max(4,Math.round(TT[k]/m*w[3]))}}
Object.assign(CRAFT_W,{c_savia:{savia:10,roble:8,resina:6},c_cimitarra:{arena_v:12,oro:8,carbon:10},c_escarcha:{cristal_h:14,cuarzo:8,hierro:12},c_sable:{perla:14,diamante:4,hierro:14},c_corazon:{nucleo:16,fragmento:4,sello:2}});
Object.assign(WALIAS,{c_savia:'arco',c_cimitarra:'espada',c_escarcha:'lanza',c_sable:'espada',c_corazon:'espada'});
// ---------- historia principal: El Vacío ----------
ARCS.vacio={n:'El Vacío',ic:'🌀',npc:'hosias',main:1,tit:'s_vac',ch:[
 {talk:['Hey… qué bueno que llegaste. Te tengo que contar algo y necesito que me creas.','Afuera de esta ciudad no queda casi nada. Algo llamado el Vacío se está tragando el mundo: bosques, pueblos, islas…','Construí Ciudad OnlyCrash para que la gente tuviera un lugar seguro. Pero el Vacío ya nos encontró.','Ve con el Abuelo. Él vio la primera grieta.'],obj:{t:'talk',npc:'abuelo',txt:'Habla con el Abuelo',lines:['Sí, mijo. Una grieta morada, en las Cloacas, debajo de la ciudad.','Desde que apareció, las ratas se volvieron locas. Y hay una enorme… la Rata Reina.','Si la vences, la grieta se cierra. Entra por el botón ⚔️ Mazmorras.']},xp:100,c:100},
 {by:'abuelo',talk:['Las Cloacas están en Mazmorras → Aventura. Ve preparado.'],obj:{t:'boss',d:'cloaca',txt:'Vence a la Rata Reina en las Cloacas'},end:['¡Lo lograste! La grieta se cerró…','Pero mira esto: dejó un pedazo de cristal morado. Llévaselo a David, él sabrá qué es.'],xp:200,c:200},
 {by:'david',lvl:5,talk:['¿Un cristal del Vacío? Esto es… fascinante. Y aterrador.','Mi radar detecta más fragmentos por la ciudad. Si los juntamos, sabremos de dónde viene.'],obj:{t:'find',n:3,e:'🌀',txt:'Junta 3 fragmentos del Vacío'},end:['Los fragmentos apuntan a un solo lugar: la plaza.','El Vacío quiere abrir un portal ahí. Si lo abrimos nosotros primero, podremos entrar y pelear del otro lado.'],xp:300,c:250},
 {by:'david',lvl:8,talk:['Para controlar el portal necesito un ancla: 5 de madera, 5 de piedra y 3 de mineral de hierro.','Los consigues en Más → Bosque y Mina.'],obj:{t:'mat',m:{madera:5,piedra:5,hierro:3},txt:'Lleva a David 5 madera, 5 piedra y 3 hierro'},end:['¡Listo! El ancla funciona.','El Portal del Vacío está abierto en la plaza. Desde ahí puedes viajar a los mundos que se tragó el Vacío.','Cada mundo tiene 3 zonas y un Guardián. Si vences al Guardián, sellas el portal de ese mundo y el Vacío retrocede.'],xp:400,c:300},
 {lvl:10,talk:['El primer mundo es el Bosque Encantado. Sus árboles se volvieron grises y caminan de noche.','Entra por el Portal del Vacío en la plaza y libéralo.'],obj:{t:'world',w:'bosque',txt:'Libera el Bosque Encantado (Portal del Vacío)'},end:['¡Lo hiciste! El bosque volvió a tener color.','Pero el Vacío no se detiene. Ya se ve el siguiente mundo: un desierto.'],xp:500,c:500},
 {lvl:18,talk:['Una pirámide apareció en el desierto. Dentro hay un faraón que nadie recuerda.','Si los recuerdos desaparecen, el Vacío gana. No dejes que olvide a nadie.'],obj:{t:'world',w:'desierto',txt:'Libera el Desierto de los Faraones'},end:['Otro portal sellado. El faraón susurró algo antes de desaparecer: “el Vecino 0 te está esperando”.','¿Vecino 0? Nunca hubo un vecino 0… ¿o sí?'],xp:600,c:600},
 {by:'carmen',night:1,lvl:26,talk:['Mijo… escuché que buscas al Vecino 0.','Yo lo conocí. Fue el primero que llegó a esta tierra, antes que el Abuelo, antes que Hosias.','Un día dejó de venir. Y su casa… se volvió gris. Así empezó el Vacío.','Libera el Pueblo Helado. Ahí vivía su familia.'],obj:{t:'world',w:'hielo',txt:'Libera el Pueblo Helado'},end:['El pueblo despertó. En la plaza congelada había una foto: un niño sonriendo, solo… con un letrero que decía “Vecino 0”.'],xp:700,c:700},
 {lvl:34,talk:['Hosias aquí. Ya lo entendí todo.','El Vacío nace cuando un lugar se queda solo y la gente lo olvida. El Vecino 0 se quedó solo… y se volvió el Vacío.','Por eso esta ciudad está llena de vecinos: mientras ustedes jueguen aquí, el Vacío no puede entrar.','Falta la Isla Pirata. Después, el Corazón del Vacío.'],obj:{t:'world',w:'isla',txt:'Libera la Isla Pirata'},end:['El Capitán recuperó su sombra y señaló al horizonte: un remolino morado. El Corazón del Vacío.'],xp:800,c:800},
 {lvl:45,talk:['Es la última pelea. El Vecino 0 te espera en el Corazón del Vacío.','No lo odies. Solo estaba solo.','Ve… y regresa. La ciudad te necesita.'],obj:{t:'world',w:'corazon',txt:'Entra al Corazón del Vacío y enfrenta al Vecino 0'},end:['El Vecino 0 dejó de pelear. Miró la ciudad a lo lejos, llena de luces y de gente.','“Nunca pensé que alguien vendría por mí.”','El Vacío se apagó. Y en el registro de la ciudad, el Vecino 0 por fin tiene un nombre: el tuyo, junto al suyo.','Gracias por salvar Ciudad OnlyCrash. 💜'],xp:1000,c:1500,twist:1}]};
ARCK.unshift('vacio');
ACH.push(['s_vac','Salvador de la ciudad','Termina la historia de El Vacío',s=>arcDone('vacio'),'Salvador'],...WORLDS.map(w=>['w_'+w.id,'Libertador: '+w.n,'Sella el portal del '+w.n,s=>wdDone(w.id),'Libertador']));
// ---------- Portal del Vacío en la plaza ----------
const PORTAL={x:0,y:0,set:0};
function ptPos(){if(!PORTAL.set){let x=CX-170,y=CY-110;if(!okPos(x,y)){const p=freeNear(x,y,150);x=p[0];y=p[1]}PORTAL.x=x;PORTAL.y=y;PORTAL.set=1}return PORTAL}
function ptEnts(c,ents){if(mode!=='city')return;const p=ptPos();if(!vis(p.x,p.y,200))return;const on=styI('vacio')>=4;ents.push([p.y,()=>{c.save();c.translate(p.x,p.y-50);
 for(let i=0;i<4;i++){c.strokeStyle='rgba('+(on?'180,80,255':'120,90,150')+','+(.25+i*.15)+')';c.lineWidth=6-i;c.beginPath();c.ellipse(0,0,46-i*8,62-i*10,0,T*(1+i*.4)*(i%2?1:-1),T*(1+i*.4)*(i%2?1:-1)+5);c.stroke()}
 const g=c.createRadialGradient(0,0,4,0,0,46);g.addColorStop(0,on?'#ffffff':'#8a7a9a');g.addColorStop(.3,on?'#b37bff':'#4a3a5a');g.addColorStop(1,'rgba(20,10,30,0)');c.fillStyle=g;c.beginPath();c.ellipse(0,0,40,56,0,0,7);c.fill();
 if(on)for(let i=0;i<6;i++){const a=T*2+i;c.fillStyle='#d8b8ff';c.beginPath();c.arc(Math.cos(a)*(30+Math.sin(T*3+i)*10),Math.sin(a)*45,2,0,7);c.fill()}
 c.font='800 11px Poppins,sans-serif';c.textAlign='center';c.fillStyle='#fff';c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=3;const t=on?'PORTAL DEL VACÍO':'GRIETA SELLADA';c.strokeText(t,0,-76);c.fillText(t,0,-76);c.restore()}])}
function ptAct(){if(mode!=='city')return null;const p=ptPos();if(Math.hypot(P.x-p.x,P.y-p.y)>80)return null;return{id:'pt',label:'🌀 Portal del Vacío',fn:openWorlds}}
function openWorlds(){const open0=styI('vacio')>=4;
 open('<span class="tag">🌀 PORTAL DEL VACÍO</span><h2 style="margin-top:8px">Mundos tragados por el Vacío</h2>'+(incW()?'<div class="rk" style="border:2px solid #ff2a4a"><b>⚠️ Incursión de esta semana: '+incW().ic+' '+incW().n+'</b><div class="soft" style="font-size:12.5px">El Vacío volvió a atacar. Vence otra vez a su Guardián para ganar el Cofre de incursión ('+((PG().x1||{}).w===WKN()?'✅ ya lo ganaste esta semana':'disponible')+').</div></div>':'')+(open0?'<p class="soft" style="font-size:13px">Cada mundo tiene 3 zonas y un Guardián. Vence al Guardián para sellar el portal y abrir el siguiente mundo.</p>':'<p class="soft" style="font-size:13px">🔒 El portal todavía no se abre. Sigue la historia principal ⭐ de Hosias (Más → Mis misiones).</p>')+
  WORLDS.map((w,i)=>{const ok=wdOpen(w),st=wdSt(w.id);return '<div class="rk" style="border:2px solid '+(wdDone(w.id)?'#5fe0b5':ok?'#b37bff':'rgba(255,255,255,.1)')+';opacity:'+(ok||wdDone(w.id)?1:.6)+'"><div style="display:flex;gap:10px;align-items:center"><div style="font-size:38px">'+w.ic+'</div><div style="flex:1"><b>'+w.n+'</b> <span class="soft" style="font-size:12px">Nivel '+w.lvl+'+</span><div class="soft" style="font-size:12px">'+(ok||wdDone(w.id)?esc(w.story):'🔒 '+(styI('vacio')<4?'Sigue la historia principal':rp().lvl<w.lvl?'Necesitas nivel '+w.lvl:'Libera primero el '+WORLDS[i-1].n))+'</div>'+
   '<div style="display:flex;gap:4px;margin-top:4px">'+[1,2,3,4].map(z=>'<span class="tag" style="font-size:10px;background:'+(st>=z?'#5fe0b5':'rgba(255,255,255,.1)')+';color:'+(st>=z?'#1c1328':'var(--ink)')+'">'+(z<4?'Zona '+z:'👑 Guardián')+'</span>').join('')+'</div></div>'+
   (ok?'<button class="btn" data-w="'+w.id+'" style="min-height:44px;padding:4px 14px">'+(wdDone(w.id)?'Volver':'Entrar')+'</button>':'')+'</div></div>'}).join(''));
 document.querySelectorAll('#modal [data-w]').forEach(b=>b.onclick=()=>{const w=WN(b.dataset.w),st=wdSt(w.id);
  open('<span class="tag">'+w.ic+' '+w.n.toUpperCase()+'</span><p style="font-size:14px">'+esc(w.story)+'</p><div class="rk">'+[1,2,3,4].map(z=>{const D=DUNG.find(d=>d.id==='w_'+w.id+'_'+z),can=z<=st+1;return '<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;align-items:center;opacity:'+(can?1:.5)+'"><span><b>'+(z<4?'Zona '+z:'👑 Guardián: '+EN[w.g[0]].n)+(st>=z?' ✅':'')+'</b><div class="soft" style="font-size:12px">Nivel '+D.lvl+'+ · suelta '+w.mat[1]+(z===4?' y el Sello del portal':'')+'</div></span><button class="btn" data-z="'+z+'" '+(can?'':'disabled')+' style="min-height:42px;padding:4px 14px">'+(can?'Entrar':'🔒')+'</button></div>'}).join('')+'</div>'+(wdDone(w.id)?'<div class="lbl" style="color:#ff5d7a">💀 Modo Pesadilla</div><div class="rk" style="border:2px solid #ff2a4a">'+[1,2,3,4].map(z=>{const D=DUNG.find(d=>d.id==='w_'+w.id+'_'+z+'p'),can=z<=pesSt(w.id)+1;return '<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto;align-items:center;opacity:'+(can?1:.5)+'"><span><b>'+(z<4?'Zona '+z:'👑 Guardián')+(pesSt(w.id)>=z?' ✅':'')+'</b><div class="soft" style="font-size:12px">Nivel '+D.lvl+'+ · ×3 puntos de temporada</div></span><button class="btn" data-pz="'+z+'" '+(can?'':'disabled')+' style="min-height:42px;padding:4px 14px;background:#ff2a4a">'+(can?'Entrar':'🔒')+'</button></div>'}).join('')+'</div>':'')+'<p class="soft" style="font-size:12px">Con '+w.mat[1]+' haces un arma nueva en el Taller.</p><button class="btn alt" id="wd-b" style="width:100%">◂ Mundos</button>');
  $('#wd-b').onclick=openWorlds;document.querySelectorAll('#modal [data-z]').forEach(x=>x.onclick=()=>{if(x.disabled)return;startRun(DUNG.find(d=>d.id==='w_'+w.id+'_'+x.dataset.z))});document.querySelectorAll('#modal [data-pz]').forEach(x=>x.onclick=()=>{if(x.disabled)return;startRun(DUNG.find(d=>d.id==='w_'+w.id+'_'+x.dataset.pz+'p'))})})}

// ---------- camino del novato (tutorial guiado hasta nivel ~10) ----------
const bdoor=k=>{const b=BLD.find(x=>x.k===k);return b?b.door||[b.x+b.w/2,b.y+b.h]:null};
const TUTS=[
 {id:'mover',ic:'🚶',t:'Camina un poco por la ciudad',h:'Usa el joystick (celular) o WASD / flechas (PC).',chk:()=>TUTX.walk>500,xp:80,c:50},
 {id:'hosias',ic:'⭐',t:'Habla con Hosias',h:'Busca la ⭐ sobre su cabeza. Te contará qué está pasando.',chk:()=>!!qOf('vacio')||styI('vacio')>=1,tg:()=>{const n=vnPos('hosias');return n&&[n.x,n.y]},xp:120,c:80},
 {id:'abuelo',ic:'👴',t:'Habla con el Abuelo',h:'Sigue la flecha dorada.',chk:()=>styI('vacio')>=1,tg:()=>{const n=vnPos('abuelo');return n&&[n.x,n.y]},xp:150,c:80},
 {id:'tienda',ic:'🛍️',t:'Visita la Tienda',h:'Ahí compras ropa, armas, vehículos y más. Entra por la puerta.',chk:()=>!!TUTX.f.shop,tg:()=>bdoor('shop'),xp:150,c:150},
 {id:'casa',ic:'🏠',t:'Entra a tu casa',h:'Es la que dice TU CASA. Puedes decorarla con muebles.',chk:()=>!!TUTX.f.house,tg:()=>{const h=myHouse();return h&&[h.x+h.w/2,h.y+h.h]},xp:150,c:100},
 {id:'bicho',ic:'🐛',t:'Atrapa tu primer bicho',h:'Los bichos andan sueltos por los parques. Acércate y toca Atrapar.',chk:()=>(S.bichos||[]).length>0,tg:()=>PARKS[0]&&[PARKS[0][0]+PARKS[0][2]/2,PARKS[0][1]+PARKS[0][3]/2],xp:200,c:100},
 {id:'reina',ic:'⚔️',t:'Vence a la Rata Reina',h:'Toca ⚔️ Mazmorras (abajo) → Aventura → Cloacas de la ciudad.',chk:()=>bzHas('cloaca'),xp:400,c:200},
 {id:'puntos',ic:'📈',t:'Reparte tus puntos de habilidad',h:'Mazmorras → ⭐ Puntos. Sube Fuerza, Vida o lo que quieras.',chk:()=>rp().lvl>=2&&!rp().sp,xp:250,c:100},
 {id:'vecino',ic:'🏘️',t:'Ayuda a un vecino',h:'Los vecinos con ❗ amarillo necesitan ayuda (Doña Lupita, Rosy, Beto…).',chk:()=>QNPC.some(n=>{try{return!!localStorage.getItem(qKey(n.id))}catch(e){return false}}),xp:300,c:150},
 {id:'fragmentos',ic:'🌀',t:'Junta los fragmentos del Vacío con David',h:'Sigue la historia ⭐ (llega a nivel 5).',chk:()=>styI('vacio')>=3,tg:()=>{const q=qOf('vacio');if(q&&!q.ok){const C=ARCS.vacio.ch[q.i];if(C.obj.t==='boss'){const b=BK.dungeon;return[b.door[0],b.door[1]+30]}}const i=q?q.i:styI('vacio'),n=vnPos(chGiver('vacio',i));return n&&[n.x,n.y]},xp:500,c:200},
 {id:'trabajo',ic:'💼',t:'Consigue un trabajo y haz un turno',h:'Más → Vocaciones. Cada trabajo da monedas y experiencia.',chk:()=>Object.values(S.jx||{}).some(v=>v>0),tg:()=>bdoor('empleo'),xp:400,c:150},
 {id:'portal',ic:'🌀',t:'Abre el Portal del Vacío',h:'Lleva a David madera, piedra y hierro (Más → Bosque y Mina). Llega a nivel 8.',chk:()=>styI('vacio')>=4,tg:()=>{const p=ptPos();return[p.x,p.y]},xp:800,c:300},
 {id:'mundo',ic:'🌲',t:'Llega a nivel 10 y entra al Bosque Encantado',h:'Toca el Portal del Vacío en la plaza.',chk:()=>wdSt('bosque')>=1,tg:()=>{const p=ptPos();return[p.x,p.y]},xp:1000,c:500}];
const TUTX={walk:0,lp:null,f:{}};
const tutI=()=>{const t=PG().tut;return t&&t.done?TUTS.length:((t&&t.s)|0)};
const tutOn=()=>registered&&tutI()<TUTS.length;
function tutFlag(k){TUTX.f[k]=1}
function tutStart(){const g=PG();if(g.tut)return;if(rp().lvl>=12){g.tut={done:1}}else if(rp().lvl>=3){TUTX.walk=9999;let i=0;while(i<TUTS.length&&TUTS[i].chk())i++;g.tut=i>=TUTS.length?{done:1}:{s:i}}else g.tut={s:0};scheduleSave()}
setInterval(()=>{try{if(!registered||!myRace())return;tutStart();if(!tutOn()||DG||FUT)return;
 if(mode==='city'){if(TUTX.lp){const d=Math.hypot(P.x-TUTX.lp[0],P.y-TUTX.lp[1]);if(d<150)TUTX.walk+=d}TUTX.lp=[P.x,P.y]}
 const i=tutI(),st=TUTS[i];if(st&&st.chk()&&!M.classList.contains('on')){const c=earn(lvC(st.c),1),x=st.xp;addXP(x,1);const g=PG();g.tut=i+1>=TUTS.length?{done:1}:{s:i+1};scheduleSave();snd(880,.1);setTimeout(()=>snd(1320,.15),120);
  const nx=TUTS[i+1];open('<span class="tag">🧭 CAMINO DEL NOVATO · '+(i+1)+'/'+TUTS.length+'</span><div style="font-size:46px;text-align:center">'+st.ic+'</div><h2 style="text-align:center;margin:4px 0">¡Listo: '+esc(st.t)+'!</h2><p style="text-align:center;font-weight:800">+'+x+' XP · +'+c+' monedas</p>'+(nx?'<div class="rk" style="border:2px solid var(--gold)"><div class="lbl">Siguiente</div><p style="margin:4px 0"><b>'+nx.ic+' '+esc(nx.t)+'</b><br><span class="soft" style="font-size:13px">'+esc(nx.h)+'</span></p></div>':'<p style="text-align:center">🎉 ¡Terminaste el Camino del novato! Ya sabes todo lo básico. Sigue la historia ⭐ de El Vacío.</p>')+'<button class="btn" id="tu-ok" style="width:100%">¡Vamos!</button>');$('#tu-ok').onclick=close}}catch(e){}},1200);
function tutTarget(){if(!tutOn())return null;const st=TUTS[tutI()];return st&&st.tg?st.tg():null}
function tutArrow(c){if(mode!=='city'||MS||!tutOn())return;const t=tutTarget();if(!t)return;const sx=W/2+(t[0]-cam.x)*zoom,sy=H/2+(t[1]-cam.y)*zoom;
 if(sx>30&&sx<W-30&&sy>120&&sy<H-110){c.save();c.translate(sx,sy-90+Math.sin(T*5)*8);c.fillStyle='#ffc94d';c.strokeStyle='#1c1328';c.lineWidth=3;c.beginPath();c.moveTo(0,16);c.lineTo(-14,-4);c.lineTo(-6,-4);c.lineTo(-6,-20);c.lineTo(6,-20);c.lineTo(6,-4);c.lineTo(14,-4);c.closePath();c.fill();c.stroke();c.restore();return}
 const a=Math.atan2(sy-H/2,sx-W/2),r=Math.min(W/2-40,(H/2-120));c.save();c.translate(W/2+Math.cos(a)*r,H/2+Math.sin(a)*Math.min(r,H/2-130));c.rotate(a);c.fillStyle='#ffc94d';c.strokeStyle='#1c1328';c.lineWidth=3;c.beginPath();c.moveTo(26,0);c.lineTo(-12,-17);c.lineTo(-5,0);c.lineTo(-12,17);c.closePath();c.fill();c.stroke();c.restore()}
function openTutPath(){const i=tutI();open('<span class="tag">🧭 CAMINO DEL NOVATO</span><h2 style="margin-top:8px">Tus primeros pasos</h2><p class="soft" style="font-size:13px">Sigue la flecha dorada. Cada paso te da experiencia y monedas.</p><div class="rk">'+TUTS.map((s,k)=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr);opacity:'+(k<=i?1:.5)+'"><span style="font-size:20px">'+(k<i?'✅':k===i?s.ic:'🔒')+'</span><span><b>'+esc(s.t)+'</b>'+(k===i?'<div class="soft" style="font-size:12.5px">'+esc(s.h)+'</div>':'')+'</span></div>').join('')+'</div>'+(i>=TUTS.length?'<p style="text-align:center">🎉 ¡Completado!</p>':''))}
// la historia principal no cuenta para el límite de 3 y se marca con ⭐
const _qLen=()=>qList().filter(q=>q.a!=='vacio').length;
// ---------- guía ----------
NEWS.unshift(['2026-11-29','🌀 EL VACÍO: la historia principal',['¡El juego ya tiene una meta! El Vacío se está tragando el mundo y Ciudad OnlyCrash es el último lugar a salvo. Habla con Hosias (⭐) para empezar.','Portal del Vacío en la plaza: viaja a 5 mundos (Bosque Encantado, Desierto de los Faraones, Pueblo Helado, Isla Pirata y el Corazón del Vacío). Cada uno tiene 3 zonas, un Guardián, monstruos y materiales nuevos.','Con los materiales de cada mundo haces armas nuevas en el Taller.','Nuevos jugadores: Camino del novato con flecha dorada, paso a paso hasta el nivel 10.']]);
// ---------- Jefe Mundial terrorífico: El Devorador, General del Vacío ----------
function wbMonster(c,t,dead,hpR){const b=Math.sin(t*1.6)*5,rage=hpR<.35,px=P.x-WB.x,py=P.y-WB.y,pd=Math.hypot(px,py)||1;
 // charco y grietas
 c.save();const pg=c.createRadialGradient(0,60,10,0,60,190);pg.addColorStop(0,'rgba(10,0,18,.95)');pg.addColorStop(.6,'rgba(40,0,60,.6)');pg.addColorStop(1,'rgba(40,0,60,0)');c.fillStyle=pg;c.beginPath();c.ellipse(0,60,190,52,0,0,7);c.fill();
 c.strokeStyle='rgba('+(rage?'255,60,90':'180,80,255')+','+(.5+.4*Math.sin(t*4))+')';c.lineWidth=2;for(let i=0;i<9;i++){const a=i*.7+.3;c.beginPath();c.moveTo(0,60);let x=0,y=60;for(let k=1;k<5;k++){x+=Math.cos(a)*38+Math.sin(i*k)*10;y+=Math.sin(a)*10+Math.cos(i+k)*5;c.lineTo(x,y)}c.stroke()}
 // tentáculos
 for(let i=0;i<7;i++){const side=i%2?1:-1,base=-40+i*12,ph=t*1.8+i;c.strokeStyle=i%3?'#1a0a24':'#2a1238';c.lineWidth=16-i;c.lineCap='round';c.beginPath();c.moveTo(side*30,base+b);
  const ex=side*(130+Math.sin(ph)*40+i*6),ey=base-40+Math.cos(ph*1.3)*50;c.bezierCurveTo(side*80,base-60+b,side*100+Math.sin(ph)*30,ey+40,ex,ey);c.stroke();c.fillStyle='#ff3b5b';c.beginPath();c.arc(ex,ey,3,0,7);c.fill()}
 // cuerpo
 const bg=c.createRadialGradient(0,-60+b,20,0,-40+b,170);bg.addColorStop(0,'#2a1238');bg.addColorStop(.7,'#12061c');bg.addColorStop(1,'rgba(8,0,14,.0)');c.fillStyle=bg;c.beginPath();c.moveTo(-110,60);c.bezierCurveTo(-150,-80+b,-80,-220+b,0,-230+b);c.bezierCurveTo(80,-220+b,150,-80+b,110,60);c.closePath();c.fill();
 // gotas que escurren
 c.fillStyle='#12061c';for(let i=0;i<8;i++){const x=-90+i*26,l=20+((t*30+i*17)%40);c.beginPath();c.ellipse(x,48+l*.5,5,l*.5,0,0,7);c.fill()}
 // ojos que te siguen
 const EY=[[-55,-150,13],[50,-160,15],[0,-190,10],[-85,-95,9],[88,-100,10],[-25,-120,7],[30,-125,8]];
 EY.forEach(([ex,ey,r],i)=>{const blink=Math.sin(t*1.3+i*2.1)>.97;const gy=ey+b;c.fillStyle='rgba(255,40,70,.25)';c.beginPath();c.arc(ex,gy,r*2,0,7);c.fill();
  if(blink){c.strokeStyle='#ff3b5b';c.lineWidth=2;c.beginPath();c.moveTo(ex-r,gy);c.lineTo(ex+r,gy);c.stroke();return}
  c.fillStyle=rage?'#ff2a4a':'#ffd1d8';c.beginPath();c.ellipse(ex,gy,r,r*.8,0,0,7);c.fill();c.fillStyle='#0a0008';c.beginPath();c.ellipse(ex+px/pd*r*.45,gy+py/pd*r*.35,r*.35,r*.6,0,0,7);c.fill()});
 // boca vertical con dientes
 const open=.5+.5*Math.sin(t*(rage?5:2.4)),mh=40+open*50;c.fillStyle='#050003';c.beginPath();c.ellipse(0,-40+b,32+open*10,mh,0,0,7);c.fill();c.fillStyle='rgba(255,40,70,.35)';c.beginPath();c.ellipse(0,-40+b,14,mh*.6,0,0,7);c.fill();
 c.fillStyle='#e8dcc8';for(let i=0;i<9;i++){const yy=-40+b-mh+12+i*(mh*2-24)/8;for(const sg of[-1,1]){const w=32+open*10,xx=sg*Math.sqrt(Math.max(0,1-((yy-(-40+b))/mh)**2))*w;c.beginPath();c.moveTo(xx,yy-5);c.lineTo(xx-sg*(10+open*6),yy);c.lineTo(xx,yy+5);c.fill()}}
 // humo y brasas
 for(let i=0;i<12;i++){const k=(t*.4+i/12)%1,x=Math.sin(i*3.1+t)*90*(1-k*.5),y=-60-k*220;c.fillStyle='rgba('+(i%3?'60,20,80':'255,60,90')+','+(.45*(1-k))+')';c.beginPath();c.arc(x,y,(i%3?14:3)*(1-k*.4),0,7);c.fill()}
 c.restore()}
let wbNext=0,wbWhs=[];
function wbOverlay(c){if(!WBS.on||WBS.hp<=0||mode!=='city'||DG)return;const d=Math.hypot(P.x-WB.x,P.y-WB.y);if(d>1100)return;const k=Math.max(0,1-d/1100),t=T;
 const g=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(40,0,20,'+(.75*k)+')');c.fillStyle=g;c.fillRect(0,0,W,H);
 if(k>.5&&Math.sin(t*7)>.985){c.fillStyle='rgba(255,0,40,.12)';c.fillRect(0,0,W,H)}
 if(Date.now()>wbNext){wbNext=Date.now()+4000+Math.random()*4000;snd(48+Math.random()*12,.7);if(k>.35){const M0=['…ya te vi…','no estás solo','…tengo hambre…','¿por qué dejaste de venir?','…uno menos…','te recuerdo'];wbWhs.push({m:M0[Math.floor(Math.random()*M0.length)],x:40+Math.random()*(W-80),y:140+Math.random()*(H-300),t:Date.now()})}}
 wbWhs=wbWhs.filter(w=>Date.now()-w.t<2600);wbWhs.forEach(w=>{const a=1-(Date.now()-w.t)/2600;c.save();c.globalAlpha=a*.7*k;c.font='italic 700 16px Poppins,sans-serif';c.fillStyle='#ff8aa0';c.textAlign='center';c.fillText(w.m,w.x+Math.sin(t*20)*1.5,w.y);c.restore()})}
/* ---------- para los que ya tenían nivel: aviso de la historia, incursión semanal y Aura del Vacío ---------- */
setInterval(()=>{try{const g=PG();if(!registered||mode!=='city'||DG||FUT||M.classList.contains('on')||!myRace()||tutOn()||(g.x2&&g.x2.v))return;if(arcDone('vacio')||styI('vacio')>0||qOf('vacio')){g.x2={v:1};scheduleSave();return}
 g.x2={v:1};scheduleSave();snd(60,.8);
 open('<span class="tag" style="background:#8a5cff">🌀 ¡LLEGÓ EL VACÍO!</span><div style="font-size:54px;text-align:center">🌀</div><h2 style="text-align:center;margin:4px 0">La ciudad está en peligro</h2><p style="font-size:15px">Algo llamado <b>el Vacío</b> se está tragando el mundo y Ciudad OnlyCrash es el último lugar a salvo. Hosias necesita a los vecinos más fuertes… o sea, a ti.</p><div class="rk"><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>⭐ Historia principal de 9 capítulos, con mucha XP (crece con tu nivel)</span></div><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>🌍 5 mundos nuevos con monstruos, guardianes y materiales</span></div><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>🗡️ Las mejores armas que se pueden ganar jugando</span></div><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>🌀 Premio final exclusivo: el Aura del Vacío y el título Salvador</span></div></div><button class="btn" id="vx-go" style="width:100%">🚕 Ir con Hosias</button>');
 $('#vx-go').onclick=()=>{close();const n=vnPos('hosias');if(n)taxi([n.x,n.y-40])}}catch(e){}},5000);
const incW=()=>{const F=WORLDS.filter(w=>wdDone(w.id));if(!F.length)return null;return F[WKN()%F.length]};
function incChest(D){const w=incW();if(!w||D.world!==w.id||D.wz!==4)return;const g=PG(),x=g.x1||{};if(x.w===WKN())return;g.x1={w:WKN()};
 const L=Object.assign({},S.loot||{});L[w.mat[0]]=(L[w.mat[0]]|0)+8;L.sello=(L.sello|0)+1;L.diamante=(L.diamante|0)+2;S.loot=L;tpAdd(60,'incursión');const c=earn(lvC(1200),1),xp=lvX(800);addXP(xp,1);eggGive(Math.random()<.3?2:1,'del cofre de incursión');scheduleSave();
 setTimeout(()=>{open('<span class="tag" style="background:#ff2a4a">⚠️ INCURSIÓN REPELIDA</span><div style="font-size:54px;text-align:center">🧰</div><h2 style="text-align:center">Cofre de incursión</h2><p style="text-align:center">+'+c+' monedas · +'+xp+' XP · 8 '+w.mat[1]+' · 🔖 Sello · 💎 2 diamantes · 🥚 huevo</p><p class="soft" style="text-align:center">Cada semana el Vacío vuelve a atacar uno de tus mundos liberados.</p><button class="btn" id="ic-ok" style="width:100%">¡Bien!</button>');$('#ic-ok').onclick=close},2600)}
NEWS.unshift(['2026-11-29','👁️ El Devorador despertó',['El Jefe Mundial ahora es El Devorador, General del Vacío: tentáculos, muchos ojos que te siguen, una boca enorme… y cuando estás cerca, la pantalla se oscurece y se escuchan susurros.','Si ya tenías nivel alto: la historia de El Vacío da muchísima XP (crece con tu nivel) y el premio final es el Aura del Vacío.','Incursión semanal: cada semana el Vacío vuelve a atacar uno de tus mundos liberados. Vence otra vez a su Guardián y gana el Cofre de incursión.']]);
/* ======================= v61: REPORTES, MODERACIÓN, MODO LIGERO Y AVISOS LEGALES ======================= */
// ---------- filtro de chat más fuerte ----------
const BAD2=['whats','pinche','culero','ojete','mamon','huevon','weon','concha','pija','coger','follar','teta','nude','desnud','onlyfans','prostit','suicid','pedof','violad','cocaina','marihuana','whatsapp','wsp','telegram','snapchat','discord.gg','mi numero','mi celular','mi direccion','donde vives','cuantos anos tienes','foto tuya','manda foto'];
const normTxt=m=>m.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/@/g,'a').replace(/\$/g,'s');
function modMsg(m){if(!m)return m;let x=m.replace(/https?:\/\/\S+|www\.\S+|\S+\.(com|net|org|gg|io|me)\b/gi,'[enlace oculto]').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'[correo oculto]').replace(/(\+?\d[\d\s().-]{6,}\d)/g,'[número oculto]');
 const low=x.toLowerCase(),ns=normTxt(x).replace(/[^a-zñ ]/g,'').replace(/(.)\1{2,}/g,'$1$1');if(BAD2.some(b=>ns.includes(b))||BAD.some(b=>new RegExp('(^| )'+b).test(ns)&&!low.includes(b)))return '🙊 (mensaje bloqueado por el filtro)';return x}
// silenciar
const muteL=()=>{try{return JSON.parse(localStorage.getItem('oc_mute')||'[]')}catch(e){return[]}};
const muted=u=>muteL().includes(u);
function muteT(u,n){const L=muteL();const on=!L.includes(u);try{localStorage.setItem('oc_mute',JSON.stringify(on?L.concat([u]):L.filter(x=>x!==u)))}catch(e){}toast(on?'🔇 Silenciaste a '+n+': ya no verás sus mensajes':'🔊 Ya ves otra vez los mensajes de '+n)}
// ---------- reportes ----------
function shot(){try{const s=cv.width>480?480/cv.width:1,c=document.createElement('canvas');c.width=Math.round(cv.width*s);c.height=Math.round(cv.height*s);c.getContext('2d').drawImage(cv,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.55)}catch(e){return''}}
function openReport(tipo,obj,objN){const img=tipo==='bug'?shot():'';
 open('<span class="tag">'+(tipo==='bug'?'🐞 REPORTAR UN PROBLEMA':'🚩 REPORTAR A '+esc(objN||'').toUpperCase())+'</span><h2 style="margin-top:8px">'+(tipo==='bug'?'¿Qué pasó?':'¿Qué hizo?')+'</h2><p class="soft" style="font-size:13px">'+(tipo==='bug'?'Cuéntanos qué estabas haciendo y qué salió mal. Mandamos también una foto de tu pantalla y datos de tu dispositivo para arreglarlo más rápido.':'Tu reporte le llega a @o_nlycrash. Si es grave, puede bloquear la cuenta.')+'</p>'+
  (tipo==='bug'?'':'<div class="row" id="rp-k" style="flex-wrap:wrap">'+['Groserías','Acoso','Pide datos personales','Trampas','Otro'].map((k,i)=>'<button class="opt'+(i===0?' sel':'')+'" data-k="'+k+'">'+k+'</button>').join('')+'</div>')+
  '<textarea id="rp-t" maxlength="600" rows="4" style="width:100%;margin-top:6px" placeholder="'+(tipo==='bug'?'Ej.: entré a la mazmorra y se quedó congelado':'Ej.: me estuvo insultando en el chat')+'"></textarea>'+(img?'<img src="'+img+'" style="width:100%;border-radius:10px;margin-top:6px;opacity:.85">':'')+'<button class="btn" id="rp-go" style="width:100%;margin-top:6px">Enviar reporte</button>');
 let kind='Groserías';if($('#rp-k'))$('#rp-k').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;kind=b.dataset.k;document.querySelectorAll('#rp-k .opt').forEach(x=>x.classList.toggle('sel',x===b))};
 $('#rp-go').onclick=async()=>{const t=$('#rp-t').value.trim();if(t.length<4&&tipo==='bug'){toast('Escribe qué pasó');return}$('#rp-go').disabled=true;
  const info='v'+((document.querySelector('script[src*="game.js"]')||{}).src||'').split('v=')[1]+' · '+(isPhone()?'celular':'PC')+' · '+window.innerWidth+'x'+window.innerHeight+' · nivel '+rp().lvl+' · '+navigator.userAgent.slice(0,120);
  const msgs=tipo==='bug'?'':CHAT.g.filter(v=>v.u===obj).slice(-5).map(v=>v.m).join(' | ').slice(0,500);
  try{await addDoc(collection(db,'reportes'),{u:uid,n:S.name,tipo,txt:(tipo==='bug'?t:kind+': '+t).slice(0,600),img:img.length<290000?img:'',info:info.slice(0,300),obj:obj||'',on:(objN||'').slice(0,20),msgs,t:serverTimestamp()});close();toast('✅ ¡Gracias! Tu reporte le llegó a @o_nlycrash')}catch(e){$('#rp-go').disabled=false;toast('No se pudo enviar: '+(e.code||e.message))}}}
function modAdd(pid,name){setTimeout(()=>{const m=$('#modal .card')||$('#modal > div')||$('#modal');if(!m||!M.classList.contains('on')||$('#md-box'))return;const box=document.createElement('div');box.id='md-box';box.className='row';box.style.cssText='margin-top:8px;gap:6px';
 box.innerHTML='<button class="btn alt" id="md-m" style="flex:1;min-height:38px;font-size:13px">'+(muted(pid)?'🔊 Dejar de silenciar':'🔇 Silenciar')+'</button><button class="btn alt" id="md-r" style="flex:1;min-height:38px;font-size:13px">🚩 Reportar</button>'+(isMe()?'<button class="btn alt" id="md-b" style="flex:1;min-height:38px;font-size:13px">⛔ Bloquear</button>':'');
 (document.querySelector('#modal .sheet-body')||document.querySelector('#sheet')||m).append(box);$('#md-m').onclick=()=>{muteT(pid,name);close()};$('#md-r').onclick=()=>openReport('jugador',pid,name);if($('#md-b'))$('#md-b').onclick=()=>banUser(pid,name)},60)}
// ---------- bloqueos (solo el creador) ----------
async function banUser(id,name,undo){if(!isMe())return;if(!confirm((undo?'¿Desbloquear a ':'¿Bloquear la cuenta de ')+name+'?'+(undo?'':' Ya no podrá jugar ni escribir.')))return;
 try{if(undo)await deleteDoc(doc(db,'baneados',id));else await setDoc(doc(db,'baneados',id),{n:name,t:Date.now()});toast(undo?'Desbloqueado':'⛔ '+name+' bloqueado')}catch(e){toast('Error: '+(e.code||e.message))}}
let BANNED=false;async function banCheck(){if(!registered||!uid||BANNED)return;try{const d=await getDoc(doc(db,'baneados',uid));if(d.exists()){BANNED=true;try{stopLive()}catch(e){}const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:999;background:#140d1e;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:30px;font:600 17px Poppins,sans-serif';o.innerHTML='<div><div style="font-size:60px">⛔</div><h2>Tu cuenta fue bloqueada</h2><p>Por no respetar las reglas de la ciudad. Si crees que es un error, escríbele a @o_nlycrash en Instagram o TikTok.</p></div>';document.body.append(o)}}catch(e){}}
setTimeout(banCheck,6000);setInterval(banCheck,5*60000);
async function openReports(){if(!isMe())return;open('<span class="tag">🚩 REPORTES</span><h2 style="margin-top:8px">Reportes de jugadores</h2><div id="rp-l"><p class="soft">Cargando…</p></div><button class="btn alt" id="rp-bk" style="width:100%;margin-top:6px">◂ Panel del creador</button>');$('#rp-bk').onclick=openCreator;
 try{const s=await getDocs(query(collection(db,'reportes'),orderBy('t','desc'),limit(40)));const L=[];s.forEach(d=>L.push([d.id,d.data()]));
  $('#rp-l').innerHTML=L.length?L.map(([id,v])=>'<div class="rk"><b>'+(v.tipo==='bug'?'🐞 Problema':v.tipo==='guardado'?'💾 Error al guardar':v.tipo==='auto'?'🤖 Error automático':'🚩 Reportan a '+esc(v.on||'?'))+'</b> <span class="soft" style="font-size:12px">de '+esc(v.n||'?')+(v.t&&v.t.seconds?' · '+new Date(v.t.seconds*1000).toLocaleString('es-MX',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'')+'</span><p style="margin:4px 0;font-size:14px">'+esc(v.txt||'')+'</p>'+(v.msgs?'<p class="soft" style="font-size:12px">Últimos mensajes: '+esc(v.msgs)+'</p>':'')+(v.img?'<img src="'+v.img+'" style="width:100%;border-radius:8px">':'')+'<p class="soft" style="font-size:11px">'+esc(v.info||'')+'</p>'+(v.tipo==='bug'?'<div class="row" style="gap:6px;margin-bottom:6px">'+BUGPAY.map((b,j)=>'<button class="btn alt" data-bp="'+j+'" data-bu="'+esc(v.u||'')+'" data-bn="'+esc(v.n||'')+'" data-bid="'+id+'" style="flex:1;min-height:34px;font-size:12px">'+b[0]+' '+b[1]+'</button>').join('')+'</div>':'')+'<div class="row" style="gap:6px"><button class="btn alt" data-ok="'+id+'" style="flex:1;min-height:36px;font-size:13px">✅ Resuelto</button>'+(v.obj?'<button class="btn alt" data-ban="'+v.obj+'" data-bn="'+esc(v.on||'')+'" style="flex:1;min-height:36px;font-size:13px">⛔ Bloquear</button>':'')+'</div></div>').join(''):'<p class="soft">No hay reportes. 🎉</p>';
  document.querySelectorAll('#rp-l [data-ok]').forEach(b=>b.onclick=async()=>{await deleteDoc(doc(db,'reportes',b.dataset.ok)).catch(()=>{});openReports()});
  document.querySelectorAll('#rp-l [data-bp]').forEach(b=>b.onclick=()=>bugPay(+b.dataset.bp,b.dataset.bu,b.dataset.bn,b.dataset.bid));
  document.querySelectorAll('#rp-l [data-ban]').forEach(b=>b.onclick=()=>banUser(b.dataset.ban,b.dataset.bn))}catch(e){$('#rp-l').innerHTML='<p class="soft">No se pudo cargar: '+(e.code||e.message)+'</p>'}}
// ---------- modo ligero ----------
function LITE(){try{return localStorage.getItem('oc_ui_lite')==='1'}catch(e){return false}}
let fpsN=0,fpsT=performance.now(),fpsAsk=false;(function fl(){fpsN++;const now=performance.now();if(now-fpsT>15000){const fps=fpsN/((now-fpsT)/1000);fpsN=0;fpsT=now;if(fps<28&&!LITE()&&!fpsAsk&&registered){fpsAsk=true;try{if(localStorage.getItem('oc_lite_ask'))return requestAnimationFrame(fl);localStorage.setItem('oc_lite_ask','1')}catch(e){}
 const ltAsk=()=>{if(DG||FUT||mode!=='city'||M.classList.contains('on')){setTimeout(ltAsk,4000);return}open('<span class="tag">🐢 ¿SE VE LENTO?</span><h2 style="margin-top:8px">Prueba el modo ligero</h2><p>Tu dispositivo va un poco lento. El modo ligero baja la calidad de imagen y quita clima y partículas para que el juego vaya más fluido.</p><div class="row"><button class="btn" id="lt-y">Activar</button><button class="btn alt" id="lt-n">No, gracias</button></div>');$('#lt-y').onclick=()=>{try{localStorage.setItem('oc_ui_lite','1')}catch(e){}location.reload()};$('#lt-n').onclick=close};setTimeout(ltAsk,500)}}requestAnimationFrame(fl)})();
// ---------- avisos legales ----------
const LEGAL='<p class="soft" style="font-size:12px;text-align:center;margin-top:8px"><a href="privacidad.html" target="_blank" style="color:var(--soft)">Privacidad</a> · <a href="terminos.html" target="_blank" style="color:var(--soft)">Términos</a></p>';
NEWS.unshift(['2026-11-29','🛡️ Ciudad más segura',['🐞 Más → Ayuda → Reportar un problema: cuéntanos qué falló y manda una foto de tu pantalla.','🔇 Ahora puedes silenciar o 🚩 reportar a otro jugador desde su perfil.','El chat bloquea más groserías, números de teléfono, correos y enlaces (para cuidar a todos).','🐢 Modo ligero en Más → Pantalla si tu celular va lento.','Nuevas páginas de Privacidad y Términos.']]);

/* ======================= v62: TEMPORADAS, MODO PESADILLA Y MISIONES DE CADA MUNDO ======================= */
const objDone=o=>o.t==='world'?wdDone(o.w):o.t==='zone'?wdSt(o.w)>=o.z:false;
// ---------- temporadas ----------
const SEASONS=[{n:1,name:'El Despertar del Vacío',ic:'🌀',start:'2026-11-29',end:'2027-01-17',story:'vacio',col:'#b37bff',
  next:{n:2,name:'El Mar de los Olvidados',ic:'🌊',txt:'El Vecino 0 no estaba solo. Bajo el mar duermen los que la ciudad olvidó… y están despertando.'}}];
const SEAS=()=>{const now=Date.now();return SEASONS.find(s=>now>=Date.parse(s.start+'T00:00:00-05:00')&&now<Date.parse(s.end+'T23:59:59-05:00'))||SEASONS[SEASONS.length-1]};
const seasLeft=()=>Math.max(0,Math.ceil((Date.parse(SEAS().end+'T23:59:59-05:00')-Date.now())/864e5));
const TIERS=[[50,'🪙 1,500 monedas',g=>earn(1500,1)],[150,'🥚 Huevo épico',g=>eggGive(2)],[300,'🔖 3 Sellos + 💎 3 diamantes',g=>{const L=Object.assign({},S.loot||{});L.sello=(L.sello|0)+3;L.diamante=(L.diamante|0)+3;S.loot=L}],[500,'🏅 Insignia de temporada (junto a tu nombre)',g=>{}],[800,'🥚 Huevo legendario',g=>eggGive(3)],[1200,'✨ Aura de temporada (exclusiva, solo esta temporada)',g=>{}]];
function tmp(){const g=PG(),s=SEAS().n;let t=g.tmp;if(!t||t.s!==s){t={s,p:0,c:[]};g.tmp=t}return t}
function tpAdd(n,why){if(!registered||!n)return;const t=tmp();t.p=(t.p|0)+n;PG().tmp=t;scheduleSave();try{rTx(rRef(rdb,'temp/'+t.s+'/'+uid+'/p'),v=>Math.min(99999,(v|0)+n)).catch(()=>{});rUpdate(rRef(rdb,'temp/'+t.s+'/'+uid),{n:S.name}).catch(()=>{})}catch(e){}
 const nx=TIERS.find(x=>x[0]>t.p-n&&x[0]<=t.p);setTimeout(()=>toast('🏆 +'+n+' puntos de temporada'+(why?' ('+why+')':'')+(nx?' · ¡Premio desbloqueado!':'')),900)}
function tpClaim(i){const t=tmp(),T0=TIERS[i];if(!T0||t.p<T0[0]||(t.c||[]).includes(i))return;t.c=(t.c||[]).concat([i]);T0[2]();PG().tmp=t;scheduleSave();coin();toast('🎁 '+T0[1]);livePublish(true);openSeason()}
const hasTier=i=>{const t=PG().tmp;return t&&t.s===SEAS().n&&(t.c||[]).includes(i)};
async function openSeason(){const S0=SEAS(),t=tmp(),mx=TIERS[TIERS.length-1][0];
 open('<span class="tag" style="background:'+S0.col+'">'+S0.ic+' TEMPORADA '+S0.n+'</span><h2 style="margin-top:8px">'+S0.name+'</h2><p class="soft" style="margin:0">Termina en <b>'+seasLeft()+' días</b> ('+new Date(S0.end+'T12:00:00').toLocaleDateString('es-MX',{day:'numeric',month:'long'})+')</p>'+
  '<div class="rk"><div style="display:flex;justify-content:space-between"><b>Tus puntos: '+(t.p|0).toLocaleString('es-MX')+'</b><span class="soft">'+Math.min(100,Math.round(t.p/mx*100))+'%</span></div><div class="track"><i style="width:'+Math.min(100,t.p/mx*100)+'%;background:'+S0.col+'"></i></div>'+
  TIERS.map((x,i)=>{const got=(t.c||[]).includes(i),ok=t.p>=x[0];return '<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center;opacity:'+(ok||got?1:.55)+'"><span class="tag" style="font-size:11px">'+x[0]+'</span><span>'+x[1]+'</span>'+(got?'<span>✅</span>':ok?'<button class="btn" data-tc="'+i+'" style="min-height:34px;padding:2px 12px">Cobrar</button>':'<span>🔒</span>')+'</div>'}).join('')+'</div>'+
  '<div class="rk"><div class="lbl">📜 Historia de la temporada</div><p style="margin:4px 0">'+ARCS[S0.story].ic+' '+ARCS[S0.story].n+': capítulo '+Math.min(ARCS[S0.story].ch.length,styI(S0.story)+1)+' de '+ARCS[S0.story].ch.length+(arcDone(S0.story)?' ✅':'')+'</p><p class="soft" style="font-size:12.5px;margin:0">Y cada mundo tiene sus propias misiones secundarias (busca a los personajes con ❗).</p></div>'+
  '<div class="rk"><div class="lbl">¿Cómo gano puntos?</div><p class="soft" style="font-size:12.5px;margin:2px 0">🌀 Zonas de los mundos: 10 (Guardián 30) · 💀 Modo Pesadilla: ×3 · ⚠️ Incursión: 60 · ⭐ Capítulos de historia: 30 (secundarias 15) · 🗼 Cada 10 pisos de la Torre: 15 · 👁️ Devorador: 20 · ✅ Misión diaria: 5</p></div>'+
  '<div class="lbl">🏆 Ranking de la temporada</div><div class="rk" id="tp-r"><p class="soft">Cargando…</p></div><p class="soft" style="font-size:12px">Los 10 primeros al final de la temporada ganan el título “Campeón de temporada”.</p>'+
  (S0.next?'<div class="rk" style="border:2px dashed '+S0.col+'"><div class="lbl">🔜 Próxima: Temporada '+S0.next.n+' · '+S0.next.ic+' '+S0.next.name+'</div><p class="soft" style="font-size:13px;margin:2px 0">'+esc(S0.next.txt)+'</p></div>':''));
 document.querySelectorAll('#modal [data-tc]').forEach(b=>b.onclick=()=>tpClaim(+b.dataset.tc));
 try{const s=await rGet(rRef(rdb,'temp/'+S0.n));const v=s.val()||{};const L=Object.entries(v).filter(([k,x])=>x&&x.p).sort((a,b)=>b[1].p-a[1].p);const me=L.findIndex(([k])=>k===uid);
  $('#tp-r').innerHTML=(L.slice(0,15).map(([k,x],i)=>'<div class="rrow'+(k===uid?' me':'')+'"><span>'+(['🥇','🥈','🥉'][i]||i+1)+'</span><span>'+esc(x.n||'?')+'</span><span>'+(x.p|0).toLocaleString('es-MX')+'</span></div>').join('')||'<p class="soft">Nadie tiene puntos todavía. ¡Sé el primero!</p>')+(me>=15?'<div class="rrow me"><span>'+(me+1)+'</span><span>Tú</span><span>'+(L[me][1].p|0)+'</span></div>':'')}catch(e){$('#tp-r').innerHTML='<p class="soft">No se pudo cargar.</p>'}}
// ---------- modo pesadilla (mundos liberados, más difíciles y con más premio) ----------
WORLDS.forEach(w=>{const [gk]=w.g;EN[gk+'_p']=Object.assign({},EN[gk],{n:EN[gk].n+' (Pesadilla)',hp:Math.round(EN[gk].hp*3),dmg:Math.round(EN[gk].dmg*1.6),xp:Math.round(EN[gk].xp*1.5),drop:[[w.mat[0],1],['sello',1],['fragmento',1]]});if(MONX[gk])MONX[gk+'_p']=MONX[gk];
 EN[gk+'_mp']=Object.assign({},EN[gk+'_m'],{n:EN[gk+'_m'].n+' (Pesadilla)',hp:Math.round(EN[gk+'_m'].hp*3),dmg:Math.round(EN[gk+'_m'].dmg*1.6),xp:Math.round(EN[gk+'_m'].xp*1.5)});if(MONX[gk])MONX[gk+'_mp']=MONX[gk];
 for(let z=1;z<=4;z++){const D=DUNG.find(d=>d.id==='w_'+w.id+'_'+z);DUNG.push(Object.assign({},D,{id:D.id+'p',n:'💀 '+D.n+' (Pesadilla)',lvl:D.lvl+15,boss:z<4?gk+'_mp':gk+'_p',hard:2.2,pes:1,light:'255,60,90',floor:[D.floor[0],D.floor[1]],coins:[D.coins[0]*3,D.coins[1]*3]}))}});
const pesSt=id=>((PG().wd||{})[id+'p'])|0;
function pesAdvance(D){const g=PG();g.wd=Object.assign({},g.wd||{});const k=D.world+'p',cur=g.wd[k]|0;tpAdd(D.wz===4?90:30,'Pesadilla');if(D.wz<=cur)return;g.wd[k]=D.wz;scheduleSave();
 if(D.wz===4){const c=earn(lvC(2000),1);eggGive(2,'por vencer al Guardián de Pesadilla');setTimeout(()=>{open('<span class="tag" style="background:#ff2a4a">💀 PESADILLA SUPERADA</span><h2 style="text-align:center">'+WN(D.world).ic+' '+WN(D.world).n+'</h2><p style="text-align:center">Venciste al Guardián en su forma más terrible.<br>+'+c+' monedas · 🥚 huevo épico · título “Pesadilla”</p><button class="btn" id="ps-ok" style="width:100%">¡Brutal!</button>');$('#ps-ok').onclick=close;achCheck()},1800)}}
ACH.push(['pes','Pesadilla','Vence a un Guardián en Modo Pesadilla',s=>WORLDS.some(w=>pesSt(w.id)>=4),'Pesadilla'],['tchamp','Campeón de temporada','Termina en el top 10 de una temporada',s=>!!(PG().tmp&&PG().tmp.champ),'Campeón']);
// ---------- misiones secundarias de cada mundo ----------
Object.assign(ARCS,{
 w_bosque:{n:'El árbol que pintaba',ic:'🌲',npc:'valentina',ch:[
  {wo:'bosque',talk:['¿Fuiste al Bosque Encantado? Sueño con un árbol que pinta solo… con savia morada.','Tráeme 5 de Savia del Vacío. Quiero pintar con ella.'],obj:{t:'mat',m:{savia:5},txt:'Lleva 5 Savia del Vacío a Valentina'},end:['Gracias… ¡mira! La pintura se mueve sola en el lienzo.'],xp:600,c:300},
  {wo:'bosque',talk:['El cuadro dibujó un camino dentro del bosque, hasta la Zona 3.','¿Puedes ir y ver qué hay al final?'],obj:{t:'zone',w:'bosque',z:3,txt:'Despeja la Zona 3 del Bosque Encantado'},end:['…El cuadro terminó de pintarse solo.','Es la ciudad. Y en una ventana… estoy yo, pintando este cuadro.'],xp:900,c:400,twist:1}]},
 w_desierto:{n:'El tesoro del faraón',ic:'🏜️',npc:'fortuano',ch:[
  {wo:'desierto',talk:['¡Una pirámide llena de tesoros! Le doy una buena recompensa a quien me traiga pruebas.','Empieza por 6 de Arena negra.'],obj:{t:'mat',m:{arena_v:6},txt:'Lleva 6 Arena negra a Don Fortuano'},end:['¡Excelente! Ahora necesito que llegues al corazón de la pirámide.'],xp:900,c:400},
  {wo:'desierto',talk:['Dicen que el Faraón cuida un cofre de oro. ¡Tráeme lo que haya dentro!'],obj:{t:'world',w:'desierto',txt:'Vence al Faraón del Vacío'},end:['¿Esto era el tesoro? ¿Una foto vieja de una familia sonriendo?','…Espera. Ese niño de la foto… soy yo. El faraón guardaba mi recuerdo más feliz.','Quédate con las monedas. Yo me quedo con esto.'],xp:1400,c:700,twist:1}]},
 w_hielo:{n:'La fiesta congelada',ic:'❄️',npc:'nico',ch:[
  {wo:'hielo',talk:['En el Pueblo Helado se escucha música. Una canción que se repite… con la voz de mi mamá.','Tráeme 6 Cristales de ventisca. Dicen que guardan sonidos.'],obj:{t:'mat',m:{cristal_h:6},txt:'Lleva 6 Cristales de ventisca a Nico'},end:['…Sí. Es su voz. Pero canta una canción que nunca le escuché.'],xp:1200,c:500},
  {wo:'hielo',night:1,talk:['Ya sé de dónde sale la canción: la Zona 2. Acompáñame… de noche, que es cuando suena.'],obj:{t:'zone',w:'hielo',z:2,txt:'Despeja la Zona 2 del Pueblo Helado (de noche)'},end:['La canción paró. En el hielo quedó escrito: “Gracias por escuchar”.','No era mi mamá. Era alguien que solo quería que alguien lo escuchara.'],xp:1700,c:700,twist:1}]},
 w_isla:{n:'La capitana Pepa',ic:'🏴‍☠️',npc:'mika',ch:[
  {wo:'isla',talk:['¡Pepa quiere ser pirata! Necesita un sombrero hecho de Perlas negras. Tráeme 6.'],obj:{t:'mat',m:{perla:6},txt:'Lleva 6 Perlas negras a Mika'},end:['¡Capitana Pepa reportándose! Croac.'],xp:1500,c:600},
  {wo:'isla',talk:['El Capitán Sin Sombra le robó la sombra a Pepa. ¡Ve por él!'],obj:{t:'world',w:'isla',txt:'Vence al Capitán Sin Sombra'},end:['¡Pepa recuperó su sombra!','…Oye, ¿por qué la sombra de Pepa es más grande que Pepa? ¿Y por qué tiene corona?'],xp:2200,c:900,twist:1}]},
 w_corazon:{n:'El último invento',ic:'🌌',npc:'david',ch:[
  {wo:'corazon',talk:['Si junto Núcleos del Vacío, puedo construir algo que lo apague para siempre.','Tráeme 8.'],obj:{t:'mat',m:{nucleo:8},txt:'Lleva 8 Núcleos del Vacío a David'},end:['Listo. Lo llamé “El Recordador”: hace que nadie se olvide de nadie.'],xp:2500,c:1000},
  {wo:'corazon',talk:['Necesito probarlo en la Zona 3 del Corazón del Vacío.'],obj:{t:'zone',w:'corazon',z:3,txt:'Despeja la Zona 3 del Corazón del Vacío'},end:['Funcionó… pero no como esperaba.','El Recordador no apaga el Vacío. Te muestra a todos los que olvidaste.','Y en la pantalla sale un nombre que no conozco… y un mar. El Mar de los Olvidados.'],xp:3200,c:1200,twist:1}]}});
['w_bosque','w_desierto','w_hielo','w_isla','w_corazon'].forEach(k=>ARCK.push(k));
NEWS.unshift(['2026-11-29','🏆 ¡Empieza la Temporada 1: El Despertar del Vacío!',['Temporadas: cada una tiene su historia, su ranking y premios exclusivos. Gana puntos de temporada liberando mundos, en incursiones, en la Torre, contra el Devorador y con misiones.','Premios por puntos: monedas, huevos, sellos, una insignia junto a tu nombre y un Aura de temporada que solo existe ahora.','💀 Modo Pesadilla: repite los mundos liberados mucho más difíciles, con el triple de puntos y premios.','Cada mundo tiene ahora su propia historia secundaria con personajes de la ciudad (y giros 👀).','La temporada termina el 17 de enero. Después: Temporada 2 · 🌊 El Mar de los Olvidados.']]);

/* ======================= ¿DÓNDE SE CONSIGUE? (pistas en las misiones) ======================= */
const WF_CACHE={};
function whereFrom(k){if(WF_CACHE[k])return WF_CACHE[k];const L=[];
 // recolección: bosque, mina y cueva
 try{Object.entries(NODE).forEach(([nt,N])=>{if(!(N[5]||[]).some(x=>x[0]===k))return;const zs=Object.values(GZ).filter(Z=>Z.nodes.some(n=>n[0]===nt)).map(Z=>Z.n+((Z.lvl||1)>1?' (nivel '+Z.lvl+')':''));if(!zs.length)return;
  const lv=N[3]|0,tool=TOOLS[N[2]];if(!L.some(x=>x.startsWith(zs.join(' / '))))L.push(zs.join(' / ')+' · Más → Bosque y Mina'+(lv>1&&tool&&TLV[lv-1]?' (necesitas '+tool[0].toLowerCase()+' '+TLV[lv-1][0].toLowerCase()+' o mejor, se hace en el Taller)':''))})}catch(e){}
 // monstruos de mazmorras y mundos
 try{const ens=Object.keys(EN).filter(e=>(EN[e].drop||[]).some(d=>d[0]===k));if(ens.length){
  const ds=DUNG.filter(D=>D.n&&!D.tower&&!D.duel&&!D.gather&&!D.pes&&!String(D.id).startsWith('x_')&&(ens.includes(D.boss)||(D.en||[]).some(e=>ens.includes(e)))).sort((a,b)=>(a.lvl||0)-(b.lvl||0)).slice(0,2);
  ds.forEach(D=>L.push('⚔️ '+D.n+' · '+(D.world?'Portal del Vacío':'Mazmorras')+' (nivel '+(D.lvl||1)+')'))}}catch(e){}
 if(typeof POT!=='undefined'&&POT[k])L.push('🧪 Se hace en el Taller → Pociones');
 if(/^(pez_|carpa|trucha|salmon)/.test(k))L.push('🎣 Pesca en el lago (Más → Pesca)');
 if(/^(maiz|tomate|calabaza|fresa)/.test(k))L.push('🌱 Siémbralo en Más → Mi huerto');
 if(/^f_/.test(k))L.push('🍳 Se cocina en Más → Cocina');
 try{if(SHPOOL.some(x=>x[0]===k))L.push('🛒 A veces en la Tienda del día (Más → Diario)')}catch(e){}
 return WF_CACHE[k]=L}
const whereTxt=(k,max)=>{const L=whereFrom(k);return L.length?L.slice(0,max||2).join(' · o '):''};
// detalle de lo que falta para una misión de materiales
function matHelp(m){return Object.entries(m).filter(([k,n])=>have(k)<n).map(([k,n])=>{const w=whereTxt(k,3);return '<div class="rrow" style="grid-template-columns:minmax(0,1fr);text-align:left"><span><b>'+(LOOT[k]?LOOT[k][0]:k)+'</b> — tienes '+have(k)+'/'+n+(w?'<div class="soft" style="font-size:12.5px">📍 '+esc(w)+'</div>':'')+'</span></div>'}).join('')}

function objHint(o){try{if(o.t==='mat'){const k=Object.keys(o.m).find(k=>have(k)<o.m[k]);const w=k&&whereFrom(k)[0];return w?' · 📍 '+LOOT[k][0]+': '+w:''}if(o.t==='boss'){const D=DUNG.find(x=>x.id===o.d);return D?' · 📍 Mazmorras → '+D.n:''}}catch(e){}return ''}
window.__ocWhere=k=>k?whereFrom(k):Object.keys(LOOT).map(k=>[k,whereFrom(k)]);

/* ======================= PISOS DEL BOSQUE, LA MINA Y LA CUEVA ======================= */
Object.assign(LOOT,{ambar:['Ámbar',40],madera_a:['Madera ancestral',70],plata:['Mineral de plata',35],obsidiana:['Obsidiana',80],amatista:['Amatista',60],mithril:['Mithril',150]});
MATS.push('ambar','madera_a','plata','obsidiana','amatista','mithril');
// tipo: [nombre, golpes, herramienta, nivel de herramienta, minutos para volver, botín]
Object.assign(NODE,{ambar:['Árbol de ámbar',7,'h',2,10,[['ambar',1,2],['resina',1,2]]],ancestral:['Árbol ancestral',9,'h',3,15,[['madera_a',1,2],['ambar',0,1]]],
 plata:['Veta de plata',6,'p',2,10,[['plata',1,3]]],obsidiana:['Roca de obsidiana',10,'p',4,20,[['obsidiana',1,2],['magma',0,1]]],
 amatista:['Geoda de amatista',8,'p',3,15,[['amatista',1,2]]],mithril:['Veta de mithril',12,'p',4,30,[['mithril',1,1]]]});
// cada piso: base (zona), fl (piso), lvl (nivel para bajar), en (monstruos), enN (cuántos a la vez), sc (fuerza), rsp (segundos para que salga otro)
Object.assign(GZ,{
 bosque2:{base:'bosque',fl:2,lvl:12,n:'🌲 Bosque · Piso 2: Bosque profundo',sub:'Bosque profundo',warn:'arañas y babosas',floor:['#2f5f2c','#35652f'],wall:'#1a3016',light:'220,255,170',dark:.35,tint:'rgba(10,30,10,.28)',
  en:['arana','baba','arana'],enN:4,sc:1.2,rsp:28,
  nodes:[['roble',100,190],['ambar',270,160],['arbusto',440,200],['ambar',150,400],['roble',420,410],['ambar',300,330],['arbusto',90,630],['ambar',460,560],['roble',290,640],['arbusto',440,740],['ambar',170,760]]},
 bosque3:{base:'bosque',fl:3,lvl:26,n:'🌲 Bosque · Piso 3: Bosque ancestral',sub:'Bosque ancestral',warn:'lobos sombra y arañas de bruma',floor:['#1f3a3a','#24413f'],wall:'#0f1f1f',light:'150,255,220',dark:.55,tint:'rgba(10,20,40,.35)',
  en:['lobo_s','arana_b','lobo_s'],enN:5,sc:2.4,rsp:20,
  nodes:[['ancestral',110,190],['ambar',280,150],['ancestral',440,220],['ambar',130,410],['ancestral',300,360],['roble',450,450],['ancestral',120,640],['ambar',320,620],['ancestral',450,740],['arbusto',230,780]]},
 mina2:{base:'mina',fl:2,lvl:14,n:'⛏️ Mina · Piso 2: Galerías hondas',sub:'Galerías hondas',warn:'esqueletos y murciélagos',floor:['#4a3a30','#503f34'],wall:'#1e1611',light:'255,180,110',dark:.45,tint:'rgba(20,10,0,.25)',
  en:['esqueleto','murcielago','murcielago'],enN:4,sc:1.3,rsp:28,
  nodes:[['plata',100,180],['hierro',260,160],['plata',440,190],['oro',180,320],['carbon',400,330],['plata',100,480],['hierro',300,470],['oro',460,500],['plata',200,640],['hierro',420,660],['carbon',120,760],['plata',330,770]]},
 mina3:{base:'mina',fl:3,lvl:28,n:'⛏️ Mina · Piso 3: Corazón de magma',sub:'Corazón de magma',warn:'elementales de lava y escuderos',floor:['#4a2418','#55291b'],wall:'#1a0a06',light:'255,120,60',dark:.5,tint:'rgba(90,20,0,.22)',
  en:['lava','escudo','lava'],enN:5,sc:2.6,rsp:20,
  nodes:[['obsidiana',110,190],['oro',270,160],['obsidiana',440,210],['carbon',160,330],['plata',400,330],['obsidiana',110,500],['oro',300,470],['obsidiana',460,540],['carbon',200,660],['obsidiana',420,690],['plata',130,770]]},
 cueva2:{base:'cueva',fl:2,lvl:18,n:'🦇 Cueva · Piso 2: Grutas de cristal',sub:'Grutas de cristal',warn:'fantasmas y arañas',floor:['#2a2240','#30274a'],wall:'#100a1e',light:'200,150,255',dark:.9,tint:'rgba(60,20,90,.2)',
  en:['fantasma','arana','fantasma'],enN:4,sc:1.5,rsp:25,
  nodes:[['amatista',110,190],['cuarzo',270,240],['amatista',440,170],['hongo',140,420],['amatista',300,360],['cuarzo',450,460],['diamante',380,620],['amatista',150,640],['cuarzo',300,760],['hongo',470,760]]},
 cueva3:{base:'cueva',fl:3,lvl:34,n:'🦇 Cueva · Piso 3: Abismo helado',sub:'Abismo helado',warn:'yetis y espíritus helados',floor:['#24364a','#2a3d52'],wall:'#0c1420',light:'170,230,255',dark:.92,tint:'rgba(120,200,255,.08)',
  en:['yeti','espiritu','yeti'],enN:5,sc:2.8,rsp:20,
  nodes:[['mithril',110,190],['amatista',280,240],['diamante',440,170],['mithril',140,420],['cuarzo',300,360],['amatista',450,460],['mithril',380,620],['diamante',150,640],['amatista',300,760],['mithril',470,760]]}});
// sale un monstruo del piso (algunos pueden ser élite)
function gSpawn(Z,x,y){try{const k=Z.en[Math.floor(Math.random()*Z.en.length)];if(!EN[k])return;addEnemy(k,x,y,Z.sc+rp().lvl*.02,1)}catch(e){}}

// ---------- armas y armaduras con los materiales de los pisos ----------
Object.assign(WEAP,{c_arcoambar:['Arco de ámbar',3000,0,.5,540,'#f0a83a','r','flecha','fuego','burn'],c_espadaplata:['Espada de plata',4500,0,.4,95,'#e6eef6','m','wide','',''],
 c_varitamatista:['Varita de amatista',6000,0,.5,520,'#c47bff','r','magia','galaxia','zap'],c_hachancestral:['Hacha ancestral',9000,0,.6,92,'#5fd0c0','m','kb','viento',''],
 c_lanzamithril:['Lanza de mithril',13000,0,.45,122,'#9fffe0','m','kb','hielo','frz']});
{const SPM={wide:1.3,kb:1.05,virote:1.6},FX={burn:1.1,frz:1.1,zap:1.1},TT={c_arcoambar:100,c_espadaplata:108,c_varitamatista:118,c_hachancestral:130,c_lanzamithril:145};
 for(const k in TT){const w=WEAP[k],m=(SPM[w[7]]||1)*(FX[w[9]]||1)*(w[6]==='r'?.85:1);w[2]=Math.max(4,Math.round(TT[k]/m*w[3]))}}
Object.assign(CRAFT_W,{c_arcoambar:{ambar:10,roble:10,resina:6},c_espadaplata:{plata:12,hierro:10,carbon:8},c_varitamatista:{amatista:10,cuarzo:6,ambar:4},
 c_hachancestral:{madera_a:12,ambar:6,plata:6},c_lanzamithril:{mithril:8,obsidiana:6,amatista:6}});
Object.assign(WALIAS,{c_arcoambar:'arco',c_espadaplata:'espada',c_varitamatista:'varita',c_hachancestral:'hacha',c_lanzamithril:'lanza'});
Object.assign(ARMR,{c_plata:['Armadura de plata',4000,17,'#e6eef6'],c_mithril:['Armadura de mithril',12000,27,'#9fffe0']});
Object.assign(CRAFT_A,{c_plata:{plata:14,hierro:10,carbon:8},c_mithril:{mithril:12,obsidiana:6,amatista:6}});
// revisión interna (solo lectura) de monstruos, jefes, mazmorras y bichos
window.__ocAudit=()=>{const R={};
 R.sinDibujo=Object.keys(EN).filter(k=>!MONX[k]&&!['murcielago','lic','golem','caballero','mago','chaman','bomba','arana','rival'].includes(k)).map(k=>k+'('+EN[k].r+')');
 R.jefesChicos=Object.keys(EN).filter(k=>EN[k].boss&&EN[k].r<40).map(k=>k+' r'+EN[k].r+' '+EN[k].n);
 R.faltanEnMazmorra=[];DUNG.forEach(D=>{(D.en||[]).concat(D.boss?[D.boss]:[]).forEach(k=>{if(!EN[k])R.faltanEnMazmorra.push(D.id+':'+k)})});
 R.faltanPisos=[];Object.entries(GZ).forEach(([z,Z])=>(Z.en||[]).forEach(k=>{if(!EN[k])R.faltanPisos.push(z+':'+k)}));
 R.dropsSinLoot=[];Object.entries(EN).forEach(([k,E])=>(E.drop||[]).forEach(d=>{if(!LOOT[d[0]]&&!['gema','llave'].includes(d[0]))R.dropsSinLoot.push(k+':'+d[0])}));
 R.xpCero=Object.keys(EN).filter(k=>k!=='rival'&&!(EN[k].xp>0));
 R.hpRaro=Object.keys(EN).filter(k=>!(EN[k].hp>0)||!(EN[k].dmg>=0));
 R.bichosForma=BSPEC.filter(b=>!['bola','blob','alado','cuernos','pinchos','gusano'].includes(b[5])&&!(typeof BX!=='undefined'&&BX[b[5]])).map(b=>b[0]+':'+b[5]);
 R.armasSinAlias=Object.keys(CRAFT_W).filter(k=>!WALIAS[k]);R.armasSinDato=Object.keys(CRAFT_W).filter(k=>!WEAP[k]);R.armadurasSinDato=Object.keys(CRAFT_A).filter(k=>!ARMR[k]);
 R.matsSinLoot=[...Object.values(CRAFT_W),...Object.values(CRAFT_A)].flatMap(o=>Object.keys(o)).filter(k=>!LOOT[k]);
 R.jefes=Object.keys(EN).filter(k=>EN[k].boss).map(k=>k+':'+EN[k].n+' r'+EN[k].r+' hp'+EN[k].hp+' xp'+EN[k].xp+(MONX[k]?'':' (sin dibujo)'));
 return R};
// guardianes de los mundos: nunca más chicos que un jefe (el Capitán copiaba el tamaño del Caballero normal)
WORLDS.forEach(w=>{const gk=w.g[0];[[gk,52],[gk+'_p',52],[gk+'_m',44],[gk+'_mp',44]].forEach(([k,r])=>{if(EN[k]&&EN[k].r<r)EN[k].r=r})});

/* ======================= FRASES DE LOS JEFES (globito corto: al aparecer, a media vida y casi muertos) ======================= */
const BOSSL={
 reina:['¡¿Quién pisó mi alcantarilla?!','Mis hijos ya vienen…','Hosias me debe la renta…'],
 golem:['…piedra… sobre… piedra…','Yo era la primera casa de esta ciudad.','…me… desarmo…'],
 lic:['¿Cuánto por tu personaje? Te pago bien.','El estadio iba a ser MÍO.','¡Esto no se queda así! ¡Tengo abogados!'],
 hidra:['Tres cabezas piensan mejor que una.','Dos cabezas… también sirven.','…una cabeza… mala idea.'],
 magmor:['¡El volcán es mi casa y no invité a nadie!','¡Más calor, más calor!','…me estoy… enfriando…'],
 liche:['Nadie recuerda mi nombre. Por eso no muero.','El Vacío me prometió que no me olvidarían…','Recuérdame… aunque sea tú…'],
 yetirey:['¿Ya cerraste la puerta? Hace frío.','Mi pueblo sigue congelado sonriendo.','…qué calientito… se siente… perder…'],
 devorador:['Soy el general del Vacío. Tu ciudad será la última.','Cada vecino que se va… me hace más fuerte.','Él… nos va a extrañar…'],
 acechador:['Shhh. No hagas ruido.','Ya te vi… desde hace rato.','Regla número uno: nunca voltees.'],
 coloso:['¡¿Quién tiene vacuna?!','Yo solo quería un taco…','…el suero… dáselo a otro…'],
 ent_v:['¿Por qué ya nadie camina en mi bosque?','Mis hojas se volvieron grises de tanto esperar.','Gracias… por pisar mis raíces otra vez.'],
 faraon:['¿Quién eres? ¿Quién soy yo?','Si nadie me recuerda, nunca existí.','El Vecino 0… te está esperando.'],
 reina_h:['La fiesta no termina mientras nadie se vaya.','¡Quédense! ¡Todos quietos!','…ya pueden irse… a casa…'],
 capitan:['¿Has visto mi sombra? Se fue con el Vacío.','Un pirata sin sombra no puede zarpar.','Ahí está… al fin… mi sombra.'],
 vecino0:['Llegué antes que todos. Y todos se fueron.','¿Por qué ustedes sí tienen vecinos?','Nunca pensé que alguien vendría por mí.']};
const HERALDL=['El Guardián sabe que vienes.','No pasarás de esta zona.','…avísenle… al Guardián…'];
function bossLines(k){if(BOSSL[k])return BOSSL[k];const b=k.replace(/_(mp|m|p|x)$/,'');if(/_mp?$/.test(k))return HERALDL;
 if(/_x$/.test(k)&&BOSSL[b])return BOSSL[b].map(l=>l.replace(/[aeiou]/g,(c,i)=>i%7===3?'█':c));return BOSSL[b]||null}
function bossSay(g,e,t){const E=EN[e.k];if(!E||!E.boss||!DG)return;const L=bossLines(e.k);if(!L)return;const hp=(e.shp!==undefined?e.shp:e.hp)/(e.max||1);
 let st=e.sst|0;if(st===0){e.sst=1;e.say=L[0];e.sayE=t+3.2}else if(st===1&&hp<.5){e.sst=2;e.say=L[1];e.sayE=t+3}else if(st===2&&hp<.15&&hp>0){e.sst=3;e.say=L[2];e.sayE=t+3}
 if(/_x$/.test(e.k)){g.save();g.strokeStyle='rgba(179,123,255,'+(.4+.3*Math.sin(t*9))+')';g.lineWidth=3;g.beginPath();g.arc(e.x,e.y,e.r+10+Math.sin(t*5)*3,0,7);g.stroke();if(Math.sin(t*13+e.x)>.85){g.fillStyle='rgba(179,123,255,.5)';g.fillRect(e.x-e.r,e.y-e.r*.3+Math.sin(t*40)*e.r*.6,e.r*2,4)}g.restore()}
 if(!(e.sayE>t))return;const a=Math.min(1,(e.sayE-t)/.4);g.save();g.globalAlpha=a;g.font='700 13px Poppins,sans-serif';g.textAlign='center';
 const tx=e.say,w=Math.min(260,g.measureText(tx).width+18),y=e.y-e.r*1.35-30;g.fillStyle='rgba(20,12,30,.85)';g.beginPath();g.roundRect(e.x-w/2,y-16,w,24,10);g.fill();
 g.beginPath();g.moveTo(e.x-6,y+8);g.lineTo(e.x,y+15);g.lineTo(e.x+6,y+8);g.fill();g.fillStyle=/_x$/.test(e.k)?'#c79bff':'#fff';g.fillText(tx,e.x,y+1,w-12);g.restore()}

/* ======================= SECRETOS DE LA CIUDAD (easter eggs) ======================= */
const EGGS=[
 [CX+8,CY+70,'⛲','Tiras una moneda a la fuente… y desde abajo alguien dice “gracias”.'],
 [1770,950,'🗺️','Un plano de un casino con una X roja. Alguien está planeando El Golpe…'],
 [1990,1700,'🐊','Letrero: “Prohibido nadar. Concurso de la piscina del millón: CANCELADO”. — Don Fortuano'],
 [1360,1470,'📻','Una radio de vigilante: “Regla #4: si alguien te saluda a las 3:07, no contestes.”'],
 [40,40,'🧱','El borde del mundo. En la pared alguien escribió: “V0 estuvo aquí”.'],
 [90,300,'🐀','Un huequito con bigotes… la Rata Reina tuvo hijos.'],
 [1830,290,'🧪','Un frasco: “Bicho #000 — NO ABRIR”. Está vacío. Y la tapa, abierta.'],
 [600,1420,'📜','Hasta abajo del ranking, a lápiz: “Vecino 0 — 1 punto”.'],
 [990,1780,'⚽','Un balón firmado: “Para el primer gol de la ciudad”. Firma: @o_nlycrash.'],
 [950,1330,'🥐','Un pan con forma de calavera. El panadero jura que así salió del horno.'],
 [870,760,'📄','Un contrato roto: “El Licenciado compra el estadio”. Alguien lo partió en dos.'],
 [300,1230,'🌽','Un espantapájaros con gorra… ¿no era Beto el de la gorra?'],
 [1960,1960,'🍾','Una botella en la orilla: “Si lees esto, ya me olvidaron. — V0”.'],
 [580,300,'🗂️','Expediente de la comisaría: “Robo al casino: sin resolver”. Encima dice: “todavía”.'],
 [CX-300,CY-40,'🎤','Alguien dejó un micrófono. Si lo acercas al oído se oye: “¿Ya me siguieron en TikTok?”'],
 [1500,980,'🕳️','Una piedra tapa un pozo viejo. Está tibia… mejor no la muevas.']];
let EGGP=null;const eggKey=()=>'oc_eggs_'+(uid||'x');
const eggFound=()=>{try{return JSON.parse(localStorage.getItem(eggKey())||'[]')}catch(e){return[]}};
function eggPos(){if(EGGP)return EGGP;EGGP=EGGS.map(([x,y])=>{for(let r=0;r<260;r+=12)for(let a=0;a<6.28;a+=.7){const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;try{if(!hit(px-10,py-10,20,20,6))return[px,py]}catch(e){return[x,y]}}return[x,y]});return EGGP}
function eggEnts(c,ents){if(mode!=='city'||!registered)return;const P0=eggPos(),F=eggFound();P0.forEach(([x,y],i)=>{if(F.includes(i)||!vis(x,y,40))return;
 ents.push([y,()=>{const a=.35+.35*Math.sin(T*3+i);c.save();c.globalAlpha=a;c.fillStyle='#fff6c8';c.font='700 14px sans-serif';c.textAlign='center';c.fillText('✦',x,y-6+Math.sin(T*2+i)*3);c.restore()}])})}
setInterval(()=>{try{if(mode!=='city'||!registered||DG||VNON||M.classList.contains('on'))return;const P0=eggPos(),F=eggFound();P0.forEach(([x,y],i)=>{if(F.includes(i)||Math.hypot(P.x-x,P.y-y)>46)return;F.push(i);
  try{localStorage.setItem(eggKey(),JSON.stringify(F))}catch(e){}const c=earn(30);snd(880,.08);setTimeout(()=>snd(1320,.12),120);
  open('<span class="tag">🔍 SECRETO '+F.length+'/'+EGGS.length+'</span><div style="font-size:48px;text-align:center">'+EGGS[i][2]+'</div><p style="text-align:center;font-size:15px">'+esc(EGGS[i][3])+'</p><p class="soft" style="text-align:center">+'+c+' monedas'+(F.length>=EGGS.length?' · 🏆 ¡Encontraste todos los secretos!':'')+'</p><button class="btn" id="egg-ok" style="width:100%">Seguir buscando</button>');$('#egg-ok').onclick=close;hud();scheduleSave();achCheck()})}catch(e){}},400);
ACH.push(['eggs','Cazasecretos','Encuentra todos los secretos escondidos en la ciudad',s=>eggFound().length>=EGGS.length,'Cazasecretos 🔍']);
window.__ocEggs=()=>eggPos();

/* ======================= GUARDIANES CON DISEÑO Y PODERES PROPIOS ======================= */
const GUARD_DRAW={
 // Ent Corrompido: árbol que camina, ramas secas, raíces por piernas y un corazón morado
 ent_v(g,c,d,t){const w=Math.sin(t*3)*2;g.strokeStyle='#3a2a1e';g.lineWidth=5;g.lineCap='round';
  [[-10,1],[0,-1],[10,1]].forEach(([x,s],i)=>{g.beginPath();g.moveTo(x,12);g.quadraticCurveTo(x+s*8+Math.sin(t*4+i)*3,20,x+s*14,26);g.stroke()});
  g.fillStyle='#4a3626';g.beginPath();g.moveTo(-16,14);g.lineTo(-13,-24);g.lineTo(13,-24);g.lineTo(16,14);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.beginPath();g.moveTo(-6,10);g.lineTo(-4,-18);g.moveTo(7,12);g.lineTo(5,-14);g.stroke();
  g.strokeStyle='#4a3626';g.lineWidth=4;[[-1,1],[1,-1]].forEach(([s])=>{g.beginPath();g.moveTo(s*12,-14);g.quadraticCurveTo(s*30,-20+w*s,s*34,-38);g.moveTo(s*26,-24);g.lineTo(s*38,-22+w);g.stroke()});
  g.fillStyle=c;[[-20,-40,13],[0,-46,16],[20,-40,13],[-10,-54,10],[12,-54,10]].forEach(([x,y,r])=>ell(g,x,y+w*.5,r,r*.85));
  g.fillStyle='rgba(150,150,160,.35)';ell(g,-6,-50,8,5);
  g.fillStyle='#1a1020';ell(g,-6,-10,5,6);ell(g,6,-10,5,6);mEyes(g,0,-10,2.2,6,'#c79bff',1);
  g.fillStyle='#1a1020';g.beginPath();g.ellipse(0,2,7,3+Math.abs(w),0,0,7);g.fill();
  g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(180,90,255,'+(.35+.25*Math.sin(t*5))+')';ell(g,0,-2,4,4);g.restore()},
 // Faraón del Vacío: tocado de rayas, máscara dorada, vendas y báculo con el ojo del Vacío
 faraon(g,c,d,t){const f=Math.sin(t*2)*3;g.translate(0,f*.5);
  g.fillStyle='#d8c8a0';g.beginPath();g.moveTo(-15,20);g.lineTo(-11,-10);g.lineTo(11,-10);g.lineTo(15,20);g.closePath();g.fill();
  g.strokeStyle='rgba(120,100,70,.5)';g.lineWidth=1.5;for(let y=-6;y<20;y+=5){g.beginPath();g.moveTo(-13,y);g.lineTo(13,y+2);g.stroke()}
  g.fillStyle='#ffc94d';g.fillRect(-12,-10,24,5);
  for(const s of[-1,1]){g.fillStyle='#2a5aa8';g.beginPath();g.moveTo(s*9,-34);g.lineTo(s*20,-18);g.lineTo(s*15,-4);g.lineTo(s*8,-12);g.fill();g.fillStyle='#ffc94d';for(let i=0;i<3;i++){g.beginPath();g.moveTo(s*(10+i*3),-30+i*8);g.lineTo(s*(13+i*3),-28+i*8);g.lineTo(s*(12+i*3),-25+i*8);g.fill()}}
  g.fillStyle='#ffc94d';ell(g,0,-22,10,13);g.fillStyle='#2a5aa8';g.fillRect(-10,-34,20,4);
  g.fillStyle='#1c1328';ell(g,-4,-23,3,2);ell(g,4,-23,3,2);mEyes(g,0,-23,1.3,4,'#7fe7ff',1);g.fillStyle='#2a5aa8';g.fillRect(-1.5,-14,3,7);
  g.strokeStyle='#8a6a3a';g.lineWidth=3;g.beginPath();g.moveTo(20,20);g.lineTo(22,-30);g.stroke();
  g.fillStyle='#ffc94d';ell(g,22,-34,7,7);g.fillStyle='#1c1328';ell(g,22,-34,4,3);mEyes(g,22,-34,1.6,0,'#b37bff',1)},
 // Reina de la Ventisca: corona de carámbanos, vestido de hielo y copos girando
 reina_h(g,c,d,t){g.fillStyle='#bfe6ff';g.beginPath();g.moveTo(-20,22);g.quadraticCurveTo(-14,-4,-8,-12);g.lineTo(8,-12);g.quadraticCurveTo(14,-4,20,22);g.closePath();g.fill();
  g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(-4,-10);g.lineTo(0,20);g.lineTo(4,-10);g.fill();
  g.fillStyle='#e8f6ff';ell(g,0,-22,9,10);g.fillStyle='#9fd8ff';g.beginPath();g.moveTo(-10,-20);g.quadraticCurveTo(-16,0,-12,8);g.lineTo(-8,-14);g.fill();g.beginPath();g.moveTo(10,-20);g.quadraticCurveTo(16,0,12,8);g.lineTo(8,-14);g.fill();
  mEyes(g,0,-22,1.8,3.8,'#2a8ad6',1);g.fillStyle='#7fb0d0';g.fillRect(-3,-16,6,1.6);
  g.fillStyle='#ffffff';[-8,-4,0,4,8].forEach((x,i)=>{g.beginPath();g.moveTo(x-2.5,-30);g.lineTo(x,-40-(i===2?7:i%2?2:4));g.lineTo(x+2.5,-30);g.fill()});
  for(let i=0;i<6;i++){const a=t*1.5+i*1.05,x=Math.cos(a)*30,y=-6+Math.sin(a)*12;g.strokeStyle='rgba(230,248,255,.85)';g.lineWidth=1.5;g.beginPath();for(let j=0;j<3;j++){const b=j*Math.PI/3;g.moveTo(x-Math.cos(b)*3,y-Math.sin(b)*3);g.lineTo(x+Math.cos(b)*3,y+Math.sin(b)*3)}g.stroke()}},
 // Capitán Sin Sombra: sombrero de tres picos, abrigo largo, garfio… y sin sombra
 capitan(g,c,d,t){const w=Math.sin(t*6)*2;g.fillStyle='#1c1328';g.fillRect(-9,10,7,12+w);g.fillRect(2,10,7,12-w);
  g.fillStyle='#7a1f2a';g.beginPath();g.moveTo(-16,18);g.lineTo(-13,-12);g.lineTo(13,-12);g.lineTo(16,18);g.lineTo(5,14);g.lineTo(0,-2);g.lineTo(-5,14);g.closePath();g.fill();
  g.fillStyle='#ffc94d';[-6,0,6].forEach(y=>{ell(g,-6,y-4,1.6,1.6);ell(g,6,y-4,1.6,1.6)});g.fillStyle='#3a2416';g.fillRect(-14,-1,28,4);g.fillStyle='#ffc94d';g.fillRect(-2,-1.5,4,5);
  g.fillStyle='#c9a080';ell(g,0,-22,10,10);g.fillStyle='#2a1a14';g.beginPath();g.moveTo(-8,-18);g.quadraticCurveTo(0,-6,8,-18);g.quadraticCurveTo(0,-12,-8,-18);g.fill();
  g.fillStyle='#1c1328';g.beginPath();g.moveTo(-10,-27);g.lineTo(10,-23);g.lineTo(10,-21);g.lineTo(-10,-25);g.fill();ell(g,4,-23,3.5,3);mEyes(g,-4,-23,1.6,0,'#7fe7ff',1);
  g.fillStyle='#1c1328';g.beginPath();g.moveTo(-20,-30);g.quadraticCurveTo(0,-40,20,-30);g.lineTo(12,-44);g.quadraticCurveTo(0,-36,-12,-44);g.closePath();g.fill();g.fillStyle='#ffc94d';g.fillRect(-12,-32,24,2);
  g.fillStyle='#fff';ell(g,0,-37,3,3);g.fillStyle='#1c1328';ell(g,-1,-37.5,.9,.9);ell(g,1,-37.5,.9,.9);
  g.strokeStyle='#c0c8d0';g.lineWidth=2.5;g.beginPath();g.arc(20,2,5,-.5,3);g.stroke();g.fillStyle='#7a1f2a';ell(g,17,-6,4,6)},
 // El Vecino 0: un niño gigante hecho de Vacío, con capucha, ojos vacíos y su casa gris en pedazos girando
 vecino0(g,c,d,t){for(let i=0;i<5;i++){const a=t*.8+i*1.26,x=Math.cos(a)*36,y=-14+Math.sin(a)*16,s=4+(i%2)*2;g.fillStyle='rgba(150,150,160,.85)';g.fillRect(x-s,y-s*.6,s*2,s*1.4);g.fillStyle='rgba(110,110,120,.9)';g.beginPath();g.moveTo(x-s-1,y-s*.6);g.lineTo(x,y-s*1.6);g.lineTo(x+s+1,y-s*.6);g.fill()}
  g.fillStyle='rgba(120,40,200,.25)';ell(g,0,-4,30,32);
  g.fillStyle='#3a3344';g.beginPath();g.moveTo(-17,22);g.quadraticCurveTo(-20,-6,-12,-12);g.lineTo(12,-12);g.quadraticCurveTo(20,-6,17,22);g.closePath();g.fill();
  g.fillStyle='#2a2333';ell(g,0,-24,15,15);g.fillStyle='#14101c';ell(g,0,-22,10,10);
  g.fillStyle='#fff';ell(g,-4,-23,2.6,3.2+Math.sin(t*2)*.4);ell(g,4,-23,2.6,3.2+Math.sin(t*2)*.4);
  g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.2;g.beginPath();g.moveTo(-4,-19);g.lineTo(-4,-14-Math.abs(Math.sin(t))*3);g.stroke();
  g.fillStyle='#ffffff';g.font='700 7px Poppins,sans-serif';g.textAlign='center';g.fillText('V0',0,4);
  for(let i=0;i<4;i++){const y=10+((t*14+i*7)%14);g.fillStyle='rgba(60,40,90,'+(1-(y-10)/14)+')';ell(g,-10+i*7,y+10,3,3)}}};
// poderes propios (además del ataque en círculo que tienen todos los jefes)
const GUARD_POW={ent_v:{summon:'hongo_v',web:1,meteor:1},faraon:{tele:1,summon:'momia',trail:1},reina_h:{ice:1,summon:'lobo_h',meteor:1},capitan:{ranged:1,meteor:1,summon:'pirata_z'},vecino0:{tele:1,meteor:1,summon:'eco'}};
WORLDS.forEach(w=>{const gk=w.g[0];if(!GUARD_DRAW[gk])return;[gk,gk+'_p',gk+'_m',gk+'_mp'].forEach(k=>{if(!EN[k])return;MONX[k]=GUARD_DRAW[gk];Object.assign(EN[k],GUARD_POW[gk]||{});
 if(/_mp?$/.test(k)&&EN[k].summon)delete EN[k].summon})});// los heraldos no invocan
window.__ocGuardPreview=()=>{const cv=document.createElement('canvas');cv.width=1000;cv.height=300;const g=cv.getContext('2d');g.fillStyle='#2a2238';g.fillRect(0,0,1000,300);
 ['ent_v','faraon','reina_h','capitan','vecino0'].forEach((k,i)=>{const E=EN[k];g.save();g.translate(100+i*200,200);g.scale(2.4,2.4);MONX[k](g,E.col,shade(E.col,.6),performance.now()/1000);g.restore()});return cv.toDataURL()};

// el chat privado se ve morado/azul y el global queda como siempre, para no confundirlos
function chatTheme(pv){const b=$('#ch-b'),t=$('#ch-t');if(b){b.style.background=pv?'rgba(122,92,255,.10)':'';b.style.border=pv?'1px solid rgba(122,92,255,.45)':'';b.style.borderRadius='14px';b.style.padding=pv?'8px':'0'}
 if(t)t.querySelectorAll('[data-t]').forEach(x=>{const on=x.classList.contains('sel');x.style.background=on?(x.dataset.t==='p'?'#7a5cff':''):'';x.style.color=on&&x.dataset.t==='p'?'#fff':''});
 setTimeout(()=>{const s2=$('#ch-s');if(s2)s2.style.background=pv?'#7a5cff':''},0)}

/* ======================= DIÁLOGOS ESTILO NOVELA VISUAL ======================= */
var CFX=null,VNON=false;
// boca, cejas y gestos del retrato (solo en diálogos)
function cfxFace(c,ex,hy,fem,hc){const m=CFX.m||0,md=CFX.md;if(CFX.tear){const q=((CFX.k||0)*1.6)%1;c.fillStyle='rgba(120,200,255,'+(1-q)+')';c.beginPath();c.ellipse(-5+ex,hy+3+q*7,1,1.6,0,0,7);c.ellipse(5+ex,hy+3+((q+.5)%1)*7,1,1.6,0,0,7);c.fill()}
 c.strokeStyle=fem?'#231a2a':hc;c.lineWidth=1.5;c.beginPath();
 if(md==='enojo'){c.moveTo(-7+ex,hy-4.5);c.lineTo(-2.5+ex,hy-2.6);c.moveTo(2.5+ex,hy-2.6);c.lineTo(7+ex,hy-4.5)}
 else if(md==='triste'){c.moveTo(-7+ex,hy-2.6);c.lineTo(-2.5+ex,hy-4.4);c.moveTo(2.5+ex,hy-4.4);c.lineTo(7+ex,hy-2.6)}
 else if(md==='sorpresa'){c.moveTo(-7+ex,hy-5.5);c.quadraticCurveTo(-4.5+ex,hy-7,-2.5+ex,hy-5.5);c.moveTo(2.5+ex,hy-5.5);c.quadraticCurveTo(4.5+ex,hy-7,7+ex,hy-5.5)}
 c.stroke();
 c.fillStyle='#5a1f2a';if(m>.08){c.beginPath();c.ellipse(ex,hy+6.6,md==='sorpresa'?2.2:2.8,.6+m*2.4,0,0,7);c.fill();c.fillStyle='#ff8fa8';c.beginPath();c.ellipse(ex,hy+7.4+m*1.2,1.6,.5+m*.6,0,0,7);c.fill()}
 else{c.strokeStyle='#5a1f2a';c.lineWidth=1.1;c.beginPath();if(md==='triste'){c.moveTo(ex-2.6,hy+7.4);c.quadraticCurveTo(ex,hy+5.8,ex+2.6,hy+7.4)}else if(md==='sorpresa'){c.arc(ex,hy+6.8,1.2,0,7)}else{c.moveTo(ex-2.8,hy+6);c.quadraticCurveTo(ex,hy+(md==='feliz'?8.6:7.2),ex+2.8,hy+6)}c.stroke()}}
const vnMood=t=>/jaj|jej|😂|🤣|gracias|qué bueno|perfecto|bien hecho|lo lograste|¡sí/i.test(t)?'feliz':/\?!|!\?|¡¿|¿¡|😱|qué\?|cómo\?|no puede ser/i.test(t)?'sorpresa':/…|perd[oó]n|solo|triste|olvid|extra[ñn]/i.test(t)?'triste':/¡[^!]{0,40}!|grr|ya basta|maldit|odio/i.test(t)?'enojo':'';
// o = {name, L, lines, after, tag, choices:[{t,fn,alt}], foot}
function vnTalk(o){if(!o.lines||!o.lines.length){if(o.after)o.after();return}try{close()}catch(e){}vnEnd(true);VNON=true;
 const app=$('#app')||document.body,ov=document.createElement('div');ov.id='vn-ov';
 ov.style.cssText='position:absolute;inset:0;z-index:30;display:flex;flex-direction:column;justify-content:flex-end;background:linear-gradient(180deg,rgba(10,5,18,0) 35%,rgba(10,5,18,.65) 100%);touch-action:manipulation;user-select:none';
 ov.innerHTML='<div style="position:relative;width:100%;max-width:720px;margin:0 auto;padding:0 10px 12px;box-sizing:border-box">'
  +'<canvas id="vn-cv" width="440" height="500" style="position:absolute;left:4px;bottom:112px;width:220px;height:250px;transform:translateX(-40px);opacity:0;transition:transform .28s ease-out,opacity .28s"></canvas>'
  +'<div style="position:relative;background:rgba(24,16,36,.94);border:2px solid rgba(255,201,77,.55);border-radius:18px;padding:14px 14px 12px;min-height:96px;box-shadow:0 8px 30px rgba(0,0,0,.5)">'
  +'<div style="position:absolute;top:-15px;left:16px;background:var(--gold,#ffc94d);color:#1c1328;font:800 13px Poppins,sans-serif;padding:3px 12px;border-radius:10px" id="vn-nm"></div>'
  +'<button id="vn-sk" style="position:absolute;top:-14px;right:12px;border:0;border-radius:10px;padding:3px 10px;font:700 11px Poppins;background:#3a2b55;color:#fff;cursor:pointer">Saltar ⏭</button>'
  +'<div id="vn-tag" class="soft" style="font-size:11px;margin:2px 0 4px"></div><div id="vn-tx" style="font:600 16px/1.35 Poppins,sans-serif;color:#fff;min-height:44px"></div>'
  +'<div id="vn-ch" style="display:none;gap:6px;margin-top:10px;flex-wrap:wrap"></div><div id="vn-ft" class="soft" style="font-size:12px;text-align:center;margin-top:6px"></div>'
  +'<div id="vn-nx" style="position:absolute;right:16px;bottom:8px;font-size:13px;color:var(--gold,#ffc94d)">▸</div></div></div>';
 app.append(ov);const cv=ov.querySelector('#vn-cv'),g=cv.getContext('2d'),tx=ov.querySelector('#vn-tx');ov.querySelector('#vn-nm').textContent=o.name||'';ov.querySelector('#vn-tag').textContent=o.tag||'';
 requestAnimationFrame(()=>{cv.style.transform='translateX(0)';cv.style.opacity='1'});
 const S0={i:0,ch:0,done:false,t0:performance.now(),blink:0,end:false};
 const show=()=>{S0.ch=0;S0.done=false;S0.md=vnMood(o.lines[S0.i]);tx.textContent='';ov.querySelector('#vn-ch').style.display='none';ov.querySelector('#vn-ft').textContent='';ov.querySelector('#vn-nx').style.display='none'};
 const finishLine=()=>{const L=o.lines[S0.i];S0.ch=L.length;tx.textContent=L;S0.done=true;const last=S0.i>=o.lines.length-1;
  if(last&&o.choices&&o.choices.length){const box=ov.querySelector('#vn-ch');box.style.display='flex';box.innerHTML=o.choices.map((c,k)=>'<button class="btn'+(c.alt?' alt':'')+'" data-k="'+k+'" style="flex:1;min-width:120px">'+esc(c.t)+'</button>').join('');
   box.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;e.stopPropagation();const c=o.choices[+b.dataset.k];vnEnd();if(c.fn)c.fn()}}
  else ov.querySelector('#vn-nx').style.display='block';if(last&&o.foot)ov.querySelector('#vn-ft').textContent=o.foot};
 const next=()=>{if(!S0.done){finishLine();return}if(S0.i>=o.lines.length-1){if(o.choices&&o.choices.length)return;vnEnd();if(o.after)o.after();return}S0.i++;show();snd(700,.03,'triangle',.02)};
 ov.addEventListener('pointerdown',e=>{if(e.target.closest('#vn-ch button')||e.target.id==='vn-sk')return;e.preventDefault();next()});
 ov.querySelector('#vn-sk').onclick=e=>{e.stopPropagation();S0.i=o.lines.length-1;show();finishLine()};
 const key=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();next()}};addEventListener('keydown',key);
 let last=performance.now();const loop=now=>{if(!document.getElementById('vn-ov')||ov.dataset.dead){removeEventListener('keydown',key);return}const dt=Math.min(.05,(now-last)/1000);last=now;const tt=(now-S0.t0)/1000;
  if(!S0.done){const L=o.lines[S0.i],prev=Math.floor(S0.ch);S0.ch+=dt*40;const n=Math.floor(S0.ch);if(n>prev){tx.textContent=L.slice(0,n);if(n%2===0&&/\S/.test(L[n-1]||''))snd(420+Math.random()*160,.025,'square',.012)}if(n>=L.length)finishLine()}
  S0.blink-=dt;if(S0.blink<-2.6-Math.random()*2)S0.blink=.12;
  const talking=!S0.done;CFX={bl:S0.blink>0,m:talking?Math.abs(Math.sin(tt*17))*(.5+.5*Math.abs(Math.sin(tt*5))):0,md:S0.md};
  g.clearRect(0,0,cv.width,cv.height);const bob=Math.sin(tt*2)*3,lean=S0.md==='sorpresa'&&talking?Math.sin(tt*30)*1.2:0;
  try{drawChar(g,cv.width/2+lean,cv.height-16+bob*.3,6.6,o.L||{},tt,0,1,'',0)}catch(e){}CFX=null;requestAnimationFrame(loop)};
 show();requestAnimationFrame(loop)}
function vnEnd(silent){const ov=document.getElementById('vn-ov');if(ov){ov.dataset.dead=1;ov.remove()}VNON=false;CFX=null}

/* ======================= EFECTOS: SUBIR DE NIVEL Y REMOLINO ======================= */
(()=>{const st=document.createElement('style');st.textContent=
 '@keyframes ocLvBeam{0%{transform:scaleX(.1);opacity:0}15%{transform:scaleX(1);opacity:1}80%{opacity:.9}100%{transform:scaleX(1.4);opacity:0}}'
 +'@keyframes ocLvTxt{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}18%{transform:translate(-50%,-50%) scale(1.25);opacity:1}30%{transform:translate(-50%,-50%) scale(1)}85%{opacity:1}100%{transform:translate(-50%,-70%) scale(1);opacity:0}}'
 +'@keyframes ocLvP{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}'
 +'@keyframes ocSwirl{0%{transform:translate(-50%,-50%) rotate(0) scale(.05);opacity:0}35%{opacity:1}55%{transform:translate(-50%,-50%) rotate(540deg) scale(3.2);opacity:1}100%{transform:translate(-50%,-50%) rotate(900deg) scale(3.6);opacity:0}}';
 document.head.append(st)})();
function lvlFx(lv){const app=document.body,w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:9000;pointer-events:none;overflow:hidden';
 w.innerHTML='<div style="position:absolute;left:50%;top:0;bottom:0;width:140px;margin-left:-70px;background:linear-gradient(90deg,rgba(255,201,77,0),rgba(255,240,180,.85),rgba(255,201,77,0));animation:ocLvBeam 1.9s ease-out forwards"></div>'
  +'<div style="position:absolute;left:50%;top:42%;text-align:center;animation:ocLvTxt 2.2s ease-out forwards;white-space:nowrap"><div style="font:900 15px Poppins,sans-serif;color:#fff;letter-spacing:3px;text-shadow:0 2px 8px #000">⬆️ SUBISTE DE NIVEL</div><div style="font:900 64px/1 Poppins,sans-serif;color:#ffc94d;text-shadow:0 0 24px rgba(255,201,77,.9),0 4px 0 #7a4a00">'+lv+'</div><div style="font:700 13px Poppins,sans-serif;color:#fff;text-shadow:0 2px 6px #000">+3 puntos de habilidad</div></div>'
  +Array.from({length:LITE()?10:26},(_,i)=>{const a=Math.random()*6.28,d=140+Math.random()*220;return '<i style="position:absolute;left:50%;top:45%;width:8px;height:8px;border-radius:50%;background:'+(['#ffc94d','#fff','#ff9f1c','#b37bff'][i%4])+';--dx:'+Math.cos(a)*d+'px;--dy:'+Math.sin(a)*d+'px;animation:ocLvP '+(0.9+Math.random()*.8)+'s ease-out '+(Math.random()*.3)+'s forwards"></i>'}).join('');
 app.append(w);[523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,.18,'triangle',.06),i*110));setTimeout(()=>w.remove(),2400)}
function swirlFx(D){const app=document.body,w=document.createElement('div');const vac=D&&(D.world||D.pes||/^x_/.test(D.id||''));const col=vac?'#b37bff':D&&D.gather?'#5fe0b5':'#ff5d5d';
 w.style.cssText='position:fixed;inset:0;z-index:9000;pointer-events:none;overflow:hidden';
 w.innerHTML='<div style="position:absolute;left:50%;top:50%;width:70vmax;height:70vmax;border-radius:50%;background:conic-gradient(from 0deg,#0b0810,'+col+',#0b0810,'+col+',#0b0810,'+col+',#0b0810);box-shadow:0 0 0 200vmax #0b0810;animation:ocSwirl .9s ease-in-out forwards"></div>';
 app.append(w);snd(vac?120:200,.5,'sawtooth',.04);setTimeout(()=>w.remove(),950)}

// efecto del ataque en batallas de bichos, según el elemento
const ELFX={fuego:['#ff7b3a','#ffd84d','🔥'],agua:['#4f9dff','#bfe6ff','💧'],planta:['#5fd06a','#c8ffb0','🍃'],rayo:['#ffe14d','#ffffff','⚡'],roca:['#a8896a','#d8c8b0','🪨'],sombra:['#8a5cff','#2a1d3b','🌑'],aire:['#e8f6ff','#9fd8ff','🌀'],cosmos:['#ff4fd8','#ffe680','✨']};
function batFx(g,h,t){const q=Math.min(1,(t-h.t)/450),C=ELFX[h.el]||['#ffffff','#ffe680','💥'],fx=h.who==='B'?[200,300]:[440,190],tx=h.who==='B'?[470,140]:[170,320];
 g.save();if(q<.55){const k=q/.55,x=fx[0]+(tx[0]-fx[0])*k,y=fx[1]+(tx[1]-fx[1])*k-Math.sin(k*Math.PI)*40;
  if(h.el==='rayo'){g.strokeStyle=C[0];g.lineWidth=6;g.beginPath();g.moveTo(fx[0],fx[1]);for(let i=1;i<=6;i++){const kk=Math.min(k,i/6);g.lineTo(fx[0]+(tx[0]-fx[0])*kk+(Math.random()-.5)*30,fx[1]+(tx[1]-fx[1])*kk+(Math.random()-.5)*30)}g.stroke()}
  else{for(let i=0;i<6;i++){const b=k-i*.05;if(b<0)continue;g.globalAlpha=1-i/6;g.fillStyle=i%2?C[1]:C[0];g.beginPath();g.arc(fx[0]+(tx[0]-fx[0])*b,fx[1]+(tx[1]-fx[1])*b-Math.sin(b*Math.PI)*40,16-i*2,0,7);g.fill()}g.globalAlpha=1;g.font='30px sans-serif';g.textAlign='center';g.fillText(C[2],x,y+10)}}
 else{const k=(q-.55)/.45;g.globalAlpha=1-k;for(let i=0;i<10;i++){const a=i/10*6.28+h.t;g.fillStyle=i%2?C[1]:C[0];g.beginPath();g.arc(tx[0]+Math.cos(a)*k*90,tx[1]+Math.sin(a)*k*60,10*(1-k)+3,0,7);g.fill()}g.strokeStyle=C[0];g.lineWidth=6*(1-k)+1;g.beginPath();g.arc(tx[0],tx[1],20+k*80,0,7);g.stroke()}
 g.restore()}

/* ======================= SET DEL VACÍO (apariencias nuevas) ======================= */
// se activan cuando estén publicadas las reglas de Firebase que permiten guardarlas
const ACCV_ON=true;
const ACCV=[['coronahojas','Corona de hojas',900,''],['capuchav','Capucha del Vacío',1500,''],['coronahielo','Corona de hielo',2000,''],['tocadofar','Tocado del faraón',2200,''],['loro','Loro en el hombro',2500,''],['halov0','Aro del Vecino 0',3500,'']];
if(ACCV_ON)ACC.push(...ACCV);
function drawAccV(c,A,hy,ex,dir,t,hc){
 if(A==='coronahojas'){for(let i=0;i<9;i++){const a=Math.PI*(1.05+i*.11),x=Math.cos(a)*11,y=hy-3+Math.sin(a)*10;c.fillStyle=i%2?'#5fbf4e':'#3f9a3a';c.beginPath();c.ellipse(x,y,3.4,1.8,a+1.6,0,7);c.fill()}c.fillStyle='#ff5d8a';c.beginPath();c.arc(-7,hy-11,1.8,0,7);c.arc(7,hy-11,1.8,0,7);c.fill()}
 if(A==='capuchav'){c.fillStyle='#2a1d3b';c.beginPath();c.moveTo(-13,hy+10);c.quadraticCurveTo(-15,hy-16,0,hy-18);c.quadraticCurveTo(15,hy-16,13,hy+10);c.lineTo(9,hy+8);c.quadraticCurveTo(10,hy-9,0,hy-11);c.quadraticCurveTo(-10,hy-9,-9,hy+8);c.closePath();c.fill();
  c.strokeStyle='rgba(179,123,255,'+(.5+.4*Math.sin(t*4))+')';c.lineWidth=1.2;c.stroke();for(let i=0;i<3;i++){const q=(t*.7+i*.33)%1;c.fillStyle='rgba(179,123,255,'+(1-q)+')';c.beginPath();c.arc(-8+i*8,hy-18-q*10,1.3,0,7);c.fill()}}
 if(A==='coronahielo'){c.fillStyle='#bfe6ff';c.fillRect(-9,hy-12,18,3);c.fillStyle='#ffffff';[-8,-4,0,4,8].forEach((x,i)=>{c.beginPath();c.moveTo(x-2.2,hy-12);c.lineTo(x,hy-20-(i===2?5:i%2?1:3));c.lineTo(x+2.2,hy-12);c.fill()});
  c.fillStyle='rgba(200,240,255,'+(.35+.3*Math.sin(t*5))+')';c.beginPath();c.arc(0,hy-22,2,0,7);c.fill()}
 if(A==='tocadofar'){for(const s of[-1,1]){c.fillStyle='#2a5aa8';c.beginPath();c.moveTo(s*7,hy-12);c.lineTo(s*14,hy+2);c.lineTo(s*11,hy+12);c.lineTo(s*8,hy+2);c.fill();c.fillStyle='#ffc94d';for(let i=0;i<3;i++)c.fillRect(s>0?8+i*1.6:-10-i*1.6,hy-6+i*5,2,2)}
  c.fillStyle='#2a5aa8';c.fillRect(-10,hy-13,20,4);c.fillStyle='#ffc94d';c.fillRect(-10,hy-11,20,1.4);c.beginPath();c.moveTo(-2,hy-13);c.lineTo(0,hy-18);c.lineTo(2,hy-13);c.fill()}
 if(A==='loro'){const sx=-dir*13,b=Math.sin(t*5)*1.2;c.fillStyle='#3fbf5a';c.beginPath();c.ellipse(sx,hy+14+b,4,5.5,0,0,7);c.fill();c.fillStyle='#ff5d5d';c.beginPath();c.arc(sx,hy+8+b,3.4,0,7);c.fill();c.fillStyle='#ffc94d';c.beginPath();c.moveTo(sx-dir*3,hy+8+b);c.lineTo(sx-dir*6,hy+9.5+b);c.lineTo(sx-dir*3,hy+10+b);c.fill();
  c.fillStyle='#1c1328';c.beginPath();c.arc(sx-dir*1.2,hy+7.3+b,.8,0,7);c.fill();c.fillStyle='#2a8ad6';c.beginPath();c.moveTo(sx,hy+18+b);c.lineTo(sx+dir*2,hy+24+b);c.lineTo(sx-dir*1,hy+19+b);c.fill()}
 if(A==='halov0'){for(let i=0;i<4;i++){const a=t*1.2+i*1.57,x=Math.cos(a)*15,y=hy-16+Math.sin(a)*4;if(Math.sin(a)<0)continue;c.fillStyle='rgba(150,150,160,.9)';c.fillRect(x-2.6,y-1.6,5.2,3.6);c.fillStyle='rgba(110,110,120,.95)';c.beginPath();c.moveTo(x-3.2,y-1.6);c.lineTo(x,y-4.4);c.lineTo(x+3.2,y-1.6);c.fill()}
  c.strokeStyle='rgba(179,123,255,.55)';c.lineWidth=1;c.beginPath();c.ellipse(0,hy-16,15,4,0,0,7);c.stroke()}}
window.__ocAccPreview=()=>{const cv=document.createElement('canvas');cv.width=900;cv.height=260;const g=cv.getContext('2d');g.fillStyle='#2a2238';g.fillRect(0,0,900,260);
 ACCV.forEach((a,i)=>{drawChar(g,80+i*150,230,2.6,{skin:i%5,shirt:i%6,hair:i%8,hcol:i%5,acc:a[0],sex:i%2,pants:i%5},1.3,0,1,'',0);g.fillStyle='#fff';g.font='700 13px Poppins';g.textAlign='center';g.fillText(a[1],80+i*150,22)});return cv.toDataURL()};
window.__ocFx={lvlFx,swirlFx};
window.__ocGo=k=>go(k);

// qué le falta al jugador para abrir un mundo del Portal del Vacío (texto corto y claro)
function wdWhy(id){const w=WN(id);if(!w)return 'Abre ese mundo';const i=WORLDS.indexOf(w),pv=WORLDS[i-1];
 if(styI('vacio')<4)return 'Abre el '+w.n+': primero avanza la historia ⭐ El Vacío hasta abrir el Portal (con Hosias y David)';
 if(pv&&!wdDone(pv.id))return 'Abre el '+w.n+': primero libera '+pv.ic+' '+pv.n+' en el Portal del Vacío (plaza)';
 if(rp().lvl<w.lvl)return 'Abre el '+w.n+': llega a nivel '+w.lvl+' (vas en '+rp().lvl+')';return 'Entra al '+w.n+' por el Portal del Vacío en la plaza'}

/* ======================= CONFIRMAR ANTES DE GASTAR MONEDAS ======================= */
// ventanita encima de todo; no cierra la ventana de la tienda que está abajo
function buyConfirm(price,msg){return new Promise(res=>{const what=String(msg||'').replace(/^[^A-Za-zÁÉÍÓÚáéíóúÑñ¿¡0-9]+/,'').replace(/^¡?(Compraste|Crafteaste|Adoptaste|Ya tienes|Listo[:,]?)\s*/i,'').replace(/[!¡]+$/,'').trim();
 const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:9500;background:rgba(10,5,18,.6);display:flex;align-items:center;justify-content:center;padding:20px';
 w.innerHTML='<div style="background:var(--card,#241a35);border:2px solid rgba(255,201,77,.6);border-radius:20px;padding:18px;max-width:340px;width:100%;text-align:center;font-family:Poppins,sans-serif;color:#fff"><div style="font-size:40px">🪙</div><div style="font:800 18px Poppins,sans-serif;margin:4px 0">¿Seguro que quieres comprarlo?</div>'
  +(what?'<div style="font-size:14px;opacity:.85;margin-bottom:4px">'+esc(what)+'</div>':'')
  +'<div style="font:900 22px Poppins,sans-serif;color:#ffc94d;margin:6px 0 12px">'+price.toLocaleString('es-MX')+' monedas</div><div style="font-size:12px;opacity:.7;margin-bottom:12px">Te quedarían '+Math.max(0,S.coins-price).toLocaleString('es-MX')+'</div>'
  +'<div style="display:flex;gap:8px"><button class="btn alt" data-r="0" style="flex:1">Cancelar</button><button class="btn" data-r="1" style="flex:1">Sí, comprar</button></div></div>';
 const done=v=>{w.remove();res(v)};w.addEventListener('pointerdown',e=>{if(e.target===w)done(false)});w.querySelectorAll('[data-r]').forEach(b=>b.onclick=e=>{e.stopPropagation();done(b.dataset.r==='1')});document.body.append(w)})}

/* ======================= PODERES DE CADA VOCACIÓN ======================= */
// 0 si no es tu vocación; de 0.1 (nivel 1) a 1 (nivel 30) si sí lo es
function jobPerk(j){try{if(S.job!==j)return 0;return .1+.9*(Math.min(30,jlvl(j))-1)/29}catch(e){return 0}}
const JPERK={bombero:['❤️','Más vida en mazmorras',f=>'+'+Math.round(25*f)+'% de vida'],policia:['⚔️','Más daño en mazmorras',f=>'+'+Math.round(15*f)+'% de daño'],
 doctor:['🧪','Tus pociones de vida curan más',f=>'curan '+Math.round(50+30*f)+'% en vez de 50%'],ladron:['🪙','Más monedas en mazmorras',f=>'+'+Math.round(40*f)+'% de monedas'],
 repartidor:['💨','Caminas más rápido en la ciudad',f=>'+'+Math.round(25*f)+'% de velocidad'],granjero:['🌱','Tu huerto da más cosecha',f=>Math.round(60*f)+'% de probabilidad de +1'],
 pescador:['🎣','Pescar es más fácil',f=>'zona verde '+Math.round(60*f)+'% más grande'],cientifico:['🕸️','Los bichos se escapan menos',f=>Math.round(50*f)+'% menos escapes']};
const jPerkTxt=j=>{const P0=JPERK[j];if(!P0)return '';const f=.1+.9*(Math.min(30,jlvl(j))-1)/29;return P0[0]+' '+P0[1]+' ('+P0[2](f)+')'};
// títulos por rango de vocación (Maestro nv 15, Leyenda nv 22)
Object.entries(JOBS).forEach(([k,j])=>{ACH.push(['jm_'+k.slice(0,6),'Maestro '+j.n.toLowerCase(),'Llega a nivel 15 de '+j.n,s=>jlvl(k)>=15,j.ic+' Maestro'],['jl_'+k.slice(0,6),'Leyenda '+j.n.toLowerCase(),'Llega a nivel 22 de '+j.n,s=>jlvl(k)>=22,j.ic+' Leyenda'])});

/* ======================= BICHOS: GOLOSINAS, XP DE COMPAÑERO Y BICHOS ESPECIALES ======================= */
Object.assign(LOOT,{golosina:['Golosina de bicho',30],golosina_x:['Súper golosina',150]});
// golosina: +1 nivel (la súper da +5); se usa la súper primero si la tienes y le faltan 5+
function bxFeed(b){const big=have('golosina_x')>0&&b.lv<=45,k=big?'golosina_x':'golosina';if(have(k)<=0){toast('🍬 No tienes golosinas: caen de monstruos y jefes, y a veces salen en la Tienda del día');return}
 const L=Object.assign({},S.loot);L[k]--;if(L[k]<=0)delete L[k];S.loot=L;const up=big?5:1;S.bichos=(S.bichos||[]).map(x=>x.id===b.id?Object.assign({},x,{lv:Math.min(50,x.lv+up)}):x);scheduleSave();snd(880,.1);setTimeout(()=>snd(1320,.12),100);
 toast((big?'🍭':'🍬')+' ¡'+bxName(b)+' subió a nivel '+Math.min(50,b.lv+up)+'!');openBicho(b.id)}
// tu bicho compañero (el que te sigue o el que llevas a mazmorras) gana XP con todo lo que haces
const budNeed=l=>Math.round(25*Math.pow(l,1.6));
function budXP(n){const ids=[S.buddy,PG().bcp].filter(Boolean);if(!ids.length)return;let msg='';
 S.bichos=(S.bichos||[]).map(b=>{if(!ids.includes(b.id)||b.lv>=50)return b;let x=Object.assign({},b),gx=(x.bx||0)+Math.round(n*.4);while(x.lv<50&&gx>=budNeed(x.lv)){gx-=budNeed(x.lv);x.lv++;msg='🐛 ¡'+bxName(x)+' subió a nivel '+x.lv+'!'}x.bx=x.lv>=50?0:gx;return x});if(msg)toast(msg)}
// bonos de los bichos especiales cuando son tu compañero (y un poquito por ser brillante)
const BBON={gatoluna:{xp:.08},tsunamin:{hp:.08},voltigre:{dmg:.08},sakurin:{xp:.05,spd:.04},fantasmin:{flee:.15},nevadito:{spd:.06},dragoro:{dmg:.12,xp:.05},onlyx:{xp:.10,coin:.10}};
const BBN={xp:'XP',hp:'vida en mazmorras',dmg:'daño',spd:'velocidad',flee:'menos escapes de bichos',coin:'monedas en mazmorras'};
const bBonTxt=k=>Object.entries(BBON[k]||{}).map(([t,v])=>'+'+Math.round(v*100)+'% '+BBN[t]).join(' · ');
function bBon(t){try{let v=0;const seen=new Set();[S.buddy,PG().bcp].forEach(id=>{if(!id||seen.has(id))return;seen.add(id);const b=(S.bichos||[]).find(x=>x.id===id);if(!b)return;v+=((BBON[b.s]||{})[t]||0);if(b.sh&&t==='xp')v+=.03});return Math.min(.3,v)}catch(e){return 0}}
// bichos especiales: solo salen en cierto lugar, clima u hora (hora del centro de México)
const BSPECIAL=[
 ['sakurin','Sakurín','planta','#ffb7d5','#7bd36a','mariposa',2,'🌸 Solo al amanecer (6 a 8 am) en los parques',(z)=>z==='parque'&&cdmx().h>=6&&cdmx().h<8,.14],
 ['fantasmin','Fantasmín','sombra','#e8e0ff','#8a6ac8','medusa',2,'🌫️ Solo de noche con niebla, en zonas oscuras',(z)=>z==='oscuro'&&LIGHT<.35&&weatherNow()[0]==='niebla',.14],
 ['nevadito','Nevadito','aire','#ffffff','#9fd8ff','buho',2,'❄️ Solo cuando está nevando',(z)=>weatherNow()[0]==='nieve',.12],
 ['gatoluna','Gato Lunar','cosmos','#2a2a55','#ffe680','zorro',3,'🌙 Solo de noche en los parques',(z)=>z==='parque'&&LIGHT<.3,.05],
 ['tsunamin','Tsunamín','agua','#1f6fff','#e0f6ff','medusa',3,'🌧️ Solo con lluvia, cerca del lago',(z)=>z==='agua'&&weatherNow()[0]==='lluvia',.06],
 ['voltigre','Voltigre','rayo','#ffe14d','#2a2a3a','zorro',3,'⛈️ Solo durante una tormenta',(z)=>weatherNow()[0]==='tormenta',.05],
 ['dragoro','Dragoro','fuego','#ffc94d','#b8752a','dragon',4,'🌟 Solo en la Hora legendaria (8 pm), en la ciudad',(z)=>z==='ciudad'&&bichoHour()&&bichoHour()[3]==='myth',.04],
 ['onlyx','Onlyx','cosmos','#ff5d5d','#1c1328','estrella',4,'❓ Nadie sabe… dicen que a las 3:07 de la madrugada, en la plaza',(z,p)=>{const c=cdmx();return c.h===3&&c.m>=7&&c.m<17&&Math.hypot(p[0]-CX,p[1]-CY)<450},.25]];
const BSPC={};BSPECIAL.forEach(b=>{const e=b.slice(0,7);BSPEC.push(e);BSP[b[0]]={id:b[0],n:b[1],el:b[2],c1:b[3],c2:b[4],sh:b[5],rar:b[6]};BSPC[b[0]]=b});
function bxSpecialTry(p,z){for(const b of BSPECIAL){let ok=false;try{ok=b[8](z,p)}catch(e){}if(!ok||Math.random()>=b[9])continue;if(WILD.some(w=>w.s===b[0]))continue;
  WILD.push({id:rid(),s:b[0],x:p[0],y:p[1],tx:p[0],ty:p[1],t:Math.random()*6,life:55+Math.random()*20,wait:Math.random()*2});
  toast((b[6]>=4?'🌟 ¡Apareció un bicho MÍTICO':b[6]===3?'💛 ¡Apareció un bicho LEGENDARIO':'💜 ¡Apareció un bicho ESPECIAL')+' cerca de ti: '+b[1]+'!');snd(1200,.1);setTimeout(()=>snd(1600,.14),120);return true}return false}
window.__ocBx=()=>({n:BSPEC.length,esp:BSPECIAL.map(b=>b[0])});

/* ======================= PASE T1: PREMIOS ÚNICOS (bicho exclusivo, título, golosinas y huevos) ======================= */
// g:objeto:cantidad · e:huevos · b:bicho[:sh] · t:título
Object.assign(PASS.p,{2:'g:golosina:3',4:'e:1',6:'g:golosina_x:1',8:'b:neoncito',10:'g:golosina:5',12:'e:1',14:'g:golosina_x:2',16:'b:neoncito:sh',18:'t:neon1'});
Object.assign(PASS.f,{5:'g:golosina:2',11:'g:golosina:2',15:'g:golosina:3'});
BSPECIAL.push(['neoncito','Neoncito','cosmos','#ff4fd8','#59a7ff','estrella',3,'🎟️ Solo en el Pase de Temporada 1 (premium)',()=>false,0]);
{const b=BSPECIAL[BSPECIAL.length-1];BSPEC.push(b.slice(0,7));BSP[b[0]]={id:b[0],n:b[1],el:b[2],c1:b[3],c2:b[4],sh:b[5],rar:b[6]};BSPC[b[0]]=b}
BBON.neoncito={xp:.06,coin:.05};
ACH.push(['neon1','Neón Temporada 1','Premio exclusivo del Pase de Temporada 1',s=>(S.pcl||[]).includes('p18'),'💎 Neón T1']);
function passInfo(v){if(typeof v==='number')return{k:'c',n:v+' monedas'};const a=String(v).split(':');
 if(a[0]==='g')return{k:'g',e:a[1]==='golosina_x'?'🍭':'🍬',n:a[2]+' '+(a[1]==='golosina_x'?'súper golosina'+(a[2]>1?'s':''):'golosina'+(a[2]>1?'s':''))};
 if(a[0]==='e')return{k:'e',e:'🥚',n:'Huevo de bicho'};if(a[0]==='t')return{k:'t',e:'🏷️',n:'Título 💎 Neón T1'};
 if(a[0]==='b')return{k:'b',id:a[1],sh:a[2]==='sh',n:(a[2]==='sh'?'✨ ':'')+((BSP[a[1]]||{}).n||a[1])+' (bicho exclusivo)'};
 return{k:'a',n:(PASSACC[v]||TRAIL[v]||[v])[0]}}
function passGrant(v){const a=String(v).split(':');
 if(a[0]==='g'){const L=Object.assign({},S.loot||{});L[a[1]]=(L[a[1]]|0)+(+a[2]||1);S.loot=L}
 else if(a[0]==='e'){try{eggGive(+a[1]||1,'del pase')}catch(e){}}
 else if(a[0]==='b'){const b={id:rid(),s:a[1],lv:a[2]==='sh'?20:10,sh:a[2]==='sh'?1:0};S.bichos=(S.bichos||[]).concat([b]);if(!(S.dex||[]).includes(a[1]))S.dex=(S.dex||[]).concat([a[1]])}
 else if(a[0]==='t'){S.tit=a[1];try{achCheck()}catch(e){}}}

// hora del mensaje en la hora del celular de cada quien: "11:42 pm", "ayer 9:10 pm" o "28 nov 3:05 pm"
function chatTime(t){try{const d=new Date(t),n=new Date(),hm=d.toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit',hour12:true}).replace(/\s?a\.?\s?m\.?/i,' am').replace(/\s?p\.?\s?m\.?/i,' pm');
 const day=x=>Math.floor((x.getTime()-x.getTimezoneOffset()*6e4)/864e5),dd=day(n)-day(d);return dd<=0?hm:dd===1?'ayer '+hm:d.toLocaleDateString('es-MX',{day:'numeric',month:'short'}).replace('.','')+' '+hm}catch(e){return ''}}

/* ======================= GUÍA: SECCIONES NUEVAS (mantener al día con cada novedad) ======================= */
function guideExtra(tab,R,lootN){let h='';
 if(tab==='inicio')h+=R('⬆️','Subir de nivel','Todo da XP: mazmorras, misiones diarias y semanales, historias, vocaciones, bichos, pesca y minijuegos. Cada nivel te da 3 puntos para repartir en Más → Mi perfil. Al subir de nivel solo subes 1 a la vez: lo que sobra se guarda un poco para el siguiente. Hasta el nivel 10 se sube rápido; después cada nivel pide más XP, así que el nivel 100 es la meta de toda la temporada.')
  +R('🛒','Comprar seguro','Antes de gastar monedas siempre te pregunta “¿Seguro que quieres comprarlo?”, para que no compres nada por error.')
  +R('📋','Mis misiones','En Más → Mis misiones ves lo que sigues, qué te falta y 📍 dónde se consigue cada cosa. Si algo está 🔒 te dice exactamente qué te falta.');
 if(tab==='materiales')h+=R('🪜','Pisos de abajo','Bosque, Mina y Cueva tienen 3 pisos. Arriba de la zona eliges el piso. Más abajo = mejores materiales y monstruos que no dejan de salir (si te tumban pierdes la mitad de lo juntado).')
  +Object.entries(GZ).filter(([k,z])=>z.base).map(([k,z])=>R('⬇️',z.n+' · nivel '+z.lvl,'Monstruos: '+[...new Set(z.en)].map(e=>EN[e]?EN[e].n:e).join(', ')+'. Materiales: '+[...new Set(z.nodes.map(n=>n[0]))].map(t=>NODE[t]?NODE[t][0]:t).join(', ')+'.')).join('');
 if(tab==='vocaciones')h+=R('💼','Cómo funciona','Elige tu vocación en la Bolsa de Trabajo (o en su lugar de la ciudad) y haz turnos: cada turno da monedas, XP y experiencia de esa vocación (sube hasta nivel 30).')
  +R('⭐','Bono de tu vocación','Solo la que tienes activa, y crece con su nivel (10% en nivel 1, 100% en nivel 30):')
  +Object.keys(JOBS).map(k=>R(JOBS[k].ic,JOBS[k].n,(JPERK[k]?JPERK[k][1]+' (al máximo: '+JPERK[k][2](1)+').':'')+' Se hace en '+(BK[JOBS[k].place]?BK[JOBS[k].place].n:'la ciudad')+'.')).join('')
  +R('📋','Misiones de vocación','Si tienes vocación, una de tus 3 misiones diarias siempre es hacer turnos de tu trabajo. También hay una semanal.')
  +R('🏆','Títulos','Nivel 15 de una vocación: título “Maestro”. Nivel 22: “Leyenda”.');
 if(tab==='bichos')h+=R('🕸️','Atraparlos','Camina por la ciudad: cada bicho vive en un lugar (parques, agua, calles, lugares oscuros). Acércate y lanza una red. Las súper, ultra y maestras atrapan más fácil.')
  +R('🍀','Suerte al atrapar','A veces un bicho ya viene entrenado: nivel 5, 10, 15, 20… y muy rara vez con nivel máximo. 1 de cada 64 es ✨ brillante.')
  +R('⬆️','Subirlos de nivel','1) Ponlo de compañero (que te siga o llévalo a mazmorras): gana XP con todo lo que haces. 2) 🍬 Golosina = +1 nivel y 🍭 súper golosina = +5 (caen de monstruos y jefes, y a veces en la Tienda del día). 3) Gana batallas en el Lab. de Bichos (+1 nivel).')
  +R('✨','Evolución','Nivel 20: Mega. Nivel 40: Ultra. Se hace desde el bicho con monedas.')
  +R('🌟','Bichos especiales','Solo salen en cierto lugar, clima u hora, y como compañero dan bonos (más XP, daño, vida…). Las pistas están en Bichos → Bichodex:')
  +BSPECIAL.map(b=>R(b[6]>=4?'🌟':b[6]===3?'💛':'💜',b[1]+' · '+RARN[b[6]],b[7]+'. Bono: '+bBonTxt(b[0])+'.')).join('')
  +R('🥚','Huevos','Nacen solos mientras caminas. Salen del entrenador del día, la liga, las misiones, la racha, la tienda del día, el pase y eventos.');
 if(tab==='pase')h+=R('🎟️','Qué es','Cada temporada tiene un pase de 20 niveles. Subes con las misiones diarias y semanales, entrando cada día, completando mazmorras y ayudando contra el Jefe Mundial. Los premios se reclaman en Más → Pase de temporada (brillan cuando están listos).')
  +R('🆓','Gratis','Monedas y golosinas en casi todos los niveles.')
  +R('💎','Premium (una vez por temporada)','Lo único de esa temporada: un bicho exclusivo (normal y ✨ brillante), un título, accesorios y estelas que no se venden + golosinas, huevos y monedas.')
  +R('🔔','Aviso','Cuando subes de nivel del pase te sale un aviso: tócalo para ir a reclamar.');
 if(tab==='secretos')h+=R('🔍','Secretos de la ciudad','Hay '+EGGS.length+' secretos escondidos por la ciudad: busca una ✦ chiquita que brilla. Cada uno da monedas; si encuentras todos ganas el título “Cazasecretos 🔍”.')
  +R('💬','Jefes que hablan','Los jefes dicen frases sobre la historia… pon atención, algunas dan pistas.')
  +R('🕒','Horas raras','Hay cosas que solo pasan a ciertas horas o con cierto clima. Dicen que a las 3:07 de la madrugada pasa algo en la plaza…');
 if(tab==='ciudad')h+=R('🛍️','Set del Vacío','Accesorios nuevos en Tienda → Accesorios: Corona de hojas, Capucha del Vacío, Corona de hielo, Tocado del faraón, Loro en el hombro y Aro del Vecino 0.')
  +R('🎭','Emotes con cara','Tu personaje cambia la cara con los emotes: sonríe al bailar, llora, se enoja… y todos parpadean.')
  +R('🐾','Mascotas','Si te quedas quieto te dan corazones y al rato se duermen.')
  +R('💬','Chat','Global (todos, se ve lo de las últimas 24 horas) y Privado (morado). Cada mensaje muestra la hora en que se mandó.');
 return h}

/* ======================= v92: OFERTAS (paquete de inicio, impulsos de XP, pase+) ======================= */
// impulsos: cada compra queda en prem como bx1_<hora> (1 día) o bx7_<hora> (7 días)
function boostEnd(){let end=0;(S.prem||[]).map(k=>/^bx(1|7)_(\d+)$/.exec(k)).filter(Boolean).map(m=>[+m[2],(+m[1])*864e5]).sort((a,b)=>a[0]-b[0]).forEach(([t,d])=>{end=Math.max(end,t)+d});return end}
function boostOn(){return boostEnd()>Date.now()}
// paquete de inicio: lo que no son monedas ni el arma se entrega aquí una sola vez
function starterSync(){const g=PG();if(!(S.prem||[]).includes('starter')||(g.x2||{}).st)return;g.x2=Object.assign({},g.x2||{},{st:1});const L=Object.assign({},S.loot||{});L.p_vida=(L.p_vida|0)+5;L.golosina_x=(L.golosina_x|0)+3;S.loot=L;eggGive(1);setTimeout(()=>{try{eggGive(1)}catch(e){}},2600);scheduleSave();setTimeout(()=>toast('🎁 ¡Llegó tu Paquete de inicio! Guadaña equipada, 2 huevos, 5 pociones y 3 súper golosinas'),1500)}
function offersHtml(){const pr=S.prem||[],card=(ic,t,d,usd,id,tag,dis)=>'<div class="item" style="text-align:left">'+(tag?'<span class="tag" style="font-size:11px">'+tag+'</span>':'')+'<div style="font-size:34px">'+ic+'</div><b>'+t+'</b><span class="soft" style="display:block;font-size:12px;margin:4px 0">'+d+'</span><button class="btn" data-op="'+id+'" style="width:100%;background:linear-gradient(90deg,#ff4fd8,#8a5cff)"'+(dis?' disabled':'')+'>'+(dis||'US$'+usd)+'</button></div>';
 let h='<div class="lbl">🔥 Ofertas</div><div class="items" id="offers">';
 h+=card('👑','VIP · 30 días','+10% XP, 1 entrada difícil extra al día, 3 gemas diarias, Aura VIP para siempre y 👑 junto a tu nombre. Cada compra suma 30 días.','4.99','vip',vipOn()?'ACTIVO · '+Math.ceil((vipEnd()-Date.now())/864e5)+' días':'NUEVO');
 if(!pr.includes('starter'))h+=card('🎁','Paquete de inicio','2,000 monedas + Guadaña (arma) + 2 huevos raros + 5 pociones de vida + 3 súper golosinas. Solo se puede comprar una vez.','1.99','starter','¡OFERTA ÚNICA!');
 const be=boostEnd(),on=be>Date.now();
 h+=card('⚡','XP doble · 1 día','Todo lo que te da XP vale el doble por 24 horas y el pase avanza 50% más rápido. Se suma si ya tienes uno activo.','1.99','bx1',on?'ACTIVO · '+hms((be-Date.now())/1000):'');
 h+=card('⚡','XP doble · 7 días','Una semana completa con XP doble y el pase 50% más rápido.','4.99','bx7','MEJOR VALOR');
 if(!hasPass())h+=card('🎟️','Pase+ de temporada','El pase premium con todos sus premios y además 10 niveles del pase desbloqueados de una vez.','9.99','pase1p','POPULAR');
 else if(!passSkip())h+=card('⏩','Salto de 10 niveles','Ya tienes el pase: desbloquea 10 niveles de una vez.','4.99','pase1s');
 if(!nocheOwn())h+='<div class="item" style="text-align:left"><span class="tag" style="font-size:11px;background:#3a1020">NUEVO</span><div style="font-size:34px">🔦</div><b>Expansión: Turno de Noche</b><span class="soft" style="display:block;font-size:12px;margin:4px 0">5 pisos de terror, La Enfermera Sin Rostro y armas que solo existen ahí.</span><button class="btn" onclick="__openNoche()" style="width:100%;background:linear-gradient(90deg,#ff4fd8,#8a5cff)">Ver expansión</button></div>';
 return h+'</div>'}
function offersBind(){const o=$('#offers');if(!o)return;o.onclick=e=>{const b=e.target.closest('[data-op]');if(!b||b.disabled)return;if(b.dataset.op==='bx1'||b.dataset.op==='bx7'){const be=boostEnd();if(be>Date.now())toast('Se suma a tu impulso activo');}buyPack(b.dataset.op,b)}}

/* ======================= v92: EXPANSIÓN "TURNO DE NOCHE: EL SANATORIO" (de pago) ======================= */
// 5 pisos con reglas raras. Si rompes la regla, algo te castiga. Premios que solo existen aquí.
const NOCHE_ID='dlc_noche',nocheOwn=()=>(S.prem||[]).includes(NOCHE_ID);
Object.assign(EN,{
 n_paciente:{n:'Paciente perdido',hp:150,dmg:18,spd:80,r:22,col:'#d9e4e8',xp:34,drop:[['n_ecto',.45]]},
 n_eco:{n:'Eco del pasillo',hp:120,dmg:20,spd:105,r:21,col:'#b9c9e6',xp:36,behind:1,drop:[['n_ecto',.5]]},
 n_maniqui:{n:'Maniquí de guardia',hp:220,dmg:26,spd:170,r:22,col:'#e6dccb',xp:40,still:1,drop:[['n_ecto',.4]]},
 n_sombra:{n:'Sombra del turno',hp:130,dmg:19,spd:165,r:20,col:'#140f1f',xp:34,erratic:1,drop:[['n_ecto',.5]]},
 n_celador:{n:'El Celador',hp:5200,dmg:32,spd:120,r:54,col:'#3a3448',xp:1600,boss:1,behind:1,drop:[['n_llavero',1],['gema',1]]},
 n_novia:{n:'La Novia del Espejo',hp:6400,dmg:34,spd:130,r:52,col:'#e8e0ff',xp:1900,boss:1,erratic:1,summon:'n_eco',drop:[['n_velo',1],['gema',1]]},
 n_nino:{n:'El Niño del Cunero',hp:7600,dmg:36,spd:115,r:46,col:'#f2d6c9',xp:2300,boss:1,summon:'n_paciente',drop:[['n_sonaja',1],['gema',1]]},
 n_cirujano:{n:'El Cirujano',hp:9000,dmg:44,spd:110,r:56,col:'#9fd6c8',xp:2700,boss:1,behind:1,drop:[['n_bisturi_roto',1],['gema',1]]},
 n_sinrostro:{n:'La Enfermera Sin Rostro',hp:15000,dmg:50,spd:125,r:62,col:'#f3f6f8',xp:4200,boss:1,stalk:1,summon:'n_sombra',drop:[['n_alma',1],['gema',2]]}});
Object.assign(LOOT,{n_ecto:['Ectoplasma del turno',40],n_llavero:['Llavero del Celador',600],n_velo:['Velo de la Novia',700],n_sonaja:['Sonaja maldita',800],n_bisturi_roto:['Bisturí roto',900],n_alma:['Alma sin rostro',1200]});
// dibujos: paciente con bata y la enfermera sin cara; los demás usan siluetas que ya existen, con su color
MONX.n_paciente=function(g,c,d,t){const s=Math.sin(t*4)*2;g.fillStyle='#bfd3dc';g.beginPath();g.moveTo(-13,-10);g.lineTo(13,-10);g.lineTo(16,18);g.lineTo(-16,18);g.closePath();g.fill();g.strokeStyle='rgba(60,80,90,.5)';g.lineWidth=1;for(let i=-9;i<12;i+=6){g.beginPath();g.moveTo(i,-8);g.lineTo(i+2,16);g.stroke()}
 g.strokeStyle=c;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-12,-7);g.lineTo(-22,8+s);g.moveTo(12,-7);g.lineTo(22,8-s);g.stroke();g.fillStyle=c;ell(g,0,-22,10,11);g.fillStyle='#0b0810';ell(g,-4,-23,2.6,3.4);ell(g,4,-23,2.6,3.4);g.fillStyle='rgba(120,20,30,.7)';g.fillRect(-3,-16,6,2)};
MONX.n_sinrostro=function(g,c,d,t){const s=Math.sin(t*2)*3;g.fillStyle='#e9f1f0';g.beginPath();g.moveTo(-13,-9);g.lineTo(13,-9);g.lineTo(18,18);g.lineTo(-18,18);g.closePath();g.fill();g.fillStyle='#b3122b';g.fillRect(-2,-5,4,11);g.fillRect(-6,-1,12,4);
 g.strokeStyle='#e9f1f0';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-12,-6);g.lineTo(-24,10+s);g.moveTo(12,-6);g.lineTo(24,10-s);g.stroke();g.strokeStyle='#c7ccd1';g.lineWidth=2;g.beginPath();g.moveTo(24,10-s);g.lineTo(30,0-s);g.stroke();
 g.fillStyle='#f6f8f9';ell(g,0,-21,10,12);g.fillStyle='#fff';g.fillRect(-10,-34,20,6);g.fillStyle='#b3122b';g.fillRect(-1.5,-33,3,4);g.strokeStyle='rgba(120,120,130,.35)';g.lineWidth=1;g.beginPath();g.moveTo(-6,-22);g.quadraticCurveTo(0,-19,6,-22);g.stroke()};
[['n_eco','enfermera'],['n_maniqui','maniqui'],['n_sombra','sombra'],['n_celador','acechador'],['n_novia','enfermera'],['n_nino','maniqui'],['n_cirujano','enfermera']].forEach(([a,b])=>{if(!MONX[a]&&MONX[b])MONX[a]=MONX[b]});
// los 5 pisos
const NFL=[['n_1','Piso 1 · Recepción',15,['n_paciente','n_eco'],'n_celador','run','🤫 No corras: cada vez que esquivas, algo te oye y viene por ti.'],
 ['n_2','Piso 2 · Pabellón de espejos',20,['n_eco','n_sombra','n_paciente'],'n_novia','mirror','🪞 No te quedes frente a los espejos: si te ves mucho rato, te quita vida.'],
 ['n_3','Piso 3 · Cuneros',25,['n_paciente','n_maniqui','n_eco'],'n_nino','name','🗣️ Si oyes tu nombre, NO contestes. Nunca.'],
 ['n_4','Piso 4 · Quirófano',30,['n_maniqui','n_sombra','n_eco'],'n_cirujano','lights','💡 Cuando se apaguen las luces, quédate quieto hasta que vuelvan.'],
 ['n_5','Piso 5 · La Enfermera Sin Rostro',35,['n_sombra','n_eco','n_maniqui','n_paciente'],'n_sinrostro','all','👁️ Todas las reglas al mismo tiempo. Solo le haces daño si la alumbras.']];
NFL.forEach((f,i)=>DUNG.push({id:f[0],n:'🔦 '+f[1],lvl:f[2],en:f[3],boss:f[4],rule:f[5],ruleTxt:f[6],dlc:'noche',floor:['#1f2326','#24292d'],wall:'#0b0d0f',light:'210,240,255',coins:[16+i*4,30+i*6],dark:.965,horror:1}));
// armas, armadura, bicho y título exclusivos
ELC.luz=['#fff6c2','#ffffff'];ELC.sangre=['#ff3b5c','#7a0018'];EFD.luz='✨ paraliza y daña doble a fantasmas';EFD.sangre='🩸 hace sangrar';
WEAP.n_linterna=['Linterna sagrada',0,32,.42,460,'#fff2b0','r','rayo','luz','luz'];
WEAP.n_bisturi=['Bisturí maldito',0,42,.22,64,'#ff4060','m','','sangre','sangre'];
ARMR.n_uniforme=['Uniforme de vigilante',0,28,'#2f3e56'];
BSPECIAL.push(['sombrita','Sombrita','sombra','#2a2036','#b9c9e6','blob',3,'🔦 Solo en la expansión Turno de Noche',()=>false,0]);
{const b=BSPECIAL[BSPECIAL.length-1];BSPEC.push(b.slice(0,7));BSP[b[0]]={id:b[0],n:b[1],el:b[2],c1:b[3],c2:b[4],sh:b[5],rar:b[6]};BSPC[b[0]]=b}
BBON.sombrita={xp:.06,coin:.04};
ACH.push(['noche1','Sobreviví al Turno','Vence a la Enfermera Sin Rostro (expansión Turno de Noche)',s=>(S.bz||[]).includes('n_5'),'🔦 Sobreviví al Turno']);
// premios del primer triunfo en cada piso
const NREW={n_1:['w','n_linterna','🔦 ¡Conseguiste la Linterna sagrada!'],n_3:['w','n_bisturi','🩸 ¡Conseguiste el Bisturí maldito!'],n_4:['a','n_uniforme','🦺 ¡Conseguiste el Uniforme de vigilante!'],n_5:['b','sombrita','👤 ¡Sombrita se unió a ti! Y ganaste el título "Sobreviví al Turno"']};
function nocheWin(D){const rw=NREW[D.id];if(!rw)return;const r=rp();
 if(rw[0]==='w'&&!r.weaps.includes(rw[1])){r.weaps=r.weaps.concat([rw[1]]);r.weap=rw[1]}
 else if(rw[0]==='a'&&!r.armrs.includes(rw[1])){r.armrs=r.armrs.concat([rw[1]]);r.armr=rw[1]}
 else if(rw[0]==='b'&&!(S.bichos||[]).some(b=>b.s==='sombrita')){passGrant('b:sombrita');S.tit='noche1'}
 else return;scheduleSave();setTimeout(()=>{toast(rw[2]);coin();setTimeout(coin,200)},1600)}
// efectos de las armas nuevas
const _elemHit=elemHit;elemHit=function(e,w,v){const ef=w&&w[9];if(ef!=='luz'&&ef!=='sangre')return _elemHit(e,w,v);const d=DG;if(!d)return;const duel=!!d.D.duel,E=EN[e.k]||{};
 if(ef==='luz'){const boss=e.boss||E.boss;e.frz=Math.max(e.frz||0,duel?.2:boss?.3:.8);if(!duel&&(d.D.horror||E.erratic||E.behind||E.still||E.stalk||String(e.k).startsWith('n_'))){e.hp-=v;dmgNum(e.x,e.y-e.r-26,Math.round(v),'#fff6c2')}
  for(let i=0;i<6;i++)d.fx.push({x:e.x,y:e.y-10,vx:(Math.random()-.5)*150,vy:(Math.random()-.5)*150,t:0,col:'#fff6c2'})}
 else{e.burn=Math.max(e.burn||0,duel?1:2.5);if(d.D.dlc&&d.p)d.p.hp=Math.min(d.p.max,d.p.hp+Math.max(1,v*.05));for(let i=0;i<5;i++)d.fx.push({x:e.x,y:e.y-6,vx:(Math.random()-.5)*120,vy:Math.random()*120,t:0,col:'#ff3b5c'})}};
// reglas de cada piso (se revisan cada cuadro)
function nHurt(f,why){const d=DG,p=d.p;const k=rp().armr==='n_uniforme'?.5:1;p.hp-=p.max*f*k;d.shake=10;scareFlash();if(why)msg(why);if(p.hp<=0){p.hp=0;try{endRun('dead')}catch(e){}}}
function nocheTick(dt){const d=DG,p=d.p,D=d.D,R=D.rule,all=R==='all';if(d.state!=='play')return;
 if(!d.nhint){d.nhint=1;setTimeout(()=>{if(DG===d)msg(D.ruleTxt)},2300)}
 if(R==='run'||all){if(p.dash>0&&!d.wasDash){d.dashN=(d.dashN||0)+1;if(d.dashN>=2){d.dashN=0;addEnemy('n_eco',Math.max(60,Math.min(d.AW-60,p.x-Math.cos(p.face)*160)),Math.max(80,Math.min(d.AH-60,p.y-Math.sin(p.face)*160)),1+d.room*.15,0);scream(0);msg('🤫 Te oyó correr…')}}d.wasDash=p.dash>0}
 if(R==='mirror'||all){if(!d.mir)d.mir=[[d.AW*.2,d.AH*.35],[d.AW*.8,d.AH*.55],[d.AW*.5,d.AH*.2]];let near=false;d.mir.forEach(m=>{if(Math.hypot(m[0]-p.x,m[1]-p.y)<80)near=true});d.mt=near?(d.mt||0)+dt:Math.max(0,(d.mt||0)-dt*2);if(d.mt>1.4){d.mt=0;nHurt(.15,'🪞 Te viste en el espejo…')}}
 if(R==='name'||all){d.nt=(d.nt===undefined?8:d.nt)-dt;if(d.nt<=0){d.nt=11+Math.random()*6;nameCall()}}
 if(R==='lights'||all){d.lt=(d.lt===undefined?7:d.lt)-dt;if(d.lt<=0&&!d.lo){d.lo=3;d.blk=3;snd(70,.6,'sawtooth',.05);msg('💡 Se apagaron las luces… no te muevas')}if(d.lo>0){d.lo-=dt;d.blk=Math.max(d.blk||0,.1);if(p.mov||p.dash>0){d.lm=(d.lm||0)+dt;if(d.lm>.35){d.lm=0;nHurt(.06)}}if(d.lo<=0){d.lo=0;d.lt=8+Math.random()*5;d.lm=0}}}}
function nameCall(){const d=DG;if(!d||!d.ov)return;const b=document.createElement('button');b.className='btn';b.style.cssText='position:absolute;left:50%;top:22%;transform:translateX(-50%);z-index:3;background:#3a1020;font-size:15px';
 b.textContent='🗣️ "'+(S.name||'Vecino')+'… ven, ' +(S.name||'')+'…" · Contestar';d.ov.append(b);snd(420,.5,'sine',.03);setTimeout(()=>snd(380,.6,'sine',.03),500);
 let done=false;b.onclick=()=>{if(done)return;done=true;b.remove();nHurt(.25,'🗣️ No debiste contestar…');for(let i=0;i<2;i++)addEnemy('n_paciente',80+Math.random()*(d.AW-160),120,1+d.room*.15,0)};
 setTimeout(()=>{if(!done){done=true;b.remove();if(DG===d){const g=earn(30);if(g)dmgNum(d.p.x,d.p.y-60,'+'+g+' 🪙 (no contestaste)','#5fe0b5')}}},3200)}
function nocheDraw(g){const d=DG;if(!d||!d.D.dlc||!d.mir)return;d.mir.forEach(m=>{g.save();g.fillStyle='#2b3540';g.fillRect(m[0]-22,m[1]-34,44,62);g.fillStyle='rgba(180,220,255,'+(.25+.15*Math.sin(Date.now()/300))+')';g.fillRect(m[0]-18,m[1]-30,36,54);if(d.mt>.5){g.fillStyle='rgba(255,40,70,'+Math.min(.6,d.mt/2)+')';g.fillRect(m[0]-18,m[1]-30,36,54)}g.restore()})}
// enganches con el juego: reglas cada cuadro, espejos, premios y Sombrita que ilumina enemigos escondidos
{const _xPre=xPre;xPre=function(dt){const r=_xPre(dt);try{if(DG&&DG.D.dlc)nocheTick(dt)}catch(e){}return r}}
{const _xDraw=xDraw;xDraw=function(g){try{nocheDraw(g)}catch(e){}_xDraw(g)}}
const buddySp=()=>{const b=(S.bichos||[]).find(x=>x.id===S.buddy);return b?b.s:''};
// tienda / página de la expansión
function openNoche(){const own=nocheOwn(),pas=hasPass();
 open('<span class="tag" style="background:#3a1020">🔦 EXPANSIÓN</span><h2 style="margin-top:8px">Turno de Noche: El Sanatorio</h2><p>Te contratan como vigilante nocturno de un sanatorio abandonado. Cinco pisos, cada uno con una regla. Si la rompes, algo te castiga. Arriba te espera <b>La Enfermera Sin Rostro</b>.</p>'
 +'<div class="lbl">Solo aquí</div><div class="rk">'+[['🔦','Linterna sagrada','Arma a distancia: paraliza y hace daño doble a fantasmas. Sirve en todo el juego. (Piso 1)'],['🩸','Bisturí maldito','Arma rapidísima que hace sangrar; aquí dentro te cura un poco con cada golpe. (Piso 3)'],['🦺','Uniforme de vigilante','Armadura fuerte; aquí dentro los castigos te quitan la mitad. (Piso 4)'],['👤','Sombrita','Bicho exclusivo: de compañero ilumina a los enemigos escondidos en la oscuridad. (Piso 5)'],['🏷️','Título "Sobreviví al Turno"','Para presumir en la ciudad y en el ranking. (Piso 5)']].map(x=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span style="font-size:22px">'+x[0]+'</span><span><b>'+x[1]+'</b><div class="soft" style="font-size:12px">'+x[2]+'</div></span></div>').join('')+'</div>'
 +(own?'<div class="lbl">Pisos</div><div class="rk">'+NFL.map((f,i)=>{const D=DUNG.find(x=>x.id===f[0]),done=(S.bz||[]).includes(f[0]),open_=i===0||(S.bz||[]).includes(NFL[i-1][0]),low=rp().lvl<f[2];return '<div class="rrow" style="grid-template-columns:minmax(0,1fr) auto"><div><b>'+f[1]+(done?' ✅':'')+'</b><div class="soft" style="font-size:12px">Nivel '+f[2]+'+ · '+f[6]+powTag(D)+'</div></div><button class="btn'+(open_&&!low?'':' alt')+'" data-nf="'+i+'" style="min-height:44px;padding:4px 14px"'+(open_?'':' disabled')+'>'+(!open_?'🔒':low?'⚠️ Nv '+f[2]:'Entrar')+'</button></div>'}).join('')+'</div>'
 :'<p class="soft" style="font-size:12.5px;border-left:3px solid var(--gold);padding-left:8px">Se paga una sola vez y es tuya para siempre. Si eres menor de edad, pide permiso a un adulto antes de comprar.</p><button class="btn" id="nc-buy" style="width:100%;background:linear-gradient(90deg,#ff4fd8,#8a5cff)">'+(pas?'Comprar por US$5.99 (25% menos por tener el pase)':'Comprar por US$7.99')+'</button>'+(pas?'':'<p class="soft" style="font-size:12px;text-align:center">Con el pase de temporada te sale en US$5.99.</p>'))
 +'<button class="btn alt" id="nc-bk" style="width:100%;margin-top:8px">Volver</button>');
 $('#nc-bk').onclick=()=>openDungeons('es');
 if($('#nc-buy'))$('#nc-buy').onclick=e=>buyPack(pas?'dlc_noche_p':'dlc_noche',e.target);
 document.querySelectorAll('[data-nf]').forEach(b=>b.onclick=()=>{const f=NFL[+b.dataset.nf],D=DUNG.find(x=>x.id===f[0]);if(rp().lvl<f[2]){toast('Necesitas nivel '+f[2]);return}startRun(D)})}
NEWS.unshift(['2026-12-01','🔦 Expansión: Turno de Noche',['Nueva expansión de terror: El Sanatorio. 5 pisos con reglas que no debes romper y La Enfermera Sin Rostro.','Premios que solo existen ahí: Linterna sagrada, Bisturí maldito, Uniforme de vigilante, el bicho Sombrita y el título "Sobreviví al Turno".','Búscala en Mazmorras → Especiales o en la Tienda → Monedas.']]);

function nocheCard(){return '<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center;border:2px solid #b3122b;border-radius:12px;padding:8px;margin-bottom:8px;background:linear-gradient(90deg,rgba(80,10,25,.55),rgba(20,10,30,.2))"><span style="font-size:30px">🔦</span><span><b>Turno de Noche: El Sanatorio</b><div class="soft" style="font-size:12px">'+(nocheOwn()?'Tu expansión · '+NFL.filter(f=>(S.bz||[]).includes(f[0])).length+' / 5 pisos':'Expansión de terror · armas que solo existen ahí')+'</div></span><button class="btn" onclick="__openNoche()" style="min-height:44px;padding:4px 14px;background:linear-gradient(90deg,#ff4fd8,#8a5cff)">'+(nocheOwn()?'Entrar':'Ver')+'</button></div>'}
window.__openNoche=()=>openNoche();

/* ======================= v92: PREMIO POR REPORTAR BUGS ======================= */
// el creador elige qué tan grave fue; máximo 3 premios por semana por jugador
const BUGPAY=[['🐞','Chico',{c:150}],['🐛','Normal',{c:300,x:200}],['💥','Grave',{c:600,e:1,tb:1}]];
async function bugPay(j,to,name,rid_){if(!isMe()||!to)return;const B=BUGPAY[j],wk=WKN();
 try{const q=await getDocs(query(collection(db,'bugpagos'),where('to','==',to),where('w','==',wk),limit(5)));if(q.size>=3){toast('⚠️ '+name+' ya recibió 3 premios por bugs esta semana');return}
  await addDoc(collection(db,'bugpagos'),{to,w:wk,k:j,t:serverTimestamp()});
  await addDoc(collection(db,'regalos'),Object.assign({to,m:'¡Gracias por reportar un bug '+B[1].toLowerCase()+'! Nos ayudas a mejorar la ciudad 💛',t:serverTimestamp()},B[2]));
  await deleteDoc(doc(db,'reportes',rid_)).catch(()=>{});toast(B[0]+' Premio enviado a '+name);openReports()}catch(e){toast('Error: '+(e.code||e.message))}}
function giftOther(v){const parts=[];if(v.c){const g=earn(Math.min(600,v.c|0),1);parts.push('🪙 +'+g+' monedas')}if(v.x){const x=lvX(v.x|0);addXP(x,1);parts.push('⭐ +'+x+' XP')}if(v.e){if(eggGive(1))parts.push('🥚 Huevo raro')}
 if(v.tb){const g=PG();g.x2=Object.assign({},g.x2||{},{cb:1});parts.push('🏷️ Título "Cazabugs"')}scheduleSave();coin();
 open('<span class="tag">🎁 REGALO DE @o_nlycrash</span><h2 style="margin-top:8px;text-align:center">¡Tienes un regalo!</h2><p style="text-align:center">'+esc(v.m||'')+'</p><div class="rk">'+parts.map(t=>'<div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>'+t+'</span></div>').join('')+'</div><button class="btn" id="go-ok" style="width:100%">¡Gracias!</button>');$('#go-ok').onclick=close}
ACH.push(['cazabugs','Cazabugs','Reporta un bug grave que te premie @o_nlycrash',s=>!!((PG().x2||{}).cb),'🐞 Cazabugs']);

/* ======================= v92: REPORTES AUTOMÁTICOS DE ERRORES ======================= */
// si algo truena en el juego, se manda solo (máximo 3 por sesión, sin repetir el mismo error)
(()=>{const sent=new Set();let n=0;const rep=(m,src)=>{try{if(!uid||!registered||n>=3)return;m=String(m||'').slice(0,300);if(!m||/Script error|ResizeObserver|extension|chrome-extension/i.test(m+src))return;const key=m.slice(0,80);if(sent.has(key))return;sent.add(key);n++;
  addDoc(collection(db,'reportes'),{u:uid,n:S.name||'?',tipo:'auto',txt:m.slice(0,600),img:'',info:('v'+(((document.querySelector('script[src*="game.js"]')||{}).src||'').split('v=')[1]||'')+' · '+(isPhone()?'celular':'PC')+' · nivel '+rp().lvl+' · '+(DG?'en '+DG.D.id:mode)+' · '+String(src||'').slice(-80)+' · '+navigator.userAgent.slice(0,90)).slice(0,300),obj:'',on:'',msgs:'',t:serverTimestamp()}).catch(()=>{})}catch(e){}};
 addEventListener('error',e=>rep(e.message,(e.filename||'')+':'+(e.lineno||'')));addEventListener('unhandledrejection',e=>{const r=e.reason;if(r&&r.code&&/permission|unavailable|network|deadline|cancel/i.test(r.code))return;rep('promesa: '+(r&&(r.message||r)||''),'')})})();

/* ======================= v92: BOTÓN DE BUG A LA VISTA ======================= */
(()=>{const b=document.createElement('button');b.id='h-bug';b.textContent='🐞';b.title='Reportar un problema';b.style.cssText='position:absolute;left:10px;bottom:86px;z-index:6;width:38px;height:38px;border-radius:50%;border:0;background:rgba(28,19,40,.75);font-size:18px;cursor:pointer;display:none';
 b.onclick=()=>{try{openReport('bug')}catch(e){}};const app=$('#app')||document.body;app.append(b);setInterval(()=>{b.style.display=registered&&mode==='city'&&!DG&&!M.classList.contains('on')&&uiPref('bug')?'block':'none'},1000)})();

/* ======================= v92: INVITA A TUS AMIGOS ======================= */
// link: o-nlycrash.github.io/?amigo=TuApodo · cuando tu amigo llega a nivel 5, los dos reciben premio
const INV_LV=5,INV_MAX=20;
try{const m=location.search.match(/[?&]amigo=([A-Za-z0-9_.]{3,14})/);if(m){localStorage.setItem('oc_ref',m[1]);history.replaceState(null,'',location.pathname)}}catch(e){}
const invLink=()=>'https://o-nlycrash.github.io/?amigo='+encodeURIComponent(S.name||'');
// al crear el personaje: se anota quién lo invitó
async function invRegister(){try{const n=localStorage.getItem('oc_ref');if(!n||!uid||n.toLowerCase()===(S.name||'').toLowerCase())return;localStorage.removeItem('oc_ref');
 const r=await getDoc(doc(db,'names',n.toLowerCase()));if(!r.exists()||r.data().uid===uid)return;await setDoc(doc(db,'invites',uid),{r:r.data().uid,rn:n,n:S.name,ok:false,cl:false,t:serverTimestamp()});toast('🤝 ¡Te invitó '+n+'! Llega a nivel '+INV_LV+' y los dos reciben un regalo')}catch(e){}}
// el invitado: al llegar a nivel 5 marca la invitación y recibe su regalo
async function invCheckMine(){try{if(!registered||!uid||rp().lvl<INV_LV)return;const g=PG();if((g.x2||{}).iv)return;const d=await getDoc(doc(db,'invites',uid));if(!d.exists()){g.x2=Object.assign({},g.x2||{},{iv:1});scheduleSave();return}
 if(!d.data().ok)await updateDoc(doc(db,'invites',uid),{ok:true});g.x2=Object.assign({},g.x2||{},{iv:1});const c=earn(300,1);eggGive(1);scheduleSave();coin();toast('🤝 ¡Llegaste a nivel '+INV_LV+'! Tú y '+d.data().rn+' recibieron regalo · +'+c+' monedas y un huevo')}catch(e){}}
// el que invitó: cobra por cada amigo que ya llegó a nivel 5
async function invClaim(){try{if(!registered||!uid)return;const q=await getDocs(query(collection(db,'invites'),where('r','==',uid),where('ok','==',true),where('cl','==',false),limit(5)));
 for(const d of q.docs){if((ST().inv||0)>=INV_MAX)break;await updateDoc(d.ref,{cl:true});stAdd('inv',1);const c=earn(500,1),x=lvX(300);addXP(x,1);coin();toast('🤝 ¡'+d.data().n+' llegó a nivel '+INV_LV+'! +'+c+' monedas y +'+x+' XP por invitarlo')}if(!q.empty)scheduleSave()}catch(e){}}
setTimeout(()=>{invCheckMine();invClaim()},12000);setInterval(()=>{invCheckMine();invClaim()},4*60000);
async function openInvite(){const n=ST().inv||0;open('<span class="tag">🤝 INVITA A TUS AMIGOS</span><h2 style="margin-top:8px">Trae a tus amigos a la ciudad</h2><p>Comparte tu link. Cuando tu amigo cree su personaje y llegue a <b>nivel '+INV_LV+'</b>:</p><div class="rk"><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>🎁 <b>Tú:</b> 500 monedas + 300 XP (que suben con tu nivel)</span></div><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>🎁 <b>Tu amigo:</b> 300 monedas + un huevo raro</span></div><div class="rrow" style="grid-template-columns:minmax(0,1fr)"><span>🏷️ Con 5 amigos: título <b>Reclutador</b> · con 10: <b>Leyenda del barrio</b></span></div></div>'
 +'<input id="iv-l" readonly value="'+esc(invLink())+'" style="margin-top:8px"><div class="row" style="gap:6px;margin-top:6px"><button class="btn" id="iv-s" style="flex:1">📤 Compartir</button><button class="btn alt" id="iv-c" style="flex:1">📋 Copiar</button></div><p class="soft" style="text-align:center">Amigos que ya llegaron: <b>'+n+'</b> (máximo '+INV_MAX+' premios)</p><div class="lbl">🏆 Mejores reclutadores</div><div class="rk" id="iv-r"><p class="soft">Cargando…</p></div>');
 const txt='¡Únete a mi barrio en Ciudad OnlyCrash! Crea tu personaje gratis y juguemos juntos 👉 '+invLink();
 $('#iv-c').onclick=()=>{try{navigator.clipboard.writeText(invLink());toast('📋 Link copiado')}catch(e){$('#iv-l').select()}};
 $('#iv-s').onclick=async()=>{try{if(navigator.share){await navigator.share({title:'Ciudad OnlyCrash',text:txt,url:invLink()})}else{location.href='https://wa.me/?text='+encodeURIComponent(txt)}}catch(e){}};
 try{const q=await getDocs(query(collection(db,'players'),orderBy('st.inv','desc'),limit(10)));const el=$('#iv-r');if(!el)return;let i=0;el.innerHTML='';q.forEach(d=>{const v=d.data();if(!v.st||!v.st.inv)return;i++;const r=document.createElement('div');r.className='rrow'+(d.id===uid?' me':'');r.innerHTML='<span>'+i+'</span><span></span><span>'+v.st.inv+' 🤝</span>';r.children[1].textContent=v.name||'?';el.append(r)});if(!i)el.innerHTML='<p class="soft">Nadie ha invitado todavía. ¡Sé el primero!</p>'}catch(e){const el=$('#iv-r');if(el)el.innerHTML='<p class="soft">El ranking se activa en unos minutos.</p>'}}
ACH.push(['inv5','Reclutador','Invita a 5 amigos que lleguen a nivel 5',s=>(ST().inv||0)>=5,'🤝 Reclutador'],['inv10','Leyenda del barrio','Invita a 10 amigos que lleguen a nivel 5',s=>(ST().inv||0)>=10,'🏘️ Leyenda del barrio']);
window.__openInvite=()=>openInvite();

/* ======================= v92: BIENVENIDA A LA ACCIÓN (antes eran 11 pantallas de texto) ======================= */
// la mitad de los nuevos se iba en los primeros minutos: ahora entran a pelear de inmediato y el tutorial largo queda en Más → Cómo jugar
function openWelcome(){try{localStorage.setItem('oc_tuto','1')}catch(e){}
 open('<div style="text-align:center"><div style="font-size:54px">⚔️</div><span class="tag">TU PRIMERA MISIÓN</span><h2 style="margin-top:8px">¡Bienvenido a la ciudad, '+esc(S.name||'vecino')+'!</h2><p style="font-size:16px">Algo vive en las <b>Cloacas</b> y está asustando a los vecinos. Baja, derrota a <b>la Reina</b> y gana <b>150 monedas</b> para tu primera arma.</p><p class="soft" style="font-size:13px">🕹️ Arrastra el dedo para moverte · toca <b>ATACAR</b> para pegar</p></div><button class="btn" id="wl-go" style="width:100%;font-size:18px;min-height:56px">⚔️ ¡Vamos!</button><button class="btn alt" id="wl-sk" style="width:100%;margin-top:8px">Prefiero explorar la ciudad</button>');
 $('#wl-go').onclick=()=>{close();const D=DUNG.find(x=>x.id==='cloaca');if(D)startRun(D)};$('#wl-sk').onclick=()=>{close();toast('🎯 Cuando quieras, toca Mazmorras abajo. La guía está en Más → Cómo jugar')}}
function firstWin(){const g=PG();if((g.x2||{}).fw)return;g.x2=Object.assign({},g.x2||{},{fw:1});const c=earn(150,1);scheduleSave();
 setTimeout(()=>{if(DG)return setTimeout(firstWinPop,2500);firstWinPop()},2500);function firstWinPop(){if(DG||M.classList.contains('on')){setTimeout(firstWinPop,2500);return}if(!isSaved()){mustSave(true);setTimeout(firstWinPop,4000);return}
  open('<div style="text-align:center"><div style="font-size:54px">🏆</div><h2>¡Venciste a la Reina!</h2><p style="font-size:16px">+'+c+' monedas. Ya te alcanza para tu primera arma de verdad: la <b>Daga</b> (120 monedas). Pega más rápido que la escoba.</p></div><button class="btn" id="fw-go" style="width:100%;font-size:17px;min-height:54px">🗡️ Ir a la Armería</button><button class="btn alt" id="fw-n" style="width:100%;margin-top:8px">Después</button><p class="soft" style="text-align:center;font-size:12px">Siguiente meta: la Mina abandonada (nivel 5). Tus misiones del día están en Más → Diario.</p>');
  $('#fw-go').onclick=()=>{close();openArmory()};$('#fw-n').onclick=close}}

/* ======================= GUÍA: NOVEDADES DE LA ACTUALIZACIÓN GRANDE (v92) ======================= */
{const _ge=guideExtra;guideExtra=function(tab,R,lootN){let h=_ge(tab,R,lootN);
 if(tab==='inicio')h+=R('🎯','Tu primera misión','Al crear tu personaje te mandamos directo a las Cloacas: vence a la Reina y ganas 150 monedas para tu primera arma (la Daga, en la Armería). Después de esa primera victoria (o al llegar a nivel 3) te pedimos guardar tu cuenta con Google o correo, para que nunca pierdas lo que ganes.')
  +R('⚡','Tu poder','En Mazmorras ves "Tu poder" y cada mazmorra muestra el poder que recomienda. Sube con mejor arma, armadura, nivel y puntos. Si sale en rojo, mejora tu equipo antes de entrar: los niveles solos ya no alcanzan.')
  +R('🤝','Invita a tus amigos','En Más → Invita a tus amigos tienes tu link. Cuando tu amigo llegue a nivel 5: tú ganas 500 monedas + XP y él 300 monedas + un huevo. Con 5 amigos ganas el título Reclutador y con 10, Leyenda del barrio.')
  +R('🏠','Tu casa te ayuda','En tu casa toca "Usar mi casa": 🛏️ dormir en tu cama (+15% de vida en mazmorras por 30 min), 🎯 entrenar con el Muñeco (+8% de daño por 30 min), 🧪 la Mesa de alquimia (2 pociones gratis al día) y 🔨 el Yunque para mejorar tus armaduras hasta +5. Cada uno se usa cada 8 horas (la alquimia, una vez al día). El Muñeco, el Yunque y la Mesa de alquimia duran 30 días si los compras con monedas (se renuevan en Muebles), o para siempre con el Taller permanente (US$4.99).')
  +R('🏡','Casa más grande','Agranda tu casa a Grande (10×12) por 8,000 monedas, por 30 días (se renueva con monedas), o a Mansión (12×14) para siempre por US$5.99, para meter hasta 80 muebles. Si la Grande vence, los muebles que no caben vuelven a tu inventario.')
  +R('🎉','Fiestas','Haz una fiesta en tu casa (300 monedas): se avisa en el chat y quien te visite gana +5% de XP por 1 hora, igual que tú.')
  +R('🐾','Cuida a tu mascota','Dale de comer al menos una vez al día. Si está bien alimentada y juegas con ella, te da +5% de monedas. Si pasan 3 días sin comer, se va (el perro y el gato se escapan; al bebé se lo lleva la abuela) y hay que adoptar otra vez.')
  +R('👑','VIP','VIP de 30 días (US$4.99): +10% XP, 1 entrada difícil extra al día, 3 gemas diarias, Aura VIP para siempre y 👑 junto a tu nombre. No da más daño ni ayuda en duelos. No se renueva solo: cada compra suma 30 días. Está en Más → VIP.')
  +R('💛','Apoya al creador','En Más → Apoya al creador puedes dejar un aporte voluntario (US$1.99, 4.99 o 9.99). Tu nombre sale en el Muro de apoyo y ganas el título 💛 Apoya la ciudad.')
  +R('📢','Anúnciate','¿Tienes un negocio? En Más → Anúnciate en la ciudad mandas tu solicitud para salir en los carteles de la plaza. No pagas nada hasta que @o_nlycrash te contacte.')
  +R('⏳','Estelas de temporada','Cada semana se vende una estela distinta (nieve, regalos, dorada o fantasma) y solo esa semana. Búscala en Tienda → Estelas.')
  +R('⚔️','Duelos parejos','En los duelos contra otros jugadores el daño de las armas y la armadura se empareja: gana el que juega mejor, no el que pagó más.')
  +R('📺','Videos de @o_nlycrash','En la plaza hay un cartel rosa: acércate y toca para ver los últimos videos de TikTok e Instagram sin salir del juego (también en Más → Mis videos). Para dar like o comentar, ábrelos en la app.')
  +R('📰','Novedades','En Más → Novedades ves lo reciente y, en la pestaña Próximamente, lo que viene en las siguientes actualizaciones.')
  +R('🔄','Actualizaciones','Cuando sale una versión nueva del juego te aparece un aviso arriba con 5 minutos de cuenta regresiva para que termines lo que estás haciendo. Si estás en una mazmorra o un partido, espera a que termines. Tu progreso se guarda antes de actualizar.')
  +R('🎵','Música y sonidos','Cada lugar tiene su música y sus sonidos de ambiente: la ciudad de día y de noche, la lluvia, tu casa, el estadio, cada mazmorra y cada mundo. Los jefes rugen, se ríen o susurran. Ajusta el volumen de la música y de los efectos por separado en Más → Pantalla.')
  +R('🌐','Idiomas','El juego está en español, inglés y portugués: cámbialo en la pantalla de inicio o en Más → Pantalla. En el chat, cada quien lee los mensajes en su idioma; toca "ver original" para ver lo que escribió la otra persona.')
  +R('🐞','Reporta problemas','Toca el 🐞 (abajo a la izquierda) o Más → Reportar un problema. Si @o_nlycrash confirma el bug, te llega un premio: 150, 300 o 600 monedas según qué tan grave sea (máximo 3 por semana). El primero que reporta un bug es el que cobra.')
 if(tab==='mazmorras')h+=R('🎟️','Entradas difíciles','Las Mazmorras II y el modo Pesadilla tienen 3 entradas gratis al día. Para entrar otra vez usas 1 💎 Gema (salen de enemigos élite, del Jefe Mundial y de la tienda del día).')
  +R('🔦','Expansión: Turno de Noche','Expansión de pago (US$7.99, o US$5.99 si tienes el pase). 5 pisos del Sanatorio, cada uno con una regla: no corras, no te veas en los espejos, no contestes si oyes tu nombre, quédate quieto cuando se apague la luz. Arriba está La Enfermera Sin Rostro. Premios que solo existen ahí: Linterna sagrada (piso 1), Bisturí maldito (piso 3), Uniforme de vigilante (piso 4), el bicho Sombrita y el título "Sobreviví al Turno" (piso 5). Las armas sirven en todo el juego; en los duelos sus efectos se debilitan.')
 if(tab==='pase')h+=R('📈','Cómo avanza','Puntos del pase: misión diaria +120, las 3 del día +150 extra, misión semanal +600, entrar cada día +60, cada mazmorra completada +20 y ayudar contra el Jefe Mundial +100. Cada nivel del pase pide 1,800 puntos.')
  +R('🎟️','Pase+ y salto','El Pase+ (US$9.99) trae el pase premium y 10 niveles desbloqueados de una vez. Si ya tienes el pase, el Salto de 10 niveles cuesta US$4.99.')
 if(tab==='ciudad')h+=R('🔥','Ofertas','En Tienda → Monedas: Paquete de inicio (US$1.99, una sola vez: 2,000 monedas, Guadaña, 2 huevos, 5 pociones y 3 súper golosinas), XP doble por 1 día (US$1.99) o 7 días (US$4.99), y el Pase+. Si eres menor de edad, pide permiso a un adulto.')
 return h}}
NEWS.unshift(['2026-12-01','⚖️ Gran actualización',['Primera misión al entrar: directo a las Cloacas.','Subir de nivel después del 10 ahora pide más XP: el nivel 100 es la meta de la temporada.','Tu poder y el poder recomendado de cada mazmorra: el equipo importa más que nunca.','3 entradas al día a Mazmorras II y Pesadilla (más con gemas).','El pase avanza con misiones, mazmorras y el Jefe Mundial.','Invita a tus amigos, premios por reportar bugs y ofertas nuevas en la tienda.','🌐 El juego ahora está en inglés y portugués, y el chat se traduce solo al idioma de cada quien.','🎵 Música y sonidos de ambiente para cada lugar, voces de los jefes y volumen de música y efectos por separado (Más → Pantalla).','👑 VIP, Muro de apoyo, carteles de negocios en la plaza y estelas de temporada.','🏠 Casas útiles: dormir, entrenar, alquimia y forja de armaduras (+1 a +5) y fiestas. Casa Grande por 30 días con monedas o Mansión para siempre; muñeco, yunque y alquimia por 30 días con monedas o para siempre con el Taller permanente.','🐾 Las mascotas necesitan comer: si las cuidas te dan +5% de monedas; si pasan 3 días sin comer, se van.','⚔️ Duelos parejos: en los duelos el equipo se empareja.']]);

/* ======================= v92: IDIOMAS (español, inglés, portugués) Y CHAT TRADUCIDO ======================= */
// Todo el juego se escribe en español. Para inglés y portugués, cada texto que aparece en pantalla se traduce
// una sola vez (servidor "traducir", que lo guarda para todos) y queda guardado también en este aparato.
const LANGS={es:'Español',en:'English',pt:'Português'},LANGN={es:'español',en:'inglés',pt:'portugués',fr:'francés',it:'italiano',de:'alemán'};
let LANG=(()=>{try{const v=localStorage.getItem('oc_lang');if(v&&LANGS[v])return v}catch(e){}const n=String(navigator.language||'es').slice(0,2).toLowerCase();return LANGS[n]?n:'en'})();
try{document.documentElement.lang=LANG}catch(e){}
function setLang(l){if(!LANGS[l])return;try{localStorage.setItem('oc_lang',l)}catch(e){}location.reload()}
const TRC=(()=>{try{return JSON.parse(localStorage.getItem('oc_tr_'+LANG)||'{}')}catch(e){return{}}})();
let trSaveT=0;const trSave=()=>{clearTimeout(trSaveT);trSaveT=setTimeout(()=>{try{localStorage.setItem('oc_tr_'+LANG,JSON.stringify(TRC))}catch(e){}},1500)};
// los números se cambian por marcas (7310, 7311…) para que "Tienes 500 monedas" y "Tienes 80 monedas" sean el mismo texto
const trNorm=t=>{const nums=[];const k=t.replace(/\d[\d,.]*/g,m=>{nums.push(m);return String(7310+nums.length-1)});return{k,nums}};
const trDenorm=(t,nums)=>{let o=String(t);nums.forEach((n,i)=>{o=o.split(String(7310+i)).join(n)});return o};
const ES_RX=/[a-záéíóúñ]{3}/i;let NOTR=0;
const trQ=new Map();let trBusy=false,trFail=0;
function trAsk(k,node){if(!trQ.has(k))trQ.set(k,new Set());if(node)trQ.get(k).add(node);trKick()}
function trKick(){if(trBusy||!trQ.size||trFail>4)return;trBusy=true;setTimeout(trFlush,500)}
async function trFlush(){const keys=[...trQ.keys()].slice(0,100);const waiting=keys.map(k=>[k,trQ.get(k)]);keys.forEach(k=>trQ.delete(k));
 try{const r=await httpsCallable(fns,'traducir')({t:keys,to:LANG});(r.data||[]).forEach((o,i)=>{if(o&&o.t!=null)TRC[keys[i]]=o.t});trSave();trFail=0;
  waiting.forEach(([k,set])=>set&&set.forEach(n=>{try{if(n.isConnected&&n.__trk===k)trNode(n,1)}catch(e){}}))}
 catch(e){trFail++}finally{trBusy=false;if(trQ.size)setTimeout(trKick,trFail?4000*trFail:300)}}
function trSkip(n){const el=n.nodeType===1?n:n.parentElement;return !el||!!el.closest('[data-notr],[data-trh],script,style,textarea,#dbgbox')}
// párrafos con negritas, etc.: se traducen completos (con sus etiquetas) para que la frase quede bien
const INL=new Set(['B','I','EM','STRONG','BR','SPAN','SMALL','U']);
function trRichOk(el){if(!el.children.length||el.id||el.closest('[data-notr],[data-trh]'))return false;const h=el.innerHTML;if(h.length>700||!ES_RX.test(el.textContent))return false;
 for(const c of el.querySelectorAll('*')){if(!INL.has(c.tagName)||c.id||[...c.attributes].some(a=>a.name!=='style'&&a.name!=='class'))return false}return true}
const TRH=(()=>{try{return JSON.parse(localStorage.getItem('oc_trh_'+LANG)||'{}')}catch(e){return{}}})();let trhT=0;const trhQ=new Map();let trhBusy=false;
function trRich(el){const h=el.innerHTML,{k,nums}=trNorm(h);if(el.__trhOut===h)return;el.setAttribute('data-trh','1');const hit=TRH[k];if(hit!=null){const o=trDenorm(hit,nums);el.__trhOut=o;el.innerHTML=o;return}
 if(!trhQ.has(k))trhQ.set(k,[]);trhQ.get(k).push([el,h,nums]);if(!trhBusy){trhBusy=true;setTimeout(trhFlush,450)}}
async function trhFlush(){const ks=[...trhQ.keys()].slice(0,60),W=ks.map(k=>trhQ.get(k));ks.forEach(k=>trhQ.delete(k));
 try{const r=await httpsCallable(fns,'traducir')({t:ks,to:LANG,html:true});(r.data||[]).forEach((o,i)=>{if(!o)return;TRH[ks[i]]=o.t;W[i].forEach(([el,h,nums])=>{if(el.isConnected&&el.innerHTML===h){const out=trDenorm(o.t,nums);el.__trhOut=out;el.innerHTML=out}})});clearTimeout(trhT);trhT=setTimeout(()=>{try{localStorage.setItem('oc_trh_'+LANG,JSON.stringify(TRH))}catch(e){}},1500)}
 catch(e){W.forEach(w=>w.forEach(([el])=>el.removeAttribute('data-trh')))}finally{trhBusy=false;if(trhQ.size)setTimeout(trhFlush,800)}}
function trNode(n,again){if(LANG==='es')return;const raw=n.nodeValue;if(!raw||n.__trOut===raw||!ES_RX.test(raw)||trSkip(n))return;
 const core=raw.trim();if(core.length>600)return;const{k,nums}=trNorm(core);n.__trk=k;const hit=TRC[k];
 if(hit!=null){const out=raw.replace(core,trDenorm(hit,nums));n.__trOut=out;if(out!==raw)n.nodeValue=out}else if(!again)trAsk(k,n)}
function trAttr(el){if(LANG==='es'||trSkip(el))return;['placeholder','title'].forEach(a=>{const v=el.getAttribute&&el.getAttribute(a);if(!v||!ES_RX.test(v)||el['__tr_'+a]===v)return;const{k,nums}=trNorm(v.trim());const hit=TRC[k];if(hit!=null){const o=trDenorm(hit,nums);el['__tr_'+a]=o;el.setAttribute(a,o)}else trAsk(k,null)})}
function trWalk(root){if(!root)return;if(root.nodeType===3){trNode(root);return}if(root.nodeType!==1)return;
 if(root.matches&&root.matches('.cm'))chatTrEl(root);root.querySelectorAll&&root.querySelectorAll('.cm').forEach(chatTrEl);
 if(trSkip(root))return;if(LANG!=='es'){if(trRichOk(root))trRich(root);root.querySelectorAll&&root.querySelectorAll('p,h1,h2,h3,li,label,button,div,span').forEach(e=>{if(trRichOk(e))trRich(e)})}trAttr(root);root.querySelectorAll&&root.querySelectorAll('[placeholder],[title]').forEach(trAttr);
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode()))trNode(t)}
new MutationObserver(ms=>{ms.forEach(m=>{if(m.type==='characterData'){if(LANG!=='es')trNode(m.target)}else m.addedNodes.forEach(n=>{if(LANG!=='es')trWalk(n);else if(n.nodeType===1){if(n.matches&&n.matches('.cm'))chatTrEl(n);n.querySelectorAll&&n.querySelectorAll('.cm').forEach(chatTrEl)}})})}).observe(document.body,{subtree:true,childList:true,characterData:true});
if(LANG!=='es'){setTimeout(()=>trWalk(document.body),300);
 // textos dibujados (letreros de edificios, números, globos de NPC): se usan los ya traducidos y los que faltan se piden
 const cvCache=new Map();const cvTr=t=>{if(NOTR||typeof t!=='string')return t;let o=cvCache.get(t);if(o!==undefined)return o;if(t.length<3||!ES_RX.test(t)){if(cvCache.size<3000)cvCache.set(t,t);return t}const{k,nums}=trNorm(t.trim());const hit=TRC[k];if(hit!=null){o=t.replace(t.trim(),trDenorm(hit,nums));cvCache.set(t,o);return o}if(t.length<80)trAsk(k,null);return t};
 setInterval(()=>cvCache.clear(),15000);
 const P=CanvasRenderingContext2D.prototype,_f=P.fillText,_s=P.strokeText,_m=P.measureText;P.fillText=function(t,...a){return _f.call(this,cvTr(t),...a)};P.strokeText=function(t,...a){return _s.call(this,cvTr(t),...a)};P.measureText=function(t){return _m.call(this,cvTr(t))};
 {const _sd=sayDraw;sayDraw=function(c,x,y,u){const pl=!/^v[nm]/.test(String(u));if(pl)NOTR++;try{return _sd(c,x,y,u)}finally{if(pl)NOTR--}}}}
// ---------- chat: cada quien lee los mensajes en su idioma (con "ver original") ----------
const SW={es:'el la de que y en los se no por con para una es mi te qué como hola yo tu pero ya si más muy bien gracias jaja vamos quien donde soy estoy eres alguien quiero tengo hay'.split(' '),
 en:'the and you is are to of in it i my what how hello hi yes please thanks lol we this that with for do can who where im dont want have there anyone'.split(' '),
 pt:'você voce não nao eu é um obrigado oi olá sim muito tudo bem está meu minha kkk kkkk tá ta quero tenho alguém cadê'.split(' ')};
function looksLang(t){const w=String(t).toLowerCase().replace(/[^a-záéíóúñãõçêâô\s]/g,' ').split(/\s+/).filter(Boolean);if(!w.length)return'?';const sc={es:0,en:0,pt:0};w.forEach(x=>{for(const l in SW)if(SW[l].includes(x))sc[l]++});const best=Object.entries(sc).sort((a,b)=>b[1]-a[1]);if(!best[0][1])return'';return best[0][1]>best[1][1]?best[0][0]:''}
const CTR=(()=>{try{return JSON.parse(localStorage.getItem('oc_ctr_'+LANG)||'{}')}catch(e){return{}}})();let ctrT=0;
const chatQ=new Map();let chatBusy=false;
function chatTrEl(el){if(!el||el.__ct)return;el.__ct=1;const m=el.dataset.m||'';if(!m||!/[a-záéíóúñ]{2}/i.test(m))return;const g=looksLang(m);if(g===LANG||g==='?')return;if(g===''&&LANG==='es')return;
 const c=CTR[m];if(c){chatShow(el,c);return}if(!chatQ.has(m))chatQ.set(m,[]);chatQ.get(m).push(el);if(!chatBusy){chatBusy=true;setTimeout(chatFlush,400)}}
async function chatFlush(){const ms=[...chatQ.keys()].slice(0,40),els=ms.map(m=>chatQ.get(m));ms.forEach(m=>chatQ.delete(m));
 try{const r=await httpsCallable(fns,'traducir')({t:ms,to:LANG});(r.data||[]).forEach((o,i)=>{if(!o)return;CTR[ms[i]]=o;els[i].forEach(el=>chatShow(el,o))});clearTimeout(ctrT);ctrT=setTimeout(()=>{try{const ks=Object.keys(CTR);if(ks.length>400)ks.slice(0,ks.length-400).forEach(k=>delete CTR[k]);localStorage.setItem('oc_ctr_'+LANG,JSON.stringify(CTR))}catch(e){}},1500)}catch(e){}
 finally{chatBusy=false;if(chatQ.size)setTimeout(chatFlush,1500)}}
function chatShow(el,o){if(!o||!o.t||o.l===LANG||o.t.trim().toLowerCase()===String(el.dataset.m).trim().toLowerCase()||!el.isConnected)return;const orig=el.dataset.m,ln=LANGN[o.l]||o.l||'';
 const lab={es:['traducido del ','ver original','ver traducción'],en:['translated from ','see original','see translation'],pt:['traduzido do ','ver original','ver tradução']}[LANG];
 const draw=tr=>{el.innerHTML='';el.append(document.createTextNode(tr?o.t:orig));const s=document.createElement('div');s.style.cssText='font-size:10px;opacity:.65;cursor:pointer;margin-top:2px';s.textContent='🌐 '+(tr?lab[0]+(LANG==='es'?ln:(o.l||'?').toUpperCase())+' · '+lab[1]:lab[2]);s.onclick=ev=>{ev.stopPropagation();draw(!tr)};el.append(s)};draw(true)}
// selector de idioma: en la pantalla de inicio y en Más → Pantalla
function langPicker(){return '<div class="row" style="gap:6px;flex-wrap:wrap;justify-content:center;margin-top:6px" data-notr>'+Object.entries(LANGS).map(([k,v])=>'<button class="opt'+(k===LANG?' sel':'')+'" data-lang="'+k+'">'+({es:'🇲🇽',en:'🇺🇸',pt:'🇧🇷'}[k])+' '+v+'</button>').join('')+'</div>'}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lang]');if(b&&b.dataset.lang!==LANG)setLang(b.dataset.lang)});
(()=>{const intro=$('#s-intro');if(intro){const d=document.createElement('div');d.innerHTML=langPicker();d.style.marginTop='10px';(intro.querySelector('.card')||intro.firstElementChild||intro).append(d)}})();
{const _os=openScreen;openScreen=function(){_os();try{const h=document.createElement('div');h.innerHTML='<div class="lbl">🌐 Idioma / Language / Idioma</div>'+langPicker()+'<p class="soft" style="font-size:11px;text-align:center" data-notr>English and Português are translated automatically · Inglês e português são traduzidos automaticamente</p>';const sh=$('#sheet');(sh.querySelector('.sheet-body')||sh).append(h)}catch(e){}}}

/* ======================= v92: MÚSICA Y SONIDOS POR LUGAR (todo sintetizado con código, sin archivos ni costo) ======================= */
// Un "director" mira dónde estás (ciudad de día/noche, lluvia, casa, estadio, cada mazmorra, cada mundo, terror, jefes, apagón, Navidad)
// y elige el tema musical y los sonidos de ambiente. Los jefes rugen, ríen, chillan o susurran según quiénes son.
const VOL=(()=>{let v={m:1,s:1};try{v=Object.assign(v,JSON.parse(localStorage.getItem('oc_vol')||'{}'))}catch(e){}return v})();
window.__sfxV=VOL.s;
function volSet(k,x){VOL[k]=Math.max(0,Math.min(1,x));try{localStorage.setItem('oc_vol',JSON.stringify(VOL))}catch(e){}window.__sfxV=VOL.s;if(musGain&&ac)musGain.gain.setTargetAtTime(musOn?.36*VOL.m:0,ac.currentTime,.2);if(AMB.g&&ac)AMB.g.gain.setTargetAtTime(.55*VOL.s,ac.currentTime,.2)}
// escalas (semitonos desde la raíz)
const SC={may:[0,2,4,5,7,9,11],men:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],fri:[0,1,3,5,7,8,10],frd:[0,1,4,5,7,8,10],pen:[0,2,4,7,9],penm:[0,3,5,7,10],cro:[0,1,2,3,4,5,6,7,8,9,10,11]};
// temas: bpm, raíz MIDI, escala, progresión (grados), pad, bajo, melodía, batería (k=bombo, s=caja, h=platillo, c=metal), extras
const TH={
 dia:{bpm:84,r:60,sc:'may',pr:[0,5,3,4],pad:['triangle',.045],bass:['sine',.15,[0,4]],lead:['sine',.045,.7],dr:{h:[1,3,5,7]}},
 noche:{bpm:66,r:57,sc:'men',pr:[0,5,3,6],pad:['triangle',.04],bass:['sine',.12,[0]],lead:['sine',.035,.4],bell:.03,dr:{}},
 lluvia:{bpm:72,r:57,sc:'dor',pr:[0,3,4,0],pad:['triangle',.04],bass:['sine',.12,[0,6]],lead:['triangle',.03,.45],dr:{h:[2,6]}},
 navidad:{bpm:100,r:62,sc:'may',pr:[0,3,4,0],pad:['triangle',.04],bass:['sine',.13,[0,4]],lead:['square',.022,.9],bell:.045,dr:{h:[0,2,4,6]},jingle:1},
 casa:{bpm:76,r:63,sc:'may',pr:[0,5,1,4],pad:['sine',.05],bass:['sine',.14,[0,3,5]],lead:['triangle',.035,.5],dr:{k:[0,5],h:[2,6]},seventh:1},
 estadio:{bpm:128,r:62,sc:'may',pr:[0,4,5,3],pad:['sawtooth',.015],bass:['square',.06,[0,2,4,6]],lead:['square',.025,.8],dr:{k:[0,4],s:[2,6],h:[0,1,2,3,4,5,6,7]}},
 apagon:{bpm:58,r:45,sc:'cro',pr:[0,1,0,6],pad:['sawtooth',.012],bass:['sine',.18,[0]],lead:null,dr:{},heart:1},
 cloaca:{bpm:72,r:45,sc:'men',pr:[0,5,6,4],pad:['sawtooth',.012],bass:['triangle',.08,[0,4]],lead:['sine',.03,.35],dr:{k:[0,4]}},
 mina:{bpm:80,r:47,sc:'dor',pr:[0,3,0,6],pad:['triangle',.03],bass:['square',.05,[0,3,4]],lead:['triangle',.03,.4],dr:{k:[0,4],c:[2,6]}},
 boveda:{bpm:96,r:50,sc:'dor',pr:[1,4,0,5],pad:['triangle',.035],bass:['triangle',.11,[0,2,4,6]],lead:['sine',.04,.6],dr:{h:[1,3,5,7],s:[4]},swing:.18,seventh:1},
 pantano:{bpm:66,r:43,sc:'fri',pr:[0,1,0,6],pad:['sawtooth',.012],bass:['sine',.12,[0,5]],lead:['triangle',.03,.3],dr:{k:[0]}},
 volcan:{bpm:104,r:40,sc:'frd',pr:[0,1,0,5],pad:['sawtooth',.02],bass:['sawtooth',.06,[0,1,2,4,5,6]],lead:['square',.02,.4],dr:{k:[0,3,4],s:[2,6]}},
 cripta:{bpm:60,r:48,sc:'men',pr:[0,3,4,0],pad:['square',.02],bass:['sine',.13,[0]],lead:['square',.018,.35],dr:{},organ:1},
 glaciar:{bpm:64,r:62,sc:'pen',pr:[0,3,4,1],pad:['sine',.04],bass:['sine',.1,[0]],lead:['sine',.04,.5],bell:.05,dr:{}},
 abismo:{bpm:56,r:41,sc:'cro',pr:[0,6,1,5],pad:['sawtooth',.016],bass:['sine',.15,[0]],lead:['sine',.03,.25],dr:{k:[0]},detune:1},
 torre:{bpm:112,r:52,sc:'men',pr:[0,5,3,4],pad:['triangle',.03],bass:['square',.05,[0,2,4,6]],lead:['square',.022,.85],dr:{k:[0,4],h:[2,6]},arp:1},
 bosque:{bpm:90,r:62,sc:'pen',pr:[0,3,4,0],pad:['triangle',.035],bass:['sine',.12,[0,4]],lead:['sine',.045,.6],dr:{h:[2,6]}},
 desierto:{bpm:92,r:52,sc:'frd',pr:[0,1,0,6],pad:['triangle',.03],bass:['triangle',.1,[0,3,5]],lead:['sawtooth',.018,.55],dr:{k:[0,3],s:[5]}},
 hielo:{bpm:70,r:64,sc:'pen',pr:[0,4,3,1],pad:['sine',.04],bass:['sine',.1,[0]],lead:['sine',.04,.5],bell:.05,dr:{}},
 isla:{bpm:112,r:55,sc:'may',pr:[0,4,0,4],pad:['square',.015],bass:['triangle',.11,[0,3,6]],lead:['square',.025,.75],dr:{k:[0,3,6],h:[1,4,7]},six:1},
 corazon:{bpm:62,r:43,sc:'cro',pr:[0,1,6,5],pad:['sawtooth',.018],bass:['sine',.15,[0]],lead:['sine',.03,.3],dr:{k:[0,4]},detune:1},
 terror:{bpm:52,r:57,sc:'cro',pr:[0,6,1,0],pad:['sine',.02],bass:['sine',.14,[0]],lead:['sine',.03,.22],dr:{},musicbox:1,heart:1},
 zona:{bpm:120,r:45,sc:'men',pr:[0,0,5,6],pad:['sawtooth',.014],bass:['sawtooth',.05,[0,1,2,3,4,5,6,7]],lead:null,dr:{k:[0,4],s:[2,6]}},
 arena:{bpm:124,r:57,sc:'men',pr:[0,5,3,4],pad:['sawtooth',.016],bass:['square',.06,[0,2,4,6]],lead:['square',.025,.8],dr:{k:[0,2,4,6],s:[2,6],h:[1,3,5,7]}},
 mundial:{bpm:120,r:45,sc:'men',pr:[0,5,6,4],pad:['sawtooth',.022],bass:['sawtooth',.06,[0,1,2,3,4,5,6,7]],lead:['square',.03,.9],dr:{k:[0,2,4,6],s:[2,6]},choir:1}};
// dónde estás → tema y ambiente
function musWhere(){const d=DG;
 if(typeof FUT!=='undefined'&&FUT)return['estadio','crowd'];
 if(typeof pk!=='undefined'&&pk)return['estadio','crowd'];
 if(d){const D=d.D,boss=d.en&&d.en.some(e=>(EN[e.k]||{}).boss&&e.hp>0);let t='cloaca',a='';
  if(D.dlc||D.horror){t='terror';a='hosp'}else if(d.pb||D.duel){t='arena'}else if(D.waves){t='zona';a='wind'}else if(D.tower){t='torre'}else if(d.gt){t=({bosque:'bosque',mina:'mina',cueva:'cloaca'})[D.gt&&D.gt.z]||'mina';a=t==='bosque'?'birds':'drip'}
  else if(D.world){t=D.world;a=({bosque:'birds',desierto:'wind',hielo:'wind',isla:'waves',corazon:'void'})[D.world]||''}
  else{const id=String(D.id||'').replace(/^x_/,'');t=TH[id]?id:'cloaca';a=({cloaca:'drip',mina:'drip',pantano:'bubble',volcan:'fire',cripta:'wind',glaciar:'wind',abismo:'void'})[id]||''}
  return[t,a,boss]}
 if($('#room')&&M.classList.contains('on'))return['casa','fire'];
 if(typeof APG!=='undefined'&&APG.on)return['apagon','wind'];
 if(typeof wbActive==='function'&&wbActive())return['mundial',''];
 const w=(typeof weatherNow==='function'?weatherNow()[0]:'sol');
 if(typeof isXmas==='function'&&isXmas()&&LIGHT>.35)return['navidad',w==='nieve'?'wind':''];
 if(w==='lluvia'||w==='tormenta')return['lluvia','rain'];
 return[LIGHT<.45?'noche':'dia',LIGHT<.45?'night':'birds']}
let M2={t:'',boss:false,step:0,since:0};
function mus2Tick(){const[w,amb,boss]=musWhere();ambSet(amb);if(w!==M2.t||!!boss!==M2.boss){if(boss&&!M2.boss)stinger('boss');M2.t=w;M2.boss=!!boss;M2.step=0;musNext=Math.max(musNext,ac.currentTime+.08)}
 const T=TH[w]||TH.dia,bpm=T.bpm*(boss?1.12:1),spb=60/bpm/2,n=T.six?6:8;const deg=(i)=>{const sc=SC[T.sc];const o=Math.floor(i/sc.length);return T.r+sc[((i%sc.length)+sc.length)%sc.length]+12*o};
 while(musNext<ac.currentTime+.4){let t=musNext;const st=M2.step%n,bar=Math.floor(M2.step/n)%4,root=T.pr[bar];if(T.swing&&st%2)t+=spb*T.swing;
  if(st===0&&T.pad){const ch=[deg(root),deg(root+2),deg(root+4)].concat(T.seventh?[deg(root+6)]:[]);ch.forEach(m=>{musNote(hz(m),t,spb*n,T.pad[0],T.pad[1]*(boss?1.2:1));if(T.detune)musNote(hz(m)*1.007,t,spb*n,T.pad[0],T.pad[1]*.7)});if(T.organ)musNote(hz(deg(root)-12),t,spb*n,'square',.02);if(T.choir||boss)musNote(hz(deg(root+4)+12),t,spb*n,'sine',.02)}
  if(T.bass&&T.bass[2].includes(st))musNote(hz(deg(root)-24+(T.bass[2].length>4&&st%4===2?7:0)),t,spb*1.6,T.bass[0],T.bass[1]);
  if(T.lead&&(T.arp?true:[0,3,5,6].includes(st))&&Math.random()<T.lead[2]*.7){const i=T.arp?root+[0,2,4,7][st%4]:root+[0,2,4,5,7][(st+M2.step)%5];musNote(hz(deg(i)+12),t,spb*(T.arp?.9:1.6),T.lead[0],T.lead[1])}
  if(T.bell&&st===0&&Math.random()<.6)musNote(hz(deg(root+7)+24),t+spb*2,spb*6,'sine',T.bell);
  if(T.musicbox&&(st===0||st===3||st===5)&&Math.random()<.8)musNote(hz(deg(root+[4,7,9][st%3])+24)*(1+(Math.random()-.5)*.02),t,spb*3,'sine',.035);
  if(T.jingle&&st%2===0)musJingle(t);
  const D=T.dr||{},bd=boss?{k:[0,4],s:[2,6],h:[1,3,5,7]}:D;
  if((bd.k||[]).includes(st))musKick(t,boss?.2:.15);if((bd.s||[]).includes(st))musSnare(t,.05);if((bd.h||[]).includes(st))musHat(t,.025);if((D.c||[]).includes(st))musNote(1800+Math.random()*600,t,.06,'square',.02);
  if(T.heart&&st===0){musKick(t,.2);musKick(t+.22,.14)}
  musNext+=spb;M2.step++}}
function musKick(t,v){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.14);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g).connect(musGain);o.start(t);o.stop(t+.22)}
function musSnare(t,v){const n=ac.sampleRate*.12,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=1800;g.gain.value=v;s.buffer=b;s.connect(f).connect(g).connect(musGain);s.start(t)}
function musJingle(t){for(let i=0;i<3;i++)musHat(t+i*.03,.03)}
// golpes de música para momentos: jefe aparece, ganaste, perdiste
function stinger(k){if(!ac||!musGain||!musOn)return;const t=ac.currentTime+.02;
 if(k==='boss'){[0,3,6].forEach((x,i)=>musNote(hz(45+x),t+i*.09,1.2,'sawtooth',.05));musKick(t,.4);musSnare(t+.27,.15)}
 if(k==='win'){[0,4,7,12,16].forEach((x,i)=>musNote(hz(72+x),t+i*.09,.5,'triangle',.07))}
 if(k==='lose'){[7,6,5,0].forEach((x,i)=>musNote(hz(55+x),t+i*.22,.6,'sawtooth',.03))}}
// ---------- ambiente: lluvia, viento, goteras, burbujas, fuego, pájaros, olas, vacío, hospital, multitud ----------
const AMB={k:'',g:null,src:null,f:null,lfo:null,t:0};
function noiseBuf(sec){const n=ac.sampleRate*sec,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=w*.5+l*3}return b}
function ambSet(k){if(!ac)return;if(!AMB.g){AMB.g=ac.createGain();AMB.g.gain.value=.55*VOL.s;AMB.g.connect(ac.destination);AMB.nb=noiseBuf(3);setInterval(ambTick,250)}
 if(k===AMB.k)return;AMB.k=k;if(AMB.src){try{AMB.vg.gain.setTargetAtTime(0,ac.currentTime,.4);const s=AMB.src;setTimeout(()=>{try{s.stop()}catch(e){}},1500)}catch(e){}AMB.src=null}
 const cfg={rain:['bandpass',1400,.5,.09],wind:['lowpass',500,1,.08],void:['lowpass',180,1,.1],hosp:['lowpass',260,1,.05],crowd:['bandpass',900,1.2,.05],waves:['lowpass',700,1,.07],fire:['bandpass',3000,.8,.02],night:['highpass',5000,1,.012]}[k];if(!cfg)return;
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),vg=ac.createGain();s.buffer=AMB.nb;s.loop=true;f.type=cfg[0];f.frequency.value=cfg[1];f.Q.value=cfg[2];vg.gain.value=0;vg.gain.setTargetAtTime(cfg[3],ac.currentTime,.8);s.connect(f).connect(vg).connect(AMB.g);s.start();AMB.src=s;AMB.f=f;AMB.vg=vg}
function ambPing(f0,f1,d,type,v){const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AMB.g);o.start(t);o.stop(t+d+.05)}
function ambTick(){if(!ac||document.hidden||VOL.s<=0)return;const k=AMB.k,r=Math.random(),t=ac.currentTime;
 if(AMB.f&&(k==='wind'||k==='waves'||k==='void'))AMB.f.frequency.setTargetAtTime((k==='void'?140:k==='waves'?500:350)+Math.sin(t*(k==='waves'?.5:.3))*(k==='void'?60:250),t,.5);
 if(k==='drip'&&r<.12)ambPing(1200+Math.random()*800,500,.18,'sine',.05);
 if(k==='bubble'&&r<.18)ambPing(200+Math.random()*200,700+Math.random()*300,.15,'sine',.04);
 if(k==='fire'&&r<.35)ambPing(2500+Math.random()*2000,800,.03,'square',.012);
 if((k==='birds'||k==='night')&&r<(k==='birds'?.08:.04)){const b=k==='birds'?2400+Math.random()*1500:4200;for(let i=0;i<(k==='birds'?3:2);i++)setTimeout(()=>ambPing(b,b*1.3,.08,'sine',.02),i*110)}
 if(k==='hosp'&&r<.03)ambPing(90,60,1.4,'sine',.05);
 if(k==='crowd'&&r<.02)ambPing(500,900,.7,'sawtooth',.012)}
// ---------- voces de los jefes: rugido, risa, chillido, gruñido o susurro (sin créditos) ----------
function bossKind(k){const E=EN[k]||{};if(/n_|acechador|enfermera/.test(k)||E.stalk)return'whisper';if(/lic|liche|mago|croupier|bruj|reina|novia/.test(k))return'laugh';if(/n_novia|harpia|sirena|fenix|grito/.test(k)||E.erratic)return'screech';if((E.r||40)>=56||/devorador|golem|yeti|coloso|hidra|magmor/.test(k))return'roar';return'growl'}
function bossVoice(k,big){if(!ac)return;const v=Math.min(1,VOL.s)*(big?1.2:1);if(v<=0)return;const out=ac.destination,t=ac.currentTime+.02,E=EN[k]||{},p=Math.max(.6,Math.min(1.6,55/(E.r||50)));const kind=bossKind(k);
 const nz=(d)=>{const s=ac.createBufferSource();s.buffer=AMB.nb||(AMB.nb=noiseBuf(3));return s};
 if(kind==='roar'||kind==='growl'){const o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain();const f0=(kind==='roar'?110:80)*p,d=kind==='roar'?1.4:1.1;
  o.type='sawtooth';o2.type='square';o.frequency.setValueAtTime(f0*1.4,t);o.frequency.exponentialRampToValueAtTime(f0*.6,t+d);o2.frequency.setValueAtTime(f0*.7,t);o2.frequency.exponentialRampToValueAtTime(f0*.35,t+d);
  lfo.frequency.value=kind==='roar'?24:32;lg.gain.value=f0*.15;lfo.connect(lg).connect(o.frequency);f.type='lowpass';f.frequency.setValueAtTime(1400,t);f.frequency.exponentialRampToValueAtTime(300,t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16*v,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(f);o2.connect(f);f.connect(g).connect(out);
  const s=nz(),nf=ac.createBiquadFilter(),ng=ac.createGain();nf.type='bandpass';nf.frequency.value=600*p;ng.gain.setValueAtTime(.12*v,t);ng.gain.exponentialRampToValueAtTime(.0001,t+d*.9);s.connect(nf).connect(ng).connect(out);
  [o,o2,lfo,s].forEach(x=>{x.start(t);x.stop(t+d+.1)});try{navigator.vibrate&&navigator.vibrate(kind==='roar'?[80,40,120]:60)}catch(e){}}
 else if(kind==='laugh'){for(let i=0;i<5;i++){const tt=t+i*.16,o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(210*p*(1-i*.05),tt);o.frequency.exponentialRampToValueAtTime(160*p*(1-i*.05),tt+.12);f.type='bandpass';f.frequency.value=800;f.Q.value=3;g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.18*v,tt+.02);g.gain.exponentialRampToValueAtTime(.0001,tt+.13);o.connect(f).connect(g).connect(out);o.start(tt);o.stop(tt+.15)}}
 else if(kind==='screech'){const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(1900*p,t);o.frequency.exponentialRampToValueAtTime(700*p,t+.8);g.gain.setValueAtTime(.06*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.85);o.connect(g).connect(out);o.start(t);o.stop(t+.9);
  const s=nz(),nf=ac.createBiquadFilter(),ng=ac.createGain();nf.type='highpass';nf.frequency.value=3000;ng.gain.setValueAtTime(.08*v,t);ng.gain.exponentialRampToValueAtTime(.0001,t+.6);s.connect(nf).connect(ng).connect(out);s.start(t);s.stop(t+.7)}
 else{const s=nz(),f=ac.createBiquadFilter(),g=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain();f.type='bandpass';f.frequency.value=2400;f.Q.value=4;lfo.frequency.value=6;lg.gain.value=.05*v;lfo.connect(lg).connect(g.gain);g.gain.setValueAtTime(.07*v,t);g.gain.linearRampToValueAtTime(.0001,t+1.8);s.connect(f).connect(g).connect(out);s.start(t);s.stop(t+1.9);lfo.start(t);lfo.stop(t+1.9);
  const o=ac.createOscillator(),og=ac.createGain();o.frequency.setValueAtTime(70,t);og.gain.setValueAtTime(.08*v,t);og.gain.exponentialRampToValueAtTime(.0001,t+1.6);o.connect(og).connect(out);o.start(t);o.stop(t+1.7)}}
// cada vez que un jefe dice su frase (al aparecer, a la mitad y casi muerto) suena su voz
{const _bs=bossSay;bossSay=function(g,e,t){const s0=e.sst|0;_bs(g,e,t);if((e.sst|0)>s0)try{bossVoice(e.k,(e.sst|0)===1)}catch(x){}}}
// ganar / perder
{const _er=endRun;endRun=function(why){const d=DG;const r=_er(why);try{if(d&&d.state==='end')stinger(why==='win'?'win':why==='dead'?'lose':'')}catch(e){}return r}}
// volumen de música y efectos (Más → Pantalla)
{const _os2=openScreen;openScreen=function(){_os2();try{const h=document.createElement('div');h.innerHTML='<div class="lbl">🔊 Sonido</div><div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center"><span>🎵 Música</span><input type="range" min="0" max="100" value="'+Math.round(VOL.m*100)+'" id="vo-m"><span id="vo-mv">'+Math.round(VOL.m*100)+'%</span></div><div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center"><span>💥 Efectos</span><input type="range" min="0" max="100" value="'+Math.round(VOL.s*100)+'" id="vo-s"><span id="vo-sv">'+Math.round(VOL.s*100)+'%</span></div>';const sh=$('#sheet');(sh.querySelector('.sheet-body')||sh).append(h);
 $('#vo-m').oninput=e=>{volSet('m',e.target.value/100);$('#vo-mv').textContent=e.target.value+'%';musicStart()};$('#vo-s').oninput=e=>{volSet('s',e.target.value/100);$('#vo-sv').textContent=e.target.value+'%';snd(700,.05)}}catch(e){}}}
setTimeout(()=>{try{if(musGain&&ac)musGain.gain.value=musOn?.36*VOL.m:0}catch(e){}},2000);

/* ======================= v92: VIP 30 DÍAS ======================= */
// cada compra queda en prem como vip_<hora>; los días se suman. Da comodidad y estilo, no poder para ganar duelos.
function vipEnd(){let end=0;(S.prem||[]).map(k=>/^vip_(\d+)$/.exec(k)).filter(Boolean).map(m=>+m[1]).sort((a,b)=>a-b).forEach(t=>{end=Math.max(end,t)+30*864e5});return end}
function vipOn(){return vipEnd()>Date.now()}
TRAIL.tr_vip=['Aura VIP','👑','vip'];
ACH.push(['vip1','VIP','Ten el VIP activo',s=>vipOn(),'👑 VIP']);
// 3 gemas diarias
function vipDaily(){if(!registered||!vipOn())return;const g=PG(),d=DAYN();if(((g.x2||{}).vg|0)===d)return;g.x2=Object.assign({},g.x2||{},{vg:d});const L=Object.assign({},S.loot||{});L.gema=(L.gema|0)+3;S.loot=L;scheduleSave();setTimeout(()=>toast('👑 VIP: ¡tus 3 💎 gemas de hoy!'),2000)}
setTimeout(vipDaily,9000);setInterval(vipDaily,10*60000);
function openVip(){const on=vipOn(),end=vipEnd();
 open('<span class="tag" style="background:linear-gradient(90deg,#ffc94d,#ff9f1c);color:#1c1328">👑 VIP</span><h2 style="margin-top:8px">Hazte VIP de la ciudad</h2>'+(on?'<p style="color:var(--mint);font-weight:800">✅ Tu VIP está activo · quedan '+Math.ceil((end-Date.now())/864e5)+' días</p>':'')
 +'<div class="rk">'+[['⭐','+10% de XP','En todo lo que da experiencia.'],['🎟️','1 entrada difícil extra al día','Mazmorras II y Pesadilla: 4 en vez de 3.'],['💎','3 gemas cada día','Llegan solas al entrar.'],['✨','Aura VIP','Una estela dorada que es tuya para siempre, aunque se acabe el VIP.'],['👑','Corona junto a tu nombre','En el chat y en la lista de conectados.']].map(x=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span style="font-size:22px">'+x[0]+'</span><span><b>'+x[1]+'</b><div class="soft" style="font-size:12px">'+x[2]+'</div></span></div>').join('')+'</div>'
 +'<p class="soft" style="font-size:12px">El VIP no te da más daño ni te hace ganar duelos: es comodidad y estilo. No se renueva solo: cuando quieras, compras otros 30 días y se suman. Si eres menor de edad, pide permiso a un adulto.</p><button class="btn" id="vp-b" style="width:100%;background:linear-gradient(90deg,#ffc94d,#ff9f1c);color:#1c1328">'+(on?'Sumar 30 días · US$4.99':'Hacerme VIP · US$4.99 por 30 días')+'</button>');
 $('#vp-b').onclick=e=>buyPack('vip',e.target)}

/* ======================= v92: ESTELAS DE TEMPORADA (una distinta cada semana) ======================= */
const LIMTR=['tr_nieve','tr_regalo','tr_dorado','tr_fantasma'];
Object.assign(TRAIL,{tr_nieve:['Estela de nieve','❄️','lim','1.99'],tr_regalo:['Estela de regalos','🎁','lim','1.99'],tr_dorado:['Estela dorada','✨','lim','1.99'],tr_fantasma:['Estela fantasma','👻','lim','1.99']});
const limNow=()=>LIMTR[Math.floor(Date.now()/6048e5)%4];
const limLeft=()=>{const ms=(Math.floor(Date.now()/6048e5)+1)*6048e5-Date.now(),d=Math.floor(ms/864e5);return d>0?'quedan '+d+' d':'quedan '+Math.ceil(ms/36e5)+' h'};
{const _td=trailDrawNoVis;trailDrawNoVis=function(g,A){const mine=A.filter(p=>p.k==='tr_vip'||LIMTR.includes(p.k)),rest=A.filter(p=>!(p.k==='tr_vip'||LIMTR.includes(p.k)));_td(g,rest);if(!mine.length)return;g.save();
 mine.forEach(p=>{const a=1-p.t/p.life;g.globalAlpha=a;const s=1.5*p.s;
  if(p.k==='tr_vip'){g.fillStyle=p.t<.3?'#fff3b0':'#ffc94d';star(g,p.x,p.y,5*s,2.2*s)}
  else if(p.k==='tr_nieve'){g.fillStyle='#ffffff';g.beginPath();g.arc(p.x+Math.sin(p.t*4+p.h)*4,p.y+p.t*12,3*s,0,7);g.fill()}
  else if(p.k==='tr_regalo'){g.font=Math.round(12*s)+'px sans-serif';g.textAlign='center';g.fillText('🎁',p.x,p.y)}
  else if(p.k==='tr_dorado'){g.fillStyle='hsl('+(40+Math.sin(p.h)*10)+',100%,'+(60+20*a)+'%)';star(g,p.x,p.y,4*s,1.6*s)}
  else if(p.k==='tr_fantasma'){g.fillStyle='rgba(220,235,255,.8)';g.beginPath();g.ellipse(p.x,p.y-p.t*14,5*s,7*s,0,0,7);g.fill();g.fillStyle='#1c1328';g.fillRect(p.x-2*s,p.y-p.t*14-2*s,1.2*s,1.6*s);g.fillRect(p.x+1*s,p.y-p.t*14-2*s,1.2*s,1.6*s)}});g.restore()}}
{const _ta=trailAura;trailAura=function(c,k,x,y){const C={tr_vip:'255,201,77',tr_nieve:'235,245,255',tr_regalo:'255,93,120',tr_dorado:'255,210,90',tr_fantasma:'200,215,255'}[k];if(!C)return _ta(c,k,x,y);const t=Date.now()/1000,r=26+Math.sin(t*3)*3;c.save();const gr=c.createRadialGradient(x,y-20,4,x,y-20,r+14);gr.addColorStop(0,'rgba('+C+',.35)');gr.addColorStop(1,'rgba('+C+',0)');c.fillStyle=gr;c.beginPath();c.arc(x,y-20,r+14,0,7);c.fill();c.restore()}}

/* ======================= v92: APOYA AL CREADOR (muro de apoyo) ======================= */
ACH.push(['apoyo1','Apoyó la ciudad','Apoya al creador con cualquier aporte',s=>(S.prem||[]).some(k=>k.startsWith('apoyo_')),'💛 Apoya la ciudad']);
async function openSupport(){open('<span class="tag">💛 APOYA AL CREADOR</span><h2 style="margin-top:8px">Ayuda a que la ciudad siga creciendo</h2><p>Todo lo que ves lo hace @o_nlycrash en sus ratos libres. Tu aporte paga el servidor y las ideas nuevas. A cambio, tu nombre queda en el <b>Muro de apoyo</b> de la plaza y ganas el título <b>💛 Apoya la ciudad</b>.</p><div class="row" style="gap:6px">'+[['apoyo1','1.99','💛'],['apoyo5','4.99','💛💛'],['apoyo10','9.99','💛💛💛']].map(x=>'<button class="btn" data-ap="'+x[0]+'" style="flex:1;min-height:56px">'+x[2]+'<br>US$'+x[1]+'</button>').join('')+'</div><p class="soft" style="font-size:12px">Es un aporte voluntario: no da poder ni monedas. Si eres menor de edad, pide permiso a un adulto.</p><div class="lbl">🧱 Muro de apoyo</div><div class="rk" id="mu-l"><p class="soft">Cargando…</p></div>');
 document.querySelectorAll('[data-ap]').forEach(b=>b.onclick=()=>buyPack(b.dataset.ap,b));
 try{const q=await getDocs(query(collection(db,'muro'),orderBy('c','desc'),limit(30)));const el=$('#mu-l');if(!el)return;el.innerHTML='';let i=0;q.forEach(d=>{const v=d.data();i++;const r=document.createElement('div');r.className='rrow'+(d.id===uid?' me':'');r.style.gridTemplateColumns='auto minmax(0,1fr) auto';r.innerHTML='<span>'+(i<=3?['🥇','🥈','🥉'][i-1]:'💛')+'</span><span></span><span>'+(v.c>=2000?'💛💛💛':v.c>=500?'💛💛':'💛')+'</span>';r.children[1].textContent=v.n||'?';el.append(r)});if(!i)el.innerHTML='<p class="soft">Todavía nadie. ¡Sé el primero en el muro!</p>'}catch(e){const el=$('#mu-l');if(el)el.innerHTML='<p class="soft">El muro se activa en unos minutos.</p>'}}

/* ======================= v92: PATROCINIOS (negocios que se anuncian en la ciudad) ======================= */
// el negocio manda su solicitud; @o_nlycrash la ve en su panel, le cobra por fuera (link de pago) y pone el cartel
const SPLANS=[['cartel7','Cartel en la plaza · 7 días','US$10'],['cartel30','Cartel en la plaza · 30 días','US$30'],['evento','Evento patrocinado (un día con tu marca)','US$50']];
function openSponsor(){open('<span class="tag">📢 ANÚNCIATE EN LA CIUDAD</span><h2 style="margin-top:8px">Pon tu negocio frente a toda la ciudad</h2><p>Tu anuncio sale en los carteles de la plaza, donde pasan todos los jugadores, y @o_nlycrash puede mencionarlo en sus videos de la ciudad.</p><div class="rk">'+SPLANS.map(p=>'<label class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center;cursor:pointer"><input type="radio" name="sp-p" value="'+p[0]+'"'+(p[0]==='cartel7'?' checked':'')+'><span>'+p[1]+'</span><b>'+p[2]+'</b></label>').join('')+'</div>'
 +'<input id="sp-n" maxlength="60" placeholder="Nombre del negocio o marca"><textarea id="sp-q" maxlength="400" rows="3" style="width:100%;margin-top:6px" placeholder="¿Qué quieres anunciar? (texto del cartel, promoción…)"></textarea><input id="sp-c" maxlength="120" placeholder="Cómo te contactamos (Instagram, TikTok o correo)" style="margin-top:6px"><p class="err" id="sp-e"></p><button class="btn" id="sp-go" style="width:100%">Enviar solicitud</button><p class="soft" style="font-size:12px">No pagas nada ahora: @o_nlycrash revisa tu solicitud y te escribe con el link de pago. No se aceptan anuncios de apuestas, alcohol, cosas para adultos ni nada ilegal (en el juego hay menores).</p>');
 $('#sp-go').onclick=async()=>{const n=$('#sp-n').value.trim(),q=$('#sp-q').value.trim(),c=$('#sp-c').value.trim(),pl=(document.querySelector('[name=sp-p]:checked')||{}).value||'cartel7',e=$('#sp-e');
  if(n.length<2||q.length<5||c.length<4){e.textContent='Llena el nombre, qué quieres anunciar y cómo te contactamos';return}if(!uid){e.textContent='Primero entra a la ciudad';return}$('#sp-go').disabled=true;
  try{await setDoc(doc(db,'patrocinios',uid+'_'+DAYN()),{u:uid,n:n.slice(0,60),neg:n.slice(0,60),que:q.slice(0,400),plan:pl,contacto:c.slice(0,120),t:serverTimestamp()});close();toast('📢 ¡Listo! @o_nlycrash revisará tu solicitud y te contactará')}catch(x){$('#sp-go').disabled=false;e.textContent=x&&x.code==='permission-denied'?'Ya mandaste una solicitud hoy. Intenta mañana.':'No se pudo enviar, intenta otra vez'}}}
// carteles en la plaza (los pone el creador desde su panel; si no hay, invitan a anunciarse)
const ADSPOT=[[1165,840],[835,1175]];
function adsNow(){return (CFG.ads||[]).filter(a=>a&&a.t&&(!a.h||a.h>Date.now())).slice(0,2)}
function adDraw(c,i){const[x,y]=ADSPOT[i],a=adsNow()[i]||{t:'📢 ¡Anúnciate aquí!',s:'Más → Anúnciate en la ciudad',c:'#2b1f3d'};c.save();c.fillStyle='#4a3a2a';c.fillRect(x-4,y-70,8,70);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x,y+2,40,8,0,0,7);c.fill();
 c.fillStyle=a.c||'#2b1f3d';c.strokeStyle='#ffc94d';c.lineWidth=4;c.beginPath();c.roundRect(x-80,y-150,160,82,10);c.fill();c.stroke();c.fillStyle='#fff';c.textAlign='center';c.font='800 15px Poppins,sans-serif';c.fillText(String(a.t).slice(0,22),x,y-114,148);c.font='600 11px Poppins,sans-serif';c.fillStyle='rgba(255,255,255,.85)';c.fillText(String(a.s||'').slice(0,32),x,y-94,148);c.restore()}
{const _te=trailEnts;trailEnts=function(c,ents){_te(c,ents);ADSPOT.forEach((p,i)=>{if(vis(p[0],p[1]-80))ents.push([p[1],()=>adDraw(c,i)])})}}
{const _cl=cfgLoad;cfgLoad=async function(){await _cl();try{const d=await getDoc(doc(db,'ciudad','config'));CFG.ads=(d.exists()&&d.data().ads)||[]}catch(e){}}}
setTimeout(()=>{try{cfgLoad()}catch(e){}},5000);
// panel del creador: solicitudes de patrocinio y carteles
async function openSponsorAdmin(){if(!isMe())return;const A=adsNow();open('<span class="tag">📢 PATROCINIOS</span><h2 style="margin-top:8px">Carteles y solicitudes</h2><div class="lbl">Carteles de la plaza</div>'+[0,1].map(i=>{const a=A[i]||{};return '<div class="rk"><b>Cartel '+(i+1)+'</b><input id="ad-t'+i+'" maxlength="22" placeholder="Texto grande" value="'+esc(a.t||'')+'"><input id="ad-s'+i+'" maxlength="32" placeholder="Texto chico" value="'+esc(a.s||'')+'" style="margin-top:4px"><input id="ad-d'+i+'" type="number" min="1" max="60" placeholder="Días" value="7" style="margin-top:4px"><input id="ad-c'+i+'" type="color" value="'+(a.c||'#2b1f3d')+'" style="margin-top:4px;width:100%;height:36px"></div>'}).join('')
 +'<button class="btn" id="ad-save" style="width:100%">Guardar carteles</button><button class="btn alt" id="ad-clr" style="width:100%;margin-top:6px">Quitar carteles</button><div class="lbl">Solicitudes</div><div id="sp-l"><p class="soft">Cargando…</p></div><button class="btn alt" id="sp-bk" style="width:100%;margin-top:6px">◂ Panel del creador</button>');
 $('#sp-bk').onclick=openCreator;
 $('#ad-save').onclick=async()=>{const ads=[0,1].map(i=>({t:$('#ad-t'+i).value.trim(),s:$('#ad-s'+i).value.trim(),c:$('#ad-c'+i).value,h:Date.now()+Math.max(1,+$('#ad-d'+i).value||7)*864e5})).filter(a=>a.t);try{await setDoc(doc(db,'ciudad','config'),{ads},{merge:true});CFG.ads=ads;toast('📢 Carteles guardados')}catch(e){toast('Error: '+(e.code||e.message))}};
 $('#ad-clr').onclick=async()=>{try{await setDoc(doc(db,'ciudad','config'),{ads:[]},{merge:true});CFG.ads=[];toast('Carteles quitados');openSponsorAdmin()}catch(e){}};
 try{const q=await getDocs(query(collection(db,'patrocinios'),orderBy('t','desc'),limit(30)));const L=[];q.forEach(d=>L.push([d.id,d.data()]));$('#sp-l').innerHTML=L.length?L.map(([id,v])=>'<div class="rk"><b>'+esc(v.neg)+'</b> <span class="tag" style="font-size:10px">'+esc((SPLANS.find(p=>p[0]===v.plan)||['',v.plan,''])[1]+' · '+(SPLANS.find(p=>p[0]===v.plan)||['','',''])[2])+'</span><p style="margin:4px 0;font-size:14px">'+esc(v.que)+'</p><p class="soft" style="font-size:12px">📇 '+esc(v.contacto)+'</p><button class="btn alt" data-spd="'+id+'" style="width:100%;min-height:34px;font-size:12px">✅ Atendida (borrar)</button></div>').join(''):'<p class="soft">No hay solicitudes todavía.</p>';
  document.querySelectorAll('[data-spd]').forEach(b=>b.onclick=async()=>{await deleteDoc(doc(db,'patrocinios',b.dataset.spd)).catch(()=>{});openSponsorAdmin()})}catch(e){$('#sp-l').innerHTML='<p class="soft">No se pudo cargar: '+(e.code||e.message)+'</p>'}}
{const _oc=openCreator;openCreator=function(){_oc();try{const b=document.createElement('button');b.className='btn alt';b.style.cssText='width:100%;margin-top:6px';b.textContent='📢 Patrocinios y carteles';b.onclick=openSponsorAdmin;const r=$('#cr-rp');if(r)r.after(b)}catch(e){}}}

/* ======================= v92: CASAS ÚTILES, MASCOTAS QUE NECESITAN CUIDADO Y ARMADURAS QUE EVOLUCIONAN ======================= */
// ---------- tamaño de la casa: Normal 8×10 · Grande 10×12 (8,000 monedas) · Mansión 12×14 (US$5.99) ----------
const HSZ=[[8,10,'Normal'],[10,12,'Grande'],[12,14,'Mansión']];
function houseSize(n){const z=HSZ[Math.max(0,Math.min(2,(n||1)-1))];RC=z[0];RR=z[1]}
const GR_DAYS=30*864e5;
function houseExpire(mine){if(!house)return;const xl=mine?(S.prem||[]).includes('casa_xl'):false;
 if((house.sz|0)===2&&!house.szU&&mine){house.szU=Date.now()+GR_DAYS;saveHouseNow()}
 if((house.sz|0)===2&&house.szU&&Date.now()>house.szU){if(mine&&xl){house.sz=3;saveHouseNow();return}
  house.sz=1;houseSize(1);const back=(house.items||[]).filter(i=>{const f=FURN[i.k];return !f||i.x+f[2]>RC||i.y+f[3]>RR});house.items=(house.items||[]).filter(i=>!back.includes(i));
  if(mine){house.szU=0;(async()=>{try{await updateDoc(doc(db,'houses',uid),{sz:1,szU:0,items:house.items,updated:serverTimestamp()})}catch(e){}})();
   setTimeout(()=>toast('🏠 Tu casa Grande venció'+(back.length?': '+back.length+' muebles volvieron a tu inventario':'')+'. Renuévala en "Usar mi casa".'),700)}}}
function grLeft(){return house&&house.szU?Math.max(0,Math.ceil((house.szU-Date.now())/864e5)):0}
async function houseGrow(){if(!house||(house.owner&&house.owner!==uid)){toast('Abre tu casa primero');return}const sz=house.sz||1;if(sz>=3)return;
 const ok=await buy(8000,()=>{},sz===2?'🔁 ¡Tu casa Grande se renovó 30 días!':'🏠 ¡Tu casa ahora es Grande (10×12) por 30 días!');if(!ok)return;
 house.szU=Math.max(Date.now(),house.szU||0)+GR_DAYS;house.sz=2;saveHouseNow();openHouse(uid,S.name)}
function houseMansion(){if(!house||(house.owner&&house.owner!==uid)){toast('Abre tu casa primero');return}
 if((S.prem||[]).includes('casa_xl')){house.sz=3;saveHouseNow();toast('🏰 ¡Tu casa ahora es una Mansión (12×14)!');openHouse(uid,S.name);return}
 open('<span class="tag">🏰 MANSIÓN</span><h2 style="margin-top:8px">Convierte tu casa en Mansión</h2><p>12×14 cuadros (casi el doble que la normal) <b>para siempre</b>: no vence nunca. Hasta 80 muebles.</p><button class="btn" id="mx-b" style="width:100%;background:linear-gradient(90deg,#ff4fd8,#8a5cff)">US$5.99 · para siempre</button><button class="btn alt" id="mx-n" style="width:100%;margin-top:6px">Volver</button>');$('#mx-b').onclick=e=>buyPack('casa_xl',e.target);$('#mx-n').onclick=()=>openHouse(uid,S.name)}
async function saveHouseNow(){try{const ref=doc(db,'houses',uid);if(!house.exists){await setDoc(ref,{owner:uid,name:S.name,items:house.items||[],open:!!house.open,likes:0,pet:S.pet||null,sz:house.sz||1,szU:house.szU||0,updated:serverTimestamp()});house.exists=true}else await updateDoc(ref,{sz:house.sz||1,szU:house.szU||0,party:house.party|0,updated:serverTimestamp()})}catch(e){toast('No se pudo guardar la casa')}}
// cuando el servidor confirma la Mansión, se aplica sola
setInterval(()=>{try{if(house&&houseOwner===uid&&(house.sz||1)<3&&(S.prem||[]).includes('casa_xl')&&!house.xlDone){house.xlDone=1;house.sz=3;saveHouseNow();toast('🏰 ¡Tu casa ahora es una Mansión!')}}catch(e){}},5000);
// ---------- muebles que sirven ----------
const XH=()=>PG().x2||{};const setXH=o=>{const g=PG();g.x2=Object.assign({},g.x2||{},o);scheduleSave()};
const TOOLF=['muneco','yunque','alquimia'];
const tlPerm=()=>(S.prem||[]).includes('taller');
const tlEnd=k=>+((XH().fu||{})[k])||0;
const hasFurn=k=>TOOLF.includes(k)?(tlPerm()||((S.furn||[]).includes(k)&&Date.now()<tlEnd(k))):(S.furn||[]).includes(k);
function toolTxt(k){if(tlPerm())return '♾️ Permanente';if(!(S.furn||[]).includes(k))return 'Dura 30 días';const l=tlEnd(k)-Date.now();return l>0?'⏳ Le quedan '+Math.ceil(l/864e5)+' días':'⛔ Vencido · renuévalo'}

const H8=8*3600e3,BUFT=30*60e3;
function houseBuffApply(st){const x=XH(),n=Date.now();if(n-(x.tb||0)<BUFT)st.dmg*=1.08;if(n-(x.sb||0)<BUFT)st.hp=Math.round(st.hp*1.15)}
function houseBuffTxt(){const x=XH(),n=Date.now(),L=[];if(n-(x.tb||0)<BUFT)L.push('🎯 +8% daño ('+Math.ceil((BUFT-(n-x.tb))/60e3)+' min)');if(n-(x.sb||0)<BUFT)L.push('🛏️ +15% vida ('+Math.ceil((BUFT-(n-x.sb))/60e3)+' min)');if(typeof petHappy==='function'&&petHappy())L.push('🐾 +5% monedas');if(n<(x.pb||0))L.push('🎉 +5% XP de fiesta');return L.join(' · ')}
function houseUse(){const x=XH(),n=Date.now(),cd=t=>n-(t||0)<H8?'⏳ '+Math.ceil((H8-(n-t))/36e5)+' h':'';
 const R=(id,ic,t,d,has,c,btn)=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center"><span style="font-size:24px">'+ic+'</span><span><b>'+t+'</b><div class="soft" style="font-size:12px">'+d+'</div></span>'+(has?'<button class="btn'+(c?' alt':'')+'" data-hu="'+id+'" style="min-height:40px;padding:2px 12px"'+(c?' disabled':'')+'>'+(c||btn)+'</button>':'<span class="soft" style="font-size:11px">'+(({train:'muneco',alq:'alquimia',forge:'yunque'})[id]&&(S.furn||[]).includes(({train:'muneco',alq:'alquimia',forge:'yunque'})[id])?'Vencido: renuévalo en Muebles':'Cómpralo en Muebles')+'</span>')+'</div>';
 open('<span class="tag">🏠 TU CASA TE AYUDA</span><h2 style="margin-top:8px">Prepárate para las mazmorras</h2>'+(houseBuffTxt()?'<p style="color:var(--mint);font-weight:800">Activo: '+houseBuffTxt()+'</p>':'')+'<div class="rk">'
  +R('sleep','🛏️','Dormir en tu cama','+15% de vida en mazmorras por 30 min. Cada 8 h.',hasFurn('cama'),cd(x.sb),'Dormir')
  +R('train','🎯','Entrenar con el muñeco','+8% de daño por 30 min y un poco de XP. Cada 8 h.',hasFurn('muneco'),cd(x.tb),'Entrenar')
  +R('alq','🧪','Mesa de alquimia','2 pociones de vida gratis cada día.',hasFurn('alquimia'),(x.ad|0)===DAYN()?'✅ Hoy':'','Preparar')
  +R('forge','🔨','Forja de armaduras','Mejora tu armadura hasta +5 (+6% de defensa cada nivel).',hasFurn('yunque'),'','Forjar')
  +'</div><div class="lbl">🏡 Tamaño de tu casa: '+HSZ[(house&&house.sz||1)-1][2]+' ('+RC+'×'+RR+')</div>'+((house&&house.sz||1)<3?((house&&house.sz||1)===2?'<p class="soft" style="font-size:12px">⏳ Tu casa Grande vence en '+grLeft()+' días. Si vence, los muebles que no caben vuelven a tu inventario.</p>':'')+'<button class="btn alt" id="hu-grow" style="width:100%">'+((house&&house.sz||1)===1?'Grande (10×12) por 30 días · 8,000 🪙':'Renovar Grande +30 días · 8,000 🪙')+'</button><button class="btn" id="hu-xl" style="width:100%;margin-top:6px;background:linear-gradient(90deg,#ff4fd8,#8a5cff)">🏰 Mansión (12×14) para siempre · US$5.99</button>':'<p class="soft">¡Ya tienes la casa más grande, para siempre!</p>')
  +'<div class="lbl">🎉 Fiesta en tu casa</div><p class="soft" style="font-size:12px">Abres tu casa 1 hora y se avisa en el chat. Quien te visite gana +5% de XP por 1 hora, y tú también.</p><button class="btn" id="hu-party" style="width:100%"'+(n<(house&&house.party||0)?' disabled':'')+'>'+(n<(house&&house.party||0)?'🎉 Fiesta en curso':'Hacer fiesta · 300 🪙')+'</button><button class="btn alt" id="hu-bk" style="width:100%;margin-top:6px">Volver a mi casa</button>');
 $('#hu-bk').onclick=()=>openHouse(uid,S.name);if($('#hu-grow'))$('#hu-grow').onclick=houseGrow;if($('#hu-xl'))$('#hu-xl').onclick=houseMansion;
 $('#hu-party').onclick=async()=>{if(!house)return;const ok=await buy(300,()=>{},'🎉 ¡Empezó tu fiesta!');if(!ok)return;house.party=Date.now()+36e5;house.open=true;setXH({pb:Date.now()+36e5});await saveHouseNow();try{await updateDoc(doc(db,'houses',uid),{open:true})}catch(e){}try{chatSend('🎉 ¡Hay fiesta en mi casa! Ven a visitarme (Conectados → mi nombre → Visitar casa)')}catch(e){}houseUse()};
 document.querySelectorAll('[data-hu]').forEach(b=>b.onclick=()=>{const k=b.dataset.hu;
  if(k==='sleep'){setXH({sb:Date.now()});toast('🛏️ Dormiste bien: +15% de vida por 30 min');houseUse()}
  if(k==='train'){setXH({tb:Date.now()});const xp=lvX(120);addXP(xp,1);toast('🎯 ¡Buen entrenamiento! +8% de daño por 30 min · +'+xp+' XP');houseUse()}
  if(k==='alq'){const L=Object.assign({},S.loot||{});L.p_vida=(L.p_vida|0)+2;S.loot=L;setXH({ad:DAYN()});toast('🧪 Preparaste 2 pociones de vida');houseUse()}
  if(k==='forge')openForge()})}
// visitar una fiesta da el bono
{const _vc=visitControls;visitControls=function(id){_vc(id);try{if(house&&Date.now()<(house.party||0)){setXH({pb:Math.max(XH().pb||0,Date.now()+36e5)});toast('🎉 ¡Llegaste a una fiesta! +5% de XP por 1 hora')}}catch(e){}}}
{const _ax=addXP;addXP=function(n,quiet){if(Date.now()<(XH().pb||0))n=Math.round(n*1.05);return _ax(n,quiet)}}
// botón en los controles de tu casa
{const _hc=houseControls;houseControls=function(cv2){_hc(cv2);try{const el=$('#hctl');const b=document.createElement('button');b.className='btn';b.style.cssText='width:100%;margin-top:8px;background:linear-gradient(90deg,#5fe0b5,#59a7ff);color:#1c1328';b.textContent='🏠 Usar mi casa: dormir, entrenar, forjar, agrandar, fiesta';b.onclick=houseUse;el.prepend(b)}catch(e){}}}
// ---------- forja: armaduras que evolucionan (+1 a +5) ----------
function armUp(k){return ((S.up||{})['a_'+k])|0}
function openForge(){const r=rp(),ks=(r.armrs||[]).filter(k=>k!=='ropa'&&ARMR[k]);
 open('<span class="tag">🔨 FORJA</span><h2 style="margin-top:8px">Mejora tus armaduras</h2><p class="soft">Cada nivel da +6% de defensa a esa armadura (hasta +5). Necesitas el Yunque en tu casa.</p><div class="rk">'+(ks.length?ks.map(k=>{const lv=armUp(k),a=ARMR[k],tier=Math.max(1,Math.round(a[1]/1500)),c=Math.round(250*(lv+1)*(lv+1)*Math.sqrt(tier)),req=lv<2?{hierro:5*(lv+1),piedra:8}:lv<4?{oro:3*lv+2,hierro:8}:{cuarzo:5,diamante:2};
  return '<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:center"><span style="font-size:24px">🛡️</span><span><b>'+a[0]+(lv?' +'+lv:'')+'</b><div class="soft" style="font-size:12px">'+(lv>=5?'¡Al máximo!':'Siguiente: +'+(lv+1)+' · '+reqHtml(req)+' · '+c.toLocaleString('es-MX')+' 🪙')+'</div></span><button class="btn" data-fa="'+k+'" style="min-height:40px;padding:2px 12px"'+(lv>=5||!canPay(req)||S.coins<c?' disabled':'')+'>'+(lv>=5?'Máx':'Forjar')+'</button></div>'}).join(''):'<p class="soft">Todavía no tienes armaduras. Cómpralas en la Armería o fórjalas en el Taller.</p>')+'</div><button class="btn alt" id="fg-bk" style="width:100%">Volver</button>');
 $('#fg-bk').onclick=houseUse;
 document.querySelectorAll('[data-fa]').forEach(b=>b.onclick=async()=>{const k=b.dataset.fa,lv=armUp(k),a=ARMR[k],tier=Math.max(1,Math.round(a[1]/1500)),c=Math.round(250*(lv+1)*(lv+1)*Math.sqrt(tier)),req=lv<2?{hierro:5*(lv+1),piedra:8}:lv<4?{oro:3*lv+2,hierro:8}:{cuarzo:5,diamante:2};if(lv>=5||!canPay(req))return;
  const ok=await buy(c,()=>{payMats(req);S.up=Object.assign({},S.up||{},{['a_'+k]:lv+1})},'🔨 ¡'+a[0]+' ahora es +'+(lv+1)+'!');if(ok)openForge()})}
// ---------- mascotas: hay que darles de comer ----------
// si pasan 3 días sin comer, se van (el perro y el gato se escapan; al bebé se lo lleva la abuela). Antes se avisa.
const PET_LEAVE=72*36e5;
function petFedAt(){const p=S.pet;if(!p)return 0;const x=XH();if(!x.pf){setXH({pf:Date.now()});return Date.now()}return Math.max(p.fed||0,x.pf)}
function petHappy(){const p=S.pet;if(!p)return false;const n=Date.now();return n-petFedAt()<24*36e5&&n-(p.play||0)<36*36e5}
let petWarned=0;
function petCheck(){try{if(!registered||!S.pet)return;const p=S.pet,h=(Date.now()-petFedAt())/36e5,nm=p.name;
 if(h>=72){const bebe=p.kind==='bebe';S.pet=null;scheduleSave();if(house&&houseOwner===uid)saveHouse();try{if(houseOwner!==uid)updateDoc(doc(db,'houses',uid),{pet:null}).catch(()=>{})}catch(e){}
  open('<span class="tag" style="background:#3a1020">💔 '+(bebe?'TU BEBÉ':'TU MASCOTA')+'</span><h2 style="margin-top:8px">'+esc(nm)+(bebe?' se fue con la abuela':' se escapó')+'</h2><p>'+(bebe?'Pasaron 3 días sin que le dieras de comer, así que la abuela vino por '+esc(nm)+' para cuidarlo ella.':'Pasaron 3 días sin comida y '+esc(nm)+' se fue a buscar una familia que lo alimente.')+'</p><p class="soft">Puedes adoptar otra vez en Casa → Adoptar ('+PET_PRICE+' monedas). Recuerda darle de comer al menos una vez al día.</p><button class="btn" id="pd-ok" style="width:100%">Entendido</button>');$('#pd-ok').onclick=close;return}
 const step=h>=60?3:h>=48?2:h>=24?1:0;if(step>petWarned){petWarned=step;toast(step===3?'🚨 ¡'+nm+' se va a ir si no le das de comer HOY!':step===2?'😢 '+nm+' tiene muchísima hambre (2 días sin comer)':'🍖 '+nm+' tiene hambre: dale de comer en Casa → Mi mascota')}}catch(e){}}
setTimeout(petCheck,15000);setInterval(petCheck,10*60e3);
{const _op=openPet;openPet=function(){_op();try{if(!S.pet)return;const h=(Date.now()-petFedAt())/36e5,el=$('#pet-st');const box=document.createElement('p');box.style.cssText='text-align:center;font-weight:800;margin:4px 0';box.textContent=h>=48?'🚨 ¡Dale de comer ya! Si pasan 3 días sin comer se va.':h>=24?'🍖 Tiene hambre. Si pasan 3 días sin comer se va.':petHappy()?'💖 Está feliz: te da +5% de monedas':'🙂 Juega con él para que esté feliz (+5% de monedas)';el&&el.after(box)}catch(e){}}}

/* ======================= v92: PANTALLA DE VIDEOS DE @o_nlycrash Y NOVEDADES CON "PRÓXIMAMENTE" ======================= */
// Un cartel en la plaza abre los últimos videos de TikTok/Instagram (los pone el creador en su panel).
// Los videos se cargan solo al tocarlos, para no hacer lento el juego.
const VSPOT=[1120,1135];
const vidsNow=()=>(CFG.vids||[]).filter(Boolean).slice(0,4);
function vidEmbed(u){u=String(u||'');let m=u.match(/tiktok\.com\/.*\/video\/(\d+)/);if(m)return{src:'https://www.tiktok.com/embed/v2/'+m[1],net:'TikTok',url:u};m=u.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);if(m)return{src:'https://www.instagram.com/reel/'+m[1]+'/embed',net:'Instagram',url:u};return{src:'',net:'',url:u}}
function openVids(){const L=vidsNow().map(vidEmbed);
 open('<span class="tag">📺 VIDEOS DE @o_nlycrash</span><h2 style="margin-top:8px">Lo último de la ciudad</h2><p class="soft" style="font-size:12px">Toca un video para verlo aquí. Para darle like, comentar o seguir, ábrelo en la app.</p>'+(L.length?L.map((v,i)=>'<div class="rk"><div data-vi="'+i+'" style="aspect-ratio:9/16;max-height:62vh;margin:0 auto;border-radius:14px;background:#1a1226;display:flex;align-items:center;justify-content:center;cursor:pointer;font:800 18px Poppins">▶ Ver video '+(i+1)+'</div><a class="btn alt" href="'+esc(v.url)+'" target="_blank" rel="noopener" style="display:flex;justify-content:center;align-items:center;text-decoration:none;margin-top:6px">❤️ Like y 💬 comentar en '+(v.net||'la app')+'</a></div>').join(''):'<p class="soft">Pronto habrá videos aquí.</p>')
 +'<div class="row" style="gap:6px"><a class="btn" href="https://www.tiktok.com/@o_nlycrash" target="_blank" rel="noopener" style="flex:1;display:flex;justify-content:center;align-items:center;text-decoration:none">TikTok</a><a class="btn" href="https://www.instagram.com/o_nlycrash" target="_blank" rel="noopener" style="flex:1;display:flex;justify-content:center;align-items:center;text-decoration:none">Instagram</a></div>');
 document.querySelectorAll('[data-vi]').forEach(el=>el.onclick=()=>{const v=L[+el.dataset.vi];if(!v.src){window.open(v.url,'_blank');return}el.outerHTML='<iframe src="'+v.src+'" style="width:100%;aspect-ratio:9/16;max-height:62vh;border:0;border-radius:14px;display:block" allow="autoplay; encrypted-media; fullscreen" allowfullscreen loading="lazy"></iframe>'})}
window.__openVids=()=>openVids();
function vidSignDraw(c){const[x,y]=VSPOT;c.save();c.fillStyle='#4a3a2a';c.fillRect(x-4,y-70,8,70);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x,y+2,40,8,0,0,7);c.fill();
 c.fillStyle='#111';c.strokeStyle='#ff4fd8';c.lineWidth=4;c.beginPath();c.roundRect(x-80,y-150,160,82,10);c.fill();c.stroke();const t=Date.now()/600;c.fillStyle='rgba(255,79,216,'+(.25+.15*Math.sin(t))+')';c.fillRect(x-74,y-144,148,70);
 c.fillStyle='#fff';c.textAlign='center';c.font='800 15px Poppins,sans-serif';c.fillText('📺 Videos de',x,y-118,148);c.fillText('@o_nlycrash',x,y-98,148);c.font='600 10px Poppins,sans-serif';c.fillText('acércate y toca',x,y-80,148);c.restore()}
{const _te2=trailEnts;trailEnts=function(c,ents){_te2(c,ents);if(vis(VSPOT[0],VSPOT[1]-80))ents.push([VSPOT[1],()=>vidSignDraw(c)])}}
{const _ca=computeAct;computeAct=function(){const a=_ca();if(a)return a;if(Math.hypot(P.x-VSPOT[0],P.y-(VSPOT[1]+10))<90)return{id:'vids',label:'📺 Ver videos de @o_nlycrash',fn:openVids};return a}}
{const _cl2=cfgLoad;cfgLoad=async function(){await _cl2();try{const d=await getDoc(doc(db,'ciudad','config'));const v=d.exists()?d.data():{};CFG.vids=v.vids||[];CFG.next=v.next||null}catch(e){}}}
// novedades: pestañas "Recientes" y "Próximamente"
const NEXT0=['🌐 Mejores traducciones de las historias','🏠 Compartir casa con amigos','📱 App de Android en Google Play','🎰 Nueva expansión: El Golpe (casino)','🎁 Ruleta diaria'];
{const _on=openNews;openNews=function(tab){_on();try{const sh=$('#sheet');const nx=(CFG.next&&CFG.next.length?CFG.next:NEXT0);const box=document.createElement('div');box.innerHTML='<div class="row" style="gap:6px;margin:6px 0" id="nw-t"><button class="opt sel" data-nt="r">🆕 Recientes</button><button class="opt" data-nt="p">🔜 Próximamente</button></div><div id="nw-p" style="display:none"><div class="rk">'+nx.map(x=>'<div class="rrow" style="grid-template-columns:auto minmax(0,1fr)"><span>⏳</span><span style="font-size:13px">'+esc(x)+'</span></div>').join('')+'</div><p class="soft" style="font-size:12px">Lo que viene puede cambiar. Te avisamos 5 minutos antes de cada actualización.</p></div>';
 const h2=sh.querySelector('h2');h2&&h2.after(box);const rec=[...sh.querySelectorAll('.rk')].filter(e=>!box.contains(e));
 box.querySelector('#nw-t').onclick=e=>{const b=e.target.closest('[data-nt]');if(!b)return;box.querySelectorAll('[data-nt]').forEach(x=>x.classList.toggle('sel',x===b));const p=b.dataset.nt==='p';box.querySelector('#nw-p').style.display=p?'block':'none';rec.forEach(r=>r.style.display=p?'none':'')}}catch(e){}}}
// panel del creador: videos de la plaza y lista de "Próximamente"
{const _sa=openSponsorAdmin;openSponsorAdmin=async function(){await _sa();try{const sh=$('#sheet');const v=CFG.vids||[],nx=(CFG.next||NEXT0);const box=document.createElement('div');
 box.innerHTML='<div class="lbl">📺 Videos del cartel (links de TikTok o Instagram)</div>'+[0,1,2,3].map(i=>'<input id="vd-'+i+'" placeholder="https://www.tiktok.com/@o_nlycrash/video/…" value="'+esc(v[i]||'')+'" style="margin-top:4px">').join('')+'<button class="btn" id="vd-s" style="width:100%;margin-top:6px">Guardar videos</button><div class="lbl">🔜 Próximamente (una idea por línea)</div><textarea id="nx-t" rows="5" style="width:100%">'+esc(nx.join('\n'))+'</textarea><button class="btn" id="nx-s" style="width:100%;margin-top:6px">Guardar "Próximamente"</button>';
 const bk=$('#sp-bk');(bk||sh).before(box);
 $('#vd-s').onclick=async()=>{const vids=[0,1,2,3].map(i=>$('#vd-'+i).value.trim()).filter(Boolean);try{await setDoc(doc(db,'ciudad','config'),{vids},{merge:true});CFG.vids=vids;toast('📺 Videos guardados')}catch(e){toast('Error: '+(e.code||e.message))}};
 $('#nx-s').onclick=async()=>{const next=$('#nx-t').value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,15);try{await setDoc(doc(db,'ciudad','config'),{next},{merge:true});CFG.next=next;toast('🔜 Lista guardada')}catch(e){toast('Error: '+(e.code||e.message))}}}catch(e){}}}
