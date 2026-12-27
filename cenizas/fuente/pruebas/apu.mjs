// controles de verdad: toques y arrastres en celular, raton y teclas en PC, con todos los poderes de cada vocacion
import {sirve,nav} from './nube.mjs'; const sv=sirve(8963),b=await nav();
for(const voc of(process.argv[2]||'1').split(','))for(const pc of(process.argv[3]||'0,1').split(',').map(Number)){
 const c=await b.newContext({viewport:pc?{width:1280,height:720}:{width:390,height:844},...(pc?{}:{isMobile:true,hasTouch:true})}),p=await c.newPage();p.on('pageerror',e=>console.log('PE',voc,pc,e.message,(e.stack||'').slice(0,300)));
 await p.goto(`http://localhost:8963/cenizas/poderes.html?dbg&voc=${voc}`);await p.waitForFunction(()=>window.G,null,{timeout:90000});
 await p.evaluate(async()=>{await G.ya();setInterval(()=>{while(G.COLA_.length)G.COLA_.shift()()},20);await G.CO.traeMonstruos(3);for(let i=0;i<60&&!G.CO.ENEM.every(e=>e.g);i++)await new Promise(r=>setTimeout(r,500));G.t=1000;
  G.av=s=>{const n=Math.round(s*60);for(let i=0;i<n;i++){G.t+=1000/60;G.paso(1/60);G.camara(1/60)}};
  // cuatro muñecos: uno enfrente, otro detras de el, uno a la izquierda y otro lejos
  const m=(G.yo.i===0||G.yo.i===5)?.5:1;G.L=G.CO.ENEM.filter(e=>!e.D.jefe&&!e.D.fijo).slice(0,4);G.pon=()=>{G.yo.x=221.9;G.yo.y=-21;G.yo.a=Math.PI/2;G.CO.prueba.limpia();for(const e of G.CO.ENEM)if(!G.L.includes(e)){e.vivo=false;e.ti=0;e.x=e.x0=900;if(e.g)e.g.visible=false}
   G.L.forEach((e,i)=>{const q=[[0,2.4],[.15,4.6],[-3,.2],[9,9]][i];e.vivo=true;e.v=e.D.vida=1e6;e.vo=null;e.x=e.x0=221.9+q[0]*m;e.y=e.y0=-21+q[1]*m;e.st=9e9;e.sac=0;e.dot=null})};G.hp=()=>G.L.map(e=>Math.round(1e6-e.v))});
 const foto=async n=>{await p.evaluate(()=>{G.av(1/60);G.pinta(G.t);G.CO.letrerosCombate()});await p.screenshot({path:`/tmp/ap_${voc}${pc}_${n}.jpg`,type:'jpeg',quality:88})};
 const pan=(x,y)=>p.evaluate(([x,y])=>{const r=document.getElementById('c').getBoundingClientRect(),q=G.pantCss?G.pantCss(x,y):null;return q},[x,y]);
 const nombres=await p.evaluate(()=>[0,1,2,3,4].map(k=>(G.CO.deHueco(k)||{}).n));
 if(!pc){const cdp=await c.newCDPSession(p),T=(t,x,y)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y,id:1}]}),cen=n=>p.evaluate(n=>{const r=document.getElementById('ph'+n).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,r.width]},n);
  for(let n=0;n<5;n++){const[x,y]=await cen(n);
   await p.evaluate(()=>G.pon());await T('touchStart',x,y);await T('touchEnd');await p.waitForTimeout(90);await p.evaluate(()=>G.av(4));console.log(voc,'toque',nombres[n],JSON.stringify(await p.evaluate(()=>G.hp())));
   // arrastre hacia la izquierda: al de la izquierda
   await p.evaluate(()=>G.pon());await T('touchStart',x,y);for(let k=1;k<=6;k++)await T('touchMove',x-10*k,y);if(n<2||n===4)await foto('izq'+n);await T('touchEnd');await p.evaluate(()=>G.av(4));console.log(voc,'  izquierda',JSON.stringify(await p.evaluate(()=>G.hp())));
   // arrastre completo hacia arriba: al de atras, saltandose al de enfrente
   await p.evaluate(()=>G.pon());await T('touchStart',x,y);for(let k=1;k<=6;k++)await T('touchMove',x+.5*k,y-14*k);if(n<3)await foto('arr'+n);await T('touchEnd');await p.evaluate(()=>G.av(4));console.log(voc,'  arriba lejos',JSON.stringify(await p.evaluate(()=>G.hp())));
   // al vacio
   await p.evaluate(()=>G.pon());await T('touchStart',x,y);for(let k=1;k<=6;k++)await T('touchMove',x-11*k,y+4*k);await T('touchEnd');await p.evaluate(()=>G.av(4));console.log(voc,'  vacio',JSON.stringify(await p.evaluate(()=>[G.hp(),Object.keys(G.CO.prueba.cd[G.yo.i])])))}
  {const[x,y]=await cen(0);await p.evaluate(()=>G.pon());await T('touchStart',x,y);await p.waitForTimeout(200);const r=[];for(let k=0;k<4;k++){await p.evaluate(()=>G.av(1.2));r.push((await p.evaluate(()=>G.hp()))[0])}await T('touchEnd');await p.evaluate(()=>G.av(2));const f=(await p.evaluate(()=>G.hp()))[0];await p.evaluate(()=>G.av(3));console.log(voc,'mantener',r.join(),'suelto',f,(await p.evaluate(()=>G.hp()))[0])}
 } else {const cua=async i=>{const q=await p.evaluate(i=>{const e=G.L[i];return G.aPant(e.x,e.y,.9)},i);return q};
  for(let n=0;n<5;n++)for(const i of[2,1]){await p.evaluate(()=>{G.pon();G.av(.1)});const[x,y]=await cua(i);await p.mouse.move(x,y);await p.keyboard.down('Digit'+(n+1));if(n===2||n===0&&i===2){await p.waitForTimeout(220);await p.evaluate(()=>G.av(.02));await foto('pc'+n+i)}await p.keyboard.up('Digit'+(n+1));await p.evaluate(()=>G.av(4));console.log(voc,'PC',nombres[n],'→',i,JSON.stringify(await p.evaluate(()=>G.hp())))}
  await p.evaluate(()=>{G.pon();G.av(.1)});{const[x,y]=await cua(2);await p.mouse.move(x,y);await p.mouse.down();await p.evaluate(()=>G.av(4));await p.mouse.up();const a=await p.evaluate(()=>G.hp());await p.evaluate(()=>G.av(4));console.log(voc,'clic mantenido',JSON.stringify(a),'suelto',JSON.stringify(await p.evaluate(()=>G.hp())))}
 }
 await c.close()}
await b.close();sv.close()
