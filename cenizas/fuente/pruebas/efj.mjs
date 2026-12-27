// cuanto pega de verdad cada poder (todos sus golpes juntos) respecto a su numero, con 1 y con 5 enemigos -> /tmp/efj.json
import {sirve,nav} from './nube.mjs'; import fs from 'fs'; const sv=sirve(8961),b=await nav(); let o={};try{o=JSON.parse(fs.readFileSync('/tmp/efj.json'))}catch(e){}
for(const voc of(process.argv[2]||'0,1,2,3,4,5').split(',')){const c=await b.newContext({viewport:{width:360,height:300}}),p=await c.newPage();p.on('pageerror',e=>console.log('PE',e.message));
await p.goto(`http://localhost:8961/cenizas/poderes.html?dbg&voc=${voc}`);await p.waitForFunction(()=>window.G,null,{timeout:240000});
await p.evaluate(s=>{if(s)globalThis.SOLO_=s.split(',')},process.argv[3]);const r=await p.evaluate(async()=>{await G.ya();const iv=setInterval(()=>{while(G.COLA_.length)G.COLA_.shift()()},20);await G.CO.traeMonstruos(3);for(let i=0;i<120&&!G.CO.ENEM.every(e=>e.g);i++)await new Promise(r=>setTimeout(r,500));G.t=1000;
 const C=G.CO,P=C.prueba,Y=G.yo,i=Y.i,h=P.heroes[i],R={};h.n=160;h.exp=0;for(const H of P.HECH[i])if(!h.sab.includes(H.id))h.sab.push(H.id);
 const E=C.ENEM.filter(e=>!e.D.jefe&&!e.D.fijo).slice(0,5),D0={...E[0].D};delete D0.clv;for(const e of C.ENEM)if(!E.includes(e)){e.vivo=false;e.ti=0;e.x=e.x0=900;if(e.g)e.g.visible=false}for(const e of E){const gl=e.D.glb;e.D={...e.D,vida:1e12,exp:0,clv:'neutro',jefe:1,glb:''};e.vivo=true;e.v=1e12;P.dana(e,1,{el:'fuego'});e.D.glb=gl};
 for(const H of P.HECH[i])if(H.esc&&(!globalThis.SOLO_||SOLO_.includes(H.id)))for(const n of[1]){let S=0,Z=n<5&&H.esc>1?2:3;for(let z=0;z<Z;z++){for(const k in P.cd[i])delete P.cd[i][k];P.GR.fill(0);P.PEND.length=0;Y.buf={};Y.vo=null;Y.x=221.9;Y.y=-21;const al=H.alc?Math.min(H.alc*.75,3.4):1.3;
  const pos=[[0,al],[.8,al+.1],[-.8,al+.1],[.4,al+.9],[-.45,al+.9]];if(!H.alc&&n>1)pos.splice(0,5,...[0,1,2,3,4].map(k=>[Math.cos(k*1.26+1.57)*1.4,Math.sin(k*1.26+1.57)*1.4]));
  E.forEach((e,k)=>{e.vivo=true;e.dot=null;e.vo=null;e.mca=e.moj=0;e.fl=e.par=null;e.st=9;e.fr=0;e.ra=0;e.v=1e12;if(e.g)e.g.position.z=0;const q=k<n?pos[k]:[400+k*9,0];e.x=e.x0=221.9+q[0];e.y=e.y0=-21+q[1]});h.v=1e9;h.m=1e9;
  const V=P.est(i),f=H.f(h,V),me=(f[0]+f[1])/2; const e=E[0];C.lanzaId(H,{a:Math.atan2(e.y-Y.y,e.x-Y.x),x:e.x,y:e.y,l:Math.hypot(e.x-Y.x,e.y-Y.y),e});
  let t=0;for(let k=0;k<60*11;k++){for(const q of E){q.sac=0;q.st=Math.max(q.st||0,1);q.cd=9}h.v=1e9;G.t+=1000/60;G.paso(1/60);for(let q=0;q<n;q++){t+=1e12-E[q].v;E[q].v=1e12}}
  S+=t/me}(R[H.id]=R[H.id]||[])[n===1?0:n===2?1:2]=+(S/Z).toFixed(2)}return R});
Object.assign(o,r);console.log(voc,JSON.stringify(r));fs.writeFileSync('/tmp/efj.json',JSON.stringify(o));await c.close()}await b.close();sv.close();process.exit(0)
