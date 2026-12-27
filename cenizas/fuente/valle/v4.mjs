import {abre} from './t.mjs';
for(const[n,vp]of[['pv',{width:390,height:844}],['ph',{width:844,height:390}]]){const p=await abre(vp,1);const foto=async k=>{await p.evaluate(()=>G3.paso(.016));await p.screenshot({path:'/tmp/'+n+k+'.png'})};
const va=(x,y,a,t=.14)=>p.evaluate(([x,y,a,t])=>{const{yo,C}=G3;yo.x=x;yo.y=y;yo.a=a;yo.z=.05;C.x=x;C.y=y;C.z=G3.W3.Hs(x,y)+1.6;C.yaw=a;C.pit=t},[x,y,a,t]);
await p.waitForTimeout(300);await foto('1');await p.evaluate(()=>{G3.empieza()});await p.waitForTimeout(500);await p.evaluate(()=>av(10));await foto('2');await va(-1.8,1.5,1.9);await p.evaluate(()=>av(20));await foto('3');
await p.evaluate(()=>{for(const g of G3.GRU)if(!g.jefe){g.q=0;g.on=1;g.al=1;g.hecho=1}});await va(-1,148,1.6);await p.evaluate(()=>av(4));await p.waitForTimeout(1800);await va(-1,159,1.6);await p.evaluate(()=>{av(230);G3.G.info.autoReset=false;G3.G.info.reset()});await foto('4');
await va(1.6,-8,1.6);console.log(n,await p.evaluate(()=>{av(3);G3.G.info.reset();G3.paso(.016);return[G3.G.info.render.triangles,G3.G.info.render.calls]}));}
process.exit()
