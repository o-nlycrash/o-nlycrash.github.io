// recorrido del Salon de los Heroes: node salon.mjs  -> /tmp/sa_*.png
import {sirve,nav} from './nube.mjs'; sirve(9672);const b=await nav(),p=await b.newPage({viewport:{width:+(process.argv[2]||1500),height:+(process.argv[3]||900)}});p.on('pageerror',e=>console.log('PE',e.message));
await p.goto('http://localhost:9672/cenizas/?dbg');await p.waitForFunction(()=>window.G,null,{timeout:200000});
await p.evaluate(async()=>{await G.ya();setInterval(()=>{while(G.COLA_.length)G.COLA_.shift()()},20);G.t=1000;const s=document.createElement('style');s.id='solo';s.textContent='body>*:not(#c){visibility:hidden!important}';document.head.append(s);window.IR=async(x,y,z,sin)=>{G.yo.x=x;G.yo.y=y;for(let j=0;j<9;j++){G.t+=16;G.paso(1/60);G.camara(.2)}G.yo.x=x;G.yo.y=y;await G.ya();for(let i=0;i<26;i++){for(let j=0;j<(i<8?4:1);j++){G.t+=16;if(!sin||i<3){G.yo.x=x;G.yo.y=y}if(z)G.zoomF(z);G.paso(1/60);G.camara(.2)}G.pinta(G.t);await new Promise(r=>setTimeout(r,250));if(i>18&&!G.huecosZ())break}return[G.yo.x,G.yo.y,G.huecosZ()]}});
const f=async(n,...a)=>{console.log(n,JSON.stringify(await p.evaluate(a=>IR(...a),a)));await p.screenshot({path:`/tmp/sa_${n}.png`})};
await f('fuera',-3.7,-36.8,1);await f('dentro',-3.7,-33,1);await f('izq',-8,-32.8,1);await f('der',1,-32.8,1);
// a pie: cuadricula de lo que se puede pisar dentro y en la entrada
console.log(await p.evaluate(()=>{let o='';for(let y=-29.5;y>-37.6;y-=.3){let l='';for(let x=-12;x<5.6;x+=.25)l+=G.choca(x,y,G.yo)?'#':'.';o+=y.toFixed(1).padStart(6)+' '+l+'\n'}return o}));
process.exit(0)
