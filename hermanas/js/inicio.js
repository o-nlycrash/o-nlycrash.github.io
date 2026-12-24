'use strict';
talla();requestAnimationFrame(lazo);
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
setTimeout(()=>import('./cubos.js').catch(e=>{console.warn(e);window.SIN3D=true}),300);
if(RED.cod)setTimeout(()=>RED.conecta(RED.cod,false),1200);
addEventListener('online',()=>{if(RED.cod&&!RED.on)RED.conecta(RED.cod,false)});
setInterval(()=>{if(RED.cod&&!RED.on&&navigator.onLine!==false&&!document.hidden)RED.conecta(RED.cod,false)},30000);
