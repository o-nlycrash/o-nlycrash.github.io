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
 <h2>Fluidez en este iPad</h2><p>${Object.entries(FLU).filter(a=>a[1].n>90).map(([k,f])=>`${k==='cubos'?'Mundo de Cubos':k}: ${Math.round(1000*f.n/f.s)} cuadros por segundo, ${Math.round(f.l*1000/f.n)/10}% con tirón, el peor de ${Math.round(f.p)} ms`).join('<br>')||'Juega un rato y vuelve aquí para ver la medición.'}<br>Calidad: ${4-CAL} de 4 · pantalla ${innerWidth}×${innerHeight} · versión 15</p>
 <h2>La hadita</h2><p>Cada niña tiene su hadita (Lila y Mimi). Es una amiga de computadora que juega con ellas, las oye y les enseña inglés. Los iPads entran solos: con el mismo Wi-Fi caen en el mismo mundo. El código de papá solo sirve para leer aquí lo que hablaron.</p>
 <div class="fila"><span id="hs" role="status" style="font-size:16px;font-weight:700"></span></div><div class="fila" id="hb"></div><div id="hl" style="font-size:15px;line-height:1.45;max-height:300px;overflow:auto;-webkit-overflow-scrolling:touch"></div>
 <h2>Otros juegos</h2><div class="fila"><button class="b ${CFG.todos?'on':''}" id="tod">${CFG.todos?'Se ven todos los juegos':'Solo el mundo de cubos'}</button></div>
 <h2>Tiempo de juego por día</h2><div class="fila" id="lim">${[[0,'Sin límite'],[15,'15 min'],[30,'30 min'],[45,'45 min'],[60,'1 hora']].map(l=>`<button class="b ${CFG.lim===l[0]?'on':''}" data-l="${l[0]}">${l[1]}</button>`).join('')}<button class="b" id="mas">Empezar de cero el tiempo de hoy</button></div>
 <h2>Sonido</h2><div class="fila"><label for="mus">Música</label><input id="mus" type="range" min="0" max="1" step=".05" value="${CFG.mus}"></div><div class="fila"><label for="efe">Efectos</label><input id="efe" type="range" min="0" max="1" step=".05" value="${CFG.efe}"></div>
 <div class="fila"><label>Voz</label><button class="b ${CFG.voz?'on':''}" id="voz">${CFG.voz?'Encendida':'Apagada'}</button></div>
 <div class="fila"><label>Inglés</label><button class="b ${CFG.ing?'on':''}" id="ing">${CFG.ing?'En todos los juegos':'Solo en el juego de inglés'}</button></div>
 <h2>Jugar con otro iPad</h2><p>Los iPads que pongan el mismo código juegan juntos: se ven en el mapa y construyen en el mismo Mundo de Cubos. Necesitan internet. Nadie más puede entrar sin el código; no hay chat ni nombres.</p>
 <div class="fila"><span id="rs" role="status" style="font-size:16px;font-weight:700"></span></div><div class="fila" id="rb"></div>
 <div class="fila"><label>Aquí juega</label>${[[0,'La niña 1 (izquierda)'],[1,'La niña 2 (derecha)'],[2,'Las dos']].map(l=>`<button class="b ${YO()===l[0]?'on':''}" data-y="${l[0]}">${l[1]}</button>`).join('')}</div>
 <h2>Mundo de Cubos</h2><div class="fila"><label>Monstruitos</label><button class="b ${CFG.mon===false?'':'on'}" id="mon">${CFG.mon===false?'No salen':'Sí salen'}</button></div><div class="fila"><label>Campo grande</label><button class="b" id="cam">Dejarlo vacío otra vez</button></div><p id="camt" role="status">Borra lo construido en el campo, para tener espacio. Las islas no se tocan.</p>
 <h2>Dificultad</h2><p>Sube y baja sola según cómo les va. Si quieres, ponla tú para todos los juegos:</p><div class="fila">${[[1,'3 años'],[2,'4 años'],[3,'5 años'],[4,'6 años']].map(l=>`<button class="b" data-d="${l[0]}">${l[1]}</button>`).join('')}</div>
 <h2>Graba tu voz</h2><p>Tus hijas te van a escuchar a ti en lugar de la voz del iPad. Se queda solo en este iPad, no se sube a internet.</p><p id="av" role="status"></p>
 ${Object.keys(FRASES).map(k=>`<div class="voz"><span>${FRASES[k]}</span><button class="b" data-g="${k}">Grabar</button><button class="b" data-o="${k}">Oír</button><button class="b" data-b="${k}" ${A.voces[k]?'':'disabled style="opacity:.4"'}>Borrar</button></div>`).join('')}
 <div class="fila" style="margin-top:20px"><button class="b ok" id="vol">Volver al juego</button></div>`;
 const $=q=>caja.querySelector(q),av=t=>$('#av').textContent=t;
 caja.querySelectorAll('[data-l]').forEach(q=>q.onclick=()=>{CFG.lim=+q.dataset.l;guardaCfg();caja.querySelectorAll('[data-l]').forEach(z=>z.classList.toggle('on',z===q))});
 $('#mas').onclick=()=>{USO.s=0;guardaUso();$('p').textContent='Hoy han jugado 0 min.'};
 $('#mus').oninput=e=>{CFG.mus=+e.target.value;guardaCfg();A.vol()};$('#efe').oninput=e=>{CFG.efe=+e.target.value;guardaCfg();A.vol()};$('#efe').onchange=()=>A.toca();
 $('#voz').onclick=e=>{CFG.voz=!CFG.voz;guardaCfg();e.target.textContent=CFG.voz?'Encendida':'Apagada';e.target.classList.toggle('on',CFG.voz);if(!CFG.voz)A.calla()};
 caja.querySelectorAll('[data-y]').forEach(q=>q.onclick=()=>{CFG.yo=+q.dataset.y;guardaCfg();caja.querySelectorAll('[data-y]').forEach(z=>z.classList.toggle('on',z===q))});
 $('#tod').onclick=e=>{CFG.todos=!CFG.todos;guardaCfg();e.target.textContent=CFG.todos?'Se ven todos los juegos':'Solo el mundo de cubos';e.target.classList.toggle('on',!!CFG.todos)};
 panelHada($);
 $('#cam').onclick=e=>{const b=e.target;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Seguro? Toca otra vez';return}delete b.dataset.s;b.textContent='Dejarlo vacío otra vez';const n=window.CUB?CUB.limpiaCampo():0;$('#camt').textContent=n?'Listo, el campo quedó vacío.':'El campo ya estaba vacío.'};
 $('#mon').onclick=e=>{CFG.mon=CFG.mon===false;guardaCfg();e.target.textContent=CFG.mon?'Sí salen':'No salen';e.target.classList.toggle('on',CFG.mon)};
 const red=()=>{if(!$('#rs'))return;const on=RED.on||RED.cod;$('#rs').textContent=RED.estado==='apagado'?'Sin conectar':RED.estado+(RED.on?' · Código: '+RED.cod+' · Otros iPads ahora: '+RED.vivos().length:'');const b=$('#rb');if(b.dataset.on===String(!!on))return;b.dataset.on=!!on;
  b.innerHTML=on?'<button class="b" id="roff">Desconectar este iPad</button>':'<button class="b ok" id="rnew">Crear código</button><span>o</span><input id="rcod" aria-label="Código del otro iPad" placeholder="Código del otro iPad" maxlength="9" autocapitalize="characters" autocomplete="off" autocorrect="off" style="font:inherit;font-size:18px;padding:10px 12px;border:2px solid #cbbdf0;border-radius:14px;width:230px;text-transform:uppercase;-webkit-user-select:text;user-select:text"><button class="b" id="rcon">Conectar</button>';
  if(on)$('#roff').onclick=()=>RED.apaga().then(red);else{$('#rnew').onclick=()=>RED.conecta(RED.nuevo(),true).then(red);$('#rcon').onclick=()=>RED.conecta($('#rcod').value,false).then(red)}};
 RED.alCambiar=red;red();clearInterval(window.tRed);window.tRed=setInterval(red,2000);
 $('#ing').onclick=e=>{CFG.ing=!CFG.ing;guardaCfg();e.target.textContent=CFG.ing?'En todos los juegos':'Solo en el juego de inglés';e.target.classList.toggle('on',CFG.ing)};
 caja.querySelectorAll('[data-d]').forEach(q=>q.onclick=()=>{['ingles','acertijos','contar','letras','formas','memoria'].forEach(k=>NV[k]={n:+q.dataset.d,r:0,m:0});try{localStorage.setItem('h_nivel',JSON.stringify(NV))}catch(e){}caja.querySelectorAll('[data-d]').forEach(z=>z.classList.toggle('on',z===q))});
 $('#vol').onclick=()=>{cierraPapas();if(esc==='dormir'&&(!CFG.lim||USO.s<CFG.lim*60))ir(CASAP())};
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

/* seccion de la hadita: codigo, prueba de microfono y lo que se ha hablado */
function panelHada($){const ET={apagada:'Conectando…',lista:'Conectada: ya oye y contesta.',sinclave:'Falta la clave de Claude o saldo.',codigo:'Ese código no es correcto.',red:'Sin conexión con la hadita. Se intenta sola cada rato.',casas:'Ya hay demasiadas casas registradas. Entra con tu código de papá y toca "Olvidar casas".'},T_=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const BT=(id,t)=>`<button class="b" id="${id}">${t}</button>`,seg=(b,f)=>{b.onclick=async()=>{if(b.dataset.s)f();else{b.dataset.s=1;b.textContent='¿Seguro? Toca otra vez'}}};
 const pinta=()=>{if(!$('#hs'))return;$('#hs').textContent=ET[AMIGA.est]||'';$('#hb').innerHTML=BT('hm','Probar micrófono')+(AMIGA.papa?BT('hv','Ver lo que hablaron')+BT('ho','Olvidar casas')+BT('hq','Quitar mi código'):'<input id="hc" aria-label="Código de papá" placeholder="Código de papá" maxlength="14" autocapitalize="characters" autocomplete="off" autocorrect="off" style="font:inherit;font-size:18px;padding:10px 12px;border:2px solid #cbbdf0;border-radius:14px;width:220px;text-transform:uppercase;-webkit-user-select:text;user-select:text"><button class="b ok" id="hg">Guardar</button>');
  $('#hm').onclick=async()=>{$('#hs').textContent='Di algo…';window.PAUSA=false;const a=await AMIGA.oye(v=>{if($('#hs'))$('#hs').textContent='Te oigo: '+'●'.repeat(1+Math.round(v*12))});window.PAUSA=true;if($('#hs'))$('#hs').textContent=a&&a.permiso?'Falta el permiso del micrófono. Actívalo en Ajustes > Safari o Ajustes > Apps.':(a?'¡El micrófono funciona!':'No se oyó nada. Intenta otra vez.')+(AMIGA.dx?` (volumen ${Math.round(AMIGA.dx.mx*1000)}, voz ${AMIGA.dx.hab.toFixed(1)} s, modo ${AMIGA.dx.md+1}${AMIGA.dx.err?', '+AMIGA.dx.err:''})`:'')};
  if(!AMIGA.papa){$('#hg').onclick=async()=>{$('#hs').textContent='Revisando…';const e=await AMIGA.pon($('#hc').value);pinta();if($('#hs'))$('#hs').textContent=ET[e]};return}
  $('#hq').onclick=async()=>{$('#hl').innerHTML='';await AMIGA.quita();pinta()};seg($('#ho'),async()=>{await AMIGA.pide('/olvida',{});pinta();$('#hs').textContent='Listo. Cada casa se registra de nuevo al abrir el juego.'});
  $('#hv').onclick=async()=>{$('#hl').textContent='Cargando…';const r=await AMIGA.pide('/registro',{});if(!$('#hl'))return;if(r.error){$('#hl').textContent='No se pudo cargar. Revisa el internet.';return}
   $('#hl').innerHTML=`<p>Este mes: ${r.mes.n} turnos, cerca de $${r.mes.usd} de tu saldo de Claude y $${r.mes.voz||0} de voz en Cloudflare. Casas registradas: ${r.casas}. El texto se borra solo a los 14 días y no se guarda audio.</p>`+(r.gustos.length?`<p>Recuerda: ${r.gustos.map(q=>T_(q.g)+' ('+HADA[q.quien].n+')').join(', ')}.</p>`:'')+(r.l.length?r.l.map(q=>`<div style="padding:8px 0;border-top:1px solid #e6dcfa">${q.aviso?`<div style="background:#ffe3e3;border-radius:10px;padding:6px 10px;margin-bottom:4px"><b>Para papá:</b> ${T_(q.aviso)}</div>`:''}<small>${new Date(q.t).toLocaleString('es-MX',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}${q.casa?' · casa '+q.casa:' · tu aparato'}</small><br><b>${q.quien?'Niña 2':'Niña 1'}:</b> ${T_(q.nina)}<br><b>${HADA[q.quien].n}:</b> ${T_(q.hada)}</div>`).join('')+'<button class="b" id="hx" style="margin-top:10px">Borrar todo</button>':'<p>Todavía no han platicado.</p>');
   if($('#hx'))seg($('#hx'),async()=>{await AMIGA.pide('/borrar',{});$('#hl').textContent='Borrado.'})}};
 pinta();AMIGA.revisa().then(pinta)}
