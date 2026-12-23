// Pagos de Pueblo de las Cenizas: Stripe Checkout con la misma clave (Secret Manager) que Ciudad OnlyCrash, en funciones aparte.
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const admin = require("firebase-admin");
const crea = require("./tienda.js");
admin.initializeApp();
const CLAVE = defineSecret("STRIPE_SECRET_KEY");
let st = null; const stripe = () => st || (st = require("stripe")(CLAVE.value(), { apiVersion: "2025-03-31.basil" }));
const tienda = crea({ db: admin.firestore(), FieldValue: admin.firestore.FieldValue, stripe });
const opts = { region: "us-central1", secrets: [CLAVE], maxInstances: 5 };
const HUELLA = "8769fd3c19beabe4b64b0c28a8916e64ee535ee50321532fa656b5154c0f9478"; // correo del creador, sin escribirlo
const esJefe = (t) => !!t.email && t.email_verified === true && require("crypto").createHash("sha256").update(t.email.trim().toLowerCase()).digest("hex") === HUELLA;
const cuenta = (req) => {
  if (!req.auth) throw new HttpsError("unauthenticated", "Entra a tu cuenta.");
  const t = req.auth.token, p = t.firebase && t.firebase.sign_in_provider;
  if (p === "anonymous" || (p === "password" && !t.email_verified)) throw new HttpsError("failed-precondition", "Confirma tu correo antes de comprar.");
  return req.auth.uid;
};
const con = (fn) => onCall(opts, async (req) => { const uid = cuenta(req); try { return await fn(uid, req.data || {}, esJefe(req.auth.token)); } catch (e) { if (e instanceof crea.Falla) throw new HttpsError(e.codigo, e.message); console.error(e); throw new HttpsError("internal", "La tienda no respondió. Inténtalo otra vez."); } });
exports.cenizasRevisar = con((uid, d, j) => tienda.revisar(uid, j));
exports.cenizasPagar = con((uid, d, j) => tienda.pagar(uid, d.que, d.nick, j));
exports.cenizasRubies = con((uid, d, j) => tienda.rubies(uid, d, j));
