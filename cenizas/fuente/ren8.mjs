// la sangre: cuanto cuesta, deuda, robo, al borde, ataud, barra; en la pagina de prueba de verdad
import {sirve,nav} from './nube.mjs'; const sv=sirve(9320),b=await nav();let mal=0;const ok=(n,v,x)=>{console.log(v?'bien':'MAL',n,JSON.stringify(x));v||mal++};
for(const[n,o]of[['cel',{viewport:{width:812,height:375},isMobile:true,hasTouch:true,deviceScaleFactor:2}],['par',{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}],['pc',{viewport:{width:1280,height:720}}]]){
const c=await b.newContext(o),p=await c.newPage();p.on('pageerror',e=>{mal++;console.log('PE',e.message,(e.stack||'').slice(0,300))});p.on('console',m=>m.type()==='error'&&!/Failed|404/.test(m.text())&&(mal++,console.log('CE',m.text().slice(0,200))));
await p.goto('http://localhost:9320/cenizas/poderes.html?dbg&voc=6');await p.waitForFunction(()=>window.G,null,{timeout:240000});await p.evaluate(()=>{G.ya();setInterval(()=>{while(G.COLA_.length)G.COLA_.shift()()},20)});await p.waitForTimeout(15000);
if(n==='cel'){const r=await p.evaluate(()=>{const C=G.CO,P=C.prueba,Y=G.yo,h=P.heroes[6],M=C.vmaxDe(6),R={M};const E=C.ENEM.filter(e=>!e.D.fijo&&!e.D.jefe&&e.g).slice(0,3);for(const e of C.ENEM)if(!E.includes(e)){e.vivo=false;e.x=e.x0=900;e.ti=0}const pon=()=>E.forEach((e,k)=>{e.vivo=true;e.v=1e7;e.D={...e.D,vida:1e7,max:0};e.st=9;e.x=e.x0=Y.x+(k-1)*.8;e.y=e.y0=Y.y+1.4});const paso=s=>{for(let k=0;k<s*60;k++){E.forEach(e=>e.st=9);G.t+=16.7;G.paso(1/60)}},H=id=>P.HECH[6].find(q=>q.id===id),lan=id=>{for(const k in P.cd[6])delete P.cd[6][k];P.GR.fill(0);const e=E[1];C.lanzaId(H(id),H(id).alc?{a:Math.atan2(e.y-Y.y,e.x-Y.x),x:e.x,y:e.y,l:1.4,e}:undefined)};
 pon();h.v=M;let v0=h.v;lan('olasan');R.costo=+((v0-h.v)/v0*100).toFixed(1);R.gris=document.getElementById('hvg')?.style.transform;R.azul=getComputedStyle(document.getElementById('hmb').parentNode).display;
 E.forEach(e=>e.x=e.x0=900);const v1=h.v;paso(8);R.sinpegar=+((h.v-v1)/M*100).toFixed(1);
 pon();h.v=M*.5;lan('mordidar');paso(1);R.mord=+((h.v/M-.5)*100).toFixed(1);
 h.v=M*.2;v0=h.v;E.forEach(e=>e.x=900);lan('cosechar');lan('olasan');R.borde=+((v0-h.v)/v0*100).toFixed(1);
 pon();h.v=2;lan('olasan');R.nunca=h.v;paso(1);
 h.v=M;lan('lunas');const v2=h.v;h.v=M*.9;lan('olasan');R.luna=+((M*.9-h.v)/M*100).toFixed(1);paso(9);
 Y.buf={};h.v=M;lan('ataudr');paso(1);h.v=1;P.pega({...E[0],vivo:false,D:{...E[0].D,max:9e6}},[9e5,9e6]);R.ataud=+(h.v/M).toFixed(2);R.ataud2=!!(Y.buf&&Y.buf.ataudr>0);
 Y.buf={};h.v=M*.5;E[0].D={...E[0].D,vida:5};E[0].v=5;const a=h.v;P.dana(E[0],50);R.mata=+((h.v-a)/M*100).toFixed(1);R.vivo=E[0].vivo;
 h.v=M*.45;pon();h.v=M*.45;lan('olasan');lan('explocad');return R});
 ok('costo 10 %',Math.abs(r.costo-10)<.3,r.costo);ok('sin pegar no vuelve sola',r.sinpegar<3,r.sinpegar);ok('mordida cura',r.mord>.5&&r.mord<9,r.mord);ok('al borde cuesta la mitad',r.borde<11,r.borde);ok('nunca te mata',r.nunca>=1,r.nunca);ok('luna gratis',r.luna<=0.01,r.luna);ok('ataud levanta',r.ataud>=.44&&!r.ataud2,[r.ataud,r.ataud2]);ok('matar cura',r.mata>=3.9&&!r.vivo,r.mata);ok('barra azul fuera',r.azul==='none',[r.azul,r.gris]);}
else await p.evaluate(()=>{const C=G.CO,P=C.prueba,h=P.heroes[6];h.v=C.vmaxDe(6)*.7;C.lanzaId(P.HECH[6].find(q=>q.id==='corazonl'));});
await p.waitForTimeout(600);await p.screenshot({path:`/tmp/r8_${n}.jpg`,type:'jpeg',quality:88});if(n!=='cel'){await p.evaluate(()=>document.getElementById('plib').click());await p.waitForTimeout(900);await p.screenshot({path:`/tmp/r8_${n}l.jpg`,type:'jpeg',quality:88})}await c.close()}
console.log(mal,'mal');process.exit(0)
