// Recibe los avisos firmados de Kick y los pasa a la PC. No guarda mensajes ni claves.
import { DurableObject } from "cloudflare:workers";
const ID = /^\d{1,15}$/;
let llave = null, llaveT = 0;
async function traeLlave(env, nueva) {
  if (llave && !nueva && Date.now() - llaveT < 36e5) return llave;
  const r = await fetch(env.LLAVE_URL || "https://api.kick.com/public/v1/public-key"); const j = await r.json();
  const b = Uint8Array.from(atob(j.data.public_key.replace(/-----[^-]+-----|\s/g, "")), (c) => c.charCodeAt(0));
  llave = await crypto.subtle.importKey("spki", b, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]); llaveT = Date.now(); return llave;
}
async function buena(env, h, cuerpo) {
  let f; try { f = Uint8Array.from(atob(h.get("kick-event-signature") || ""), (c) => c.charCodeAt(0)); } catch { return false; } if (!f.length) return false;
  const t = h.get("kick-event-message-timestamp") || "", m = new TextEncoder().encode(`${h.get("kick-event-message-id")}.${t}.${cuerpo}`);
  if (!(Math.abs(Date.now() - Date.parse(t)) < 9e5)) return false;
  const v = async (n) => crypto.subtle.verify("RSASSA-PKCS1-v1_5", await traeLlave(env, n), f, m);
  return (await v(false)) || (Date.now() - llaveT > 6e4 && v(true));
}
export class Sala extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.vistos = new Set(); ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong")); }
  async fetch() { for (const w of this.ctx.getWebSockets().slice(0, -4)) try { w.close(1000, "otra conexion"); } catch { } const [a, b] = Object.values(new WebSocketPair()); this.ctx.acceptWebSocket(b); return new Response(null, { status: 101, webSocket: a }); }
  pasa(id, tipo, cuerpo) { if (this.vistos.has(id)) return; this.vistos.add(id); if (this.vistos.size > 300) this.vistos.delete(this.vistos.values().next().value); const s = JSON.stringify({ tipo, d: cuerpo }); for (const w of this.ctx.getWebSockets()) try { w.send(s); } catch { } }
  webSocketMessage() { } webSocketClose(w, c) { try { w.close(); } catch { } }
}
export default {
  async fetch(q, env, ctx) {
    const u = new URL(q.url), sala = (id) => env.SALA.get(env.SALA.idFromName(id));
    if (u.pathname === "/kick" && q.method === "POST") {
      const c = await q.text(); if (c.length > 6e4 || !(await buena(env, q.headers, c))) return new Response("firma", { status: 401 });
      let d; try { d = JSON.parse(c); } catch { return new Response("json", { status: 400 }); }
      const id = String(d.broadcaster?.user_id || ""); if (ID.test(id)) ctx.waitUntil(sala(id).pasa(q.headers.get("kick-event-message-id"), q.headers.get("kick-event-type"), d));
      return new Response("ok");
    }
    if (u.pathname === "/oye" && q.headers.get("upgrade") === "websocket") { const id = u.searchParams.get("canal") || ""; return ID.test(id) ? sala(id).fetch(q) : new Response("canal", { status: 400 }); }
    if (u.pathname === "/") return new Response("El puente de Kick está listo.", { headers: { "content-type": "text/plain; charset=utf-8" } });
    return new Response("no", { status: 404 });
  }
};
