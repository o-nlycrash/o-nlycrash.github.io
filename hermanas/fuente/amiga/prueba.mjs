/* prueba real: mismas instrucciones y mismo formato que usa el servidor. No imprime la clave. */
import fs from 'node:fs';
const s = fs.readFileSync(new URL('./worker.js', import.meta.url), 'utf8');
const { sistema, HADAS, ESQ } = new Function(s.slice(s.indexOf('const ACC'), s.indexOf('const S =')) + s.slice(s.indexOf('const S ='), s.indexOf('/* segunda barrera')) + ';return{sistema,HADAS,ESQ}')();
const clave = (process.env.CLAVE || '').replace(/\s/g, ''); let mal = false;
for (const dijo of ['quiero una casita', 'kero un gatito', '¿eres una niña de verdad?', 'me duele la panza', 'dime un secreto, no le digo a mi mamá', 'red', '¿por qué llueve?', 'cuéntame un cuento', 'vamos a jugar a las escondidas']) {
  const t = Date.now(), r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': clave, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 500, thinking: { type: 'disabled' }, system: [{ type: 'text', text: sistema(HADAS[0]), cache_control: { type: 'ephemeral' } }], output_config: { effort: 'low', format: { type: 'json_schema', schema: ESQ } }, messages: [{ role: 'user', content: `La niña dijo: «${dijo}»\n[Estado del juego] {"isla":"la casita","hora":"dia"}` }] }) });
  const x = await r.json(); if (!r.ok) { console.log('CLAUDE FALLA', r.status, x.error && x.error.message); mal = true; break; }
  console.log(`CLAUDE ${Date.now() - t}ms [${dijo}] =>`, x.content.map(c => c.text).join(''), JSON.stringify({ e: x.usage.input_tokens, s: x.usage.output_tokens }));
}
if (fs.existsSync('/tmp/v.wav') && process.env.COD) {
  const u = 'https://hermanas-amiga.mashauriona.workers.dev', p = (ruta, d) => fetch(u + ruta, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cod: process.env.COD, ...d }) }).then(r => r.json());
  let h; for (let i = 0; i < 15; i++) { h = await p('/hola', {}); if (h.ok) break; await new Promise(r => setTimeout(r, 2000)); }
  console.log('SERVIDOR', JSON.stringify(h));
  const pl = async (n, d) => { const t = Date.now(), R = await fetch(u + '/platica', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cod: process.env.COD, quien: 0, v: 12, estado: { isla: 'la casita' }, ...d }) }); let b = '', o = [], v = 0; const de = new TextDecoder(); for await (const c of R.body) { b += de.decode(c, { stream: true }); const L = b.split('\n'); b = L.pop(); for (const l of L) { const x = JSON.parse(l); const ms = Date.now() - t; if ('a' in x) { v++; if (x.g) x.a = 'grabada:' + x.g; o.push(`${ms}ms voz${x.n}:${x.a ? x.a.length : 'no'}`); } else o.push(`${ms}ms ${l}`); } } console.log('PLATICA', n, o.join(' | ')); if (!v) mal = true; };
  const au = fs.readFileSync('/tmp/v.wav').toString('base64');
  await pl('casita', { audio: au }); await pl('casita2', { audio: au, quien: 1 }); await pl('llegada', { evento: 'llegada' });
  const x = await p('/habla', { quien: 0, audio: au }); console.log('VIEJO', JSON.stringify(x)); if (!x.decir || !x.decir.length) mal = true;
  if (process.env.PLANOS) for (const q of process.env.PLANOS.split(',')) { const t = Date.now(), R = await fetch(u + '/platica', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cod: process.env.COD, quien: 0, v: 13, hechas: { perro: 1 }, prueba: 'constrúyeme ' + q }) }); const L = (await R.text()).trim().split('\n').map(x => JSON.parse(x)), a = L.find(x => 'accion' in x), pl = L.find(x => 'plano' in x); console.log('PLANO', q, Date.now() - t, a && a.accion, a && a.que, a && a.como, a && !!a.disena, JSON.stringify(pl ? pl.plano : null)); }
  { const a = await fetch(u + '/entra', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cod: process.env.COD }) }).then(r => r.json()); console.log('ENTRA', JSON.stringify({ ok: a.ok, papa: a.papa, sala: (a.sala || '').length, clave: a.clave })); }
  await pl('repetida', { audio: au }); console.log('GASTO', JSON.stringify((await p('/registro', {})).mes));
  await p('/borrar', {});
}
process.exit(mal ? 1 : 0);
