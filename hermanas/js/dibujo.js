/* Dibujos: formas, munecas y mascotas (todo vectorial, sin imagenes) */
'use strict';
const cv=document.getElementById('c');let g=cv.getContext('2d');
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,hyp=Math.hypot;
const largo=c=>c.length===4?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c;
function mix(a,b,t){a=largo(a);b=largo(b);const p=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16)),A_=p(a),B=p(b);return'#'+A_.map((v,i)=>Math.round(lerp(v,B[i],t)).toString(16).padStart(2,'0')).join('')}
const luz=(c,t=.25)=>mix(c,'#ffffff',t),osc=(c,t=.2)=>mix(c,'#3a1f5c',t);
function el(x,y,rx,ry=rx,f,r=0){g.fillStyle=f;g.beginPath();g.ellipse(x,y,abs(rx),abs(ry),r,0,TAU);g.fill()}
function rr(x,y,w,h,r,f){g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function gv(y0,y1,...c){const q=g.createLinearGradient(0,y0,0,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q}
function gr(x,y,r,...c){const q=g.createRadialGradient(x,y,0,x,y,r);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q}
/* bola con volumen */
const ATB=document.createElement('canvas');ATB.width=ATB.height=2048;const ATc=ATB.getContext('2d'),BOL=new Map();
function bolaN(q,x,y,rx,c){const k=q.createRadialGradient(x-rx*.35,y-rx*.45,rx*.1,x,y,rx*1.08);k.addColorStop(0,luz(c,.28));k.addColorStop(.55,c);k.addColorStop(1,osc(c,.2));q.fillStyle=k;q.beginPath();q.arc(x,y,rx,0,TAU);q.fill()}
function bola(x,y,rx,ry,c,r=0){if(c[0]!=='#')return el(x,y,rx,ry,c,r);if(!(rx>0&&ry>0))return;const R=Math.max(rx,ry),ch=R<13;
 if(R<88){const n=c+(ch?1:0);let i=BOL.get(n);if(i===undefined){i=BOL.size;if(i<256){BOL.set(n,i);const X=(i%16)*128,Y=(i>>4)*128,z=ch?22:62;bolaN(ATc,X+64,Y+64,z,c)}}if(i<256){const z=ch?22:62,m=z+1.5,X=(i%16)*128+64-m,Y=(i>>4)*128+64-m,a=rx*m/z,b=ry*m/z;if(r){g.save();g.translate(x,y);g.rotate(r);g.drawImage(ATB,X,Y,m*2,m*2,-a,-b,a*2,b*2);g.restore()}else g.drawImage(ATB,X,Y,m*2,m*2,x-a,y-b,a*2,b*2);return}}
 g.save();g.translate(x,y);g.rotate(r);g.scale(1,ry/rx);bolaN(g,0,0,rx,c);g.restore()}
function via(f,...p){g.fillStyle=f;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;)if(p[i]==='q'){g.quadraticCurveTo(p[i+1],p[i+2],p[i+3],p[i+4]);i+=5}else if(p[i]==='c'){g.bezierCurveTo(...p.slice(i+1,i+7));i+=7}else{g.lineTo(p[i],p[i+1]);i+=2}g.closePath();g.fill()}
function linea(c,w,...p){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;)if(p[i]==='q'){g.quadraticCurveTo(p[i+1],p[i+2],p[i+3],p[i+4]);i+=5}else{g.lineTo(p[i],p[i+1]);i+=2}g.stroke()}
function estrella(x,y,r,f,rot=0,k=.5){g.fillStyle=f;g.strokeStyle=f;g.lineWidth=r*.22;g.lineJoin='round';g.beginPath();for(let i=0;i<10;i++){const a=rot-Math.PI/2+i*Math.PI/5,q=i%2?r*k:r*.9;g.lineTo(x+cos(a)*q,y+sin(a)*q)}g.closePath();g.fill();g.stroke()}
function corazon(x,y,s,f,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);via(f,0,.9,'c',-1.5,-.1,-.75,-1.15,0,-.4,'c',.75,-1.15,1.5,-.1,0,.9);g.restore()}
function flor(x,y,r,c,c2='#ffd34d',rot=0){for(let i=0;i<5;i++){const a=rot+i*TAU/5;el(x+cos(a)*r*.55,y+sin(a)*r*.55,r*.46,r*.36,c,a)}el(x,y,r*.32,r*.32,c2)}
function nube(x,y,s,f='#ffffff'){g.save();g.translate(x,y);g.scale(s,s);el(0,8,70,24,f);el(-34,-4,28,26,f);el(2,-20,38,36,f);el(38,-5,29,26,f);g.restore()}
function mono(x,y,s,c,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);via(c,0,0,'c',-14,-22,-40,-20,-36,0,'c',-40,20,-14,22,0,0);via(c,0,0,'c',14,-22,40,-20,36,0,'c',40,20,14,22,0,0);via(osc(c,.18),-6,-1,'q',-20,-10,-28,-4,'q',-20,-2,-6,2);via(osc(c,.18),6,-1,'q',20,-10,28,-4,'q',20,-2,6,2);bola(0,0,9,10,luz(c,.15));g.restore()}
function corona(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);via(gv(-34,6,'#ffe98a','#f7b52b'),-30,4,-36,-24,-17,-10,0,-34,17,-10,36,-24,30,4,'q',0,12,-30,4);el(-36,-26,5,5,'#ff7eb6');el(0,-36,6,6,'#62c7ff');el(36,-26,5,5,'#ff7eb6');el(0,-4,6,6,'#ff5b8d');el(-17,-2,4,4,'#fff');el(17,-2,4,4,'#fff');g.restore()}
function lentes(x,y,s){g.save();g.translate(x,y);g.scale(s,s);linea('#ff5fa2',7,-12,0,'q',0,-8,12,0);for(const k of[-1,1]){corazon(k*33,2,25,'#ff5fa2');corazon(k*33,1,18,'#ffc2dd');linea('#fff',4,k*33-9,-6,k*33-4,-9)}g.restore()}
function sombra(x,y,rx,ry,a=.16){el(x,y,rx,ry,`rgba(50,30,90,${a})`)}
/* ojo grande brillante */
function ojo(x,y,r,o={}){const c=o.c||'#4a2c3f';if(o.cierra>.6){linea(c,r*.28,x-r*.85,y,'q',x,y+(o.feliz?-r*1.1:r*.9),x+r*.85,y);return}
 const k=1-(o.cierra||0);g.save();g.translate(x+(o.lx||0)*r*.2,y+(o.ly||0)*r*.2);g.scale(1,k);el(0,0,r*.82,r,c);el(0,r*.35,r*.55,r*.5,luz(c,.3));el(-r*.26,-r*.38,r*.32,r*.36,'#fff');el(r*.3,r*.32,r*.15,r*.17,'#fff');g.restore()}

/* ---------- munecas ---------- */
const PIEL=['#ffdcc0','#f6c49c','#dda071','#b87a4e','#80502f'],PELO=['#5b3422','#2b2030','#e9b04a','#c4552d','#ff7eb6','#8a62e0','#45b7e8'],
 ROPA=['#ff6fa8','#8d6bf0','#3fc1c9','#ffb02e','#ff6b5b','#5cc46a','#4f9bf5'],NPELO=5,NPAT=4,NACC=6;
function pelo(tipo,c,atras,mv){const d=osc(c,.18);
 if(atras){
  if(tipo===0)for(const k of[-1,1]){g.save();g.translate(k*50,-150);g.rotate(k*(.25+mv*.1));bola(k*16,22,20,34,c);bola(k*15,-2,8,8,'#ffd34d');g.restore()}
  if(tipo===1){via(gv(-200,-60,c,d),-54,-150,'c',-66,-110,-66+mv*6,-80,-52+mv*8,-56,'q',0,-44,52+mv*8,-56,'c',66+mv*6,-80,66,-110,54,-150)}
  if(tipo===3)for(let i=0;i<9;i++){const a=Math.PI*(.95+i*.1375)-.05*Math.PI;bola(cos(a)*56,-142+sin(a)*52,23,23,c)}
  if(tipo===3)for(const k of[-1,1])bola(k*54,-118,21,21,c);
  if(tipo===4){g.save();g.translate(44,-130);g.rotate(-.18-mv*.12);for(let i=0;i<4;i++)bola(8,i*20,15-i*1.5,14,i%2?c:luz(c,.08));mono(8,78,.4,'#ff5fa2');g.restore()}
 }else{
  if(tipo===2)for(const k of[-1,1]){bola(k*38,-190,22,22,c);el(k*33,-176,9,5,'#ff5fa2',k*-.7)}
  const q=gr(-15,-190,80,luz(c,.25),c,c);
  via(q,-55,-134,'c',-62,-205,62,-205,55,-134,'q',52,-160,32,-168,'q',8,-150,-14,-170,'q',-46,-164,-55,-134);
  linea(luz(c,.4),4,-34,-168,'q',-18,-180,4,-179)}}
function accM(n){if(n===1)corona(0,-184,.85);if(n===2)mono(26,-182,.75,'#ff4f93',.25);if(n===3)for(const k of[-1,1]){via('#ffb7d5',k*20,-184,k*46,-216,k*50,-164);via('#ff7eb0',k*27,-184,k*43,-204,k*45,-172)}
 if(n===4){via(gv(-240,-186,'#fff2a8','#ff9ed2'),-12,-186,0,-240,12,-186);linea('#fff',3,-9,-198,8,-204);linea('#fff',3,-6,-212,5,-217);flor(-26,-184,14,'#ff8ac0');flor(26,-184,14,'#8fd0ff')}
 if(n===5){for(let i=-2;i<=2;i++)flor(i*20,-184+abs(i)*abs(i)*4.5,13,['#ff7eb6','#ffd34d','#ff9d5c','#9f7bff','#62c7ff'][i+2],'#fff')}}
/* origen en los pies; mide ~200 */
function muneca(x,y,s,m,o={}){const t=o.t||0,w=o.anda?sin(t*11):0,by=o.anda?abs(w)*-6:sin(t*2.2)*-1.5,sa=o.salta||0;
 sombra(x,y+2,44*s*(1-sa/300),10*s*(1-sa/300));g.save();g.translate(x,y-sa*s);g.scale(s*(o.dir||1)*(o.gira===undefined?1:o.gira),s);g.translate(0,by);
 const p=PIEL[m.piel],c=ROPA[m.ropa],mv=sin(t*(o.anda?11:2));
 pelo(m.pelo,(PELO[m.cpelo]||m.cpelo),true,mv);
 for(const k of[-1,1]){const pa=w*k*7;linea(p,13,k*13,-40,k*13+pa,-10);el(k*13+pa+2,-5,13,8,osc(c,.25));el(k*13+pa-1,-8,6,3,luz(c,.4))}
 const up=o.feliz?1:0;for(const k of[-1,1]){const ax=up?k*52:k*(40+w*k*4),ay=up?-108+sin(t*12+k)*6:-52+w*k*6;linea(p,12,k*22,-80,ax,ay);bola(ax,ay,8,8,p)}
 // vestido, o camisa y pantalon
 if(m.pant){for(const k of[-1,1])rr(k*13-11,-52,22,44,7,m.pant);rr(-25,-58,50,16,7,m.pant);via(gv(-96,-48,luz(c,.14),osc(c,.1)),-20,-94,'q',0,-100,20,-94,'q',29,-72,26,-50,'q',0,-44,-26,-50,'q',-29,-72,-20,-94)}else via(gv(-96,-25,luz(c,.14),osc(c,.1)),-20,-94,'q',0,-100,20,-94,'c',24,-70,38,-48,44,-30,'q',30,-20,22,-27,'q',10,-18,0,-26,'q',-10,-18,-22,-27,'q',-30,-20,-44,-30,'c',-38,-48,-24,-70,-20,-94);
 g.save();const P=[[-11,-77],[11,-76],[-22,-46],[0,-46],[24,-44]];
 if(m.pat===1)P.forEach(a=>el(a[0],a[1],5,5,'#ffffffdd'));if(m.pat===2)P.forEach(a=>corazon(a[0],a[1],6.5,'#ffffffe6'));if(m.pat===3)P.forEach(a=>estrella(a[0],a[1],6,'#fff3a6'));
 g.restore();linea('#ffffffcc',5,-24,-64,'q',0,-58,24,-64);for(const k of[-1,1])bola(k*20,-86,11,10,luz(c,.2));
 // cabeza
 for(const k of[-1,1])bola(k*50,-128,9,10,p);bola(0,-136,52,47,p);
 const z=o.duerme?1:(t%3.7)<.14?1:0,fe=o.feliz;ojo(-20,-128,11,{cierra:z||(fe?1:0),feliz:!!fe&&!o.duerme,lx:o.lx,ly:o.ly});ojo(20,-128,11,{cierra:z||(fe?1:0),feliz:!!fe&&!o.duerme,lx:o.lx,ly:o.ly});
 el(-34,-113,9,6,'rgba(255,95,130,.38)');el(34,-113,9,6,'rgba(255,95,130,.38)');el(0,-118,3.5,2.6,osc(p,.18));
 if(fe){via('#a02c4c',-11,-109,'q',0,-106,11,-109,'q',8,-94,0,-94,'q',-8,-94,-11,-109);el(0,-97.5,5,3,'#ff8fa5')}else linea('#a02c4c',3.4,-8,-107,'q',0,o.duerme?-104:-99,8,-107);
 pelo(m.pelo,(PELO[m.cpelo]||m.cpelo),false,mv);if(m.lent)for(const k of[-1,1]){g.strokeStyle='#8a6a9a';g.lineWidth=4;g.beginPath();g.arc(k*20,-128,16,0,TAU);g.stroke();linea('#8a6a9a',4,k*36,-130,k*48,-134)}accM(m.acc);g.restore()}

/* ---------- mascotas (sentadas, origen en la base, ~300 de alto) ---------- */
const TIPOS=['gato','unicornio','perro','dino','conejo'],COLM={gato:['#ffb05c','#a8a4c9','#ff9fc0'],unicornio:['#fff3fb','#e6dcff','#d5f3ff'],perro:['#d99a5e','#f3dcb8','#a9764e'],dino:['#74cf72','#5cc7c0','#b28cf0'],conejo:['#f7eef2','#c9b5a5','#ffc6dc']};
const NOMB={gato:'gatito',unicornio:'unicornio',perro:'perrito',dino:'dinosaurio',conejo:'conejito'},ARCO=['#ff7eb6','#ffb347','#ffe066','#7ddc8a','#6ec6ff','#b18cff'];
const MANCHAS=[[-52,-66],[44,-92],[4,-60],[-34,-122],[60,-40],[-58,-232],[52,-240],[18,-268],[-20,-280],[66,-196],[-66,-190]];
function mascota(p,x,y,s,o={}){const t=o.t||0,k=p.tipo,c=p.color,c2=osc(c,.16),br=sin(t*2.3+(p.f||0))*2,pel=k==='dino'?luz(c,.45):luz(c,.55),sa=o.salta||0;
 sombra(x,y+2,110*s*(1-sa/500),20*s*(1-sa/500));g.save();g.translate(x,y-sa*s);g.scale(s,s);if(o.rot)g.rotate(o.rot);
 // cola
 const w=sin(t*(p.feliz?9:3))*.22;g.save();g.translate(66,-44);g.rotate(w);
 if(k==='gato')linea(c,24,0,0,'q',62,6,60,-52,'q',58,-88,84,-92);
 if(k==='gato')linea(luz(c,.45),24,77,-91,84,-92);
 if(k==='perro')linea(c,24,0,0,'q',48,-14,52,-54);
 if(k==='conejo')bola(22,6,24,24,luz(c,.5));
 if(k==='unicornio')ARCO.forEach((q,i)=>linea(q,11,0,0,'q',44+i*7,-34+i*8,54+i*5,24+i*3));
 if(k==='dino'){via(c,-22,-34,'q',66,-26,96,-66,'q',88,34,-22,40);for(let i=0;i<3;i++)via('#ffb347',14+i*22,-30-i*4,28+i*20,-56-i*8,36+i*20,-34-i*9)}
 g.restore();
 // cuerpo
 bola(0,-84+br*.5,84,86,c);el(0,-70+br*.5,52,62,pel);for(const q of[-1,1]){bola(q*62,-24,34,26,c);el(q*70,-10,22,11,pel);bola(q*28,-22,21,24,luz(c,.08));linea(c2,3,q*28-6,-6,q*28-6,-12);linea(c2,3,q*28+6,-6,q*28+6,-12)}
 if(k==='gato')for(const q of[-1,1])for(let i=0;i<2;i++)linea(c2,8,q*79,-104+i*24,q*62,-100+i*24);
 // cabeza
 g.save();g.translate(0,-208+br);g.rotate(sin(t*1.3+(p.f||0))*.035);
 if(k==='gato')for(const q of[-1,1]){via(c,q*22,-62,'q',q*50,-116,q*72,-108,'q',q*92,-66,q*82,-26);via('#ff9db8',q*40,-62,'q',q*56,-94,q*67,-90,'q',q*78,-64,q*72,-42)}
 if(k==='conejo')for(const q of[-1,1]){g.save();g.translate(q*34,-60);g.rotate(q*(.16+sin(t*1.7)*.05));bola(0,-50,23,64,c);el(0,-46,12,46,'#ffb3cd');g.restore()}
 if(k==='unicornio'){for(const q of[-1,1]){via(c,q*40,-60,'q',q*62,-104,q*76,-98,'q',q*82,-64,q*70,-38);via('#ffb3d6',q*52,-62,'q',q*62,-86,q*70,-84,'q',q*74,-64,q*66,-50)}ARCO.forEach((q,i)=>bola(-78-(i%2)*8,-44+i*21,21,19,q))}
 if(k==='dino')for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.36;g.save();g.translate(cos(a)*86,sin(a)*74);g.rotate(a+Math.PI/2);via('#ffb347',-15,8,'q',0,-44,15,8);g.restore()}
 bola(0,0,90,78,c);
 if(k==='perro'){el(34,-14,34,36,osc(c,.25));for(const q of[-1,1]){g.save();g.translate(q*76,-34);g.rotate(q*(-.12+sin(t*2)*.04));bola(q*8,38,24,50,osc(c,.3));g.restore()}}
 if(k==='gato'){for(let i=-1;i<2;i++)linea(c2,8,i*17,-68,i*13,-50);for(const q of[-1,1])for(let i=0;i<2;i++)linea('#ffffffcc',3,q*56,24+i*11,q*98,18+i*17)}
 if(k==='unicornio'){via(gv(-140,-66,'#fff6bd','#ffb84d'),-15,-66,0,-142,15,-66);linea('#ffffffdd',4,-11,-80,10,-88);linea('#ffffffdd',4,-8,-100,7,-107);ARCO.slice(0,4).forEach((q,i)=>bola(-34+i*17,-62-(i%2)*7,16,17,q))}
 if(k==='dino'){el(-50,-34,7,6,c2);el(-62,-22,5,4,c2);el(56,-32,7,6,c2)}
 // cara
 el(0,28,k==='dino'?46:38,k==='dino'?28:26,pel);
 const ab=o.boca||0,z=o.duerme||((t+(p.f||0))%4.1)<.15?1:0;
 ojo(-36,-6,17,{cierra:p.feliz&&!ab?1:z,feliz:p.feliz&&!o.duerme,lx:o.lx,ly:o.ly});ojo(36,-6,17,{cierra:p.feliz&&!ab?1:z,feliz:p.feliz&&!o.duerme,lx:o.lx,ly:o.ly});
 el(-60,20,13,8,'rgba(255,90,130,.33)');el(60,20,13,8,'rgba(255,90,130,.33)');
 if(k==='dino'||k==='unicornio'){el(-11,16,4,5,c2);el(11,16,4,5,c2)}else{el(0,15,10,7,k==='perro'?'#4a2c3f':'#ff7f9f');el(-3,13,3,2,'#ffffffaa')}
 if(ab>.05||p.feliz){const h=6+ab*20+(p.feliz?6:0);via('#a02c4c',-15,28,'q',0,33,15,28,'q',14,28+h,0,29+h,'q',-14,28+h,-15,28);el(0,24+h,8,4.5,'#ff8fa5')}
 else{linea('#7d3450',4,-13,28,'q',-6,37,0,28);linea('#7d3450',4,0,28,'q',6,37,13,28)}
 // pelo enredado
 for(const n of p.nudos){if(n.a<=.02)continue;g.save();g.translate(n.x,n.y);g.globalAlpha=Math.min(1,n.a*1.6);g.scale(.6+n.a*.55,.6+n.a*.55);const cc=k==='unicornio'?'#b98af0':osc(c,.24);
  if(k==='dino'){for(let i=0;i<3;i++){g.save();g.rotate(n.r*2+(i-1)*.9);via(['#e8963a','#d9713a','#f0b545'][i],0,10,'q',-19,-14,0,-40,'q',19,-14,0,10);linea('#a8562a',2,0,8,0,-30);g.restore()}}
  else{for(let i=0;i<15;i++){const a=i*TAU/15+n.r,q=23+(i*7%5)*2.6;linea(i%2?cc:luz(cc,.2),2.6,cos(a)*14,sin(a)*12,'q',cos(a+.25)*q,sin(a+.25)*q*.9,cos(a+.5)*q*1.08,sin(a+.5)*q)}el(0,0,20,17,cc);
   g.strokeStyle=luz(cc,.35);g.lineWidth=3;g.beginPath();for(let i=0;i<=40;i++){const a=i*.55,q=5+i*.4;g.lineTo(cos(a)*q,sin(a)*q*.8)}g.stroke()}g.restore()}
 // accesorios
 const hy=k==='unicornio'?-56:-66;
 if(p.acc===1)corona(k==='unicornio'?34:0,hy-(k==='unicornio'?0:4),1.15,k==='unicornio'?.35:0);if(p.acc===2)mono(46,-60,1.15,'#ff4f93',.45);if(p.acc===3)lentes(0,-6,1.1);
 if(p.acc===4)for(let i=-2;i<=2;i++)flor(i*27,hy+6+i*i*5,20,['#ff7eb6','#ffd34d','#ff9d5c','#9f7bff','#62c7ff'][i+2],'#fff');
 if(p.acc===5){via(gv(-160,-66,'#8d6bf0','#ff6fa8'),-34,-62,0,-154,34,-62,'q',0,-50,-34,-62);el(-6,-88,6,6,'#ffe066');el(9,-74,6,6,'#fff');el(2,-112,5,5,'#7fe0ff');estrella(0,-154,14,'#ffe066',t)}
 g.restore();
 // lodo, espuma y gotas
 for(const d of p.lodo){if(d.a<=.02)continue;g.globalAlpha=Math.min(1,d.a*1.4);const r=d.r*(.6+.4*d.a);el(d.x,d.y,r,r*.72,'#a9794f',.2);for(let i=0;i<7;i++){const a=i*TAU/7+d.x,q=r*(1+.28*sin(i*2.7+d.y)),z=r*(.2+.12*abs(sin(i*4.1+d.x)));linea('#a9794f',z*1.5,d.x,d.y,d.x+cos(a)*q,d.y+sin(a)*q*.75);el(d.x+cos(a)*q,d.y+sin(a)*q*.75,z,z,'#a9794f')}el(d.x+2,d.y+2,r*.6,r*.4,'#96683f',.2);el(d.x+r*1.35,d.y-r*.7,r*.13,r*.13,'#a9794f');g.globalAlpha=1}
 for(const f of p.espuma){const r=f.r*f.a;el(f.x,f.y,r,r,'#ffffffee');el(f.x+r*.7,f.y+r*.3,r*.6,r*.6,'#eaf7ffee');el(f.x-r*.6,f.y+r*.4,r*.5,r*.5,'#f8efffee');el(f.x-r*.3,f.y-r*.35,r*.22,r*.18,'#bfe6ff')}
 if(p.mojado>.05){g.globalAlpha=Math.min(1,p.mojado*1.2);for(let i=0;i<14;i++){const m=MANCHAS[i%11],yy=((t*26+i*37)%46);gota(m[0]*.95+(i*13%17)-8,m[1]+yy-16,7)}g.globalAlpha=1}
 g.restore()}
function gota(x,y,r){via('#6fc8ff',x,y-r*1.7,'c',x+r*1.4,y-r*.1,x+r,y+r,x,y+r,'c',x-r,y+r,x-r*1.4,y-r*.1,x,y-r*1.7);el(x-r*.3,y+r*.15,r*.25,r*.35,'#ffffffcc')}
/* caritas chicas para burbujas */
let carita=function(k,x,y,r){g.save();g.translate(x,y);g.scale(r/40,r/40);
 const C={gato:'#ffb05c',perro:'#d99a5e',conejo:'#f7e6ee',unicornio:'#fdeffa',dino:'#74cf72',pato:'#ffd84a',pollito:'#ffe04f',rana:'#7ed957',vaca:'#ffffff'},c=C[k];
 if(k==='gato')for(const q of[-1,1])via(c,q*8,-26,q*32,-46,q*36,-8);
 if(k==='conejo')for(const q of[-1,1]){el(q*14,-46,10,26,c,q*.15);el(q*14,-44,5,18,'#ffb3cd',q*.15)}
 if(k==='unicornio'){via('#ffc34d',-7,-30,0,-62,7,-30);for(const q of[-1,1])via(c,q*14,-28,q*30,-46,q*34,-14)}
 if(k==='dino')for(let i=-1;i<2;i++)via('#ffb347',i*18-9,-30+abs(i)*6,i*20,-50+abs(i)*8,i*18+9,-30+abs(i)*6);
 if(k==='rana')for(const q of[-1,1])bola(q*20,-28,14,14,c);
 if(k==='vaca')for(const q of[-1,1]){el(q*40,-8,13,8,'#5b4a57',q*.4);via('#e9cfa5',q*12,-30,q*24,-48,q*26,-24)}
 if(k==='pollito'||k==='pato')via(c,-6,-32,-2,-50,3,-38,10,-48,8,-32);
 bola(0,0,39,35,c);if(k==='perro')for(const q of[-1,1])el(q*35,2,11,24,'#a86a3c',q*-.1);if(k==='vaca')el(18,-10,14,14,'#5b4a57');
 const ey=k==='rana'?-29:-4,ex=k==='rana'?20:14;if(k==='vaca'){el(0,17,22,13,'#ffb8c9')}ojo(-ex,ey,7.5);ojo(ex,ey,7.5);if(k==='vaca')el(ex,ey-9,0,0,'#fff');
 el(-25,8,6,4,'rgba(255,90,130,.4)');el(25,8,6,4,'rgba(255,90,130,.4)');
 if(k==='pato'||k==='pollito'){el(0,10,k==='pato'?15:8,7,'#ff9634');linea('#d66f14',2,k==='pato'?-11:-6,10,k==='pato'?11:6,10)}
 else if(k==='rana')linea('#3c7d2a',3.5,-17,6,'q',0,20,17,6);
 else if(k==='vaca'){el(-7,15,3,4,'#c8627c');el(7,15,3,4,'#c8627c')}
 else{el(0,7,5,3.5,k==='perro'?'#4a2c3f':'#ff7f9f');linea('#7d3450',2.6,-7,14,'q',-3,18,0,13,'q',3,18,7,14)}
 g.restore()}
