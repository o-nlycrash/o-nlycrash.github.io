// Cacerias (elige un monstruo, vence la cantidad pedida y cobra; se repiten siempre) y premio diario con racha de 7 dias.
import {OBJ,tieneAlma,cuenta,suma,quita,cabe,cobra,mochila,LLENA} from './depot.js'; import {heroes,guarda,etapaExp} from './reglas.js'; import {EQ} from './objetos.js'; import {PREM,TROC,cambioDe} from './caz-datos.js'; import {ahora} from './onl.js'; import {ec,pide,listo,SINR} from './eco.js';
const N=n=>Math.floor(n).toLocaleString('es'), h=()=>heroes[C.yo.i]; let C,T,donde;
// los de las zonas dibujadas a mano no estan en ninguna region: se dice donde a mano
const FIJO={rata:['Cripta, bajo el cementerio',82,-19.5],lobo:['Bosque de las Sombras',192,-20],bandido:['Bosque de las Sombras',200.7,-12],ballestero:['Bosque de las Sombras',221.7,-2],arana:['Bosque de las Sombras, claro del este',221.7,3],esqueleto:['Cripta, bajo el cementerio',81,-8],quemado:['Fosas de Ceniza, bajo la cripta',142,-6],caido:['Fosas de Ceniza, bajo la cripta',146,-19],ahogado:['Alcantarillas de Puerto Bruma',383,-11]};
const lugar=k=>{const f=FIJO[k];return f?{n:f[0],x:f[1],y:f[2]}:donde(k)}, POOL=()=>Object.keys(T).filter(k=>T[k].nivel&&T[k].glb&&!T[k].jefe&&!T[k].oculto&&(T[k].piso===9||FIJO[k]));
const cuantos=L=>L<12?15:L<40?25:L<120?35:50, hazO=k=>{const D=T[k],n=cuantos(D.nivel),o=(D.botin||[]).find(q=>q[0]==='oro');return{k,n,exp:Math.round(D.exp*n*.35/10)*10,oro:Math.round((o?(o[2]+o[3])/2*o[1]:10)*n*.6/5)*5,m:D.nivel<12?2:3}};
function sortea(no=[]){ const L=h().n,Q=POOL().filter(k=>!no.includes(k)&&lugar(k)).map(k=>[k,Math.abs(T[k].nivel-L*.88)+Math.random()*Math.max(3,L*.12)+(T[k].nivel>L*1.12+2?40:0)]).sort((a,b)=>a[1]-b[1]); return Q.slice(0,3).map(q=>q[0]); }
const E=()=>{const H=h();if(!H.caz||typeof H.caz!=='object')H.caz={o:[],a:null,h:0};const c=H.caz;c.o=(Array.isArray(c.o)?c.o:[]).filter(k=>T[k]&&T[k].nivel);if(c.a&&!(T[c.a[0]]&&c.a[1]>=0))c.a=null;if(!c.a&&c.o.length<3){c.o=sortea([c.u]);guarda()}return c};
const cambio=()=>cambioDe(h().n);
export const mataCaz=k=>{const c=h().caz;if(!c||!c.a||c.a[0]!==k)return;const o=hazO(k);if(c.a[1]<o.n){c.a[1]++;if(c.a[1]>=o.n)C.aviso('Cacería lista: cobra en Misiones, pestaña Cacerías.',3.2);guarda()}};
export const enCaza=()=>{const c=h().caz;return c&&c.a&&T&&T[c.a[0]]?{n:T[c.a[0]].n,v:c.a[1],t:hazO(c.a[0]).n,k:c.a[0]}:null};
export const cazaPunto=()=>{const e=enCaza();if(!e||e.v>=e.t)return null;return lugar(e.k)};
// ---------- premio diario
const DIA=()=>Math.floor((ahora()-new Date().getTimezoneOffset()*6e4)/864e5);
const racha=()=>{const d=h().dia||[0,0],x=DIA();return d[0]===x?{ya:1,i:(d[1]-1)%7,r:d[1]}:{ya:0,i:d[0]===x-1?d[1]%7:0,r:d[0]===x-1?d[1]:0}};
export const hayPremio=()=>!!T&&!racha().ya, cazaLista=()=>{const e=enCaza();return!!e&&e.v>=e.t};
const espacio=L=>L.filter(([k])=>k!=='marca'&&!(OBJ[k].m&&mochila().some(o=>o[0]===k))).length<=LLENA-mochila().length;
const da=([k,n])=>{if(k==='marca')h().mar=(h().mar||0)+n;else if(k==='oro')cobra(n);else if(EQ[k])for(let i=0;i<n;i++)suma(k,1);else suma(k,n)};
const nom=([k,n])=>k==='marca'?`${n} marcas`:k==='oro'?N(n)+' de oro':(n>1?n+'× ':'')+OBJ[k].n;
const MARCA='<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#0b0d12" stroke-width="2.4" stroke-linejoin="round"><circle cx="20" cy="20" r="15" fill="#c98a3a"/><circle cx="20" cy="20" r="10.500" fill="#7a4a1c"/><path d="M12 11q5 8 3 17M20 10q3 9 0 20M28 11q0 9-3 17" fill="none" stroke="#ffe2a0" stroke-width="2.600"/></g></svg>', ico=k=>k==='marca'?MARCA:OBJ[k].i;
let msg=''; const mal=t=>{msg=t};
export function hojaCaz(){ const c=E(),H=h(); let s=msg?`<p class="cm" role="status">${msg}</p>`:''; msg='';
  if(c.a){const o=hazO(c.a[0]),D=T[o.k],l=lugar(o.k),ya=c.a[1]>=o.n;s+=`<h3>Tu cacería<span>${c.h||0} hechas</span></h3><article class="cz ${ya?'co':'cu'}"><img src="mon_${o.k}.webp${C.V}" alt=""><div><b>${D.n}</b><small>Nivel ${D.nivel} · ${l?l.n:''}</small><i class="dl"><u style="transform:scaleX(${c.a[1]/o.n})"></u></i><p>${c.a[1]} de ${o.n} · ${pre(o)}</p><div class="db">${ya?'<button data-c="cobra">Cobrar</button>':'<button data-c="ver">Ver en el mapa</button><button data-c="deja">Dejarla</button>'}</div></div></article>`}
  else s+=`<h3>Elige una cacería<span>${c.h||0} hechas</span></h3>`+c.o.map((k,i)=>{const o=hazO(k),D=T[k],l=lugar(k);return`<article class="cz"><img src="mon_${k}.webp${C.V}" alt=""><div><b>${o.n} × ${D.n}</b><small>Nivel ${D.nivel} · ${l?l.n:''}</small><p>${pre(o)}</p><div class="db"><button data-c="toma" data-i="${i}">Empezar</button></div></div></article>`}).join('')+`<div class="db"><button data-c="otras">Ver otras tres (${N(cambio())} de oro)</button></div>`;
  s+=`<h3>Canjear marcas<span>Tienes ${H.mar||0}</span></h3>`+TROC.map(([k,p],i)=>`<article class="cz ch"><i>${OBJ[k].i}</i><div><b>${OBJ[k].n}</b><small>${C.texto(k)}${H.n<EQ[k].nv?` · <u>nivel ${EQ[k].nv}</u>`:''}</small></div><button data-c="troca" data-i="${i}" ${(H.mar||0)<p?'disabled':''}>${p} marcas</button></article>`).join('')+'<p class="he">Las marcas se ganan en cada cacería y en el premio diario.</p>'; return s; }
const pre=o=>`<b>${N(o.exp*etapaExp(h().n))}</b> de experiencia · <b>${N(o.oro)}</b> de oro · <b>${o.m}</b> marcas`;
export function hojaDia(){ const r=racha(),P=PREM(h().n); let s=msg?`<p class="cm" role="status">${msg}</p>`:''; msg=''; return s+`<h3>Premio del día<span>${r.r?`Racha: ${r.r} ${r.r>1?'días':'día'}`:'Empieza tu racha'}</span></h3><div class="db"><button data-c="dia" ${r.ya?'disabled':''}>${r.ya?'Vuelve mañana':'Recoger el premio de hoy'}</button></div><div class="pd">${P.map((L,i)=>{const e=i<r.i||i===r.i&&r.ya?'ya':i===r.i?'hoy':'';return`<div class="${e}"><small>Día ${i+1}</small><span>${L.map(q=>`<i>${ico(q[0])}</i>`).join('')}</span><b>${L.map(nom).join('<br>')}</b></div>`}).join('')}</div><p class="he">Entra cada día y el premio crece. Si faltas un día, la racha empieza de nuevo.</p>`; }
let esp=0; export function tocaCaz(b,rep=()=>0){ const c=E(),H=h(),d=b.dataset; if(d.c!=='ver'&&!listo()){mal(SINR);return}
  if(d.c==='toma'){const k=c.o[+d.i];if(!k)return;c.a=[k,0];ec('zt',{k});C.aviso('Cacería: '+hazO(k).n+' × '+T[k].n,2.6)}
  else if(d.c==='deja'){c.u=c.a[0];c.a=null;c.o=[];ec('zd')}
  else if(d.c==='ver'){const l=lugar(c.a[0]);if(l)C.verMapa(l.x,l.y);return 1}
  else if(d.c==='otras'){const p=cambio();if(!C.paga(p))mal('No te alcanza el oro.');else{ec('zo');c.o=sortea(c.o)}}
  else if(d.c==='cobra'){const o=hazO(c.a[0]);if(c.a[1]<o.n)return;ec('zc');c.u=o.k;c.a=null;c.o=[];c.h=(c.h||0)+1;H.mar=(H.mar||0)+o.m;cobra(o.oro);C.aviso('¡Cacería cumplida! +'+o.m+' marcas',3);C.exp(Math.round(o.exp*etapaExp(H.n)))}
  else if(d.c==='troca'){const[k,p]=TROC[+d.i];if((H.mar||0)<p)return;if(k==='am_alma'&&tieneAlma(H))mal('Ya tienes un amuleto del alma. Solo puedes tener uno a la vez.');else if(!cabe(k))mal('Tu mochila está llena.');else{ec('zm',{i:+d.i});H.mar-=p;suma(k,1);mal('Recibiste: '+OBJ[k].n+'. Está en tu mochila.')}}
  else if(d.c==='dia'){const r=racha();if(r.ya||performance.now()-esp<6000)return;const L=PREM(H.n)[r.i];if(!espacio(L))mal('Tu mochila está llena. Haz espacio y vuelve.');else{ /* con cuenta se espera la respuesta del servidor: solo se dice que llego cuando de verdad llego */ const si=()=>{mal('Recibiste: '+L.map(nom).join(', ')+'.');C.brilla()}; if(pide('di',{z:new Date().getTimezoneOffset()},(q,m)=>{esp=0;m?mal(m):si();rep()}))esp=performance.now();else{H.dia=[DIA(),r.r+1];L.forEach(da);si()}}}
  guarda(); C.hud(); }
export function arrancaCaz(c){ C=c;T=c.TIPOS;donde=c.donde }
export const pruebaC={hojaCaz,hojaDia,tocaCaz,PREM,hazO,sortea,racha,lugar,POOL,DIA};
