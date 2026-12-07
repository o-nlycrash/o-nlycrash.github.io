// Prueba de las herramientas de escritura con un GitHub simulado.
import { githubTools } from '../src/tools/github.js';
const T = Object.fromEntries(githubTools.map((t) => [t.name, t]));
const files = { 'a.js': 'const x = 1;\nconst ñ = "acentos ✓";\n' }; const calls = [];
const b64 = (s) => Buffer.from(s).toString('base64');
globalThis.fetch = async (url, o = {}) => {
  const u = new URL(url); calls.push(`${o.method || 'GET'} ${u.pathname}`);
  const j = (d, s = 200) => new Response(JSON.stringify(d), { status: s });
  if (u.pathname === '/repos/r/x') return j({ default_branch: 'main' });
  let m = u.pathname.match(/^\/repos\/r\/x\/contents\/(.+)$/);
  if (m && (o.method || 'GET') === 'GET') return files[m[1]] !== undefined ? j({ sha: 's1', encoding: 'base64', content: b64(files[m[1]]) }) : j({ message: 'Not Found' }, 404);
  if (m && o.method === 'PUT') { const b = JSON.parse(o.body); files[m[1]] = Buffer.from(b.content, 'base64').toString(); return j({ commit: { sha: 'abcdef123' } }); }
  if (u.pathname.endsWith('/git/ref/heads/main')) return j({ object: { sha: 'base' } });
  if (u.pathname.endsWith('/git/refs')) return j({});
  if (u.pathname.endsWith('/pulls')) return j({ number: 7, html_url: 'https://github.com/r/x/pull/7' });
  return j({ message: 'no' }, 404);
};
const env = { GITHUB_TOKEN: 't' }; let fails = 0;
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) fails++; };
ok(await T.github_write_file.needsApproval(env, { repo: 'r/x', branch: 'main' }) === 'github_write_main', 'main pide aprobación');
ok(await T.github_write_file.needsApproval(env, { repo: 'r/x', branch: 'ai/cambio' }) === null, 'rama ai/ no pide aprobación');
ok(/creada/.test(await T.github_create_branch.run(env, { repo: 'r/x', branch: 'ai/cambio' })), 'crear rama');
await T.github_write_file.run(env, { repo: 'r/x', path: 'a.js', branch: 'ai/cambio', message: 'm', edits: [{ old: 'const x = 1;', new: 'const x = 2; // $& $1' }] });
ok(files['a.js'] === 'const x = 2; // $& $1\nconst ñ = "acentos ✓";\n', 'edición exacta con acentos y $ literales');
let err = ''; try { await T.github_write_file.run(env, { repo: 'r/x', path: 'a.js', branch: 'ai/cambio', message: 'm', edits: [{ old: 'const', new: 'let' }] }); } catch (e) { err = e.message; }
ok(/aparece 2 veces/.test(err), 'edición ambigua rechazada sin guardar');
await T.github_write_file.run(env, { repo: 'r/x', path: 'nuevo/b.md', branch: 'ai/cambio', message: 'm', content: '# Hola ✓' });
ok(files['nuevo/b.md'] === '# Hola ✓', 'crear archivo nuevo');
ok(/PR #7/.test(await T.github_create_pr.run(env, { repo: 'r/x', head: 'ai/cambio', title: 't' })), 'abrir PR');
ok(T.github_merge_pr.needsApproval() === 'github_merge_pr' && T.github_delete_file.needsApproval() === 'github_delete_file', 'fusionar y borrar piden aprobación');
console.log(fails ? `${fails} FALLOS` : 'TODO OK'); process.exit(fails ? 1 : 0);
