# ONLYCRASH AI

Asistente personal de IA de o_nlycrash. Claude API como cerebro, Cloudflare Workers + D1 como servidor.

## Qué hay

- `src/index.js` — API (login, conversaciones, memoria, ajustes, gasto, registro, archivos).
- `src/agent.js` — ciclo del agente: una vuelta por llamada, aprobaciones, topes de gasto.
- `src/tools/` — herramientas modulares (GitHub, memoria/proyectos). Para añadir una, crea un archivo y regístralo en `src/tools/index.js`.
- `src/pricing.js` — precios oficiales por modelo y cálculo del gasto.
- `public/` — la app (chat responsive, instalable en iPhone/iPad como app).
- `test/` — pruebas con una API de Claude simulada (no gastan créditos).

Herramientas de Anthropic usadas: `web_search`, `web_fetch` y `code_execution` (crea PDF/DOCX/XLSX/CSV, corre pruebas). La ejecución de código no se cobra aparte cuando va junto con la búsqueda web.

## Secretos en Cloudflare

| Nombre | Para qué |
|---|---|
| `ANTHROPIC_API_KEY` | Claude (ya existe) |
| `APP_PASSWORD` | Contraseña para entrar a la app |
| `GITHUB_TOKEN` | Token fine-grained de GitHub (Contents y Pull requests: lectura y escritura) |

## Seguridad

- La clave de Claude nunca llega al navegador.
- Siempre piden aprobación: escribir en la rama principal, fusionar PR y borrar archivos. No se puede quitar desde Ajustes y el agente no tiene herramientas para cambiar ajustes.
- Topes de gasto: diario, mensual y por tarea; si se alcanza, el agente se detiene.
- Todas las acciones quedan en el Registro.

## Probar en local

```
npm install
node test/mock-anthropic.mjs &      # Claude simulado
npx wrangler dev --local &          # usa .dev.vars
node test/e2e.mjs && node test/github-write.test.mjs
```
