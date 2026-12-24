// Cuerpos: el monstruo vencido queda en el suelo con lo que llevaba; se abre como una bolsa o se toma todo de golpe.
import {F,pon} from './fx.js'; import {suma,OBJ} from './depot.js'; import {suena} from './son.js'; import {ec} from './eco.js'; import {EQ,PAGA} from './objetos.js'; import {ARMAS,paleta} from './armas.js'; import {Mesh} from 'three';
const $=i=>document.getElementById(i),hip=Math.hypot,ORO=[1,.80,.35],RARO=[.78,.45,1]; let X,avisa,ENEM,ab=null,sig=''; const SACOS=[]; export const LEJOS=2.3;
export const raro=L=>L.some(q=>EQ[q[0]]&&EQ[q[0]].raro);
const nom=o=>o.D?o.D.n:o.n, lis=()=>[...ENEM.filter(e=>!e.vivo&&e.L),...SACOS.filter(q=>q.L)], dist=o=>hip(o.x-X.yo.x,o.y-X.yo.y)-(o.D?o.D.r*.6:0);
export const cerca=()=>lis().filter(o=>dist(o)<LEJOS).sort((a,b)=>dist(a)-dist(b));
// el cuerpo se vuelve huesos: dejan de ser del monstruo (que ya puede renacer) y conservan lo que llevaba
export const FRESCO=50, SECO=150; export function aBolsa(e){ if(e.hue)return; e.hue=1; let q=SACOS.find(q=>!q.on); if(!q){ if(SACOS.length<26){const m=new Mesh(ARMAS.huesos(),X.matPJ(paleta,124/255,.35));m.frustumCulled=false;X.S.add(m);q={m};SACOS.push(q)}else q=SACOS.reduce((a,b)=>(a.L?1e3:0)-a.t<(b.L?1e3:0)-b.t?a:b); } Object.assign(q,{on:1,L:e.L,lc:e.lc,n:'Huesos · '+e.D.n,x:e.x,y:e.y,t:0}); q.m.scale.setScalar(Math.max(.75,Math.min(1.7,e.D.alto*.55))); q.m.rotation.z=(e.x*7.3+e.y*3.1)%6.28; if(ab===e)ab=q; e.L=null; }
const texto=R=>R.map(([k,n])=>k==='oro'?n+' de oro':(n>1?n+'× ':'')+OBJ[k].n).join(', ');
function toma(o,i){ const it=o.L[i]; if(!it||!suma(it[0],it[1]))return null; if(o.lc)ec('lt',{c:o.lc,i}); o.L.splice(i,1); if(!o.L.length){o.L=null;} return it; }
export function todo(L=cerca()){ if(!L.length)return false; const R=[]; let no=0; for(const o of L){ for(let i=0;o.L&&i<o.L.length;){const it=toma(o,i);if(it){const y=R.find(q=>q[0]===it[0]);y?y[1]+=it[1]:R.push([...it])}else{no=1;i++}} }
  if(R.length){suena('loot');avisa((no?'Mochila llena. Tomaste: ':'Tomaste: ')+texto(R),3.2);for(let k=0;k<8;k++)pon({tipo:F.DESTELLO,c:ORO,x:X.yo.x+(Math.random()-.5)*.7,y:X.yo.y+(Math.random()-.5)*.4,z:.4+Math.random()*.6,vx:0,vy:0,vz:1.6,w:.2,d:.5})}else if(no)avisa('Tu mochila está llena.'); X.hud(); pinta(); return true; }
export const abierto=()=>ab; export function cierra(){ if(!ab)return; ab=null;sig='';$('bot').hidden=true; }
export function abre(o){ ab=o;sig='';pinta(); }
function pinta(){ if(ab&&!ab.L)return cierra(); if(!ab)return; const s=JSON.stringify(ab.L)+nom(ab); if(s===sig)return; sig=s; $('bot').hidden=false; $('bott').textContent=nom(ab); $('bot').classList.add('lis'); const g=$('botg'); g.innerHTML=''; ab.L.forEach((it,i)=>{const b=document.createElement('button'),k=it[0],t=OBJ[k].n,e=EQ[k];b.className='lo'+(e&&e.raro?' raro':'');b.innerHTML=`<i class="hu">${OBJ[k].i}</i><span>${t}${it[1]>1?' ×'+it[1].toLocaleString('es'):''}<small>${e?'nivel '+e.nv:k==='oro'?'':PAGA[k]?'vale '+PAGA[k]:''}</small></span>`;b.dataset.k=k;b.dataset.m=0;b.dataset.n=it[1];b.setAttribute('aria-label','Tomar '+t+(it[1]>1?', '+it[1]:''));b.onclick=()=>{const o=ab;if(!o)return;const r=toma(o,i);r?suena('loot')||avisa('Tomaste: '+texto([r]),2):avisa('Tu mochila está llena.');X.hud();pinta()};g.append(b)}); }
// boton o tecla: abre el cuerpo mas cercano; con uno ya abierto se lo lleva todo y sigue con el que venga
export function abreCerca(){ const L=cerca(); if(!L.length)return false; if(ab&&ab.L&&dist(ab)<LEJOS+.9){const o=ab;todo([o]);const n=cerca().find(q=>q!==o);if(n)abre(n);return true} abre(L[0]); return true }
// cuerpo bajo el dedo o el cursor
export function bajo(sx,sy){ let m=null,md=1; for(const o of lis()){const[a,b]=X.pant(o.x,o.y,.25),r=o.D?Math.max(.62,o.D.alto*.36):.55,d=hip((sx-a)/r,(sy-b)/(r*.8));if(d<md){md=d;m=o}} return m; }
export function paso(dt,seg){ const p=X.yo; for(const q of SACOS){ if(!q.on){q.m.visible=false;continue} if((q.t+=dt)>SECO){q.on=0;q.L=null;q.m.visible=false;continue} q.m.visible=hip(q.x-p.x,q.y-p.y)<17; q.m.position.set(q.x,q.y,.05-Math.max(0,q.t-SECO+3)*.12); }
  if(seg%24===0)for(const o of lis()){ if(hip(o.x-p.x,o.y-p.y)>14)continue; const r=raro(o.L),c=r?RARO:ORO; pon({tipo:F.DESTELLO,c,x:o.x+(Math.random()-.5)*.8,y:o.y+(Math.random()-.5)*.4,z:.35+Math.random()*.3,vx:0,vy:0,vz:.5,w:.12,w1:r?.55:.36,d:.6}); if(r)pon({tipo:F.COLUMNA,c:RARO,x:o.x,y:o.y,z:2.1,w:.8,h:3.4,d:1}) }
  if(ab){ if(!ab.L||dist(ab)>LEJOS+.9)cierra() } }
export function arranca(x,en,av){ X=x;ENEM=en;avisa=av; $('botx').onclick=cierra; $('bota').onclick=()=>{if(ab)todo([ab])}; }
