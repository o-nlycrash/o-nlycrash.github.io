/* Guarda el juego en el iPad para jugar sin internet. Subir V en cada actualizacion. */
const V='hermanas-19';
const F=['./','index.html','js/audio.js','js/dibujo.js','js/cosas.js','js/juego.js','js/mundos.js','js/escuela.js','js/taller.js','js/inicio.js','js/red.js','js/hada.js','js/saber.js','js/animales.js','js/casita.js','js/munecas.js','js/casas.js','js/planos.js','js/voces.js','js/cubos.js','js/three.min.js','js/firebase.min.js','js/papas.js','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hermanas-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 /* voces grabadas: se guardan conforme suenan */
 if(/\/voz\/\w+\.mp3\?\w+$/.test(e.request.url)){e.respondWith(caches.open('voces-hermanas').then(c=>c.match(e.request.url).then(r=>r||fetch(e.request.url).then(q=>{if(q.ok)c.put(e.request.url,q.clone());return q}))));return}
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
