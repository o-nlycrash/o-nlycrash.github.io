import fs from 'node:fs';
const s = fs.readFileSync(new URL('./worker.js', import.meta.url), 'utf8');
const { CC, PLANO, EPLANO } = new Function(s.slice(s.indexOf('const CC ='), s.indexOf('async function plano(')) + ';return{CC,PLANO,EPLANO}')();
const clave = process.env.CLAVE.replace(/\s/g, '');
for (const [m, effort, th] of [['claude-sonnet-5-6', 'low', true], ['claude-sonnet-5-6', 'medium', true], ['claude-haiku-5-5', 'medium', false]])
  await Promise.all(['robot', 'avion', 'elefante', 'unicornio', 'mariposa', 'escuela', 'dinosaurio', 'zapato gigante'].map(async q => {
    const t = Date.now(), b = { model: m, max_tokens: 6000, system: PLANO, output_config: { effort, format: { type: 'json_schema', schema: EPLANO } }, messages: [{ role: 'user', content: q }] }; if (th) b.thinking = { type: 'disabled' };
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': clave, 'anthropic-version': '2023-06-01' }, body: JSON.stringify(b) }), x = await r.json();
    if (!r.ok) return console.log('DISENO', m, effort, q, r.status, x.error.message);
    const c = JSON.parse(x.content.map(c => c.text || '').join('')).cajas.map(q => [CC.indexOf(q.c), q.x, q.y, q.z, q.a, q.h, q.f]); console.log('DISENO', m, effort, th, q.replace(' ', '_'), Date.now() - t, x.usage.output_tokens, JSON.stringify(c)); }));
