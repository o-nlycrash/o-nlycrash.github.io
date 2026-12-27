'use strict';
talla();requestAnimationFrame(lazo);
/* version nueva: si estan en la portada entra sola; si estan jugando sale un boton grande */
const NUE=document.getElementById('nueva');NUE.onclick=()=>{NUE.textContent='Un momentito…';location.reload()};
if('serviceWorker'in navigator&&location.protocol==='https:'){const ya=!!navigator.serviceWorker.controller;let reg=null;
 /* al abrir: si hay algo nuevo, espera en la portada a que baje, para que nadie entre a la version vieja */
 const fin=()=>{window.BUSCA=0},ve_=r=>{const w=r.installing||r.waiting;if(ya&&w){window.BUSCA=2;w.addEventListener('statechange',()=>{if(w.state==='redundant')fin()});setTimeout(fin,40000)}else fin()};if(ya&&navigator.onLine!==false){window.BUSCA=1;setTimeout(()=>{if(window.BUSCA===1)fin()},5000)}
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{reg=r;if(ya)r.update().then(()=>ve_(r)).catch(fin);else fin()}).catch(fin);navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!ya)return;if(esc==='titulo'&&!pan.classList.contains('on'))location.reload();else NUE.style.display='flex'});const mira=()=>{if(reg&&!document.hidden&&navigator.onLine!==false)reg.update().catch(()=>{})};setInterval(mira,90000);document.addEventListener('visibilitychange',mira)}
setTimeout(()=>import('./cubos.js').catch(e=>{console.warn(e);window.SIN3D=true}),300);
setTimeout(()=>{if(RED.cod&&!RED.on&&!AMIGA.yendo)RED.conecta(RED.cod,false)},11000);
addEventListener('online',()=>{AMIGA.revisa()});
setInterval(()=>{if(RED.cod&&!RED.on&&!AMIGA.yendo&&navigator.onLine!==false&&!document.hidden)RED.conecta(RED.cod,false)},30000);

setInterval(()=>{if(!document.hidden)RED.amanece()},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>RED.amanece(),3000)});
/* baja las voces poco a poco para que suenen al instante y sin internet */
setTimeout(async()=>{if(typeof VOZ==='undefined'||!('caches'in window)||location.protocol!=='https:')return;for(const h of VOZ){if(AMIGA.rec||document.hidden)await new Promise(s=>setTimeout(s,2000));try{await fetch('voz/'+h+'.mp3?'+VV)}catch(e){return}await new Promise(s=>setTimeout(s,250))}},15000);
