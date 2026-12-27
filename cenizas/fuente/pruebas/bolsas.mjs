import {sirve,nav,disp} from './nube.mjs'; const sv=sirve(8984),b=await nav();
for(const m of['pc','cel']){const p=await disp(b,m==='pc'?{viewport:{width:1300,height:800},locale:'es-MX'}:{isMobile:true,hasTouch:true,locale:'es-MX'}); p.on('pageerror',e=>console.log('ERROR',e.message)); await p.addInitScript(()=>{window.CZ={suf:':x',voc:0,n:'Kael',estado:'S'};if(!localStorage['cenizas-deposito-1:x'])localStorage['cenizas-deposito-1:x']=JSON.stringify({moch:[...Array(20)].map((_,i)=>[['espada','gorro'][i%2],1]).concat([['r_fin',1],['vida',2],['mana',1]]),cofre:[],alm:[],band:[],arc:[],bol:1})});
await p.goto('http://localhost:8984/cenizas/index.html?dbg');await p.waitForFunction(()=>window.G,null,{timeout:120000}); await p.waitForTimeout(3000);
if(m==='cel'){await p.evaluate(()=>document.getElementById('bol').click());await p.waitForTimeout(600)}
const v=async t=>console.log(m,t,await p.evaluate(()=>[...document.querySelectorAll('#hbo button')].map(b=>b.innerText+(b.getAttribute('aria-pressed')==='true'?'*':'')).join(' | ')+'  casillas '+document.querySelectorAll('#hmo button').length));
await v('inicio'); const T=async i=>{const r=await p.evaluate(i=>document.querySelectorAll('#hbo button')[i].getBoundingClientRect().toJSON(),i);const q=[r.x+r.width/2,r.y+r.height/2];if(m==='cel')await p.touchscreen.tap(...q);else{await p.mouse.move(...q);await p.mouse.down();await p.waitForTimeout(90);await p.mouse.up()}await p.waitForTimeout(200)};
await T(1);await v('a la 2');await T(0);await v('a la 1');
// llega un objeto con la primera llena: cae solo en la segunda y se abre
await p.evaluate(()=>{const M=G.ventana.datos().moch;M.length=19;G.CO.hudYa()});await p.waitForTimeout(300);await v('19 objetos');
console.log(m,await p.evaluate(async()=>{const C=G.CO.cuerposP,o={L:[['gorro',1],['espada',1],['gorro',1]],x:G.yo.x,y:G.yo.y,n:'x'};C.todo([o]);await new Promise(r=>setTimeout(r,300));return 'queda '+o.L.length+' mochila '+G.ventana.datos().moch.length}));await v('tras tomar 3');
await p.screenshot({path:'/tmp/bol_'+m+'.png'});await T(0);await v('vuelvo a la 1');
console.log(m,await p.evaluate(async()=>{const C=G.CO.cuerposP,M=G.ventana.datos().moch;C.todo([{L:[['gorro',1]],x:G.yo.x,y:G.yo.y,n:'x'}]);while(M.length<40)M.push(['gorro',1]);C.todo([{L:[['gorro',1]],x:G.yo.x,y:G.yo.y,n:'x'}]);await new Promise(r=>setTimeout(r,200));return document.body.innerText.match(/Todas tus mochilas[^\n]*/)?.[0]}));await v('sigue en la 1');
// con el panel redibujandose todo el tiempo, como en plena caceria
await p.evaluate(()=>{window.RE=setInterval(()=>{const M=G.ventana.datos().moch,o=M[0];o[1]=o[1]%9+1;G.CO.hudYa();G.TIE.equipo&&G.TIE.equipo()},40)}); let ok=0;for(let i=0;i<8;i++){const w=(i+1)%2;await T(w);ok+=await p.evaluate(w=>document.querySelectorAll('#hbo button')[w].getAttribute('aria-pressed')==='true',w)?1:0} console.log(m,'cazando: clics que sirven',ok,'de 8'); await p.context().close()}
process.exit(0)
