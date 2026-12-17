# Servidor en línea de Mundo de Alba

Cuentas, personaje, guardado en la nube, jugadores conectados y chat.

## Encenderlo (una sola vez)
1. Cloudflare → Workers y Pages → Crear → Importar un repositorio → elige `o-nlycrash.github.io`.
2. Nombre del proyecto: `mundo-online` (debe llamarse así).
3. Directorio raíz: `mundo/server`. Comando de implementación: `npx wrangler deploy`.
4. Listo: queda en `https://mundo-online.<tu-usuario>.workers.dev`. Si tu dirección es distinta de
   `mashauriona`, cambia la constante `SERVER` al inicio de `mundo/js/net.js`.

Probar local: `cd mundo/server && npm i && npx wrangler dev --port 8790` y abrir el juego con `?server=http://localhost:8790`.
