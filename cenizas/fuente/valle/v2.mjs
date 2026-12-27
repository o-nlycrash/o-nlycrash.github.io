import {abre} from './t.mjs';
const p=await abre({width:1100,height:620});const foto=async k=>{await p.evaluate(()=>G3.paso(.016));await p.screenshot({path:'/tmp/v_'+k+'.jpg',type:'jpeg',quality:88})};
const va=(x,y,a,t=.14)=>p.evaluate(([x,y,a,t])=>{const{yo,C}=G3;yo.x=x;yo.y=y;yo.a=a;yo.z=.05;C.x=x;C.y=y;C.z=G3.W3.Hs(x,y)+1.6;C.yaw=a;C.pit=t},[x,y,a,t]);
await p.screenshot({path:'/tmp/v_menu.jpg',type:'jpeg'});
await p.evaluate(()=>{G3.empieza()});await va(1.4,28,1.4);await p.evaluate(()=>av(3));await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>{av(40);return JSON.stringify(G3.EN.map(e=>[e.f,e.x|0,e.y|0,e.al_]))}));
await va(1.6,31.4,1.6);await p.evaluate(()=>{av(30);G3.ataca();av(8)});await foto('a');
await p.evaluate(()=>{av(20);G3.lanza(0);av(14)});await foto('b');
await p.evaluate(()=>{av(40);G3.lanza(2);av(27)});await foto('c');
await p.evaluate(()=>{av(40);G3.lanza(3);av(30)});await foto('d');
console.log(await p.evaluate(()=>{av(60);return[G3.yo.v,G3.EN.length,document.getElementById('obj').textContent,document.getElementById('ola').textContent]}));
process.exit()
