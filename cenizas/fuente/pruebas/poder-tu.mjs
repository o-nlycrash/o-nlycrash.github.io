import {sirve,nav} from './nube.mjs'; const sv=sirve(8960),b=await nav();
for(const[n,W,H,m]of[['pc',1280,720,0],['pcg',1920,950,0],['ch',844,390,1],['cv',390,844,1]]){const c=await b.newContext({viewport:{width:W,height:H},...(m?{isMobile:true,hasTouch:true}:{})}),p=await c.newPage();p.on('pageerror',e=>console.log('PE',e.message));
await p.goto(`http://localhost:8960/cenizas/poderes.html?dbg&voc=${n==='cv'?4:0}`);await p.waitForFunction(()=>window.G,null,{timeout:90000});
await p.evaluate(async()=>{await G.ya();setInterval(()=>{while(G.COLA_.length)G.COLA_.shift()()},20);G.t=1000;G.av=s=>{const n=Math.round(s*60);for(let i=0;i<n;i++){G.t+=1000/60;G.paso(1/60);G.camara(1/60)}};G.av(.5);G.pinta(G.t)});await p.waitForTimeout(1500);
for(const k of[0,1]){await p.evaluate(()=>{G.av(.1);G.pinta(G.t)});await p.screenshot({path:`/tmp/u_${n}_${k}.jpg`,type:'jpeg',quality:88});
console.log(n,k,await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetWidth&&b.getBoundingClientRect().bottom>innerHeight*.45).map(b=>{const r=b.getBoundingClientRect();const q=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return (b.id||b.className||'?')+':'+[r.x|0,r.y|0,r.width|0,r.height|0]+(q&&(b===q||b.contains(q))?'':'!TAPADO')}).join(' ')));
if(m)await p.evaluate(()=>document.getElementById('ppag')?.click());else await p.keyboard.press('f');await p.waitForTimeout(200)}
if(!m)console.log(await p.evaluate(()=>{const L=[];const o=G.CO.lanzaHechizo;return 'ok'}));await c.close()}
await b.close();sv.close()
