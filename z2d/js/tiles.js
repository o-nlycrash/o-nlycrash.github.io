/* tiles.js - atlas de tiles 32x32. Dibuja placeholders por codigo (pixel art nitido)
 * y, si el tileset trae 'sheet' + 'sprite', los reemplaza con el spritesheet real. */
(function (G) {
  'use strict';
  var TS = 32;

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---- ayudantes de dibujo (todo en pixeles enteros) ----
  var X, OX, OY, RND;
  function R(col, x, y, w, h) { X.fillStyle = col; X.fillRect(OX + x, OY + y, w, h); }
  function P(col, x, y) { X.fillStyle = col; X.fillRect(OX + x, OY + y, 1, 1); }
  function speckle(cols, n, x0, y0, w, h) {
    for (var i = 0; i < n; i++) {
      P(cols[(RND() * cols.length) | 0], x0 + ((RND() * w) | 0), y0 + ((RND() * h) | 0));
    }
  }
  function fillBase(col) { R(col, 0, 0, TS, TS); }

  var GEN = {
    sand: function () {
      fillBase('#d9c27a');
      speckle(['#cdb468', '#e4cf8a', '#c9ae60'], 46, 0, 0, TS, TS);
    },
    sand_b: function () {
      fillBase('#d3ba70');
      speckle(['#c4a95c', '#dec584'], 36, 0, 0, TS, TS);
      for (var i = 0; i < 3; i++) {
        var y = 6 + i * 10 + ((RND() * 3) | 0), x = (RND() * 10) | 0;
        R('#c3a85a', x, y, 10 + ((RND() * 8) | 0), 1);
        R('#e8d594', x + 2, y + 1, 7, 1);
      }
    },
    sand_c: function () {
      fillBase('#dcc882');
      speckle(['#cfb76a', '#ebd999', '#bfa458'], 52, 0, 0, TS, TS);
      R('#b9a057', 12, 20, 3, 2); R('#b9a057', 13, 19, 1, 1);
    },
    paving: function () {
      fillBase('#b3a37c');
      for (var by = 0; by < 2; by++) for (var bx = 0; bx < 2; bx++) {
        var x = bx * 16, y = by * 16;
        R('#c4b48c', x + 1, y + 1, 14, 14);
        R('#d2c39c', x + 1, y + 1, 14, 1); R('#d2c39c', x + 1, y + 1, 1, 14);
        R('#9a8a64', x + 1, y + 14, 14, 1); R('#9a8a64', x + 14, y + 1, 1, 14);
      }
      speckle(['#a99a74', '#cdbd95'], 20, 0, 0, TS, TS);
    },
    wood: function () {
      fillBase('#8a5e34');
      for (var i = 0; i < 4; i++) {
        var y = i * 8;
        R('#9a6b3c', 0, y, TS, 7);
        R('#6e4826', 0, y + 7, TS, 1);
        R('#a87a48', 0, y, TS, 1);
        var nx = 4 + ((RND() * 24) | 0);
        R('#7b5230', nx, y + 3, 3, 1);
        R('#6e4826', (i % 2) * 14 + 8, y, 1, 7);
      }
    },
    tomb_floor: function () {
      fillBase('#5a5042');
      for (var by = 0; by < 2; by++) for (var bx = 0; bx < 2; bx++) {
        var x = bx * 16, y = by * 16;
        R('#675c4c', x + 1, y + 1, 14, 14);
        R('#74695a', x + 1, y + 1, 14, 1); R('#74695a', x + 1, y + 1, 1, 14);
        R('#443c31', x + 1, y + 14, 14, 1); R('#443c31', x + 14, y + 1, 1, 14);
      }
      speckle(['#4d4538', '#716656'], 22, 0, 0, TS, TS);
    },
    pyr_top: function () {
      fillBase('#d6b46a');
      R('#e6c885', 0, 0, TS, 2); R('#e6c885', 0, 0, 2, TS);
      R('#a98a47', 0, 30, TS, 2); R('#a98a47', 30, 0, 2, TS);
      for (var i = 0; i < 4; i++) R('#c9a65c', 0, 7 + i * 8, TS, 1);
      speckle(['#c4a258', '#e0c07a'], 34, 2, 2, 28, 28);
    },
    wall_sand: function () {
      fillBase('#b08e56');
      R('#c7a468', 0, 0, TS, 4);                         // cara superior iluminada
      R('#d8b97c', 0, 0, TS, 1);
      for (var row = 0; row < 3; row++) {
        var y = 4 + row * 9;
        R('#8c6c3a', 0, y + 8, TS, 1);                   // junta horizontal
        var off = (row % 2) * 8;
        for (var bx = -1; bx < 3; bx++) R('#8c6c3a', off + bx * 16 + 8, y, 1, 8);
        R('#bd9a5e', 0, y, TS, 1);
      }
      R('#7a5c30', 0, 31, TS, 1);
      speckle(['#a2814a', '#be9c62'], 26, 0, 4, TS, 27);
    },
    wall_pyr: function () {
      fillBase('#cfa653');
      R('#e2bf70', 0, 0, TS, 3); R('#f0d28a', 0, 0, TS, 1);
      for (var row = 0; row < 2; row++) {
        var y = 3 + row * 14;
        R('#8f6d28', 0, y + 13, TS, 1);
        R('#b88f3e', 0, y + 12, TS, 1);
        R('#8f6d28', 15 + row * 7, y, 1, 13);
        R('#dcb766', 0, y, TS, 1);
      }
      R('#7a5a1e', 0, 31, TS, 1);
      speckle(['#c29a48', '#d9b563'], 24, 0, 3, TS, 28);
    },
    wall_tomb: function () {
      fillBase('#3a342b');
      R('#4c4539', 0, 0, TS, 3);
      for (var row = 0; row < 3; row++) {
        var y = 3 + row * 9;
        R('#26221c', 0, y + 8, TS, 1);
        var off = (row % 2) * 8;
        for (var bx = -1; bx < 3; bx++) R('#26221c', off + bx * 16 + 8, y, 1, 8);
        R('#463f33', 0, y, TS, 1);
      }
      speckle(['#312c24', '#443d32'], 24, 0, 3, TS, 28);
    },
    roof: function () {
      fillBase('#a4553a');
      for (var row = 0; row < 4; row++) {
        var y = row * 8, off = (row % 2) * 4;
        R('#7e3f2a', 0, y + 7, TS, 1);
        R('#b96a4a', 0, y, TS, 1);
        for (var bx = -1; bx < 5; bx++) R('#8d4630', off + bx * 8 + 7, y, 1, 7);
        for (var k = 0; k < 4; k++) R('#b4613f', off + k * 8 + 1, y + 2, 5, 1);
      }
      R('#e0b78a', 0, 0, TS, 1);
      R('#6a3320', 0, 31, TS, 1);
    },
    door_c: function () {
      R('#8c6c3a', 4, 0, 24, TS);                         // marco
      R('#6a4524', 6, 3, 20, 29);
      R('#7d5430', 7, 4, 8, 27); R('#7d5430', 17, 4, 8, 27);
      R('#4e3219', 15, 4, 2, 27);
      R('#c9a64a', 12, 17, 2, 2); R('#c9a64a', 18, 17, 2, 2);
      R('#a98a47', 4, 0, 24, 3);
    },
    door_o: function () {
      R('#8c6c3a', 4, 0, 24, TS);
      R('#1c140d', 6, 3, 20, 29);
      R('#6a4524', 6, 3, 4, 29);
      R('#4e3219', 9, 3, 1, 29);
      R('#a98a47', 4, 0, 24, 3);
    },
    stairs_up: function () {
      fillBase('#c9ad6a');
      for (var i = 0; i < 5; i++) {
        var y = i * 6 + 1;
        R(i % 2 ? '#d6bb7a' : '#cfb36f', 2, y, 28, 5);
        R('#e9d49a', 2, y, 28, 1);
        R('#8d7238', 2, y + 5, 28, 1);
      }
      R('#8d7238', 0, 0, 2, TS); R('#8d7238', 30, 0, 2, TS);
      // flecha (triangulo) hacia arriba
      for (var a = 0; a < 6; a++) R('#fff6d0', 15 - a, 7 + a * 2, 2 + a * 2, 2);
      R('#fff6d0', 13, 19, 6, 6);
    },
    stairs_down: function () {
      fillBase('#8b7442');
      for (var i = 0; i < 5; i++) {
        var y = i * 6 + 1, d = i * 14;
        var c = 'rgb(' + (170 - d) + ',' + (146 - d) + ',' + (88 - (d >> 1)) + ')';
        R(c, 2, y, 28, 5);
        R('rgba(255,235,170,0.35)', 2, y, 28, 1);
        R('rgba(0,0,0,0.35)', 2, y + 5, 28, 1);
      }
      R('#5e4c26', 0, 0, 2, TS); R('#5e4c26', 30, 0, 2, TS);
      // flecha (triangulo) hacia abajo
      R('#2a2010', 13, 6, 6, 6);
      for (var b = 0; b < 6; b++) R('#2a2010', 15 - (5 - b), 13 + b * 2, 2 + (5 - b) * 2, 2);
    },
    hole: function () {
      fillBase('#8b7442');
      R('#a98a47', 2, 2, 28, 28);
      R('#120d07', 5, 5, 22, 22);
      for (var i = 0; i < 4; i++) {
        var c = 'rgb(' + (92 - i * 20) + ',' + (76 - i * 17) + ',' + (44 - i * 10) + ')';
        R(c, 6 + i, 6 + i * 5, 20 - i * 2, 4);
        R('rgba(255,230,160,0.25)', 6 + i, 6 + i * 5, 20 - i * 2, 1);
      }
      R('#e8d9a8', 14, 22, 4, 1); R('#e8d9a8', 15, 23, 2, 1);
    },
    palm: function () {
      R('#7a5a30', 14, 14, 4, 14); R('#5c4222', 14, 14, 1, 14);
      R('#6a4c26', 14, 17, 4, 1); R('#6a4c26', 14, 21, 4, 1); R('#6a4c26', 14, 25, 4, 1);
      var fr = ['#2f6a24', '#3f8a2e', '#58a83a'];
      var leaves = [[-9, -2], [-7, -6], [-3, -9], [3, -9], [7, -6], [9, -2], [-6, 2], [6, 2]];
      for (var i = 0; i < leaves.length; i++) {
        var lx = leaves[i][0], ly = leaves[i][1];
        for (var t = 0; t <= 6; t++) {
          var px = 16 + ((lx * t / 6) | 0), py = 11 + ((ly * t / 6) | 0) + ((t * t / 14) | 0);
          R(fr[t % 3], px - 1, py, 3, 2);
        }
      }
      R('#58a83a', 14, 9, 4, 4);
    },
    cactus: function () {
      R('#2e7a2a', 13, 8, 6, 22); R('#3e9a38', 13, 8, 2, 22);
      R('#2e7a2a', 7, 14, 6, 4); R('#2e7a2a', 7, 9, 4, 9); R('#3e9a38', 7, 9, 1, 9);
      R('#2e7a2a', 19, 17, 6, 4); R('#2e7a2a', 22, 12, 4, 9); R('#3e9a38', 22, 12, 1, 9);
      speckle(['#e8f0c0'], 8, 13, 9, 6, 20);
    },
    rock: function () {
      R('#6e695e', 6, 14, 20, 14); R('#7e796d', 8, 12, 14, 4); R('#8f8a7c', 9, 12, 8, 2);
      R('#55514a', 6, 26, 20, 3); R('#55514a', 22, 16, 4, 10);
      R('#8f8a7c', 10, 16, 4, 3);
    },
    crate: function () {
      R('#8a5e34', 4, 6, 24, 24); R('#a87a48', 4, 6, 24, 3);
      R('#6a4524', 4, 28, 24, 2);
      R('#6a4524', 4, 6, 3, 24); R('#6a4524', 25, 6, 3, 24);
      for (var i = 0; i < 12; i++) { P('#6a4524', 7 + i, 9 + i); P('#6a4524', 24 - i, 9 + i); }
    },
    barrel: function () {
      R('#7a4e2a', 8, 6, 16, 24); R('#8e5f36', 9, 6, 4, 24);
      R('#6a4020', 8, 6, 16, 2); R('#6a4020', 8, 28, 16, 2);
      R('#3a3f48', 8, 11, 16, 2); R('#3a3f48', 8, 22, 16, 2);
      R('#a87a48', 10, 6, 12, 1);
    },
    sarcophagus: function () {
      R('#8d8470', 5, 4, 22, 25); R('#a29986', 5, 4, 22, 3);
      R('#6e6655', 5, 27, 22, 2); R('#6e6655', 25, 4, 2, 25);
      R('#a29986', 9, 9, 14, 17); R('#867d69', 9, 25, 14, 1);
      R('#c9b46a', 14, 11, 4, 4); R('#c9b46a', 15, 15, 2, 8); R('#c9b46a', 12, 17, 8, 2);
    },
    pillar: function () {
      R('#8c8268', 9, 3, 14, 4); R('#a89d80', 9, 3, 14, 1);
      R('#9a9078', 11, 7, 10, 20); R('#b3a98c', 11, 7, 3, 20); R('#7a7058', 19, 7, 2, 20);
      R('#8c8268', 9, 27, 14, 3); R('#6a614a', 9, 29, 14, 1);
    },
    chest: function () {
      R('#7a5326', 6, 13, 20, 14); R('#946a34', 6, 13, 20, 5);
      R('#3a3f48', 6, 18, 20, 1); R('#3a3f48', 6, 13, 1, 14); R('#3a3f48', 25, 13, 1, 14);
      R('#d6b13a', 14, 17, 4, 5); R('#5a4012', 15, 19, 2, 2);
      R('#5c3d18', 6, 26, 20, 1);
    },
    altar: function () {
      R('#a89d80', 4, 8, 24, 20); R('#c4b99a', 4, 8, 24, 3);
      R('#7a7058', 4, 26, 24, 2);
      R('#c9a64a', 11, 4, 10, 6); R('#fff0a0', 13, 2, 6, 3); R('#ff9a2a', 15, 0, 2, 3);
      R('#6a614a', 8, 14, 16, 8);
    },
    brazier: function () {
      R('#3a3f48', 11, 18, 10, 3); R('#4a505a', 12, 14, 8, 5); R('#2a2e36', 14, 21, 4, 8);
      R('#ff9a2a', 12, 8, 8, 7); R('#ffd24a', 14, 6, 4, 6); R('#fff6c0', 15, 9, 2, 3);
      R('#ff6a1a', 13, 12, 6, 3);
    },
    statue: function () {
      R('#9a9078', 8, 22, 16, 7); R('#b3a98c', 8, 22, 16, 1);
      R('#b8b09a', 12, 10, 8, 13); R('#cfc7b0', 12, 10, 3, 13);
      R('#b8b09a', 13, 4, 6, 7); R('#cfc7b0', 13, 4, 2, 7);
      R('#8f8870', 9, 12, 3, 8); R('#8f8870', 20, 12, 3, 8);
    },
    missing: function () {
      fillBase('#ff00ff'); R('#000000', 0, 0, 16, 16); R('#000000', 16, 16, 16, 16);
    }
  };

  /* Construye el atlas. tileset: JSON del tileset. sheetImg: Image del spritesheet o null.
   * Devuelve {canvas, slot: {id -> {sx,sy}}}. */
  function buildAtlas(tileset, sheetImg) {
    var tiles = tileset.tiles;
    var cols = tileset.sheetCols || 16;
    var rows = Math.ceil((tiles.length + 1) / cols);
    var cv = document.createElement('canvas');
    cv.width = cols * TS; cv.height = rows * TS;
    var c = cv.getContext('2d');
    c.imageSmoothingEnabled = false;
    var slot = {};
    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[i];
      var sx = (i % cols) * TS, sy = ((i / cols) | 0) * TS;
      slot[t.id] = { sx: sx, sy: sy };
      if (sheetImg && t.sprite) {
        c.drawImage(sheetImg, t.sprite[0] * TS, t.sprite[1] * TS, TS, TS, sx, sy, TS, TS);
        continue;
      }
      X = c; OX = sx; OY = sy; RND = mulberry32(t.id * 7919 + 13);
      (GEN[t.gen] || GEN.missing)();
    }
    return { canvas: cv, slot: slot, tileSize: TS };
  }

  G.Z2D = G.Z2D || {};
  G.Z2D.buildAtlas = buildAtlas;
  G.Z2D.TS = TS;
})(window);
