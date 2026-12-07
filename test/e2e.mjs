// Prueba de extremo a extremo contra `wrangler dev` + el mock de Anthropic.
const B = 'http://localhost:8787/api';
let token = ''; let fails = 0;
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) fails++; };
async function call(path, method = 'GET', body, raw) {
  const r = await fetch(B + path, { method, headers: { ...(body && !raw ? { 'content-type': 'application/json' } : {}), ...(token ? { authorization: 'Bearer ' + token } : {}) }, body: raw ? body : body ? JSON.stringify(body) : undefined });
  const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = t; }
  return { status: r.status, data: j };
}

ok((await call('/bootstrap')).status === 401, 'sin sesión → 401');
ok((await call('/login', 'POST', { password: 'mala' })).status === 401, 'contraseña mala → 401');
const lg = await call('/login', 'POST', { password: 'clave-prueba' }); token = lg.data.token;
ok(lg.status === 200 && token, 'login correcto');
const fake = token.split('.')[0] + '.firmafalsa';
ok((await fetch(B + '/bootstrap', { headers: { authorization: 'Bearer ' + fake } })).status === 401, 'token falsificado → 401');

const boot = await call('/bootstrap');
ok(boot.data.projects.some((p) => p.id === 'ciudad-onlycrash'), 'proyecto Ciudad OnlyCrash creado de inicio');
ok(boot.data.settings.approval_required.includes('github_merge_pr'), 'aprobaciones mínimas presentes');

// Intento de quitar las aprobaciones obligatorias desde Ajustes
await call('/settings', 'PUT', { approval_required: [], daily_limit_usd: 2 });
const s2 = (await call('/bootstrap')).data.settings;
ok(s2.approval_required.includes('github_write_main') && s2.daily_limit_usd === 2, 'las aprobaciones obligatorias no se pueden quitar');

const fd = new FormData(); fd.append('file', new Blob(['hola']), 'subido.txt');
const up = await call('/upload', 'POST', fd, true);
ok(up.data.id === 'file_up1', 'subida de archivo a Files API');

const conv = (await call('/conversations', 'POST', { project_id: 'ciudad-onlycrash' })).data.id;
await call(`/conversations/${conv}/message`, 'POST', { text: 'Revisa el repo y hazme un xlsx', files: [{ ...up.data }] });

let r = await call(`/conversations/${conv}/step`, 'POST');
ok(r.data.done === false && r.data.cost > 0, `paso 1 (herramientas de lectura) costo $${r.data.cost?.toFixed(4)}`);
let c = (await call(`/conversations/${conv}`)).data;
const res1 = c.messages.at(-1).content;
ok(res1.length === 2 && res1.every((b) => b.type === 'tool_result'), 'resultados de herramientas guardados');
console.log('   github_list_files →', String(res1[0].content).slice(0, 120).replace(/\n/g, ' | '));
console.log('   github_grep →', String(res1[1].content).slice(0, 120).replace(/\n/g, ' | '));
ok(c.messages[0].content.some((b) => b.type === 'container_upload'), 'archivo adjunto enviado como container_upload');

r = await call(`/conversations/${conv}/step`, 'POST');
ok(r.data.done && r.data.awaiting?.waiting?.[0]?.name === 'github_write_file', 'escribir en main pide aprobación');
c = (await call(`/conversations/${conv}`)).data;
ok(c.conversation.status === 'awaiting_approval', 'conversación en espera de aprobación');
r = await call(`/conversations/${conv}/step`, 'POST');
ok(r.data.done && r.data.awaiting, 'step no avanza mientras espera aprobación');
await call(`/conversations/${conv}/approve`, 'POST', { approve: false });
c = (await call(`/conversations/${conv}`)).data;
const res2 = c.messages.at(-1).content;
ok(res2[0].content.startsWith('Guardado en memoria') && /RECHAZÓ/.test(res2[1].content), 'memoria guardada y escritura rechazada');

r = await call(`/conversations/${conv}/step`, 'POST'); ok(r.data.done === false && r.data.stop_reason === 'pause_turn', 'pause_turn continúa');
r = await call(`/conversations/${conv}/step`, 'POST'); ok(r.data.done === false, 'paso con código + informe');
r = await call(`/conversations/${conv}/step`, 'POST'); ok(r.data.done === true && r.data.stop_reason === 'end_turn', 'tarea terminada');
c = (await call(`/conversations/${conv}`)).data;
ok(c.files.some((f) => f.filename === 'gastos.xlsx'), 'archivo generado registrado');
ok(c.conversation.summary.includes('gastos.xlsx'), 'resumen de tarea guardado');
ok(c.conversation.container_id === 'container_abc', 'container reutilizable guardado');
const roles = c.messages.map((m) => m.role).join(',');
ok(!/assistant,assistant|user,user/.test(roles), 'roles alternados en la base: ' + roles);
const dl = await fetch(B + '/files/file_test123', { headers: { authorization: 'Bearer ' + token } });
ok(dl.status === 200 && (await dl.text()) === 'XLSX!' && /gastos\.xlsx/.test(dl.headers.get('content-disposition')), 'descarga de archivo generado');

const mem = (await call('/memory?project=ciudad-onlycrash')).data.memory;
ok(mem.some((m) => m.content.includes('D1')), 'memoria visible en el panel');
const usage = (await call('/usage')).data;
ok(usage.spend.total > 0 && usage.models.length, `gasto registrado: $${usage.spend.total.toFixed(4)}`);
const logs = (await call('/logs')).data.logs;
ok(logs.some((l) => l.action === 'rechazado') && logs.some((l) => l.action === 'github_list_files'), 'registro de acciones');

// Tope diario: subir el gasto artificialmente bajando el tope
await call('/settings', 'PUT', { daily_limit_usd: 0.0001 });
await call(`/conversations/${conv}/message`, 'POST', { text: 'otra cosa' });
r = await call(`/conversations/${conv}/step`, 'POST');
ok(r.data.done && /Tope diario/.test(r.data.notice || ''), 'el tope diario detiene al agente');
await call('/settings', 'PUT', { daily_limit_usd: 3 });

const prob = await (await fetch('http://127.0.0.1:8788/__problems')).json();
ok(prob.problems.length === 0, `peticiones a Claude válidas (${prob.calls} llamadas) ${prob.problems.join('; ')}`);
console.log(fails ? `\n${fails} FALLOS` : '\nTODO OK');
process.exit(fails ? 1 : 0);
