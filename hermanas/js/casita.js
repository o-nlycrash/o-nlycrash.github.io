/* Juegos de cerca dentro del mundo: bañar, cocinar y la casa de muñecas. Se abren encima y al cerrar todo sigue igual */
'use strict';
Object.assign(D,{masa:['masa','dough'],jitomate:['tomate','tomato'],queso:['queso','cheese'],lecheb:['leche','milk'],harina:['harina','flour'],chocolate:['chocolate','chocolate'],jugo:['jugo','juice'],sopa:['sopa','soup'],ensalada:['ensalada','salad'],mama:['mamá','mom']});
const _cosaC=cosa;cosa=function(k,x,y,r){
 if(k==='jitomate'||k==='queso')return k==='queso'?topin(k,x,y,r*1.1):(bola(x,y+r*.08,r*.78,r*.7,'#f0463c'),via('#4fb765',x-r*.45,y-r*.5,'q',x-r*.1,y-r*.5,x,y-r*.95,'q',x+r*.1,y-r*.5,x+r*.45,y-r*.5,'q',x+r*.1,y-r*.35,x,y-r*.2,'q',x-r*.1,y-r*.35,x-r*.45,y-r*.5));
 if(k==='bano')return dibCui('bano',x,y,r);if(k==='lecheb'){via('#dbe9ff',x-r*.48,y-r*.35,x-r*.3,y-r*.8,x+r*.3,y-r*.8,x+r*.48,y-r*.35);rr(x-r*.34,y-r*.95,r*.68,r*.2,r*.05,'#7bb8ff');rr(x-r*.48,y-r*.36,r*.96,r*1.2,r*.08,'#ffffff');rr(x-r*.48,y+r*.1,r*.96,r*.42,0,'#7bb8ff');el(x,y+r*.3,r*.16,r*.2,'#fff');return}
 if(k==='masa'){bola(x,y+r*.15,r*.85,r*.6,'#f6dfb6');el(x-r*.25,y-r*.05,r*.2,r*.1,'#fff6e0');return}
 if(k==='harina'){rr(x-r*.55,y-r*.6,r*1.1,r*1.35,r*.16,'#efd9b0');rr(x-r*.55,y-r*.72,r*1.1,r*.26,r*.08,'#e6d3ae');rr(x-r*.55,y-r*.05,r*1.1,r*.42,0,'#ffc83e');for(const q of[-.2,0,.2])el(x+q*r,y+r*.16,r*.07,r*.14,'#fff');return}
 if(k==='chocolate'){rr(x-r*.6,y-r*.75,r*1.2,r*1.5,r*.12,'#7a4a2c');for(let i=0;i<2;i++)for(let j=0;j<3;j++)rr(x-r*.5+i*r*.53,y-r*.65+j*r*.46,r*.46,r*.38,r*.06,'#96603c');return}
 if(k==='jugo'){via('#ffb347',x-r*.5,y-r*.4,x+r*.5,y-r*.4,x+r*.38,y+r*.8,x-r*.38,y+r*.8);via('rgba(255,255,255,.55)',x-r*.56,y-r*.7,x+r*.56,y-r*.7,x+r*.5,y-r*.4,x-r*.5,y-r*.4);linea('#ff5f9a',r*.12,x+r*.1,y,x+r*.42,y-r*1.05);el(x-r*.45,y-r*.62,r*.28,r*.28,'#ff9a2e');el(x-r*.45,y-r*.62,r*.18,r*.18,'#ffd08a');return}
 if(k==='sopa'||k==='ensalada'){via(k==='sopa'?'#5da9f7':'#ffffff',x-r*.9,y,x+r*.9,y,'q',x+r*.75,y+r*.8,x,y+r*.8,'q',x-r*.75,y+r*.8,x-r*.9,y);el(x,y,r*.9,r*.28,k==='sopa'?'#ff9a4a':'#7ccf6a');if(k==='sopa'){for(const q of[-.4,.05,.45])el(x+q*r,y,r*.14,r*.07,'#ffd23e');for(const q of[-.3,.1,.45])linea('rgba(255,255,255,.85)',r*.07,x+q*r,y-r*.35,'q',x+q*r+r*.14,y-r*.55,x+q*r,y-r*.8)}else{for(const[a,b,c]of[[-.45,-.08,'#4fb765'],[.4,-.1,'#4fb765'],[0,-.18,'#63c877']])el(x+a*r,y+b*r,r*.32,r*.2,c);el(x-r*.1,y-r*.06,r*.15,r*.13,'#f0463c');el(x+r*.3,y+r*.02,r*.14,r*.12,'#f0463c');el(x-r*.5,y+r*.04,r*.12,r*.07,'#ff9a3c')}return}
 if(k==='mama')return muneca(x,y+r*.98,r/92,MAMA,{t:1,feliz:true});
 return _cosaC(k,x,y,r)};
const MAMA={pelo:1,cpelo:0,piel:1,ropa:2,pat:2,acc:3};
const MINI={
 di(p,l){const t=HADA[p.i].tono;A.habla(l.map(a=>[a[0],a[1],t]))},
 abre(p,k,o={}){A.calla();p.mini=Object.assign({k,t:0,dx:0,dy:0},o);p.pan='mini';p.jx=p.jy=0;p.pb=null;p.preg=null;this[k].ini(p,p.mini)},
 cierra(p){const m=p.mini;p.mini=null;p.pan=null;p.desc=Math.max(p.desc||0,10);A.calla();if(m&&m.fin)m.fin(!!m.ok)},
 X:v=>[v.x+v.w-46,48],
 pinta(p,v,dt){const m=p.mini;m.t+=dt;g.save();g.beginPath();g.rect(v.x,0,v.w,H);g.clip();this[m.k].pinta(p,m,v,dt);if(p.mini){const[x,y]=this.X(v);boton(x,y,32,'#ff5f7a');linea('#fff',8,x-11,y-11,x+11,y+11);linea('#fff',8,x+11,y-11,x-11,y+11)}g.restore()},
 baja(p,v,x,y){const[a,b]=this.X(v);if(dent(x,y,a,b,46)){A.toca();this.cierra(p);return}const m=p.mini;m.ap=true;m.dx=x;m.dy=y;m.px=x;m.py=y;m.mov=0;if(this[m.k].baja)this[m.k].baja(p,m,v,x,y)},
 mueve(p,v,x,y){const m=p.mini;if(!m||!m.ap)return;m.mov+=hyp(x-m.dx,y-m.dy);const d=hyp(x-m.dx,y-m.dy);m.dx=x;m.dy=y;if(this[m.k].mueve)this[m.k].mueve(p,m,v,x,y,d)},
 sube(p,v){const m=p.mini;if(!m)return;m.ap=false;if(this[m.k].sube)this[m.k].sube(p,m,v)}};
const uM=v=>Math.min(v.w/820,H/700);
/* ---------- a banarse ---------- */
const PASOB=[['Frota con la esponja.','sponge','esponja'],['Ahora el agua para quitar el jabón.','water','ducha'],['Sécalo con la toalla.','towel','toalla']];
function toalla(x,y,r){rr(x-r*.8,y-r*.65,r*1.6,r*1.3,r*.2,'#ff9ccb');rr(x-r*.8,y+r*.3,r*1.6,r*.16,0,'#fff');for(let i=0;i<7;i++)rr(x-r*.75+i*r*.22,y+r*.6,r*.1,r*.2,3,'#ffd1e6')}
MINI.bano={ini(p,m){m.f=0;m.que=m.que||'bebe';m.lodo=[];m.esp=[];m.got=[];m.est=[];for(let i=0;i<10;i++){const a=i*2.4,d=.25+.55*((i*37%10)/10);m.lodo.push({x:cos(a)*d,y:sin(a)*d*.85-.05,r:.13+.07*(i%3),a:1})}MINI.di(p,[['es',PASOB[0][0]],['en',PASOB[0][1]]])},
 C:v=>[v.x+v.w/2,H*.45,165*uM(v)],
 mueve(p,m,v,x,y,d){if(m.f>2)return;const[cx,cy,R]=this.C(v),a=(x-cx)/R,b=(y-cy)/R,L=[m.lodo,m.esp,m.got][m.f];let n=0;for(const q of L)if(hyp(q.x-a,q.y-b)<(m.f===1?.62:.5)){q.a-=d/R*[.36,.5,.8][m.f];n++}m.r=(m.r||0)+d;m.re=(m.re||0)+d/R;
  if(m.f===0&&hyp(a,b)<1.15&&m.esp.length<34&&m.r>14){m.r=0;m.esp.push({x:lim(a+rnd(-.3,.3),-.95,.95),y:lim(b+rnd(-.3,.3),-.85,.8),r:rnd(.1,.2),a:1})}
  if(n&&T-(m.so||0)>.3){m.so=T;if(m.f===0)A.pop(rnd(8)|0);else if(m.f===1)A.splash();else A.ruido(.1,900,.12,1.2)}if(n&&T-(m.ri||0)>3.2){m.ri=T;m.que==='bebe'?A.tone(880,.12,{to:1200,v:.12}):A.animal(m.que);m.sal=.5}
  [m.lodo,m.esp,m.got].forEach((l,i)=>{if(i===m.f)for(let k=l.length-1;k>=0;k--)if(l[k].a<=.08)l.splice(k,1)});if(!L.length||m.re>[26,14,14][m.f])this.sigue(p,m)},
 sigue(p,m){if(m.f===0)m.lodo.length=0;if(m.f===1)m.esp.length=0;if(m.f===2)m.got.length=0;m.re=0;m.f++;A.brillo();if(m.f===1&&!m.esp.length)m.esp.push({x:0,y:0,r:.2,a:1});if(m.f===2)for(let i=0;i<14;i++)m.got.push({x:rnd(-.75,.75),y:rnd(-.7,.6),r:rnd(.05,.09),a:1});if(m.f<3)MINI.di(p,[['es','¡Muy bien!'],['es',PASOB[m.f][0]],['en',PASOB[m.f][1]]]);else{m.ok=true;m.fi=T+4.6;A.fanfarria();MINI.di(p,[['es','¡Quedó limpiecito y huele muy rico!'],['en','All clean!']])}},
 pinta(p,m,v,dt){const u=uM(v),[cx,cy,R]=this.C(v);g.fillStyle='#d9f3ff';g.fillRect(v.x,0,v.w,H);for(let y=0;y<H;y+=74*u)for(let x=0;x<v.w;x+=74*u)rr(v.x+x+3,y+3,74*u-6,74*u-6,8,((x+y)/(74*u)|0)%2?'#e8f8ff':'#cdeeff');rr(v.x,H*.8,v.w,H*.2,0,'#b9a7ee');
  m.sal=Math.max(0,(m.sal||0)-dt);const by=cy-abs(sin(m.sal*12))*14*u-(m.f>2?abs(sin(m.t*6))*20*u:0);
  /* tina por detras, quien se bana, tina por delante */
  el(cx,cy+R*.86,R*1.75,R*.36,'#e8e2fa');el(cx,cy+R*.86,R*1.58,R*.27,'#8fdcff');
  if(m.que!=='bebe'&&m.que!=='muneca')bola(cx,cy+R*.78,R*.7,R*.55,{gato:'#ffb05c',perro:'#d99a5e',vaca:'#fff',oveja:'#fbf7ff',cerdo:'#ffb3c8',unicornio:'#fff5fc',pinguino:'#3f4a78',elefante:'#a9bcd8',jirafa:'#ffd35c',leon:'#ffc04a',oso:'#b57a4a',mono:'#9a6238',caballo:'#b9794a',rana:'#7ed957',tortuga:'#8fd07a',pato:'#ffd84a',pollito:'#ffe04f'}[m.que]||'#f7e6ee');
  cosa(m.que,cx,by,R*.98);
  for(const q of m.lodo){g.globalAlpha=lim(q.a,0,1)*.85;el(cx+q.x*R,by+q.y*R,q.r*R,q.r*R*.8,'#8a5a34');el(cx+q.x*R-q.r*R*.3,by+q.y*R-q.r*R*.2,q.r*R*.35,q.r*R*.25,'#a87448')}
  for(const q of m.got){g.globalAlpha=lim(q.a,0,1);el(cx+q.x*R,by+q.y*R,q.r*R*.8,q.r*R,'#6cc8ff');el(cx+q.x*R-q.r*R*.2,by+q.y*R-q.r*R*.3,q.r*R*.25,q.r*R*.25,'#fff')}
  for(const q of m.esp){g.globalAlpha=lim(q.a,0,1)*.95;el(cx+q.x*R,by+q.y*R,q.r*R,q.r*R,'#ffffff');el(cx+q.x*R+q.r*R*.2,by+q.y*R+q.r*R*.25,q.r*R*.7,q.r*R*.65,'#e3f4ff');el(cx+q.x*R-q.r*R*.35,by+q.y*R-q.r*R*.35,q.r*R*.25,q.r*R*.2,'#fff')}g.globalAlpha=1;
  via(gv(cy+R*.8,cy+R*1.8,'#ffffff','#d8cdf6'),cx-R*1.75,cy+R*.88,'q',cx,cy+R*1.32,cx+R*1.75,cy+R*.88,'q',cx+R*1.6,cy+R*1.85,cx+R*.9,cy+R*1.85,cx-R*.9,cy+R*1.85,'q',cx-R*1.6,cy+R*1.85,cx-R*1.75,cy+R*.88);
  if(m.f<2)for(let i=0;i<9;i++)el(cx+(i-4)*R*.38,cy+R*(1-.0*i)+sin(m.t*2+i)*4+R*.1*(1-abs(i-4)/4),R*.2,R*.17,'#ffffffee');
  if(m.f>2){for(let i=0;i<8;i++){const a=i*TAU/8+m.t*.8;estrella(cx+cos(a)*R*1.35,cy-R*.1+sin(a)*R*1.05,(14+6*sin(m.t*7+i))*u,'#ffd23e')}if(T>m.fi)return MINI.cierra(p)}
  else{/* la herramienta va con el dedo; si nadie toca, ensena como */
   const x=m.ap?m.dx:cx+sin(m.t*3.4)*R*.6,y=m.ap?m.dy:cy+cos(m.t*2.3)*R*.35-(m.f===1?R*.55:0),n=PASOB[m.f][2];if(m.f===1)for(let i=0;i<9;i++){const q=(m.t*2.2+i*.37)%1;linea('#7fd3ff',4*u,x+(i-4)*11*u,y+20*u+q*R*.9,x+(i-4)*11*u,y+36*u+q*R*.9)}
   n==='toalla'?toalla(x,y,62*u):herr(n,x,y,1.5*u,{rot:m.ap?sin(T*14)*.1:0});
   PASOB.forEach((q,i)=>{const X=cx+(i-1)*130*u,Y=H-62*u,a=i===m.f?1+sin(m.t*6)*.05:.8;el(X,Y+4,50*u*a,50*u*a,'rgba(60,30,110,.2)');el(X,Y,50*u*a,50*u*a,i<m.f?'#bff0cc':i===m.f?'#fff3a8':'#ffffffb0');g.globalAlpha=i>m.f?.5:1;q[2]==='toalla'?toalla(X,Y,30*u):herr(q[2],X,Y,.72*u,{});g.globalAlpha=1})}}};
/* ---------- la cocinita ---------- */
const RECE=[['pizza',['masa','jitomate','queso'],1,'#ffe0d6'],['pastel',['huevo','lecheb','harina'],1,'#ffd9ec'],['galleta',['huevo','harina','chocolate'],1,'#fff0b8'],['jugo',['naranja','fresa','platano'],0,'#ffe9c4'],['sopa',['zanahoria','jitomate','maiz'],1,'#d5f3ff'],['ensalada',['hojitas','jitomate','zanahoria'],0,'#cdeec0']];
MINI.cocina={ini(p,m){m.f=0;MINI.di(p,[['es','¿Qué cocinamos hoy?'],['en',"Let's cook!"]])},
 car(v,i){const co=3,w=Math.min(v.w*.9,840)/co,h=H*.36;return[v.x+v.w/2+(i%co-1)*w,H*.38+(i/co|0)*h,w*.45,h*.44]},
 B:v=>[v.x+v.w/2,H*.42,150*uM(v)],
 tr(v,i,n){const a=Math.min(150*uM(v),(v.w-20)/n);return[v.x+v.w/2+(i-(n-1)/2)*a,H*.86,a*.42]},
 pide(p,m){const k=m.r[1][m.n];MINI.di(p,[['es',m.n?'Ahora ponemos':'Primero ponemos'],['es',D[k][0]],['en',D[k][1]]])},
 baja(p,m,v,x,y){if(m.f===0){for(let i=0;i<6;i++){const[a,b,w,h]=this.car(v,i);if(abs(x-a)<w&&abs(y-b)<h){m.r=RECE[i];m.f=1;m.n=0;const o=dado(['zapato','globo','libro','sombrero','llave','reloj'],1);m.tr=dado([...m.r[1],...o],9);m.den=[];A.fanfarria();this.pide(p,m);return}}return}
  if(m.f===1){m.tr.forEach((k,i)=>{const[a,b,r]=this.tr(v,i,m.tr.length);if(m.f!==1||m.den.includes(k)||!dent(x,y,a,b,r*1.15)||m.vu)return;if(k===m.r[1][m.n]){m.vu={k,x:a,y:b,t:0};A.boing()}else{m.no=k;m.sh=1;A.tone(300,.2,{to:220,v:.14});MINI.di(p,[['es',D[k][0]],['en',D[k][1]]])}});return}
  if(m.f===4&&!m.co){const L=this.com(p);L.forEach((k,i)=>{const[a,b,r]=this.tr(v,i,L.length);if(!m.co&&dent(x,y,a,b-r*.4,r*1.3)){m.co=k;m.ok=true;m.fi=T+6.5;A.brillo();MINI.di(p,[['es','¡Toma! Lo hice para ti.'],['en','Here you go!'],['es','¡Mmm! Muchas gracias por compartir.'],['en','Thank you!']])}})}},
 com:p=>['her','mama','bebe','oso'],
 mueve(p,m,v,x,y,d){if(m.f!==2)return;m.g=(m.g||0)+d/uM(v);if(T-(m.so||0)>.28){m.so=T;A.pop((m.g/200|0)%8)}if(m.g>2300){m.f=m.r[2]?3:4;m.c=0;if(m.f===3){m.ct=m.t;A.brillo();MINI.di(p,[['es','A cocinar. Lo caliente lo toca solo un adulto.'],['es','uno'],['en','one'],['es','dos'],['en','two'],['es','tres'],['en','three']])}else this.listo(p,m)}},
 listo(p,m){m.f=4;A.fanfarria();const n=D[m.r[0]];MINI.di(p,[['es','¡Está listo!'],['es',n[0]],['en',n[1]],['es','¿Con quién lo compartimos?']])},
 pinta(p,m,v,dt){const u=uM(v),[cx,cy,R]=this.B(v);g.fillStyle='#fff2d6';g.fillRect(v.x,0,v.w,H);for(let y=0;y<H*.62;y+=64*u)for(let x=0;x<v.w;x+=64*u)if(((x+y)/(64*u)|0)%2)rr(v.x+x,y,64*u,64*u,0,'#ffe9bf');rr(v.x,H*.6,v.w,H*.4,0,'#e8b981');rr(v.x,H*.6,v.w,14*u,0,'#f6d2a2');
  if(m.f===0){letrero('Cocinita',cx,H*.1,46*u,'#e8488a','#fff');RECE.forEach((q,i)=>{const[x,y,w,h]=this.car(v,i);rr(x-w,y-h+6,w*2,h*2,26,'rgba(70,40,120,.18)');rr(x-w,y-h,w*2,h*2,26,q[3]);cosa(q[0],x,y-h*.14+sin(m.t*3+i)*4,Math.min(w,h)*.6);letrero(D[q[0]][0][0].toUpperCase()+D[q[0]][0].slice(1),x,y+h*.76,Math.min(26,w*.3),'#6a48c8')});return}
  if(m.f<=2){/* tazon */
   const gi=m.f===2?(m.g||0)/60:0;el(cx,cy+R*.95,R*1.15,R*.2,'rgba(90,50,30,.2)');via(gv(cy-R*.2,cy+R,'#7bb8ff','#4f8fe8'),cx-R*1.2,cy-R*.1,cx+R*1.2,cy-R*.1,'q',cx+R*1.05,cy+R*.95,cx,cy+R*.95,'q',cx-R*1.05,cy+R*.95,cx-R*1.2,cy-R*.1);el(cx,cy-R*.1,R*1.2,R*.36,'#a9d2ff');el(cx,cy-R*.07,R*1.05,R*.28,m.f===2?mix('#fff3d6',m.r[3],.6):'#eaf4ff');
   (m.den||[]).forEach((k,i)=>{const a=i*2.1+gi*.35,q=m.f===2?Math.max(.25,1-(m.g||0)/2600):1;cosa(k,cx+cos(a)*R*.5,cy-R*.12+sin(a)*R*.13,R*.27*q)});
   if(m.f===2){const x=m.ap?lim(m.dx,cx-R*.95,cx+R*.95):cx+cos(m.t*3)*R*.6,y=m.ap?lim(m.dy,cy-R*.3,cy+R*.12):cy-R*.08+sin(m.t*3)*R*.15;linea('#c98a52',16*u,x,y,x+R*.35,y-R*1.05);el(x,y,24*u,15*u,'#dba36a');rr(cx-R,H*.77,R*2,22*u,11*u,'#fff');rr(cx-R,H*.77,R*2*Math.min(1,(m.g||0)/2300),22*u,11*u,'#ff7eb0')}
   else{const k=m.r[1][m.n];if(k&&!m.vu){const y=H*.12;rr(cx-62*u,y-52*u,124*u,104*u,28*u,'#ffffffee');cosa(k,cx,y+sin(m.t*4)*4,38*u)}m.sh=Math.max(0,(m.sh||0)-dt*2);rr(v.x+10,H*.76,v.w-20,H*.2,26,'#fff8ea');m.tr.forEach((q,i)=>{const[x,y,r]=this.tr(v,i,m.tr.length);if(m.den.includes(q)||m.vu&&m.vu.k===q)return;const su=q===k&&m.t%4>2;if(su)el(x,y,r*1.12,r*1.12,'#fff3a8');cosa(q,x+(m.no===q?sin(m.sh*30)*m.sh*10:0),y,r*.86)});
    if(m.vu){const q=m.vu;q.t+=dt*1.9;const t=Math.min(1,q.t);cosa(q.k,lerp(q.x,cx,t),lerp(q.y,cy-R*.1,t)-sin(t*Math.PI)*150*u,R*.32);if(t>=1){m.den.push(q.k);m.vu=null;A.pop(m.n*2);m.n++;if(m.n>=m.r[1].length){m.f=2;m.g=0;A.brillo();MINI.di(p,[['es','Mueve la cuchara, da vueltas.'],['en','Mix, mix, mix!']])}else this.pide(p,m)}}}return}
  if(m.f===3){const t=m.t-m.ct,w=R*1.35;rr(cx-w,cy-R*1.05,w*2,R*2.1,26,'#ff8fc4');rr(cx-w+12,cy-R*1.05+12,w*2-24,R*.32,14,'#ffd1e6');for(const q of[-.6,-.2,.2,.6])el(cx+q*w,cy-R*.82,13*u,13*u,'#fff');rr(cx-w*.8,cy-R*.6,w*1.6,R*1.4,22,'#6b4a5e');rr(cx-w*.74,cy-R*.54,w*1.48,R*1.28,18,mix('#ffb347','#ff7a3c',.5+.5*sin(m.t*5)));cosa(m.r[0],cx,cy+R*.1,R*(.35+.13*Math.min(1,t/6)));for(const q of[-.5,0,.5])linea('rgba(255,255,255,.8)',7*u,cx+q*w,cy-R*1.12,'q',cx+q*w+16*u,cy-R*1.3-(m.t*30%14),cx+q*w,cy-R*1.5);const n=Math.min(3,1+(t/2.6|0));letrero(String(n),cx,H*.84,80*u,'#e8488a','#fff');if(t>8.4)this.listo(p,m);return}
  /* listo: compartir */
  const s=1+sin(m.t*4)*.03;for(let i=0;i<10;i++){const a=i*TAU/10+m.t*.5;estrella(cx+cos(a)*R*1.25,cy-R*.12+sin(a)*R*1.05,12*u,'#ffd23e')}el(cx,cy+R*.55,R*1.05,R*.24,'#fff');el(cx,cy+R*.55,R*.8,R*.16,'#e6dcff');cosa(m.r[0],cx,cy-R*.05,R*.74*s);
  const L=this.com(p);L.forEach((k,i)=>{const[x,y,r]=this.tr(v,i,L.length),f=m.co===k,Y=y-(f?abs(sin(m.t*7))*18*u:0);if(m.co&&!f)g.globalAlpha=.45;el(x,y+r*.85,r,r*.2,'rgba(80,40,20,.2)');k==='her'?muneca(x,Y+r*.9,r/74,M[1-p.i],{t:m.t,feliz:f}):k==='mama'?muneca(x,Y+r*.9,r/68,MAMA,{t:m.t,feliz:f}):cosa(k,x,Y+r*.1,r*.8);g.globalAlpha=1;if(f){corazon(x-r*.7,Y-r*.9,13*u,'#ff4f7f');corazon(x+r*.7,Y-r*1.1,16*u,'#ff4f7f')}});if(m.fi&&T>m.fi)MINI.cierra(p)}};
/* ---------- la casa de munecas ---------- */
const CUARTO=[['A dormir. Dulces sueños.','sleep'],['A bañarse con agua y jabón.','bath'],['A comer todos juntos.','eat'],['A jugar en la sala.','play']];
const CHARLA=[['¿Jugamos juntas?',"let's play"],['¿Me lo prestas, por favor?','please'],['¡Claro que sí! Toma.','here you go'],['Gracias, amiga.','thank you'],['Perdón. ¿Me das un abrazo?',"I'm sorry"],['Te quiero mucho.','I love you'],['Primero tú y luego yo.','your turn'],['¿Te ayudo a guardar?','can I help?']];
let CASAM=null;
MINI.munecas={ini(p,m){if(!CASAM)CASAM={no:false,l:[['yo',.18,2],['her',.34,2],['mama',.5,2],['bebe',.18,0],['osito',.36,3],['gato',.8,3],['perro',.62,3]].map(a=>({k:a[0],x:a[1]*.5+(a[2]%2?.5:0),r:a[2],f:rnd(9),sa:0}))};m.q=CASAM;MINI.di(p,[['es','Esta es la casita de muñecas. ¡Arrástralas a donde quieras!'],['en','Dollhouse!']])},
 G(v){const w=Math.min(v.w-24,H*1.5),h=H*.74;return{x:v.x+(v.w-w)/2,y:H*.2,w,h,rw:w/2,rh:h/2}},
 pie(v,d){const G=this.G(v);return[G.x+d.x*G.w,G.y+(d.r>1?2:1)*G.rh-12*uM(v)]},
 sz(v){return this.G(v).rh*.62},
 lam(v){return[v.x+v.w-124,48]},
 baja(p,m,v,x,y){const[a,b]=this.lam(v);if(dent(x,y,a,b,46)){m.q.no=!m.q.no;A.brillo();MINI.di(p,m.q.no?[['es','¡Buenas noches!'],['en','Good night!']]:[['es','¡Buenos días!'],['en','Good morning!']]);return}
  const s=this.sz(v);let q=null,k=1e9;for(const d of m.q.l){const[a,b]=this.pie(v,d),e=hyp(x-a,y-(b-s*.4));if(e<s*.62&&e<k){k=e;q=d}}m.d=q;if(q){A.toca();q.ax=x;q.ay=y+s*.4}},
 mueve(p,m,v,x,y){if(m.d){m.d.ax=x;m.d.ay=y+this.sz(v)*.4}},
 sube(p,m,v){const d=m.d;m.d=null;if(!d)return;const G=this.G(v);if(m.mov<14){d.ax=null;d.sa=.8;d.k==='gato'||d.k==='perro'?A.animal(d.k):A.boing();const n=d.k==='yo'?['¡Esa eres tú!','me']:d.k==='her'?D_H:D[d.k];MINI.di(p,[['es',n[0]],['en',n[1]]]);return}
  d.x=lim((d.ax-G.x)/G.w,.04,.96);const ar=d.ay-this.sz(v)*.4<G.y+G.rh;d.r=(ar?0:2)+(d.x>.5?1:0);d.ax=null;d.sa=.3;A.boing();const o=m.q.l.find(q=>q!==d&&q.r===d.r&&abs(q.x-d.x)<.17&&!['gato','perro'].includes(q.k));if(o&&!['gato','perro'].includes(d.k)&&Math.random()<.75){m.h={a:d,b:o,t:3.2};o.sa=.4;const c=CHARLA[sinRep('ch',CHARLA.length)];MINI.di(p,[['es',c[0]],['en',c[1]]]);A.brillo()}else{const c=CUARTO[d.r];MINI.di(p,[['es',c[0]],['en',c[1]]])}m.n=(m.n||0)+1;if(m.n===6)m.ok=true},
 fig(d,x,y,s,p,m){const f=m.h&&(m.h.a===d||m.h.b===d),o={t:m.t+d.f,feliz:f||d.sa>0};if(d.k==='yo')muneca(x,y,s/190,M[p.i],o);else if(d.k==='her')muneca(x,y,s/190,M[1-p.i],o);else if(d.k==='mama')muneca(x,y,s/158,MAMA,o);else{const r=s*(d.k==='bebe'?.27:.25);if(d.k==='bebe')bola(x,y-r*.55,r*.72,r*.6,'#fff0a8');else bola(x,y-r*.5,r*.7,r*.55,{osito:'#b57a4a',gato:'#ffb05c',perro:'#d99a5e'}[d.k]);cosa(d.k==='osito'?'oso':d.k,x,y-r*1.55,r)}},
 pinta(p,m,v,dt){const u=uM(v),G=this.G(v),no=m.q.no,s=this.sz(v),{x:X,y:Y,w,h,rw,rh}=G;g.fillStyle=no?'#3a3578':'#bfeaff';g.fillRect(v.x,0,v.w,H);rr(v.x,H*.93,v.w,H*.07,0,no?'#3f7a5a':'#8fd47c');
  via(no?'#a34a66':'#f0567a',X-22,Y+4,X+w/2,H*.015,X+w+22,Y+4);via(no?'#c0607e':'#ff8fb0',X+w*.12,Y-6,X+w/2,H*.05,X+w*.88,Y-6);corazon(X+w/2,H*.135,20*u,'#fff');
  const co=no?['#6a5aa8','#5a7aa8','#a8805a','#a85a86']:['#e6dcff','#d5f3ff','#fff0c8','#ffe0ee'];for(let i=0;i<4;i++){const x=X+(i%2)*rw,y=Y+(i>1?rh:0);rr(x,y,rw,rh,0,co[i]);for(let k=0;k<6;k++)rr(x+k*rw/6+rw/14,y+rh*.08,5,rh*.7,2,'rgba(255,255,255,.35)');rr(x,y+rh-16*u,rw,16*u,0,no?'#8a6a4a':'#d9a066')}
  const f1=Y+rh-14*u,f2=Y+h-14*u;
  /* cuarto: cama y ventana */
  {const x=X+rw*.6,b=rh*.3;rr(x,f1-b,rw*.34,b*.8,10,'#ff8fc4');rr(x,f1-b*1.55,14*u,b*1.5,6,'#c9935a');rr(x+rw*.03,f1-b*1.18,rw*.1,b*.32,8,'#fff');rr(x+rw*.34-8*u,f1-b*1.1,12*u,b*1.1,6,'#c9935a');rr(X+rw*.12,Y+rh*.16,rw*.2,rh*.34,8,'#fff');rr(X+rw*.12+6,Y+rh*.16+6,rw*.2-12,rh*.34-12,5,no?'#2a2560':'#8fdcff');no?cosa('luna',X+rw*.22,Y+rh*.32,rh*.09):cosa('sol',X+rw*.22,Y+rh*.32,rh*.1)}
  /* bano: tina, espejo */
  const tina=()=>{const x=X+rw*1.56,b=rh*.3;via('#fff',x,f1-b,x+rw*.36,f1-b,'q',x+rw*.35,f1-6,x+rw*.27,f1-6,x+rw*.09,f1-6,'q',x+rw*.01,f1-6,x,f1-b);for(let i=0;i<6;i++)el(x+rw*(.05+i*.052),f1-b-3+sin(m.t*2+i)*3,rw*.036,rw*.034,'#e3f6ff')};{const x=X+rw*1.56,b=rh*.3;linea('#9fb4d6',8*u,x+rw*.34,f1-b,x+rw*.34,f1-b*1.9,x+rw*.27,f1-b*1.9);tina();el(X+rw*1.16,Y+rh*.34,rw*.08,rh*.17,'#c9b8ff');el(X+rw*1.16,Y+rh*.34,rw*.065,rh*.14,'#eaf8ff')}
  /* cocina: estufa y mesa */
  {const x=X+rw*.05,b=rh*.4;rr(x,f2-b,rw*.17,b,8,'#7bb8ff');rr(x+rw*.02,f2-b*.72,rw*.13,b*.5,6,'#4a5a8a');for(const q of[.05,.12])el(x+rw*q,f2-b-3,rw*.028,5*u,'#ff7a3c');cosa('sopa',x+rw*.085,f2-b-rh*.08,rh*.085);rr(X+rw*.62,f2-rh*.26,rw*.32,12*u,6,'#c9935a');for(const q of[.65,.89])rr(X+rw*q,f2-rh*.25,10*u,rh*.25,4,'#b07c4a');cosa('pastel',X+rw*.72,f2-rh*.35,rh*.09);cosa('manzana',X+rw*.86,f2-rh*.33,rh*.065)}
  /* sala: sofa, lampara, cuadro */
  {const x=X+rw*1.3,b=rh*.24;rr(x,f2-b*1.7,rw*.38,b*1.4,18,'#8d6bf0');rr(x-rw*.02,f2-b*1.1,rw*.42,b,16,'#a583f5');for(const q of[0,.34])rr(x-rw*.03+rw*q*1.08,f2-b*1.3,rw*.07,b*1.2,12,'#7b58e0');linea('#c9935a',7*u,X+rw*1.88,f2,X+rw*1.88,f2-rh*.5);via('#ffd23e',X+rw*1.82,f2-rh*.46,X+rw*1.94,f2-rh*.46,X+rw*1.915,f2-rh*.62,X+rw*1.845,f2-rh*.62);if(no)el(X+rw*1.88,f2-rh*.42,rw*.17,rh*.3,'rgba(255,230,120,.28)');rr(X+rw*1.36,Y+rh*1.12,rw*.24,rh*.26,6,'#fff');cosa('arcoiris'in D?'arcoiris':'flor',X+rw*1.48,Y+rh*1.25,rh*.09)}
  rr(X-6,Y+rh-5,w+12,10,3,'#fff');rr(X+rw-5,Y,10,h,3,'#fff');rr(X-8,Y,10,h,3,'#fff');rr(X+w-2,Y,10,h,3,'#fff');
  if(m.h&&(m.h.t-=dt)<=0)m.h=null;
  const L=m.q.l.slice().sort((a,b)=>(a===m.d)-(b===m.d));for(const d of L){d.sa=Math.max(0,d.sa-dt);let[x,y]=this.pie(v,d);if(m.d===d){x=d.ax;y=d.ay}const cama=m.d!==d&&d.r===0&&d.x>.3&&d.x<.48,enT=m.d!==d&&d.r===1&&d.x>.78&&d.x<.97,sofa=m.d!==d&&d.r===3&&d.x>.65&&d.x<.86;
   if(cama){g.save();g.translate(X+rw*.66+rw*.02,f1-rh*.31);g.rotate(Math.PI/2*-1);g.scale(.8,.8);g.rotate(Math.PI);this.fig(d,0,s*.1,s*.9,p,m);g.restore();rr(X+rw*.72,f1-rh*.33,rw*.22,rh*.2,10,'#ffb7dc');for(let i=0;i<3;i++)letrero('z',X+rw*.68+i*13*u,f1-rh*.5-i*16*u-(m.t*9%8),(15+i*5)*u,'#8d6bf0');continue}
   y-=abs(sin(d.sa*9))*22*u+(enT?rh*.1:sofa?rh*.13:0);this.fig(d,x,y,s*(d===m.d?1.08:1),p,m);if(enT)tina()}
  if(m.h)for(const d of[m.h.a,m.h.b]){const[x,y]=this.pie(v,d);corazon(x,y-s*1.12-sin(m.t*5)*6,15*u,'#ff4f7f')}
  if(no){g.fillStyle='rgba(30,24,80,.22)';g.fillRect(v.x,0,v.w,H)}
  const[a,b]=this.lam(v);boton(a,b,32,no?'#ffd23e':'#5a4fb0');cosa(no?'sol':'luna',a,b,20)}};
const D_H=['hermana','sister'];
JUEGOS.splice(1,0,['munecas','Muñecas','muneca','#ffd9ec'],['cocina','Cocinita','pastel','#fff0b8'],['bano','Bañar','bano','#d5f3ff']);
