// Servidor falso de la API de Anthropic para probar el agente sin gastar créditos.
// Comprueba que las peticiones sean válidas y responde con un guion fijo.
import http from 'node:http';

let call = 0; const problems = [];
const check = (cond, msg) => { if (!cond) problems.push(msg); };

function validate(body, headers) {
  check(headers['x-api-key'] === 'test-key', 'falta x-api-key');
  check(headers['anthropic-version'] === '2023-06-01', 'falta anthropic-version');
  check(body.model && body.max_tokens, 'faltan model/max_tokens');
  const names = body.tools.map((t) => t.name);
  for (const n of ['code_execution', 'web_search', 'web_fetch', 'github_read_file', 'memory_save', 'task_report']) check(names.includes(n), 'falta herramienta ' + n);
  let cc = body.system.filter((b) => b.cache_control).length + body.tools.filter((t) => t.cache_control).length;
  for (const m of body.messages) for (const b of m.content) if (b.cache_control) cc++;
  check(cc <= 4, 'más de 4 cache_control: ' + cc);
  check(body.messages[0].role === 'user', 'el primer mensaje no es del usuario');
  for (let i = 1; i < body.messages.length; i++) check(body.messages[i].role !== body.messages[i - 1].role, `roles repetidos en ${i}`);
  // Cada tool_use debe tener su tool_result justo después.
  body.messages.forEach((m, i) => {
    if (m.role !== 'assistant') return;
    const ids = m.content.filter((b) => b.type === 'tool_use').map((b) => b.id);
    if (!ids.length) return;
    const next = body.messages[i + 1];
    if (!next) return problems.push('tool_use sin respuesta al final');
    const got = next.content.filter((b) => b.type === 'tool_result').map((b) => b.tool_use_id);
    check(ids.every((id) => got.includes(id)), `tool_result faltante tras mensaje ${i}`);
  });
}

const usage = (i, o, s = 0) => ({ input_tokens: i, output_tokens: o, cache_read_input_tokens: 1000, cache_creation_input_tokens: 500, server_tool_use: { web_search_requests: s } });
const script = [
  // 1) investiga + lista archivos del repo real
  () => ({ stop_reason: 'tool_use', usage: usage(5000, 300, 1), content: [
    { type: 'text', text: 'Voy a revisar el repo y buscar información.' },
    { type: 'server_tool_use', id: 'srvtoolu_1', name: 'web_search', input: { query: 'cloudflare d1 limits' } },
    { type: 'web_search_tool_result', tool_use_id: 'srvtoolu_1', content: [{ type: 'web_search_result', url: 'https://developers.cloudflare.com/d1/platform/limits/', title: 'Limits · D1', encrypted_content: 'xyz' }] },
    { type: 'tool_use', id: 'toolu_1', name: 'github_list_files', input: { repo: 'o-nlycrash/o-nlycrash.github.io', path: 'tools' } },
    { type: 'tool_use', id: 'toolu_2', name: 'github_grep', input: { repo: 'o-nlycrash/o-nlycrash.github.io', path: 'index.html', pattern: '<title>' } },
  ] }),
  // 2) quiere escribir en main -> debe pedir aprobación; y a la vez guarda memoria (sin aprobación)
  () => ({ stop_reason: 'tool_use', usage: usage(6000, 200), content: [
    { type: 'tool_use', id: 'toolu_3', name: 'memory_save', input: { kind: 'decision', content: 'El backend de ONLYCRASH AI usa Cloudflare D1.' } },
    { type: 'tool_use', id: 'toolu_4', name: 'github_write_file', input: { repo: 'o-nlycrash/o-nlycrash.github.io', path: 'README.md', branch: 'main', message: 'prueba', content: 'x' } },
  ] }),
  // 3) pausa (server tool largo)
  () => ({ stop_reason: 'pause_turn', usage: usage(6500, 100), content: [
    { type: 'server_tool_use', id: 'srvtoolu_2', name: 'bash_code_execution', input: { command: 'python make_xlsx.py' } },
  ] }),
  // 4) continúa: resultado del código con archivo generado + informe
  () => ({ stop_reason: 'tool_use', usage: usage(7000, 400), container: { id: 'container_abc', expires_at: '2030-01-01T00:00:00Z' }, content: [
    { type: 'bash_code_execution_tool_result', tool_use_id: 'srvtoolu_2', content: { type: 'bash_code_execution_result', stdout: 'ok', stderr: '', return_code: 0, content: [{ type: 'bash_code_execution_output', file_id: 'file_test123' }] } },
    { type: 'tool_use', id: 'toolu_5', name: 'task_report', input: { summary: 'Revisé el repo, creé gastos.xlsx. Probado: sí.' } },
  ] }),
  // 5) final
  () => ({ stop_reason: 'end_turn', usage: usage(7200, 150), content: [{ type: 'text', text: '¡Listo! Te dejé **gastos.xlsx** para descargar.' }] }),
];

http.createServer(async (req, res) => {
  let raw = ''; for await (const c of req) raw += c;
  const send = (code, obj, type = 'application/json') => { res.writeHead(code, { 'content-type': type }); res.end(typeof obj === 'string' ? obj : JSON.stringify(obj)); };
  if (req.url === '/__problems') return send(200, { calls: call, problems });
  if (req.url === '/v1/files/file_test123') return send(200, { id: 'file_test123', filename: 'gastos.xlsx', mime_type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', size_bytes: 5 });
  if (req.url === '/v1/files/file_test123/content') return send(200, 'XLSX!', 'application/octet-stream');
  if (req.url === '/v1/files' && req.method === 'POST') return send(200, { id: 'file_up1', filename: 'subido.txt', mime_type: 'text/plain' });
  if (req.url === '/v1/messages') {
    const body = JSON.parse(raw); validate(body, req.headers);
    if (call === 3) check(body.container === undefined, 'container enviado antes de tiempo');
    if (call === 4) check(body.container === 'container_abc', 'no reutilizó el container');
    const out = (script[call] || script[script.length - 1])();
    call++;
    return send(200, { id: 'msg_' + call, type: 'message', role: 'assistant', model: body.model, ...out });
  }
  send(404, { error: 'no' });
}).listen(8788, () => console.log('mock en 8788'));
