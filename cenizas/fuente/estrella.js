// El personaje de IA que juega solo mientras el chat mira y decide. Pagina aparte: no usa cuentas ni toca el juego de nadie.
import {F as FV} from './frases-val.mjs'; import {MAS,BR} from './frases-mas.mjs'; import {pintaRetrato,ponRetrato} from './retrato.js'; import {dice,nivelVoz} from './son.js'; import {ponAncho} from './pc.js'; import {mochila,cuenta} from './depot.js'; import {EQ,suma as datos} from './objetos.js'; import {ruta} from './ruta.js';
const $=i=>document.getElementById(i),hip=Math.hypot,az=(a,b)=>a+Math.random()*(b-a),uno=L=>L[Math.random()*L.length|0],Q=new URLSearchParams(location.search);
let G,CO,CU,KM,Y,P,H,t=0,ia=0,plan={k:'nada',t:0},ult={},vidas=3,muertes=0,bajas=0,fin=0,voto=null,sigV=70,dec={},ruT=0,R=null,ri=0,meta=null,reac=0,esqH=0,aten=0,parT=0,px=0,py=0,sinP=0,desc=0,tN=1,orden='',lados=1,ladoT=0,enc=new Set(),habl=0,ultH=0;
const YO=globalThis.ES_P,BRA=YO.brava?1:0,F=BRA?BR:Object.fromEntries(Object.keys({...FV,...MAS}).map(k=>[k,[...(FV[k]||[]),...(MAS[k]||[])]])),K=YO.mem,mem=(()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}})(); mem.tumbas=mem.tumbas||[]; const num=mem.tumbas.length,rom=['','I','II','III','IV','V','VI','VII','VIII','IX','X'][num+1]||num+1; vidas=mem.vidas??3; muertes=mem.muertes||0; bajas=mem.bajas||0;
const guarda=()=>{try{localStorage.setItem(K,JSON.stringify({...mem,vidas,muertes,bajas,nv:H?H.n:1}))}catch(e){}};
export const nombre=YO.n+(num?' '+rom:'');
// ---------- hablar: una frase a la vez; las urgentes cortan la fila
let fila=null,texT=0; const usada={};
export function di(g,{urge=0,txt='',cada=0}={}){ const L=F[g]; if(!L)return; if(cada&&t-(ult[g]??-1e9)<cada)return; if(habl&&!urge){fila={g,txt,t};return} const libre=L.map((_,i)=>i).filter(i=>!(usada[g]||[]).includes(i)); if(!libre.length)usada[g]=usada[g].slice(-1); const i=libre.length?uno(libre):uno(L.map((_,i)=>i).filter(i=>i!==usada[g][0]||L.length<2)); (usada[g]=usada[g]||[]).push(i); ult[g]=t; ultH=t; habla(g+i,(txt?txt+' ':'')+L[i]) }
function habla(k,s){ const id=++habl_.n; habl=1; globo(s); const cierra=()=>{if(habl_.n!==id)return;habl=0;texT=t+1.1;if(fila){const f=fila;fila=null;if(t-f.t<5)setTimeout(()=>habl||di(f.g,{txt:f.txt}),350)}}; dice(YO.d+k+'.mp3',d=>{setTimeout(cierra,d*1000+2500);return true},cierra).catch(()=>setTimeout(cierra,900+s.length*55)); }
const habl_={n:0};
function globo(s){ for(const e of [$('es_g'),$('es_t')]){e.textContent=s;e.hidden=false} texT=1e9 }
// ---------- moverse
const libre=(x,y)=>!G.choca(x,y,Y)&&!G.pared(x,y), ve=(a,b)=>P.ve(a,b);
const zona=x=>G.MU.enMundo(x)?9:x>330?4:x>170?3:x>110?2:x>60?1:0;
function hacia(x,y,f=1){ const l=hip(x-Y.x,y-Y.y)||1; Y.bot=[(x-Y.x)/l*f,(y-Y.y)/l*f] }
function sigue(x,y,cerca=.5){ const d=hip(x-Y.x,y-Y.y); if(d<=cerca){Y.bot=[0,0];return true} if(d<9&&recto(x,y)){hacia(x,y);R=null;return false}
  if(!R||t>ruT||hip(R.x-x,R.y-y)>1){const L=ruta(Y,{x,y},G.pared);R={L:L||[],x,y};ri=0;ruT=t+1.6} while(ri<R.L.length&&hip(R.L[ri].x-Y.x,R.L[ri].y-Y.y)<.35)ri++; const o=R.L[ri]; if(!o){hacia(x,y);return false} hacia(o.x,o.y); return false }
const recto=(x,y)=>{const n=Math.ceil(hip(x-Y.x,y-Y.y)/.2);for(let i=1;i<n;i++)if(!libre(Y.x+(x-Y.x)*i/n,Y.y+(y-Y.y)*i/n))return false;return true};
function lejos(x,y,cerca=1){ if(zona(x)!==zona(Y.x))return false; if(hip(x-Y.x,y-Y.y)<18)return sigue(x,y,cerca); Y.bot=null; if(!KM.viajando()&&!(meta&&meta[0]===x&&meta[1]===y&&t-meta[2]<2.5)){KM.pide({x,y});meta=[x,y,t]} return hip(x-Y.x,y-Y.y)<cerca }
// ---------- peligros marcados en el suelo
function peligros(){ const D=[]; for(const e of CO.ENEM)if(e.vivo&&e.cg>0&&e.cgz&&hip(e.x-Y.x,e.y-Y.y)<9)D.push({f:e.cgz,x:e.x,y:e.y,q:e.cg}); for(const o of P.vivos)if(o.avi&&o.t<o.d){const v=o.c[1]>.8,r=(o.w1||o.w)/2; if(v)D.push({verde:1,x:o.x,y:o.y,r});else if(!D.some(q=>q.f&&hip(q.x-o.x,q.y-o.y)<2.4)&&!P.vivos.some(q=>q.avi&&q!==o&&q.c[1]>.8&&hip(q.x-o.x,q.y-o.y)<.1))D.push({f:(a,b)=>hip(a-o.x,(b-o.y))<r+.12,x:o.x,y:o.y,r})} return D }
const mal=(D,x,y)=>D.some(d=>d.verde?hip(x-d.x,y-d.y)>d.r-.3&&hip(x-d.x,y-d.y)<d.r+4.6:d.f(x,y));
function esquiva(D){ let b=null,m=-1e9; const j=cercano(9); for(let i=0;i<20;i++){const a=i*Math.PI/10;for(const l of[.9,1.7,2.6]){const x=Y.x+Math.cos(a)*l,y=Y.y+Math.sin(a)*l;if(!recto(x,y)||mal(D,x,y))continue;const s=-l*1.4-(j?Math.abs(hip(j.x-x,j.y-y)-2)*.4:0)+(esqH&&Math.cos(a-esqH)>.6?.8:0);if(s>m){m=s;b=[x,y,a]}break}} if(b){hacia(b[0],b[1]);esqH=b[2];return true} return false }
// ---------- a quien pegar
const vivos=()=>CO.ENEM.filter(e=>e.vivo&&e.g&&!e.D.fijo&&!e.otro&&zona(e.x)===zona(Y.x)), nvE=e=>e.D.nivel||({rata:1,esqueleto:3,guardian:6,lobo:5,arana:6,bandido:8,ballestero:8,quemado:10,acolito:11,caido:13,senor:16}[e.k]||10);
const cercano=m=>{let b=null,d=m;for(const e of vivos()){const l=hip(e.x-Y.x,e.y-Y.y);if(l<d){d=l;b=e}}return b}, encima=()=>vivos().filter(e=>e.sac>0&&hip(e.x-Y.x,e.y-Y.y)<7);
function presa(){ const n=H.n; let b=null,m=1e9; for(const e of vivos()){ const q=nvE(e); if(e.D.jefe?!(orden==='jefe'||n>=q+1):q>n+BRA+(orden==='jefe'?6:zona(Y.x)===2?4:2))continue; if(e.no>t)continue; const s=hip(e.x-Y.x,e.y-Y.y)+Math.max(0,n-q)*1.2-(e.D.jefe&&orden==='jefe'?60:0)+(ve(Y,e)?0:4); if(s<m){m=s;b=e} } return b }
const V=()=>H.v/P.vmax(H,Y.i), listo=n=>{const h=P.HECH[Y.i].find(q=>q.id===(H.barra||[])[n]);return h&&H.n>=h.niv&&H.m>=(h.mana||0)&&!(P.cd[Y.i][h.id]>0)&&!P.pide};
function pelea(e){ const d=hip(e.x-Y.x,e.y-Y.y),al=1.35+(e.D.r||.3)*.6,E=encima(); if(!enc.has(e.id+e.k+e.x0)){enc.add(e.id+e.k+e.x0);setTimeout(()=>enc.delete(e.id+e.k+e.x0),50000);di(e.k==='senor'?'vesenor':e.D.jefe?'vejefe':e.k==='esqueleto'?(Math.random()<.6?'vehueso':'ve'):'ve',{cada:e.D.jefe?0:14})}
  if(d>al){ if(!sigue(e.x,e.y,al*.85)&&d<3.5&&e.sac>0&&!e.D.tiro&&e.anda===0&&0)Y.bot=[0,0] } else { if(t>ladoT){ladoT=t+az(.7,1.8);lados=uno([-1,0,0,1])} const a=Math.atan2(e.y-Y.y,e.x-Y.x)+lados*1.45,x=Y.x+Math.cos(a)*.5,y=Y.y+Math.sin(a)*.5; if(lados&&libre(x,y))Y.bot=[Math.cos(a)*.55,Math.sin(a)*.55];else{Y.bot=[0,0];Y.a+=((Math.atan2(e.y-Y.y,e.x-Y.x)-Y.a+Math.PI*3)%(Math.PI*2)-Math.PI)*.4} }
  if(t<aten)return; const c=E.filter(q=>hip(q.x-Y.x,q.y-Y.y)<2.4).length; let hizo=0;
  if(dec.basicos>t);else for(const n of c>1||e.D.jefe?[4,3,2,0,1]:[0,3,1]){ if(!listo(n))continue; if(n===1&&d<2.2&&c<2)continue; if(d>(n===1?4.5:al+1))continue; CO.lanzaHechizo(n,CO.haciaPunto(e.x,e.y)||undefined); aten=t+az(.25,.5); hizo=1; if(Math.random()<.35)di('pega',{cada:9}); break }
  if(!hizo&&d<=al+.25){CO.pegaA(e);aten=t+az(.09,.2)} }
// ---------- el pensamiento, diez veces por segundo
let v0=1,n0=1,k0=0,eq0=0,oro0=0,sig=0;
function piensa(){ if(!H)return; const v=V(),E=encima();
  if(CO.estaMuerto()){ if(!fin){fin=t;Y.bot=[0,0];muertes++;vidas--;guarda();stats();di(vidas>0?'muere':'fin',{urge:1})} if(t-fin>(vidas>0?6:9)){ if(vidas>0){fin=0;CO.revive();v0=1;plan={k:'nada',t};setTimeout(()=>di(vidas===1?'ultima':'revive',{urge:1}),900)}else funeral() } return }
  if(tN!==H.n){ if(H.n>tN)di('nivel',{urge:1}); tN=H.n; sig=0; stats() }
  if(v<v0-.16)di('duele',{cada:16}); if(v<.3&&v0>=.3){di('poca',{urge:!habl_.n?0:1,cada:25})} v0=v;
  // esquivar lo marcado en el suelo, con un tiempo de reaccion de persona
  const D=peligros(); if(D.length&&mal(D,Y.x,Y.y)){ if(!reac)reac=t+(Math.random()<.12?az(.7,1.1):az(.16,.38)); if(t>=reac&&esquiva(D)){di('esquiva',{cada:13});return} } else {reac=0;esqH=0}
  // beber
  if(v<(dec.sinpoc>t?0:BRA?.34:.42)&&t>sinP){ const k=['vida','vidaG'].find(k=>cuenta(k)>0); if(k){CO.pocion(k);sinP=t+1.6;di('pocion',{cada:40})}else if(E.length){sinP=t+6;di('sinpocion',{cada:90})} }
  // urgencia: que decida el chat si huye
  if(v<.34&&E.length&&!voto&&t-(ult.vh??-999)>100&&!E.some(e=>e.v/e.D.vida<.25)){ult.vh=t;abreVoto('¡ME ESTOY MURIENDO!',['HUYE','huir',14],['PELEA','brava',10],7)}
  if(dec.huir>t&&E.length||v<(BRA?.12:.2)&&E.length&&!(dec.brava>t)&&!cuenta('vida')){ di('huye',{cada:22}); const e=E[0]; let b=null,m=-1; for(let i=0;i<16;i++){const a=i*Math.PI/8,x=Y.x+Math.cos(a)*3,y=Y.y+Math.sin(a)*3;if(!recto(x,y))continue;const s=Math.min(...E.map(q=>hip(q.x-x,q.y-y)))+(esqH&&Math.cos(a-esqH)>.5?1:0);if(s>m){m=s;b=[x,y,a]}} if(b){hacia(b[0],b[1]);esqH=b[2];if(hip(e.x-Y.x,e.y-Y.y)<1.5&&listo(0))CO.lanzaHechizo(0);return} }
  if(E.length>=(dec.reta>t?6:4))di('muchos',{cada:45});
  if(E.length){ const e=E.sort((a,b)=>a.v/a.D.vida-b.v/b.D.vida+(hip(a.x-Y.x,a.y-Y.y)-hip(b.x-Y.x,b.y-Y.y))*.25)[0]; plan={k:'pelea',t}; KM.corta(); return pelea(e) }
  // recoger lo que solto
  const c=CU.cerca().filter(o=>o.L&&o.L.length)[0]||[...CO.ENEM].find(e=>!e.vivo&&e.L&&e.L.length&&!e.hue&&hip(e.x-Y.x,e.y-Y.y)<8&&!(e.nol>t)&&zona(e.x)===zona(Y.x)); if(c&&c.L){ if(hip(c.x-Y.x,c.y-Y.y)>1.5){ if(!c.lT)c.lT=t; if(t-c.lT>6)c.nol=t+60; sigue(c.x,c.y,1.2);return} Y.bot=[0,0]; if(!c.vis){c.vis=t+.7;di('loot',{cada:55});return} if(t<c.vis)return; if(CU.todo([c])&&c.L&&c.L.length)c.nol=t+90; equipate(); return }
  // descanso
  if(v<(BRA?.52:.62)||desc&&v<.93){ if(!desc){desc=t;di('descansa',{cada:50})} Y.bot=[0,0]; Y.a+=Math.sin(t*.7)*.02; return } desc=0;
  // quedarse sin pociones: ir a la tienda si hay oro
  const oro=cuenta('oro'),poc=cuenta('vida')+cuenta('vidaG'); if(plan.k==='tienda'||poc<2&&oro>=160&&t-(ult.ti??-999)>200)return tienda(oro);
  if(!voto&&t>sigV&&zona(Y.x)>0)votoNormal();
  caza() }
function caza(){ const z=zona(Y.x),n=H.n; let des=n>=9&&mem.jefe?2:1; if(orden==='fosas'&&mem.jefe)des=2; if(orden==='cripta'||dec.sube>t)des=1;
  if(z===des){ const e=presa(); if(!e){Y.bot=[0,0];parT+=.1;if(parT>5){parT=0;orden='';if(z===2)dec.sube=t+240} return} parT=0; atasco(e); if(hip(e.x-Y.x,e.y-Y.y)<6&&ve(Y,e))return pelea(e); if(sigue(e.x,e.y,1))return pelea(e); return }
  if(z===0){ const D=[31.5,-35.7]; di('camina',{cada:26}); if(lejos(D[0],D[1],.9))usa('baja',D[0],-35.25); else if(hip(D[0]-Y.x,D[1]-Y.y)<7)di('baja',{cada:120}); else atasco(); return }
  // salir de donde esta
  const s=G.puertas().filter(p=>zona(p.x)===z&&(des>z?/Bajar/:/Subir/).test(p.t))[0]; if(s){if(lejos(s.x,s.y+(des>z?-.75:-.5),.8))usa('camina',s.x,s.y);else atasco()}else{Y.bot=[0,0]} }
let uT=0; function usa(g,x,y){ const b=$('usa'); if(b.hidden){hacia(x,y,.7);atasco();return} Y.bot=[0,0]; if(t<uT)return; uT=t+3; b.click(); setTimeout(()=>{const z=zona(Y.x);if(z>0){R=null;di(z===2?'fosas':'llega',{cada:100})}},3200) }
// si lleva rato sin avanzar, prueba otra cosa
let aT=0; function atasco(e){ if(t<aT)return; if(hip(Y.x-px,Y.y-py)<.4&&(!Y.bot||hip(...Y.bot)>.2)){ if(e)e.no=t+40; KM.corta();meta=null;R=null;ruT=0; const a=az(0,6.28);if(libre(Y.x+Math.cos(a)*.6,Y.y+Math.sin(a)*.6))Y.bot=[Math.cos(a),Math.sin(a)] } px=Y.x;py=Y.y;aT=t+2.2 }
function equipate(){ const M=mochila(); M.forEach((o,ix)=>{ const e=EQ[o[0]]; if(!e||e.v&&!e.v.includes(Y.i)||H.n<(e.nv||0))return; const s=e.s,a=H.eq[s],p=k=>{if(!k)return 0;const d=datos(k[0],k[1]||0);return(d.atk||0)*1.2+(d.arm||0)*1.5+(d.esc||d.def||0)*1.2}; if(p([o[0],o[2]||0])>p(a)+.1&&!eq0){eq0=1;setTimeout(()=>{G.TI.equipa(mochila().indexOf(o));eq0=0;di('equipa',{cada:40})},900)} }) }
let tiT=0; function tienda(oro){ if(plan.k!=='tienda'){plan={k:'tienda',t};tiT=0} if(t-plan.t>150){ult.ti=t;plan={k:'nada',t};return} const z=zona(Y.x); if(z!==0){const s=G.puertas().find(p=>zona(p.x)===z&&/Subir/.test(p.t));if(!s){ult.ti=t;plan={k:'nada',t};return}if(lejos(s.x,s.y-.4,.9))usa('camina',s.x,s.y);else atasco();return}
  if(!lejos(30.4,-17.9,1)){di('camina',{cada:30});atasco();return} Y.bot=[0,0]; if(!tiT){tiT=t;G.TIE.abre('tienda','Tienda de Mirna')} const b=[...document.querySelectorAll('#tl button')].find(b=>!b.disabled); if(t-tiT>1.6&&cuenta('vida')<6&&cuenta('oro')>=60&&b&&t>uT){uT=t+.7;b.click()} if(t-tiT>9||cuenta('vida')>=6||cuenta('oro')<60&&t-tiT>3){G.TIE.cierra();ult.ti=t;plan={k:'nada',t}} }
// ---------- votaciones: cada opcion cambia de verdad lo que hace
const VOTOS=[()=>['¿QUÉ HAGO AHORA?',['SEGUIR AQUÍ','seguir',1],['RETAR A 4 JUNTOS','reta',60]],()=>['¿CÓMO PELEO?',['SOLO ESPADA','basicos',60],['CON TODO','todo',1]],()=>['¿ME ARRIESGO?',['SIN POCIONES 1 MIN','sinpoc',60],['CON CUIDADO','seguir',1]],()=>H.n>=5&&zona(Y.x)===1&&!mem.jefe||H.n>=13&&zona(Y.x)===2&&mem.jefe<2?['HAY UN JEFE CERCA',['IR POR ÉL','jefe',240],['TODAVÍA NO','seguir',1]]:null,()=>mem.jefe?['¿A DÓNDE VOY?',['A LAS FOSAS','fosas',600],['A LA CRIPTA','cripta',600]]:null]; let vi=0;
function votoNormal(){ for(let k=0;k<VOTOS.length;k++){const v=VOTOS[vi++%VOTOS.length]();if(v){abreVoto(v[0],v[1],v[2],20);return} } sigV=t+60 }
export function abreVoto(q,a,b,s){ if(Math.random()<.5)[a,b]=[b,a]; voto={q,a,b,fin:t+s,d:s,v:new Map()}; $('es_v').classList.add('si');$('es_vq').textContent=q;$('es_va').textContent=a[0];$('es_vb').textContent=b[0]; $('es_v').classList.remove('gA','gB'); di('voto',{urge:s<10?1:0}); pintaVoto() }
function pintaVoto(){ const a=[...voto.v.values()].filter(x=>x==='A').length,b=voto.v.size-a; $('es_na').textContent=a;$('es_nb').textContent=b; $('es_vt').style.transform=`scaleX(${Math.max(0,(voto.fin-t)/voto.d)})` }
function cierraVoto(){ const a=[...voto.v.values()].filter(x=>x==='A').length,b=voto.v.size-a,r=a===b?uno('AB'):a>b?'A':'B',o=r==='A'?voto.a:voto.b; $('es_v').classList.add('g'+r); di(voto.v.size&&a===b||!voto.v.size?'empate':'vota'+r,{urge:0}); dec[o[1]]=t+o[2]; if(['jefe','fosas','cripta'].includes(o[1])){orden=o[1]}else if(o[1]==='todo')dec.basicos=0; if(o[1]==='seguir'&&orden==='jefe')orden=''; if(o[1]==='reta')reta(); voto=null; sigV=t+az(95,130); setTimeout(()=>{if(!voto)$('es_v').classList.remove('si')},4200) }
function reta(){ const L=vivos().filter(e=>!e.D.jefe&&nvE(e)<=H.n+2).sort((a,b)=>hip(a.x-Y.x,a.y-Y.y)-hip(b.x-Y.x,b.y-Y.y)).slice(0,4); for(const e of L)if(hip(e.x-Y.x,e.y-Y.y)<14)e.sac=9 }
// ---------- el chat
const CH=[]; const COL=['#ff9d7a','#ffd45e','#9fdc8a','#7fd4ff','#d6a6ff','#ff9ac8']; let nCh=0,ulC=0;
export function chat(n,m,c){ m=String(m).slice(0,90);n=String(n).slice(0,18); nCh++;ulC=t; const p=document.createElement('p'),b=document.createElement('b'); b.textContent=n; b.style.color=c||COL[[...n].reduce((a,q)=>a+q.charCodeAt(0),0)%6]; p.append(b,' '+m); $('es_c').append(p); while($('es_c').children.length>15)$('es_c').firstChild.remove();
  const s=m.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); if(voto&&/^[ab]$/.test(s)){voto.v.set(n,s.toUpperCase());pintaVoto();return}
  const g=/^(hola|buenas|hey|holi|que tal|saludos)/.test(s)?'hola':/malo|noob|manco|inutil|tonto|pesimo/.test(s)?'noob':/miedo|cobarde|gallina/.test(s)?'miedo':/jaj|xd|lol|😂|🤣/.test(s)?'risa':/\bbot\b|\bia\b|\bai\b|robot|inteligencia|eres real/.test(s)?'ia':/jugar|juego|link|enlace|donde se/.test(s)?'jugar':/animo|vamos|tu puedes|dale|suerte/.test(s)?'animo':''; if(g)di(g,{cada:g==='hola'?18:35,txt:n+':'}) }
function twitch(can){ let w; const abre=()=>{ w=new WebSocket('wss://irc-ws.chat.twitch.tv:443'); w.onopen=()=>{w.send('CAP REQ :twitch.tv/tags');w.send('PASS SCHMOOPIIE');w.send('NICK justinfan'+(1e4+Math.random()*8e4|0));w.send('JOIN #'+can)}; w.onmessage=e=>{for(const l of String(e.data).split('\r\n')){ if(l.startsWith('PING')){w.send('PONG :tmi.twitch.tv');continue} const m=/^(?:@(\S+) )?:(\w+)!\S+ PRIVMSG #\S+ :(.*)$/.exec(l); if(m){const T=Object.fromEntries((m[1]||'').split(';').map(q=>q.split('=')));chat(T['display-name']||m[2],m[3],T.color||'')} if(/ 366 /.test(l))$('es_e').textContent='Chat de Twitch conectado'} }; w.onclose=()=>{$('es_e').textContent='Reconectando el chat…';setTimeout(abre,4000)} }; abre() }
// ---------- despedida del personaje
let ent=0; function funeral(){ if(ent)return; ent=1; mem.tumbas.push({n:nombre,nv:H.n,b:bajas,m:Date.now(),por:($('mq').textContent||'').replace('Te venció: ','')}); mem.vidas=3;mem.muertes=0;mem.bajas=0;mem.jefe=0;mem.nuevo=1;mem.nv=1; const sig=BRA?'val':'bre'; try{localStorage.setItem('cenizas-estrella-quien',sig);localStorage.setItem(K,JSON.stringify(mem));for(const k of Object.keys(localStorage))if(k.endsWith(CZ.suf))localStorage.removeItem(k)}catch(e){} cementerio(true); $('es_si').textContent='Ahora le toca a '+(BRA?'Valentín':'Brenda')+'…'; setTimeout(()=>{const u=new URL(location.href);if(u.searchParams.has('quien')){u.searchParams.delete('quien');location.replace(u)}else location.reload()},13000) }
export function cementerio(v){ $('es_ce').hidden=!v; const otras=(()=>{try{return JSON.parse(localStorage.getItem(BRA?'cenizas-estrella':'cenizas-estrella-br')).tumbas||[]}catch(e){return[]}})(),L=[...mem.tumbas,...otras].sort((a,b)=>b.m-a.m).slice(0,6); $('es_cl').replaceChildren(...L.map((q,i)=>{const d=document.createElement('div');d.className='tu'+(i?'':' nu');d.innerHTML='<b></b><span></span><i></i>';d.children[0].textContent=q.n;d.children[1].textContent='Nivel '+q.nv+' · '+q.b+' bajas';d.children[2].textContent='Lo venció: '+(q.por||'la vida');return d})) }
function stats(){ $('es_n').textContent=nombre;$('es_nv').textContent=H?H.n:1;$('es_b').textContent=bajas;$('es_m').textContent=muertes; [...$('es_h').children].forEach((e,i)=>e.classList.toggle('no',i>=vidas)); const m=H&&(!mem.jefe?['Vencer al Guardián de la cripta',H.n/8]:mem.jefe<2?['Vencer al Señor de las Cenizas',H.n/17]:['Llegar al nivel 25',H.n/25]); if(m){$('es_mt').textContent=m[0];$('es_mb').style.transform=`scaleX(${Math.min(1,m[1])})`} }
// ---------- cada cuadro
export function cuadro(dt){ t+=dt; if((ia-=dt)<=0){ia=.09;try{piensa()}catch(e){console.error('bot',e)}} if(voto){pintaVoto();if(t>voto.fin)cierraVoto()} if(t>texT){texT=1e9;$('es_g').hidden=$('es_t').hidden=true}
  if(H&&!habl&&t-ultH>17&&!CO.estaMuerto())di(t-ulC>90&&t-(ult.solo??-999)>150?'solo':uno(['cuento','cuento','pregunta','pregunta',zona(Y.x)?'cuento':'camina']));
  const g=$('es_g'); if(!g.hidden){const[a,b]=G.aPant(Y.x,Y.y,3.1);g.style.transform=`translate(-50%,-100%) translate(${a|0}px,${b|0}px)`} }
export const retrato=(R,dt)=>pintaRetrato(R,dt,Math.min(1,nivelVoz()*5.5),habl?1:0);
export function mato(e){ bajas++; guarda(); stats(); if(e.D.jefe){mem.jefe=e.k==='senor'?2:mem.jefe||1;orden='';guarda();stats();di(e.k==='senor'?'matasenor':'matajefe',{urge:1})} else if(Math.random()<.55)di('mata',{cada:11}) }
export async function arranca(g){ G=g;CO=G.CO;P=CO.prueba;CU=CO.botin;KM=G.KM;Y=G.yo;H=P.heroes[Y.i]; window.ES={get t(){return t},get plan(){return plan},get voto(){return voto},di,chat,abreVoto,H,cementerio,mem,get orden(){return orden},get vidas(){return vidas}};
  const an=()=>{const[w,h]=ES_M();ponAncho(w/h)}; an(); addEventListener('resize',an,true); dispatchEvent(new Event('resize'));
  CO.traeMonstruos(1);CO.traeMonstruos(2);
  tN=H.n; stats(); ponRetrato({f:YO.f,ga:YO.ga||1.05,ti:YO.ti},$('es_f'),()=>$('es_f').classList.add('si')); const can=(Q.get('canal')||'').toLowerCase().replace(/[^\w]/g,''); if(can)twitch(can);else $('es_e').textContent='Chat de prueba';
  if(Q.has('prueba')){const N=['Luna','Beto','Karla','Ivan','Mike','Sofi','Dany'],M=['hola','jajaja','vamos '+YO.n,'que miedo','eres un bot?','eres malo','como se juega','A','B','cuidado atras','xd'];setInterval(()=>{if(voto){for(const n of N)if(Math.random()<.35)chat(n,uno('AB'))}else if(Math.random()<.5)chat(uno(N),uno(M))},2600)}
  setTimeout(()=>di(num||BRA&&localStorage.getItem('cenizas-estrella')?.includes('"por"')?'primo':'nace',{urge:1}),1500) }
