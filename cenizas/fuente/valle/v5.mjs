import {abre} from './t.mjs';
const p=await abre({width:390,height:844},1);
await p.evaluate(()=>{G3.empieza();G3.yo.x=0;G3.yo.y=28});await p.evaluate(()=>av(5));await p.waitForTimeout(2000);
console.log(await p.evaluate(()=>{av(30);G3.yo.inv=0;for(let i=0;i<40;i++){G3.yo.inv=0;G3.meDana(40)}av(30);const a=[G3.yo.muerto,document.getElementById('fin').hidden,document.querySelector('#fin h1').textContent,document.getElementById('otra').textContent];document.getElementById('otra').click();av(10);return[...a,G3.yo.muerto,G3.yo.x,G3.yo.y,G3.yo.v,G3.EN.length]}));
// esquiva perfecta
console.log(await p.evaluate(()=>{G3.esquiva();av(2);G3.meDana(10);av(1);return[G3.yo.pot,G3.yo.v]}));
// jefe y final
await p.evaluate(()=>{for(const g of G3.GRU)if(!g.jefe){g.q=0;g.on=1;g.al=1;g.hecho=1}G3.yo.x=-1;G3.yo.y=150;av(4)});await p.waitForTimeout(1500);await p.evaluate(()=>{G3.yo.y=160;av(200);G3.dana(G3.EN.find(e=>e.T.jefe),99999);av(30)});await p.waitForTimeout(4600);
await p.evaluate(()=>G3.paso(.016));await p.screenshot({path:'/tmp/fin.png'});await p.evaluate(()=>{document.getElementById('otra').click();av(5);G3.paso(.016)});console.log(await p.evaluate(()=>[G3.yo.x,G3.yo.y,G3.niv,document.getElementById('obj').textContent]));
await p.evaluate(()=>{G3.yo.x=-2.4;G3.yo.y=2.2;G3.C.yaw=1.5;av(20);G3.paso(.016)});await p.screenshot({path:'/tmp/habla.png'});process.exit()
