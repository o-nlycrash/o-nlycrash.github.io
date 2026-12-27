import {abre} from './t.mjs';
const p=await abre({width:1100,height:620});const foto=async k=>{await p.evaluate(()=>G3.paso(.016));await p.screenshot({path:'/tmp/v_'+k+'.jpg',type:'jpeg',quality:88})};
const va=(x,y,a,t=.14)=>p.evaluate(([x,y,a,t])=>{const{yo,C}=G3;yo.x=x;yo.y=y;yo.a=a;yo.z=.05;C.x=x;C.y=y;C.z=G3.W3.Hs(x,y)+1.6;C.yaw=a;C.pit=t},[x,y,a,t]);
await p.evaluate(async()=>{await G3.elige(1);G3.empieza()});await va(6,40,1.3);await p.evaluate(()=>av(3));await p.waitForTimeout(2500);
await va(7,43,1.3);await p.evaluate(()=>{av(40);G3.yo.inv=99;G3.ataca();av(12)});await foto('a');
await p.evaluate(()=>{G3.lanza(0);av(26)});await foto('b');await p.evaluate(()=>{av(20);G3.lanza(1);av(10)});await foto('c');
await p.evaluate(()=>{av(30);G3.lanza(2);av(24)});await foto('d');await p.evaluate(()=>{av(30);G3.lanza(3);av(75)});await foto('e');
console.log(await p.evaluate(()=>{av(160);return[G3.EN.length,document.getElementById('obj').textContent,document.getElementById('ola').textContent]}));
// jefe
await va(0,150,1.6);await p.evaluate(()=>{for(const g of G3.GRU)if(!g.jefe){g.q=0;g.on=1;g.al=1;g.hecho=1}av(4)});await p.waitForTimeout(1500);await va(-1,159,1.6);
await p.evaluate(()=>{av(60)});await foto('j1');await p.evaluate(()=>{av(110);const e=G3.EN.find(e=>e.T.jefe);G3.dana(e,1400);av(50)});await p.waitForTimeout(800);await p.evaluate(()=>{av(60);const e=G3.EN.find(e=>e.T.jefe);while(e.v/e.vm>.3)G3.dana(e,150);av(62)});await foto('j2');
await p.evaluate(()=>{av(22)});await foto('j3');
console.log(await p.evaluate(()=>{const e=G3.EN.find(e=>e.T.jefe);G3.dana(e,9999);av(30);return[G3.EN.length,G3.niv,e.muerto]}));await p.waitForTimeout(300);await p.evaluate(()=>av(170));await foto('fin');
process.exit()
