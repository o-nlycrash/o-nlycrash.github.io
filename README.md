> **En pausa desde el 27 dic 2026.** La portada solo muestra un aviso. El juego completo está guardado en la rama `archivo-ciudad-onlycrash`; para volver a abrirlo, restaura de ahí `index.html`, `game.js`, `three.module.min.js`, `events.json` y `sfx/`.
> No borrar `firebase-config.js`, `icono-*.png`, las reglas ni el proyecto de Firebase: los usan Cenizas y Hermanas.

# Ciudad OnlyCrash

Juego web de la comunidad de [@o_nlycrash](https://www.tiktok.com/@o_nlycrash): crea tu personaje (hombre o mujer), únete a un barrio, elige vocación, atrapa bichos raros, baja a las mazmorras y gana puntos en el estadio.

## Cómo está hecha la ciudad
- Centro de 2000×2000 con calles cada 500 px. Afuera hay colonias por barrio (6 casas por cuadra) que crecen en anillos.
- Cada vecino reclama el siguiente lote libre de su barrio en `plots/{barrio}_{n}`; cuando se llenan, el juego dibuja el siguiente anillo solo.
- Vocaciones (policía, ladrón, bombero, doctor, repartidor, granjero, pescador, cazabichos): cada una con su edificio y misiones con NPC. La experiencia se guarda en `jx`.
- Bichos raros: 22 especies, se atrapan con redes (3 gratis al día) y se intercambian en `trades/` (el bicho ofrecido queda en depósito hasta que el otro acepta, rechaza o se cancela).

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
