'use strict';
const $ = (s) => document.querySelector(s);
const S = { data: null, project: localStorage.getItem('oc_project') || 'ciudad-onlycrash', conv: null, convData: null, running: false, stopReq: false, attachments: [], token: localStorage.getItem('oc_token') || '' };

// ---------- API ----------
async function api(path, opts = {}) {
  const headers = { ...(opts.body && !(opts.body instanceof FormData) ? { 'content-type': 'application/json' } : {}), ...(S.token ? { authorization: 'Bearer ' + S.token } : {}) };
  const res = await fetch('/api' + path, { method: opts.method || 'GET', headers, credentials: 'same-origin',
    body: opts.body instanceof FormData ? opts.body : opts.body ? JSON.stringify(opts.body) : undefined });
  let data = {}; try { data = await res.json(); } catch {}
  if (res.status === 401 && path !== '/login') { showLogin(); throw new Error('No autorizado'); }
  if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
  return data;
}

// ---------- Markdown mínimo y seguro ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function inline(t) {
  return t.replace(/`([^`]+)`/g, (_, c) => `<code>${c}</code>`)
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
}
function md(src) {
  const parts = String(src || '').split(/```(\w*)\n?([\s\S]*?)```/g);
  let html = '';
  for (let i = 0; i < parts.length; i += 3) {
    html += mdBlock(esc(parts[i]));
    if (parts[i + 2] !== undefined) html += `<pre><button class="copy">copiar</button><code>${esc(parts[i + 2])}</code></pre>`;
  }
  return html;
}
function mdBlock(t) {
  const lines = t.split('\n'); let out = '', list = null, table = [];
  const flushList = () => { if (list) { out += `</${list}>`; list = null; } };
  const flushTable = () => {
    if (!table.length) return;
    const rows = table.filter((r) => !/^\|?\s*:?-{2,}/.test(r));
    out += '<table>' + rows.map((r, i) => '<tr>' + r.replace(/^\||\|$/g, '').split('|').map((c) => `<${i ? 'td' : 'th'}>${inline(c.trim())}</${i ? 'td' : 'th'}>`).join('') + '</tr>').join('') + '</table>';
    table = [];
  };
  for (const l of lines) {
    if (/^\s*\|.*\|\s*$/.test(l)) { flushList(); table.push(l.trim()); continue; } else flushTable();
    let m;
    if ((m = l.match(/^(#{1,4})\s+(.*)/))) { flushList(); out += `<h3>${inline(m[2])}</h3>`; }
    else if ((m = l.match(/^\s*[-*•]\s+(.*)/))) { if (list !== 'ul') { flushList(); out += '<ul>'; list = 'ul'; } out += `<li>${inline(m[1])}</li>`; }
    else if ((m = l.match(/^\s*\d+[.)]\s+(.*)/))) { if (list !== 'ol') { flushList(); out += '<ol>'; list = 'ol'; } out += `<li>${inline(m[1])}</li>`; }
    else if (!l.trim()) flushList();
    else { flushList(); out += `<p>${inline(l)}</p>`; }
  }
  flushList(); flushTable();
  return out;
}

// ---------- Login ----------
function showLogin() { $('#app').classList.add('hidden'); $('#login').classList.remove('hidden'); $('#pw').focus(); }
$('#loginForm').onsubmit = async (e) => {
  e.preventDefault(); $('#loginErr').textContent = '';
  try {
    const r = await api('/login', { method: 'POST', body: { password: $('#pw').value } });
    S.token = r.token; localStorage.setItem('oc_token', r.token);
    $('#pw').value = ''; boot();
  } catch (err) { $('#loginErr').textContent = err.message; }
};

// ---------- Arranque ----------
async function boot() {
  try { S.data = await api('/bootstrap'); } catch (e) { if (e.message !== 'No autorizado') alert(e.message); return; }
  $('#login').classList.add('hidden'); $('#app').classList.remove('hidden');
  if (!S.data.projects.find((p) => p.id === S.project)) S.project = S.data.projects[0]?.id || 'general';
  renderProjects(); renderConvs(); renderModels(); renderSpend(S.data.spend);
  if (!S.data.secrets.anthropic) notice('Falta la clave ANTHROPIC_API_KEY en Cloudflare.', true);
  const last = localStorage.getItem('oc_conv');
  if (last && S.data.conversations.find((c) => c.id === last)) openConv(last);
}
function renderProjects() {
  $('#projectSel').innerHTML = S.data.projects.map((p) => `<option value="${esc(p.id)}" ${p.id === S.project ? 'selected' : ''}>${esc(p.name)}</option>`).join('');
}
function renderModels() {
  const cur = S.convData?.conversation.model || S.data.settings.model;
  $('#modelSel').innerHTML = Object.entries(S.data.models).map(([k, v]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${esc(v.label)}</option>`).join('');
}
function renderConvs() {
  const list = S.data.conversations.filter((c) => c.project_id === S.project);
  $('#convList').innerHTML = list.map((c) => `<div class="conv ${c.id === S.conv ? 'active' : ''}" data-conv="${c.id}">
    <span class="t">${esc(c.title)}</span><span class="st">${c.status === 'running' ? '⏳' : c.status === 'awaiting_approval' ? '✋' : ''}</span></div>`).join('')
    || '<div class="note">Sin conversaciones en este proyecto.</div>';
}
function renderSpend(sp) {
  if (!sp) return;
  const b = $('#spendBadge'), s = S.data.settings;
  b.textContent = `$${sp.today.toFixed(2)} hoy`;
  b.className = 'badge' + (sp.today >= s.daily_limit_usd * 0.8 || sp.month >= s.monthly_limit_usd * 0.8 ? ' warn' : '') + (sp.today >= s.daily_limit_usd ? ' bad' : '');
  b.title = `Mes: $${sp.month.toFixed(2)} de $${s.monthly_limit_usd} · Total: $${sp.total.toFixed(2)}`;
}

// ---------- Conversaciones ----------
async function newConv() {
  const r = await api('/conversations', { method: 'POST', body: { project_id: S.project, model: $('#modelSel').value } });
  S.data.conversations.unshift({ id: r.id, project_id: S.project, title: 'Nueva conversación', status: 'idle' });
  await openConv(r.id);
  return r.id;
}
async function openConv(id) {
  S.conv = id; localStorage.setItem('oc_conv', id);
  S.convData = await api('/conversations/' + id);
  const c = S.convData.conversation;
  if (c.project_id !== S.project) { S.project = c.project_id; localStorage.setItem('oc_project', S.project); renderProjects(); }
  $('#convTitle').textContent = c.title;
  renderModels(); renderConvs(); renderMessages(); closeSide();
  if (c.status === 'running' && !S.running) runLoop();
}
async function refreshConv() {
  if (!S.conv) return;
  S.convData = await api('/conversations/' + S.conv);
  const c = S.convData.conversation;
  const item = S.data.conversations.find((x) => x.id === S.conv);
  if (item) Object.assign(item, { title: c.title, status: c.status, summary: c.summary, cost: c.cost });
  $('#convTitle').textContent = c.title;
  renderConvs(); renderMessages();
}

// ---------- Render de mensajes ----------
const TOOL_ICONS = { web_search: '🔎', web_fetch: '🌐', code_execution: '🧪', bash_code_execution: '🧪', text_editor_code_execution: '📝' };
function toolLabel(name, input = {}) {
  const i = input || {};
  const map = {
    web_search: `Buscando: ${i.query || ''}`, web_fetch: `Leyendo: ${i.url || ''}`,
    bash_code_execution: `Ejecutando: ${(i.command || '').slice(0, 90)}`, text_editor_code_execution: `${i.command || 'editar'} ${i.path || ''}`,
    code_execution: 'Ejecutando código',
    github_read_file: `Leyendo ${i.path} ${i.start_line ? `(${i.start_line}-${i.end_line || ''})` : ''}`, github_list_files: `Listando ${i.repo}/${i.path || ''}`,
    github_grep: `Buscando "${i.pattern}" en ${i.path}`, github_write_file: `Guardando ${i.path} en ${i.branch}`,
    github_create_branch: `Creando rama ${i.branch}`, github_create_pr: `Abriendo PR: ${i.title}`, github_merge_pr: `Fusionando PR #${i.number}`,
    github_delete_file: `Borrando ${i.path}`, github_compare: `Comparando ${i.base}...${i.head}`,
    memory_save: `Recordando: ${(i.content || '').slice(0, 80)}`, memory_search: `Buscando en memoria: ${i.query}`, task_report: 'Resumen de la tarea',
  };
  return (TOOL_ICONS[name] || '🔧') + ' ' + (map[name] || name);
}
function fileCards(obj, files) {
  const ids = []; (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.file_id === 'string') ids.push(o.file_id); Object.values(o).forEach(walk); })(obj);
  return [...new Set(ids)].map((id) => {
    const f = files.find((x) => x.id === id) || { filename: id };
    const icon = /\.(pdf)$/i.test(f.filename) ? '📕' : /\.(xlsx|csv)$/i.test(f.filename) ? '📊' : /\.(docx)$/i.test(f.filename) ? '📘' : /\.(png|jpe?g|gif|webp|svg)$/i.test(f.filename) ? '🖼️' : '📄';
    return `<a class="file-card" href="#" data-file="${esc(id)}" data-name="${esc(f.filename)}">${icon}<b>${esc(f.filename)}</b><span>Descargar</span></a>`;
  }).join('');
}
function resultText(r) {
  if (!r) return '';
  if (typeof r.content === 'string') return r.content;
  const c = r.content;
  if (Array.isArray(c)) return c.map((x) => x.text || x.url || JSON.stringify(x)).join('\n');
  if (c && typeof c === 'object') return [c.stdout, c.stderr, c.content && typeof c.content === 'string' ? c.content : '', c.error_code ? 'Error: ' + c.error_code : '', c.return_code ? `(código ${c.return_code})` : ''].filter(Boolean).join('\n') || JSON.stringify(c).slice(0, 3000);
  return '';
}
function renderMessages() {
  const { messages, files, conversation } = S.convData;
  $('#empty').classList.toggle('hidden', messages.length > 0);
  const results = {};
  for (const m of messages) for (const b of m.content) if (b.tool_use_id) results[b.tool_use_id] = b;
  let html = '';
  for (const m of messages) {
    if (m.role === 'user') {
      const txt = m.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n');
      const att = m.content.filter((b) => ['image', 'document', 'container_upload'].includes(b.type)).length;
      if (txt || att) html += `<div class="msg user">${att ? `<div class="cost-tag">📎 ${att} archivo(s)</div>` : ''}${md(txt)}</div>`;
      continue;
    }
    for (const b of m.content) {
      if (b.type === 'text' && b.text.trim()) html += `<div class="msg ai">${md(b.text)}</div>`;
      else if (b.type === 'tool_use' || b.type === 'server_tool_use') {
        const r = results[b.id];
        const st = !r ? '<span>⏳</span>' : r.is_error || r.content?.type?.includes('error') ? '<span class="bad">✗</span>' : '<span class="ok">✓</span>';
        let extra = '';
        if (r?.type === 'web_search_tool_result' && Array.isArray(r.content)) extra = `<div class="sources">${r.content.filter((x) => x.url).slice(0, 8).map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title || x.url)}</a>`).join('')}</div>`;
        const body = r && r.type !== 'web_search_tool_result' ? `<pre>${esc(resultText(r).slice(0, 6000))}</pre>` : '';
        html += `<details class="tool"><summary>${st} ${esc(toolLabel(b.name === 'bash_code_execution' || b.name === 'text_editor_code_execution' ? b.name : b.name, b.input))}</summary>
          <pre>${esc(JSON.stringify(b.input, null, 1).slice(0, 3000))}</pre>${body}</details>${extra}`;
        if (r) html += fileCards(r, files);
      }
    }
  }
  const p = conversation.pending;
  if (conversation.status === 'awaiting_approval' && p) {
    html += `<div class="approve"><h4>✋ Necesito tu aprobación</h4>${p.waiting.map((w) => `<div><b>${esc(toolLabel(w.name, w.input))}</b><pre>${esc(JSON.stringify(w.input, null, 1).slice(0, 2500))}</pre></div>`).join('')}
      <div class="row"><button class="no" data-act="reject">Rechazar</button><button class="yes" data-act="approve">Aprobar</button></div></div>`;
  }
  if (conversation.summary && conversation.status === 'idle') html += `<details class="tool"><summary>📋 Resumen de la tarea</summary><div class="msg ai">${md(conversation.summary)}</div></details>`;
  if (conversation.cost > 0) html += `<div class="cost-tag">Esta tarea: $${conversation.cost.toFixed(3)} · ${conversation.steps} pasos</div>`;
  $('#msgs').innerHTML = html;
  const ch = $('#chat'); ch.scrollTop = ch.scrollHeight;
}
function notice(text, error) {
  const d = document.createElement('div'); d.className = 'notice' + (error ? ' error' : ''); d.textContent = text;
  $('#msgs').appendChild(d); $('#chat').scrollTop = 1e9;
}

// ---------- Ciclo del agente ----------
function setRunning(on, text) {
  S.running = on; $('#status').classList.toggle('hidden', !on); $('#sendBtn').disabled = on;
  if (text) $('#statusText').textContent = text;
}
async function runLoop() {
  if (S.running) return;
  S.stopReq = false; setRunning(true, 'Pensando…');
  const id = S.conv;
  try {
    for (let i = 0; i < 200 && !S.stopReq && S.conv === id; i++) {
      const r = await api(`/conversations/${id}/step`, { method: 'POST' });
      renderSpend(r.spend);
      await refreshConv();
      if (r.notice) notice(r.notice);
      if (r.error) { notice(r.error, true); break; }
      if (r.done) break;
      const last = S.convData.messages.at(-1);
      const lastTool = last?.role === 'assistant' ? last.content.filter((b) => b.name).at(-1) : null;
      setRunning(true, lastTool ? toolLabel(lastTool.name, lastTool.input) : 'Pensando…');
      if (r.retry_after) await new Promise((ok) => setTimeout(ok, r.retry_after * 1000));
    }
  } catch (e) { notice(e.message, true); }
  setRunning(false);
}
async function send() {
  const text = $('#input').value.trim();
  if ((!text && !S.attachments.length) || S.running) return;
  if (!S.conv) await newConv();
  try {
    await api(`/conversations/${S.conv}/message`, { method: 'POST', body: { text, files: S.attachments } });
  } catch (e) { notice(e.message, true); return; }
  $('#input').value = ''; autosize(); S.attachments = []; renderAttachments();
  await refreshConv();
  runLoop();
}

// ---------- Adjuntos ----------
function renderAttachments() { $('#attachments').innerHTML = S.attachments.map((a) => `<span>📎 ${esc(a.name)}</span>`).join(''); }
$('#fileInput').onchange = async (e) => {
  for (const f of e.target.files) {
    const fd = new FormData(); fd.append('file', f);
    $('#attachments').insertAdjacentHTML('beforeend', `<span>⏳ ${esc(f.name)}</span>`);
    try { S.attachments.push(await api('/upload', { method: 'POST', body: fd })); } catch (err) { alert(err.message); }
    renderAttachments();
  }
  e.target.value = '';
};

// ---------- Paneles ----------
async function openPanel(name) {
  closeSide();
  const titles = { memory: '🧠 Memoria', usage: '💲 Gasto de API', logs: '📜 Registro de acciones', settings: '⚙️ Ajustes y permisos', summaries: '📋 Resúmenes de trabajos' };
  $('#panelTitle').textContent = titles[name]; $('#panel').classList.remove('hidden');
  const body = $('#panelBody'); body.innerHTML = 'Cargando…';
  if (name === 'summaries') {
    const list = S.data.conversations.filter((c) => c.summary);
    body.innerHTML = list.length ? `<div class="list">${list.map((c) => `<div class="item"><div class="grow"><b>${esc(c.title)}</b> <span class="tag">${esc(c.project_id)}</span><div>${md(c.summary)}</div></div></div>`).join('')}</div>` : '<div class="note">Aún no hay resúmenes. El agente los escribe al terminar cada tarea.</div>';
  }
  if (name === 'memory') {
    const r = await api('/memory');
    const proj = Object.fromEntries(S.data.projects.map((p) => [p.id, p.name]));
    body.innerHTML = `<div class="form"><div class="row"><select id="memKind"><option value="instruccion">Instrucción</option><option value="preferencia">Preferencia</option><option value="decision">Decisión</option><option value="estado">Estado</option><option value="pendiente">Pendiente</option><option value="nota">Nota</option></select>
      <select id="memProj">${S.data.projects.map((p) => `<option value="${p.id}" ${p.id === S.project ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div>
      <div class="row"><input id="memText" placeholder="Algo que deba recordar…" style="flex:1"><button class="primary" data-act="addMem">Guardar</button></div></div><br>
      <div class="list">${r.memory.map((m) => `<div class="item"><span class="tag">${esc(proj[m.project_id] || m.project_id)} · ${esc(m.kind)}</span><span class="grow">${esc(m.content)}</span><button class="icon" data-delmem="${m.id}">🗑</button></div>`).join('') || '<div class="note">Memoria vacía.</div>'}</div>`;
  }
  if (name === 'usage') {
    const r = await api('/usage'); const s = S.data.settings; const sp = r.spend;
    const pct = (a, b) => Math.min(100, (a / (b || 1)) * 100).toFixed(0);
    const max = Math.max(...r.days.map((d) => d.cost), 0.01);
    body.innerHTML = `<div class="kpis">
      <div class="kpi"><small>Hoy</small><b>$${sp.today.toFixed(2)}</b><small>de $${s.daily_limit_usd}</small><div class="bar"><i style="width:${pct(sp.today, s.daily_limit_usd)}%"></i></div></div>
      <div class="kpi"><small>Este mes</small><b>$${sp.month.toFixed(2)}</b><small>de $${s.monthly_limit_usd}</small><div class="bar"><i style="width:${pct(sp.month, s.monthly_limit_usd)}%"></i></div></div>
      <div class="kpi"><small>Total histórico</small><b>$${sp.total.toFixed(2)}</b><small>de tus $100</small><div class="bar"><i style="width:${pct(sp.total, 100)}%"></i></div></div></div>
      <div class="chart">${r.days.slice().reverse().map((d) => `<div style="height:${(d.cost / max) * 100}%" title="${d.day}: $${d.cost.toFixed(3)} (${d.calls} llamadas)"></div>`).join('')}</div>
      <div class="list">${r.models.map((m) => `<div class="item"><span class="grow"><b>${esc(S.data.models[m.model]?.label || m.model)}</b><br><small>${(m.input / 1e3).toFixed(0)}k tokens entrada · ${(m.output / 1e3).toFixed(0)}k salida · ${m.searches} búsquedas</small></span><b>$${m.cost.toFixed(2)}</b></div>`).join('') || '<div class="note">Sin gasto este mes.</div>'}</div><br>
      <div class="note">El gasto se calcula con los tokens que devuelve la API y los precios oficiales. Es una estimación muy cercana; el cobro real lo ves en console.anthropic.com → Usage. Recomendado: pon allí también un límite mensual (Settings → Limits) y deja la recarga automática apagada.</div>`;
  }
  if (name === 'logs') {
    const r = await api('/logs');
    body.innerHTML = `<div class="list">${r.logs.map((l) => `<div class="item"><span class="tag">${new Date(l.created_at).toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' })}</span><span class="grow"><b class="${l.status === 'error' ? 'bad' : ''}">${esc(l.action)}</b> <small>${esc((l.detail || '').slice(0, 300))}</small></span></div>`).join('') || '<div class="note">Sin acciones aún.</div>'}</div>`;
  }
  if (name === 'settings') {
    const s = S.data.settings;
    const groups = { web_search: '🔎 Búsqueda web', web_fetch: '🌐 Leer páginas web', code_execution: '🧪 Ejecutar código y crear archivos', github_read: '📖 Leer GitHub', github_write: '✍️ Escribir en GitHub (ramas y PR)', memory: '🧠 Memoria y proyectos' };
    body.innerHTML = `<div class="form">
      <label>Modelo por defecto <select id="setModel">${Object.entries(S.data.models).map(([k, v]) => `<option value="${k}" ${k === s.model ? 'selected' : ''}>${esc(v.label)} — $${v.in}/$${v.out} por M</option>`).join('')}</select></label>
      <label>Tope diario (USD) <input id="setDay" type="number" step="0.5" min="0" value="${s.daily_limit_usd}"></label>
      <label>Tope mensual (USD) <input id="setMonth" type="number" step="1" min="0" value="${s.monthly_limit_usd}"></label>
      <label>Tope por tarea (USD) <input id="setTask" type="number" step="0.25" min="0" value="${s.task_limit_usd}"></label>
      <label>Pasos máximos por tarea <input id="setSteps" type="number" min="1" max="80" value="${s.max_steps_per_task}"></label>
      <label>Tokens máx. por respuesta <input id="setTokens" type="number" min="1000" max="32000" step="1000" value="${s.max_output_tokens}"></label>
      <b>Herramientas</b>
      ${Object.entries(groups).map(([k, v]) => `<label class="switch">${v}<input type="checkbox" data-tool="${k}" ${s.tools[k] ? 'checked' : ''}></label>`).join('')}
      <div class="note">🔒 Siempre piden tu aprobación (no se puede desactivar): fusionar PR, escribir en la rama principal (producción) y borrar archivos. El agente no tiene ninguna herramienta para cambiar estos ajustes.</div>
      <div class="note">Secretos: Claude ${S.data.secrets.anthropic ? '✅' : '❌ falta ANTHROPIC_API_KEY'} · GitHub ${S.data.secrets.github ? '✅' : '❌ falta GITHUB_TOKEN (solo lectura de repos públicos)'}</div>
      <button class="primary" data-act="saveSettings">Guardar ajustes</button>
      <button data-act="logout">Cerrar sesión</button></div>`;
  }
}
async function saveSettings() {
  const tools = {}; document.querySelectorAll('[data-tool]').forEach((c) => { tools[c.dataset.tool] = c.checked; });
  const r = await api('/settings', { method: 'PUT', body: { model: $('#setModel').value, daily_limit_usd: +$('#setDay').value, monthly_limit_usd: +$('#setMonth').value,
    task_limit_usd: +$('#setTask').value, max_steps_per_task: +$('#setSteps').value, max_output_tokens: +$('#setTokens').value, tools } });
  S.data.settings = r.settings; renderModels(); $('#panel').classList.add('hidden');
}

async function downloadFile(id, name, el) {
  const old = el.querySelector('span').textContent; el.querySelector('span').textContent = '⏳';
  try {
    const res = await fetch('/api/files/' + id, { headers: S.token ? { authorization: 'Bearer ' + S.token } : {} });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'No se pudo descargar');
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (err) { alert(err.message); }
  el.querySelector('span').textContent = old;
}

// ---------- Eventos ----------
function openSide() { $('#side').classList.add('open'); $('#scrim').classList.add('show'); }
function closeSide() { $('#side').classList.remove('open'); $('#scrim').classList.remove('show'); }
document.addEventListener('click', async (e) => {
  const t = e.target.closest('[data-act],[data-panel],[data-conv],[data-prompt],[data-delmem],[data-file],.copy');
  if (!t) return;
  if (t.dataset.file) { e.preventDefault(); return downloadFile(t.dataset.file, t.dataset.name, t); }
  if (t.classList.contains('copy')) { navigator.clipboard.writeText(t.nextElementSibling.textContent); t.textContent = '¡copiado!'; return; }
  if (t.dataset.panel) return openPanel(t.dataset.panel);
  if (t.dataset.conv) return openConv(t.dataset.conv);
  if (t.dataset.prompt) { $('#input').value = t.dataset.prompt; autosize(); $('#input').focus(); return; }
  if (t.dataset.delmem) { if (confirm('¿Borrar este recuerdo?')) { await api('/memory/' + t.dataset.delmem, { method: 'DELETE' }); openPanel('memory'); } return; }
  const a = t.dataset.act;
  if (a === 'openSide') openSide();
  if (a === 'closeSide') closeSide();
  if (a === 'closePanel') $('#panel').classList.add('hidden');
  if (a === 'newChat') { S.conv = null; S.convData = null; localStorage.removeItem('oc_conv'); $('#msgs').innerHTML = ''; $('#empty').classList.remove('hidden'); $('#convTitle').textContent = 'Nueva conversación'; renderConvs(); closeSide(); $('#input').focus(); }
  if (a === 'stop') { S.stopReq = true; await api(`/conversations/${S.conv}/stop`, { method: 'POST' }); setRunning(false); refreshConv(); }
  if (a === 'approve' || a === 'reject') {
    t.disabled = true;
    const r = await api(`/conversations/${S.conv}/approve`, { method: 'POST', body: { approve: a === 'approve' } });
    if (r.error) notice(r.error, true);
    await refreshConv(); runLoop();
  }
  if (a === 'addMem') { const v = $('#memText').value.trim(); if (v) { await api('/memory', { method: 'POST', body: { project_id: $('#memProj').value, kind: $('#memKind').value, content: v } }); openPanel('memory'); } }
  if (a === 'saveSettings') saveSettings();
  if (a === 'logout') { await api('/logout', { method: 'POST' }); localStorage.removeItem('oc_token'); S.token = ''; location.reload(); }
  if (a === 'newProject') {
    const name = prompt('Nombre del proyecto nuevo:'); if (!name) return;
    const repo = prompt('Repositorio de GitHub (propietario/nombre), opcional:') || '';
    const r = await api('/projects', { method: 'POST', body: { name, repo } });
    S.data = await api('/bootstrap'); S.project = r.id; localStorage.setItem('oc_project', r.id); renderProjects(); renderConvs();
  }
});
$('#projectSel').onchange = (e) => { S.project = e.target.value; localStorage.setItem('oc_project', S.project); renderConvs(); };
$('#modelSel').onchange = (e) => { if (S.conv) api('/conversations/' + S.conv, { method: 'PATCH', body: { model: e.target.value } }); };
$('#composer').onsubmit = (e) => { e.preventDefault(); send(); };
const autosize = () => { const i = $('#input'); i.style.height = 'auto'; i.style.height = Math.min(i.scrollHeight, window.innerHeight * 0.4) + 'px'; };
$('#input').addEventListener('input', autosize);
$('#input').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !matchMedia('(pointer:coarse)').matches) { e.preventDefault(); send(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.convData?.conversation.status === 'running' && !S.running) runLoop(); });

boot();
