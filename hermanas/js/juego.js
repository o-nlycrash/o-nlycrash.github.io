/* El mundo de las hermanas: escenas y reglas */
'use strict';
let W=1024,H=768,S=1,DP=1,T=0,esc='titulo',E={},cam=null,fondos={};
const P=new Map();let part=[];
/* calidad que se ajusta sola si el iPad va lento: 0 mejor, 3 mas ligera */
const CAL2=[1.7,1.4,1.1,.9],CAL3=[1.35,1.1,.9,.72];let CAL=+(localStorage.getItem('h_cal')||0)||0;
const MED={n:0,s:0,an:0,fijo:false,esp:120};
const FLU={};
function mide(ms){if(ms<250&&!cam&&!window.PAUSA&&esc!=='titulo'){const f=FLU[esc]||(FLU[esc]={n:0,s:0,p:0,l:0});f.n++;f.s+=ms;if(f.n>60&&ms>f.p)f.p=ms;if(f.n>60&&ms>30)f.l++;if(f.n>5400){f.n=60;f.s=ms*60;f.l=0;f.p=0}}if(ms>250||cam||window.PAUSA){MED.n=MED.s=0;return}if(MED.esp>0){MED.esp--;return}MED.s+=ms;if(++MED.n<75)return;const m=MED.s/MED.n;MED.n=MED.s=0;window.MSC=m;if(MED.an){if(m>MED.an*.93){/* bajar no ayudo: volver */CAL=Math.max(0,CAL-1);MED.fijo=true;talla()}MED.an=0;MED.esp=60;return}if(m>20.5&&CAL<3&&!MED.fijo){MED.an=m;CAL++;MED.esp=60;try{localStorage.setItem('h_cal',CAL)}catch(e){}talla()}}
const M=JSON.parse(localStorage.getItem('h_munecas')||'null')||[{pelo:0,cpelo:0,piel:1,ropa:0,pat:2,acc:2},{pelo:1,cpelo:2,piel:0,ropa:1,pat:3,acc:1}];
const guardaM=()=>{try{localStorage.setItem('h_munecas',JSON.stringify(M))}catch(e){}};
/* tiempo de juego del dia */
const hoy=()=>new Date().toDateString();let USO=JSON.parse(localStorage.getItem('h_uso')||'null');if(!USO||USO.d!==hoy())USO={d:hoy(),s:0};
const guardaUso=()=>{try{localStorage.setItem('h_uso',JSON.stringify(USO))}catch(e){}};
function talla(){const iw=innerWidth,ih=innerHeight;{const c=ih<520?600:768;S=Math.min(ih/c,iw/(c*1.27))}W=iw/S;H=ih/S;DP=Math.min(devicePixelRatio||1,CAL2[CAL],2200/iw);cv.width=Math.round(iw*DP);cv.height=Math.round(ih*DP);fondos={};if(esc!=='titulo'&&ESC[esc].talla)ESC[esc].talla()}
function fondo(k,fn){let f=fondos[k];if(!f){f=fondos[k]=document.createElement('canvas');f.width=cv.width;f.height=cv.height;g.save();g.setTransform(DP*S,0,0,DP*S,0,0);fn();g.restore();f.getContext('2d').drawImage(cv,0,0)}g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(f,0,0);g.restore()}
/* particulas */
function pt(tipo,x,y,o={}){if(part.length>420)part.shift();part.push(Object.assign({tipo,x,y,vx:0,vy:0,gr:0,v:1,m:1,r:10,c:'#fff',a:rnd(TAU),va:rnd(-3,3)},o));const p=part[part.length-1];p.m=p.v}
const COL=['#ff7eb6','#ffd34d','#7ddc8a','#6ec6ff','#b18cff','#ff9d5c'];
function chispas(x,y,n=10,tipos=['estrella','corazon','bolita']){for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(90,330);pt(pick(tipos),x,y,{vx:cos(a)*v,vy:sin(a)*v-80,gr:420,v:rnd(.6,1.2),r:rnd(7,15),c:pick(COL)})}}
function confeti(n=60){for(let i=0;i<n;i++)pt('papel',rnd(W),rnd(-260,-10),{vx:rnd(-30,30),vy:rnd(130,260),v:rnd(3,5),r:rnd(7,13),c:pick(COL),va:rnd(-6,6)})}
function pintaPart(dt){for(let i=part.length-1;i>=0;i--){const p=part[i];p.v-=dt;if(p.v<=0||p.y>H+90&&p.vy>0){part.splice(i,1);continue}p.vy+=p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;
 g.globalAlpha=Math.min(1,p.v/Math.min(.45,p.m));const r=p.r;
 if(p.tipo==='estrella')estrella(p.x,p.y,r,p.c,p.a);else if(p.tipo==='corazon')corazon(p.x,p.y,r,p.c,sin(p.a)*.4);else if(p.tipo==='bolita')el(p.x,p.y,r*.6,r*.6,p.c);
 else if(p.tipo==='papel'){g.save();g.translate(p.x+sin(p.a)*8,p.y);g.rotate(p.a);g.scale(1,cos(p.a*1.7));rr(-r*.6,-r*.4,r*1.2,r*.8,2,p.c);g.restore()}
 else if(p.tipo==='gota')gota(p.x,p.y,r);else if(p.tipo==='burbuja')burbuja(p.x,p.y,r,.8);
 else if(p.tipo==='aire')linea('rgba(255,255,255,.85)',4,p.x-r*1.6,p.y,'q',p.x-r*.5,p.y-r,p.x+r*.4,p.y);
 else if(p.tipo==='flor')flor(p.x,p.y,r,p.c,'#fff6c9',p.a);else if(p.tipo==='cara')carita(p.k,p.x,p.y,r);else if(p.tipo==='miga')el(p.x,p.y,r,r*.8,'#c98a4b');
 else if(p.tipo==='mariposa')mariposa(p.x,p.y,r/16,p.c,T*14+p.a);
 else if(p.tipo==='globo'){linea('#ffffffcc',2,p.x,p.y+r,'q',p.x+8,p.y+r+24,p.x,p.y+r+48);bola(p.x,p.y,r*.85,r,p.c);el(p.x-r*.3,p.y-r*.4,r*.14,r*.22,'#ffffffaa',.4)}
 else if(p.tipo==='z'){g.fillStyle='#fff';g.font=`800 ${r}px ui-rounded,system-ui,sans-serif`;g.fillText('z',p.x+sin(p.v*3)*8,p.y)}
 g.globalAlpha=1}}
function mariposa(x,y,s,c,f){const a=.35+abs(sin(f))*.75;g.save();g.translate(x,y);g.scale(s,s);for(const k of[-1,1]){g.save();g.scale(k*a,1);el(13,-8,14,13,c,-.5);el(10,9,10,9,luz(c,.3),.4);el(14,-8,5,5,'#ffffffbb');g.restore()}rr(-2.5,-12,5,26,3,'#5a3d6e');g.restore()}
function burbuja(x,y,r,al=1){g.globalAlpha*=al;const q=g.createRadialGradient(x-r*.2,y-r*.25,r*.2,x,y,r);q.addColorStop(0,'rgba(255,255,255,.10)');q.addColorStop(.72,'rgba(190,225,255,.20)');q.addColorStop(.9,'rgba(255,190,235,.48)');q.addColorStop(1,'rgba(255,255,255,.85)');el(x,y,r,r,q);el(x-r*.42,y-r*.48,r*.2,r*.12,'rgba(255,255,255,.95)',-.7);el(x+r*.45,y+r*.5,r*.08,r*.06,'rgba(255,255,255,.8)');g.globalAlpha=1}
const dent=(x,y,X,Y,r)=>hyp(x-X,y-Y)<r;
/* boton redondo */
function boton(x,y,r,c,k=1){el(x,y+6,r*k,r*k,osc(c,.25));bola(x,y,r*k,r*k,c);el(x,y,r*.82*k,r*.82*k,'rgba(255,255,255,.22)')}
function casita(x,y,s){via('#fff',x-30*s,y,x,y-30*s,x+30*s,y);rr(x-21*s,y-3*s,42*s,28*s,4,'#fff');rr(x-7*s,y+7*s,14*s,18*s,3,'#ff7eb6')}
function engrane(x,y,r){el(x,y,r,r,'rgba(255,255,255,.55)');g.save();g.translate(x,y);g.scale(r/30,r/30);for(let i=0;i<8;i++){g.rotate(TAU/8);rr(-4,-18,8,10,2,'#6a5a9a')}el(0,0,13,13,'#6a5a9a');el(0,0,5.5,5.5,'#e9e4ff');g.restore()}
/* cambio de escena con circulo */
function ir(n,x=W/2,y=H/2){if(cam)return;cam={n,x,y,t:0,listo:false};P.forEach(p=>p.muerto=true)}
function entra(n){if(ESC[esc]&&ESC[esc].sale)ESC[esc].sale();QUIETO=0;esc=n;part=[];A.loop('agua',false);A.loop('aire',false);P.forEach(p=>{p.muerto=true;p.h=null});E={};ESC[n].init();MED.esp=90;MED.n=MED.s=0;MED.an=0;MED.fijo=false;A.noche=n==='dormir'}
let papasT=0;const CX=()=>W-46,CY=()=>46;

const salta=(o,v)=>{if((o.sa||0)<12){o.sv=v;o.sa=Math.max(1,o.sa||0)}};
const ESC={};
/* ================= TITULO ================= */
function cielo(c=['#7fd0ff','#c9efff','#fff3d9']){g.fillStyle=gv(0,H*.75,...c);g.fillRect(0,0,W,H)}
function lomas(){via(gv(H*.42,H*.8,'#a8e6b0','#7fd394'),0,H*.6,'c',W*.15,H*.42,W*.3,H*.44,W*.46,H*.47,'c',W*.62,H*.46,W*.82,H*.4,W,H*.56,W,H,0,H);
 via(gv(H*.52,H,'#8fdc7c','#5cba63'),0,H*.68,'c',W*.25,H*.56,W*.42,H*.6,W*.58,H*.66,'c',W*.74,H*.6,W*.88,H*.58,W,H*.64,W,H,0,H)}
function pasto(n=60,sem=7){let r=sem;const q=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){const x=q()*W,y=H*.7+q()*H*.29,s=.7+(y/H-.7)*2;linea('#4fae5b',3*s,x-6*s,y-10*s,x,y,x+6*s,y-11*s);if(i%3===0)flor(x+16*s,y-4,8*s,['#fff','#ffb3d6','#fff09a','#d9c4ff'][i%4],i%4===2?'#ff9d5c':'#ffd34d')}}
function solCara(x,y,r,f){for(let i=0;i<12;i++){const a=T*.25+i*TAU/12;via('#ffe27a',x+cos(a-.13)*r*1.08,y+sin(a-.13)*r*1.08,x+cos(a)*r*(1.42+sin(T*3+i)*.05),y+sin(a)*r*(1.42+sin(T*3+i)*.05),x+cos(a+.13)*r*1.08,y+sin(a+.13)*r*1.08)}g.save();g.translate(x,y);g.rotate(f>0?sin(f*14)*.25:0);bola(0,0,r,r,'#ffd23e');ojo(-r*.34,-r*.08,r*.16,{cierra:f>0?1:0,feliz:true});ojo(r*.34,-r*.08,r*.16,{cierra:f>0?1:0,feliz:true});el(-r*.58,r*.2,r*.15,r*.1,'#ff9b52aa');el(r*.58,r*.2,r*.15,r*.1,'#ff9b52aa');if(f>0)via('#b5492a',-r*.25,r*.2,'q',0,r*.26,r*.25,r*.2,'q',0,r*.75,-r*.25,r*.2);else linea('#b5492a',r*.07,-r*.22,r*.24,'q',0,r*.45,r*.22,r*.24);g.restore()}
ESC.titulo={init(){},pinta(){fondo('titulo',()=>{cielo();lomas();pasto()});solCara(W*.12,H*.17,52,0);for(let i=0;i<4;i++)nube(((T*9+i*W*.31)%(W+240))-120,H*(.12+.07*(i%2)),.8+.2*(i%3),'#ffffffee');
 const f=sz=>`900 ${sz}px ui-rounded,"Arial Rounded MT Bold","Baloo 2",system-ui,sans-serif`;g.textAlign='center';g.lineJoin='round';
 for(const[t,y,z,c]of[['El mundo de las',H*.2,58,'#6a48c8'],['HERMANAS',H*.335,112,'#ff4f93']]){g.font=f(z);g.lineWidth=z*.24;g.strokeStyle='#fff';g.strokeText(t,W/2,y);g.fillStyle=c;g.fillText(t,W/2,y)}
 muneca(W*.24,H*.88,1.75,M[0],{t:T,feliz:sin(T)>.3});muneca(W*.76,H*.88,1.75,M[1],{t:T+1,feliz:sin(T+2)>.3});
 const k=1+sin(T*4)*.05;if(window.BUSCA){boton(W/2,H*.65,92,'#b7a3e8');for(let i=0;i<8;i++){const a=i*TAU/8+T*4;el(W/2+cos(a)*46,H*.65+sin(a)*46,4+i,4+i,'#fff')}if(window.BUSCA===2)letrero('¡Bajando lo nuevo!',W/2,H*.81,26,'#fff','#8d6bf0')}else{boton(W/2,H*.65,92,'#ff5fa2',k);via('#fff',W/2-28*k,H*.65-44*k,W/2+48*k,H*.65,W/2-28*k,H*.65+44*k)}{const y=H*.88;boton(W/2,y,46,'#8d6bf0');via('#fff',W/2-9,y-24,W/2+9,y-24,W/2+8,y-6,W/2+26,y+22,'q',W/2,y+30,W/2-26,y+22,W/2-8,y-6);mono(W/2,y-6,.32,'#ff5fa2')}letrero('Versión 26',W/2,H*.975,17,'#fff','#4f9a5a');/* igual que en sw.js */},
 sube(p){A.start();if(window.BUSCA)return;if(dent(p.x,p.y,W/2,H*.88,60)||p.y>H*.45&&abs(p.x-W/2)>W*.17&&abs(p.x-W/2)<W*.36){A.toca();A.di('vestidor');ir('vestidor',p.x,p.y);return}if(p.y>H*.4){A.brillo();A.di('hola');chispas(W/2,H*.65,18);ir(CFG.todos?'mapa':'cubos',W/2,H*.65)}}};
const CASAP=()=>CFG.todos?'mapa':'titulo';
/* ================= MAPA ================= */
const PAG=[[{n:'salon',x:.19,y:.565,s:.86},{n:'vestidor',x:.395,y:.5,s:.86},{n:'cubos',x:.605,y:.5,s:.86},{n:'burbujas',x:.81,y:.565,s:.86}],
 [{n:'ingles',x:.19,y:.565,s:.86},{n:'acertijos',x:.395,y:.5,s:.86},{n:'contar',x:.605,y:.5,s:.86},{n:'letras',x:.81,y:.565,s:.86}],
 [{n:'pintar',x:.2,y:.56},{n:'musica',x:.5,y:.5},{n:'cocina',x:.8,y:.56}],
 [{n:'granja',x:.19,y:.565,s:.86},{n:'globo',x:.395,y:.5,s:.86},{n:'memoria',x:.605,y:.5,s:.86},{n:'formas',x:.81,y:.565,s:.86}]];
let pag=0,LUG=PAG[0];const FLE=l=>[l?W-50:50,H*.36,40];
function flecha(l){const[x,y,r]=FLE(l),k=1+sin(T*4+l)*.05;boton(x,y,r,'#ff9d3d',k);const q=l?1:-1;linea('#fff',10,x-q*8,y-16,x+q*10,y,x-q*8,y+16)}
const ALBP=()=>[W-134,54,38];
let NN=[{x:0},{x:0}],premioN=0,yaCofre=false;
function edificio(n,x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);sombra(0,2,125,17,.18);if(CASAS[n])CASAS[n](t);
 if(n==='salon'){rr(-92,-122,184,124,14,gv(-122,0,'#ffd3e6','#ffb0d0'));rr(-92,-18,184,20,[0,0,14,14],'#ff8fbd');
  via(gv(-200,-112,'#ff7eb6','#f0508f'),-116,-112,'q',-96,-168,-54,-196,54,-196,'q',96,-168,116,-112);for(let i=0;i<7;i++){const X=-99+i*33;g.fillStyle=i%2?'#fff':'#ff5fa2';g.beginPath();g.arc(X,-114,16.5,0,Math.PI);g.fill()}
  for(const q of[-1,1]){rr(q*60-23,-84,46,44,12,'#fff');rr(q*60-18,-79,36,34,9,gv(-79,-45,'#9fe0ff','#d8f4ff'));linea('#fff',4,q*60,-78,q*60,-46);flor(q*60-14,-36,8,'#fff');flor(q*60+2,-35,8,'#ffe066','#ff9d5c');flor(q*60+17,-36,8,'#fff')}
  rr(-24,-80,48,82,[24,24,4,4],'#a55bd0');rr(-18,-74,36,76,[18,18,2,2],'#c07be8');el(10,-34,4,4,'#ffd34d');
  g.save();g.translate(0,-216);g.rotate(sin(t*2)*.05);el(0,0,52,48,'#fff');el(0,0,45,41,'#ff5fa2');el(0,12,18,14,'#fff');for(const[a,b]of[[-22,-6],[-8,-18],[8,-18],[22,-6]])el(a,b,7,9,'#fff');g.restore()}
 if(n==='vestidor'){for(const q of[-1,1]){rr(q*84-28,-150,56,152,8,gv(-150,0,'#d9c8ff','#b99cf5'));via(gv(-232,-146,'#8d6bf0','#6a48c8'),q*84-38,-146,q*84,-236,q*84+38,-146);rr(q*84-11,-112,22,34,11,'#ffe9a0');linea('#6a48c8',4,q*84,-236,q*84,-258);const f=sin(t*4+q)*4;via(q<0?'#ff7eb6':'#ffd34d',q*84,-259,'q',q*84+16,-262+f,q*84+32,-250+f,'q',q*84+16,-246+f,q*84,-240)}
  rr(-64,-122,128,124,6,gv(-122,0,'#eadfff','#cbb4fa'));for(let i=0;i<4;i++)rr(-64+i*35,-138,23,20,4,'#cbb4fa');rr(-32,-92,64,94,[32,32,0,0],'#6a48c8');rr(-25,-85,50,87,[25,25,0,0],'#ff9fcb');linea('#ffffff99',3,0,-84,0,0);el(-6,-38,3.5,3.5,'#ffd34d');el(6,-38,3.5,3.5,'#ffd34d');
  g.save();g.translate(0,-182);g.rotate(sin(t*2+1)*.05);el(0,0,50,46,'#fff');el(0,0,43,39,'#8d6bf0');via('#fff',-9,-24,9,-24,8,-6,26,22,'q',0,30,-26,22,-8,-6);mono(0,-6,.32,'#ff5fa2');g.restore()}
 if(n==='burbujas'){rr(-86,-62,172,64,16,gv(-62,0,'#8fe3ee','#4fc3d9'));el(0,-84,92,88,gr(-25,-120,130,'#e8fbff','#a9e6fb','#6fcdf0'));for(const q of[-1,1])el(q*46,-104,19,19,'#fff'),el(q*46,-104,14,14,'#62b6f0'),el(q*46-5,-109,4,4,'#fff');rr(-26,-72,52,74,[26,26,4,4],'#2f8fc4');rr(-20,-66,40,68,[20,20,2,2],'#58b8e8');el(11,-30,4,4,'#ffd34d');for(let i=0;i<6;i++)el(-75+i*30,-6,17,10,'#ffffffcc');
  for(let i=0;i<5;i++){const u=(t*.22+i/5)%1;burbuja(sin(i*2.4+u*5)*46,-170-u*100,10+i*2.4,1-u)}
  g.save();g.translate(0,-184);g.rotate(sin(t*2+2)*.05);el(0,0,48,44,'#fff');el(0,0,41,37,'#35b3e0');burbuja(-9,4,19);burbuja(15,-9,12);burbuja(14,14,7);g.restore()}
 g.restore()}
function arbol(x,y,s,mv){g.save();g.translate(x,y);g.scale(s,s);sombra(0,0,56,11);via('#9a6a45',-13,2,'q',-5,-50,-10,-92,10,-92,'q',5,-50,15,2);g.translate(0,-90);g.rotate(mv);bola(-38,-20,42,38,'#5fc26d');bola(38,-20,42,38,'#5fc26d');bola(0,-58,52,48,'#72d07c');bola(0,-14,44,36,'#66c873');for(const a of[[-42,-24],[6,-70],[40,-14],[-6,-20]]){bola(a[0],a[1],10,10,'#ff5b5b');linea('#5a8b3c',3,a[0],a[1]-9,a[0]+3,a[1]-15)}g.restore()}
function pato(x,y,s,sa,dir){g.save();g.translate(x,y-sa);g.scale(s*dir,s);el(0,12,46,8,'rgba(255,255,255,.35)');bola(0,-6,36,22,'#ffe04f');via('#ffd02e',-30,-14,-52,-28,-34,2);el(-4,-8,18,11,'#ffcb2e',-.2);bola(26,-32,19,18,'#ffe04f');ojo(31,-36,4.6);via('#ff9634',42,-34,58,-29,42,-24);g.restore()}
function mano(x,y,r,c,on){boton(x,y,r*(on?1.12:1+sin(T*4)*.03),on?'#ffe066':c);g.save();g.translate(x,y+r*.12);g.scale(r/60,r/60);const f=on?'#ff7a3d':'#fff';el(0,10,22,20,f);[[-21,-16,-.35],[-8,-26,-.1],[7,-26,.1],[20,-17,.35]].forEach(a=>{g.save();g.translate(a[0],a[1]);g.rotate(a[2]);rr(-6,-13,12,32,6,f);g.restore()});g.save();g.translate(-27,8);g.rotate(-1);rr(-6,-12,12,28,6,f);g.restore();g.restore()}
function cofre(x,y,s,ab){g.save();g.translate(x,y);g.scale(s,s);sombra(0,2,74,12,.2);const a=ab*46;
 if(ab>.05){el(0,-50,60,30,`rgba(255,240,150,${ab*.8})`)}
 g.save();g.translate(0,-a);via(gv(-96,-46,'#c987ff','#9a55e0'),-62,-46,'c',-62,-104,62,-104,62,-46);rr(-62,-54,124,10,3,'#ffd34d');rr(-40,-88,10,38,3,'#ffd34d');rr(30,-88,10,38,3,'#ffd34d');g.restore();
 rr(-60,-46,120,48,[4,4,12,12],gv(-46,2,'#a860ea','#7c3cc4'));rr(-40,-46,10,48,2,'#ffd34d');rr(30,-46,10,48,2,'#ffd34d');rr(-60,-46,120,8,3,'#ffd34d');corazon(0,-34,13,'#ff5fa2');g.restore()}
let pagSig=null;
ESC.mapa={init(){if(pagSig!==null){pag=pagSig;pagSig=null}LUG=PAG[pag];NN=[0,1].map(i=>({x:W*(i?.7:.3),y:H*.83,tx:null,dir:i?-1:1,t:i,fe:0,sa:0}));
  E={sol:0,nub:[0,1,2,3].map(i=>({x:W*(.12+i*.27),y:H*(.1+.055*(i%2)),s:.8+.15*(i%3),ll:0,v:8+i*2})),arb:[0,0],pat:{x:W*.88,sa:0,v:0,dir:-1},man:[0,0],cof:0,arco:0,flo:[],mar:[0,1,2].map(i=>({x:rnd(W),y:H*rnd(.55,.8),f:rnd(9),c:COL[i*2]})),ent:null,idle:0};
  if(!yaCofre)E.idle=6},
 manos(){return[{x:W/2-165,y:H-92},{x:W/2+165,y:H-92}]},
 pinta(dt){fondo('mapa'+pag,()=>mundoFondo(pag));
  if(E.arco>0){g.globalAlpha=Math.min(1,E.arco,(9-E.arco)*1.5)*.85;const R=Math.min(W*.46,H*.62);ARCO.forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=17;g.beginPath();g.arc(W/2,H*.62,R-i*16,Math.PI,TAU);g.stroke()});g.globalAlpha=1;const al=lim(E.arco,0,1);for(const q of[-1,1])if(al>.05)nube(W/2+q*(R-40),H*.62,1.05*al);E.arco-=dt}
  E.sol=Math.max(0,E.sol-dt);solCara(W*.085+20,H*.15,46,E.sol);
  for(const n of E.nub){n.x+=n.v*dt;if(n.x>W+110)n.x=-110;const m=n.ll>0;nube(n.x,n.y+sin(T+n.v)*4,n.s*(m?1.08:1),m?'#dfe9fb':'#ffffff');ojo(n.x-13,n.y-4,5,{cierra:m?1:0,feliz:true});ojo(n.x+13,n.y-4,5,{cierra:m?1:0,feliz:true});el(n.x-24,n.y+5,6,4,'#ffb3cd');el(n.x+24,n.y+5,6,4,'#ffb3cd');linea('#8a6a9a',2.5,n.x-5,n.y+4,'q',n.x,n.y+9,n.x+5,n.y+4);
   if(m){n.ll-=dt;if(Math.random()<dt*26)pt('gota',n.x+rnd(-55,55),n.y+24,{vy:330,gr:300,v:1.3,r:6,va:0});if(Math.random()<dt*3.5&&E.flo.length<26)E.flo.push({x:lim(n.x+rnd(-70,70),30,W-30),y:H*rnd(.67,.72),s:0,c:pick(COL)})}}
  (pag===2?palma:arbol)(W*.045,H*.7,1.0,E.arb[0]>0?sin(E.arb[0]*22)*.08*E.arb[0]:sin(T)*.015);(pag===2?palma:arbol)(W*.955,H*.7,1.0,E.arb[1]>0?sin(E.arb[1]*22)*.08*E.arb[1]:sin(T+1)*.015);E.arb=E.arb.map(a=>Math.max(0,a-dt));
  for(const f of E.flo){f.s=Math.min(1,f.s+dt*2);linea('#4fae5b',4*f.s,f.x,f.y,f.x,f.y-18*f.s);flor(f.x,f.y-22*f.s,12*f.s,f.c,'#fff6c9',sin(T+f.x)*.2)}
  LUG.forEach((l,i)=>edificio(l.n,W*l.x,H*l.y+(l.y>.52?30:0),(l.s||1)*((E.ent===l.n?1.05:1)+sin(T*2+i)*.006),T));
  const p=E.pat;p.x+=p.dir*14*dt;if(p.x<W*.84)p.dir=1;if(p.x>W*.93)p.dir=-1;p.v-=700*dt;p.sa=Math.max(0,p.sa+p.v*dt);if(!p.sa)p.v=0;if(pag===0||pag===3)pato(p.x,H*.88+sin(T*2)*2,.85,p.sa,p.dir);else if(pag===1){carita('rana',p.x,H*.865-p.sa,30)}else cangrejo(p.x,H*.88-p.sa,1);
  E.cof=lim(E.cof+(E.arco>4.5?dt*4:-dt*3),0,1);
  const mm=this.manos();let on=[false,false];P.forEach(q=>{if(!q.muerto&&q.h&&q.h.mano!==undefined)on[q.h.mano]=true});on.forEach((o,i)=>{E.man[i]=o?.35:Math.max(0,E.man[i]-dt)});
  cofre(W/2+(E.man[0]||E.man[1]?sin(T*40)*3:0),H-54,1.05,E.cof);mm.forEach((m,i)=>{if(E.arco<=0)mano(m.x,m.y,52,i?'#8d6bf0':'#ff5fa2',E.man[i]>0)});
  if(E.arco<=0){if(E.man[0]>0&&E.man[1]>0)this.abre();else{E.idle+=dt;if(E.idle>9){E.idle=-22;yaCofre=true;A.di('cofre')}
   const a=.5+.5*sin(T*5);if(E.idle<0&&E.idle>-6)mm.forEach(m=>{g.globalAlpha=a;g.strokeStyle='#ffe066';g.lineWidth=8;g.beginPath();g.arc(m.x,m.y,64,0,TAU);g.stroke();g.globalAlpha=1})}}
  const nn=NN.map((n,i)=>({n,i})).filter(q=>ACT().includes(q.i)).sort((a,b)=>a.n.y-b.n.y);for(const{n,i}of nn){n.t+=dt;n.fe=Math.max(0,n.fe-dt);n.sv=(n.sv||0)-900*dt;n.sa=Math.max(0,n.sa+n.sv*dt);let an=false;
   if(n.tx!==null){const dx=n.tx-n.x,dy=n.ty-n.y,d=hyp(dx,dy),v=(n.meta?430:260)*dt;if(d<=v){n.x=n.tx;n.y=n.ty;n.tx=null;if(n.meta){const m=n.meta;n.meta=null;ir(m,n.x,n.y-90)}}else{n.x+=dx/d*v;n.y+=dy/d*v;an=true;if(abs(dx)>3)n.dir=dx<0?-1:1}}
   muneca(n.x,n.y,.82*(.75+.35*(n.y/H-.55)/.35),M[i],{t:n.t,anda:an,dir:n.dir,feliz:n.fe>0,salta:n.sa})}
  for(const m of E.mar){m.f+=dt;m.x+=cos(m.f*.7)*40*dt+(m.vx||0)*dt;m.y+=sin(m.f*1.1)*30*dt+(m.vy||0)*dt;m.vx=(m.vx||0)*.96;m.vy=(m.vy||0)*.96;m.x=lim(m.x,30,W-30);m.y=lim(m.y,H*.3,H*.9);mariposa(m.x,m.y,1.15,m.c,m.f*12)}
  amigasMapa(dt);flecha(0);flecha(1);const[ax,ay,ar_]=ALBP();boton(ax,ay,ar_,'#ff6fa8');cosa('libro',ax,ay+2,21);for(let i=0;i<4;i++)el(W/2+(i-1.5)*26,24,i===pag?9:6,i===pag?9:6,i===pag?'#ff9d3d':'#ffffffcc')},
 estado(){return{pag,j:ACT().map(i=>({m:cfgM(M[i]),x:Math.round(NN[i].x/W*200)/200,y:Math.round(NN[i].y/H*200)/200}))}},
 abre(){E.arco=9;E.idle=-8;yaCofre=true;E.man=[0,0];A.fanfarria();A.di('bien');NN.forEach(n=>{n.fe=4;n.sv=420;n.sa=1});const x=W/2,y=H-110,k=premioN++%5;chispas(x,y,22);
  if(k===0)for(let i=0;i<14;i++)pt('cara',x,y,{k:pick(CARAS),vx:rnd(-360,360),vy:rnd(-900,-560),gr:760,v:4,r:rnd(28,44),va:0});
  if(k===1)for(let i=0;i<18;i++)pt('globo',rnd(W),H+rnd(40,420),{vx:rnd(-12,12),vy:rnd(-190,-120),v:8.5,r:rnd(30,46),c:pick(COL),va:0});
  if(k===2)for(let i=0;i<70;i++)pt('estrella',rnd(W),rnd(-700,-10),{vy:rnd(170,280),v:6,r:rnd(12,24),c:pick(COL)});
  if(k===3)for(let i=0;i<26;i++)pt('mariposa',x+rnd(-60,60),y,{vx:rnd(-190,190),vy:rnd(-240,-70),v:rnd(4,6),r:rnd(16,28),c:pick(COL),va:0});
  if(k===4)for(let i=0;i<60;i++)pt(i%2?'flor':'corazon',rnd(W),rnd(-600,-10),{vy:rnd(120,230),v:7,r:rnd(14,24),c:pick(COL),va:rnd(-1.5,1.5)})},
 baja(p){const{x,y}=p;E.idle=Math.min(E.idle,2);
  if(tocaAmiga(x,y))return;for(const l of[0,1]){const f=FLE(l);if(dent(x,y,f[0],f[1],60)){A.boing();pagSig=(pag+(l?1:3))%4;ir('mapa',f[0],f[1]);return}}
  {const q=ALBP();if(dent(x,y,q[0],q[1],48)){A.toca();A.di('album');ir('album',q[0],q[1]);return}}
  if(E.arco<=0){const m=this.manos().findIndex(m=>dent(x,y,m.x,m.y,78));if(m>=0){p.h={mano:m};A.tone(m?659:523,.3,{v:.25,type:'triangle'});return}}
  for(const q of part)if(q.tipo==='globo'&&dent(x,y,q.x,q.y,q.r+14)){q.v=0;A.pop(rnd(8)|0);chispas(q.x,q.y,8);return}
  for(const m of E.mar)if(dent(x,y,m.x,m.y,44)){m.vx=rnd(-900,900);m.vy=-600;A.tone(1200,.2,{to:1900,v:.12});chispas(m.x,m.y,5,['estrella']);return}
  for(const n of ACT().map(i=>NN[i]))if(dent(x,y,n.x,n.y-75,56)){n.fe=1.4;salta(n,430);A.boing();chispas(n.x,n.y-110,7,['corazon']);return}
  for(const l of LUG){const X=W*l.x,Y=H*l.y+(l.y>.52?30:0);if(abs(x-X)<115*(l.s||1)&&y<Y+14&&y>Y-255){if(E.ent)return;E.ent=l.n;A.toca();A.di(l.n);const ac=ACT(),n=ac.length===1?NN[ac[0]]:abs(NN[0].x-X)<abs(NN[1].x-X)?NN[0]:NN[1],o=n===NN[0]?NN[1]:NN[0];
   Object.assign(n,{tx:X-22,ty:Y+22,meta:l.n});Object.assign(o,{tx:X+44,ty:Y+34,meta:null});chispas(x,y,8);return}}
  if(dent(x,y,W*.085+20,H*.16,85)){E.sol=1.6;A.brillo();chispas(x,y,8,['estrella']);return}
  for(const n of E.nub)if(abs(x-n.x)<85*n.s&&abs(y-n.y)<50*n.s){n.ll=3;A.ruido(1.4,3000,.12,.5);return}
  for(const i of[0,1])if(abs(x-W*(i?.955:.045))<85&&y>H*.44&&y<H*.72){E.arb[i]=1;A.cepilla();for(let j=0;j<3;j++)setTimeout(()=>{if(esc==='mapa')pt('bolita',W*(i?.955:.045)+rnd(-45,45),H*.55,{gr:700,v:1.1,r:17,c:'#ff5b5b'})},j*90);return}
  if(abs(x-W*.89)<125&&abs(y-H*.88)<50){if(E.pat.sa<8){E.pat.v=300;E.pat.sa=1};A.animal(pag===1?'rana':pag===2?'x':'pato');A.splash();for(let i=0;i<9;i++)pt(pag===2?'bolita':'gota',x,y,{c:'#f0d090',vx:rnd(-160,160),vy:rnd(-320,-150),gr:900,v:.8,r:6,va:0});return}
  if(E.ent)return;
  if(y>H*.62){const ac=ACT(),n=ac.length===1?NN[ac[0]]:abs(NN[0].x-x)<abs(NN[1].x-x)?NN[0]:NN[1];n.tx=x;n.ty=lim(y,H*.7,H*.95);n.meta=null;A.tone(500,.1,{to:700,v:.12});pt('corazon',x,y,{vy:-50,v:.7,r:12,c:'#ff7eb6'})}
  else chispas(x,y,6,['estrella'])}};
/* ================= SALON DE MASCOTAS ================= */
const HER=['esponja','ducha','secador','cepillo','galleta','acc'];
function herr(n,x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);if(o.rot)g.rotate(o.rot);
 if(n==='esponja'){rr(-34,-22,68,44,15,gv(-22,22,'#ffe680','#ffc83d'));for(const a of[[-18,-7,6],[6,-10,4],[19,5,6],[-6,9,5],[-23,11,3]])el(a[0],a[1],a[2],a[2]*.8,'#e9a92a');el(-22,-22,13,12,'#fff');el(-3,-27,15,13,'#f4fbff');el(17,-22,11,10,'#fff')}
 if(n==='ducha'){linea('#8fa4c8',13,10,4,'q',42,10,38,44);linea('#c9d6ee',5,10,2,'q',38,7,35,38);g.save();g.rotate(-.12);via(gv(-26,10,'#cfdcf4','#90a6d2'),-12,-26,12,-26,34,4,-34,4);rr(-38,2,76,14,7,'#6f8fd0');for(let i=-2;i<3;i++)el(i*14,12,3.4,3.4,'#dff1ff');g.restore()}
 if(n==='secador'){rr(-4,0,24,44,10,'#d9407f');rr(-1,10,10,22,5,'#ff9fc4');rr(-36,-26,68,38,19,gv(-26,12,'#ff8fbd','#f0508f'));rr(-46,-22,17,30,5,'#7a4fd0');bola(16,-7,14,14,'#ffd34d');el(16,-7,7,7,'#fff')}
 if(n==='cepillo'){g.rotate(-.6);rr(12,-9,50,18,9,'#8d6bf0');rr(-42,-20,62,40,20,gv(-20,20,'#b79cff','#7e57e6'));rr(-34,-12,46,24,12,'#ffd9ea');for(let i=0;i<4;i++)for(let j=0;j<2;j++)el(-26+i*11,-5+j*10,2.6,2.6,'#d9407f')}
 if(n==='galleta'){bola(0,0,32,31,'#e0a562');for(const a of[[-13,-11,'#ff5fa2'],[10,-15,'#7a4a2c'],[16,8,'#4fb4ee'],[-6,14,'#7a4a2c'],[-20,6,'#5cc46a'],[1,0,'#ffd34d']])el(a[0],a[1],5.5,5,a[2])}
 if(n==='acc'){const k=o.acc;if(k===1)corona(0,16,.95);if(k===2)mono(0,0,1,'#ff4f93');if(k===3)lentes(0,0,.62);if(k===4)for(let i=-1;i<2;i++)flor(i*23,abs(i)*8-2,19,['#ff7eb6','#ffd34d','#9f7bff'][i+1],'#fff');if(k===5){via(gv(-40,30,'#8d6bf0','#ff6fa8'),-26,30,0,-34,26,30,'q',0,38,-26,30);el(-5,10,5,5,'#ffe066');el(8,20,5,5,'#fff');estrella(0,-34,11,'#ffe066')}}
 g.restore()}
let bolsa=[];
function nueva(f){if(!bolsa.length)bolsa=[...TIPOS].sort(()=>rnd()-.5);const tipo=bolsa.pop();const q=[...MANCHAS].sort(()=>rnd()-.5).slice(0,6);
 return{tipo,color:pick(COLM[tipo]),f,lodo:q.map(m=>({x:m[0],y:m[1],r:rnd(17,25),a:1})),espuma:[],mojado:0,nudos:[[-52,-52],[56,-48],[-80,14]].map(n=>({x:n[0],y:n[1],a:1,r:rnd(-.3,.3)})),acc:0,boca:0,masca:0,sa:0,sv:0,fe:0,feliz:false,listo:false,sono:0}}
const paso=p=>p.lodo.some(d=>d.a>.02)?0:p.espuma.length?1:p.mojado>.05?2:p.nudos.some(n=>n.a>.02)?3:p.acc?-1:5;
ESC.salon={init(){E={m:[nueva(0),nueva(2)],h:[],est:0};for(const l of[0,1])HER.forEach((n,i)=>E.h.push({n,l,i,acc:1+(l*2+(rnd(5)|0))%5,x:0,y:0,p:null,auto:0,s:1}));this.talla(true)},
 geo(){const s=Math.min(1.22,(H-168-105)/375);return{px:[W*.27,W*.73],py:H-166,s}},
 talla(){if(!E.h)return;const an=Math.min(88,(W/2-34)/6);E.h.forEach(h=>{const c=h.l?W*.75:W*.25;h.hx=c+(h.i-2.5)*an;h.hy=H-66;if(!h.p&&!h.auto){h.x=h.hx;h.y=h.hy}})},
 local(l,x,y){const q=this.geo();return[(x-q.px[l])/q.s,(y-q.py)/q.s]},
 usa(h,dt){let algo=false;for(const l of[0,1]){const p=E.m[l],[x,y]=this.local(l,h.x,h.y),enC=abs(x)<112&&y>-312&&y<24;
   if(h.n==='esponja'&&enC){algo=true;for(const d of p.lodo)if(dent(x,y,d.x,d.y,62))d.a-=dt*1.7;p.lodo=p.lodo.filter(d=>d.a>.02);h.k=(h.k||0)-dt;if(h.k<=0&&p.espuma.length<30){h.k=.07;p.espuma.push({x:lim(x+rnd(-26,26),-88,88),y:lim(y+rnd(-22,22),-285,-12),r:rnd(13,24),a:.2,v:1});pt('burbuja',h.x+rnd(-20,20),h.y,{vy:rnd(-110,-50),vx:rnd(-30,30),v:1.3,r:rnd(6,14),va:0});if(Math.random()<.5)A.frota()}p.fe=.5}
   if(h.n==='ducha'&&abs(x)<130&&y>-430&&y<0){algo=true;for(const f of p.espuma)if(abs(f.x-x)<74&&f.y>y-30){f.a-=dt*2.4;f.v=0}p.espuma=p.espuma.filter(f=>f.a>.06||f.v);for(const d of p.lodo)if(abs(d.x-x)<60&&d.y>y-20)d.a-=dt*.3;p.mojado=Math.min(1,p.mojado+dt*.6);p.fe=.4}
   if(h.n==='secador'&&hyp(x,y+150)<265){algo=true;p.mojado=Math.max(0,p.mojado-dt*.55);p.fe=.4}
   if(h.n==='cepillo'&&enC){algo=true;for(const n of p.nudos)if(dent(x,y,n.x,n.y-208,66)){const a=n.a;n.a-=dt*1.5;if(a>.02&&n.a<=.02)chispas(h.x,h.y,8,['estrella'])}h.k=(h.k||0)-dt;if(h.k<=0){h.k=.16;A.cepilla();pt('estrella',h.x+rnd(-25,25),h.y+rnd(-25,25),{vy:-30,v:.5,r:8,c:'#ffe066'})}p.fe=.5}
   p.nudos=p.nudos.filter(n=>n.a>.02);
   if(h.n==='galleta'&&dent(x,y,0,-184,62)&&!p.masca){p.masca=1.1;A.munch();for(let i=0;i<10;i++)pt('miga',h.x,h.y,{vx:rnd(-150,150),vy:rnd(-200,-30),gr:800,v:.8,r:rnd(3,7)});this.suelta(h);h.s=0;p.fe=2;return}
   if(h.n==='acc'&&(h.auto||h.lejos)&&dent(x,y,0,-248,95)){p.acc=h.acc;h.acc=h.acc%5+1;A.brillo();chispas(h.x,h.y,12);this.suelta(h);h.s=0;h.x=h.hx;h.y=h.hy;p.fe=1.5;return}}
  if(h.n==='ducha')for(let i=0;i<2;i++)pt('gota',h.x+rnd(-32,32),h.y+14,{vy:rnd(420,560),gr:300,v:.5,r:5,va:0});
  if(h.n==='secador'&&Math.random()<dt*22)pt('aire',h.x-50,h.y-6+rnd(-14,14),{vx:-280,v:.5,r:rnd(8,14),va:0});return algo},
 suelta(h){if(h.p){h.p.h=null;h.p=null}h.auto=0;h.lejos=false},
 pinta(dt){const G=this.geo();fondo('salon',()=>{g.fillStyle=gv(0,H*.72,'#ffe3f0','#ffd0e4');g.fillRect(0,0,W,H);for(let x=0;x<W;x+=88){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x,0,44,H*.72)}
   const fy=H*.7;rr(-5,fy-16,W+10,20,0,'#fff');g.fillStyle=gv(fy,H,'#bfeaf2','#93d6e6');g.fillRect(0,fy+2,W,H);for(let i=-9;i<10;i++)linea('rgba(255,255,255,.5)',3,W/2+i*58,fy+2,W/2+i*150,H);for(const y of[.04,.12])linea('rgba(255,255,255,.5)',3,0,fy+H*y,W,fy+H*y);
   for(const q of G.px){el(q,H*.33,186,186,'#ffb3d1');el(q,H*.33,172,172,gr(q-50,H*.24,260,'#f2fdff','#c5ecfa'));for(let i=0;i<14;i++){const a=i*TAU/14;el(q+cos(a)*179,H*.33+sin(a)*179,9,9,'#fff8d2')}linea('#ffffffcc',10,q-100,H*.33-70,'q',q-80,H*.33-110,q-46,H*.33-132)}
   // repisa y adornos
   rr(W/2-62,H*.5,124,12,6,'#d9a06c');for(const[a,c]of[[-40,'#ff7eb6'],[-8,'#7ddc8a'],[26,'#8d6bf0']]){rr(W/2+a-11,H*.5-46,24,46,8,c);rr(W/2+a-5,H*.5-58,12,14,3,'#fff');corazon(W/2+a+1,H*.5-24,7,'#fff')}
   for(const q of G.px){el(q,G.py+16,176,32,'#e88ab4');el(q,G.py+8,176,32,'#ffd9ea');el(q,G.py+6,150,24,'#fff3f8')}
   rr(10,H-124,W/2-18,116,30,'#c98d5e');rr(10,H-130,W/2-18,114,30,gv(H-130,H,'#ffe9c7','#f6cf9c'));rr(W/2+8,H-124,W/2-18,116,30,'#8f78d8');rr(W/2+8,H-130,W/2-18,114,30,gv(H-130,H,'#efe6ff','#cdbcf7'))});
  let agua=false,aire=false;for(const h of E.h){h.s=Math.min(1,h.s+dt*3);if(h.p){h.x+=(h.p.x-h.x)*Math.min(1,dt*26);h.y+=(h.p.y-38-h.y)*Math.min(1,dt*26);if(!dent(h.x,h.y,h.hx,h.hy,60))h.lejos=true}
   else if(h.auto>0){h.auto-=dt;const p=E.m[h.l];let tx=0,ty=-150;if(h.n==='esponja'){const d=p.lodo[0];tx=(d?d.x:sin(T*5)*50)+sin(T*16)*14;ty=(d?d.y:-140)+cos(T*13)*10}
     if(h.n==='ducha'){tx=sin(T*3)*62;ty=-330}if(h.n==='secador'){tx=150;ty=-170+sin(T*4)*60}if(h.n==='cepillo'){const d=p.nudos[0];tx=(d?d.x:0)+sin(T*14)*18;ty=(d?d.y:-40)-208}if(h.n==='galleta')ty=-184;if(h.n==='acc')ty=-250;
     const a=Math.min(1,dt*9);h.x+=(G.px[h.l]+tx*G.s-h.x)*a;h.y+=(G.py+ty*G.s-h.y)*a;if(h.auto<=0)this.suelta(h)}
   else{h.x+=(h.hx-h.x)*Math.min(1,dt*10);h.y+=(h.hy-h.y)*Math.min(1,dt*10)}
   if(h.p||h.auto>0){const act=h.p||hyp(h.x-h.hx,h.y-h.hy)>120;if(act){this.usa(h,dt);if(h.n==='ducha')agua=true;if(h.n==='secador')aire=true}}}
  A.loop('agua',agua);A.loop('aire',aire);
  E.m.forEach((p,l)=>{for(const f of p.espuma)if(f.v)f.a=Math.min(1,f.a+dt*4);p.sv-=1300*dt;p.sa=Math.max(0,p.sa+p.sv*dt);p.fe=Math.max(0,p.fe-dt);p.masca=Math.max(0,p.masca-dt);p.feliz=p.fe>0||p.listo;
   let b=p.masca?abs(sin(p.masca*17))*.8:0,lx=0,ly=0;for(const h of E.h)if(h.p||h.auto>0){const[x,y]=this.local(l,h.x,h.y);if(hyp(x,y+200)<330){lx=lim(x/110,-1,1);ly=lim((y+210)/110,-1,1);if(h.n==='galleta'&&!p.masca)b=1}}
   mascota(p,G.px[l],G.py+4,G.s,{t:T,salta:p.sa,boca:b,lx,ly});
   if(!p.listo&&paso(p)===-1){p.listo=true;p.sv=520;p.sa=1;A.fanfarria();if(!E.dij||T-E.dij>5){A.di('bien');E.dij=T}chispas(G.px[l],G.py-250,30)}
   if(p.listo&&Math.random()<dt*3)pt('estrella',G.px[l]+rnd(-130,130),G.py-rnd(30,340),{vy:-25,v:.8,r:rnd(7,12),c:'#ffe066'})});
  // herramientas en reposo y en uso
  const guia=E.m.map(paso);for(const h of E.h)if(!h.p&&!(h.auto>0)){const su=guia[h.l]===h.i;if(su){const k=1+sin(T*6)*.06;el(h.hx,h.hy,46*k,46*k,'rgba(255,255,255,.95)');el(h.hx,h.hy,40*k,40*k,'#fff3a8')}else el(h.hx,h.hy,40,40,'rgba(255,255,255,.5)');herr(h.n,h.x+(h.n==='secador'?5:h.n==='ducha'?-3:0),h.y+(h.n==='ducha'||h.n==='secador'?-5:0)+(su?abs(sin(T*5))*-7:0),(h.n==='ducha'||h.n==='secador'?.82:.96)*h.s,{acc:h.acc})}
  E.listo=E.m.every(p=>p.listo);E.est=lim(E.est+(E.listo?dt*2:-dt*2),0,1);if(E.est>0){const k=E.est*(1+sin(T*5)*.07),y=H*.46;for(let i=0;i<10;i++){const a=T*.6+i*TAU/10;via('rgba(255,240,150,.6)',W/2,y,W/2+cos(a-.12)*125*k,y+sin(a-.12)*125*k,W/2+cos(a+.12)*125*k,y+sin(a+.12)*125*k)}estrella(W/2,y+5,84*k,'#e8901f');estrella(W/2,y,84*k,'#ffd23e');via('#fff',W/2-15*k,y-24*k,W/2+28*k,y+2*k,W/2-15*k,y+28*k)}},
 encima(){for(const h of E.h)if(h.p||h.auto>0)herr(h.n,h.x,h.y,1.4,{acc:h.acc,rot:h.n==='secador'||h.n==='ducha'?0:sin(T*14)*.12})},
 baja(p){const{x,y}=p,G=this.geo();if(E.listo&&dent(x,y,W/2,H*.46,105)){A.brillo();DESF=E.m;ir('desfile',W/2,H*.46);return}
  let b=null,bd=52;for(const h of E.h){const d=h.auto>0||h.p?hyp(x-h.x,y-h.y):hyp(x-h.hx,y-h.hy);if(d<bd&&!h.p){b=h;bd=d}}
  if(b){b.auto=0;b.p=p;p.h=b;p.t0=T;b.lejos=false;A.toca();return}
  for(const l of[0,1]){const m=E.m[l],[a,c]=this.local(l,x,y);if(abs(a)<105&&c>-320&&c<20){m.fe=1.2;salta(m,380);if(T-m.sono>.5){m.sono=T;A.animal(m.tipo)}chispas(x,y,6,['corazon']);if(!m.dicho||T-m.dicho>9){m.dicho=T;A.nombre(m.tipo)}return}}
  chispas(x,y,5,['estrella'])},
 sube(p){const h=p.h;if(!h||h.p!==p)return;const toque=T-p.t0<.4&&hyp(p.x-p.x0,p.y-p.y0)<24;h.p=null;p.h=null;h.lejos=false;if(toque)h.auto=h.n==='galleta'||h.n==='acc'?1.5:2.8}};
/* ================= DESFILE ================= */
let DESF=null;
ESC.desfile={init(){const m=DESF||[nueva(0),nueva(1)];m.forEach(p=>Object.assign(p,{lodo:[],espuma:[],mojado:0,nudos:[],feliz:true,masca:0}));E={t:0,m,q:[0,1,2,3].map(i=>({sa:0,sv:0}))};A.fanfarria();A.di('desfile');confeti(90)},
 pos(i){const c=W/2+(i-1.5)*W*.225,k=lim(E.t/4.2,0,1),e=k*k*(3-2*k);return lerp(c-W*1.05,c,e)},
 pinta(dt){E.t+=dt;fondo('desfile',()=>{g.fillStyle=gv(0,H,'#5a3fb8','#b46be0');g.fillRect(0,0,W,H);for(let i=0;i<46;i++)estrella((i*197)%W,(i*83)%(H*.55),4+i%4*2,'rgba(255,240,170,.75)',i);
   for(let i=0;i<3;i++){const x=W*(.2+i*.3);via('rgba(255,246,190,.16)',x-20,0,x+20,0,x+170,H*.82,x-170,H*.82)}
   el(W/2,H*.96,W*.72,H*.24,'#7a3cc0');el(W/2,H*.93,W*.72,H*.235,gv(H*.7,H,'#ffb9da','#ff7eb6'));el(W/2,H*.9,W*.6,H*.13,'rgba(255,255,255,.22)');
   for(const q of[0,1]){g.save();if(q){g.translate(W,0);g.scale(-1,1)}for(let i=0;i<4;i++)via(gv(0,H,i%2?'#ff5f97':'#f04583','#c42a68'),i*30,0,(i+1)*30+12,0,'q',(3-i)*17+24,H*.45,Math.max(0,54-i*18)+12,H*.86,Math.max(0,38-i*18),H*.86,'q',(3-i)*14,H*.4,i*30,0);rr(0,H*.42,58,17,8,'#ffd34d');g.restore()}
   for(let i=0;i<Math.ceil(W/92)+1;i++){g.fillStyle=i%2?'#ff5f97':'#ef3f7e';g.beginPath();g.ellipse(i*92,0,50,64,0,0,Math.PI);g.fill();el(i*92+46,40,8,8,'#ffd34d')}});
  const an=E.t<4.2,b=E.t*7;[0,1,2,3].forEach(i=>{const q=E.q[i];q.sv-=1200*dt;q.sa=Math.max(0,q.sa+q.sv*dt);const x=this.pos(i),y=H*.86,sa=q.sa+(an?abs(sin(b+i))*16:abs(sin(b*.6+i*1.5))*22);
   if(i%2)mascota(E.m[i>>1],x,y,.86,{t:T,salta:sa,rot:sin(b*.6+i)*.06});else muneca(x,y,1.45,M[i>>1],{t:T,anda:an,feliz:true,salta:sa,gira:an?1:cos(lim((E.t-7-i*.6)/1,0,1)*TAU)})});
  if(Math.random()<dt*9)pt('papel',rnd(W),-15,{vx:rnd(-30,30),vy:rnd(130,240),v:5,r:rnd(7,13),c:pick(COL),va:rnd(-6,6)});
  if(E.t>15&&!E.pre){E.pre=1;premio()}if(E.t>18.2)ir('salon')},
 baja(p){for(let i=3;i>=0;i--)if(abs(p.x-this.pos(i))<95&&p.y>H*.42){salta(E.q[i],500);if(i%2)A.animal(E.m[i>>1].tipo);else A.boing()}chispas(p.x,p.y,18);A.pop(rnd(8)|0)}};
/* ================= BURBUJAS ================= */
const CARAS=['gato','perro','conejo','unicornio','dino','pato','pollito','rana','vaca'],NC=Object.assign({},NOMB,{pato:'patito',pollito:'pollito',rana:'ranita',vaca:'vaquita'});
ESC.burbujas={init(){E={b:[],s:0,n:0,am:[],fl:[],es:[],dicho:0,ult:0,g:16};for(let i=0;i<7;i++)this.nace(rnd(H*.2,H*.9))},
 nace(y){const r=rnd(50,78),u=rnd();E.b.push({x:rnd(80,W-80),y:y||H+r,r,v:rnd(38,82),f:rnd(9),k:u<.58?pick(CARAS):pick(['estrella','flor','corazon','nota']),c:pick(COL),vi:1,ap:0})},
 cont(b,x,y,r){if(CARAS.includes(b.k))carita(b.k,x,y+r*.06,r*.56);else if(b.k==='estrella')estrella(x,y,r*.5,b.c,sin(T*2+b.f)*.2);else if(b.k==='flor')flor(x,y,r*.55,b.c,'#fff6c9',T*.5);else if(b.k==='corazon')corazon(x,y,r*.46,b.c);
  else if(b.k==='nota'){linea(b.c,r*.1,x+r*.14,y+r*.25,x+r*.14,y-r*.4,'q',x+r*.4,y-r*.3,x+r*.36,y-r*.05);el(x,y+r*.26,r*.19,r*.14,b.c,-.3)}},
 pinta(dt){fondo('burb',()=>{cielo(['#8c7bea','#f7a8d8','#ffd9a8']);el(W*.82,H*.3,70,70,'#fff3c4');el(W*.82,H*.3,100,100,'rgba(255,243,196,.3)');for(const[a,b,s]of[[.14,.16,.9],[.52,.1,1.1],[.7,.34,.7],[.3,.38,.7]])nube(W*a,H*b,s,'rgba(255,255,255,.55)');
   via('#c58be0',0,H*.72,'q',W*.2,H*.52,W*.42,H*.7,'q',W*.68,H*.5,W,H*.68,W,H,0,H);via(gv(H*.72,H,'#8fdc7c','#4fae69'),0,H*.82,'q',W*.3,H*.7,W*.55,H*.8,'q',W*.8,H*.72,W,H*.8,W,H,0,H);pasto(34,99)});
  for(const s of E.es)estrella(s.x,s.y,s.r*(1+sin(T*4+s.x)*.15),'#fff0a0',T*.2);
  for(const f of E.fl){f.s=Math.min(1,f.s+dt*2.5);linea('#3f9a50',6*f.s,f.x,f.y,'q',f.x+5,f.y-24,f.x+sin(T*1.5+f.x)*4,f.y-46*f.s);flor(f.x+sin(T*1.5+f.x)*4,f.y-50*f.s,23*f.s,f.c,'#fff6c9')}
  E.am.sort((a,b)=>a.fy-b.fy);for(let i=E.am.length-1;i>=0;i--){const a=E.am[i];a.t+=dt;a.vy+=1100*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;if(a.y>a.fy){a.y=a.fy;if(!a.fuera)a.vx*=.5;a.vy=a.sal>0?-rnd(200,330):0;a.sal--;if(a.sal<=0&&Math.random()<dt*.5)a.sal=2}if(!a.fuera)a.x=lim(a.x,50,W-50);if(a.fuera&&(a.x<-60||a.x>W+60))E.am.splice(i,1)}
  for(const a of E.am){sombra(a.x,a.fy+28,26,7);carita(a.k,a.x,a.y,33)}
  E.s-=dt;if(E.s<=0&&E.b.length<13){E.s=rnd(.35,.8);this.nace()}
  if(E.n>=E.g&&!E.b.some(b=>b.gig)){E.g=E.n+20;E.b.push({x:W/2,y:H+150,r:150,v:75,f:0,k:'arco',c:'#fff',vi:7,gig:true,ap:0})}
  for(let i=E.b.length-1;i>=0;i--){const b=E.b[i];b.f+=dt;b.y-=b.v*dt*(b.gig?lim((b.y-H*.42)/150,0,1):1);b.ap=Math.max(0,b.ap-dt*3);if(b.y<-b.r-10){E.b.splice(i,1);continue}const x=b.x+sin(b.f*1.3)*(b.gig?20:26),k=1+sin(b.f*3)*.025+b.ap*.12*sin(b.ap*20);b.X=x;
   if(b.gig){for(let j=0;j<7;j++){const a=T*.7+j*TAU/7;carita(CARAS[j],x+cos(a)*82,b.y+sin(a)*82,29)}estrella(x,b.y,34,'#ffd34d',T)}else this.cont(b,x,b.y,b.r);
   burbuja(x,b.y,b.r*k)}},
 pop(b){const i=E.b.indexOf(b);if(i<0)return;if(b.gig&&--b.vi>0){b.ap=1;A.tone(260+(7-b.vi)*70,.25,{to:480+(7-b.vi)*80,v:.3});chispas(b.X,b.y,6);return}
  E.b.splice(i,1);E.n++;A.pop(E.ult++);if(E.n%30===0)premio();for(let j=0;j<9;j++){const a=j*TAU/9;pt('burbuja',b.X+cos(a)*b.r,b.y+sin(a)*b.r,{vx:cos(a)*130,vy:sin(a)*130,v:.5,r:rnd(6,12),va:0})}
  if(b.gig){A.fanfarria();A.di('bien');confeti(80);chispas(b.X,b.y,40);CARAS.forEach(k=>this.suelta(k,b.X,b.y,3));return}
  chispas(b.X,b.y,5);if(CARAS.includes(b.k)){this.suelta(b.k,b.X,b.y,1);A.animal(b.k);if(T-E.dicho>3){E.dicho=T;A.nombre(b.k)}}
  else if(b.k==='flor'){E.fl.push({x:lim(b.X,30,W-30),y:H*rnd(.84,.95),s:0,c:b.c});if(E.fl.length>22)E.fl.shift()}else if(b.k==='estrella'){E.es.push({x:b.X,y:rnd(H*.04,H*.34),r:rnd(9,16)});if(E.es.length>26)E.es.shift();A.brillo()}else if(b.k==='nota')[0,2,4,7].forEach((q,j)=>A.tone(A.esc[q],.35,{d:j*.1,v:.2}));else chispas(b.X,b.y,14,['corazon'])},
 suelta(k,x,y,m){E.am.push({k,x,y,vx:rnd(-90,90)*m,vy:-260,fy:H*rnd(.83,.93),sal:3,t:0});const v=E.am.filter(a=>!a.fuera);v.sort((a,b)=>b.t-a.t);for(const a of v.slice(0,Math.max(0,v.length-13))){a.fuera=true;a.vx=a.x<W/2?-260:260;a.sal=9}},
 toca(x,y,mg){for(let i=E.b.length-1;i>=0;i--){const b=E.b[i];if(hyp(x-(b.X||b.x),y-b.y)<b.r+mg){this.pop(b);return true}}return false},
 baja(p){if(this.toca(p.x,p.y,14))return;for(const a of E.am)if(dent(p.x,p.y,a.x,a.y,44)){a.vy=-480;a.sal=1;A.animal(a.k);chispas(a.x,a.y,6,['corazon']);return}p.sopla=1;this.sopla(p)},
 sopla(p){A.tone(rnd(700,1100),.08,{to:1400,v:.06});for(let i=0;i<2;i++)pt('burbuja',p.x+rnd(-14,14),p.y+rnd(-14,14),{vx:rnd(-40,40),vy:rnd(-130,-60),v:rnd(1,1.8),r:rnd(8,20),va:0})},
 mueve(p){p.ac=(p.ac||0)+hyp(p.dx,p.dy);if(p.ac>34){p.ac=0;const b=E.b.find(b=>!b.gig&&hyp(p.x-(b.X||b.x),p.y-b.y)<b.r);if(b)this.pop(b);else this.sopla(p)}}};
/* ================= VESTIDOR ================= */
const OPC=[['pelo',NPELO],['cpelo',PELO.length],['piel',PIEL.length],['ropa',ROPA.length],['pat',NPAT],['acc',NACC]];
ESC.vestidor={init(){E={d:[{g:9,fe:0,sa:0,sv:0},{g:9,fe:0,sa:0,sv:0}],k:{}}},
 bot(l,i){const c=l?W*.75:W*.25,dx=Math.min(182,W*.25-56);return{x:c+(i<3?-dx:dx),y:H*.36+(i%3)*H*.205}},
 pinta(dt){fondo('vest',()=>{for(const l of[0,1]){const x=l*W/2,c=l?['#dccbff','#c3a9ff']:['#ffd6e8','#ffb5d5'];g.fillStyle=gv(0,H*.76,...c);g.fillRect(x,0,W/2,H*.78);for(let i=0;i<30;i++){const X=x+((i*97)%(W/2-30))+15,Y=(i*61)%(H*.72);l?estrella(X,Y,8,'rgba(255,255,255,.45)',i):corazon(X,Y,9,'rgba(255,255,255,.45)')}
   g.fillStyle=gv(H*.76,H,l?'#a98af0':'#ff9cc6',l?'#8465d6':'#ee74a9');g.fillRect(x,H*.76,W/2,H*.24);rr(x,H*.755,W/2,12,0,'#ffffffcc');const cx=x+W/4;rr(cx-124,H*.13,248,H*.68,124,l?'#8465d6':'#ee5f9d');rr(cx-111,H*.147,222,H*.655,111,gv(H*.13,H*.8,'#f4fdff','#cdeefb'));linea('rgba(255,255,255,.95)',11,cx-80,H*.34,'q',cx-76,H*.23,cx-34,H*.185);mono(cx,H*.125,1.2,l?'#ffd34d':'#ff4f93');el(cx,H*.885,150,34,'rgba(70,30,120,.18)');el(cx,H*.875,146,32,'#fff')}
   rr(W/2-5,0,10,H,0,'#fff')});
  [0,1].forEach(l=>{const d=E.d[l],c=l?W*.75:W*.25;d.g+=dt;d.fe=Math.max(0,d.fe-dt);d.sv-=1100*dt;d.sa=Math.max(0,d.sa+d.sv*dt);muneca(c,H*.875,2.15,M[l],{t:T+l,feliz:d.fe>0,salta:d.sa,gira:d.g<.55?cos(d.g/.55*TAU):1});
   OPC.forEach(([k,n],i)=>{const b=this.bot(l,i),q=E.k[l+k]=Math.max(0,(E.k[l+k]||0)-dt*4),sg=(M[l][k]+1)%n;boton(b.x,b.y,48,l?'#8d6bf0':'#ff6fa8',1-q*.14);el(b.x,b.y,38,38,'#fff');g.save();g.translate(b.x,b.y);
    if(k==='pelo'){g.save();g.scale(.34,.34);g.translate(0,142);const c=PELO[M[l].cpelo];pelo(sg,c,true,0);bola(0,-136,52,47,PIEL[M[l].piel]);ojo(-20,-128,11);ojo(20,-128,11);pelo(sg,c,false,0);g.restore()}
    if(k==='cpelo'){for(let j=0;j<5;j++)linea(j%2?luz(PELO[sg],.2):PELO[sg],10,-20+j*10,-24,'q',-28+j*10,0,-18+j*9,25);rr(-26,-29,52,10,5,'#ffd34d')}
    if(k==='piel'){bola(0,0,28,27,PIEL[sg]);ojo(-10,-3,5);ojo(10,-3,5);linea('#a02c4c',2.5,-6,9,'q',0,15,6,9)}
    if(k==='ropa'){via(gv(-28,28,luz(ROPA[sg],.2),ROPA[sg]),-11,-28,11,-28,9,-8,28,24,'q',0,33,-28,24,-9,-8);linea('#fff',4,-10,-8,'q',0,-5,10,-8)}
    if(k==='pat'){el(0,0,31,31,ROPA[M[l].ropa]);for(const a of[[-12,-12],[12,-9],[-10,12],[13,13]]){if(sg===1)el(a[0],a[1],6,6,'#fff');if(sg===2)corazon(a[0],a[1],8,'#fff');if(sg===3)estrella(a[0],a[1],9,'#fff3a6')}}
    if(k==='acc'){if(sg===0){g.globalAlpha=.4;corona(0,10,.7);g.globalAlpha=1;linea('#ff5b6b',6,-20,20,20,-20)}else{g.scale(.62,.62);g.translate(sg===4?0:sg===2?-26:0,sg===4?212:sg===3?190:sg===1?196:182);accM(sg)}}
    g.restore()})})},
 baja(p){for(const l of[0,1]){for(let i=0;i<6;i++){const b=this.bot(l,i);if(dent(p.x,p.y,b.x,b.y,62)){const[k,n]=OPC[i],d=E.d[l];M[l][k]=(M[l][k]+1)%n;guardaM();E.k[l+k]=1;d.fe=1;salta(d,300);if(k==='ropa'||k==='acc')d.g=0;A.pop(M[l][k]);chispas(l?W*.75:W*.25,H*.6,9);return}}
   if(abs(p.x-(l?W*.75:W*.25))<100&&p.y>H*.3){const d=E.d[l];d.fe=1.3;salta(d,480);d.g=0;A.boing();chispas(p.x,p.y,10,['corazon'])}}}};
/* ================= A DORMIR ================= */
ESC.dormir={init(){A.di('dormir')},pinta(dt){fondo('dormir',()=>{g.fillStyle=gv(0,H,'#20184f','#4a3a93');g.fillRect(0,0,W,H);for(let i=0;i<60;i++)estrella((i*173)%W,(i*97)%(H*.62),2+i%4*1.6,'rgba(255,240,180,.8)',i);g.save();g.translate(W*.8,H*.2);via('#ffeeb0',14,-64,'c',-90,-58,-90,62,22,62,'c',-34,40,-40,-40,14,-64);g.restore();
   rr(W/2-300,H*.4,600,H*.5,50,'#7a4fb8');rr(W/2-282,H*.425,564,H*.4,40,'#9468d2');for(const q of[-1,1]){rr(W/2+q*132-108,H*.52,216,116,46,'#e6e0ff');rr(W/2+q*132-100,H*.525,200,96,42,'#fff')}});
  for(const l of[0,1]){g.save();g.beginPath();g.rect(0,0,W,H*.74);g.clip();muneca(W/2+(l?132:-132),H*.86,1.4,Object.assign({},M[l],{acc:0}),{t:T*.4,duerme:true});g.restore()}
  const b=sin(T*1.2)*5;via(gv(H*.68,H,'#ff9cc6','#d95f9d'),W/2-312,H*.72-b,'q',W/2-140,H*.66-b*2,W/2,H*.71-b,'q',W/2+140,H*.66-b*2,W/2+312,H*.72-b,W/2+320,H*.95,W/2-320,H*.95);for(let i=0;i<9;i++)estrella(W/2-250+i*62,H*(i%2?.87:.79),13,'#ffd9ea',i);
  if(Math.random()<dt*1.3)pt('z',W/2+pick([-90,175]),H*.5,{vy:-45,vx:12,v:2.4,r:rnd(24,40)})},
 baja(p){for(let i=0;i<5;i++)pt('estrella',p.x+rnd(-20,20),p.y+rnd(-20,20),{vy:-30,v:1,r:rnd(6,12),c:'#ffeeb0'});A.tone(pick(A.esc)/2,.8,{v:.1})}};

/* ================= ENTRADA ================= */
const POS=e=>[e.clientX/S,e.clientY/S];
const CASA=n=>!['titulo','mapa','dormir'].includes(n);
cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}if(esc!=='titulo')A.start();QUIETO=0;const[x,y]=POS(e),p={id:e.pointerId,x,y,x0:x,y0:y,dx:0,dy:0,h:null};P.set(e.pointerId,p);
 if(cam){p.muerto=true;return}
 if((esc==='mapa'||esc==='dormir'||esc==='titulo')&&dent(x,y,CX(),CY(),44)){p.papas=true;papasT=0;return}
 if(CASA(esc)&&dent(x,y,62,62,60)){p.muerto=true;A.toca();ir(CASAP(),62,62);return}
 const s=ESC[esc];if(s.baja)s.baja(p)});
cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const[x,y]=POS(e);p.dx=x-p.x;p.dy=y-p.y;p.x=x;p.y=y;if(!p.muerto&&!p.papas&&ESC[esc].mueve)ESC[esc].mueve(p)});
const fin=ok=>e=>{const p=P.get(e.pointerId);if(!p)return;P.delete(e.pointerId);if(ok)A.start();if(!p.muerto&&!p.papas&&!cam&&ESC[esc].sube&&(ok||esc!=='titulo'))ESC[esc].sube(p)};
cv.addEventListener('pointerup',fin(true));cv.addEventListener('pointercancel',fin(false));
for(const n of['touchstart','touchmove','touchend'])cv.addEventListener(n,e=>e.preventDefault(),{passive:false});
for(const n of['gesturestart','gesturechange','contextmenu','dblclick'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
addEventListener('resize',talla);addEventListener('orientationchange',()=>setTimeout(talla,250));
addEventListener('blur',()=>P.forEach((p,k)=>{if(p.h&&p.h.p===p)p.h.p=null;P.delete(k)}));

let ant=0,gu=0,RESTO=0;
function cuadro(dt){T+=dt;RED.pulso();g.setTransform(DP*S,0,0,DP*S,0,0);g.globalAlpha=1;
 if(ESC[esc].pinta(dt)===true){RESTO+=dt;return}const dtR=dt+RESTO;RESTO=0;dt=Math.min(.05,dtR);pintaPart(dt);if(ESC[esc].encima)ESC[esc].encima();guiaMano(dt);
 if(CASA(esc)){boton(62,62,42,'#ffb02e');casita(62,64,.95)}
 if(esc==='mapa'||esc==='dormir'||esc==='titulo'){engrane(CX(),CY(),26);let hold=false;P.forEach(p=>{if(p.papas)hold=true});if(hold){papasT+=dt;g.strokeStyle='#ff4f93';g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(CX(),CY(),32,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,papasT/2));g.stroke();if(papasT>=2){P.clear();abrePapas()}}}
 pintaPremio(dt);
 if(cam){cam.t+=dt;const R=hyp(W,H),k=cam.t<.45?1-cam.t/.45:cam.t<.55?0:(cam.t-.55)/.45;if(!cam.listo&&cam.t>=.5){cam.listo=true;entra(cam.n);cam.x=W/2;cam.y=H/2}
  g.fillStyle='#ff8fbd';g.beginPath();g.rect(0,0,W,H);g.arc(cam.x,cam.y,Math.max(0,R*k*k),0,TAU,true);g.fill();if(k<.35){g.globalAlpha=1-k/.35;corazon(W/2,H/2,60+sin(T*9)*6,'#fff');g.globalAlpha=1}if(cam.t>=1)cam=null}
 if(esc==='titulo'&&CFG.lim&&USO.s>=CFG.lim*60&&A.ac&&!cam&&USO.d===hoy())ir('dormir');
 if(esc!=='titulo'&&esc!=='dormir'){if(USO.d!==hoy())USO={d:hoy(),s:0};USO.s+=dtR;gu+=dtR;if(gu>5){gu=0;guardaUso()}if(CFG.lim&&USO.s>=CFG.lim*60&&!cam&&!PEG&&esc!=='desfile')ir('dormir')}}
function lazo(t){mide(t-ant);const dt=Math.min(.05,(t-ant)/1000||.016);ant=t;if(!window.PAUSA)cuadro(dt);requestAnimationFrame(lazo)}
