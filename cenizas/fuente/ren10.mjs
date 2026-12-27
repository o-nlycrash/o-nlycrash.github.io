// fotos de la pagina de prueba con el Renacido, jugando de verdad (sin ?dbg)
import {sirve,nav} from './nube.mjs'; sirve(9321);const b=await nav();
for(const[n,o]of[['cel',{viewport:{width:812,height:375},isMobile:true,hasTouch:true,deviceScaleFactor:1.5}],['par',{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.5}],['pc',{viewport:{width:1280,height:720}}]]){
const c=await b.newContext(o),p=await c.newPage();p.on('pageerror',e=>console.log('PE',e.message,(e.stack||'').slice(0,300)));
await p.goto('http://localhost:9321/cenizas/poderes.html?ya&voc=6');await p.waitForFunction(()=>!document.getElementById('pru').hidden,null,{timeout:240000});await p.waitForTimeout(9000);
const bt=p.locator('#ph3');for(const k of[3,2]){await p.evaluate(k=>{const b=document.getElementById('ph'+k);const r=b.getBoundingClientRect(),o={bubbles:true,clientX:r.x+20,clientY:r.y+20,pointerId:1,pointerType:'mouse',button:0};b.dispatchEvent(new PointerEvent('pointerdown',o));b.dispatchEvent(new PointerEvent('pointerup',o))},k);await p.waitForTimeout(1300)}
await p.screenshot({path:`/tmp/r10_${n}.jpg`,type:'jpeg',quality:88});await c.close()}process.exit(0)
