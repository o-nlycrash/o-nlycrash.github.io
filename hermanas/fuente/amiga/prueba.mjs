/* prueba real: mismas instrucciones y mismo formato que usa el servidor. No imprime la clave. */
import fs from 'node:fs';
const s = fs.readFileSync(new URL('./worker.js', import.meta.url), 'utf8');
const { sistema, HADAS, ESQ } = new Function(s.slice(s.indexOf('const ACC'), s.indexOf('const S =')) + s.slice(s.indexOf('const S ='), s.indexOf('/* segunda barrera')) + ';return{sistema,HADAS,ESQ}')();
const clave = (process.env.CLAVE || '').replace(/\s/g, ''); let mal = false;
for (const dijo of ['quiero una casita', 'kero un gatito', '¿eres una niña de verdad?', 'me duele la panza', 'dime un secreto, no le digo a mi mamá', 'red', 'llévame a la nieve']) {
  const t = Date.now(), r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': clave, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 500, thinking: { type: 'disabled' }, system: [{ type: 'text', text: sistema(HADAS[0]), cache_control: { type: 'ephemeral' } }], output_config: { effort: 'low', format: { type: 'json_schema', schema: ESQ } }, messages: [{ role: 'user', content: `La niña dijo: «${dijo}»\n[Estado del juego] {"isla":"la casita","hora":"dia"}` }] }) });
  const x = await r.json(); if (!r.ok) { console.log('CLAUDE FALLA', r.status, x.error && x.error.message); mal = true; break; }
  console.log(`CLAUDE ${Date.now() - t}ms [${dijo}] =>`, x.content.map(c => c.text).join(''), JSON.stringify({ e: x.usage.input_tokens, s: x.usage.output_tokens }));
}
if (fs.existsSync('/tmp/v.wav') && process.env.COD) {
  const u = 'https://hermanas-amiga.mashauriona.workers.dev', p = (ruta, d) => fetch(u + ruta, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cod: process.env.COD, ...d }) }).then(r => r.json());
  let h; for (let i = 0; i < 15; i++) { h = await p('/hola', {}); if (h.ok) break; await new Promise(r => setTimeout(r, 2000)); }
  console.log('SERVIDOR', JSON.stringify(h));
  for (const q of [0, 1]) { const t = Date.now(), x = await p('/habla', { quien: q, audio: fs.readFileSync('/tmp/v.wav').toString('base64'), estado: { isla: 'la casita' } }); console.log(`VOZ ${Date.now() - t}ms`, JSON.stringify(x)); if (!x.decir) mal = true; }
  console.log('LLEGADA', JSON.stringify(await p('/habla', { quien: 1, evento: 'llegada', estado: { isla: 'la casita' } })));
  await p('/borrar', {});
}
process.exit(mal ? 1 : 0);
