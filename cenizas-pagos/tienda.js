// Trajes legendarios de Pueblo de las Cenizas. Logica pura: recibe la base de datos y Stripe, asi se puede probar sin cobrar.
// El precio lo decide SIEMPRE el servidor. Los numeros de traje son los de cenizas/fuente/traje-datos.js
const TRAJES = { dragon: [4, "Dragón"], escarcha: [5, "Escarcha"], segador: [6, "Segador"], fenix: [7, "Fénix"] };
const CREADOR = "BqVlkuZvBNOIuGkfzPxVlv9NnN03"; // la cuenta del creador tiene todos los trajes
const APOYO = { apoyo_3: 300, apoyo_5: 500, apoyo_10: 1000, apoyo_20: 2000 }; // apoyo voluntario: no entrega nada
const UNO = 699, COMBO = 2099, TOPE_DIA = 5000;
const SITIO = "https://o-nlycrash.github.io/cenizas/";
class Falla extends Error { constructor(codigo, texto) { super(texto); this.codigo = codigo; } }

module.exports = ({ db, FieldValue, stripe, ahora = Date.now }) => {
  const dueno = (uid) => db.doc("cenizasCompras/" + uid);
  const tiene = async (uid, jefe) => { if (jefe || uid === CREADOR) return Object.values(TRAJES).map((q) => q[0]); const q = await dueno(uid).get(); return q.exists ? q.data().t || [] : []; };
  // pregunta a Stripe por los pagos abiertos y entrega los que ya se cobraron (una sola vez cada uno)
  async function revisar(uid, jefe) {
    const abiertos = await db.collection("cenizasPagos").where("uid", "==", uid).where("estado", "==", "abierto").limit(10).get();
    let nuevos = [];
    for (const d of abiertos.docs) {
      const s = await stripe().checkout.sessions.retrieve(d.id);
      if (s.payment_status === "paid" && s.metadata && s.metadata.uid === uid) {
        const dados = await db.runTransaction(async (tx) => {
          const cur = await tx.get(d.ref); if (!cur.exists || cur.data().estado !== "abierto") return [];
          const t = cur.data().t;
          tx.update(d.ref, { estado: "pagado", pagado: FieldValue.serverTimestamp(), total: s.amount_total || 0, intento: s.payment_intent || null });
          if (t.length) tx.set(dueno(uid), { t: FieldValue.arrayUnion(...t), at: FieldValue.serverTimestamp() }, { merge: true });
          return t;
        });
        nuevos = nuevos.concat(dados);
      } else if (s.status === "expired") await d.ref.update({ estado: "vencido" });
    }
    return { tiene: await tiene(uid, jefe), nuevos, apoyo: true };
  }
  async function pagar(uid, que, nick, jefe) {
    const combo = que === "combo", dona = Object.hasOwn(APOYO, String(que));
    if (!combo && !dona && !Object.hasOwn(TRAJES, que)) throw new Falla("invalid-argument", "Ese traje no existe.");
    const t = dona ? [] : combo ? Object.values(TRAJES).map((q) => q[0]) : [TRAJES[que][0]];
    const ya = (await revisar(uid, jefe)).tiene; // por si acaba de pagar y vuelve a tocar
    if (dona ? false : combo ? ya.length : ya.includes(t[0])) throw new Falla("already-exists", combo ? "Ya tienes un traje legendario: compra los que te faltan por separado." : "Ese traje ya es tuyo.");
    // las paginas de pago que quedaron abiertas se cierran para que nadie pague dos veces lo mismo
    const abiertos = await db.collection("cenizasPagos").where("uid", "==", uid).where("estado", "==", "abierto").limit(10).get();
    for (const d of abiertos.docs) {
      try { await stripe().checkout.sessions.expire(d.id); await d.ref.update({ estado: "vencido" }); }
      catch (e) { throw new Falla("failed-precondition", "Tu pago anterior se está procesando. Espera un momento y vuelve a entrar."); }
    }
    const cents = dona ? APOYO[que] : combo ? COMBO : UNO;
    const pagos = await db.collection("cenizasPagos").where("uid", "==", uid).where("estado", "==", "pagado").get();
    let hoy = 0; pagos.forEach((d) => { const p = d.data(), m = p.pagado && p.pagado.toMillis ? p.pagado.toMillis() : 0; if (m > ahora() - 864e5) hoy += p.cents || 0; });
    if (hoy + cents > TOPE_DIA) throw new Falla("resource-exhausted", "Llegaste al límite de compras de hoy. Vuelve mañana.");
    const n = String(nick || "").replace(/[^\p{L} ]/gu, "").slice(0, 14) || "?";
    const nombre = dona ? "Apoyo al juego" : combo ? "Combo: los 4 trajes legendarios" : "Traje legendario " + TRAJES[que][1];
    const metadata = { uid, nick: n, pack: "cenizas_" + que, juego: "cenizas" };
    const s = await stripe().checkout.sessions.create({
      mode: "payment", client_reference_id: uid, metadata, payment_intent_data: { metadata },
      line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: cents, product_data: { name: "Pueblo de las Cenizas · " + nombre, description: dona ? "Aporte voluntario para seguir creando el juego. No entrega objetos ni ventajas." : "Objeto virtual para usar dentro del juego. Incluye versión hombre y mujer.", ...(dona ? {} : { tax_code: "txcd_10201003" }) } } }],
      success_url: SITIO + (dona ? "?pago=gracias" : "?pago=ok"), cancel_url: SITIO + "?pago=cancelado", expires_at: Math.floor(ahora() / 1000) + 3600,
    });
    await db.doc("cenizasPagos/" + s.id).set({ uid, nick: n, que, t, cents, estado: "abierto", creado: FieldValue.serverTimestamp() });
    return { url: s.url };
  }
  return { revisar, pagar };
};
module.exports.Falla = Falla;
