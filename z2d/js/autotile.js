/* autotile.js - bordes/transiciones por 4 esquinas ("dual grid" / marching squares) con los tiles del Pack C.
 * Cada tile de un terreno A (agua, hierba, barro, lava, nieve) trae una mascara de 4 bits (NO=1, NE=2, SO=4, SE=8; bit=1 -> esa
 * esquina es A; si no, es el terreno B asociado: arena, piedra, roca, tierra). Una esquina es A solo si las 4 casillas que tocan ese
 * vertice son A, asi el borde siempre se pinta en el lado del terreno A y el terreno B (donde se camina) queda limpio.
 * Los nombres salen de data/packs/tiles_packs.json (autotile.pares[A|B].mascara[bit]). Mascara faltante -> TODO_ASSET: la sintetizo
 * por cuadrantes en tools/build_pack_atlas.py (lista 'sintetizadas'), nunca se inventan nombres. */
(function (G) {
  'use strict';
  var Z = G.Z2D = G.Z2D || {};
  var PARTNER = { agua: 'arena', hierba: 'arena', barro: 'piedra', lava: 'roca', nieve: 'tierra' };
  var CHAR = { '~': 'agua', '.': 'hierba', ',': 'arena', 'L': 'lava', 'R': 'roca', 'n': 'nieve', 't': 'tierra', 'm': 'barro', 'P': 'piedra' };

  /* terrAt(x,y) -> nombre de terreno (o null fuera del mapa: se trata como el propio terreno). Devuelve nombre de tile. */
  function resolve(auto, terrAt, x, y) {
    var t = terrAt(x, y);
    if (!t) return null;
    var B = PARTNER[t];
    if (!B) return auto.base[t] || null;                           // terreno B o sin pareja: tile base liso
    var pair = auto.pares[t + '|' + B];
    if (!pair) return auto.base[t] || null;
    function same(dx, dy) { var n = terrAt(x + dx, y + dy); return n === null || n === t; }
    var m = 0;
    if (same(-1, -1) && same(0, -1) && same(-1, 0)) m |= 1;
    if (same(0, -1) && same(1, -1) && same(1, 0)) m |= 2;
    if (same(-1, 0) && same(-1, 1) && same(0, 1)) m |= 4;
    if (same(1, 0) && same(0, 1) && same(1, 1)) m |= 8;
    return pair.mascara[String(m)] || auto.base[t];
  }
  Z.Autotile = { PARTNER: PARTNER, CHAR: CHAR, resolve: resolve };
})(window);
