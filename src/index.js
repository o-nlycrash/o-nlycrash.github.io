import { ensureSchema, getSettings, saveSettings, log, uid } from './db.js';
import { spend, MODELS, periods } from './pricing.js';
import { step, resolveApproval, addMessage, closeDangling, anthropic } from './agent.js';
import { CLIENT_TOOLS } from './tools/index.js';

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
});

// ---------- Autenticación (contraseña -> token firmado en cookie) ----------
async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(msg));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/[+/=]/g, (c) => ({ '+': '-', '/': '_', '=': '' }[c]));
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
async function makeToken(env) {
  const exp = Date.now() + 30 * 864e5;
  return `${exp}.${await hmac(env.APP_PASSWORD, 'sesion:' + exp)}`;
}
async function authed(req, env) {
  const cookie = req.headers.get('cookie') || '';
  const m = cookie.match(/(?:^|;\s*)oc_session=([^;]+)/);
  const tok = m?.[1] || (req.headers.get('authorization') || '').replace(/^Bearer /, '');
  if (!tok) return false;
  const [exp, sig] = tok.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await hmac(env.APP_PASSWORD, 'sesion:' + exp));
}

// ---------- API ----------
async function api(req, env, url) {
  const path = url.pathname.replace(/^\/api/, '');
  const method = req.method;
  const body = ['POST', 'PUT', 'PATCH'].includes(method) && (req.headers.get('content-type') || '').includes('json') ? await req.json().catch(() => ({})) : {};

  if (!env.APP_PASSWORD) return json({ error: 'Falta configurar el secreto APP_PASSWORD en Cloudflare.' }, 500);

  if (path === '/login' && method === 'POST') {
    if (!safeEqual(String(body.password || ''), env.APP_PASSWORD)) {
      await new Promise((r) => setTimeout(r, 1200));
      await ensureSchema(env); await log(env, null, 'login_fallido', req.headers.get('cf-connecting-ip') || '', 'error');
      return json({ error: 'Contraseña incorrecta' }, 401);
    }
    const t = await makeToken(env);
    return json({ ok: true, token: t }, 200, { 'set-cookie': `oc_session=${t}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=2592000` });
  }
  if (path === '/logout') return json({ ok: true }, 200, { 'set-cookie': 'oc_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  if (!(await authed(req, env))) return json({ error: 'No autorizado' }, 401);
  await ensureSchema(env);

  let m;
  if (path === '/bootstrap') {
    const [projects, convs, settings, sp] = await Promise.all([
      env.DB.prepare('SELECT * FROM projects ORDER BY created_at').all(),
      env.DB.prepare('SELECT id,project_id,title,model,status,cost,steps,summary,updated_at FROM conversations ORDER BY updated_at DESC LIMIT 200').all(),
      getSettings(env), spend(env),
    ]);
    return json({
      projects: projects.results, conversations: convs.results, settings, spend: sp,
      models: Object.fromEntries(Object.entries(MODELS).map(([k, v]) => [k, { label: v.label, in: v.in, out: v.out }])),
      tools: CLIENT_TOOLS.map((t) => ({ name: t.name, group: t.group })),
      secrets: { anthropic: !!env.ANTHROPIC_API_KEY, github: !!env.GITHUB_TOKEN },
    });
  }

  // Proyectos
  if (path === '/projects' && method === 'POST') {
    const id = (body.id || body.name || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || uid();
    await env.DB.prepare('INSERT INTO projects (id,name,description,repo,branch,created_at) VALUES (?,?,?,?,?,?)')
      .bind(id, body.name || id, body.description || '', body.repo || '', body.branch || 'main', Date.now()).run();
    return json({ id });
  }
  if ((m = path.match(/^\/projects\/([\w-]+)$/)) && method === 'PATCH') {
    await env.DB.prepare('UPDATE projects SET name=COALESCE(?,name), description=COALESCE(?,description), repo=COALESCE(?,repo) WHERE id=?')
      .bind(body.name ?? null, body.description ?? null, body.repo ?? null, m[1]).run();
    return json({ ok: true });
  }

  // Conversaciones
  if (path === '/conversations' && method === 'POST') {
    const id = uid(); const settings = await getSettings(env);
    await env.DB.prepare('INSERT INTO conversations (id,project_id,title,model,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?)')
      .bind(id, body.project_id || 'general', 'Nueva conversación', MODELS[body.model] ? body.model : settings.model, 'idle', Date.now(), Date.now()).run();
    return json({ id });
  }
  if ((m = path.match(/^\/conversations\/(\w+)$/))) {
    const id = m[1];
    if (method === 'GET') {
      const conv = await env.DB.prepare('SELECT * FROM conversations WHERE id=?').bind(id).first();
      if (!conv) return json({ error: 'No existe' }, 404);
      const msgs = await env.DB.prepare('SELECT id,role,content,created_at FROM messages WHERE conversation_id=? ORDER BY id').bind(id).all();
      const files = await env.DB.prepare('SELECT * FROM files WHERE conversation_id=? ORDER BY created_at').bind(id).all();
      return json({ conversation: { ...conv, pending: conv.pending ? JSON.parse(conv.pending) : null },
        messages: msgs.results.map((x) => ({ ...x, content: JSON.parse(x.content) })), files: files.results });
    }
    if (method === 'PATCH') {
      await env.DB.prepare('UPDATE conversations SET title=COALESCE(?,title), model=COALESCE(?,model), project_id=COALESCE(?,project_id) WHERE id=?')
        .bind(body.title ?? null, MODELS[body.model] ? body.model : null, body.project_id ?? null, id).run();
      return json({ ok: true });
    }
    if (method === 'DELETE') {
      await env.DB.batch([
        env.DB.prepare('DELETE FROM messages WHERE conversation_id=?').bind(id),
        env.DB.prepare('DELETE FROM conversations WHERE id=?').bind(id),
      ]);
      await log(env, id, 'conversacion_borrada', '', 'ok');
      return json({ ok: true });
    }
  }
  if ((m = path.match(/^\/conversations\/(\w+)\/message$/)) && method === 'POST') {
    const id = m[1];
    const conv = await env.DB.prepare('SELECT * FROM conversations WHERE id=?').bind(id).first();
    if (!conv) return json({ error: 'No existe' }, 404);
    if (conv.status === 'running') return json({ error: 'El agente ya está trabajando. Espera o pulsa Detener.' }, 409);
    const text = String(body.text || '').slice(0, 100000);
    if (!text.trim() && !(body.files || []).length) return json({ error: 'Mensaje vacío' }, 400);
    const msgs = (await env.DB.prepare('SELECT role, content FROM messages WHERE conversation_id=? ORDER BY id DESC LIMIT 1').bind(id).all())
      .results.map((x) => ({ role: x.role, content: JSON.parse(x.content) }));
    const content = [...closeDangling(msgs)];
    for (const f of body.files || []) {
      if (!/^file_[\w-]+$/.test(f.id)) continue;
      if (/^image\//.test(f.mime)) content.push({ type: 'image', source: { type: 'file', file_id: f.id } });
      else if (f.mime === 'application/pdf') content.push({ type: 'document', source: { type: 'file', file_id: f.id } });
      else content.push({ type: 'container_upload', file_id: f.id });
    }
    if (text.trim()) content.push({ type: 'text', text });
    await addMessage(env, id, 'user', content);
    const title = conv.title === 'Nueva conversación' && text.trim() ? text.trim().slice(0, 60) : conv.title;
    await env.DB.prepare("UPDATE conversations SET status='running', pending=NULL, steps=0, cost=0, title=?, updated_at=? WHERE id=?")
      .bind(title, Date.now(), id).run();
    return json({ ok: true });
  }
  if ((m = path.match(/^\/conversations\/(\w+)\/step$/)) && method === 'POST') {
    const r = await step(env, m[1]);
    return json({ ...r, spend: await spend(env) });
  }
  if ((m = path.match(/^\/conversations\/(\w+)\/approve$/)) && method === 'POST') {
    return json(await resolveApproval(env, m[1], !!body.approve));
  }
  if ((m = path.match(/^\/conversations\/(\w+)\/stop$/)) && method === 'POST') {
    await env.DB.prepare("UPDATE conversations SET status='idle', updated_at=? WHERE id=? AND status='running'").bind(Date.now(), m[1]).run();
    await log(env, m[1], 'detenido', 'por el usuario', 'ok');
    return json({ ok: true });
  }

  // Memoria
  if (path === '/memory' && method === 'GET') {
    const p = url.searchParams.get('project');
    const r = p ? await env.DB.prepare('SELECT * FROM memory WHERE project_id=? ORDER BY kind, updated_at DESC').bind(p).all()
      : await env.DB.prepare('SELECT * FROM memory ORDER BY project_id, kind, updated_at DESC').all();
    return json({ memory: r.results });
  }
  if (path === '/memory' && method === 'POST') {
    await env.DB.prepare('INSERT INTO memory (project_id,kind,content,created_at,updated_at) VALUES (?,?,?,?,?)')
      .bind(body.project_id || 'general', body.kind || 'nota', String(body.content || '').slice(0, 2000), Date.now(), Date.now()).run();
    return json({ ok: true });
  }
  if ((m = path.match(/^\/memory\/(\d+)$/)) && method === 'DELETE') {
    await env.DB.prepare('DELETE FROM memory WHERE id=?').bind(Number(m[1])).run();
    return json({ ok: true });
  }

  // Ajustes (solo desde la interfaz; el agente no tiene ninguna herramienta para esto)
  if (path === '/settings' && method === 'PUT') {
    const s = await saveSettings(env, body);
    await log(env, null, 'ajustes_cambiados', body, 'ok');
    return json({ settings: s });
  }

  // Gasto y registro
  if (path === '/usage') {
    const { month } = periods();
    const [sp, days, models] = await Promise.all([
      spend(env),
      env.DB.prepare('SELECT day, SUM(cost) AS cost, COUNT(*) AS calls FROM usage GROUP BY day ORDER BY day DESC LIMIT 31').all(),
      env.DB.prepare('SELECT model, SUM(cost) AS cost, SUM(input_tokens+cache_read+cache_write) AS input, SUM(output_tokens) AS output, SUM(web_searches) AS searches FROM usage WHERE month=? GROUP BY model').bind(month).all(),
    ]);
    return json({ spend: sp, days: days.results, models: models.results });
  }
  if (path === '/logs') {
    const r = await env.DB.prepare('SELECT * FROM logs ORDER BY id DESC LIMIT ?').bind(Math.min(500, Number(url.searchParams.get('limit')) || 150)).all();
    return json({ logs: r.results });
  }

  // Archivos: subir (a la Files API de Anthropic) y descargar los generados
  if (path === '/upload' && method === 'POST') {
    const form = await req.formData();
    const file = form.get('file');
    if (!file || typeof file === 'string') return json({ error: 'Falta el archivo' }, 400);
    if (file.size > 30 * 1024 * 1024) return json({ error: 'Máximo 30 MB' }, 400);
    const fd = new FormData(); fd.append('file', file, file.name);
    const r = await anthropic(env, '/v1/files', { method: 'POST', body: fd, raw: true });
    const data = await r.json();
    if (!r.ok) return json({ error: data?.error?.message || 'Error al subir' }, 500);
    await log(env, null, 'archivo_subido', file.name, 'ok');
    return json({ id: data.id, name: file.name, mime: file.type || data.mime_type, size: file.size });
  }
  if ((m = path.match(/^\/files\/(file_[\w-]+)$/)) && method === 'GET') {
    const f = await env.DB.prepare('SELECT * FROM files WHERE id=?').bind(m[1]).first();
    if (!f) return json({ error: 'No existe' }, 404);
    const r = await anthropic(env, `/v1/files/${m[1]}/content`);
    if (!r.ok) return json({ error: 'No se pudo descargar (puede haber caducado).' }, 502);
    const safe = (f.filename || 'archivo').replace(/[^\w.\- ]/g, '_');
    return new Response(r.body, { headers: { 'content-type': f.mime || 'application/octet-stream', 'content-disposition': `${url.searchParams.get('view') ? 'inline' : 'attachment'}; filename="${safe}"` } });
  }

  return json({ error: 'Ruta no encontrada' }, 404);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      try { return await api(req, env, url); }
      catch (e) { return json({ error: e.message || String(e) }, 500); }
    }
    return env.ASSETS.fetch(req);
  },
};
