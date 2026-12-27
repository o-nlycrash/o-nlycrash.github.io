// node ciu.mjs TAG QUERY 'nombre,x,y;...'  campo y ciudades
import {sirve,nav} from './nube.mjs'; const pu=9300+(process.pid%80),sv=sirve(pu),b=await nav(),[,,tag,qq='',L]=process.argv;
const c=await b.newContext({viewport:{width:640,height:480},deviceScaleFactor:1.5}),p=await c.newPage();p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>/shader|GL_|ERROR/i.test(m.text())&&m.type()=='error'&&console.log(m.text().slice(0,900)));
await p.goto(`http://localhost:${pu}/cenizas/poderes.html?dbg&voc=0`+qq);await p.waitForFunction(()=>window.G,null,{timeout:90000});
await p.evaluate(async()=>{await G.ya();setInterval(()=>{while(G.COLA_.length)G.COLA_.shift()()},20);G.t=1000;const s=document.createElement('style');s.textContent='body>*:not(#c){visibility:hidden!important}';document.head.append(s)});
for(const q of L.split(';')){const[n,x,y]=q.split(',');await p.evaluate(async([x,y])=>{await Promise.race([G.viaja([+x,+y,-1.57]),new Promise(r=>setTimeout(r,45000))]);G.yo.x=+x;G.yo.y=+y;for(let i=0;i<60;i++)G.camara(.1);for(let i=0;i<16;i++){for(let k=0;k<6;k++){G.t+=16;G.paso(1/60);G.camara(1/60)}if(G.MU&&x>900)G.MU.pasoM(0);G.zonas&&G.zonas(true).forEach(e=>e.catch(()=>0));G.pinta(G.t);await new Promise(r=>setTimeout(r,500))}},[x,y]);await p.screenshot({path:`/tmp/ci_${tag}_${n}.jpg`,type:'jpeg',quality:92})}
await b.close();sv.close()
