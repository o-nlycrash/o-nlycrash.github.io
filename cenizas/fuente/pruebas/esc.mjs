import {sirve,nav} from './nube.mjs'; const sv=sirve(8961),b=await nav();
for(const[voc,W,H]of[[1,390,844],[4,390,844]]){const mv=W<900,c=await b.newContext({viewport:{width:W,height:H},...(mv?{isMobile:true,hasTouch:true}:{})}),p=await c.newPage();p.on('pageerror',e=>console.log('PE',e.message));
await p.goto(`http://localhost:8961/cenizas/poderes.html?dbg&voc=${voc}`);await p.waitForFunction(()=>window.G,null,{timeout:90000});
await p.evaluate(async()=>{await G.ya();setInterval(()=>{while(G.COLA_.length)G.COLA_.shift()()},20);await G.CO.traeMonstruos(3);for(let i=0;i<60&&!G.CO.ENEM.every(e=>e.g);i++)await new Promise(r=>setTimeout(r,500));G.t=1000;G.av=s=>{const n=Math.round(s*60);for(let i=0;i<n;i++){G.t+=1000/60;G.paso(1/60);G.camara(1/60)}}});await p.waitForTimeout(2500);
const L=async n=>{await p.evaluate(n=>{const C=G.CO.prueba;C.limpia();const H=G.CO.deHueco(n);G.CO.eligeE(G.CO.ENEM.filter(e=>e.vivo&&!e.D.jefe).sort((a,b)=>Math.hypot(a.x-G.yo.x,a.y-G.yo.y)-Math.hypot(b.x-G.yo.x,b.y-G.yo.y))[0]);G.CO.lanzaId(H)},n)};
await L(0);await p.evaluate(()=>{G.av(.3);G.pinta(G.t);G.CO.letrerosCombate()});await p.screenshot({path:`/tmp/e${voc}a.jpg`,type:'jpeg',quality:88});await p.evaluate(()=>G.av(2));
await L(4);await p.waitForTimeout(280);await p.evaluate(()=>{G.av(.35);G.pinta(G.t);G.CO.letrerosCombate()});await p.screenshot({path:`/tmp/e${voc}b.jpg`,type:'jpeg',quality:88});await p.evaluate(()=>{G.av(2);G.pinta(G.t);G.CO.letrerosCombate()});await p.screenshot({path:`/tmp/e${voc}c.jpg`,type:'jpeg',quality:88});
console.log(voc,await p.evaluate(()=>{const C=G.CO.prueba,id=C.heroes[G.yo.i].barra[4],a=C.cd[G.yo.i][id];return[id,a]}));
await p.evaluate(()=>{G.av(3);G.CO.libro(true,1)});await p.waitForTimeout(300);await p.screenshot({path:`/tmp/e${voc}d.jpg`,type:'jpeg',quality:88});await c.close()}
await b.close();sv.close()
