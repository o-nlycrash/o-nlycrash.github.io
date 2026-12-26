// Que figura 3D acompaña a cada hechizo y en que momento. v: que tan rapido va el gesto (los hechizos cortos se lanzan al doble).
import {brota,cae,embiste,barre,aparece,figura,pide,hayFig} from './figuras.js'; import {F,pon} from './fx.js'; import {colorDe} from './remate.js';
const PI=Math.PI,R=Math.random,cos=Math.cos,sin=Math.sin,hip=Math.hypot, AC={c:[.72,.84,1],d:[1,1,1],s:[.40,.36,.34]},SA={c:[1,.16,.10],d:[1,.72,.45],s:[.5,.1,.06]},OR={c:[1,.76,.28],d:[1,.97,.80],s:[.7,.5,.2]},BO={c:[.42,1,.50],d:[.90,1,.75],s:[.25,.4,.15]},ET={c:[.55,.88,1],d:[.94,1,1],s:[.4,.6,.8]};
const ang=(p,e)=>e?Math.atan2(e.y-p.y,e.x-p.x):p.a, llega=(p,e,t,v)=>t+Math.max(0,hip(e.x-p.x,e.y-p.y)-.5)/v;
const ronda=(x,y,r,n,f,g=0)=>{for(let i=0;i<n;i++){const a=i/n*2*PI+g;f(x+cos(a)*r,y+sin(a)*r*.86,a,i)}}, abanico=(p,a,H,F_,C,f)=>{let n=0;for(let j=0;j<F_;j++){const u=1.0+(H.alc-1.0)*(j+.4)/F_,m=Math.max(1,Math.round(C*(j+1)/F_));for(let i=0;i<m;i++){const w=a+(m>1?(i/(m-1)-.5)*2:0)*H.ang*.75;f(p.x+cos(w)*u,p.y+sin(w)*u,j,n++,w)}}};
export const FIGH={
 // caballero
 tajoc(o){barre('espada',o.p,o.a,1.15,AC,{e:.12*o.v,t:.17,al:.9})},
 golpe(o){barre('espada',o.p,o.a,1.35,SA,{e:.10*o.v,t:.16,de:1.3,hasta:.6})},
 embate(o){embiste('escudo',{x:o.p.x+cos(o.a)*.4,y:o.p.y+sin(o.a)*.4},o.e,1.15,AC,{e:.10*o.v,t0:.15,z:.95,mas:.35,cola:.30})},
 sismico(o){embiste('escudo',{x:o.p.x+cos(o.a)*.4,y:o.p.y+sin(o.a)*.4},o.e,1.45,OR,{e:.10*o.v,t0:.15,z:1.05,mas:.35,cola:.30});ronda(o.e.x,o.e.y,.95,5,(x,y,a,i)=>brota('pico',x,y,.62,o.q,{on:1,e:.24*o.v+.05+i*.02,t:.8}))},
 herida(o){barre('espada',o.p,o.a,1.3,SA,{e:.08*o.v,t:.15});barre('espada',o.p,o.a,1.3,SA,{e:.08*o.v+.14,t:.15,de:-1.4,hasta:-1.4})},
 rompe(o){ronda(o.p.x,o.p.y,1.35,6,(x,y,a,i)=>brota('pico',x,y,.85,o.q,{on:1,e:.42*o.v,t:1}));ronda(o.p.x,o.p.y,2.7,8,(x,y,a,i)=>brota('pico',x,y,1.1,o.q,{on:1,e:.50*o.v+R()*.06,t:1}),.4)},
 frenesi(o){for(let k=0;k<3;k++)barre('espada',o.p,o.a+k*2.094,1.35,AC,{e:.08*o.v,t:.42,de:0,hasta:6.6,r:.5})},
 barrido(o){barre('espada',o.p,o.a,2.0,AC,{e:.10*o.v,t:.20,de:1.7,hasta:1.7,r:.3})},
 furor(o){for(let k=0;k<4;k++)barre('espada',o.p,o.a+k*PI/2,1.55,k%2?SA:AC,{e:.05,t:.85,de:0,hasta:12.6,r:.45})},
 aniquila(o){cae('espada',o.e.x,o.e.y,2.5,SA,.42*o.v,{z:3.2,alto:9,t:.95,gi:PI/2})},
 verdugo(o){aparece('espada',o.p,2.6,1.5,SA,{t:.4,gira:16})},
 desafio(o){aparece('calavera',o.p,2.9,.95,SA,{t:.8,sube:.4})},
 // paladin
 etereo(o){lanzon(o,1)}, lanzaf(o){lanzon(o,2)},
 santo(o){cae('lanza',o.e.x,o.e.y,1.15,OR,llega(o.p,o.e,.19*o.v,15),{t:.6,z:1.0})},
 calderam(o){ronda(o.p.x,o.p.y,2.5,8,(x,y,a,i)=>cae('lanza',x,y,1.35,OR,.28*o.v+i*.03,{on:1,t:.85,z:1.25}))},
 atraviesa(o){for(const[i,e]of(o.l||[]).entries())cae('lanza',e.x,e.y,1.1,OR,.30*o.v+.25+i*.06,{t:.6,z:1.0})},
 fulgor(o){cae('lanza',o.e.x,o.e.y,1.9,OR,llega(o.p,o.e,.19*o.v,15),{t:.8,z:1.7,alto:9})},
 granadad(o){const T=.5,p=o.p,e=o.e,t0=.2*o.v;figura('orbe',{x:p.x,y:p.y,z:1.5,s:.62,c:OR.c,d:OR.d,e:t0,t:T,mov(f,u){f.x=p.x+(e.x-p.x)*u;f.y=p.y+(e.y-p.y)*u;f.z=1.5+(.4-1.5)*u+Math.sin(u*PI)*1.6;f.a=f.T*9;f.gi=f.T*7}});aparece('orbe',e,1.2,2.2,OR,{e:t0+T,t:.5,crece:.8,gira:5});ronda(e.x,e.y,o.H.rad*.62,6,(x,y,a,i)=>cae('lanza',x,y,1.2,OR,t0+T+.10+i*.03,{on:1,t:.8,z:1.1}))},
 // mago
 inflama(o){ronda(o.e.x,o.e.y,.55,3,(x,y,a,i)=>brota('pico',x,y,.55,o.q,{on:1,e:llega(o.p,o.e,.32*o.v,10)+i*.03,t:.7}))},
 llamaf(o){ronda(o.e.x,o.e.y,.7,4,(x,y,a,i)=>brota('pico',x,y,.8,o.q,{on:1,e:llega(o.p,o.e,.32*o.v,10)+i*.03,t:.85}))},
 llamau(o){dragon(o,1.9,.42);ronda(o.e.x,o.e.y,.9,6,(x,y,a,i)=>brota('pico',x,y,1.0,o.q,{on:1,e:llega(o.p,o.e,.32*o.v,10)+i*.025,t:.95}))},
 olaf(o){const p=o.p,b={x:p.x+cos(o.a)*o.H.alc,y:p.y+sin(o.a)*o.H.alc};embiste('dragon',p,b,1.7,o.q,{e:.26*o.v,t0:.42,mas:0,z:.35,h:F.FUEGO,al:1})},
 nucleo(o){ronda(o.p.x,o.p.y,1.7,6,(x,y,a,i)=>brota('pico',x,y,.95,o.q,{on:1,e:.26*o.v,t:.95}));ronda(o.p.x,o.p.y,3.5,9,(x,y,a,i)=>brota('pico',x,y,1.35,o.q,{on:1,e:.26*o.v+.13,t:1}),.3)},
 saetam(o){cae('rayo',o.e.x,o.e.y,1.3,o.q,llega(o.p,o.e,.32*o.v,15),{t:.45,z:1.2})},
 saetau(o){ronda(o.e.x,o.e.y,.6,3,(x,y,a,i)=>cae('rayo',x,y,i?1.4:1.9,o.q,llega(o.p,o.e,.32*o.v,15)+i*.05,{on:1,t:.5,z:i?1.3:1.8,alto:9}))},
 furiac(o){ronda(o.p.x,o.p.y,2.2,5,(x,y,a,i)=>cae('rayo',x,y,1.5,o.q,.36+i*.09,{on:1,t:.5,z:1.4,alto:9}));ronda(o.p.x,o.p.y,4,6,(x,y,a,i)=>cae('rayo',x,y,1.7,o.q,.55+i*.08,{on:1,t:.5,z:1.5,alto:9}),.5)},
 hazm(o){const p=o.p,b={x:p.x+cos(o.a)*o.H.alc,y:p.y+sin(o.a)*o.H.alc};embiste('calavera',p,b,1.9,o.q,{e:.24*o.v,t0:.45,mas:0,z:1.05,da:-.95,p:-.5,h:F.SOMBRA,cola:.35})},
 sombra(o){}, maldice(o){aparece('calavera',o.e,1.7,1.5,o.q,{e:llega(o.p,o.e,.32*o.v,8),t:.95,sube:.7})},
 eco(o){const e=o.e;figura('calavera',{x:e.x,y:e.y,z:-1.5,s:2.7,c:o.q.c,d:o.q.d,a:-PI/2,e:.55,t:1.35,suelo:1,mov(f){const u=Math.min(1,f.T/.55),w=u*u*(3-2*u);f.z=-1.6+w*3.0;f.p=f.T>.68?.35*Math.min(1,(f.T-.68)/.09):-.35*w;f.bri=f.T>.74&&f.T<.95?.35:0;f.dis=Math.max(0,Math.min(1,(f.T-.95)/.4))}})},
 // druida
 roca(o){puno(o,1.0)}, rocaf(o){puno(o,1.45)}, rocau(o){puno(o,1.9);ronda(o.e.x,o.e.y,1.15,2,(x,y,a,i)=>brota('puno',x,y,1.15,o.q,{on:1,e:llega(o.p,o.e,.32*o.v,11)+.10+i*.07,t:1,a:-.85,z:1.05}),o.a+PI/2)},
 oso(o){embiste('oso',{x:o.p.x+cos(o.a)*.2,y:o.p.y+sin(o.a)*.2},o.e,1.65,BO,{e:.10*o.v,t0:.34*o.v+.04,mas:.2,cola:.45,salta:.55,h:F.HOJA,al:1})},
 olat(o){abanico(o.p,o.a,o.H,3,4,(x,y,j,i)=>brota(i%2?'raiz':'pico',x,y,.80+j*.16,o.q,{on:1,e:.30*o.v+j*.07,t:.95}))},
 ponzona(o){brota('raiz',o.e.x,o.e.y,1.25,o.q,{e:llega(o.p,o.e,.32*o.v,11),t:1.1,z:0})},
 zarzas(o){for(const[i,e]of(o.l||[]).entries())brota('raiz',e.x,e.y,1.05,o.q,{e:.30*o.v+.16+i*.17,t:.9})},
 ira(o){ronda(o.p.x,o.p.y,1.7,6,(x,y,a,i)=>brota('raiz',x,y,1.15,o.q,{on:1,e:.45+i*.02,t:1.2}));ronda(o.p.x,o.p.y,3.5,8,(x,y,a,i)=>brota('raiz',x,y,1.6,o.q,{on:1,e:.65+i*.02,t:1.2}),.3)},
 estallar(o){ronda(o.p.x,o.p.y,1.4,5,(x,y,a,i)=>brota('raiz',x,y,1.3,o.q,{on:1,e:.42,t:1.1}));ronda(o.p.x,o.p.y,2.9,8,(x,y,a,i)=>brota('raiz',x,y,1.7,o.q,{on:1,e:.56,t:1.2}),.3)},
 hielof(o){brota('cristal',o.e.x,o.e.y,1.1,o.q,{e:llega(o.p,o.e,.32*o.v,12),t:1,pi:HI})},
 hielou(o){const t=llega(o.p,o.e,.32*o.v,12);brota('cristal',o.e.x,o.e.y,1.65,o.q,{e:t,t:1.1,pi:HI});ronda(o.e.x,o.e.y,.95,4,(x,y,a,i)=>brota('cristal',x,y,.8,o.q,{on:1,e:t+.07+i*.03,t:.95,pi:HI}),.5)},
 olah(o){abanico(o.p,o.a,o.H,3,4,(x,y,j,i)=>brota('cristal',x,y,.65+j*.17,o.q,{on:1,e:.32*o.v+j*.07,t:.9,pi:HI}))},
 eterno(o){ronda(o.p.x,o.p.y,1.9,6,(x,y,a,i)=>brota('cristal',x,y,1.1,o.q,{on:1,e:.42+i*.015,t:1.3,pi:HI}));ronda(o.p.x,o.p.y,3.9,9,(x,y,a,i)=>brota('cristal',x,y,1.6,o.q,{on:1,e:.72+i*.03,t:1.3,pi:HI}),.3)},
 carambano(o){for(const[i,e]of(o.l||[]).entries())brota('cristal',e.x,e.y,.95,o.q,{e:.30*o.v+.16+i*.17,t:.9,pi:HI})},
 estallah(o){ronda(o.p.x,o.p.y,1.5,5,(x,y,a,i)=>brota('cristal',x,y,1.15,o.q,{on:1,e:.38,t:1.1,pi:HI}));ronda(o.p.x,o.p.y,3.0,8,(x,y,a,i)=>brota('cristal',x,y,1.5,o.q,{on:1,e:.50,t:1.15,pi:HI}),.3)},
 // monje
 doblep(o){puno(o,.75)}, triplep(o){puno(o,.95)},
 eco2(o){puno(o,1.05)},
 ascenso(o){brota('puno',o.e.x,o.e.y,2.3,o.q,{e:.32*o.v,t:1.1,a:-.85,sube:.12,z:2.0,h:3})},
 talonm(o){ronda(o.e.x,o.e.y,1.15,6,(x,y,a,i)=>brota('pico',x,y,.85,o.q,{on:1,e:.36*o.v+i*.015,t:1}))},
 lluviap2(o){abanico(o.p,o.a,o.H,3,5,(x,y,j,i)=>brota('puno',x,y,.55,o.q,{e:.14+j*.12+i*.01,t:.5,a:o.a,sube:.06,z:.9,h:.7}))},
 milp(o){ronda(o.e.x,o.e.y,o.H.rad*.55,6,(x,y,a,i)=>cae('puno',x,y,.8,o.q,.16+i*.07,{on:1,t:.4,z:.7}))},
 estallem(o){for(const[i,e]of(o.l||[]).entries())brota('puno',e.x,e.y,1.0,o.q,{e:.14+i*.10,t:.7,a:-.85,sube:.08,z:1,h:1.3})},
 // runas
 r_espina(o){brota('pico',o.e.x,o.e.y,1.25,o.q,{on:1,e:llega(o.p,o.e,.14*o.v,14),t:.95});ronda(o.e.x,o.e.y,.6,3,(x,y,a,i)=>brota('pico',x,y,.7,o.q,{on:1,e:llega(o.p,o.e,.14*o.v,14)+.06+i*.02,t:.8}))},
 r_caram(o){cae('cristal',o.e.x,o.e.y,1.05,o.q,llega(o.p,o.e,.14*o.v,14),{t:.7,z:1,pi:HI})},
 r_santa(o){cae('lanza',o.e.x,o.e.y,1.2,OR,llega(o.p,o.e,.14*o.v,14),{t:.7,z:1.1})},
 r_piedra(o){ronda(o.e.x,o.e.y,o.H.rad*.55,6,(x,y,a,i)=>cae('roca',x,y,.8,o.q,.14*o.v+.25+i*.05,{on:1,t:.8,z:.4}))},
 r_trueno(o){ronda(o.e.x,o.e.y,o.H.rad*.5,4,(x,y,a,i)=>cae('rayo',x,y,1.3,o.q,.14*o.v+.3+i*.06,{on:1,t:.45,z:1.2}))},
 r_alma(o){aparece('calavera',o.e,1.7,1.1,o.q,{e:llega(o.p,o.e,.14*o.v,12),t:.8,sube:.5})},
 r_hielo(o){ronda(o.e.x,o.e.y,o.H.rad*.55,5,(x,y,a,i)=>brota('cristal',x,y,.95,o.q,{on:1,e:.14*o.v+.35+i*.02,t:.9,pi:HI}))},
 r_fuego(o){ronda(o.e.x,o.e.y,o.H.rad*.55,5,(x,y,a,i)=>brota('pico',x,y,.85,o.q,{on:1,e:.14*o.v+.35+i*.02,t:.85}))},
 r_fin(o){aparece('calavera',o.e,1.6,1.3,o.q,{e:llega(o.p,o.e,.14*o.v,12),t:.8,sube:.7})},
 // invocador
 legion(o){aparece('calavera',o.e,2.6,2.6,{c:[.55,1,.92],d:[1,1,1]},{e:.35,t:1.6,al:.9})}, prision(o){}
};
const HI=[[.72,.92,1],[.45,.78,1]];
function lanzon(o,g){if(g>1){aparece('lanza',{x:o.p.x+cos(o.a)*.3,y:o.p.y+sin(o.a)*.3},1.5,1.5,ET,{a:o.a,t:.22});cae('lanza',o.e.x,o.e.y,1.5,ET,llega(o.p,o.e,.2*o.v,14)+.04,{t:.6,z:1.35})}}
function puno(o,s){brota('puno',o.e.x,o.e.y,s,o.q,{e:llega(o.p,o.e,.32*o.v,11)-.05,t:1.05,a:-.85,sube:.11,z:s*.95,h:s*1.35})}
function dragon(o,s,t){embiste('dragon',o.p,o.e,s,o.q,{e:.22*o.v,t0:Math.max(.25,llega(o.p,o.e,0,10)),mas:1.2,z:.6,h:F.FUEGO,al:1,cola:.35})}
// los apoyos: el emblema aparece sobre quien lo recibe
const EMB={reto:['calavera',SA],guardia:['escudo',AC],muralla:['escudo',OR],piedra:['escudo',OR],prot:['escudo',AC],egida:['escudo',OR],fe:['escudo',OR],bendito:['lanza',OR],fuerza:['espada',SA],filo:['espada',AC],orden:['espada',OR],ojo:['lanza',OR],sint:['orbe',0],comun:['oso',BO],mfuego:['orbe',0],mrayo:['rayo',0],mmuerte:['calavera',0],rio:['orbe',0],tigre:['puno',0],loto:['raiz',0],serena:['orbe',0],llena:['orbe',0]};
export function figuras(p,e,l,H,v){ if(!hayFig())return; const q0=colorDe(H),q=H.ti?{c:H.ti,d:H.ti.map(v=>Math.min(1,v*.45+.6)),s:H.ti.map(v=>v*.5)}:q0; if(H.t==='bufo'){const E=EMB[H.b];if(E)aparece(E[0],p,2.75,E[0]==='oso'?.9:.85,E[1]||q,{e:.22,t:.95,sube:.35,al:.95,p:E[0]==='espada'||E[0]==='lanza'?-PI/2:0});return} const f=FIGH[H.id]; if(f)f({p,e,l,H,q,v,a:ang(p,e)}) }
// los cuerpos del oso y del dragon bajan antes de que hagan falta
export const conFig=H=>hayFig()&&!!FIGH[H.id];
export const prepara=s=>{for(const k of s)if(k==='oso'||k==='comun')pide('oso');else if(k==='olaf'||k==='llamau')pide('dragon')};
