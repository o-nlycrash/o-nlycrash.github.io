// Esquema D1. Se crea solo la primera vez (no hace falta correr migraciones a mano).
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT DEFAULT '',
    repo TEXT DEFAULT '', branch TEXT DEFAULT 'main', created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS conversations (
    id TEXT PRIMARY KEY, project_id TEXT, title TEXT, model TEXT,
    status TEXT DEFAULT 'idle', container_id TEXT, pending TEXT,
    steps INTEGER DEFAULT 0, cost REAL DEFAULT 0, summary TEXT DEFAULT '',
    created_at INTEGER, updated_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT, conversation_id TEXT,
    role TEXT, content TEXT, created_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS idx_msg_conv ON messages(conversation_id, id)`,
  `CREATE TABLE IF NOT EXISTS memory (
    id INTEGER PRIMARY KEY AUTOINCREMENT, project_id TEXT, kind TEXT,
    content TEXT, created_at INTEGER, updated_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS idx_mem_proj ON memory(project_id)`,
  `CREATE TABLE IF NOT EXISTS usage (
    id INTEGER PRIMARY KEY AUTOINCREMENT, conversation_id TEXT, model TEXT,
    input_tokens INTEGER, output_tokens INTEGER, cache_read INTEGER,
    cache_write INTEGER, web_searches INTEGER, cost REAL, day TEXT, month TEXT,
    created_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS idx_usage_day ON usage(day)`,
  `CREATE INDEX IF NOT EXISTS idx_usage_month ON usage(month)`,
  `CREATE TABLE IF NOT EXISTS logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT, conversation_id TEXT, action TEXT,
    detail TEXT, status TEXT, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS files (
    id TEXT PRIMARY KEY, conversation_id TEXT, filename TEXT, mime TEXT,
    size INTEGER, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT)`,
];

export const DEFAULT_SETTINGS = {
  model: 'claude-sonnet-5-5',
  daily_limit_usd: 3,
  monthly_limit_usd: 40,
  task_limit_usd: 1.5,
  max_steps_per_task: 30,
  max_output_tokens: 8000,
  tools: {
    web_search: true, web_fetch: true, code_execution: true,
    github_read: true, github_write: true, memory: true,
  },
  // Acciones que SIEMPRE piden aprobación (la lista mínima no se puede quitar).
  approval_required: ['github_merge_pr', 'github_delete_file', 'github_write_main'],
};

let ready = false;
export async function ensureSchema(env) {
  if (ready) return;
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  const has = await env.DB.prepare('SELECT COUNT(*) AS n FROM projects').first();
  if (!has.n) {
    await env.DB.prepare('INSERT INTO projects (id,name,description,repo,branch,created_at) VALUES (?,?,?,?,?,?)')
      .bind('ciudad-onlycrash', 'Ciudad OnlyCrash',
        'Juego web multijugador (2D, peleas en 3D) publicado en o-nlycrash.github.io. Firebase/Firestore + Cloud Functions, pagos con Stripe. La versión de prueba está en /prueba/.',
        env.DEFAULT_REPO || 'o-nlycrash/o-nlycrash.github.io', 'main', Date.now()).run();
    await env.DB.prepare('INSERT INTO projects (id,name,description,repo,branch,created_at) VALUES (?,?,?,?,?,?)')
      .bind('general', 'General', 'Tareas sueltas que no son de un proyecto concreto.', '', 'main', Date.now()).run();
  }
  ready = true;
}

export async function getSettings(env) {
  const row = await env.DB.prepare("SELECT value FROM settings WHERE key='app'").first();
  const saved = row ? JSON.parse(row.value) : {};
  const s = { ...DEFAULT_SETTINGS, ...saved, tools: { ...DEFAULT_SETTINGS.tools, ...(saved.tools || {}) } };
  // La lista mínima de aprobaciones siempre está, aunque alguien la borre.
  s.approval_required = [...new Set([...DEFAULT_SETTINGS.approval_required, ...(saved.approval_required || [])])];
  return s;
}

export async function saveSettings(env, patch) {
  const cur = await getSettings(env);
  const next = { ...cur, ...patch, tools: { ...cur.tools, ...(patch.tools || {}) } };
  for (const k of ['daily_limit_usd', 'monthly_limit_usd', 'task_limit_usd']) next[k] = Math.max(0, Number(next[k]) || 0);
  next.max_steps_per_task = Math.min(80, Math.max(1, parseInt(next.max_steps_per_task) || 30));
  next.max_output_tokens = Math.min(32000, Math.max(1000, parseInt(next.max_output_tokens) || 8000));
  await env.DB.prepare("INSERT OR REPLACE INTO settings (key,value) VALUES ('app',?)").bind(JSON.stringify(next)).run();
  return getSettings(env);
}

export async function log(env, conversationId, action, detail, status = 'ok') {
  const d = typeof detail === 'string' ? detail : JSON.stringify(detail);
  await env.DB.prepare('INSERT INTO logs (conversation_id,action,detail,status,created_at) VALUES (?,?,?,?,?)')
    .bind(conversationId || null, action, (d || '').slice(0, 4000), status, Date.now()).run();
}

export const uid = () => crypto.randomUUID().replace(/-/g, '').slice(0, 16);
