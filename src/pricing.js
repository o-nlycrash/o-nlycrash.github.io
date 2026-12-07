// Precios oficiales en USD por millón de tokens (platform.claude.com, dic 2026).
export const MODELS = {
  'claude-haiku-5-5': { label: 'Haiku 5.5 (barato)', in: 0.10, out: 0.50, cw: 0.125, cr: 0.01,
    big: { in: 0.50, out: 2.50, cw: 0.625, cr: 0.05 } },
  'claude-sonnet-5-5': { label: 'Sonnet 5.5 (recomendado)', in: 2, out: 10, cw: 2.5, cr: 0.10 },
  'claude-opus-5-5': { label: 'Opus 5.5 (tareas difíciles)', in: 4, out: 20, cw: 5, cr: 0.20 },
};
export const WEB_SEARCH_USD = 0.01; // $10 por 1.000 búsquedas

export function costOf(model, u = {}) {
  let p = MODELS[model] || MODELS['claude-sonnet-5-5'];
  const inTok = u.input_tokens || 0, cr = u.cache_read_input_tokens || 0, cw = u.cache_creation_input_tokens || 0;
  if (p.big && inTok + cr + cw > 100000) p = { ...p, ...p.big };
  const searches = u.server_tool_use?.web_search_requests || 0;
  return (inTok * p.in + (u.output_tokens || 0) * p.out + cw * p.cw + cr * p.cr) / 1e6 + searches * WEB_SEARCH_USD;
}

// Día y mes con la hora de EE. UU. (Nueva York) como referencia.
export function periods(now = new Date()) {
  const d = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  return { day: d, month: d.slice(0, 7) };
}

export async function spend(env) {
  const { day, month } = periods();
  const r = await env.DB.prepare(
    'SELECT (SELECT COALESCE(SUM(cost),0) FROM usage WHERE day=?) AS today, (SELECT COALESCE(SUM(cost),0) FROM usage WHERE month=?) AS month, (SELECT COALESCE(SUM(cost),0) FROM usage) AS total'
  ).bind(day, month).first();
  return r;
}

export async function recordUsage(env, conversationId, model, u) {
  const cost = costOf(model, u);
  const { day, month } = periods();
  await env.DB.prepare('INSERT INTO usage (conversation_id,model,input_tokens,output_tokens,cache_read,cache_write,web_searches,cost,day,month,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
    .bind(conversationId, model, u.input_tokens || 0, u.output_tokens || 0, u.cache_read_input_tokens || 0,
      u.cache_creation_input_tokens || 0, u.server_tool_use?.web_search_requests || 0, cost, day, month, Date.now()).run();
  return cost;
}
