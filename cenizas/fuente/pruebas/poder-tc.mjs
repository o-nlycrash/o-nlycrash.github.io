// combos y teclas en la pagina real (compilada como se publica)
import {sirve,nav} from './nube.mjs'; const sv=sirve(8980),b=await nav();
for(const[W,H,m]of[[1280,720,0],[390,844,1]]){const p=await(await b.newContext({viewport:{width:W,height:H},...(m?{isMobile:true,hasTouch:true}:{})})).newPage();const E=[],R=[];p.on('pageerror',e=>E.push(e.message));p.on('websocket',w=>R.push(w.url()));p.on('requestfailed',r=>R.push('falla '+r.url().slice(0,90)));p.on('response',r=>{if(r.status()>=400)R.push(r.status()+' '+r.url())});
await p.addInitScript(()=>{localStorage['cenizas-heroes-1']='"intacto"'});await p.goto('http://localhost:8980/cenizas/vortice.html').catch(()=>{});await p.waitForTimeout(16000);await p.screenshot({path:`/tmp/r_${m}a.jpg`,type:'jpeg'});
await p.evaluate(()=>{const b=[...document.querySelectorAll('#pvb button')][5];b.click()});await p.waitForTimeout(16000);
if(!m){for(const k of['Digit1','Digit2','Shift+Digit1','Shift+Digit3','KeyF','KeyZ'])await p.keyboard.press(k),await p.waitForTimeout(500)}else{for(const id of['ph0','ppag','ph7','patk']){await p.locator('#'+id).tap({timeout:4000}).catch(e=>E.push(id+' '+e.message.slice(0,80)));await p.waitForTimeout(400)}}
await p.screenshot({path:`/tmp/r_${m}b.jpg`,type:'jpeg'});console.log(p.url(),E,[...new Set(R)].slice(0,6),await p.evaluate(()=>[localStorage['cenizas-heroes-1'],typeof window.G,document.body.dataset.pag]))}
await b.close();sv.close()
