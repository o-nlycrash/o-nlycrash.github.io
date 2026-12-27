import {sirve,nav} from './nube.mjs'; const sv=sirve(8960),b=await nav(); const seg=+process.argv[3]||60;
for(const voc of(process.argv[2]||'0,1,2,3,4,5').split(',')){const c=await b.newContext({viewport:{width:500,height:400}}),p=await c.newPage();p.on('pageerror',e=>console.log('PE',e.message));
await p.goto(`http://localhost:8960/cenizas/poderes.html?dbg&voc=${voc}`);await p.waitForFunction(()=>window.G,null,{timeout:90000});
await p.evaluate(async()=>{await G.ya();setInterval(()=>{while(G.COLA_.length)G.COLA_.shift()()},20);await G.CO.traeMonstruos(3);for(let i=0;i<60&&!G.CO.ENEM.every(e=>e.g);i++)await new Promise(r=>setTimeout(r,500));G.t=1000});
for(const n of[1,5]){const r=await p.evaluate(([n,seg])=>{const C=G.CO,Y=G.yo,h=C.prueba.heroes[Y.i],E=C.ENEM.filter(e=>!e.D.jefe&&!e.D.fijo),al=(Y.i===0||Y.i===5)?1.4:3.4;for(const k in C.prueba.cd[Y.i])delete C.prueba.cd[Y.i][k];C.prueba.GR.fill(0);C.prueba.PEND.length=0;Y.buf={};
 const L=E.slice(0,n),pos=L.map((_,i)=>[221.9+[0,.9,-.9,.45,-.45][i],-21+al+[0,.1,.1,.9,.9][i]]);for(const e of C.ENEM)if(!L.includes(e)){e.vivo=false;e.ti=0;e.x=e.x0=900;if(e.g)e.g.visible=false}
 const uso={},da={};let ul='auto';const old=new Map;for(const e of L){e.vivo=true;e.v=e.D.vida=1e9;e.dot=null}Y.x=221.9;Y.y=-21;C.eligeE(L[0]);let casts=0;const H5=[0,1,2,3,4].map(k=>C.deHueco(k)).filter(Boolean);const pr=H5.slice().sort((a,b)=>b.cd-a.cd);
 let tot=0;for(let k=0;k<seg*60;k++){L.forEach((e,i)=>{e.sac=0;e.st=Math.max(e.st||0,.5);if(!e.vo||k%120===0){e.vo=null;e.x=pos[i][0];e.y=pos[i][1]}e.x0=pos[i][0];e.y0=pos[i][1]});if(k%60===0){Y.x=221.9;Y.y=-21}h.v=9999;h.m=99999;
  if(C.prueba.GR[0]<=0){const q=pr.find(H=>!(C.prueba.cd[Y.i][H.id]>0));if(q){const id=q.id;C.lanzaId(q,q.t==='zona'||q.t==='linea'||q.t==='cono'?{a:Math.PI/2,x:221.9,y:-21+al+.3}:undefined);if(C.prueba.cd[Y.i][id]>0){uso[id]=(uso[id]||0)+1;casts++}}}
  G.t+=1000/60;for(const e of L){e.v=1e9;e.vivo=true}G.paso(1/60);for(const e of L)tot+=Math.max(0,1e9-e.v)}
 return{dps:Math.round(tot/seg),casts,uso}},[n,seg]);console.log(voc,n,JSON.stringify(r))}
await c.close()}await b.close();sv.close()
