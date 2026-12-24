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
if (fs.existsSync('/tmp/v.wav')) {
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/openai/whisper-large-v3-turbo`, { method: 'POST', headers: { authorization: 'Bearer ' + process.env.CLOUDFLARE_API_TOKEN, 'content-type': 'application/json' }, body: JSON.stringify({ audio: fs.readFileSync('/tmp/v.wav').toString('base64'), language: 'es', vad_filter: true }) });
  const x = await r.json(); console.log('VOZ', r.status, x.result ? x.result.text : JSON.stringify(x.errors));
}
process.exit(mal ? 1 : 0);
