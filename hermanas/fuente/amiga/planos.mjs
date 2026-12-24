import fs from 'node:fs';
const s = fs.readFileSync(new URL('./worker.js', import.meta.url), 'utf8');
const { CC, PLANO, EPLANO } = new Function(s.slice(s.indexOf('const CC ='), s.indexOf('async function plano(')) + ';return{CC,PLANO,EPLANO}')();
const clave = process.env.CLAVE.replace(/\s/g, '');
const L = 'carro,tren,perro,gato,conejo,vaca,caballo,leon,jirafa,oso,pato,pollito,pez,ballena,delfin,tortuga,rana,pinguino,dragon amigable,princesa,corona,helado,pizza,hamburguesa,manzana,fresa,arbol de navidad,regalo,estrella,luna,sol,flor,cama,sofa,tienda,hospital,granja,puente,carrusel,camion,bicicleta,autobus,helicoptero,submarino,nave espacial,carroza de princesa,casa de munecas,casa del arbol,hada,sirena,caracol,abeja,pulpo,cangrejo,tigre,mono,carrito de helados,telefono,piano'.split(',');
let i = 0; const uno = async () => { while (i < L.length) { const q = L[i++], t = Date.now(); try {
  const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': clave, 'anthropic-version': '2023-06-01' }, body: JSON.stringify({ model: 'claude-sonnet-5-6', max_tokens: 8000, system: [{ type: 'text', text: PLANO, cache_control: { type: 'ephemeral' } }], output_config: { effort: 'low', format: { type: 'json_schema', schema: EPLANO } }, messages: [{ role: 'user', content: q }] }) }), x = await r.json();
  if (!r.ok) { console.log('DISENO', q, r.status, x.error.message); continue; }
  const c = JSON.parse(x.content.map(c => c.text || '').join('')).cajas.map(q => [CC.indexOf(q.c), q.x, q.y, q.z, q.a, q.h, q.f]); console.log('DISENO claude-sonnet-5-6 low false', q.replaceAll(' ', '_'), Date.now() - t, x.usage.output_tokens, JSON.stringify(c)); } catch (e) { console.log('DISENO', q, String(e)); } } };
await Promise.all(Array.from({ length: 6 }, uno));
