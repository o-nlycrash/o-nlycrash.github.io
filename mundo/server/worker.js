/* Servidor en línea de Mundo de Alba: cuentas, personaje, guardado en la nube, jugadores conectados y chat.
   Un solo Durable Object ("main") guarda todo. Pensado para grupos de amigos (decenas de jugadores). */
const VOCS = ['caballero', 'paladin', 'hechicero', 'druida', 'monje'];
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization,content-type', 'access-control-allow-methods': 'GET,POST,PUT,OPTIONS' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', ...CORS } });
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const unhex = s => new Uint8Array(s.match(/../g).map(h => parseInt(h, 16)));
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)));
async function hashPw(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 60000 }, k, 256));
}
const okUser = u => typeof u === 'string' && /^[A-Za-z0-9_]{3,16}$/.test(u);
const okName = n => typeof n === 'string' && /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 ]{3,14}$/.test(n.trim()) && !/\s{2,}/.test(n);
const okCol = c => typeof c === 'string' && /^[0-9a-fA-F]{6}$/.test(c);

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const u = new URL(req.url);
    if (u.pathname === '/' || u.pathname === '/api/ping') return J({ ok: 1, name: 'mundo-online' });
    return env.WORLD.get(env.WORLD.idFromName('main')).fetch(req);
  },
};

export class World {
  constructor(ctx, env) { this.ctx = ctx; this.env = env; this.lastB = 0; this.rl = new Map(); }

  async who(req) {
    const h = req.headers.get('authorization') || '', t = h.startsWith('Bearer ') ? h.slice(7) : new URL(req.url).searchParams.get('token');
    if (!t || !/^[0-9a-f]{48}$/.test(t)) return null;
    const r = await this.ctx.storage.get('t:' + t);
    if (!r || r.exp < Date.now()) return null;
    return r.user;
  }
  async newToken(user) { const t = rnd(24); await this.ctx.storage.put('t:' + t, { user, exp: Date.now() + 30 * 864e5 }); return t; }

  async fetch(req) {
    const u = new URL(req.url), p = u.pathname;
    try {
      if (p === '/ws') return this.ws(req);
      if (p === '/api/register' && req.method === 'POST') return this.register(await req.json(), req);
      if (p === '/api/login' && req.method === 'POST') return this.login(await req.json());
      const user = await this.who(req);
      if (!user) return J({ err: 'Sesión no válida' }, 401);
      if (p === '/api/me') return J({ user, char: (await this.ctx.storage.get('c:' + user.toLowerCase())) || null });
      if (p === '/api/char' && req.method === 'POST') return this.mkChar(user, await req.json());
      if (p === '/api/save' && req.method === 'GET') return J({ save: (await this.ctx.storage.get('s:' + user.toLowerCase())) || null });
      if (p === '/api/save' && req.method === 'PUT') {
        const txt = await req.text();
        if (txt.length > 300000) return J({ err: 'Guardado demasiado grande' }, 413);
        await this.ctx.storage.put('s:' + user.toLowerCase(), txt);
        return J({ ok: 1 });
      }
    } catch (e) { return J({ err: 'Error del servidor' }, 500); }
    return J({ err: 'No existe' }, 404);
  }

  async register(b, req) {
    let { user, pass } = b || {};
    if (b && b.guest) { user = 'inv_' + rnd(4); pass = rnd(12); }
    if (!okUser(user)) return J({ err: 'Usuario: 3 a 16 letras, números o _' }, 400);
    if (typeof pass !== 'string' || pass.length < 6 || pass.length > 64) return J({ err: 'La contraseña debe tener al menos 6 caracteres' }, 400);
    const k = 'u:' + user.toLowerCase();
    if (await this.ctx.storage.get(k)) return J({ err: 'Ese usuario ya existe' }, 409);
    const salt = crypto.getRandomValues(new Uint8Array(16));
    await this.ctx.storage.put(k, { user, salt: hex(salt), h: await hashPw(pass, salt), t: Date.now() });
    const out = { user, token: await this.newToken(user) };
    if (b.guest) out.pass = pass;
    return J(out);
  }
  async login(b) {
    const { user, pass } = b || {};
    if (!okUser(user) || typeof pass !== 'string') return J({ err: 'Usuario o contraseña incorrectos' }, 401);
    const r = await this.ctx.storage.get('u:' + user.toLowerCase());
    if (!r || (await hashPw(pass, unhex(r.salt))) !== r.h) return J({ err: 'Usuario o contraseña incorrectos' }, 401);
    return J({ user: r.user, token: await this.newToken(r.user) });
  }
  async mkChar(user, b) {
    const lk = 'c:' + user.toLowerCase();
    if (await this.ctx.storage.get(lk)) return J({ err: 'Ya tienes personaje' }, 409);
    let { name, voc, cl } = b || {};
    if (!okName(name)) return J({ err: 'Nombre: 3 a 14 letras o números' }, 400);
    name = name.trim();
    if (!VOCS.includes(voc)) return J({ err: 'Vocación no válida' }, 400);
    const c = {};
    if (cl && typeof cl === 'object') for (const k of Object.keys(cl).slice(0, 6)) if (/^[a-z]{2,8}$/.test(k) && okCol(cl[k])) c[k] = cl[k].toLowerCase();
    const nk = 'n:' + name.toLowerCase();
    if (await this.ctx.storage.get(nk)) return J({ err: 'Ese nombre de personaje ya está en uso' }, 409);
    const ch = { name, voc, cl: c, t: Date.now() };
    await this.ctx.storage.put(nk, user); await this.ctx.storage.put(lk, ch);
    return J({ char: ch });
  }

  /* ---- tiempo real ---- */
  async ws(req) {
    if (req.headers.get('upgrade') !== 'websocket') return new Response('ws', { status: 426 });
    const user = await this.who(req);
    if (!user) return new Response('auth', { status: 401 });
    const ch = await this.ctx.storage.get('c:' + user.toLowerCase());
    if (!ch) return new Response('char', { status: 409 });
    for (const w of this.ctx.getWebSockets()) { const a = w.deserializeAttachment(); if (a && a.u === user.toLowerCase()) { try { w.close(4000, 'Otra sesión') } catch (e) {} } }
    const pair = new WebSocketPair(), [cl, sv] = [pair[0], pair[1]];
    this.ctx.acceptWebSocket(sv);
    sv.serializeAttachment({ u: user.toLowerCase(), name: ch.name, voc: ch.voc, cl: ch.cl, lvl: 1, x: 0, z: 0, r: 0, m: 0 });
    sv.send(JSON.stringify({ t: 'hi', you: ch.name, players: this.list(sv) }));
    this.broadcast({ t: 'join', p: this.pub(sv.deserializeAttachment()) }, sv);
    this.broadcast({ t: 'chat', k: 's', x: ch.name + ' se conectó.' }, sv);
    return new Response(null, { status: 101, webSocket: cl });
  }
  pub(a) { return { name: a.name, voc: a.voc, cl: a.cl, lvl: a.lvl, x: a.x, z: a.z, r: a.r, m: a.m, g: a.g || 0 }; }
  list(except) { const o = []; for (const w of this.ctx.getWebSockets()) { if (w === except) continue; const a = w.deserializeAttachment(); if (a) o.push(this.pub(a)); } return o; }
  broadcast(msg, except) { const s = JSON.stringify(msg); for (const w of this.ctx.getWebSockets()) { if (w !== except) try { w.send(s) } catch (e) {} } }

  async webSocketMessage(ws, data) {
    let m; try { m = JSON.parse(data) } catch (e) { return }
    const a = ws.deserializeAttachment(); if (!a) return;
    const now = Date.now();
    if (m.t === 'pos') {
      if (typeof m.x !== 'number' || typeof m.z !== 'number') return;
      a.x = Math.round(m.x * 100) / 100; a.z = Math.round(m.z * 100) / 100; a.r = Math.round((+m.r || 0) * 100) / 100; a.m = m.m ? 1 : 0; if (m.l) a.lvl = Math.min(999, m.l | 0);
      ws.serializeAttachment(a);
      if (now - this.lastB > 180) {
        this.lastB = now;
        const all = []; for (const w of this.ctx.getWebSockets()) { const q = w.deserializeAttachment(); if (q) all.push([q.name, q.x, q.z, q.r, q.m, q.lvl]); }
        const s = JSON.stringify({ t: 'snap', p: all }); for (const w of this.ctx.getWebSockets()) try { w.send(s) } catch (e) {}
      }
    } else if (m.t === 'chat') {
      const last = this.rl.get(a.u) || 0; if (now - last < 700) return; this.rl.set(a.u, now);
      const x = String(m.x || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 255); if (!x) return;
      this.broadcast({ t: 'chat', k: 'l', n: a.name, x });
    } else if (m.t === 'skin') { a.g = m.g | 0; ws.serializeAttachment(a); }
  }
  async webSocketClose(ws) { const a = ws.deserializeAttachment(); if (a) { this.broadcast({ t: 'leave', name: a.name }, ws); this.broadcast({ t: 'chat', k: 's', x: a.name + ' se desconectó.' }, ws); } }
  async webSocketError(ws) { await this.webSocketClose(ws); }
}

