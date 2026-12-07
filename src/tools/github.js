// Herramientas de GitHub (API REST). Necesitan el secreto GITHUB_TOKEN.
const API = 'https://api.github.com';
const MAX_CHARS = 60000;

async function gh(env, path, opts = {}) {
  if (!env.GITHUB_TOKEN && opts.method && opts.method !== 'GET') throw new Error('Falta el secreto GITHUB_TOKEN en Cloudflare: no puedo escribir en GitHub.');
  const headers = { 'User-Agent': 'onlycrash-ai', Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  if (env.GITHUB_TOKEN) headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  if (opts.body) headers['Content-Type'] = 'application/json';
  const res = await fetch(API + path, { method: opts.method || 'GET', headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
  const text = await res.text();
  let data; try { data = text ? JSON.parse(text) : {}; } catch { data = text; }
  if (!res.ok) throw new Error(`GitHub ${res.status}: ${data?.message || text}`.slice(0, 500));
  return data;
}

const b64decode = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\n/g, '')), (c) => c.charCodeAt(0)));
const b64encode = (str) => {
  const bytes = new TextEncoder().encode(str); let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
};
const enc = (p) => p.split('/').map(encodeURIComponent).join('/');

async function defaultBranch(env, repo) { return (await gh(env, `/repos/${repo}`)).default_branch; }

// Lee un archivo completo (usa la API de blobs para archivos grandes).
async function readRaw(env, repo, path, ref) {
  const meta = await gh(env, `/repos/${repo}/contents/${enc(path)}?ref=${encodeURIComponent(ref)}`);
  if (Array.isArray(meta)) throw new Error(`${path} es una carpeta. Usa github_list_files.`);
  if (meta.content && meta.encoding === 'base64') return { text: b64decode(meta.content), sha: meta.sha };
  const blob = await gh(env, `/repos/${repo}/git/blobs/${meta.sha}`);
  return { text: b64decode(blob.content), sha: meta.sha };
}

export const githubTools = [
  {
    name: 'github_list_repos', group: 'github_read',
    description: 'Lista los repositorios a los que tiene acceso el token de GitHub.',
    input_schema: { type: 'object', properties: {} },
    async run(env) {
      const r = await gh(env, '/user/repos?per_page=100&sort=pushed');
      return r.map((x) => `${x.full_name} (${x.private ? 'privado' : 'público'}, rama ${x.default_branch})`).join('\n') || 'Sin repositorios.';
    },
  },
  {
    name: 'github_list_files', group: 'github_read',
    description: 'Lista los archivos de un repositorio (árbol completo), opcionalmente solo dentro de una carpeta. Devuelve ruta y tamaño.',
    input_schema: { type: 'object', properties: {
      repo: { type: 'string', description: 'propietario/nombre' }, branch: { type: 'string' },
      path: { type: 'string', description: 'Carpeta (opcional)' } }, required: ['repo'] },
    async run(env, { repo, branch, path = '' }) {
      const ref = branch || await defaultBranch(env, repo);
      const t = await gh(env, `/repos/${repo}/git/trees/${encodeURIComponent(ref)}?recursive=1`);
      const pre = path.replace(/^\/|\/$/g, '');
      const files = t.tree.filter((x) => x.type === 'blob' && (!pre || x.path.startsWith(pre + '/')));
      const lines = files.slice(0, 800).map((x) => `${x.path}  (${Math.round(x.size / 1024)} KB)`);
      return `Rama ${ref}: ${files.length} archivos${files.length > 800 ? ' (mostrando 800)' : ''}${t.truncated ? ' [árbol truncado por GitHub]' : ''}\n` + lines.join('\n');
    },
  },
  {
    name: 'github_read_file', group: 'github_read',
    description: 'Lee un archivo de un repositorio con números de línea. Para archivos grandes usa start_line/end_line (máx. ~60.000 caracteres por lectura) o github_grep primero.',
    input_schema: { type: 'object', properties: {
      repo: { type: 'string' }, path: { type: 'string' }, branch: { type: 'string' },
      start_line: { type: 'integer' }, end_line: { type: 'integer' } }, required: ['repo', 'path'] },
    async run(env, { repo, path, branch, start_line = 1, end_line }) {
      const ref = branch || await defaultBranch(env, repo);
      const { text } = await readRaw(env, repo, path, ref);
      const all = text.split('\n');
      const s = Math.max(1, start_line); let out = '', i = s - 1;
      const last = Math.min(all.length, end_line || all.length);
      for (; i < last; i++) {
        const line = `${i + 1}\t${all[i]}\n`;
        if (out.length + line.length > MAX_CHARS) break;
        out += line;
      }
      const more = i < last ? `\n[...cortado en la línea ${i}. Pide desde start_line=${i + 1}]` : '';
      return `${path} (${all.length} líneas, rama ${ref})\n${out}${more}`;
    },
  },
  {
    name: 'github_grep', group: 'github_read',
    description: 'Busca un texto o expresión regular dentro de un archivo (o de todos los archivos de texto de una carpeta, máx. 25) y devuelve las líneas con su número.',
    input_schema: { type: 'object', properties: {
      repo: { type: 'string' }, pattern: { type: 'string', description: 'Expresión regular (JavaScript)' },
      path: { type: 'string', description: 'Archivo o carpeta' }, branch: { type: 'string' },
      context: { type: 'integer', description: 'Líneas de contexto (0-5)' } }, required: ['repo', 'pattern', 'path'] },
    async run(env, { repo, pattern, path, branch, context = 0 }) {
      const ref = branch || await defaultBranch(env, repo);
      const re = new RegExp(pattern, 'i');
      const ctx = Math.min(5, Math.max(0, context));
      let paths = [path];
      if (!/\.[a-z0-9]+$/i.test(path)) {
        const t = await gh(env, `/repos/${repo}/git/trees/${encodeURIComponent(ref)}?recursive=1`);
        const pre = path.replace(/^\/|\/$/g, '');
        paths = t.tree.filter((x) => x.type === 'blob' && (!pre || x.path.startsWith(pre + '/')) && /\.(js|mjs|ts|html|css|json|md|txt|py|sh|rules|toml|ya?ml)$/i.test(x.path) && x.size < 3e6).slice(0, 25).map((x) => x.path);
      }
      let out = ''; let hits = 0;
      for (const p of paths) {
        const { text } = await readRaw(env, repo, p, ref);
        const lines = text.split('\n');
        lines.forEach((l, i) => {
          if (hits >= 300 || !re.test(l)) return;
          hits++;
          for (let j = Math.max(0, i - ctx); j <= Math.min(lines.length - 1, i + ctx); j++) out += `${p}:${j + 1}${j === i ? ':' : '-'} ${lines[j].slice(0, 300)}\n`;
          if (ctx) out += '--\n';
        });
        if (out.length > MAX_CHARS) break;
      }
      return hits ? out.slice(0, MAX_CHARS) + (hits >= 300 ? '\n[máx. 300 coincidencias]' : '') : 'Sin coincidencias.';
    },
  },
  {
    name: 'github_create_branch', group: 'github_write',
    description: 'Crea una rama nueva a partir de otra (por defecto la principal). Trabaja siempre en ramas propias como "ai/nombre-del-cambio".',
    input_schema: { type: 'object', properties: { repo: { type: 'string' }, branch: { type: 'string' }, from: { type: 'string' } }, required: ['repo', 'branch'] },
    async run(env, { repo, branch, from }) {
      const base = from || await defaultBranch(env, repo);
      const ref = await gh(env, `/repos/${repo}/git/ref/heads/${encodeURIComponent(base)}`);
      await gh(env, `/repos/${repo}/git/refs`, { method: 'POST', body: { ref: `refs/heads/${branch}`, sha: ref.object.sha } });
      return `Rama ${branch} creada desde ${base}.`;
    },
  },
  {
    name: 'github_write_file', group: 'github_write',
    description: 'Crea o modifica un archivo en una rama y hace commit. Usa "edits" (reemplazos exactos old→new, cada old debe aparecer una sola vez) para archivos grandes, o "content" para escribir el archivo completo. Escribir en la rama principal requiere aprobación del usuario.',
    input_schema: { type: 'object', properties: {
      repo: { type: 'string' }, path: { type: 'string' }, branch: { type: 'string' },
      message: { type: 'string', description: 'Mensaje del commit' },
      content: { type: 'string' },
      edits: { type: 'array', items: { type: 'object', properties: { old: { type: 'string' }, new: { type: 'string' } }, required: ['old', 'new'] } },
    }, required: ['repo', 'path', 'branch', 'message'] },
    async needsApproval(env, { repo, branch }) {
      if (['main', 'master', 'gh-pages'].includes(branch)) return 'github_write_main';
      return branch === (await defaultBranch(env, repo)) ? 'github_write_main' : null;
    },
    async run(env, { repo, path, branch, message, content, edits }) {
      let sha, text;
      try { ({ text, sha } = await readRaw(env, repo, path, branch)); } catch (e) { if (!/404/.test(e.message)) throw e; }
      if (edits?.length) {
        if (text === undefined) throw new Error(`No existe ${path} en ${branch}; usa "content" para crearlo.`);
        for (const [n, e] of edits.entries()) {
          const count = text.split(e.old).length - 1;
          if (count !== 1) throw new Error(`Edición ${n + 1}: el texto "old" aparece ${count} veces (debe ser 1). Nada se guardó.`);
          text = text.replace(e.old, () => e.new);
        }
      } else if (typeof content === 'string') text = content;
      else throw new Error('Falta "content" o "edits".');
      const r = await gh(env, `/repos/${repo}/contents/${enc(path)}`, { method: 'PUT', body: { message, content: b64encode(text), branch, ...(sha ? { sha } : {}) } });
      return `Guardado ${path} en ${branch} (commit ${r.commit.sha.slice(0, 7)}).`;
    },
  },
  {
    name: 'github_delete_file', group: 'github_write',
    description: 'Borra un archivo de una rama. Siempre requiere aprobación del usuario.',
    input_schema: { type: 'object', properties: { repo: { type: 'string' }, path: { type: 'string' }, branch: { type: 'string' }, message: { type: 'string' } }, required: ['repo', 'path', 'branch', 'message'] },
    needsApproval: () => 'github_delete_file',
    async run(env, { repo, path, branch, message }) {
      const meta = await gh(env, `/repos/${repo}/contents/${enc(path)}?ref=${encodeURIComponent(branch)}`);
      await gh(env, `/repos/${repo}/contents/${enc(path)}`, { method: 'DELETE', body: { message, sha: meta.sha, branch } });
      return `Borrado ${path} de ${branch}.`;
    },
  },
  {
    name: 'github_create_pr', group: 'github_write',
    description: 'Abre un pull request de una rama hacia otra (por defecto la principal). Explica en el cuerpo qué cambia y cómo se probó.',
    input_schema: { type: 'object', properties: { repo: { type: 'string' }, head: { type: 'string' }, base: { type: 'string' }, title: { type: 'string' }, body: { type: 'string' } }, required: ['repo', 'head', 'title'] },
    async run(env, { repo, head, base, title, body = '' }) {
      const b = base || await defaultBranch(env, repo);
      const r = await gh(env, `/repos/${repo}/pulls`, { method: 'POST', body: { head, base: b, title, body } });
      return `PR #${r.number} abierto: ${r.html_url}`;
    },
  },
  {
    name: 'github_list_prs', group: 'github_read',
    description: 'Lista los pull requests abiertos de un repositorio.',
    input_schema: { type: 'object', properties: { repo: { type: 'string' } }, required: ['repo'] },
    async run(env, { repo }) {
      const r = await gh(env, `/repos/${repo}/pulls?state=open&per_page=30`);
      return r.map((p) => `#${p.number} ${p.title} (${p.head.ref} → ${p.base.ref}) ${p.html_url}`).join('\n') || 'No hay PR abiertos.';
    },
  },
  {
    name: 'github_compare', group: 'github_read',
    description: 'Muestra el diff entre dos ramas o commits (para revisar cambios antes de publicar).',
    input_schema: { type: 'object', properties: { repo: { type: 'string' }, base: { type: 'string' }, head: { type: 'string' } }, required: ['repo', 'base', 'head'] },
    async run(env, { repo, base, head }) {
      const r = await gh(env, `/repos/${repo}/compare/${encodeURIComponent(base)}...${encodeURIComponent(head)}`);
      const out = r.files.map((f) => `### ${f.filename} (+${f.additions} -${f.deletions})\n${(f.patch || '[binario o muy grande]').slice(0, 8000)}`).join('\n\n');
      return `${r.ahead_by} commits por delante.\n${out}`.slice(0, MAX_CHARS);
    },
  },
  {
    name: 'github_merge_pr', group: 'github_write',
    description: 'Fusiona un pull request (publica los cambios). Siempre requiere aprobación del usuario. En Ciudad OnlyCrash fusionar a main = publicar en el juego oficial.',
    input_schema: { type: 'object', properties: { repo: { type: 'string' }, number: { type: 'integer' }, method: { type: 'string', enum: ['merge', 'squash'] } }, required: ['repo', 'number'] },
    needsApproval: () => 'github_merge_pr',
    async run(env, { repo, number, method = 'squash' }) {
      const r = await gh(env, `/repos/${repo}/pulls/${number}/merge`, { method: 'PUT', body: { merge_method: method } });
      return r.merged ? `PR #${number} fusionado (${r.sha.slice(0, 7)}).` : `No se pudo fusionar: ${r.message}`;
    },
  },
];
