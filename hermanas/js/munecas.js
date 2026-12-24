/* La casa de munecas grande: casa, cuartos, jardin y pueblo. Lo que mueve una hermana se ve en el iPad de la otra.
   Cada cosa guarda [pagina, piso, x, y, duena, ropa, version]; gana siempre la version mas nueva y asi las dos casas quedan iguales. */
'use strict';
Object.assign(D,{papa:['papá','dad'],abuela:['abuela','grandma'],amiga:['amiga','friend'],s1:D.corona,s2:['moño','bow'],s3:['orejitas','bunny ears'],s4:['gorrito','party hat'],s5:['corona de flores','flower crown']});
const CS=[/* quien, pagina, cuarto (0 1 arriba, 2 3 abajo), x, y */
 ['n0',0,3,.575],['n1',0,3,.76],['mama',0,2,.22],['papa',2,2,.5],['abuela',3,2,.41],['amiga',1,2,.27],['bebe',0,0,.12],['osito',0,0,.24],['gato',0,3,.93],['perro',2,2,.4],['conejo',2,2,.56],['unicornio',2,3,.72],
 ['manzana',0,2,.45,740],['platano',3,2,.08,330],['fresa',3,2,.18,330],['galleta',0,2,.36,740],['pastel',3,2,.28,330],['helado',3,2,.08,-60],['pizza',3,2,.18,-60],['lecheb',0,2,.07,600],['jugo',3,2,.28,-60],
 ['pelota',2,2,.6],['globo',1,2,.42],['muneca',1,2,.07,520],['libro',3,3,.67,700],['flor',2,2,.245],
 ['s1',1,0,.07,520],['s2',1,0,.13,520],['s3',1,0,.19,520],['s4',1,0,.25,520],['s5',2,0,.1]],
 NPER=12,COMI=['manzana','platano','fresa','galleta','pastel','helado','pizza','lecheb','jugo'],GOR={s1:1,s2:2,s3:3,s4:4,s5:5},NEX=2,/* al final: la noche y el pizarron */
 ANI_=['bebe','osito','gato','perro','conejo','unicornio'],
 /* donde se apoyan las cosas: pagina, cuarto, de x, a x, altura (1000 es el piso) */
 SUP=[[0,2,.31,.47,740],[0,2,.02,.12,600],[1,0,.03,.29,520],[1,2,.03,.23,520],[1,3,.55,.66,700],[3,2,.03,.33,330],[3,2,.03,.33,-60],[3,2,.36,.48,620],[3,3,.61,.73,700]],
 /* lugares especiales para las munecas */
 LUGC=[[0,0,.3,.49,'cama'],[0,1,.77,.98,'tina'],[0,3,.68,.86,'sofa'],[1,0,.32,.47,'espejo'],[1,1,.55,.75,'piano'],[1,2,.29,.48,'pelotas'],[1,3,.71,.98,'camilla'],[2,3,.62,.76,'columpio'],[2,3,.79,.99,'alberca'],[3,3,.76,.97,'pupitre']],
 DICHO={'0':CUARTO[0],'1':CUARTO[1],'2':CUARTO[2],'3':CUARTO[3],'4':['Vamos a cambiarnos de ropa.','get dressed'],'5':['Vamos a tocar música.','music'],'6':['A jugar con los juguetes.','toys'],'7':['La doctora nos cuida.','doctor'],'8':['Esta es la casita del árbol.','tree house'],'9':['Esta es la casita del árbol.','tree house'],'10':['A jugar en el jardín.','garden'],'11':['A jugar en el jardín.','garden'],'14':['¿Qué vamos a comprar?','the store'],'15':['En la escuela aprendemos.','school'],
  espejo:['¡Qué lindo te quedó!','so pretty'],camilla:['¡Ya te sientes mejor!','all better'],columpio:['¡Arriba y abajo en el columpio!','swing'],alberca:['¡Al agua!','splash'],resba:['¡Por la resbaladilla!','slide'],pelotas:['¡A la alberca de pelotas!','balls']},
 VAMOS=[['¡Vamos a la casa!','Home!'],['¡Vamos a los cuartos!','My room!'],['¡Vamos al jardín!','The garden!'],['¡Vamos a la tienda y a la escuela!','Store and school!']],
 GENTE={mama:MAMA,papa:{pelo:5,cpelo:0,piel:1,ropa:6,pat:0,acc:0,pant:'#3f5f9a'},abuela:{pelo:2,cpelo:'#cfd0dc',piel:1,ropa:1,pat:1,acc:0,lent:1},amiga:{pelo:3,cpelo:1,piel:3,ropa:3,pat:1,acc:2}},TALL={mama:158,papa:148,abuela:165};
let CMU=null;
const casaIni=()=>CS.map(a=>[a[1],a[2],Math.round(a[3]*1000),a[4]===undefined?1000:a[4],0,0,0]).concat([[0,0,0,0,0,0,0],[0,0,0,0,0,1,0]]);
MINI.munecas={
 ini(p,m){if(!CMU){let q=null;try{q=JSON.parse(localStorage.getItem('h_casa')||'null')}catch(e){}if(!Array.isArray(q)||q.some(a=>!Array.isArray(a)||a.length!==7||a.some(n=>!Number.isFinite(n))))q=null;const b=casaIni();if(q)for(let i=0;i<CS.length;i++)if(q[i])b[i]=q[i];if(q&&q.length>=CS.length+NEX)for(let i=0;i<NEX;i++)b[CS.length+i]=q[CS.length+i];CMU={q:b,d:CS.map(()=>({X:0,Y:0,pg:-1,sa:0,fe:0,f:rnd(9)})),visto:{},tec:{}}}
  m.pg=0;m.cam=0;this.junta();MINI.di(p,[['es','Esta es la casita de muñecas. ¡Arrástralas a donde quieras!'],['en','Dollhouse!']])},
 no:()=>CMU.q[CS.length][5]%2===1,
 cambia(i,o){const a=CMU.q[i];Object.assign(a,o);let v=0;for(const b of CMU.q)v=Math.max(v,b[6]);a[6]=v+1;CMU.str=null;clearTimeout(this.tg);this.tg=setTimeout(()=>{try{localStorage.setItem('h_casa',JSON.stringify(CMU.q))}catch(e){}},700)},
 /* ---- en linea ---- */
 estado(){const p=CUB.JU.find(j=>j.mini&&j.mini.k==='munecas');if(!p||!CMU)return null;if(!CMU.str)CMU.str=JSON.stringify(CMU.q);const m=p.mini;return{g:m.pg,q:CMU.str,a:m.d>=0?[m.d,m.pg,Math.round(m.hx*1000),Math.round(m.hy*1000)]:0}},
 ella:()=>RED.on?RED.vivos().filter(([,v])=>v.cs).map(([k,v])=>[k,v.cs,(v.j||[]).map(j=>j.f)]):[],
 junta(){for(const[k,c]of this.ella()){if(CMU.visto[k]===c.q)continue;CMU.visto[k]=c.q;let q;try{q=JSON.parse(c.q)}catch(e){continue}if(!Array.isArray(q))continue;const mias=CUB.JU.map(j=>j.mini&&j.mini.k==='munecas'?j.mini.d:-1);let n=0;
   q.forEach((b,i)=>{const a=CMU.q[i];if(!a||!Array.isArray(b)||b.length!==7||b.some(x=>!Number.isFinite(x))||mias.includes(i))return;if(b[6]>a[6]||b[6]===a[6]&&String(b)>String(a)){CMU.q[i]=b;n++}});if(n)CMU.str=null}},
 manda(o){RED.ev(Object.assign({k:'cas'},o))},
 llega(v){if(!CMU)return;if(v.w==='come')this.come(v.i,v.q);else if(v.w==='nota')this.toca(v.n);else if(v.w==='sal'&&CMU.d[v.i])CMU.d[v.i].sa=.8},
 come(i,f){const d=CMU.d[i];if(!d||!CS[f])return;d.fe=2.6;d.sa=.6;d.co=[CS[f][0],1];A.munch()},
 toca(n){if(!(n>=0&&n<9))return;CMU.tec[n]=.3;if(n===8)A.ruido(.18,260,.6,.8),A.tone(110,.2,{to:70,v:.3});else{A.tone(NOT[n],.7,{v:.26});A.tone(NOT[n]*2,.4,{v:.08})}},
 mira(i){/* como se ve cada nina, tambien la del otro iPad */if(CUB.JU.some(j=>j.i===i))return M[i];for(const[,v]of RED.on?RED.vivos():[])for(const j of v.j||[])if(j.f===i){const c=this.car_||(this.car_={});return c[j.m]||(c[j.m]=leeM(j.m))}return M[i]},
 /* ---- medidas ---- */
 G(v){const w=Math.min(v.w-30,H*1.42),h=H*.7;return{x:v.x+(v.w-w)/2,y:H*.17,w,h,rw:w/2,rh:h/2}},
 sz(v){const G=this.G(v);return Math.min(G.rh*.63,G.rw*.62)},
 piso:r=>r>1?2:1,
 xy(v,a){const G=this.G(v),f=this.piso(a[1])*G.rh-12*uM(v);return[a[2]/1000,(f-(1000-a[3])/1000*G.rh)/G.h]},
 px(v,X,Y){const G=this.G(v);return[G.x+X*G.w,G.y+Y*G.h]},
 lug:a=>{const l=LUGC.find(l=>l[0]===a[0]&&l[1]===a[1]&&a[2]/1000>=l[2]&&a[2]/1000<=l[3]);return l?l[4]:''},
 lam:v=>[v.x+v.w-126,48],
 tab:(v,i)=>{const a=Math.min(112*uM(v)+10,v.w/4.3);return[v.x+v.w/2+(i-1.5)*a,H*.932,Math.min(38*uM(v)+4,a*.44)]},
 rad(v,i){return i<NPER?this.sz(v):this.G(v).rh*.105},
 /* donde esta dibujada cada cosa ahora */
 sitio(v,i){const a=CMU.q[i],d=CMU.d[i];if(a[4]>0){const o=a[4]-1,b=CMU.q[o],[x,y]=this.sitio(v,o),s=this.alto(v,o);return GOR[CS[i][0]]?[x,y-s*1.02,b[0]]:[x+s*.3,y-s*.36,b[0]]}return[...this.px(v,d.X,d.Y),a[0]]},
 alto(v,i){const k=CS[i][0],s=this.sz(v);return s*(k==='n0'||k==='n1'||k==='amiga'?1:TALL[k]?190/TALL[k]:.62)},
 pagina(p,m,n,v){if(n===m.pg)return;m.pg=n;m.cam=.3;m.bor=0;A.brillo();if(m.d>=0)return;MINI.di(p,[['es',VAMOS[n][0]],['en',VAMOS[n][1]]])},
 /* ---- dedos ---- */
 baja(p,m,v,x,y){m.d=-1;const[a,b]=this.lam(v);if(dent(x,y,a,b,44)){const i=CS.length;this.cambia(i,{5:CMU.q[i][5]+1});A.brillo();MINI.di(p,this.no()?[['es','¡Buenas noches!'],['en','Good night!']]:[['es','¡Buenos días!'],['en','Good morning!']]);return}
  for(let i=0;i<4;i++){const[a,b,r]=this.tab(v,i);if(dent(x,y,a,b,r*1.12)){this.pagina(p,m,i,v);return}}
  const oc=new Set(this.ella().filter(([,c])=>c.a).map(([,c])=>c.a[0]));CUB.JU.forEach(j=>{if(j!==p&&j.mini&&j.mini.k==='munecas'&&j.mini.d>=0)oc.add(j.mini.d)});
  let q=-1,k=1e9;for(let i=0;i<CS.length;i++){if(oc.has(i))continue;const[a,b,pg]=this.sitio(v,i);if(pg!==m.pg)continue;const s=this.alto(v,i),per=i<NPER,e=per?Math.max(0,hyp((x-a)*1.25,y-(b-s*.5))-s*.12):hyp(x-a,y-(GOR[CS[i][0]]&&CMU.q[i][4]?b+s*.02:b-this.rad(v,i)*.8))*.9,r=per?s*.5:Math.max(this.rad(v,i)*1.15,34);if(e<r&&(per?e+14:e)<k){k=per?e+14:e;q=i}}
  if(q>=0){m.d=q;m.tx=x;m.ty=y;A.toca();this.pon(v,m,x,y);return}
  /* piano, tambor y pizarron */
  const G=this.G(v),X=(x-G.x)/G.w,Y=(y-G.y)/G.h;if(m.pg===1&&Y<.5){for(let n=0;n<8;n++)if(X>.56+n*.0225&&X<.5825+n*.0225&&Y>.2&&Y<.42){this.toca(n);this.manda({w:'nota',n});return}if(X>.8&&X<.95&&Y>.28){this.toca(8);this.manda({w:'nota',n:8});return}}
  if(m.pg===3&&X>.56&&X<.94&&Y>.12&&Y<.56){const i=CS.length+1,n=CMU.q[i][5]%10+1;this.cambia(i,{5:n});A.pop(n%8);MINI.di(p,[['es',NUM[n][0]],['en',NUM[n][1]]]);return}
  if(m.pg===2&&X>.27&&X<.47&&Y>.3){const i=CMU.q.findIndex((a,i)=>i<NPER&&a[0]===2&&a[1]<2);if(i>=0)this.baja_(p,i);return}},
 pon(v,m,x,y){const G=this.G(v),per=m.d<NPER;m.hx=lim((x-G.x)/G.w,.01,.99);m.hy=lim((y+(per?this.alto(v,m.d)*.5:this.rad(v,m.d))-G.y)/G.h,.03,1.04)},
 mueve(p,m,v,x,y){if(m.d>=0){this.pon(v,m,x,y);m.tx=x;m.ty=y}},
 baja_(p,i){/* por la resbaladilla */this.cambia(i,{0:2,1:2,2:Math.round(rnd(465,520)),3:1000,4:0});CMU.d[i].res=1;A.tone(900,.7,{to:300,v:.12});MINI.di(p,[['es',DICHO.resba[0]],['en',DICHO.resba[1]]])},
 sube(p,m,v){const i=m.d;m.d=-1;if(!(i>=0))return;const d=CMU.d[i],a=CMU.q[i],k=CS[i][0],per=i<NPER,ani=ANI_.includes(k)&&k!=='bebe'&&k!=='osito';
  if(m.mov<14){if(per&&a[0]===2&&a[1]<2)return this.baja_(p,i);d.sa=.8;this.manda({w:'sal',i});['gato','perro','unicornio','conejo'].includes(k)?A.animal(k):A.boing();const n=k==='n'+p.i?['¡Esa eres tú!','me']:k[0]==='n'&&k.length===2?D_H:D[k];MINI.di(p,[['es',n[0]],['en',n[1]]]);return}
  const pg=m.pg;let x=m.hx,y=m.hy,yd=(m.ty-this.G(v).y)/this.G(v).h,r=(yd<.5?0:2)+(x>.5?1:0);if(pg===3)r=x>.5?3:2;if(pg===2)r=yd<.52&&x<.33?0:x>.5?3:2;const X=Math.round(lim(x,.035,.965)*1000);d.X=x;d.Y=y;d.pg=pg;d.sa=.3;m.n=(m.n||0)+1;if(m.n===6)m.ok=true;
  if(!per){/* a quien se lo dan */
   let o=-1,e=1e9;for(let j=0;j<NPER;j++){const b=CMU.q[j];if(b[0]!==pg)continue;const[A_,B_]=this.sitio(v,j),s=this.alto(v,j),q=hyp(m.tx-A_,(m.ty-(B_-s*.55))*.8);if(q<s*.52&&q<e){e=q;o=j}}
   if(o>=0){const w=CS[o][0];if(COMI.includes(k)){const c=CS[i];this.cambia(i,{0:c[1],1:c[2],2:Math.round(c[3]*1000),3:c[4],4:0});d.pg=-1;d.nac=1.6;this.come(o,i);this.manda({w:'come',i:o,q:i});MINI.di(p,[['es',D[k][0]],['en',D[k][1]],['es','¡Qué rico!'],['en','Yummy!']]);return}
    if(GOR[k])CMU.q.forEach((b,j)=>{if(j<CS.length&&j!==i&&GOR[CS[j][0]]&&b[4]===o+1){const c=CMU.q[o];this.cambia(j,{0:c[0],1:c[1],2:lim(c[2]+60,35,965),3:1000,4:0})}});
    this.cambia(i,{0:pg,4:o+1});CMU.d[o].fe=2;CMU.d[o].sa=.5;A.brillo();MINI.di(p,GOR[k]?[['es',DICHO.espejo[0]],['en',DICHO.espejo[1]]]:[['es','¡Muchas gracias!'],['en','Thank you!']]);return}
   const G=this.G(v),f=(this.piso(r)*G.rh-12*uM(v))/G.h;let sy=1000;for(const s of SUP){if(s[0]!==pg||s[1]!==r||x<s[2]||x>s[3])continue;const Y=f-(1000-s[4])/1000*.5;if(Y>y-.07&&s[4]<sy)sy=s[4]}
   this.cambia(i,{0:pg,1:r,2:X,3:sy,4:0});k==='pelota'?A.boing():A.pop(3);if(k==='pelota')d.sa=1.4;return}
  this.cambia(i,{0:pg,1:r,2:X,3:1000,4:0});A.boing();const l=this.lug(CMU.q[i]);
  if(l==='espejo'&&!ANI_.includes(k)){this.cambia(i,{5:a[5]%28+1});d.gi=.6;A.brillo();return MINI.di(p,[['es',DICHO.espejo[0]],['en',DICHO.espejo[1]]])}
  if(l==='alberca'||l==='tina')A.splash();if(l==='piano')[0,2,4,7].forEach((n,j)=>setTimeout(()=>{if(p.mini===m){this.toca(n);this.manda({w:'nota',n})}},j*190));if(l==='camilla'){d.fe=3;m.cu=[i,3]}
  if(l&&DICHO[l]&&l!=='espejo')return MINI.di(p,[['es',DICHO[l][0]],['en',DICHO[l][1]]]);
  const o=l?-1:CMU.q.findIndex((b,j)=>j<NPER&&j!==i&&b[0]===pg&&b[1]===r&&abs(b[2]-X)<100&&!['gato','perro','conejo','unicornio'].includes(CS[j][0]));
  if(o>=0&&!ani&&Math.random()<.75){m.h={a:i,b:o,t:3.2};CMU.d[o].sa=.4;const c=CHARLA[sinRep('ch',CHARLA.length)];MINI.di(p,[['es',c[0]],['en',c[1]]]);A.brillo()}else{const c=DICHO[pg*4+r]||DICHO[10];MINI.di(p,[['es',c[0]],['en',c[1]]])}},
 /* ---- dibujo ---- */
 ropa(i){const k=CS[i][0],b=k==='n0'?this.mira(0):k==='n1'?this.mira(1):GENTE[k],c=CMU.q[i][5],h=CMU.q.findIndex((a,j)=>j<CS.length&&a[4]===i+1&&GOR[CS[j][0]]);if(!c&&h<0)return b;const l=b.acc+'|'+c+'|'+h+'|'+cfgM(b),d=CMU.d[i];if(d.rk!==l){d.rk=l;d.rm=Object.assign({},b,c?{ropa:(c-1)%7,pat:(c-1)%4}:{},h>=0?{acc:GOR[CS[h][0]]}:{})}return d.rm},
 gorro(k,x,y,s){const n=GOR[k];g.save();g.translate(x,y);g.scale(s,s);g.translate(n===2?-26:0,[0,187,184,166,186,178][n]);accM(n);g.restore()},
 fig(i,x,y,m,v,o={}){const k=CS[i][0],d=CMU.d[i],s=this.sz(v),f=m.h&&(m.h.a===i||m.h.b===i)||d.fe>0,q=Object.assign({t:m.t+d.f,feliz:f||d.sa>0,gira:d.gi>0?cos(d.gi/.6*TAU):1},o);if(ANI_.includes(k)){const r=s*(k==='bebe'?.27:k==='unicornio'?.3:.25);if(k==='bebe')bola(x,y-r*.55,r*.72,r*.6,'#fff0a8');else bola(x,y-r*.5,r*.7,r*.55,{osito:'#b57a4a',gato:'#ffb05c',perro:'#d99a5e',conejo:'#f7eef2',unicornio:'#fff5fc'}[k]);cosa(k,x,y-r*1.55,r);const h=CMU.q.findIndex((a,j)=>a[4]===i+1&&CS[j]&&GOR[CS[j][0]]);if(h>=0)this.gorro(CS[h][0],x,y-r*2.35,s/190)}
  else muneca(x,y,s/(TALL[k]||190),this.ropa(i),q)},
 cosa(i,x,y,v,m){const k=CS[i][0],r=this.rad(v,i);if(GOR[k])return this.gorro(k,x,y-r*.3,this.sz(v)/190*(m.d===i?.95:.62));cosa(k,x,y-r*.95,r)},
 ventana(x,y,w,h,no){rr(x,y,w,h,8,'#fff');rr(x+6,y+6,w-12,h-12,5,no?'#2a2560':'#8fdcff');if(no){cosa('luna',x+w*.5,y+h*.48,h*.26);for(const[a,b]of[[.2,.25],[.8,.3],[.75,.75]])el(x+w*a,y+h*b,2.4,2.4,'#fff')}else{cosa('sol',x+w*.62,y+h*.42,h*.26);nube(x+w*.35,y+h*.7,h*.0035)}},
 /* cuadros de una casa de cuatro cuartos */
 marco(G,no,co,te,u){const{x:X,y:Y,w,h,rw,rh}=G;via(no?'#8a3f58':te[0],X-22,Y+4,X+w/2,H*.005,X+w+22,Y+4);via(no?'#a85270':te[1],X+w*.12,Y-6,X+w/2,H*.04,X+w*.88,Y-6);corazon(X+w/2,H*.115,18*u,'#fff');co=no?['#6a5aa8','#5a7aa8','#a8805a','#a85a86']:co;for(let i=0;i<4;i++){const x=X+(i%2)*rw,y=Y+(i>1?rh:0);rr(x,y,rw,rh,0,co[i]);for(let k=0;k<6;k++)rr(x+k*rw/6+rw/14,y+rh*.08,5,rh*.7,2,'rgba(255,255,255,.3)');rr(x,y+rh-16*u,rw,16*u,0,no?'#8a6a4a':'#d9a066')}},
 bordes(G){const{x:X,y:Y,w,h,rw,rh}=G;rr(X-6,Y+rh-5,w+12,10,3,'#fff');rr(X+rw-5,Y,10,h,3,'#fff');rr(X-8,Y,10,h,3,'#fff');rr(X+w-2,Y,10,h,3,'#fff')},
 cielo(v,no){g.fillStyle=no?gv(0,H,'#2c2a6a','#5a54a8'):gv(0,H,'#9fe0ff','#e4f7ff');g.fillRect(v.x,0,v.w,H);if(no){for(let i=0;i<26;i++)el(v.x+(i*197)%v.w,(i*83)%(H*.5),2.2,2.2,'#fff');cosa('luna',v.x+v.w*.62,H*.1,34)}else{cosa('sol',v.x+v.w*.62,H*.1,38);nube(v.x+v.w*.2,H*.09,.8);nube(v.x+v.w*.45,H*.16,.55)}},
 mesa(x,y,w,h){rr(x,y,w,12,6,'#c9935a');for(const q of[.06,.86])rr(x+w*q,y+6,10,h-6,4,'#b07c4a')},
 repisa(x,y,w){rr(x,y,w,9,4,'#c9935a');for(const q of[.12,.86])via('#b07c4a',x+w*q,y+8,x+w*q+12,y+8,x+w*q,y+22)},
 FON:[
  function(G,no,u,v){const{x:X,y:Y,w,h,rw,rh}=G,f1=Y+rh-14*u,f2=Y+h-14*u;this.cielo(v,no);rr(v.x,H*.86,v.w,H*.14,0,no?'#3f7a5a':'#8fd47c');this.marco(G,no,['#e6dcff','#d5f3ff','#fff0c8','#ffe0ee'],['#f0567a','#ff8fb0'],u);
   {const x=X+rw*.6,b=rh*.3;rr(x,f1-b,rw*.36,b*.8,10,'#ff8fc4');rr(x,f1-b*1.6,14*u,b*1.6,6,'#c9935a');rr(x+rw*.03,f1-b*1.18,rw*.1,b*.32,8,'#fff');rr(x+rw*.36-8*u,f1-b*1.1,12*u,b*1.1,6,'#c9935a');this.ventana(X+rw*.1,Y+rh*.13,rw*.24,rh*.36,no);el(X+rw*.24,f1+4*u,rw*.18,7*u,'#c9b8ff');corazon(X+rw*.78,Y+rh*.26,rh*.07,'#ffc2dd')}
   {el(X+rw*1.2,Y+rh*.34,rw*.08,rh*.17,'#c9b8ff');el(X+rw*1.2,Y+rh*.34,rw*.065,rh*.14,'#eaf8ff');rr(X+rw*1.12,f1-rh*.3,rw*.16,rh*.07,8,'#fff');rr(X+rw*1.18,f1-rh*.24,rw*.04,rh*.24,4,'#e6eefc');linea('#9fb4d6',5*u,X+rw*1.2,f1-rh*.3,X+rw*1.2,f1-rh*.38,X+rw*1.23,f1-rh*.38);const x=X+rw*1.56,b=rh*.3;linea('#9fb4d6',8*u,x+rw*.36,f1-b,x+rw*.36,f1-b*2,x+rw*.28,f1-b*2)}
   {const x=X+rw*.04,b=rh*.4;rr(x,f2-b,rw*.2,b,8,'#7bb8ff');rr(x+rw*.025,f2-b*.72,rw*.15,b*.5,6,'#4a5a8a');for(const q of[.05,.15])el(x+rw*q,f2-b-1,rw*.03,5*u,'#ff7a3c');this.mesa(X+rw*.62,f2-rh*.26+14*u-12*u,rw*.32,rh*.26);rr(X+rw*.27,f2-rh*.62,rw*.19,rh*.62,12,'#d8f1f5');rr(X+rw*.27,f2-rh*.4,rw*.19,5,0,'#a9d5dd');for(const q of[.5,.3])rr(X+rw*.29,f2-rh*q-10*u,6*u,rh*.09,3,'#8fbac4');this.repisa(X+rw*.6,Y+rh*1.26,rw*.3);cosa('sopa',X+rw*.68,Y+rh*1.2,rh*.06);cosa('huevo',X+rw*.8,Y+rh*1.205,rh*.055)}
   {const x=X+rw*1.34,b=rh*.24;rr(x,f2-b*1.7,rw*.38,b*1.4,18,'#8d6bf0');rr(x-rw*.02,f2-b*1.1,rw*.42,b,16,'#a583f5');for(const q of[0,.34])rr(x-rw*.03+rw*q*1.08,f2-b*1.3,rw*.07,b*1.2,12,'#7b58e0');if(no)el(X+rw*1.9,f2-rh*.42,rw*.17,rh*.3,'rgba(255,230,120,.28)');linea('#c9935a',7*u,X+rw*1.9,f2,X+rw*1.9,f2-rh*.5);via('#ffd23e',X+rw*1.84,f2-rh*.46,X+rw*1.96,f2-rh*.46,X+rw*1.935,f2-rh*.62,X+rw*1.865,f2-rh*.62);rr(X+rw*1.42,Y+rh*1.1,rw*.24,rh*.26,6,'#fff');cosa('flor',X+rw*1.54,Y+rh*1.22,rh*.09);el(X+rw*1.2,f2+4*u,rw*.17,8*u,'#ff9cc6')}this.bordes(G)},
  function(G,no,u,v){const{x:X,y:Y,w,h,rw,rh}=G,f1=Y+rh-14*u,f2=Y+h-14*u;this.cielo(v,no);rr(v.x,H*.86,v.w,H*.14,0,no?'#3f7a5a':'#8fd47c');this.marco(G,no,['#ffe3f0','#dff7e4','#fff3c4','#dcecff'],['#4f9bf5','#8ec5ff'],u);
   {rr(X+rw*.04,Y+rh*.12,rw*.54,rh*.3,10,'#ffffff88');for(let i=0;i<5;i++){const x=X+rw*(.11+i*.1);linea('#b07c4a',3,x,Y+rh*.14,x,Y+rh*.18);via(ROPA[(i*2+1)%7],x-8*u,Y+rh*.18,x+8*u,Y+rh*.18,x+7*u,Y+rh*.24,x+17*u,Y+rh*.37,x-17*u,Y+rh*.37,x-7*u,Y+rh*.24)}rr(X+rw*.05,Y+rh*.135,rw*.52,6,3,'#b07c4a');this.repisa(X+rw*.05,f1-rh*.48+2*u,rw*.54);el(X+rw*.79,Y+rh*.5,rw*.13,rh*.38,'#ff9cc6');el(X+rw*.79,Y+rh*.5,rw*.11,rh*.345,'#eaf8ff');linea('#fff',7*u,X+rw*.72,Y+rh*.4,'q',X+rw*.73,Y+rh*.28,X+rw*.77,Y+rh*.23);el(X+rw*.79,f1+4*u,rw*.15,8*u,'#ff9cc6')}
   {rr(X+rw*1.1,Y+rh*.32,rw*.42,rh*.62,10,'#7a4a2c');rr(X+rw*1.12,Y+rh*.36,rw*.38,rh*.05,4,'#96603c');rr(X+rw*1.1,Y+rh*.82,rw*.42,rh*.06,4,'#5f3820');for(const[a,b,c]of[[1.62,.2,'#8d6bf0'],[1.74,.14,'#ff6fa8'],[1.86,.22,'#3fb96a']]){const x=X+rw*a,y=Y+rh*b;el(x,y+16*u,8*u,6*u,c);linea(c,4*u,x+7*u,y+15*u,x+7*u,y-8*u,x+16*u,y-3*u)}}
   {this.repisa(X+rw*.05,f2-rh*.48+2*u,rw*.42);for(let i=0;i<3;i++)rr(X+rw*.08+i*26*u,f2-26*u,24*u,26*u,4,['#ff6fa8','#4f9bf5','#ffb02e'][i]);rr(X+rw*.08+13*u,f2-51*u,24*u,26*u,4,'#5cc46a');cosa('tren',X+rw*.36,f2-rh*.09,rh*.1);cosa('arcoiris',X+rw*.75,Y+rh*1.24,rh*.14)}
   {const x=X+rw*1.42,b=rh*.3;rr(x,f2-b,rw*.52,b*.45,10,'#fff');rr(x+rw*.02,f2-b*1.25,rw*.12,b*.34,8,'#d5f3ff');for(const q of[.04,.44])rr(x+rw*q,f2-b*.6,9*u,b*.6,4,'#9fb4d6');rr(x+rw*.14,Y+rh*1.14,rw*.2,rh*.26,10,'#fff');rr(x+rw*.215,Y+rh*1.18,rw*.05,rh*.18,4,'#f0567a');rr(x+rw*.175,Y+rh*1.235,rw*.13,rh*.07,4,'#f0567a');this.mesa(X+rw*1.1,f2-rh*.3+2*u,rw*.22,rh*.3);rr(X+rw*1.12,f2-rh*.62,rw*.2,rh*.1,6,'#fff');corazon(X+rw*1.22,f2-rh*.575,rh*.035,'#f0567a')}this.bordes(G)},
  function(G,no,u,v){const{x:X,y:Y,w,h,rw,rh}=G,f1=Y+rh-14*u,f2=Y+h-14*u;this.cielo(v,no);const p1=no?'#3f7a5a':'#8fd47c',p2=no?'#4c8a66':'#a6e08f';via(p2,v.x,H*.62,'q',v.x+v.w*.3,H*.48,v.x+v.w*.6,H*.62,'q',v.x+v.w*.85,H*.52,v.x+v.w,H*.6,v.x+v.w,H,v.x,H);rr(v.x,f2-14*u,v.w,H,0,p1);for(let i=0;i<9;i++)rr(v.x+i*v.w/8.5+6,f2-rh*.42,v.w/13,rh*.4,8,'#ffffffb0');rr(v.x,f2-rh*.3,v.w,10*u,4,'#ffffffb0');
   /* arbol con su casita */
   rr(X+w*.13,f1,w*.075,f2-f1,16,'#a8703f');for(const[a,b,r]of[[.05,.2,.2],[.17,.05,.25],[.29,.19,.2],[.02,.36,.14],[.33,.34,.13]])el(X+w*a,Y+rh*b+rh*.1,w*r*.62,rh*r*1.5,no?'#3f8a5a':'#5fbf6a');rr(X+w*.02,Y+rh*.2,w*.29,rh*.75,14,no?'#b98f5e':'#f0c98c');via('#f0567a',X-w*.005,Y+rh*.24,X+w*.165,Y-rh*.08,X+w*.335,Y+rh*.24);corazon(X+w*.165,Y+rh*.12,15*u,'#fff');this.ventana(X+w*.19,Y+rh*.32,w*.09,rh*.3,no);rr(X-w*.005,f1,w*.33,16*u,6,'#b07c4a');for(let i=0;i<5;i++)rr(X+w*.045,f1+rh*(.14+i*.17),w*.06,8*u,4,'#c9935a');for(const q of[.045,.1])rr(X+w*q,f1,7*u,f2-f1,3,'#c9935a');
   /* resbaladilla */
   linea('#ffb02e',26*u,X+w*.32,f1+6*u,'q',X+w*.37,f2-rh*.12,X+w*.47,f2-6*u);linea('#ffd76a',14*u,X+w*.32,f1+3*u,'q',X+w*.37,f2-rh*.15,X+w*.47,f2-9*u);
   /* mantel */
   via('#ffffff',X+w*.5,f2+2*u,X+w*.61,f2+2*u,X+w*.63,f2+20*u,X+w*.48,f2+20*u);for(let i=0;i<5;i++)via('#ff8fb0',X+w*(.503+i*.022),f2+2*u,X+w*(.513+i*.022),f2+2*u,X+w*(.51+i*.028),f2+20*u,X+w*(.496+i*.028),f2+20*u);
   /* columpio */
   linea('#8d6bf0',12*u,X+w*.61,f2,X+w*.64,f2-rh*1.12,X+w*.74,f2-rh*1.12,X+w*.77,f2);linea('#8d6bf0',12*u,X+w*.64,f2-rh*1.12,X+w*.665,f2);linea('#8d6bf0',12*u,X+w*.74,f2-rh*1.12,X+w*.715,f2);
   for(let i=0;i<9;i++)flor(X+w*((i*.137+.03)%1),f2+26*u+(i%3)*9*u,8*u,['#ff7eb6','#fff','#b592f5'][i%3])},
  function(G,no,u,v){const{x:X,y:Y,w,h,rw,rh}=G,f2=Y+h-14*u;this.cielo(v,no);rr(v.x,f2-4*u,v.w,H,0,no?'#5a5478':'#d8d2e8');for(let i=0;i<9;i++)rr(v.x+i*v.w/8,f2+36*u,v.w/14,7*u,3,'#ffffff90');
   /* tienda */
   rr(X,Y+rh*.02,rw*.985,h-rh*.02,12,no?'#a8805a':'#fff0c8');for(let i=0;i<8;i++){const a=rw*1.02/8,x=X-rw*.018+i*a;via(i%2?'#fff':'#f0567a',x,Y-rh*.12,x+a,Y-rh*.12,x+a,Y+rh*.12,'q',x+a/2,Y+rh*.22,x,Y+rh*.12)}rr(X+rw*.24,Y-rh*.3,rw*.5,rh*.2,14,'#e8488a');cosa('manzana',X+rw*.38,Y-rh*.2,rh*.07);cosa('pastel',X+rw*.49,Y-rh*.2,rh*.07);cosa('helado',X+rw*.6,Y-rh*.2,rh*.07);
   for(const q of[330,-60])this.repisa(X+rw*.05,f2-(1000-q)/1000*rh+2*u,rw*.62);rr(X+rw*.7,f2-rh*.38+2*u,rw*.27,rh*.38,10,'#7bb8ff');rr(X+rw*.68,f2-rh*.4+2*u,rw*.31,12*u,6,'#4f8fe8');rr(X+rw*.86,f2-rh*.57,rw*.1,rh*.18,6,'#5a4fb0');rr(X+rw*.875,f2-rh*.545,rw*.07,rh*.07,3,'#bff0cc');for(let i=0;i<3;i++)bola(X+rw*(.1+i*.12),f2-rh*.1,rh*.085,rh*.08,['#ff9626','#8d4fd6','#ee3d44'][i]);rr(X+rw*.03,f2-rh*.11,rw*.42,rh*.11,6,'#c9935a');
   /* escuela */
   const x=X+rw*1.015;rr(x,Y+rh*.02,rw*.985,h-rh*.02,12,no?'#5a7aa8':'#dff1ff');via('#8d6bf0',x-14*u,Y+rh*.04,x+rw*.49,Y-rh*.33,x+rw+2*u,Y+rh*.04);el(x+rw*.49,Y-rh*.09,rh*.09,rh*.09,'#fff');linea('#5a4fb0',4*u,x+rw*.49,Y-rh*.14,x+rw*.49,Y-rh*.09,x+rw*.52,Y-rh*.09);rr(x+rw*.09,Y+rh*.2,rw*.8,rh*.95,12,'#c9935a');rr(x+rw*.11,Y+rh*.24,rw*.76,rh*.87,8,'#2f7a5a');
   this.mesa(x+rw*.2,f2-rh*.3+2*u,rw*.26,rh*.3);for(const q of[.56,.8]){rr(x+rw*q,f2-rh*.22,rw*.15,10*u,5,'#ffb02e');rr(x+rw*q+4,f2-rh*.2,8*u,rh*.2,3,'#e0901f');rr(x+rw*(q+.13),f2-rh*.2,8*u,rh*.2,3,'#e0901f');rr(x+rw*(q+.13),f2-rh*.46,9*u,rh*.28,5,'#ffb02e')}}],
 delante(l,G,m,u){const{x:X,y:Y,w,h,rw,rh}=G,f1=Y+rh-14*u,f2=Y+h-14*u;
  if(l==='tina'){const x=X+rw*1.56,b=rh*.3;via('#fff',x,f1-b,x+rw*.38,f1-b,'q',x+rw*.37,f1-6,x+rw*.29,f1-6,x+rw*.09,f1-6,'q',x+rw*.01,f1-6,x,f1-b);for(let i=0;i<6;i++)el(x+rw*(.05+i*.056),f1-b-3+sin(m.t*2+i)*3,rw*.036,rw*.034,'#e3f6ff')}
  if(l==='pelotas'){const x=X+rw*.6,b=rh*.26;for(let i=0;i<9;i++)bola(x+rw*(.03+i*.04),f2-b+sin(i*2+m.t*1.5)*2,rh*.05,rh*.05,CTE[i%8]);rr(x,f2-b+6*u,rw*.38,b+2*u,16,'#ff9cc6');for(let i=0;i<4;i++)estrella(x+rw*(.05+i*.093),f2-b*.42,11*u,'#fff')}
  if(l==='alberca'){const x=X+w*.79,b=rh*.24;el(x+w*.1,f2-b,w*.1,rh*.07,'#8fdcff');for(let i=0;i<3;i++)linea('#ffffffcc',3,x+w*(.03+i*.05),f2-b+sin(m.t*2+i)*3,'q',x+w*(.045+i*.05),f2-b-7,x+w*(.06+i*.05),f2-b+sin(m.t*2+i)*3);via('#4f9bf5',x,f2-b,'q',x+w*.1,f2-b+rh*.1,x+w*.2,f2-b,x+w*.195,f2,'q',x+w*.1,f2+rh*.07,x+w*.005,f2);for(let i=0;i<4;i++)el(x+w*(.032+i*.045),f2-b*.42+(i%3?6:0)*u,9*u,9*u,'#fff')}},
 cara(i,x,y,r){g.save();el(x,y,r+4,r+4,'#fff');g.beginPath();g.arc(x,y,r,0,TAU);g.clip();el(x,y,r,r,i?'#ffe9b8':'#eadcff');muneca(x,y+r*1.92,r/63,this.mira(i),{t:1,feliz:true});g.restore()},
 pinta(p,m,v,dt){this.junta();const u=uM(v),G=this.G(v),no=this.no(),pg=m.pg,s=this.sz(v),Q=CMU.q,k=['casa',pg,no?1:0,v.x|0,v.w|0].join('_');for(const f in fondos)if(f.startsWith('casa_')&&f!==k&&f.endsWith('_'+(v.x|0)+'_'+(v.w|0)))delete fondos[f];fondo(k,()=>this.FON[pg].call(this,G,no,u,v));
  if(m.d===undefined)m.d=-1;if(m.h&&(m.h.t-=dt)<=0)m.h=null;const pri=p===CUB.JU.find(j=>j.mini&&j.mini.k==='munecas');if(pri){for(const n in CMU.tec)if((CMU.tec[n]-=dt)<=0)delete CMU.tec[n]}
  /* cosas en la mano: la mia y la de mi hermana */
  const ma={};for(const[,c,f]of this.ella())if(c.a&&CS[c.a[0]])ma[c.a[0]]=[c.a[1],c.a[2]/1000,c.a[3]/1000,f[0]];CUB.JU.forEach(j=>{const q=j.mini;if(q&&q.k==='munecas'&&q.d>=0)ma[q.d]=[q.pg,q.hx,q.hy,j===p?-1:j.i]});
  /* llevarla a la orilla pasa a la otra pagina */
  if(m.d>=0&&m.ap){const o=m.tx<v.x+38?-1:m.tx>v.x+v.w-38?1:0;if(o&&pg+o>=0&&pg+o<4){m.bor=(m.bor||0)+dt;if(m.bor>.55)this.pagina(p,m,pg+o,v)}else m.bor=0;for(let i=0;i<4;i++){const[a,b,r]=this.tab(v,i);if(i!==pg&&dent(m.tx,m.ty,a,b,r)){m.bt=(m.bt||0)+dt;if(m.bt>.35){m.bt=0;this.pagina(p,m,i,v)}}}}
  /* cada una va suavemente a su lugar */
  CS.forEach((c,i)=>{const d=CMU.d[i],a=Q[i],h=ma[i];if(pri){d.sa=Math.max(0,d.sa-dt);d.fe=Math.max(0,d.fe-dt);if(d.gi>0)d.gi-=dt;if(d.nac>0)d.nac-=dt;if(d.co&&(d.co[1]-=dt)<=0)d.co=null}const[X,Y]=h?[h[1],h[2]]:this.xy(v,a),P_=h?h[0]:a[0];if(d.pg!==P_){if(d.pg===2&&P_===2){}d.pg=P_;d.X=X;d.Y=Y}
   else if(d.res>0&&!h){if(pri)d.res-=dt/1.1;const t=1-Math.max(0,d.res),e=t*t;d.X=(1-e)*(1-e)*.32+2*e*(1-e)*.37+e*e*X;d.Y=(1-e)*(1-e)*.48+2*e*(1-e)*.9+e*e*Y}else if(pri||h){const q=Math.min(1,dt*(h&&h[3]>=0?14:h?60:11));d.X+=(X-d.X)*q;d.Y+=(Y-d.Y)*q}});
  const{x:X,y:Y,w,h,rw,rh}=G,f1=Y+rh-14*u,f2=Y+h-14*u;
  if(pg===1){for(let n=0;n<8;n++){const on=CMU.tec[n]>0;rr(X+w*(.56+n*.0225)+1,Y+h*.24+(on?5:0),w*.0225-2,h*.15,5,on?luz(CTE[n],.45):CTE[n])}const q=CMU.tec[8]>0?1.06:1;rr(X+w*.8,f1-rh*.3,w*.15,rh*.3,10,'#f0403f');el(X+w*.875,f1-rh*.3,w*.076*q,rh*.06*q,'#fff');linea('#ffd23e',4*u,X+w*.8,f1-rh*.22,X+w*.84,f1-rh*.04,X+w*.875,f1-rh*.22,X+w*.91,f1-rh*.04,X+w*.95,f1-rh*.22)}
  if(pg===3){const n=Q[CS.length+1][5];letrero(String(n),X+w*.655,Y+h*.34,rh*.5,'#fff');for(let i=0;i<n;i++)cosa('manzana',X+w*(.75+(i%4)*.045),Y+h*(.21+(i/4|0)*.12),rh*.075)}
  /* munecas y cosas, las de la mano al final */
  const L=[];Q.forEach((a,i)=>{if(i<CS.length&&!a[4]&&CMU.d[i].pg===pg)L.push(i)});L.sort((a,b)=>(a in ma)-(b in ma)||(a>=NPER)-(b>=NPER)||CMU.d[a].Y-CMU.d[b].Y);const lu={};
  for(const i of L){if(i in ma||i>=NPER)continue;const l=this.lug(Q[i]);if(l)(lu[l]=lu[l]||[]).push(i)}
  const suelta=(i,x,y,o)=>{this.fig(i,x,y,m,v,o);Q.forEach((a,j)=>{if(a[4]===i+1&&CS[j]&&!GOR[CS[j][0]]&&!(j in ma))this.cosa(j,x+this.alto(v,i)*.3,y-this.alto(v,i)*.3,v,m)});const c=CMU.d[i].co;if(c)cosa(c[0],x,y-this.alto(v,i)*.5,this.rad(v,99)*Math.max(.1,c[1]))};
  const acost=(i,x0,y0)=>{g.save();g.translate(x0+this.alto(v,i)*.72,y0);g.rotate(-Math.PI/2);g.scale(.78,.78);const a=this.alto(v,i);this.fig(i,0,a*.12,m,v,{duerme:true,feliz:false});g.restore()};
  const dib=i=>{const d=CMU.d[i],[x,y0]=this.px(v,d.X,d.Y),l=i in ma||i>=NPER||d.res>0?'':this.lug(Q[i]);let y=y0-abs(sin(d.sa*9))*22*u;
   if(i>=NPER){if(d.nac>0&&d.nac<1.2)g.globalAlpha=1-d.nac/1.2;else if(d.nac>=1.2)return;this.cosa(i,x,y,v,m);g.globalAlpha=1;return}
   const ch=i>=6;if(l==='tina')y+=rh*(ch?-.13:.1);else if(l==='sofa')y-=rh*.13;else if(l==='pelotas')y+=rh*(ch?-.11:.07)+sin(m.t*3+i)*3;else if(l==='alberca')y+=rh*(ch?-.09:.09)+sin(m.t*2.4+i)*5;else if(l==='pupitre')y-=rh*.1;
   if(l==='columpio'){const n=lu.columpio.indexOf(i),a=sin(m.t*2.1)*.32,px=X+w*.69+n*26*u,py=f2-rh*1.1,lr=rh*.92;g.save();g.translate(px,py);g.rotate(a);linea('#6a5a9a',4*u,-16*u,0,-16*u,lr);linea('#6a5a9a',4*u,16*u,0,16*u,lr);suelta(i,0,lr+4*u,{feliz:true});rr(-30*u,lr-8*u,60*u,11*u,5,'#ffb02e');g.restore();return}
   suelta(i,x,y)};
  if(pg===2&&!lu.columpio){const px=X+w*.69,py=f2-rh*1.1,lr=rh*.92,a=sin(m.t*1.4)*.06;g.save();g.translate(px,py);g.rotate(a);linea('#6a5a9a',4*u,-16*u,0,-16*u,lr);linea('#6a5a9a',4*u,16*u,0,16*u,lr);rr(-30*u,lr-8*u,60*u,11*u,5,'#ffb02e');g.restore()}
  const cama=(l,x,y,wm,hm,c)=>{const q=lu[l];if(!q)return;q.slice(0,3).forEach((i,n)=>acost(i,x+(l==='cama'?0:0)+0*n,y-n*rh*.1));rr(x+wm*.42,y-rh*.1,wm*.62,hm,10,c);if(l==='cama')for(let i=0;i<3;i++)letrero('z',x+i*13*u,y-rh*.24-i*16*u-(m.t*9%8),(15+i*5)*u,'#8d6bf0')};
  /* acostadas: la cabeza queda en la almohada */
  if(pg===0)cama('cama',X+rw*.64,f1-rh*.4,0,0,'#ffb7dc');if(pg===1)cama('camilla',X+rw*1.46,f2-rh*.41,0,0,'#d5f3ff');
  if(lu.cama)rr(X+rw*.775,f1-rh*.5,rw*.185,rh*.4,14,'#ffb7dc');
  /* las que estan dentro de la tina o la alberca no se asoman por abajo */
  g.save();g.beginPath();g.rect(v.x,0,v.w,(pg?f2:f1)-6*u);g.clip();for(const i of L)if(!(i in ma)&&i<NPER&&['tina','alberca','pelotas'].includes(this.lug(Q[i])))dib(i);g.restore();
  if(pg===0)this.delante('tina',G,m,u);if(pg===1)this.delante('pelotas',G,m,u);if(pg===2)this.delante('alberca',G,m,u);
  for(const i of L)if(!(i in ma)&&(i>=NPER||!['cama','camilla','tina','alberca','pelotas'].includes(this.lug(Q[i]))||CMU.d[i].res>0))dib(i);
  if(m.cu&&(m.cu[1]-=dt)>0&&pg===1)for(let i=0;i<4;i++)corazon(X+rw*(1.55+i*.1),f2-rh*.55-((m.t*40+i*17)%50),10*u,'#ff4f7f');
  for(const i of L)if(i in ma){const f=ma[i][3],[x,y]=this.px(v,CMU.d[i].X,CMU.d[i].Y);if(i<NPER)suelta(i,x,y,{feliz:true});else this.cosa(i,x,y,v,m);if(f>=0)this.cara(f,x+(i<NPER?s*.42:34*u),y-(i<NPER?s*.95:44*u),20*u)}
  if(m.h)for(const i of[m.h.a,m.h.b])if(Q[i][0]===pg){const[x,y]=this.px(v,CMU.d[i].X,CMU.d[i].Y);corazon(x,y-this.alto(v,i)*1.14-sin(m.t*5)*6,15*u,'#ff4f7f')}
  for(const i of L){const d=CMU.d[i];if(i<NPER&&d.fe>1.4){const[x,y]=this.px(v,d.X,d.Y);corazon(x+s*.3,y-this.alto(v,i)*1.05-(2.6-d.fe)*30*u,12*u,'#ff4f7f')}}
  if(no){g.fillStyle='rgba(30,24,80,.1)';g.fillRect(v.x,0,v.w,H)}
  /* paginas: se tocan como dibujos; la carita dice donde esta mi hermana */
  const don=[...this.ella().map(([,c,f])=>[c.g,f[0]]),...CUB.JU.filter(j=>j!==p&&j.mini&&j.mini.k==='munecas').map(j=>[j.mini.pg,j.i])];
  ['casa','vest','arbol','esc'].forEach((q,i)=>{const[x,y,r]=this.tab(v,i),on=i===pg;boton(x,y,r*(on?1.1:.92),['#ff8fb0','#8ec5ff','#8fd47c','#ffc85a'][i]);if(on){g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(x,y,r*1.12,0,TAU);g.stroke()}const z=r*.62;if(q==='vest'){via('#ff5fa2',x-z*.35,y-z*.9,x+z*.35,y-z*.9,x+z*.28,y-z*.2,x+z*.9,y+z*.8,'q',x,y+z*1.05,x-z*.9,y+z*.8,x-z*.28,y-z*.2)}else if(q==='esc'){rr(x-z*.95,y-z*.7,z*1.9,z*1.4,6,'#c9935a');rr(x-z*.82,y-z*.57,z*1.64,z*1.14,4,'#2f7a5a');letrero('1',x-z*.35,y+2,z*.9,'#fff');cosa('manzana',x+z*.35,y,z*.4)}else cosa(q,x,y,z);don.forEach(([a,f],n)=>{if(a===i)this.cara(f||0,x+r*.8-n*26,y-r*.85+(m.t%1.6<.3?-4:0),17*u+3)})});
  if(this.ella().length){if(!m.her){m.her=true;if(m.t>5){A.fanfarria();MINI.di(p,[['es','¡Llegó tu hermana!'],['en','Your sister is here!']])}}}else m.her=false;
  if(m.cam>0){m.cam-=dt;g.fillStyle='rgba(255,255,255,'+lim(m.cam/.3,0,1)*.8+')';g.fillRect(v.x,0,v.w,H)}
  const[a,b]=this.lam(v);boton(a,b,32,no?'#ffd23e':'#5a4fb0');cosa(no?'sol':'luna',a,b,20)}};
/* boton para ir con la hermana cuando ella ya esta en la casita */
const IRC=v=>[v.x+v.w/2,H*.345,58],hayCasa=p=>!p.mini&&!p.pan&&RED.on&&MINI.munecas.ella().length>0;
