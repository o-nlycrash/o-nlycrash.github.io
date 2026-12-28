// pelea de verdad dentro del juego: cada vocacion con el equipo normal de su nivel contra monstruos de su nivel. node nivreal.mjs voc,.. nivel,.. [seg]
import {sirve,nav} from './nube.mjs'; import {RAP} from './escalones.js'; import {viste,R} from './usosim.mjs'; const PU=8960+Math.floor(Math.random()*900); sirve(PU); const b=await nav(),SEG=+process.argv[4]||60,OPC=process.argv[5]?.split(',')||null;
const vida=L=>21*Math.pow(L,1.12),max=L=>4.9*Math.pow(L,.91);
for(const voc of process.argv[2].split(',').map(Number)){const c=await b.newContext({viewport:{width:500,height:400}}),p=await c.newPage();p.on('pageerror',e=>console.log('PE',e.message));p.setDefaultTimeout(300000);
await p.goto(`http://localhost:${PU}/cenizas/poderes.html?dbg&voc=${voc}`);await p.waitForFunction(()=>window.G,null,{timeout:120000});
await p.evaluate(async()=>{await G.ya();setInterval(()=>{while(G.COLA_.length)G.COLA_.shift()()},20);await G.CO.traeMonstruos(3);for(let i=0;i<60&&!G.CO.ENEM.every(e=>e.g);i++)await new Promise(r=>setTimeout(r,500));G.t=1000;globalThis.CZE=1});
for(const n of process.argv[3].split(',').map(Number)){ if(voc<6)viste(voc,n); const H=JSON.parse(JSON.stringify(R.heroes[Math.min(voc,5)]));const o=[];
for(const cu of[1,3]){const r=await p.evaluate(([H,n,cu,seg,vm,mx,opc,rap])=>{const C=G.CO,P=C.prueba,Y=G.yo,h=P.heroes[Y.i];const sabe=h.sab;for(const k in H)if(!['sab','barra','bar','gui','pos'].includes(k))h[k]=H[k];h.sab=sabe;P.rehace&&P.rehace(Y.i);P.limpia();P.PEND.length=0;Y.buf={};
 /* en cada espacio, el mejor hechizo que ya se puede tener a ese nivel (o el de la lista) */const HE=P.HECH[Y.i],bar=[];for(let e=1;e<=5;e++){const q=HE.filter(H=>H.esc>1&&(H.esc===2?(rap.includes(H.id)?1:2):H.esc)===e&&H.niv<=n&&H.f&&!H.ap).sort((a,b)=>b.niv-a.niv);const w=opc&&q.find(H=>opc.includes(H.id))||q[0];if(w)bar.push(w)}
 const VM=P.vmax(h,Y.i),MM=P.mmax(h,Y.i);h.v=VM;h.m=MM;const lejos=Y.i===0||Y.i===5||Y.i===6?0:1,X0=221.9,Y0=-21;Y.x=X0;Y.y=Y0;
 const E=C.ENEM.filter(e=>!e.D.jefe&&!e.D.fijo&&!e.D.tiro),L=E.slice(0,cu);for(const e of C.ENEM)if(!L.includes(e)){e.vivo=false;e.ti=0;e.x=e.x0=900;if(e.g)e.g.visible=false}
 const nace=(e,i)=>{e.D={...e.D,vida:Math.round(vm),max:Math.round(mx),nivel:n,cad:2,vel:1.9,ojo:20,piso:3,vuelve:9999};e.vivo=true;e.v=e.D.vida;e.dot=null;e.st=e.ra=e.fr=0;e.sac=9;e.x=e.x0=X0+[0,1.2,-1.2][i];e.y=e.y0=Y0+5.2;e.t0=G.t};L.forEach(nace);
 let gol=0,tt=0,k=0,dn=0,mu=0,mana=0,ttk=[];let pri;const pr=bar.slice().sort((a,b)=>b.cd-a.cd);
 for(;k<seg*60;k++){ const v0=h.v; if(P.GR[0]<=0){const V=L.filter(e=>e.vivo).sort((a,b)=>Math.hypot(a.x-Y.x,a.y-Y.y)-Math.hypot(b.x-Y.x,b.y-Y.y))[0];if(V){const d=Math.hypot(V.x-Y.x,V.y-Y.y),a=Math.atan2(V.y-Y.y,V.x-Y.x),q=pr.find(H=>!(P.cd[Y.i][H.id]>0)&&h.m>=H.mana&&d<(H.alc||H.rad||2)+.6);if(q){const m0=h.m;C.lanzaId(q,{a,x:V.x,y:V.y});mana+=Math.max(0,m0-h.m)}else C.pegaA(V)}
  /* melee se acerca */ if(!lejos&&V){const d=Math.hypot(V.x-Y.x,V.y-Y.y);if(d>1.1){Y.x+=(V.x-Y.x)/d*.03;Y.y+=(V.y-Y.y)/d*.03}} }
  const ev=L.map(e=>e.vivo?e.v:0); G.t+=1000/60;G.paso(1/60); L.forEach((e,i)=>dn+=Math.max(0,ev[i]-(e.vivo?e.v:0))); if(h.v<h.vv)0; gol+=Math.max(0,v0-h.v); h.v=VM; if(h.m<MM*.0)h.m=0;
  if(L.every(e=>!e.vivo)){if(!ttk.length)pri=L[0].D;ttk.push((G.t-L[0].t0)/1000);mu+=cu;h.m=Math.max(h.m,MM*.6);Y.x=X0;Y.y=Y0;L.forEach(nace)} }
 return{bar:bar.map(q=>q.id+':'+q.niv+':'+q.mana+':'+q.cd).join(' '),VM,MM,dps:Math.round(dn/seg),ttk:ttk.length?+(ttk.reduce((a,b)=>a+b)/ttk.length).toFixed(1):'>'+seg,dano:+(gol/seg/VM*100).toFixed(1),mana:Math.round(mana/seg)}},[H,n,cu,SEG,vida(n),max(n),OPC,[...RAP]]);o.push(r)}
console.log(['Cab','Pal','Mago','Dru','Inv','Mon','Ren'][voc],'n'+n,'vida mon',Math.round(vida(n)),'golpe',Math.round(max(n)),'|1:',JSON.stringify(o[0]),'|3:',JSON.stringify(o[1]))}
await c.close()}process.exit(0)
