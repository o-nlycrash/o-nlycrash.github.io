// Memoria persistente por proyecto + gestión de proyectos y tareas.
const KINDS = ['decision', 'instruccion', 'estado', 'pendiente', 'preferencia', 'nota'];

export const memoryTools = [
  {
    name: 'memory_save', group: 'memory',
    description: 'Guarda en la memoria persistente algo que conviene recordar en futuras conversaciones: decisiones técnicas, instrucciones del usuario, estado del proyecto, trabajos pendientes o preferencias. Usa project_id "general" para lo que no es de un proyecto. No guardes contraseñas ni claves.',
    input_schema: { type: 'object', properties: {
      kind: { type: 'string', enum: KINDS }, content: { type: 'string' },
      project_id: { type: 'string', description: 'Por defecto, el proyecto de la conversación' } }, required: ['kind', 'content'] },
    async run(env, { kind, content, project_id }, ctx) {
      if (/(sk-ant-|ghp_|github_pat_|-----BEGIN)/.test(content)) throw new Error('Parece un secreto; no se guarda en memoria.');
      const pid = project_id || ctx.projectId;
      const r = await env.DB.prepare('INSERT INTO memory (project_id,kind,content,created_at,updated_at) VALUES (?,?,?,?,?)')
        .bind(pid, kind, content.slice(0, 2000), Date.now(), Date.now()).run();
      return `Guardado en memoria (#${r.meta.last_row_id}, ${pid}, ${kind}).`;
    },
  },
  {
    name: 'memory_update', group: 'memory',
    description: 'Cambia el texto o el tipo de un recuerdo existente (por ejemplo, marcar un pendiente como hecho pasándolo a "estado").',
    input_schema: { type: 'object', properties: { id: { type: 'integer' }, content: { type: 'string' }, kind: { type: 'string', enum: KINDS } }, required: ['id', 'content'] },
    async run(env, { id, content, kind }) {
      const r = await env.DB.prepare('UPDATE memory SET content=?, kind=COALESCE(?,kind), updated_at=? WHERE id=?').bind(content.slice(0, 2000), kind || null, Date.now(), id).run();
      return r.meta.changes ? `Recuerdo #${id} actualizado.` : `No existe el recuerdo #${id}.`;
    },
  },
  {
    name: 'memory_search', group: 'memory',
    description: 'Busca en la memoria de todos los proyectos por palabras.',
    input_schema: { type: 'object', properties: { query: { type: 'string' }, project_id: { type: 'string' } }, required: ['query'] },
    async run(env, { query, project_id }) {
      const words = query.toLowerCase().split(/\s+/).filter(Boolean).slice(0, 5);
      let sql = 'SELECT id,project_id,kind,content FROM memory WHERE 1=1'; const args = [];
      for (const w of words) { sql += ' AND lower(content) LIKE ?'; args.push(`%${w}%`); }
      if (project_id) { sql += ' AND project_id=?'; args.push(project_id); }
      const r = await env.DB.prepare(sql + ' ORDER BY updated_at DESC LIMIT 40').bind(...args).all();
      return r.results.map((m) => `#${m.id} [${m.project_id}/${m.kind}] ${m.content}`).join('\n') || 'Nada encontrado.';
    },
  },
  {
    name: 'memory_delete', group: 'memory',
    description: 'Borra un recuerdo que ya no es cierto o que el usuario pidió olvidar.',
    input_schema: { type: 'object', properties: { id: { type: 'integer' } }, required: ['id'] },
    async run(env, { id }) {
      const r = await env.DB.prepare('DELETE FROM memory WHERE id=?').bind(id).run();
      return r.meta.changes ? `Recuerdo #${id} borrado.` : `No existe #${id}.`;
    },
  },
  {
    name: 'project_list', group: 'memory',
    description: 'Lista los proyectos registrados con su repositorio.',
    input_schema: { type: 'object', properties: {} },
    async run(env) {
      const r = await env.DB.prepare('SELECT * FROM projects ORDER BY created_at').all();
      return r.results.map((p) => `${p.id}: ${p.name} — repo: ${p.repo || '(ninguno)'} — ${p.description}`).join('\n');
    },
  },
  {
    name: 'project_create', group: 'memory',
    description: 'Registra un proyecto nuevo (con su repositorio de GitHub si tiene).',
    input_schema: { type: 'object', properties: { id: { type: 'string', description: 'slug, ej. "mi-app"' }, name: { type: 'string' }, description: { type: 'string' }, repo: { type: 'string' } }, required: ['id', 'name'] },
    async run(env, { id, name, description = '', repo = '' }) {
      const slug = id.toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 40);
      await env.DB.prepare('INSERT INTO projects (id,name,description,repo,branch,created_at) VALUES (?,?,?,?,?,?)').bind(slug, name, description, repo, 'main', Date.now()).run();
      return `Proyecto ${slug} creado.`;
    },
  },
  {
    name: 'task_report', group: null,
    description: 'Escribe el resumen del trabajo realizado en esta tarea (qué se hizo, qué se probó, qué falta). Llámala al terminar cada tarea importante; el usuario lo ve en "Resúmenes".',
    input_schema: { type: 'object', properties: { summary: { type: 'string' } }, required: ['summary'] },
    async run(env, { summary }, ctx) {
      await env.DB.prepare('UPDATE conversations SET summary=? WHERE id=?').bind(summary.slice(0, 4000), ctx.conversationId).run();
      return 'Resumen guardado.';
    },
  },
];

export async function memoryContext(env, projectId) {
  const r = await env.DB.prepare("SELECT id,project_id,kind,content FROM memory WHERE project_id IN (?, 'general') ORDER BY CASE kind WHEN 'instruccion' THEN 0 WHEN 'preferencia' THEN 1 WHEN 'pendiente' THEN 2 WHEN 'decision' THEN 3 ELSE 4 END, updated_at DESC LIMIT 120")
    .bind(projectId).all();
  let out = '';
  for (const m of r.results) {
    const line = `#${m.id} [${m.project_id}/${m.kind}] ${m.content}\n`;
    if (out.length + line.length > 12000) break;
    out += line;
  }
  return out || '(vacía)';
}
