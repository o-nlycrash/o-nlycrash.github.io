// Pagos reales de Ciudad OnlyCrash: Stripe Checkout + Firebase.
// - crearPago: abre la página de pago de Stripe para un paquete de monedas.
// - revisarPagos: pregunta a Stripe si los pagos del jugador ya se cobraron y le entrega las monedas
//   (una sola vez por pago). No hace falta webhook.
// Las monedas pagadas se suman en players/{uid}.paid; el juego las pasa al monedero.
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const admin = require("firebase-admin");

admin.initializeApp();
const db = admin.firestore();
const FieldValue = admin.firestore.FieldValue;
const STRIPE_KEY = defineSecret("STRIPE_SECRET_KEY");

// Mismos paquetes que en game.js (el precio real lo decide SIEMPRE el servidor)
const PACKS = {
  p399:  { coins: 4000,  cents: 399,  name: "4,000 monedas" },
  p999:  { coins: 12000, cents: 999,  name: "12,000 monedas" },
  p1999: { coins: 26000, cents: 1999, name: "26,000 monedas" },
  p4999: { coins: 70000, cents: 4999, name: "70,000 monedas" },
  // poderes premium: se pagan una sola vez y quedan en players/{uid}.prem
  dragon: { coins: 0, cents: 699, name: "Poder: Furia del Dragón", item: "dragon" },
  pase1: { coins: 0, cents: 499, name: "Pase de temporada 1 (Neón)", item: "pase1" },
  // pase+: pase premium y 10 niveles del pase de una vez; "salto" es solo los 10 niveles para quien ya tiene el pase
  pase1p: { coins: 0, cents: 999, name: "Pase+ de temporada 1 (pase + 10 niveles)", item: "pase1p" },
  pase1s: { coins: 0, cents: 499, name: "Salto de 10 niveles del pase", item: "pase1s", needs: ["pase1"] },
  // paquete de inicio: una sola vez por cuenta (monedas + guadaña + objetos)
  starter: { coins: 2000, cents: 199, name: "Paquete de inicio", item: "starter", items: ["starter", "w_guadana"] },
  // impulsos de XP: se pueden comprar varias veces (cada compra queda con su fecha)
  bx1: { coins: 0, cents: 199, name: "Impulso de XP doble (1 día)", item: "bx1", repeat: true },
  bx7: { coins: 0, cents: 499, name: "Impulso de XP doble (7 días)", item: "bx7", repeat: true },
  // VIP 30 días (se puede renovar; cada compra suma 30 días) + Aura VIP para siempre
  vip: { coins: 0, cents: 499, name: "VIP 30 días", item: "vip", repeat: true, extra: ["tr_vip"] },
  // apoyo al creador: queda en el Muro de apoyo de la plaza
  apoyo1: { coins: 0, cents: 199, name: "Apoyo al creador (pequeño)", item: "apoyo", repeat: true, muro: 199 },
  apoyo5: { coins: 0, cents: 499, name: "Apoyo al creador (mediano)", item: "apoyo", repeat: true, muro: 499 },
  apoyo10: { coins: 0, cents: 999, name: "Apoyo al creador (grande)", item: "apoyo", repeat: true, muro: 999 },
  // casa: tamaño mansión (12×14)
  casa_xl: { coins: 0, cents: 599, name: "Mansión permanente (casa más grande)", item: "casa_xl" },
  taller: { coins: 0, cents: 499, name: "Taller permanente (muñeco, yunque y alquimia)", item: "taller" },
  // estelas de temporada: cada semana se vende una distinta (lim = semana % 4)
  tr_nieve: { coins: 0, cents: 199, name: "Estela de nieve (temporada)", item: "tr_nieve", lim: 0 },
  tr_regalo: { coins: 0, cents: 199, name: "Estela de regalos (temporada)", item: "tr_regalo", lim: 1 },
  tr_dorado: { coins: 0, cents: 199, name: "Remolino de monedas (temporada)", item: "tr_dorado", lim: 2 },
  tr_fantasma: { coins: 0, cents: 199, name: "Estela fantasma (temporada)", item: "tr_fantasma", lim: 3 },
  // expansión Turno de Noche (20% menos si tienes el pase)
  dlc_noche: { coins: 0, cents: 799, name: "Expansión: Turno de Noche", item: "dlc_noche" },
  dlc_noche_p: { coins: 0, cents: 599, name: "Expansión: Turno de Noche (precio con pase)", item: "dlc_noche", needs: ["pase1", "pase1p"] },
  // acompañantes de mazmorra (quedan en prem como cp_*)
  cp_aurora: { coins: 0, cents: 999, name: "Acompañante: Aurora, maga de luz", item: "cp_aurora" },
  cp_nieve: { coins: 0, cents: 999, name: "Acompañante: Nieve, arquera de hielo", item: "cp_nieve" },
  cp_sombra: { coins: 0, cents: 999, name: "Acompañante: Kage, ninja de las sombras", item: "cp_sombra" },
  cp_brasa: { coins: 0, cents: 999, name: "Acompañante: Brasa, hechicera de fuego", item: "cp_brasa" },
  cp_ixara: { coins: 0, cents: 999, name: "Acompañante: Ixara, emperatriz elemental", item: "cp_ixara" },
  cp_mecaton: { coins: 0, cents: 999, name: "Acompañante: Mecatón, robot de vapor", item: "cp_mecaton" },
  cp_dvacio: { coins: 0, cents: 1999, name: "Acompañante legendario: Dragón del Vacío", item: "cp_dvacio" },
  // Capítulo 3: exclusivos del mar (se venden desde el 1 de enero)
  cp_pulpo: { coins: 0, cents: 999, name: "Acompañante: Kalu, pulpo abisal", item: "cp_pulpo" },
  sk_capitan: { coins: 0, cents: 799, name: "Skin: Capitán del Mar", item: "sk_capitan" },
  tr_marea: { coins: 0, cents: 499, name: "Aura de marea", item: "tr_marea" },
  pet_unicornio: { coins: 0, cents: 399, name: "Mascota rara: Unicornio", item: "pet_unicornio" },
  pet_dragoncito: { coins: 0, cents: 499, name: "Mascota rara: Dragoncito", item: "pet_dragoncito" },
  pet_fenix: { coins: 0, cents: 699, name: "Mascota rara: Fénix", item: "pet_fenix" },
  // armas legendarias (quedan en prem como w_*)
  w_dragonsw: { coins: 0, cents: 499, name: "Arma: Espada del Dragón", item: "w_dragonsw" },
  w_tormenta: { coins: 0, cents: 499, name: "Arma: Martillo de la Tormenta", item: "w_tormenta" },
  w_invierno: { coins: 0, cents: 499, name: "Arma: Arco del Invierno Eterno", item: "w_invierno" },
  w_galaxsw: { coins: 0, cents: 599, name: "Arma: Guadaña Galáctica", item: "w_galaxsw" },
  w_almasw: { coins: 0, cents: 499, name: "Arma: Espada del Alma", item: "w_almasw" },
  // recolección y taller
  tl_cel: { coins: 0, cents: 599, name: "Herramientas celestiales", item: "tl_cel" },
  alq_maestro: { coins: 0, cents: 199, name: "Maestro alquimista", item: "alq_maestro" },
  // mazmorras II
  llave_vacio: { coins: 0, cents: 249, name: "Llave del Vacío", item: "llave_vacio" },
  w_vaciosw: { coins: 0, cents: 599, name: "Arma: Guadaña del Rey del Vacío", item: "w_vaciosw" },
  w_abismosw: { coins: 0, cents: 799, name: "Arma: Tridente del Abismo (nivel 70)", item: "w_abismosw" },
  // historias y amor
  anillo_lux: { coins: 0, cents: 199, name: "Anillo de diamante", item: "anillo_lux" },
  cita_vip: { coins: 0, cents: 199, name: "Citas VIP", item: "cita_vip" },
  raza_aura: { coins: 0, cents: 199, name: "Aura de raza", item: "raza_aura" },
  huerto_xl: { coins: 0, cents: 199, name: "Huerto grande", item: "huerto_xl" },
  // estelas y auras
  tr_hielo: { coins: 0, cents: 199, name: "Aura de hielo", item: "tr_hielo" },
  tr_arcoiris: { coins: 0, cents: 199, name: "Estela arcoíris", item: "tr_arcoiris" },
  tr_corazones: { coins: 0, cents: 199, name: "Estela de corazones", item: "tr_corazones" },
  tr_sakura: { coins: 0, cents: 199, name: "Pétalos de sakura", item: "tr_sakura" },
  tr_rayos: { coins: 0, cents: 299, name: "Aura eléctrica", item: "tr_rayos" },
  tr_galaxia: { coins: 0, cents: 299, name: "Aura galáctica", item: "tr_galaxia" },
  tr_ki_oro: { coins: 0, cents: 399, name: "Ki dorado", item: "tr_ki_oro" },
  tr_ki_azul: { coins: 0, cents: 399, name: "Ki divino azul", item: "tr_ki_azul" },
  tr_ki_rojo: { coins: 0, cents: 399, name: "Ki carmesí", item: "tr_ki_rojo" },
  tr_ki_rose: { coins: 0, cents: 399, name: "Ki rosé", item: "tr_ki_rose" },
  tr_ki_plata: { coins: 0, cents: 499, name: "Ki plateado", item: "tr_ki_plata" },
  // energía de mazmorras (se pueden comprar varias veces; el juego cobra cada compra una sola vez)
  en20: { coins: 0, cents: 399, name: "20 cargas de energía", item: "en20", repeat: true },
  en25: { coins: 0, cents: 599, name: "40 cargas de energía", item: "en25", repeat: true },
  en60: { coins: 0, cents: 1199, name: "100 cargas de energía", item: "en60", repeat: true },
  dg30: { coins: 0, cents: 399, name: "30 min de mazmorras sin límite", item: "dg30", repeat: true },
  // nombres con diseño (para siempre)
  nm_oro: { coins: 0, cents: 399, name: "Nombre Dorado", item: "nm_oro" },
  nm_neon: { coins: 0, cents: 399, name: "Nombre Neón", item: "nm_neon" },
  nm_hielo: { coins: 0, cents: 499, name: "Nombre de Hielo", item: "nm_hielo" },
  nm_fuego: { coins: 0, cents: 499, name: "Nombre de Fuego", item: "nm_fuego" },
  nm_arcoiris: { coins: 0, cents: 599, name: "Nombre Arcoíris", item: "nm_arcoiris" },
  nm_galaxia: { coins: 0, cents: 699, name: "Nombre Galaxia", item: "nm_galaxia" },
  nm_corona: { coins: 0, cents: 999, name: "Nombre de Realeza", item: "nm_corona" },
  // ===== Ciudad OnlyCrash 2 (juego nuevo, /voidspire/): solo cosméticos (auras, estelas, diseños de nombre y packs). n2 = se guarda en tienda2/{uid}, no necesita el perfil del juego viejo =====
  // apariencias de pago (razas No muerto y Demonio) para personajes NUEVOS; los personajes ya creados las conservan gratis
  n_race_undead: { coins: 0, cents: 499, name: "Apariencia No muerto (Ciudad OnlyCrash 2)", item: "n_race_undead", n2: true },
  n_race_demon: { coins: 0, cents: 499, name: "Apariencia Demonio (Ciudad OnlyCrash 2)", item: "n_race_demon", n2: true },
  n_race_both: { coins: 0, cents: 799, name: "Apariencias No muerto + Demonio (Ciudad OnlyCrash 2)", item: "n_race_both", items: ["n_race_both", "n_race_undead", "n_race_demon"], n2: true, blocks: ["n_race_undead", "n_race_demon"] },
  n_pase: { coins: 0, cents: 999, name: "Pase Premium de temporada 1 (Ciudad OnlyCrash 2)", item: "n_pase", n2: true },
  n_aura_hielo: { coins: 0, cents: 299, name: "Aura de hielo (Ciudad OnlyCrash 2)", item: "n_aura_hielo", n2: true },
  n_aura_brasa: { coins: 0, cents: 299, name: "Aura de brasas (Ciudad OnlyCrash 2)", item: "n_aura_brasa", n2: true },
  n_aura_sakura: { coins: 0, cents: 399, name: "Aura de pétalos (Ciudad OnlyCrash 2)", item: "n_aura_sakura", n2: true },
  n_aura_neon: { coins: 0, cents: 399, name: "Aura de neón (Ciudad OnlyCrash 2)", item: "n_aura_neon", n2: true },
  n_aura_sol: { coins: 0, cents: 399, name: "Aura solar (Ciudad OnlyCrash 2)", item: "n_aura_sol", n2: true },
  n_aura_tormenta: { coins: 0, cents: 499, name: "Aura de tormenta (Ciudad OnlyCrash 2)", item: "n_aura_tormenta", n2: true },
  n_aura_vacio: { coins: 0, cents: 499, name: "Aura del Vacío (Ciudad OnlyCrash 2)", item: "n_aura_vacio", n2: true },
  n_tr_nieve: { coins: 0, cents: 199, name: "Estela de nieve (Ciudad OnlyCrash 2)", item: "n_tr_nieve", n2: true },
  n_tr_brasa: { coins: 0, cents: 299, name: "Estela de brasas (Ciudad OnlyCrash 2)", item: "n_tr_brasa", n2: true },
  n_tr_neon: { coins: 0, cents: 299, name: "Estela de neón (Ciudad OnlyCrash 2)", item: "n_tr_neon", n2: true },
  n_tr_dorado: { coins: 0, cents: 399, name: "Remolino dorado (Ciudad OnlyCrash 2)", item: "n_tr_dorado", n2: true },
  n_tr_rayo: { coins: 0, cents: 399, name: "Estela de rayos (Ciudad OnlyCrash 2)", item: "n_tr_rayo", n2: true },
  n_tr_arcoiris: { coins: 0, cents: 399, name: "Estela arcoíris (Ciudad OnlyCrash 2)", item: "n_tr_arcoiris", n2: true },
  n_nm_oro: { coins: 0, cents: 299, name: "Nombre dorado (Ciudad OnlyCrash 2)", item: "n_nm_oro", n2: true },
  n_nm_neon: { coins: 0, cents: 299, name: "Nombre neón (Ciudad OnlyCrash 2)", item: "n_nm_neon", n2: true },
  n_nm_hielo: { coins: 0, cents: 349, name: "Nombre de hielo (Ciudad OnlyCrash 2)", item: "n_nm_hielo", n2: true },
  n_nm_fuego: { coins: 0, cents: 349, name: "Nombre de fuego (Ciudad OnlyCrash 2)", item: "n_nm_fuego", n2: true },
  n_nm_arcoiris: { coins: 0, cents: 449, name: "Nombre arcoíris (Ciudad OnlyCrash 2)", item: "n_nm_arcoiris", n2: true },
  n_nm_galaxia: { coins: 0, cents: 499, name: "Nombre galaxia (Ciudad OnlyCrash 2)", item: "n_nm_galaxia", n2: true },
  n_nm_corona: { coins: 0, cents: 699, name: "Nombre de realeza (Ciudad OnlyCrash 2)", item: "n_nm_corona", n2: true },
  n_pack_invierno: { coins: 0, cents: 699, name: "Pack Invierno (Ciudad OnlyCrash 2)", item: "n_pack_invierno", items: ["n_pack_invierno", "n_aura_hielo", "n_tr_nieve", "n_nm_hielo"], n2: true },
  n_pack_fuego: { coins: 0, cents: 799, name: "Pack Fuego (Ciudad OnlyCrash 2)", item: "n_pack_fuego", items: ["n_pack_fuego", "n_aura_brasa", "n_tr_brasa", "n_nm_fuego"], n2: true },
  n_pack_leyenda: { coins: 0, cents: 1699, name: "Pack Leyenda (Ciudad OnlyCrash 2)", item: "n_pack_leyenda", items: ["n_pack_leyenda", "n_aura_vacio", "n_aura_sol", "n_tr_arcoiris", "n_nm_corona"], n2: true },
};
const SITE = "https://o-nlycrash.github.io/";
const MAX_COMPRAS_DIA = 3;          // protección para menores / compras por error
const MAX_CENTAVOS_DIA = 5000;      // máximo $50 USD al día por cuenta

const opts = { region: "us-central1", secrets: [STRIPE_KEY], maxInstances: 5 };
// Managed Payments pide la versión de API 2025-03-31.basil o más nueva
const stripeClient = () => require("stripe")(STRIPE_KEY.value(), { apiVersion: "2025-03-31.basil" });

function needAccount(req) {
  if (!req.auth) throw new HttpsError("unauthenticated", "Entra a tu cuenta.");
  const prov = req.auth.token.firebase && req.auth.token.firebase.sign_in_provider;
  if (prov === "anonymous") throw new HttpsError("failed-precondition", "Guarda tu personaje con correo antes de comprar.");
  return req.auth.uid;
}

// oferta navideña: del 20 al 26 de diciembre (hora de EE. UU., UTC-5)
function xmasOn(now) { const t = (now || Date.now()) - 5 * 36e5, d = new Date(t); return d.getUTCMonth() === 11 && d.getUTCDate() >= 20 && d.getUTCDate() <= 26; }
exports.crearPago = onCall(opts, async (req) => {
  const uid = needAccount(req);
  const packId = req.data && req.data.pack;
  const pack = PACKS[packId];
  if (!pack) throw new HttpsError("invalid-argument", "Paquete no válido.");

  let prem, nick;
  if (pack.n2) {
    // juego nuevo: lo comprado vive en tienda2/{uid}; el apodo lo manda el juego (se limpia aquí)
    const t = await db.doc("tienda2/" + uid).get();
    prem = (t.exists && t.data().prem) || [];
    nick = String((req.data && req.data.nick) || "?").replace(/[^\p{L}\p{N} _.-]/gu, "").slice(0, 20) || "?";
  } else {
    const player = await db.doc("players/" + uid).get();
    if (!player.exists) throw new HttpsError("failed-precondition", "Primero crea tu personaje.");
    prem = player.data().prem || [];
    nick = String(player.data().name || "?").slice(0, 20); // apodo en el juego: sale en Stripe y en el panel de Compras
  }
  if (pack.item && !pack.repeat && prem.includes(pack.item))
    throw new HttpsError("already-exists", "Ya tienes eso.");
  if (pack.blocks && pack.blocks.some((k) => prem.includes(k)))
    throw new HttpsError("already-exists", "Ya tienes una de las dos apariencias: compra la otra por separado.");
  if (pack.lim !== undefined && Math.floor(Date.now() / 6048e5) % 4 !== pack.lim)
    throw new HttpsError("failed-precondition", "Esa estela ya no está a la venta esta semana.");
  if (pack.needs && !pack.needs.some((k) => prem.includes(k)))
    throw new HttpsError("failed-precondition", "Para este precio necesitas el pase de temporada.");

  // límites diarios (pagos completados en las últimas 24 h)
  const since = Date.now() - 864e5;
  const recent = await db.collection("payments").where("uid", "==", uid).where("status", "==", "paid").get();
  let n = 0, cents = 0;
  recent.forEach((d) => { const p = d.data(); const t = p.paidAt ? p.paidAt.toMillis() : 0; if (t >= since) { n++; cents += p.cents || 0; } });
  if (n >= MAX_COMPRAS_DIA || cents + pack.cents > MAX_CENTAVOS_DIA)
    throw new HttpsError("resource-exhausted", "Llegaste al límite de compras de hoy. Vuelve mañana.");

  // v245: bono de monedas: x2 en la primera compra de un paquete de monedas (una vez por cuenta) u oferta navideña +30% (20 al 26 de dic.)
  let extraC = 0, b1 = false;
  if (pack.coins > 0 && /^p\d+$/.test(packId)) {
    let hadC = false; recent.forEach((d) => { if ((d.data().coins | 0) > 0) hadC = true; });
    if (!prem.includes("bono1") && !hadC) { b1 = true; extraC = pack.coins; }
    else if (xmasOn()) extraC = Math.round(pack.coins * 0.3);
  }
  const shownName = pack.name + (extraC ? " + " + extraC.toLocaleString("en-US") + " de regalo" : "");
  const stripe = stripeClient();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: pack.cents,
        product_data: {
          name: "Ciudad OnlyCrash · " + shownName,
          description: pack.item ? "Objeto virtual para usar dentro del juego" : "Monedas virtuales para usar dentro del juego",
          // Managed Payments (Stripe cobra y paga los impuestos): Video Games - streamed - non subscription - with limited rights
          tax_code: "txcd_10201003",
        },
      },
    }],
    client_reference_id: uid,
    metadata: { uid, nick, pack: packId },
    payment_intent_data: { metadata: { uid, nick, pack: packId } },
    success_url: SITE + (pack.n2 ? "voidspire/" : "") + "?pago=ok",
    cancel_url: SITE + (pack.n2 ? "voidspire/" : "") + "?pago=cancelado",
    expires_at: Math.floor(Date.now() / 1000) + 3600, // la página de pago dura 1 hora
  });

  await db.doc("payments/" + session.id).set({
    uid, nick, name: shownName, pack: packId, n2: !!pack.n2, coins: pack.coins, extraC, b1, cents: pack.cents, item: pack.item || null, items: pack.items || null, rep: !!pack.repeat, extra: pack.extra || null, muro: pack.muro || 0, status: "pending",
    created: FieldValue.serverTimestamp(),
  });
  return { url: session.url };
});

exports.revisarPagos = onCall(opts, async (req) => {
  const uid = needAccount(req);
  const pend = await db.collection("payments").where("uid", "==", uid).where("status", "==", "pending").limit(10).get();
  if (pend.empty) return { credited: 0 };
  const stripe = stripeClient();
  let credited = 0;
  for (const d of pend.docs) {
    const s = await stripe.checkout.sessions.retrieve(d.id);
    if (s.payment_status === "paid" && s.metadata && s.metadata.uid === uid) {
      const coins = await db.runTransaction(async (tx) => {
        const cur = await tx.get(d.ref);
        if (!cur.exists || cur.data().status !== "pending") return 0; // ya se entregó
        const P = cur.data();
        // bono: la primera compra x2 solo si la cuenta todavía no lo usó (por si abrió dos pagos a la vez)
        const pl0 = P.b1 || P.extraC ? await tx.get(db.doc("players/" + uid)) : null;
        const usado = !!(pl0 && pl0.exists && (pl0.data().prem || []).includes("bono1"));
        const extra = P.b1 ? (usado ? 0 : (P.extraC | 0)) : (P.extraC | 0);
        const c = (P.coins || 0) + extra;
        // los impulsos se guardan con la hora de compra (ej. bx7_1764500000000) para saber cuándo vencen
        let items = P.items || (P.item ? [P.item] : []);
        if (P.rep) items = items.map((k) => k + "_" + Date.now());
        if (P.extra) items = items.concat(P.extra);
        if (P.b1 && !usado) items = items.concat(["bono1"]);
        if (P.muro) {
          const pl = await tx.get(db.doc("players/" + uid));
          tx.set(db.doc("muro/" + uid), { n: (pl.exists && pl.data().name) || "?", c: FieldValue.increment(P.muro), t: FieldValue.serverTimestamp() }, { merge: true });
        }
        tx.update(d.ref, { status: "paid", paidAt: FieldValue.serverTimestamp(), amount: s.amount_total, payment_intent: s.payment_intent || null, customer: s.customer || null });
        // v_gr: solo un pago real de Stripe marca al comprador (los regalos del creador no cuentan) y lo pone en el cartel de agradecimiento
        if (uid !== CREADOR) {
          tx.set(db.doc("compradores/" + uid), { n: FieldValue.increment(1), c: FieldValue.increment((P.coins | 0) > 0 ? 1 : 0), t: FieldValue.serverTimestamp() }, { merge: true });
          if (typeof P.nick === "string" && P.nick) tx.set(db.doc("gracias/" + uid), { n: P.nick.slice(0, 14), t: FieldValue.serverTimestamp() });
        }
        if (P.n2) {
          // juego nuevo: va a tienda2/{uid} (el perfil del juego viejo no se toca)
          if (items.length) tx.set(db.doc("tienda2/" + uid), { prem: FieldValue.arrayUnion(...items), t: FieldValue.serverTimestamp() }, { merge: true });
          return 0;
        }
        const upd = {};
        if (items.length) upd.prem = FieldValue.arrayUnion(...items);
        if (c) upd.paid = FieldValue.increment(c);
        if (Object.keys(upd).length) tx.update(db.doc("players/" + uid), upd);
        return c;
      });
      credited += coins;
    } else if (s.status === "expired") {
      await d.ref.update({ status: "expired" });
    }
  }
  return { credited };
});

// ===== Traducción (chat y textos del juego) =====
// traducir({t:[textos], to:'en'|'pt'|'es'}) → [{t: traducción, l: idioma original}]
// Cada texto se traduce UNA sola vez por idioma y se guarda en "tr/" (así no se paga dos veces lo mismo).
// Límite por jugador: 40,000 caracteres nuevos al día (los que ya están guardados no cuentan).
const crypto = require("crypto");
const TR_LANGS = ["es", "en", "pt"];
let trClient = null;
const trApi = () => { if (!trClient) { const { Translate } = require("@google-cloud/translate").v2; trClient = new Translate(); } return trClient; };
exports.traducir = onCall({ region: "us-central1", maxInstances: 5 }, async (req) => {
  if (!req.auth) throw new HttpsError("unauthenticated", "Entra a tu cuenta.");
  const to = req.data && req.data.to;
  let T = (req.data && req.data.t) || [];
  if (!TR_LANGS.includes(to) || !Array.isArray(T)) throw new HttpsError("invalid-argument", "Datos no válidos.");
  T = T.slice(0, 120).map((x) => String(x || "").slice(0, 600));
  const html = !!(req.data && req.data.html);
  const ids = T.map((x) => to + (html ? "h_" : "_") + crypto.createHash("sha1").update(x).digest("hex"));
  const refs = ids.map((id) => db.doc("tr/" + id));
  const snaps = refs.length ? await db.getAll(...refs) : [];
  const out = snaps.map((s) => (s.exists ? { t: s.data().t, l: s.data().l || "" } : null));
  const miss = [];
  out.forEach((o, i) => { if (!o && T[i].trim()) miss.push(i); else if (!o) out[i] = { t: T[i], l: "" }; });
  if (miss.length) {
    const chars = miss.reduce((a, i) => a + T[i].length, 0);
    const day = Math.floor(Date.now() / 864e5), qref = db.doc("trq/" + req.auth.uid + "_" + day);
    const used = await db.runTransaction(async (tx) => {
      const q = await tx.get(qref); const c = (q.exists ? q.data().c : 0) + chars;
      if (c > 40000) return -1;
      tx.set(qref, { c, d: day }); return c;
    });
    if (used < 0) { miss.forEach((i) => { out[i] = { t: T[i], l: "" }; }); return out; }
    const [res, meta] = await trApi().translate(miss.map((i) => T[i]), { to, format: html ? "html" : "text" });
    const det = ((meta && meta.data && meta.data.translations) || []).map((x) => x.detectedSourceLanguage || "");
    const batch = db.batch();
    miss.forEach((i, k) => {
      const t = Array.isArray(res) ? res[k] : res;
      out[i] = { t, l: det[k] || "" };
      batch.set(refs[i], { s: T[i], t, l: det[k] || "", to, at: FieldValue.serverTimestamp() });
    });
    await batch.commit();
  }
  return out;
});


// ===================== COMPRAS CON MONEDAS (puerta única en el servidor) =====================
// El juego pide "quiero esto" y el servidor revisa precio y monedas, cobra y entrega en un solo paso.
// No tiene el límite de 1000 operaciones de las reglas y nunca deja compras a medias.
// Solo se aceptan cambios de UNA compra: monedas + lo comprado (y lo que se equipa al comprarlo).
const CP_PRICE = { conejo: 8000, perico: 12000, buho: 15000, zorro: 20000, lobo: 45000 };
const VEH_PRICE = { patineta: 1500, bici: 4000, moto: 12000 };
const PACC_PRICE = { mono: 80, panuelo: 100, collar: 120, gorrito: 150, lentesp: 200, capita: 400, coronita: 900, alitas: 1200 };
const PETK = ["perro", "gato", "bebe"];
const isArr = Array.isArray;
const grewOne = (n, o) => isArr(n) && isArr(o) && n.length === o.length + 1 && o.every((x, i) => n[i] === x);
exports.comprar = onCall({ region: "us-central1", maxInstances: 20 }, async (req) => {
  const uid = req.auth && req.auth.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Inicia sesión");
  const p = Math.floor(Number(req.data && req.data.p));
  const d = (req.data && req.data.d) || {};
  const ks = Object.keys(d);
  const OK = ["cp", "cpo", "rd", "nets", "owned", "look", "furn", "veh", "vh", "g", "pet", "pacc", "energy", "fam", "sp"];
  if (!(p > 0) || p > 600000 || !ks.length || ks.some((k) => !OK.includes(k))) throw new HttpsError("invalid-argument", "compra no válida");
  const precios = (await db.doc("ciudad/precios").get()).data() || {};
  const ref = db.doc("players/" + uid);
  return db.runTransaction(async (t) => {
    const snap = await t.get(ref);
    if (!snap.exists) throw new HttpsError("not-found", "sin personaje");
    const o = snap.data();
    let need = 0, kind = "";
    const set = {};
    if ("g" in d) {
      // armas, armaduras y poderes (comprados o crafteados con materiales): el servidor agrega lo comprado a SU copia,
      // quita los materiales y equipa; lo demás del personaje no se toca (así nunca choca con lo que el juego guardó)
      const g = d.g || {}, L = String(g.l || ""), k = String(g.k || "");
      const tab = { weaps: precios.w, armrs: precios.a, sk: precios.s }[L];
      if (!tab || !/^[a-z0-9_]{1,30}$/.test(k)) throw new HttpsError("invalid-argument", "equipo");
      if (!(tab[k] > 0)) throw new HttpsError("unimplemented", "sin precio");
      const rpg = Object.assign({}, o.rpg || {}), cur = isArr(rpg[L]) ? rpg[L] : [];
      if (cur.includes(k)) throw new HttpsError("failed-precondition", "ya lo tienes");
      rpg[L] = cur.concat([k]);
      const loot = Object.assign({}, o.loot || {}), M = g.mats || {};
      for (const m of Object.keys(M)) {
        const n = Math.floor(Number(M[m]));
        if (!/^[a-z0-9_]{1,30}$/.test(m) || !(n >= 1 && n <= 999) || (loot[m] | 0) < n) throw new HttpsError("failed-precondition", "materiales");
        loot[m] = (loot[m] | 0) - n; if (loot[m] <= 0) delete loot[m];
      }
      const E = g.eq || {}, W = rpg.weaps || [], A = (rpg.armrs || []).concat(["ropa"]);
      if (typeof E.weap === "string" && W.includes(E.weap)) rpg.weap = E.weap;
      for (const sl of ["armr", "hd", "bt", "sh"]) if (sl in E && (E[sl] === "" || E[sl] === null || A.includes(E[sl]))) rpg[sl] = E[sl] || "";
      if (isArr(E.eq) && E.eq.length <= 3 && E.eq.every((x) => (rpg.sk || []).includes(x))) rpg.eq = E.eq;
      need = tab[k]; kind = L; set.rpg = rpg; if (Object.keys(M).length) set.loot = loot;
    } else if ("pacc" in d) {
      // accesorio de mascota (y se lo pone)
      const n = d.pacc, it = isArr(n) ? n[n.length - 1] : null;
      if (!o.pet || !grewOne(n, o.pacc || []) || !(it in PACC_PRICE)) throw new HttpsError("failed-precondition", "accesorio de mascota");
      need = PACC_PRICE[it]; kind = "pacc"; set.pacc = n;
      if ("pet" in d) {
        const P = d.pet || {}, O = o.pet || {};
        for (const k of new Set(Object.keys(P).concat(Object.keys(O)))) if (k !== "acc" && JSON.stringify(P[k]) !== JSON.stringify(O[k])) throw new HttpsError("failed-precondition", "mascota");
        if (P.acc !== it) throw new HttpsError("failed-precondition", "mascota");
        set.pet = P;
      }
    } else if ("pet" in d) {
      // adoptar (solo si no tienes)
      const P = d.pet || {};
      if (o.pet) throw new HttpsError("failed-precondition", "ya tienes mascota");
      const nm = String(P.name || "");
      if (!PETK.includes(P.kind) || nm.length < 2 || nm.length > 12 || P.acc !== "" || P.out !== false) throw new HttpsError("failed-precondition", "mascota");
      need = 500; kind = "pet"; set.pet = { kind: P.kind, name: nm, fed: +P.fed || 0, bath: +P.bath || 0, sleep: +P.sleep || 0, play: +P.play || 0, acc: "", out: false };
    } else if ("energy" in d) {
      // panadería: +1 (60) o hasta +3 (160), máximo 7
      const ne = d.energy | 0, de = ne - (o.energy | 0);
      if (de < 1 || de > 3 || ne > 7) throw new HttpsError("failed-precondition", "energía");
      need = de === 1 ? 60 : 160; kind = "energy"; set.energy = ne;
    } else if ("fam" in d) {
      // crear familia (la familia ya existe y es tuya)
      const fid = String(d.fam || "");
      if (o.fam || !/^[A-Za-z0-9]{10,40}$/.test(fid)) throw new HttpsError("failed-precondition", "familia");
      const fs = await t.get(db.doc("families/" + fid));
      if (!fs.exists || fs.data().owner !== uid) throw new HttpsError("failed-precondition", "familia");
      need = 200; kind = "fam"; set.fam = fid;
    } else if ("sp" in d) {
      // gastos que no guardan nada en tu personaje (casa grande, fiesta, raza, energía de mazmorra, renovar muebles de 30 días)
      const tg = String(d.sp || ""), lv = Math.max(1, Math.min(100, (o.rpg && o.rpg.lvl) | 0 || 1)), lvC = (c) => Math.round(c * (1 + 0.05 * (lv - 1)));
      const SP = { casagrande: 8000, fiesta: 300, raza: 5000, en1: lvC(200), en5: lvC(900), baulg: 12000, bend: lvC(500), cofre: lvC(300), clase: lvC(1000) };
      if (tg in SP) need = SP[tg];
      else if (/^fu:(muneco|yunque|alquimia|vitrina|estpoc)$/.test(tg) && (precios.f || {})[tg.slice(3)] > 0) need = precios.f[tg.slice(3)];
      else throw new HttpsError("unimplemented", "sin precio");
      kind = "sp-" + tg;
    } else if ("cp" in d) {
      const n = d.cp, it = isArr(n) ? n[n.length - 1] : null;
      if (!grewOne(n, o.cp || []) || !(it in CP_PRICE) || n.length > 30) throw new HttpsError("failed-precondition", "compañero");
      need = CP_PRICE[it]; kind = "cp"; set.cp = n;
      if ("cpo" in d) { if (d.cpo !== "" && !n.includes(d.cpo)) throw new HttpsError("failed-precondition", "cpo"); set.cpo = d.cpo; }
    } else if ("rd" in d || "nets" in d) {
      const a = d.rd || o.rd || {}, b = o.rd || {};
      if ("rd" in d && (typeof a !== "object" || Object.keys(a).some((k) => !["s", "u", "m"].includes(k)))) throw new HttpsError("failed-precondition", "redes");
      const ds = (a.s | 0) - (b.s | 0), du = (a.u | 0) - (b.u | 0), dm = (a.m | 0) - (b.m | 0);
      const dn = "nets" in d ? (d.nets | 0) - (o.nets | 0) : 0;
      if (ds < 0 || du < 0 || dm < 0 || dn < 0 || dn > 50 || ds + du + dm > 40 || ds + du + dm + dn <= 0 || (a.m | 0) > 99) throw new HttpsError("failed-precondition", "redes");
      need = ds * 22 + du * 54 + dm * 900 + dn * 9; kind = "redes";
      if ("rd" in d) set.rd = { s: a.s | 0, u: a.u | 0, m: a.m | 0 };
      if ("nets" in d) set.nets = d.nets | 0;
    } else if ("owned" in d) {
      const n = d.owned, it = isArr(n) ? n[n.length - 1] : null, pr = (precios.acc || {})[it];
      if (!grewOne(n, o.owned || []) || !(pr > 0)) throw new HttpsError("failed-precondition", "accesorio");
      need = pr; kind = "acc"; set.owned = n;
      if ("look" in d) {
        const L = d.look || {}, O = o.look || {};
        const keys = new Set(Object.keys(L).concat(Object.keys(O)));
        for (const k of keys) if (k !== "acc" && k !== "sk" && JSON.stringify(L[k]) !== JSON.stringify(O[k])) throw new HttpsError("failed-precondition", "look");
        if (L.acc && L.acc !== "none" && !n.includes(L.acc)) throw new HttpsError("failed-precondition", "look");
        if (L.sk && !n.includes(L.sk)) throw new HttpsError("failed-precondition", "look");
        set.look = L;
      }
    } else if ("furn" in d) {
      const n = d.furn, it = isArr(n) ? n[n.length - 1] : null, pr = (precios.f || {})[it];
      if (!grewOne(n, o.furn || []) || !(pr > 0) || n.length > 400) throw new HttpsError("failed-precondition", "mueble");
      need = pr; kind = "furn"; set.furn = n;
    } else if ("veh" in d) {
      const n = d.veh, it = isArr(n) ? n[n.length - 1] : null;
      if (!grewOne(n, o.veh || []) || !(it in VEH_PRICE)) throw new HttpsError("failed-precondition", "vehículo");
      need = VEH_PRICE[it]; kind = "veh"; set.veh = n;
      if ("vh" in d) { if (!n.includes(d.vh)) throw new HttpsError("failed-precondition", "vh"); set.vh = d.vh; }
    } else throw new HttpsError("invalid-argument", "compra no válida");
    if (p < need) throw new HttpsError("failed-precondition", "precio");
    const coins = o.coins | 0;
    if (coins < p) throw new HttpsError("failed-precondition", "monedas");
    set.coins = coins - p;
    t.update(ref, set);
    t.set(db.collection("comprasMon").doc(), { u: uid, k: kind, p, at: FieldValue.serverTimestamp() });
    return { ok: true, coins: set.coins };
  });
});


// ===================== VENDER BICHOS AL NPC (puerta única) =====================
// El servidor quita el bicho y paga según su rareza (brillante x2). Lo cobrado cuenta para el tope diario,
// igual que en el juego: hasta el tope completo, después al 20 por ciento (máx. 3000 extra al día).
const BRAR = {"chispin":0,"burbujo":0,"hojarin":0,"tizon":0,"piedrolo":0,"sombrito":0,"gusanin":0,"charquin":0,"nubeco":0,"volteon":1,"coralito":1,"brasilla":1,"musguin":1,"cristalo":1,"murcillo":1,"dracocho":2,"tifonchu":2,"neonix":2,"golemcin":2,"crashon":3,"lunarix":3,"solaris":3,"fenixo":4,"abismor":4,"krakenito":4,"titanix":4,"glitchy":4,"pulpito":1,"aleteo":1,"tortugon":1,"escarabot":1,"zorrillama":2,"medusin":2,"serpentin":2,"buholuna":2,"cometin":3,"escarchon":3,"sakurin":2,"fantasmin":2,"nevadito":2,"gatoluna":3,"tsunamin":3,"voltigre":3,"dragoro":4,"onlyx":4,"neoncito":3,"sombrita":3,"elotin":0,"espantin":1,"pinatito":1,"lucerito":2,"ecolin":0,"campanin":1,"resonix":2,"cocomuerto":0,"vendadito":1,"jeringon":2,"anclin":1,"farolabis":2,"cabrillo":1,"aludin":2};
const BPAY = [5, 15, 50, 200, 600];
exports.venderBicho = onCall({ region: "us-central1", maxInstances: 20 }, async (req) => {
  const uid = req.auth && req.auth.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Inicia sesión");
  const id = String((req.data && req.data.id) || "");
  if (!id || id.length > 40) throw new HttpsError("invalid-argument", "bicho");
  const ref = db.doc("players/" + uid);
  return db.runTransaction(async (t) => {
    const snap = await t.get(ref);
    if (!snap.exists) throw new HttpsError("not-found", "sin personaje");
    const o = snap.data(), L = isArr(o.bichos) ? o.bichos : [];
    const b = L.find((x) => x && x.id === id);
    if (!b) throw new HttpsError("failed-precondition", "ya no lo tienes");
    const r = BRAR[b.s];
    if (r === undefined) throw new HttpsError("failed-precondition", "especie");
    const val = BPAY[r] * (b.sh ? 2 : 1);
    const day = Math.floor(Date.now() / 864e5);
    let cday = o.cday | 0, cearn = o.cearn | 0, cov = o.cov | 0, crew = o.crew | 0, nets = o.nets | 0;
    if (cday < day) { cday = day; cearn = 0; cov = 0; crew = 0; if (nets < 10) nets = Math.min(13, nets + 3); }
    const ow = isArr(o.owned) ? o.owned : [], lvl = Math.min(60, ((o.rpg && o.rpg.lvl) | 0) || 1);
    const cap = Math.floor(Date.now() / 864e5) >= 20791 ? 100000 : Math.floor((2000 + 100 * lvl) * (10 + (ow.includes("capa") ? 1 : 0) + (ow.includes("diamante") ? 2 : 0)) / 10); // v253: sin tope diario desde el 4 dic (60,000 = techo anti trampas)
    const full = Math.max(0, Math.min(val, cap - cearn));
    const over = val > full ? Math.max(0, Math.min(Math.round((val - full) * 0.2), (day >= 20792 ? 1500 : 3000) - cov)) : 0;
    const paid = full + over;
    const set = { bichos: L.filter((x) => x !== b), coins: (o.coins | 0) + paid, cday, cearn: cearn + full, cov: cov + over, crew, nets };
    if (o.buddy === id) set.buddy = "";
    t.update(ref, set);
    t.set(db.collection("comprasMon").doc(), { u: uid, k: "venta-bicho", s: b.s, p: -paid, at: FieldValue.serverTimestamp() });
    return { ok: true, paid, coins: set.coins, cday, cearn: set.cearn, cov: set.cov, crew, nets };
  });
});


// ===================== MERCADO DE BICHOS ENTRE JUGADORES (todo en el servidor) =====================
// a: "lista" | "poner" {id,p} | "comprar" {mid} | "cancelar" {mid} | "cobrar"
// Las publicaciones viven en "mercadoB" (solo el servidor escribe). El vendedor cobra el 90% al reclamar,
// y cuenta para su tope diario (si no le cabe hoy, se queda guardado para otro día).
const MKB_MAX = 2500, MKB_LIM = 6, MKB_TAX = 0.1;
function dayFix(o) {
  const day = Math.floor(Date.now() / 864e5);
  let cday = o.cday | 0, cearn = o.cearn | 0, cov = o.cov | 0, crew = o.crew | 0, nets = o.nets | 0;
  if (cday < day) { cday = day; cearn = 0; cov = 0; crew = 0; if (nets < 10) nets = Math.min(13, nets + 3); }
  const ow = isArr(o.owned) ? o.owned : [], lvl = Math.min(60, ((o.rpg && o.rpg.lvl) | 0) || 1);
  const cap = Math.floor(Date.now() / 864e5) >= 20791 ? 100000 : Math.floor((2000 + 100 * lvl) * (10 + (ow.includes("capa") ? 1 : 0) + (ow.includes("diamante") ? 2 : 0)) / 10); // v253: sin tope diario desde el 4 dic (60,000 = techo anti trampas)
  return { cday, cearn, cov, crew, nets, cap };
}
const econOut = (o, e) => ({ coins: o.coins, cday: e.cday, cearn: e.cearn, cov: e.cov, crew: e.crew, nets: e.nets });
exports.mercadoBicho = onCall({ region: "us-central1", maxInstances: 20 }, async (req) => {
  const uid = req.auth && req.auth.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Inicia sesión");
  const a = String((req.data && req.data.a) || ""), D = req.data || {};
  const col = db.collection("mercadoB"), pref = db.doc("players/" + uid);
  const pub = (id, v) => ({ id, b: v.b, s: v.s, sn: v.sn, p: v.p, st: v.st, bn: v.bn || "", t: v.t && v.t.toMillis ? v.t.toMillis() : 0 });
  if (a === "lista") {
    const [op, mine] = await Promise.all([col.where("st", "==", "open").limit(80).get(), col.where("s", "==", uid).limit(20).get()]);
    return { open: op.docs.map((d) => pub(d.id, d.data())).sort((x, y) => y.t - x.t), mine: mine.docs.map((d) => pub(d.id, d.data())) };
  }
  if (a === "poner") {
    const id = String(D.id || ""), price = Math.floor(Number(D.p));
    if (!id || !(price >= 1 && price <= MKB_MAX)) throw new HttpsError("invalid-argument", "precio");
    const mine = await col.where("s", "==", uid).where("st", "==", "open").limit(MKB_LIM + 1).get();
    if (mine.size >= MKB_LIM) throw new HttpsError("failed-precondition", "límite");
    return db.runTransaction(async (t) => {
      const o = (await t.get(pref)).data(); if (!o) throw new HttpsError("not-found", "sin personaje");
      const L = isArr(o.bichos) ? o.bichos : [], b = L.find((x) => x && x.id === id);
      if (!b || BRAR[b.s] === undefined) throw new HttpsError("failed-precondition", "ya no lo tienes");
      if (price < BPAY[BRAR[b.s]] * (b.sh ? 2 : 1)) throw new HttpsError("invalid-argument", "precio");
      const set = { bichos: L.filter((x) => x !== b) }; if (o.buddy === id) set.buddy = "";
      t.update(pref, set);
      t.set(col.doc(), { s: uid, sn: String(o.name || "?").slice(0, 14), b, p: price, st: "open", bn: "", cl: false, t: FieldValue.serverTimestamp() });
      return { ok: true, bichos: set.bichos };
    });
  }
  if (a === "comprar") {
    const mref = col.doc(String(D.mid || "x"));
    return db.runTransaction(async (t) => {
      const [m, ps] = await Promise.all([t.get(mref), t.get(pref)]);
      const v = m.data(), o = ps.data();
      if (!v || v.st !== "open") throw new HttpsError("failed-precondition", "vendido");
      if (!o) throw new HttpsError("not-found", "sin personaje");
      if (v.s === uid) throw new HttpsError("failed-precondition", "tuyo");
      const L = isArr(o.bichos) ? o.bichos : [];
      if (L.length >= 150) throw new HttpsError("failed-precondition", "lleno");
      if ((o.coins | 0) < v.p) throw new HttpsError("failed-precondition", "monedas");
      const nb = Object.assign({}, v.b, { id: Math.random().toString(36).slice(2, 8) });
      const dex = isArr(o.dex) ? o.dex : [];
      const set = { coins: (o.coins | 0) - v.p, bichos: L.concat([nb]) };
      if (!dex.includes(nb.s)) set.dex = dex.concat([nb.s]);
      t.update(pref, set);
      t.update(mref, { st: "sold", b2: uid, bn: String(o.name || "?").slice(0, 14) });
      t.set(db.collection("comprasMon").doc(), { u: uid, k: "mk-bicho", s: nb.s, p: v.p, at: FieldValue.serverTimestamp() });
      return { ok: true, coins: set.coins, bichos: set.bichos, dex: set.dex || dex };
    });
  }
  if (a === "cancelar") {
    const mref = col.doc(String(D.mid || "x"));
    return db.runTransaction(async (t) => {
      const [m, ps] = await Promise.all([t.get(mref), t.get(pref)]);
      const v = m.data(), o = ps.data();
      if (!v || v.s !== uid || v.st !== "open") throw new HttpsError("failed-precondition", "no se puede");
      const L = isArr(o.bichos) ? o.bichos : [];
      if (L.length >= 150) throw new HttpsError("failed-precondition", "lleno");
      const set = { bichos: L.concat([v.b]) };
      t.update(pref, set); t.delete(mref);
      return { ok: true, bichos: set.bichos };
    });
  }
  if (a === "cobrar") {
    const sold = await col.where("s", "==", uid).where("st", "==", "sold").limit(20).get();
    if (sold.empty) return { ok: true, paid: 0, n: 0 };
    return db.runTransaction(async (t) => {
      const ms = await Promise.all(sold.docs.map((d) => t.get(d.ref)));
      const o = (await t.get(pref)).data(); if (!o) throw new HttpsError("not-found", "sin personaje");
      const e = dayFix(o); let coins = o.coins | 0, paid = 0, n = 0, left = 0;
      for (const m of ms) {
        const v = m.data(); if (!v || v.st !== "sold") continue;
        const pay = Math.floor(v.p * (1 - MKB_TAX));
        if (e.cap - e.cearn < pay) { left++; continue; }
        e.cearn += pay; coins += pay; paid += pay; n++; t.delete(m.ref);
      }
      t.update(pref, { coins, cday: e.cday, cearn: e.cearn, cov: e.cov, crew: e.crew, nets: e.nets });
      return Object.assign({ ok: true, paid, n, left }, econOut({ coins }, e));
    });
  }
  throw new HttpsError("invalid-argument", "acción");
});

// ===================== VIGILANTE ANTITRAMPAS =====================
// Revisa cada guardado de un jugador DESPUÉS de que se guarda (no frena ni rechaza guardados normales).
// Si ve algo imposible jugando limpio, regresa ese dato a como estaba y deja un reporte para el creador.
// - Nivel: máximo 40 niveles al día mientras el nivel sea 40 o menos; después 12 por día (igual que el juego).
// - XP del pase y estadísticas de ranking: no pueden subir más rápido de lo que se puede jugando.
// - Botín: solo se anota si sube muchísimo (no se regresa, para no quitarle nada a nadie por error).
const ff = require("@google-cloud/functions-framework");
const FSP = require(require("path").join(__dirname, "node_modules/firebase-functions/protos/compiledFirestore.js")).google.events.cloud.firestore.v1;
const tsMs = (t) => (t && t.seconds != null ? Number(t.seconds) * 1000 + Math.floor((t.nanos || 0) / 1e6) : 0);
function fval(v) {
  if (!v) return null;
  switch (v.valueType) {
    case "integerValue": return Number(v.integerValue);
    case "doubleValue": return v.doubleValue;
    case "stringValue": return v.stringValue;
    case "booleanValue": return v.booleanValue;
    case "timestampValue": return v.timestampValue;
    case "mapValue": return ffields(v.mapValue.fields);
    case "arrayValue": return (v.arrayValue.values || []).map(fval);
    default: return null;
  }
}
function ffields(f) { const o = {}; for (const k in f || {}) o[k] = fval(f[k]); return o; }
const vigilante = async (ce) => {
  const m0 = /players\/([^/]+)$/.exec(String(ce.document || ce.subject || ""));
  if (!m0) return;
  const uid = m0[1];
  const de = FSP.DocumentEventData.decode(ce.data);
  const b = de.oldValue ? ffields(de.oldValue.fields) : {};
  const a = de.value ? ffields(de.value.fields) : {};
  const el = Math.max(0, (tsMs(a.updated) - tsMs(b.updated)) / 1000);
  const fix = {}, why = [], note = [];
  // nivel
  const lb = (b.rpg && b.rpg.lvl) || 1, la = (a.rpg && a.rpg.lvl) || 1;
  if (la > lb && b.rpg) {
    const day = Math.floor(Date.now() / 864e5), ref = db.doc("vigil/" + uid);
    await db.runTransaction(async (t) => {
      const v = (await t.get(ref)).data() || {};
      let n = (v.d === day ? v.n || 0 : 0) + (la - lb);
      if (n > (la <= 40 ? 40 : 12)) { fix.rpg = b.rpg; why.push("nivel " + lb + "→" + la + " (" + n + " niveles hoy)"); n -= la - lb; }
      t.set(ref, { d: day, n }, { merge: true });
    });
  }
  // XP del pase
  const dp = (a.pxp || 0) - (b.pxp || 0);
  if (dp > 3000 + el * 50) { fix.pxp = b.pxp || 0; why.push("XP del pase +" + dp + " en " + Math.round(el) + " s"); }
  // estadísticas de los rankings
  // con poderes de área y en grupo se matan muchísimos monstruos rápido: solo se regresa lo absurdo; lo raro solo se anota
  const sa = a.st || {}, sb = b.st || {};
  const lim = { k: [400 + el * 20, 5000 + el * 60], b: [6 + el / 20, 60 + el], w: [10 + el / 10, 100 + el], tw: [40 + el, 400 + el * 5], wb: [4 + el / 30, 40 + el] };
  for (const k in lim) {
    const d = (sa[k] || 0) - (sb[k] || 0);
    if (d > lim[k][1]) { fix.st = sb; why.push("ranking " + k + " +" + d + " en " + Math.round(el) + " s"); break; }
    if (d > lim[k][0]) { note.push("ranking " + k + " +" + d + " en " + Math.round(el) + " s"); break; }
  }
  // botín: solo se anota
  const la2 = a.loot || {}, lb2 = b.loot || {};
  const ba2 = ((a.x3 || {}).baul) || {}, bb2 = ((b.x3 || {}).baul) || {};   // lo que sale del baúl de la casa no es botín nuevo
  for (const k in la2) { const d = (la2[k] || 0) - (lb2[k] || 0) - Math.max(0, (bb2[k] || 0) - (ba2[k] || 0)); if (d > 300 + el * 3 || (/^g_/.test(k) && d > 3)) { note.push("botín " + k + " +" + d); break; } }
  if (!why.length && !note.length) return;
  if (why.length) await db.doc("players/" + uid).update(fix);
  const ref = db.doc("vigil/" + uid);
  const v = (await ref.get()).data() || {};
  await ref.set({ log: FieldValue.arrayUnion(new Date().toISOString() + " " + why.concat(note).join(" · ")), cnt: FieldValue.increment(1) }, { merge: true });
  if (Date.now() - (v.lr || 0) > 3600e3) {   // máximo un reporte por hora por jugador
    await ref.set({ lr: Date.now() }, { merge: true });
    await db.collection("reportes").add({ u: uid, n: a.name || "?", tipo: "trampa", txt: "🚨 Vigilante: " + (why.length ? "se regresó: " + why.join(" · ") : "") + (note.length ? " | revisar: " + note.join(" · ") : ""), img: "", info: "vigilante", obj: "", on: "", msgs: "", t: FieldValue.serverTimestamp() });
  }
};
ff.cloudEvent("vigilante", vigilante);
exports.vigilante = vigilante;

// ---------- regalos del creador que necesitan al servidor ----------
// monedas sin tope (se suman en "paid" y el juego las cobra solo) y armas/armaduras (quedan en "prem" y el juego las agrega)
const CREADOR = "BqVlkuZvBNOIuGkfzPxVlv9NnN03";
exports.creadorDar = onCall({ region: "us-central1", maxInstances: 5 }, async (req) => {
  if (!req.auth || req.auth.uid !== CREADOR) throw new HttpsError("permission-denied", "Solo el creador.");
  const d = req.data || {};
  const to = String(d.to || "");
  const coins = Math.max(0, Math.min(100000, Math.floor(+d.coins || 0)));
  const prem = (Array.isArray(d.prem) ? d.prem : []).map(String).filter((k) => /^[wa]_[a-z0-9_]{1,30}$/.test(k)).slice(0, 10);
  if (!to || (!coins && !prem.length)) throw new HttpsError("invalid-argument", "Nada que dar.");
  const ref = db.collection("players").doc(to);
  const snap = await ref.get();
  if (!snap.exists) throw new HttpsError("not-found", "No existe ese jugador.");
  const upd = {};
  if (coins) upd.paid = FieldValue.increment(coins);
  if (prem.length) upd.prem = FieldValue.arrayUnion(...prem);
  await ref.update(upd);
  await db.collection("comprasMon").doc().set({ u: to, k: "regalo-creador", c: coins, prem, at: FieldValue.serverTimestamp() });
  return { ok: true, coins, prem };
});
