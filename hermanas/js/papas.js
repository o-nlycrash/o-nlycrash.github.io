/* Panel de papas: se abre dejando el dedo 2 s en el engrane y resolviendo una multiplicacion */
'use strict';
const pan=document.getElementById('papas'),caja=document.getElementById('caja');let recA=null;
function cierraPapas(){if(recA)recA.stop();pan.classList.remove('on');window.PAUSA=false;A.vol()}
function abrePapas(){window.PAUSA=true;A.calla();pan.classList.add('on');const a=3+(Math.random()*6|0),b=6+(Math.random()*4|0),ok=a*b;
 const o=[...new Set([ok,ok+a,ok-b,ok+7,ok+3])].slice(0,4).sort(()=>Math.random()-.5);
 caja.innerHTML=`<h1>Solo papás</h1><p>¿Cuánto es ${a} × ${b}?</p><div class="fila" id="cuenta">${o.map(n=>`<button class="b" data-n="${n}">${n}</button>`).join('')}</div><button class="b" id="vol">Volver al juego</button>`;
 caja.querySelectorAll('[data-n]').forEach(q=>q.onclick=()=>+q.dataset.n===ok?panel():cierraPapas());caja.querySelector('#vol').onclick=cierraPapas}
function panel(){const min=Math.floor(USO.s/60);
 caja.innerHTML=`<h1>Para papás</h1><p>Hoy han jugado ${min} min.</p>
 <h2>Tiempo de juego por día</h2><div class="fila" id="lim">${[[0,'Sin límite'],[15,'15 min'],[30,'30 min'],[45,'45 min'],[60,'1 hora']].map(l=>`<button class="b ${CFG.lim===l[0]?'on':''}" data-l="${l[0]}">${l[1]}</button>`).join('')}<button class="b" id="mas">Empezar de cero el tiempo de hoy</button></div>
 <h2>Sonido</h2><div class="fila"><label for="mus">Música</label><input id="mus" type="range" min="0" max="1" step=".05" value="${CFG.mus}"></div><div class="fila"><label for="efe">Efectos</label><input id="efe" type="range" min="0" max="1" step=".05" value="${CFG.efe}"></div>
 <div class="fila"><label>Voz</label><button class="b ${CFG.voz?'on':''}" id="voz">${CFG.voz?'Encendida':'Apagada'}</button></div>
 <div class="fila"><label>Inglés</label><button class="b ${CFG.ing?'on':''}" id="ing">${CFG.ing?'En todos los juegos':'Solo en el juego de inglés'}</button></div>
 <h2>Dificultad</h2><p>Sube y baja sola según cómo les va. Si quieres, ponla tú para todos los juegos:</p><div class="fila">${[[1,'3 años'],[2,'4 años'],[3,'5 años'],[4,'6 años']].map(l=>`<button class="b" data-d="${l[0]}">${l[1]}</button>`).join('')}</div>
 <h2>Graba tu voz</h2><p>Tus hijas te van a escuchar a ti en lugar de la voz del iPad. Se queda solo en este iPad, no se sube a internet.</p><p id="av" role="status"></p>
 ${Object.keys(FRASES).map(k=>`<div class="voz"><span>${FRASES[k]}</span><button class="b" data-g="${k}">Grabar</button><button class="b" data-o="${k}">Oír</button><button class="b" data-b="${k}" ${A.voces[k]?'':'disabled style="opacity:.4"'}>Borrar</button></div>`).join('')}
 <div class="fila" style="margin-top:20px"><button class="b ok" id="vol">Volver al juego</button></div>`;
 const $=q=>caja.querySelector(q),av=t=>$('#av').textContent=t;
 caja.querySelectorAll('[data-l]').forEach(q=>q.onclick=()=>{CFG.lim=+q.dataset.l;guardaCfg();caja.querySelectorAll('[data-l]').forEach(z=>z.classList.toggle('on',z===q))});
 $('#mas').onclick=()=>{USO.s=0;guardaUso();$('p').textContent='Hoy han jugado 0 min.'};
 $('#mus').oninput=e=>{CFG.mus=+e.target.value;guardaCfg();A.vol()};$('#efe').oninput=e=>{CFG.efe=+e.target.value;guardaCfg();A.vol()};$('#efe').onchange=()=>A.toca();
 $('#voz').onclick=e=>{CFG.voz=!CFG.voz;guardaCfg();e.target.textContent=CFG.voz?'Encendida':'Apagada';e.target.classList.toggle('on',CFG.voz);if(!CFG.voz)A.calla()};
 $('#ing').onclick=e=>{CFG.ing=!CFG.ing;guardaCfg();e.target.textContent=CFG.ing?'En todos los juegos':'Solo en el juego de inglés';e.target.classList.toggle('on',CFG.ing)};
 caja.querySelectorAll('[data-d]').forEach(q=>q.onclick=()=>{['ingles','acertijos','contar','letras','formas','memoria'].forEach(k=>NV[k]={n:+q.dataset.d,r:0,m:0});try{localStorage.setItem('h_nivel',JSON.stringify(NV))}catch(e){}caja.querySelectorAll('[data-d]').forEach(z=>z.classList.toggle('on',z===q))});
 $('#vol').onclick=()=>{cierraPapas();if(esc==='dormir'&&(!CFG.lim||USO.s<CFG.lim*60))ir('mapa')};
 caja.querySelectorAll('[data-o]').forEach(q=>q.onclick=()=>{const v=CFG.voz;CFG.voz=true;A.di(q.dataset.o);CFG.voz=v});
 caja.querySelectorAll('[data-b]').forEach(q=>q.onclick=async()=>{try{await A.guardaVoz(q.dataset.b,null);q.disabled=true;q.style.opacity=.4;av('Borrada. Se usará la voz del iPad.')}catch(e){av('No se pudo borrar.')}});
 caja.querySelectorAll('[data-g]').forEach(q=>q.onclick=async()=>{if(recA){recA.stop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder){av('Este navegador no deja grabar.');return}
  A.calla();let st;A.sesion('play-and-record');if(A.m)A.m.gain.value=0;
  const vuelve=()=>{if(st)st.getTracks().forEach(t=>t.stop());A.sesion('playback');A.vol();recA=null;q.textContent='Grabar';q.classList.remove('rec')};
  try{st=await navigator.mediaDevices.getUserMedia({audio:true});const r=new MediaRecorder(st),ch=[];r.ondataavailable=e=>ch.push(e.data);
   r.onstop=async()=>{vuelve();try{const ab=await new Blob(ch,{type:r.mimeType}).arrayBuffer();await A.guardaVoz(q.dataset.g,ab);const b=caja.querySelector(`[data-b="${q.dataset.g}"]`);if(b){b.disabled=false;b.style.opacity=1;av('¡Guardada! Toca Oír para escucharla.')}}catch(e){if($('#av'))av('No se pudo guardar. Intenta otra vez.')}};
   recA=r;r.start();q.textContent='Parar';q.classList.add('rec');av('Grabando… di la frase y toca Parar.');setTimeout(()=>{if(recA===r)r.stop()},7000)}
  catch(e){vuelve();av('No hay permiso para el micrófono. Actívalo en Ajustes y vuelve a intentar.')}})}
