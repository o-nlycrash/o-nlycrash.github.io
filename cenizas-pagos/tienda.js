// Trajes legendarios de Pueblo de las Cenizas. Logica pura: recibe la base de datos y Stripe, asi se puede probar sin cobrar.
// El precio lo decide SIEMPRE el servidor. Los numeros de traje son los de cenizas/fuente/traje-datos.js
const TRAJES = { dragon: [4, "Dragón"], escarcha: [5, "Escarcha"], segador: [6, "Segador"], fenix: [7, "Fénix"], vacio: [9, "Vacío"] };
const CUATRO = [4, 5, 6, 7]; // los del combo
const CREADOR = "BqVlkuZvBNOIuGkfzPxVlv9NnN03"; // la cuenta del creador tiene todos los trajes
const APOYO = { apoyo_3: 300, apoyo_5: 500, apoyo_10: 1000, apoyo_20: 2000 }; // apoyo voluntario: no entrega nada
// rubies: la moneda de paga. El saldo vive solo aqui (cenizasCompras/{uid}.r); el juego nunca lo escribe
const RUBIES = { rubi_250: [250, 299], rubi_600: [600, 599], rubi_1300: [1300, 1199], inicio: [250, 499] }; // inicio: paquete de fundador, una vez por cuenta; el oro y los objetos los entrega el servidor del mundo
// lo que se compra con rubies. Nada de esto da ventaja al pelear. m: montura, u: aura (los nombres son los de cenizas/fuente)
const PRECIO = { traje: 700, montura: 600, aura: 300, nombre: 250, personaje: 900 };
const MONTURAS = ["espectral", "brasero", "ventisca"], AURAS = ["dorada", "brasas", "escarcha", "vacio"];
const MERC = { min: 25, max: 5000, ofertas: 5, dias: 14, corte: 0.03 };
const UNO = 699, COMBO = 2099, TOPE_DIA = 5000;
const SITIO = "https://o-nlycrash.github.io/cenizas/";
class Falla extends Error { constructor(codigo, texto) { super(texto); this.codigo = codigo; } }

// el oro lo guarda el servidor del mundo: cuando alguien paga una oferta deja un boleto, y aqui se le pregunta si es verdad
const boletoDe = async (c) => { const r = await fetch("https://cenizas.mashauriona.workers.dev/boleto?c=" + c, { signal: AbortSignal.timeout(8000) }); if (r.status === 404) return null; if (!r.ok) throw new Error("mundo " + r.status); return r.json(); };

module.exports = ({ db, FieldValue, stripe, ahora = Date.now, boleto = boletoDe }) => {
  const dueno = (uid) => db.doc("cenizasCompras/" + uid);
  const tiene = async (uid, jefe) => { if (jefe || uid === CREADOR) return Object.values(TRAJES).map((q) => q[0]); const q = await dueno(uid).get(); return q.exists ? q.data().t || [] : []; };
  // pregunta a Stripe por los pagos abiertos y entrega los que ya se cobraron (una sola vez cada uno)
  async function revisar(uid, jefe) {
    const abiertos = await db.collection("cenizasPagos").where("uid", "==", uid).where("estado", "==", "abierto").limit(10).get();
    let nuevos = [], rubies = 0;
    for (const d of abiertos.docs) {
      const s = await stripe().checkout.sessions.retrieve(d.id);
      if (s.payment_status === "paid" && s.metadata && s.metadata.uid === uid) {
        const dados = await db.runTransaction(async (tx) => {
          const cur = await tx.get(d.ref); if (!cur.exists || cur.data().estado !== "abierto") return [];
          const t = cur.data().t;
          const ru = cur.data().ru || 0, ini = cur.data().que === "inicio";
          tx.update(d.ref, { estado: "pagado", pagado: FieldValue.serverTimestamp(), total: s.amount_total || 0, intento: s.payment_intent || null });
          if (t.length) tx.set(dueno(uid), { t: FieldValue.arrayUnion(...t), at: FieldValue.serverTimestamp() }, { merge: true });
          if (ru) { tx.set(dueno(uid), { r: FieldValue.increment(ru), ...(ini ? { ini: true, ip: true } : {}), at: FieldValue.serverTimestamp() }, { merge: true }); }
          return { t, ru };
        });
        nuevos = nuevos.concat(dados.t || []); rubies += dados.ru || 0;
      } else if (s.status === "expired") await d.ref.update({ estado: "vencido" });
    }
    return { tiene: await tiene(uid, jefe), nuevos, apoyo: true, inv: true, rubies, bolsa: await bolsa(uid, jefe) };
  }
  async function pagar(uid, que, nick, jefe) {
    const combo = que === "combo", dona = Object.hasOwn(APOYO, String(que)), rub = Object.hasOwn(RUBIES, String(que)) ? RUBIES[que] : null;
    if (!combo && !dona && !rub && !Object.hasOwn(TRAJES, que)) throw new Falla("invalid-argument", "Ese traje no existe.");
    const t = dona || rub ? [] : combo ? CUATRO.slice() : [TRAJES[que][0]];
    const ya = (await revisar(uid, jefe)).tiene; // por si acaba de pagar y vuelve a tocar
    if (dona || rub ? false : combo ? CUATRO.some((n) => ya.includes(n)) : ya.includes(t[0])) throw new Falla("already-exists", combo ? "Ya tienes uno de esos cuatro trajes: compra los que te faltan por separado." : "Ese traje ya es tuyo.");
    if (que === "inicio") { const q = await dueno(uid).get(); if (q.exists && q.data().ini) throw new Falla("already-exists", "El paquete de fundador se compra una sola vez, y ya es tuyo."); }
    // las paginas de pago que quedaron abiertas se cierran para que nadie pague dos veces lo mismo
    const abiertos = await db.collection("cenizasPagos").where("uid", "==", uid).where("estado", "==", "abierto").limit(10).get();
    for (const d of abiertos.docs) {
      try { await stripe().checkout.sessions.expire(d.id); await d.ref.update({ estado: "vencido" }); }
      catch (e) { throw new Falla("failed-precondition", "Tu pago anterior se está procesando. Espera un momento y vuelve a entrar."); }
    }
    const cents = dona ? APOYO[que] : rub ? rub[1] : combo ? COMBO : UNO;
    const pagos = await db.collection("cenizasPagos").where("uid", "==", uid).where("estado", "==", "pagado").get();
    let hoy = 0; pagos.forEach((d) => { const p = d.data(), m = p.pagado && p.pagado.toMillis ? p.pagado.toMillis() : 0; if (m > ahora() - 864e5) hoy += p.cents || 0; });
    if (hoy + cents > TOPE_DIA) throw new Falla("resource-exhausted", "Llegaste al límite de compras de hoy. Vuelve mañana.");
    const n = String(nick || "").replace(/[^\p{L} ]/gu, "").slice(0, 14) || "?";
    const nombre = dona ? "Apoyo al juego" : que === "inicio" ? "Paquete de fundador" : rub ? rub[0] + " rubíes" : combo ? "Combo: Dragón, Escarcha, Segador y Fénix" : "Traje legendario " + TRAJES[que][1];
    const metadata = { uid, nick: n, pack: "cenizas_" + que, juego: "cenizas" };
    const s = await stripe().checkout.sessions.create({
      mode: "payment", client_reference_id: uid, metadata, payment_intent_data: { metadata },
      line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: cents, product_data: { name: "Pueblo de las Cenizas · " + nombre, description: dona ? "Aporte voluntario para seguir creando el juego. No entrega objetos ni ventajas." : que === "inicio" ? "250 rubíes, 15.000 de oro, pociones, mochila verde, título y aura. Objetos virtuales para usar solo dentro del juego. Una vez por cuenta." : rub ? "Moneda virtual para usar solo dentro del juego. No se cambia por dinero." : "Objeto virtual para usar dentro del juego. Incluye versión hombre y mujer.", ...(dona ? {} : { tax_code: "txcd_10201003" }) } } }],
      custom_text: { submit: { message: dona ? "Donación voluntaria. No se devuelve." : "Compra final: no hay reembolsos. Se entrega en tu cuenta al confirmarse el pago." } },
      success_url: SITIO + (dona ? "?pago=gracias" : rub ? "?pago=rubies" : "?pago=ok"), cancel_url: SITIO + "?pago=cancelado", expires_at: Math.floor(ahora() / 1000) + 3600,
    });
    await db.doc("cenizasPagos/" + s.id).set({ uid, nick: n, que, t, ...(rub ? { ru: rub[0] } : {}), cents, estado: "abierto", creado: FieldValue.serverTimestamp() });
    return { url: s.url };
  }
  // ---------- rubies
  const es = (uid, jefe) => jefe || uid === CREADOR, ofertas = () => db.collection("cenizasOfertas"), num = (v, a, b) => (Number.isInteger(v) && v >= a && v <= b ? v : null);
  const forma = (c, todo) => ({ r: c.r || 0, m: todo ? MONTURAS : c.m || [], u: todo ? AURAS : c.u || [], dos: !!c.dos, ini: !!c.ini, ip: !!c.ip, cobro: c.cobro || 0, ult: c.ult || [] });
  async function bolsa(uid, jefe) { const q = await dueno(uid).get(); return { ...forma(q.exists ? q.data() : {}, es(uid, jefe)), libre: es(uid, jefe) }; }
  const cobraTx = (c, p) => { const r = (c.r || 0) - p; if (r < 0) throw new Falla("failed-precondition", "Te faltan " + -r + " rubíes."); return r; };
  async function gastar(uid, d, jefe) {
    const [tipo, k] = String(d.que || "").split(":"), libre = es(uid, jefe), at = FieldValue.serverTimestamp();
    if (!Object.hasOwn(PRECIO, tipo)) throw new Falla("invalid-argument", "Eso no está en la tienda.");
    const p = libre ? 0 : PRECIO[tipo], ref = dueno(uid);
    if (tipo === "nombre") return renombra(uid, d, p, libre);
    const dato = tipo === "traje" ? (Object.hasOwn(TRAJES, k) ? ["t", TRAJES[k][0]] : null) : tipo === "montura" ? (MONTURAS.includes(k) ? ["m", k] : null) : tipo === "aura" ? (AURAS.includes(k) ? ["u", k] : null) : ["dos", true];
    if (!dato) throw new Falla("invalid-argument", "Eso no está en la tienda.");
    await db.runTransaction(async (tx) => {
      const q = await tx.get(ref), c = q.exists ? q.data() : {}, v = c[dato[0]];
      if ((libre && dato[0] !== "dos") || (dato[0] === "dos" ? v : (v || []).includes(dato[1]))) throw new Falla("already-exists", "Eso ya es tuyo.");
      tx.set(ref, { ...c, r: cobraTx(c, p), [dato[0]]: dato[0] === "dos" ? true : [...(v || []), dato[1]], at });
    });
    return revisa1(uid, jefe);
  }
  const revisa1 = async (uid, jefe) => ({ tiene: await tiene(uid, jefe), bolsa: await bolsa(uid, jefe) });
  // cambio de nombre: el nombre viejo queda libre y el nuevo reservado, todo a la vez
  async function renombra(uid, d, p, libre) {
    const id = d.dos ? uid + "_2" : uid, n = arregla(d.nombre, libre), malo = malNombre(n, libre); if (malo) throw new Falla("invalid-argument", malo);
    const k = clave(n), pj = db.doc("cenizas/" + id), ref = dueno(uid), nue = db.doc("cenizasNombres/" + k);
    await db.runTransaction(async (tx) => {
      const [a, b, q] = [await tx.get(pj), await tx.get(nue), await tx.get(ref)], c = q.exists ? q.data() : {};
      if (!a.exists) throw new Falla("not-found", "Ese personaje no existe."); const v = a.data(); if (v.n === n) throw new Falla("already-exists", "Ya te llamas así.");
      if (b.exists && b.data().uid !== id) throw new Falla("already-exists", "Ese nombre ya es de otro jugador. Prueba otro.");
      const r = cobraTx(c, p);
      if (v.k !== k) { tx.delete(db.doc("cenizasNombres/" + v.k)); tx.set(nue, { uid: id }); }
      tx.update(pj, { n, k }); tx.set(ref, { ...c, r, at: FieldValue.serverTimestamp() });
    });
    return { n, bolsa: await bolsa(uid, libre) };
  }
  // ---------- rubies por oro entre jugadores: los rubies en venta quedan apartados aqui; el oro se le guarda al vendedor hasta que lo recoja
  async function vencidas() { const q = await ofertas().where("vence", "<", ahora()).limit(5).get(); for (const o of q.docs) await quita(o.ref, null).catch(() => 0); }
  const quita = (ref, uid) => db.runTransaction(async (tx) => { const o = await tx.get(ref); if (!o.exists || (uid && o.data().uid !== uid)) throw new Falla("not-found", "Esa oferta ya no está."); const v = o.data(), q = await tx.get(dueno(v.uid)), c = q.exists ? q.data() : {}; tx.delete(ref); tx.set(dueno(v.uid), { ...c, r: (c.r || 0) + v.r, of: Math.max(0, (c.of || 0) - 1) }); });
  const lista = async (uid) => { const q = await ofertas().orderBy("cu").limit(40).get(), m = await ofertas().where("uid", "==", uid).limit(MERC.ofertas).get(), f = (d) => { const o = d.data(); return { id: d.id, r: o.r, p: o.p, n: o.n, mio: o.uid === uid }; }; return { l: q.docs.filter((d) => d.data().uid !== uid).map(f), mias: m.docs.map(f) }; };
  async function mercado(uid, d, jefe) {
    if (d.op === "lista") { await vencidas(); return { ...(await lista(uid)), bolsa: await bolsa(uid, jefe) }; }
    if (d.op === "poner") {
      const r = num(d.r, MERC.min, MERC.max), p = num(d.p, 1, 1e10); if (!r || !p) throw new Falla("invalid-argument", "Pon entre " + MERC.min + " y " + MERC.max + " rubíes y un precio en oro.");
      const n = String(d.nick || "").replace(/[^\p{L} ]/gu, "").slice(0, 14) || "?", ref = ofertas().doc();
      await db.runTransaction(async (tx) => { const q = await tx.get(dueno(uid)), c = q.exists ? q.data() : {}; if ((c.of || 0) >= MERC.ofertas) throw new Falla("failed-precondition", "Ya tienes " + MERC.ofertas + " ofertas puestas."); tx.set(dueno(uid), { ...c, r: cobraTx(c, r), of: (c.of || 0) + 1 }); tx.set(ref, { uid, n, r, p, cu: p / r, vence: ahora() + MERC.dias * 864e5 }); });
    } else if (d.op === "quitar") { if (!/^\w{4,40}$/.test(d.id || "")) throw new Falla("invalid-argument", "Esa oferta no existe."); await quita(ofertas().doc(d.id), uid); }
    else if (d.op === "comprar") {
      if (!/^\w{4,40}$/.test(d.id || "") || !/^\w{6,40}$/.test(d.c || "")) throw new Falla("invalid-argument", "Esa oferta no existe."); const ref = ofertas().doc(d.id);
      const ya = await dueno(uid).get(); if (ya.exists && (ya.data().ult || []).includes(d.c)) return { ...(await lista(uid)), bolsa: await bolsa(uid, jefe) };
      const bo = await boleto(d.c); if (!bo || bo.cta !== uid || bo.id !== d.id || bo.p !== d.p) throw new Falla("permission-denied", "Ese pago no es válido. Recarga el juego.");
      await db.runTransaction(async (tx) => {
        const o = await tx.get(ref), a = await tx.get(dueno(uid)), ca = a.exists ? a.data() : {}; if ((ca.ult || []).includes(d.c)) return;
        if (!o.exists) throw new Falla("not-found", "Alguien se te adelantó."); const v = o.data(); if (v.uid === uid) throw new Falla("invalid-argument", "Esa oferta es tuya."); if (v.p !== d.p) throw new Falla("aborted", "El precio cambió. Mira la lista otra vez.");
        const b = await tx.get(dueno(v.uid)), cb = b.exists ? b.data() : {};
        tx.delete(ref); tx.set(dueno(uid), { ...ca, r: (ca.r || 0) + v.r, ult: [...(ca.ult || []), d.c].slice(-12) });
        tx.set(dueno(v.uid), { ...cb, of: Math.max(0, (cb.of || 0) - 1), cobro: (cb.cobro || 0) + Math.floor(v.p * (1 - MERC.corte)) });
      });
    } else if (d.op === "cobrar") { // con el mismo codigo devuelve lo mismo: si se corta la conexion no se pierde ni se duplica
      if (!/^\w{6,24}$/.test(d.c || "")) throw new Falla("invalid-argument", "No entendí eso."); let oro = 0, ini = 0;
      await db.runTransaction(async (tx) => { const q = await tx.get(dueno(uid)), c = q.exists ? q.data() : {}; if (c.pg && c.pg.c === d.c) { oro = c.pg.g; ini = c.pg.i || 0; return; } oro = c.cobro || 0; ini = c.ip ? 1 : 0; if (oro || ini) tx.set(dueno(uid), { ...c, cobro: 0, ip: false, pg: { c: d.c, g: oro, i: ini } }); });
      return { oro, ini, bolsa: await bolsa(uid, jefe) };
    }
    else if (d.op !== "ver") throw new Falla("invalid-argument", "No entendí eso.");
    return { ...(d.op === "ver" ? {} : await lista(uid)), bolsa: await bolsa(uid, jefe) };
  }
  const rubies = (uid, d, jefe) => (d.op === "gastar" ? gastar(uid, d, jefe) : mercado(uid, d, jefe));
  return { revisar, pagar, rubies };
};
module.exports.Falla = Falla;
// los mismos limites de nombre que cenizas/fuente/inicio.js
const PROH = /^(admin|adm|gm|cm|moderador|soporte|invitado|onlycrash)\b|put[ao]|mierda|verga|pendej|cabron|culer|nazi|hitler|nigg|fuck|shit|bitch|maric/i, VECINOS = /^(borgan|mirna|tob[ií]as|aldric|osric|padre|sigrid|hakon|severino|garrido|baltasar|nerea|odalys|roderic|leona|valdric|elowen|rufo|bram|bruno)$/i;
const arregla = (t, jefe) => { const n = String(t || "").slice(0, 40).replace(/\s+/g, " ").trim().split(" ").map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()).join(" "); return jefe && n === "Onlycrash" ? "OnlyCrash" : n; };
const clave = (n) => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ /g, "-");
const malNombre = (n, jefe) => (n.length < 3 ? "El nombre necesita al menos 3 letras." : n.length > 14 ? "El nombre puede tener hasta 14 letras." : !/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+( [A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)?$/.test(n) ? "Usa solo letras y, si quieres, un espacio." : !(jefe && n === "OnlyCrash") && (PROH.test(n) || VECINOS.test(n)) ? "Ese nombre no se puede usar. Prueba otro." : "");
