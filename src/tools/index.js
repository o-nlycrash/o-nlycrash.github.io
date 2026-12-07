// Registro modular de herramientas. Para añadir una capacidad nueva:
// crea un archivo con un array de herramientas { name, group, description, input_schema, run, needsApproval? }
// e impórtalo aquí. "group" es el interruptor de Ajustes que la activa (null = siempre activa).
import { githubTools } from './github.js';
import { memoryTools } from './memory.js';

export const CLIENT_TOOLS = [...githubTools, ...memoryTools];
const byName = Object.fromEntries(CLIENT_TOOLS.map((t) => [t.name, t]));
export const getTool = (n) => byName[n];

// Herramientas que ejecuta Anthropic en sus servidores.
export const SERVER_TOOL_VERSIONS = {
  code_execution: 'code_execution_20260521',
  web_search: 'web_search_20260209',
  web_fetch: 'web_fetch_20260209',
};

export function buildToolList(settings) {
  const on = settings.tools;
  const list = [];
  if (on.code_execution) list.push({ type: SERVER_TOOL_VERSIONS.code_execution, name: 'code_execution' });
  if (on.web_search) list.push({ type: SERVER_TOOL_VERSIONS.web_search, name: 'web_search', max_uses: 8 });
  if (on.web_fetch) list.push({ type: SERVER_TOOL_VERSIONS.web_fetch, name: 'web_fetch', max_uses: 10 });
  for (const t of CLIENT_TOOLS) {
    if (t.group && !on[t.group]) continue;
    list.push({ name: t.name, description: t.description, input_schema: t.input_schema });
  }
  if (list.length) list[list.length - 1] = { ...list[list.length - 1], cache_control: { type: 'ephemeral' } };
  return list;
}
