# Ciudad OnlyCrash

Juego web de la comunidad de [@o_nlycrash](https://www.tiktok.com/@o_nlycrash): crea tu personaje, únete a un barrio, vota lo que pasa en la ciudad y gana puntos en el estadio.

- `index.html` + `game.js`: el juego.
- `events.json`: la votación del día (se cambia cada día).
- `firestore.rules`: reglas de seguridad de la base de datos (Firebase).

## Pagos con monedas (Stripe)
- `functions/`: servidor de pagos (Cloud Functions). `crearPago` abre el pago de Stripe y `revisarPagos` entrega las monedas una sola vez por pago.
- Para instalarlo o cambiar la clave de Stripe: en Windows, doble clic a `instalar-pagos.bat` (también publica `firestore.rules`).
- Las monedas compradas llegan al campo `paid` del jugador (solo lo escribe el servidor) y no cuentan para el tope diario.

## Economía
- Tope diario de monedas ganadas jugando: (800 + 20 × nivel, máx. nivel 60) × bonificación (capa +10%, corona de diamante +20%). Lo revisan las reglas.
- Cada compra se guarda sola y las reglas revisan su precio exacto.
