// ../g16/aventura-mapa.js
var ZONAS = [{ "n": "Las Raíces", "te": "musgo", "ini": [4011, 632.2], "jefe": [4061, 656.5], "portal": [4061, 659.9], "mob": [[[4023, 637.7], [4022.1, 636.4], [4024.6, 637.2]], [[4030.9, 628.6], [4032.4, 627.8], [4031.4, 630.1]], [[4048, 632.6], [4046.9, 631.4], [4049.5, 631.9]], [[4055.6, 631.4], [4056.6, 630.2], [4056.7, 632.6]], [[4066.5, 639.6], [4065, 638.8], [4067.4, 640.9]], [[4057, 647.3], [4055.3, 647.3], [4057.4, 645.8]], [[4049.3, 645.2], [4050.3, 643.9], [4048.7, 643.1]], [[4033.9, 643], [4032.2, 642.6], [4034.7, 641.6]], [[4024.6, 644.8], [4026.1, 644], [4023, 643.2]], [[4017.9, 655.8], [4019.6, 655.7], [4016.4, 656.5]], [[4022.3, 655.8], [4023.5, 656.9], [4020.9, 656.6]], [[4034.3, 654.7], [4032.7, 655.1], [4035.6, 653.7]], [[4048.7, 658.5], [4050.4, 658.9], [4047.9, 659.9]], [[4064.3, 658.9], [4064.5, 660.4], [4062.6, 658.7]], [[4067.8, 656.3], [4068.2, 654.8], [4066.7, 657.5]]] }, { "n": "La Cripta de los Juramentos", "te": "mz_gris", "ini": [4087, 632.2], "jefe": [4129, 658.5], "portal": [4129, 663.9], "mob": [[[4111.1, 632.5], [4111.9, 631.1], [4111, 634]], [[4111.3, 630.4], [4110.9, 628.9], [4113, 630.4]], [[4127.1, 630.4], [4125.4, 630.3], [4128.7, 629.9]], [[4132, 644], [4133.7, 644.1], [4131.5, 645.5]], [[4133.4, 645.2], [4132.2, 646.3], [4132.5, 643.9]], [[4100.5, 644.6], [4102.2, 644.6], [4100.2, 646.1]], [[4098.4, 644.4], [4097.5, 643.1], [4100, 643.9]], [[4090.1, 645.9], [4089.2, 647.2], [4091.6, 645.1]], [[4094.4, 658.7], [4095.2, 660], [4094.3, 657.2]], [[4108.1, 657], [4108.6, 658.5], [4107, 655.9]], [[4131.4, 655], [4133, 655.5], [4130.5, 656.3]], [[4135.5, 658.4], [4133.9, 657.8], [4136.5, 657.2]], [[4139, 664.8], [4138.4, 663.4]]] }, { "n": "La Fragua Hundida", "te": "fuego", "ini": [4157, 648.2], "jefe": [4203, 659.5], "portal": [4203, 662.9], "mob": [[[4184.8, 631.2], [4183.4, 632], [4184.3, 629.7]], [[4194.3, 631.4], [4195.8, 630.7], [4194.7, 632.9]], [[4210.6, 631.5], [4208.9, 631.3], [4211.2, 630.1]], [[4207.4, 649], [4209.1, 649.1], [4205.8, 649.6]], [[4193.2, 643.3], [4194.9, 643.6], [4192.5, 644.7]], [[4185.8, 646.6], [4184.3, 645.9], [4186.9, 645.4]], [[4160.1, 643.3], [4158.4, 643.5], [4161.5, 642.5]], [[4165.8, 659.1], [4164.5, 660.1], [4165, 657.7]], [[4173.7, 662.1], [4172.7, 660.9], [4175.2, 661.5]], [[4187.9, 662], [4189.3, 661.1], [4188.5, 663.4]], [[4210, 661.6], [4208.5, 662.3], [4209.6, 660.1]], [[4206.7, 657.4], [4208.3, 657.8], [4205.9, 658.8]]] }, { "n": "El Paso del Aliento Blanco", "te": "hielo", "ini": [4281, 632.2], "jefe": [4235, 657.5], "portal": [4235, 661.9], "mob": [[[4272.4, 629], [4270.7, 629], [4273.9, 629.7]], [[4253.3, 635.5], [4253.2, 634], [4255.2, 634.1]], [[4241.2, 632.1], [4239.5, 631.8], [4241.9, 630.7]], [[4230.3, 634.2], [4229.3, 632.9], [4231.9, 633.6]], [[4233.9, 643.8], [4234.2, 645.3], [4232.2, 643.7]], [[4242.7, 642.2], [4244.3, 642.7], [4241, 642.3]], [[4254.9, 645.4], [4253.4, 644.8], [4255.9, 644.2]], [[4265, 642.1], [4264.3, 643.5], [4266.3, 641.1]], [[4279.8, 646.4], [4279, 645], [4281.4, 646]], [[4275.1, 658], [4275.5, 656.5], [4276.6, 658.7]], [[4267, 654.7], [4265.3, 654.8], [4268.6, 655.3]], [[4256, 659], [4255.9, 657.5], [4255.3, 660.4]], [[4230.6, 659.8], [4231.5, 658.5], [4231.8, 660.9]], [[4230.6, 656.6], [4230.1, 655.1], [4232.3, 656.5]]] }, { "n": "El Umbral", "te": "morada", "ini": [4303, 661.2], "jefe": [4327, 645.5], "portal": [4328, 653.3], "mob": [[[4302, 645.2], [4302.4, 646.7], [4300.9, 644]], [[4304.3, 638.7], [4302.8, 639.3], [4304, 637.2]], [[4329.4, 629.2], [4327.9, 629.9], [4329, 627.7]], [[4356.6, 641.2], [4357.3, 642.6], [4354.9, 641.5]], [[4352.4, 659.4], [4351.2, 660.5], [4351.5, 658.1]], [[4337.3, 662.8], [4338.1, 661.4], [4338.6, 663.8]], [[4329.6, 650.5], [4328, 650.9], [4329.5, 649]], [[4321, 650.6], [4322.4, 651.4], [4319.8, 651.7]], [[4336.2, 647.5], [4334.5, 647.4], [4336.7, 646]], [[4326.4, 655.6], [4327.8, 656.4], [4324.7, 655.4]], [[4325.9, 635.6], [4327.1, 634.5], [4325.4, 637.1]], [[4328, 640.4], [4328.5, 641.9], [4326.3, 640.5]], [[4322.7, 649.6], [4321.6, 650.8], [4321.7, 648.4]], [[4325.3, 643.2], [4325.5, 641.7], [4326.9, 643.8]]] }];

// ../g16/runas.js
var VE = [0.45, 1, 0.35];
var RA = [0.62, 0.55, 1];
var HI = [0.55, 0.85, 1];
var TI = [0.72, 0.55, 0.25];
var SA = [1, 0.84, 0.4];
var LISTA = (run2) => [
  { id: "r_dardo", cl: "uno", n: "Runa de chispa", niv: 4, ml: 0, cd: 2, alc: 6, t: "uno", f: run2(0.9, 11, 1.7, 22), por: [2, 3, 4], gm: 60, gn: 5 },
  { id: "r_rayo", cl: "uno", n: "Runa de relámpago", niv: 10, ml: 2, cd: 2, alc: 6, t: "uno", f: run2(1.2, 14, 2.2, 28), por: [2, 3], gm: 120, gn: 5 },
  { id: "r_espina", cl: "uno", n: "Runa de colmillo de piedra", niv: 10, ml: 2, cd: 2, alc: 6, t: "uno", f: run2(1.2, 14, 2.2, 28), por: [2, 3, 4], gm: 120, gn: 5, fx: "r_dardo", ti: TI },
  { id: "r_caram", cl: "uno", n: "Runa de astilla helada", niv: 14, ml: 3, cd: 2, alc: 6, t: "uno", f: run2(1.9, 20, 3.2, 38), frena: 2, por: [3], gm: 160, gn: 5, fx: "r_dardo", ti: HI },
  { id: "r_santa", cl: "uno", n: "Runa de lucero", niv: 20, ml: 3, cd: 2, alc: 6, t: "uno", f: run2(2.6, 30, 4.4, 56), por: [1], gm: 200, gn: 4, fx: "r_dardo", ti: SA },
  { id: "r_alma", cl: "uno", n: "Runa de quemadura negra", niv: 16, ml: 4, cd: 2, alc: 6, t: "uno", f: run2(1.2, 14, 2, 26), dot: [9, 0.42, "quema"], por: [2, 3, 4], gm: 150, gn: 3, fx: "r_fin", ti: [1, 0.42, 0.2] },
  { id: "r_fin", cl: "uno", n: "Runa del último aliento", niv: 16, ml: 4, cd: 2, alc: 6, t: "uno", f: run2(4.6, 62, 7.6, 108), por: [2, 4], gm: 260, gn: 3 },
  { id: "r_bola", cl: "area", n: "Runa de brasa", niv: 12, ml: 2, cd: 2, alc: 6, rad: 1.35, t: "zona", f: run2(1.7, 22, 3, 42), por: [2], gm: 150, gn: 5, fx: "r_fuego" },
  { id: "r_fuego", cl: "area", n: "Runa de incendio", niv: 14, ml: 3, cd: 2, alc: 6, rad: 2.3, t: "zona", f: run2(1.5, 23, 2.7, 43), por: [2], gm: 180, gn: 4 },
  { id: "r_hielo", cl: "area", n: "Runa de alud", niv: 14, ml: 3, cd: 2, alc: 6, rad: 2.3, t: "zona", f: run2(1.4, 20, 2.5, 38), frena: 3, por: [3], gm: 180, gn: 4 },
  { id: "r_piedra", cl: "area", n: "Runa de derrumbe", niv: 18, ml: 4, cd: 2, alc: 6, rad: 2.3, t: "zona", f: run2(1.5, 23, 2.7, 43), por: [3], gm: 180, gn: 4, fx: "r_fuego", ti: TI },
  { id: "r_trueno", cl: "area", n: "Runa de tempestad", niv: 18, ml: 4, cd: 2, alc: 6, rad: 2.3, t: "zona", f: run2(1.5, 23, 2.7, 43), por: [2], gm: 180, gn: 4, fx: "r_hielo", ti: [0.72, 0.45, 1] },
  { id: "r_explo", cl: "area", n: "Runa de reventón", niv: 24, ml: 6, cd: 2, alc: 6, rad: 1.5, t: "zona", f: run2(2.6, 36, 4.4, 66), por: [2, 3], gm: 290, gn: 6, fx: "r_fuego", ti: [1, 0.75, 0.3] },
  { id: "r_campo", cl: "suelo", n: "Runa de charco de fuego", niv: 8, ml: 1, cd: 2, alc: 6, rad: 1.35, t: "zona", f: run2(0.7, 8, 1.2, 15), campo: 10, por: [2, 3], gm: 90, gn: 3 },
  { id: "r_campov", cl: "suelo", n: "Runa de charco de veneno", niv: 8, ml: 1, cd: 2, alc: 6, rad: 1.35, t: "zona", f: run2(0.5, 6, 0.9, 11), campo: 16, cf: "veneno", por: [2, 3, 4], gm: 80, gn: 3, fx: "r_campo", ti: VE },
  { id: "r_campoe", cl: "suelo", n: "Runa de charco de rayos", niv: 11, ml: 2, cd: 2, alc: 6, rad: 1.35, t: "zona", f: run2(1, 11, 1.7, 21), campo: 8, cf: "rayo", por: [2, 3], gm: 110, gn: 3, fx: "r_campo", ti: RA },
  { id: "r_bombaf", cl: "suelo", n: "Runa de pozo de fuego", niv: 17, ml: 4, cd: 2, alc: 6, rad: 2.1, t: "zona", f: run2(0.7, 8, 1.2, 15), campo: 10, forma: 9, por: [2, 3], gm: 210, gn: 2, fx: "r_campo" },
  { id: "r_bombav", cl: "suelo", n: "Runa de pozo de veneno", niv: 16, ml: 3, cd: 2, alc: 6, rad: 2.1, t: "zona", f: run2(0.5, 6, 0.9, 11), campo: 16, forma: 9, cf: "veneno", por: [3], gm: 190, gn: 2, fx: "r_campo", ti: VE },
  { id: "r_bombae", cl: "suelo", n: "Runa de pozo de rayos", niv: 26, ml: 7, cd: 2, alc: 6, rad: 2.1, t: "zona", f: run2(1, 11, 1.7, 21), campo: 8, forma: 9, cf: "rayo", por: [2], gm: 290, gn: 2, fx: "r_campo", ti: RA },
  { id: "r_cercof", cl: "suelo", n: "Runa de cerco de fuego", niv: 22, ml: 5, cd: 2, alc: 6, rad: 2.3, t: "zona", f: run2(0.7, 8, 1.2, 15), campo: 12, forma: 5, por: [2, 3], gm: 260, gn: 4, fx: "r_campo" },
  { id: "r_cercov", cl: "suelo", n: "Runa de cerco de veneno", niv: 19, ml: 4, cd: 2, alc: 6, rad: 2.3, t: "zona", f: run2(0.5, 6, 0.9, 11), campo: 18, forma: 5, cf: "veneno", por: [2, 3], gm: 220, gn: 4, fx: "r_campo", ti: VE },
  { id: "r_cercoe", cl: "suelo", n: "Runa de cerco de rayos", niv: 28, ml: 7, cd: 2, alc: 6, rad: 2.3, t: "zona", f: run2(1, 11, 1.7, 21), campo: 10, forma: 5, cf: "rayo", por: [2, 3], gm: 320, gn: 4, fx: "r_campo", ti: RA },
  { id: "r_quita", cl: "suelo", n: "Runa de soplo", niv: 9, ml: 1, cd: 2, t: "quita", que: "campo", x: "apaga los charcos y cercos que tengas cerca", por: [1, 2, 3], gm: 60, gn: 3 },
  { id: "r_muro", cl: "muro", n: "Runa de cristal", niv: 14, ml: 3, cd: 2, t: "muro", s: 12, x: "levanta un muro de cristal frente a ti que nadie cruza", por: [2, 4], gm: 200, gn: 3 },
  { id: "r_maleza", cl: "muro", n: "Runa de zarzal", niv: 18, ml: 4, cd: 2, t: "muro", s: 20, hoja: 1, x: "hace crecer un zarzal frente a ti que nadie cruza", por: [3], gm: 220, gn: 2 },
  { id: "r_desint", cl: "muro", n: "Runa rompemuros", niv: 14, ml: 3, cd: 2, t: "quita", que: "muro", x: "rompe el muro de cristal o el zarzal que tengas cerca", por: [1, 2, 3], gm: 90, gn: 3 },
  { id: "r_anti", cl: "cura", n: "Runa de antídoto", niv: 7, ml: 0, cd: 1, t: "cura", f: run2(1, 10, 1.6, 18), limpia: 1, por: [3], gm: 80, gn: 2, fx: "r_vida", ti: VE },
  { id: "r_vida", cl: "cura", n: "Runa de alivio", niv: 8, ml: 1, cd: 1, t: "cura", f: run2(6, 75, 10.5, 130), por: [3], gm: 140, gn: 2 },
  { id: "r_vidas", cl: "cura", n: "Runa de milagro", niv: 24, ml: 4, cd: 1, t: "cura", f: run2(14, 170, 22, 290), por: [3], gm: 400, gn: 1, fx: "r_vida", ti: [0.5, 0.85, 1] },
  { id: "r_para", cl: "otra", n: "Runa de grilletes", niv: 20, ml: 5, cd: 6, alc: 6, t: "uno", f: run2(0.2, 1, 0.3, 3), raiz: 5, frena: 9, por: [3, 4], gm: 260, gn: 2 },
  { id: "r_alza", cl: "otra", n: "Runa del sepulturero", niv: 16, ml: 4, cd: 4, t: "cria", que: "alza", s: 180, x: "levanta un esqueleto que pelea a tu lado", por: [2, 3, 4], gm: 240, gn: 1 },
  { id: "r_sombra", cl: "otra", n: "Runa de sombra fiel", niv: 12, ml: 3, cd: 4, t: "cria", que: "sombra", alc: 6, s: 180, x: "copia la sombra del monstruo que tienes enfrente y la pone de tu lado", por: [3, 4], gm: 180, gn: 1 },
  { id: "r_disfraz", cl: "otra", n: "Runa de disfraz", niv: 15, ml: 2, cd: 4, t: "bufo", b: "disfraz", s: 200, x: "te escondes dentro de un barril hasta que ataques", por: [3], gm: 200, gn: 1 }
].map((q) => ({ ...q, runa: 1, mana: 0 }));
var PRECIO = { r_dardo: 14, r_rayo: 24, r_espina: 24, r_caram: 36, r_santa: 46, r_alma: 58, r_fin: 120, r_bola: 36, r_fuego: 52, r_hielo: 52, r_piedra: 52, r_trueno: 52, r_explo: 75, r_campo: 32, r_campov: 26, r_campoe: 42, r_bombaf: 95, r_bombav: 78, r_bombae: 125, r_cercof: 72, r_cercov: 58, r_cercoe: 96, r_quita: 18, r_muro: 85, r_maleza: 110, r_desint: 30, r_anti: 40, r_vida: 90, r_vidas: 210, r_para: 150, r_alza: 190, r_sombra: 120, r_disfraz: 90 };
var LL = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-7c1 3 5 5 5 9a5 5 0 0 1-10 0c0-3 2-3 2-6 1 1 2 2 2 3 1-2 1-4 1-6z" fill="#ffb02a" stroke="#ff5a1c" stroke-width="1.6"/>`;
var GO = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-7c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z" fill="#9cf05a" stroke="#3f8a1c" stroke-width="1.6"/>`;
var RY = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M2-8l-6 9h4l-2 7 7-10h-4z" fill="#efe9ff" stroke="#7a5cff" stroke-width="1.4"/>`;
var CH = '<ellipse cx="20" cy="27" rx="9" ry="3" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/>';
var uno = (f) => CH + f(20, 19, 1.35);
var pozo = (f) => f(14, 15, 0.8) + f(26, 15, 0.8) + f(20, 20, 0.9) + f(14, 26, 0.8) + f(26, 26, 0.8);
var cerco = (f) => '<path d="M9 28h22" stroke="#fff" stroke-opacity=".5" stroke-width="1.8"/>' + f(12, 20, 0.95) + f(20, 20, 0.95) + f(28, 20, 0.95);
var PF = ["#7a4636", "#98604a"];
var PV = ["#47602f", "#66824a"];
var PE = ["#4c4680", "#6b63a6"];
var DIB = {
  r_dardo: ["#6f7680", "#8c949e", '<path d="M13 28L26 13M26 13l-7 1M26 13l-1 7" stroke="#c9b4ff" stroke-width="2.800" fill="none"/>'],
  r_rayo: ["#565f86", "#737da6", '<path d="M23 11l-8 10h6l-3 8 8-11h-6z" fill="#dfe6ff" stroke="#8fa0ff" stroke-width="1.400"/>'],
  r_espina: ["#6a5638", "#8a7450", '<path d="M20 10l5 18H15z" fill="#d9b67a" stroke="#4a3818" stroke-width="1.6"/><path d="M13 20l3 8h-6zM27 20l3 8h-6z" fill="#b98f55" stroke="#4a3818" stroke-width="1.4"/>'],
  r_caram: ["#4d7390", "#6a93b2", '<path d="M20 9l4 9-4 13-4-13z" fill="#e6f8ff" stroke="#3f7fb0" stroke-width="1.6"/><path d="M12 15l3 5-3 6M28 15l-3 5 3 6" stroke="#bfe6ff" stroke-width="1.8" fill="none"/>'],
  r_santa: ["#7a6a3a", "#a08c52", '<path d="M20 10l2.500 7.500L30 20l-7.500 2.500L20 30l-2.500-7.500L10 20l7.500-2.500z" fill="#ffe9a0" stroke="#c98a1c" stroke-width="1.400"/>'],
  r_alma: ["#3a2230", "#5a3648", '<path d="M20 9c1 5 7 7 7 13a7 7 0 0 1-14 0c0-4 3-4 3-8 2 1 3 3 3 5 1-3 1-6 1-10z" fill="#2a0d18" stroke="#ff6a2c" stroke-width="2"/><circle cx="20" cy="23" r="2.4" fill="#ffb04a" stroke="none"/>'],
  r_fin: ["#3c3548", "#564c66", '<path d="M20 11c5 0 8 3 8 7.500 0 3-1 4-3 5.500v4H15v-4c-2-1.500-3-2.500-3-5.500C12 14 15 11 20 11z" fill="#d7c2ff" stroke="none"/><circle cx="16.500" cy="19" r="2.200" fill="#1c0a30" stroke="none"/><circle cx="23.500" cy="19" r="2.200" fill="#1c0a30" stroke="none"/>'],
  r_bola: ["#84483a", "#a55f4d", '<circle cx="20" cy="20" r="5" fill="#ffb02a" stroke="#ff5a1c" stroke-width="2.400"/>'],
  r_fuego: ["#84483a", "#a55f4d", '<circle cx="20" cy="20" r="7.500" fill="#ffb02a" stroke="#ff5a1c" stroke-width="2.600"/><circle cx="20" cy="20" r="2.600" fill="#fff3c0" stroke="none"/>'],
  r_hielo: ["#4d7390", "#6a93b2", '<path d="M20 11v18M12 15.500l16 9M28 15.500l-16 9" stroke="#e6f8ff" stroke-width="2.800"/>'],
  r_piedra: ["#6a5638", "#8a7450", '<path d="M13 14l5-2 3 4-4 4-5-2zM23 20l5 1 1 5-5 2-3-4z" fill="#d9b67a" stroke="#4a3818" stroke-width="1.400"/>'],
  r_trueno: ["#574a7a", "#74659c", '<path d="M12 17c0-4 5-6 8-3 4-2 8 1 7 4H13zM18 20l-3 5h4l-2 5 6-7h-4l2-3z" fill="#d9c8ff" stroke="#5a3cff" stroke-width="1.200"/>'],
  r_explo: ["#7a5a30", "#a07a44", '<path d="M20 10l2 6 6-3-3 6 6 2-6 2 3 6-6-3-2 6-2-6-6 3 3-6-6-2 6-2-3-6 6 3z" fill="#ffc84a" stroke="#ff5a1c" stroke-width="1.400"/>'],
  r_campo: [...PF, uno(LL)],
  r_campov: [...PV, uno(GO)],
  r_campoe: [...PE, uno(RY)],
  r_bombaf: [...PF, pozo(LL)],
  r_bombav: [...PV, pozo(GO)],
  r_bombae: [...PE, pozo(RY)],
  r_cercof: [...PF, cerco(LL)],
  r_cercov: [...PV, cerco(GO)],
  r_cercoe: [...PE, cerco(RY)],
  r_quita: ["#7d8a8c", "#9fadb0", '<path d="M10 17h12a3 3 0 1 0-3-3M10 22h17a3 3 0 1 1-3 3M10 27h8" stroke="#f0fbff" stroke-width="2.4" fill="none"/>'],
  r_muro: ["#4c5fa0", "#6b80c4", '<path d="M12 14h16v12H12zM12 20h16M20 14v6M16 20v6M24 20v6" fill="none" stroke="#cfe0ff" stroke-width="2.200"/>'],
  r_maleza: ["#3f5a30", "#5b7a46", '<path d="M11 28c4-3 3-8 8-9s5-6 10-8M14 21l-4-3M19 19l-1-5M24 15l4 3M17 24l5 2" stroke="#a6e85a" stroke-width="2.6" fill="none"/>'],
  r_desint: ["#6b6a6a", "#8c8a8a", '<path d="M11 14h18v12H11z" fill="none" stroke="#cfe0ff" stroke-width="2"/><path d="M21 10l-4 8 5 2-5 10" stroke="#ffb04a" stroke-width="2.8" fill="none"/>'],
  r_anti: ["#4f6a4a", "#6d8c66", '<path d="M20 10c4 5 7 8 7 12a7 7 0 0 1-14 0c0-4 3-7 7-12z" fill="#9cf05a" stroke="#2f6a1c" stroke-width="1.6"/><path d="M16.500 22.500h7M20 19v7" stroke="#fff" stroke-width="2.4"/>'],
  r_vida: ["#5f7a66", "#7c9a83", '<path d="M20 12v16M12 20h16" stroke="#9dffa6" stroke-width="4"/>'],
  r_vidas: ["#3f6f7a", "#5a919c", '<path d="M20 11v18M11 20h18" stroke="#aef4ff" stroke-width="5"/>'],
  r_para: ["#6b6a52", "#89886c", '<path d="M14 12v16M20 12v16M26 12v16M12 17h16M12 24h16" stroke="#e8e27a" stroke-width="2.200"/>'],
  r_alza: ["#4a4a44", "#686860", '<path d="M20 10v16M13 16h14M12 29h16" stroke="#e8e2cc" stroke-width="3.2"/><path d="M14 29c1-3 11-3 12 0" fill="#8a7450" stroke="none"/>'],
  r_sombra: ["#2e3448", "#4a5270", '<path d="M20 10c5 0 7 4 7 9 0 4 2 6 2 10-3-2-4 0-5 0s-2-2-4-2-3 2-4 2-2-2-5 0c0-4 2-6 2-10 0-5 2-9 7-9z" fill="#11131f" stroke="#5af0dc" stroke-width="1.6"/><circle cx="17.500" cy="18" r="1.500" fill="#5af0dc" stroke="none"/><circle cx="22.500" cy="18" r="1.500" fill="#5af0dc" stroke="none"/>'],
  r_disfraz: ["#6a5238", "#8a6e4c", '<path d="M14 11h12c2 6 2 12 0 18H14c-2-6-2-12 0-18z" fill="#b98450" stroke="#4a2f18" stroke-width="1.6"/><path d="M13 16h14M13 24h14" stroke="#3a3a40" stroke-width="2.2"/>']
};

// ../g16/objetos.js
var JOYA = (s) => s === "amuleto" || s === "anillo";
var M = [2, 3, 4];
var F = [0, 1, 5];
var T = [0, 1, 2, 3, 4, 5];
var EQ = {
  espada: { s: "arma", v: [0], nv: 1, t: 0, atk: 24, p: 60 },
  larga: { s: "arma", v: [0], nv: 5, t: 1, atk: 30, p: 420 },
  vigia: { s: "arma", v: [0], nv: 10, t: 2, atk: 37, p: 1600 },
  negra: { s: "arma", v: [0], nv: 16, t: 3, atk: 46, p: 5200 },
  ballesta: { s: "arma", v: [1], nv: 1, t: 0, atk: 24, p: 60 },
  caza: { s: "arma", v: [1], nv: 5, t: 1, atk: 29, poder: 1.06, p: 420 },
  asedio: { s: "arma", v: [1], nv: 10, t: 2, atk: 36, poder: 1.13, p: 1600 },
  real: { s: "arma", v: [1], nv: 16, t: 3, atk: 44, poder: 1.2, p: 5200 },
  brasa: { s: "arma", v: [2], nv: 1, t: 0, vara: [8, 18], p: 60 },
  ascua: { s: "arma", v: [2], nv: 5, t: 1, vara: [13, 25], poder: 1.07, p: 420 },
  igneo: { s: "arma", v: [2], nv: 10, t: 2, vara: [20, 35], poder: 1.15, p: 1600 },
  volcan: { s: "arma", v: [2], nv: 16, t: 3, vara: [29, 48], poder: 1.24, p: 5200 },
  rama: { s: "arma", v: [3], nv: 1, t: 0, vara: [7, 16], p: 60 },
  escarcha: { s: "arma", v: [3], nv: 5, t: 1, vara: [12, 23], poder: 1.07, p: 420 },
  glaciar: { s: "arma", v: [3], nv: 10, t: 2, vara: [18, 33], poder: 1.15, p: 1600 },
  invernal: { s: "arma", v: [3], nv: 16, t: 3, vara: [27, 45], poder: 1.24, p: 5200 },
  farol: { s: "arma", v: [4], nv: 1, t: 0, vara: [7, 15], p: 60 },
  farolh: { s: "arma", v: [4], nv: 5, t: 1, vara: [12, 22], poder: 1.07, p: 420 },
  farolt: { s: "arma", v: [4], nv: 10, t: 2, vara: [18, 32], poder: 1.15, p: 1600 },
  farola: { s: "arma", v: [4], nv: 16, t: 3, vara: [26, 44], poder: 1.24, p: 5200 },
  nudos: { s: "arma", v: [5], nv: 1, t: 0, atk: 24, p: 60 },
  nudosh: { s: "arma", v: [5], nv: 5, t: 1, atk: 30, p: 420 },
  garras: { s: "arma", v: [5], nv: 10, t: 2, atk: 36, p: 1600 },
  garrasn: { s: "arma", v: [5], nv: 16, t: 3, atk: 45, p: 5200 },
  escudo: { s: "escudo", v: [0], nv: 1, t: 0, arm: 1, def: 0.35, p: 50 },
  eshierro: { s: "escudo", v: [0], nv: 6, t: 1, arm: 2, def: 0.45, p: 480 },
  estorre: { s: "escudo", v: [0], nv: 12, t: 2, arm: 4, def: 0.58, p: 2100 },
  gorro: { s: "casco", v: T, nv: 1, arm: 1, p: 45 },
  casco: { s: "casco", v: F, nv: 3, arm: 2, p: 160 },
  capucha: { s: "casco", v: M, nv: 6, arm: 2, poder: 1.03, p: 420 },
  yelmo: { s: "casco", v: F, nv: 10, arm: 4, p: 1100 },
  yelmoG: { s: "casco", v: T, nv: 8, arm: 5, p: 0, vende: 900 },
  mantoB: { s: "torso", v: T, nv: 10, arm: 6, poder: 1.06, p: 0, vende: 1500 },
  coronaC: { s: "casco", v: T, nv: 14, arm: 7, poder: 1.08, p: 0, vende: 2600 },
  cuero: { s: "torso", v: T, nv: 1, arm: 2, p: 90 },
  malla: { s: "torso", v: F, nv: 6, arm: 5, p: 560 },
  tunica: { s: "torso", v: M, nv: 6, arm: 4, poder: 1.05, p: 560 },
  placas: { s: "torso", v: F, nv: 12, arm: 9, p: 2600 },
  manto: { s: "torso", v: M, nv: 12, arm: 6, poder: 1.1, p: 2600 },
  botas: { s: "botas", v: T, nv: 1, arm: 1, p: 60 },
  grebas: { s: "botas", v: T, nv: 7, arm: 2, p: 460 },
  viento: { s: "botas", v: T, nv: 9, arm: 1, vel: 1.12, p: 2400 },
  botasM: { s: "botas", v: T, nv: 12, arm: 4, vel: 1.12, poder: 1.03, p: 0, vende: 2100 }
};
Object.assign(EQ, {
  filoS: { s: "arma", v: [0], nv: 9, t: 4, atk: 41, p: 0, vende: 1900 },
  huesosB: { s: "arma", v: [1], nv: 9, t: 4, atk: 40, poder: 1.15, p: 0, vende: 1900 },
  cetroS: { s: "arma", v: [2], nv: 9, t: 4, vara: [23, 39], poder: 1.18, p: 0, vende: 1900 },
  baculoS: { s: "arma", v: [3], nv: 9, t: 4, vara: [21, 37], poder: 1.18, p: 0, vende: 1900 },
  farolS: { s: "arma", v: [4], nv: 9, t: 4, vara: [21, 36], poder: 1.18, p: 0, vende: 1900 },
  punoS: { s: "arma", v: [5], nv: 9, t: 4, atk: 40, p: 0, vende: 1900 },
  punoC: { s: "arma", v: [5], nv: 18, t: 5, atk: 51, p: 0, vende: 6e3 },
  eszarza: { s: "escudo", v: [0], nv: 13, t: 3, arm: 5, def: 0.64, p: 0, vende: 2600 },
  cornam: { s: "casco", v: T, nv: 13, arm: 6, poder: 1.05, p: 0, vende: 2300 },
  corazaM: { s: "torso", v: F, nv: 15, arm: 12, p: 0, vende: 3600 },
  tunicaM: { s: "torso", v: M, nv: 15, arm: 8, poder: 1.14, p: 0, vende: 3600 },
  filoC: { s: "arma", v: [0], nv: 18, t: 5, atk: 52, p: 0, vende: 6e3 },
  infiernoB: { s: "arma", v: [1], nv: 18, t: 5, atk: 50, poder: 1.27, p: 0, vende: 6e3 },
  cetroC: { s: "arma", v: [2], nv: 18, t: 5, vara: [33, 54], poder: 1.31, p: 0, vende: 6e3 },
  baculoC: { s: "arma", v: [3], nv: 18, t: 5, vara: [31, 51], poder: 1.31, p: 0, vende: 6e3 },
  farolC: { s: "arma", v: [4], nv: 18, t: 5, vara: [30, 50], poder: 1.31, p: 0, vende: 6e3 }
});
var TALLER = [
  ["A", 20, "del centinela", 7e3, "i", "#7d8a94 #d8c890 #e8b84a #3a4048"],
  ["B", 30, "del lobo gris", 14e3, "t", "#6a7078 #e4e8ee #a8d8ff #2a2e36"],
  ["C", 42, "de la tormenta", 32e3, "v", "#3a4a78 #ffe08a #ffd040 #1a2038"],
  ["D", 60, "del cuervo", 8e4, "o", "#23232c #9aa4c8 #7a5aff #0e0e14"],
  ["E", 80, "de la legión", 19e4, "r", "#a03028 #f0d8a0 #ffc040 #3c1010"],
  ["F", 105, "del basilisco", 3e5, "e", "#4a7a2a #e8f07a #d0ff3a #1c300e"],
  ["G", 140, "del verdugo", 5e5, "d", "#4a3a3a #d0c0b8 #ff3a2a #1a1010"],
  ["H", 180, "de la marea negra", 12e5, "m", "#1c3040 #7ae0d0 #2affc8 #0a141c"],
  ["I", 225, "del grifo", 2e6, "a", "#c08a3a #fff0c0 #ff9a2a #4a2c10"],
  ["J", 270, "del coloso", 32e5, "g", "#8a8478 #e8dcc0 #6affa0 #38342c"],
  ["K", 320, "de la luna roja", 5e6, "c", "#5a1a2a #ffb0a0 #ff2a4a #1e080e"],
  ["L", 385, "del leviatán", 95e5, "s", "#1a4a8a #c0f0ff #4affff #081c38"],
  ["M", 460, "del fin del mundo", 145e5, "z", "#1a1418 #ffd0ff #ff4aff #080408"]
].map(([q, nv, n, p, im, c]) => ({ q, nv, n, p, im, c: c.split(" ") }));
var FAMI = [
  { q: "r", nv: 25, n: "rúnica", m: "rúnico", c: ["#5a6f9c", "#b9d2ff", "#7fb0ff", "#2c3a5c"] },
  { q: "e", nv: 35, n: "élfica", m: "élfico", c: ["#6fa07a", "#e6ffd8", "#d8e87a", "#2f5238"] },
  { q: "d", nv: 50, n: "dracónica", m: "dracónico", c: ["#a83a28", "#ffc27a", "#ffb02a", "#4a1c18"] },
  { q: "o", nv: 70, n: "de obsidiana", m: "de obsidiana", c: ["#2a2736", "#c08bff", "#8a4ae0", "#17151f"] },
  { q: "c", nv: 95, n: "del eclipse", m: "del eclipse", c: ["#1f2a3c", "#ffd96a", "#ffa01a", "#0f1420"] },
  { q: "v", nv: 125, n: "del vacío", m: "del vacío", c: ["#5a1f5c", "#ffb8f4", "#ff4ad0", "#240d2c"] },
  { q: "a", nv: 160, n: "del alba", m: "del alba", c: ["#d8c9a0", "#fff6d0", "#ffcf5a", "#6e5a34"] },
  { q: "m", nv: 200, n: "del abismo marino", m: "del abismo marino", c: ["#17566b", "#8af0ff", "#2ad0e0", "#0c2c3a"] },
  { q: "t", nv: 245, n: "del trueno", m: "del trueno", c: ["#3a3f8c", "#d8d4ff", "#ffe95a", "#1c1d4a"] },
  { q: "g", nv: 295, n: "de sangre real", m: "de sangre real", c: ["#7a1428", "#ffd08a", "#ff3a4a", "#360a16"] },
  { q: "s", nv: 350, n: "estelar", m: "estelar", c: ["#26315e", "#ffffff", "#8ad8ff", "#10142e"] },
  { q: "i", nv: 420, n: "de los titanes", m: "de los titanes", c: ["#8a5a2a", "#ffe0a0", "#ff8a1a", "#3c2410"] },
  { q: "z", nv: 500, n: "de la ceniza eterna", m: "de la ceniza eterna", c: ["#3a3436", "#ffb27a", "#ff5a1a", "#161214"] }
];
{
  const P2 = [9e3, 2e4, 45e3], VD = [2600, 5200, 10500, 22e3, 42e3, 8e4, 12e4, 17e4, 23e4, 31e4, 42e4, 58e4, 8e5], AT = [52, 59, 69, 81, 96, 114, 135, 147, 172, 202, 236, 278, 330], BA = [50, 55, 62, 70, 80, 93, 108, 125, 144, 166, 191, 222, 260], VA = [[37, 59], [44, 69], [53, 82], [64, 98], [78, 118], [96, 143], [118, 174], [143, 210], [172, 252], [205, 300], [244, 356], [292, 424], [350, 508]], PO = [1.33, 1.38, 1.44, 1.51, 1.58, 1.66, 1.74, 1.82, 1.91, 2, 2.1, 2.22, 2.36], TK = [13, 15, 17, 20, 23, 27, 31, 35, 40, 45, 51, 58, 66], TM = [9, 10, 12, 14, 16, 19, 22, 25, 28, 32, 36, 41, 47], CK = [7, 8, 9, 11, 13, 15, 17, 19, 22, 25, 28, 32, 36], BO = [4, 5, 6, 7, 8, 10, 11, 13, 15, 17, 19, 21, 24], ES = [6, 7, 8, 10, 12, 14, 16, 18, 21, 24, 27, 31, 35], PT = [1.17, 1.19, 1.22, 1.25, 1.28, 1.32, 1.36, 1.4, 1.45, 1.5, 1.56, 1.63, 1.72];
  FAMI.forEach((f, j) => {
    const u = (k, o, z) => {
      EQ[k + "_" + f.q] = { nv: f.nv, t: 5 + j + 1, p: Math.round((P2[j] || 0) * z / 100) * 100, vende: Math.round(VD[j] * z / 10) * 10, fam: j, ...P2[j] ? {} : { raro: 1 }, ...o };
    };
    u("esp", { s: "arma", v: [0], atk: AT[j] }, 1);
    u("bal", { s: "arma", v: [1], atk: BA[j], poder: PO[j] - 0.04 }, 1);
    u("cet", { s: "arma", v: [2], vara: VA[j], poder: PO[j] }, 1);
    u("bac", { s: "arma", v: [3], vara: VA[j].map((x) => Math.round(x * 0.94)), poder: PO[j] }, 1);
    u("far", { s: "arma", v: [4], vara: VA[j].map((x) => Math.round(x * 0.92)), poder: PO[j] }, 1);
    u("pun", { s: "arma", v: [5], atk: Math.round(AT[j] * 0.98) }, 1);
    const t3 = Math.floor(j / 3), t2 = Math.floor(j / 2), r5 = (b, ...e) => Object.fromEntries(e.map((x) => [x, b]));
    u("esc", { s: "escudo", v: [0], arm: ES[j], def: 0.66 + Math.min(j, 5) * 0.03 + Math.max(0, j - 5) * 0.02, he: 1 + t2 }, 0.5);
    u("yel", { s: "casco", v: F, arm: CK[j], ha: 1 + t3, tip: "pesado" }, 0.4);
    u("cap", { s: "casco", v: M, arm: CK[j] - 2, poder: 1.04 + j * 0.015, hm: 1 + t3 }, 0.4);
    u("cor", { s: "torso", v: F, arm: TK[j], res: r5(2 + t2, "acero") }, 0.7);
    u("tun", { s: "torso", v: M, arm: TM[j], poder: PT[j], res: r5(3 + t2, "fuego", "rayo") }, 0.7);
    u("bot", { s: "botas", v: T, arm: BO[j], vel: 1.12 + Math.min(j, 6) * 0.02 }, 0.45);
    u("cas", { s: "casco", v: [1], arm: CK[j] - 1, ha: 2 + t3, poder: 1.02 + j * 8e-3, cr: 1 + t3 }, 0.42);
    u("bri", { s: "torso", v: [1], arm: TK[j] - 2, poder: 1 + (PT[j] - 1) * 0.45, vel: 1.03, res: r5(3 + t2, "santo", "muerte") }, 0.72);
    u("dia", { s: "casco", v: [3, 4], arm: CK[j] - 2, poder: 1.045 + j * 0.015, hm: 1 + t3, rm: 0.15 + j * 0.02 }, 0.42);
    u("pie", { s: "torso", v: [3, 4], arm: TM[j] + 1, poder: PT[j], rv: 0.2 + j * 0.03, res: r5(3 + t2, "tierra", "hielo") }, 0.72);
    const g = (k) => EQ[k + "_" + f.q];
    if (j > 1) {
      g("esp").cr = 1 + j;
      g("pun").cr = 2 + j;
      g("bal").cr = 2 + j;
      g("cet").cr = 1 + j;
    }
    g("bac").rm = g("far").rm = 0.1 + j * 0.02;
    if (j > 3) {
      g("esp").lv = +(1 + (j - 4) * 0.35).toFixed(1);
      g("pun").lv = +(0.8 + (j - 4) * 0.3).toFixed(1);
      g("bal").lv = +(0.6 + (j - 4) * 0.25).toFixed(1);
      g("cet").lm = +(1 + (j - 4) * 0.3).toFixed(1);
      g("bac").lm = +(0.5 + (j - 4) * 0.15).toFixed(1);
      g("far").lv = +(0.8 + (j - 4) * 0.28).toFixed(1);
    }
  });
  const ip = (A, n) => {
    let k = 0;
    while (k < FAMI.length - 2 && FAMI[k + 1].nv < n) k++;
    const a = FAMI[k], b = FAMI[k + 1], t = Math.max(-0.6, Math.min(1.3, (n - a.nv) / (b.nv - a.nv))), q = (x, y) => x + (y - x) * t;
    return Array.isArray(A[0]) ? [0, 1].map((z) => Math.round(q(A[k][z], A[k + 1][z]) * 1.08)) : q(A[k], A[k + 1]);
  };
  const U = (k, de2, n, s, v, nv, x = {}) => {
    const w = (A, z = 1) => Math.round(ip(A, nv) * z), e = { s, v, nv, t: nv < 25 ? 4 : Math.min(18, 6 + FAMI.filter((f) => f.nv <= nv).length), p: 0, raro: 1, uni: de2, nom: n, vende: Math.round(ip(VD, Math.max(25, nv)) * (nv < 25 ? 0.4 : 1.6) / 10) * 10 };
    if (s === "arma") {
      if (v[0] === 0 || v[0] === 5) e.atk = w(AT, 1.07);
      else if (v[0] === 1) {
        e.atk = w(BA, 1.07);
        e.poder = +(ip(PO, nv) - 0.01).toFixed(2);
      } else {
        e.vara = ip(VA, nv);
        if (v[0] === 3) e.vara = e.vara.map((q) => Math.round(q * 0.94));
        e.poder = +(ip(PO, nv) + 0.04).toFixed(2);
      }
    } else if (s === "escudo") {
      e.arm = w(ES) + 1;
      e.def = +Math.min(0.97, 0.7 + nv * 9e-4).toFixed(2);
    } else if (s === "casco") {
      e.arm = w(CK) + (v[0] > 1 ? -1 : 1);
      if (v[0]) e.poder = +(1.04 + nv * 5e-4).toFixed(3);
    } else if (s === "torso") {
      e.arm = w(v[0] > 1 ? TM : TK) + 1;
      if (v[0] > 1) e.poder = +(ip(PT, nv) + 0.03).toFixed(2);
      else if (v[0] === 1) e.poder = +(1 + (ip(PT, nv) - 1) * 0.5).toFixed(2);
    } else if (s === "botas") {
      e.arm = w(BO) + 1;
      e.vel = 1.2;
    }
    Object.assign(e, x);
    EQ["u_" + k] = e;
  };
  U("ojo", "Guardián de la cripta", "Ojo del Guardián", "amuleto", T, 8, { arm: 1, red: 2 });
  U("garrok", "Garrok el Hediondo", "Diente de Garrok", "anillo", T, 10, { dmg: 2, cr: 2 });
  U("marea", "Madre de la Marea", "Pasos de la Marea", "botas", T, 14, { arm: 4, vel: 1.18, res: { hielo: 4 } });
  U("corteza", "Guardián Maldito", "Corteza Maldita", "escudo", [0], 14, { arm: 6, def: 0.66, he: 2, res: { tierra: 5 } });
  U("brasa", "Señor de las Cenizas", "Manto de Ceniza Viva", "torso", M, 18, { arm: 9, poder: 1.18, res: { fuego: 8 } });
  U("arakna", "Arakna, reina de la cuna", "Hilo de Arakna", "botas", T, 28, { vel: 1.22, cr: 2 });
  U("carcel", "El Carcelero Ciego", "Celda del Carcelero", "casco", [0], 36, { ha: 3, he: 2 });
  U("gorrak", "Gorrak, señor del foso", "Rompehuesos de Gorrak", "arma", [0], 40, { cr: 8 });
  U("zarza", "La Zarza Madre", "Abrazo de la Zarza", "torso", [3], 45, { rv: 0.5, res: { tierra: 9 } });
  U("coral", "Capitán Barbacoral", "Arpón de Barbacoral", "arma", [1], 47, { cr: 8 });
  U("durgan", "Durgan Barba de Hierro", "Puerta de Durgan", "escudo", [0], 50, { he: 4, res: { acero: 4 } });
  U("oswin", "Oswin, séptimo rey", "Sello de Oswin", "anillo", T, 50, { dmg: 3, rv: 0.4, rm: 0.4 });
  U("khepra", "Khepra, guardiana de la garganta", "Máscara de Khepra", "casco", [1], 55, { ha: 4, cr: 4 });
  U("ixmal", "Ixmal, dios de la maleza", "Lengua de Ixmal", "arma", [3], 57, { lm: 1.5, rm: 0.3 });
  U("tejedora", "Reina Tejedora", "Velo de la Tejedora", "torso", [2], 60, { hm: 2, res: { tierra: 6, muerte: 6 } });
  U("nerea", "Nerea, madre del lago", "Diadema de Nerea", "casco", [3], 66, { hm: 3, rm: 0.5 });
  U("gorvash", "Gorvash, el Rompemontes", "Montaña de Gorvash", "torso", [0], 75, { he: 3, res: { acero: 7 } });
  U("escarcha", "Corazón de Escarcha", "Lágrima de Escarcha", "amuleto", T, 100, { red: 5, res: { hielo: 12 } });
  U("vesna", "Vesna, la Dama del Pantano", "Raíz de Vesna", "arma", [3], 110, { lm: 2, hm: 2 });
  U("azkarath", "Azkarath", "Ira de Azkarath", "arma", [2], 115, { cr: 9, hm: 2 });
  U("vulkar", "Vulkar, maestro de la forja", "Yunque de Vulkar", "arma", [0], 115, { cr: 6, lv: 1.6 });
  U("huesos", "Capitán de los Huesos", "Costillar del Capitán", "torso", [1], 115, { ha: 3, res: { muerte: 10 } });
  U("drevan", "Capitán Ahogado Drevan", "Última Marea", "arma", [1], 140, { cr: 9, lv: 1.4 });
  U("faraon", "Faraón Sin Nombre", "Nemes del Faraón", "casco", [2], 155, { hm: 4, cr: 4 });
  U("azhar", "Azhar, el Sol Negro", "Sol Negro", "anillo", T, 165, { dmg: 7, cr: 4 });
  U("ysolde", "Ysolde, reina helada", "Pasos de Ysolde", "botas", T, 165, { vel: 1.28, res: { hielo: 8 } });
  U("archivo", "El Archivista Ahogado", "La Última Página", "arma", [2], 200, { lm: 2.4, cr: 7 });
  U("kaelthor", "Kaelthor, el Ala Rota", "Escamas de Kaelthor", "torso", [0], 240, { he: 5, res: { fuego: 10, acero: 7 } });
  U("ascuaron", "Ascuarón", "Aliento de Ascuarón", "arma", [0], 295, { cr: 12, lv: 3 });
  U("hrimgar", "Hrimgar, el Invierno", "Invierno de Hrimgar", "arma", [1], 330, { cr: 13, lv: 2.6 });
  U("cristal", "Corazón de Cristal", "Rama de Cristal", "arma", [3], 435, { lm: 3.5, hm: 4, rm: 0.5 });
  U("malachar", "Arzobispo Malachar", "Sentencia de Malachar", "arma", [2], 520, { cr: 13, lm: 3.5, hm: 4 });
  U("candil", "Garrok el Hediondo", "Candil de Garrok", "arma", [4], 12);
  U("fanal", "Vesna, la Dama del Pantano", "Fanal de la Ciénaga", "arma", [4], 110, { lv: 1.2, hm: 2 });
  U("conde", "Conde Malvar", "Velas del Conde", "arma", [4], 160, { lv: 1.8, cr: 7 });
  U("condena", "Arzobispo Malachar", "Lámpara de los Condenados", "arma", [4], 500, { lv: 3.4, cr: 12, hm: 4 });
  U("nudillo", "Garrok el Hediondo", "Nudillos de Garrok", "arma", [5], 12);
  U("cepo", "El Carcelero Ciego", "Grilletes del Carcelero", "arma", [5], 40, { cr: 8 });
  U("zarpas", "Conde Malvar", "Zarpas del Conde", "arma", [5], 160, { lv: 1.9, cr: 8 });
  U("ocaso", "Azhar, el Sol Negro", "Manos del Ocaso", "arma", [5], 240, { cr: 11, lv: 2.4 });
  U("penitencia", "Arzobispo Malachar", "Manos de la Penitencia", "arma", [5], 500, { lv: 3.4, cr: 13 });
  {
    const jT = (n) => FAMI.filter((f) => f.nv <= n).length, KI = { e1: ["arma", [0]], e2: ["arma", [0]], b1: ["arma", [1]], b2: ["arma", [1]], c1: ["arma", [2]], c2: ["arma", [2]], k1: ["arma", [3]], k2: ["arma", [3]], f1: ["arma", [4]], f2: ["arma", [4]], g1: ["arma", [5]], g2: ["arma", [5]], p1: ["torso", F], p2: ["torso", F], l1: ["torso", M], l2: ["torso", M], yp: ["casco", F], yl: ["casco", M], bt: ["botas", T], es: ["escudo", [0]] }, PZ = { arma: 1, torso: 0.7, casco: 0.4, botas: 0.45, escudo: 0.5 };
    TALLER.forEach((f, j) => {
      const K = f.nv < 60 ? 0.98 : 0.965, w = (A) => Math.round(ip(A, f.nv) * K), pd = (A, x = 0) => +(1 + (ip(A, f.nv) - 1) * K - x).toFixed(2), r = (n) => +n.toFixed(1);
      for (const q in KI) {
        const [s, v] = KI[q], u2 = q[1] === "2", e = { s, v, nv: f.nv, t: f.nv < 25 ? 3 : Math.min(18, 5 + jT(f.nv)), p: Math.round(f.p * PZ[s] / 100) * 100, tal: j, ver: s === "arma" || s === "torso" ? u2 ? 2 : 1 : 0 };
        e.vende = Math.round(e.p * 0.15 / 10) * 10;
        if (s === "arma") {
          const i = v[0], m = u2 ? 0.975 : 1;
          if (i === 0 || i === 5) e.atk = Math.round(w(AT) * m * (i ? 0.98 : 1));
          else if (i === 1) {
            e.atk = Math.round(w(BA) * m);
            e.poder = pd(PO, 0.04);
          } else {
            e.vara = ip(VA, f.nv).map((x) => Math.round(x / 1.08 * K * m * (i === 3 ? 0.94 : i === 4 ? 0.92 : 1)));
            e.poder = pd(PO);
          }
          if (u2) e[i === 2 || i === 3 ? "lm" : "lv"] = r((i === 3 ? 0.25 : 0.5) + j * (i === 3 ? 0.11 : 0.2));
          else {
            e.cr = 2 + Math.round(j * 0.75);
            if (i === 2 || i === 3) e.lm = r(((i === 3 ? 0.25 : 0.5) + j * (i === 3 ? 0.11 : 0.2)) * 0.6);
          }
        } else if (s === "torso") {
          e.arm = w(v[0] > 1 ? TM : TK);
          if (v[0] > 1) e.poder = pd(PT);
          const g = 6 + Math.round(j * 0.9);
          e.res = u2 ? { hielo: g, tierra: g } : { fuego: g, muerte: g };
        } else if (s === "casco") {
          e.arm = w(CK) - (v[0] > 1 ? 2 : 0);
          if (v[0] > 1) {
            e.poder = +(1.035 + j * 0.013).toFixed(3);
            e.hm = 1 + (j / 4 | 0);
          } else e.ha = 1 + (j / 4 | 0);
        } else if (s === "botas") {
          e.arm = w(BO);
          e.vel = +(1.11 + Math.min(j, 8) * 0.015).toFixed(3);
        } else {
          e.arm = w(ES);
          e.def = +Math.min(0.95, 0.6 + f.nv * 9e-4).toFixed(2);
          e.he = 1 + (j / 3 | 0);
        }
        EQ[q + "_" + f.q] = e;
      }
    });
  }
  const GA = "el jefe del gran asalto";
  U("ariete", GA, "Diente de Ariete", "amuleto", T, 15, { arm: 2, red: 2, cr: 1 });
  U("clavo", GA, "Clavo de la Muralla", "anillo", T, 15, { dmg: 3, rv: 0.3 });
  U("catapulta", GA, "Corazón de Catapulta", "amuleto", T, 60, { red: 4, poder: 1.05, cr: 2 });
  U("puertas", GA, "Aro del Rompepuertas", "anillo", T, 60, { dmg: 5, cr: 3 });
  U("cuerno", GA, "Cuerno de la Última Carga", "amuleto", T, 150, { red: 6, poder: 1.06, cr: 3 });
  U("sitio", GA, "Sello del Sitiador", "anillo", T, 150, { dmg: 7, cr: 3, rv: 0.5 });
  U("bandera", GA, "Jirón del Estandarte", "amuleto", T, 300, { red: 8, poder: 1.08, cr: 4 });
  U("eslabon", GA, "Eslabón del Primer Muro", "anillo", T, 300, { dmg: 9, cr: 5, rm: 0.6 });
}
for (const k of ["filoS", "huesosB", "cetroS", "baculoS", "farolS", "punoS", "punoC", "eszarza", "cornam", "corazaM", "tunicaM", "filoC", "infiernoB", "cetroC", "baculoC", "farolC", "yelmoG", "mantoB", "coronaC", "botasM"]) EQ[k].raro = 1;
{
  const A = (k, o) => {
    EQ[k] = { s: k[1] === "m" ? "amuleto" : "anillo", v: T, t: 0, p: 0, ...o };
  };
  A("am_colmillo", { nv: 5, arm: 1, red: 1, p: 700 });
  A("am_alma", { nv: 10, alma: 1, p: 6e3 });
  A("am_plata", { nv: 25, arm: 2, red: 2, p: 6500 });
  A("am_cazador", { nv: 40, red: 3, poder: 1.03, vende: 3e3, marca: 45 });
  A("am_fuego", { nv: 70, red: 4, poder: 1.04, vende: 22e3, raro: 1 });
  A("am_eclipse", { nv: 130, red: 6, poder: 1.05, vende: 9e4, raro: 1 });
  A("am_estrella", { nv: 260, red: 8, poder: 1.07, vende: 32e4, raro: 1 });
  A("an_vida", { nv: 8, rv: 1, p: 900 });
  A("an_mana", { nv: 8, rm: 0.6, p: 900 });
  A("an_viento", { nv: 20, vel: 1.06, p: 7500 });
  A("an_cazador", { nv: 30, rv: 0.6, rm: 0.4, dmg: 2, vende: 2e3, marca: 30 });
  A("an_brasa", { nv: 60, dmg: 4, vende: 18e3, raro: 1 });
  A("an_luna", { nv: 120, dmg: 6, rm: 0.5, vende: 8e4, raro: 1 });
  A("an_titan", { nv: 250, dmg: 8, rv: 0.5, rm: 0.5, vende: 3e5, raro: 1 });
}
var INICIO = ["espada", "ballesta", "brasa", "rama", "farol", "nudos"];
var POCION = { vida: { p: 50, c: "v", a: [110, 160] }, mana: { p: 55, c: "m", a: [75, 125] }, vidaG: { p: 140, nv: 8, c: "v", a: [210, 310] }, manaG: { p: 120, nv: 8, c: "m", a: [150, 230] }, vidaU: { p: 225, nv: 80, c: "v", a: [425, 575] }, manaU: { p: 240, nv: 45, c: "m", a: [290, 410] }, vidaS: { p: 480, nv: 160, c: "v", a: [850, 1150] }, manaS: { p: 420, nv: 130, c: "m", a: [480, 640] }, vidaR: { p: 950, nv: 280, c: "v", a: [1700, 2300] }, manaR: { p: 860, nv: 260, c: "m", a: [950, 1250] } };
var PAGA = { carne: 3, boga: 4, trucha: 7, anguila: 12, pezluna: 260, pelot: 34, cuerno: 52, escamal: 46, aguijon: 58, venda: 70, colmilloo: 62, nucleog: 120, flechae: 38, escamad: 190, cuernod: 260, cola: 6, hueso: 5, oxidada: 28, sello: 350, ascuaV: 17, placaN: 42, corona: 650, piel: 15, colmillo: 8, seda: 13, corazonB: 480, perla: 55, ron: 22, escama: 620, calabaza: 2, flecha: 1, vida: 12, mana: 14, vidaG: 28, manaG: 23, vidaU: 55, manaU: 52, vidaS: 120, manaS: 105, vidaR: 235, manaR: 215 };
var RUNA = PRECIO;
var BLANCA = 10;
for (const k in RUNA) PAGA[k] = Math.max(3, Math.round(RUNA[k] * 0.22));
PAGA.runaB = 3;
var ESPECIAL = { Bram: { piel: 22, colmillo: 13 }, Nerea: { seda: 20 }, Bruno: { corazonB: 690, hueso: 8 }, "Tobías": { cola: 10 }, Rufo: { corona: 920, ascuaV: 25, perla: 80, escama: 880 }, Borgan: { oxidada: 44, placaN: 62 }, Baltasar: { ron: 34 } };
var HUM = 20;
var BOLSAS = [["Mochila de cuero", 0, "#8a5a2c"], ["Mochila verde", 500, "#4f7a3a"], ["Mochila azul", 4e3, "#3a5f9a"], ["Mochila roja", 25e3, "#9a3a30"], ["Mochila morada", 12e4, "#6f4a9a"], ["Mochila dorada", 5e5, "#c08a2c"]];
var venta = (k) => PAGA[k] || (EQ[k] ? EQ[k].vende || Math.max(5, Math.round(EQ[k].p * 0.3)) : 0);
var TOPE = 10;
var forja = (k, m) => {
  const e = EQ[k], b = Math.max(e.tal !== void 0 ? e.p * 0.18 : e.p || (e.vende || 0) * 0.6 || 900, 120);
  return { oro: Math.round(b * [0.25, 0.4, 0.65, 1, 1.5, 2, 2.8, 3.8, 5, 6.5][m] / 5) * 5, hueso: [2, 4, 6, 9, 12, 15, 20, 25, 30, 40][m], sello: [0, 0, 0, 0, 1, 1, 1, 2, 2, 3][m], ok: [1, 1, 1, 1, 1, 0.75, 0.6, 0.5, 0.4, 0.3][m] };
};
var PFAM = ["esp", "bal", "cet", "bac", "far", "pun", "esc", "yel", "cas", "cap", "dia", "cor", "bri", "tun", "pie", "bot"];
var bendicion = (n) => 50 + n * 25;
var credito = (x, k) => {
  const e = x && EQ[x[0]], n = EQ[k];
  if (!e || !n || e.s !== n.s || !e.p || !n.p || e.p >= n.p) return 0;
  let c = e.p * (e.tal === void 0 ? 0.7 : 0.35);
  for (let m = 0; m < x[1]; m++) c += forja(x[0], m).oro * 0.5;
  return Math.floor(Math.min(c, n.p * 0.8));
};
{
  const S = new Set(Object.values(EQ).map((e) => e.v).filter((v) => v.includes(5) && !v.includes(6)));
  for (const v of S) v.push(6);
  INICIO.push(INICIO[5]);
}

// ../g16/aventura-datos.js
var SENDA = "La Senda de las Cinco Puertas";
var MINJ = 3;
var MAXJ = 5;
var VIDAS = 10;
var DURAV = 45 * 6e4;
var LISTO = 45e3;
var DIF = [{ n: "Senda abierta", min: 70, nv: 80, q: "c" }, { n: "Senda profunda", min: 180, nv: 200, q: "m" }, { n: "Senda sin retorno", min: 320, nv: 350, q: "s" }];
var QUIEN = [[["lagartom", "elfo", "ara2"], ["matri", "lagaf", "raizc"], ["cazae", "devor", "ent"]], [["caid2", "acol2", "gargola"], ["liche", "verdu", "vampn"], ["lichea", "huesog", "sombr"]], [["demoniete", "golem", "quem2"], ["averno", "demonio", "magma"], ["infer", "diabl", "magma"]], [["golemh", "yeti", "dragonh"], ["venti", "coloh", "yetip"], ["jineh", "sierp", "coloh"]], [["cultista", "demoniete", "gargola"], ["viden", "acech", "gargolap"], ["segad", "dragv", "acech"]]];
var claveJ = (z, d) => "av_" + z + "_" + d;
var ULT = ZONAS.length - 1;
var FASES = [0.66, 0.33];
var GUAR = [4, 6];
var semAv = (t) => Math.floor((t - 5 * 36e5 - 4 * 864e5) / 6048e5);
function premioSenda(v, d, su, R2 = Math.random) {
  const D3 = DIF[d], n = D3.nv, L2 = [["oro", Math.round(n * (420 + R2() * 260))], [n < 100 ? "vidaU" : n < 250 ? "vidaS" : "vidaR", 8], [n < 100 ? "manaU" : n < 250 ? "manaS" : "manaR", 8], ["sello", 2]];
  const P2 = Object.keys(EQ).filter((k) => k.endsWith("_" + D3.q) && (!EQ[k].v || EQ[k].v.includes(v)));
  const saca = () => P2.length && L2.push([P2.splice(Math.floor(R2() * P2.length), 1)[0], 1]);
  saca();
  if (R2() < 0.3 * su) saca();
  return L2;
}

// ../g16/equipo-datos.js
var RAP = /* @__PURE__ */ new Set(["jefe_13", "jefe_72", "jefe_78", "jefe_107"]);
var GRU = { ...true ? { bastion: { tu: "recibes 20 % menos daño", v: 0, niv: 18, s: 10, cd: 18, r: 9, b: "muralla" }, flechasg: { tu: "pegas 15 % más", v: 1, niv: 18, s: 10, cd: 16, r: 9, b: "filo" }, espejos: { tu: "recibes 20 % menos daño", v: 2, niv: 18, s: 9, cd: 18, r: 9, b: "muralla" }, cortezav: { tu: "recibes 20 % menos daño", v: 3, niv: 18, s: 10, cd: 18, r: 9, b: "muralla" }, pactoh: { tu: "recuperas maná cada segundo", v: 4, niv: 28, s: 9, cd: 18, r: 9, b: "marea" }, puertas: { tu: "pegas 15 % más", v: 5, niv: 38, s: 10, cd: 22, r: 9, b: "filo" } } : {}, muralla: { tu: "pegas 15 % más", v: 0, niv: 32, s: 20, cd: 45, r: 9, b: "filo" }, marcha: { tu: "recibes 20 % menos daño", v: 1, niv: 32, s: 20, cd: 45, r: 9, b: "muralla" }, filo: { tu: "pegas 15 % más", v: 2, niv: 32, s: 20, cd: 45, r: 9, b: "filo" }, brotes: { tu: "recuperas vida cada segundo", v: 3, niv: 32, s: 10, cd: 22, r: 5, b: "brota" }, compas: { tu: "recibes 20 % menos daño", v: 5, niv: 32, s: 20, cd: 45, r: 9, b: "muralla" }, marea: { tu: "recuperas maná cada segundo", v: 4, niv: 35, s: 15, cd: 45, r: 9, b: "marea" } };
var curaMax = (l) => 300 + l * 42;
var PESO = { aguanta: 0.35, cura: 0.35 };
var AGS = 20;
var suerte = (p, n) => Math.max(0.75, Math.min(1.6, 0.5 + 0.5 * p * n));
var DIASP = 7;
var TOPEP = 20;
var EQUI = (mag2) => {
  const G2 = (id, n, mana, x, fx, ti) => ({ id, n, mana, niv: GRU[id].niv, cd: GRU[id].cd, rad: GRU[id].r, t: "bufo", b: GRU[id].b, s: GRU[id].s, gru: 1, x, fx, ti, gr: 1 });
  return [
    [],
    [],
    [],
    [],
    [G2("marea", "Marea de almas", 60, "tú y tu grupo recuperan maná cada segundo", "flujo", [0.35, 0.95, 0.85])]
  ];
};

// ../g16/asaltos-datos.js
var P = (k, c, x, y, nv, n, o) => ({ k, c, x, y, nv, n, o });
var ASALTOS = [
  P("pueblo", "el Pueblo de las Cenizas", 1600, 915, 8, "La manada de ceniza", [[["lobo", 7]], [["bandido", 4], ["ballestero", 2]], [["lobo", 4], ["quemado", 4]], [["acolito", 4], ["quemado", 3]]]),
  P("valdoria", "Valdoria", 1671, 899, 20, "Los muertos del camposanto", [[["esqueleto", 8]], [["quemado", 5], ["acolito", 3]], [["esq2", 5]], [["caido", 4], ["esq2", 2]]]),
  P("lirien", "Lirien", 1639, 1173, 34, "La horda de los montes", [[["trol", 7]], [["elfo", 6]], [["trol", 4], ["minotauro", 4]], [["minotauro", 4], ["orco", 1]]]),
  P("khazgar", "Khazgar", 1876, 1001, 46, "Los renegados de la montaña", [[["enanomalo", 8]], [["orco", 6]], [["enanomalo", 4], ["minotauro", 4]], [["orcoch", 4]]]),
  P("vadoscuro", "Vadoscuro", 2089, 913, 56, "Lo que subió del pantano", [[["lagarto", 8]], [["ara2", 5]], [["lagarto", 4], ["lagartom", 4]], [["lagartom", 5], ["caid2", 2]]]),
  P("darzahir", "Dar-Zahir", 1223, 971, 68, "La marea de arena", [[["bandidoa", 8]], [["escorpion", 7]], [["escarabajo", 6]], [["momia", 5], ["escarabajo", 3]]]),
  P("corsaria", "Bahía Corsaria", 1200, 323, 82, "La tripulación hundida", [[["pirata", 8]], [["ara2", 5], ["pirata", 3]], [["momia", 5]], [["caid2", 5]]]),
  P("skarnheim", "Skarnheim", 1801, 383, 105, "El invierno que camina", [[["lobob", 8]], [["barbaro", 8]], [["yeti", 5]], [["golemh", 4], ["yeti", 3]]]),
  P("edrath", "Edrath", 2784, 1413, 135, "Fuego sobre la ciudadela", [[["dragoncito", 9]], [["demoniete", 9]], [["dragon", 5]], [["dragon", 4], ["demonio", 2]]]),
  P("skarnheim", "Skarnheim", 1801, 383, 190, "Los que no aceptaron morir", [[["yetip", 7]], [["malde", 7]], [["liche", 6]], [["verdu", 5], ["venti", 3]]]),
  P("edrath", "Edrath", 2784, 1413, 260, "Los hornos se vaciaron", [[["magma", 8]], [["averno", 6]], [["demonio", 6]], [["infer", 5]]]),
  P("corsaria", "Bahía Corsaria", 1200, 323, 370, "La cosecha del rey", [[["dragv", 7]], [["segad", 6]], [["nada", 6]], [["segad", 5], ["nada", 4]]])
];
var topeAs = (a, n) => Math.min(n, Math.round(a.nv * 1.5 + 10));
var DURAA = 25 * 6e4;
var DURAG = 45 * 6e4;
var GJ = [["Rasgo, el Primer Aullido", "lobo", [0.62, 0.5, 0.55]], ["Osric, el Abanderado Muerto", "caido", [0.85, 0.95, 0.75]], ["Brumgar, el Ariete", "minoB", [0.95, 0.6, 0.45]], ["Dorgrim, el Destronado", "orcoB", [1.15, 0.8, 0.55]], ["Sszarak, Lengua de Fango", "lagaB", [0.7, 0.85, 0.45]], ["Nebkar, el Que Vino Andando", "momiB", [1.35, 1.05, 0.6]], ["Varga, el Contramaestre", "bandido", [0.55, 0.8, 1.05]], ["Uldra, Madre de Yetis", "trolB", [1.5, 1.65, 2]], ["Pyrrax, el Asador", "dragB", [1.8, 0.6, 0.3]], ["Veldrin, el Juez Helado", "lichB", [0.65, 1, 1.6]], ["Moloq, el Fogonero", "demoB", [1.7, 0.5, 0.3]], ["La Abadesa de la Nada", "angeB", [0.6, 0.45, 0.85]]].map(([n, b, ti], i) => ({ k: "gj_" + i, n, b, ti, nv: Math.round(ASALTOS[i].nv * 1.2 + 4) }));
var grande = (i) => {
  const a = ASALTOS[i], o = a.o;
  return { ...a, gran: 1, jefe: GJ[i].n, o: [o[0], o[1], [...o[1], ...o[0].map(([k, n]) => [k, Math.ceil(n / 2)])], o[2], o[3], [...o[3], ...o[2].map(([k, n]) => [k, Math.ceil(n / 2)])], [[GJ[i].k, 1], ...o[3].map(([k, n]) => [k, Math.ceil(n / 2)])]] };
};

// reloj.js
var F2 = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
var des = (t) => {
  const p = {};
  for (const q of F2.formatToParts(t)) p[q.type] = +q.value;
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(t / 1e3) * 1e3;
};
var local = (t) => new Date(t + des(t));
var aNY = (y, m, d, h = 0, mi = 0) => {
  const u = Date.UTC(y, m, d, h, mi), t = u - des(u + 5 * 36e5);
  return u - des(t);
};
var HORA = 20;
var SEMANA = 7 * 864e5;
var primerSab = (L2) => L2.getUTCDay() === 6 && L2.getUTCDate() <= 7;
var busca = (t, ok) => {
  const L2 = local(t);
  for (let i = 0; i < 70; i++) {
    const u = new Date(Date.UTC(L2.getUTCFullYear(), L2.getUTCMonth(), L2.getUTCDate() + i)), c = aNY(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), HORA);
    if (c > t && ok(u)) return c;
  }
};
var proxJefe = (t) => busca(t, (u) => u.getUTCDay() === 5 || u.getUTCDay() === 0);
var proxGran = (t) => busca(t, primerSab);
var choca = (L2, m) => (L2.getUTCDay() === 5 || L2.getUTCDay() === 0) && m > 19 * 60 + 25 && m < 20 * 60 + 35;
var buenaHora = (t) => {
  const L2 = local(t), m = L2.getUTCHours() * 60 + L2.getUTCMinutes();
  return m >= 17 * 60 && m <= 22 * 60 + 34 && !choca(L2, m) && !primerSab(L2);
};
var diaDe = (t) => {
  const L2 = local(t);
  return L2.getUTCFullYear() * 1e4 + (L2.getUTCMonth() + 1) * 100 + L2.getUTCDate();
};
var sorpresa = (t, az = Math.random) => {
  const L2 = local(t);
  let m;
  do {
    m = 17 * 60 + Math.floor(az() * 331);
  } while (choca(L2, m));
  return aNY(L2.getUTCFullYear(), L2.getUTCMonth(), L2.getUTCDate(), Math.floor(m / 60), m % 60);
};

// tabla.js
var T2 = { "k": ["esqueleto", "pirata", "cangrejo", "pantera", "grume", "orco", "lobor", "orcoch", "ciclope", "demoniete", "yeti", "lobob", "barbaro", "barbj", "minoj", "orcoe", "yetij", "orcor", "lobar", "golemh", "lobez", "quemado", "dragonh", "dragon", "lagartom", "dragoncito", "lagarto", "panteraj", "cantor", "ahogado", "momia", "minotauro", "escorpion", "bandido", "escarabajo", "lobo", "rata", "esfingem", "ballestero", "bandidoa", "escarj", "trol", "caido", "lagaj", "arana", "escor", "dembn", "cultista", "demonio", "gargolap", "enanomalo", "enanoj", "acolito", "golem", "gargola", "cultn", "gargn", "elfo", "elfoj", "mutn", "golen", "mutante", "caidoa", "jefe_0", "jefe_1", "jefe_2", "jefe_3", "hechi", "ara2", "jefe_4", "orcoj", "trolv", "jefe_5", "jefe_6", "grani", "ciclh", "minoc", "adama", "jefe_8", "esq2", "jefe_10", "jefe_11", "acol2", "jefe_13", "vampi", "vampn", "esqe", "inqui", "jefe_15", "jefe_16", "escoe", "avata", "jefe_17", "titac", "jefe_18", "rat2", "jefe_20", "raizc", "aranh", "devor", "jefe_22", "jefe_23", "jefe_24", "jefe_25", "jefe_26", "matri", "ent", "lagaf", "cazae", "fango", "jefe_28", "jefe_30", "jefe_31", "jefe_33", "jefe_35", "jefe_36", "quem2", "caid2", "jefe_39", "malde", "verdu", "liche", "jefe_41", "jefe_44", "jefe_46", "jefe_47", "jefe_49", "jefe_51", "jefe_52", "jefe_53", "jefe_55", "jefe_57", "jefe_58", "pilar", "jefe_61", "jefe_63", "jefe_65", "jefe_67", "jefe_68", "jefe_69", "jefe_72", "jefe_74", "jefe_75", "jefe_78", "magma", "infer", "diabl", "heral", "jefe_80", "jefe_83", "jefe_85", "jefe_86", "jefe_87", "momij", "jefe_90", "farao", "soles", "jefe_92", "jefe_93", "jefe_95", "jefe_97", "jefe_100", "jefe_102", "jefe_103", "jefe_104", "anubs", "momir", "jefe_107", "jefe_109", "jefe_112", "jefe_114", "jefe_117", "jefe_119", "jefe_120", "jefe_121", "jefe_124", "jefe_126", "jefe_127", "jefe_129", "jefe_131", "jefe_132", "jefe_134", "jefe_136", "jefe_137", "jefe_140", "jefe_142", "jefe_145", "jefe_147", "averno", "jefe_150", "jefe_152", "jefe_155", "jefe_157", "jefe_158", "jefe_159", "yetip", "venti", "jefe_162", "jefe_164", "jefe_165", "jefe_168", "jefe_170", "jefe_171", "coloh", "jefe_174", "huesog", "jefe_176", "jefe_177", "jefe_179", "jefe_181", "jefe_182", "jefe_183", "jefe_186", "jefe_188", "jefe_189", "jefe_192", "jefe_194", "jefe_195", "jefe_198", "jefe_200", "jefe_201", "jefe_202", "jefe_205", "jefe_207", "jefe_208", "jefe_211", "jefe_213", "jefe_214", "jefe_217", "jefe_219", "jefe_222", "jefe_224", "jefe_225", "jefe_228", "jefe_230", "jefe_233", "jefe_235", "jefe_236", "jefe_237", "jefe_240", "jefe_242", "jefe_243", "behem", "lichea", "reym", "primo", "jefe_246", "jefe_248", "jefe_251", "jefe_253", "jefe_254", "jefe_257", "jefe_259", "dragv", "segad", "acech", "nada", "jefe_262", "jefe_264", "jefe_265", "jefe_266", "jefe_269", "sombr", "condeh", "jefe_271", "jefe_273", "jefe_275", "jefe_276", "jefe_277", "jefe_280", "jefe_282", "jefe_283", "jefe_284", "jefe_287", "jefe_289", "jefe_290", "jefe_291", "jefe_294", "jefe_296", "jefe_303", "jefe_304", "jefe_305", "jefe_306", "jefe_307", "espantajo", "guardian", "senor", "maldito", "ratona", "contrab", "arponero", "marea", "ev_valdoria", "ev_khazgar", "ev_lirien", "ev_vadoscuro", "ev_darzahir", "ev_edrath", "ev_corsaria", "ev_skarnheim", "gj_0", "gj_1", "gj_2", "gj_3", "gj_4", "gj_5", "gj_6", "gj_7", "gj_8", "gj_9", "gj_10", "gj_11", "av_0_0", "av_0_1", "av_0_2", "av_1_0", "av_1_1", "av_1_2", "av_2_0", "av_2_1", "av_2_2", "av_3_0", "av_3_1", "av_3_2", "av_4_0", "av_4_1", "av_4_2"], "t": [[120, 75, 60, 0, "", [["oro", 0.9, 12, 34], ["hueso", 0.45, 1, 2], ["vida", 0.17, 1, 1], ["mana", 0.17, 1, 1], ["oxidada", 0.06, 1, 1], ["r_dardo", 0.06, 1, 3], ["casco", 0.02, 1, 1]], "Esqueleto"], [948, 282, 75, 0, "", [["oro", 0.92, 27, 78], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["ron", 0.34, 1, 1]], "Pirata"], [277, 173, 75, 0, "", [["oro", 0.92, 16, 46], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["seda", 0.4, 1, 2], ["carne", 0.45, 1, 2]], "Cangrejo de roca"], [1381, 373, 75, 0, "", [["oro", 0.92, 34, 99], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 2]], "Pantera negra"], [308, 179, 75, 0, "", [["oro", 0.92, 18, 51], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4]], "Grumete"], [1601, 399, 75, 0, "", [["oro", 0.92, 35, 102], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["colmilloo", 0.32, 1, 1]], "Orco guerrero"], [2379, 517, 75, 0, "", [["oro", 0.92, 43, 124], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 2]], "Lobo de guerra"], [1709, 486, 75, 0, "", [["oro", 0.92, 45, 131], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["colmilloo", 0.32, 1, 1]], "Chamán orco"], [3763, 645, 75, 0, "", [["oro", 0.92, 47, 134], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Cíclope"], [1604, 499, 75, 0, "", [["oro", 0.92, 48, 138], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Diablillo"], [2883, 562, 75, 0, "", [["oro", 0.92, 44, 127], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Yeti"], [1455, 387, 75, 0, "", [["oro", 0.92, 35, 102], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 2]], "Lobo blanco"], [1679, 431, 75, 0, "", [["oro", 0.92, 39, 112], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Bárbaro del hielo"], [436, 199, 75, 0, "", [["oro", 0.92, 20, 59], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2]], "Bárbaro joven"], [535, 212, 75, 0, "", [["oro", 0.92, 21, 61], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["cuerno", 0.32, 1, 1]], "Minotauro joven"], [807, 250, 75, 0, "", [["oro", 0.92, 24, 70], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["colmilloo", 0.32, 1, 1]], "Orco explorador"], [888, 258, 75, 0, "", [["oro", 0.92, 24, 70], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Yeti joven"], [340, 184, 75, 0, "", [["oro", 0.92, 19, 55], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["colmilloo", 0.32, 1, 1]], "Orco recluta"], [308, 179, 75, 0, "", [["oro", 0.92, 18, 51], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.45, 1, 2]], "Chacal"], [4421, 756, 75, 0, "", [["oro", 0.92, 55, 159], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gólem de hielo"], [246, 167, 75, 0, "", [["oro", 0.92, 14, 41], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.45, 1, 2]], "Lobezno blanco"], [230, 165, 70, 0, "", [["oro", 0.9, 22, 58], ["hueso", 0.55, 1, 3], ["ascuaV", 0.22, 1, 1], ["vida", 0.12, 1, 1], ["manaG", 0.07, 1, 1], ["r_dardo", 0.07, 2, 4], ["r_campo", 0.05, 1, 2]], "Esqueleto de brasa"], [4540, 821, 140, 0, "", [["oro", 0.92, 63, 181], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 3]], "Dragón de escarcha"], [5352, 912, 140, 0, "", [["oro", 0.92, 68, 194], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 3]], "Dragón"], [2725, 589, 75, 0, "", [["oro", 0.92, 49, 142], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamal", 0.32, 1, 1]], "Templario lagarto"], [1579, 432, 75, 0, "", [["oro", 0.92, 40, 115], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 2]], "Cría de dragón"], [1090, 313, 75, 0, "", [["oro", 0.92, 30, 85], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamal", 0.32, 1, 1]], "Hombre lagarto"], [469, 204, 75, 0, "", [["oro", 0.92, 21, 60], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 2]], "Pantera joven"], [260, 280, 90, 0, "", [["oro", 0.9, 36, 90], ["perla", 0.2, 1, 1], ["manaG", 0.18, 1, 1], ["r_hielo", 0.12, 1, 2], ["runaB", 0.25, 1, 3], ["tunica", 0.02, 1, 1]], "Cantor de la marea"], [400, 310, 90, 0, "", [["oro", 0.9, 40, 105], ["perla", 0.24, 1, 1], ["ron", 0.12, 1, 1], ["vidaG", 0.1, 1, 1], ["manaG", 0.1, 1, 1], ["r_hielo", 0.06, 1, 2], ["estorre", 8e-3, 1, 1]], "Marinero ahogado"], [2013, 473, 75, 0, "", [["oro", 0.92, 41, 118], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["venda", 0.32, 1, 1]], "Momia"], [1042, 290, 75, 0, "", [["oro", 0.92, 27, 78], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["cuerno", 0.32, 1, 1]], "Minotauro"], [1235, 343, 75, 0, "", [["oro", 0.92, 32, 92], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["aguijon", 0.32, 1, 1]], "Escorpión de arena"], [215, 158, 80, 0, "", [["oro", 0.95, 24, 66], ["vida", 0.22, 1, 1], ["r_dardo", 0.08, 2, 4], ["larga", 0.015, 1, 1], ["cuero", 0.03, 1, 1]], "Bandido"], [1604, 416, 75, 0, "", [["oro", 0.92, 38, 108], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["seda", 0.4, 1, 2], ["carne", 0.35, 1, 2]], "Escarabajo sagrado"], [130, 92, 60, 0, "", [["piel", 0.42, 1, 1], ["colmillo", 0.4, 1, 2], ["oro", 0.35, 4, 16], ["vida", 0.05, 1, 1], ["carne", 0.45, 1, 2]], "Lobo de ceniza"], [60, 28, 45, 0, "", [["oro", 0.85, 4, 14], ["cola", 0.35, 1, 1], ["vida", 0.06, 1, 1], ["mana", 0.08, 1, 1]], "Rata de cripta"], [3695, 715, 75, 0, "", [["oro", 0.92, 57, 163], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 2]], "Guardián de arena"], [165, 150, 80, 0, "", [["oro", 0.95, 20, 58], ["flecha", 0.6, 4, 12], ["mana", 0.18, 1, 1], ["caza", 0.015, 1, 1]], "Bandido ballestero"], [1162, 328, 75, 0, "", [["oro", 0.92, 31, 88], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Ladrón del desierto"], [602, 220, 75, 0, "", [["oro", 0.92, 22, 63], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["seda", 0.4, 1, 2], ["carne", 0.35, 1, 2]], "Escarabajo de cobre"], [803, 241, 75, 0, "", [["oro", 0.92, 23, 65], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["pelot", 0.32, 1, 1]], "Trol de monte"], [430, 370, 95, 0, "", [["oro", 1, 55, 130], ["placaN", 0.32, 1, 1], ["vidaG", 0.25, 1, 1], ["vida", 0.3, 1, 2], ["r_vida", 0.08, 1, 1], ["r_fin", 0.05, 1, 1], ["vigia", 0.012, 1, 1], ["placas", 0.012, 1, 1]], "Caballero caído"], [277, 173, 75, 0, "", [["oro", 0.92, 16, 46], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["escamal", 0.32, 1, 1]], "Cría de lagarto"], [125, 104, 65, 0, "", [["seda", 0.46, 1, 2], ["oro", 0.4, 6, 22], ["mana", 0.1, 1, 1], ["r_para", 0.05, 1, 1]], "Araña tejedora"], [246, 167, 75, 0, "", [["oro", 0.92, 14, 41], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["aguijon", 0.32, 1, 1]], "Escorpión joven"], [428, 199, 75, 0, "", [["oro", 0.92, 21, 61], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["cuernod", 0.32, 1, 1]], "Chispa del horno"], [2922, 672, 75, 0, "", [["oro", 0.92, 58, 167], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Cultista del vacío"], [11494, 1553, 180, 0, "", [["oro", 0.92, 95, 272], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Demonio"], [6255, 1114, 75, 0, "", [["oro", 0.92, 84, 243], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gárgola del vacío"], [1019, 297, 75, 0, "", [["oro", 0.92, 28, 81], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Enano renegado"], [340, 184, 75, 0, "", [["oro", 0.92, 19, 55], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4]], "Enano ratero"], [185, 195, 75, 0, "", [["oro", 0.9, 28, 70], ["ascuaV", 0.34, 1, 2], ["mana", 0.25, 1, 2], ["manaG", 0.14, 1, 1], ["r_fuego", 0.1, 1, 2], ["r_rayo", 0.07, 1, 3], ["runaB", 0.2, 1, 2], ["capucha", 0.025, 1, 1]], "Acólito de ceniza"], [5693, 890, 75, 0, "", [["oro", 0.92, 62, 177], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gólem de guerra"], [2684, 626, 75, 0, "", [["oro", 0.92, 54, 156], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gárgola"], [363, 189, 75, 0, "", [["oro", 0.92, 20, 57], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4]], "Iniciado del vacío"], [807, 250, 75, 0, "", [["oro", 0.92, 24, 70], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gárgola pequeña"], [686, 239, 75, 0, "", [["oro", 0.92, 24, 70], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["flechae", 0.32, 1, 1]], "Elfo salvaje"], [289, 176, 75, 0, "", [["oro", 0.92, 19, 55], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["flechae", 0.32, 1, 1]], "Elfo aprendiz"], [371, 190, 75, 0, "", [["oro", 0.92, 20, 56], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4]], "Vecino cambiado"], [1222, 315, 75, 0, "", [["oro", 0.92, 28, 81], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gólem averiado"], [3602, 728, 75, 0, "", [["oro", 0.92, 59, 170], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Mutante"], [3126, 647, 75, 0, "", [["oro", 0.92, 53, 152], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Guardia del faraón"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo"], [6619, 2637, 900, 1, "", [["oro", 1, 440, 960], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, el Viejo"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, el Terrible"], [8967, 3036, 900, 1, "", [["oro", 1, 550, 1200], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1]], "Ferum, señor del túnel, Dos Coronas"], [3506, 828, 75, 0, "", [["oro", 0.92, 72, 208], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["flechae", 0.32, 1, 1]], "Hechicera de la maleza"], [2183, 470, 75, 0, "", [["oro", 0.92, 39, 112], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["seda", 0.4, 1, 2]], "Araña gigante"], [52651, 12204, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2156, 4704], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Hambriento"], [6486, 1200, 75, 0, "", [["oro", 0.92, 91, 261], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["colmilloo", 0.32, 1, 1]], "Caudillo orco"], [4972, 953, 75, 0, "", [["oro", 0.92, 76, 218], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Trol ancestral"], [77497, 16968, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 2970, 6480], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Mano Rota"], [36024, 8883, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1584, 3456], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1]], "Ferum, señor del túnel, el Ciego"], [12566, 1916, 75, 0, "", [["oro", 0.92, 120, 345], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Centinela de granito"], [6840, 1121, 75, 0, "", [["oro", 0.92, 82, 235], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Cíclope de hierro"], [8031, 1388, 75, 0, "", [["oro", 0.92, 99, 285], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuerno", 0.32, 1, 1]], "Minotauro coloso"], [18499, 2611, 75, 0, "", [["oro", 0.92, 148, 424], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gólem de adamanto"], [200688, 39219, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6534, 14256], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1]], "Ferum, señor del túnel, Sangre Fría"], [877, 266, 75, 0, "", [["oro", 0.92, 26, 74], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["hueso", 0.4, 1, 2]], "Esqueleto antiguo"], [25172, 7413, 900, 1, "", [["oro", 1, 1462, 3096], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_gorrak", 0.012, 1, 1]], "Gorrak, señor del foso"], [23770, 6363, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1144, 2496], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Viejo"], [1455, 387, 75, 0, "", [["oro", 0.92, 35, 102], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Nigromante"], [22174, 6733, 900, 1, "", [["oro", 1, 1326, 2808], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_carcel", 0.012, 1, 1], ["u_cepo", 0.012, 1, 1]], "El Carcelero Ciego"], [5571, 1101, 75, 0, "", [["oro", 0.92, 87, 251], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Vampiro"], [9093, 1616, 75, 0, "", [["oro", 0.92, 113, 324], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Vampiro noble"], [3892, 777, 75, 0, "", [["oro", 0.92, 63, 181], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["hueso", 0.4, 1, 2]], "Esqueleto de guardia"], [15026, 2321, 75, 0, "", [["oro", 0.92, 141, 404], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Inquisidor caído"], [174096, 34605, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5808, 12672], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_conde", 0.012, 1, 1], ["u_zarpas", 0.012, 1, 1]], "Conde Malvar, Mano Rota"], [115572, 24123, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4136, 9024], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1]], "Ferum, señor del túnel, el Ciego"], [10427, 1747, 75, 0, "", [["oro", 0.92, 117, 336], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["aguijon", 0.32, 1, 1]], "Escorpión emperador"], [16789, 2473, 75, 0, "", [["oro", 0.92, 145, 415], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Avatar de arena"], [170918, 34047, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5720, 12480], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Eterno"], [28007, 3564, 75, 0, "", [["oro", 0.92, 179, 513], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Titán de la cantera"], [254828, 48402, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7964, 17376], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1]], "Ferum, señor del túnel, Sangre Fría"], [469, 204, 75, 0, "", [["oro", 0.92, 21, 60], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2]], "Rata gigante"], [16940, 5485, 900, 1, "", [["oro", 1, 1088, 2304], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_arakna", 0.012, 1, 1]], "Arakna, reina de la cuna"], [10903, 1690, 75, 0, "", [["oro", 0.92, 110, 316], ["vidaU", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Coloso de raíces"], [10452, 1917, 75, 0, "", [["oro", 0.92, 130, 374], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["seda", 0.4, 1, 2]], "Tejedora del hondo"], [16542, 2624, 75, 0, "", [["oro", 0.92, 157, 451], ["vidaS", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Devorador de la tierra"], [188521, 37119, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6204, 13536], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Terrible"], [163804, 32796, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5522, 12048], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Dos Coronas"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Hambriento"], [5354, 2355, 900, 1, "", [["oro", 1, 396, 864], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, Mano Rota"], [13627, 4173, 900, 1, "", [["oro", 1, 748, 1632], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Ciego"], [10196, 1713, 75, 0, "", [["oro", 0.92, 115, 331], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["seda", 0.4, 1, 2]], "Matriarca de la seda"], [17614, 2500, 75, 0, "", [["oro", 0.92, 143, 411], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Ent oscuro"], [7471, 1303, 75, 0, "", [["oro", 0.92, 95, 272], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamal", 0.32, 1, 1]], "Lagarto alfa"], [16068, 2800, 75, 0, "", [["oro", 0.92, 171, 493], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["flechae", 0.32, 1, 1]], "Cazador espectral"], [33024, 4229, 75, 0, "", [["oro", 0.92, 206, 592], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamal", 0.32, 1, 1]], "Rey del fango"], [304884, 56688, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 9240, 20160], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Sangre Fría"], [207229, 40344, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6710, 14640], ["vidaS", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1]], "Ferum, señor del túnel"], [71306, 15771, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 2772, 6048], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1]], "Ferum, señor del túnel, el Viejo"], [82372, 17904, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3124, 6816], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1]], "Ferum, señor del túnel, Dos Coronas"], [54603, 12582, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2222, 4848], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1]], "Ferum, señor del túnel, Mano Rota"], [20890, 5772, 900, 1, "", [["oro", 1, 1034, 2256], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Ciego"], [1529, 402, 75, 0, "", [["oro", 0.92, 37, 105], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["hueso", 0.4, 1, 2]], "Esqueleto de brasa mayor"], [2777, 564, 75, 0, "", [["oro", 0.92, 45, 131], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Caballero de la muerte"], [36084, 9736, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1938, 4104], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_oswin", 0.012, 1, 1]], "Oswin, séptimo rey"], [5819, 1045, 75, 0, "", [["oro", 0.92, 81, 232], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Caballero maldito"], [13620, 2128, 75, 0, "", [["oro", 0.92, 132, 380], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuerno", 0.32, 1, 1]], "Verdugo sepulcral"], [6525, 1336, 75, 0, "", [["oro", 0.92, 102, 295], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Liche"], [140479, 28647, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4862, 10608], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Viejo"], [34474, 9404, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1870, 3960], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_durgan", 0.012, 1, 1]], "Durgan Barba de Hierro"], [5969, 2496, 900, 1, "", [["oro", 1, 418, 912], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Ciego"], [25536, 6717, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1210, 2640], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Eterno"], [17546, 5058, 900, 1, "", [["oro", 1, 902, 1968], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Traidor"], [17001, 4938, 900, 1, "", [["oro", 1, 880, 1920], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Viejo"], [4772, 2217, 900, 1, "", [["oro", 1, 374, 816], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Terrible"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, Dos Coronas"], [95133, 20325, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3520, 7680], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Mano Rota"], [65206, 14595, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 2574, 5616], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1]], "Ferum, señor del túnel, el Eterno"], [6619, 2637, 900, 1, "", [["oro", 1, 440, 960], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Sangre Fría"], [33856, 4323, 75, 0, "", [["oro", 0.92, 209, 602], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Guardián del pilar"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1]], "Ferum, señor del túnel, el Viejo"], [44973, 10695, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1892, 4128], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1]], "Ferum, señor del túnel, Dos Coronas"], [8967, 3036, 900, 1, "", [["oro", 1, 550, 1200], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Mano Rota"], [288318, 53964, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 8822, 19248], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1]], "Ferum, señor del túnel, el Eterno"], [22609, 6126, 900, 1, "", [["oro", 1, 1100, 2400], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Ferum, señor del túnel, Sangre Fría"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, el Traidor"], [48632, 12436, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2448, 5184], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["u_nerea", 0.012, 1, 1]], "Nerea, madre del lago"], [12548, 3918, 900, 1, "", [["oro", 1, 704, 1536], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Hambriento"], [108928, 22899, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3938, 8592], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Mano Rota"], [97185, 22264, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4318, 9144], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["u_vulkar", 0.012, 1, 1]], "Vulkar, maestro de la forja"], [17026, 2427, 140, 0, "", [["oro", 0.92, 140, 402], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 3]], "Dragón de magma"], [19788, 2958, 75, 0, "", [["oro", 0.92, 168, 483], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Infernal"], [30129, 3901, 75, 0, "", [["oro", 0.92, 194, 558], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Diablo mayor"], [38950, 4767, 160, 0, "", [["oro", 0.92, 221, 635], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 3]], "Heraldo de la ceniza"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_azkarath", 0.012, 1, 1]], "Azkarath"], [37708, 10067, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 2006, 4248], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_khepra", 0.012, 1, 1]], "Khepra, guardiana de la garganta"], [14176, 4299, 900, 1, "", [["oro", 1, 770, 1680], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Mano Rota"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Ciego"], [36024, 8883, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1584, 3456], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Eterno"], [502, 208, 75, 0, "", [["oro", 0.92, 21, 60], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["venda", 0.32, 1, 1]], "Momia sin nombre"], [16425, 4809, 900, 1, "", [["oro", 1, 858, 1872], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1]], "Anubet, el Pesador"], [22410, 3189, 75, 0, "", [["oro", 0.92, 174, 500], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["venda", 0.32, 1, 1]], "Faraón olvidado"], [31316, 4152, 75, 0, "", [["oro", 0.92, 207, 595], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 3]], "Devorador de soles"], [366316, 66639, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10758, 23472], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Anubet, el Pesador, el Terrible"], [13085, 4047, 900, 1, "", [["oro", 1, 726, 1584], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, Dos Coronas"], [150511, 30441, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 5148, 11232], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Ferum, señor del túnel, Mano Rota"], [111873, 23442, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4026, 8784], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Eterno"], [50069, 11700, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2068, 4512], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1]], "Anubet, el Pesador"], [15289, 4554, 900, 1, "", [["oro", 1, 814, 1776], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1]], "Anubet, el Pesador, el Terrible"], [7073, 2706, 900, 1, "", [["oro", 1, 462, 1008], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, Dos Coronas"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Hambriento"], [3779, 856, 75, 0, "", [["oro", 0.92, 74, 212], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Sacerdote de Anubet"], [7360, 1285, 75, 0, "", [["oro", 0.92, 94, 269], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["venda", 0.32, 1, 1]], "Momia real"], [138178, 30349, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 5780, 12240], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre"], [9459, 3162, 900, 1, "", [["oro", 1, 572, 1248], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Traidor"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1]], "Anubet, el Pesador, el Terrible"], [24356, 6483, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1166, 2544], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Anubet, el Pesador, el Hambriento"], [39350, 10412, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 2074, 4392], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_ixmal", 0.012, 1, 1]], "Ixmal, dios de la maleza"], [29148, 7437, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1342, 2928], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Traidor"], [5354, 2355, 900, 1, "", [["oro", 1, 396, 864], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel"], [104538, 22083, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3806, 8304], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Viejo"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Hambriento"], [349209, 63888, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10340, 22560], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Ferum, señor del túnel, el Ciego"], [141246, 28785, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4884, 10656], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Eterno"], [5969, 2496, 900, 1, "", [["oro", 1, 418, 912], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, el Traidor"], [14730, 4428, 900, 1, "", [["oro", 1, 792, 1728], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1]], "Anubet, el Pesador, el Viejo"], [55910, 12834, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2266, 4944], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Terrible"], [19761, 5532, 900, 1, "", [["oro", 1, 990, 2160], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1]], "Ferum, señor del túnel, el Hambriento"], [32090, 8908, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1768, 3744], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_coral", 0.012, 1, 1]], "Capitán Barbacoral"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, el Eterno"], [334914, 61578, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 9988, 21792], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora"], [114830, 23988, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4114, 8976], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Terrible"], [22609, 6126, 900, 1, "", [["oro", 1, 1100, 2400], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Ferum, señor del túnel, Mano Rota"], [18646, 5295, 900, 1, "", [["oro", 1, 946, 2064], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Eterno"], [11105, 1778, 75, 0, "", [["oro", 0.92, 116, 334], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Señor del averno"], [120038, 24942, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4268, 9312], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_azkarath", 0.012, 1, 1]], "Azkarath"], [8967, 3036, 900, 1, "", [["oro", 1, 550, 1200], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Terrible"], [38600, 9411, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1672, 3648], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, Mano Rota"], [9958, 3288, 900, 1, "", [["oro", 1, 594, 1296], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, el Eterno"], [4224, 2079, 900, 1, "", [["oro", 1, 352, 768], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Sangre Fría"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, el Traidor"], [7471, 1211, 75, 0, "", [["oro", 0.92, 86, 248], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Yeti patriarca"], [6029, 1327, 75, 0, "", [["oro", 0.92, 104, 300], ["vidaU", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Espectro de ventisca"], [148045, 32248, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 6120, 12960], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_ysolde", 0.012, 1, 1]], "Ysolde, reina helada"], [26729, 6954, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1254, 2736], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, el Hambriento"], [52651, 12204, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2156, 4704], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, Mano Rota"], [27932, 7191, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1298, 2832], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, Sangre Fría"], [12548, 3918, 900, 1, "", [["oro", 1, 704, 1536], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha"], [11493, 3666, 900, 1, "", [["oro", 1, 660, 1440], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, el Viejo"], [14841, 2150, 75, 0, "", [["oro", 0.92, 128, 368], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Coloso glacial"], [162230, 32520, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5478, 11952], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, el Hambriento"], [16238, 2582, 75, 0, "", [["oro", 0.92, 155, 446], ["vidaS", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["hueso", 0.4, 1, 2]], "Guardia de marfil"], [162230, 32520, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5478, 11952], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Ciego"], [248048, 47265, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7788, 16992], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Eterno"], [16425, 4809, 900, 1, "", [["oro", 1, 858, 1872], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Traidor"], [9958, 3288, 900, 1, "", [["oro", 1, 594, 1296], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Viejo"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Terrible"], [25536, 6717, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1210, 2640], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Dos Coronas"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Ciego"], [26729, 6954, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1254, 2736], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Sangre Fría"], [50069, 11700, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2068, 4512], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Traidor"], [297018, 55398, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 9042, 19728], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1]], "Ferum, señor del túnel, el Terrible"], [120785, 25080, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4290, 9360], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1]], "Ferum, señor del túnel, el Hambriento"], [136652, 27960, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4752, 10368], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Ferum, señor del túnel, Mano Rota"], [71989, 15903, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 2794, 6096], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Sangre Fría"], [8483, 2910, 900, 1, "", [["oro", 1, 528, 1152], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos"], [6619, 2637, 900, 1, "", [["oro", 1, 440, 960], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Viejo"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Terrible"], [284193, 57267, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10506, 22248], ["vidaS", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["u_ascuaron", 0.012, 1, 1]], "Ascuarón"], [210513, 40905, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6798, 14832], ["vidaS", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["u_azkarath", 0.012, 1, 1]], "Azkarath, el Eterno"], [23770, 6363, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1144, 2496], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_azkarath", 0.012, 1, 1]], "Azkarath, Sangre Fría"], [27329, 7071, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1276, 2784], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Anubet, el Pesador, el Viejo"], [186103, 36699, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6138, 13392], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1]], "Anubet, el Pesador, Dos Coronas"], [12548, 3918, 900, 1, "", [["oro", 1, 704, 1536], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Hambriento"], [52004, 12078, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2134, 4656], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Eterno"], [57223, 13083, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2310, 5040], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Traidor"], [51357, 11952, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2112, 4608], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Terrible"], [102354, 21678, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3740, 8160], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Hambriento"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Mano Rota"], [182086, 36e3, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6028, 13152], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Sangre Fría"], [182086, 36e3, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6028, 13152], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1]], "Ferum, señor del túnel"], [14730, 4428, 900, 1, "", [["oro", 1, 792, 1728], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Dos Coronas"], [83073, 18039, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3146, 6864], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Mano Rota"], [31611, 7962, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1430, 3120], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Ciego"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Eterno"], [152065, 30717, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 5192, 11328], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Anubet, el Pesador"], [26131, 6837, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1232, 2688], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Terrible"], [152065, 30717, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 5192, 11328], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, Dos Coronas"], [29307, 3807, 75, 0, "", [["oro", 0.92, 191, 548], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Behemot"], [19245, 3129, 75, 0, "", [["oro", 0.92, 182, 524], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Liche ancestral"], [37617, 4623, 75, 0, "", [["oro", 0.92, 216, 621], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Rey sin sepulcro"], [33832, 4445, 75, 0, "", [["oro", 0.92, 218, 625], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "El Primer Barro"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Ciego"], [12548, 3918, 900, 1, "", [["oro", 1, 704, 1536], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Sangre Fría"], [179339, 38182, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 7174, 15192], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_archivo", 0.012, 1, 1]], "El Archivista Ahogado"], [5969, 2496, 900, 1, "", [["oro", 1, 418, 912], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Dos Coronas"], [132844, 27273, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4642, 10128], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Ferum, señor del túnel, el Hambriento"], [172506, 34326, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5764, 12576], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Eterno"], [30374, 7698, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1386, 3024], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Traidor"], [22188, 2979, 150, 0, "", [["oro", 0.92, 160, 459], ["vidaS", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 3]], "Dragón del vacío"], [24992, 3511, 75, 0, "", [["oro", 0.92, 187, 537], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Segador del abismo"], [12765, 2088, 75, 0, "", [["oro", 0.92, 133, 382], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Acechador abisal"], [38505, 4719, 75, 0, "", [["oro", 0.92, 219, 630], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Eco de la Nada"], [462972, 88028, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 15742, 33336], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["u_cristal", 0.012, 1, 1]], "Corazón de Cristal"], [342942, 62877, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10186, 22224], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Susurro del Vacío, el Hambriento"], [342942, 62877, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10186, 22224], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Susurro del Vacío, Mano Rota"], [363605, 66204, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10692, 23328], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Susurro del Vacío, el Ciego"], [431482, 78819, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12430, 27120], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_azkarath", 0.012, 1, 1]], "Azkarath, el Traidor"], [17245, 2841, 75, 0, "", [["oro", 0.92, 170, 488], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Sombra del conde"], [30300, 4033, 75, 0, "", [["oro", 0.92, 203, 583], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Bestia de la cripta"], [582501, 110347, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 19210, 40680], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_malachar", 0.012, 1, 1], ["u_condena", 0.012, 1, 1], ["u_penitencia", 0.012, 1, 1]], "Arzobispo Malachar"], [16425, 4809, 900, 1, "", [["oro", 1, 858, 1872], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Dos Coronas"], [19761, 5532, 900, 1, "", [["oro", 1, 990, 2160], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Mano Rota"], [19761, 5532, 900, 1, "", [["oro", 1, 990, 2160], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1]], "Ferum, señor del túnel, el Ciego"], [23770, 6363, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1144, 2496], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Ferum, señor del túnel, el Eterno"], [125284, 25899, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4422, 9648], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Ferum, señor del túnel"], [125284, 25899, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4422, 9648], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Terrible"], [125284, 25899, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4422, 9648], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Ferum, señor del túnel, Dos Coronas"], [152065, 30717, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 5192, 11328], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Hambriento"], [230401, 44292, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7326, 15984], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Eterno"], [230401, 44292, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7326, 15984], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Traidor"], [230401, 44292, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7326, 15984], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1]], "Ferum, señor del túnel"], [255678, 48546, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7986, 17424], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Viejo"], [26729, 6954, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1254, 2736], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Hambriento"], [26729, 6954, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1254, 2736], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Ciego"], [8058, 3494, 900, 1, "", [["oro", 1, 646, 1368], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Salmuera, el que no abandonó el barco"], [25172, 7413, 900, 1, "", [["oro", 1, 1462, 3096], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1]], "El Vigía que no Parpadea"], [28971, 8245, 900, 1, "", [["oro", 1, 1632, 3456], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Talón, el hijo del gigante"], [34474, 9404, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1870, 3960], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Siroca, la dueña del viento"], [41838, 10962, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2176, 4608], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Brasa, la última cría"], [70, 24, 14, 0, "", [], "Espantajo"], [1700, 900, 240, 1, "piso2", [["oro", 1, 180, 320], ["vida", 1, 2, 3], ["mana", 1, 1, 2], ["sello", 0.6, 1, 1], ["yelmoG", 0.08, 1, 1], ["filoS", 0.025, 1, 1], ["huesosB", 0.025, 1, 1], ["cetroS", 0.025, 1, 1], ["baculoS", 0.025, 1, 1], ["farolS", 0.025, 1, 1], ["punoS", 0.025, 1, 1], ["u_ojo", 0.02, 1, 1]], "Guardián de la cripta"], [6500, 4300, 300, 1, "", [["oro", 1, 700, 1300], ["vidaG", 1, 2, 3], ["manaG", 1, 2, 3], ["corona", 0.7, 1, 1], ["sello", 0.5, 1, 1], ["r_fin", 1, 2, 5], ["r_muro", 0.6, 1, 3], ["coronaC", 0.08, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["u_brasa", 0.02, 1, 1]], "Señor de las Cenizas"], [3700, 2500, 280, 1, "bosque", [["oro", 1, 420, 780], ["vidaG", 1, 1, 3], ["manaG", 1, 1, 2], ["corazonB", 0.7, 1, 1], ["r_vida", 0.8, 1, 2], ["mantoB", 0.09, 1, 1], ["eszarza", 0.03, 1, 1], ["cornam", 0.04, 1, 1], ["u_corteza", 0.02, 1, 1]], "Guardián Maldito"], [200, 150, 65, 0, "", [["cola", 0.6, 1, 2], ["oro", 0.6, 10, 30], ["perla", 0.05, 1, 1], ["mana", 0.08, 1, 1]], "Rata de alcantarilla"], [300, 225, 85, 0, "", [["oro", 0.95, 36, 92], ["ron", 0.42, 1, 2], ["vida", 0.2, 1, 1], ["vidaG", 0.08, 1, 1], ["r_rayo", 0.06, 1, 2], ["malla", 0.015, 1, 1]], "Contrabandista"], [235, 215, 85, 0, "", [["oro", 0.95, 32, 84], ["ron", 0.35, 1, 1], ["flecha", 0.6, 6, 16], ["mana", 0.2, 1, 1], ["asedio", 0.01, 1, 1]], "Contrabandista arponero"], [5200, 3500, 300, 1, "", [["oro", 1, 560, 1e3], ["vidaG", 1, 2, 3], ["manaG", 1, 1, 3], ["escama", 0.75, 1, 1], ["perla", 1, 1, 3], ["r_hielo", 0.8, 2, 4], ["botasM", 0.09, 1, 1], ["corazaM", 0.03, 1, 1], ["tunicaM", 0.03, 1, 1], ["u_marea", 0.02, 1, 1]], "Madre de la Marea"], [45e3, 112800, 86400, 1, "", [["oro", 0.92, 27, 78], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 7500, 15600], ["esp_r", 0.04, 1, 1], ["bal_r", 0.04, 1, 1], ["cet_r", 0.04, 1, 1], ["bac_r", 0.04, 1, 1], ["far_r", 0.04, 1, 1], ["pun_r", 0.04, 1, 1], ["esc_r", 0.04, 1, 1], ["yel_r", 0.04, 1, 1], ["cas_r", 0.04, 1, 1], ["cap_r", 0.04, 1, 1], ["dia_r", 0.04, 1, 1], ["cor_r", 0.04, 1, 1], ["bri_r", 0.04, 1, 1], ["tun_r", 0.04, 1, 1], ["pie_r", 0.04, 1, 1], ["bot_r", 0.04, 1, 1], ["esp_e", 0.04, 1, 1], ["bal_e", 0.04, 1, 1], ["cet_e", 0.04, 1, 1], ["bac_e", 0.04, 1, 1], ["far_e", 0.04, 1, 1], ["pun_e", 0.04, 1, 1], ["esc_e", 0.04, 1, 1], ["yel_e", 0.04, 1, 1], ["cas_e", 0.04, 1, 1], ["cap_e", 0.04, 1, 1], ["dia_e", 0.04, 1, 1], ["cor_e", 0.04, 1, 1], ["bri_e", 0.04, 1, 1], ["tun_e", 0.04, 1, 1], ["pie_e", 0.04, 1, 1], ["bot_e", 0.04, 1, 1]], "Mordak, el Sin Tumba"], [26e4, 262400, 86400, 1, "", [["oro", 0.92, 57, 163], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1], ["oro", 1, 2e4, 41600], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["u_gorvash", 0.15, 1, 1]], "Gorvash, el Rompemontes"], [11e4, 172400, 86400, 1, "", [["oro", 0.92, 39, 112], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 12500, 26e3], ["esp_r", 0.04, 1, 1], ["bal_r", 0.04, 1, 1], ["cet_r", 0.04, 1, 1], ["bac_r", 0.04, 1, 1], ["far_r", 0.04, 1, 1], ["pun_r", 0.04, 1, 1], ["esc_r", 0.04, 1, 1], ["yel_r", 0.04, 1, 1], ["cas_r", 0.04, 1, 1], ["cap_r", 0.04, 1, 1], ["dia_r", 0.04, 1, 1], ["cor_r", 0.04, 1, 1], ["bri_r", 0.04, 1, 1], ["tun_r", 0.04, 1, 1], ["pie_r", 0.04, 1, 1], ["bot_r", 0.04, 1, 1], ["esp_e", 0.04, 1, 1], ["bal_e", 0.04, 1, 1], ["cet_e", 0.04, 1, 1], ["bac_e", 0.04, 1, 1], ["far_e", 0.04, 1, 1], ["pun_e", 0.04, 1, 1], ["esc_e", 0.04, 1, 1], ["yel_e", 0.04, 1, 1], ["cas_e", 0.04, 1, 1], ["cap_e", 0.04, 1, 1], ["dia_e", 0.04, 1, 1], ["cor_e", 0.04, 1, 1], ["bri_e", 0.04, 1, 1], ["tun_e", 0.04, 1, 1], ["pie_e", 0.04, 1, 1], ["bot_e", 0.04, 1, 1], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["u_zarza", 0.15, 1, 1]], "La Zarza Madre"], [52e4, 383600, 86400, 1, "", [["oro", 0.92, 81, 232], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 3e4, 62400], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_vesna", 0.15, 1, 1], ["u_fanal", 0.15, 1, 1]], "Vesna, la Dama del Pantano"], [11e5, 572400, 86400, 1, "", [["oro", 0.92, 108, 309], ["vidaU", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["venda", 0.32, 1, 1], ["oro", 1, 45e3, 93600], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["esp_a", 0.04, 1, 1], ["bal_a", 0.04, 1, 1], ["cet_a", 0.04, 1, 1], ["bac_a", 0.04, 1, 1], ["far_a", 0.04, 1, 1], ["pun_a", 0.04, 1, 1], ["esc_a", 0.04, 1, 1], ["yel_a", 0.04, 1, 1], ["cas_a", 0.04, 1, 1], ["cap_a", 0.04, 1, 1], ["dia_a", 0.04, 1, 1], ["cor_a", 0.04, 1, 1], ["bri_a", 0.04, 1, 1], ["tun_a", 0.04, 1, 1], ["pie_a", 0.04, 1, 1], ["bot_a", 0.04, 1, 1], ["am_eclipse", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_azhar", 0.15, 1, 1], ["u_ocaso", 0.15, 1, 1]], "Azhar, el Sol Negro"], [24e5, 822800, 86400, 1, "", [["oro", 0.92, 140, 402], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["oro", 1, 65e3, 135200], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["esp_a", 0.04, 1, 1], ["bal_a", 0.04, 1, 1], ["cet_a", 0.04, 1, 1], ["bac_a", 0.04, 1, 1], ["far_a", 0.04, 1, 1], ["pun_a", 0.04, 1, 1], ["esc_a", 0.04, 1, 1], ["yel_a", 0.04, 1, 1], ["cas_a", 0.04, 1, 1], ["cap_a", 0.04, 1, 1], ["dia_a", 0.04, 1, 1], ["cor_a", 0.04, 1, 1], ["bri_a", 0.04, 1, 1], ["tun_a", 0.04, 1, 1], ["pie_a", 0.04, 1, 1], ["bot_a", 0.04, 1, 1], ["esp_m", 0.04, 1, 1], ["bal_m", 0.04, 1, 1], ["cet_m", 0.04, 1, 1], ["bac_m", 0.04, 1, 1], ["far_m", 0.04, 1, 1], ["pun_m", 0.04, 1, 1], ["esc_m", 0.04, 1, 1], ["yel_m", 0.04, 1, 1], ["cas_m", 0.04, 1, 1], ["cap_m", 0.04, 1, 1], ["dia_m", 0.04, 1, 1], ["cor_m", 0.04, 1, 1], ["bri_m", 0.04, 1, 1], ["tun_m", 0.04, 1, 1], ["pie_m", 0.04, 1, 1], ["bot_m", 0.04, 1, 1], ["esp_t", 0.04, 1, 1], ["bal_t", 0.04, 1, 1], ["cet_t", 0.04, 1, 1], ["bac_t", 0.04, 1, 1], ["far_t", 0.04, 1, 1], ["pun_t", 0.04, 1, 1], ["esc_t", 0.04, 1, 1], ["yel_t", 0.04, 1, 1], ["cas_t", 0.04, 1, 1], ["cap_t", 0.04, 1, 1], ["dia_t", 0.04, 1, 1], ["cor_t", 0.04, 1, 1], ["bri_t", 0.04, 1, 1], ["tun_t", 0.04, 1, 1], ["pie_t", 0.04, 1, 1], ["bot_t", 0.04, 1, 1], ["am_eclipse", 0.15, 1, 1], ["am_estrella", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["an_titan", 0.15, 1, 1], ["u_kaelthor", 0.15, 1, 1]], "Kaelthor, el Ala Rota"], [8e5, 478e3, 86400, 1, "", [["oro", 0.92, 95, 272], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 37500, 78e3], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["am_eclipse", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_drevan", 0.15, 1, 1]], "Capitán Ahogado Drevan"], [42e5, 1103200, 86400, 1, "", [["oro", 0.92, 173, 498], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1], ["oro", 1, 87500, 182e3], ["esp_m", 0.04, 1, 1], ["bal_m", 0.04, 1, 1], ["cet_m", 0.04, 1, 1], ["bac_m", 0.04, 1, 1], ["far_m", 0.04, 1, 1], ["pun_m", 0.04, 1, 1], ["esc_m", 0.04, 1, 1], ["yel_m", 0.04, 1, 1], ["cas_m", 0.04, 1, 1], ["cap_m", 0.04, 1, 1], ["dia_m", 0.04, 1, 1], ["cor_m", 0.04, 1, 1], ["bri_m", 0.04, 1, 1], ["tun_m", 0.04, 1, 1], ["pie_m", 0.04, 1, 1], ["bot_m", 0.04, 1, 1], ["esp_t", 0.04, 1, 1], ["bal_t", 0.04, 1, 1], ["cet_t", 0.04, 1, 1], ["bac_t", 0.04, 1, 1], ["far_t", 0.04, 1, 1], ["pun_t", 0.04, 1, 1], ["esc_t", 0.04, 1, 1], ["yel_t", 0.04, 1, 1], ["cas_t", 0.04, 1, 1], ["cap_t", 0.04, 1, 1], ["dia_t", 0.04, 1, 1], ["cor_t", 0.04, 1, 1], ["bri_t", 0.04, 1, 1], ["tun_t", 0.04, 1, 1], ["pie_t", 0.04, 1, 1], ["bot_t", 0.04, 1, 1], ["esp_g", 0.04, 1, 1], ["bal_g", 0.04, 1, 1], ["cet_g", 0.04, 1, 1], ["bac_g", 0.04, 1, 1], ["far_g", 0.04, 1, 1], ["pun_g", 0.04, 1, 1], ["esc_g", 0.04, 1, 1], ["yel_g", 0.04, 1, 1], ["cas_g", 0.04, 1, 1], ["cap_g", 0.04, 1, 1], ["dia_g", 0.04, 1, 1], ["cor_g", 0.04, 1, 1], ["bri_g", 0.04, 1, 1], ["tun_g", 0.04, 1, 1], ["pie_g", 0.04, 1, 1], ["bot_g", 0.04, 1, 1], ["esp_s", 0.04, 1, 1], ["bal_s", 0.04, 1, 1], ["cet_s", 0.04, 1, 1], ["bac_s", 0.04, 1, 1], ["far_s", 0.04, 1, 1], ["pun_s", 0.04, 1, 1], ["esc_s", 0.04, 1, 1], ["yel_s", 0.04, 1, 1], ["cas_s", 0.04, 1, 1], ["cap_s", 0.04, 1, 1], ["dia_s", 0.04, 1, 1], ["cor_s", 0.04, 1, 1], ["bri_s", 0.04, 1, 1], ["tun_s", 0.04, 1, 1], ["pie_s", 0.04, 1, 1], ["bot_s", 0.04, 1, 1], ["am_estrella", 0.15, 1, 1], ["an_titan", 0.15, 1, 1], ["u_hrimgar", 0.15, 1, 1]], "Hrimgar, el Invierno"], [7100, 38800, 86400, 1, "", [["oro", 0.92, 20, 57], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["oro", 1, 2100, 4480], ["u_ariete", 0.15, 1, 1], ["u_clavo", 0.15, 1, 1]], "Rasgo, el Primer Aullido"], [23900, 53200, 86400, 1, "", [["oro", 0.92, 26, 74], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 4200, 8960], ["esp_r", 0.04, 1, 1], ["bal_r", 0.04, 1, 1], ["cet_r", 0.04, 1, 1], ["bac_r", 0.04, 1, 1], ["far_r", 0.04, 1, 1], ["pun_r", 0.04, 1, 1], ["esc_r", 0.04, 1, 1], ["yel_r", 0.04, 1, 1], ["cas_r", 0.04, 1, 1], ["cap_r", 0.04, 1, 1], ["dia_r", 0.04, 1, 1], ["cor_r", 0.04, 1, 1], ["bri_r", 0.04, 1, 1], ["tun_r", 0.04, 1, 1], ["pie_r", 0.04, 1, 1], ["bot_r", 0.04, 1, 1], ["u_ariete", 0.15, 1, 1], ["u_clavo", 0.15, 1, 1]], "Osric, el Abanderado Muerto"], [55100, 79e3, 86400, 1, "", [["oro", 0.92, 36, 104], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["cuerno", 0.32, 1, 1], ["oro", 1, 6750, 14400], ["esp_r", 0.04, 1, 1], ["bal_r", 0.04, 1, 1], ["cet_r", 0.04, 1, 1], ["bac_r", 0.04, 1, 1], ["far_r", 0.04, 1, 1], ["pun_r", 0.04, 1, 1], ["esc_r", 0.04, 1, 1], ["yel_r", 0.04, 1, 1], ["cas_r", 0.04, 1, 1], ["cap_r", 0.04, 1, 1], ["dia_r", 0.04, 1, 1], ["cor_r", 0.04, 1, 1], ["bri_r", 0.04, 1, 1], ["tun_r", 0.04, 1, 1], ["pie_r", 0.04, 1, 1], ["bot_r", 0.04, 1, 1], ["esp_e", 0.04, 1, 1], ["bal_e", 0.04, 1, 1], ["cet_e", 0.04, 1, 1], ["bac_e", 0.04, 1, 1], ["far_e", 0.04, 1, 1], ["pun_e", 0.04, 1, 1], ["esc_e", 0.04, 1, 1], ["yel_e", 0.04, 1, 1], ["cas_e", 0.04, 1, 1], ["cap_e", 0.04, 1, 1], ["dia_e", 0.04, 1, 1], ["cor_e", 0.04, 1, 1], ["bri_e", 0.04, 1, 1], ["tun_e", 0.04, 1, 1], ["pie_e", 0.04, 1, 1], ["bot_e", 0.04, 1, 1], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["u_ariete", 0.15, 1, 1], ["u_clavo", 0.15, 1, 1]], "Brumgar, el Ariete"], [88800, 99e3, 86400, 1, "", [["oro", 0.92, 44, 125], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["colmilloo", 0.32, 1, 1], ["oro", 1, 8850, 18880], ["esp_e", 0.04, 1, 1], ["bal_e", 0.04, 1, 1], ["cet_e", 0.04, 1, 1], ["bac_e", 0.04, 1, 1], ["far_e", 0.04, 1, 1], ["pun_e", 0.04, 1, 1], ["esc_e", 0.04, 1, 1], ["yel_e", 0.04, 1, 1], ["cas_e", 0.04, 1, 1], ["cap_e", 0.04, 1, 1], ["dia_e", 0.04, 1, 1], ["cor_e", 0.04, 1, 1], ["bri_e", 0.04, 1, 1], ["tun_e", 0.04, 1, 1], ["pie_e", 0.04, 1, 1], ["bot_e", 0.04, 1, 1], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["an_brasa", 0.15, 1, 1], ["u_ariete", 0.15, 1, 1], ["u_clavo", 0.15, 1, 1]], "Dorgrim, el Destronado"], [123e3, 117400, 86400, 1, "", [["oro", 0.92, 51, 147], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamal", 0.32, 1, 1], ["oro", 1, 10650, 22720], ["esp_e", 0.04, 1, 1], ["bal_e", 0.04, 1, 1], ["cet_e", 0.04, 1, 1], ["bac_e", 0.04, 1, 1], ["far_e", 0.04, 1, 1], ["pun_e", 0.04, 1, 1], ["esc_e", 0.04, 1, 1], ["yel_e", 0.04, 1, 1], ["cas_e", 0.04, 1, 1], ["cap_e", 0.04, 1, 1], ["dia_e", 0.04, 1, 1], ["cor_e", 0.04, 1, 1], ["bri_e", 0.04, 1, 1], ["tun_e", 0.04, 1, 1], ["pie_e", 0.04, 1, 1], ["bot_e", 0.04, 1, 1], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["u_catapulta", 0.15, 1, 1], ["u_puertas", 0.15, 1, 1]], "Sszarak, Lengua de Fango"], [172300, 140400, 86400, 1, "", [["oro", 0.92, 60, 174], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["venda", 0.32, 1, 1], ["oro", 1, 12900, 27520], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["u_catapulta", 0.15, 1, 1], ["u_puertas", 0.15, 1, 1]], "Nebkar, el Que Vino Andando"], [232700, 164800, 86400, 1, "", [["oro", 0.92, 70, 201], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 15300, 32640], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["u_catapulta", 0.15, 1, 1], ["u_puertas", 0.15, 1, 1]], "Varga, el Contramaestre"], [356600, 207600, 86400, 1, "", [["oro", 0.92, 85, 245], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1], ["oro", 1, 19500, 41600], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["am_eclipse", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_catapulta", 0.15, 1, 1], ["u_puertas", 0.15, 1, 1]], "Uldra, Madre de Yetis"], [548300, 264200, 86400, 1, "", [["oro", 0.92, 102, 292], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["oro", 1, 24900, 53120], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["esp_a", 0.04, 1, 1], ["bal_a", 0.04, 1, 1], ["cet_a", 0.04, 1, 1], ["bac_a", 0.04, 1, 1], ["far_a", 0.04, 1, 1], ["pun_a", 0.04, 1, 1], ["esc_a", 0.04, 1, 1], ["yel_a", 0.04, 1, 1], ["cas_a", 0.04, 1, 1], ["cap_a", 0.04, 1, 1], ["dia_a", 0.04, 1, 1], ["cor_a", 0.04, 1, 1], ["bri_a", 0.04, 1, 1], ["tun_a", 0.04, 1, 1], ["pie_a", 0.04, 1, 1], ["bot_a", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["am_eclipse", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_cuerno", 0.15, 1, 1], ["u_sitio", 0.15, 1, 1]], "Pyrrax, el Asador"], [988300, 367600, 86400, 1, "", [["oro", 0.92, 129, 371], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 34800, 74240], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["esp_a", 0.04, 1, 1], ["bal_a", 0.04, 1, 1], ["cet_a", 0.04, 1, 1], ["bac_a", 0.04, 1, 1], ["far_a", 0.04, 1, 1], ["pun_a", 0.04, 1, 1], ["esc_a", 0.04, 1, 1], ["yel_a", 0.04, 1, 1], ["cas_a", 0.04, 1, 1], ["cap_a", 0.04, 1, 1], ["dia_a", 0.04, 1, 1], ["cor_a", 0.04, 1, 1], ["bri_a", 0.04, 1, 1], ["tun_a", 0.04, 1, 1], ["pie_a", 0.04, 1, 1], ["bot_a", 0.04, 1, 1], ["esp_m", 0.04, 1, 1], ["bal_m", 0.04, 1, 1], ["cet_m", 0.04, 1, 1], ["bac_m", 0.04, 1, 1], ["far_m", 0.04, 1, 1], ["pun_m", 0.04, 1, 1], ["esc_m", 0.04, 1, 1], ["yel_m", 0.04, 1, 1], ["cas_m", 0.04, 1, 1], ["cap_m", 0.04, 1, 1], ["dia_m", 0.04, 1, 1], ["cor_m", 0.04, 1, 1], ["bri_m", 0.04, 1, 1], ["tun_m", 0.04, 1, 1], ["pie_m", 0.04, 1, 1], ["bot_m", 0.04, 1, 1], ["am_eclipse", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_cuerno", 0.15, 1, 1], ["u_sitio", 0.15, 1, 1]], "Veldrin, el Juez Helado"], [1702500, 498600, 86400, 1, "", [["oro", 0.92, 161, 463], ["vidaS", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1], ["oro", 1, 47400, 101120], ["esp_a", 0.04, 1, 1], ["bal_a", 0.04, 1, 1], ["cet_a", 0.04, 1, 1], ["bac_a", 0.04, 1, 1], ["far_a", 0.04, 1, 1], ["pun_a", 0.04, 1, 1], ["esc_a", 0.04, 1, 1], ["yel_a", 0.04, 1, 1], ["cas_a", 0.04, 1, 1], ["cap_a", 0.04, 1, 1], ["dia_a", 0.04, 1, 1], ["cor_a", 0.04, 1, 1], ["bri_a", 0.04, 1, 1], ["tun_a", 0.04, 1, 1], ["pie_a", 0.04, 1, 1], ["bot_a", 0.04, 1, 1], ["esp_m", 0.04, 1, 1], ["bal_m", 0.04, 1, 1], ["cet_m", 0.04, 1, 1], ["bac_m", 0.04, 1, 1], ["far_m", 0.04, 1, 1], ["pun_m", 0.04, 1, 1], ["esc_m", 0.04, 1, 1], ["yel_m", 0.04, 1, 1], ["cas_m", 0.04, 1, 1], ["cap_m", 0.04, 1, 1], ["dia_m", 0.04, 1, 1], ["cor_m", 0.04, 1, 1], ["bri_m", 0.04, 1, 1], ["tun_m", 0.04, 1, 1], ["pie_m", 0.04, 1, 1], ["bot_m", 0.04, 1, 1], ["esp_t", 0.04, 1, 1], ["bal_t", 0.04, 1, 1], ["cet_t", 0.04, 1, 1], ["bac_t", 0.04, 1, 1], ["far_t", 0.04, 1, 1], ["pun_t", 0.04, 1, 1], ["esc_t", 0.04, 1, 1], ["yel_t", 0.04, 1, 1], ["cas_t", 0.04, 1, 1], ["cap_t", 0.04, 1, 1], ["dia_t", 0.04, 1, 1], ["cor_t", 0.04, 1, 1], ["bri_t", 0.04, 1, 1], ["tun_t", 0.04, 1, 1], ["pie_t", 0.04, 1, 1], ["bot_t", 0.04, 1, 1], ["esp_g", 0.04, 1, 1], ["bal_g", 0.04, 1, 1], ["cet_g", 0.04, 1, 1], ["bac_g", 0.04, 1, 1], ["far_g", 0.04, 1, 1], ["pun_g", 0.04, 1, 1], ["esc_g", 0.04, 1, 1], ["yel_g", 0.04, 1, 1], ["cas_g", 0.04, 1, 1], ["cap_g", 0.04, 1, 1], ["dia_g", 0.04, 1, 1], ["cor_g", 0.04, 1, 1], ["bri_g", 0.04, 1, 1], ["tun_g", 0.04, 1, 1], ["pie_g", 0.04, 1, 1], ["bot_g", 0.04, 1, 1], ["am_estrella", 0.15, 1, 1], ["an_titan", 0.15, 1, 1], ["u_bandera", 0.15, 1, 1], ["u_eslabon", 0.15, 1, 1]], "Moloq, el Fogonero"], [3146900, 703800, 86400, 1, "", [["oro", 0.92, 207, 595], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 67200, 143360], ["esp_t", 0.04, 1, 1], ["bal_t", 0.04, 1, 1], ["cet_t", 0.04, 1, 1], ["bac_t", 0.04, 1, 1], ["far_t", 0.04, 1, 1], ["pun_t", 0.04, 1, 1], ["esc_t", 0.04, 1, 1], ["yel_t", 0.04, 1, 1], ["cas_t", 0.04, 1, 1], ["cap_t", 0.04, 1, 1], ["dia_t", 0.04, 1, 1], ["cor_t", 0.04, 1, 1], ["bri_t", 0.04, 1, 1], ["tun_t", 0.04, 1, 1], ["pie_t", 0.04, 1, 1], ["bot_t", 0.04, 1, 1], ["esp_g", 0.04, 1, 1], ["bal_g", 0.04, 1, 1], ["cet_g", 0.04, 1, 1], ["bac_g", 0.04, 1, 1], ["far_g", 0.04, 1, 1], ["pun_g", 0.04, 1, 1], ["esc_g", 0.04, 1, 1], ["yel_g", 0.04, 1, 1], ["cas_g", 0.04, 1, 1], ["cap_g", 0.04, 1, 1], ["dia_g", 0.04, 1, 1], ["cor_g", 0.04, 1, 1], ["bri_g", 0.04, 1, 1], ["tun_g", 0.04, 1, 1], ["pie_g", 0.04, 1, 1], ["bot_g", 0.04, 1, 1], ["esp_s", 0.04, 1, 1], ["bal_s", 0.04, 1, 1], ["cet_s", 0.04, 1, 1], ["bac_s", 0.04, 1, 1], ["far_s", 0.04, 1, 1], ["pun_s", 0.04, 1, 1], ["esc_s", 0.04, 1, 1], ["yel_s", 0.04, 1, 1], ["cas_s", 0.04, 1, 1], ["cap_s", 0.04, 1, 1], ["dia_s", 0.04, 1, 1], ["cor_s", 0.04, 1, 1], ["bri_s", 0.04, 1, 1], ["tun_s", 0.04, 1, 1], ["pie_s", 0.04, 1, 1], ["bot_s", 0.04, 1, 1], ["esp_i", 0.04, 1, 1], ["bal_i", 0.04, 1, 1], ["cet_i", 0.04, 1, 1], ["bac_i", 0.04, 1, 1], ["far_i", 0.04, 1, 1], ["pun_i", 0.04, 1, 1], ["esc_i", 0.04, 1, 1], ["yel_i", 0.04, 1, 1], ["cas_i", 0.04, 1, 1], ["cap_i", 0.04, 1, 1], ["dia_i", 0.04, 1, 1], ["cor_i", 0.04, 1, 1], ["bri_i", 0.04, 1, 1], ["tun_i", 0.04, 1, 1], ["pie_i", 0.04, 1, 1], ["bot_i", 0.04, 1, 1], ["am_estrella", 0.15, 1, 1], ["an_titan", 0.15, 1, 1], ["u_bandera", 0.15, 1, 1], ["u_eslabon", 0.15, 1, 1]], "La Abadesa de la Nada"], [78200, 59040, 86400, 1, "", [["oro", 1, 3600, 7200], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 6e-3, 1, 1], ["bal_c", 6e-3, 1, 1], ["cet_c", 6e-3, 1, 1], ["bac_c", 6e-3, 1, 1], ["far_c", 6e-3, 1, 1], ["pun_c", 6e-3, 1, 1], ["esc_c", 6e-3, 1, 1], ["yel_c", 6e-3, 1, 1], ["cas_c", 6e-3, 1, 1], ["cap_c", 6e-3, 1, 1], ["dia_c", 6e-3, 1, 1], ["cor_c", 6e-3, 1, 1], ["bri_c", 6e-3, 1, 1], ["tun_c", 6e-3, 1, 1], ["pie_c", 6e-3, 1, 1], ["bot_c", 6e-3, 1, 1], ["am_fuego", 0.03, 1, 1], ["an_brasa", 0.03, 1, 1]], "Yrma, la Raíz Primera"], [301500, 142830, 86400, 1, "", [["oro", 1, 9e3, 18e3], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 6e-3, 1, 1], ["bal_m", 6e-3, 1, 1], ["cet_m", 6e-3, 1, 1], ["bac_m", 6e-3, 1, 1], ["far_m", 6e-3, 1, 1], ["pun_m", 6e-3, 1, 1], ["esc_m", 6e-3, 1, 1], ["yel_m", 6e-3, 1, 1], ["cas_m", 6e-3, 1, 1], ["cap_m", 6e-3, 1, 1], ["dia_m", 6e-3, 1, 1], ["cor_m", 6e-3, 1, 1], ["bri_m", 6e-3, 1, 1], ["tun_m", 6e-3, 1, 1], ["pie_m", 6e-3, 1, 1], ["bot_m", 6e-3, 1, 1], ["am_eclipse", 0.03, 1, 1], ["an_luna", 0.03, 1, 1]], "Yrma, la Raíz Primera"], [714400, 248220, 86400, 1, "", [["oro", 1, 15750, 31500], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_s", 6e-3, 1, 1], ["bal_s", 6e-3, 1, 1], ["cet_s", 6e-3, 1, 1], ["bac_s", 6e-3, 1, 1], ["far_s", 6e-3, 1, 1], ["pun_s", 6e-3, 1, 1], ["esc_s", 6e-3, 1, 1], ["yel_s", 6e-3, 1, 1], ["cas_s", 6e-3, 1, 1], ["cap_s", 6e-3, 1, 1], ["dia_s", 6e-3, 1, 1], ["cor_s", 6e-3, 1, 1], ["bri_s", 6e-3, 1, 1], ["tun_s", 6e-3, 1, 1], ["pie_s", 6e-3, 1, 1], ["bot_s", 6e-3, 1, 1], ["am_estrella", 0.03, 1, 1], ["an_titan", 0.03, 1, 1]], "Yrma, la Raíz Primera"], [84300, 60480, 86400, 1, "", [["oro", 1, 3690, 7380], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 6e-3, 1, 1], ["bal_c", 6e-3, 1, 1], ["cet_c", 6e-3, 1, 1], ["bac_c", 6e-3, 1, 1], ["far_c", 6e-3, 1, 1], ["pun_c", 6e-3, 1, 1], ["esc_c", 6e-3, 1, 1], ["yel_c", 6e-3, 1, 1], ["cas_c", 6e-3, 1, 1], ["cap_c", 6e-3, 1, 1], ["dia_c", 6e-3, 1, 1], ["cor_c", 6e-3, 1, 1], ["bri_c", 6e-3, 1, 1], ["tun_c", 6e-3, 1, 1], ["pie_c", 6e-3, 1, 1], ["bot_c", 6e-3, 1, 1], ["am_fuego", 0.03, 1, 1], ["an_brasa", 0.03, 1, 1]], "Ormund, el Juramento Roto"], [325100, 147060, 86400, 1, "", [["oro", 1, 9270, 18540], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 6e-3, 1, 1], ["bal_m", 6e-3, 1, 1], ["cet_m", 6e-3, 1, 1], ["bac_m", 6e-3, 1, 1], ["far_m", 6e-3, 1, 1], ["pun_m", 6e-3, 1, 1], ["esc_m", 6e-3, 1, 1], ["yel_m", 6e-3, 1, 1], ["cas_m", 6e-3, 1, 1], ["cap_m", 6e-3, 1, 1], ["dia_m", 6e-3, 1, 1], ["cor_m", 6e-3, 1, 1], ["bri_m", 6e-3, 1, 1], ["tun_m", 6e-3, 1, 1], ["pie_m", 6e-3, 1, 1], ["bot_m", 6e-3, 1, 1], ["am_eclipse", 0.03, 1, 1], ["an_luna", 0.03, 1, 1]], "Ormund, el Juramento Roto"], [770300, 255870, 86400, 1, "", [["oro", 1, 16245, 32490], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_s", 6e-3, 1, 1], ["bal_s", 6e-3, 1, 1], ["cet_s", 6e-3, 1, 1], ["bac_s", 6e-3, 1, 1], ["far_s", 6e-3, 1, 1], ["pun_s", 6e-3, 1, 1], ["esc_s", 6e-3, 1, 1], ["yel_s", 6e-3, 1, 1], ["cas_s", 6e-3, 1, 1], ["cap_s", 6e-3, 1, 1], ["dia_s", 6e-3, 1, 1], ["cor_s", 6e-3, 1, 1], ["bri_s", 6e-3, 1, 1], ["tun_s", 6e-3, 1, 1], ["pie_s", 6e-3, 1, 1], ["bot_s", 6e-3, 1, 1], ["am_estrella", 0.03, 1, 1], ["an_titan", 0.03, 1, 1]], "Ormund, el Juramento Roto"], [90400, 62550, 86400, 1, "", [["oro", 1, 3825, 7650], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 6e-3, 1, 1], ["bal_c", 6e-3, 1, 1], ["cet_c", 6e-3, 1, 1], ["bac_c", 6e-3, 1, 1], ["far_c", 6e-3, 1, 1], ["pun_c", 6e-3, 1, 1], ["esc_c", 6e-3, 1, 1], ["yel_c", 6e-3, 1, 1], ["cas_c", 6e-3, 1, 1], ["cap_c", 6e-3, 1, 1], ["dia_c", 6e-3, 1, 1], ["cor_c", 6e-3, 1, 1], ["bri_c", 6e-3, 1, 1], ["tun_c", 6e-3, 1, 1], ["pie_c", 6e-3, 1, 1], ["bot_c", 6e-3, 1, 1], ["am_fuego", 0.03, 1, 1], ["an_brasa", 0.03, 1, 1]], "Cindra, la Brasa Eterna"], [348700, 151290, 86400, 1, "", [["oro", 1, 9540, 19080], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 6e-3, 1, 1], ["bal_m", 6e-3, 1, 1], ["cet_m", 6e-3, 1, 1], ["bac_m", 6e-3, 1, 1], ["far_m", 6e-3, 1, 1], ["pun_m", 6e-3, 1, 1], ["esc_m", 6e-3, 1, 1], ["yel_m", 6e-3, 1, 1], ["cas_m", 6e-3, 1, 1], ["cap_m", 6e-3, 1, 1], ["dia_m", 6e-3, 1, 1], ["cor_m", 6e-3, 1, 1], ["bri_m", 6e-3, 1, 1], ["tun_m", 6e-3, 1, 1], ["pie_m", 6e-3, 1, 1], ["bot_m", 6e-3, 1, 1], ["am_eclipse", 0.03, 1, 1], ["an_luna", 0.03, 1, 1]], "Cindra, la Brasa Eterna"], [826200, 262890, 86400, 1, "", [["oro", 1, 16695, 33390], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_s", 6e-3, 1, 1], ["bal_s", 6e-3, 1, 1], ["cet_s", 6e-3, 1, 1], ["bac_s", 6e-3, 1, 1], ["far_s", 6e-3, 1, 1], ["pun_s", 6e-3, 1, 1], ["esc_s", 6e-3, 1, 1], ["yel_s", 6e-3, 1, 1], ["cas_s", 6e-3, 1, 1], ["cap_s", 6e-3, 1, 1], ["dia_s", 6e-3, 1, 1], ["cor_s", 6e-3, 1, 1], ["bri_s", 6e-3, 1, 1], ["tun_s", 6e-3, 1, 1], ["pie_s", 6e-3, 1, 1], ["bot_s", 6e-3, 1, 1], ["am_estrella", 0.03, 1, 1], ["an_titan", 0.03, 1, 1]], "Cindra, la Brasa Eterna"], [96600, 63900, 86400, 1, "", [["oro", 1, 3915, 7830], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 6e-3, 1, 1], ["bal_c", 6e-3, 1, 1], ["cet_c", 6e-3, 1, 1], ["bac_c", 6e-3, 1, 1], ["far_c", 6e-3, 1, 1], ["pun_c", 6e-3, 1, 1], ["esc_c", 6e-3, 1, 1], ["yel_c", 6e-3, 1, 1], ["cas_c", 6e-3, 1, 1], ["cap_c", 6e-3, 1, 1], ["dia_c", 6e-3, 1, 1], ["cor_c", 6e-3, 1, 1], ["bri_c", 6e-3, 1, 1], ["tun_c", 6e-3, 1, 1], ["pie_c", 6e-3, 1, 1], ["bot_c", 6e-3, 1, 1], ["am_fuego", 0.03, 1, 1], ["an_brasa", 0.03, 1, 1]], "Vrimar, el Aliento Blanco"], [372200, 155520, 86400, 1, "", [["oro", 1, 9810, 19620], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 6e-3, 1, 1], ["bal_m", 6e-3, 1, 1], ["cet_m", 6e-3, 1, 1], ["bac_m", 6e-3, 1, 1], ["far_m", 6e-3, 1, 1], ["pun_m", 6e-3, 1, 1], ["esc_m", 6e-3, 1, 1], ["yel_m", 6e-3, 1, 1], ["cas_m", 6e-3, 1, 1], ["cap_m", 6e-3, 1, 1], ["dia_m", 6e-3, 1, 1], ["cor_m", 6e-3, 1, 1], ["bri_m", 6e-3, 1, 1], ["tun_m", 6e-3, 1, 1], ["pie_m", 6e-3, 1, 1], ["bot_m", 6e-3, 1, 1], ["am_eclipse", 0.03, 1, 1], ["an_luna", 0.03, 1, 1]], "Vrimar, el Aliento Blanco"], [882100, 270540, 86400, 1, "", [["oro", 1, 17190, 34380], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_s", 6e-3, 1, 1], ["bal_s", 6e-3, 1, 1], ["cet_s", 6e-3, 1, 1], ["bac_s", 6e-3, 1, 1], ["far_s", 6e-3, 1, 1], ["pun_s", 6e-3, 1, 1], ["esc_s", 6e-3, 1, 1], ["yel_s", 6e-3, 1, 1], ["cas_s", 6e-3, 1, 1], ["cap_s", 6e-3, 1, 1], ["dia_s", 6e-3, 1, 1], ["cor_s", 6e-3, 1, 1], ["bri_s", 6e-3, 1, 1], ["tun_s", 6e-3, 1, 1], ["pie_s", 6e-3, 1, 1], ["bot_s", 6e-3, 1, 1], ["am_estrella", 0.03, 1, 1], ["an_titan", 0.03, 1, 1]], "Vrimar, el Aliento Blanco"], [159800, 190580, 86400, 1, "", [["oro", 1, 10800, 21600], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.02, 1, 1], ["bal_c", 0.02, 1, 1], ["cet_c", 0.02, 1, 1], ["bac_c", 0.02, 1, 1], ["far_c", 0.02, 1, 1], ["pun_c", 0.02, 1, 1], ["esc_c", 0.02, 1, 1], ["yel_c", 0.02, 1, 1], ["cas_c", 0.02, 1, 1], ["cap_c", 0.02, 1, 1], ["dia_c", 0.02, 1, 1], ["cor_c", 0.02, 1, 1], ["bri_c", 0.02, 1, 1], ["tun_c", 0.02, 1, 1], ["pie_c", 0.02, 1, 1], ["bot_c", 0.02, 1, 1], ["am_fuego", 0.1, 1, 1], ["an_brasa", 0.1, 1, 1]], "Nhar, el que Cierra las Puertas"], [616e3, 461500, 86400, 1, "", [["oro", 1, 26880, 53760], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 0.02, 1, 1], ["bal_m", 0.02, 1, 1], ["cet_m", 0.02, 1, 1], ["bac_m", 0.02, 1, 1], ["far_m", 0.02, 1, 1], ["pun_m", 0.02, 1, 1], ["esc_m", 0.02, 1, 1], ["yel_m", 0.02, 1, 1], ["cas_m", 0.02, 1, 1], ["cap_m", 0.02, 1, 1], ["dia_m", 0.02, 1, 1], ["cor_m", 0.02, 1, 1], ["bri_m", 0.02, 1, 1], ["tun_m", 0.02, 1, 1], ["pie_m", 0.02, 1, 1], ["bot_m", 0.02, 1, 1], ["am_eclipse", 0.1, 1, 1], ["an_luna", 0.1, 1, 1]], "Nhar, el que Cierra las Puertas"], [1459800, 801840, 86400, 1, "", [["oro", 1, 47040, 94080], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_s", 0.02, 1, 1], ["bal_s", 0.02, 1, 1], ["cet_s", 0.02, 1, 1], ["bac_s", 0.02, 1, 1], ["far_s", 0.02, 1, 1], ["pun_s", 0.02, 1, 1], ["esc_s", 0.02, 1, 1], ["yel_s", 0.02, 1, 1], ["cas_s", 0.02, 1, 1], ["cap_s", 0.02, 1, 1], ["dia_s", 0.02, 1, 1], ["cor_s", 0.02, 1, 1], ["bri_s", 0.02, 1, 1], ["tun_s", 0.02, 1, 1], ["pie_s", 0.02, 1, 1], ["bot_s", 0.02, 1, 1], ["am_estrella", 0.1, 1, 1], ["an_titan", 0.1, 1, 1]], "Nhar, el que Cierra las Puertas"]], "s": "s13_5_0,0,1173,72;s13_5_1,0,1174,72;s15_5_0,1,1205,73;s15_5_1,1,1206,72;s16_5_0,1,1217,71;s16_5_1,1,1218,73;s16_5_2,1,1215,71;s12_6_0,0,1164,82;s12_6_1,0,1164,84;s14_6_0,1,1192,81;s14_6_1,1,1192,79;s15_6_0,1,1205,84;s99_6_0,1,2290,82;s99_6_1,1,2290,81;s100_6_0,1,2309,87;s12_7_0,0,1165,101;s12_7_1,0,1163,102;s12_7_2,0,1165,99;s18_7_0,0,1238,95;s18_7_1,0,1236,95;s99_7_0,2,2297,97;s100_7_0,2,2304,98;s100_7_1,2,2304,100;s12_8_0,1,1162,108;s12_8_1,1,1160,108;s12_8_2,1,1163,107;s15_8_0,1,1203,108;s15_8_1,1,1204,109;s16_8_0,0,1217,114;s16_8_1,0,1216,115;s95_8_0,2,2245,108;s95_8_1,2,2244,106;s95_8_2,2,2247,107;s100_8_0,1,2307,107;s101_8_0,1,2322,111;s13_9_0,1,1173,121;s13_9_1,1,1172,122;s14_9_0,0,1189,121;s94_9_0,1,2230,125;s96_9_0,1,2257,126;s96_9_1,1,2259,126;s97_9_0,2,2266,125;s97_9_1,2,2267,125;s99_9_0,2,2291,127;s99_9_1,2,2293,127;s99_9_2,2,2290,129;s101_9_0,1,2316,126;s101_9_1,1,2315,127;s102_9_0,2,2335,127;s102_9_1,2,2333,127;s24_10_0,1,1320,139;s24_10_1,1,1320,141;s27_10_0,3,1355,133;s27_10_1,3,1356,131;s28_10_0,1,1373,136;s28_10_1,1,1373,134;s28_10_2,1,1374,137;s30_10_0,3,1396,138;s93_10_0,1,2218,137;s28_11_0,3,1369,146;s28_11_1,3,1368,147;s29_11_0,3,1384,150;s31_11_0,3,1412,150;s97_11_0,2,2265,151;s97_11_1,2,2267,150;s98_11_0,2,2280,150;s99_11_0,2,2291,153;s99_11_1,2,2293,153;s100_11_0,1,2308,146;s100_11_1,1,2308,144;s100_11_2,1,2310,147;s28_12_0,1,1372,163;s31_12_0,1,1411,165;s31_12_1,1,1410,165;s96_12_0,1,2257,162;s96_12_1,1,2257,164;s98_12_0,1,2280,165;s98_12_1,1,2279,167;s99_12_0,2,2290,162;s100_12_0,1,2307,162;s100_12_1,1,2309,161;s26_13_0,3,1343,179;s26_13_1,3,1342,178;s98_13_0,1,2280,172;s98_13_1,1,2280,173;s99_13_0,2,2291,174;s99_13_1,2,2292,172;s99_13_2,2,2293,175;s100_13_0,1,2306,175;s101_13_0,2,2322,177;s16_14_0,4,1218,185;s17_14_0,4,1227,186;s17_14_1,4,1226,185;s19_14_0,2,1257,191;s19_14_1,2,1258,192;s27_14_0,1,1358,187;s27_14_1,1,1357,189;s27_14_2,1,1357,186;s31_14_0,3,1410,189;s31_14_1,3,1411,188;s96_14_0,2,2257,192;s96_14_1,2,2258,192;s25_15_0,3,1332,205;s30_15_0,1,1400,199;s30_15_1,1,1401,199;s26_16_0,1,1344,215;s26_16_1,1,1346,215;s29_16_0,3,1383,216;s29_16_1,3,1382,218;s134_17_0,5,2751,230;s134_17_1,5,2752,231;s135_17_0,5,2763,228;s135_17_1,5,2764,230;s133_18_0,6,2737,243;s133_18_1,6,2739,242;s129_19_0,7,2683,256;s129_19_1,7,2683,254;s129_19_2,7,2685,256;s132_19_0,5,2724,253;s132_19_1,5,2722,252;s132_19_2,5,2726,253;s134_19_0,6,2752,255;s134_19_1,6,2750,256;s134_19_2,6,2752,253;s135_19_0,5,2765,257;s135_19_1,5,2764,255;s119_20_0,8,2551,268;s119_20_1,8,2550,268;s126_20_0,5,2646,266;s127_20_0,7,2660,268;s127_20_1,7,2658,268;s128_20_0,7,2672,270;s128_20_1,7,2673,271;s128_20_2,7,2671,269;s130_20_0,5,2700,270;s130_20_1,5,2702,270;s133_20_0,7,2736,270;s134_20_0,6,2747,266;s134_20_1,6,2745,267;s137_20_0,7,2788,268;s137_20_1,7,2788,270;s137_20_2,7,2786,267;s119_21_0,7,2551,281;s119_21_1,7,2549,281;s119_21_2,7,2552,279;s123_21_0,5,2608,281;s123_21_1,5,2609,282;s124_21_0,8,2621,280;s125_21_0,5,2635,281;s129_21_0,5,2685,283;s129_21_1,5,2686,284;s130_21_0,7,2699,277;s130_21_1,7,2701,278;s131_21_0,6,2710,279;s132_21_0,5,2722,281;s132_21_1,5,2722,283;s132_21_2,5,2722,280;s133_21_0,5,2739,276;s133_21_1,5,2737,276;s133_21_2,5,2740,275;s134_21_0,5,2751,280;s135_21_0,6,2758,283;s135_21_1,6,2757,284;s135_21_2,6,2758,282;s139_21_0,7,2813,281;s140_21_0,5,2830,278;s140_21_1,5,2831,277;s141_21_0,7,2838,276;s141_21_1,7,2838,274;s141_21_2,7,2840,276;s143_21_0,6,2863,280;s143_21_1,6,2862,279;s143_21_2,6,2865,279;s144_21_0,6,2882,282;s144_21_1,6,2880,282;s144_21_2,6,2883,282;s115_22_0,7,2503,294;s115_22_1,7,2502,295;s116_22_0,5,2512,293;s116_22_1,5,2513,294;s119_22_0,8,2555,295;s120_22_0,5,2564,296;s121_22_0,5,2580,294;s123_22_0,7,2606,294;s125_22_0,7,2630,294;s125_22_1,7,2630,293;s125_22_2,7,2631,296;s126_22_0,7,2641,294;s127_22_0,7,2655,292;s134_22_0,5,2750,293;s134_22_1,5,2749,292;s134_22_2,5,2752,293;s137_22_0,5,2785,294;s137_22_1,5,2786,293;s138_22_0,5,2804,294;s138_22_1,5,2803,295;s140_22_0,5,2830,290;s142_22_0,5,2853,293;s143_22_0,5,2864,294;s146_22_0,5,2901,296;s146_22_1,5,2900,295;s146_22_2,5,2903,297;s114_23_0,7,2488,306;s114_23_1,7,2487,308;s116_23_0,5,2512,302;s116_23_1,5,2514,302;s116_23_2,5,2511,303;s119_23_0,8,2551,307;s119_23_1,8,2549,307;s121_23_0,5,2580,302;s122_23_0,5,2593,308;s127_23_0,5,2656,308;s128_23_0,6,2667,308;s129_23_0,6,2680,307;s129_23_1,6,2682,307;s130_23_0,5,2700,309;s131_23_0,5,2708,307;s131_23_1,5,2706,306;s132_23_0,7,2722,308;s132_23_1,7,2721,306;s146_23_0,7,2908,304;s27_24_0,9,1354,321;s27_24_1,9,1356,321;s27_24_2,9,1353,321;s53_24_0,10,1699,322;s53_24_1,10,1697,322;s63_24_0,11,1829,319;s65_24_0,12,1849,319;s65_24_1,12,1848,320;s65_24_2,12,1849,318;s66_24_0,10,1863,319;s66_24_1,10,1862,318;s67_24_0,11,1875,320;s67_24_1,11,1874,319;s67_24_2,11,1877,320;s68_24_0,10,1888,322;s68_24_1,10,1890,323;s69_24_0,10,1904,320;s69_24_1,10,1905,322;s70_24_0,11,1916,320;s70_24_1,11,1916,318;s112_24_0,7,2464,318;s116_24_0,5,2515,317;s116_24_1,5,2513,316;s116_24_2,5,2517,316;s117_24_0,8,2527,322;s121_24_0,5,2579,316;s121_24_1,5,2580,317;s121_24_2,5,2577,315;s125_24_0,5,2634,315;s126_24_0,5,2647,320;s131_24_0,6,2708,321;s132_24_0,5,2722,321;s133_24_0,5,2739,322;s133_24_1,5,2740,320;s138_24_0,5,2802,317;s141_24_0,5,2843,316;s141_24_1,5,2841,316;s141_24_2,5,2844,315;s144_24_0,6,2882,317;s146_24_0,5,2902,322;s11_25_0,2,1150,333;s15_25_0,4,1199,331;s17_25_0,4,1229,335;s18_25_0,4,1238,332;s20_25_0,2,1264,329;s25_25_0,9,1328,332;s25_25_1,9,1326,332;s54_25_0,11,1710,333;s56_25_0,10,1738,333;s57_25_0,11,1750,328;s57_25_1,11,1750,330;s57_25_2,11,1748,327;s59_25_0,10,1774,333;s60_25_0,10,1788,334;s60_25_1,10,1786,334;s63_25_0,10,1824,329;s65_25_0,11,1852,328;s67_25_0,12,1874,333;s67_25_1,12,1876,332;s67_25_2,12,1874,335;s68_25_0,11,1887,331;s68_25_1,11,1888,330;s70_25_0,11,1914,332;s70_25_1,11,1913,332;s70_25_2,11,1915,330;s71_25_0,11,1932,333;s71_25_1,11,1930,333;s73_25_0,10,1953,333;s112_25_0,7,2466,331;s113_25_0,5,2475,332;s114_25_0,8,2492,333;s115_25_0,8,2501,334;s117_25_0,8,2527,333;s117_25_1,8,2526,335;s117_25_2,8,2526,332;s118_25_0,5,2541,332;s125_25_0,6,2632,331;s126_25_0,5,2647,328;s126_25_1,5,2649,328;s129_25_0,6,2684,332;s129_25_1,6,2685,332;s129_25_2,6,2683,334;s132_25_0,5,2723,332;s132_25_1,5,2721,333;s137_25_0,6,2784,335;s139_25_0,7,2813,333;s139_25_1,7,2811,332;s139_25_2,7,2815,332;s141_25_0,7,2836,333;s142_25_0,5,2852,328;s142_25_1,5,2854,328;s148_25_0,5,2930,334;s16_26_0,4,1214,345;s16_26_1,4,1213,346;s24_26_0,9,1320,346;s26_26_0,9,1341,342;s26_26_1,9,1339,341;s26_26_2,9,1343,341;s28_26_0,9,1372,344;s29_26_0,9,1382,347;s50_26_0,12,1660,344;s50_26_1,12,1659,342;s51_26_0,12,1671,345;s51_26_1,12,1672,346;s56_26_0,13,1734,347;s56_26_1,13,1732,347;s56_26_2,13,1735,346;s59_26_0,12,1772,343;s62_26_0,12,1810,343;s62_26_1,12,1808,344;s62_26_2,12,1810,341;s63_26_0,10,1827,346;s64_26_0,10,1836,342;s64_26_1,10,1838,342;s64_26_2,10,1834,343;s67_26_0,11,1874,342;s71_26_0,12,1926,344;s72_26_0,12,1944,348;s73_26_0,11,1956,344;s73_26_1,11,1956,342;s73_26_2,11,1957,345;s113_26_0,8,2473,347;s113_26_1,8,2471,348;s115_26_0,5,2500,347;s115_26_1,5,2499,346;s119_26_0,8,2553,344;s124_26_0,14,2615,348;s124_26_1,14,2613,347;s124_26_2,14,2617,348;s125_26_0,15,2632,345;s125_26_1,15,2630,346;s126_26_0,14,2647,346;s133_26_0,14,2739,347;s133_26_1,14,2737,346;s137_26_0,5,2791,345;s137_26_1,5,2790,344;s139_26_0,6,2817,345;s140_26_0,5,2825,341;s140_26_1,5,2825,342;s140_26_2,5,2823,340;s141_26_0,7,2842,346;s143_26_0,5,2868,345;s17_27_0,1,1224,354;s17_27_1,1,1226,353;s25_27_0,9,1329,361;s29_27_0,9,1387,360;s29_27_1,9,1388,361;s53_27_0,10,1698,358;s53_27_1,10,1697,357;s53_27_2,10,1700,358;s54_27_0,13,1709,359;s60_27_0,13,1784,360;s61_27_0,13,1802,356;s61_27_1,13,1801,355;s63_27_0,16,1823,361;s64_27_0,16,1839,356;s64_27_1,16,1837,355;s66_27_0,13,1865,360;s66_27_1,13,1866,360;s68_27_0,16,1893,359;s68_27_1,16,1892,360;s69_27_0,11,1902,355;s69_27_1,11,1904,356;s72_27_0,11,1943,359;s73_27_0,11,1957,359;s75_27_0,11,1981,358;s75_27_1,11,1981,360;s75_27_2,11,1980,357;s112_27_0,8,2461,357;s112_27_1,8,2462,356;s112_27_2,8,2461,359;s114_27_0,8,2491,354;s114_27_1,8,2491,356;s115_27_0,8,2501,357;s118_27_0,5,2541,358;s118_27_1,5,2542,359;s118_27_2,5,2539,357;s121_27_0,5,2580,360;s121_27_1,5,2582,361;s123_27_0,17,2606,360;s131_27_0,18,2711,361;s131_27_1,18,2711,359;s133_27_0,15,2733,359;s133_27_1,15,2733,360;s133_27_2,15,2733,357;s134_27_0,14,2745,354;s134_27_1,14,2746,353;s138_27_0,5,2804,360;s139_27_0,5,2816,359;s139_27_1,5,2815,357;s142_27_0,5,2851,360;s146_27_0,5,2901,358;s146_27_1,5,2903,357;s147_27_0,5,2921,356;s147_27_1,5,2919,356;s147_27_2,5,2922,355;s148_27_0,5,2931,360;s29_28_0,9,1380,374;s29_28_1,9,1379,372;s29_28_2,9,1382,374;s47_28_0,19,1621,373;s48_28_0,10,1629,373;s48_28_1,10,1627,373;s52_28_0,11,1685,373;s52_28_1,11,1685,374;s53_28_0,16,1697,372;s55_28_0,13,1722,372;s56_28_0,13,1738,372;s60_28_0,20,1788,372;s60_28_1,20,1786,373;s65_28_0,20,1850,370;s66_28_0,20,1868,372;s67_28_0,13,1881,374;s67_28_1,13,1879,374;s71_28_0,10,1928,370;s71_28_1,10,1930,371;s71_28_2,10,1926,371;s75_28_0,10,1982,368;s75_28_1,10,1984,368;s75_28_2,10,1980,368;s77_28_0,10,2004,371;s77_28_1,10,2002,372;s115_28_0,7,2501,373;s115_28_1,7,2500,372;s118_28_0,5,2540,368;s118_28_1,5,2539,366;s124_28_0,17,2615,369;s125_28_0,18,2633,372;s128_28_0,17,2669,370;s128_28_1,17,2668,370;s131_28_0,18,2711,373;s131_28_1,18,2712,374;s138_28_0,5,2802,372;s143_28_0,5,2865,370;s144_28_0,5,2876,374;s144_28_1,5,2877,373;s145_28_0,7,2891,370;s148_28_0,5,2929,373;s149_28_0,6,2947,373;s149_28_1,6,2948,375;s26_29_0,21,1342,385;s26_29_1,21,1340,383;s26_29_2,21,1344,384;s27_29_0,9,1355,387;s27_29_1,9,1356,385;s27_29_2,9,1357,388;s28_29_0,21,1374,384;s28_29_1,21,1375,383;s29_29_0,9,1381,381;s29_29_1,9,1380,383;s29_29_2,9,1380,380;s45_29_0,10,1593,384;s45_29_1,10,1594,383;s45_29_2,10,1593,386;s46_29_0,11,1607,387;s47_29_0,10,1615,381;s47_29_1,10,1613,381;s49_29_0,10,1640,387;s49_29_1,10,1639,386;s49_29_2,10,1642,387;s70_29_0,11,1917,387;s70_29_1,11,1919,387;s77_29_0,10,2004,384;s111_29_0,5,2453,383;s112_29_0,5,2466,386;s113_29_0,5,2475,384;s113_29_1,5,2473,383;s113_29_2,5,2477,383;s115_29_0,7,2501,386;s115_29_1,7,2502,388;s118_29_0,7,2542,387;s119_29_0,5,2555,385;s120_29_0,7,2563,383;s120_29_1,7,2565,383;s122_29_0,15,2590,384;s123_29_0,18,2608,386;s123_29_1,18,2607,385;s124_29_0,18,2616,386;s138_29_0,7,2799,381;s140_29_0,5,2829,385;s140_29_1,5,2831,384;s140_29_2,5,2829,386;s141_29_0,6,2841,386;s143_29_0,5,2863,384;s145_29_0,6,2890,383;s43_30_0,10,1568,396;s43_30_1,10,1570,397;s45_30_0,10,1590,394;s46_30_0,10,1601,398;s49_30_0,10,1646,398;s50_30_0,11,1660,396;s50_30_1,11,1662,395;s51_30_0,11,1668,400;s51_30_1,11,1667,402;s52_30_0,11,1685,399;s53_30_0,20,1694,398;s71_30_0,10,1928,398;s71_30_1,10,1927,396;s73_30_0,12,1953,395;s73_30_1,12,1953,393;s75_30_0,12,1985,399;s77_30_0,11,2007,399;s77_30_1,11,2005,398;s80_30_0,19,2045,397;s80_30_1,19,2043,396;s80_30_2,19,2047,397;s111_30_0,5,2446,399;s111_30_1,5,2448,399;s111_30_2,5,2445,401;s112_30_0,7,2462,396;s112_30_1,7,2461,396;s113_30_0,6,2478,398;s117_30_0,5,2531,400;s121_30_0,7,2583,396;s121_30_1,7,2583,398;s122_30_0,7,2589,399;s124_30_0,18,2619,399;s124_30_1,18,2618,397;s140_30_0,7,2825,393;s140_30_1,7,2827,393;s141_30_0,7,2838,394;s144_30_0,7,2880,396;s144_30_1,7,2879,394;s144_30_2,7,2881,397;s145_30_0,5,2888,400;s145_30_1,5,2890,400;s147_30_0,5,2918,398;s148_30_0,6,2929,394;s148_30_1,6,2927,393;s148_30_2,6,2930,394;s43_31_0,11,1569,406;s43_31_1,11,1569,407;s43_31_2,11,1568,405;s46_31_0,10,1601,412;s47_31_0,11,1618,413;s47_31_1,11,1618,411;s48_31_0,10,1634,410;s49_31_0,19,1644,412;s50_31_0,10,1656,412;s50_31_1,10,1657,412;s51_31_0,11,1672,410;s51_31_1,11,1674,410;s51_31_2,11,1671,411;s71_31_0,12,1931,411;s71_31_1,12,1933,412;s71_31_2,12,1930,412;s75_31_0,10,1982,411;s77_31_0,11,2005,410;s77_31_1,11,2003,409;s81_31_0,22,2060,412;s81_31_1,22,2058,413;s81_31_2,22,2061,411;s112_31_0,5,2464,411;s112_31_1,5,2462,411;s113_31_0,5,2478,410;s113_31_1,5,2477,411;s115_31_0,6,2499,407;s121_31_0,6,2582,413;s121_31_1,6,2582,414;s122_31_0,6,2589,410;s122_31_1,6,2587,409;s123_31_0,15,2605,413;s123_31_1,15,2603,412;s135_31_0,17,2760,406;s135_31_1,17,2761,407;s137_31_0,14,2787,409;s139_31_0,5,2812,408;s139_31_1,5,2813,409;s142_31_0,7,2850,412;s144_31_0,5,2882,407;s145_31_0,7,2893,412;s148_31_0,7,2928,410;s148_31_1,7,2926,410;s44_32_0,10,1581,424;s44_32_1,10,1581,426;s44_32_2,10,1580,423;s46_32_0,19,1607,426;s46_32_1,19,1605,426;s47_32_0,10,1619,421;s48_32_0,10,1628,425;s48_32_1,10,1626,426;s48_32_2,10,1627,424;s49_32_0,19,1646,424;s50_32_0,11,1653,422;s50_32_1,11,1653,421;s52_32_0,11,1682,424;s52_32_1,11,1683,422;s52_32_2,11,1682,425;s54_32_0,20,1709,426;s68_32_0,13,1893,425;s68_32_1,13,1892,426;s68_32_2,13,1893,424;s70_32_0,10,1916,422;s70_32_1,10,1918,423;s74_32_0,11,1965,425;s75_32_0,10,1981,424;s76_32_0,10,1992,424;s77_32_0,19,2010,423;s78_32_0,22,2023,421;s78_32_1,22,2021,422;s113_32_0,6,2477,423;s113_32_1,6,2478,422;s114_32_0,5,2491,424;s114_32_1,5,2492,425;s118_32_0,6,2539,424;s119_32_0,6,2555,425;s119_32_1,6,2554,423;s119_32_2,6,2557,425;s122_32_0,14,2596,422;s122_32_1,14,2596,421;s138_32_0,7,2804,423;s142_32_0,6,2853,423;s142_32_1,6,2851,423;s146_32_0,6,2902,419;s147_32_0,6,2915,424;s147_32_1,6,2915,423;s149_32_0,5,2945,422;s149_32_1,5,2944,421;s10_33_0,23,1140,438;s13_33_0,3,1178,437;s13_33_1,3,1177,436;s13_33_2,3,1180,436;s15_33_0,3,1198,436;s15_33_1,3,1200,436;s45_33_0,10,1591,432;s45_33_1,10,1590,434;s48_33_0,10,1628,439;s48_33_1,10,1630,440;s48_33_2,10,1626,439;s51_33_0,11,1672,438;s54_33_0,20,1711,439;s54_33_1,20,1713,438;s68_33_0,13,1891,432;s72_33_0,10,1941,436;s75_33_0,12,1985,436;s80_33_0,19,2045,438;s83_33_0,22,2084,438;s111_33_0,7,2449,432;s111_33_1,7,2451,432;s113_33_0,6,2479,432;s115_33_0,5,2500,436;s121_33_0,7,2576,435;s122_33_0,14,2590,438;s122_33_1,14,2591,437;s137_33_0,15,2785,437;s137_33_1,15,2783,436;s144_33_0,23,2877,433;s150_33_0,5,2959,435;s150_33_1,5,2960,437;s9_34_0,3,1120,451;s9_34_1,3,1118,452;s9_34_2,3,1120,450;s14_34_0,24,1188,449;s14_34_1,24,1189,447;s14_34_2,24,1188,450;s15_34_0,24,1200,451;s17_34_0,3,1227,449;s18_34_0,3,1237,449;s43_34_0,10,1568,452;s43_34_1,10,1566,452;s50_34_0,19,1654,452;s50_34_1,19,1655,453;s51_34_0,11,1673,449;s51_34_1,11,1671,448;s51_34_2,11,1675,448;s53_34_0,20,1694,448;s53_34_1,20,1695,449;s53_34_2,20,1692,448;s70_34_0,20,1913,452;s70_34_1,20,1914,453;s71_34_0,12,1928,449;s71_34_1,12,1926,450;s71_34_2,12,1929,448;s73_34_0,10,1956,445;s73_34_1,10,1956,443;s73_34_2,10,1958,446;s79_34_0,19,2035,451;s79_34_1,19,2034,450;s83_34_0,19,2087,449;s83_34_1,19,2086,448;s85_34_0,22,2112,450;s85_34_1,22,2113,451;s115_34_0,7,2499,445;s115_34_1,7,2501,444;s115_34_2,7,2499,447;s117_34_0,7,2525,449;s117_34_1,7,2527,450;s119_34_0,5,2552,451;s119_34_1,5,2552,450;s119_34_2,5,2554,452;s121_34_0,7,2583,445;s121_34_1,7,2583,447;s121_34_2,7,2581,445;s123_34_0,14,2602,449;s123_34_1,14,2602,451;s123_34_2,14,2601,448;s135_34_0,18,2760,445;s135_34_1,18,2759,444;s137_34_0,15,2787,449;s137_34_1,15,2788,451;s141_34_0,25,2838,451;s141_34_1,25,2840,452;s146_34_0,25,2904,448;s146_34_1,25,2906,448;s147_34_0,9,2917,451;s8_35_0,24,1110,464;s8_35_1,24,1110,462;s8_35_2,24,1111,465;s11_35_0,23,1152,463;s11_35_1,23,1151,465;s12_35_0,3,1163,458;s44_35_0,11,1580,461;s44_35_1,11,1581,459;s46_35_0,19,1607,464;s46_35_1,19,1608,465;s51_35_0,11,1672,460;s54_35_0,13,1712,464;s73_35_0,11,1955,460;s73_35_1,11,1957,460;s77_35_0,22,2008,461;s80_35_0,22,2047,458;s80_35_1,22,2047,456;s80_35_2,22,2049,458;s83_35_0,19,2086,459;s86_35_0,19,2122,461;s86_35_1,19,2120,461;s87_35_0,22,2140,462;s87_35_1,22,2142,462;s112_35_0,6,2465,462;s113_35_0,5,2472,462;s113_35_1,5,2470,461;s114_35_0,3,2490,461;s117_35_0,6,2525,458;s120_35_0,5,2570,464;s120_35_1,5,2568,465;s138_35_0,7,2802,462;s138_35_1,7,2800,461;s139_35_0,23,2813,465;s139_35_1,23,2811,465;s140_35_0,23,2826,464;s140_35_1,23,2828,465;s144_35_0,25,2878,463;s144_35_1,25,2876,462;s146_35_0,9,2902,465;s146_35_1,9,2903,463;s146_35_2,9,2902,466;s7_36_0,23,1099,476;s9_36_0,3,1127,477;s10_36_0,24,1139,476;s10_36_1,24,1140,477;s14_36_0,24,1189,476;s14_36_1,24,1187,476;s14_36_2,24,1190,475;s16_36_0,3,1218,478;s20_36_0,24,1266,474;s48_36_0,10,1630,474;s48_36_1,10,1628,473;s54_36_0,13,1707,476;s75_36_0,10,1978,476;s76_36_0,22,1995,474;s76_36_1,22,1995,475;s76_36_2,22,1995,472;s79_36_0,19,2033,476;s83_36_0,22,2086,473;s83_36_1,22,2086,472;s83_36_2,22,2087,474;s84_36_0,19,2099,476;s86_36_0,19,2123,476;s86_36_1,19,2123,475;s86_36_2,19,2125,477;s116_36_0,24,2513,472;s116_36_1,24,2513,474;s119_36_0,3,2557,478;s119_36_1,3,2559,478;s123_36_0,15,2608,477;s124_36_0,18,2619,476;s124_36_1,18,2621,477;s135_36_0,18,2761,471;s136_36_0,14,2775,472;s140_36_0,25,2826,473;s143_36_0,23,2868,475;s143_36_1,23,2869,475;s145_36_0,23,2888,477;s145_36_1,23,2886,477;s145_36_2,23,2889,475;s146_36_0,25,2905,474;s146_36_1,25,2906,472;s8_37_0,24,1112,487;s9_37_0,24,1122,484;s9_37_1,24,1123,483;s10_37_0,23,1138,488;s14_37_0,23,1189,490;s14_37_1,23,1187,489;s15_37_0,3,1199,491;s15_37_1,3,1198,493;s16_37_0,3,1212,490;s18_37_0,24,1239,488;s18_37_1,24,1241,488;s18_37_2,24,1239,490;s45_37_0,11,1589,487;s46_37_0,11,1605,488;s47_37_0,19,1618,486;s47_37_1,19,1617,485;s52_37_0,10,1685,490;s68_37_0,13,1893,487;s68_37_1,13,1893,489;s68_37_2,13,1891,487;s69_37_0,20,1901,491;s69_37_1,20,1899,491;s69_37_2,20,1903,490;s75_37_0,12,1985,490;s75_37_1,12,1987,490;s75_37_2,12,1984,491;s76_37_0,19,1997,485;s78_37_0,19,2019,491;s79_37_0,22,2036,489;s83_37_0,22,2085,487;s83_37_1,22,2087,487;s84_37_0,19,2098,484;s84_37_1,19,2096,482;s84_37_2,19,2100,484;s85_37_0,22,2111,489;s85_37_1,22,2112,488;s85_37_2,22,2112,491;s87_37_0,22,2139,490;s87_37_1,22,2140,489;s115_37_0,24,2499,484;s116_37_0,3,2511,490;s116_37_1,3,2509,490;s122_37_0,26,2596,487;s122_37_1,26,2595,489;s122_37_2,26,2595,486;s125_37_0,17,2631,488;s125_37_1,17,2633,489;s132_37_0,14,2720,491;s132_37_1,14,2720,492;s142_37_0,25,2855,489;s145_37_0,25,2890,490;s146_37_0,9,2904,489;s146_37_1,9,2905,487;s146_37_2,9,2906,490;s5_38_0,24,1069,502;s5_38_1,24,1071,502;s8_38_0,3,1114,501;s12_38_0,23,1161,503;s12_38_1,23,1159,503;s12_38_2,23,1162,501;s14_38_0,23,1187,503;s14_38_1,23,1185,502;s15_38_0,24,1198,503;s15_38_1,24,1197,505;s19_38_0,3,1257,504;s19_38_1,3,1256,503;s19_38_2,3,1259,504;s20_38_0,3,1266,502;s20_38_1,3,1266,501;s44_38_0,10,1580,501;s44_38_1,10,1578,501;s48_38_0,10,1627,502;s48_38_1,10,1625,503;s51_38_0,10,1673,501;s52_38_0,10,1683,503;s54_38_0,20,1711,504;s68_38_0,20,1890,504;s68_38_1,20,1892,503;s68_38_2,20,1889,505;s69_38_0,20,1905,503;s70_38_0,13,1914,500;s70_38_1,13,1913,499;s70_38_2,13,1916,499;s73_38_0,11,1955,500;s73_38_1,11,1955,498;s77_38_0,22,2009,501;s77_38_1,22,2007,500;s78_38_0,19,2019,501;s78_38_1,19,2019,502;s79_38_0,19,2032,501;s79_38_1,19,2033,500;s80_38_0,22,2047,504;s81_38_0,22,2058,501;s81_38_1,22,2057,500;s84_38_0,19,2100,501;s86_38_0,22,2124,500;s86_38_1,22,2122,500;s89_38_0,19,2163,501;s123_38_0,26,2605,502;s127_38_0,17,2660,500;s127_38_1,17,2661,501;s128_38_0,15,2672,503;s128_38_1,15,2670,504;s132_38_0,17,2725,502;s133_38_0,15,2734,501;s135_38_0,14,2761,501;s135_38_1,14,2762,502;s139_38_0,23,2812,503;s139_38_1,23,2811,502;s141_38_0,23,2839,500;s141_38_1,23,2839,502;s142_38_0,23,2855,500;s143_38_0,25,2862,503;s145_38_0,9,2889,501;s145_38_1,9,2891,501;s145_38_2,9,2888,503;s147_38_0,25,2919,504;s148_38_0,25,2928,504;s148_38_1,25,2928,503;s149_38_0,25,2942,501;s149_38_1,25,2944,502;s14_39_0,3,1192,510;s20_39_0,24,1267,514;s20_39_1,24,1267,513;s46_39_0,10,1607,515;s47_39_0,10,1620,517;s48_39_0,19,1632,514;s48_39_1,19,1634,514;s48_39_2,19,1631,515;s53_39_0,16,1696,515;s55_39_0,13,1719,517;s57_39_0,13,1749,514;s57_39_1,13,1748,515;s58_39_0,20,1758,517;s58_39_1,20,1756,517;s58_39_2,20,1759,516;s64_39_0,20,1837,515;s65_39_0,13,1853,515;s65_39_1,13,1855,516;s71_39_0,12,1930,517;s74_39_0,11,1970,516;s74_39_1,11,1971,517;s76_39_0,19,1991,514;s83_39_0,19,2088,513;s84_39_0,19,2099,510;s87_39_0,19,2135,516;s87_39_1,19,2133,517;s115_39_0,24,2499,516;s115_39_1,24,2499,514;s116_39_0,24,2514,510;s117_39_0,24,2524,512;s117_39_1,24,2526,512;s119_39_0,24,2551,516;s120_39_0,3,2564,512;s120_39_1,3,2565,512;s121_39_0,24,2581,515;s121_39_1,24,2583,515;s123_39_0,3,2606,515;s124_39_0,27,2615,513;s124_39_1,27,2614,512;s125_39_0,15,2634,513;s125_39_1,15,2634,515;s125_39_2,15,2632,513;s126_39_0,15,2648,516;s128_39_0,14,2669,513;s128_39_1,14,2670,515;s128_39_2,14,2667,513;s129_39_0,14,2680,516;s130_39_0,15,2699,511;s134_39_0,14,2748,515;s134_39_1,14,2746,514;s134_39_2,14,2749,514;s136_39_0,7,2774,510;s136_39_1,7,2775,511;s136_39_2,7,2772,509;s137_39_0,25,2790,517;s146_39_0,23,2908,514;s146_39_1,23,2908,516;s147_39_0,9,2919,515;s148_39_0,25,2933,514;s148_39_1,25,2934,514;s148_39_2,25,2931,515;s8_40_0,23,1108,529;s11_40_0,24,1153,528;s11_40_1,24,1153,527;s11_40_2,24,1154,530;s12_40_0,24,1160,528;s15_40_0,3,1204,528;s15_40_1,3,1202,527;s15_40_2,3,1206,528;s16_40_0,3,1211,529;s17_40_0,23,1226,528;s20_40_0,24,1266,527;s49_40_0,10,1645,530;s52_40_0,11,1682,527;s52_40_1,11,1684,527;s54_40_0,13,1706,530;s54_40_1,13,1708,529;s54_40_2,13,1706,532;s58_40_0,16,1759,526;s58_40_1,16,1758,525;s58_40_2,16,1760,527;s59_40_0,13,1772,528;s59_40_1,13,1774,529;s59_40_2,13,1771,529;s61_40_0,16,1800,530;s61_40_1,16,1799,528;s61_40_2,16,1801,531;s66_40_0,16,1868,528;s67_40_0,16,1877,529;s67_40_1,16,1875,530;s69_40_0,12,1907,529;s70_40_0,10,1920,524;s72_40_0,12,1945,525;s74_40_0,11,1970,527;s74_40_1,11,1972,528;s75_40_0,22,1985,530;s75_40_1,22,1985,528;s76_40_0,19,1997,530;s80_40_0,19,2046,530;s80_40_1,19,2044,530;s81_40_0,22,2059,526;s81_40_1,22,2059,524;s81_40_2,22,2060,527;s86_40_0,19,2123,525;s113_40_0,3,2479,527;s113_40_1,3,2481,528;s118_40_0,24,2541,527;s118_40_1,24,2539,526;s119_40_0,3,2550,528;s119_40_1,3,2551,527;s119_40_2,3,2550,530;s127_40_0,5,2655,526;s127_40_1,5,2655,525;s128_40_0,7,2667,528;s128_40_1,7,2666,527;s129_40_0,5,2686,526;s132_40_0,6,2726,529;s133_40_0,7,2734,528;s133_40_1,7,2734,526;s139_40_0,9,2813,528;s143_40_0,23,2868,527;s146_40_0,9,2905,524;s146_40_1,9,2907,524;s146_40_2,9,2904,524;s8_41_0,23,1111,542;s8_41_1,23,1113,542;s10_41_0,24,1137,542;s12_41_0,23,1161,543;s17_41_0,3,1225,541;s49_41_0,19,1647,542;s49_41_1,19,1646,541;s51_41_0,11,1669,539;s51_41_1,11,1669,541;s59_41_0,20,1771,541;s59_41_1,20,1773,540;s61_41_0,11,1796,542;s61_41_1,11,1795,540;s61_41_2,11,1798,542;s62_41_0,16,1813,541;s63_41_0,12,1829,542;s63_41_1,12,1827,542;s65_41_0,20,1852,539;s68_41_0,12,1893,542;s68_41_1,12,1892,541;s68_41_2,12,1895,542;s70_41_0,12,1914,537;s71_41_0,12,1931,539;s75_41_0,19,1984,536;s78_41_0,22,2017,539;s78_41_1,22,2018,537;s78_41_2,22,2017,540;s79_41_0,22,2036,541;s79_41_1,22,2036,542;s83_41_0,22,2088,537;s84_41_0,19,2100,540;s114_41_0,24,2490,540;s114_41_1,24,2492,539;s117_41_0,24,2525,541;s121_41_0,3,2577,538;s121_41_1,3,2578,540;s124_41_0,5,2621,540;s126_41_0,7,2646,540;s126_41_1,7,2644,540;s130_41_0,7,2700,539;s131_41_0,5,2711,543;s132_41_0,7,2722,542;s132_41_1,7,2721,541;s135_41_0,5,2759,539;s135_41_1,5,2758,540;s139_41_0,9,2817,536;s139_41_1,9,2818,537;s141_41_0,25,2842,541;s141_41_1,25,2842,542;s141_41_2,25,2841,540;s7_42_0,3,1100,556;s7_42_1,3,1100,554;s9_42_0,24,1127,555;s9_42_1,24,1129,556;s9_42_2,24,1125,555;s10_42_0,23,1134,555;s12_42_0,3,1163,553;s12_42_1,3,1164,554;s15_42_0,23,1199,554;s17_42_0,24,1226,554;s17_42_1,24,1224,554;s18_42_0,3,1240,554;s47_42_0,11,1618,555;s48_42_0,10,1632,554;s48_42_1,10,1634,553;s50_42_0,11,1654,555;s53_42_0,11,1695,555;s55_42_0,11,1721,549;s55_42_1,11,1721,550;s56_42_0,12,1735,554;s56_42_1,12,1737,554;s56_42_2,12,1734,555;s61_42_0,12,1798,553;s61_42_1,12,1798,552;s61_42_2,12,1799,554;s63_42_0,10,1827,554;s74_42_0,22,1967,556;s74_42_1,22,1969,555;s75_42_0,22,1984,554;s76_42_0,19,1993,552;s76_42_1,19,1994,550;s76_42_2,19,1993,553;s79_42_0,22,2034,554;s82_42_0,22,2069,552;s84_42_0,19,2095,556;s84_42_1,19,2096,554;s84_42_2,19,2095,557;s86_42_0,22,2126,555;s86_42_1,22,2126,557;s87_42_0,19,2139,553;s114_42_0,24,2492,555;s114_42_1,24,2493,553;s114_42_2,24,2493,556;s115_42_0,3,2505,555;s115_42_1,3,2504,553;s116_42_0,24,2516,550;s116_42_1,24,2514,550;s118_42_0,3,2542,552;s118_42_1,3,2543,551;s119_42_0,24,2556,554;s119_42_1,24,2555,554;s119_42_2,24,2558,553;s120_42_0,24,2568,550;s120_42_1,24,2567,549;s123_42_0,3,2602,552;s130_42_0,7,2694,556;s130_42_1,7,2692,556;s130_42_2,7,2696,555;s137_42_0,9,2788,555;s137_42_1,9,2789,556;s142_42_0,23,2849,554;s142_42_1,23,2848,555;s142_42_2,23,2849,552;s7_43_0,23,1101,567;s7_43_1,23,1102,568;s9_43_0,24,1123,565;s9_43_1,24,1122,567;s13_43_0,24,1179,565;s13_43_1,24,1178,564;s17_43_0,23,1224,567;s46_43_0,10,1606,569;s46_43_1,10,1608,569;s49_43_0,11,1643,566;s49_43_1,11,1641,565;s49_43_2,11,1645,565;s52_43_0,10,1685,567;s60_43_0,10,1783,562;s62_43_0,10,1811,567;s62_43_1,10,1813,566;s65_43_0,12,1850,566;s66_43_0,10,1863,564;s66_43_1,10,1864,564;s67_43_0,12,1875,569;s67_43_1,12,1873,569;s68_43_0,11,1887,562;s68_43_1,11,1886,561;s68_43_2,11,1889,562;s69_43_0,11,1903,569;s70_43_0,12,1919,565;s70_43_1,12,1921,566;s71_43_0,11,1926,566;s71_43_1,11,1925,565;s71_43_2,11,1928,566;s73_43_0,11,1958,564;s74_43_0,19,1970,565;s74_43_1,19,1968,564;s74_43_2,19,1971,565;s75_43_0,19,1982,568;s75_43_1,19,1982,570;s77_43_0,22,2005,567;s80_43_0,19,2046,562;s80_43_1,19,2044,562;s80_43_2,19,2046,560;s81_43_0,19,2062,566;s83_43_0,19,2088,562;s83_43_1,19,2086,561;s84_43_0,22,2096,567;s115_43_0,24,2498,565;s115_43_1,24,2498,564;s115_43_2,24,2500,566;s116_43_0,3,2511,564;s116_43_1,3,2512,565;s118_43_0,24,2543,568;s118_43_1,24,2543,570;s119_43_0,24,2552,566;s119_43_1,24,2552,568;s120_43_0,24,2567,562;s121_43_0,3,2577,564;s122_43_0,3,2592,566;s125_43_0,6,2630,568;s126_43_0,5,2647,567;s126_43_1,5,2648,566;s126_43_2,5,2647,569;s127_43_0,7,2657,566;s128_43_0,5,2673,568;s132_43_0,5,2721,568;s132_43_1,5,2720,567;s132_43_2,5,2723,568;s134_43_0,23,2752,567;s134_43_1,23,2751,566;s134_43_2,23,2754,566;s135_43_0,9,2764,566;s137_43_0,25,2790,567;s137_43_1,25,2790,569;s141_43_0,23,2842,567;s142_43_0,23,2853,566;s142_43_1,23,2853,568;s142_43_2,23,2851,566;s10_44_0,23,1137,581;s17_44_0,24,1225,578;s17_44_1,24,1226,577;s46_44_0,11,1605,581;s47_44_0,10,1616,576;s47_44_1,10,1618,576;s48_44_0,11,1628,579;s59_44_0,10,1770,578;s59_44_1,10,1768,579;s59_44_2,10,1771,577;s61_44_0,10,1803,580;s61_44_1,10,1805,580;s61_44_2,10,1802,581;s62_44_0,12,1813,580;s64_44_0,11,1839,580;s64_44_1,11,1840,580;s64_44_2,11,1838,582;s66_44_0,11,1866,575;s66_44_1,11,1865,573;s66_44_2,11,1868,576;s75_44_0,19,1979,579;s75_44_1,19,1981,580;s77_44_0,22,2004,579;s77_44_1,22,2003,577;s77_44_2,22,2006,579;s81_44_0,19,2058,576;s81_44_1,19,2059,574;s81_44_2,19,2058,577;s115_44_0,3,2500,581;s115_44_1,3,2498,581;s125_44_0,7,2629,578;s131_44_0,5,2707,576;s138_44_0,25,2798,576;s12_45_0,23,1161,594;s12_45_1,23,1159,595;s12_45_2,23,1162,593;s13_45_0,23,1178,590;s13_45_1,23,1178,592;s13_45_2,23,1176,590;s65_45_0,11,1854,592;s77_45_0,19,2006,591;s77_45_1,19,2005,590;s104_45_0,28,2362,594;s104_45_1,28,2363,596;s104_45_2,28,2360,594;s105_45_0,28,2373,595;s105_45_1,28,2373,594;s105_45_2,28,2375,596;s126_45_0,7,2646,593;s130_45_0,7,2694,594;s130_45_1,7,2695,593;s132_45_0,7,2719,595;s132_45_1,7,2719,597;s132_45_2,7,2719,594;s59_46_0,12,1771,601;s59_46_1,12,1771,603;s103_46_0,28,2347,606;s103_46_1,28,2348,605;s103_46_2,28,2346,607;s105_46_0,29,2370,605;s128_46_0,5,2670,605;s130_46_0,7,2694,605;s130_46_1,7,2696,605;s100_50_0,28,2303,659;s100_50_1,28,2301,659;s102_50_0,26,2335,654;s102_50_1,26,2334,655;s117_50_0,30,2528,656;s117_50_1,30,2528,658;s117_50_2,30,2526,655;s119_50_0,31,2550,656;s120_50_0,32,2567,657;s97_51_0,28,2271,666;s98_51_0,26,2277,672;s119_51_0,32,2557,666;s47_52_0,33,1615,685;s47_52_1,33,1616,684;s95_52_0,29,2243,684;s96_52_0,26,2253,683;s96_52_1,26,2251,684;s100_52_0,26,2305,685;s101_52_0,26,2321,685;s101_52_1,26,2321,687;s102_52_0,29,2329,684;s102_52_1,29,2327,685;s114_52_0,34,2490,685;s115_52_0,30,2501,685;s115_52_1,30,2500,684;s115_52_2,30,2503,685;s46_53_0,33,1608,698;s47_53_0,35,1620,696;s48_53_0,33,1631,698;s48_53_1,33,1632,700;s50_53_0,35,1656,696;s51_53_0,35,1666,696;s51_53_1,35,1666,697;s54_53_0,36,1711,698;s54_53_1,36,1710,699;s97_53_0,28,2270,699;s108_53_0,30,2410,697;s108_53_1,30,2408,697;s112_53_0,30,2462,697;s114_53_0,30,2486,698;s116_53_0,34,2515,696;s116_53_1,34,2517,695;s125_53_0,37,2635,692;s126_53_0,37,2648,699;s126_53_1,37,2648,698;s18_54_0,32,1237,707;s18_54_1,32,1235,707;s19_54_0,2,1253,712;s25_54_0,2,1330,711;s25_54_1,2,1330,712;s40_54_0,2,1528,710;s42_54_0,2,1553,706;s44_54_0,2,1579,708;s44_54_1,2,1577,708;s47_54_0,33,1619,711;s47_54_1,33,1619,713;s54_54_0,36,1709,711;s59_54_0,38,1776,712;s92_54_0,28,2203,709;s97_54_0,29,2268,712;s107_54_0,34,2395,710;s107_54_1,34,2396,711;s107_54_2,34,2393,710;s108_54_0,30,2410,706;s109_54_0,34,2426,706;s109_54_1,34,2425,706;s109_54_2,34,2428,705;s110_54_0,37,2435,708;s110_54_1,37,2435,709;s114_54_0,34,2485,705;s115_54_0,34,2504,708;s115_54_1,34,2505,707;s117_54_0,31,2530,711;s117_54_1,31,2530,709;s117_54_2,31,2532,712;s118_54_0,37,2543,707;s118_54_1,37,2543,705;s118_54_2,37,2544,708;s119_54_0,32,2550,711;s119_54_1,32,2548,710;s119_54_2,32,2551,710;s123_54_0,32,2605,712;s124_54_0,31,2617,706;s126_54_0,31,2647,706;s126_54_1,31,2646,704;s127_54_0,32,2658,709;s127_54_1,32,2659,710;s11_55_0,26,1151,724;s11_55_1,26,1151,723;s13_55_0,26,1176,723;s13_55_1,26,1178,724;s13_55_2,26,1175,724;s14_55_0,39,1190,721;s14_55_1,39,1191,722;s15_55_0,32,1202,723;s18_55_0,26,1237,718;s18_55_1,26,1238,716;s19_55_0,39,1253,722;s19_55_1,39,1252,721;s20_55_0,32,1264,721;s20_55_1,32,1262,721;s23_55_0,26,1303,725;s23_55_1,26,1301,725;s37_55_0,2,1485,722;s39_55_0,33,1510,723;s40_55_0,33,1527,723;s40_55_1,33,1528,722;s40_55_2,33,1528,725;s41_55_0,2,1541,718;s41_55_1,2,1540,719;s42_55_0,2,1554,721;s42_55_1,2,1555,720;s43_55_0,33,1566,723;s43_55_1,33,1567,721;s46_55_0,33,1604,718;s48_55_0,33,1633,724;s48_55_1,33,1634,725;s52_55_0,33,1681,725;s52_55_1,33,1679,725;s52_55_2,33,1682,723;s53_55_0,38,1698,719;s54_55_0,38,1710,725;s54_55_1,38,1712,724;s54_55_2,38,1709,726;s57_55_0,38,1749,722;s57_55_1,38,1750,721;s57_55_2,38,1748,723;s59_55_0,35,1776,723;s75_55_0,5,1981,725;s75_55_1,5,1983,725;s89_55_0,29,2165,723;s91_55_0,26,2189,722;s91_55_1,26,2191,723;s91_55_2,26,2187,723;s93_55_0,29,2216,724;s93_55_1,29,2215,726;s93_55_2,29,2215,723;s107_55_0,34,2395,724;s107_55_1,34,2395,726;s109_55_0,34,2425,718;s114_55_0,40,2486,722;s114_55_1,40,2485,721;s117_55_0,31,2526,723;s117_55_1,31,2524,722;s120_55_0,15,2565,721;s120_55_1,15,2567,721;s120_55_2,15,2564,723;s121_55_0,31,2582,724;s121_55_1,31,2583,722;s121_55_2,31,2583,725;s124_55_0,32,2615,725;s126_55_0,31,2648,720;s126_55_1,31,2649,718;s127_55_0,31,2659,723;s10_56_0,32,1138,733;s11_56_0,32,1149,734;s12_56_0,32,1165,735;s12_56_1,32,1164,734;s13_56_0,39,1176,731;s15_56_0,26,1202,735;s15_56_1,26,1204,734;s16_56_0,32,1216,738;s16_56_1,32,1217,739;s17_56_0,26,1226,731;s18_56_0,32,1244,734;s18_56_1,32,1245,733;s20_56_0,39,1264,732;s20_56_1,39,1265,731;s20_56_2,39,1263,734;s26_56_0,2,1347,734;s35_56_0,2,1464,737;s38_56_0,2,1499,734;s38_56_1,2,1497,734;s40_56_0,2,1528,738;s40_56_1,2,1529,739;s41_56_0,33,1537,733;s45_56_0,33,1593,737;s45_56_1,33,1595,737;s47_56_0,33,1616,737;s47_56_1,33,1617,736;s48_56_0,35,1628,735;s52_56_0,33,1684,734;s52_56_1,33,1684,735;s53_56_0,35,1697,733;s53_56_1,35,1699,733;s53_56_2,35,1696,733;s54_56_0,35,1709,735;s54_56_1,35,1710,734;s54_56_2,35,1710,737;s55_56_0,33,1724,737;s55_56_1,33,1722,737;s55_56_2,33,1725,736;s56_56_0,35,1736,736;s57_56_0,35,1749,737;s57_56_1,35,1750,736;s59_56_0,35,1773,738;s60_56_0,35,1789,736;s61_56_0,41,1797,736;s61_56_1,41,1795,737;s69_56_0,31,1902,733;s70_56_0,35,1915,736;s70_56_1,35,1913,737;s71_56_0,31,1926,737;s71_56_1,31,1926,738;s71_56_2,31,1924,736;s73_56_0,42,1959,736;s75_56_0,42,1979,734;s75_56_1,42,1980,733;s89_56_0,28,2164,734;s91_56_0,29,2190,736;s91_56_1,29,2189,738;s93_56_0,28,2217,737;s94_56_0,28,2229,736;s94_56_1,28,2228,736;s94_56_2,28,2231,735;s95_56_0,29,2243,736;s95_56_1,29,2242,737;s99_56_0,28,2296,737;s99_56_1,28,2296,739;s100_56_0,28,2303,731;s100_56_1,28,2304,732;s107_56_0,37,2401,736;s107_56_1,37,2401,737;s108_56_0,34,2407,737;s110_56_0,40,2434,733;s114_56_0,40,2490,738;s114_56_1,40,2490,737;s116_56_0,15,2512,736;s116_56_1,15,2512,735;s119_56_0,31,2553,731;s119_56_1,31,2553,729;s120_56_0,31,2565,737;s123_56_0,31,2607,731;s123_56_1,31,2608,730;s123_56_2,31,2607,732;s128_56_0,37,2674,735;s128_56_1,37,2672,736;s129_56_0,31,2684,737;s7_57_0,26,1099,750;s7_57_1,26,1097,751;s7_57_2,26,1098,749;s8_57_0,32,1110,749;s12_57_0,32,1165,749;s12_57_1,32,1164,748;s13_57_0,32,1175,751;s14_57_0,26,1189,748;s14_57_1,26,1187,748;s16_57_0,39,1213,751;s16_57_1,39,1214,752;s17_57_0,26,1231,749;s17_57_1,26,1232,751;s19_57_0,32,1252,748;s20_57_0,39,1265,750;s20_57_1,39,1263,749;s20_57_2,39,1267,749;s21_57_0,39,1277,751;s21_57_1,39,1277,752;s22_57_0,39,1296,749;s22_57_1,39,1296,751;s24_57_0,32,1322,750;s24_57_1,32,1321,749;s25_57_0,2,1333,747;s25_57_1,2,1334,748;s40_57_0,2,1527,746;s40_57_1,2,1528,746;s41_57_0,2,1542,748;s42_57_0,2,1555,751;s42_57_1,2,1556,752;s42_57_2,2,1553,751;s44_57_0,2,1576,750;s44_57_1,2,1574,751;s45_57_0,33,1590,746;s45_57_1,33,1591,745;s46_57_0,35,1604,748;s46_57_1,35,1605,750;s46_57_2,35,1602,748;s50_57_0,35,1655,744;s51_57_0,35,1669,749;s53_57_0,35,1699,749;s53_57_1,35,1701,748;s53_57_2,35,1698,750;s58_57_0,33,1757,744;s58_57_1,33,1759,744;s60_57_0,33,1786,748;s60_57_1,33,1784,747;s62_57_0,31,1810,749;s62_57_1,31,1811,750;s62_57_2,31,1809,748;s69_57_0,35,1903,750;s69_57_1,35,1905,751;s69_57_2,35,1901,751;s71_57_0,42,1932,749;s72_57_0,42,1941,750;s72_57_1,42,1939,749;s82_57_0,26,2072,748;s85_57_0,29,2115,750;s85_57_1,29,2115,749;s87_57_0,26,2139,749;s88_57_0,29,2150,749;s88_57_1,29,2150,751;s95_57_0,28,2245,747;s97_57_0,28,2269,747;s97_57_1,28,2267,746;s109_57_0,40,2423,747;s115_57_0,17,2505,749;s118_57_0,17,2539,747;s118_57_1,17,2538,748;s118_57_2,17,2539,745;s127_57_0,31,2657,750;s128_57_0,32,2674,748;s128_57_1,32,2676,747;s128_57_2,32,2674,750;s11_58_0,39,1148,761;s11_58_1,39,1149,762;s12_58_0,39,1166,757;s14_58_0,26,1185,762;s14_58_1,26,1184,760;s15_58_0,32,1203,757;s15_58_1,32,1205,758;s15_58_2,32,1201,757;s16_58_0,32,1213,759;s16_58_1,32,1214,761;s17_58_0,32,1230,762;s17_58_1,32,1232,763;s22_58_0,32,1289,761;s22_58_1,32,1291,761;s22_58_2,32,1287,762;s23_58_0,32,1304,763;s23_58_1,32,1303,762;s26_58_0,32,1347,763;s29_58_0,33,1385,760;s29_58_1,33,1385,761;s30_58_0,2,1393,758;s34_58_0,2,1446,762;s42_58_0,33,1550,762;s42_58_1,33,1548,762;s43_58_0,33,1567,762;s48_58_0,36,1633,762;s48_58_1,36,1633,760;s48_58_2,36,1634,763;s61_58_0,33,1801,763;s62_58_0,35,1811,760;s63_58_0,41,1827,758;s64_58_0,41,1839,763;s64_58_1,41,1838,761;s67_58_0,35,1879,763;s70_58_0,31,1914,762;s70_58_1,31,1912,762;s70_58_2,31,1915,760;s73_58_0,5,1952,762;s73_58_1,5,1952,760;s73_58_2,5,1953,763;s74_58_0,5,1966,760;s77_58_0,42,2010,759;s82_58_0,43,2071,764;s82_58_1,43,2071,762;s82_58_2,43,2072,765;s83_58_0,44,2083,763;s84_58_0,29,2095,761;s84_58_1,29,2094,763;s87_58_0,44,2134,762;s87_58_1,44,2135,761;s87_58_2,44,2135,764;s90_58_0,26,2178,757;s92_58_0,26,2199,762;s95_58_0,26,2239,763;s105_58_0,37,2369,761;s105_58_1,37,2368,760;s107_58_0,34,2395,761;s109_58_0,39,2423,762;s111_58_0,45,2448,764;s111_58_1,45,2446,763;s124_58_0,31,2620,762;s124_58_1,31,2619,763;s125_58_0,32,2633,763;s125_58_1,32,2632,762;s128_58_0,32,2673,762;s9_59_0,39,1126,777;s9_59_1,39,1126,775;s10_59_0,32,1135,773;s11_59_0,26,1150,775;s11_59_1,26,1148,775;s13_59_0,26,1176,776;s13_59_1,26,1175,775;s17_59_0,32,1230,777;s17_59_1,32,1231,776;s17_59_2,32,1231,779;s20_59_0,26,1269,776;s20_59_1,26,1270,778;s22_59_0,2,1295,776;s23_59_0,2,1304,774;s23_59_1,2,1303,772;s23_59_2,2,1306,774;s24_59_0,2,1315,774;s34_59_0,2,1449,777;s36_59_0,33,1475,770;s36_59_1,33,1477,772;s36_59_2,33,1473,771;s37_59_0,33,1491,775;s37_59_1,33,1492,776;s44_59_0,2,1579,777;s48_59_0,36,1633,774;s48_59_1,36,1634,772;s48_59_2,36,1633,775;s51_59_0,35,1667,776;s51_59_1,35,1668,775;s53_59_0,35,1698,773;s54_59_0,35,1709,774;s54_59_1,35,1709,773;s54_59_2,35,1711,775;s58_59_0,38,1758,777;s58_59_1,38,1759,778;s60_59_0,33,1788,776;s70_59_0,41,1915,774;s70_59_1,41,1916,775;s72_59_0,42,1944,776;s73_59_0,42,1954,776;s75_59_0,42,1983,775;s75_59_1,42,1981,776;s75_59_2,42,1983,773;s79_59_0,29,2032,770;s79_59_1,29,2034,771;s87_59_0,44,2136,774;s87_59_1,44,2138,774;s89_59_0,44,2161,775;s89_59_1,44,2162,774;s97_59_0,29,2269,774;s97_59_1,29,2271,774;s104_59_0,30,2357,773;s105_59_0,34,2369,773;s105_59_1,34,2367,772;s106_59_0,30,2386,774;s106_59_1,30,2388,775;s106_59_2,30,2384,775;s109_59_0,39,2423,773;s125_59_0,37,2631,773;s125_59_1,37,2630,774;s9_60_0,26,1124,787;s11_60_0,39,1151,790;s12_60_0,32,1164,788;s13_60_0,26,1173,786;s13_60_1,26,1173,785;s16_60_0,39,1211,787;s17_60_0,32,1225,788;s17_60_1,32,1227,789;s18_60_0,26,1242,788;s19_60_0,32,1254,790;s21_60_0,39,1276,787;s21_60_1,39,1274,787;s21_60_2,39,1277,785;s24_60_0,32,1316,788;s26_60_0,2,1342,790;s32_60_0,2,1425,787;s32_60_1,2,1427,788;s37_60_0,33,1488,787;s37_60_1,33,1486,788;s40_60_0,2,1526,787;s40_60_1,2,1525,786;s40_60_2,2,1528,786;s50_60_0,35,1654,788;s50_60_1,35,1653,787;s50_60_2,35,1656,788;s51_60_0,35,1668,785;s51_60_1,35,1666,785;s52_60_0,35,1679,790;s52_60_1,35,1680,791;s52_60_2,35,1677,789;s56_60_0,36,1733,789;s59_60_0,35,1773,787;s59_60_1,35,1775,788;s62_60_0,35,1812,787;s62_60_1,35,1812,789;s62_60_2,35,1810,787;s63_60_0,41,1827,785;s63_60_1,41,1826,786;s64_60_0,31,1838,783;s65_60_0,41,1848,785;s65_60_1,41,1847,784;s65_60_2,41,1850,785;s67_60_0,31,1879,789;s70_60_0,31,1918,787;s70_60_1,31,1918,789;s75_60_0,42,1980,788;s75_60_1,42,1980,790;s77_60_0,46,2007,788;s92_60_0,44,2205,787;s92_60_1,44,2206,789;s95_60_0,26,2239,783;s99_60_0,28,2297,788;s103_60_0,30,2344,788;s103_60_1,30,2346,789;s106_60_0,30,2384,788;s106_60_1,30,2382,788;s107_60_0,30,2394,789;s107_60_1,30,2392,790;s110_60_0,18,2439,783;s122_60_0,18,2591,785;s122_60_1,18,2591,787;s123_60_0,18,2604,786;s123_60_1,18,2604,784;s128_60_0,31,2668,790;s17_61_0,39,1227,796;s17_61_1,39,1225,796;s18_61_0,32,1241,798;s18_61_1,32,1240,799;s18_61_2,32,1240,796;s20_61_0,26,1264,801;s20_61_1,26,1264,799;s32_61_0,2,1421,801;s32_61_1,2,1420,800;s32_61_2,2,1423,800;s34_61_0,2,1448,801;s34_61_1,2,1450,802;s35_61_0,2,1460,802;s35_61_1,2,1458,801;s37_61_0,33,1491,803;s37_61_1,33,1493,803;s40_61_0,2,1530,800;s40_61_1,2,1530,801;s43_61_0,2,1569,800;s45_61_0,33,1593,801;s45_61_1,33,1594,802;s45_61_2,33,1591,800;s58_61_0,38,1758,799;s58_61_1,38,1760,799;s59_61_0,35,1776,796;s59_61_1,35,1778,796;s60_61_0,35,1785,800;s60_61_1,35,1787,800;s61_61_0,35,1799,799;s61_61_1,35,1798,798;s65_61_0,35,1854,803;s65_61_1,35,1855,804;s65_61_2,35,1853,802;s66_61_0,41,1866,800;s67_61_0,35,1881,800;s68_61_0,41,1892,802;s68_61_1,41,1894,802;s68_61_2,41,1891,804;s69_61_0,41,1902,799;s69_61_1,41,1902,798;s69_61_2,41,1903,800;s71_61_0,25,1931,797;s71_61_1,25,1933,797;s91_61_0,44,2193,801;s91_61_1,44,2195,801;s91_61_2,44,2192,803;s95_61_0,26,2238,797;s95_61_1,26,2237,796;s95_61_2,26,2240,797;s96_61_0,26,2257,796;s96_61_1,26,2259,797;s96_61_2,26,2255,796;s97_61_0,29,2270,802;s97_61_1,29,2272,802;s103_61_0,31,2345,801;s103_61_1,31,2345,803;s104_61_0,31,2355,800;s107_61_0,37,2399,800;s110_61_0,18,2437,799;s110_61_1,18,2437,797;s125_61_0,31,2634,800;s125_61_1,31,2635,799;s125_61_2,31,2633,801;s127_61_0,37,2655,802;s127_61_1,37,2655,800;s131_61_0,37,2708,802;s131_61_1,37,2706,802;s131_61_2,37,2709,801;s141_61_0,47,2839,801;s141_61_1,47,2841,801;s10_62_0,32,1135,812;s10_62_1,32,1134,811;s14_62_0,26,1185,809;s14_62_1,26,1184,808;s17_62_0,40,1228,815;s17_62_1,40,1228,813;s20_62_0,32,1264,809;s20_62_1,32,1264,808;s21_62_0,26,1281,813;s21_62_1,26,1279,812;s21_62_2,26,1282,813;s24_62_0,32,1318,809;s24_62_1,32,1318,807;s24_62_2,32,1320,809;s30_62_0,2,1400,812;s30_62_1,2,1402,811;s33_62_0,33,1435,814;s33_62_1,33,1437,813;s37_62_0,2,1485,809;s37_62_1,2,1484,807;s38_62_0,33,1501,811;s38_62_1,33,1499,810;s45_62_0,33,1595,814;s46_62_0,35,1601,812;s50_62_0,36,1657,812;s51_62_0,36,1668,816;s51_62_1,36,1667,814;s51_62_2,36,1669,817;s56_62_0,33,1737,812;s56_62_1,33,1738,811;s69_62_0,35,1904,813;s69_62_1,35,1903,815;s70_62_0,41,1916,814;s70_62_1,41,1915,815;s71_62_0,5,1933,815;s72_62_0,5,1943,815;s72_62_1,5,1941,815;s76_62_0,46,1992,812;s76_62_1,46,1990,811;s93_62_0,29,2217,815;s93_62_1,29,2219,815;s95_62_0,26,2239,813;s95_62_1,26,2239,811;s107_62_0,32,2394,814;s107_62_1,32,2392,814;s107_62_2,32,2395,813;s109_62_0,14,2425,814;s109_62_1,14,2427,813;s109_62_2,14,2425,815;s111_62_0,18,2446,814;s111_62_1,18,2446,815;s125_62_0,32,2633,814;s125_62_1,32,2631,814;s125_62_2,32,2634,812;s126_62_0,32,2647,816;s126_62_1,32,2646,815;s126_62_2,32,2649,816;s130_62_0,37,2698,813;s143_62_0,48,2864,810;s143_62_1,48,2866,811;s10_63_0,40,1135,829;s11_63_0,26,1148,822;s14_63_0,26,1190,824;s14_63_1,26,1191,823;s16_63_0,40,1216,827;s16_63_1,40,1217,825;s17_63_0,26,1225,827;s17_63_1,26,1223,826;s22_63_0,32,1296,825;s23_63_0,1,1302,829;s23_63_1,1,1304,829;s24_63_0,32,1319,825;s25_63_0,2,1334,829;s25_63_1,2,1336,829;s25_63_2,2,1332,829;s26_63_0,2,1343,829;s26_63_1,2,1342,828;s34_63_0,2,1451,828;s38_63_0,33,1499,828;s39_63_0,2,1516,827;s41_63_0,33,1537,827;s41_63_1,33,1538,829;s41_63_2,33,1535,827;s42_63_0,2,1550,827;s42_63_1,2,1551,825;s42_63_2,2,1550,828;s44_63_0,33,1579,828;s44_63_1,33,1580,829;s46_63_0,33,1605,828;s50_63_0,33,1658,827;s70_63_0,31,1916,828;s77_63_0,46,2004,827;s77_63_1,46,2006,827;s93_63_0,29,2214,828;s93_63_1,29,2213,827;s103_63_0,37,2345,827;s103_63_1,37,2345,825;s109_63_0,15,2426,822;s109_63_1,15,2426,823;s129_63_0,31,2684,827;s129_63_1,31,2684,825;s138_63_0,49,2803,826;s138_63_1,49,2805,826;s139_63_0,49,2816,827;s139_63_1,49,2818,827;s139_63_2,49,2814,828;s141_63_0,47,2843,826;s141_63_1,47,2842,828;s144_63_0,48,2881,828;s147_63_0,9,2914,828;s147_63_1,9,2913,829;s11_64_0,45,1150,840;s11_64_1,45,1150,839;s11_64_2,45,1151,841;s23_64_0,2,1307,836;s25_64_0,1,1334,840;s32_64_0,33,1425,839;s33_64_0,2,1434,840;s34_64_0,33,1445,840;s34_64_1,33,1443,840;s34_64_2,33,1446,839;s37_64_0,2,1488,835;s40_64_0,33,1526,839;s44_64_0,44,1580,840;s69_64_0,35,1904,838;s69_64_1,35,1905,839;s70_64_0,31,1915,840;s70_64_1,31,1913,840;s92_64_0,43,2199,839;s92_64_1,43,2200,840;s92_64_2,43,2197,839;s103_64_0,31,2345,839;s103_64_1,31,2344,840;s104_64_0,37,2358,838;s105_64_0,32,2375,841;s105_64_1,32,2375,839;s106_64_0,32,2388,839;s106_64_1,32,2386,840;s110_64_0,31,2433,838;s126_64_0,31,2642,840;s126_64_1,31,2644,840;s126_64_2,31,2641,842;s128_64_0,37,2668,842;s128_64_1,37,2669,841;s128_64_2,37,2669,844;s137_64_0,49,2791,841;s137_64_1,49,2789,842;s138_64_0,48,2803,839;s138_64_1,48,2801,839;s140_64_0,47,2827,838;s140_64_1,47,2828,837;s140_64_2,47,2828,840;s141_64_0,48,2836,841;s142_64_0,49,2852,836;s142_64_1,49,2852,837;s142_64_2,49,2850,835;s149_64_0,9,2947,839;s149_64_1,9,2949,839;s149_64_2,9,2946,840;s10_65_0,18,1138,851;s10_65_1,18,1136,851;s10_65_2,18,1140,850;s25_65_0,32,1334,849;s27_65_0,2,1360,854;s31_65_0,2,1411,851;s35_65_0,2,1463,848;s35_65_1,2,1464,850;s35_65_2,2,1461,848;s38_65_0,2,1501,855;s38_65_1,2,1502,854;s45_65_0,44,1589,849;s46_65_0,44,1606,855;s46_65_1,44,1604,856;s47_65_0,44,1615,849;s47_65_1,44,1616,847;s50_65_0,38,1660,854;s50_65_1,38,1662,855;s70_65_0,41,1914,853;s76_65_0,44,1995,850;s76_65_1,44,1997,849;s76_65_2,44,1995,851;s95_65_0,26,2242,854;s105_65_0,31,2374,852;s105_65_1,31,2374,850;s105_65_2,31,2376,853;s106_65_0,32,2386,850;s107_65_0,31,2394,848;s107_65_1,31,2392,849;s123_65_0,15,2606,853;s125_65_0,35,2629,849;s125_65_1,35,2629,851;s136_65_0,48,2773,848;s137_65_0,49,2786,853;s137_65_1,49,2785,852;s138_65_0,49,2802,848;s139_65_0,47,2817,850;s140_65_0,47,2823,853;s140_65_1,47,2822,854;s142_65_0,47,2852,852;s142_65_1,47,2853,850;s142_65_2,47,2853,853;s144_65_0,48,2876,855;s144_65_1,48,2874,855;s145_65_0,47,2895,851;s33_66_0,33,1434,867;s33_66_1,33,1433,869;s39_66_0,33,1514,867;s39_66_1,33,1512,867;s48_66_0,33,1629,866;s50_66_0,35,1657,868;s50_66_1,35,1659,869;s68_66_0,38,1889,866;s69_66_0,33,1902,868;s70_66_0,41,1919,867;s70_66_1,41,1919,865;s71_66_0,33,1933,863;s73_66_0,38,1952,865;s76_66_0,44,1998,866;s76_66_1,44,1999,865;s94_66_0,29,2232,867;s94_66_1,29,2233,866;s94_66_2,29,2233,869;s105_66_0,37,2370,867;s105_66_1,37,2368,866;s108_66_0,31,2411,867;s123_66_0,39,2606,865;s123_66_1,39,2604,866;s124_66_0,41,2616,867;s124_66_1,41,2614,868;s124_66_2,41,2615,865;s127_66_0,39,2659,866;s128_66_0,39,2671,867;s128_66_1,39,2670,866;s128_66_2,39,2673,868;s136_66_0,48,2773,867;s139_66_0,48,2814,867;s141_66_0,48,2839,867;s151_66_0,9,2971,868;s151_66_1,9,2972,867;s151_66_2,9,2970,869;s24_67_0,40,1321,877;s24_67_1,40,1319,877;s24_67_2,40,1322,876;s25_67_0,39,1329,878;s25_67_1,39,1328,880;s25_67_2,39,1328,877;s35_67_0,33,1461,877;s35_67_1,33,1460,875;s35_67_2,33,1463,877;s42_67_0,33,1555,881;s42_67_1,33,1553,880;s43_67_0,35,1566,878;s45_67_0,33,1594,880;s48_67_0,35,1634,880;s48_67_1,35,1632,881;s48_67_2,35,1634,878;s49_67_0,33,1640,878;s67_67_0,35,1874,876;s67_67_1,35,1875,876;s67_67_2,35,1873,878;s68_67_0,35,1889,880;s78_67_0,44,2017,877;s78_67_1,44,2015,878;s93_67_0,29,2215,878;s93_67_1,29,2213,880;s93_67_2,29,2215,877;s106_67_0,37,2388,879;s106_67_1,37,2387,878;s106_67_2,37,2390,879;s113_67_0,18,2473,878;s117_67_0,18,2527,881;s117_67_1,18,2529,882;s117_67_2,18,2525,881;s122_67_0,33,2595,874;s122_67_1,33,2595,876;s124_67_0,39,2615,878;s137_67_0,48,2784,874;s141_67_0,47,2837,879;s142_67_0,47,2853,875;s142_67_1,47,2855,876;s147_67_0,48,2918,876;s147_67_1,48,2918,877;s151_67_0,48,2973,879;s25_68_0,26,1328,893;s35_68_0,2,1462,893;s35_68_1,2,1463,891;s35_68_2,2,1463,894;s37_68_0,2,1487,889;s38_68_0,33,1500,894;s38_68_1,33,1500,896;s39_68_0,35,1514,890;s40_68_0,33,1528,894;s41_68_0,33,1539,887;s42_68_0,33,1550,891;s44_68_0,35,1577,891;s44_68_1,35,1578,890;s66_68_0,38,1863,891;s70_68_0,35,1918,893;s70_68_1,35,1916,894;s72_68_0,50,1941,892;s72_68_1,50,1939,891;s92_68_0,43,2200,892;s93_68_0,44,2216,893;s93_68_1,44,2215,891;s95_68_0,29,2242,887;s95_68_1,29,2244,887;s105_68_0,32,2374,892;s105_68_1,32,2376,891;s108_68_0,31,2413,890;s108_68_1,31,2411,889;s108_68_2,31,2415,889;s109_68_0,32,2422,888;s110_68_0,32,2434,893;s110_68_1,32,2435,894;s112_68_0,15,2466,893;s112_68_1,15,2467,894;s114_68_0,15,2487,889;s114_68_1,15,2488,890;s115_68_0,14,2501,892;s115_68_1,14,2502,893;s116_68_0,31,2512,892;s116_68_1,31,2514,892;s116_68_2,31,2510,893;s118_68_0,15,2539,889;s119_68_0,15,2554,890;s119_68_1,15,2552,891;s119_68_2,15,2554,889;s120_68_0,41,2566,892;s125_68_0,39,2630,892;s125_68_1,39,2629,890;s127_68_0,35,2659,894;s127_68_1,35,2661,895;s128_68_0,39,2673,891;s128_68_1,39,2673,889;s135_68_0,49,2763,892;s135_68_1,49,2761,893;s139_68_0,49,2817,893;s142_68_0,48,2851,889;s142_68_1,48,2849,888;s143_68_0,47,2863,889;s143_68_1,47,2861,889;s143_68_2,47,2865,889;s145_68_0,49,2889,889;s145_68_1,49,2888,891;s146_68_0,49,2901,892;s146_68_1,49,2903,892;s147_68_0,47,2919,893;s147_68_1,47,2917,893;s148_68_0,23,2931,893;s148_68_1,23,2932,894;s148_68_2,23,2929,893;s149_68_0,9,2947,892;s149_68_1,9,2946,893;s151_68_0,48,2967,892;s151_68_1,48,2968,894;s31_69_0,32,1411,906;s35_69_0,2,1461,906;s39_69_0,33,1517,905;s43_69_0,33,1566,905;s44_69_0,33,1577,905;s44_69_1,33,1577,906;s47_69_0,44,1620,905;s47_69_1,44,1620,904;s51_69_0,35,1668,906;s51_69_1,35,1669,907;s70_69_0,33,1918,905;s71_69_0,50,1933,907;s71_69_1,50,1935,906;s76_69_0,41,1994,907;s94_69_0,44,2230,900;s107_69_0,32,2401,904;s107_69_1,32,2400,903;s107_69_2,32,2403,904;s110_69_0,32,2433,904;s110_69_1,32,2434,904;s111_69_0,31,2446,905;s113_69_0,31,2476,905;s115_69_0,31,2504,903;s115_69_1,31,2505,905;s116_69_0,31,2513,907;s116_69_1,31,2513,905;s119_69_0,15,2552,900;s119_69_1,15,2552,902;s119_69_2,15,2551,899;s121_69_0,35,2577,903;s121_69_1,35,2579,902;s124_69_0,35,2616,903;s125_69_0,35,2631,906;s126_69_0,39,2641,900;s126_69_1,39,2642,901;s127_69_0,35,2658,906;s127_69_1,35,2659,907;s127_69_2,35,2656,906;s128_69_0,39,2674,907;s128_69_1,39,2674,905;s136_69_0,48,2771,905;s136_69_1,48,2770,906;s136_69_2,48,2771,903;s139_69_0,48,2810,906;s139_69_1,48,2809,905;s140_69_0,49,2825,905;s140_69_1,49,2827,906;s140_69_2,49,2824,906;s145_69_0,47,2893,901;s148_69_0,47,2929,904;s149_69_0,48,2943,903;s149_69_1,48,2941,903;s24_70_0,39,1321,917;s30_70_0,39,1395,919;s30_70_1,39,1393,920;s34_70_0,33,1450,913;s34_70_1,33,1451,915;s38_70_0,44,1497,917;s39_70_0,44,1516,913;s39_70_1,44,1514,913;s44_70_0,33,1582,914;s44_70_1,33,1584,914;s50_70_0,35,1656,917;s50_70_1,35,1654,917;s66_70_0,38,1866,915;s66_70_1,38,1867,916;s68_70_0,35,1893,913;s68_70_1,35,1895,913;s70_70_0,50,1919,917;s70_70_1,50,1920,916;s75_70_0,31,1979,918;s75_70_1,31,1978,917;s75_70_2,31,1981,918;s85_70_0,44,2112,920;s87_70_0,43,2139,917;s87_70_1,43,2138,919;s88_70_0,44,2148,919;s90_70_0,29,2176,919;s90_70_1,29,2174,918;s90_70_2,29,2178,919;s91_70_0,44,2193,920;s91_70_1,44,2195,919;s91_70_2,44,2194,921;s94_70_0,44,2230,914;s107_70_0,37,2400,916;s107_70_1,37,2400,914;s107_70_2,37,2400,917;s109_70_0,31,2427,918;s109_70_1,31,2427,919;s111_70_0,32,2451,920;s112_70_0,37,2461,916;s118_70_0,32,2538,918;s118_70_1,32,2537,920;s121_70_0,39,2578,915;s121_70_1,39,2578,917;s121_70_2,39,2578,914;s123_70_0,39,2603,917;s123_70_1,39,2604,918;s125_70_0,35,2631,914;s128_70_0,35,2669,914;s128_70_1,35,2669,915;s128_70_2,35,2668,913;s139_70_0,48,2817,914;s139_70_1,48,2816,915;s139_70_2,48,2817,912;s140_70_0,47,2826,919;s140_70_1,47,2824,920;s143_70_0,47,2868,917;s143_70_1,47,2866,917;s143_70_2,47,2870,916;s152_70_0,48,2985,915;s152_70_1,48,2987,915;s9_71_0,40,1120,932;s9_71_1,40,1118,932;s24_71_0,45,1318,926;s24_71_1,45,1316,925;s35_71_0,33,1458,933;s41_71_0,44,1543,933;s41_71_1,44,1541,933;s43_71_0,44,1565,927;s43_71_1,44,1567,928;s44_71_0,33,1581,926;s48_71_0,35,1631,930;s48_71_1,35,1633,931;s48_71_2,35,1629,931;s71_71_0,51,1932,931;s71_71_1,51,1932,933;s72_71_0,31,1943,927;s72_71_1,31,1941,928;s73_71_0,35,1955,932;s75_71_0,14,1978,933;s75_71_1,14,1978,934;s75_71_2,14,1977,931;s76_71_0,31,1991,927;s80_71_0,29,2044,930;s80_71_1,29,2044,932;s85_71_0,43,2108,930;s85_71_1,43,2106,930;s87_71_0,29,2138,931;s87_71_1,29,2139,930;s88_71_0,44,2147,930;s90_71_0,44,2176,929;s90_71_1,44,2177,928;s90_71_2,44,2176,931;s91_71_0,29,2193,929;s92_71_0,29,2205,928;s92_71_1,29,2205,926;s93_71_0,26,2212,932;s94_71_0,26,2229,928;s109_71_0,31,2427,932;s109_71_1,31,2429,932;s111_71_0,37,2448,927;s113_71_0,37,2476,930;s114_71_0,32,2491,930;s116_71_0,32,2512,931;s116_71_1,32,2512,932;s117_71_0,37,2531,930;s117_71_1,37,2532,929;s117_71_2,37,2532,931;s120_71_0,35,2570,930;s121_71_0,35,2576,932;s127_71_0,39,2660,933;s128_71_0,39,2667,927;s128_71_1,39,2665,927;s128_71_2,39,2668,925;s136_71_0,48,2776,932;s136_71_1,48,2775,930;s137_71_0,48,2786,930;s137_71_1,48,2786,931;s137_71_2,48,2784,929;s138_71_0,49,2800,926;s140_71_0,47,2826,930;s144_71_0,48,2879,927;s151_71_0,48,2968,929;s151_71_1,48,2967,929;s9_72_0,26,1126,941;s38_72_0,44,1503,943;s43_72_0,44,1567,940;s43_72_1,44,1569,940;s43_72_2,44,1566,941;s44_72_0,35,1582,943;s47_72_0,44,1618,943;s47_72_1,44,1619,944;s49_72_0,35,1641,944;s49_72_1,35,1639,943;s49_72_2,35,1643,944;s69_72_0,35,1904,942;s69_72_1,35,1905,944;s70_72_0,35,1916,944;s70_72_1,35,1914,945;s72_72_0,35,1941,943;s76_72_0,35,1998,940;s83_72_0,29,2083,945;s84_72_0,44,2097,940;s84_72_1,44,2097,938;s85_72_0,26,2109,944;s85_72_1,26,2110,946;s86_72_0,26,2126,942;s86_72_1,26,2126,944;s88_72_0,26,2154,945;s88_72_1,26,2156,945;s91_72_0,26,2191,946;s110_72_0,32,2438,946;s112_72_0,31,2462,944;s112_72_1,31,2463,943;s112_72_2,31,2462,946;s113_72_0,37,2472,946;s114_72_0,31,2492,944;s114_72_1,31,2494,943;s114_72_2,31,2492,945;s115_72_0,37,2503,943;s115_72_1,37,2505,942;s115_72_2,37,2503,945;s117_72_0,37,2530,940;s117_72_1,37,2529,941;s120_72_0,39,2570,945;s120_72_1,39,2570,943;s120_72_2,39,2570,946;s121_72_0,35,2581,940;s122_72_0,35,2595,944;s122_72_1,35,2597,944;s125_72_0,35,2635,939;s127_72_0,35,2661,943;s127_72_1,35,2659,943;s127_72_2,35,2661,941;s135_72_0,47,2761,942;s135_72_1,47,2759,943;s135_72_2,47,2761,940;s137_72_0,47,2787,946;s137_72_1,47,2785,945;s144_72_0,47,2879,942;s144_72_1,47,2880,944;s144_72_2,47,2877,942;s146_72_0,47,2903,945;s148_72_0,48,2934,939;s149_72_0,49,2940,941;s152_72_0,47,2979,941;s10_73_0,45,1138,953;s10_73_1,45,1136,953;s24_73_0,18,1316,956;s24_73_1,18,1316,954;s42_73_0,33,1550,957;s44_73_0,44,1580,956;s44_73_1,44,1581,956;s49_73_0,44,1641,958;s50_73_0,33,1659,959;s50_73_1,33,1661,959;s66_73_0,52,1863,955;s66_73_1,52,1862,954;s66_73_2,52,1864,956;s80_73_0,35,2050,955;s82_73_0,44,2071,959;s82_73_1,44,2072,960;s83_73_0,26,2082,955;s83_73_1,26,2081,956;s85_73_0,26,2108,956;s86_73_0,29,2121,959;s88_73_0,26,2151,957;s89_73_0,44,2165,959;s89_73_1,44,2167,958;s89_73_2,44,2165,961;s111_73_0,31,2451,958;s111_73_1,31,2452,956;s112_73_0,37,2459,959;s112_73_1,37,2460,960;s118_73_0,32,2537,958;s118_73_1,32,2537,956;s119_73_0,37,2555,957;s132_73_0,48,2724,959;s132_73_1,48,2722,959;s134_73_0,48,2745,956;s134_73_1,48,2745,955;s134_73_2,48,2747,957;s137_73_0,47,2787,957;s137_73_1,47,2787,959;s139_73_0,49,2810,952;s139_73_1,49,2809,951;s147_73_0,48,2914,958;s147_73_1,48,2912,957;s147_73_2,48,2916,956;s152_73_0,47,2981,957;s9_74_0,14,1122,972;s9_74_1,14,1121,974;s9_74_2,14,1121,971;s10_74_0,17,1133,965;s43_74_0,44,1563,970;s43_74_1,44,1562,970;s46_74_0,33,1606,971;s49_74_0,33,1645,966;s49_74_1,33,1647,966;s82_74_0,29,2075,970;s116_74_0,32,2512,969;s116_74_1,32,2514,968;s118_74_0,31,2538,967;s118_74_1,31,2537,966;s132_74_0,48,2725,971;s133_74_0,47,2735,965;s134_74_0,49,2748,968;s134_74_1,49,2749,969;s135_74_0,47,2760,970;s136_74_0,47,2775,969;s136_74_1,47,2777,969;s137_74_0,48,2787,968;s139_74_0,48,2816,969;s146_74_0,48,2907,965;s146_74_1,48,2905,964;s146_74_2,48,2909,965;s147_74_0,48,2921,971;s147_74_1,48,2922,973;s149_74_0,49,2945,972;s150_74_0,49,2955,970;s150_74_1,49,2954,969;s150_74_2,49,2957,970;s11_75_0,45,1150,983;s11_75_1,45,1149,984;s17_75_0,18,1227,985;s18_75_0,45,1239,980;s18_75_1,45,1240,982;s18_75_2,45,1237,981;s19_75_0,45,1250,985;s19_75_1,45,1248,984;s44_75_0,44,1575,984;s44_75_1,44,1573,984;s46_75_0,33,1602,980;s46_75_1,33,1603,979;s47_75_0,44,1615,982;s47_75_1,44,1613,983;s47_75_2,44,1615,980;s48_75_0,33,1630,983;s51_75_0,44,1666,979;s51_75_1,44,1668,980;s82_75_0,31,2071,985;s82_75_1,31,2073,984;s82_75_2,31,2070,986;s114_75_0,37,2486,979;s114_75_1,37,2485,977;s117_75_0,37,2529,982;s133_75_0,49,2736,982;s133_75_1,49,2736,983;s133_75_2,49,2735,981;s135_75_0,48,2758,985;s135_75_1,48,2756,984;s135_75_2,48,2759,984;s140_75_0,48,2826,982;s144_75_0,47,2878,983;s145_75_0,47,2888,979;s145_75_1,47,2889,981;s148_75_0,49,2928,984;s149_75_0,47,2946,984;s149_75_1,47,2947,984;s152_75_0,49,2985,982;s11_76_0,31,1147,997;s11_76_1,31,1146,996;s14_76_0,39,1192,996;s14_76_1,39,1192,994;s15_76_0,14,1199,991;s16_76_0,26,1212,996;s16_76_1,26,1213,997;s16_76_2,26,1210,996;s18_76_0,26,1241,997;s20_76_0,26,1266,993;s41_76_0,35,1542,997;s43_76_0,35,1568,995;s43_76_1,35,1569,994;s43_76_2,35,1569,996;s49_76_0,44,1643,998;s49_76_1,44,1643,996;s50_76_0,38,1657,998;s82_76_0,31,2069,997;s89_76_0,31,2161,998;s119_76_0,31,2554,993;s133_76_0,47,2736,998;s133_76_1,47,2734,997;s134_76_0,49,2748,994;s134_76_1,49,2749,996;s135_76_0,47,2759,994;s135_76_1,47,2758,993;s135_76_2,47,2761,994;s136_76_0,48,2777,998;s138_76_0,49,2800,997;s138_76_1,49,2798,998;s142_76_0,48,2850,996;s142_76_1,48,2848,995;s145_76_0,48,2894,996;s145_76_1,48,2895,997;s146_76_0,47,2906,995;s146_76_1,47,2904,996;s146_76_2,47,2906,994;s149_76_0,49,2943,996;s149_76_1,49,2945,995;s149_76_2,49,2943,997;s12_77_0,31,1164,1006;s12_77_1,31,1164,1004;s15_77_0,32,1201,1007;s16_77_0,39,1214,1009;s20_77_0,39,1263,1005;s21_77_0,32,1280,1008;s21_77_1,32,1279,1010;s21_77_2,32,1278,1007;s43_77_0,38,1565,1009;s49_77_0,33,1643,1009;s49_77_1,33,1642,1008;s50_77_0,38,1657,1007;s50_77_1,38,1655,1007;s51_77_0,35,1670,1004;s51_77_1,35,1669,1005;s55_77_0,38,1722,1009;s55_77_1,38,1723,1007;s59_77_0,38,1773,1010;s60_77_0,35,1784,1011;s60_77_1,35,1782,1010;s60_77_2,35,1785,1010;s61_77_0,35,1800,1007;s61_77_1,35,1800,1009;s65_77_0,33,1852,1004;s66_77_0,0,1866,1011;s80_77_0,35,2043,1004;s80_77_1,35,2042,1006;s81_77_0,14,2056,1009;s81_77_1,14,2058,1009;s81_77_2,14,2055,1010;s85_77_0,5,2108,1011;s87_77_0,31,2136,1007;s87_77_1,31,2136,1005;s91_77_0,5,2190,1008;s133_77_0,48,2738,1005;s133_77_1,48,2737,1004;s133_77_2,48,2739,1006;s135_77_0,47,2758,1004;s135_77_1,47,2759,1002;s136_77_0,48,2777,1008;s136_77_1,48,2779,1007;s141_77_0,48,2836,1011;s143_77_0,47,2862,1010;s143_77_1,47,2861,1011;s143_77_2,47,2863,1009;s145_77_0,49,2889,1010;s145_77_1,49,2887,1011;s147_77_0,48,2915,1008;s147_77_1,48,2916,1007;s147_77_2,48,2915,1010;s148_77_0,48,2929,1009;s149_77_0,48,2941,1009;s151_77_0,48,2968,1010;s8_78_0,32,1108,1020;s8_78_1,32,1106,1021;s8_78_2,32,1108,1019;s11_78_0,32,1148,1024;s14_78_0,31,1185,1023;s14_78_1,31,1183,1023;s14_78_2,31,1186,1022;s15_78_0,26,1202,1021;s15_78_1,26,1203,1022;s15_78_2,26,1200,1022;s36_78_0,35,1475,1022;s39_78_0,35,1515,1024;s42_78_0,44,1554,1020;s42_78_1,44,1554,1019;s44_78_0,35,1575,1019;s50_78_0,33,1658,1019;s50_78_1,33,1658,1017;s50_78_2,33,1660,1020;s52_78_0,38,1680,1017;s52_78_1,38,1682,1016;s59_78_0,38,1771,1020;s59_78_1,38,1772,1021;s59_78_2,38,1769,1021;s62_78_0,35,1813,1021;s62_78_1,35,1813,1023;s63_78_0,33,1827,1023;s63_78_1,33,1829,1022;s63_78_2,33,1827,1025;s64_78_0,38,1839,1024;s65_78_0,33,1852,1021;s65_78_1,33,1850,1021;s81_78_0,41,2057,1022;s81_78_1,41,2059,1021;s81_78_2,41,2057,1024;s87_78_0,5,2137,1021;s87_78_1,5,2137,1019;s93_78_0,5,2213,1021;s133_78_0,47,2733,1022;s134_78_0,49,2751,1021;s134_78_1,49,2751,1019;s139_78_0,48,2815,1024;s139_78_1,48,2816,1025;s139_78_2,48,2814,1023;s142_78_0,47,2854,1022;s144_78_0,48,2882,1021;s145_78_0,47,2890,1020;s148_78_0,47,2933,1024;s148_78_1,47,2934,1023;s149_78_0,47,2946,1019;s150_78_0,47,2960,1019;s150_78_1,47,2962,1019;s150_78_2,47,2959,1020;s11_79_0,5,1147,1035;s11_79_1,5,1147,1033;s36_79_0,38,1477,1035;s36_79_1,38,1478,1036;s37_79_0,35,1488,1035;s37_79_1,35,1487,1034;s37_79_2,35,1490,1034;s38_79_0,35,1498,1035;s38_79_1,35,1497,1036;s38_79_2,35,1498,1033;s41_79_0,44,1536,1034;s41_79_1,44,1537,1035;s42_79_0,38,1553,1037;s42_79_1,38,1554,1037;s44_79_0,35,1582,1030;s47_79_0,44,1617,1035;s47_79_1,44,1616,1037;s48_79_0,38,1630,1034;s48_79_1,38,1631,1034;s48_79_2,38,1628,1036;s50_79_0,35,1655,1030;s51_79_0,35,1673,1036;s51_79_1,35,1674,1037;s60_79_0,33,1784,1031;s60_79_1,33,1782,1033;s62_79_0,35,1811,1037;s62_79_1,35,1812,1036;s63_79_0,38,1822,1034;s66_79_0,41,1861,1030;s80_79_0,35,2045,1036;s80_79_1,35,2043,1036;s82_79_0,31,2076,1035;s82_79_1,31,2075,1034;s85_79_0,5,2111,1036;s90_79_0,5,2175,1036;s90_79_1,5,2177,1037;s90_79_2,5,2173,1036;s134_79_0,49,2750,1035;s134_79_1,49,2752,1035;s137_79_0,47,2787,1037;s138_79_0,48,2802,1036;s138_79_1,48,2800,1036;s138_79_2,48,2804,1035;s7_80_0,31,1099,1045;s7_80_1,31,1097,1045;s7_80_2,31,1100,1044;s8_80_0,5,1114,1048;s8_80_1,5,1112,1047;s9_80_0,5,1120,1048;s9_80_1,5,1120,1046;s36_80_0,35,1478,1048;s36_80_1,35,1480,1049;s36_80_2,35,1476,1049;s37_80_0,44,1491,1046;s38_80_0,35,1504,1050;s38_80_1,35,1505,1048;s39_80_0,44,1512,1048;s40_80_0,38,1525,1044;s43_80_0,38,1563,1048;s43_80_1,38,1565,1048;s45_80_0,38,1593,1048;s45_80_1,38,1592,1047;s45_80_2,38,1595,1049;s47_80_0,38,1619,1047;s47_80_1,38,1619,1045;s47_80_2,38,1621,1048;s51_80_0,38,1666,1048;s53_80_0,35,1694,1046;s53_80_1,35,1695,1047;s60_80_0,35,1786,1043;s65_80_0,38,1848,1049;s65_80_1,38,1847,1047;s80_80_0,51,2047,1048;s84_80_0,31,2095,1046;s84_80_1,31,2095,1045;s87_80_0,5,2141,1049;s90_80_0,31,2178,1049;s91_80_0,31,2186,1043;s109_80_0,53,2423,1047;s109_80_1,53,2421,1047;s109_80_2,53,2424,1046;s114_80_0,53,2486,1048;s114_80_1,53,2484,1047;s114_80_2,53,2487,1047;s116_80_0,54,2515,1045;s116_80_1,54,2514,1045;s116_80_2,54,2517,1044;s134_80_0,49,2749,1048;s134_80_1,49,2751,1047;s134_80_2,49,2749,1050;s139_80_0,47,2812,1049;s140_80_0,47,2826,1043;s142_80_0,47,2856,1046;s142_80_1,47,2856,1045;s143_80_0,47,2862,1050;s143_80_1,47,2861,1048;s145_80_0,48,2893,1049;s147_80_0,49,2918,1050;s147_80_1,49,2920,1050;s6_81_0,5,1081,1062;s6_81_1,5,1080,1061;s7_81_0,31,1098,1061;s7_81_1,31,1098,1060;s10_81_0,32,1133,1061;s10_81_1,32,1131,1060;s37_81_0,44,1489,1060;s38_81_0,38,1503,1057;s38_81_1,38,1504,1058;s38_81_2,38,1501,1056;s53_81_0,35,1692,1062;s58_81_0,38,1759,1063;s58_81_1,38,1759,1062;s81_81_0,14,2062,1061;s83_81_0,31,2088,1061;s84_81_0,31,2099,1063;s84_81_1,31,2097,1064;s87_81_0,5,2138,1056;s87_81_1,5,2136,1057;s90_81_0,31,2173,1063;s90_81_1,31,2173,1064;s107_81_0,55,2395,1063;s107_81_1,55,2394,1064;s109_81_0,55,2425,1056;s109_81_1,55,2426,1057;s111_81_0,44,2447,1061;s111_81_1,44,2445,1062;s113_81_0,55,2475,1062;s117_81_0,56,2529,1062;s117_81_1,56,2528,1063;s144_81_0,47,2880,1061;s146_81_0,48,2906,1061;s36_82_0,35,1472,1073;s40_82_0,38,1525,1070;s49_82_0,44,1646,1072;s50_82_0,38,1660,1070;s50_82_1,38,1662,1069;s51_82_0,35,1669,1075;s53_82_0,33,1697,1075;s54_82_0,33,1707,1072;s54_82_1,33,1706,1072;s54_82_2,33,1709,1071;s55_82_0,33,1720,1069;s55_82_1,33,1720,1071;s60_82_0,38,1790,1072;s62_82_0,38,1812,1074;s62_82_1,38,1811,1075;s63_82_0,35,1826,1072;s64_82_0,35,1838,1074;s68_82_0,51,1887,1073;s68_82_1,51,1886,1072;s68_82_2,51,1889,1073;s71_82_0,51,1933,1073;s71_82_1,51,1931,1074;s74_82_0,51,1966,1075;s76_82_0,35,1994,1073;s83_82_0,31,2087,1070;s84_82_0,5,2095,1069;s84_82_1,5,2097,1069;s90_82_0,5,2178,1074;s91_82_0,5,2192,1074;s91_82_1,5,2193,1075;s111_82_0,56,2452,1072;s111_82_1,56,2451,1070;s111_82_2,56,2454,1073;s112_82_0,55,2460,1075;s112_82_1,55,2458,1076;s113_82_0,35,2474,1076;s115_82_0,44,2502,1075;s116_82_0,56,2516,1070;s116_82_1,56,2518,1069;s117_82_0,55,2526,1072;s117_82_1,55,2526,1070;s118_82_0,55,2543,1075;s118_82_1,55,2543,1077;s37_83_0,38,1487,1086;s39_83_0,35,1515,1088;s39_83_1,35,1516,1087;s39_83_2,35,1515,1089;s40_83_0,35,1523,1088;s40_83_1,35,1525,1088;s41_83_0,35,1541,1089;s41_83_1,35,1541,1090;s42_83_0,38,1555,1085;s44_83_0,44,1575,1084;s46_83_0,35,1608,1089;s46_83_1,35,1609,1091;s46_83_2,35,1606,1089;s48_83_0,38,1634,1082;s49_83_0,35,1641,1089;s49_83_1,35,1643,1089;s53_83_0,35,1694,1088;s53_83_1,35,1696,1088;s57_83_0,33,1746,1088;s57_83_1,33,1748,1088;s60_83_0,35,1783,1088;s61_83_0,33,1803,1088;s61_83_1,33,1805,1088;s62_83_0,38,1814,1086;s62_83_1,38,1814,1085;s66_83_0,31,1868,1086;s72_83_0,31,1942,1087;s72_83_1,31,1941,1086;s72_83_2,31,1944,1086;s77_83_0,41,2004,1087;s77_83_1,41,2003,1086;s79_83_0,57,2035,1087;s79_83_1,57,2037,1087;s79_83_2,57,2034,1088;s80_83_0,57,2045,1089;s80_83_1,57,2045,1087;s83_83_0,31,2087,1088;s91_83_0,31,2186,1088;s104_83_0,47,2358,1088;s104_83_1,47,2359,1089;s105_83_0,55,2373,1088;s110_83_0,44,2440,1087;s110_83_1,44,2439,1086;s119_83_0,56,2555,1085;s119_83_1,56,2556,1085;s36_84_0,38,1474,1100;s36_84_1,38,1476,1099;s36_84_2,38,1473,1101;s39_84_0,35,1515,1097;s40_84_0,35,1526,1100;s40_84_1,35,1524,1099;s40_84_2,35,1528,1099;s41_84_0,35,1541,1100;s47_84_0,35,1621,1095;s48_84_0,35,1632,1096;s48_84_1,35,1634,1096;s52_84_0,44,1686,1101;s52_84_1,44,1685,1099;s54_84_0,35,1709,1097;s54_84_1,35,1708,1099;s56_84_0,35,1731,1097;s56_84_1,35,1729,1096;s58_84_0,33,1758,1095;s58_84_1,33,1756,1096;s61_84_0,33,1796,1101;s64_84_0,38,1839,1102;s64_84_1,38,1839,1103;s64_84_2,38,1838,1100;s66_84_0,50,1864,1095;s66_84_1,50,1863,1096;s71_84_0,31,1931,1098;s71_84_1,31,1930,1097;s72_84_0,31,1939,1102;s72_84_1,31,1941,1101;s73_84_0,31,1954,1095;s73_84_1,31,1954,1096;s75_84_0,50,1982,1100;s75_84_1,50,1983,1099;s75_84_2,50,1980,1101;s76_84_0,41,1991,1097;s78_84_0,57,2021,1095;s82_84_0,31,2070,1097;s85_84_0,31,2110,1101;s85_84_1,31,2108,1100;s87_84_0,5,2139,1101;s87_84_1,5,2139,1103;s104_84_0,56,2358,1099;s106_84_0,55,2381,1098;s118_84_0,44,2541,1101;s120_84_0,53,2567,1099;s120_84_1,53,2569,1099;s120_84_2,53,2566,1100;s37_85_0,44,1484,1114;s37_85_1,44,1483,1112;s39_85_0,35,1512,1115;s39_85_1,35,1513,1113;s43_85_0,35,1562,1111;s46_85_0,35,1601,1114;s54_85_0,33,1707,1109;s54_85_1,33,1708,1110;s54_85_2,33,1705,1109;s57_85_0,35,1744,1113;s57_85_1,35,1744,1112;s57_85_2,35,1744,1115;s60_85_0,35,1785,1114;s60_85_1,35,1783,1115;s60_85_2,35,1785,1112;s61_85_0,35,1799,1113;s61_85_1,35,1801,1113;s61_85_2,35,1798,1114;s62_85_0,33,1809,1114;s64_85_0,38,1836,1113;s66_85_0,50,1867,1111;s69_85_0,41,1900,1111;s69_85_1,41,1901,1112;s69_85_2,41,1898,1112;s70_85_0,50,1916,1110;s70_85_1,50,1917,1112;s72_85_0,50,1944,1109;s72_85_1,50,1944,1108;s72_85_2,50,1946,1110;s76_85_0,57,1998,1115;s79_85_0,57,2033,1114;s82_85_0,57,2069,1109;s82_85_1,57,2067,1109;s86_85_0,31,2124,1111;s88_85_0,31,2153,1113;s88_85_1,31,2155,1114;s105_85_0,55,2372,1109;s105_85_1,55,2374,1109;s120_85_0,54,2569,1113;s120_85_1,54,2570,1114;s120_85_2,54,2567,1113;s121_85_0,53,2582,1109;s122_85_0,53,2594,1113;s35_86_0,44,1465,1126;s35_86_1,44,1465,1124;s35_86_2,44,1466,1127;s41_86_0,38,1543,1126;s49_86_0,38,1643,1124;s53_86_0,35,1696,1123;s58_86_0,44,1762,1127;s58_86_1,44,1762,1125;s59_86_0,44,1776,1127;s60_86_0,33,1787,1127;s60_86_1,33,1787,1129;s60_86_2,33,1785,1126;s65_86_0,52,1849,1126;s65_86_1,52,1850,1125;s65_86_2,52,1849,1128;s67_86_0,0,1877,1125;s67_86_1,0,1878,1126;s67_86_2,0,1875,1125;s68_86_0,42,1889,1125;s68_86_1,42,1887,1124;s69_86_0,52,1900,1124;s71_86_0,35,1926,1126;s72_86_0,44,1945,1126;s72_86_1,44,1944,1124;s74_86_0,58,1966,1128;s76_86_0,58,1991,1125;s80_86_0,58,2047,1128;s80_86_1,58,2048,1127;s81_86_0,58,2056,1126;s81_86_1,58,2058,1125;s82_86_0,44,2071,1126;s84_86_0,58,2096,1126;s87_86_0,57,2140,1124;s87_86_1,57,2139,1122;s87_86_2,57,2142,1124;s105_86_0,56,2372,1127;s106_86_0,55,2383,1127;s106_86_1,55,2382,1127;s106_86_2,55,2385,1126;s117_86_0,55,2531,1126;s117_86_1,55,2533,1127;s117_86_2,55,2529,1127;s119_86_0,55,2550,1126;s119_86_1,55,2549,1127;s119_86_2,55,2550,1124;s120_86_0,47,2568,1126;s121_86_0,47,2581,1125;s121_86_1,47,2583,1125;s38_87_0,35,1499,1140;s40_87_0,35,1524,1139;s40_87_1,35,1525,1140;s44_87_0,38,1577,1134;s44_87_1,38,1575,1134;s44_87_2,38,1579,1134;s45_87_0,38,1590,1136;s45_87_1,38,1592,1135;s46_87_0,38,1606,1140;s48_87_0,35,1633,1136;s49_87_0,33,1640,1140;s49_87_1,33,1638,1141;s49_87_2,33,1640,1139;s52_87_0,33,1685,1139;s53_87_0,35,1692,1139;s56_87_0,35,1733,1138;s56_87_1,35,1733,1139;s56_87_2,35,1731,1137;s57_87_0,44,1746,1139;s57_87_1,44,1748,1139;s58_87_0,44,1764,1134;s60_87_0,41,1784,1137;s60_87_1,41,1782,1138;s60_87_2,41,1785,1136;s61_87_0,0,1802,1139;s62_87_0,0,1813,1138;s62_87_1,0,1813,1140;s62_87_2,0,1811,1137;s63_87_0,42,1828,1140;s63_87_1,42,1829,1139;s63_87_2,42,1828,1142;s67_87_0,42,1874,1141;s67_87_1,42,1874,1139;s72_87_0,44,1942,1135;s72_87_1,44,1943,1135;s89_87_0,44,2165,1139;s89_87_1,44,2165,1137;s89_87_2,44,2167,1140;s102_87_0,53,2336,1137;s102_87_1,53,2337,1135;s102_87_2,53,2336,1138;s119_87_0,44,2555,1139;s119_87_1,44,2557,1138;s119_87_2,44,2554,1140;s122_87_0,54,2592,1140;s123_87_0,47,2607,1138;s37_88_0,35,1486,1152;s37_88_1,35,1485,1150;s37_88_2,35,1488,1152;s38_88_0,44,1501,1151;s39_88_0,38,1515,1153;s40_88_0,38,1525,1153;s40_88_1,38,1527,1153;s42_88_0,44,1550,1154;s42_88_1,44,1550,1155;s42_88_2,44,1549,1153;s44_88_0,38,1580,1150;s44_88_1,38,1578,1149;s45_88_0,44,1590,1153;s45_88_1,44,1591,1153;s49_88_0,35,1640,1151;s49_88_1,35,1640,1150;s52_88_0,35,1685,1151;s52_88_1,35,1683,1152;s52_88_2,35,1685,1150;s54_88_0,33,1707,1154;s55_88_0,33,1722,1148;s56_88_0,33,1736,1147;s56_88_1,33,1738,1147;s57_88_0,41,1747,1153;s57_88_1,41,1748,1154;s58_88_0,41,1761,1149;s58_88_1,41,1763,1148;s58_88_2,41,1761,1150;s59_88_0,35,1772,1151;s63_88_0,42,1822,1151;s63_88_1,42,1823,1152;s66_88_0,52,1865,1151;s66_88_1,52,1863,1150;s67_88_0,42,1874,1150;s70_88_0,42,1915,1150;s70_88_1,42,1913,1150;s71_88_0,58,1932,1152;s85_88_0,44,2110,1154;s86_88_0,35,2127,1149;s86_88_1,35,2128,1150;s89_88_0,35,2165,1152;s102_88_0,47,2334,1153;s103_88_0,54,2346,1153;s118_88_0,55,2540,1153;s120_88_0,53,2568,1154;s120_88_1,53,2567,1153;s122_88_0,54,2590,1153;s122_88_1,54,2588,1152;s122_88_2,54,2592,1151;s38_89_0,38,1498,1162;s38_89_1,38,1500,1161;s40_89_0,44,1530,1165;s42_89_0,44,1550,1161;s42_89_1,44,1550,1160;s43_89_0,38,1569,1165;s43_89_1,38,1569,1163;s43_89_2,38,1571,1166;s44_89_0,38,1582,1166;s44_89_1,38,1584,1166;s44_89_2,38,1581,1167;s49_89_0,38,1642,1160;s49_89_1,38,1643,1161;s49_89_2,38,1640,1160;s50_89_0,33,1659,1165;s52_89_0,38,1681,1160;s55_89_0,38,1720,1165;s55_89_1,38,1721,1166;s55_89_2,38,1718,1164;s56_89_0,35,1733,1163;s56_89_1,35,1735,1162;s57_89_0,44,1745,1164;s58_89_0,44,1760,1164;s58_89_1,44,1760,1163;s62_89_0,0,1815,1164;s62_89_1,0,1813,1163;s62_89_2,0,1816,1163;s63_89_0,52,1826,1164;s65_89_0,52,1854,1161;s65_89_1,52,1852,1161;s66_89_0,0,1868,1166;s71_89_0,44,1931,1164;s85_89_0,44,2111,1163;s85_89_1,44,2110,1162;s85_89_2,44,2113,1163;s88_89_0,35,2153,1163;s88_89_1,35,2155,1163;s88_89_2,35,2152,1165;s89_89_0,35,2167,1161;s103_89_0,47,2348,1164;s103_89_1,47,2346,1164;s104_89_0,55,2357,1161;s104_89_1,55,2359,1162;s104_89_2,55,2355,1161;s105_89_0,55,2372,1166;s105_89_1,55,2373,1164;s121_89_0,42,2582,1165;s121_89_1,42,2582,1163;s121_89_2,42,2584,1165;s38_90_0,38,1498,1179;s38_90_1,38,1496,1178;s38_90_2,38,1499,1178;s58_90_0,35,1758,1174;s61_90_0,44,1797,1179;s61_90_1,44,1798,1181;s63_90_0,0,1828,1179;s63_90_1,0,1830,1179;s65_90_0,0,1853,1177;s65_90_1,0,1854,1178;s65_90_2,0,1851,1176;s68_90_0,52,1893,1175;s105_90_0,56,2373,1175;s105_90_1,56,2374,1176;s106_90_0,44,2387,1177;s106_90_1,44,2389,1177;s118_90_0,59,2542,1179;s118_90_1,59,2540,1178;s119_90_0,60,2554,1177;s119_90_1,60,2555,1179;s11_91_0,8,1147,1186;s37_91_0,33,1490,1192;s37_91_1,33,1489,1193;s38_91_0,35,1503,1190;s38_91_1,35,1505,1190;s41_91_0,38,1542,1191;s41_91_1,38,1541,1190;s41_91_2,38,1544,1190;s42_91_0,33,1554,1193;s42_91_1,33,1554,1191;s60_91_0,35,1783,1191;s60_91_1,35,1785,1191;s60_91_2,35,1782,1192;s61_91_0,44,1798,1189;s61_91_1,44,1800,1191;s64_91_0,42,1841,1191;s64_91_1,42,1841,1193;s64_91_2,42,1840,1191;s65_91_0,42,1854,1192;s72_91_0,58,1942,1189;s72_91_1,58,1942,1187;s88_91_0,44,2147,1191;s88_91_1,44,2145,1192;s104_91_0,54,2355,1191;s104_91_1,54,2353,1190;s104_91_2,54,2357,1190;s121_91_0,42,2576,1187;s8_92_0,8,1113,1205;s9_92_0,54,1125,1201;s10_92_0,54,1135,1202;s10_92_1,54,1136,1204;s10_92_2,54,1133,1203;s11_92_0,8,1150,1202;s11_92_1,8,1152,1201;s12_92_0,8,1166,1204;s14_92_0,54,1192,1204;s14_92_1,54,1193,1205;s15_92_0,8,1199,1205;s15_92_1,8,1198,1203;s15_92_2,8,1201,1205;s17_92_0,8,1230,1203;s20_92_0,8,1264,1206;s20_92_1,8,1262,1205;s36_92_0,31,1478,1205;s37_92_0,31,1489,1204;s37_92_1,31,1488,1206;s39_92_0,35,1517,1201;s40_92_0,35,1528,1203;s41_92_0,33,1542,1206;s42_92_0,33,1555,1204;s42_92_1,33,1553,1204;s56_92_0,38,1731,1201;s56_92_1,38,1729,1202;s56_92_2,38,1732,1199;s57_92_0,44,1748,1203;s57_92_1,44,1746,1202;s57_92_2,44,1750,1202;s64_92_0,0,1835,1204;s64_92_1,0,1833,1205;s69_92_0,35,1901,1204;s69_92_1,35,1899,1204;s70_92_0,44,1919,1206;s86_92_0,56,2128,1206;s86_92_1,56,2128,1205;s86_92_2,56,2130,1207;s104_92_0,55,2362,1206;s104_92_1,55,2363,1204;s105_92_0,44,2372,1200;s12_93_0,54,1161,1217;s12_93_1,54,1163,1219;s13_93_0,8,1176,1217;s13_93_1,8,1178,1217;s13_93_2,8,1175,1218;s15_93_0,8,1205,1219;s16_93_0,54,1216,1217;s17_93_0,8,1228,1217;s17_93_1,8,1227,1216;s18_93_0,8,1243,1212;s18_93_1,8,1245,1211;s19_93_0,8,1253,1217;s21_93_0,8,1276,1217;s21_93_1,8,1277,1219;s35_93_0,31,1463,1215;s37_93_0,41,1485,1217;s37_93_1,41,1486,1215;s40_93_0,33,1523,1212;s42_93_0,38,1550,1217;s42_93_1,38,1549,1218;s56_93_0,44,1735,1219;s61_93_0,41,1796,1219;s61_93_1,41,1797,1221;s62_93_0,41,1814,1216;s62_93_1,41,1814,1215;s66_93_0,42,1867,1215;s67_93_0,52,1877,1217;s70_93_0,57,1920,1213;s72_93_0,58,1939,1216;s87_93_0,57,2135,1219;s87_93_1,57,2133,1217;s89_93_0,44,2163,1217;s93_93_0,57,2212,1216;s109_93_0,55,2421,1219;s109_93_1,55,2421,1221;s112_93_0,44,2460,1217;s112_93_1,44,2461,1216;s118_93_0,42,2539,1218;s118_93_1,42,2540,1219;s119_93_0,53,2556,1217;s119_93_1,53,2554,1218;s119_93_2,53,2557,1216;s134_93_0,31,2750,1218;s134_93_1,31,2749,1216;s134_93_2,31,2752,1218;s141_93_0,33,2838,1215;s141_93_1,33,2838,1217;s143_93_0,31,2864,1217;s143_93_1,31,2864,1216;s143_93_2,31,2865,1219;s7_94_0,54,1096,1229;s10_94_0,54,1137,1229;s10_94_1,54,1139,1230;s10_94_2,54,1135,1229;s14_94_0,8,1185,1226;s20_94_0,54,1265,1225;s20_94_1,54,1266,1226;s34_94_0,41,1451,1230;s34_94_1,41,1453,1229;s36_94_0,41,1477,1226;s36_94_1,41,1479,1225;s40_94_0,35,1527,1228;s40_94_1,35,1529,1229;s40_94_2,35,1525,1229;s41_94_0,35,1537,1226;s41_94_1,35,1535,1226;s55_94_0,44,1724,1229;s60_94_0,44,1788,1229;s60_94_1,44,1789,1228;s61_94_0,41,1797,1229;s61_94_1,41,1795,1227;s61_94_2,41,1799,1229;s62_94_0,44,1813,1225;s63_94_0,35,1828,1230;s63_94_1,35,1829,1232;s68_94_0,52,1887,1230;s68_94_1,52,1886,1228;s69_94_0,44,1904,1228;s69_94_1,44,1904,1226;s69_94_2,44,1906,1229;s72_94_0,35,1944,1228;s85_94_0,44,2114,1226;s85_94_1,44,2113,1227;s87_94_0,56,2135,1228;s87_94_1,56,2133,1228;s87_94_2,56,2136,1226;s90_94_0,44,2180,1228;s92_94_0,57,2206,1229;s106_94_0,55,2381,1230;s106_94_1,55,2382,1229;s107_94_0,56,2400,1228;s111_94_0,44,2446,1232;s111_94_1,44,2446,1230;s112_94_0,44,2459,1227;s112_94_1,44,2461,1228;s134_94_0,35,2745,1225;s134_94_1,35,2744,1226;s135_94_0,35,2764,1229;s138_94_0,35,2798,1231;s140_94_0,35,2830,1229;s140_94_1,35,2829,1231;s142_94_0,35,2853,1225;s143_94_0,35,2865,1230;s143_94_1,35,2863,1230;s8_95_0,54,1108,1239;s8_95_1,54,1109,1241;s12_95_0,8,1166,1244;s12_95_1,8,1164,1244;s12_95_2,8,1168,1243;s16_95_0,54,1215,1241;s22_95_0,8,1291,1242;s23_95_0,8,1308,1238;s23_95_1,8,1307,1237;s34_95_0,41,1449,1243;s34_95_1,41,1447,1243;s34_95_2,41,1450,1241;s35_95_0,41,1464,1245;s35_95_1,41,1463,1247;s38_95_0,31,1497,1238;s38_95_1,31,1496,1238;s39_95_0,31,1516,1242;s41_95_0,35,1539,1239;s41_95_1,35,1538,1240;s42_95_0,33,1556,1239;s61_95_0,44,1803,1245;s62_95_0,41,1814,1242;s62_95_1,41,1814,1240;s64_95_0,44,1836,1245;s65_95_0,44,1854,1242;s65_95_1,44,1855,1240;s67_95_0,0,1874,1238;s67_95_1,0,1872,1238;s67_95_2,0,1875,1237;s68_95_0,35,1892,1242;s87_95_0,57,2138,1238;s87_95_1,57,2139,1240;s87_95_2,57,2136,1238;s88_95_0,57,2149,1241;s91_95_0,57,2186,1243;s91_95_1,57,2187,1244;s106_95_0,54,2387,1243;s106_95_1,54,2388,1245;s109_95_0,47,2424,1239;s109_95_1,47,2426,1240;s114_95_0,53,2488,1239;s114_95_1,53,2487,1240;s116_95_0,53,2511,1241;s130_95_0,33,2700,1242;s130_95_1,33,2701,1241;s134_95_0,31,2751,1242;s134_95_1,31,2753,1242;s136_95_0,35,2771,1244;s136_95_1,35,2771,1242;s139_95_0,35,2810,1244;s139_95_1,35,2809,1243;s140_95_0,35,2823,1245;s140_95_1,35,2825,1246;s140_95_2,35,2821,1245;s141_95_0,33,2841,1245;s141_95_1,33,2841,1243;s143_95_0,35,2865,1241;s144_95_0,33,2882,1243;s144_95_1,33,2880,1244;s145_95_0,33,2891,1242;s6_96_0,8,1082,1257;s6_96_1,8,1083,1255;s7_96_0,8,1097,1256;s9_96_0,8,1123,1256;s9_96_1,8,1123,1258;s11_96_0,8,1151,1256;s23_96_0,54,1302,1254;s25_96_0,8,1328,1254;s25_96_1,8,1326,1254;s36_96_0,31,1476,1251;s36_96_1,31,1478,1250;s39_96_0,41,1513,1257;s39_96_1,41,1512,1255;s55_96_0,33,1725,1256;s56_96_0,44,1731,1257;s57_96_0,44,1749,1258;s59_96_0,35,1777,1251;s59_96_1,35,1779,1252;s59_96_2,35,1775,1252;s62_96_0,41,1812,1251;s62_96_1,41,1813,1249;s62_96_2,41,1813,1252;s64_96_0,44,1837,1253;s64_96_1,44,1835,1252;s65_96_0,35,1850,1256;s65_96_1,35,1852,1256;s69_96_0,44,1903,1254;s69_96_1,44,1901,1253;s69_96_2,44,1905,1253;s71_96_0,35,1927,1258;s87_96_0,57,2136,1256;s89_96_0,57,2162,1256;s115_96_0,47,2500,1255;s115_96_1,47,2502,1254;s128_96_0,33,2674,1256;s138_96_0,33,2804,1257;s139_96_0,38,2813,1256;s139_96_1,38,2814,1256;s139_96_2,38,2812,1258;s142_96_0,35,2851,1257;s142_96_1,35,2851,1259;s145_96_0,31,2891,1257;s145_96_1,31,2889,1256;s7_97_0,8,1096,1270;s7_97_1,8,1095,1269;s8_97_0,54,1111,1270;s8_97_1,54,1110,1269;s8_97_2,54,1113,1271;s9_97_0,8,1123,1264;s9_97_1,8,1123,1266;s18_97_0,8,1241,1267;s19_97_0,54,1253,1268;s20_97_0,54,1268,1267;s20_97_1,54,1267,1266;s25_97_0,8,1332,1268;s25_97_1,8,1333,1266;s57_97_0,41,1746,1271;s57_97_1,41,1746,1273;s57_97_2,41,1745,1270;s64_97_0,44,1839,1268;s64_97_1,44,1839,1266;s64_97_2,44,1839,1269;s67_97_0,41,1874,1270;s67_97_1,41,1873,1269;s72_97_0,58,1940,1264;s72_97_1,58,1941,1265;s73_97_0,58,1952,1264;s73_97_1,58,1954,1264;s76_97_0,44,1994,1269;s76_97_1,44,1996,1268;s78_97_0,58,2024,1264;s78_97_1,58,2026,1264;s79_97_0,44,2036,1270;s79_97_1,44,2036,1272;s81_97_0,44,2063,1270;s81_97_1,44,2061,1271;s83_97_0,55,2084,1267;s83_97_1,55,2085,1269;s91_97_0,44,2189,1268;s91_97_1,44,2189,1266;s91_97_2,44,2190,1269;s127_97_0,31,2657,1270;s127_97_1,31,2658,1272;s145_97_0,35,2889,1268;s8_98_0,54,1110,1283;s8_98_1,54,1111,1281;s8_98_2,54,1111,1284;s10_98_0,8,1137,1281;s10_98_1,8,1136,1282;s10_98_2,8,1137,1279;s12_98_0,54,1166,1283;s12_98_1,54,1165,1282;s14_98_0,54,1192,1280;s14_98_1,54,1193,1281;s14_98_2,54,1190,1280;s15_98_0,8,1201,1282;s18_98_0,54,1238,1284;s18_98_1,54,1238,1286;s20_98_0,54,1270,1282;s20_98_1,54,1268,1282;s20_98_2,54,1271,1280;s24_98_0,54,1321,1279;s25_98_0,8,1332,1282;s25_98_1,8,1333,1284;s25_98_2,8,1331,1282;s37_98_0,31,1485,1280;s39_98_0,31,1517,1283;s39_98_1,31,1517,1281;s40_98_0,41,1527,1277;s55_98_0,35,1724,1281;s57_98_0,41,1746,1281;s57_98_1,41,1747,1280;s58_98_0,41,1762,1281;s58_98_1,41,1764,1281;s62_98_0,44,1814,1282;s67_98_0,41,1880,1281;s68_98_0,41,1894,1284;s68_98_1,41,1894,1286;s68_98_2,41,1893,1283;s77_98_0,44,2010,1282;s77_98_1,44,2008,1281;s81_98_0,57,2058,1281;s81_98_1,57,2059,1280;s84_98_0,57,2101,1280;s84_98_1,57,2103,1280;s85_98_0,55,2114,1280;s85_98_1,55,2113,1282;s89_98_0,44,2166,1283;s90_98_0,44,2177,1280;s90_98_1,44,2177,1279;s90_98_2,44,2179,1281;s91_98_0,57,2192,1277;s93_98_0,57,2217,1280;s93_98_1,57,2215,1281;s127_98_0,33,2660,1282;s128_98_0,35,2673,1283;s129_98_0,35,2685,1282;s129_98_1,35,2686,1283;s129_98_2,35,2683,1281;s145_98_0,38,2890,1281;s7_99_0,54,1099,1293;s8_99_0,54,1112,1293;s8_99_1,54,1111,1292;s9_99_0,54,1125,1293;s9_99_1,54,1127,1292;s9_99_2,54,1124,1294;s11_99_0,54,1152,1295;s11_99_1,54,1150,1294;s11_99_2,54,1153,1295;s12_99_0,8,1165,1290;s12_99_1,8,1163,1290;s13_99_0,54,1179,1293;s13_99_1,54,1179,1291;s13_99_2,54,1181,1294;s14_99_0,8,1192,1296;s14_99_1,8,1191,1297;s19_99_0,54,1250,1297;s19_99_1,54,1252,1296;s20_99_0,54,1266,1297;s24_99_0,8,1319,1295;s24_99_1,8,1319,1297;s37_99_0,31,1490,1293;s38_99_0,31,1504,1296;s38_99_1,31,1505,1298;s42_99_0,51,1556,1295;s59_99_0,41,1776,1294;s59_99_1,41,1778,1294;s60_99_0,41,1785,1290;s62_99_0,35,1809,1295;s64_99_0,41,1836,1296;s64_99_1,41,1836,1295;s70_99_0,44,1917,1293;s70_99_1,44,1919,1293;s70_99_2,44,1916,1294;s71_99_0,44,1928,1293;s71_99_1,44,1929,1293;s74_99_0,35,1967,1293;s74_99_1,35,1967,1291;s75_99_0,44,1984,1294;s75_99_1,44,1982,1294;s78_99_0,57,2022,1293;s80_99_0,44,2045,1296;s80_99_1,44,2047,1297;s85_99_0,57,2114,1296;s85_99_1,57,2114,1298;s86_99_0,44,2123,1292;s86_99_1,44,2124,1291;s86_99_2,44,2123,1294;s89_99_0,44,2163,1296;s89_99_1,44,2163,1298;s89_99_2,44,2162,1295;s90_99_0,44,2173,1294;s91_99_0,57,2193,1297;s91_99_1,57,2194,1297;s128_99_0,33,2671,1290;s144_99_0,33,2880,1295;s144_99_1,33,2880,1296;s148_99_0,33,2928,1290;s5_100_0,8,1071,1307;s5_100_1,8,1072,1308;s6_100_0,54,1084,1310;s6_100_1,54,1082,1310;s12_100_0,54,1159,1309;s12_100_1,54,1158,1310;s12_100_2,54,1158,1308;s19_100_0,8,1250,1307;s19_100_1,8,1248,1308;s22_100_0,54,1293,1308;s23_100_0,8,1304,1307;s37_100_0,31,1490,1307;s39_100_0,31,1513,1306;s39_100_1,31,1511,1307;s39_100_2,31,1513,1304;s58_100_0,44,1760,1308;s58_100_1,44,1761,1310;s58_100_2,44,1758,1308;s61_100_0,35,1797,1307;s61_100_1,35,1798,1308;s61_100_2,35,1795,1306;s62_100_0,44,1809,1310;s68_100_0,35,1891,1308;s68_100_1,35,1893,1309;s70_100_0,35,1920,1304;s70_100_1,35,1922,1303;s71_100_0,44,1928,1303;s72_100_0,35,1944,1308;s74_100_0,44,1965,1308;s79_100_0,57,2034,1309;s82_100_0,57,2070,1306;s83_100_0,44,2084,1305;s91_100_0,57,2191,1307;s91_100_1,57,2193,1306;s96_100_0,57,2252,1310;s96_100_1,57,2250,1309;s126_100_0,31,2643,1308;s126_100_1,31,2641,1308;s126_100_2,31,2644,1306;s128_100_0,35,2671,1307;s144_100_0,33,2879,1303;s144_100_1,33,2880,1302;s145_100_0,33,2888,1309;s145_100_1,33,2890,1309;s147_100_0,31,2917,1306;s148_100_0,33,2929,1308;s7_101_0,8,1097,1320;s7_101_1,8,1098,1319;s7_101_2,8,1097,1322;s11_101_0,54,1149,1322;s11_101_1,54,1150,1323;s14_101_0,54,1192,1320;s14_101_1,54,1191,1320;s15_101_0,8,1201,1322;s15_101_1,8,1203,1322;s18_101_0,54,1244,1320;s19_101_0,54,1253,1323;s21_101_0,8,1282,1320;s23_101_0,54,1302,1320;s37_101_0,31,1491,1319;s37_101_1,31,1489,1319;s39_101_0,31,1511,1323;s39_101_1,31,1513,1324;s41_101_0,41,1539,1321;s47_101_0,38,1621,1320;s50_101_0,33,1659,1318;s50_101_1,33,1661,1318;s62_101_0,44,1813,1322;s62_101_1,44,1814,1321;s63_101_0,41,1824,1316;s63_101_1,41,1823,1314;s63_101_2,41,1826,1316;s67_101_0,35,1874,1323;s68_101_0,41,1888,1316;s68_101_1,41,1890,1316;s70_101_0,57,1917,1319;s70_101_1,57,1915,1319;s70_101_2,57,1918,1317;s71_101_0,35,1927,1322;s71_101_1,35,1929,1323;s72_101_0,35,1944,1321;s73_101_0,57,1954,1318;s73_101_1,57,1953,1316;s74_101_0,44,1965,1319;s74_101_1,44,1964,1318;s74_101_2,44,1967,1319;s76_101_0,35,1994,1323;s76_101_1,35,1993,1322;s77_101_0,35,2010,1319;s78_101_0,44,2021,1319;s78_101_1,44,2022,1317;s79_101_0,44,2037,1319;s80_101_0,57,2047,1321;s80_101_1,57,2045,1321;s80_101_2,57,2048,1319;s82_101_0,57,2076,1321;s82_101_1,57,2076,1322;s82_101_2,57,2074,1320;s83_101_0,57,2082,1323;s85_101_0,57,2115,1322;s85_101_1,57,2113,1322;s87_101_0,57,2135,1320;s87_101_1,57,2136,1322;s87_101_2,57,2133,1320;s90_101_0,57,2180,1321;s94_101_0,44,2225,1321;s94_101_1,44,2225,1322;s94_101_2,44,2224,1320;s127_101_0,35,2658,1318;s128_101_0,35,2672,1323;s145_101_0,35,2891,1320;s145_101_1,35,2892,1319;s145_101_2,35,2891,1322;s147_101_0,35,2921,1322;s147_101_1,35,2921,1323;s147_101_2,35,2919,1321;s148_101_0,33,2927,1323;s13_102_0,8,1176,1334;s13_102_1,8,1178,1333;s14_102_0,8,1186,1334;s14_102_1,8,1188,1335;s18_102_0,8,1237,1335;s20_102_0,8,1265,1336;s20_102_1,8,1266,1337;s41_102_0,31,1539,1335;s41_102_1,31,1539,1333;s42_102_0,31,1556,1334;s43_102_0,31,1565,1331;s44_102_0,14,1581,1330;s44_102_1,14,1581,1332;s45_102_0,31,1593,1332;s47_102_0,35,1615,1335;s47_102_1,35,1615,1334;s47_102_2,35,1616,1336;s48_102_0,33,1629,1333;s52_102_0,33,1686,1335;s52_102_1,33,1688,1336;s52_102_2,33,1684,1335;s53_102_0,35,1692,1334;s53_102_1,35,1690,1334;s56_102_0,44,1737,1332;s57_102_0,41,1749,1335;s57_102_1,41,1748,1333;s58_102_0,35,1760,1336;s60_102_0,44,1790,1331;s61_102_0,44,1796,1329;s61_102_1,44,1797,1330;s71_102_0,44,1927,1335;s71_102_1,44,1927,1333;s75_102_0,35,1979,1335;s75_102_1,35,1977,1336;s76_102_0,35,1995,1332;s76_102_1,35,1994,1331;s77_102_0,57,2004,1334;s81_102_0,57,2058,1329;s81_102_1,57,2059,1330;s83_102_0,44,2082,1332;s83_102_1,44,2080,1332;s84_102_0,44,2101,1336;s84_102_1,44,2103,1336;s87_102_0,57,2139,1335;s88_102_0,44,2150,1332;s90_102_0,57,2179,1334;s90_102_1,57,2177,1335;s126_102_0,33,2643,1335;s130_102_0,33,2693,1336;s147_102_0,33,2915,1336;s147_102_1,33,2916,1334;s147_102_2,33,2916,1337;s14_103_0,8,1186,1347;s16_103_0,8,1218,1347;s16_103_1,8,1220,1347;s16_103_2,8,1217,1348;s21_103_0,54,1278,1345;s21_103_1,54,1278,1347;s39_103_0,41,1512,1347;s39_103_1,41,1511,1348;s43_103_0,31,1562,1348;s43_103_1,31,1560,1348;s43_103_2,31,1563,1346;s44_103_0,31,1579,1346;s44_103_1,31,1580,1346;s47_103_0,31,1617,1348;s49_103_0,33,1641,1347;s50_103_0,33,1658,1349;s54_103_0,35,1709,1347;s54_103_1,35,1711,1348;s54_103_2,35,1707,1347;s60_103_0,44,1788,1348;s60_103_1,44,1790,1348;s63_103_0,44,1823,1345;s63_103_1,44,1821,1346;s63_103_2,44,1824,1344;s72_103_0,57,1946,1346;s72_103_1,57,1944,1346;s77_103_0,57,2009,1346;s78_103_0,57,2019,1346;s78_103_1,57,2019,1345;s80_103_0,44,2048,1346;s80_103_1,44,2049,1346;s81_103_0,44,2057,1345;s81_103_1,44,2058,1346;s85_103_0,57,2113,1347;s86_103_0,44,2126,1348;s87_103_0,44,2141,1348;s87_103_1,44,2139,1349;s87_103_2,44,2141,1346;s90_103_0,57,2177,1349;s93_103_0,57,2217,1347;s128_103_0,33,2671,1348;s128_103_1,33,2671,1350;s130_103_0,38,2696,1347;s145_103_0,35,2888,1345;s145_103_1,35,2888,1343;s145_103_2,35,2890,1346;s149_103_0,31,2943,1347;s149_103_1,31,2942,1345;s149_103_2,31,2944,1347;s150_103_0,31,2959,1348;s38_104_0,41,1500,1356;s40_104_0,31,1527,1360;s47_104_0,41,1615,1360;s49_104_0,33,1641,1359;s49_104_1,33,1640,1358;s50_104_0,33,1659,1360;s50_104_1,33,1657,1359;s51_104_0,33,1667,1362;s51_104_1,33,1665,1361;s51_104_2,33,1669,1361;s52_104_0,35,1681,1357;s52_104_1,35,1680,1359;s53_104_0,33,1696,1358;s54_104_0,33,1710,1362;s54_104_1,33,1711,1360;s54_104_2,33,1710,1363;s56_104_0,41,1732,1362;s56_104_1,41,1732,1360;s56_104_2,41,1734,1363;s57_104_0,35,1750,1356;s57_104_1,35,1751,1356;s57_104_2,35,1749,1357;s59_104_0,41,1776,1356;s70_104_0,44,1917,1362;s70_104_1,44,1916,1362;s71_104_0,44,1933,1362;s72_104_0,35,1942,1358;s72_104_1,35,1940,1358;s75_104_0,35,1980,1357;s78_104_0,44,2018,1361;s78_104_1,44,2016,1361;s84_104_0,57,2095,1360;s84_104_1,57,2094,1359;s86_104_0,57,2122,1360;s86_104_1,57,2124,1360;s91_104_0,44,2189,1359;s96_104_0,57,2254,1362;s96_104_1,57,2256,1361;s102_104_0,44,2332,1362;s145_104_0,31,2893,1356;s145_104_1,31,2891,1355;s150_104_0,31,2956,1361;s150_104_1,31,2955,1360;s151_104_0,31,2967,1362;s151_104_1,31,2967,1363;s151_104_2,31,2966,1361;s35_105_0,31,1459,1370;s35_105_1,31,1460,1368;s37_105_0,31,1491,1374;s38_105_0,41,1500,1375;s38_105_1,41,1500,1376;s40_105_0,41,1524,1372;s40_105_1,41,1526,1372;s42_105_0,41,1549,1372;s44_105_0,31,1582,1375;s45_105_0,41,1589,1370;s45_105_1,41,1588,1369;s47_105_0,41,1618,1375;s47_105_1,41,1618,1377;s47_105_2,41,1617,1374;s48_105_0,41,1631,1372;s48_105_1,41,1630,1371;s54_105_0,35,1712,1369;s54_105_1,35,1711,1368;s54_105_2,35,1714,1369;s55_105_0,44,1723,1369;s55_105_1,44,1721,1369;s76_105_0,57,1997,1370;s76_105_1,57,1995,1370;s76_105_2,57,1998,1369;s77_105_0,57,2008,1371;s77_105_1,57,2010,1371;s78_105_0,44,2020,1368;s80_105_0,57,2045,1374;s80_105_1,57,2043,1374;s80_105_2,57,2046,1373;s82_105_0,44,2072,1369;s82_105_1,44,2074,1369;s91_105_0,44,2187,1370;s91_105_1,44,2188,1370;s95_105_0,44,2242,1375;s97_105_0,57,2267,1369;s97_105_1,57,2267,1371;s101_105_0,44,2321,1374;s102_105_0,57,2333,1370;s102_105_1,57,2332,1371;s102_105_2,57,2333,1368;s126_105_0,44,2644,1372;s129_105_0,41,2686,1368;s130_105_0,35,2695,1375;s130_105_1,35,2695,1377;s130_105_2,35,2694,1374;s147_105_0,35,2918,1375;s148_105_0,33,2931,1370;s148_105_1,33,2930,1368;s152_105_0,33,2979,1369;s152_105_1,33,2980,1370;s34_106_0,31,1445,1381;s34_106_1,31,1446,1379;s34_106_2,31,1445,1382;s38_106_0,31,1500,1385;s39_106_0,31,1510,1383;s40_106_0,31,1527,1387;s41_106_0,31,1541,1385;s41_106_1,31,1543,1384;s41_106_2,31,1540,1386;s45_106_0,41,1593,1382;s45_106_1,41,1592,1384;s73_106_0,44,1958,1383;s74_106_0,44,1966,1388;s74_106_1,44,1968,1388;s75_106_0,57,1980,1385;s75_106_1,57,1982,1385;s76_106_0,35,1992,1388;s76_106_1,35,1992,1387;s76_106_2,35,1993,1390;s78_106_0,57,2021,1383;s78_106_1,57,2023,1382;s81_106_0,44,2062,1383;s81_106_1,44,2060,1383;s86_106_0,44,2121,1385;s88_106_0,57,2151,1387;s88_106_1,57,2153,1388;s93_106_0,57,2213,1383;s94_106_0,57,2229,1388;s94_106_1,57,2228,1387;s95_106_0,57,2239,1387;s95_106_1,57,2238,1386;s95_106_2,57,2241,1387;s96_106_0,44,2255,1388;s96_106_1,44,2256,1387;s102_106_0,57,2330,1382;s128_106_0,41,2672,1387;s128_106_1,41,2672,1389;s128_106_2,41,2671,1386;s130_106_0,44,2693,1384;s148_106_0,8,2928,1387;s148_106_1,8,2926,1388;s148_106_2,8,2929,1386;s149_106_0,31,2945,1384;s149_106_1,31,2947,1383;s149_106_2,31,2945,1385;s150_106_0,8,2955,1384;s151_106_0,31,2971,1388;s151_106_1,31,2970,1387;s32_107_0,41,1424,1400;s35_107_0,31,1459,1399;s35_107_1,31,1461,1398;s36_107_0,31,1474,1400;s39_107_0,41,1515,1401;s39_107_1,41,1513,1402;s77_107_0,57,2006,1395;s81_107_0,57,2059,1397;s81_107_1,57,2060,1399;s86_107_0,57,2124,1400;s86_107_1,57,2125,1398;s88_107_0,57,2149,1396;s93_107_0,44,2212,1401;s93_107_1,44,2210,1402;s93_107_2,44,2212,1400;s95_107_0,44,2241,1396;s95_107_1,44,2239,1395;s96_107_0,57,2252,1394;s97_107_0,57,2266,1398;s97_107_1,57,2267,1399;s100_107_0,57,2303,1399;s100_107_1,57,2301,1399;s101_107_0,57,2323,1398;s101_107_1,57,2322,1396;s103_107_0,44,2343,1400;s103_107_1,44,2341,1400;s144_107_0,51,2878,1398;s144_107_1,51,2878,1400;s146_107_0,41,2904,1398;s146_107_1,41,2902,1399;s147_107_0,31,2917,1396;s147_107_1,31,2918,1395;s147_107_2,31,2918,1398;s148_107_0,31,2928,1394;s32_108_0,31,1420,1411;s32_108_1,31,1422,1411;s38_108_0,41,1497,1414;s39_108_0,41,1515,1411;s39_108_1,41,1515,1413;s76_108_0,57,1997,1411;s76_108_1,57,1998,1410;s78_108_0,35,2020,1413;s78_108_1,35,2021,1411;s81_108_0,57,2061,1414;s81_108_1,57,2059,1415;s82_108_0,57,2074,1412;s88_108_0,57,2150,1411;s88_108_1,57,2151,1412;s94_108_0,44,2231,1412;s95_108_0,44,2242,1414;s95_108_1,44,2244,1413;s95_108_2,44,2242,1415;s96_108_0,57,2252,1411;s100_108_0,44,2305,1410;s100_108_1,44,2307,1409;s100_108_2,44,2305,1411;s101_108_0,57,2323,1413;s101_108_1,57,2322,1412;s127_108_0,41,2656,1414;s128_108_0,41,2668,1410;s128_108_1,41,2668,1411;s130_108_0,35,2694,1410;s130_108_1,35,2692,1409;s130_108_2,35,2696,1410;s151_108_0,8,2971,1411;s151_108_1,8,2969,1411;s38_109_0,31,1497,1422;s77_109_0,57,2011,1427;s77_109_1,57,2010,1426;s80_109_0,57,2044,1425;s81_109_0,44,2061,1423;s81_109_1,44,2060,1422;s81_109_2,44,2063,1423;s87_109_0,57,2138,1422;s87_109_1,57,2140,1421;s90_109_0,57,2176,1425;s90_109_1,57,2174,1425;s90_109_2,57,2177,1425;s95_109_0,44,2244,1423;s95_109_1,44,2244,1425;s96_109_0,57,2255,1421;s96_109_1,57,2256,1420;s99_109_0,44,2296,1426;s99_109_1,44,2297,1427;s129_109_0,44,2681,1423;s129_109_1,44,2680,1421;s129_109_2,44,2683,1423;s130_109_0,41,2693,1425;s133_109_0,33,2735,1424;s133_109_1,33,2737,1424;s134_109_0,33,2749,1426;s135_109_0,33,2759,1425;s135_109_1,33,2758,1424;s135_109_2,33,2761,1426;s136_109_0,38,2778,1425;s136_109_1,38,2779,1424;s136_109_2,38,2778,1426;s137_109_0,33,2785,1421;s137_109_1,33,2786,1420;s141_109_0,33,2840,1425;s141_109_1,33,2839,1426;s149_109_0,8,2944,1423;s149_109_1,8,2945,1422;s149_109_2,8,2945,1425;s32_110_0,41,1425,1437;s37_110_0,31,1487,1436;s37_110_1,31,1489,1436;s37_110_2,31,1486,1437;s82_110_0,57,2073,1433;s96_110_0,44,2254,1437;s96_110_1,44,2255,1436;s97_110_0,57,2266,1440;s105_110_0,44,2375,1439;s105_110_1,44,2377,1438;s128_110_0,5,2674,1440;s128_110_1,5,2676,1440;s131_110_0,41,2711,1438;s131_110_1,41,2712,1437;s138_110_0,35,2801,1437;s138_110_1,35,2801,1435;s138_110_2,35,2802,1438;s144_110_0,14,2876,1437;s144_110_1,14,2878,1438;s144_110_2,14,2874,1438;s147_110_0,8,2914,1440;s147_110_1,8,2915,1438;s149_110_0,31,2947,1437;s149_110_1,31,2949,1437;s149_110_2,31,2945,1437;s150_110_0,8,2959,1440;s32_111_0,41,1425,1453;s32_111_1,41,1423,1453;s95_111_0,44,2242,1447;s105_111_0,57,2373,1451;s105_111_1,57,2372,1450;s127_111_0,5,2654,1451;s127_111_1,5,2655,1450;s127_111_2,5,2655,1453;s134_111_0,44,2749,1449;s137_111_0,33,2787,1447;s137_111_1,33,2785,1447;s137_111_2,33,2787,1445;s138_111_0,31,2799,1452;s139_111_0,31,2812,1449;s148_111_0,31,2928,1452;s148_111_1,31,2927,1451;s150_111_0,8,2953,1452;s32_112_0,41,1419,1465;s32_112_1,41,1419,1466;s81_112_0,44,2058,1463;s81_112_1,44,2057,1465;s106_112_0,44,2384,1463;s106_112_1,44,2384,1462;s106_112_2,44,2385,1464;s128_112_0,5,2673,1466;s128_112_1,5,2671,1466;s134_112_0,5,2747,1460;s134_112_1,5,2748,1462;s138_112_0,35,2800,1463;s141_112_0,8,2839,1463;s141_112_1,8,2837,1464;s142_112_0,31,2851,1460;s147_112_0,8,2918,1461;s147_112_1,8,2920,1461;s147_112_2,8,2918,1463;s33_113_0,31,1439,1476;s33_113_1,31,1437,1476;s34_113_0,31,1448,1474;s34_113_1,31,1450,1474;s34_113_2,31,1447,1476;s79_113_0,44,2033,1477;s128_113_0,5,2667,1475;s128_113_1,5,2669,1475;s128_113_2,5,2666,1475;s129_113_0,44,2686,1478;s129_113_1,44,2686,1479;s129_113_2,44,2684,1477;s134_113_0,41,2750,1478;s134_113_1,41,2752,1477;s134_113_2,41,2750,1479;s137_113_0,35,2788,1478;s138_113_0,31,2800,1479;s138_113_1,31,2802,1478;s139_113_0,8,2813,1475;s139_113_1,8,2815,1475;s141_113_0,8,2839,1478;s142_113_0,31,2854,1477;s142_113_1,31,2853,1476;s143_113_0,8,2863,1477;s143_113_1,8,2861,1477;s145_113_0,31,2894,1478;s145_113_1,31,2894,1479;s145_113_2,31,2892,1477;s128_114_0,41,2670,1492;s128_114_1,41,2668,1492;s130_114_0,5,2694,1486;s132_114_0,41,2726,1490;s132_114_1,41,2727,1491;s134_114_0,41,2749,1490;s134_114_1,41,2747,1491;s136_114_0,5,2775,1487;s136_114_1,5,2775,1488;s138_114_0,33,2798,1488;s140_114_0,31,2825,1492;s140_114_1,31,2826,1493;s142_114_0,8,2849,1491;s142_114_1,8,2850,1492;s30_115_0,41,1394,1502;s30_115_1,41,1393,1500;s133_115_0,44,2736,1502;s133_115_1,44,2736,1501;s133_115_2,44,2737,1504;s135_115_0,44,2761,1501;s139_115_0,8,2816,1505;s140_115_0,8,2828,1502;s142_115_0,31,2849,1498;s135_116_0,44,2758,1517;s135_116_1,44,2759,1518;s136_116_0,5,2771,1516;s139_116_0,33,2810,1516;s139_116_1,33,2810,1518;s29_117_0,41,1383,1529;s29_117_1,41,1381,1529;s31_117_0,41,1406,1529;s31_117_1,41,1406,1528;s136_117_0,31,2778,1529;s136_117_1,31,2778,1528;s136_117_2,31,2780,1530;s83_122_0,44,2087,1593;s83_122_1,44,2086,1592;s83_122_2,44,2089,1592;s84_122_0,26,2098,1594;s17_123_0,53,1230,1609;s19_123_0,61,1254,1606;s19_123_1,61,1253,1605;s19_123_2,61,1256,1606;s87_123_0,3,2136,1607;s87_123_1,3,2135,1605;s87_123_2,3,2138,1607;s88_123_0,32,2148,1608;s88_123_1,32,2148,1609;s133_123_0,57,2738,1603;s133_123_1,57,2736,1603;s133_123_2,57,2739,1602;s134_123_0,57,2750,1608;s134_123_1,57,2748,1608;s80_124_0,26,2044,1617;s80_124_1,26,2042,1617;s82_124_0,3,2075,1622;s83_124_0,3,2087,1618;s83_124_1,3,2089,1617;s85_124_0,3,2115,1618;s86_124_0,44,2127,1619;s86_124_1,44,2128,1618;s90_124_0,26,2180,1622;s91_124_0,32,2188,1622;s91_124_1,32,2190,1621;s132_124_0,35,2723,1622;s132_124_1,35,2721,1623;s136_124_0,57,2775,1619;s136_124_1,57,2776,1619;s138_124_0,57,2803,1619;s13_125_0,47,1178,1635;s15_125_0,53,1200,1632;s15_125_1,53,1201,1633;s19_125_0,53,1250,1634;s19_125_1,53,1250,1632;s20_125_0,61,1269,1635;s68_125_0,26,1891,1635;s68_125_1,26,1893,1635;s68_125_2,26,1890,1635;s69_125_0,2,1905,1630;s69_125_1,2,1906,1629;s71_125_0,26,1930,1635;s71_125_1,26,1932,1635;s80_125_0,26,2045,1635;s80_125_1,26,2043,1634;s85_125_0,44,2111,1629;s85_125_1,44,2112,1628;s87_125_0,26,2140,1629;s87_125_1,26,2139,1628;s87_125_2,26,2142,1630;s91_125_0,32,2189,1635;s92_125_0,26,2202,1633;s93_125_0,26,2212,1634;s93_125_1,26,2213,1636;s130_125_0,57,2696,1635;s130_125_1,57,2696,1637;s135_125_0,35,2758,1632;s136_125_0,35,2777,1635;s12_126_0,53,1161,1647;s12_126_1,53,1161,1649;s12_126_2,53,1159,1647;s13_126_0,47,1177,1642;s13_126_1,47,1178,1641;s15_126_0,61,1202,1648;s15_126_1,61,1201,1649;s17_126_0,47,1227,1643;s17_126_1,47,1226,1643;s17_126_2,47,1229,1642;s18_126_0,61,1242,1642;s18_126_1,61,1243,1641;s18_126_2,61,1242,1644;s19_126_0,47,1255,1645;s20_126_0,53,1268,1646;s20_126_1,53,1270,1647;s20_126_2,53,1266,1646;s21_126_0,53,1279,1646;s66_126_0,2,1867,1646;s66_126_1,2,1869,1645;s72_126_0,2,1945,1647;s73_126_0,26,1957,1646;s73_126_1,26,1959,1645;s75_126_0,44,1985,1648;s75_126_1,44,1984,1649;s75_126_2,44,1985,1647;s80_126_0,3,2047,1646;s83_126_0,44,2086,1648;s83_126_1,44,2088,1647;s84_126_0,3,2095,1641;s84_126_1,3,2093,1641;s85_126_0,44,2112,1644;s86_126_0,3,2125,1648;s86_126_1,3,2123,1648;s86_126_2,3,2126,1647;s87_126_0,26,2141,1648;s87_126_1,26,2140,1650;s88_126_0,26,2152,1643;s89_126_0,32,2164,1648;s89_126_1,32,2164,1650;s91_126_0,26,2186,1645;s91_126_1,26,2188,1646;s93_126_0,26,2212,1645;s93_126_1,26,2210,1644;s94_126_0,32,2227,1647;s94_126_1,32,2227,1649;s110_126_0,34,2434,1646;s110_126_1,34,2435,1646;s111_126_0,34,2450,1646;s111_126_1,34,2449,1647;s130_126_0,57,2699,1647;s130_126_1,57,2700,1646;s131_126_0,35,2709,1644;s131_126_1,35,2708,1645;s131_126_2,35,2708,1643;s135_126_0,57,2760,1647;s135_126_1,57,2758,1646;s136_126_0,35,2775,1646;s136_126_1,35,2776,1647;s12_127_0,47,1160,1660;s12_127_1,47,1159,1659;s18_127_0,61,1243,1658;s18_127_1,61,1245,1657;s19_127_0,47,1252,1657;s19_127_1,47,1251,1656;s19_127_2,47,1254,1658;s20_127_0,53,1264,1660;s22_127_0,61,1291,1660;s22_127_1,61,1292,1660;s22_127_2,61,1289,1661;s24_127_0,53,1315,1661;s24_127_1,53,1313,1662;s26_127_0,47,1348,1658;s26_127_1,47,1349,1656;s69_127_0,2,1903,1659;s69_127_1,2,1904,1660;s70_127_0,2,1917,1654;s70_127_1,2,1916,1654;s70_127_2,2,1919,1653;s73_127_0,26,1958,1660;s73_127_1,26,1958,1659;s75_127_0,44,1984,1660;s75_127_1,44,1982,1660;s75_127_2,44,1986,1659;s78_127_0,26,2023,1654;s81_127_0,3,2061,1660;s85_127_0,26,2109,1660;s85_127_1,26,2107,1659;s89_127_0,26,2162,1659;s91_127_0,32,2190,1658;s96_127_0,26,2254,1660;s106_127_0,30,2381,1656;s109_127_0,30,2427,1659;s110_127_0,30,2436,1659;s110_127_1,30,2435,1660;s110_127_2,30,2437,1657;s128_127_0,57,2674,1657;s128_127_1,57,2672,1658;s129_127_0,57,2681,1659;s129_127_1,57,2681,1658;s132_127_0,35,2720,1657;s132_127_1,35,2721,1656;s133_127_0,57,2737,1659;s133_127_1,57,2736,1660;s133_127_2,57,2737,1657;s138_127_0,57,2798,1661;s17_128_0,60,1228,1674;s18_128_0,55,1243,1673;s19_128_0,60,1250,1674;s20_128_0,60,1267,1670;s20_128_1,60,1268,1669;s22_128_0,55,1291,1672;s22_128_1,55,1292,1674;s22_128_2,55,1289,1672;s25_128_0,47,1334,1668;s62_128_0,2,1810,1673;s62_128_1,2,1810,1674;s62_128_2,2,1808,1672;s65_128_0,2,1855,1674;s65_128_1,2,1856,1674;s65_128_2,2,1853,1674;s68_128_0,26,1891,1667;s71_128_0,2,1932,1667;s71_128_1,2,1931,1666;s71_128_2,2,1934,1667;s77_128_0,26,2007,1672;s77_128_1,26,2009,1673;s80_128_0,26,2045,1672;s80_128_1,26,2044,1674;s80_128_2,26,2044,1671;s83_128_0,44,2084,1673;s87_128_0,26,2139,1670;s87_128_1,26,2138,1671;s92_128_0,26,2204,1670;s92_128_1,26,2203,1671;s92_128_2,26,2203,1669;s93_128_0,32,2218,1670;s93_128_1,32,2219,1671;s95_128_0,26,2242,1672;s101_128_0,32,2316,1671;s101_128_1,32,2318,1671;s106_128_0,34,2383,1672;s106_128_1,34,2385,1672;s106_128_2,34,2381,1673;s109_128_0,30,2421,1673;s109_128_1,30,2423,1672;s110_128_0,32,2437,1674;s110_128_1,32,2435,1674;s110_128_2,32,2438,1673;s112_128_0,32,2463,1672;s112_128_1,32,2463,1674;s128_128_0,35,2672,1668;s128_128_1,35,2670,1669;s135_128_0,35,2760,1669;s135_128_1,35,2758,1668;s137_128_0,57,2785,1672;s137_128_1,57,2787,1672;s138_128_0,35,2802,1670;s10_129_0,60,1138,1687;s11_129_0,55,1147,1683;s11_129_1,55,1146,1684;s13_129_0,55,1174,1683;s13_129_1,55,1175,1684;s14_129_0,59,1186,1685;s14_129_1,59,1188,1683;s14_129_2,59,1187,1686;s16_129_0,60,1214,1682;s16_129_1,60,1213,1681;s16_129_2,60,1216,1683;s18_129_0,55,1242,1686;s18_129_1,55,1242,1688;s23_129_0,60,1305,1686;s23_129_1,60,1304,1687;s25_129_0,47,1333,1684;s25_129_1,47,1331,1684;s28_129_0,61,1374,1683;s28_129_1,61,1372,1684;s62_129_0,26,1814,1684;s62_129_1,26,1814,1683;s62_129_2,26,1815,1685;s63_129_0,2,1829,1683;s63_129_1,2,1831,1684;s64_129_0,26,1836,1686;s64_129_1,26,1837,1685;s64_129_2,26,1835,1687;s72_129_0,43,1943,1687;s72_129_1,43,1942,1688;s76_129_0,44,1993,1683;s76_129_1,44,1993,1681;s79_129_0,44,2034,1682;s82_129_0,26,2075,1685;s82_129_1,26,2076,1684;s82_129_2,26,2076,1687;s85_129_0,3,2108,1683;s86_129_0,3,2126,1684;s88_129_0,26,2154,1681;s88_129_1,26,2155,1680;s91_129_0,32,2187,1685;s91_129_1,32,2187,1683;s93_129_0,26,2214,1684;s93_129_1,26,2215,1683;s93_129_2,26,2215,1686;s96_129_0,26,2253,1681;s100_129_0,32,2303,1684;s100_129_1,32,2303,1685;s101_129_0,34,2319,1686;s103_129_0,30,2346,1686;s103_129_1,30,2345,1684;s104_129_0,34,2360,1680;s104_129_1,34,2358,1681;s107_129_0,32,2398,1684;s108_129_0,34,2412,1682;s108_129_1,34,2410,1681;s109_129_0,32,2422,1687;s110_129_0,30,2435,1680;s110_129_1,30,2437,1679;s130_129_0,35,2693,1685;s132_129_0,57,2721,1687;s7_130_0,61,1098,1699;s7_130_1,61,1097,1700;s7_130_2,61,1097,1697;s9_130_0,47,1122,1698;s14_130_0,55,1192,1699;s26_130_0,61,1346,1695;s27_130_0,53,1355,1696;s27_130_1,53,1354,1695;s61_130_0,26,1796,1697;s61_130_1,26,1795,1698;s61_130_2,26,1797,1695;s68_130_0,4,1894,1698;s80_130_0,43,2048,1699;s80_130_1,43,2050,1699;s81_130_0,44,2056,1700;s81_130_1,44,2056,1702;s82_130_0,26,2069,1696;s84_130_0,44,2097,1698;s84_130_1,44,2098,1699;s84_130_2,44,2095,1698;s85_130_0,26,2114,1697;s85_130_1,26,2112,1697;s86_130_0,3,2126,1698;s89_130_0,26,2167,1696;s89_130_1,26,2169,1695;s89_130_2,26,2167,1698;s91_130_0,26,2193,1699;s92_130_0,26,2204,1699;s92_130_1,26,2206,1699;s97_130_0,32,2269,1697;s99_130_0,32,2296,1699;s102_130_0,34,2336,1698;s102_130_1,34,2334,1697;s103_130_0,34,2342,1697;s104_130_0,32,2359,1696;s104_130_1,32,2357,1695;s104_130_2,32,2361,1696;s106_130_0,30,2383,1699;s106_130_1,30,2382,1698;s107_130_0,32,2401,1698;s107_130_1,32,2401,1700;s110_130_0,32,2439,1696;s110_130_1,32,2440,1698;s112_130_0,30,2464,1698;s112_130_1,30,2463,1699;s112_130_2,30,2465,1697;s113_130_0,32,2477,1697;s113_130_1,32,2479,1697;s128_130_0,57,2674,1698;s128_130_1,57,2674,1696;s128_130_2,57,2676,1698;s129_130_0,57,2680,1698;s130_130_0,35,2700,1696;s131_130_0,57,2713,1696;s132_130_0,35,2719,1696;s132_130_1,35,2717,1697;s133_130_0,57,2738,1695;s133_130_1,57,2738,1693;s134_130_0,57,2746,1700;s7_131_0,61,1100,1710;s7_131_1,61,1102,1709;s7_131_2,61,1100,1711;s10_131_0,55,1133,1712;s11_131_0,59,1152,1706;s11_131_1,59,1153,1707;s25_131_0,47,1332,1706;s27_131_0,47,1356,1710;s59_131_0,26,1777,1711;s68_131_0,2,1892,1708;s81_131_0,27,2061,1709;s81_131_1,27,2063,1709;s82_131_0,26,2075,1712;s82_131_1,26,2076,1713;s87_131_0,26,2141,1709;s91_131_0,26,2193,1706;s93_131_0,32,2218,1710;s94_131_0,26,2231,1712;s94_131_1,26,2233,1711;s98_131_0,26,2284,1711;s101_131_0,39,2317,1710;s101_131_1,39,2318,1711;s103_131_0,39,2349,1713;s103_131_1,39,2348,1712;s105_131_0,40,2372,1713;s105_131_1,40,2373,1714;s107_131_0,30,2395,1708;s107_131_1,30,2395,1706;s107_131_2,30,2396,1709;s109_131_0,32,2426,1711;s109_131_1,32,2428,1710;s110_131_0,39,2438,1713;s111_131_0,40,2447,1713;s111_131_1,40,2446,1715;s114_131_0,32,2491,1711;s127_131_0,57,2661,1709;s129_131_0,57,2680,1709;s133_131_0,35,2735,1712;s137_131_0,57,2788,1712;s137_131_1,57,2788,1714;s137_131_2,57,2787,1711;s7_132_0,47,1101,1720;s7_132_1,47,1099,1719;s9_132_0,47,1121,1720;s23_132_0,59,1306,1726;s61_132_0,26,1798,1724;s61_132_1,26,1798,1725;s61_132_2,26,1796,1723;s62_132_0,26,1809,1723;s62_132_1,26,1809,1724;s63_132_0,3,1825,1725;s63_132_1,3,1826,1724;s63_132_2,3,1825,1727;s68_132_0,2,1888,1722;s83_132_0,44,2085,1723;s84_132_0,26,2099,1720;s84_132_1,26,2097,1719;s85_132_0,26,2114,1725;s85_132_1,26,2116,1724;s85_132_2,26,2114,1726;s86_132_0,3,2125,1721;s87_132_0,3,2135,1725;s87_132_1,3,2137,1724;s88_132_0,44,2147,1725;s88_132_1,44,2145,1724;s89_132_0,32,2162,1724;s89_132_1,32,2161,1723;s89_132_2,32,2164,1724;s91_132_0,26,2193,1723;s91_132_1,26,2191,1722;s96_132_0,26,2252,1723;s96_132_1,26,2251,1722;s97_132_0,39,2268,1723;s101_132_0,40,2322,1719;s101_132_1,40,2323,1718;s101_132_2,40,2322,1721;s103_132_0,39,2349,1723;s111_132_0,40,2447,1720;s111_132_1,40,2445,1719;s111_132_2,40,2449,1719;s112_132_0,39,2462,1724;s112_132_1,39,2460,1724;s112_132_2,39,2463,1722;s130_132_0,35,2699,1720;s132_132_0,57,2721,1725;s132_132_1,57,2719,1726;s132_132_2,57,2721,1724;s135_132_0,57,2762,1719;s135_132_1,57,2763,1720;s135_132_2,57,2760,1719;s8_133_0,61,1113,1738;s8_133_1,61,1113,1739;s9_133_0,61,1122,1737;s9_133_1,61,1123,1738;s23_133_0,0,1305,1736;s23_133_1,0,1307,1736;s26_133_0,53,1346,1736;s26_133_1,53,1345,1735;s27_133_0,61,1354,1738;s28_133_0,61,1368,1738;s28_133_1,61,1366,1738;s63_133_0,26,1823,1739;s63_133_1,26,1825,1738;s64_133_0,3,1839,1738;s64_133_1,3,1839,1736;s64_133_2,3,1840,1739;s65_133_0,2,1855,1738;s65_133_1,2,1854,1739;s66_133_0,2,1864,1736;s66_133_1,2,1864,1737;s66_133_2,2,1863,1735;s85_133_0,44,2110,1738;s85_133_1,44,2111,1739;s86_133_0,44,2126,1736;s86_133_1,44,2128,1736;s97_133_0,14,2270,1737;s97_133_1,14,2269,1736;s101_133_0,18,2321,1736;s105_133_0,18,2373,1738;s105_133_1,18,2375,1739;s106_133_0,18,2387,1739;s107_133_0,45,2400,1734;s111_133_0,18,2448,1732;s114_133_0,34,2490,1736;s127_133_0,57,2657,1736;s127_133_1,57,2657,1735;s130_133_0,57,2694,1735;s131_133_0,57,2709,1737;s131_133_1,57,2710,1738;s131_133_2,57,2707,1738;s132_133_0,57,2720,1738;s132_133_1,57,2720,1739;s7_134_0,53,1096,1752;s10_134_0,60,1137,1750;s10_134_1,60,1135,1750;s11_134_0,55,1149,1748;s11_134_1,55,1147,1747;s11_134_2,55,1151,1747;s26_134_0,53,1345,1749;s26_134_1,53,1344,1748;s26_134_2,53,1347,1748;s27_134_0,47,1358,1748;s27_134_1,47,1360,1747;s58_134_0,3,1762,1751;s58_134_1,3,1764,1751;s59_134_0,3,1773,1752;s60_134_0,3,1789,1747;s64_134_0,44,1842,1751;s64_134_1,44,1841,1753;s64_134_2,44,1841,1750;s80_134_0,44,2049,1748;s80_134_1,44,2047,1748;s87_134_0,3,2136,1749;s87_134_1,3,2138,1748;s87_134_2,3,2136,1750;s88_134_0,26,2147,1749;s88_134_1,26,2148,1748;s89_134_0,26,2165,1749;s90_134_0,26,2177,1749;s90_134_1,26,2179,1748;s112_134_0,18,2466,1749;s112_134_1,18,2465,1750;s131_134_0,57,2711,1749;s133_134_0,57,2732,1751;s133_134_1,57,2730,1751;s136_134_0,57,2778,1752;s23_135_0,55,1307,1759;s27_135_0,53,1357,1765;s66_135_0,3,1867,1763;s68_135_0,43,1892,1763;s83_135_0,26,2083,1763;s83_135_1,26,2084,1763;s84_135_0,3,2098,1763;s84_135_1,3,2096,1762;s84_135_2,3,2100,1763;s88_135_0,26,2152,1760;s88_135_1,26,2154,1760;s89_135_0,44,2165,1764;s89_135_1,44,2166,1763;s89_135_2,44,2166,1766;s94_135_0,32,2230,1762;s94_135_1,32,2230,1764;s97_135_0,45,2266,1763;s97_135_1,45,2264,1763;s113_135_0,40,2477,1763;s113_135_1,40,2476,1763;s114_135_0,40,2492,1761;s115_135_0,32,2505,1765;s115_135_1,32,2505,1764;s115_135_2,32,2507,1766;s116_135_0,34,2514,1763;s117_135_0,30,2527,1761;s117_135_1,30,2528,1763;s118_135_0,32,2539,1759;s130_135_0,35,2695,1762;s130_135_1,35,2697,1761;s130_135_2,35,2695,1763;s133_135_0,57,2737,1758;s133_135_1,57,2735,1757;s133_135_2,57,2739,1758;s134_135_0,35,2745,1759;s134_135_1,35,2744,1758;s134_135_2,35,2747,1759;s135_135_0,35,2762,1763;s135_135_1,35,2763,1765;s135_135_2,35,2760,1763;s136_135_0,57,2773,1762;s136_135_1,57,2773,1764;s136_135_2,57,2772,1761;s137_135_0,35,2786,1761;s137_135_1,35,2785,1759;s138_135_0,57,2800,1763;s138_135_1,57,2801,1761;s8_136_0,47,1114,1776;s9_136_0,53,1127,1775;s9_136_1,53,1129,1775;s26_136_0,61,1346,1777;s26_136_1,61,1346,1775;s60_136_0,44,1786,1777;s60_136_1,44,1787,1778;s60_136_2,44,1784,1777;s64_136_0,26,1841,1776;s66_136_0,26,1863,1775;s66_136_1,26,1863,1777;s66_136_2,26,1861,1774;s69_136_0,43,1900,1778;s69_136_1,43,1901,1777;s81_136_0,3,2060,1775;s81_136_1,3,2062,1775;s81_136_2,3,2058,1776;s87_136_0,26,2136,1777;s87_136_1,26,2137,1776;s90_136_0,26,2174,1774;s90_136_1,26,2172,1774;s90_136_2,26,2176,1774;s91_136_0,32,2192,1778;s91_136_1,32,2194,1778;s95_136_0,40,2243,1777;s113_136_0,40,2478,1774;s114_136_0,39,2487,1777;s114_136_1,39,2486,1778;s114_136_2,39,2488,1776;s116_136_0,34,2516,1775;s116_136_1,34,2517,1774;s130_136_0,57,2699,1775;s130_136_1,57,2697,1774;s130_136_2,57,2700,1775;s131_136_0,35,2713,1778;s132_136_0,57,2721,1771;s132_136_1,57,2723,1771;s132_136_2,57,2720,1772;s136_136_0,35,2778,1772;s137_136_0,57,2785,1775;s137_136_1,57,2783,1774;s5_137_0,61,1073,1789;s5_137_1,61,1074,1790;s5_137_2,61,1071,1789;s10_137_0,60,1138,1785;s23_137_0,44,1309,1789;s23_137_1,44,1310,1790;s59_137_0,44,1774,1789;s59_137_1,44,1773,1788;s65_137_0,44,1850,1787;s68_137_0,27,1889,1790;s69_137_0,43,1905,1784;s69_137_1,43,1905,1786;s80_137_0,43,2048,1785;s80_137_1,43,2048,1787;s83_137_0,26,2088,1787;s83_137_1,26,2089,1786;s83_137_2,26,2088,1789;s84_137_0,3,2102,1788;s89_137_0,44,2167,1791;s90_137_0,26,2174,1785;s90_137_1,26,2176,1786;s90_137_2,26,2173,1786;s96_137_0,39,2253,1788;s96_137_1,39,2251,1787;s113_137_0,40,2474,1784;s114_137_0,32,2487,1787;s114_137_1,32,2487,1789;s116_137_0,34,2518,1791;s116_137_1,34,2520,1791;s116_137_2,34,2517,1793;s118_137_0,30,2540,1791;s133_137_0,57,2732,1786;s6_138_0,53,1087,1802;s6_138_1,53,1087,1804;s24_138_0,26,1322,1803;s24_138_1,26,1323,1801;s26_138_0,24,1347,1801;s26_138_1,24,1348,1800;s28_138_0,24,1373,1804;s28_138_1,24,1372,1805;s28_138_2,24,1372,1802;s58_138_0,44,1764,1801;s61_138_0,44,1798,1801;s61_138_1,44,1799,1803;s68_138_0,26,1887,1802;s68_138_1,26,1887,1800;s80_138_0,44,2050,1803;s80_138_1,44,2049,1802;s80_138_2,44,2051,1804;s86_138_0,44,2127,1802;s87_138_0,3,2136,1801;s89_138_0,26,2162,1802;s89_138_1,26,2162,1800;s89_138_2,26,2164,1803;s115_138_0,32,2500,1804;s115_138_1,32,2501,1803;s118_138_0,30,2539,1799;s118_138_1,30,2541,1799;s8_139_0,61,1112,1815;s8_139_1,61,1110,1815;s11_139_0,59,1149,1815;s11_139_1,59,1147,1816;s23_139_0,43,1307,1815;s23_139_1,43,1305,1815;s23_139_2,43,1309,1814;s25_139_0,43,1328,1816;s25_139_1,43,1326,1816;s64_139_0,3,1836,1816;s64_139_1,3,1838,1817;s66_139_0,26,1864,1813;s66_139_1,26,1864,1811;s69_139_0,44,1902,1816;s70_139_0,44,1916,1811;s70_139_1,44,1917,1813;s71_139_0,44,1933,1813;s71_139_1,44,1935,1814;s72_139_0,27,1944,1814;s72_139_1,27,1944,1816;s72_139_2,27,1942,1813;s73_139_0,44,1958,1813;s73_139_1,44,1960,1814;s73_139_2,44,1956,1814;s79_139_0,43,2030,1816;s79_139_1,43,2032,1815;s79_139_2,43,2031,1817;s82_139_0,3,2072,1815;s82_139_1,3,2073,1816;s82_139_2,3,2070,1815;s83_139_0,3,2087,1812;s84_139_0,26,2101,1813;s84_139_1,26,2100,1812;s86_139_0,3,2122,1815;s87_139_0,3,2138,1816;s88_139_0,44,2152,1816;s89_139_0,3,2160,1815;s89_139_1,3,2159,1815;s90_139_0,3,2174,1815;s90_139_1,3,2176,1815;s90_139_2,3,2173,1815;s92_139_0,32,2205,1815;s92_139_1,32,2203,1814;s94_139_0,32,2227,1815;s94_139_1,32,2228,1816;s94_139_2,32,2225,1815;s95_139_0,32,2240,1816;s96_139_0,40,2253,1814;s96_139_1,40,2253,1813;s96_139_2,40,2254,1816;s97_139_0,18,2271,1817;s97_139_1,18,2270,1819;s97_139_2,18,2269,1816;s114_139_0,32,2488,1814;s115_139_0,30,2501,1814;s115_139_1,30,2501,1813;s7_140_0,53,1100,1828;s7_140_1,53,1102,1829;s10_140_0,53,1134,1830;s15_140_0,59,1199,1828;s18_140_0,0,1241,1826;s19_140_0,59,1256,1825;s20_140_0,55,1265,1826;s20_140_1,55,1267,1827;s21_140_0,43,1281,1830;s21_140_1,43,1281,1832;s25_140_0,24,1335,1828;s27_140_0,61,1356,1826;s28_140_0,24,1371,1830;s64_140_0,3,1842,1829;s69_140_0,26,1900,1828;s69_140_1,26,1902,1828;s69_140_2,26,1899,1829;s81_140_0,27,2058,1828;s81_140_1,27,2057,1830;s82_140_0,44,2076,1827;s88_140_0,24,2148,1828;s88_140_1,24,2146,1829;s88_140_2,24,2148,1827;s90_140_0,3,2177,1829;s90_140_1,3,2179,1829;s91_140_0,24,2187,1828;s94_140_0,30,2231,1827;s96_140_0,18,2257,1828;s96_140_1,18,2256,1827;s97_140_0,45,2268,1827;s113_140_0,40,2477,1830;s8_141_0,53,1107,1842;s13_141_0,60,1178,1840;s13_141_1,60,1178,1841;s13_141_2,60,1177,1838;s14_141_0,60,1188,1842;s14_141_1,60,1187,1841;s19_141_0,60,1257,1841;s19_141_1,60,1256,1843;s20_141_0,43,1265,1841;s20_141_1,43,1264,1842;s27_141_0,29,1359,1842;s27_141_1,29,1359,1844;s28_141_0,29,1369,1840;s28_141_1,29,1369,1841;s28_141_2,29,1369,1838;s60_141_0,3,1789,1836;s60_141_1,3,1787,1836;s61_141_0,3,1800,1842;s64_141_0,44,1836,1843;s65_141_0,44,1848,1842;s65_141_1,44,1846,1842;s66_141_0,26,1861,1838;s66_141_1,26,1859,1838;s67_141_0,3,1878,1842;s67_141_1,3,1878,1840;s68_141_0,3,1888,1836;s68_141_1,3,1890,1836;s72_141_0,26,1943,1838;s72_141_1,26,1944,1837;s72_141_2,26,1944,1840;s77_141_0,26,2007,1840;s77_141_1,26,2007,1841;s78_141_0,27,2021,1841;s78_141_1,27,2021,1843;s79_141_0,26,2030,1840;s81_141_0,3,2062,1841;s81_141_1,3,2063,1840;s82_141_0,3,2069,1842;s82_141_1,3,2067,1842;s83_141_0,44,2086,1836;s83_141_1,44,2088,1837;s86_141_0,3,2122,1840;s88_141_0,24,2152,1840;s89_141_0,24,2163,1843;s92_141_0,34,2203,1840;s96_141_0,40,2251,1841;s96_141_1,40,2250,1841;s97_141_0,18,2269,1836;s97_141_1,18,2269,1835;s97_141_2,18,2270,1837;s116_141_0,32,2517,1840;s117_141_0,30,2525,1836;s117_141_1,30,2523,1834;s117_141_2,30,2526,1836;s9_142_0,61,1125,1855;s9_142_1,61,1125,1854;s11_142_0,53,1147,1851;s11_142_1,53,1147,1850;s12_142_0,47,1160,1854;s15_142_0,61,1203,1855;s16_142_0,61,1215,1852;s16_142_1,61,1216,1854;s16_142_2,61,1213,1852;s19_142_0,55,1253,1850;s19_142_1,55,1252,1849;s20_142_0,61,1265,1854;s20_142_1,61,1264,1855;s20_142_2,61,1265,1852;s21_142_0,26,1282,1849;s21_142_1,26,1280,1848;s24_142_0,61,1317,1855;s24_142_1,61,1316,1854;s66_142_0,3,1868,1849;s66_142_1,3,1869,1851;s69_142_0,3,1903,1854;s76_142_0,26,1998,1853;s76_142_1,26,1996,1853;s78_142_0,44,2020,1849;s78_142_1,44,2019,1848;s80_142_0,26,2047,1854;s80_142_1,26,2048,1855;s81_142_0,3,2058,1856;s81_142_1,3,2058,1858;s82_142_0,3,2075,1851;s87_142_0,24,2134,1855;s87_142_1,24,2136,1856;s93_142_0,34,2212,1856;s93_142_1,34,2210,1856;s97_142_0,18,2267,1851;s113_142_0,39,2479,1854;s113_142_1,39,2480,1853;s113_142_2,39,2479,1856;s115_142_0,30,2504,1850;s115_142_1,30,2503,1852;s115_142_2,30,2503,1849;s116_142_0,30,2515,1856;s118_142_0,34,2537,1853;s118_142_1,34,2538,1852;s118_142_2,34,2537,1854;s16_143_0,53,1214,1868;s16_143_1,53,1215,1866;s16_143_2,53,1214,1869;s17_143_0,61,1226,1869;s17_143_1,61,1225,1868;s18_143_0,47,1244,1868;s18_143_1,47,1243,1869;s19_143_0,61,1252,1869;s25_143_0,61,1335,1863;s25_143_1,61,1336,1861;s25_143_2,61,1336,1864;s59_143_0,26,1777,1866;s59_143_1,26,1776,1868;s61_143_0,44,1796,1867;s62_143_0,3,1810,1866;s62_143_1,3,1809,1867;s67_143_0,3,1881,1865;s67_143_1,3,1879,1865;s67_143_2,3,1882,1864;s75_143_0,44,1979,1866;s75_143_1,44,1980,1864;s75_143_2,44,1980,1867;s79_143_0,44,2037,1869;s79_143_1,44,2035,1870;s79_143_2,44,2037,1867;s80_143_0,26,2046,1867;s84_143_0,24,2096,1866;s86_143_0,24,2126,1863;s90_143_0,3,2174,1868;s93_143_0,34,2214,1865;s93_143_1,34,2216,1865;s94_143_0,34,2232,1864;s94_143_1,34,2233,1865;s114_143_0,40,2491,1868;s114_143_1,40,2491,1866;s114_143_2,40,2492,1869;s13_144_0,61,1172,1881;s13_144_1,61,1173,1882;s15_144_0,61,1199,1879;s15_144_1,61,1198,1880;s17_144_0,53,1225,1881;s21_144_0,24,1277,1879;s23_144_0,24,1305,1879;s23_144_1,24,1304,1878;s23_144_2,24,1307,1879;s63_144_0,3,1828,1876;s67_144_0,26,1879,1879;s70_144_0,26,1918,1879;s70_144_1,26,1916,1878;s70_144_2,26,1919,1879;s71_144_0,26,1930,1882;s71_144_1,26,1930,1880;s78_144_0,3,2024,1882;s83_144_0,24,2085,1881;s84_144_0,24,2096,1881;s87_144_0,44,2134,1880;s91_144_0,44,2190,1878;s95_144_0,34,2238,1878;s113_144_0,39,2472,1879;s116_144_0,30,2516,1881;s116_144_1,30,2516,1879;s55_145_0,44,1721,1888;s55_145_1,44,1722,1890;s64_145_0,3,1836,1893;s65_145_0,3,1849,1894;s65_145_1,3,1849,1896;s66_145_0,44,1868,1888;s66_145_1,44,1870,1889;s67_145_0,3,1878,1894;s67_145_1,3,1879,1893;s67_145_2,3,1877,1895;s69_145_0,3,1901,1894;s70_145_0,44,1917,1894;s70_145_1,44,1917,1892;s83_145_0,24,2086,1891;s83_145_1,24,2084,1890;s84_145_0,44,2099,1889;s86_145_0,24,2123,1888;s86_145_1,24,2125,1887;s88_145_0,3,2153,1891;s94_145_0,30,2231,1890;s96_145_0,32,2252,1893;s97_145_0,39,2268,1892;s97_145_1,39,2270,1891;s98_145_0,18,2282,1893;s102_145_0,45,2332,1890;s102_145_1,45,2330,1889;s102_145_2,45,2333,1889;s111_145_0,18,2449,1891;s113_145_0,40,2479,1892;s113_145_1,40,2479,1891;s54_146_0,26,1710,1908;s54_146_1,26,1711,1908;s54_146_2,26,1708,1908;s56_146_0,26,1733,1908;s56_146_1,26,1735,1908;s59_146_0,26,1777,1907;s59_146_1,26,1775,1907;s59_146_2,26,1778,1906;s60_146_0,3,1789,1908;s60_146_1,3,1789,1909;s62_146_0,26,1816,1907;s62_146_1,26,1815,1908;s63_146_0,44,1827,1906;s63_146_1,44,1829,1907;s70_146_0,44,1920,1904;s70_146_1,44,1918,1904;s86_146_0,44,2128,1902;s90_146_0,24,2176,1906;s90_146_1,24,2177,1905;s91_146_0,24,2192,1901;s91_146_1,24,2192,1899;s94_146_0,34,2225,1908;s98_146_0,32,2281,1907;s98_146_1,32,2282,1906;s99_146_0,32,2295,1907;s99_146_1,32,2293,1908;s99_146_2,32,2296,1906;s112_146_0,39,2462,1907;s112_146_1,39,2462,1908;s114_146_0,62,2492,1906;s116_146_0,30,2515,1904;s116_146_1,30,2514,1902;s117_146_0,30,2524,1908;s59_147_0,3,1770,1917;s61_147_0,44,1797,1918;s69_147_0,44,1901,1914;s69_147_1,44,1902,1915;s71_147_0,3,1930,1918;s73_147_0,26,1952,1914;s73_147_1,26,1953,1916;s84_147_0,3,2099,1921;s84_147_1,3,2097,1921;s86_147_0,3,2124,1921;s90_147_0,24,2175,1918;s90_147_1,24,2176,1917;s90_147_2,24,2176,1919;s91_147_0,3,2188,1917;s91_147_1,3,2189,1915;s92_147_0,30,2203,1915;s92_147_1,30,2205,1914;s93_147_0,34,2214,1921;s93_147_1,34,2215,1920;s95_147_0,34,2242,1921;s96_147_0,30,2251,1920;s96_147_1,30,2251,1921;s96_147_2,30,2250,1919;s97_147_0,30,2266,1916;s97_147_1,30,2265,1915;s102_147_0,32,2334,1917;s102_147_1,32,2336,1916;s102_147_2,32,2333,1918;s103_147_0,32,2342,1918;s106_147_0,34,2384,1916;s106_147_1,34,2383,1915;s107_147_0,30,2398,1921;s107_147_1,30,2399,1919;s109_147_0,30,2420,1920;s109_147_1,30,2418,1920;s111_147_0,62,2449,1917;s111_147_1,62,2450,1916;s111_147_2,62,2448,1918;s115_147_0,30,2498,1914;s115_147_1,30,2497,1913;s118_147_0,62,2544,1921;s118_147_1,62,2542,1922;s119_147_0,32,2555,1917;s85_148_0,24,2115,1931;s87_148_0,3,2136,1933;s87_148_1,3,2138,1933;s87_148_2,3,2135,1933;s90_148_0,44,2179,1933;s90_148_1,44,2181,1934;s92_148_0,44,2199,1927;s92_148_1,44,2198,1927;s98_148_0,34,2278,1933;s98_148_1,34,2276,1932;s102_148_0,30,2334,1928;s104_148_0,34,2357,1933;s85_149_0,44,2111,1944;s85_149_1,44,2113,1945;s85_149_2,44,2109,1945;s86_149_0,3,2124,1943;s86_149_1,3,2126,1943;s90_149_0,44,2177,1946;s91_149_0,3,2186,1941;s93_149_0,34,2212,1945;s95_149_0,30,2243,1944;s96_149_0,34,2257,1945;s96_149_1,34,2258,1944;s99_149_0,34,2295,1947;s99_149_1,34,2293,1948;s99_149_2,34,2295,1945;s106_149_0,32,2387,1940;s106_149_1,32,2386,1941;s112_149_0,62,2462,1946;s112_149_1,62,2463,1947;s113_149_0,34,2479,1945;s113_149_1,34,2481,1945;s114_149_0,30,2489,1944;s90_150_0,24,2175,1957;s92_150_0,44,2202,1960;s92_150_1,44,2200,1960;s98_150_0,34,2281,1960;s106_150_0,34,2384,1956;s107_150_0,30,2398,1959;s107_150_1,30,2396,1959;s107_150_2,30,2399,1958;s108_150_0,32,2409,1957;s108_150_1,32,2408,1955;s93_151_0,24,2213,1969;b0_0,0,4021,32;b0_1,44,4029,40;b0_2,44,4040,47;b0_3,0,4049,43;b0_4,0,4062,31;b0_5,44,4038,28;b0_6,44,4040,25;b0_7,38,4041,27;b0_8,44,4041,18;j0,63,4037,21;b1_0,51,4130,45;b1_1,33,4118,19;b1_2,51,4117,32;b1_3,14,4115,37;b1_4,14,4107,21;b1_5,14,4106,29;b1_6,51,4093,38;b1_7,14,4094,28;b1_8,14,4087,11;b1_9,14,4088,16;j1,64,4085,15;b2_0,35,4184,14;b2_1,38,4179,15;b2_2,35,4209,17;b2_3,35,4200,17;b2_4,35,4204,36;b2_5,35,4207,41;b2_6,33,4184,45;b2_7,38,4190,40;b2_8,35,4165,43;b2_9,38,4167,43;j2,65,4161,43;b3_0,41,4253,44;b3_1,14,4249,41;b3_2,41,4252,17;b3_3,41,4253,14;b3_4,41,4271,38;b3_5,14,4268,43;b3_6,51,4267,17;b3_7,41,4266,16;b3_8,14,4259,29;b3_9,14,4257,34;b3_10,51,4253,29;j3,66,4257,31;b4_0,24,4317,20;b4_1,24,4327,31;b4_2,67,4315,25;b4_3,24,4312,33;b4_4,24,4325,27;b4_5,24,4330,29;b4_6,24,4325,18;b4_7,67,4350,35;b4_8,68,4332,43;b4_9,68,4310,36;j4,69,4305,40;b5_0,70,4393,17;b5_1,70,4398,26;b5_2,8,4382,35;b5_3,71,4395,39;b5_4,71,4418,34;b5_5,71,4423,42;b5_6,71,4414,22;b5_7,8,4421,18;b5_8,71,4421,20;j5,72,4417,20;b6_0,8,4478,39;b6_1,8,4475,43;b6_2,8,4482,18;b6_3,5,4478,16;b6_4,8,4457,37;b6_5,8,4459,40;b6_6,5,4459,20;b6_7,8,4460,18;b6_8,8,4475,29;b6_9,5,4472,25;b6_10,5,4472,27;j6,73,4469,29;b7_0,74,4525,38;b7_1,75,4536,20;b7_2,75,4538,30;b7_3,74,4544,41;b7_4,76,4545,29;b7_5,76,4551,17;b7_6,74,4558,40;b7_7,76,4568,19;b7_8,75,4567,14;b8_0,74,4592,16;b8_1,76,4597,19;b8_2,76,4604,39;b8_3,77,4603,41;b8_4,77,4609,16;b8_5,76,4612,14;b8_6,77,4609,13;b8_7,76,4611,25;b8_8,76,4626,47;b8_9,77,4627,44;b8_10,74,4624,21;b8_11,77,4624,23;j8,78,4627,23;b9_0,79,4668,28;b9_1,79,4668,31;b9_2,41,4664,42;b9_3,79,4679,33;b9_4,31,4691,43;b9_5,79,4683,20;b9_6,31,4685,17;b9_7,79,4704,19;b9_8,31,4704,20;b9_9,31,4707,29;b10_0,79,4734,42;b10_1,41,4785,19;b10_2,41,4785,44;b10_3,5,4759,25;b10_4,5,4758,25;b10_5,5,4766,30;b10_6,79,4760,34;b10_7,5,4768,36;b10_8,79,4768,30;b10_9,5,4769,29;b10_10,79,4758,30;j10,80,4761,32;b11_0,68,4832,19;b11_1,68,4840,15;b11_2,31,4856,14;b11_3,31,4851,14;b11_4,5,4854,38;b11_5,31,4850,42;b11_6,31,4834,41;b11_7,5,4825,37;b11_8,5,4805,38;b11_9,31,4809,38;j11,81,4809,42;b12_0,55,4880,36;b12_1,52,4890,36;b12_2,55,4915,39;b12_3,55,4919,40;b12_4,55,4880,15;b12_5,55,4889,20;b12_6,79,4895,14;b12_7,55,4904,20;b12_8,79,4915,15;b12_9,79,4922,20;b12_10,52,4926,27;b12_11,79,4928,25;b12_12,55,4923,24;b13_0,79,4952,35;b13_1,79,4961,33;b13_2,79,4980,33;b13_3,79,4990,37;b13_4,82,4999,36;b13_5,82,4951,16;b13_6,55,4951,13;b13_7,82,5000,15;b13_8,82,4998,14;b13_9,79,4979,45;b13_10,82,4982,44;b13_11,79,4980,49;j13,83,4975,46;b14_0,84,5042,12;b14_1,84,5043,14;b14_2,85,5038,12;b14_3,84,5056,30;b14_4,84,5057,33;b14_5,84,5061,33;b14_6,85,5069,44;b14_7,86,5071,42;b14_8,84,5067,41;b14_9,86,5070,22;b14_10,84,5072,20;b14_11,85,5067,23;b15_0,87,5100,41;b15_1,85,5106,39;b15_2,85,5114,41;b15_3,84,5125,40;b15_4,87,5131,40;b15_5,85,5140,41;b15_6,87,5099,19;b15_7,87,5117,21;b15_8,85,5124,20;b15_9,87,5132,19;b15_10,87,5140,20;b15_11,87,5140,26;b15_12,85,5143,27;b15_13,87,5140,29;j15,88,5143,31;b16_0,76,5217,42;b16_1,75,5205,26;b16_2,75,5191,23;b16_3,76,5181,24;b16_4,75,5169,20;b16_5,76,5178,33;b16_6,74,5196,31;b16_7,75,5195,29;b16_8,75,5203,30;j16,89,5197,35;b17_0,90,5265,26;b17_1,91,5270,35;b17_2,91,5265,38;b17_3,91,5249,28;b17_4,91,5260,24;b17_5,90,5269,27;b17_6,91,5262,23;b17_7,91,5245,21;b17_8,90,5276,22;j17,92,5279,23;b18_0,93,5330,43;b18_1,77,5328,43;b18_2,74,5326,14;b18_3,93,5330,17;b18_4,93,5350,39;b18_5,77,5343,45;b18_6,77,5349,21;b18_7,74,5344,18;b18_8,74,5338,26;b18_9,93,5340,28;j18,94,5335,31;b19_0,95,5389,24;b19_1,41,5391,31;b19_2,41,5393,34;b19_3,95,5404,18;b19_4,95,5401,30;b19_5,95,5412,41;b19_6,95,5412,27;b19_7,41,5422,24;b19_8,95,5416,37;b19_9,95,5425,40;b19_10,17,5427,25;b19_11,17,5434,17;b20_0,95,5468,13;b20_1,95,5491,19;b20_2,41,5501,26;b20_3,79,5505,42;b20_4,79,5483,44;b20_5,41,5468,46;b20_6,41,5456,34;b20_7,95,5484,24;b20_8,41,5484,28;b20_9,79,5481,23;b20_10,41,5486,36;j20,96,5479,30;b21_0,70,5568,16;b21_1,70,5554,37;b21_2,97,5558,24;b21_3,70,5546,16;b21_4,97,5535,41;b21_5,70,5538,40;b21_6,70,5540,29;b21_7,97,5528,21;b21_8,70,5527,15;b21_9,71,5523,14;b22_0,98,5643,35;b22_1,99,5634,37;b22_2,97,5627,23;b22_3,98,5636,32;b22_4,99,5632,26;b22_5,97,5612,35;b22_6,99,5615,33;b22_7,98,5615,41;b22_8,99,5602,44;b22_9,97,5604,25;b22_10,98,5606,17;b22_11,97,5608,25;b22_12,97,5614,14;j22,100,5617,15;b23_0,98,5688,21;b23_1,97,5683,34;b23_2,70,5682,38;b23_3,97,5695,37;b23_4,97,5695,25;b23_5,97,5699,28;b23_6,97,5692,24;b23_7,98,5702,38;b23_8,97,5669,29;b23_9,97,5692,20;j23,101,5689,17;b24_0,0,5755,40;b24_1,0,5764,45;b24_2,44,5786,41;b24_3,44,5783,42;b24_4,44,5787,21;b24_5,0,5792,19;b24_6,44,5759,15;b24_7,0,5767,16;b24_8,0,5741,17;b24_9,44,5747,19;j24,102,5745,17;b25_0,51,5832,27;b25_1,33,5830,28;b25_2,51,5842,42;b25_3,51,5841,43;b25_4,33,5849,16;b25_5,33,5846,32;b25_6,51,5853,30;b25_7,33,5864,25;b25_8,51,5863,44;j25,103,5863,41;b26_0,79,5894,19;b26_1,79,5928,24;b26_2,41,5900,24;b26_3,41,5929,28;b26_4,41,5897,35;b26_5,79,5923,36;b26_6,79,5919,43;b26_7,41,5905,42;b26_8,79,5919,40;j26,104,5911,44;b27_0,105,5973,19;b27_1,105,5992,29;b27_2,106,5982,29;b27_3,107,5978,38;b27_4,105,5995,18;b27_5,107,6003,23;b27_6,105,5968,32;b27_7,105,5961,34;b27_8,107,6008,39;b28_0,106,4053,97;b28_1,108,4050,100;b28_2,109,4045,69;b28_3,106,4051,77;b28_4,106,4027,97;b28_5,109,4025,98;b28_6,108,4028,78;b28_7,108,4034,75;b28_8,108,4043,91;b28_9,108,4045,92;b28_10,109,4041,90;j28,110,4041,87;b29_0,76,4113,71;b29_1,76,4112,74;b29_2,74,4138,72;b29_3,76,4133,71;b29_4,74,4133,96;b29_5,75,4131,99;b29_6,75,4111,97;b29_7,74,4106,98;b29_8,76,4093,98;b29_9,76,4094,97;b30_0,77,4182,89;b30_1,76,4165,83;b30_2,77,4176,86;b30_3,74,4183,78;b30_4,74,4188,87;b30_5,74,4175,79;b30_6,77,4178,81;b30_7,74,4168,77;b30_8,77,4163,85;b30_9,74,4164,74;b30_10,74,4180,72;b30_11,76,4204,78;j30,111,4199,80;b31_0,75,4231,98;b31_1,53,4237,102;b31_2,53,4258,89;b31_3,53,4256,78;b31_4,75,4259,82;b31_5,53,4266,97;b31_6,53,4263,101;b31_7,75,4279,96;b31_8,54,4275,76;j31,112,4279,78;b32_0,54,4347,75;b32_1,54,4345,78;b32_2,8,4329,101;b32_3,54,4322,80;b32_4,53,4324,88;b32_5,54,4316,102;b32_6,54,4317,104;b32_7,53,4302,77;b32_8,54,4306,76;b32_9,8,4301,70;b33_0,53,4403,76;b33_1,75,4408,87;b33_2,76,4410,82;b33_3,75,4400,91;b33_4,76,4396,91;b33_5,75,4413,92;b33_6,53,4399,79;b33_7,75,4410,71;b33_8,53,4423,97;b33_9,76,4415,96;b33_10,53,4374,89;j33,113,4377,88;b34_0,5,4495,76;b34_1,8,4491,75;b34_2,5,4479,82;b34_3,50,4472,69;b34_4,5,4466,73;b34_5,8,4468,85;b34_6,5,4467,88;b34_7,50,4475,96;b34_8,8,4450,89;b34_9,5,4453,76;b35_0,54,4532,98;b35_1,53,4537,100;b35_2,8,4532,68;b35_3,53,4532,74;b35_4,54,4556,96;b35_5,53,4554,95;b35_6,53,4553,71;b35_7,53,4557,76;b35_8,54,4542,88;b35_9,53,4543,86;b35_10,53,4538,83;j35,114,4541,85;b36_0,5,4621,98;b36_1,79,4618,100;b36_2,31,4633,97;b36_3,31,4641,99;b36_4,5,4636,75;b36_5,79,4636,71;b36_6,5,4613,72;b36_7,31,4618,72;b36_8,5,4595,69;b36_9,79,4603,70;j36,115,4599,73;b37_0,79,4704,75;b37_1,79,4700,78;b37_2,79,4685,96;b37_3,82,4687,93;b37_4,79,4689,96;b37_5,79,4679,70;b37_6,116,4675,69;b37_7,79,4679,78;b37_8,79,4660,93;b37_9,82,4666,92;b37_10,79,4668,94;b38_0,79,4783,86;b38_1,79,4783,100;b38_2,82,4771,86;b38_3,82,4758,86;b38_4,79,4765,75;b38_5,116,4769,66;b38_6,82,4758,96;b38_7,116,4759,76;b38_8,82,4747,78;b38_9,116,4741,86;b38_10,82,4732,84;b38_11,82,4750,95;b38_12,116,4741,75;b38_13,116,4738,68;b39_0,116,4804,70;b39_1,82,4818,74;b39_2,82,4840,71;b39_3,117,4858,73;b39_4,116,4808,91;b39_5,116,4857,85;b39_6,82,4819,90;b39_7,116,4825,103;b39_8,116,4822,104;b39_9,117,4836,99;b39_10,116,4838,103;b39_11,82,4837,103;b39_12,116,4832,84;j39,118,4831,101;b40_0,53,4879,68;b40_1,53,4887,67;b40_2,119,4890,73;b40_3,86,4892,84;b40_4,119,4903,86;b40_5,119,4883,86;b40_6,86,4879,97;b40_7,119,4898,97;b40_8,86,4911,99;b40_9,119,4920,88;b40_10,119,4915,88;b40_11,119,4922,75;b40_12,119,4900,66;b40_13,86,4907,68;b40_14,86,4910,72;b41_0,120,4965,76;b41_1,120,4965,73;b41_2,119,4962,75;b41_3,121,4977,94;b41_4,120,4978,96;b41_5,120,4981,97;b41_6,120,4987,75;b41_7,120,4990,74;b41_8,121,4990,71;b41_9,121,4992,71;b41_10,121,5004,91;b41_11,120,4967,84;j41,122,5001,93;b42_0,60,5068,80;b42_1,50,5070,77;b42_2,50,5061,96;b42_3,60,5050,78;b42_4,60,5039,93;b42_5,50,5021,78;b42_6,50,5026,97;b42_7,50,5023,98;b42_8,60,5026,100;b43_0,50,5105,85;b43_1,5,5111,82;b43_2,50,5103,94;b43_3,50,5124,81;b43_4,5,5125,77;b43_5,50,5121,93;b43_6,50,5113,97;b43_7,60,5113,95;b43_8,60,5143,74;b43_9,50,5140,84;b43_10,5,5133,85;b43_11,60,5136,87;b44_0,50,5189,73;b44_1,50,5186,73;b44_2,50,5213,75;b44_3,5,5210,84;b44_4,5,5207,87;b44_5,50,5190,87;b44_6,50,5191,91;b44_7,50,5166,86;b44_8,5,5170,85;b44_9,50,5191,103;b44_10,60,5168,102;b44_11,5,5174,101;b44_12,5,5205,99;b44_13,5,5209,94;b44_14,50,5217,100;b44_15,5,5214,93;j44,123,5211,99;b45_0,44,5281,95;b45_1,0,5274,93;b45_2,44,5275,80;b45_3,44,5270,80;b45_4,17,5272,85;b45_5,44,5255,93;b45_6,44,5244,75;b45_7,0,5239,91;b45_8,44,5239,96;b45_9,0,5239,94;b46_0,52,5351,73;b46_1,42,5347,70;b46_2,52,5345,91;b46_3,52,5342,95;b46_4,42,5319,86;b46_5,0,5333,90;b46_6,0,5331,77;b46_7,42,5331,83;b46_8,42,5326,85;b46_9,42,5329,79;b46_10,52,5333,96;b46_11,42,5335,100;j46,124,5329,97;b47_0,5,5411,99;b47_1,50,5414,98;b47_2,5,5394,87;b47_3,68,5381,84;b47_4,68,5431,89;b47_5,68,5433,90;b47_6,68,5409,76;b47_7,5,5389,71;b47_8,5,5394,73;b47_9,5,5427,69;b47_10,5,5424,71;b47_11,68,5432,77;j47,125,5427,73;b48_0,57,5473,101;b48_1,57,5474,99;b48_2,26,5477,75;b48_3,57,5474,75;b48_4,57,5489,101;b48_5,26,5492,100;b48_6,57,5498,75;b48_7,57,5478,88;b48_8,57,5481,88;b48_9,57,5481,86;b49_0,26,5528,75;b49_1,26,5532,85;b49_2,95,5525,97;b49_3,57,5540,99;b49_4,26,5575,73;b49_5,26,5576,81;b49_6,26,5577,97;b49_7,95,5559,102;b49_8,57,5551,82;b49_9,26,5548,90;b49_10,57,5547,85;j49,126,5551,86;b50_0,95,5610,69;b50_1,95,5616,95;b50_2,41,5620,76;b50_3,95,5621,89;b50_4,41,5638,98;b50_5,41,5639,99;b50_6,95,5644,78;b50_7,95,5644,99;b50_8,95,5648,93;b50_9,41,5652,97;b51_0,82,5719,85;b51_1,79,5720,73;b51_2,82,5715,68;b51_3,82,5716,99;b51_4,82,5706,98;b51_5,82,5708,70;b51_6,79,5698,70;b51_7,79,5693,67;b51_8,79,5690,76;b51_9,82,5697,85;b51_10,42,5687,98;b51_11,42,5689,100;b51_12,82,5671,72;b51_13,79,5676,74;b51_14,82,5679,89;b51_15,79,5677,83;b51_16,82,5675,96;j51,127,5671,98;b52_0,43,5782,81;b52_1,43,5780,81;b52_2,58,5777,93;b52_3,43,5758,95;b52_4,43,5748,97;b52_5,58,5750,79;b52_6,44,5758,84;b52_7,43,5745,70;b52_8,43,5765,71;b52_9,43,5767,80;b52_10,58,5765,79;j52,128,5767,77;b53_0,35,5841,76;b53_1,44,5838,74;b53_2,44,5850,82;b53_3,35,5850,70;b53_4,51,5861,85;b53_5,35,5851,99;b53_6,51,5856,96;b53_7,44,5848,92;b53_8,35,5831,91;b53_9,35,5820,85;b53_10,35,5822,85;j53,129,5819,88;b54_0,71,5906,73;b54_1,7,5911,75;b54_2,7,5931,67;b54_3,71,5931,69;b54_4,71,5933,96;b54_5,8,5932,101;b54_6,8,5900,95;b54_7,7,5903,100;b54_8,8,5892,96;b54_9,7,5888,96;b55_0,70,5980,101;b55_1,71,5983,100;b55_2,71,5985,77;b55_3,97,5976,76;b55_4,70,5996,99;b55_5,71,5998,101;b55_6,97,6000,74;b55_7,71,5996,75;b55_8,70,5988,90;b55_9,71,5990,84;b55_10,70,5985,84;j55,130,5987,87;b56_0,8,4038,152;b56_1,54,4043,154;b56_2,5,4058,154;b56_3,5,4057,156;b56_4,54,4056,128;b56_5,5,4060,124;b56_6,54,4036,128;b56_7,54,4041,123;b56_8,54,4026,128;b56_9,8,4017,127;b57_0,54,4119,130;b57_1,54,4129,146;b57_2,53,4132,139;b57_3,53,4121,129;b57_4,54,4116,131;b57_5,54,4130,146;b57_6,54,4115,133;b57_7,53,4124,147;b57_8,54,4128,138;b57_9,53,4099,147;b57_10,53,4122,125;j57,131,4119,126;b58_0,17,4201,155;b58_1,17,4202,144;b58_2,17,4195,133;b58_3,17,4185,154;b58_4,95,4177,137;b58_5,17,4171,151;b58_6,95,4161,130;b58_7,17,4160,142;b58_8,17,4158,147;b58_9,17,4161,147;b58_10,95,4162,145;j58,132,4157,151;b59_0,93,4233,152;b59_1,74,4254,135;b59_2,77,4253,134;b59_3,93,4253,156;b59_4,77,4255,155;b59_5,93,4270,139;b59_6,77,4272,150;b59_7,77,4273,152;b59_8,74,4276,131;b59_9,77,4278,125;b60_0,133,4315,136;b60_1,93,4320,154;b60_2,93,4319,151;b60_3,93,4321,150;b60_4,93,4329,155;b60_5,133,4328,145;b60_6,93,4331,142;b60_7,93,4332,127;b60_8,93,4335,129;b60_9,93,4349,136;b60_10,93,4340,132;b60_11,133,4326,144;b61_0,133,4397,150;b61_1,93,4396,147;b61_2,77,4394,152;b61_3,93,4396,141;b61_4,93,4416,145;b61_5,93,4403,137;b61_6,133,4417,148;b61_7,93,4413,145;b61_8,133,4392,140;b61_9,93,4394,156;b61_10,93,4380,143;b61_11,77,4391,130;b61_12,93,4415,133;b61_13,133,4419,144;j61,134,4419,131;b62_0,5,4481,153;b62_1,50,4484,155;b62_2,5,4477,130;b62_3,5,4484,130;b62_4,5,4459,153;b62_5,5,4459,155;b62_6,5,4463,130;b62_7,50,4463,128;b62_8,5,4476,144;b62_9,5,4475,142;b62_10,5,4470,139;b63_0,54,4548,129;b63_1,54,4540,124;b63_2,54,4545,125;b63_3,8,4567,127;b63_4,8,4567,133;b63_5,53,4565,127;b63_6,54,4566,155;b63_7,8,4568,156;b63_8,54,4560,153;b63_9,54,4537,160;b63_10,54,4544,156;b63_11,8,4541,157;b63_12,8,4525,154;b63_13,8,4518,157;b63_14,53,4526,158;j63,135,4521,157;b64_0,43,4599,126;b64_1,58,4601,136;b64_2,58,4605,158;b64_3,58,4619,135;b64_4,43,4621,148;b64_5,43,4626,155;b64_6,58,4632,131;b64_7,43,4635,138;b64_8,58,4637,147;b64_9,43,4637,149;b65_0,95,4669,152;b65_1,27,4668,157;b65_2,58,4677,125;b65_3,95,4685,137;b65_4,95,4688,132;b65_5,27,4686,134;b65_6,27,4687,153;b65_7,27,4687,155;b65_8,95,4706,148;b65_9,27,4700,148;b65_10,95,4703,146;b65_11,95,4701,132;j65,136,4705,132;b66_0,74,4740,146;b66_1,74,4739,149;b66_2,74,4743,129;b66_3,74,4741,127;b66_4,76,4755,153;b66_5,77,4753,153;b66_6,77,4765,134;b66_7,76,4774,138;b66_8,74,4784,150;b66_9,74,4784,152;b67_0,77,4825,154;b67_1,77,4823,157;b67_2,77,4857,150;b67_3,77,4854,149;b67_4,133,4851,130;b67_5,93,4857,123;b67_6,93,4840,131;b67_7,77,4837,129;b67_8,77,4818,134;b67_9,133,4817,125;b67_10,133,4843,150;j67,137,4815,130;b68_0,5,4903,126;b68_1,5,4912,132;b68_2,26,4921,144;b68_3,26,4913,150;b68_4,50,4902,152;b68_5,26,4890,146;b68_6,5,4898,138;b68_7,5,4909,141;b68_8,5,4900,137;b68_9,5,4883,130;j68,138,4903,141;b69_0,44,4965,144;b69_1,44,4979,154;b69_2,44,4978,141;b69_3,51,4986,139;b69_4,51,4978,133;b69_5,44,4977,132;b69_6,44,4999,128;b69_7,51,5002,127;b69_8,51,4996,129;b69_9,44,5000,148;b69_10,44,4999,151;b69_11,44,4949,154;j69,139,4953,154;b70_0,26,5041,152;b70_1,26,5039,153;b70_2,68,5042,129;b70_3,68,5035,129;b70_4,26,5054,152;b70_5,26,5057,151;b70_6,68,5062,132;b70_7,26,5055,131;b70_8,68,5050,142;b70_9,26,5048,143;b70_10,68,5052,144;b71_0,26,5116,124;b71_1,68,5115,127;b71_2,26,5115,124;b71_3,26,5137,127;b71_4,68,5145,128;b71_5,68,5142,129;b71_6,26,5143,157;b71_7,68,5139,151;b71_8,26,5143,154;b71_9,26,5109,151;b71_10,68,5115,156;b71_11,24,5115,152;b71_12,26,5098,152;b71_13,24,5095,151;b71_14,24,5093,152;b72_0,26,5173,135;b72_1,24,5178,131;b72_2,26,5185,128;b72_3,68,5215,153;b72_4,24,5212,153;b72_5,24,5200,134;b72_6,26,5204,128;b72_7,68,5210,140;b72_8,68,5199,153;b72_9,24,5203,151;b72_10,26,5180,150;b72_11,24,5183,149;b72_12,26,5186,150;b72_13,24,5188,138;b72_14,24,5191,137;b72_15,24,5197,142;j72,140,5193,140;b73_0,42,5254,134;b73_1,28,5255,133;b73_2,52,5249,134;b73_3,52,5266,148;b73_4,28,5260,148;b73_5,52,5266,150;b73_6,28,5261,145;b73_7,28,5273,132;b73_8,52,5281,131;b73_9,42,5288,147;b73_10,52,5289,148;b74_0,79,5317,149;b74_1,42,5324,151;b74_2,42,5331,149;b74_3,42,5337,149;b74_4,42,5347,152;b74_5,79,5356,152;b74_6,42,5315,132;b74_7,42,5330,129;b74_8,79,5337,130;b74_9,42,5348,132;b74_10,42,5357,133;b74_11,42,5356,144;b74_12,79,5354,139;b74_13,52,5358,144;j74,141,5359,141;b75_0,67,5427,139;b75_1,67,5416,130;b75_2,67,5406,134;b75_3,67,5416,148;b75_4,107,5425,145;b75_5,67,5421,132;b75_6,105,5426,148;b75_7,67,5405,132;b75_8,107,5432,147;b75_9,107,5397,149;b75_10,107,5392,129;j75,142,5397,131;b76_0,25,5487,129;b76_1,25,5478,122;b76_2,25,5502,127;b76_3,25,5496,126;b76_4,9,5503,154;b76_5,9,5480,157;b76_6,9,5483,154;b76_7,9,5461,155;b76_8,25,5453,152;b76_9,25,5487,154;b77_0,23,5543,143;b77_1,9,5543,141;b77_2,25,5541,137;b77_3,9,5544,155;b77_4,23,5543,156;b77_5,23,5546,155;b77_6,9,5554,132;b77_7,23,5555,128;b77_8,9,5553,128;b77_9,25,5560,150;b77_10,23,5560,148;b77_11,23,5573,128;b77_12,25,5577,130;b77_13,9,5574,158;b77_14,9,5580,155;b78_0,9,5608,136;b78_1,9,5624,125;b78_2,9,5623,131;b78_3,9,5638,126;b78_4,9,5642,127;b78_5,9,5642,129;b78_6,23,5644,152;b78_7,9,5652,148;b78_8,23,5644,149;b78_9,48,5624,152;b78_10,23,5626,151;b78_11,48,5605,148;b78_12,23,5611,150;b78_13,23,5608,156;b78_14,23,5608,151;b78_15,9,5611,152;b78_16,9,5599,154;b78_17,23,5611,157;j78,143,5603,156;b79_0,144,5691,154;b79_1,144,5684,154;b79_2,145,5691,127;b79_3,145,5693,123;b79_4,144,5708,151;b79_5,144,5706,150;b79_6,145,5707,127;b79_7,144,5707,129;b79_8,144,5695,139;b79_9,144,5698,141;b79_10,144,5699,137;b80_0,146,5781,131;b80_1,147,5784,130;b80_2,147,5782,133;b80_3,147,5774,152;b80_4,146,5773,148;b80_5,146,5763,158;b80_6,146,5765,158;b80_7,147,5762,160;b80_8,146,5758,132;b80_9,147,5754,134;b80_10,146,5748,147;b80_11,146,5751,146;b80_12,145,5740,131;j80,148,5743,129;b81_0,32,5854,139;b81_1,39,5859,147;b81_2,32,5848,158;b81_3,32,5843,150;b81_4,32,5851,140;b81_5,32,5839,134;b81_6,32,5831,149;b81_7,39,5837,140;b81_8,32,5819,127;b81_9,32,5818,125;b81_10,32,5818,142;b81_11,32,5811,154;b81_12,32,5818,153;b82_0,32,5897,132;b82_1,34,5893,132;b82_2,32,5890,133;b82_3,30,5906,156;b82_4,32,5907,156;b82_5,34,5905,158;b82_6,30,5907,142;b82_7,32,5906,145;b82_8,32,5924,151;b82_9,34,5929,130;b82_10,30,5934,131;b82_11,30,5928,134;b82_12,30,5939,152;b83_0,34,5981,157;b83_1,30,5975,154;b83_2,30,5961,144;b83_3,30,5963,144;b83_4,34,5976,130;b83_5,32,5974,130;b83_6,30,5997,135;b83_7,34,5997,133;b83_8,32,5993,147;b83_9,30,5997,143;b83_10,30,5981,146;b83_11,30,5986,148;b83_12,32,5987,141;b83_13,34,5986,145;b83_14,30,5981,138;b83_15,34,5985,139;j83,149,5983,141;b84_0,95,4048,209;b84_1,17,4050,210;b84_2,95,4046,184;b84_3,41,4046,188;b84_4,17,4027,208;b84_5,95,4030,208;b84_6,95,4032,188;b84_7,17,4022,190;b84_8,41,4042,195;b84_9,41,4038,200;b84_10,41,4043,198;b85_0,42,4122,186;b85_1,79,4122,188;b85_2,42,4117,186;b85_3,79,4117,207;b85_4,42,4117,210;b85_5,79,4120,206;b85_6,42,4102,197;b85_7,79,4101,196;b85_8,79,4097,195;b85_9,42,4096,213;b85_10,42,4091,215;b85_11,52,4090,209;j85,150,4093,212;b86_0,45,4172,184;b86_1,18,4176,211;b86_2,45,4170,210;b86_3,18,4186,199;b86_4,45,4184,199;b86_5,45,4194,215;b86_6,18,4194,191;b86_7,18,4193,184;b86_8,45,4205,208;b86_9,18,4213,209;b86_10,45,4211,211;j86,151,4209,207;b87_0,68,4241,184;b87_1,7,4244,183;b87_2,7,4266,183;b87_3,7,4269,184;b87_4,7,4234,198;b87_5,8,4232,197;b87_6,7,4277,197;b87_7,7,4277,199;b87_8,68,4247,212;b87_9,68,4266,211;b87_10,68,4258,207;b87_11,68,4257,211;b87_12,7,4260,208;j87,152,4255,210;b88_0,18,4336,194;b88_1,18,4332,194;b88_2,18,4314,197;b88_3,18,4329,198;b88_4,45,4325,190;b88_5,18,4321,201;b88_6,18,4325,200;b88_7,18,4323,205;b88_8,18,4299,193;b88_9,45,4328,186;b88_10,18,4352,194;b89_0,153,4412,183;b89_1,45,4415,198;b89_2,153,4414,200;b89_3,40,4380,185;b89_4,153,4382,207;b89_5,153,4402,192;b89_6,40,4397,205;b89_7,40,4401,192;b89_8,40,4400,201;b89_9,45,4396,189;b89_10,153,4398,191;b89_11,40,4400,208;b89_12,153,4393,207;b90_0,32,4482,184;b90_1,40,4482,185;b90_2,40,4448,186;b90_3,40,4453,201;b90_4,40,4449,200;b90_5,40,4450,206;b90_6,40,4470,205;b90_7,40,4465,189;b90_8,32,4468,197;b90_9,40,4467,190;b90_10,32,4466,200;b90_11,40,4464,204;b90_12,32,4470,196;b90_13,153,4460,208;b90_14,40,4471,209;j90,154,4465,209;b91_0,90,4527,191;b91_1,91,4527,193;b91_2,90,4527,203;b91_3,90,4538,211;b91_4,90,4552,186;b91_5,91,4551,184;b91_6,90,4560,205;b91_7,91,4560,209;b91_8,91,4566,187;b91_9,90,4572,186;b91_10,90,4566,194;b92_0,155,4594,204;b92_1,91,4603,205;b92_2,156,4609,208;b92_3,155,4624,205;b92_4,155,4631,205;b92_5,156,4596,182;b92_6,156,4605,184;b92_7,155,4618,183;b92_8,155,4626,182;b92_9,91,4637,186;b92_10,155,4596,196;b92_11,155,4595,198;b92_12,155,4599,194;j92,157,4593,196;b93_0,31,4683,216;b93_1,40,4689,195;b93_2,31,4690,196;b93_3,40,4693,192;b93_4,40,4696,204;b93_5,40,4697,205;b93_6,153,4703,188;b93_7,31,4708,211;b93_8,31,4707,212;b93_9,40,4712,195;b93_10,31,4710,197;j93,158,4713,199;b94_0,75,4754,213;b94_1,76,4759,211;b94_2,75,4780,205;b94_3,53,4784,209;b94_4,76,4778,183;b94_5,53,4779,184;b94_6,75,4767,181;b94_7,53,4756,183;b94_8,75,4736,185;b94_9,76,4735,187;b95_0,74,4820,208;b95_1,74,4823,209;b95_2,76,4826,181;b95_3,74,4819,182;b95_4,74,4838,209;b95_5,76,4844,206;b95_6,74,4840,185;b95_7,74,4845,187;b95_8,74,4831,192;b95_9,75,4826,195;b95_10,76,4830,194;j95,159,4829,197;b96_0,8,4893,197;b96_1,7,4895,198;b96_2,7,4901,206;b96_3,71,4905,189;b96_4,71,4912,182;b96_5,71,4923,187;b96_6,8,4923,183;b96_7,71,4922,194;b96_8,71,4920,212;b97_0,121,4996,197;b97_1,119,4991,199;b97_2,121,4980,199;b97_3,121,4977,213;b97_4,121,4961,198;b97_5,119,4951,198;b97_6,121,4969,208;b97_7,121,4951,209;b97_8,86,4957,178;b97_9,121,4950,183;b97_10,121,4974,181;b97_11,86,4969,189;b97_12,86,4993,183;b97_13,119,4995,181;j97,160,4995,185;b98_0,34,5042,188;b98_1,34,5062,200;b98_2,30,5052,197;b98_3,34,5045,190;b98_4,34,5065,198;b98_5,34,5045,201;b98_6,30,5047,199;b98_7,34,5068,179;b98_8,34,5073,198;b98_9,34,5046,207;b99_0,62,5128,183;b99_1,30,5127,182;b99_2,34,5132,187;b99_3,30,5118,212;b99_4,62,5119,208;b99_5,30,5121,207;b99_6,30,5112,196;b99_7,62,5107,194;b99_8,30,5109,198;b99_9,30,5101,188;b99_10,62,5098,182;b99_11,62,5098,184;b100_0,62,5200,187;b100_1,30,5209,182;b100_2,37,5205,187;b100_3,37,5204,181;b100_4,37,5188,207;b100_5,37,5192,204;b100_6,37,5194,207;b100_7,62,5188,202;b100_8,37,5190,208;b100_9,62,5183,187;b100_10,37,5176,186;b100_11,37,5180,186;b100_12,62,5171,203;b100_13,62,5170,202;b100_14,30,5163,203;j100,161,5167,204;b101_0,40,5281,189;b101_1,18,5279,188;b101_2,153,5269,208;b101_3,40,5257,193;b101_4,40,5259,192;b101_5,153,5260,200;b101_6,18,5248,212;b101_7,153,5249,204;b101_8,40,5239,193;b101_9,40,5237,189;b101_10,40,5241,186;b101_11,153,5239,186;b102_0,40,5362,209;b102_1,32,5357,189;b102_2,40,5346,199;b102_3,32,5346,191;b102_4,40,5335,193;b102_5,32,5350,210;b102_6,40,5326,203;b102_7,40,5323,213;b102_8,40,5310,212;b102_9,40,5311,203;b102_10,32,5312,190;b102_11,40,5308,190;b102_12,40,5327,179;b102_13,32,5338,181;b102_14,153,5347,182;b102_15,32,5360,179;j102,162,5357,180;b103_0,18,5427,193;b103_1,153,5420,188;b103_2,153,5422,186;b103_3,18,5411,185;b103_4,153,5406,191;b103_5,153,5406,193;b103_6,18,5406,207;b103_7,40,5405,210;b103_8,153,5387,194;b103_9,153,5388,207;b103_10,153,5383,212;j103,163,5383,209;b104_0,45,5495,210;b104_1,45,5490,188;b104_2,18,5491,202;b104_3,18,5485,207;b104_4,18,5484,199;b104_5,45,5474,189;b104_6,45,5469,205;b104_7,45,5469,196;b104_8,18,5460,194;b104_9,18,5463,195;b104_10,45,5454,211;b104_11,18,5459,206;b104_12,18,5458,204;j104,164,5455,209;b105_0,37,5547,210;b105_1,37,5549,208;b105_2,62,5553,209;b105_3,165,5556,187;b105_4,37,5555,184;b105_5,165,5552,183;b105_6,165,5562,197;b105_7,37,5564,197;b105_8,165,5560,198;b105_9,37,5572,188;b105_10,165,5573,183;b105_11,62,5572,184;b106_0,165,5641,197;b106_1,165,5638,212;b106_2,166,5644,211;b106_3,166,5608,184;b106_4,165,5613,200;b106_5,37,5610,212;b106_6,166,5619,197;b106_7,166,5627,186;b106_8,166,5623,199;b106_9,37,5621,206;b106_10,165,5628,195;b106_11,165,5625,206;b106_12,166,5631,210;b107_0,166,5679,191;b107_1,166,5681,191;b107_2,166,5671,201;b107_3,166,5724,197;b107_4,165,5722,193;b107_5,90,5718,207;b107_6,166,5722,208;b107_7,166,5682,209;b107_8,165,5690,199;b107_9,165,5693,210;b107_10,165,5705,201;b107_11,166,5687,201;b107_12,90,5698,200;b107_13,165,5691,201;b107_14,166,5688,206;b107_15,165,5702,204;b107_16,165,5694,200;j107,167,5695,204;b108_0,0,5785,202;b108_1,42,5787,202;b108_2,52,5788,201;b108_3,42,5767,207;b108_4,52,5766,204;b108_5,42,5763,204;b108_6,42,5767,184;b108_7,52,5760,185;b108_8,52,5762,185;b108_9,42,5748,181;b108_10,42,5746,181;b108_11,52,5749,184;b109_0,52,5850,197;b109_1,52,5849,204;b109_2,42,5854,209;b109_3,42,5851,208;b109_4,52,5816,182;b109_5,52,5819,182;b109_6,52,5840,199;b109_7,42,5833,203;b109_8,42,5838,192;b109_9,79,5839,187;b109_10,42,5835,201;b109_11,52,5836,205;b109_12,42,5832,205;b109_13,52,5840,208;b109_14,52,5830,211;b109_15,42,5835,207;j109,168,5833,209;b110_0,91,5906,182;b110_1,90,5916,195;b110_2,91,5921,199;b110_3,166,5936,206;b110_4,91,5935,208;b110_5,166,5911,208;b110_6,91,5917,205;b110_7,90,5930,184;b110_8,90,5929,188;b110_9,91,5897,204;b110_10,90,5887,201;b110_11,91,5895,203;b111_0,156,5970,191;b111_1,156,5971,187;b111_2,156,5974,186;b111_3,91,5986,205;b111_4,156,5987,206;b111_5,155,5982,206;b111_6,156,5996,184;b111_7,156,5998,187;b111_8,155,5999,188;b111_9,155,5994,189;b111_10,156,6011,206;b111_11,156,6012,207;b111_12,155,6013,211;b112_0,156,4017,265;b112_1,156,4026,261;b112_2,156,4043,266;b112_3,156,4049,266;b112_4,91,4018,242;b112_5,155,4029,240;b112_6,91,4034,241;b112_7,155,4042,241;b112_8,156,4052,242;b112_9,156,4018,256;b112_10,156,4017,250;b112_11,156,4017,257;b112_12,155,4015,250;j112,169,4017,253;b113_0,26,4109,255;b113_1,26,4101,254;b113_2,26,4115,264;b113_3,153,4102,263;b113_4,26,4116,252;b113_5,26,4105,258;b113_6,153,4106,254;b113_7,153,4105,260;b113_8,153,4091,255;b113_9,40,4134,255;b113_10,40,4125,269;b114_0,34,4161,262;b114_1,32,4168,264;b114_2,30,4186,265;b114_3,34,4192,262;b114_4,32,4159,245;b114_5,30,4169,246;b114_6,34,4175,242;b114_7,34,4186,242;b114_8,30,4195,241;b114_9,32,4203,245;b114_10,34,4158,250;b114_11,34,4164,250;b114_12,34,4161,257;j114,170,4161,254;b115_0,26,4238,250;b115_1,26,4242,243;b115_2,26,4259,247;b115_3,26,4246,252;b115_4,26,4251,244;b115_5,26,4259,261;b115_6,26,4250,258;b115_7,26,4245,256;b115_8,26,4231,259;b115_9,26,4269,243;b116_0,57,4314,269;b116_1,57,4306,269;b116_2,26,4323,244;b116_3,26,4337,260;b116_4,26,4339,259;b116_5,57,4331,253;b116_6,26,4343,246;b116_7,26,4348,258;b116_8,26,4353,262;b116_9,26,4349,259;b116_10,26,4356,261;b116_11,68,4353,265;b117_0,26,4379,244;b117_1,24,4418,244;b117_2,68,4380,262;b117_3,26,4420,263;b117_4,26,4404,255;b117_5,26,4401,248;b117_6,24,4403,248;b117_7,68,4395,260;b117_8,26,4396,257;b117_9,68,4395,254;b117_10,68,4396,251;b117_11,26,4393,260;b117_12,68,4405,250;j117,171,4399,253;b118_0,68,4472,264;b118_1,3,4469,265;b118_2,3,4496,266;b118_3,3,4490,263;b118_4,68,4498,237;b118_5,68,4490,237;b118_6,68,4474,239;b118_7,3,4471,237;b118_8,3,4447,237;b118_9,68,4453,241;b119_0,26,4521,268;b119_1,68,4519,267;b119_2,68,4567,267;b119_3,68,4570,268;b119_4,26,4520,241;b119_5,68,4515,241;b119_6,26,4567,245;b119_7,68,4569,240;b119_8,68,4543,270;b119_9,68,4536,254;b119_10,26,4542,245;b119_11,68,4540,250;b119_12,24,4547,251;b119_13,68,4549,254;j119,172,4543,249;b120_0,44,4621,268;b120_1,51,4622,266;b120_2,51,4623,241;b120_3,51,4625,243;b120_4,44,4604,266;b120_5,51,4604,264;b120_6,44,4605,239;b120_7,44,4604,242;b120_8,44,4614,250;b120_9,44,4612,251;b120_10,51,4608,249;j120,173,4613,254;b121_0,97,4689,265;b121_1,71,4687,272;b121_2,97,4710,266;b121_3,70,4707,260;b121_4,97,4706,237;b121_5,97,4697,239;b121_6,70,4688,241;b121_7,70,4672,241;b121_8,71,4672,245;b121_9,71,4696,249;j121,174,4667,242;b122_0,108,4758,250;b122_1,108,4773,254;b122_2,106,4769,254;b122_3,108,4757,268;b122_4,106,4752,267;b122_5,108,4759,267;b122_6,109,4768,262;b122_7,108,4768,260;b122_8,106,4766,255;b122_9,109,4753,269;b122_10,108,4748,248;b123_0,109,4854,255;b123_1,109,4850,252;b123_2,108,4847,241;b123_3,109,4844,243;b123_4,108,4833,252;b123_5,109,4836,251;b123_6,108,4821,238;b123_7,109,4820,240;b123_8,106,4821,262;b123_9,109,4816,262;b123_10,109,4817,266;b123_11,109,4822,259;b123_12,108,4815,250;b123_13,108,4811,250;b124_0,109,4890,265;b124_1,109,4892,267;b124_2,108,4892,269;b124_3,109,4890,240;b124_4,109,4897,239;b124_5,109,4895,238;b124_6,108,4910,266;b124_7,108,4918,263;b124_8,106,4913,268;b124_9,109,4914,244;b124_10,109,4911,240;b124_11,108,4910,243;b124_12,108,4908,252;b124_13,109,4903,251;b124_14,108,4898,252;b124_15,108,4906,255;j124,175,4903,255;b125_0,74,4963,244;b125_1,77,4959,238;b125_2,74,4967,271;b125_3,77,4971,236;b125_4,77,4982,267;b125_5,74,4980,260;b125_6,77,4983,239;b125_7,74,4995,260;b125_8,77,5002,239;b125_9,74,5000,241;b125_10,74,4999,249;b126_0,133,5062,258;b126_1,133,5061,264;b126_2,93,5057,265;b126_3,77,5069,246;b126_4,93,5046,260;b126_5,77,5045,261;b126_6,93,5042,257;b126_7,93,5030,267;b126_8,133,5045,249;b126_9,77,5044,241;b126_10,133,5035,245;b126_11,77,5039,242;b126_12,133,5024,245;b126_13,77,5030,244;j126,176,5025,249;b127_0,120,5093,235;b127_1,120,5106,244;b127_2,121,5105,237;b127_3,119,5096,255;b127_4,121,5099,255;b127_5,120,5108,268;b127_6,120,5096,266;b127_7,121,5119,265;b127_8,120,5121,257;b127_9,120,5131,253;b127_10,120,5130,244;b127_11,119,5129,234;b127_12,119,5134,267;b127_13,120,5144,266;b127_14,120,5145,256;b127_15,121,5145,242;b127_16,121,5148,236;b127_17,119,5114,243;b127_18,120,5123,240;j127,177,5117,240;b128_0,51,5197,269;b128_1,2,5191,270;b128_2,2,5209,264;b128_3,2,5213,265;b128_4,2,5214,239;b128_5,51,5211,241;b128_6,2,5192,243;b128_7,2,5194,238;b128_8,51,5178,237;b128_9,51,5176,238;b129_0,14,5266,250;b129_1,51,5259,265;b129_2,51,5279,251;b129_3,14,5258,252;b129_4,51,5273,260;b129_5,51,5260,250;b129_6,14,5261,253;b129_7,51,5266,260;b129_8,14,5276,269;b129_9,51,5256,268;b129_10,51,5250,246;j129,178,5247,245;b130_0,40,5310,250;b130_1,40,5325,259;b130_2,153,5326,242;b130_3,40,5350,239;b130_4,18,5352,240;b130_5,40,5347,260;b130_6,18,5349,262;b130_7,40,5354,266;b130_8,18,5352,248;b131_0,40,5402,268;b131_1,32,5402,266;b131_2,40,5404,267;b131_3,32,5404,243;b131_4,32,5399,240;b131_5,32,5399,244;b131_6,40,5417,246;b131_7,40,5418,243;b131_8,40,5422,242;b131_9,40,5426,264;b131_10,32,5432,266;b131_11,40,5425,266;j131,179,5429,264;b132_0,165,5464,261;b132_1,62,5468,261;b132_2,165,5468,259;b132_3,62,5481,237;b132_4,62,5479,240;b132_5,62,5496,240;b132_6,30,5496,244;b132_7,62,5491,242;b132_8,62,5485,264;b132_9,165,5479,260;b132_10,165,5482,261;b132_11,165,5499,261;j132,180,5503,264;b133_0,31,5573,246;b133_1,1,5567,257;b133_2,31,5556,239;b133_3,31,5558,251;b133_4,1,5550,261;b133_5,1,5535,241;b133_6,31,5537,250;b133_7,31,5534,262;b133_8,31,5525,247;b133_9,1,5528,249;b134_0,31,5615,240;b134_1,50,5608,244;b134_2,60,5626,242;b134_3,60,5625,240;b134_4,31,5634,243;b134_5,50,5642,242;b134_6,60,5645,257;b134_7,50,5641,258;b134_8,50,5604,260;b134_9,60,5608,258;b134_10,50,5624,249;b134_11,50,5624,247;b134_12,50,5626,269;j134,181,5623,270;b135_0,31,5687,267;b135_1,50,5689,270;b135_2,50,5695,238;b135_3,31,5688,241;b135_4,60,5710,263;b135_5,50,5708,264;b135_6,31,5714,244;b135_7,60,5707,245;b135_8,50,5701,255;b135_9,60,5696,259;b135_10,60,5695,256;b136_0,5,5750,241;b136_1,5,5752,239;b136_2,50,5780,237;b136_3,5,5787,265;b136_4,60,5785,267;b136_5,50,5754,267;b136_6,50,5751,265;b136_7,5,5760,251;b136_8,60,5756,253;b136_9,5,5768,250;b136_10,50,5767,251;b136_11,50,5787,253;b136_12,50,5785,252;b136_13,5,5776,251;j136,182,5781,253;b137_0,2,5848,240;b137_1,2,5843,237;b137_2,2,5860,239;b137_3,51,5858,238;b137_4,51,5866,261;b137_5,2,5859,266;b137_6,51,5834,268;b137_7,51,5835,267;b137_8,2,5821,266;b137_9,2,5811,269;j137,183,5817,268;b138_0,107,5896,269;b138_1,67,5892,270;b138_2,105,5911,245;b138_3,107,5918,261;b138_4,105,5918,247;b138_5,67,5929,241;b138_6,67,5931,251;b138_7,107,5936,266;b138_8,107,5941,263;b138_9,105,5936,264;b139_0,105,5988,235;b139_1,106,5991,243;b139_2,105,5993,240;b139_3,107,6006,241;b139_4,106,6009,241;b139_5,106,6004,242;b139_6,107,6000,265;b139_7,105,6003,264;b139_8,107,6006,268;b139_9,106,5977,263;b139_10,107,5981,268;b139_11,107,5973,263;b139_12,107,5965,263;b139_13,106,5957,265;b139_14,106,5958,268;b140_0,109,4053,319;b140_1,108,4051,322;b140_2,109,4049,322;b140_3,108,4043,295;b140_4,106,4050,299;b140_5,108,4048,297;b140_6,109,4032,322;b140_7,109,4031,320;b140_8,109,4033,319;b140_9,109,4026,300;b140_10,108,4033,296;b140_11,109,4024,300;b140_12,108,4044,311;b140_13,106,4046,310;b140_14,106,4045,305;b140_15,106,4038,309;j140,184,4041,310;b141_0,8,4124,306;b141_1,7,4126,302;b141_2,71,4115,296;b141_3,7,4119,297;b141_4,8,4123,313;b141_5,71,4120,299;b141_6,8,4114,298;b141_7,71,4089,300;b141_8,71,4124,295;b141_9,8,4132,307;b142_0,119,4168,298;b142_1,119,4174,297;b142_2,86,4175,300;b142_3,119,4188,320;b142_4,119,4186,319;b142_5,119,4183,317;b142_6,121,4197,298;b142_7,121,4200,297;b142_8,86,4196,301;b142_9,119,4213,316;b142_10,121,4213,320;b142_11,121,4208,316;b142_12,119,4205,319;j142,185,4209,319;b143_0,14,4266,300;b143_1,41,4256,303;b143_2,51,4254,297;b143_3,14,4248,301;b143_4,51,4246,311;b143_5,14,4233,312;b143_6,51,4231,313;b143_7,51,4236,320;b143_8,14,4233,300;b143_9,14,4258,317;b143_10,14,4263,321;b143_11,41,4264,317;b144_0,41,4315,321;b144_1,31,4318,300;b144_2,41,4313,297;b144_3,41,4323,302;b144_4,41,4325,315;b144_5,31,4333,316;b144_6,41,4326,318;b144_7,41,4332,301;b144_8,31,4337,302;b144_9,41,4354,317;b144_10,41,4351,317;b144_11,31,4350,303;b144_12,50,4351,301;b145_0,50,4397,296;b145_1,60,4399,294;b145_2,50,4397,290;b145_3,50,4427,297;b145_4,5,4421,296;b145_5,5,4423,295;b145_6,50,4423,322;b145_7,5,4424,320;b145_8,5,4427,320;b145_9,50,4395,320;b145_10,50,4388,322;b145_11,5,4395,326;b145_12,5,4379,322;b145_13,5,4381,326;b145_14,5,4381,322;j145,186,4377,325;b146_0,42,4490,298;b146_1,79,4488,313;b146_2,42,4482,322;b146_3,1,4455,296;b146_4,42,4451,309;b146_5,42,4453,321;b146_6,1,4472,310;b146_7,42,4468,314;b146_8,1,4477,304;b146_9,79,4468,306;b146_10,42,4477,321;b147_0,116,4533,298;b147_1,82,4533,305;b147_2,79,4534,303;b147_3,82,4528,300;b147_4,116,4546,316;b147_5,82,4542,317;b147_6,82,4556,299;b147_7,79,4553,301;b147_8,79,4551,299;b147_9,79,4571,319;b147_10,79,4571,323;b147_11,79,4569,317;b147_12,79,4573,320;j147,187,4569,321;b148_0,9,4617,292;b148_1,9,4621,296;b148_2,25,4613,293;b148_3,9,4640,293;b148_4,25,4637,299;b148_5,9,4634,292;b148_6,9,4635,325;b148_7,25,4632,323;b148_8,9,4634,321;b148_9,9,4611,324;b148_10,9,4613,322;b148_11,9,4616,320;b148_12,25,4591,321;b148_13,9,4593,321;b148_14,9,4590,320;b149_0,25,4670,314;b149_1,23,4665,310;b149_2,25,4665,315;b149_3,9,4666,319;b149_4,9,4696,302;b149_5,9,4691,300;b149_6,23,4695,309;b149_7,23,4703,303;b149_8,9,4703,301;b149_9,23,4702,299;b149_10,23,4712,312;b149_11,9,4700,325;b149_12,25,4700,318;b149_13,23,4692,326;b149_14,23,4686,321;b150_0,48,4784,320;b150_1,188,4780,322;b150_2,48,4773,304;b150_3,48,4768,313;b150_4,188,4770,321;b150_5,48,4767,324;b150_6,188,4755,305;b150_7,48,4762,304;b150_8,188,4755,302;b150_9,48,4744,321;b150_10,188,4746,310;b150_11,188,4740,301;b150_12,188,4742,300;b150_13,48,4734,317;b150_14,48,4732,321;b150_15,188,4739,320;j150,189,4735,322;b151_0,21,4826,301;b151_1,21,4809,296;b151_2,0,4804,295;b151_3,21,4858,292;b151_4,52,4853,298;b151_5,21,4854,316;b151_6,0,4853,322;b151_7,52,4839,323;b151_8,21,4836,312;b151_9,21,4828,312;b151_10,21,4826,322;b151_11,52,4811,313;b151_12,0,4809,309;b151_13,21,4811,324;b152_0,79,4879,321;b152_1,52,4884,325;b152_2,79,4885,323;b152_3,79,4879,323;b152_4,42,4901,322;b152_5,79,4903,320;b152_6,52,4904,321;b152_7,42,4905,323;b152_8,42,4919,303;b152_9,52,4913,304;b152_10,42,4915,308;b152_11,52,4920,306;b152_12,42,4921,316;b152_13,42,4920,321;b152_14,42,4925,321;b152_15,42,4926,320;j152,190,4923,319;b153_0,11,4954,323;b153_1,11,4967,299;b153_2,11,4980,321;b153_3,11,4975,311;b153_4,11,4983,300;b153_5,11,4992,321;b153_6,11,4989,311;b153_7,12,5002,299;b153_8,11,5000,298;b153_9,11,5002,300;b154_0,11,5059,321;b154_1,10,5051,326;b154_2,12,5055,298;b154_3,11,5053,299;b154_4,11,5037,323;b154_5,12,5033,322;b154_6,12,5032,301;b154_7,11,5045,311;b154_8,11,5052,311;b154_9,12,5044,310;b154_10,10,5030,309;b155_0,12,5115,312;b155_1,10,5114,314;b155_2,12,5122,323;b155_3,12,5120,324;b155_4,12,5127,294;b155_5,10,5122,293;b155_6,10,5129,307;b155_7,12,5122,305;b155_8,12,5128,310;b155_9,19,5135,320;b155_10,12,5137,319;b155_11,10,5134,322;b155_12,10,5146,300;b155_13,19,5139,304;b155_14,19,5141,306;j155,191,5143,303;b156_0,13,5183,311;b156_1,20,5193,314;b156_2,13,5185,315;b156_3,13,5204,308;b156_4,20,5192,301;b156_5,20,5203,304;b156_6,13,5190,303;b156_7,13,5184,303;b156_8,13,5189,324;b156_9,20,5170,311;b156_10,20,5190,298;b157_0,13,5250,297;b157_1,20,5269,302;b157_2,13,5270,296;b157_3,16,5265,311;b157_4,16,5256,317;b157_5,16,5258,316;b157_6,16,5283,308;b157_7,13,5283,303;b157_8,16,5282,305;b157_9,16,5278,321;b157_10,20,5241,314;b157_11,13,5245,309;j157,192,5245,313;b158_0,0,5313,323;b158_1,52,5319,322;b158_2,0,5336,318;b158_3,0,5343,317;b158_4,0,5353,323;b158_5,0,5325,298;b158_6,52,5331,302;b158_7,52,5338,297;b158_8,0,5347,301;b158_9,52,5357,302;b158_10,52,5310,307;b158_11,0,5315,307;b158_12,52,5310,312;j158,193,5313,310;b159_0,20,5432,307;b159_1,20,5429,305;b159_2,20,5416,324;b159_3,20,5421,327;b159_4,20,5408,314;b159_5,20,5393,327;b159_6,20,5399,324;b159_7,20,5398,299;b159_8,20,5398,297;b159_9,20,5392,316;b159_10,20,5391,314;b159_11,20,5384,312;j159,194,5387,315;b160_0,195,5472,325;b160_1,22,5479,324;b160_2,22,5470,319;b160_3,22,5500,320;b160_4,22,5503,325;b160_5,22,5496,323;b160_6,195,5501,292;b160_7,195,5505,294;b160_8,22,5503,291;b160_9,19,5475,297;b160_10,195,5478,295;b160_11,22,5485,295;b160_12,19,5460,296;b160_13,19,5463,294;b160_14,195,5459,293;b161_0,22,5560,298;b161_1,22,5562,299;b161_2,22,5572,314;b161_3,196,5570,316;b161_4,195,5571,323;b161_5,195,5548,323;b161_6,22,5555,318;b161_7,196,5552,316;b161_8,196,5534,321;b161_9,22,5541,320;b161_10,22,5535,319;b161_11,195,5539,311;b161_12,22,5538,302;b161_13,22,5534,296;b162_0,196,5600,299;b162_1,195,5606,300;b162_2,195,5602,301;b162_3,22,5651,302;b162_4,195,5643,302;b162_5,196,5601,319;b162_6,196,5602,316;b162_7,196,5646,315;b162_8,22,5645,317;b162_9,196,5610,307;b162_10,196,5632,307;b162_11,195,5617,326;b162_12,196,5631,325;b162_13,195,5619,328;b162_14,196,5625,327;b162_15,195,5626,321;j162,197,5623,325;b163_0,13,5690,324;b163_1,16,5690,328;b163_2,20,5692,323;b163_3,13,5714,321;b163_4,13,5718,325;b163_5,16,5720,322;b163_6,13,5720,297;b163_7,16,5712,300;b163_8,16,5719,293;b163_9,20,5699,291;b163_10,16,5705,294;b163_11,13,5703,298;b163_12,13,5684,297;b163_13,20,5684,294;b163_14,20,5681,298;b164_0,11,5764,323;b164_1,11,5761,322;b164_2,10,5764,325;b164_3,11,5765,295;b164_4,12,5760,296;b164_5,11,5761,298;b164_6,10,5781,322;b164_7,10,5778,321;b164_8,12,5780,324;b164_9,10,5784,303;b164_10,12,5778,296;b164_11,11,5786,302;b164_12,12,5771,309;b164_13,12,5766,313;b164_14,12,5767,309;b164_15,12,5765,307;j164,198,5769,311;b165_0,19,5818,310;b165_1,19,5837,301;b165_2,19,5834,305;b165_3,19,5851,298;b165_4,19,5857,302;b165_5,19,5862,301;b165_6,19,5859,319;b165_7,19,5853,309;b165_8,19,5857,314;b165_9,19,5856,309;b165_10,22,5832,320;b165_11,19,5832,323;b165_12,19,5841,318;j165,199,5835,321;b166_0,16,5904,317;b166_1,13,5901,321;b166_2,16,5898,311;b166_3,13,5922,309;b166_4,13,5914,307;b166_5,16,5902,322;b166_6,13,5910,304;b166_7,13,5911,316;b166_8,13,5934,312;b166_9,16,5900,328;b166_10,16,5889,310;b167_0,11,5966,316;b167_1,11,5962,314;b167_2,16,5977,298;b167_3,16,5982,299;b167_4,16,5976,310;b167_5,16,5988,323;b167_6,16,6003,298;b167_7,11,5999,296;b167_8,11,6003,304;b167_9,13,6009,316;b167_10,13,6004,318;b167_11,13,6007,316;b167_12,13,6007,319;b168_0,10,4057,369;b168_1,12,4060,360;b168_2,11,4055,354;b168_3,12,4037,358;b168_4,11,4040,352;b168_5,11,4033,358;b168_6,11,4022,361;b168_7,10,4017,361;b168_8,11,4016,355;b168_9,10,4026,377;b168_10,12,4024,376;b168_11,10,4020,371;b168_12,10,4031,376;b168_13,12,4022,371;b168_14,12,4039,375;b168_15,12,4036,379;j168,200,4039,379;b169_0,13,4098,376;b169_1,13,4112,353;b169_2,20,4113,351;b169_3,13,4108,361;b169_4,13,4117,374;b169_5,13,4122,377;b169_6,13,4118,377;b169_7,20,4130,357;b169_8,13,4131,355;b169_9,20,4137,372;b169_10,13,4135,374;b169_11,13,4133,372;b170_0,13,4175,380;b170_1,16,4180,380;b170_2,16,4174,356;b170_3,13,4175,356;b170_4,20,4181,356;b170_5,16,4192,378;b170_6,20,4191,382;b170_7,16,4196,380;b170_8,16,4197,356;b170_9,13,4196,355;b170_10,13,4192,354;b170_11,20,4187,365;b170_12,16,4187,369;b170_13,13,4189,367;b170_14,20,4184,363;j170,201,4183,367;b171_0,13,4246,360;b171_1,16,4267,361;b171_2,20,4251,367;b171_3,20,4255,355;b171_4,13,4256,374;b171_5,20,4263,359;b171_6,13,4268,364;b171_7,20,4250,369;b171_8,16,4258,350;b171_9,13,4283,368;b171_10,16,4262,378;b171_11,13,4237,369;j171,202,4239,368;b172_0,22,4325,381;b172_1,195,4333,379;b172_2,196,4335,380;b172_3,195,4348,382;b172_4,196,4345,380;b172_5,22,4354,377;b172_6,195,4346,351;b172_7,195,4348,353;b172_8,196,4353,350;b172_9,22,4329,354;b172_10,196,4321,351;b172_11,195,4327,352;b172_12,22,4310,357;b172_13,195,4310,351;b172_14,196,4303,351;b173_0,195,4380,349;b173_1,195,4382,350;b173_2,195,4384,380;b173_3,195,4390,372;b173_4,196,4391,381;b173_5,195,4383,378;b173_6,196,4407,368;b173_7,195,4403,366;b173_8,195,4405,382;b173_9,196,4407,384;b173_10,195,4411,380;b173_11,195,4417,357;b173_12,195,4418,356;b173_13,196,4424,371;b173_14,195,4425,375;b174_0,203,4488,359;b174_1,196,4487,357;b174_2,196,4480,365;b174_3,196,4476,364;b174_4,196,4462,361;b174_5,203,4466,359;b174_6,203,4466,350;b174_7,195,4464,353;b174_8,196,4462,375;b174_9,203,4471,371;b174_10,203,4471,373;b174_11,203,4466,374;b174_12,196,4452,373;b174_13,195,4451,375;b174_14,196,4455,370;b174_15,196,4454,351;b174_16,196,4448,353;b174_17,203,4452,349;j174,204,4451,353;b175_0,120,4523,378;b175_1,119,4529,380;b175_2,119,4535,378;b175_3,119,4555,376;b175_4,119,4561,376;b175_5,120,4520,354;b175_6,121,4527,360;b175_7,121,4539,355;b175_8,121,4554,355;b175_9,119,4562,359;b175_10,121,4569,364;b175_11,121,4564,367;b175_12,121,4563,371;b176_0,121,4626,368;b176_1,121,4627,361;b176_2,121,4617,368;b176_3,120,4613,360;b176_4,121,4601,360;b176_5,121,4606,372;b176_6,121,4597,369;b176_7,205,4609,346;b176_8,120,4609,351;b176_9,120,4603,348;b176_10,205,4604,381;b176_11,120,4590,346;b176_12,120,4591,357;b176_13,205,4588,371;b176_14,121,4592,380;b176_15,205,4635,348;b176_16,121,4633,349;b176_17,120,4636,356;b176_18,121,4639,369;b176_19,120,4641,378;j176,206,4637,380;b177_0,120,4702,352;b177_1,205,4699,352;b177_2,120,4697,367;b177_3,120,4700,366;b177_4,205,4663,378;b177_5,120,4667,375;b177_6,120,4687,363;b177_7,120,4682,356;b177_8,205,4678,361;b177_9,205,4682,372;b177_10,120,4689,365;b177_11,205,4685,370;b177_12,205,4676,376;b177_13,205,4680,374;j177,207,4681,377;b178_0,41,4760,353;b178_1,41,4755,350;b178_2,41,4778,356;b178_3,41,4777,357;b178_4,95,4777,377;b178_5,95,4775,377;b178_6,95,4757,377;b178_7,95,4750,377;b178_8,95,4739,376;b178_9,95,4732,377;b179_0,79,4827,380;b179_1,95,4819,377;b179_2,41,4825,351;b179_3,79,4827,354;b179_4,95,4845,376;b179_5,79,4846,375;b179_6,41,4840,355;b179_7,79,4846,354;b179_8,79,4828,367;b179_9,41,4828,370;b179_10,79,4834,370;j179,208,4831,367;b180_0,17,4926,350;b180_1,17,4909,372;b180_2,95,4905,352;b180_3,17,4908,358;b180_4,95,4900,376;b180_5,95,4898,367;b180_6,17,4895,353;b180_7,95,4896,361;b180_8,33,4890,375;b180_9,17,4889,363;b180_10,17,4876,353;b180_11,17,4880,363;b181_0,42,4967,351;b181_1,52,4964,356;b181_2,42,4967,355;b181_3,52,4971,375;b181_4,42,4979,374;b181_5,52,4985,351;b181_6,52,4991,358;b181_7,42,4988,354;b181_8,42,4993,356;b181_9,52,4998,370;b181_10,79,5004,369;b181_11,52,5004,371;j181,209,5001,372;b182_0,0,5040,353;b182_1,0,5053,360;b182_2,44,5051,362;b182_3,44,5052,372;b182_4,44,5056,373;b182_5,44,5060,372;b182_6,33,5065,356;b182_7,44,5071,380;b182_8,44,5068,371;b182_9,0,5070,365;j182,210,5071,368;b183_0,31,5095,360;b183_1,5,5093,371;b183_2,5,5103,376;b183_3,68,5122,380;b183_4,68,5136,382;b183_5,68,5142,370;b183_6,5,5144,358;b183_7,31,5142,350;b183_8,5,5122,364;b183_9,68,5120,366;b183_10,31,5117,364;j183,211,5119,362;b184_0,106,5204,358;b184_1,105,5187,372;b184_2,105,5190,359;b184_3,106,5188,360;b184_4,106,5188,374;b184_5,106,5187,362;b184_6,106,5176,356;b184_7,106,5209,359;b184_8,106,5219,371;b185_0,108,5277,359;b185_1,109,5277,377;b185_2,108,5274,379;b185_3,109,5267,357;b185_4,106,5266,359;b185_5,108,5260,379;b185_6,108,5264,377;b185_7,109,5254,356;b185_8,109,5253,358;b185_9,109,5255,368;b185_10,109,5245,371;b185_11,108,5239,354;b185_12,108,5239,352;b185_13,108,5239,359;b186_0,109,5348,380;b186_1,108,5343,378;b186_2,108,5348,379;b186_3,108,5350,354;b186_4,108,5343,353;b186_5,108,5347,354;b186_6,109,5330,379;b186_7,108,5322,377;b186_8,109,5327,381;b186_9,106,5326,358;b186_10,108,5321,356;b186_11,109,5325,357;b186_12,108,5334,369;b186_13,109,5336,365;b186_14,108,5338,370;b186_15,108,5335,366;j186,212,5339,367;b187_0,57,5388,374;b187_1,26,5402,357;b187_2,57,5402,353;b187_3,41,5412,367;b187_4,41,5408,364;b187_5,26,5412,375;b187_6,57,5414,380;b187_7,41,5424,360;b187_8,41,5427,359;b187_9,26,5432,373;b187_10,41,5426,376;b188_0,26,5462,367;b188_1,26,5460,364;b188_2,57,5458,365;b188_3,68,5479,362;b188_4,57,5477,358;b188_5,68,5483,360;b188_6,68,5487,351;b188_7,68,5480,380;b188_8,26,5479,375;b188_9,68,5504,355;b188_10,57,5506,362;b188_11,26,5497,362;b188_12,26,5506,364;b188_13,68,5495,375;j188,213,5497,377;b189_0,8,5554,378;b189_1,7,5546,381;b189_2,7,5574,375;b189_3,7,5577,376;b189_4,8,5568,357;b189_5,68,5568,354;b189_6,8,5557,355;b189_7,7,5557,351;b189_8,8,5528,350;b189_9,68,5536,348;j189,214,5531,351;b190_0,53,5613,372;b190_1,76,5625,375;b190_2,76,5619,376;b190_3,53,5627,360;b190_4,76,5637,364;b190_5,76,5631,359;b190_6,76,5621,378;b190_7,75,5614,355;b190_8,53,5646,360;b191_0,77,5673,364;b191_1,74,5696,363;b191_2,74,5689,364;b191_3,77,5691,362;b191_4,76,5703,375;b191_5,74,5703,378;b191_6,77,5700,354;b191_7,76,5681,378;b191_8,74,5718,373;b191_9,77,5710,371;b191_10,74,5721,374;b191_11,76,5716,370;b191_12,77,5718,354;b192_0,77,5786,356;b192_1,77,5782,350;b192_2,93,5778,378;b192_3,77,5775,366;b192_4,77,5770,352;b192_5,77,5768,353;b192_6,93,5760,374;b192_7,93,5755,371;b192_8,77,5745,361;b192_9,77,5746,359;b192_10,77,5747,372;b192_11,77,5742,367;b192_12,133,5740,373;j192,215,5743,372;b193_0,75,5838,377;b193_1,75,5832,381;b193_2,75,5857,379;b193_3,75,5855,381;b193_4,53,5865,352;b193_5,53,5857,353;b193_6,75,5845,351;b193_7,53,5841,350;b193_8,54,5821,350;b193_9,53,5821,354;b193_10,54,5851,352;b194_0,76,5926,369;b194_1,75,5930,373;b194_2,75,5918,379;b194_3,75,5914,382;b194_4,75,5913,355;b194_5,75,5914,361;b194_6,75,5915,358;b194_7,75,5910,353;b194_8,76,5907,354;b194_9,75,5900,349;b194_10,75,5889,383;b194_11,75,5891,380;b194_12,75,5891,354;b194_13,76,5886,353;j194,216,5887,356;b195_0,74,5982,378;b195_1,74,5976,378;b195_2,76,5979,353;b195_3,76,5983,352;b195_4,76,6000,376;b195_5,74,5997,376;b195_6,74,5998,353;b195_7,74,5983,362;b195_8,74,5983,364;b195_9,74,5991,370;j195,217,5987,366;b196_0,8,4049,427;b196_1,7,4054,418;b196_2,7,4037,410;b196_3,7,4052,418;b196_4,8,4057,422;b196_5,8,4049,414;b196_6,8,4053,421;b196_7,8,4034,420;b196_8,7,4029,406;b196_9,7,4063,404;b196_10,7,4064,421;b196_11,8,4056,428;b197_0,117,4128,412;b197_1,117,4127,413;b197_2,53,4121,433;b197_3,86,4122,435;b197_4,53,4092,432;b197_5,117,4088,431;b197_6,117,4111,429;b197_7,53,4108,429;b197_8,86,4107,415;b197_9,53,4108,414;b197_10,86,4106,418;b197_11,86,4111,425;b197_12,117,4114,430;b197_13,53,4113,432;b198_0,8,4181,407;b198_1,8,4176,407;b198_2,71,4207,408;b198_3,70,4201,417;b198_4,71,4196,416;b198_5,71,4174,416;b198_6,71,4177,418;b198_7,71,4173,425;b198_8,71,4172,426;b198_9,71,4194,425;b198_10,71,4187,425;b198_11,70,4163,436;b198_12,71,4170,435;b198_13,8,4193,434;b198_14,70,4204,434;b198_15,8,4208,436;b198_16,8,4200,438;b198_17,70,4194,436;j198,218,4201,436;b199_0,17,4252,437;b199_1,0,4250,433;b199_2,17,4275,432;b199_3,17,4275,436;b199_4,17,4274,407;b199_5,17,4283,410;b199_6,44,4251,409;b199_7,0,4254,408;b199_8,17,4241,407;b199_9,0,4245,406;b199_10,17,4273,422;b200_0,42,4342,409;b200_1,42,4344,410;b200_2,52,4341,413;b200_3,42,4340,409;b200_4,42,4334,433;b200_5,42,4333,432;b200_6,52,4329,433;b200_7,52,4329,435;b200_8,42,4314,426;b200_9,52,4313,421;b200_10,42,4319,426;b200_11,42,4318,425;b200_12,42,4309,409;b200_13,52,4310,406;b200_14,52,4304,404;b200_15,0,4304,409;j200,219,4307,407;b201_0,18,4378,427;b201_1,18,4393,436;b201_2,45,4392,435;b201_3,18,4405,432;b201_4,18,4391,421;b201_5,45,4389,425;b201_6,153,4400,417;b201_7,153,4387,421;b201_8,18,4404,410;b201_9,18,4418,413;b201_10,18,4420,415;b201_11,153,4422,428;b201_12,45,4419,423;j201,220,4419,427;b202_0,0,4494,416;b202_1,0,4480,425;b202_2,17,4472,406;b202_3,0,4472,427;b202_4,44,4475,427;b202_5,44,4472,418;b202_6,0,4458,415;b202_7,0,4466,411;b202_8,44,4464,420;b202_9,44,4456,436;b202_10,44,4449,409;b202_11,0,4444,404;b202_12,44,4449,406;j202,221,4445,408;b203_0,144,4547,403;b203_1,144,4542,408;b203_2,48,4552,410;b203_3,188,4569,411;b203_4,48,4564,406;b203_5,144,4561,408;b203_6,144,4560,434;b203_7,144,4565,438;b203_8,188,4569,435;b203_9,188,4543,434;b203_10,144,4543,430;b203_11,144,4546,431;b203_12,144,4516,431;b203_13,48,4523,434;b203_14,188,4522,432;b204_0,48,4621,420;b204_1,48,4605,413;b204_2,144,4605,420;b204_3,144,4614,423;b204_4,144,4599,420;b204_5,144,4608,414;b204_6,48,4620,415;b204_7,188,4604,425;b204_8,48,4613,415;b204_9,188,4609,424;b204_10,48,4611,425;b204_11,188,4622,406;b204_12,144,4627,407;b204_13,144,4629,431;b204_14,144,4628,427;b204_15,144,4603,432;b204_16,144,4604,432;b205_0,188,4671,411;b205_1,145,4666,413;b205_2,144,4690,407;b205_3,144,4695,408;b205_4,144,4710,411;b205_5,144,4710,408;b205_6,144,4709,431;b205_7,188,4709,433;b205_8,144,4687,437;b205_9,188,4684,436;b205_10,144,4693,420;b205_11,145,4691,419;b205_12,188,4698,424;b205_13,144,4685,423;b205_14,188,4686,419;b205_15,188,4694,418;j205,222,4691,423;b206_0,144,4771,417;b206_1,188,4752,422;b206_2,188,4760,417;b206_3,144,4757,429;b206_4,48,4754,421;b206_5,188,4753,416;b206_6,144,4755,418;b206_7,144,4768,431;b206_8,144,4759,414;b206_9,48,4758,431;b206_10,144,4769,415;b206_11,144,4766,433;b206_12,144,4770,433;b206_13,144,4732,418;b206_14,144,4740,418;b207_0,188,4826,435;b207_1,144,4822,437;b207_2,188,4847,436;b207_3,144,4850,438;b207_4,188,4857,434;b207_5,145,4855,405;b207_6,144,4858,405;b207_7,188,4851,405;b207_8,188,4839,406;b207_9,188,4831,406;b207_10,188,4834,407;b207_11,188,4811,407;b207_12,144,4808,410;b207_13,144,4809,412;j207,223,4813,410;b208_0,25,4915,420;b208_1,25,4909,421;b208_2,116,4915,435;b208_3,25,4915,433;b208_4,25,4911,436;b208_5,25,4898,437;b208_6,25,4895,425;b208_7,25,4892,428;b208_8,116,4893,415;b208_9,116,4898,412;b208_10,116,4900,413;b208_11,25,4886,411;b208_12,25,4884,411;b208_13,116,4878,433;b208_14,25,4877,434;j208,224,4881,436;b209_0,18,4960,430;b209_1,18,4965,428;b209_2,18,4970,418;b209_3,153,4983,440;b209_4,40,4996,407;b209_5,40,4993,405;b209_6,153,4995,406;b209_7,153,4998,433;b209_8,40,5003,428;b209_9,153,5001,429;b209_10,153,4998,427;b209_11,153,4994,432;b209_12,40,4996,426;b210_0,32,5025,426;b210_1,40,5025,412;b210_2,32,5032,413;b210_3,40,5024,405;b210_4,153,5038,403;b210_5,153,5041,405;b210_6,32,5055,402;b210_7,153,5044,415;b210_8,32,5055,415;b210_9,40,5050,428;b210_10,40,5052,437;b210_11,32,5064,417;b210_12,40,5073,417;b210_13,40,5068,405;b210_14,32,5074,404;b210_15,32,5068,433;b210_16,32,5071,432;b210_17,32,5071,428;b210_18,40,5038,429;b210_19,32,5034,430;b211_0,30,5131,413;b211_1,34,5134,411;b211_2,34,5130,416;b211_3,34,5132,417;b211_4,30,5122,432;b211_5,30,5121,431;b211_6,32,5115,431;b211_7,30,5117,427;b211_8,34,5117,432;b211_9,34,5104,411;b211_10,30,5103,412;b211_11,32,5111,414;b211_12,34,5113,412;b211_13,30,5091,429;b211_14,34,5097,426;b211_15,30,5100,429;b211_16,34,5098,428;b211_17,32,5092,427;j211,225,5095,430;b212_0,90,5207,423;b212_1,165,5206,431;b212_2,166,5195,418;b212_3,165,5193,416;b212_4,90,5187,408;b212_5,165,5179,411;b212_6,166,5175,409;b212_7,165,5179,409;b212_8,165,5177,418;b212_9,165,5168,430;b212_10,166,5173,426;b212_11,165,5174,423;b212_12,166,5193,434;b213_0,91,5253,416;b213_1,91,5250,414;b213_2,91,5250,416;b213_3,166,5250,412;b213_4,90,5254,434;b213_5,91,5261,432;b213_6,91,5256,434;b213_7,166,5260,435;b213_8,166,5276,421;b213_9,90,5274,426;b213_10,91,5279,420;b213_11,91,5279,426;b213_12,90,5285,404;b213_13,91,5286,406;b213_14,91,5288,406;b213_15,90,5286,409;j213,226,5283,407;b214_0,153,5313,432;b214_1,40,5308,434;b214_2,40,5326,427;b214_3,40,5328,427;b214_4,40,5328,412;b214_5,18,5330,412;b214_6,40,5343,421;b214_7,18,5337,417;b214_8,153,5333,422;b214_9,40,5346,408;b214_10,153,5363,410;b214_11,153,5356,410;b214_12,153,5358,411;j214,227,5361,413;b215_0,57,5398,434;b215_1,26,5396,433;b215_2,3,5405,411;b215_3,57,5405,409;b215_4,26,5418,432;b215_5,57,5420,435;b215_6,26,5417,410;b215_7,57,5424,414;b215_8,26,5409,427;b215_9,26,5410,420;b215_10,57,5405,421;b216_0,26,5492,433;b216_1,68,5487,433;b216_2,68,5484,435;b216_3,26,5491,412;b216_4,24,5484,408;b216_5,68,5489,409;b216_6,24,5465,431;b216_7,68,5470,434;b216_8,26,5468,434;b216_9,24,5463,413;b216_10,26,5470,409;b216_11,26,5466,413;b216_12,24,5483,419;b216_13,68,5476,421;b216_14,68,5483,420;b216_15,68,5482,422;b217_0,24,5547,409;b217_1,67,5553,405;b217_2,68,5547,407;b217_3,24,5571,414;b217_4,67,5575,409;b217_5,67,5578,413;b217_6,24,5572,433;b217_7,68,5569,432;b217_8,67,5575,436;b217_9,24,5546,433;b217_10,24,5554,429;b217_11,68,5557,431;b217_12,67,5535,437;b217_13,24,5533,430;b217_14,67,5526,433;j217,228,5529,435;b218_0,117,5642,408;b218_1,116,5638,421;b218_2,116,5608,412;b218_3,82,5612,421;b218_4,117,5608,432;b218_5,117,5609,434;b218_6,116,5625,423;b218_7,116,5631,416;b218_8,116,5623,416;b218_9,116,5627,411;b218_10,116,5624,424;b218_11,117,5627,432;b218_12,116,5626,430;b219_0,53,5674,428;b219_1,86,5682,430;b219_2,86,5689,429;b219_3,117,5700,429;b219_4,53,5706,427;b219_5,86,5716,427;b219_6,53,5681,412;b219_7,53,5691,408;b219_8,86,5697,408;b219_9,53,5705,408;b219_10,117,5711,411;b219_11,86,5722,418;b219_12,53,5713,416;b219_13,53,5715,425;j219,229,5719,420;b220_0,79,5751,418;b220_1,41,5765,416;b220_2,79,5769,425;b220_3,5,5760,418;b220_4,41,5771,431;b220_5,41,5765,432;b220_6,41,5752,419;b220_7,41,5757,430;b220_8,79,5766,434;b220_9,79,5765,439;b220_10,79,5744,420;b221_0,82,5849,410;b221_1,116,5855,411;b221_2,116,5842,432;b221_3,82,5838,434;b221_4,82,5841,433;b221_5,82,5844,429;b221_6,116,5831,409;b221_7,82,5830,412;b221_8,82,5823,411;b221_9,116,5824,408;b221_10,116,5815,427;b221_11,82,5811,428;b221_12,82,5819,433;b221_13,82,5814,429;b222_0,8,5920,433;b222_1,8,5925,433;b222_2,68,5925,432;b222_3,7,5924,410;b222_4,7,5922,406;b222_5,8,5918,407;b222_6,7,5906,434;b222_7,8,5902,430;b222_8,7,5898,433;b222_9,8,5899,411;b222_10,68,5904,409;b222_11,8,5896,412;b222_12,8,5911,426;b222_13,8,5917,420;b222_14,68,5911,417;b222_15,8,5915,426;j222,230,5913,422;b223_0,53,5987,420;b223_1,71,5965,432;b223_2,71,5978,432;b223_3,71,5981,431;b223_4,53,5974,425;b223_5,70,5966,422;b223_6,71,5987,424;b223_7,53,5971,424;b223_8,71,5979,417;b223_9,53,5958,418;b223_10,71,5991,409;b223_11,53,5986,437;b224_0,121,4042,492;b224_1,119,4047,469;b224_2,86,4045,463;b224_3,121,4033,492;b224_4,119,4027,483;b224_5,121,4023,473;b224_6,121,4027,464;b224_7,121,4025,462;b224_8,119,4016,463;b224_9,121,4013,490;b224_10,119,4011,490;b224_11,119,4051,460;b224_12,121,4058,462;b224_13,119,4060,472;b224_14,121,4052,471;b224_15,119,4060,482;b224_16,119,4065,493;j224,231,4061,492;b225_0,44,4126,472;b225_1,0,4124,473;b225_2,44,4127,480;b225_3,0,4121,481;b225_4,17,4117,473;b225_5,17,4108,462;b225_6,0,4111,463;b225_7,44,4093,484;b225_8,44,4091,472;b225_9,0,4083,468;b225_10,0,4092,470;b225_11,44,4087,468;j225,232,4087,472;b226_0,121,4175,463;b226_1,121,4173,466;b226_2,119,4172,467;b226_3,121,4176,462;b226_4,120,4176,465;b226_5,119,4195,490;b226_6,121,4194,488;b226_7,121,4193,485;b226_8,121,4190,490;b226_9,119,4195,487;b226_10,119,4197,467;b226_11,119,4196,465;b226_12,119,4199,467;b226_13,120,4202,467;b226_14,121,4195,469;b227_0,120,4268,467;b227_1,121,4273,468;b227_2,121,4270,475;b227_3,120,4266,487;b227_4,121,4233,462;b227_5,121,4233,478;b227_6,120,4231,490;b227_7,121,4232,487;b227_8,120,4254,470;b227_9,121,4251,480;b227_10,121,4248,483;b227_11,121,4254,486;b227_12,120,4249,478;b227_13,120,4253,487;b227_14,120,4255,487;b228_0,205,4305,485;b228_1,120,4305,486;b228_2,120,4313,483;b228_3,121,4315,485;b228_4,205,4321,484;b228_5,205,4329,485;b228_6,205,4336,488;b228_7,121,4347,485;b228_8,121,4305,464;b228_9,205,4317,465;b228_10,205,4316,462;b228_11,205,4323,469;b228_12,120,4329,465;b228_13,205,4348,466;b228_14,120,4348,477;b228_15,205,4345,476;b228_16,120,4346,480;b228_17,205,4345,472;j228,233,4351,476;b229_0,76,4401,491;b229_1,77,4394,487;b229_2,74,4399,489;b229_3,76,4419,487;b229_4,74,4419,490;b229_5,76,4425,490;b229_6,74,4416,470;b229_7,77,4419,469;b229_8,77,4424,469;b229_9,74,4405,467;b229_10,74,4401,468;b229_11,74,4397,463;b229_12,74,4381,463;b229_13,76,4377,464;b229_14,76,4385,463;b230_0,74,4457,478;b230_1,74,4456,482;b230_2,76,4464,465;b230_3,74,4459,467;b230_4,74,4463,488;b230_5,76,4473,486;b230_6,77,4479,489;b230_7,74,4481,471;b230_8,77,4480,469;b230_9,74,4485,474;b230_10,74,4482,475;b230_11,77,4497,479;b230_12,74,4490,478;b230_13,74,4484,478;j230,234,4493,479;b231_0,17,4564,489;b231_1,44,4569,491;b231_2,0,4552,472;b231_3,17,4554,475;b231_4,17,4539,488;b231_5,44,4536,477;b231_6,0,4528,484;b231_7,17,4527,487;b231_8,0,4527,475;b231_9,0,4523,476;b231_10,17,4517,471;b232_0,52,4630,481;b232_1,42,4639,481;b232_2,52,4625,461;b232_3,42,4614,459;b232_4,42,4617,470;b232_5,52,4637,461;b232_6,42,4615,479;b232_7,79,4616,490;b232_8,52,4602,470;b232_9,79,4604,460;b232_10,52,4594,482;b232_11,52,4596,491;b232_12,42,4589,490;b232_13,42,4591,469;b232_14,42,4587,461;b232_15,42,4637,493;b233_0,95,4680,472;b233_1,41,4685,476;b233_2,79,4687,477;b233_3,41,4685,472;b233_4,41,4689,466;b233_5,79,4687,464;b233_6,41,4704,472;b233_7,41,4700,470;b233_8,79,4712,478;b233_9,95,4708,482;b233_10,41,4706,489;b233_11,79,4707,485;b233_12,95,4708,488;b233_13,79,4692,490;b233_14,95,4697,492;b233_15,41,4678,486;b233_16,79,4680,489;j233,235,4675,488;b234_0,119,4775,469;b234_1,53,4777,468;b234_2,53,4774,466;b234_3,86,4763,483;b234_4,53,4756,488;b234_5,53,4765,484;b234_6,86,4755,482;b234_7,119,4747,466;b234_8,86,4750,470;b234_9,53,4734,486;b234_10,86,4732,491;b234_11,86,4736,487;b235_0,53,4821,478;b235_1,53,4822,476;b235_2,119,4819,477;b235_3,119,4818,478;b235_4,86,4839,465;b235_5,119,4842,466;b235_6,53,4847,466;b235_7,119,4841,462;b235_8,119,4850,489;b235_9,86,4855,491;b235_10,119,4850,491;b235_11,119,4851,494;b235_12,119,4851,472;b235_13,119,4855,474;b235_14,86,4856,476;b235_15,86,4854,478;j235,236,4853,476;b236_0,117,4915,466;b236_1,116,4917,475;b236_2,82,4877,479;b236_3,82,4886,488;b236_4,116,4892,480;b236_5,82,4899,484;b236_6,82,4900,468;b236_7,82,4899,475;b236_8,116,4901,479;b236_9,117,4895,487;b236_10,116,4900,487;j236,237,4897,489;b237_0,0,4966,479;b237_1,0,4966,487;b237_2,0,4964,484;b237_3,0,4989,476;b237_4,44,4982,471;b237_5,44,4968,486;b237_6,17,4970,470;b237_7,0,4964,478;b237_8,44,4985,478;b237_9,0,4983,468;b237_10,44,5001,477;b237_11,0,4962,485;j237,238,4963,489;b238_0,166,5026,468;b238_1,165,5021,465;b238_2,165,5050,489;b238_3,165,5041,489;b238_4,165,5052,488;b238_5,165,5051,463;b238_6,165,5061,470;b238_7,90,5066,473;b238_8,165,5070,492;b238_9,90,5065,490;b238_10,166,5061,491;b238_11,165,5073,478;b238_12,166,5068,485;b239_0,90,5097,485;b239_1,165,5112,486;b239_2,166,5121,487;b239_3,166,5130,483;b239_4,90,5138,483;b239_5,165,5136,485;b239_6,166,5096,462;b239_7,166,5098,469;b239_8,165,5112,463;b239_9,166,5120,468;b239_10,165,5139,464;b239_11,90,5098,476;b239_12,166,5096,471;b239_13,166,5095,475;b239_14,90,5099,472;b240_0,90,5166,476;b240_1,166,5171,483;b240_2,166,5164,492;b240_3,166,5176,472;b240_4,90,5177,484;b240_5,90,5181,492;b240_6,91,5190,472;b240_7,166,5187,461;b240_8,90,5189,460;b240_9,91,5193,489;b240_10,91,5194,493;b240_11,90,5199,486;b240_12,166,5209,491;b240_13,91,5207,484;b240_14,166,5213,491;b240_15,166,5199,471;b240_16,90,5209,471;b240_17,90,5217,474;b240_18,166,5202,459;j240,239,5213,460;b241_0,42,5276,480;b241_1,79,5276,482;b241_2,52,5276,478;b241_3,42,5281,480;b241_4,79,5262,489;b241_5,79,5259,488;b241_6,52,5261,488;b241_7,79,5262,487;b241_8,52,5255,465;b241_9,42,5258,462;b241_10,79,5255,466;b241_11,42,5261,465;b241_12,42,5241,483;b241_13,52,5237,484;b241_14,42,5238,486;b241_15,79,5243,483;b242_0,116,5348,468;b242_1,116,5346,466;b242_2,82,5351,465;b242_3,82,5340,481;b242_4,116,5334,484;b242_5,79,5340,484;b242_6,82,5335,487;b242_7,82,5339,485;b242_8,116,5320,465;b242_9,82,5323,469;b242_10,82,5323,465;b242_11,79,5329,466;b242_12,82,5317,486;b242_13,116,5316,484;b242_14,116,5308,484;b242_15,82,5314,487;j242,240,5311,486;b243_0,90,5426,469;b243_1,166,5421,482;b243_2,91,5417,492;b243_3,90,5417,489;b243_4,166,5418,484;b243_5,166,5410,469;b243_6,166,5414,471;b243_7,90,5412,486;b243_8,91,5400,492;b243_9,166,5399,471;b243_10,166,5398,474;b243_11,90,5391,487;b243_12,90,5396,477;b243_13,91,5385,470;b243_14,91,5383,473;b243_15,90,5384,464;j243,241,5381,468;b244_0,242,5476,459;b244_1,99,5482,464;b244_2,99,5502,466;b244_3,99,5506,462;b244_4,99,5502,494;b244_5,98,5497,490;b244_6,98,5483,490;b244_7,242,5473,489;b244_8,242,5462,486;b244_9,242,5457,488;b245_0,243,5570,467;b245_1,243,5572,476;b245_2,244,5575,491;b245_3,243,5536,466;b245_4,243,5540,478;b245_5,244,5535,489;b245_6,244,5540,489;b245_7,244,5558,484;b245_8,243,5556,481;b245_9,244,5551,481;b245_10,205,5555,476;b245_11,205,5548,488;b245_12,205,5553,487;b246_0,245,5640,480;b246_1,242,5638,475;b246_2,245,5641,476;b246_3,242,5637,477;b246_4,245,5627,475;b246_5,242,5623,474;b246_6,99,5621,463;b246_7,245,5623,465;b246_8,242,5615,473;b246_9,245,5617,469;b246_10,242,5607,470;b246_11,242,5609,488;b246_12,245,5618,492;b246_13,245,5619,489;b246_14,242,5615,489;b246_15,245,5602,465;j246,246,5599,468;b247_0,17,5705,491;b247_1,17,5704,489;b247_2,95,5697,465;b247_3,41,5698,467;b247_4,95,5683,488;b247_5,17,5685,489;b247_6,17,5681,467;b247_7,95,5677,470;b247_8,95,5697,476;b247_9,17,5691,476;b247_10,95,5698,477;b248_0,42,5752,490;b248_1,42,5759,490;b248_2,42,5769,485;b248_3,52,5778,491;b248_4,52,5786,486;b248_5,79,5745,468;b248_6,79,5753,466;b248_7,42,5762,470;b248_8,52,5780,467;b248_9,79,5793,481;b248_10,52,5792,480;b248_11,79,5786,476;b248_12,79,5785,481;j248,247,5791,478;b249_0,86,5817,474;b249_1,119,5830,471;b249_2,86,5837,472;b249_3,119,5836,462;b249_4,86,5850,460;b249_5,119,5831,485;b249_6,121,5835,490;b249_7,121,5867,462;b249_8,119,5857,469;b249_9,119,5857,471;b249_10,119,5861,468;b249_11,86,5861,484;b249_12,119,5862,491;b249_13,86,5849,489;b249_14,86,5823,462;b249_15,121,5815,458;b250_0,119,5930,467;b250_1,119,5926,464;b250_2,119,5894,465;b250_3,86,5892,466;b250_4,121,5898,476;b250_5,119,5901,489;b250_6,86,5910,484;b250_7,121,5917,483;b250_8,121,5909,472;b250_9,119,5910,479;b250_10,119,5914,485;b250_11,121,5915,469;b250_12,119,5910,475;b250_13,121,5906,487;b250_14,119,5915,489;b251_0,119,5988,466;b251_1,120,5989,465;b251_2,121,5990,463;b251_3,120,5993,467;b251_4,119,6002,468;b251_5,119,6001,464;b251_6,121,5984,480;b251_7,120,5990,477;b251_8,120,5983,477;b251_9,119,6004,477;b251_10,121,6010,478;b251_11,119,6005,489;b251_12,119,5999,495;b251_13,119,5983,493;b251_14,121,5987,492;b251_15,121,5968,494;b251_16,119,5957,494;j251,248,5963,491;b252_0,0,4015,542;b252_1,52,4025,544;b252_2,52,4033,541;b252_3,52,4033,545;b252_4,0,4040,543;b252_5,0,4058,543;b252_6,52,4023,523;b252_7,52,4032,521;b252_8,0,4048,520;b252_9,0,4059,533;b252_10,0,4059,529;b252_11,52,4067,530;b252_12,0,4065,534;b253_0,0,4123,519;b253_1,42,4123,521;b253_2,42,4121,521;b253_3,52,4121,519;b253_4,42,4110,545;b253_5,42,4108,544;b253_6,52,4108,545;b253_7,52,4110,547;b253_8,52,4097,532;b253_9,42,4100,535;b253_10,52,4097,537;b253_11,52,4101,534;b253_12,42,4090,550;b253_13,52,4094,550;b253_14,52,4095,549;b253_15,52,4095,547;j253,249,4091,548;b254_0,75,4180,529;b254_1,76,4177,526;b254_2,76,4193,533;b254_3,76,4197,530;b254_4,76,4190,540;b254_5,75,4201,530;b254_6,75,4192,525;b254_7,76,4200,535;b254_8,76,4185,521;b254_9,74,4185,523;b254_10,74,4191,545;b254_11,76,4165,532;b254_12,76,4174,521;j254,250,4171,520;b255_0,105,4277,550;b255_1,107,4278,544;b255_2,107,4271,527;b255_3,105,4265,536;b255_4,105,4260,541;b255_5,107,4258,540;b255_6,107,4247,517;b255_7,105,4239,545;b255_8,105,4241,547;b255_9,105,4238,535;b255_10,105,4233,527;b255_11,107,4228,521;b255_12,107,4230,524;b256_0,107,4351,526;b256_1,105,4350,524;b256_2,107,4345,526;b256_3,107,4343,536;b256_4,105,4347,534;b256_5,105,4333,524;b256_6,107,4335,528;b256_7,106,4332,527;b256_8,105,4309,536;b256_9,105,4311,538;b256_10,107,4306,536;b256_11,107,4314,549;b256_12,107,4311,552;b256_13,105,4306,549;b256_14,105,4310,521;b257_0,106,4394,546;b257_1,106,4391,547;b257_2,105,4392,550;b257_3,105,4419,543;b257_4,105,4427,544;b257_5,107,4422,545;b257_6,106,4423,525;b257_7,105,4418,525;b257_8,106,4421,520;b257_9,106,4402,519;b257_10,106,4399,519;b257_11,106,4404,522;b257_12,105,4380,523;b257_13,107,4388,525;b257_14,106,4384,524;b257_15,107,4395,543;j257,251,4383,521;b258_0,57,4465,546;b258_1,57,4462,546;b258_2,29,4462,544;b258_3,57,4463,522;b258_4,57,4466,521;b258_5,26,4484,544;b258_6,26,4482,546;b258_7,26,4486,545;b258_8,26,4488,524;b258_9,57,4487,520;b258_10,26,4485,521;b258_11,26,4476,530;b258_12,26,4477,536;b258_13,26,4468,532;b259_0,68,4538,546;b259_1,26,4534,550;b259_2,26,4533,546;b259_3,68,4535,521;b259_4,68,4531,522;b259_5,68,4539,519;b259_6,68,4557,543;b259_7,68,4556,547;b259_8,24,4555,545;b259_9,68,4556,522;b259_10,68,4556,525;b259_11,24,4558,524;b259_12,24,4537,535;b259_13,68,4547,532;b259_14,26,4544,532;b259_15,68,4542,540;j259,252,4541,535;b260_0,253,4630,519;b260_1,254,4632,519;b260_2,254,4622,540;b260_3,255,4625,536;b260_4,255,4622,538;b260_5,253,4619,540;b260_6,254,4613,518;b260_7,253,4614,522;b260_8,253,4609,542;b260_9,253,4611,544;b260_10,255,4601,533;b260_11,254,4598,533;b260_12,254,4597,544;b260_13,254,4590,543;b260_14,253,4595,543;b260_15,254,4597,545;b261_0,253,4682,547;b261_1,254,4679,543;b261_2,254,4685,549;b261_3,253,4676,518;b261_4,254,4684,516;b261_5,256,4683,518;b261_6,254,4704,541;b261_7,256,4698,544;b261_8,256,4697,546;b261_9,253,4703,522;b261_10,254,4697,521;b261_11,254,4687,535;b261_12,254,4684,534;b261_13,253,4693,531;b261_14,253,4690,532;b261_15,253,4686,530;b262_0,254,4745,524;b262_1,256,4736,533;b262_2,256,4739,529;b262_3,256,4756,519;b262_4,256,4754,523;b262_5,253,4762,542;b262_6,254,4765,531;b262_7,253,4767,537;b262_8,254,4766,533;b262_9,254,4771,528;b262_10,256,4774,524;b262_11,254,4770,525;b262_12,254,4785,521;b262_13,254,4778,546;b262_14,253,4783,543;b262_15,256,4782,539;b262_16,254,4776,542;j262,257,4779,544;b263_0,254,4815,521;b263_1,254,4813,520;b263_2,254,4811,521;b263_3,254,4825,530;b263_4,254,4820,527;b263_5,256,4834,541;b263_6,254,4832,539;b263_7,254,4828,543;b263_8,253,4843,549;b263_9,254,4843,546;b263_10,253,4838,548;b263_11,256,4847,523;b263_12,253,4848,526;b263_13,254,4844,526;b263_14,254,4844,533;b263_15,256,4850,532;b263_16,254,4844,536;b264_0,253,4884,542;b264_1,254,4884,545;b264_2,254,4894,546;b264_3,256,4895,546;b264_4,254,4897,542;b264_5,256,4906,537;b264_6,254,4901,535;b264_7,254,4907,531;b264_8,254,4901,538;b264_9,256,4908,526;b264_10,254,4905,527;b264_11,254,4919,522;b264_12,254,4923,522;b264_13,256,4930,528;b264_14,256,4926,531;b264_15,256,4925,528;b264_16,256,4922,543;b264_17,256,4915,545;b264_18,256,4920,542;j264,258,4919,546;b265_0,254,4965,522;b265_1,254,4960,526;b265_2,254,4959,536;b265_3,254,4966,549;b265_4,253,4972,551;b265_5,256,4982,522;b265_6,254,4983,529;b265_7,256,4989,546;b265_8,256,4991,544;b265_9,256,4993,539;b265_10,256,4995,521;b265_11,253,5002,514;b265_12,254,4995,519;b265_13,256,5000,515;b265_14,256,4995,516;b265_15,254,4974,537;j265,259,4999,519;b266_0,254,5049,545;b266_1,254,5052,533;b266_2,253,5063,540;b266_3,256,5060,535;b266_4,256,5055,531;b266_5,254,5049,530;b266_6,256,5040,536;b266_7,256,5048,542;b266_8,253,5044,537;b266_9,256,5061,531;b266_10,253,5056,541;b266_11,256,5042,543;b266_12,253,5058,521;b266_13,254,5061,518;b266_14,254,5068,541;b266_15,254,5072,542;b266_16,256,5050,551;b266_17,256,5045,547;j266,260,5047,550;b267_0,146,5119,542;b267_1,146,5127,535;b267_2,146,5112,530;b267_3,147,5116,523;b267_4,145,5117,533;b267_5,147,5121,535;b267_6,146,5132,537;b267_7,147,5118,539;b267_8,146,5115,526;b267_9,146,5117,536;b267_10,147,5117,526;b267_11,146,5107,523;b267_12,145,5106,521;b267_13,147,5140,527;b267_14,146,5142,523;b267_15,147,5140,539;b267_16,147,5146,541;b267_17,147,5120,544;b267_18,147,5117,543;b268_0,145,5183,546;b268_1,146,5189,547;b268_2,146,5186,547;b268_3,146,5185,521;b268_4,146,5190,520;b268_5,147,5187,521;b268_6,147,5208,543;b268_7,146,5202,546;b268_8,146,5201,550;b268_9,146,5205,520;b268_10,146,5206,523;b268_11,145,5190,536;b268_12,147,5195,535;b268_13,147,5193,534;b268_14,146,5197,531;b268_15,147,5191,539;b269_0,145,5246,520;b269_1,146,5247,522;b269_2,147,5244,549;b269_3,145,5242,549;b269_4,146,5256,531;b269_5,146,5261,530;b269_6,145,5257,528;b269_7,147,5264,536;b269_8,146,5264,544;b269_9,145,5268,541;b269_10,146,5263,535;b269_11,147,5284,541;b269_12,147,5279,541;b269_13,147,5276,545;b269_14,147,5287,533;b269_15,147,5292,532;b269_16,147,5286,530;j269,261,5289,530;b270_0,244,5318,519;b270_1,243,5324,520;b270_2,243,5328,522;b270_3,244,5318,521;b270_4,244,5321,523;b270_5,244,5324,521;b270_6,243,5338,541;b270_7,243,5339,538;b270_8,244,5340,537;b270_9,244,5333,539;b270_10,244,5352,521;b270_11,243,5346,522;b270_12,243,5349,522;b270_13,244,5353,523;b270_14,205,5364,542;b270_15,244,5358,541;b270_16,205,5364,545;b270_17,244,5363,541;b271_0,262,5388,532;b271_1,263,5388,535;b271_2,263,5384,527;b271_3,263,5433,539;b271_4,263,5429,535;b271_5,87,5434,532;b271_6,262,5423,540;b271_7,262,5424,541;b271_8,262,5410,528;b271_9,263,5412,526;b271_10,87,5408,529;b271_11,263,5412,550;b271_12,263,5404,544;b271_13,263,5412,543;b271_14,262,5405,543;b271_15,263,5409,543;j271,264,5407,546;b272_0,57,5472,548;b272_1,95,5472,543;b272_2,95,5496,548;b272_3,57,5503,545;b272_4,57,5507,522;b272_5,57,5500,523;b272_6,95,5481,522;b272_7,57,5476,517;b272_8,57,5457,522;b272_9,57,5460,521;b273_0,26,5544,533;b273_1,26,5550,549;b273_2,26,5542,547;b273_3,26,5552,538;b273_4,26,5557,533;b273_5,57,5563,546;b273_6,57,5560,543;b273_7,26,5573,519;b273_8,57,5574,520;b273_9,95,5573,548;b273_10,26,5577,546;j273,265,5577,550;b274_0,26,5627,550;b274_1,57,5624,545;b274_2,26,5639,546;b274_3,26,5645,545;b274_4,57,5641,521;b274_5,26,5643,526;b274_6,57,5616,521;b274_7,57,5625,521;b274_8,57,5601,515;b274_9,57,5605,516;b275_0,26,5687,546;b275_1,26,5685,546;b275_2,26,5689,520;b275_3,26,5694,521;b275_4,68,5707,546;b275_5,57,5710,546;b275_6,26,5714,526;b275_7,57,5708,522;b275_8,57,5702,532;b275_9,57,5692,533;b275_10,57,5702,536;j275,266,5697,535;b276_0,50,5792,538;b276_1,60,5787,549;b276_2,50,5772,537;b276_3,60,5779,533;b276_4,60,5770,547;b276_5,60,5774,542;b276_6,50,5767,517;b276_7,50,5747,531;b276_8,60,5754,538;b276_9,50,5748,529;b276_10,50,5749,520;j276,267,5747,522;b277_0,60,5857,541;b277_1,5,5865,533;b277_2,60,5846,524;b277_3,50,5851,531;b277_4,60,5840,540;b277_5,60,5844,530;b277_6,60,5841,521;b277_7,5,5833,522;b277_8,5,5830,544;b277_9,5,5822,526;b277_10,50,5819,537;b277_11,50,5815,540;b277_12,5,5815,545;b277_13,5,5813,538;j277,268,5813,543;b278_0,75,5924,522;b278_1,75,5928,524;b278_2,76,5923,547;b278_3,75,5929,547;b278_4,76,5906,553;b278_5,53,5904,551;b278_6,53,5902,546;b278_7,75,5908,524;b278_8,53,5904,522;b278_9,76,5894,543;b278_10,53,5889,546;b278_11,76,5887,532;b278_12,53,5891,529;b279_0,75,6000,538;b279_1,76,5980,541;b279_2,75,5994,532;b279_3,75,5985,531;b279_4,75,5987,527;b279_5,76,5979,527;b279_6,75,5988,529;b279_7,75,5996,534;b279_8,75,5994,531;b279_9,76,5983,527;b279_10,75,5971,548;b279_11,53,5976,549;b279_12,76,5966,538;b279_13,75,5963,537;b279_14,76,5978,525;b279_15,53,5982,523;b280_0,76,4061,598;b280_1,74,4056,600;b280_2,74,4050,576;b280_3,75,4051,573;b280_4,74,4040,600;b280_5,75,4046,597;b280_6,76,4030,580;b280_7,76,4033,585;b280_8,76,4036,593;b280_9,74,4030,605;b280_10,75,4027,602;b280_11,76,4020,583;b280_12,74,4019,593;b280_13,74,4016,603;b280_14,74,4019,595;b280_15,76,4017,601;j280,269,4013,601;b281_0,121,4131,585;b281_1,121,4123,595;b281_2,121,4135,594;b281_3,121,4127,605;b281_4,119,4115,595;b281_5,119,4111,596;b281_6,119,4111,575;b281_7,119,4094,570;b281_8,121,4086,573;b281_9,121,4088,587;b281_10,121,4095,586;b281_11,119,4088,600;b281_12,121,4090,602;b281_13,121,4098,596;b281_14,86,4130,573;b281_15,121,4131,570;b282_0,120,4203,580;b282_1,121,4199,580;b282_2,120,4196,590;b282_3,121,4203,598;b282_4,121,4200,599;b282_5,121,4178,584;b282_6,121,4183,581;b282_7,121,4182,595;b282_8,119,4181,593;b282_9,119,4178,579;b282_10,121,4184,595;b282_11,119,4183,578;b282_12,119,4187,599;b282_13,119,4185,601;j282,270,4181,601;b283_0,76,4262,602;b283_1,75,4266,601;b283_2,76,4259,604;b283_3,76,4262,579;b283_4,74,4259,577;b283_5,74,4263,580;b283_6,76,4249,606;b283_7,76,4241,601;b283_8,76,4247,601;b283_9,76,4241,581;b283_10,76,4247,581;b283_11,74,4240,583;b283_12,74,4260,590;b283_13,74,4259,591;b283_14,74,4260,594;b283_15,76,4256,587;j283,271,4255,591;b284_0,120,4319,575;b284_1,120,4311,576;b284_2,121,4312,578;b284_3,120,4320,578;b284_4,120,4332,602;b284_5,120,4324,600;b284_6,120,4327,601;b284_7,121,4322,599;b284_8,121,4343,580;b284_9,120,4339,583;b284_10,120,4338,581;b284_11,120,4356,601;b284_12,121,4350,596;b284_13,121,4350,599;b284_14,120,4350,598;j284,272,4353,600;b285_0,105,4408,577;b285_1,106,4406,575;b285_2,107,4407,577;b285_3,105,4426,592;b285_4,105,4426,589;b285_5,106,4425,595;b285_6,107,4413,600;b285_7,105,4409,600;b285_8,106,4413,597;b285_9,106,4397,593;b285_10,105,4388,578;b285_11,105,4382,587;b285_12,105,4378,585;b285_13,106,4378,597;b285_14,106,4377,595;b286_0,108,4483,597;b286_1,106,4478,593;b286_2,105,4475,594;b286_3,106,4482,599;b286_4,105,4472,594;b286_5,105,4469,594;b286_6,105,4488,580;b286_7,105,4468,592;b286_8,105,4472,582;b286_9,106,4485,582;b286_10,105,4482,586;b286_11,108,4492,581;b286_12,108,4490,582;b286_13,108,4483,605;b286_14,105,4483,603;b287_0,108,4552,575;b287_1,106,4544,575;b287_2,106,4556,580;b287_3,106,4546,576;b287_4,108,4563,574;b287_5,106,4561,575;b287_6,105,4570,577;b287_7,108,4569,571;b287_8,105,4566,601;b287_9,108,4565,605;b287_10,106,4560,600;b287_11,105,4566,603;b287_12,105,4548,605;b287_13,108,4545,604;b287_14,108,4541,603;b287_15,108,4538,605;b287_16,106,4518,601;b287_17,105,4519,598;b287_18,108,4523,601;b287_19,108,4526,602;j287,273,4521,603;b288_0,105,4601,599;b288_1,105,4600,593;b288_2,106,4611,576;b288_3,106,4622,598;b288_4,105,4620,598;b288_5,105,4624,599;b288_6,106,4632,575;b288_7,108,4632,579;b288_8,108,4637,577;b288_9,106,4644,600;b288_10,105,4636,601;b288_11,106,4639,600;b288_12,105,4644,597;b288_13,106,4640,603;b288_14,106,4641,597;b289_0,105,4703,600;b289_1,105,4697,593;b289_2,108,4693,593;b289_3,105,4681,583;b289_4,106,4690,584;b289_5,108,4676,582;b289_6,105,4673,577;b289_7,108,4671,575;b289_8,106,4685,597;b289_9,106,4681,604;b289_10,106,4677,596;b289_11,106,4678,597;b289_12,106,4701,579;b289_13,106,4695,581;b289_14,106,4704,578;b289_15,106,4664,594;j289,274,4663,597;b290_0,77,4743,591;b290_1,77,4740,593;b290_2,74,4743,595;b290_3,77,4756,576;b290_4,77,4752,579;b290_5,77,4756,601;b290_6,93,4756,604;b290_7,77,4755,605;b290_8,77,4762,592;b290_9,93,4759,593;b290_10,74,4764,578;b290_11,77,4769,577;b290_12,77,4766,574;b290_13,77,4786,598;b290_14,93,4780,603;b290_15,74,4780,600;j290,275,4783,602;b291_0,108,4822,588;b291_1,106,4815,598;b291_2,105,4834,594;b291_3,105,4827,602;b291_4,106,4837,600;b291_5,108,4828,593;b291_6,106,4813,587;b291_7,108,4831,595;b291_8,108,4828,584;b291_9,106,4819,598;b291_10,108,4823,586;b291_11,108,4820,596;b291_12,106,4844,579;b291_13,106,4840,584;b291_14,108,4829,602;b291_15,105,4828,605;j291,276,4833,606;b292_0,79,4894,603;b292_1,79,4901,604;b292_2,79,4902,575;b292_3,1,4897,578;b292_4,1,4920,601;b292_5,1,4914,603;b292_6,79,4917,581;b292_7,1,4921,579;b292_8,5,4910,591;b292_9,1,4902,589;b292_10,1,4908,594;b293_0,116,4985,574;b293_1,116,4987,573;b293_2,116,4992,572;b293_3,82,4980,584;b293_4,82,4979,588;b293_5,79,4981,587;b293_6,116,4957,577;b293_7,116,4953,574;b293_8,82,4959,575;b293_9,116,4951,591;b293_10,116,4956,593;b293_11,116,4952,594;b294_0,5,5047,600;b294_1,7,5044,603;b294_2,5,5050,604;b294_3,68,5074,600;b294_4,5,5070,600;b294_5,7,5066,599;b294_6,68,5067,572;b294_7,68,5065,574;b294_8,68,5072,575;b294_9,68,5047,576;b294_10,5,5043,578;b294_11,68,5044,574;b294_12,68,5028,575;b294_13,5,5022,578;b294_14,68,5030,578;j294,277,5025,578;b295_0,5,5113,604;b295_1,68,5112,604;b295_2,68,5115,579;b295_3,68,5112,578;b295_4,68,5129,602;b295_5,68,5137,601;b295_6,5,5135,582;b295_7,68,5135,580;b295_8,5,5124,587;b295_9,68,5123,594;b295_10,5,5124,592;b296_0,116,5209,580;b296_1,116,5205,582;b296_2,82,5203,582;b296_3,82,5195,597;b296_4,116,5189,597;b296_5,82,5190,596;b296_6,117,5196,600;b296_7,116,5178,579;b296_8,82,5178,576;b296_9,117,5176,577;b296_10,116,5169,598;b296_11,117,5170,593;b296_12,82,5170,594;j296,278,5167,596;b297_0,3,5282,602;b297_1,32,5277,602;b297_2,3,5267,574;b297_3,32,5261,576;b297_4,32,5261,587;b297_5,32,5261,590;b297_6,32,5264,592;b297_7,3,5256,601;b297_8,34,5252,603;b297_9,3,5252,579;b297_10,32,5235,589;b303_0,2,5321,596;b303_1,51,5353,597;b303_2,51,5314,593;b303_3,51,5360,590;b303_4,2,5322,577;b303_5,33,5351,580;b303_6,2,5334,572;b303_7,2,5338,573;b303_8,2,5343,573;j303,279,5335,576;b304_0,60,5394,601;b304_1,60,5410,604;b304_2,60,5404,603;b304_3,50,5421,599;b304_4,60,5431,593;b304_5,60,5424,580;b304_6,60,5405,577;b304_7,31,5411,574;b304_8,50,5391,580;b304_9,50,5408,599;b304_10,60,5412,601;j304,280,5407,597;b305_0,68,5480,585;b305_1,26,5463,600;b305_2,26,5474,603;b305_3,68,5478,604;b305_4,26,5492,604;b305_5,26,5501,600;b305_6,68,5478,590;b305_7,26,5475,597;b305_8,68,5481,596;b305_9,26,5484,589;b305_10,68,5484,587;j305,281,5479,593;b306_0,68,5543,582;b306_1,68,5533,579;b306_2,5,5527,577;b306_3,79,5526,585;b306_4,5,5533,592;b306_5,79,5563,582;b306_6,5,5568,580;b306_7,68,5577,577;b306_8,79,5578,584;b306_9,68,5569,597;b306_10,68,5550,576;b306_11,68,5554,586;b306_12,5,5553,591;b306_13,68,5548,589;j306,282,5551,588;b307_0,25,5622,594;b307_1,9,5629,593;b307_2,116,5620,595;b307_3,25,5603,602;b307_4,116,5642,599;b307_5,25,5613,579;b307_6,25,5641,582;b307_7,116,5627,581;b307_8,116,5624,585;b307_9,116,5619,601;j307,283,5623,582;s_2,284,-7,-39;s_3,284,2,-38;s_4,36,82,-21;s_5,36,72,-21;s_6,36,73,-19;s_7,36,91,-20;s_8,36,93,-22;s_9,36,91,-22;s_10,0,82,-7;s_11,0,80,-9;s_12,0,73,-9;s_13,0,71,-9;s_14,0,90,-8;s_15,36,93,-9;s_16,0,71,0;s_17,0,73,0;s_18,36,72,4;s_19,0,90,1;s_20,0,92,1;s_21,285,82,5;s_22,21,134,3;s_23,42,141,5;s_24,21,138,1;s_25,52,145,6;s_26,52,147,2;s_27,21,125,-5;s_28,52,128,-10;s_29,21,131,-8;s_30,21,131,-5;s_31,52,137,-5;s_32,21,141,-7;s_33,52,143,-4;s_34,42,146,-8;s_35,21,147,-12;s_36,42,146,-20;s_37,21,146,-17;s_38,42,125,-19;s_39,52,131,-20;s_40,52,140,-20;s_41,21,132,-18;s_42,21,140,-18;s_43,286,136,-17;s_44,35,191,-19;s_45,35,194,-19;s_46,35,190,-21;s_47,35,195,-21;s_48,35,192,-22;s_49,35,187,-15;s_50,35,201,-20;s_51,35,205,-19;s_52,35,198,-2;s_53,35,206,-4;s_54,44,220,3;s_55,44,222,3;s_56,44,224,2;s_57,44,221,1;s_58,44,218,0;s_59,44,218,-9;s_60,33,199,-13;s_61,33,203,-13;s_62,38,201,-15;s_63,38,200,-8;s_64,33,217,-4;s_65,38,222,-2;s_66,33,226,-3;s_67,35,218,-16;s_68,35,226,-17;s_69,287,222,-14;s_70,288,356,0;s_71,288,361,5;s_72,289,369,5;s_73,290,371,5;s_74,289,366,0;s_75,288,342,-9;s_76,288,344,-7;s_77,288,348,-7;s_78,288,349,-10;s_79,288,342,-12;s_80,289,359,-9;s_81,289,365,-11;s_82,290,368,-9;s_83,290,362,-6;s_84,289,358,-10;s_85,29,379,2;s_86,28,383,5;s_87,29,388,3;s_88,29,384,-2;s_89,29,378,-8;s_90,29,386,-11;s_91,28,390,-8;s_92,29,377,-12;s_93,29,345,-19;s_94,28,350,-19;s_95,29,349,-21;s_96,29,383,-21;s_97,28,389,-18;s_98,29,387,-19;s_99,291,368,-20", "cazo": { "rata": { "k": "rata", "n": 15, "exp": 150, "oro": 70, "m": 2 }, "esqueleto": { "k": "esqueleto", "n": 15, "exp": 390, "oro": 185, "m": 2 }, "quemado": { "k": "quemado", "n": 25, "exp": 1440, "oro": 540, "m": 3 }, "caido": { "k": "caido", "n": 25, "exp": 3240, "oro": 1390, "m": 3 }, "lobo": { "k": "lobo", "n": 15, "exp": 480, "oro": 30, "m": 2 }, "arana": { "k": "arana", "n": 15, "exp": 550, "oro": 50, "m": 2 }, "bandido": { "k": "bandido", "n": 15, "exp": 830, "oro": 385, "m": 2 }, "ballestero": { "k": "ballestero", "n": 15, "exp": 790, "oro": 335, "m": 2 }, "ahogado": { "k": "ahogado", "n": 25, "exp": 2710, "oro": 980, "m": 3 }, "cangrejo": { "k": "cangrejo", "n": 15, "exp": 910, "oro": 255, "m": 2 }, "trol": { "k": "trol", "n": 25, "exp": 2110, "oro": 605, "m": 3 }, "minotauro": { "k": "minotauro", "n": 25, "exp": 2540, "oro": 725, "m": 3 }, "enanomalo": { "k": "enanomalo", "n": 25, "exp": 2600, "oro": 750, "m": 3 }, "elfo": { "k": "elfo", "n": 25, "exp": 2090, "oro": 650, "m": 3 }, "orco": { "k": "orco", "n": 35, "exp": 4890, "oro": 1325, "m": 3 }, "orcoch": { "k": "orcoch", "n": 35, "exp": 5950, "oro": 1700, "m": 3 }, "lagarto": { "k": "lagarto", "n": 25, "exp": 2740, "oro": 795, "m": 3 }, "lagartom": { "k": "lagartom", "n": 35, "exp": 7220, "oro": 1845, "m": 3 }, "dragoncito": { "k": "dragoncito", "n": 35, "exp": 5290, "oro": 1495, "m": 3 }, "dragon": { "k": "dragon", "n": 35, "exp": 11170, "oro": 2530, "m": 3 }, "dragonh": { "k": "dragonh", "n": 35, "exp": 10060, "oro": 2355, "m": 3 }, "escorpion": { "k": "escorpion", "n": 25, "exp": 3e3, "oro": 855, "m": 3 }, "bandidoa": { "k": "bandidoa", "n": 25, "exp": 2870, "oro": 820, "m": 3 }, "momia": { "k": "momia", "n": 35, "exp": 5790, "oro": 1535, "m": 3 }, "escarabajo": { "k": "escarabajo", "n": 35, "exp": 5100, "oro": 1410, "m": 3 }, "caidoa": { "k": "caidoa", "n": 35, "exp": 7930, "oro": 1980, "m": 3 }, "esfingem": { "k": "esfingem", "n": 35, "exp": 8760, "oro": 2125, "m": 3 }, "pantera": { "k": "pantera", "n": 35, "exp": 4570, "oro": 1285, "m": 3 }, "pirata": { "k": "pirata", "n": 25, "exp": 2470, "oro": 725, "m": 3 }, "demoniete": { "k": "demoniete", "n": 35, "exp": 6110, "oro": 1795, "m": 3 }, "demonio": { "k": "demonio", "n": 50, "exp": 27180, "oro": 5065, "m": 3 }, "lobob": { "k": "lobob", "n": 35, "exp": 4740, "oro": 1325, "m": 3 }, "lobor": { "k": "lobor", "n": 35, "exp": 6330, "oro": 1615, "m": 3 }, "yeti": { "k": "yeti", "n": 35, "exp": 6880, "oro": 1650, "m": 3 }, "barbaro": { "k": "barbaro", "n": 35, "exp": 5280, "oro": 1460, "m": 3 }, "golemh": { "k": "golemh", "n": 35, "exp": 9260, "oro": 2065, "m": 3 }, "ciclope": { "k": "ciclope", "n": 35, "exp": 7900, "oro": 1750, "m": 3 }, "gargola": { "k": "gargola", "n": 35, "exp": 7670, "oro": 2030, "m": 3 }, "gargolap": { "k": "gargolap", "n": 50, "exp": 19500, "oro": 4515, "m": 3 }, "golem": { "k": "golem", "n": 35, "exp": 10900, "oro": 2310, "m": 3 }, "mutante": { "k": "mutante", "n": 35, "exp": 8920, "oro": 2210, "m": 3 }, "cultista": { "k": "cultista", "n": 35, "exp": 8230, "oro": 2175, "m": 3 }, "esq2": { "k": "esq2", "n": 25, "exp": 2330, "oro": 690, "m": 3 }, "quem2": { "k": "quem2", "n": 35, "exp": 4920, "oro": 1370, "m": 3 }, "acol2": { "k": "acol2", "n": 35, "exp": 4740, "oro": 1325, "m": 3 }, "caid2": { "k": "caid2", "n": 35, "exp": 6910, "oro": 1700, "m": 3 }, "rat2": { "k": "rat2", "n": 25, "exp": 1790, "oro": 560, "m": 3 }, "ara2": { "k": "ara2", "n": 35, "exp": 5760, "oro": 1460, "m": 3 }, "lagaj": { "k": "lagaj", "n": 15, "exp": 910, "oro": 255, "m": 2 }, "enanoj": { "k": "enanoj", "n": 25, "exp": 1610, "oro": 510, "m": 3 }, "minoj": { "k": "minoj", "n": 25, "exp": 1850, "oro": 565, "m": 3 }, "orcor": { "k": "orcor", "n": 25, "exp": 1610, "oro": 510, "m": 3 }, "orcoe": { "k": "orcoe", "n": 25, "exp": 2190, "oro": 650, "m": 3 }, "grume": { "k": "grume", "n": 15, "exp": 940, "oro": 285, "m": 2 }, "elfoj": { "k": "elfoj", "n": 25, "exp": 1540, "oro": 510, "m": 3 }, "cultn": { "k": "cultn", "n": 25, "exp": 1650, "oro": 530, "m": 3 }, "gargn": { "k": "gargn", "n": 25, "exp": 2190, "oro": 650, "m": 3 }, "golen": { "k": "golen", "n": 25, "exp": 2760, "oro": 750, "m": 3 }, "mutn": { "k": "mutn", "n": 25, "exp": 1660, "oro": 525, "m": 3 }, "escor": { "k": "escor", "n": 15, "exp": 880, "oro": 230, "m": 2 }, "escarj": { "k": "escarj", "n": 25, "exp": 1920, "oro": 585, "m": 3 }, "lobar": { "k": "lobar", "n": 15, "exp": 940, "oro": 285, "m": 2 }, "momij": { "k": "momij", "n": 25, "exp": 1820, "oro": 560, "m": 3 }, "panteraj": { "k": "panteraj", "n": 25, "exp": 1790, "oro": 560, "m": 3 }, "lobez": { "k": "lobez", "n": 15, "exp": 880, "oro": 230, "m": 2 }, "barbj": { "k": "barbj", "n": 25, "exp": 1740, "oro": 545, "m": 3 }, "yetij": { "k": "yetij", "n": 25, "exp": 2260, "oro": 650, "m": 3 }, "esqe": { "k": "esqe", "n": 35, "exp": 9520, "oro": 2355, "m": 3 }, "trolv": { "k": "trolv", "n": 35, "exp": 11670, "oro": 2840, "m": 3 }, "orcoj": { "k": "orcoj", "n": 50, "exp": 21e3, "oro": 4860, "m": 3 }, "raizc": { "k": "raizc", "n": 50, "exp": 29570, "oro": 5880, "m": 3 }, "aranh": { "k": "aranh", "n": 50, "exp": 33550, "oro": 6955, "m": 3 }, "devor": { "k": "devor", "n": 50, "exp": 45920, "oro": 8390, "m": 3 }, "behem": { "k": "behem", "n": 50, "exp": 66620, "oro": 10200, "m": 3 }, "primo": { "k": "primo", "n": 50, "exp": 77790, "oro": 11635, "m": 3 }, "ciclh": { "k": "ciclh", "n": 50, "exp": 19620, "oro": 4375, "m": 3 }, "minoc": { "k": "minoc", "n": 50, "exp": 24290, "oro": 5300, "m": 3 }, "grani": { "k": "grani", "n": 50, "exp": 33530, "oro": 6415, "m": 3 }, "adama": { "k": "adama", "n": 50, "exp": 45690, "oro": 7895, "m": 3 }, "titac": { "k": "titac", "n": 50, "exp": 62370, "oro": 9550, "m": 3 }, "pilar": { "k": "pilar", "n": 50, "exp": 75650, "oro": 11190, "m": 3 }, "averno": { "k": "averno", "n": 50, "exp": 31110, "oro": 6210, "m": 3 }, "magma": { "k": "magma", "n": 50, "exp": 42470, "oro": 7480, "m": 3 }, "infer": { "k": "infer", "n": 50, "exp": 51770, "oro": 8985, "m": 3 }, "diabl": { "k": "diabl", "n": 50, "exp": 68270, "oro": 10380, "m": 3 }, "heral": { "k": "heral", "n": 50, "exp": 83420, "oro": 11815, "m": 3 }, "yetip": { "k": "yetip", "n": 50, "exp": 21190, "oro": 4610, "m": 3 }, "venti": { "k": "venti", "n": 50, "exp": 23220, "oro": 5575, "m": 3 }, "coloh": { "k": "coloh", "n": 50, "exp": 37630, "oro": 6845, "m": 3 }, "hechi": { "k": "hechi", "n": 35, "exp": 10140, "oro": 2705, "m": 3 }, "lagaf": { "k": "lagaf", "n": 50, "exp": 22800, "oro": 5065, "m": 3 }, "matri": { "k": "matri", "n": 50, "exp": 29980, "oro": 6155, "m": 3 }, "ent": { "k": "ent", "n": 50, "exp": 43750, "oro": 7645, "m": 3 }, "cazae": { "k": "cazae", "n": 50, "exp": 49e3, "oro": 9165, "m": 3 }, "fango": { "k": "fango", "n": 50, "exp": 74010, "oro": 11010, "m": 3 }, "anubs": { "k": "anubs", "n": 35, "exp": 10490, "oro": 2765, "m": 3 }, "momir": { "k": "momir", "n": 50, "exp": 22490, "oro": 5010, "m": 3 }, "escoe": { "k": "escoe", "n": 50, "exp": 30570, "oro": 6250, "m": 3 }, "avata": { "k": "avata", "n": 50, "exp": 43280, "oro": 7730, "m": 3 }, "farao": { "k": "farao", "n": 50, "exp": 55810, "oro": 9300, "m": 3 }, "soles": { "k": "soles", "n": 50, "exp": 72660, "oro": 11070, "m": 3 }, "acech": { "k": "acech", "n": 50, "exp": 36540, "oro": 7105, "m": 3 }, "dragv": { "k": "dragv", "n": 50, "exp": 52130, "oro": 8540, "m": 3 }, "segad": { "k": "segad", "n": 50, "exp": 61440, "oro": 9990, "m": 3 }, "nada": { "k": "nada", "n": 50, "exp": 82580, "oro": 11715, "m": 3 }, "malde": { "k": "malde", "n": 50, "exp": 18290, "oro": 4320, "m": 3 }, "liche": { "k": "liche", "n": 50, "exp": 23380, "oro": 5480, "m": 3 }, "verdu": { "k": "verdu", "n": 50, "exp": 37240, "oro": 7065, "m": 3 }, "huesog": { "k": "huesog", "n": 50, "exp": 45190, "oro": 8295, "m": 3 }, "lichea": { "k": "lichea", "n": 50, "exp": 54760, "oro": 9745, "m": 3 }, "reym": { "k": "reym", "n": 50, "exp": 80900, "oro": 11550, "m": 3 }, "vampi": { "k": "vampi", "n": 50, "exp": 19270, "oro": 4665, "m": 3 }, "vampn": { "k": "vampn", "n": 50, "exp": 28280, "oro": 6030, "m": 3 }, "inqui": { "k": "inqui", "n": 50, "exp": 40620, "oro": 7520, "m": 3 }, "sombr": { "k": "sombr", "n": 50, "exp": 49720, "oro": 9080, "m": 3 }, "condeh": { "k": "condeh", "n": 50, "exp": 70580, "oro": 10845, "m": 3 } }, "ci": [[1760, 900], [1640, 1240], [1955, 1010], [2020, 1200], [2100, 850], [1224, 910], [2365, 1812], [2795, 1340], [1975, 1752], [1202, 264], [1800, 444], [1230, 1760], [2685, 432], [2460, 1145], [2520, 812]], "alq": { "8098_8487": [144e3, "c3"], "8227_8838": [144e3, "c3"], "8346_9215": [144e3, "c3"], "7824_9756": [48e3, "c2"], "8261_8612": [48e3, "c2"], "7281_8613": [48e3, "c2"], "7675_9549": [48e3, "c2"], "7128_8864": [48e3, "c2"], "7859_9264": [48e3, "c2"], "7548_9527": [18e3, "c1"], "7143_8628": [18e3, "c1"], "7171_9217": [18e3, "c1"], "7457_8705": [18e3, "c1"], "7390_8675": [18e3, "c1"], "7311_8703": [18e3, "c1"], "7113_9197": [18e3, "c1"], "7394_9538": [18e3, "c1"], "5940_12583": [48e3, "c2"], "6380_12742": [48e3, "c2"], "5801_12267": [48e3, "c2"], "6853_12287": [48e3, "c2"], "6820_12743": [48e3, "c2"], "6615_12868": [48e3, "c2"], "6359_12839": [18e3, "c1"], "6298_12195": [18e3, "c1"], "6530_12571": [18e3, "c1"], "6768_12855": [18e3, "c1"], "6541_12009": [18e3, "c1"], "5957_12447": [18e3, "c1"], "6176_11903": [18e3, "c1"], "6474_11917": [18e3, "c1"], "9776_9717": [12e4, "c3"], "9563_9865": [4e4, "c2"], "9694_10436": [4e4, "c2"], "9155_9786": [4e4, "c2"], "10028_10049": [4e4, "c2"], "9177_10004": [15e3, "c1"], "10010_10216": [15e3, "c1"], "9515_9669": [15e3, "c1"], "9708_10309": [15e3, "c1"], "9868_10114": [15e3, "c1"], "10029_10293": [15e3, "c1"], "9807_10107": [15e3, "c1"], "9328_9913": [15e3, "c1"], "10394_12346": [132e3, "c3"], "10702_12146": [132e3, "c3"], "9777_11756": [132e3, "c3"], "10351_11790": [132e3, "c3"], "10703_11840": [44e3, "c2"], "10191_12181": [44e3, "c2"], "9884_11727": [44e3, "c2"], "10149_11659": [44e3, "c2"], "10445_12234": [44e3, "c2"], "9888_11895": [44e3, "c2"], "10774_11894": [16500, "c1"], "10754_12014": [16500, "c1"], "10113_11815": [16500, "c1"], "9878_12332": [16500, "c1"], "10426_12097": [16500, "c1"], "10486_11782": [16500, "c1"], "10154_11524": [16500, "c1"], "9906_12026": [16500, "c1"], "11094_8916": [12e4, "c3"], "11199_8671": [12e4, "c3"], "11419_8754": [12e4, "c3"], "10691_8809": [12e4, "c3"], "10749_8090": [4e4, "c2"], "11292_8547": [4e4, "c2"], "11093_8827": [4e4, "c2"], "11327_8786": [4e4, "c2"], "11334_8156": [4e4, "c2"], "11538_8541": [4e4, "c2"], "11278_8887": [15e3, "c1"], "10441_8569": [15e3, "c1"], "10499_8505": [15e3, "c1"], "10421_8716": [15e3, "c1"], "10752_8551": [15e3, "c1"], "11164_8273": [15e3, "c1"], "11672_8539": [15e3, "c1"], "10767_8918": [15e3, "c1"], "1904_9453": [12e4, "c3"], "2708_8783": [12e4, "c3"], "1668_8931": [12e4, "c3"], "1760_8948": [4e4, "c2"], "2595_8730": [4e4, "c2"], "2768_9222": [4e4, "c2"], "1893_8958": [4e4, "c2"], "1993_9425": [4e4, "c2"], "2710_9368": [4e4, "c2"], "2150_8767": [15e3, "c1"], "2018_8943": [15e3, "c1"], "2013_8678": [15e3, "c1"], "2651_8966": [15e3, "c1"], "2150_8929": [15e3, "c1"], "2847_9129": [15e3, "c1"], "2539_9024": [15e3, "c1"], "2084_9294": [15e3, "c1"], "13211_17925": [12e4, "c3"], "13462_18538": [12e4, "c3"], "12944_17989": [12e4, "c3"], "13383_18294": [12e4, "c3"], "13298_18063": [4e4, "c2"], "13058_17990": [4e4, "c2"], "13324_17625": [4e4, "c2"], "13850_18317": [4e4, "c2"], "13160_17789": [4e4, "c2"], "13866_17641": [4e4, "c2"], "13904_17759": [15e3, "c1"], "14128_18019": [15e3, "c1"], "13836_17986": [15e3, "c1"], "13047_18385": [15e3, "c1"], "13769_18537": [15e3, "c1"], "13169_18028": [15e3, "c1"], "12937_18333": [15e3, "c1"], "12980_18129": [15e3, "c1"], "18009_13014": [156e3, "c3"], "17753_13784": [156e3, "c3"], "17709_13477": [156e3, "c3"], "18203_13358": [52e3, "c2"], "17601_13279": [52e3, "c2"], "17742_13633": [52e3, "c2"], "17244_13555": [52e3, "c2"], "18181_13738": [52e3, "c2"], "18519_13561": [52e3, "c2"], "17490_13303": [19500, "c1"], "18238_13451": [19500, "c1"], "17696_12998": [19500, "c1"], "17844_13140": [19500, "c1"], "17377_13211": [19500, "c1"], "17282_13466": [19500, "c1"], "17845_13224": [19500, "c1"], "17628_13538": [19500, "c1"], "9994_17466": [102e3, "c3"], "9305_17425": [102e3, "c3"], "9649_17858": [102e3, "c3"], "10228_17440": [34e3, "c2"], "9847_17774": [34e3, "c2"], "9965_17356": [34e3, "c2"], "9610_17417": [34e3, "c2"], "9983_17775": [13e3, "c1"], "9845_17224": [13e3, "c1"], "9276_17577": [13e3, "c1"], "10113_17670": [13e3, "c1"], "9473_17549": [13e3, "c1"], "9569_17815": [13e3, "c1"], "9924_17789": [13e3, "c1"], "9438_17747": [13e3, "c1"], "1623_2958": [4e4, "c2"], "2430_2653": [4e4, "c2"], "1570_2761": [4e4, "c2"], "2101_3029": [4e4, "c2"], "1879_3036": [4e4, "c2"], "2533_2780": [4e4, "c2"], "1672_2585": [15e3, "c1"], "1898_2255": [15e3, "c1"], "1977_3022": [15e3, "c1"], "2245_2851": [15e3, "c1"], "1666_2405": [15e3, "c1"], "2496_2636": [15e3, "c1"], "2175_3015": [15e3, "c1"], "1541_2375": [15e3, "c1"], "8471_4594": [12e4, "c3"], "8145_4833": [12e4, "c3"], "7658_4464": [12e4, "c3"], "7779_4784": [4e4, "c2"], "8354_4123": [4e4, "c2"], "8100_4161": [4e4, "c2"], "8590_4329": [4e4, "c2"], "7691_4589": [4e4, "c2"], "8259_4154": [4e4, "c2"], "8083_4248": [15e3, "c1"], "7898_4228": [15e3, "c1"], "8241_4013": [15e3, "c1"], "7836_4233": [15e3, "c1"], "8609_4480": [15e3, "c1"], "7737_4104": [15e3, "c1"], "7741_4471": [15e3, "c1"], "8046_4007": [15e3, "c1"], "2511_17644": [28e3, "c2"], "2271_17385": [28e3, "c2"], "2029_17710": [28e3, "c2"], "2493_17943": [28e3, "c2"], "2166_17940": [28e3, "c2"], "2432_17279": [28e3, "c2"], "2063_17607": [10500, "c1"], "2224_17844": [10500, "c1"], "2164_17460": [10500, "c1"], "2676_17600": [10500, "c1"], "2001_17633": [10500, "c1"], "2349_17225": [10500, "c1"], "2523_17395": [10500, "c1"], "2579_17470": [10500, "c1"], "16589_4210": [32e3, "c2"], "16927_4103": [32e3, "c2"], "16681_4591": [32e3, "c2"], "16603_4563": [12e3, "c1"], "16685_4045": [12e3, "c1"], "16445_4395": [12e3, "c1"], "17312_4235": [12e3, "c1"], "17223_4444": [12e3, "c1"], "14641_11228": [132e3, "c3"], "14139_11554": [132e3, "c3"], "14494_11264": [44e3, "c2"], "14307_11335": [44e3, "c2"], "14811_11758": [44e3, "c2"], "14745_11702": [16500, "c1"], "14133_11472": [16500, "c1"], "15090_11493": [16500, "c1"], "14854_11303": [16500, "c1"], "14867_11459": [16500, "c1"], "15026_11502": [16500, "c1"], "14428_11258": [16500, "c1"], "14366_11274": [16500, "c1"], "15373_7779": [156e3, "c3"], "15660_7976": [156e3, "c3"], "15322_8453": [156e3, "c3"], "15000_7763": [156e3, "c3"], "15250_7744": [52e3, "c2"], "15591_7888": [52e3, "c2"], "14865_7885": [52e3, "c2"], "14747_8184": [52e3, "c2"], "14941_8334": [52e3, "c2"], "15428_8027": [52e3, "c2"], "15547_8174": [19500, "c1"], "15184_7939": [19500, "c1"], "15560_8250": [19500, "c1"], "15123_7947": [19500, "c1"], "15329_8369": [19500, "c1"], "14821_8207": [19500, "c1"], "15607_8111": [19500, "c1"], "14994_8103": [19500, "c1"] }, "mue": { "cama": [1500, 0], "camag": [6e4, 0], "arcon": [3e3, 20], "arcong": [45e3, 50], "silla": [400, 0], "mesa": [900, 0], "banquete": [22e3, 0], "sillon": [9e3, 0], "trono": [25e4, 0], "libros": [7e3, 0], "frascos": [7e3, 0], "alquimia": [18e3, 0], "armero": [14e3, 0], "maniqui": [2e4, 0], "tonel": [5e3, 0], "candil": [3500, 0], "reloj": [16e3, 0], "globo": [15e3, 0], "espejo": [12e3, 0], "pecera": [4e4, 0], "trofeo": [12e4, 0], "hoja": [800, 0], "flor": [800, 0], "cactus": [800, 0], "alfr": [6e3, 0], "alfa": [6e3, 0], "alfv": [6e3, 0], "alfm": [6e3, 0], "piel": [25e3, 0] }, "ap": ["lombriz", "pan", "queso", "carne", "boga", "trucha", "anguila", "pezluna", "asado", "sopam", "guisof", "caldos", "potaje", "empanada", "banquete", "vida", "mana", "oro", "flecha", "calabaza", "vidaG", "manaG", "vidaU", "manaU", "vidaS", "manaS", "vidaR", "manaR", "cola", "hueso", "ascuaV", "placaN", "corona", "runaB", "r_dardo", "r_rayo", "r_espina", "r_caram", "r_santa", "r_alma", "r_fin", "r_bola", "r_fuego", "r_hielo", "r_piedra", "r_trueno", "r_explo", "r_campo", "r_campov", "r_campoe", "r_bombaf", "r_bombav", "r_bombae", "r_cercof", "r_cercov", "r_cercoe", "r_quita", "r_muro", "r_maleza", "r_desint", "r_anti", "r_vida", "r_vidas", "r_para", "r_alza", "r_sombra", "r_disfraz", "piel", "colmillo", "seda", "corazonB", "perla", "pelot", "cuerno", "escamal", "aguijon", "venda", "colmilloo", "nucleog", "flechae", "escamad", "cuernod", "ron", "escama"], "ob": ["pagina", "secreto", "tumba", "cana", "lombriz", "pan", "queso", "carne", "boga", "trucha", "anguila", "pezluna", "asado", "sopam", "guisof", "caldos", "potaje", "empanada", "banquete", "espada", "escudo", "casco", "vida", "mana", "oro", "flecha", "calabaza", "larga", "vigia", "negra", "ballesta", "caza", "asedio", "real", "brasa", "ascua", "igneo", "volcan", "farol", "farolh", "farolt", "farola", "farolS", "farolC", "nudos", "nudosh", "garras", "garrasn", "punoS", "punoC", "rama", "escarcha", "glaciar", "invernal", "eshierro", "estorre", "gorro", "capucha", "yelmo", "yelmoG", "cuero", "malla", "tunica", "placas", "manto", "botas", "grebas", "viento", "vidaG", "manaG", "vidaU", "manaU", "vidaS", "manaS", "vidaR", "manaR", "cola", "hueso", "oxidada", "sello", "ascuaV", "placaN", "corona", "coronaC", "runaB", "r_dardo", "r_rayo", "r_espina", "r_caram", "r_santa", "r_alma", "r_fin", "r_bola", "r_fuego", "r_hielo", "r_piedra", "r_trueno", "r_explo", "r_campo", "r_campov", "r_campoe", "r_bombaf", "r_bombav", "r_bombae", "r_cercof", "r_cercov", "r_cercoe", "r_quita", "r_muro", "r_maleza", "r_desint", "r_anti", "r_vida", "r_vidas", "r_para", "r_alza", "r_sombra", "r_disfraz", "filoS", "huesosB", "cetroS", "baculoS", "eszarza", "cornam", "corazaM", "tunicaM", "filoC", "infiernoB", "cetroC", "baculoC", "piel", "colmillo", "seda", "corazonB", "mantoB", "perla", "pelot", "cuerno", "escamal", "aguijon", "venda", "colmilloo", "nucleog", "flechae", "escamad", "am_colmillo", "am_alma", "am_plata", "am_cazador", "am_fuego", "am_eclipse", "am_estrella", "an_vida", "an_mana", "an_viento", "an_cazador", "an_brasa", "an_luna", "an_titan", "cuernod", "ron", "escama", "botasM", "carta", "esp_r", "bal_r", "cet_r", "far_r", "pun_r", "bac_r", "esc_r", "yel_r", "cap_r", "cor_r", "tun_r", "bot_r", "cas_r", "bri_r", "dia_r", "pie_r", "esp_e", "bal_e", "cet_e", "far_e", "pun_e", "bac_e", "esc_e", "yel_e", "cap_e", "cor_e", "tun_e", "bot_e", "cas_e", "bri_e", "dia_e", "pie_e", "esp_d", "bal_d", "cet_d", "far_d", "pun_d", "bac_d", "esc_d", "yel_d", "cap_d", "cor_d", "tun_d", "bot_d", "cas_d", "bri_d", "dia_d", "pie_d", "esp_o", "bal_o", "cet_o", "far_o", "pun_o", "bac_o", "esc_o", "yel_o", "cap_o", "cor_o", "tun_o", "bot_o", "cas_o", "bri_o", "dia_o", "pie_o", "esp_c", "bal_c", "cet_c", "far_c", "pun_c", "bac_c", "esc_c", "yel_c", "cap_c", "cor_c", "tun_c", "bot_c", "cas_c", "bri_c", "dia_c", "pie_c", "esp_v", "bal_v", "cet_v", "far_v", "pun_v", "bac_v", "esc_v", "yel_v", "cap_v", "cor_v", "tun_v", "bot_v", "cas_v", "bri_v", "dia_v", "pie_v", "esp_a", "bal_a", "cet_a", "far_a", "pun_a", "bac_a", "esc_a", "yel_a", "cap_a", "cor_a", "tun_a", "bot_a", "cas_a", "bri_a", "dia_a", "pie_a", "esp_m", "bal_m", "cet_m", "far_m", "pun_m", "bac_m", "esc_m", "yel_m", "cap_m", "cor_m", "tun_m", "bot_m", "cas_m", "bri_m", "dia_m", "pie_m", "esp_t", "bal_t", "cet_t", "far_t", "pun_t", "bac_t", "esc_t", "yel_t", "cap_t", "cor_t", "tun_t", "bot_t", "cas_t", "bri_t", "dia_t", "pie_t", "esp_g", "bal_g", "cet_g", "far_g", "pun_g", "bac_g", "esc_g", "yel_g", "cap_g", "cor_g", "tun_g", "bot_g", "cas_g", "bri_g", "dia_g", "pie_g", "esp_s", "bal_s", "cet_s", "far_s", "pun_s", "bac_s", "esc_s", "yel_s", "cap_s", "cor_s", "tun_s", "bot_s", "cas_s", "bri_s", "dia_s", "pie_s", "esp_i", "bal_i", "cet_i", "far_i", "pun_i", "bac_i", "esc_i", "yel_i", "cap_i", "cor_i", "tun_i", "bot_i", "cas_i", "bri_i", "dia_i", "pie_i", "esp_z", "bal_z", "cet_z", "far_z", "pun_z", "bac_z", "esc_z", "yel_z", "cap_z", "cor_z", "tun_z", "bot_z", "cas_z", "bri_z", "dia_z", "pie_z", "e1_A", "e2_A", "b1_A", "b2_A", "c1_A", "c2_A", "k1_A", "k2_A", "f1_A", "f2_A", "g1_A", "g2_A", "p1_A", "p2_A", "l1_A", "l2_A", "yp_A", "yl_A", "bt_A", "es_A", "e1_B", "e2_B", "b1_B", "b2_B", "c1_B", "c2_B", "k1_B", "k2_B", "f1_B", "f2_B", "g1_B", "g2_B", "p1_B", "p2_B", "l1_B", "l2_B", "yp_B", "yl_B", "bt_B", "es_B", "e1_C", "e2_C", "b1_C", "b2_C", "c1_C", "c2_C", "k1_C", "k2_C", "f1_C", "f2_C", "g1_C", "g2_C", "p1_C", "p2_C", "l1_C", "l2_C", "yp_C", "yl_C", "bt_C", "es_C", "e1_D", "e2_D", "b1_D", "b2_D", "c1_D", "c2_D", "k1_D", "k2_D", "f1_D", "f2_D", "g1_D", "g2_D", "p1_D", "p2_D", "l1_D", "l2_D", "yp_D", "yl_D", "bt_D", "es_D", "e1_E", "e2_E", "b1_E", "b2_E", "c1_E", "c2_E", "k1_E", "k2_E", "f1_E", "f2_E", "g1_E", "g2_E", "p1_E", "p2_E", "l1_E", "l2_E", "yp_E", "yl_E", "bt_E", "es_E", "e1_F", "e2_F", "b1_F", "b2_F", "c1_F", "c2_F", "k1_F", "k2_F", "f1_F", "f2_F", "g1_F", "g2_F", "p1_F", "p2_F", "l1_F", "l2_F", "yp_F", "yl_F", "bt_F", "es_F", "e1_G", "e2_G", "b1_G", "b2_G", "c1_G", "c2_G", "k1_G", "k2_G", "f1_G", "f2_G", "g1_G", "g2_G", "p1_G", "p2_G", "l1_G", "l2_G", "yp_G", "yl_G", "bt_G", "es_G", "e1_H", "e2_H", "b1_H", "b2_H", "c1_H", "c2_H", "k1_H", "k2_H", "f1_H", "f2_H", "g1_H", "g2_H", "p1_H", "p2_H", "l1_H", "l2_H", "yp_H", "yl_H", "bt_H", "es_H", "e1_I", "e2_I", "b1_I", "b2_I", "c1_I", "c2_I", "k1_I", "k2_I", "f1_I", "f2_I", "g1_I", "g2_I", "p1_I", "p2_I", "l1_I", "l2_I", "yp_I", "yl_I", "bt_I", "es_I", "e1_J", "e2_J", "b1_J", "b2_J", "c1_J", "c2_J", "k1_J", "k2_J", "f1_J", "f2_J", "g1_J", "g2_J", "p1_J", "p2_J", "l1_J", "l2_J", "yp_J", "yl_J", "bt_J", "es_J", "e1_K", "e2_K", "b1_K", "b2_K", "c1_K", "c2_K", "k1_K", "k2_K", "f1_K", "f2_K", "g1_K", "g2_K", "p1_K", "p2_K", "l1_K", "l2_K", "yp_K", "yl_K", "bt_K", "es_K", "e1_L", "e2_L", "b1_L", "b2_L", "c1_L", "c2_L", "k1_L", "k2_L", "f1_L", "f2_L", "g1_L", "g2_L", "p1_L", "p2_L", "l1_L", "l2_L", "yp_L", "yl_L", "bt_L", "es_L", "e1_M", "e2_M", "b1_M", "b2_M", "c1_M", "c2_M", "k1_M", "k2_M", "f1_M", "f2_M", "g1_M", "g2_M", "p1_M", "p2_M", "l1_M", "l2_M", "yp_M", "yl_M", "bt_M", "es_M", "u_ojo", "u_garrok", "u_marea", "u_corteza", "u_brasa", "u_arakna", "u_carcel", "u_gorrak", "u_zarza", "u_coral", "u_durgan", "u_oswin", "u_khepra", "u_ixmal", "u_tejedora", "u_nerea", "u_gorvash", "u_escarcha", "u_vesna", "u_azkarath", "u_vulkar", "u_huesos", "u_drevan", "u_faraon", "u_azhar", "u_ysolde", "u_archivo", "u_kaelthor", "u_ascuaron", "u_hrimgar", "u_cristal", "u_malachar", "u_candil", "u_fanal", "u_conde", "u_condena", "u_nudillo", "u_cepo", "u_zarpas", "u_ocaso", "u_penitencia", "u_ariete", "u_clavo", "u_catapulta", "u_puertas", "u_cuerno", "u_sitio", "u_bandera", "u_eslabon"] };

// ../g16/traslado.js
var D = [[0, 0], [175, 1272], [-1196, 20], [240, -1196], [-35, -1128], [405, 140], [-300, 65], [-20, 400], [1190, 292], [38, 640], [-925, -425], [1430, 734], [-30, 300], [-1288, -296], [-1288, -296], [-1288, -296], [-1288, -296], [-50, -1422]];
var R = "38m46b6p38j37m47b6p38j37m47b7p37j36m48b8p36j36m48b9p35j35m49b9p35j35m49b10p34j34m50b10p34j34m50b10p34j34m50b11p33j33mi51b11p32j31m3i51b11p32j30m4i51b12p31j29m5i51b12p31j27m7i51b13p30j26m9i50b13p30j24m11i50b14p29j22m13i50b14p29j20m15i50b14p29j18m16i51b15p28j18m16i51b15p28j16m18i51b15p28j9m25i51b15po27j7m27i51b14p4o25j3m31i52b13p5o24j34i52b12p7o23j34i52b12p8o22j34i53b11p10o20j34i54b6p4n11o19j34i54b10n12o18j34i53b12n12o17j35i52b12n12o17j34i53b13n12o16j34i53b14n12o15j34i53b15n11o15j34i53b15n5q7o14j33i54b14n13qo13j32i55b13n16q12j32i55b12n18q11j32i56b11n19q10j31i57b10n22q8j31i11b2a43b4c5n2c23q7j31i19a2b2a30b14c24q6j28i28a26b17c24q5j25i38a4ba3b2a6b20c24q2g3j25i54a21c21q7g24i56a21c19q8g23i57a22c16q10g23i58a23c12q12g4i19l58a24c8q15g23l58a25c3q19g24l57a26c21g25l55a26c22g26l54a25c23g26l54a24c24g26l54a23c25g27l53a22c26g27l53a22c26g27l52a22c27g27l52a21c28g27l52a21c28g26l52a21c29g26l53a20c29g27l51a20c30g27l51a8c2f9c31g26l51a8c5fc6f31g26l51a6c14f31g2h22l54a20f30g6h17l54a21f30g10h12l54a23f29g19h2l55a23f29g22h54a24f28g23h53a24f28g24h51a26f27g24h52a26f26g24h52a26f26g25h50a28f25g25h51a28f24g25h51a29f18g5e26h50a29f3g20e27h49a29f23e27h49a27f25e28h47a26f27e29h46a25f28e30h44a24f30e30h44a22f32e30h44a20f34e31h43a19f35e30h3d41a17f37e29h8d37a3f3r10f38e28h16d30a12r3f39e27h26d20a16r39e25h30d17a18r38e24h32d10a7k17r38e23h35d3a12k17r38e21h39d14k16r38e18h42d14k16r38e17h43d15k15r38e16h44d16k14r38e14h46d17k13r38e13h47d17k13r38e12h48d18k12r38e10h50d19k11r38e9h51d21k8r39e8h52d22k7r39e7h53d23k6r39e6h54d24k5r39e5h55d25k3r40e4h56d26k2r40e2h58d27k41eh59d27k41e60d27k41e60d27k41e60d27k41e60d27k41e60d27k41e60d27k41e60d28k40e61d27k40e61d27k40e61d27k40e61d27k40e61d27k40e61d27k40e61d27k40e60d29k39e60d29k39e60d29k39e";
var G = null;
var VM = 2;
function muda(x, y) {
  if (!(x >= 1e3 && x < 3048 && y >= 0 && y < 2048)) return [x, y];
  if (!G) G = R.replace(/(\d+)(.)/g, (_, n, c) => c.repeat(+n));
  const d = D[G.charCodeAt(Math.floor(y / 16) * 128 + Math.floor((x - 1e3) / 16)) - 97];
  return [Math.round((x + d[0]) * 100) / 100, Math.round((y + d[1]) * 100) / 100];
}
var mudaCasa = (id) => {
  const [a, b] = String(id).split("_").map(Number);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return id;
  const q = muda(a / 10 + 1e3, b / 10);
  return Math.round((q[0] - 1e3) * 10) + "_" + Math.round(q[1] * 10);
};

// ../g16/arbol.js
var NVP = 50;
var puntos = (n) => Math.max(0, n - NVP + 1);
var CUERPO = { f: { n: "Fuerza", m: 40, x: 0.15, d: "de daño en todo lo que haces", i: "furia" }, v: { n: "Vitalidad", m: 40, x: 0.25, d: "de vida máxima", i: "cura" }, m: { n: "Mente", m: 40, x: 0.25, d: "de maná máximo", i: "flujo" }, d: { n: "Temple", m: 30, x: 0.1, d: "menos de daño recibido", i: "pielp" } };
var COSTO = [8, 16, 30];
var FUE = [0, 0.03, 0.06, 0.1];
var MAN = [1, 1, 0.92, 0.92];
var ESP = [1, 1, 1, 0.92];
var RAN = (a, k) => {
  const r = a && a[k];
  return Number.isInteger(r) && r > 0 ? r : 0;
};
var rango = RAN;
var gastados = (a) => {
  let s = 0;
  for (const k in a || {}) {
    const r = RAN(a, k);
    if (CUERPO[k]) s += r;
    else for (let i = 0; i < Math.min(3, r); i++) s += COSTO[i];
  }
  return s;
};
var libres = (a, n) => puntos(n) - gastados(a);
var cuesta = (a, k, n = 1) => {
  const r = RAN(a, k);
  return CUERPO[k] ? r + n <= CUERPO[k].m ? n : 0 : r < 3 ? COSTO[r] : 0;
};
var olvidar = (n) => n * 400;
var limpiaA = (a, ok) => {
  const o = {};
  if (a && typeof a === "object") for (const k in a) {
    const r = RAN(a, k);
    if (!r) continue;
    if (CUERPO[k]) o[k] = Math.min(r, CUERPO[k].m);
    else if (ok(k)) o[k] = Math.min(3, r);
  }
  return o;
};

// ../g16/encanta-datos.js
var NVE = [30, 80, 160];
var OROE = [4e3, 2e4, 8e4];
var DURE = 20 * 3600;
var ENC = {
  vampiro: { n: "Vampirismo", s: "arma", c: "lv", v: [0.8, 1.5, 2.4], d: "robo de vida +% %", m: [["colmilloo", 12], ["venda", 12], ["cuernod", 15]] },
  sed: { n: "Sed de maná", s: "arma", c: "lm", v: [1, 2, 3], d: "robo de maná +% %", m: [["pelot", 12], ["nucleog", 12], ["escamad", 15]] },
  filo: { n: "Filo certero", s: "arma", c: "cr", v: [3, 6, 9], d: "golpe crítico +% %", m: [["colmillo", 20], ["cuerno", 12], ["cuernod", 15]] },
  muralla: { n: "Muralla", s: "escudo", c: "red", v: [1, 2, 3], d: "recibes % % menos daño", m: [["placaN", 8], ["nucleog", 10], ["escamad", 12]] },
  mente: { n: "Mente clara", s: "casco", c: "hm", v: [1, 2, 3], d: "nivel de magia +%", m: [["ascuaV", 12], ["perla", 8], ["nucleog", 18]] },
  brio: { n: "Brío", s: "casco", c: "brio", v: [10, 20, 30], d: "recuperas % % más vida y maná", m: [["seda", 18], ["venda", 10], ["sello", 3]] },
  ignea: { n: "Piel ígnea", s: "torso", c: "fuego", v: [8, 14, 20], d: "protección de fuego +% %", m: [["escamal", 12], ["nucleog", 12], ["escamad", 15]] },
  escarcha: { n: "Piel de escarcha", s: "torso", c: "hielo", v: [8, 14, 20], d: "protección de hielo +% %", m: [["pelot", 12], ["cuerno", 12], ["escamad", 15]] },
  sudario: { n: "Sudario", s: "torso", c: "muerte", v: [8, 14, 20], d: "protección de muerte +% %", m: [["hueso", 35], ["venda", 12], ["cuernod", 12]] },
  viento: { n: "Pies de viento", s: "botas", c: "vel", v: [3, 5, 8], d: "velocidad +% %", m: [["seda", 15], ["aguijon", 10], ["escamad", 12]] }
};

// ../g16/oro-datos.js
var GRAN = 25;
var PASOG = [0.36, 0.3, 0.2, 0.1, 0.04];
var GRAB = {
  filo: { n: "Filo cruel", s: ["arma", "botas"], c: "cr", v: [1, 1.8, 2.6, 3.6, 5], d: "golpe crítico +% %" },
  sed: { n: "Sed de sangre", s: ["arma"], c: "lv", v: [0.3, 0.6, 0.9, 1.4, 2], d: "robo de vida +% %" },
  pozo: { n: "Pozo sin fondo", s: ["arma"], c: "lm", v: [0.3, 0.6, 0.9, 1.3, 1.8], d: "robo de maná +% %" },
  peso: { n: "Peso muerto", s: ["arma", "casco"], c: "dmg", v: [1, 1.5, 2.2, 3, 4], d: "haces % % más daño" },
  terco: { n: "Terquedad", s: ["escudo", "torso", "botas"], c: "red", v: [0.6, 1, 1.5, 2.1, 3], d: "recibes % % menos daño" },
  mano: { n: "Mano firme", s: ["escudo", "casco"], v: [1, 1, 2, 3, 4], c: "hab", d: "+% a tu habilidad principal" },
  brasa: { n: "Contra el fuego", s: ["escudo", "torso"], c: "fuego", v: [3, 5, 7, 10, 14], d: "protección de fuego +% %" },
  nieve: { n: "Contra el hielo", s: ["escudo", "torso"], c: "hielo", v: [3, 5, 7, 10, 14], d: "protección de hielo +% %" },
  tumba: { n: "Contra la muerte", s: ["escudo", "torso"], c: "muerte", v: [3, 5, 7, 10, 14], d: "protección de muerte +% %" },
  latido: { n: "Latido lento", s: ["torso", "casco"], c: "rec", v: [0.08, 0.14, 0.2, 0.28, 0.4], d: "recuperas % % más vida y maná", x: 100 },
  paso: { n: "Paso corto", s: ["botas"], c: "vel", v: [1, 2, 3, 4, 6], d: "velocidad +% %" }
};
var costoG = (n) => Math.max(3e3, Math.round(n * n * 6 / 100) * 100);
var tiraG = (s, r = Math.random) => {
  const L2 = Object.keys(GRAB).filter((k2) => GRAB[k2].s.includes(s)), k = L2[Math.floor(r() * L2.length)];
  let x = r(), q = 0;
  while (q < 4 && (x -= PASOG[q]) > 0) q++;
  return [k, q];
};
var LUJO = {
  t_adin: { n: "Adinerado", t: "Título", p: 4e5 },
  m_azabache: { n: "Corcel azabache", t: "Montura", p: 15e5 },
  a_monedas: { n: "Lluvia de monedas", t: "Aura", p: 4e6 },
  t_magn: { n: "Magnate", t: "Título", p: 6e6 },
  m_nevado: { n: "Oso de los hielos", t: "Montura", p: 12e6 },
  m_rubi: { n: "Dragón carmesí", t: "Montura", p: 35e6 },
  t_rey: { n: "Rey del oro", t: "Título", p: 6e7 },
  t_fund: { n: "Fundador", t: "Título", p: 0 }
};
var TITX = { t_adin: "Adinerado", t_magn: "Magnate", t_rey: "Rey del oro", t_fund: "Fundador" };
var DADO = { ci: [9, 11, 13], n: "Zurdo", nv: 20, min: 100, tope: (n) => Math.round(Math.max(1e3, n * n * 4) / 100) * 100, dia: (n) => Math.round(Math.max(1e4, n * n * 32) / 100) * 100, gana: 44 };
var tiraD = (r = Math.random) => [0, 0, 0, 0].map(() => 1 + Math.floor(r() * 6));
var OBRA = { templo: { n: "Campanas del templo", d: "Todos ganan 10 % más experiencia durante 24 horas", ex: 0.1 }, merc: { n: "Caminos despejados", d: "Los monstruos sueltan 20 % más monedas durante 24 horas", or: 0.2 }, gremio: { n: "Rastreadores del gremio", d: "Las piezas raras salen 20 % más durante 24 horas", ra: 0.2 } };
var OBM = 15e4;
var OBMIN = 1e3;
var FONDO = [15e4, 5e5, 15e5, 4e6, 1e7, 25e6, 6e7];
var gradoC = (f) => {
  let g = 0;
  while (g < FONDO.length && f >= FONDO[g]) g++;
  return g;
};
var SEMV = 7 * 864e5;
var semV = (t) => Math.floor((t - 4 * 864e5) / SEMV);
var ciuV = (s) => [2, 8, 0, 13, 5, 10, 3, 9, 14, 1, 6, 11, 4, 12, 7][(s % 15 + 15) % 15];
var puesto = (s) => {
  let x = s * 2654435761 >>> 0;
  const r = () => {
    x = Math.imul(x ^ x >>> 15, 2246822519) + 2654435769 >>> 0;
    return x / 4294967296;
  }, R2 = [];
  const F3 = FAMI.map((f, j) => j).filter((j) => j > 2);
  for (let v = 0; v < 4; v++) {
    const j = F3[Math.floor(r() * F3.length * (v < 2 ? 0.5 : 1))], q = FAMI[j].q, k = PFAM[Math.floor(r() * PFAM.length)] + "_" + q;
    if (R2.some((z) => z.k === k)) continue;
    R2.push({ k, n: 1, p: Math.round(EQ[k].vende * 7 / 1e3) * 1e3, c: 1 });
  }
  const J = Object.keys(EQ).filter((k) => k[2] === "_" && /^a[mn]_/.test(k) && EQ[k].raro), jk = J[Math.floor(r() * J.length)];
  R2.push({ k: jk, n: 1, p: Math.round(EQ[jk].vende * 5 / 1e3) * 1e3, c: 1 });
  const M2 = ["cuernod", "escamad", "nucleog", "venda", "colmilloo", "aguijon", "perla", "cuerno"];
  for (let v = 0; v < 2; v++) {
    const k = M2.splice(Math.floor(r() * M2.length), 1)[0];
    R2.push({ k, n: 15, p: Math.round(PAGA[k] * 15 * 4 / 100) * 100, c: 6 });
  }
  R2.push({ k: "sello", n: 2, p: 6e3, c: 8 }, { k: "am_alma", n: 1, p: 9e3, c: 6 });
  return R2;
};

// ../g16/monje.js
var TOMO6 = (fis2, mag2, { luz, limpia, busca: busca2, corre, post, avatar, P40, P75 }) => {
  const OR = [1, 0.8, 0.36], JA = [0.35, 0.95, 0.7], NA = [1, 0.52, 0.16], RS = [1, 0.62, 0.74], CI = [0.45, 0.85, 1], PL = [0.86, 0.92, 1], VE3 = [0.45, 1, 0.35];
  return [
    { id: "palma", n: "Palma veloz", mana: 6, niv: 1, cd: 2, alc: 1.5, t: "uno", f: fis2(0.34, 0.66), gol: 1, fx: "mj_puno", ti: OR },
    { id: "respiro", n: "Respiro", mana: 8, niv: 1, cd: 1, t: "cura", f: mag2(2, 12, 3.8, 23), fx: "mj_loto", ti: JA },
    { id: "patada", n: "Patada de media luna", mana: 18, niv: 2, cd: 8, alc: 1.9, ang: 0.95, t: "cono", f: fis2(0.5, 1), fx: "mj_giro", ti: NA },
    { id: "eco1", n: "Eco de la palma", mana: 30, niv: 6, cd: 10, alc: 5.2, t: "uno", f: fis2(0.6, 1.15), fx: "mj_palma", ti: CI },
    { id: "cura", n: "Cerrar heridas", mana: 40, niv: 8, cd: 1, t: "cura", f: mag2(4.6, 42, 8, 78), fx: "mj_loto", ti: JA },
    luz(5),
    limpia(5),
    busca2(5),
    { id: "doblep", n: "Doble palma", mana: 30, niv: 14, cd: 4, alc: 1.5, t: "uno", f: fis2(0.9, 1.7), gol: 2, fx: "mj_puno", ti: OR, gr: 1 },
    corre("grulla", "Paso de grulla", 60, 14, "prisa", P40, "viento", JA),
    { id: "patada2", n: "Patada del alba", mana: 50, niv: 18, cd: 8, alc: 2.1, ang: 1.05, t: "cono", f: fis2(1, 1.9), aturde: 1, fx: "mj_giro", ti: NA, gr: 1 },
    { id: "reparte", n: "Devolver el aliento", mana: 120, niv: 18, cd: 2, t: "cura", amigo: 1, alc: 7, f: mag2(8, 68, 12.6, 118), fx: "mj_loto", ti: OR, gr: 1 },
    { id: "curai", n: "Sanación intensa", mana: 70, niv: 20, cd: 1, t: "cura", f: mag2(6.4, 72, 10.6, 124), fx: "mj_loto", ti: CI, gr: 1 },
    post("p_rio", "Postura del río", 210, 20, "rio", "después de cada remate te queda 1 carga de Ritmo y tus remates pegan 8 % más", "flujo", CI),
    post("p_tigre", "Postura del tigre", 210, 20, "tigre", "todos tus golpes pegan 10 % más", "furia", NA),
    post("p_loto", "Postura del loto", 210, 20, "loto", "tus curas suben 30 %", "corteza", RS),
    { id: "eco2", n: "Eco del templo", mana: 110, niv: 30, cd: 8, alc: 5.6, t: "uno", f: fis2(2.35, 4.1), fx: "mj_palma", ti: CI, frena: 2, gr: 1 },
    { id: "compas", n: "Compás del templo", mana: 120, niv: 32, cd: 45, rad: 9, t: "bufo", b: "muralla", s: 20, gru: 1, x: "tú y tu grupo reciben 20 % menos daño", fx: "corteza", ti: OR, gr: 1 },
    { id: "lluviap", n: "Lluvia de palmas", mana: 110, niv: 35, cd: 4, alc: 2.8, ang: 1.1, t: "cono", f: fis2(1.6, 2.8), fx: "mj_lluvia", ti: OR, gr: 1 },
    { id: "curau", n: "Sanación suprema", mana: 160, niv: 36, cd: 1, t: "cura", f: mag2(12, 148, 19, 248), egida: 0.5, fx: "mj_loto", ti: RS, gr: 2 },
    corre("grulla2", "Vuelo de grulla", 100, 40, "prisag", P75, "viento", OR, 2),
    { id: "barrem", n: "Barrido bajo", mana: 195, niv: 50, cd: 8, rad: 2.7, t: "yo", f: fis2(2.4, 4.2), aturde: 1, fx: "mj_giro", ti: JA, gr: 2 },
    { id: "recupera5", n: "Cuerpo en calma", mana: 75, niv: 55, cd: 60, t: "bufo", b: "sana1", s: 50, x: "recuperas vida cada segundo durante casi un minuto", fx: "flujo", ti: JA, gr: 1 },
    { id: "golpes5", n: "Cadena de golpes", mana: 180, niv: 70, cd: 4, alc: 5.4, t: "cadena", k: 5, f: fis2(2.1, 3.6), fx: "mj_cadena", ti: CI, gr: 2 },
    { id: "triplep", n: "Triple palma", mana: 60, niv: 76, cd: 4, alc: 1.5, t: "uno", f: fis2(3.9, 6.5), gol: 3, fx: "mj_puno", ti: OR, gr: 2 },
    { id: "enterosp", n: "Espíritu entero", mana: 210, niv: 80, cd: 1, t: "cura", f: mag2(20, 390, 30, 620), fx: "mj_loto", ti: OR, gr: 3 },
    { id: "lluviap2", n: "Tormenta de palmas", mana: 300, niv: 90, cd: 8, alc: 3.6, ang: 1.15, t: "cono", f: fis2(3.3, 5.6), fx: "mj_lluvia", ti: NA, gr: 3 },
    { id: "ascenso", n: "Puño ascendente", mana: 325, niv: 110, cd: 30, alc: 1.7, t: "uno", f: fis2(7.4, 11.6), aturde: 1.5, fx: "mj_sube", ti: NA, gr: 3 },
    { id: "milp", n: "Mil puños", mana: 145, niv: 120, cd: 8, alc: 3.4, rad: 2.4, t: "zona", f: fis2(2.9, 4.9), fx: "mj_mil", ti: OR, gr: 3 },
    { id: "talonm", n: "Talón demoledor", mana: 210, niv: 125, cd: 8, alc: 1.8, t: "uno", f: fis2(4.4, 7.2), frena: 3, fx: "mj_talon", ti: [0.8, 0.58, 0.28], gr: 3 },
    { id: "serena", n: "Serenidad", mana: 500, niv: 150, cd: 600, t: "bufo", b: "serena", s: 60, x: "durante un minuto todos tus remates salen como si tuvieras las cinco cargas", fx: "flujo", ti: PL, gr: 3 },
    { id: "lotoab", n: "Loto abierto", mana: 250, niv: 150, cd: 8, t: "cura", rad: 4.4, f: mag2(15, 240, 23, 390), fx: "mj_loto", ti: RS, gr: 3 },
    { id: "aquie", n: "Aquí estoy", mana: 80, niv: 175, cd: 10, rad: 4.5, t: "bufo", b: "reto", s: 8, x: "los enemigos cercanos van contra ti y te hacen 20 % menos daño", fx: "desafio", ti: OR, gr: 1 },
    avatar(5, "Avatar del equilibrio", 2200, "corteza", OR),
    { id: "contenido", n: "Aliento contenido", mana: 500, niv: 275, cd: 120, t: "bufo", b: "llena", s: 1, x: "llenas de golpe las cinco cargas de Ritmo", fx: "furia", ti: CI, gr: 3 },
    { id: "estallem", n: "Estallido del espíritu", mana: 425, niv: 300, cd: 24, alc: 6.4, t: "cadena", k: 8, f: fis2(6.4, 10), fx: "mj_cadena", ti: NA, gr: 4 }
  ];
};
var REM6 = "patada patada2 barrem talonm estallem";

// ../g16/tomo.js
var TOMOS = (fis2, mag2) => {
  const FU = [1, 0.35, 0.06], EN = [0.72, 0.45, 1], MU = [0.78, 0.12, 0.3], HI2 = [0.45, 0.85, 1], TI2 = [0.72, 0.55, 0.25], VE3 = [0.45, 1, 0.35], OR = [1, 0.84, 0.4], RO = [1, 0.14, 0.1], PL = [0.8, 0.88, 1];
  const luz = (n) => ({ id: "luz" + n, n: "Luz", mana: 20, niv: 8, cd: 2, t: "bufo", b: "luz", s: 360, x: "alumbras a tu alrededor", fx: "halcon", ti: OR }), busca2 = (n) => ({ id: "busca" + n, n: "Seguir el rastro", mana: 20, niv: 8, cd: 2, t: "bufo", b: "busca", s: 1, x: "dices un nombre y sabes hacia dónde está ese jugador", fx: "halcon", ti: HI2 }), limpia = (n) => ({ id: "limpia" + n, n: "Antídoto", mana: 30, niv: 10, cd: 6, t: "cura", f: mag2(1, 8, 1.6, 14), limpia: 1, fx: "bosque", rad: 0.1, ti: VE3 }), corre = (id, n, mana, niv, b, x, fx, ti, gr) => ({ id, n, mana, niv, cd: 2, t: "bufo", b, s: 22, x, fx, ti, gr }), P40 = "corres 40 % más rápido", P75 = "corres 75 % más rápido", avatar = (k, n, mana, fx, ti) => ({ id: "avatar" + k, n, mana, niv: 150, cd: 900, t: "bufo", b: "avatar", s: 15, x: "35 % más daño y 60 % menos daño recibido", fx, ti, gr: 3 }), post = (id, n, mana, niv, b, x, fx, ti, o) => ({ id, n, mana, niv, cd: 10, t: "bufo", b, s: 300, x, fx, ti, ...o }), recu = (id, n, mana, niv, b, x, ti, gr) => ({ id, n, mana, niv, cd: 60, t: "bufo", b, s: 50, x, fx: "flujo", ti, gr }), R1 = "recuperas vida cada segundo durante casi un minuto", R2 = "recuperas mucha vida cada segundo durante casi un minuto", gol = (id, n, niv, f, fx, ti, o) => ({ id, n, mana: 20, niv, cd: 2, alc: 5.4, t: "uno", f, fx, ti, ...o });
  return [
    [
      // caballero
      { id: "venda", n: "Vendar rápido", mana: 10, niv: 1, cd: 1, t: "cura", f: mag2(2, 14, 4, 26), fx: "voluntad", ti: VE3 },
      { id: "tajoc", n: "Tajo corto", mana: 6, niv: 1, cd: 4, alc: 1.9, ang: 0.8, t: "cono", f: fis2(0.32, 0.62), fx: "tajo", ti: PL },
      { id: "cura", n: "Cerrar heridas", mana: 40, niv: 8, cd: 1, t: "cura", f: mag2(5, 48, 9, 90) },
      luz(0),
      limpia(0),
      busca2(0),
      { id: "carga", n: "Carga", mana: 60, niv: 14, cd: 2, t: "bufo", b: "prisa", s: 22, x: P40 },
      { id: "golpe", n: "Golpe brutal", mana: 30, niv: 16, cd: 6, alc: 1.45, t: "uno", f: fis2(0.8, 1.6) },
      { id: "embate", n: "Embate de escudo", mana: 30, niv: 18, cd: 6, alc: 1.5, t: "uno", f: fis2(0.55, 1.1), aturde: 2 },
      post("furia", "Furia de sangre", 20, 20, "fuerza", "35 % más daño", void 0, void 0),
      post("guardia", "Guardia", 20, 20, "prot", "recibes 20 % menos daño", "pielp", PL),
      { id: "desafio", n: "Desafío", mana: 40, niv: 20, cd: 2, rad: 5.5, t: "bufo", b: "reto", s: 8, x: "los enemigos cercanos van contra ti y te hacen 20 % menos daño" },
      corre("carga2", "Estampida", 100, 25, "prisag", P75, "carga", [1, 0.45, 0.2], 2),
      { id: "espadav", n: "Espada voladora", mana: 40, niv: 28, cd: 6, alc: 5, t: "uno", f: fis2(1, 1.9), dot: [5, 0.13, "sangra"] },
      { id: "sismico", n: "Escudo sísmico", mana: 110, niv: 30, cd: 8, alc: 1.6, t: "uno", f: fis2(1.7, 3), aturde: 1.2, fx: "embate", ti: OR, gr: 2 },
      { id: "muralla", n: "Arenga de guerra", mana: 120, niv: 32, cd: 45, rad: 9, t: "bufo", b: "filo", s: 20, gru: 1, x: "tú y tu grupo pegan 15 % más", fx: "furia", ti: OR, gr: 1 },
      { id: "rompe", n: "Rompesuelos", mana: 200, niv: 33, cd: 8, rad: 3.6, t: "yo", f: fis2(1.4, 2.5), aturde: 1.2 },
      { id: "frenesi", n: "Frenesí", mana: 125, niv: 35, cd: 4, rad: 2.5, t: "yo", f: fis2(2.3, 4.1), fx: "giro", ti: RO, gr: 2 },
      { id: "herida", n: "Herida abierta", mana: 30, niv: 40, cd: 30, alc: 1.5, t: "uno", f: fis2(0.85, 1.5), dot: [10, 0.42, "sangra"], fx: "embate", ti: RO, gr: 1 },
      recu("recupera", "Recuperación", 75, 50, "sana1", R1, VE3, 1),
      { id: "barrido", n: "Barrido frontal", mana: 200, niv: 70, cd: 6, alc: 2.8, ang: 1.2, t: "cono", f: fis2(2.1, 3.6), fx: "tajo", ti: PL, gr: 2 },
      { id: "heridasg", n: "Vendaje de campaña", mana: 300, niv: 80, cd: 30, t: "cura", f: mag2(24, 480, 36, 760), fx: "voluntad", ti: OR, gr: 2 },
      { id: "furor", n: "Furia salvaje", mana: 360, niv: 90, cd: 6, rad: 2.9, t: "yo", f: fis2(3.2, 5.4), fx: "torbellino", ti: RO, gr: 3 },
      recu("recuperag", "Gran recuperación", 165, 100, "sana2", R2, HI2, 3),
      { id: "aniquila", n: "Aniquilación", mana: 300, niv: 110, cd: 30, alc: 1.7, t: "uno", f: fis2(7.6, 12) },
      { id: "grito", n: "Grito de guerra", mana: 80, niv: 150, cd: 2, rad: 8, t: "bufo", b: "reto", s: 12, x: "todos los enemigos a la vista van contra ti y te hacen 20 % menos daño", fx: "desafio", ti: OR, gr: 2 },
      { id: "verdugo", n: "Lanzamiento del verdugo", mana: 225, niv: 150, cd: 18, alc: 6, t: "cadena", k: 5, f: fis2(5.4, 8.6), fx: "verdugo", ti: PL, gr: 3 },
      avatar(0, "Avatar de acero", 800, "pielp", PL),
      { id: "sangrar", n: "Corazón de hierro", mana: 135, niv: 300, cd: 20, t: "cura", f: mag2(24, 900, 36, 1400), fx: "voluntad", ti: RO, gr: 3, epi: "luz" }
    ],
    [
      // paladin
      { id: "vendal", n: "Venda de luz", mana: 6, niv: 1, cd: 1, t: "cura", f: mag2(2, 11, 3.4, 21), fx: "gracia", ti: PL },
      { id: "dardol", n: "Dardo de luz", mana: 6, niv: 1, cd: 4, alc: 5.8, t: "uno", f: fis2(0.34, 0.66), fx: "etereo", ti: OR },
      { id: "cura", n: "Luz sanadora", mana: 20, niv: 8, cd: 1, t: "cura", f: mag2(4, 34, 7, 62) },
      luz(1),
      limpia(1),
      busca2(1),
      { id: "paso", n: "Paso ligero", mana: 60, niv: 14, cd: 2, t: "bufo", b: "prisa", s: 22, x: P40 },
      { id: "curai", n: "Sanación intensa", mana: 70, niv: 20, cd: 1, t: "cura", f: mag2(7, 78, 11.5, 134), fx: "gracia", ti: VE3, gr: 1 },
      post("halcon", "Ojo de halcón", 250, 20, "ojo", "35 % más daño y nunca fallas", void 0, void 0),
      post("fe", "Fe inquebrantable", 250, 20, "fe", "esquivas 12 % de lo que te lanzan de lejos y tus curas suben 15 %", "halcon", PL, { gr: 2 }),
      { id: "etereo", n: "Lanza etérea", mana: 25, niv: 23, cd: 2, alc: 6, t: "uno", f: fis2(1, 1.9), marca: 4 },
      { id: "marcha", n: "Manto del grupo", mana: 110, niv: 32, cd: 45, rad: 9, t: "bufo", b: "muralla", s: 20, gru: 1, x: "tú y tu grupo reciben 20 % menos daño", fx: "pielp", ti: OR, gr: 1 },
      { id: "curad", n: "Sanación divina", mana: 160, niv: 35, cd: 1, t: "cura", f: mag2(12, 140, 19, 240), fx: "gracia", ti: OR, gr: 2 },
      { id: "santo", n: "Virote sagrado", mana: 20, niv: 40, cd: 2, alc: 5.8, t: "uno", f: mag2(3.6, 34, 5.8, 62) },
      { id: "calderam", n: "Gran círculo sagrado", mana: 160, niv: 50, cd: 4, rad: 3.7, t: "yo", f: mag2(6, 52, 9.6, 92), fx: "caldera", ti: PL, gr: 2 },
      recu("recuperap", "Recuperación", 75, 50, "sana1", R1, HI2, 1),
      corre("paso2", "Paso del halcón", 400, 55, "prisag", P75, "paso", OR, 2),
      { id: "rafaga", n: "Ráfaga de estrellas", mana: 135, niv: 60, cd: 6, alc: 6, t: "varios", k: 5, f: fis2(0.5, 0.9), marca: 4, fx: "triple", ti: HI2, gr: 2 },
      { id: "salva", n: "Salvación", mana: 210, niv: 60, cd: 1, t: "cura", f: mag2(16, 220, 25, 370), fx: "alba", rad: 0.1, ti: PL, gr: 3 },
      { id: "atraviesa", n: "Saeta del alba", mana: 175, niv: 70, cd: 8, alc: 6.4, t: "varios", k: 5, f: mag2(3.4, 32, 5.4, 58), fx: "triple", ti: OR, gr: 3 },
      { id: "fulgor", n: "Destello sagrado", mana: 30, niv: 70, cd: 40, alc: 5.6, t: "uno", f: mag2(3.2, 28, 5, 50), dot: [10, 0.4, "quema"], fx: "santo", ti: PL, gr: 2 },
      { id: "lanzaf", n: "Gran lanza etérea", mana: 55, niv: 90, cd: 8, alc: 6.4, t: "uno", f: fis2(2.6, 4.3), marca: 4, fx: "etereo", ti: OR, gr: 2 },
      recu("recupergp", "Gran recuperación", 165, 100, "sana2", R2, HI2, 3),
      { id: "granadad", n: "Granada divina", mana: 160, niv: 130, cd: 26, alc: 6, rad: 3.4, t: "zona", f: mag2(15, 130, 24, 230), fx: "granada", ti: OR, gr: 3 },
      avatar(1, "Avatar de luz", 1500, "halcon", PL),
      { id: "bendito", n: "Suelo bendito", mana: 500, niv: 160, cd: 32, t: "bufo", b: "bendito", s: 10, x: "pegas 12 % más", fx: "flujo", ti: OR, gr: 2 },
      { id: "deslumbra", n: "Deslumbrar", mana: 80, niv: 250, cd: 16, rad: 9, t: "bufo", b: "reto", s: 8, x: "los enemigos lejanos dejan de disparar a tu grupo, vienen contra ti y te hacen 20 % menos daño", fx: "desafio", ti: OR, gr: 2 }
    ],
    [
      // mago
      { id: "alivio", n: "Alivio", mana: 6, niv: 1, cd: 1, t: "cura", f: mag2(1.4, 11, 2.4, 19), fx: "gracia", ti: FU },
      gol("chispa", "Chispa", 1, mag2(1.2, 12, 1.9, 21), "saeta", EN, { mana: 6 }),
      { id: "soploa", n: "Soplo ardiente", mana: 8, niv: 1, cd: 4, alc: 3.2, ang: 0.62, t: "cono", f: mag2(1.2, 9, 2, 17), fx: "ola", ti: FU },
      gol("brasa", "Brasa", 6, mag2(1.4, 16, 2.2, 27), "llama", [1, 0.6, 0.1], { mana: 6 }),
      { id: "cura", n: "Aliento cálido", mana: 20, niv: 8, cd: 1, t: "cura", f: mag2(2.6, 24, 4.6, 42) },
      gol("llama", "Llamarada", 8, mag2(2, 20, 3.2, 35), void 0, void 0, { dot: [3, 0.1, "quema"] }),
      gol("esquirla", "Esquirla", 8, mag2(2, 20, 3.2, 35), "hielo", PL, { frena: 2 }),
      luz(2),
      limpia(2),
      busca2(2),
      gol("saeta", "Saeta de energía", 12, mag2(2.1, 21, 3.4, 37)),
      gol("pedrada", "Pedrada", 13, mag2(2.1, 21, 3.4, 37), "roca", TI2),
      { id: "manto", n: "Escudo de maná", mana: 50, niv: 14, cd: 14, t: "bufo", b: "manto", s: 180, x: "el daño gasta tu maná en vez de tu vida" },
      corre("viento", "Viento arcano", 60, 14, "prisa", P40),
      gol("sombra", "Toque de sombra", 16, mag2(2.3, 23, 3.7, 40)),
      { id: "ola", n: "Ola de fuego", mana: 25, niv: 18, cd: 4, alc: 4.6, ang: 0.62, t: "cono", f: mag2(2, 18, 3.3, 33), dot: [4, 0.12, "quema"] },
      { id: "curai", n: "Sanación intensa", mana: 70, niv: 20, cd: 1, t: "cura", f: mag2(4, 46, 7, 82), fx: "gracia", ti: FU, gr: 1 },
      corre("viento2", "Vendaval arcano", 100, 20, "prisag", P75, "viento", EN, 2),
      post("mfuego", "Señor de las llamas", 400, 20, "mfuego", "tu fuego pega 12 % más", "flujo", FU, { gr: 1 }),
      post("mrayo", "Señor del trueno", 400, 20, "mrayo", "tus rayos pegan 12 % más", "flujo", EN, { gr: 1 }),
      post("mmuerte", "Señor de la sombra", 400, 20, "mmuerte", "tus hechizos de muerte pegan 12 % más", "flujo", MU, { gr: 1 }),
      { id: "haz1", n: "Haz de energía", mana: 40, niv: 23, cd: 4, alc: 5.6, anc: 0.7, t: "linea", f: mag2(2.8, 26, 4.5, 47), fx: "haz", ti: EN, gr: 1 },
      { id: "inflama", n: "Inflamar", mana: 30, niv: 26, cd: 30, alc: 5.6, t: "uno", f: mag2(1.8, 14, 2.8, 26), dot: [10, 0.42, "quema"], fx: "llama", ti: [1, 0.6, 0.1], gr: 1 },
      { id: "haz", n: "Gran haz de energía", mana: 110, niv: 29, cd: 6, alc: 7.2, anc: 0.85, t: "linea", f: mag2(3.9, 37, 6.3, 68) },
      { id: "curau", n: "Sanación suprema", mana: 160, niv: 30, cd: 1, t: "cura", f: mag2(9, 120, 15, 210), egida: 0.5, fx: "gracia", ti: HI2, gr: 2 },
      { id: "filo", n: "Filo arcano", mana: 160, niv: 32, cd: 45, rad: 9, t: "bufo", b: "filo", s: 20, gru: 1, x: "tú y tu grupo pegan 15 % más", fx: "furia", ti: EN, gr: 1 },
      { id: "electriza", n: "Electrizar", mana: 30, niv: 34, cd: 30, alc: 5.6, t: "uno", f: mag2(2, 16, 3.2, 30), dot: [10, 0.42, "quema"], fx: "saeta", ti: HI2, gr: 1 },
      { id: "sombra0", n: "Invisibilidad", mana: 440, niv: 35, cd: 2, t: "bufo", b: "oculto", s: 60, x: "los monstruos no te ven hasta que ataques", fx: "manto", ti: PL, gr: 1 },
      { id: "olae", n: "Ola de energía", mana: 170, niv: 38, cd: 8, alc: 5.2, ang: 0.62, t: "cono", f: mag2(4.6, 44, 7.4, 80), fx: "ola", ti: EN, gr: 2 },
      { id: "olaf", n: "Gran ola de fuego", mana: 120, niv: 38, cd: 4, alc: 5.4, ang: 0.7, t: "cono", f: mag2(3.6, 34, 5.8, 62), dot: [4, 0.12, "quema"], fx: "ola", ti: FU, gr: 3 },
      { id: "relampago", n: "Relámpago", mana: 60, niv: 55, cd: 8, alc: 6, t: "cadena", k: 3, f: mag2(5.8, 56, 9.2, 100), fx: "cadena", ti: PL, gr: 3 },
      { id: "furiac", n: "Furia del cielo", mana: 600, niv: 55, cd: 40, g: 4, rad: 5, t: "yo", f: mag2(9.5, 108, 14.4, 184), fx: "cielo", ti: EN, gr: 3 },
      { id: "nucleo", n: "Núcleo infernal", mana: 1100, niv: 60, cd: 40, g: 4, rad: 5, t: "yo", f: mag2(12, 140, 18, 240), fx: "anillof", ti: FU, gr: 3 },
      { id: "hazm", n: "Gran haz de muerte", mana: 140, niv: 66, cd: 10, alc: 8, anc: 1.1, t: "linea", f: mag2(7.8, 82, 12.2, 148), fx: "haz", ti: MU, gr: 3 },
      { id: "llamaf", n: "Llamarada mayor", mana: 60, niv: 70, cd: 8, alc: 5.6, t: "uno", f: mag2(7.2, 72, 11.2, 128), fx: "llama", ti: FU, gr: 3 },
      { id: "maldice", n: "Maldición", mana: 30, niv: 75, cd: 40, alc: 5.6, t: "uno", f: mag2(4.4, 46, 7, 82), dot: [12, 0.44, "quema"], fx: "sombra", ti: VE3, gr: 2 },
      { id: "saetam", n: "Saeta mayor", mana: 60, niv: 80, cd: 8, alc: 5.8, t: "uno", f: mag2(7.4, 74, 11.6, 132), fx: "saeta", ti: EN, gr: 3 },
      { id: "llamau", n: "Llamarada suprema", mana: 100, niv: 90, cd: 30, alc: 5.8, t: "uno", f: mag2(14, 150, 22, 270), fx: "llama", ti: [1, 0.75, 0.25], gr: 4 },
      { id: "saetau", n: "Saeta suprema", mana: 100, niv: 100, cd: 30, alc: 6, t: "uno", f: mag2(15, 160, 23.5, 290), fx: "saeta", ti: EN, gr: 4 },
      { id: "eco", n: "Eco de sombra", mana: 150, niv: 120, cd: 8, alc: 6, rad: 2.8, t: "zona", f: mag2(7, 70, 11, 126), fx: "solneg", ti: MU, gr: 3 },
      avatar(2, "Avatar de la tormenta", 2200, "flujo", EN),
      post("quiebraa", "Aura de quiebre", 1500, 175, "quiebre", "los enemigos reciben de ti 8 % más daño", "furia", EN, { gr: 2 }),
      post("flaqueza", "Aura de flaqueza", 1500, 175, "flaqueza", "los enemigos te hacen 10 % menos daño", "furia", MU, { gr: 2 }),
      { id: "restaura2", n: "Restauración", mana: 260, niv: 300, cd: 6, t: "cura", f: mag2(18, 320, 28, 520), sigue: 12, fx: "gracia", ti: EN, gr: 3 }
    ],
    [
      // druida
      { id: "hoja", n: "Hoja curativa", mana: 6, niv: 1, cd: 1, t: "cura", f: mag2(1.6, 12, 2.8, 21), fx: "bosque", rad: 0.1, ti: VE3 },
      gol("barro", "Bola de barro", 1, mag2(1.2, 12, 1.9, 21), "roca", TI2, { mana: 6 }),
      { id: "soploh", n: "Soplo helado", mana: 8, niv: 1, cd: 4, alc: 3.2, ang: 0.62, t: "cono", f: mag2(1.2, 9, 2, 17), frena: 2, fx: "escarcha", ti: HI2 },
      gol("brasad", "Brasa", 6, mag2(1.4, 16, 2.2, 27), "llama", [1, 0.6, 0.1], { mana: 6 }),
      { id: "cura", n: "Savia de la tierra", mana: 20, niv: 8, cd: 1, t: "cura", rad: 3.2, f: mag2(3.2, 28, 5.6, 48) },
      gol("hielo", "Lanza de hielo", 8, mag2(2, 20, 3.2, 35), void 0, void 0, { frena: 2.5 }),
      gol("fuegos", "Fuego silvestre", 8, mag2(2, 20, 3.2, 35), "llama", FU, { dot: [3, 0.1, "quema"] }),
      luz(3),
      limpia(3),
      busca2(3),
      gol("rayot", "Rayo de tormenta", 12, mag2(2.1, 21, 3.4, 37), "saeta", HI2),
      gol("roca", "Puño de tierra", 13, mag2(2.2, 22, 3.5, 39)),
      { id: "manto", n: "Escudo de maná", mana: 50, niv: 14, cd: 14, t: "bufo", b: "manto", s: 180, x: "el daño gasta tu maná en vez de tu vida" },
      corre("ciervo", "Espíritu del ciervo", 60, 14, "prisa", P40),
      gol("oso", "Embestida del oso", 16, mag2(2.3, 23, 3.7, 40), "oso", TI2),
      { id: "escarcha", n: "Ola de escarcha", mana: 25, niv: 18, cd: 4, alc: 4.6, ang: 0.62, t: "cono", f: mag2(2, 18, 3.3, 33), frena: 4 },
      { id: "sio", n: "Savia compartida", mana: 120, niv: 18, cd: 1, t: "cura", amigo: 1, alc: 7, f: mag2(9, 76, 14, 130), fx: "bosque", ti: OR, gr: 1 },
      { id: "curai", n: "Sanación intensa", mana: 70, niv: 20, cd: 1, t: "cura", f: mag2(6, 70, 10, 120), limpia: 1, fx: "bosque", rad: 0.1, ti: HI2, gr: 1 },
      corre("ciervo2", "Carrera salvaje", 100, 20, "prisag", P75, "ciervo", VE3, 2),
      post("sint", "Unión de elementos", 400, 20, "sint", "tu hielo y tu tierra pegan 10 % más", "corteza", HI2, { gr: 1 }),
      post("comun", "Raíz común", 400, 20, "comun", "tus curas suben 15 %", "corteza", VE3, { gr: 1 }),
      { id: "curau", n: "Sanación suprema", mana: 160, niv: 30, cd: 1, t: "cura", f: mag2(12, 150, 19, 250), egida: 0.5, fx: "bosque", rad: 0.1, ti: OR, gr: 2 },
      { id: "brotes", n: "Brotes de vida", mana: 120, niv: 32, cd: 22, rad: 4.4, t: "bufo", b: "brota", s: 10, x: "tú y tus aliados cercanos recuperan vida cada segundo" },
      { id: "sombra1", n: "Invisibilidad", mana: 440, niv: 35, cd: 2, t: "bufo", b: "oculto", s: 60, x: "los monstruos no te ven hasta que ataques", fx: "corteza", ti: PL, gr: 1 },
      { id: "bosque", n: "Abrazo del bosque", mana: 150, niv: 36, cd: 2, t: "cura", rad: 4.4, f: mag2(9, 98, 15, 166) },
      { id: "olat", n: "Ola de tierra", mana: 170, niv: 38, cd: 4, alc: 5.2, ang: 0.66, t: "cono", f: mag2(3.8, 34, 6, 62), dot: [4, 0.12, "envenena"], fx: "espinas", ti: TI2, gr: 2 },
      { id: "olah", n: "Gran ola de escarcha", mana: 170, niv: 40, cd: 8, alc: 5.4, ang: 0.7, t: "cono", f: mag2(4.6, 42, 7.2, 76), frena: 4, fx: "escarcha", ti: PL, gr: 3 },
      { id: "ponzona", n: "Ponzoña", mana: 30, niv: 50, cd: 40, alc: 5.6, t: "uno", f: mag2(3, 28, 4.8, 52), dot: [12, 0.46, "envenena"], fx: "zarza", ti: [0.7, 1, 0.15], gr: 2 },
      { id: "ira", n: "Ira de la naturaleza", mana: 700, niv: 55, cd: 40, g: 4, rad: 4.8, t: "yo", f: mag2(10, 114, 15, 192), raiz: 2 },
      { id: "eterno", n: "Era de hielo", mana: 1050, niv: 60, cd: 40, g: 4, rad: 5.2, t: "yo", f: mag2(11.5, 134, 17.2, 232), frena: 5, fx: "invierno", ti: PL, gr: 3 },
      { id: "rocaf", n: "Puño de montaña", mana: 60, niv: 70, cd: 8, alc: 5.6, t: "uno", f: mag2(7.2, 72, 11.2, 128), aturde: 0.7, fx: "roca", ti: OR, gr: 3 },
      { id: "hielof", n: "Lanza glacial", mana: 60, niv: 80, cd: 8, alc: 5.8, t: "uno", f: mag2(7.4, 74, 11.6, 132), frena: 3, fx: "hielo", ti: HI2, gr: 3 },
      { id: "zarzas", n: "Zarzas saltarinas", mana: 180, niv: 80, cd: 8, alc: 6, t: "cadena", k: 6, f: mag2(5.6, 54, 9, 98), fx: "saltat", ti: VE3, gr: 2 },
      { id: "carambano", n: "Carámbanos saltarines", mana: 180, niv: 90, cd: 8, alc: 6, t: "cadena", k: 7, f: mag2(5.6, 54, 9, 98), frena: 3, fx: "saltah", ti: HI2, gr: 2 },
      { id: "rocau", n: "Puño supremo", mana: 100, niv: 90, cd: 30, alc: 5.8, t: "uno", f: mag2(13.5, 144, 21, 260), aturde: 1, fx: "roca", ti: VE3, gr: 4 },
      { id: "hielou", n: "Lanza suprema", mana: 100, niv: 100, cd: 30, alc: 6, t: "uno", f: mag2(14.5, 154, 22.5, 280), frena: 4, fx: "hielo", ti: EN, gr: 4 },
      { id: "estallah", n: "Estallido glacial", mana: 230, niv: 130, cd: 24, rad: 4, t: "yo", f: mag2(13, 120, 20, 215), frena: 4, fx: "ventisca", ti: HI2, gr: 3 },
      { id: "estallar", n: "Estallido de raíces", mana: 230, niv: 130, cd: 24, rad: 4, t: "yo", f: mag2(13, 120, 20, 215), raiz: 1.2, fx: "ira", ti: TI2, gr: 3 },
      avatar(3, "Avatar de la naturaleza", 2200, "corteza", VE3),
      { id: "siog", n: "Abrazo de la naturaleza", mana: 400, niv: 275, cd: 60, t: "cura", amigo: 1, alc: 8, f: mag2(30, 560, 46, 900), fx: "renacer", ti: HI2, gr: 2 },
      { id: "restaura3", n: "Restauración", mana: 260, niv: 300, cd: 6, t: "cura", f: mag2(18, 320, 28, 520), sigue: 12, fx: "bosque", rad: 0.1, ti: EN, gr: 3 }
    ],
    TOMO6(fis2, mag2, { luz, limpia, busca: busca2, corre, post, avatar, P40, P75 })
  ];
};

// ../g16/con7.js
var CON7 = true;

// ../g16/mago-datos.js
var MAG2 = [
  ["hielosm", "Fragmentos de hielo", 12, 60, 5, "cono", { alc: 5.8, ang: 0.42 }, 2.5, "hielo", "Cinco astillas que enfrían. Al que ya está frío le entran más hondo."],
  ["arcoe", "Arco eléctrico", 24, 110, 5, "uno", { alc: 5.8 }, 2.25, "rayo", "Un arco que salta entre cinco enemigos y vuelve a empezar si se le acaban."],
  ["rayoar", "Rayo ardiente", 36, 170, 6, "linea", { alc: 6.2, anc: 1.1 }, 0.4, "fuego", "Un chorro de fuego que sigue al enemigo. Cuanto más tiempo lo toca, más le quema."],
  ["parpam", "Parpadeo", 21, 90, 7, "zona", { alc: 5.6, rad: 1.9, huye: 1 }, 1.15, "rayo", "Desapareces y apareces en otro sitio. Donde estabas queda una chispa que revienta."],
  ["escudol", "Escudo de llamas", 34, 170, 14, "yo", { rad: 2.6, libre: 1 }, 0.36, "fuego", "Dos segundos sin que nada te toque, mientras quemas a los que tengas pegados."],
  ["anilloh", "Anillo helado", 48, 240, 10, "yo", { rad: 3.6 }, 1.1, "hielo", "El hielo sale de tus pies y les clava los suyos al suelo."],
  ["murof", "Muro de fuego", 32, 170, 13, "zona", { alc: 6, rad: 2.7 }, 0.62, "fuego", "Una pared de llamas que corta el paso. Todo el que la cruce sale ardiendo."],
  ["relojr", "Reloj roto", 62, 320, 16, "zona", { alc: 5.4, rad: 3.6 }, 0.9, "rayo", "Ahí dentro todos van lentísimos, y hasta sus disparos. Si tú también estás dentro, tus esperas corren al doble."],
  ["hidram", "Hidra", 52, 300, 20, "zona", { alc: 6, rad: 1.6 }, 0.42, "fuego", "Tres cabezas de fuego brotan donde las pongas y disparan solas durante ocho segundos."],
  ["orbeh", "Orbe helado", 90, 420, 18, "linea", { alc: 8.4, anc: 2.8 }, 0.45, "hielo", "Una esfera que avanza despacio soltando astillas a todos lados y al final revienta."],
  ["ventiscae", "Ventisca eterna", 70, 520, 60, "yo", { rad: 5, libre: 1 }, 0.29, "hielo", "Una tormenta enorme que camina contigo y termina congelándolo todo."],
  ["mentea", "Mente abierta", 100, 600, 70, "yo", { rad: 4, libre: 1 }, 1, "rayo", "Ocho segundos en los que cada habilidad tuya, del 1 al 4, sale dos veces."],
  ["serpl", "Serpiente de lava", 130, 740, 60, "zona", { alc: 6.4, rad: 4.8 }, 0.3, "fuego", "Una serpiente nada bajo el suelo, los encierra en su anillo, lo aprieta y muerde."]
];

// ../g16/cab-datos.js
var CAB2 = [
  ["cruzt", "Tajo en cruz", 12, 30, 4, "cono", { alc: 2.6, ang: 0.85 }, 0.54, "acero", "Dos cortes seguidos. Al que le den los dos, el segundo le pega el doble."],
  ["estocat", "Estocada", 24, 45, 4.5, "linea", { alc: 4.6, anc: 1.1 }, 1.28, "acero", "Te lanzas con la espada por delante y atraviesas la fila. Si el enemigo está solo, le entra más hondo."],
  ["golpese", "Golpe de escudo", 36, 60, 5, "cono", { alc: 2.3, ang: 0.8 }, 1.15, "acero", "Un escudazo que aturde un instante y te deja cubierto: recibes la mitad del daño por casi dos segundos."],
  ["cargac", "Carga cubierta", 21, 40, 7, "linea", { alc: 6.4, anc: 1.9 }, 1.1, "acero", "Avanzas detrás del escudo empujando a los que estén delante. Lo que venga de frente se estrella contra él."],
  ["ascendt", "Tajo ascendente", 34, 55, 6, "linea", { alc: 3.8, anc: 1.7 }, 1.3, "acero", "Saltas hacia adelante y los subes contigo de un tajo. En el aire les duele más."],
  ["rugidoc", "Rugido", 48, 70, 9, "yo", { rad: 4.2 }, 1.1, "fuego", "Un grito que avienta a todos los de alrededor y los deja lentos del susto."],
  ["cadenasg", "Cadenas de guerra", 32, 70, 13, "zona", { alc: 6, rad: 3.4 }, 0.42, "acero", "Atas a tres entre sí. El que quiera alejarse jala a los otros y todos chocan."],
  ["murose", "Muro de escudos", 62, 120, 14, "zona", { alc: 5.6, rad: 2.7 }, 0.55, "acero", "Una fila de escudos que ningún enemigo puede cruzar durante seis segundos. Al final salen disparados."],
  ["golpecg", "Golpe cargado", 52, 130, 14, "cono", { alc: 3.6, ang: 0.85, carga: 1 }, 3, "acero", "Deja apretado el botón y suéltalo: mientras más aguantes, más duele y más lejos llega."],
  ["tormesp", "Tormenta de espadas", 90, 200, 18, "linea", { alc: 8, anc: 3 }, 0.42, "acero", "Avanzas rodeado de espadas y cortas todo lo que se te cruce por el camino."],
  ["avatarh", "Avatar de hierro", 70, 240, 60, "yo", { rad: 4, libre: 1 }, 1.75, "acero", "Creces durante ocho segundos: aguantas más y cada golpe básico rompe el suelo a su alrededor."],
  ["bastionu", "Último bastión", 100, 300, 70, "yo", { rad: 5.2, libre: 1 }, 4.2, "santo", "Durante cinco segundos no puedes morir. Al terminar devuelves en una explosión lo que te pegaron."],
  ["duelohn", "Duelo de honor", 130, 350, 55, "uno", { alc: 6 }, 0.86, "fuego", "Encierras a un enemigo contigo en un círculo de fuego. Nadie más entra, le pegas más fuerte y si lo vences ahí dentro recuperas vida."]
];

// ../g16/pal-datos.js
var PAL2 = [
  ["clavadaf", "Flecha clavada", 12, 40, 4, "uno", { alc: 6.2 }, 1, "santo", "Se queda clavada en el enemigo. A la tercera, las tres revientan juntas."],
  ["tirov", "Tiro al vuelo", 24, 60, 5, "uno", { alc: 6 }, 0.6, "acero", "Cuatro flechas sin dejar de correr. Mientras disparas caminas más rápido."],
  ["perforaf", "Flecha perforante", 36, 80, 5, "linea", { alc: 8, anc: 1 }, 1.3, "acero", "Atraviesa a toda la fila, y a cada uno le pega más que al anterior."],
  ["volteref", "Voltereta", 21, 50, 6, "zona", { alc: 3.8, rad: 1.2, huye: 1 }, 0.6, "acero", "Ruedas hacia donde quieras sin que te toquen y sales disparando tres flechas."],
  ["cuerdaf", "Flecha de cuerda", 34, 65, 8, "linea", { alc: 7.5, anc: 1.2 }, 1.2, "acero", "Clavas una flecha con cuerda y te jala hasta ella. Llegas con una patada."],
  ["destellol", "Destello", 48, 80, 11, "yo", { rad: 4.2 }, 0.9, "santo", "Una luz que los ciega tres segundos: casi todos sus golpes fallan."],
  ["cazadorm", "Marca del cazador", 32, 80, 12, "uno", { alc: 6.6 }, 1.34, "santo", "El marcado recibe más daño tuyo. Si cae, la marca salta al más cercano."],
  ["redsag", "Red sagrada", 62, 140, 13, "zona", { alc: 6, rad: 2.9 }, 0.5, "santo", "Una red de luz cae y los deja pegados al suelo mientras los quema."],
  ["halconf", "Tiro del halcón", 52, 150, 16, "uno", { alc: 9 }, 4, "acero", "Apuntas un segundo entero y sale un disparo enorme para un solo enemigo."],
  ["circulos", "Círculo santo", 90, 220, 18, "zona", { alc: 5, rad: 3.1 }, 0.4, "santo", "Seis segundos de suelo bendito: quema a los enemigos y cura a los tuyos."],
  ["milflech", "Mil flechas", 70, 260, 60, "yo", { rad: 7, libre: 1 }, 0.3, "santo", "Seis segundos disparando un abanico sin parar hacia donde mires, y puedes caminar."],
  ["arqluz", "Arquero de luz", 100, 320, 60, "yo", { rad: 7, libre: 1 }, 0.72, "santo", "Una copia tuya hecha de luz pelea a tu lado durante diez segundos."],
  ["juicioh", "Juicio", 130, 380, 65, "yo", { rad: 8, libre: 1 }, 4.08, "santo", "Una lanza de luz cae sobre cada enemigo que tengas a la vista, todas a la vez."]
];

// ../g16/dru-datos.js
var DRU2 = [
  ["garrao", "Garra de oso", 12, 45, 4, "cono", { alc: 2.5, ang: 0.95 }, 1.3, "tierra", "Dos zarpazos de cerca. Te curas un poco por cada enemigo que alcances."],
  ["enjamb", "Enjambre", 24, 90, 6, "uno", { alc: 6 }, 0.4, "tierra", "Insectos que lo pican sin parar. Si cae, se van con el siguiente."],
  ["lanzap", "Lanza de piedra", 36, 140, 5.5, "uno", { alc: 6.6 }, 1.9, "tierra", "Una lanza de roca sale del suelo bajo sus pies y lo manda al aire."],
  ["saltol", "Salto de lobo", 21, 70, 7, "zona", { alc: 7, rad: 1.9 }, 1.2, "tierra", "Saltas como un lobo encima de donde señales y desgarras a los de alrededor."],
  ["espinad", "Espinas", 34, 120, 14, "yo", { rad: 3, libre: 1 }, 0.55, "tierra", "Cinco segundos cubierto de espinas: quien te pegue se lastima."],
  ["hongos", "Hongo saltarín", 48, 150, 11, "zona", { alc: 5, rad: 1.7 }, 0.75, "tierra", "Un hongo elástico. Todo el que lo pise sale rebotando; si lo pisas tú, saltas hacia adelante."],
  ["pantanod", "Pantano", 32, 140, 13, "zona", { alc: 6, rad: 3.3 }, 0.28, "tierra", "El suelo se vuelve lodo: los hunde, los frena y los ahoga poco a poco."],
  ["enredad", "Enredadera", 62, 220, 13, "zona", { alc: 6, rad: 3.2 }, 0.972, "tierra", "Ata a dos enemigos entre sí. Lo que le hagas a uno le duele también al otro."],
  ["rocar", "Roca rodante", 52, 260, 17, "linea", { alc: 9, anc: 2.4 }, 1.1, "tierra", "Una bola de piedra enorme que aplasta todo y rebota en las paredes."],
  ["cuervos", "Cuervos", 90, 380, 18, "zona", { alc: 7, rad: 3 }, 0.3, "muerte", "Una bandada baja del cielo y picotea lo que haya donde señales."],
  ["formaoso", "Forma de oso", 70, 420, 65, "yo", { rad: 3.6, libre: 1 }, 1.6, "tierra", "Diez segundos convertido en oso: aguantas mucho más y cada golpe básico es un zarpazo que alcanza a todos."],
  ["ojohur", "Ojo del huracán", 100, 520, 65, "yo", { rad: 5, libre: 1 }, 0.5, "tierra", "La tormenta gira a tu alrededor siete segundos. Adentro, en la calma, tu grupo se cura."],
  ["manadad", "Manada", 130, 640, 60, "yo", { rad: 8, libre: 1 }, 0.8, "tierra", "Cinco lobos espirituales cazan contigo durante ocho segundos."]
];

// ../g16/inv-datos.js
var INV2 = [
  ["ordenc", "Orden de caza", 12, 45, 5, "uno", { alc: 7 }, 0.694, "muerte", "Señalas a uno y tus criaturas saltan encima junto a tres ánimas."],
  ["latigoa", "Latigazo de alma", 24, 90, 5, "linea", { alc: 5.4, anc: 1.3 }, 1.3, "muerte", "Un látigo que les roba vida y se la da a tus criaturas. Si no llevas ninguna, te cura a ti."],
  ["lluviah", "Lluvia de huesos", 36, 140, 5, "cono", { alc: 5.8, ang: 0.6 }, 0.55, "muerte", "Tres ráfagas de astillas hacia el frente."],
  ["cambiol", "Cambio de lugar", 21, 60, 8, "zona", { alc: 6, rad: 1.9, huye: 1 }, 1.1, "muerte", "Desapareces y sales donde señales. Si tienes una criatura cerca, cambias de sitio con ella."],
  ["senueloh", "Señuelo", 34, 120, 14, "yo", { rad: 5, libre: 1 }, 1.5, "muerte", "Dejas una copia tuya. Los enemigos van por ella y a los tres segundos revienta."],
  ["nieblah", "Niebla", 48, 140, 13, "yo", { rad: 2, libre: 1 }, 0.36, "muerte", "Dos segundos hecho humo: nada te toca, corres más y quemas a los que atraviesas."],
  ["susurroa", "Susurro", 32, 130, 13, "yo", { rad: 4.6 }, 1.1, "muerte", "Una voz del otro lado. Los de alrededor huyen aterrados dos segundos."],
  ["almarob", "Alma robada", 62, 220, 16, "uno", { alc: 6 }, 0.652, "muerte", "Un enemigo normal pelea para ti durante seis segundos. A los jefes solo los aturde."],
  ["sacrific", "Sacrificio", 52, 240, 16, "zona", { alc: 6.4, rad: 3.4 }, 2.6, "fuego", "Tu criatura más cercana corre hasta ahí y revienta. Si no tienes, va un cráneo gigante."],
  ["totema", "Tótem de almas", 90, 360, 20, "zona", { alc: 4.6, rad: 4.4 }, 0.5, "muerte", "Un tótem que lanza almas ocho segundos. Mientras está en pie, tus criaturas pegan más."],
  ["reyh", "Rey de huesos", 70, 420, 65, "yo", { rad: 5, libre: 1 }, 2.83, "muerte", "Un gigante sale del suelo detrás de ti y aplasta lo que tengas enfrente durante diez segundos."],
  ["fusion", "Fusión", 100, 520, 65, "yo", { rad: 6, libre: 1 }, 1.35, "muerte", "Las almas se juntan en una sola bestia enorme. Con cada criatura que lleves pega más."],
  ["mareah", "Marea de muertos", 130, 640, 60, "linea", { alc: 10, anc: 7.5 }, 0.9, "muerte", "Cientos de esqueletos cruzan corriendo y se llevan todo por delante."]
];

// ../g16/mon-datos.js
var MON2 = [
  ["palmah", "Palma helada", 12, 30, 4, "uno", { alc: 1.9 }, 0.75, "hielo", "Tres palmas seguidas. La tercera lo deja congelado."],
  ["bastonl", "Bastón largo", 24, 45, 5, "linea", { alc: 4.4, anc: 1.3 }, 0.744, "acero", "Dos estocadas con el bastón que alcanzan a toda la fila, más lejos que tus puños."],
  ["presionm", "Golpe de presión", 36, 60, 5, "uno", { alc: 1.9 }, 1.63, "santo", "Tocas un punto y a los dos segundos revienta, con todos los que estén cerca."],
  ["relampa", "Paso relámpago", 21, 30, 7, "zona", { alc: 3.4, rad: 1.1, huye: 1 }, 0.7, "rayo", "Un salto corto que quema a los que cruces. Puedes repetirlo hasta tres veces seguidas."],
  ["agarrem", "Agarre", 34, 45, 7, "uno", { alc: 2.2 }, 1.4, "acero", "Lo tomas, giras y lo lanzas contra los demás."],
  ["paredv", "Pared de viento", 48, 70, 14, "yo", { rad: 2.6, libre: 1 }, 0.6, "hielo", "Tres segundos y medio en los que el viento borra los disparos que te lancen."],
  ["campanat", "Campana de tormenta", 32, 70, 14, "zona", { alc: 5, rad: 3.3 }, 0.55, "rayo", "Pones una campana. Cada golpe básico que des cerca la hace sonar y le pega a todos."],
  ["molinom", "Molino", 62, 110, 12, "yo", { rad: 4 }, 0.42, "acero", "Giras como un molino y los juntas a todos a tu alrededor."],
  ["sietes", "Sello de los siete golpes", 52, 130, 17, "yo", { rad: 6 }, 1.15, "santo", "Marcas a siete enemigos en un parpadeo y todas las marcas revientan a la vez."],
  ["punom", "Puño de montaña", 90, 190, 18, "cono", { alc: 3, ang: 0.8 }, 4, "tierra", "Lento pero enorme. Si hay un jefe delante, le rompe la guardia."],
  ["milsomb", "Mil sombras", 70, 240, 60, "yo", { rad: 6, libre: 1 }, 0.42, "acero", "Cuatro copias tuyas pelean a tu lado durante ocho segundos."],
  ["nirvanam", "Nirvana", 100, 300, 65, "yo", { rad: 4, libre: 1 }, 1.75, "santo", "Seis segundos en los que las habilidades 1 y 2 no tienen espera."],
  ["dragoni", "Dragón interior", 130, 350, 60, "yo", { rad: 4, libre: 1 }, 2.03, "fuego", "Durante ocho segundos cada golpe básico suelta un dragón de fuego."]
];

// ../g16/ren-datos.js
var REN = [
  ["garrar", "Garra", 1, 0, 2, "cono", { alc: 2.1, ang: 0.9 }, 0.6, "muerte", "Dos zarpazos. No cuesta vida y te devuelve un poco."],
  ["nieblar", "Niebla roja", 10, 4, 7, "yo", { rad: 2.2, libre: 1 }, 0.55, "muerte", "Te deshaces en sangre un segundo y medio: nada te toca, corres más y hieres a los que atraviesas."],
  ["lanzas", "Lanza de sangre", 20, 3, 4.5, "uno", { alc: 7 }, 1.25, "muerte", "Una lanza hecha con tu sangre. Lo atraviesa y lo deja sangrando."],
  ["charcor", "Charco", 30, 6, 12, "zona", { alc: 6, rad: 2.9 }, 0.42, "muerte", "Un charco que los frena. Mientras haya alguien dentro, te cura."],
  ["olasan", "Ola de sangre", 60, 10, 17, "linea", { alc: 8.6, anc: 4.6 }, 3.4, "muerte", "Una ola enorme sale de ti y se lleva a todos."],
  ["lunas", "Luna de sangre", 120, 15, 65, "yo", { rad: 6, libre: 1 }, 1, "muerte", "Ocho segundos bajo una luna roja: tus habilidades no cuestan vida y robas el doble."]
];
var REN2 = [
  ["cortep", "Corte profundo", 12, 3, 4, "cono", { alc: 2.5, ang: 1 }, 0.85, "muerte", "Un tajo de lado a lado que los deja sangrando cuatro segundos."],
  ["mordidar", "Mordida", 24, 3, 5, "uno", { alc: 2.3 }, 1.8, "muerte", "Unas fauces de hueso se cierran sobre uno. Es la que más vida te devuelve."],
  ["latigov", "Látigo de venas", 36, 3, 5, "linea", { alc: 5.4, anc: 1.4 }, 1.3, "muerte", "Un latigazo que alcanza a toda la fila y los jala hacia ti."],
  ["saltoc", "Salto de cadáver", 21, 4, 7, "zona", { alc: 8, rad: 2.2, huye: 1 }, 1.4, "muerte", "Apareces donde señales. Si ahí cerca murió alguien, sales de su cuerpo y te curas."],
  ["coagulo", "Coágulo", 34, 4, 13, "yo", { rad: 2.8, libre: 1 }, 1.4, "muerte", "La vida gris que debes se vuelve un escudo durante seis segundos. Al final revienta."],
  ["tironc", "Tirón de corazón", 48, 4, 8, "uno", { alc: 6.6 }, 1.5, "muerte", "Lo agarras por el corazón y lo traes hasta ti."],
  ["estacash", "Estacas de hueso", 32, 6, 12, "linea", { alc: 6.8, anc: 1.8 }, 1.7, "muerte", "Una fila de huesos sale del suelo y los deja ensartados."],
  ["pactor", "Pacto", 47, 6, 14, "uno", { alc: 6.6 }, 0.45, "muerte", "Atas tu vida a la suya seis segundos: la mitad de lo que te peguen lo paga él."],
  ["terrorr", "Terror", 62, 6, 14, "yo", { rad: 4.6 }, 1.2, "muerte", "Ven lo que viste al otro lado. Huyen dos segundos y después pegan menos."],
  ["explocad", "Explosión de cadáveres", 52, 10, 16, "zona", { alc: 7, rad: 2.8 }, 2.2, "muerte", "Los caídos cerca de donde señales revientan. Sin cadáveres, revienta tu propia sangre."],
  ["cosechar", "Cosecha", 74, 10, 17, "yo", { rad: 3.8 }, 2.3, "muerte", "Una guadaña gigante da la vuelta. Pega más mientras menos vida les quede."],
  ["corazonl", "Corazón latiente", 90, 10, 19, "yo", { rad: 3.9, libre: 1 }, 0.6, "muerte", "Tu corazón late fuera del pecho seis segundos y cada latido los golpea a todos."],
  ["ataudr", "Ataúd", 70, 15, 75, "yo", { rad: 4, libre: 1 }, 2.4, "muerte", "Durante seis segundos, si te matan, vuelves a levantarte con casi la mitad de la vida."],
  ["pester", "Señor de la peste", 100, 15, 60, "yo", { rad: 5.4, libre: 1 }, 0.42, "muerte", "Ocho segundos rodeado de peste. Los infectados contagian al morir."]
];
var RENAP = [
  ["sedr", "Sed", 10, 0, 12, "cura", {}, 0.17, "muerte", "Te cura y recuperas de golpe toda la vida gris que debías.", "Todavía no. Todavía no te toca."],
  ["cenizap", "Piel de ceniza", 25, 4, 18, "bufo", { s: 7, rad: 3 }, 0.6, "muerte", "Recibes un 35 % menos de daño. Al terminar, la ceniza sale volando y los empuja.", "Ya te quemaste una vez."],
  ["frenesir", "Frenesí", 40, 4, 20, "bufo", { s: 8 }, 0.3, "muerte", "Tus golpes básicos salen un 35 % más rápido y te devuelven el doble de vida.", "La sangre llama a la sangre."],
  ["selloc", "Sello carmesí", 55, 4, 16, "zona", { alc: 6.4, rad: 3.6, s: 8 }, 0.16, "muerte", "Los marcados van perdiendo vida, y esa vida cura a tu grupo.", "Su vida ya tiene dueño."],
  ["animaf", "Ánima fiel", 75, 4, 22, "bufo", { s: 12 }, 0.55, "muerte", "Un ánima pelea contigo doce segundos y te trae la vida que arranca.", "Alguien no quiso irse sin ti."]
];

// ../g16/propios-datos.js
var NUEV = [CAB2, PAL2, MAG2, DRU2, INV2, MON2, REN2];
var PROPIOS = (fis2, mag2) => {
  const F3 = [(k) => fis2(k * 1.1, k * 1.9), (k) => fis2(k * 1, k * 1.75), (k) => mag2(k * 3, k * 30, k * 4.6, k * 52), (k) => mag2(k * 3, k * 30, k * 4.6, k * 52), (k) => mag2(k * 2.9, k * 29, k * 4.4, k * 50), (k) => fis2(k * 1.05, k * 1.8), (k) => fis2(k * 1.05, k * 1.8)];
  const V = [[
    ["tajop", "Tajo pesado", 1, 10, 2, "cono", { alc: 2.3, ang: 0.95 }, 0.55, "acero", "Un tajo ancho que alcanza a todos los que tienes enfrente."],
    ["embestida", "Embestida", 10, 40, 6, "uno", { alc: 6 }, 0.9, "acero", "Corres contra el enemigo y te llevas por delante a todo el que se cruce."],
    ["escudob", "Escudo volador", 20, 45, 5, "uno", { alc: 6 }, 0.95, "acero", "Lanzas el escudo: rebota de enemigo en enemigo y vuelve a tu mano."],
    ["ganchoc", "Gancho", 30, 50, 7, "uno", { alc: 6.6 }, 1, "acero", "Una cadena que atrapa a un enemigo y te lo trae de un tirón."],
    ["demoledor", "Salto demoledor", 45, 120, 9, "zona", { alc: 6.2, rad: 3.1 }, 1.7, "tierra", "Saltas y caes con todo tu peso. El suelo se rompe y todos salen volando."],
    ["torbellinoa", "Torbellino de acero", 60, 160, 9, "yo", { rad: 3.2 }, 0.42, "acero", "Giras sin parar: los de cerca quedan atrapados en el remolino. Puedes caminar mientras giras."],
    ["grietam", "Grieta", 80, 200, 10, "linea", { alc: 8, anc: 2 }, 2.2, "tierra", "Partes el suelo en línea recta y las rocas brotan bajo sus pies."],
    ["coloso", "Espada del coloso", 120, 350, 20, "zona", { alc: 6.6, rad: 4.4 }, 4.2, "santo", "Una espada del tamaño de una torre cae del cielo."]
  ], [
    ["flechar", "Flecha rebotona", 1, 8, 2, "uno", { alc: 6 }, 0.5, "santo", "Rápida y limpia. Salta a un segundo enemigo si lo tiene cerca."],
    ["clavaf", "Flecha de impacto", 10, 35, 6, "uno", { alc: 6 }, 1, "acero", "Pega tan fuerte que lo manda hacia atrás. Contra la pared, duele más."],
    ["abanicof", "Abanico", 20, 60, 5, "cono", { alc: 5.6, ang: 0.7 }, 1.05, "acero", "Nueve flechas de golpe hacia el frente."],
    ["trampal", "Trampa de luz", 30, 70, 8, "zona", { alc: 5.6, rad: 2.4 }, 1.6, "santo", "Dejas una trampa en el suelo. Al que la pise lo lanza hacia arriba con todos los que estén cerca."],
    ["cometaf", "Flecha cometa", 45, 130, 9, "linea", { alc: 9, anc: 1.9 }, 1.9, "santo", "Una flecha enorme que arrastra a todos los que encuentra."],
    ["estrellasl", "Lluvia de estrellas", 60, 170, 10, "zona", { alc: 6.2, rad: 3.8 }, 0.42, "santo", "Caen estrellas y cada una hace saltar a los que toca."],
    ["cadenasl", "Cadenas de luz", 80, 200, 11, "zona", { alc: 6, rad: 4.2 }, 2, "santo", "Amarras a todos a un mismo punto y los estrellas entre ellos."],
    ["amanecer", "Amanecer", 120, 360, 20, "zona", { alc: 6.4, rad: 4.8 }, 4.2, "santo", "El sol sale donde tú digas: los levanta y revienta en luz."]
  ], [
    ["chispav", "Chispa viva", 1, 14, 2, "uno", { alc: 5.8 }, 0.5, "rayo", "Un chispazo rápido que salta a un segundo enemigo."],
    ["empujonm", "Empujón arcano", 10, 45, 6, "yo", { rad: 3.7 }, 0.85, "rayo", "Una onda que avienta a todos hacia atrás. Contra la pared, duele más."],
    ["fuegoh", "Fuego hambriento", 20, 70, 5, "uno", { alc: 6 }, 0.3, "fuego", "Una llama que se pega y se contagia a los que estén cerca."],
    ["ingravido", "Sin gravedad", 30, 130, 10, "zona", { alc: 6.2, rad: 4 }, 1.2, "rayo", "Todos flotan sin poder pelear y luego caen de golpe."],
    0,
    ["tormentae", "Tormenta encadenada", 60, 190, 8, "zona", { alc: 6.2, rad: 4 }, 0.62, "rayo", "Rayos que saltan de uno a otro. Al que está en el aire le pegan mucho más."],
    ["meteorom", "Meteoro", 80, 340, 12, "zona", { alc: 6.4, rad: 4 }, 3, "fuego", "Una roca ardiente que deja un cráter y lanza a todos. Si cae sobre un Vórtice, lo hace reventar."],
    ["eclipse", "Eclipse", 120, 700, 20, "zona", { alc: 6.4, rad: 5.2 }, 5, "muerte", "Se apaga la luz y un sol negro baja a aplastarlo todo."]
  ], [
    ["semilla", "Semilla brava", 1, 14, 2, "uno", { alc: 5.8 }, 0.75, "tierra", "Una semilla que revienta en raíces donde pega."],
    ["rafagah", "Ráfaga helada", 10, 45, 6, "cono", { alc: 5.6, ang: 0.7 }, 0.75, "hielo", "Un viento helado que los empuja y los hace resbalar."],
    ["raicesv", "Raíces vivas", 20, 80, 8, "zona", { alc: 6, rad: 3.4 }, 0.45, "tierra", "Raíces que atrapan y aprietan a todos los de la zona."],
    ["congela", "Hielo quebradizo", 30, 120, 9, "zona", { alc: 6, rad: 3.1 }, 1.5, "hielo", "Los encierra en hielo y luego el hielo revienta."],
    ["tornado", "Tornado", 45, 190, 11, "linea", { alc: 8, anc: 3 }, 0.42, "tierra", "Un tornado que avanza, los levanta y los suelta lejos."],
    ["estampidao", "Estampida", 60, 220, 10, "linea", { alc: 9, anc: 3.4 }, 2, "tierra", "Tres osos del bosque pasan corriendo y atropellan todo."],
    ["avalancha", "Avalancha", 80, 300, 12, "linea", { alc: 8.8, anc: 3.6 }, 1.3, "tierra", "Rocas enormes ruedan y los tumban como bolos."],
    ["arbolm", "Árbol madre", 120, 650, 20, "zona", { alc: 6.4, rad: 5 }, 4.6, "tierra", "Las raíces del primer árbol rompen el suelo desde abajo."]
  ], [
    ["animar", "Ánima errante", 1, 14, 2, "uno", { alc: 5.8 }, 0.5, "muerte", "Un alma rápida que alcanza a dos enemigos."],
    ["manoe", "Mano espectral", 10, 45, 6, "uno", { alc: 6 }, 1.2, "muerte", "Una mano gigante lo agarra, lo levanta y lo azota."],
    ["craneob", "Cráneo explosivo", 20, 70, 5, "uno", { alc: 6.2, rad: 2.4 }, 1.1, "fuego", "Una calavera que persigue al enemigo y explota."],
    ["jaulah", "Jaula de huesos", 30, 120, 9, "zona", { alc: 6, rad: 2.9 }, 0.45, "muerte", "Huesos que salen del suelo y los dejan encerrados."],
    ["garrasa", "Garras del abismo", 45, 180, 10, "zona", { alc: 6.2, rad: 4.2 }, 0.42, "muerte", "Manos de abajo los arrastran a todos al centro."],
    ["enjambrea", "Enjambre de ánimas", 60, 210, 9, "yo", { rad: 6 }, 0.62, "muerte", "Diez almas giran a tu alrededor y salen disparadas."],
    ["dragone", "Dragón espectral", 80, 320, 12, "linea", { alc: 9, anc: 3.4 }, 2.6, "muerte", "El fantasma de un dragón pasa volando y quema todo."],
    ["portalm", "Puerta del más allá", 120, 660, 20, "zona", { alc: 6.4, rad: 5 }, 4.4, "muerte", "Se abre una puerta que los traga, y lo que hay detrás muerde."]
  ], [
    ["doblep", "Doble golpe", 1, 8, 2, "uno", { alc: 1.7 }, 0.6, "acero", "Izquierda y derecha, rápido y seguido."],
    ["patadag", "Patada giratoria", 10, 35, 6, "yo", { rad: 2.7 }, 0.9, "acero", "Una patada en círculo que los manda lejos."],
    ["ganchom", "Gancho al cielo", 20, 45, 6, "uno", { alc: 1.8 }, 1, "acero", "Lo mandas muy alto. Mientras está en el aire, le pegas más."],
    ["pasov", "Paso del viento", 30, 60, 7, "linea", { alc: 6.4, anc: 1.8 }, 1.2, "acero", "Cruzas entre todos y los golpes llegan cuando ya pasaste."],
    ["truenop", "Palma de trueno", 45, 100, 8, "cono", { alc: 5.6, ang: 0.62 }, 1.7, "rayo", "Un golpe de aire que barre todo lo que tienes enfrente."],
    ["cienp", "Cien puños", 60, 140, 10, "uno", { alc: 1.9 }, 0.24, "acero", "Lo golpeas sin dejarlo tocar el suelo, y el último lo manda a volar."],
    ["caidad", "Caída del dragón", 80, 190, 11, "zona", { alc: 6.6, rad: 3.6 }, 2.6, "santo", "Saltas hasta las nubes y caes con un dragón."],
    ["mandala", "Mandala eterno", 120, 330, 20, "zona", { alc: 6.2, rad: 4.8 }, 4, "santo", "El tiempo se detiene para ellos, no para ti."]
  ], REN.map((q) => [...q])];
  NUEV.forEach((L2, i) => {
    for (const q of L2) q[6].nue = 1;
    V[i].push(...L2);
  });
  return V.map((L2, i) => L2.filter(Boolean).map(([id, n, niv, mana, cd, t, o, k, el, tx]) => ({ id, n, niv, mana, cd, t, ...o, f: F3[i](k), el, tx, solo: 1, gr: niv >= 80 ? 2 : 0 })));
};

// ../g16/apoyos-datos.js
var APOYOS = (vid, fis2, mag2) => {
  const F3 = [(k) => fis2(k * 1.1, k * 1.9), (k) => fis2(k, k * 1.75), (k) => mag2(k * 3, k * 30, k * 4.6, k * 52), (k) => mag2(k * 3, k * 30, k * 4.6, k * 52), (k) => mag2(k * 2.9, k * 29, k * 4.4, k * 50), (k) => fis2(k * 1.05, k * 1.8), (k) => fis2(k * 1.05, k * 1.8)];
  const V = [[
    ["alientoc", "Segundo aliento", 10, 60, 12, "cura", {}, 0.3, "santo", "Te cura, y te cura casi el doble si estás a punto de caer.", "El corazón te golpea el pecho como un yunque y sigues de pie."],
    ["bastion", "Bastión", 25, 90, 18, "bufo", { s: 8 }, 0.6, "acero", "Recibes un 45 % menos de daño. Al terminar, los escudos salen disparados y empujan a todos. Tu grupo cerca recibe un 20 % menos.", "Cuatro escudos de luz giran a tu alrededor y se comen los golpes."],
    ["filoar", "Filo ardiente", 40, 100, 16, "bufo", { s: 10 }, 0.55, "fuego", "Cada golpe normal lanza una ola de fuego que alcanza a todos los que tengas enfrente.", "Tu arma se pone al rojo vivo."],
    ["bramido", "Bramido", 55, 110, 14, "yo", { rad: 5.6, s: 6 }, 0.2, "acero", "Todos te atacan a ti, pero pegan un 30 % menos durante 6 segundos.", "Un grito que hace temblar el suelo y las rodillas."],
    ["venganza", "Venganza", 75, 150, 20, "bufo", { s: 5, rad: 4.2 }, 1.6, "fuego", "Guarda el daño que recibes y lo devuelve todo junto en una explosión. Mientras más te pegan, más grande.", "Deja que te peguen. Que se arrepientan."]
  ], [
    ["luzviva", "Luz viva", 10, 80, 11, "cura", { rad: 2.6 }, 0.24, "santo", "Te cura y deja un charco de luz que sigue curando a los que estén adentro.", "Una gota de sol cae a tus pies."],
    ["flechasg", "Flechas gemelas", 25, 90, 16, "bufo", { s: 10 }, 0.55, "santo", "Cada disparo normal suelta otras dos flechas hacia otros enemigos. Tu grupo cerca pega un 15 % más.", "Dos arcos de luz disparan contigo."],
    ["senuelo", "Señuelo de luz", 40, 90, 12, "bufo", { s: 1, rad: 3 }, 1.3, "santo", "Saltas hacia atrás y dejas un doble de luz que los atrae y revienta.", "Creen que siguen peleando contigo."],
    ["marcaz", "Marca del cazador", 55, 120, 14, "zona", { alc: 6.4, rad: 3.8, s: 8 }, 0.2, "santo", "Los marcados reciben un 25 % más de todo lo que les tires durante 8 segundos.", "El ojo del halcón encuentra dónde duele."],
    ["alasl", "Alas del alba", 75, 140, 22, "bufo", { s: 8 }, 0.2, "santo", "Corres un 40 % más y esquivas uno de cada tres golpes.", "Te salen alas y casi no tocas el suelo."]
  ], [
    ["tiempoa", "Volver atrás", 10, 110, 12, "cura", {}, 0.27, "rayo", "Te cura y además te devuelve la mitad de la vida que perdiste en los últimos 5 segundos.", "Giras el reloj al revés: ese golpe nunca pasó."],
    ["espejos", "Escudo de espejos", 25, 140, 18, "bufo", { s: 7 }, 0.45, "hielo", "Recibes un 40 % menos y cada golpe sale rebotado como un rayo contra quien te lo dio. Tu grupo cerca recibe un 20 % menos.", "Seis espejos giran a tu alrededor esperando el primer golpe."],
    ["maldicion", "Maldición del vacío", 40, 160, 13, "zona", { alc: 6.4, rad: 3.8, s: 8 }, 0.25, "muerte", "Los encadena: pegan un 40 % menos y caminan lento durante 8 segundos.", "Cadenas negras salen de la nada y les quitan las fuerzas."],
    ["parentesis", "Tiempo detenido", 55, 220, 18, "zona", { alc: 6.4, rad: 3.6, s: 2.6 }, 0.5, "hielo", "Los congela en el tiempo. Lo que les pegues mientras tanto se les suma y revienta al final.", "El mundo se para. Tú no."],
    ["sobrecarga", "Sobrecarga", 75, 260, 24, "bufo", { s: 10 }, 0.45, "rayo", "Tus hechizos pegan un 15 % más y cada uno suelta rayos contra los dos enemigos más cercanos.", "Demasiada energía para un solo cuerpo."]
  ], [
    ["florece", "Floración", 10, 110, 12, "cura", { rad: 4 }, 0.14, "tierra", "Un jardín te cura a ti y a tu grupo, y sigue curando mientras florece.", "Donde pisas, brotan flores."],
    ["cortezav", "Corteza viva", 25, 130, 18, "bufo", { s: 9 }, 0.3, "tierra", "Recibes un 30 % menos y los que te pegan de cerca quedan atrapados por raíces. Tu grupo cerca recibe un 20 % menos.", "Tu piel se vuelve madera vieja con espinas."],
    ["esporas", "Esporas", 40, 150, 11, "zona", { alc: 6.4, rad: 3, s: 7 }, 0.24, "tierra", "Una nube venenosa que se contagia de uno a otro.", "Respirar aquí es mala idea."],
    ["manadae", "Guardianes del bosque", 55, 200, 22, "bufo", { s: 9 }, 0.7, "tierra", "Dos osos de luz caminan contigo y embisten solos a tus enemigos.", "El bosque no te deja pelear solo."],
    ["lluviav", "Lluvia viva", 75, 260, 20, "zona", { alc: 6.4, rad: 4, s: 7 }, 0.12, "hielo", "Una nube cura a los tuyos que estén debajo. A los enemigos los moja: van lentos y los rayos les pegan un 40 % más.", "Una nube que sabe quién es amigo."]
  ], [
    ["cosechaa", "Cosecha de almas", 10, 100, 12, "cura", { rad: 5.2 }, 0.19, "muerte", "Le arrancas un pedazo de alma a cada enemigo cercano: mientras más sean, más te curas.", "Un poco de cada uno, y todo para ti."],
    ["desatar", "Desatar", 25, 140, 18, "bufo", { s: 10 }, 0.2, "muerte", "Tus criaturas crecen, pegan un 60 % más y más rápido, pero reciben un 50 % más de daño.", "Les quitas la correa."],
    ["pactoh", "Pacto de huesos", 40, 130, 18, "bufo", { s: 9 }, 0.2, "muerte", "Recibes un 45 % menos y tus criaturas se reparten parte de ese dolor. Tu grupo cerca recupera maná.", "Lo que te duele a ti les duele a ellas."],
    ["almaspena", "Almas en pena", 55, 190, 13, "zona", { alc: 6.4, rad: 3.8, s: 10 }, 1.1, "muerte", "Si un marcado muere antes de 10 segundos, su alma explota y daña a los de al lado.", "Ya no les pertenece su propia alma."],
    ["tumba", "Abrir la tumba", 75, 260, 28, "bufo", { s: 1 }, 0.2, "muerte", "Llama de golpe a todas tus criaturas, y a las que ya tenías les llena la vida.", "Las manos de abajo te las devuelven."]
  ], [
    ["medita", "Meditación", 10, 60, 12, "cura", {}, 0.09, "santo", "Flotas y te curas cuatro veces seguidas. Puedes seguir moviéndote.", "Respiras hondo en medio del caos."],
    ["contraq", "Contragolpe", 25, 60, 10, "bufo", { s: 4 }, 1.5, "santo", "Durante 4 segundos esquivas los golpes de cerca y respondes a cada uno con una palma gigante.", "Ven. Pégame."],
    ["reflejosm", "Mil reflejos", 40, 100, 18, "bufo", { s: 9 }, 0.45, "santo", "Dos reflejos tuyos repiten cada uno de tus golpes normales.", "¿Cuál de los tres eres tú?"],
    ["puertas", "Abrir las puertas", 55, 120, 22, "bufo", { s: 8 }, 0.2, "fuego", "Golpeas casi el doble de rápido y un 15 % más fuerte, pero recibes un 20 % más de daño. Tu grupo cerca pega un 15 % más.", "El cuerpo tiene límites. Los tuyos ya no."],
    ["presion", "Puntos de presión", 75, 130, 14, "yo", { rad: 4, s: 8 }, 0.6, "santo", "Paraliza a los cinco más cercanos y les deja tres puntos: cada golpe normal revienta uno.", "Sabes exactamente dónde tocar."]
  ], RENAP];
  return V.map((L2, i) => L2.map(([id, n, niv, mana, cd, t, o, k, el, x, tx]) => ({ id, n, niv, mana, cd, t, ...o, ...t === "bufo" ? { b: id } : {}, f: t === "cura" ? vid(i, k) : F3[i](k), el, x, tx, solo: 1, ap: 1, gr: 0 })));
};

// ../g16/escalones.js
var BAS = 12;
var RAP2 = /* @__PURE__ */ new Set(["escudob", "abanicof", "fuegoh", "raicesv", "craneob", "ganchom", "hielosm", "arcoe", "rayoar", "cruzt", "estocat", "golpese", "clavadaf", "tirov", "perforaf", "garrao", "enjamb", "lanzap", "ordenc", "latigoa", "lluviah", "palmah", "bastonl", "presionm", "lanzas", "cortep", "mordidar", "latigov"]);
var hueco1 = (H) => H.esc === 1 ? BAS : H.esc === 2 ? RAP2.has(H.id) ? 0 : 1 : H.esc - 1;
var L = [["tajop flechar chispav semilla animar doblep garrar"], ["embestida escudob clavaf abanicof fuegoh empujonm rafagah raicesv craneob manoe patadag ganchom hielosm arcoe rayoar parpam escudol anilloh cruzt estocat golpese cargac ascendt rugidoc clavadaf tirov perforaf volteref cuerdaf destellol garrao enjamb lanzap saltol espinad hongos ordenc latigoa lluviah cambiol senueloh nieblah palmah bastonl presionm relampa agarrem paredv nieblar lanzas cortep mordidar latigov saltoc coagulo tironc"], ["ganchoc demoledor trampal cadenasl ingravido vortice congela tornado jaulah garrasa pasov truenop murof relojr cadenasg murose cazadorm redsag pantanod enredad susurroa almarob campanat molinom charcor estacash pactor terrorr"], ["torbellinoa grietam cometaf estrellasl tormentae meteorom estampidao avalancha enjambrea dragone cienp caidad hidram orbeh golpecg tormesp halconf circulos rocar cuervos sacrific totema sietes punom olasan explocad cosechar corazonl"], ["coloso amanecer eclipse arbolm portalm mandala ventiscae mentea serpl avatarh bastionu duelohn milflech arqluz juicioh formaoso ojohur manadad reyh fusion mareah milsomb nirvanam dragoni lunas ataudr pester"]];
var E = {};
L.forEach((l, n) => l[0].split(" ").forEach((k) => E[k] = n + 1));
var CD = [0, 1.2, 4.5, 11, 20, 60];
var CDX = { embestida: 5, escudob: 4, abanicof: 4.5, clavaf: 5, empujonm: 6, raicesv: 6, manoe: 5.5, craneob: 4.5, ganchoc: 9, demoledor: 12, vortice: 13, ingravido: 12, cadenasl: 12, trampal: 10, jaulah: 10, garrasa: 12, tornado: 13, congela: 11, pasov: 8, truenop: 10, torbellinoa: 18, grietam: 18, cometaf: 18, tormentae: 18, meteorom: 22, avalancha: 20, dragone: 22, caidad: 22, cienp: 17, hielosm: 4, arcoe: 4.5, rayoar: 6, parpam: 7, escudol: 14, anilloh: 9, murof: 12, relojr: 15, hidram: 20, orbeh: 18, ventiscae: 60, mentea: 70, serpl: 60, cruzt: 4, estocat: 4.5, golpese: 5, cargac: 7, ascendt: 6, rugidoc: 9, cadenasg: 13, murose: 14, golpecg: 14, tormesp: 18, avatarh: 60, bastionu: 70, duelohn: 55, clavadaf: 4, tirov: 5, perforaf: 4.5, volteref: 7, cuerdaf: 8, destellol: 9, cazadorm: 13, redsag: 14, halconf: 17, circulos: 17, milflech: 60, arqluz: 62, juicioh: 60, garrao: 4, enjamb: 6, lanzap: 5.5, saltol: 7, espinad: 14, hongos: 11, pantanod: 13, enredad: 13, rocar: 17, cuervos: 18, formaoso: 65, ojohur: 65, manadad: 60, ordenc: 5, latigoa: 5, lluviah: 5, cambiol: 8, senueloh: 14, nieblah: 13, susurroa: 13, almarob: 16, sacrific: 16, totema: 20, reyh: 65, fusion: 65, mareah: 60, palmah: 4, bastonl: 5, presionm: 5, relampa: 7, agarrem: 7, paredv: 14, campanat: 14, molinom: 12, sietes: 17, punom: 18, milsomb: 60, nirvanam: 65, dragoni: 60, lanzas: 4.5, cortep: 4, mordidar: 5, latigov: 5, nieblar: 7, saltoc: 7, coagulo: 13, tironc: 8, charcor: 12, estacash: 12, pactor: 14, terrorr: 14, olasan: 17, explocad: 16, cosechar: 17, corazonl: 19, lunas: 65, ataudr: 75, pester: 60 };
var KF = [0, 0.55, 1.05, 1, 1.2, 2.2];
var KV = globalThis.KV_ || [0.98, 1, 0.78, 0.88, 0.71, 0.88, 0.88];
var KB = [1.4, 1.8, 1.3, 1.05, 1.2, 1.05, 1.05];
var KM = [0, 0, 0.7, 1, 1.5, 1.8];
var GCD = [0, 0.4, 1, 1, 1.1, 1.3];
var JEFE = globalThis.JE_ || [1.85, 1.68, 1.12, 1.75, 1.2, 0.95, 1.35];
var NIV = { 1: 1, 10: 14, 20: 4, 30: 9, 25: 18, 60: 22, 40: 28, 55: 38, 120: 50, 45: 75, 75: 110, 80: 150 };
var UTIL = (H) => ["luz", "busca", "prisa", "prisag"].includes(H.b);
var GRUA = { bastion: 9, flechasg: 9, espejos: 9, cortezav: 9, pactoh: 9, puertas: 9 };
var GRATIS = new Set("tajop flechar chispav semilla animar doblep escudob abanicof fuegoh raicesv craneob ganchom embestida clavaf empujonm rafagah manoe patadag ganchoc trampal ingravido congela jaulah pasov torbellinoa estrellasl tormentae estampidao enjambrea cienp coloso amanecer eclipse arbolm portalm mandala garrar lanzas nieblar charcor olasan lunas".split(" "));
function escalona(H, i, manaDe) {
  if (i === 6) {
    H.sang = H.mana;
    H.mana = 0;
    manaDe = null;
  }
  if (E[H.id] || H.ap) {
    const n0 = H.niv;
    H.niv = H.t === "cura" && n0 === 10 ? 6 : NIV[n0] || n0;
    if (manaDe) H.mana = Math.max(3, Math.round(H.mana * manaDe(i, H.niv) / manaDe(i, n0)));
    if (GRUA[H.id]) {
      H.gru = 1;
      H.rad = GRUA[H.id];
    }
  }
  if (H.ap && H.t === "cura" && i > 1 && i < 5) H.cd = 9;
  const n = E[H.id];
  if (!n) return;
  H.esc = n;
  H.gra = GRATIS.has(H.id) ? 1 : 0;
  H.cd = CDX[H.id] || CD[n];
  H.g = GCD[n];
  H.mana = n === 1 || i === 6 ? 0 : Math.max(3, Math.round(H.mana * KM[n]));
  const f = H.f, k = KF[n] * KV[i] * (n === 1 ? KB[i] : 1);
  if (f) H.f = (...a) => f(...a).map((x) => x * k);
  if (n === 5) H.gr = 3;
}
var cabe = (H, n) => !H || (H.runa ? n > 9 && n < BAS : H.esc ? n === hueco1(H) : n > 4 && n < 10);

// ../g16/invocador.js
var ALMAN = 5;
var LARGO = 300;
var TOMO5 = (fis2, mag2) => {
  const AL = [0.35, 0.95, 0.85], HU = [0.92, 0.86, 0.68], VI = [0.66, 0.32, 1], SA2 = [1, 0.16, 0.22], TI2 = [0.66, 0.52, 0.3], NO = [0.38, 0.22, 0.72], PL = [0.8, 0.9, 1], VE3 = [0.45, 1, 0.4], OR = [1, 0.84, 0.4];
  return [
    { id: "llamar", n: "Llamar criatura", mana: 20, niv: 1, cd: 3, t: "bufo", b: "invoca", s: LARGO, f: mag2(1.02, 8, 1.66, 15), x: "traes a una de las criaturas que elegiste en tu libro de almas" },
    { id: "dardoalma", n: "Dardo de almas", mana: 20, niv: 1, cd: 2, alc: 5.2, t: "uno", f: mag2(1, 14, 1.6, 24), fx: "anima", ti: AL },
    { id: "cura", n: "Aliento prestado", mana: 20, niv: 1, cd: 1, t: "cura", f: mag2(1.8, 14, 3.2, 24) },
    { id: "astillas", n: "Lluvia de astillas", mana: 38, niv: 2, cd: 4, alc: 5.2, rad: 2.1, t: "zona", f: mag2(1.8, 15, 3, 28), fx: "huesos", ti: HU },
    { id: "vinculo", n: "Vínculo de sangre", mana: 35, niv: 4, cd: 6, t: "cura", f: mag2(0.8, 8, 1.4, 14), crea: 0.4, fx: "bosque", rad: 0.1, ti: SA2, x: "cierra las heridas de tus criaturas" },
    { id: "sendero", n: "Sendero de sombras", mana: 30, niv: 6, cd: 2, t: "bufo", b: "prisa", s: 22, x: "corres 40 % más rápido", fx: "viento", ti: AL },
    { id: "luz4", n: "Fuego fatuo", mana: 20, niv: 8, cd: 2, t: "bufo", b: "luz", s: 360, x: "alumbras a tu alrededor", fx: "halcon", ti: AL },
    { id: "roealma", n: "Roer el alma", mana: 35, niv: 9, cd: 6, alc: 5.4, t: "uno", f: mag2(0.9, 8, 1.5, 15), dot: [7, 0.24, "envenena"], fx: "zarza", ti: VI },
    { id: "busca4", n: "Oído de los muertos", mana: 20, niv: 8, cd: 2, t: "bufo", b: "busca", s: 1, x: "dices un nombre y sabes hacia dónde está ese jugador", fx: "halcon", ti: AL },
    { id: "limpia4", n: "Antídoto", mana: 30, niv: 10, cd: 6, t: "cura", f: mag2(1, 8, 1.6, 14), limpia: 1, fx: "bosque", rad: 0.1, ti: VE3 },
    { id: "cosecha", n: "Cosecha", mana: 55, niv: 11, cd: 8, alc: 5.2, t: "uno", f: mag2(2, 20, 3.3, 36), roba: 0.4, fx: "siega", ti: AL },
    { id: "orden", n: "Orden de ataque", mana: 50, niv: 13, cd: 20, t: "bufo", b: "orden", s: 12, x: "tus criaturas pegan 40 % más y más seguido", fx: "furia", ti: VI },
    { id: "jaula", n: "Jaula de huesos", mana: 55, niv: 16, cd: 12, alc: 5.6, rad: 1.9, t: "zona", f: mag2(1, 9, 1.7, 17), raiz: 3.5, fx: "prision", ti: HU },
    { id: "estampa", n: "Estampida espectral", mana: 160, niv: 20, cd: 40, g: 4, rad: 4.2, t: "yo", f: mag2(3.6, 40, 5.8, 70), fx: "hueste", ti: AL },
    { id: "curai", n: "Sanación intensa", mana: 70, niv: 20, cd: 1, t: "cura", f: mag2(4.4, 50, 7.6, 90), fx: "gracia", ti: AL, gr: 1 },
    { id: "sacri", n: "Sacrificio", mana: 60, niv: 24, cd: 16, alc: 6, rad: 2.8, t: "zona", f: mag2(4.6, 46, 7.4, 82), sacri: 1, fx: "estallido", ti: VI, x: "revienta a una de tus criaturas sobre el enemigo" },
    { id: "recupera4", n: "Latido compartido", mana: 75, niv: 26, cd: 60, t: "bufo", b: "sana1", s: 50, x: "recuperas vida cada segundo durante casi un minuto", fx: "flujo", ti: SA2, gr: 1 },
    { id: "costilla", n: "Lanza de costilla", mana: 60, niv: 28, cd: 8, alc: 6.6, anc: 0.85, t: "linea", f: mag2(2.4, 24, 3.9, 44), fx: "perfora", ti: HU, gr: 1 },
    { id: "curau", n: "Sanación suprema", mana: 160, niv: 30, cd: 1, t: "cura", f: mag2(9.4, 124, 15.4, 215), egida: 0.5, fx: "gracia", ti: VI, gr: 2 },
    { id: "marcam", n: "Marca de presa", mana: 30, niv: 34, cd: 30, alc: 5.6, t: "uno", f: mag2(1.5, 13, 2.4, 24), dot: [10, 0.42, "envenena"], fx: "marcaa", ti: VI, gr: 1 },
    { id: "olag", n: "Ola de espíritus", mana: 130, niv: 38, cd: 6, alc: 5.2, ang: 0.66, t: "cono", f: mag2(3.2, 30, 5.2, 55), fx: "hueste", ti: AL, gr: 1 },
    { id: "sendero2", n: "Galope de los muertos", mana: 70, niv: 40, cd: 2, t: "bufo", b: "prisag", s: 22, x: "corres 75 % más rápido", fx: "ciervo", ti: AL, gr: 2 },
    { id: "vinculo2", n: "Gran vínculo", mana: 130, niv: 44, cd: 8, t: "cura", f: mag2(4, 46, 6.6, 82), crea: 0.7, fx: "bosque", rad: 0.1, ti: OR, gr: 2, x: "cierra casi todas las heridas de tus criaturas" },
    { id: "craneo", n: "Cráneo ardiente", mana: 60, niv: 50, cd: 8, alc: 5.8, t: "uno", f: mag2(4.6, 46, 7.3, 84), fx: "craneof", ti: AL, gr: 2 },
    { id: "mortaja", n: "Mortaja", mana: 80, niv: 56, cd: 34, t: "bufo", b: "piedra", s: 8, x: "recibes 60 % menos daño", fx: "corteza", ti: HU },
    { id: "fosa", n: "La fosa se abre", mana: 900, niv: 60, cd: 40, g: 4, rad: 5, t: "yo", f: mag2(8.6, 102, 13, 178), fx: "hueste", ti: VI, gr: 3 },
    { id: "dardog", n: "Dardo de almas mayor", mana: 60, niv: 70, cd: 8, alc: 5.8, t: "uno", f: mag2(5.4, 54, 8.5, 98), fx: "anima", ti: AL, gr: 3 },
    { id: "pudre", n: "Podredumbre", mana: 40, niv: 76, cd: 40, alc: 5.6, t: "uno", f: mag2(3.2, 34, 5.1, 60), dot: [12, 0.44, "envenena"], fx: "zarza", ti: VE3, gr: 2 },
    { id: "cosechag", n: "Gran cosecha", mana: 150, niv: 84, cd: 16, alc: 5.8, t: "uno", f: mag2(7.6, 80, 12, 145), roba: 0.45, fx: "siega", ti: SA2, gr: 2 },
    { id: "osario", n: "Osario", mana: 190, niv: 92, cd: 8, alc: 6, rad: 3.2, t: "zona", f: mag2(4.8, 48, 7.6, 88), fx: "huesos", ti: HU, gr: 3 },
    { id: "arranca", n: "Arrancar el alma", mana: 110, niv: 100, cd: 30, alc: 6, t: "uno", f: mag2(11, 118, 17.2, 212), fx: "anima", ti: NO, gr: 4 },
    { id: "procesion", n: "Procesión", mana: 140, niv: 115, cd: 10, alc: 8, anc: 1.1, t: "linea", f: mag2(6.6, 70, 10.4, 126), fx: "hueste", ti: AL, gr: 3 },
    { id: "restaura4", n: "Restauración", mana: 260, niv: 130, cd: 6, t: "cura", f: mag2(18, 320, 28, 520), crea: 0.5, sigue: 12, fx: "gracia", ti: AL, gr: 3 },
    { id: "avatar4", n: "Avatar de la legión", mana: 2200, niv: 150, cd: 900, t: "bufo", b: "avatar", s: 15, x: "35 % más daño y 60 % menos daño recibido, tú y tus criaturas", fx: "corteza", ti: AL, gr: 3 }
  ];
};
var REM5 = "cosecha estampa sacri olag fosa cosechag arranca procesion";

// ../g16/estilo.js
var REM = "rompe barrido aniquila verdugo calderam rafaga atraviesa granadad ola haz furiac nucleo hazm llamau saetau eco escarcha ira eterno rocau hielou estallah estallar ".concat(REM5 + " " + REM6).split(" ");

// ../g16/reglas.js
var VOR5 = true;
var VOC = [
  { n: "Caballero", arma: "Espada", vida: 170, vn: 15, mana: 55, mn: 5, rv: 1.2, rm: 1, atk: 10, arm: 7, esc: 1, alc: 1.35, b: { arma: 1.1, escudo: 1.1, magia: 3 } },
  { n: "Paladín", arma: "Ballesta", vida: 150, vn: 10, mana: 60, mn: 15, rv: 1, rm: 1.4, atk: 10, arm: 6, esc: 0, alc: 5.6, dist: 1, b: { arma: 1.1, escudo: 1.1, magia: 1.4 } },
  { n: "Mago", arma: "Bastón", vida: 125, vn: 5, mana: 75, mn: 30, rv: 0.6, rm: 2, arm: 4, esc: 0, alc: 5.2, vara: [8, 18], b: { arma: 2, escudo: 1.5, magia: 1.1 } },
  { n: "Druida", arma: "Bastón", vida: 130, vn: 6, mana: 75, mn: 30, rv: 0.7, rm: 2, arm: 4, esc: 0, alc: 5.2, vara: [7, 16], b: { arma: 1.8, escudo: 1.5, magia: 1.1 } },
  { n: "Invocador", arma: "Farol", vida: 125, vn: 6, mana: 75, mn: 28, rv: 0.7, rm: 2, arm: 4, esc: 0, alc: 5.2, vara: [7, 15], b: { arma: 2, escudo: 1.5, magia: 1.1 } },
  { n: "Monje", arma: "Puños", vida: 155, vn: 10, mana: 60, mn: 10, rv: 1.1, rm: 1.2, atk: 10, arm: 6, esc: 0, alc: 1.35, b: { arma: 1.1, escudo: 1.1, magia: 1.4 } }
];
if (CON7) VOC.push({ n: "Renacido", arma: "Garras", vida: 185, vn: 14, mana: 1, mn: 0, rv: 1.1, rm: 1, atk: 10, arm: 6, esc: 0, alc: 1.35, b: { arma: 1.1, escudo: 1.1, magia: 1.4 } });
var L5 = (h) => h.n / 5;
var alt = (h) => 1 + Math.max(0, h.n - 40) / 480;
var fis = (p, q) => (h, V) => [L5(h) + (h.arma[0] + (V.ha || 0) + V.atk) * p * alt(h), L5(h) + (h.arma[0] + (V.ha || 0) + V.atk) * q * alt(h)];
var mag = (x, y, z, w) => (h, V) => [(L5(h) + (h.magia[0] + (V.hm || 0)) * x + y) * (V.poder || 1), (L5(h) + (h.magia[0] + (V.hm || 0)) * z + w) * (V.poder || 1)];
var HECH = TOMOS(fis, mag);
for (const L2 of HECH) L2.sort((a, b) => a.niv - b.niv);
HECH.splice(4, 0, TOMO5(fis, mag));
HECH[4].push(...EQUI(mag)[4]);
HECH[4].sort((a, b) => a.niv - b.niv);
if (CON7) HECH.push(HECH[5].filter(UTIL).map((H) => ({ ...H, mana: 0 })));
if (true) {
  HECH[2].push({ id: "vortice", n: "Vórtice", mana: 320, niv: 45, cd: 7, alc: 6.2, rad: 4.4, t: "zona", f: mag(9, 96, 14, 166), aturde: 0.6, solo: 1, gr: 2, el: "muerte" });
  const P_ = PROPIOS(fis, mag), A_ = APOYOS((i, k) => (h) => [vmax(h, i) * k * 0.92, vmax(h, i) * k * 1.08], fis, mag);
  HECH.forEach((L2, i) => {
    const N_ = L2.filter((H) => H.id === "vortice" || H.b === "invoca" || UTIL(H));
    L2.length = 0;
    L2.push(...N_, ...P_[i], ...A_[i]);
    for (const H of L2) escalona(H, i, (v, n) => VOC[v].mana + VOC[v].mn * (n - 1));
    L2.sort((a, b) => a.niv - b.niv);
  });
}
var run = (x, y, z, w) => (h, V = {}) => [L5(h) + (h.magia[0] + (V.hm || 0)) * x + y, L5(h) + (h.magia[0] + (V.hm || 0)) * z + w];
var COS = [[0.55, 0.58], [0.7, 0.9], [0.7, 0.92], [0.7, 0.92], [0.76, 0.95], [0.6, 0.72], [1, 1]];
HECH.forEach((L2, i) => {
  for (const H of L2) {
    H.man0 = H.f && H.t !== "cura" ? Math.max(H.mana, H.t === "uno" ? 20 : 45) : H.mana;
    const [a, b] = COS[i], q = H.mana * (a + (b - a) * Math.min(1, H.niv / 150));
    H.mana = q < 60 ? Math.round(q) : Math.round(q / 5) * 5;
  }
});
var AJN = [1, 5, 10, 16, 23, 30, 40, 60, 80, 120, 160, 220, 300, 400, 500];
var AJV = globalThis.AJV_ || [[1.1, 1.067, 1.035, 1.004, 0.929, 0.893, 0.85, 1.215, 1.187, 1.03, 0.925, 1.318, 1.523, 1.574, 1.787], [1.1, 1.067, 1.035, 1.004, 0.974, 0.926, 0.869, 0.794, 0.797, 0.847, 0.847, 1.211, 1.482, 1.516, 1.768], [1.016, 1.571, 1.462, 1.471, 1.257, 1.194, 1.033, 0.949, 0.83, 0.814, 0.796, 0.96, 1.135, 1.158, 1.385], [1.062, 1.596, 1.33, 1.433, 1.192, 1.35, 1.185, 1.164, 1.026, 0.867, 0.764, 1.046, 1.056, 1.238, 1.379], [0.767, 0.761, 0.871, 0.871, 0.924, 0.852, 0.839, 0.86, 0.864, 0.85, 0.866, 1.109, 1.302, 1.423, 1.723], [1.034, 0.992, 0.952, 0.944, 0.957, 1.036, 0.935, 1.215, 1.187, 1.092, 0.971, 1.384, 1.523, 1.464, 1.644], [1.034, 0.992, 0.952, 0.944, 0.957, 1.036, 0.935, 1.215, 1.187, 1.092, 0.971, 1.384, 1.523, 1.464, 1.644]];
var ajuV = (i, n, T3 = AJV) => {
  const A = T3[i];
  if (n <= AJN[0]) return A[0];
  for (let k = 1; k < AJN.length; k++) if (n <= AJN[k]) {
    const u = Math.log(n / AJN[k - 1]) / Math.log(AJN[k] / AJN[k - 1]);
    return A[k - 1] + (A[k] - A[k - 1]) * u;
  }
  return A[A.length - 1];
};
var KNs = globalThis.KN_ || [[0.7, 0.56, 0.75, 0.9, 0.94, 0.9, 1.24, 0.82, 0.91, 1.16, 1.49, 1.28, 1.34, 1.29, 1.26], [0.82, 0.49, 0.6, 0.71, 0.87, 0.86, 1.07, 1.1, 1.25, 1.39, 1.29, 1.11, 1.04, 1.06, 1.04], [1.39, 0.2, 0.32, 0.4, 0.41, 0.53, 0.64, 0.71, 0.78, 0.86, 0.99, 1.04, 1.03, 0.93, 0.96], [1.19, 0.26, 0.42, 0.44, 0.58, 0.5, 0.54, 0.58, 0.53, 0.77, 0.89, 0.82, 0.92, 0.79, 0.76], [2, 0.8, 0.7, 0.87, 0.78, 0.91, 0.95, 0.89, 0.91, 1.04, 1.14, 1.19, 1.15, 1.03, 1.08], [1.71, 1.23, 1.35, 1.55, 1.51, 1.49, 1.62, 1.17, 1.19, 1.64, 1.99, 1.72, 1.78, 1.87, 1.81], [1.02, 1, 0.71, 0.76, 0.78, 0.89, 1.05, 0.94, 1.17, 1.44, 1.8, 1.63, 1.67, 1.64, 1.71]];
var POT = globalThis.POT_ || [[1, 1, 1, 1, 0.4, 0.816, 0.4, 1, 0.873, 0.961, 0.942, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 0.94, 1.055, 1.323, 1.7, 1.324, 1, 1, 1, 1], [1.097, 1, 1.002, 1.648, 0.58, 1.025, 0.434, 1.021, 0.858, 1.365, 1, 1, 1, 1, 1], [1.208, 1, 1.113, 1.7, 0.97, 1, 0.474, 1.079, 0.62, 1.014, 0.681, 1, 1, 1, 1], [1.015, 1.411, 1.7, 1.281, 1.7, 1.004, 1.093, 1.675, 1.199, 1.089, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]];
var tramo = (n) => {
  let k = 0;
  while (k < AJN.length - 1 && n > AJN[k]) k++;
  return k;
};
HECH.forEach((L2, i) => {
  for (const H of L2) if (H.f && H.t !== "cura") {
    const f = H.f, z = tramo(H.niv);
    H.f = (h, V) => {
      const q = ajuV(i, h.n) * (VOR5 ? Math.max(
        ajuV(i, h.n, KNs),
        /* que el basico no se desinfle al subir los primeros niveles */
        H.esc === 1 ? KNs[i][0] / (1 + 0.16 * (h.n - 1)) : 0
      ) : POT[i][z]);
      return f(h, V).map((x) => x * q);
    };
  }
});
var RUNAS = LISTA(run);
var HUECOS = VOR5 ? 13 : 14;
var ETA = [[8, 1.6], [20, 1], [100, 1], [300, 1.4], [500, 1.5]];
var etapaExp = (n) => {
  if (n <= 8) return 1.6;
  for (let i = 1; i < ETA.length; i++) if (n <= ETA[i][0]) {
    const [a, b] = ETA[i - 1], [c, d] = ETA[i];
    return b + (d - b) * (n - a) / (c - a);
  }
  return 1.5;
};
var expDe = (n) => Math.round((((n - 6) * n + 17) * n - 12) / 6 * 100);
var CADA = { arma: 50, escudo: 100 };
var pide = (k, niv, V) => k === "magia" ? 400 * Math.pow(V.b.magia, niv) : (V.dist && k === "arma" ? 30 : CADA[k]) * Math.pow(V.b[k], niv - 10);
var LL2 = "cenizas-heroes-1" + (globalThis.CZ ? CZ.suf : "");
var nuevo = (i) => ({ exp: 0, n: 1, v: VOC[i].vida, m: VOC[i].mana, arma: [10, 0], escudo: [10, 0], magia: [0, 0] });
var num = (x) => typeof x === "number" && isFinite(x) && x >= 0;
var bien = (h) => h && num(h.exp) && h.exp < 1e12 && ["arma", "escudo", "magia"].every((k) => Array.isArray(h[k]) && num(h[k][0]) && h[k][0] < 400 && num(h[k][1])) && num(h.v) && num(h.m);
var D2;
try {
  D2 = JSON.parse(localStorage.getItem(LL2));
} catch (e) {
}
D2 = VOC.map((_, i) => Array.isArray(D2) && bien(D2[i]) ? D2[i] : nuevo(i));
var arbM = (h, k, x) => h.arb && h.arb[k] ? Math.round(x * (1 + h.arb[k] * CUERPO[k].x / 100)) : x;
var vmax = (h, i) => arbM(h, "v", VOC[i].vida + VOC[i].vn * (h.n - 1));
var mmax = (h, i) => arbM(h, "m", VOC[i].mana + VOC[i].mn * (h.n - 1));
var nivel = (h) => {
  while (h.exp >= expDe(h.n + 1)) h.n++;
  while (h.n > 1 && h.exp < expDe(h.n)) h.n--;
};
var mudado = false;
D2.forEach((h) => {
  if (h.mp !== VM && Array.isArray(h.pos) && h.exp > 8e3) mudado = true;
  if (Array.isArray(h.pos) && h.mp !== VM) h.pos = muda(...h.pos);
  h.mp = VM;
});
D2.forEach((h, i) => {
  h.exp = Math.floor(h.exp);
  h.n = 1;
  nivel(h);
  h.v = Math.min(h.v, vmax(h, i));
  h.m = Math.min(h.m, mmax(h, i));
  if (h.v < 1) {
    h.v = vmax(h, i);
    h.m = mmax(h, i);
  }
});
D2.forEach((h, i) => {
  const ok = HECH[i].map((H) => H.id);
  if (typeof __DEMO__ !== "undefined" && __DEMO__) h.sab = [...ok];
  if (VOR5 && h.pv === 1) {
    if (Array.isArray(h.sab)) {
      for (const H of HECH[i]) if (H.esc === 2 && H.niv <= h.n && !h.sab.includes(H.id)) h.sab.push(H.id);
    }
    h.pv = 2;
  }
  if (VOR5 && !h.pv) {
    if (Array.isArray(h.sab)) {
      for (const H of HECH[i]) if (H.niv <= h.n && !H.nue && !h.sab.includes(H.id)) h.sab.push(H.id);
    }
    h.pv = 2;
    if (Array.isArray(h.barra)) {
      const r = h.barra.filter((k) => k && k[1] === "_" && !HECH[i].some((H) => H.id === k)).slice(0, 2);
      h.barra = Array(10).fill(null);
      h.barra.push(r[0] || null, r[1] || null);
    }
  }
  if (!h.tm && Array.isArray(h.sab)) {
    for (const H of HECH[i]) if (H.niv <= h.n && !H.nue && !h.sab.includes(H.id)) h.sab.push(H.id);
  }
  h.tm = 1;
  h.sab = Array.isArray(h.sab) ? h.sab.filter((x, j, a) => ok.includes(x) && a.indexOf(x) === j) : HECH[i].filter((H) => H.niv <= h.n && !H.nue).map((H) => H.id);
  for (const H of HECH[i]) if (H.niv <= 2 && !h.sab.includes(H.id)) h.sab.push(H.id);
  h.ad = Array.isArray(h.ad) ? h.ad.filter((x) => /^[0-6]-[01]$/.test(x)) : [];
});
var conoce = (i, H) => !!H.runa || D2[i].sab.includes(H.id);
var sola = (H) => VOR5 && ["luz", "busca", "prisag"].includes(H.b);
D2.forEach((h, i) => {
  const ok = [...HECH[i].filter((H) => conoce(i, H)), ...RUNAS].map((H) => H.id), corta = Array.isArray(h.barra) && h.barra.length < HUECOS;
  let b = Array.isArray(h.barra) ? h.barra.slice(0, HUECOS).map((x, j, a) => ok.includes(x) && a.indexOf(x) === j ? x : null) : [];
  while (b.length < HUECOS) b.push(null);
  if (!Array.isArray(h.barra)) HECH[i].filter((H) => H.niv <= h.n && conoce(i, H)).slice(0, HUECOS).forEach((H, j) => b[j] = H.id);
  if (corta) {
    for (const H of HECH[i]) if (H.niv <= h.n && conoce(i, H) && !b.includes(H.id)) {
      const k = b.indexOf(null);
      if (k >= 0) b[k] = H.id;
    }
  }
  if (VOR5) {
    const de2 = (k) => [...HECH[i], ...RUNAS].find((H) => H.id === k);
    for (const x of [...b]) if (x && de2(x) && de2(x).esc) {
      const z = hueco1(de2(x));
      if (!b[z] || !cabe(de2(b[z]), z)) b[z] = x;
    }
    b = b.map((x, n) => x && cabe(de2(x), n) ? x : null);
    for (const H of HECH[i]) if (H.niv <= h.n && !sola(H) && conoce(i, H) && !b.includes(H.id)) {
      const n = b.findIndex((x, n2) => !x && cabe(H, n2));
      if (n >= 0) b[n] = H.id;
    }
  }
  h.barra = b;
});
D2.forEach((h, i) => {
  const o = h.eq && typeof h.eq === "object" ? h.eq : null, q = {};
  for (const s of ["arma", "escudo", "casco", "torso", "botas", "amuleto", "anillo"]) {
    const x = o && o[s];
    q[s] = Array.isArray(x) && EQ[x[0]] && EQ[x[0]].s === s && EQ[x[0]].v.includes(i) ? [x[0], Math.max(0, Math.min(TOPE, x[1] | 0))] : null;
  }
  if (!q.arma) q.arma = [INICIO[i], 0];
  if (!o && i === 0) q.escudo = ["escudo", 0];
  h.eq = q;
  h.asc = Math.max(0, Math.min(2, h.asc | 0));
  h.ben = Math.max(0, Math.min(5, h.ben | 0));
});
var ASC = [{ rec: 1, dmg: 0, pier: 0.1 }, { rec: 1.4, dmg: 3, pier: 0.08, nv: 20, p: 2e4 }, { rec: 1.8, dmg: 7, pier: 0.06, nv: 200, p: 6e5 }];
var EST = [];
function ponArb(i, a) {
  const h = D2[i];
  h.arb = limpiaA(a, (k) => HECH[i].some((H) => H.id === k && H.f));
  for (const H of HECH[i]) {
    if (!H.f) continue;
    const r = rango(h.arb, H.id);
    if (!H.f0) {
      if (!r) continue;
      H.f0 = H.f;
      H.mana0 = H.mana;
      H.cd0 = H.cd;
    }
    H.f = r ? (...q) => H.f0(...q).map((x) => x * (1 + FUE[r])) : H.f0;
    H.mana = Math.round(H.mana0 * MAN[r]);
    H.cd = H.cd0 * ESP[r];
  }
  EST[i] = null;
}
D2.forEach((h, i) => ponArb(i, h.arb));
var AJB = globalThis.AJB_ || [[1.455, 2.168, 2.78, 3.066, 2.578, 2.335, 2.085, 1.77, 1.615, 1.396, 1.278, 1.174, 1.072, 1, 1], [2.02, 2.679, 3.138, 3.941, 3.315, 3.004, 2.683, 2.277, 2.083, 1.801, 1.648, 1.511, 1.378, 1.278, 1.209], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1.455, 2.168, 2.78, 3.066, 2.578, 2.335, 2.085, 1.77, 1.615, 1.396, 1.278, 1.174, 1.072, 1, 1], [1.455, 2.168, 2.78, 3.066, 2.578, 2.335, 2.085, 1.77, 1.615, 1.396, 1.278, 1.174, 1.072, 1, 1]];
var pierde = (n, asc, ben, al2) => ASC[asc || 0].pier * Math.min(1, Math.pow(28 / n, 2)) * (1 - 0.15 * ben) * (al2 ? 0.5 : 1);
var AJM = globalThis.AJM_ || [[1.09, 0.93, 0.87, 0.95, 1.11, 1.15, 1.15, 1.13], [1.15, 1.12, 1.15, 1.03, 0.88, 1.05, 1.11, 0.93], [0.94, 0.75, 0.63, 0.67, 0.77, 0.74, 0.68, 0.66], [0.95, 0.86, 0.92, 0.91, 0.71, 0.6, 0.6, 0.6], [1.15, 1.15, 1.07, 0.93, 0.74, 0.66, 0.6, 0.6], [0.9, 0.84, 0.7, 0.62, 0.79, 0.98, 0.87, 0.72], [1.04, 0.95, 1.3, 1.1, 1.24, 1.16, 1.07, 1.07]];

// ../g16/mercado.js
var FORJA = { 0: [0], 1: [0, 1], 2: [0], 3: [1], 4: [0], 5: [1], 6: [2], 7: [0], 8: [1], 9: [1], 10: [2], 11: [2], 12: [2], 13: [2], 14: [2] };
var SENC = [null, 0, 1, 2, 4, 7];
var PAGAN = { 3: [2, 13], 4: [3, 14], 5: [11, 1], 6: [7, 14], 7: [9, 4], 8: [10, 12], 9: [0, 6], 10: [3, 5], 11: [2, 10], 12: [11, 13] };
var sencillo = (k) => EQ[k].fam === void 0 && EQ[k].tal === void 0;
var TALEN = [[null, 0, 1, 2], [null, 0, 1, 2, 4], [1, 2, 4, 5, 7], [4, 5, 7, 8], [3, 5, 6, 8, 9], [3, 6, 9, 10], [3, 9, 10, 13], [6, 7, 10, 13], [7, 11, 13, 14], [11, 12, 14], [12, 13, 14], [6, 11, 12, 13], [12, 13, 14]];
var vendeAqui = (k, c) => {
  const e = EQ[k];
  return !!e.p && (e.tal !== void 0 ? TALEN[e.tal].includes(c) : sencillo(k) ? SENC.includes(c) : c !== null && (FORJA[c] || []).includes(e.fam));
};
var pagan = (k) => PAGAN[EQ[k] && EQ[k].fam] || null;
var precioDe = (k, m, c) => {
  const p = pagan(k), x = venta(k) + (m ? Math.round((EQ[k].tal !== void 0 ? EQ[k].p * 0.025 : (EQ[k].p || 900) * 0.12) * Math.min(m, 5)) : 0);
  return p && !p.includes(c) ? Math.round(x * 0.45) : x;
};
var LEJ = { S: [5, 6, 8, 10, 11, 12, 13, 14], R: [6, 10, 11, 13, 14] };
var frascoAqui = (k, c) => {
  const z = k.slice(-1);
  return z === "U" ? c !== null : LEJ[z] && POCION[k].nv >= 100 ? LEJ[z].includes(c) : true;
};
var FALTA = { 0: ["piel", "colmillo"], 1: ["pelot", "seda"], 2: ["flechae", "hueso"], 3: ["nucleog", "cuerno"], 4: ["pelot", "piel"], 5: ["ron", "perla"], 6: ["escamal", "seda"], 7: ["aguijon", "escamad"], 8: ["nucleog", "venda"], 9: ["colmilloo", "cuerno"], 10: ["cuernod", "ron"], 11: ["flechae", "venda"], 12: ["escamal", "aguijon"], 13: ["perla", "escamad"], 14: ["cuernod", "colmilloo"] };
var falta = (c) => c === null ? [] : FALTA[c] || [];
var pagaAqui = (k, c) => Math.round(PAGA[k] * (falta(c).includes(k) ? 1.4 : 1));

// ../g16/maestros.js
var DONDE = Array(7).fill("en el Salón de los Héroes, al sur del pueblo");
var precioH = (H) => H.gra ? 0 : Math.round(Math.pow(H.niv, 1.7) * 1.4) * 10;

// ../g16/mis-mundo.js
var MISM = [
  { "id": "valdoria_h", "de": "Dorn", "nv": 6, "n": "Los caminos de la capital", "ofr": "Forjo espadas para la guardia y los bandidos me roban el carro antes de entregarlas. Sal por la puerta y hazles pagar el viaje.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "m": ["bandido", "ballestero"], "k": 20, "x": "Bandidos de los llanos", "d": "Llanos de Valdoria, cerca de Valdoria", "en": [1760, 900] }], "exp": 1450, "oro": 900, "da": [["vidaG", 4], ["manaG", 4]] },
  { "id": "valdoria_t", "de": "Isolda", "nv": 20, "n": "Pelo contra el frío", "ofr": "El pelo de trol apesta, pero no hay manta que abrigue más. Tráeme ocho mechones y no preguntes cómo lo lavo.", "vas": "Aún falta. Se nota en el aire.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "t": "pelot", "k": 8, "d": "Lo sueltan los troles y yetis. Busca en Colinas Viejas", "en": [1860, 800] }], "exp": 12100, "oro": 3080, "da": [["manaG", 4]] },
  { "id": "valdoria_p", "de": "Padre Anselmo", "nv": 22, "n": "El camposanto que nadie cuida", "ofr": "Al este hay tumbas sin nombre y muertos sin descanso. Dales lo que yo no puedo darles desde aquí.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "m": ["esqueleto", "quemado", "acolito"], "k": 25, "x": "Muertos del camposanto", "d": "Camposanto Olvidado", "en": [1870, 980] }], "exp": 17300, "oro": 3700, "da": [["vidaG", 4], ["manaG", 4]] },
  { "id": "valdoria_j", "de": "Aldara", "nv": 10, "tras": "valdoria_h", "n": "El túnel bajo la muralla", "ofr": "Al norte hay una caverna que no sale en los mapas del rey. Algo manda ahí abajo, y mis alumnos ya no quieren ir. ¿Vas tú?", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "m": ["jefe_0"], "k": 1, "x": "Garrok el Hediondo", "d": "Cueva en Llanos de Valdoria", "en": [1856, 856.25] }], "exp": 3200, "oro": 2240, "da": [["vidaG", 4], ["manaG", 4], ["runaB", 10]] },
  { "id": "valdoria_m", "de": "Godric", "a": "Emeric", "nv": 8, "n": "Correo para Lirien", "ofr": "Lleva esta carta sellada a mi colega de Lirien. Se llama Emeric y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Emeric está en Lirien, a la izquierda del templo.", "fin": "¿De Godric? Sellado y sin abrir. Bienvenido a Lirien.", "obj": [{ "h": "Emeric", "x": "Hablar con Emeric en Lirien", "d": "Lirien, plaza", "en": [1633, 1242.4] }], "exp": 1100, "oro": 1400, "da": [] },
  { "id": "lirien_h", "de": "Wulfric", "nv": 18, "n": "Leña con sorpresa", "ofr": "Mi horno come pino, y el pinar se come a mis leñadores. Límpialo antes de que me quede sin carbón ni primos.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "m": ["trol", "arana"], "k": 20, "x": "Troles y arañas del pinar", "d": "Pinar de Lirien, cerca de Lirien", "en": [1780, 1270] }], "exp": 9e3, "oro": 2240, "da": [["vidaG", 4], ["manaG", 4]] },
  { "id": "lirien_t", "de": "Marga", "nv": 28, "n": "Cuernos para la reina", "ofr": "La reina quiere copas de cuerno para su fiesta. Los minotauros del norte tienen dos cada uno. Tú verás.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "t": "cuerno", "k": 6, "d": "Lo sueltan los minotauros. Busca en Montes del Norte", "en": [1560, 1310] }], "exp": 22500, "oro": 4200, "da": [["manaG", 4]] },
  { "id": "lirien_p", "de": "Madre Irina", "nv": 16, "n": "El robledal que sangra", "ofr": "Cruzar el robledal era un paseo. Ahora es una plegaria. Hazlo seguro y rezaré por ti gratis.", "vas": "Sigo esperando buenas noticias.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "m": ["lobo", "ballestero", "arana"], "k": 25, "x": "Amenazas del Robledal Rojo", "d": "Robledal Rojo", "en": [1560, 1080] }], "exp": 9700, "oro": 2770, "da": [["vidaG", 4], ["manaG", 4]] },
  { "id": "lirien_j", "de": "Sylvana", "nv": 24, "tras": "lirien_h", "n": "Bajo los campos de Lirien", "ofr": "Tres alumnos entraron en una cueva al este y volvió uno, sin hablar. Aprende de su silencio y termina lo que empezaron.", "vas": "No bajes solo si no estás seguro.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "m": ["jefe_26"], "k": 1, "x": "Garrok el Hediondo, el Ciego", "d": "Cueva en Campos de Lirien", "en": [1684, 1179.25] }], "exp": 33800, "oro": 7280, "da": [["vidaG", 4], ["manaG", 4], ["runaB", 10]] },
  { "id": "lirien_m", "de": "Emeric", "a": "Thrain", "nv": 20, "n": "Correo para Khazgar", "ofr": "Hay una letra de cambio que debe llegar a Khazgar. Se llama Thrain y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Thrain está en Khazgar, a la izquierda del templo.", "fin": "¿De Emeric? Sellado y sin abrir. Bienvenido a Khazgar.", "obj": [{ "h": "Thrain", "x": "Hablar con Thrain en Khazgar", "d": "Khazgar, plaza", "en": [1948, 1012.4] }], "exp": 7e3, "oro": 3500, "da": [] },
  { "id": "khazgar_h", "de": "Balin", "nv": 30, "n": "Vergüenza de barba", "ofr": "Son enanos, sí. Y cobran peaje a otros enanos. En mi casa eso se arregla con un martillo, pero me falla la espalda.", "vas": "No bajes solo si no estás seguro.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "m": ["enanomalo"], "k": 20, "x": "Enanos renegados", "d": "Montes de Khazgar, cerca de Khazgar", "en": [1955, 1010] }], "exp": 23050, "oro": 3580, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "khazgar_t", "de": "Petra", "nv": 30, "n": "Mangos que no se rompen", "ofr": "El cuerno de minotauro hace mangos eternos. Tráeme diez y la mina entera te recordará el nombre.", "vas": "El camino es largo; vuelve entero.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "t": "cuerno", "k": 10, "d": "Lo sueltan los minotauros. Busca en Montes de Khazgar", "en": [1955, 1010] }], "exp": 25600, "oro": 4480, "da": [["manaG", 10]] },
  { "id": "khazgar_p", "de": "Padre Dorim", "nv": 38, "n": "El paso cerrado", "ofr": "Los peregrinos rodean el Paso Quebrado y tardan una semana más. Ábrelo, y que la piedra te sostenga.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "m": ["orco", "minotauro"], "k": 25, "x": "Orcos y minotauros del paso", "d": "Paso Quebrado", "en": [2100, 1050] }], "exp": 48e3, "oro": 6160, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "khazgar_j", "de": "Durgan", "nv": 42, "tras": "khazgar_h", "n": "La veta prohibida", "ofr": "Cavamos demasiado hondo, como siempre. Lo que despertó ahí abajo ya tiene trono. Quítaselo.", "vas": "Aún falta. Se nota en el aire.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "m": ["jefe_47"], "k": 1, "x": "Garrok el Hediondo, el Eterno", "d": "Cueva en Montes de Khazgar", "en": [2029, 980.25] }], "exp": 96800, "oro": 12320, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "khazgar_m", "de": "Thrain", "a": "Elion", "nv": 23, "n": "Correo para Aelunor", "ofr": "El correo no se atreve a cruzar. ¿Llevas esto a Aelunor? Se llama Elion y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Elion está en Aelunor, a la izquierda del templo.", "fin": "¿De Thrain? Sellado y sin abrir. Bienvenido a Aelunor.", "obj": [{ "h": "Elion", "x": "Hablar con Elion en Aelunor", "d": "Aelunor, plaza", "en": [2013, 1201.4] }], "exp": 9250, "oro": 4030, "da": [] },
  { "id": "aelunor_h", "de": "Faelar", "nv": 24, "n": "Los que olvidaron el canto", "ofr": "Eran de los nuestros. Ahora disparan a todo lo que respira. Devuélveles el silencio.", "vas": "Aún falta. Se nota en el aire.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "m": ["elfo"], "k": 20, "x": "Elfos salvajes", "d": "Bosque de Aelunor, cerca de Aelunor", "en": [2020, 1200] }], "exp": 15200, "oro": 2910, "da": [["vidaG", 4], ["manaG", 4]] },
  { "id": "aelunor_t", "de": "Lucía", "nv": 28, "n": "Flechas con memoria", "ofr": "Las flechas de los salvajes son buenas flechas en malas manos. Tráelas de vuelta y las bendecimos.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "t": "flechae", "k": 10, "d": "Lo sueltan los elfos salvajes. Busca en Hojas Doradas", "en": [2130, 1290] }], "exp": 22500, "oro": 4200, "da": [["manaG", 4]] },
  { "id": "aelunor_p", "de": "Sílfide Naia", "nv": 32, "n": "La caída de Aldor", "ofr": "Aldor cayó hace mil lunas y sus soldados siguen de guardia. Diles que ya pueden irse.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["esqueleto", "caido", "acolito"], "k": 25, "x": "Muertos de Aldor", "d": "Ruinas de Aldor", "en": [1860, 1180] }], "exp": 34700, "oro": 5240, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "aelunor_j", "de": "Ithiel", "nv": 30, "tras": "aelunor_h", "n": "Raíces enfermas", "ofr": "Hay una madriguera al borde del bosque y los árboles cercanos se están secando. La madre de todo eso vive al fondo.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "m": ["jefe_49"], "k": 1, "x": "Reina Tejedora, el Traidor", "d": "Madriguera en Bosque de Aelunor, piso 2", "en": [2003, 1288.25] }], "exp": 51200, "oro": 8960, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "aelunor_m", "de": "Elion", "a": "Vermeer", "nv": 21, "n": "Correo para Vadoscuro", "ofr": "Lleva esta carta sellada a mi colega de Vadoscuro. Se llama Vermeer y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Vermeer está en Vadoscuro, a la izquierda del templo.", "fin": "¿De Elion? Sellado y sin abrir. Bienvenido a Vadoscuro.", "obj": [{ "h": "Vermeer", "x": "Hablar con Vermeer en Vadoscuro", "d": "Vadoscuro, plaza", "en": [2093, 851.4] }], "exp": 7700, "oro": 3680, "da": [] },
  { "id": "vadoscuro_h", "de": "Hobb", "nv": 26, "n": "Escamas en el puente", "ofr": "Hobb no se queja, pero me están robando los clavos del puente. Un pueblo sobre un pantano sin clavos es un pantano.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "m": ["lagarto"], "k": 22, "x": "Hombres lagarto", "d": "Pantano de Vadoscuro, cerca de Vadoscuro", "en": [2100, 850] }], "exp": 17650, "oro": 3140, "da": [["vidaG", 4], ["manaG", 4]] },
  { "id": "vadoscuro_t", "de": "Fátima", "nv": 40, "n": "Botas para el barro", "ofr": "Con piel de lagarto hago botas que no se pudren. Todo el pueblo las quiere. Tráeme ocho pieles.", "vas": "Sigo esperando buenas noticias.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "t": "escamal", "k": 8, "d": "Lo sueltan los hombres lagarto. Busca en Ciénaga Honda", "en": [2230, 790] }], "exp": 44100, "oro": 5880, "da": [["manaG", 10]] },
  { "id": "vadoscuro_p", "de": "Fray Lodo", "nv": 40, "n": "Voces en la niebla", "ofr": "De noche cantan desde la ciénaga, y la gente se levanta dormida y camina. Haz que se callen.", "vas": "No bajes solo si no estás seguro.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "m": ["lagarto", "ahogado", "cantor"], "k": 25, "x": "Criaturas de la ciénaga", "d": "Ciénaga Honda", "en": [2230, 790] }], "exp": 52900, "oro": 6470, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "vadoscuro_j", "de": "Morwen", "nv": 38, "tras": "vadoscuro_h", "n": "Lo que incuba la ciénaga", "ofr": "Los huevos aparecieron en primavera. Son del tamaño de un barril. Encuentra a la que los puso.", "vas": "El camino es largo; vuelve entero.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "m": ["jefe_68"], "k": 1, "x": "Ferum, señor del túnel, Sangre Fría", "d": "Caverna en Pantano de Vadoscuro", "en": [2060, 770.25] }], "exp": 8e4, "oro": 11200, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "vadoscuro_m", "de": "Vermeer", "a": "Nasir", "nv": 26, "n": "Correo para Dar-Zahir", "ofr": "Hay una letra de cambio que debe llegar a Dar-Zahir. Se llama Nasir y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Nasir está en Dar-Zahir, a la izquierda del templo.", "fin": "¿De Vermeer? Sellado y sin abrir. Bienvenido a Dar-Zahir.", "obj": [{ "h": "Nasir", "x": "Hablar con Nasir en Dar-Zahir", "d": "Dar-Zahir, plaza", "en": [1217, 910.4] }], "exp": 11850, "oro": 4550, "da": [] },
  { "id": "darzahir_h", "de": "Karim", "nv": 34, "n": "La caravana de las especias", "ofr": "Tres caravanas este mes. Tres. Yo hago cimitarras, no milagros. Haz tú el milagro.", "vas": "El camino es largo; vuelve entero.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["bandidoa"], "k": 22, "x": "Ladrones del desierto", "d": "Arenas de Dar-Zahir, cerca de Dar-Zahir", "en": [1224, 910] }], "exp": 29150, "oro": 4030, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "darzahir_t", "de": "Neferet", "nv": 34, "n": "Veneno que cura", "ofr": "Una gota de aguijón mata; media gota quita la fiebre. Yo sé medir. Tú tráeme los aguijones.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "t": "aguijon", "k": 8, "d": "Lo sueltan los escorpiones. Busca en Arenas de Dar-Zahir", "en": [1224, 910] }], "exp": 32400, "oro": 5040, "da": [["manaG", 10]] },
  { "id": "darzahir_p", "de": "Imán Yusuf", "nv": 46, "n": "Rojo sobre rojo", "ofr": "En el cañón la piedra es roja y ya no sabemos si es la piedra. Límpialo, viajero.", "vas": "Aún falta. Se nota en el aire.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "m": ["escorpion", "minotauro", "orco"], "k": 28, "x": "Bestias del cañón", "d": "Cañón Escarlata", "en": [1134, 1e3] }], "exp": 69100, "oro": 7390, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "darzahir_j", "de": "Zoraida", "nv": 57, "tras": "darzahir_h", "n": "La tumba abierta", "ofr": "El viento destapó una tumba y algo salió a cerrarla por dentro. Mis mapas dicen que ahí descansa un rey. Ya no descansa.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "m": ["jefe_87"], "k": 1, "x": "Garrok el Hediondo, el Eterno", "d": "Cueva en Arenas de Dar-Zahir", "en": [1186, 965.25] }], "exp": 174050, "oro": 16520, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "darzahir_m", "de": "Nasir", "a": "Ptolem", "nv": 37, "n": "Correo para Sekhara", "ofr": "El correo no se atreve a cruzar. ¿Llevas esto a Sekhara? Se llama Ptolem y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Ptolem está en Sekhara, a la izquierda del templo.", "fin": "¿De Nasir? Sellado y sin abrir. Bienvenido a Sekhara.", "obj": [{ "h": "Ptolem", "x": "Hablar con Ptolem en Sekhara", "d": "Sekhara, plaza", "en": [2358, 1819.4] }], "exp": 23950, "oro": 6480, "da": [] },
  { "id": "sekhara_h", "de": "Menkaura", "nv": 48, "n": "Los que no pagan entierro", "ofr": "Trabajo el bronce para los vivos y los muertos me lo roban para la otra vida. Que se lo ganen.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "m": ["momia", "escarabajo"], "k": 25, "x": "Momias y escarabajos", "d": "Desierto de Sekhara, cerca de Sekhara", "en": [2365, 1812] }], "exp": 56250, "oro": 5600, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "sekhara_t", "de": "Brígida", "nv": 68, "n": "Lino de mil años", "ofr": "La venda antigua no arde ni se pudre. Con diez hago mortajas nuevas para muertos decentes.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "t": "venda", "k": 10, "d": "Lo sueltan las momias. Busca en Valle de los Reyes", "en": [2465, 1902] }], "exp": 122500, "oro": 9800, "da": [["manaG", 15], ["r_fin", 5]] },
  { "id": "sekhara_p", "de": "Sumo Khafen", "nv": 68, "n": "Custodios sin rey", "ofr": "La guardia del faraón juró proteger el valle hasta el final. Hazles saber que el final llegó.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "m": ["momia", "caidoa", "escarabajo"], "k": 28, "x": "Guardias del valle", "d": "Valle de los Reyes", "en": [2465, 1902] }], "exp": 147e3, "oro": 10780, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5]] },
  { "id": "sekhara_j", "de": "Imhotar", "nv": 76, "tras": "sekhara_h", "n": "El sueño del faraón", "ofr": "Tres pisos bajo la arena duerme quien no debía despertar. Ya mueve los labios. Baja antes de que termine la frase.", "vas": "Sigo esperando buenas noticias.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["jefe_100"], "k": 1, "x": "Anubet, el Pesador", "d": "Tumba en Desierto de Sekhara, piso 3", "en": [2476, 1802.25] }], "exp": 304200, "oro": 21840, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5], ["runaB", 10]] },
  { "id": "sekhara_m", "de": "Ptolem", "a": "Morgan", "nv": 34, "n": "Correo para Bahía Corsaria", "ofr": "Lleva esta carta sellada a mi colega de Bahía Corsaria. Se llama Morgan y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Morgan está en Bahía Corsaria, a la izquierda del templo.", "fin": "¿De Ptolem? Sellado y sin abrir. Bienvenido a Bahía Corsaria.", "obj": [{ "h": "Morgan", "x": "Hablar con Morgan en Bahía Corsaria", "d": "Bahía Corsaria, plaza", "en": [1195, 261.4] }], "exp": 20250, "oro": 5950, "da": [] },
  { "id": "edrath_h", "de": "Rolan", "nv": 34, "n": "Prueba de escudero", "ofr": "Todo caballero de la isla empezó limpiando el bosque del sur. Veinticinco, y te enseño el nudo secreto de la vaina.", "vas": "Sigo esperando buenas noticias.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "m": ["orco", "trol"], "k": 25, "x": "Orcos y troles", "d": "Bosque de Edrath, cerca de Edrath", "en": [2695, 1440] }], "exp": 29150, "oro": 4030, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "edrath_t", "de": "Yara", "nv": 34, "n": "Trofeos de la academia", "ofr": "La academia paga por colmillos de orco. Los cuelgan en el comedor. Sí, donde comen.", "vas": "No bajes solo si no estás seguro.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "t": "colmilloo", "k": 8, "d": "Lo sueltan los orcos. Busca en Bosque de Edrath", "en": [2695, 1440] }], "exp": 32400, "oro": 5040, "da": [["manaG", 10]] },
  { "id": "edrath_p", "de": "Madre Elena", "nv": 50, "n": "Pasos que tiran campanas", "ofr": "Cuando los cíclopes caminan, la campana del templo suena sola. Quisiera elegir yo la hora.", "vas": "El camino es largo; vuelve entero.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "m": ["ciclope", "minotauro"], "k": 28, "x": "Gigantes de los montes", "d": "Montes de Edrath", "en": [2895, 1450] }], "exp": 81100, "oro": 8010, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "edrath_j", "de": "Lancel", "nv": 42, "tras": "edrath_h", "n": "El reto de la montaña", "ofr": "La orden mandó a cinco caballeros a esa caverna. Volvieron los caballos. Demuestra que no eres un caballo.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "m": ["jefe_183"], "k": 1, "x": "Garrok el Hediondo, Dos Coronas", "d": "Cueva en Prados de Edrath", "en": [2711, 1287.25] }], "exp": 96800, "oro": 12320, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "edrath_m", "de": "Alaric", "a": "Alaric", "nv": 30, "n": "Correo para Edrath", "ofr": "Hay una letra de cambio que debe llegar a Edrath. Se llama Alaric y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Alaric está en Edrath, a la izquierda del templo.", "fin": "¿De Alaric? Sellado y sin abrir. Bienvenido a Edrath.", "obj": [{ "h": "Alaric", "x": "Hablar con Alaric en Edrath", "d": "Edrath, plaza", "en": [2788, 1340.4] }], "exp": 15750, "oro": 5250, "da": [] },
  { "id": "puertoselva_h", "de": "Tupak", "nv": 36, "n": "Ojos amarillos", "ofr": "No le temo a lo que ruge. Le temo a lo que no hace ruido. Quítame veinticinco de encima.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "m": ["pantera"], "k": 25, "x": "Panteras negras", "d": "Selva de Puerto Selva, cerca de Puerto Selva", "en": [1995, 1772] }], "exp": 32500, "oro": 4260, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "puertoselva_t", "de": "Coral", "nv": 36, "n": "Canoas de escama", "ofr": "La canoa forrada en lagarto pasa sobre las pirañas y ellas ni se enteran. Diez pieles y te presto una.", "vas": "Aún falta. Se nota en el aire.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "t": "escamal", "k": 10, "d": "Lo sueltan los hombres lagarto. Busca en Selva de Puerto Selva", "en": [1995, 1772] }], "exp": 36100, "oro": 5320, "da": [["manaG", 10]] },
  { "id": "puertoselva_p", "de": "Chamán Tau", "nv": 56, "n": "Donde no entra la luz", "ofr": "Mi abuelo cruzó la Selva Profunda cantando. Ya nadie canta ahí. Haz lugar para una canción.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "m": ["pantera", "lagartom", "arana"], "k": 28, "x": "Bestias de la selva profunda", "d": "Selva Profunda", "en": [2105, 1882] }], "exp": 100900, "oro": 8930, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "puertoselva_j", "de": "Itzel", "nv": 48, "tras": "puertoselva_h", "n": "El corazón de la maleza", "ofr": "La selva late. Pon la mano en el suelo. ¿Lo sientes? Hay algo abajo que marca el ritmo. Páralo.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "m": ["jefe_119"], "k": 1, "x": "Reina Tejedora, el Traidor", "d": "Madriguera en Selva de Puerto Selva, piso 2", "en": [1982, 1856.25] }], "exp": 125e3, "oro": 14e3, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "puertoselva_m", "de": "Kuno", "a": "Godric", "nv": 17, "n": "Correo para Valdoria", "ofr": "El correo no se atreve a cruzar. ¿Llevas esto a Valdoria? Se llama Godric y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Godric está en Valdoria, a la izquierda del templo.", "fin": "¿De Kuno? Sellado y sin abrir. Bienvenido a Valdoria.", "obj": [{ "h": "Godric", "x": "Hablar con Godric en Valdoria", "d": "Valdoria, plaza", "en": [1753, 903.8] }], "exp": 5050, "oro": 2980, "da": [] },
  { "id": "corsaria_h", "de": "Ancla", "nv": 28, "n": "Deudas de taberna", "ofr": "Les arreglé cuarenta sables a crédito. Se acabó el crédito. Cóbrales tú, a tu manera.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "m": ["pirata"], "k": 25, "x": "Piratas", "d": "Isla Corsaria, cerca de Bahía Corsaria", "en": [1202, 264] }], "exp": 20250, "oro": 3360, "da": [["vidaG", 4], ["manaG", 4]] },
  { "id": "corsaria_t", "de": "Hilda", "nv": 28, "n": "Ron del que no pregunta", "ofr": "Los piratas llevan mi ron en el cinto sin haberlo pagado. Ocho botellas y brindamos.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "t": "ron", "k": 8, "d": "Lo sueltan los piratas. Busca en Isla Corsaria", "en": [1202, 264] }], "exp": 22500, "oro": 4200, "da": [["manaG", 4]] },
  { "id": "corsaria_p", "de": "Padre Ron", "nv": 42, "n": "La tripulación que no bajó", "ofr": "Naufragaron hace un siglo y todavía reman. Diles que la guardia terminó.", "vas": "Sigo esperando buenas noticias.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "m": ["pirata", "esqueleto"], "k": 28, "x": "Malditos del cayo", "d": "Cayo Calavera", "en": [1197, 96] }], "exp": 58100, "oro": 6780, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "corsaria_j", "de": "Bruna", "nv": 34, "tras": "corsaria_h", "n": "El tesoro que muerde", "ofr": "El mapa era verdadero, el cofre también. Lo que nadie dijo es quién lo cuida. Ve a presentarte.", "vas": "No bajes solo si no estás seguro.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "m": ["jefe_134"], "k": 1, "x": "Ferum, señor del túnel, el Hambriento", "d": "Caverna en Isla Corsaria, piso 2", "en": [1144, 223.25] }], "exp": 64800, "oro": 10080, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "corsaria_m", "de": "Morgan", "a": "Kuno", "nv": 28, "n": "Correo para Puerto Selva", "ofr": "Lleva esta carta sellada a mi colega de Puerto Selva. Se llama Kuno y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Kuno está en Puerto Selva, a la izquierda del templo.", "fin": "¿De Morgan? Sellado y sin abrir. Bienvenido a Puerto Selva.", "obj": [{ "h": "Kuno", "x": "Hablar con Kuno en Puerto Selva", "d": "Puerto Selva, plaza", "en": [1968, 1756.4] }], "exp": 13700, "oro": 4900, "da": [] },
  { "id": "skarnheim_h", "de": "Bjarni", "nv": 42, "n": "Hachas sin dueño", "ofr": "Los clanes del hielo no comercian: toman. Toma tú también, a ver qué les parece.", "vas": "No bajes solo si no estás seguro.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "m": ["barbaro"], "k": 25, "x": "Bárbaros del hielo", "d": "Tundra de Skarnheim, cerca de Skarnheim", "en": [1800, 444] }], "exp": 43550, "oro": 4930, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "skarnheim_t", "de": "Oriana", "nv": 54, "n": "Abrigo de yeti", "ofr": "El yeti deja mechones cuando pelea. Déjalo pelear, y tráeme doce para el invierno, que aquí dura once meses.", "vas": "El camino es largo; vuelve entero.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "t": "pelot", "k": 12, "d": "Lo sueltan los troles y yetis. Busca en Bosque Blanco", "en": [1930, 494] }], "exp": 78400, "oro": 7840, "da": [["manaG", 10]] },
  { "id": "skarnheim_p", "de": "Völva Sigrun", "nv": 70, "n": "Lo que camina sin aliento", "ofr": "No dejan huella ni vapor. Las abuelas dicen que son los que no quisieron morir de frío. Ayúdalos.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "m": ["yeti", "golemh", "lobob"], "k": 30, "x": "Hijos del glaciar", "d": "Glaciar Eterno", "en": [1640, 494] }], "exp": 155500, "oro": 11090, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5]] },
  { "id": "skarnheim_j", "de": "Hakon", "nv": 61, "tras": "skarnheim_h", "n": "El corazón del glaciar", "ofr": "Bajo el hielo hay tres pisos y un latido. El fuego de la plaza baja cada vez que suena. Apágalo tú primero.", "vas": "Aún falta. Se nota en el aire.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "m": ["jefe_155"], "k": 1, "x": "Corazón de Escarcha, Mano Rota", "d": "Gruta helada en Tundra de Skarnheim, piso 3", "en": [1915, 399.25] }], "exp": 198450, "oro": 17640, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5], ["runaB", 10]] },
  { "id": "skarnheim_m", "de": "Ulf", "a": "Barrena", "nv": 46, "n": "Correo para Minaferro", "ofr": "Hay una letra de cambio que debe llegar a Minaferro. Se llama Barrena y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Barrena está en Minaferro, a la izquierda del templo.", "fin": "¿De Ulf? Sellado y sin abrir. Bienvenido a Minaferro.", "obj": [{ "h": "Barrena", "x": "Hablar con Barrena en Minaferro", "d": "Minaferro, plaza", "en": [2678, 435.4] }], "exp": 37050, "oro": 8050, "da": [] },
  { "id": "yelmar_h", "de": "Engranes", "nv": 76, "n": "Vecinos de antes", "ofr": "Ahí vivía mi hermana. Lo que hay ahora en su casa no es mi hermana. Haz lo que yo no pude.", "vas": "Aún falta. Se nota en el aire.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "m": ["mutante", "golem"], "k": 28, "x": "Engendros de los barrios", "d": "Barrios de Yelmar, cerca de Yelmar", "en": [1230, 1760] }], "exp": 136900, "oro": 8740, "da": [["vidaG", 12], ["manaG", 15]] },
  { "id": "yelmar_t", "de": "Rosca", "nv": 76, "n": "Lámparas para la ruina", "ofr": "El núcleo de un gólem alumbra cien años. Con ocho enciendo la calle mayor otra vez.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "t": "nucleog", "k": 8, "d": "Lo sueltan los gólems y gárgolas. Busca en Barrios de Yelmar", "en": [1230, 1760] }], "exp": 152100, "oro": 10920, "da": [["manaG", 15], ["r_fin", 5]] },
  { "id": "yelmar_p", "de": "Padre Gris", "nv": 84, "n": "El agua que cambia", "ofr": "Quien bebe de esa agua cambia. Quien cambia vuelve con sed. Rompe el círculo.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["mutante", "lagartom", "ahogado"], "k": 30, "x": "Aberraciones de la ciénaga", "d": "Ciénaga de Yelmar", "en": [1310, 1840] }], "exp": 221900, "oro": 13240, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5]] },
  { "id": "yelmar_j", "de": "Nocturna", "nv": 178, "tras": "yelmar_h", "n": "La sala del consejo", "ofr": "El consejo de Yelmar no huyó: se encerró. Tres pisos abajo sigue la reunión. Ciérrala.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "m": ["jefe_251"], "k": 1, "x": "El Archivista Ahogado", "d": "Academia Sumergida de Yelmar en Barrios de Yelmar, piso 3", "en": [1288, 1679.25] }], "exp": 162e4, "oro": 50400, "da": [["vidaG", 15], ["manaG", 20], ["r_fin", 10], ["runaB", 10]] },
  { "id": "yelmar_m", "de": "Silas", "a": "Rashad", "nv": 60, "n": "Correo para Issara", "ofr": "El correo no se atreve a cruzar. ¿Llevas esto a Issara? Se llama Rashad y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Rashad está en Issara, a la izquierda del templo.", "fin": "¿De Silas? Sellado y sin abrir. Bienvenido a Issara.", "obj": [{ "h": "Rashad", "x": "Hablar con Rashad en Issara", "d": "Issara, plaza", "en": [2513, 815.4] }], "exp": 63e3, "oro": 10500, "da": [] },
  { "id": "minaferro_h", "de": "Pico Viejo", "nv": 58, "n": "Tambores al amanecer", "ofr": "Cada amanecer suenan más cerca los tambores. Yo tengo doce mineros y once picos. Ayúdanos.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "m": ["orco", "orcoch"], "k": 28, "x": "Orcos de la estepa", "d": "Estepa de Minaferro, cerca de Minaferro", "en": [2705, 432] }], "exp": 81e3, "oro": 6720, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "minaferro_t", "de": "Clotilde", "nv": 70, "n": "Dientes por dinamita", "ofr": "Los goblins del norte cambian pólvora por colmillos de orco. Doce colmillos y abrimos la veta.", "vas": "Sigo esperando buenas noticias.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "t": "colmilloo", "k": 12, "d": "Lo sueltan los orcos. Busca en Cañada Roja", "en": [2575, 322] }], "exp": 129600, "oro": 10080, "da": [["manaG", 15], ["r_fin", 5]] },
  { "id": "minaferro_p", "de": "Padre Pico", "nv": 93, "n": "Humo en la montaña", "ofr": "Yo rezo contra el fuego y el fuego se ríe. Tal vez tu acero le haga menos gracia.", "vas": "No bajes solo si no estás seguro.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "m": ["dragon", "dragoncito", "demoniete"], "k": 30, "x": "Dragones y diablillos", "d": "Montes de Dragón", "en": [2825, 522] }], "exp": 270750, "oro": 14630, "da": [["vidaG", 15], ["manaG", 20], ["r_fin", 10]] },
  { "id": "minaferro_j", "de": "Gretchen", "nv": 105, "tras": "minaferro_h", "n": "La galería cuatro", "ofr": "La galería cuatro no se derrumbó: la cerraron desde dentro. Y ahora golpean para salir. Entra tú antes.", "vas": "El camino es largo; vuelve entero.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "m": ["jefe_198"], "k": 1, "x": "Garrok el Hediondo, Sangre Fría", "d": "Cueva en Estepa de Minaferro, piso 3", "en": [2758, 377.25] }], "exp": 572450, "oro": 29960, "da": [["vidaG", 15], ["manaG", 20], ["r_fin", 10], ["runaB", 10]] },
  { "id": "minaferro_m", "de": "Barrena", "a": "Percival", "nv": 59, "n": "Correo para Rathmoor", "ofr": "Lleva esta carta sellada a mi colega de Rathmoor. Se llama Percival y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Percival está en Rathmoor, a la izquierda del templo.", "fin": "¿De Barrena? Sellado y sin abrir. Bienvenido a Rathmoor.", "obj": [{ "h": "Percival", "x": "Hablar con Percival en Rathmoor", "d": "Rathmoor, plaza", "en": [2453, 1146.4] }], "exp": 60900, "oro": 10330, "da": [] },
  { "id": "rathmoor_h", "de": "Vulcano", "nv": 68, "n": "Máquinas sin amo", "ofr": "Las hicimos para cuidar la ciudad. Ya no saben de quién. Desármalas, y tráeme el orgullo de vuelta.", "vas": "El camino es largo; vuelve entero.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["golem", "gargola"], "k": 28, "x": "Gárgolas y gólems", "d": "Páramo de Rathmoor, cerca de Rathmoor", "en": [2460, 1145] }], "exp": 110250, "oro": 7840, "da": [["vidaG", 12], ["manaG", 15]] },
  { "id": "rathmoor_t", "de": "Samira", "nv": 86, "n": "Corazones de repuesto", "ofr": "Mis hornos funcionan con núcleos de gólem. Se están apagando. Diez, y la ciudad sigue caliente.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "t": "nucleog", "k": 10, "d": "Lo sueltan los gólems y gárgolas. Busca en Ruinas de Rathmoor", "en": [2550, 1205] }], "exp": 193600, "oro": 12320, "da": [["manaG", 15], ["r_fin", 5]] },
  { "id": "rathmoor_p", "de": "Madre Hollín", "nv": 86, "n": "Alas de piedra", "ofr": "Las gárgolas del templo viejo se fueron volando. Eso no debía pasar nunca. Tráeme paz, aunque sea en pedazos.", "vas": "Aún falta. Se nota en el aire.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "m": ["golem", "gargola", "caido"], "k": 30, "x": "Guardianes de las ruinas", "d": "Ruinas de Rathmoor", "en": [2550, 1205] }], "exp": 232300, "oro": 13550, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5]] },
  { "id": "rathmoor_j", "de": "Octavio", "nv": 142, "tras": "rathmoor_h", "n": "El ingeniero enterrado", "ofr": "El primer ingeniero se enterró con sus planos. Algo aprendió a leerlos. Llega antes de que los construya.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "m": ["jefe_224"], "k": 1, "x": "Capitán de los Huesos, el Hambriento", "d": "Cueva en Páramo de Rathmoor, piso 2", "en": [2475, 1229.25] }], "exp": 1036800, "oro": 40320, "da": [["vidaG", 15], ["manaG", 20], ["r_fin", 10], ["runaB", 10]] },
  { "id": "rathmoor_m", "de": "Percival", "a": "Ulf", "nv": 51, "n": "Correo para Skarnheim", "ofr": "Hay una letra de cambio que debe llegar a Skarnheim. Se llama Ulf y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Ulf está en Skarnheim, a la izquierda del templo.", "fin": "¿De Percival? Sellado y sin abrir. Bienvenido a Skarnheim.", "obj": [{ "h": "Ulf", "x": "Hablar con Ulf en Skarnheim", "d": "Skarnheim, plaza", "en": [1793, 443.4] }], "exp": 45500, "oro": 8930, "da": [] },
  { "id": "issara_h", "de": "Zahid", "nv": 62, "n": "El acertijo de la arena", "ofr": "Preguntan antes de comerte. Si respondes bien, te comen igual. Mejor responde con acero.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "m": ["esfingem", "minotauro"], "k": 28, "x": "Guardianes y minotauros", "d": "Estepa de Issara, cerca de Issara", "en": [2520, 812] }], "exp": 92150, "oro": 7170, "da": [["vidaG", 12], ["manaG", 15]] },
  { "id": "issara_t", "de": "Dalia", "nv": 62, "n": "Tinta azul", "ofr": "El azul de las cúpulas lleva veneno de escorpión. Se está despintando el cielo. Doce aguijones, por favor.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "t": "aguijon", "k": 12, "d": "Lo sueltan los escorpiones. Busca en Estepa de Issara", "en": [2520, 812] }], "exp": 102400, "oro": 8960, "da": [["manaG", 15], ["r_fin", 5]] },
  { "id": "issara_p", "de": "Solara Ishtar", "nv": 80, "n": "El sol que no perdona", "ofr": "El sol ve todo lo que pasa en el desierto. Dale algo bueno que mirar.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "m": ["esfingem", "momia", "escarabajo"], "k": 30, "x": "Hijos de la arena", "d": "Desierto de Issara", "en": [2440, 722] }], "exp": 201700, "oro": 12630, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5]] },
  { "id": "issara_j", "de": "Tamir", "nv": 119, "tras": "issara_h", "n": "Bajo la cúpula rota", "ofr": "Hay una cúpula que no sale en los planos porque está bajo tierra. Algo canta en ella al mediodía. Hazlo callar.", "vas": "Sigo esperando buenas noticias.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["jefe_235"], "k": 1, "x": "Capitán de los Huesos, Mano Rota", "d": "Catacumbas en Estepa de Issara, piso 2", "en": [2484, 877.25] }], "exp": 732050, "oro": 33880, "da": [["vidaG", 15], ["manaG", 20], ["r_fin", 10], ["runaB", 10]] },
  { "id": "issara_m", "de": "Rashad", "a": "Silas", "nv": 60, "n": "Correo para Yelmar", "ofr": "El correo no se atreve a cruzar. ¿Llevas esto a Yelmar? Se llama Silas y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Silas está en Yelmar, a la izquierda del templo.", "fin": "¿De Rashad? Sellado y sin abrir. Bienvenido a Yelmar.", "obj": [{ "h": "Silas", "x": "Hablar con Silas en Yelmar", "d": "Yelmar, plaza", "en": [1223, 1761.4] }], "exp": 63e3, "oro": 10500, "da": [] }
];

// ../g16/mis-ult.js
var MISU = [
  { "id": "u1", "de": "Nocturna", "nv": 180, "n": "Lo que nació del agua", "ofr": "¿Leíste el diario de Ilva? Entonces ya sabes que el agua de Yelmar no se pudrió sola. Algo la calentó desde abajo. Baja a la madriguera y apaga lo que puedas.", "vas": "Mientras hierva, sigue ahí.", "fin": "El agua ya no humea. Hacía años que no dormía sin oírla.", "obj": [{ "m": ["lagaf", "matri"], "k": 30, "x": "Crías de la madriguera", "d": "Madriguera en Ciénaga de Yelmar, piso 2", "en": [1276, 1863.25] }], "exp": 1134e3, "oro": 37800, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15]] },
  { "id": "u2", "de": "Nocturna", "nv": 186, "tras": "u1", "n": "El que calentaba el pozo", "ofr": "Encontré quién encendía el agua. No es un monstruo cualquiera: lleva una brasa en el pecho, igual que el rey. Tráeme esa brasa, o mejor, déjala allá abajo sin dueño.", "vas": "Si ves que brilla, no lo mires fijo.", "fin": "Así que hay más de uno. Avisa a Solara, en Issara. Ella guarda el reloj de sol.", "obj": [{ "m": ["jefe_254"], "k": 1, "x": "Ferum, señor del túnel, el Hambriento", "d": "Caverna en Barrios de Yelmar", "en": [1130, 1756.25] }], "exp": 2076e3, "oro": 65100, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15], ["am_alma", 1]] },
  { "id": "u3", "de": "Solara Ishtar", "nv": 196, "n": "La sombra que va al revés", "ofr": "Desde hace un mes la sombra de mi reloj camina al revés. Los guardias de la pirámide se levantaron ese mismo día. No creo en las casualidades, y el sol tampoco.", "vas": "La sombra retrocede otro dedo cada tarde.", "fin": "Hoy la sombra se quedó quieta. No es una victoria, pero es un descanso.", "obj": [{ "m": ["escoe", "anubs", "momir"], "k": 30, "x": "Guardias de la pirámide", "d": "Tumba en Desierto de Issara, piso 2", "en": [2476, 706.25] }], "exp": 1344500, "oro": 41200, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15]] },
  { "id": "u4", "de": "Solara Ishtar", "nv": 202, "tras": "u3", "n": "La hora que falta", "ofr": "Alguien se robó una hora del día. No te rías: cuéntalas. Está en una tumba al oeste, y quien la tiene no va a devolverla con buenas palabras.", "vas": "Faltan horas y tú aquí conversando.", "fin": "Las campanas dieron doce. Hacía un mes que daban once. Gracias, viajero.", "obj": [{ "m": ["jefe_243"], "k": 1, "x": "Faraón Sin Nombre, Dos Coronas", "d": "Tumba en Desierto de Issara", "en": [2423, 739.25] }], "exp": 2448e3, "oro": 70700, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15], ["am_alma", 1]] },
  { "id": "u5", "de": "Völva Sigrun", "nv": 208, "n": "Los que no aceptaron morir", "ofr": "El rey les prometió no morir, y cumplió. Míralos ahora. Baja a las catacumbas y dales lo que de verdad necesitaban.", "vas": "Los oigo desde aquí. Piden permiso para irse.", "fin": "Silencio. Del bueno. Uno me dio las gracias antes de apagarse.", "obj": [{ "m": ["malde", "liche", "verdu"], "k": 35, "x": "Muertos de las catacumbas", "d": "Catacumbas en Isla de Hielo, piso 1", "en": [2016, 464.25] }], "exp": 1514e3, "oro": 43700, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15]] },
  { "id": "u6", "de": "Hakon", "nv": 213, "tras": "u5", "n": "El regalo de cada invierno", "ofr": "El rey le mandaba a Ysolde, la reina helada, un regalo cada invierno, para que se olvidara de su juramento. El último regalo sigue latiendo en el fondo de una gruta. Rómpelo antes de que lo abra alguien.", "vas": "Lleva abrigo. Y luego lleva otro.", "fin": "Se está derritiendo la entrada de la gruta. Los niños salieron a ver agua por primera vez.", "obj": [{ "m": ["jefe_174"], "k": 1, "x": "Corazón de Escarcha, el Hambriento", "d": "Gruta helada en Isla de Hielo, piso 3", "en": [2067, 542.25] }], "exp": 2722e3, "oro": 74600, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15], ["am_alma", 1]] },
  { "id": "u7", "de": "Madre Hollín", "nv": 222, "n": "Piedra que respira", "ofr": "Las estatuas de la caverna tienen pulso. Lo comprobé con dos dedos y perdí uno. Quiero que dejen de tenerlo.", "vas": "No te fíes de la que parece rota.", "fin": "Volvieron a ser piedra. Es lo mejor que puede ser una piedra.", "obj": [{ "m": ["minoc", "grani", "adama"], "k": 35, "x": "Gigantes de la caverna", "d": "Caverna en Ruinas de Rathmoor, piso 1", "en": [2522, 1192.25] }], "exp": 1725e3, "oro": 46600, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15]] },
  { "id": "u8", "de": "Vulcano", "nv": 233, "tras": "u7", "n": "El plano del séptimo clavo", "ofr": "El primer ingeniero dibujó el clavo que cierra el Primer Fuego. Se enterró con el plano para que nadie lo copiara. Algo ya lo está copiando.", "vas": "Si ves un clavo, no lo toques con la mano.", "fin": "Tengo el plano. Ahora solo me falta un fuego que lo aguante, y sé dónde hay uno.", "obj": [{ "m": ["jefe_228"], "k": 1, "x": "Capitán de los Huesos, Sangre Fría", "d": "Catacumbas en Ruinas de Rathmoor, piso 3", "en": [2506, 1200.25] }], "exp": 3257500, "oro": 81600, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15], ["am_alma", 1]] },
  { "id": "u9", "de": "Padre Pico", "nv": 242, "n": "Hornos sin herrero", "ofr": "Los hornos del dragón se encendieron solos y nadie los atiende. Bueno, alguien sí. Muchos. Haz sitio para un herrero de verdad.", "vas": "Todavía se oye el fuelle.", "fin": "Ya se puede trabajar ahí abajo. Hace calor de horno, no de infierno.", "obj": [{ "m": ["magma", "averno", "demonio"], "k": 40, "x": "Criaturas de los hornos", "d": "Hornos en Montes de Dragón, piso 1", "en": [2860, 493.25] }], "exp": 2049500, "oro": 50800, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3]] },
  { "id": "u10", "de": "Gretchen", "nv": 256, "tras": "u9", "n": "El fundidor", "ofr": "Hay un demonio que funde coronas. Las que le lleva la gente, y las que le lleva con gente dentro. Que se quede sin oficio.", "vas": "Dicen que cobra por adelantado.", "fin": "Encontraron cuarenta coronas en el fondo. Cuarenta. ¿Te suena ese número?", "obj": [{ "m": ["jefe_207"], "k": 1, "x": "Azkarath, el Eterno", "d": "Hornos en Montes de Dragón, piso 2", "en": [2860, 493.25] }], "exp": 3932e3, "oro": 89600, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3], ["am_alma", 1]] },
  { "id": "u11", "de": "Barrena", "nv": 264, "tras": "u10", "n": "El dragón que dijo que sí", "ofr": "El viejo dragón rojo le dijo que no al rey. Su hijo dijo que sí. Ascuarón lleva una corona pequeña, y es lo único pequeño que tiene.", "vas": "No subas con ropa que quieras conservar.", "fin": "El viejo te vio pasar y no te comió. Entre dragones, eso es un abrazo.", "obj": [{ "m": ["jefe_205"], "k": 1, "x": "Ascuarón", "d": "Nido del Dragón Rojo en Montes de Dragón, piso 3", "en": [2758, 549.25] }], "exp": 4182e3, "oro": 92400, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3], ["am_alma", 1]] },
  { "id": "u12", "de": "Tamir", "nv": 270, "n": "Raíces hacia el fuego", "ofr": "En la selva del oeste los árboles crecen hacia abajo. Buscan calor. Corta lo que camina y tal vez lo que crece se acuerde del sol.", "vas": "Las raíces ya llegan al camino.", "fin": "Hoy vi una hoja apuntando al cielo. Una. Se empieza por una.", "obj": [{ "m": ["matri", "ent", "cazae"], "k": 40, "x": "Bestias de la madriguera", "d": "Madriguera en Isla Perdida, piso 1", "en": [1146, 571.25] }], "exp": 2551500, "oro": 56700, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3]] },
  { "id": "u13", "de": "Dalia", "nv": 284, "tras": "u12", "n": "La madre del bosque negro", "ofr": "La mitad negra del árbol de los elfos tiene madre, y vive aquí. Ilva escribió que esa mitad decidiría cómo termina esto. Decide tú primero.", "vas": "El bosque sabe que vas.", "fin": "Llegó carta de Aelunor: al árbol le salió un brote verde en el lado negro.", "obj": [{ "m": ["jefe_287"], "k": 1, "x": "Reina Tejedora, el Eterno", "d": "Madriguera en Isla Perdida, piso 3", "en": [1127, 531.25] }], "exp": 4839500, "oro": 99400, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3], ["am_alma", 1]] },
  { "id": "u14", "de": "Rashad", "nv": 312, "tras": "u13", "n": "El pozo del fin del mundo", "ofr": "Más allá de la selva hay un agujero que no sale en ningún mapa, porque quien lo dibuja no vuelve. Vuelve tú y dibújalo.", "vas": "Te guardo tinta.", "fin": "Bonito dibujo. No pienso ir nunca.", "obj": [{ "m": ["jefe_291"], "k": 1, "x": "Reina Tejedora, el Viejo", "d": "Madriguera en Isla Perdida", "en": [1137, 462.25] }], "exp": 5840500, "oro": 109200, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3], ["am_alma", 1]] },
  { "id": "u15", "de": "Padre Ron", "nv": 348, "n": "Cuarenta voces", "ofr": "En el Jardín de los Cristales están las voces de la cena, las cuarenta. Los segadores las cosechan para el rey. Se acabó la cosecha.", "vas": "Una de las voces pide pan. Todavía.", "fin": "Callaron. No porque las callaran: porque alguien por fin las oyó.", "obj": [{ "m": ["dragv", "segad", "acech"], "k": 45, "x": "Guardianes de los cristales", "d": "Jardín de los Cristales Vivos en Isla de la Pesadilla, piso 1", "en": [2922, 958.25] }], "exp": 4238500, "oro": 73100, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3]] },
  { "id": "u16", "de": "Morgan", "nv": 378, "tras": "u15", "n": "Lo que hay detrás del cristal", "ofr": "Un cristal se rompió y del otro lado no había nada. Pero una nada que mira. Se está saliendo. Métela de vuelta.", "vas": "No le contestes si pregunta tu nombre.", "fin": "¿Le dijiste tu nombre? Bien. Entonces sigues siendo tú.", "obj": [{ "m": ["segad", "nada"], "k": 45, "x": "Segadores y vacío", "d": "Grieta en Isla de la Pesadilla, piso 1", "en": [2800, 945.25] }], "exp": 5001e3, "oro": 79400, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6]] },
  { "id": "u17", "de": "Ancla", "nv": 397, "tras": "u16", "n": "La voz cuarenta y uno", "ofr": "Eran cuarenta voces y alguien contó cuarenta y una. La que sobra es la más hermosa y no estaba en la cena. Rómpele el corazón.", "vas": "Si te canta, canta tú más fuerte.", "fin": "Era la voz del fuego, imitándonos. Lo hacía muy bien. Eso es lo que me asusta.", "obj": [{ "m": ["jefe_262"], "k": 1, "x": "Corazón de Cristal", "d": "Jardín de los Cristales Vivos en Isla de la Pesadilla, piso 3", "en": [2922, 958.25] }], "exp": 9456500, "oro": 139e3, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6], ["am_alma", 1]] },
  { "id": "u18", "de": "Bruna", "nv": 418, "n": "La última puerta sin llave", "ofr": "Antes de la catedral hay una puerta que se abre sola. Nunca confíes en eso. Mata a quien la abre y pasaremos nosotros.", "vas": "La puerta está abierta. Por eso me preocupa.", "fin": "Ahora se abre cuando nosotros queremos. Mucho mejor.", "obj": [{ "m": ["jefe_266"], "k": 1, "x": "Susurro del Vacío, el Ciego", "d": "Grieta en Isla de la Pesadilla", "en": [2887, 837.25] }], "exp": 10483500, "oro": 146300, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6], ["am_alma", 1]] },
  { "id": "u19", "de": "Padre Ron", "nv": 452, "n": "Los que rezan al revés", "ofr": "En la catedral rezan para que no amanezca. Llevo cuarenta años rezando lo contrario y voy perdiendo. Ayúdame a emparejar la cuenta.", "vas": "Ellos no se cansan. Tú sí. Descansa antes.", "fin": "Hoy amaneció tres minutos antes. Los conté. Lloré un poco, no lo cuentes.", "obj": [{ "m": ["diabl", "heral", "infer"], "k": 50, "x": "Fieles de la catedral", "d": "Hornos en Campo de Lava, piso 1", "en": [2926, 864.25] }], "exp": 7150500, "oro": 94900, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6]] },
  { "id": "u20", "de": "Hilda", "nv": 470, "tras": "u19", "n": "Reyes sin corona", "ofr": "Seis reyes juraron y seis reyes cayeron. Están ahí abajo, montando guardia para el séptimo. Releva la guardia.", "vas": "No les hagas una reverencia, que se animan.", "fin": "El último se quitó el casco antes de caer. Creo que esperaba a alguien como tú.", "obj": [{ "m": ["reym", "lichea", "huesog"], "k": 50, "x": "Reyes muertos", "d": "Catedral de la Ceniza Negra en Campo de Lava, piso 1", "en": [2918, 851.25] }], "exp": 7731500, "oro": 98700, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6]] },
  { "id": "u21", "de": "Capitán Garfio", "nv": 486, "tras": "u19", "n": "El que vendió el clavo", "ofr": "El demonio Azkarath tiene muchas caras, y una le vendió el séptimo clavo al rey a cambio de una noche muy larga. Lleva mil años siendo de noche. Cóbrale.", "vas": "Yo cobro deudas, pero esa es tuya.", "fin": "Tenía el clavo colgado del cuello. Te toca a ti usarlo.", "obj": [{ "m": ["jefe_269"], "k": 1, "x": "Azkarath, el Traidor", "d": "Hornos en Campo de Lava, piso 3", "en": [2926, 864.25] }], "exp": 14172e3, "oro": 170100, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6], ["am_alma", 1]] },
  { "id": "u22", "de": "Capitán Garfio", "nv": 490, "tras": "u21", "n": "La última guardia", "ofr": "Queda Malachar, el arzobispo, el que puso el fuego en manos del rey y le dijo que era una bendición. Cierra la puerta por la que entró todo esto. Ilva te lo pidió en la última página: no lo odies. Ciérralo.", "vas": "Aquí te esperamos. Todos. Hasta los que no conoces.", "fin": "Se apagó. Lo vimos desde el mar. Mañana alguien contará que esto fue un accidente. Que lo cuente. Nosotros sabemos quién estaba de guardia.", "obj": [{ "m": ["jefe_271"], "k": 1, "x": "Arzobispo Malachar", "d": "Catedral de la Ceniza Negra en Campo de Lava, piso 2", "en": [2918, 851.25] }], "exp": 18e6, "oro": 411600, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6], ["am_alma", 1]] }
];

// ../g16/mis-ini.js
var MISI = [
  { "id": "lirien_b", "de": "Madre Irina", "nv": 8, "n": "Los que rondan la muralla", "ofr": "La reina ve las torres desde su ventana, pero no lo que ronda debajo. Sal por la puerta y ocúpate de lo que encuentres.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Lirien.", "obj": [{ "m": ["lobo", "bandido"], "k": 14, "x": "Lobos y bandidos", "d": "Afueras de Lirien, junto a la muralla", "en": [1640, 1169] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "khazgar_b", "de": "Padre Dorim", "nv": 8, "n": "Manos largas", "ofr": "Hay enanos que nunca bajaron a una mina y viven de lo que otros sacan. Rondan cerca de la puerta. Enséñales a trabajar.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Khazgar.", "obj": [{ "m": ["enanoj", "minoj", "lobo"], "k": 14, "x": "Rateros de la montaña", "d": "Afueras de Khazgar, junto a la muralla", "en": [1955, 943] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "aelunor_b", "de": "Sílfide Naia", "nv": 8, "n": "Flechas sin maestro", "ofr": "Los más jóvenes de los salvajes disparan a las linternas de la ciudad. Todavía fallan. Que no aprendan.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Aelunor.", "obj": [{ "m": ["elfoj", "lobo"], "k": 14, "x": "Aprendices y lobos", "d": "Afueras de Aelunor, junto a la muralla", "en": [2020, 1129] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "vadoscuro_b", "de": "Fray Lodo", "nv": 8, "n": "Lo que sale del barro", "ofr": "Las crías de lagarto ya muerden los postes del muelle. Si crecen, morderán otra cosa. Empieza por las pequeñas.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Vadoscuro.", "obj": [{ "m": ["lagaj", "arana"], "k": 14, "x": "Crías y arañas", "d": "Afueras de Vadoscuro, junto a la muralla", "en": [2100, 775] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "darzahir_b", "de": "Imán Yusuf", "nv": 8, "n": "Sandalias vacías", "ofr": "Sacude tus botas antes de ponértelas, viajero. Mejor aún: sal y quítame unos cuantos de la puerta.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Dar-Zahir.", "obj": [{ "m": ["escor", "lobar"], "k": 14, "x": "Escorpiones y chacales", "d": "Afueras de Dar-Zahir, junto a la muralla", "en": [1224, 845] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "sekhara_b", "de": "Sumo Khafen", "nv": 8, "n": "Los que guardan la arena", "ofr": "Los chacales huelen las tumbas abiertas y los escorpiones hacen nido en ellas. Limpia los alrededores y te bendigo.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Sekhara.", "obj": [{ "m": ["escor", "lobar"], "k": 14, "x": "Escorpiones y chacales", "d": "Afueras de Sekhara, junto a la muralla", "en": [2365, 1741] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "edrath_b", "de": "Madre Elena", "nv": 8, "n": "Primer escudo", "ofr": "Antes de los gigantes vienen los lobos. Todo caballero de la Orden empezó así, y más de uno lo cuenta distinto.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Edrath.", "obj": [{ "m": ["lobo", "bandido"], "k": 14, "x": "Lobos y bandidos", "d": "Afueras de Edrath, junto a la muralla", "en": [2795, 1263] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "puertoselva_b", "de": "Chamán Tau", "nv": 8, "n": "La selva aprende", "ofr": "La selva manda primero a sus hijos para ver quién eres. Contéstale antes de que mande a los padres.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Puerto Selva.", "obj": [{ "m": ["lagaj", "arana", "panteraj"], "k": 14, "x": "Bestias jóvenes", "d": "Afueras de Puerto Selva, junto a la muralla", "en": [1975, 1693] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "corsaria_b", "de": "Padre Ron", "nv": 8, "n": "Limpieza de cubierta", "ofr": "Los grumetes desertan del barco y se esconden entre los cangrejos. Los dos pellizcan. Barre la playa.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Bahía Corsaria.", "obj": [{ "m": ["cangrejo", "grume"], "k": 14, "x": "Cangrejos y grumetes", "d": "Afueras de Bahía Corsaria, junto a la muralla", "en": [1202, 193] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "skarnheim_b", "de": "Völva Sigrun", "nv": 8, "n": "La primera nevada", "ofr": "El hielo pone a prueba a todos por igual. Sal, aguanta, y vuelve con los dedos completos.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Skarnheim.", "obj": [{ "m": ["lobez", "barbj"], "k": 14, "x": "Lobeznos y bárbaros jóvenes", "d": "Afueras de Skarnheim, junto a la muralla", "en": [1800, 379] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "yelmar_b", "de": "Padre Gris", "nv": 8, "n": "Los que tocan la puerta", "ofr": "De noche golpean la muralla y piden entrar por su nombre. Ya no son ellos. Dales descanso, por favor.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Yelmar.", "obj": [{ "m": ["mutn", "cultn", "esqueleto"], "k": 14, "x": "Vecinos cambiados", "d": "Afueras de Yelmar, junto a la muralla", "en": [1230, 1701] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "minaferro_b", "de": "Padre Pico", "nv": 8, "n": "Tambores pequeños", "ofr": "Los orcos mandan a los novatos a tocar cerca de la mina, para que no durmamos. Rómpeles el tambor.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Minaferro.", "obj": [{ "m": ["orcor", "lobar"], "k": 14, "x": "Reclutas orcos y chacales", "d": "Afueras de Minaferro, junto a la muralla", "en": [2685, 372] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "rathmoor_b", "de": "Madre Hollín", "nv": 8, "n": "Ceniza en los zapatos", "ofr": "Entre el humo y el páramo hay de todo: lobos, arañas y gente con capucha. Empieza por lo que tengas más cerca.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Rathmoor.", "obj": [{ "m": ["lobo", "arana", "cultn"], "k": 14, "x": "Merodeadores del páramo", "d": "Afueras de Rathmoor, junto a la muralla", "en": [2460, 1086] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "issara_b", "de": "Solara Ishtar", "nv": 8, "n": "Sombra de cúpula", "ofr": "Al mediodía los chacales buscan la sombra de nuestras cúpulas, y los orcos los siguen. Despeja la puerta.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Issara.", "obj": [{ "m": ["lobar", "orcor"], "k": 14, "x": "Chacales y reclutas", "d": "Afueras de Issara, junto a la muralla", "en": [2520, 753] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] }
];

// ../g16/mis-datos.js
var c1 = (i, f) => [68.1 + i, 8.5 - f];
var c2 = (i, f) => [122.1 + i, 8.5 - f];
var bo = (i, f) => [176.1 + i, 10.9 - f];
var al = (i, f) => [338.1 + i, 8.5 - f];
var MIS = [
  {
    id: "ratas",
    de: "Tobías",
    nv: 1,
    n: "Ruidos bajo el cementerio",
    ofr: "De noche se oye rascar bajo el cementerio y mis clientes no duermen. Son ratas, y son grandes. ¿Bajas a la cripta y acabas con unas cuantas?",
    vas: "¿Siguen rascando ahí abajo?",
    fin: "¡Por fin silencio! Toma, te lo ganaste. Y una jarra, por mi cuenta.",
    obj: [{ m: ["rata"], k: 8, x: "Ratas de cripta", d: "Cripta, bajo el cementerio (sureste del pueblo)", en: c1(14, 28) }],
    exp: 100,
    oro: 90,
    da: [["vida", 5]]
  },
  {
    id: "colas",
    de: "Mirna",
    nv: 1,
    n: "Ungüento de cola",
    ofr: "No pongas esa cara: la cola de rata es la base de mi mejor ungüento. Tráeme seis y te pago mejor que nadie.",
    vas: "¿Traes mis colas? Frescas, si puede ser.",
    fin: "Preciosas. Bueno, preciosas no, pero sirven. Aquí tienes.",
    obj: [{ t: "cola", k: 6, d: "La sueltan las ratas de la cripta", en: c1(4, 29) }],
    exp: 110,
    oro: 110,
    da: [["mana", 6]]
  },
  {
    id: "luz",
    de: "Sigrid",
    nv: 3,
    n: "La luz azul",
    ofr: "Hay una luz azul en el fondo de la cripta que antes no estaba. Yo no puedo dejar la muralla. ¿Te asomas a la cámara del tesoro y me cuentas qué viste?",
    vas: "¿Llegaste a la cámara del tesoro? Está al fondo, a la derecha.",
    fin: "Entonces es verdad: el Guardián se levantó. Avisaré a Hakon. Tuviste valor bajando solo.",
    obj: [{ v: "Cripta · Cámara del tesoro", x: "Llegar a la cámara del tesoro", d: "Cripta, al fondo a la derecha", en: c1(22, 6) }],
    exp: 160,
    oro: 130,
    da: [["r_dardo", 5]]
  },
  {
    id: "huesos",
    de: "Padre Osric",
    nv: 4,
    n: "Descanso para los muertos",
    ofr: "Los que enterré con estas manos caminan otra vez. Devuélveles el descanso, te lo ruego. No sufren, pero yo sí.",
    vas: "Aún los oigo caminar bajo la piedra.",
    fin: "Que la llama los guarde, y a ti también. Hoy dormiré.",
    obj: [{ m: ["esqueleto"], k: 12, x: "Esqueletos", d: "Cripta, salas del medio y del fondo", en: c1(13, 16) }],
    exp: 320,
    oro: 220,
    da: [["vida", 4], ["mana", 4]]
  },
  {
    id: "acero",
    de: "Borgan",
    nv: 4,
    n: "Acero viejo",
    ofr: "El acero de los muertos se templó con fuego que ya no existe. Tráeme una espada oxidada de la cripta y huesos para el horno, y te calzo como es debido.",
    vas: "Sin acero viejo no hay trato. Los esqueletos lo llevan en la mano.",
    fin: "Mira ese filo... debajo del óxido está vivo. Trato es trato: estas grebas son tuyas.",
    obj: [{ t: "oxidada", k: 1, d: "La suelta a veces un esqueleto de la cripta", en: c1(12, 17) }, { t: "hueso", k: 8, d: "Los sueltan los esqueletos de la cripta", en: c1(12, 17) }],
    exp: 300,
    oro: 80,
    da: [["grebas", 1]]
  },
  {
    id: "guardian",
    de: "Tobías",
    nv: 6,
    tras: "huesos",
    n: "El Guardián de la cripta",
    ofr: "Sigrid me lo contó todo. Si esa cosa sube, no queda pueblo ni taberna. Alguien tiene que derribarla en su propio trono, y ese alguien eres tú.",
    vas: "Compra pociones antes de bajar. Cuando levante el hacha, apártate.",
    fin: "¿¡Lo derribaste!? ¡Esta noche invita la casa! Los vecinos juntaron esto para ti.",
    obj: [{ m: ["guardian"], k: 1, x: "Guardián de la cripta", d: "Cripta, sala del trono", en: c1(13.5, 5) }],
    exp: 750,
    oro: 500,
    da: [["vida", 8], ["r_vida", 1]]
  },
  {
    id: "lobos",
    de: "Hakon",
    nv: 6,
    n: "Colmillos en el camino",
    ofr: "Los lobos ya no esperan a que oscurezca. La última carreta volvió sin caballo. Sal por la puerta sur y límpiame el camino.",
    vas: "Cazan en grupo. Que no te rodeen.",
    fin: "Esta mañana pasó la primera carreta en semanas. Buen trabajo.",
    obj: [{ m: ["lobo"], k: 10, x: "Lobos de ceniza", d: "Bosque de las Sombras, guarida al sur del campamento", en: bo(16, 31) }],
    exp: 520,
    oro: 320,
    da: [["vida", 5], ["mana", 3]]
  },
  {
    id: "mensaje",
    de: "Hakon",
    a: "Garrido",
    nv: 6,
    tras: "lobos",
    n: "Mensaje para el puerto",
    ofr: "Hace un mes que no sé nada de Garrido, el guardia de Puerto Bruma. Llévale este mensaje. Sigue el camino del este y no te detengas con los bandidos.",
    vas: "El puerto está al final del camino del este, cruzando el puente viejo.",
    fin: "¿De Hakon? ¡Ese viejo sigue vivo! Pensé que el pueblo había caído. Bienvenido a Puerto Bruma.",
    obj: [{ h: "Garrido", x: "Hablar con Garrido en Puerto Bruma", d: "Puerto Bruma, junto a la puerta del bosque", en: [269.2, 4.2] }],
    exp: 450,
    oro: 260,
    da: []
  },
  {
    id: "cuentas",
    de: "Severino",
    a: "Aldric",
    nv: 6,
    n: "Cuentas claras",
    ofr: "Entre bancos, la confianza se escribe. Lleva este libro de cuentas a Aldric, en el depósito del pueblo. Y no lo abras: son números, te aburrirías.",
    vas: "Aldric está detrás del mostrador del depósito del pueblo.",
    fin: "El libro de Severino, sellado y sin abrir. Se nota que eres de fiar. Tu comisión.",
    obj: [{ h: "Aldric", x: "Entregar el libro a Aldric", d: "Depósito del Pueblo de las Cenizas", en: [27, 5.5] }],
    exp: 400,
    oro: 350,
    da: []
  },
  {
    id: "faro",
    de: "Baltasar",
    nv: 6,
    n: "El farero no baja",
    ofr: "El farero venía cada noche por su sopa. Lleva un mes sin venir, y la luz sigue girando. Ve al faro, por favor. Yo no me atrevo.",
    vas: "El faro está al final del muelle del este.",
    fin: "¿La puerta cerrada y nadie contesta? No me gusta. No me gusta nada. Gracias por ir tú.",
    obj: [{ v: "Puerto Bruma · Faro", x: "Ir hasta la puerta del faro", d: "Puerto Bruma, al sureste, por el muelle", en: [307.3, -36] }],
    exp: 280,
    oro: 180,
    da: [["vidaG", 1]]
  },
  {
    id: "redes",
    de: "Nerea",
    nv: 7,
    n: "Redes que no se rompen",
    ofr: "Lo que muerde mis redes corta la cuerda como si nada. Pero dicen que la seda de araña no la corta ni un cuchillo. Consígueme ocho madejas y lo comprobamos.",
    vas: "Sin seda no hay red, y sin red no hay cena.",
    fin: "¡Mira cómo aguanta! Esta noche sabremos qué hay ahí abajo.",
    obj: [{ t: "seda", k: 8, d: "La sueltan las arañas del claro, en el noreste del bosque", en: bo(45.6, 8) }],
    exp: 700,
    oro: 320,
    da: [["mana", 6]]
  },
  {
    id: "abrigos",
    de: "Odalys",
    nv: 7,
    n: "Abrigos para el invierno",
    ofr: "El invierno en el puerto entra por los huesos y mis marineros van en camisa. Con ocho pieles de lobo los abrigo a todos.",
    vas: "¿Traes las pieles? El viento ya cambió.",
    fin: "Gruesas y sin agujeros, casi. Los muchachos te lo agradecerán.",
    obj: [{ t: "piel", k: 8, d: "La sueltan los lobos del bosque", en: bo(16, 31) }],
    exp: 650,
    oro: 340,
    da: [["vida", 6]]
  },
  {
    id: "bandidos",
    de: "Bram",
    nv: 8,
    n: "Los dueños del camino",
    ofr: "Los bandidos cobran por pasar, y si no pagas, disparan. Son dos clases: los de espada y los de ballesta. Quiero menos de las dos.",
    vas: "Los de ballesta primero, si puedes. Luego los otros vienen solos.",
    fin: "Se oye el viento otra vez en vez de sus risas. Toma, esto llevaban encima.",
    obj: [{ m: ["bandido"], k: 6, x: "Bandidos", d: "Bosque, círculo de piedras y camino del este", en: bo(24.6, 23) }, { m: ["ballestero"], k: 4, x: "Bandidos ballesteros", d: "Bosque, círculo de piedras y camino del este", en: bo(45.6, 13) }],
    exp: 950,
    oro: 600,
    da: [["r_dardo", 8]]
  },
  {
    id: "aranas",
    de: "Bruno",
    nv: 8,
    n: "Madera sin telarañas",
    ofr: "Los leñadores no entran al claro del este por las arañas, y sin madera este casco se queda en costillas. Ábreles paso.",
    vas: "Si te muerden, el veneno se pasa. O eso dicen.",
    fin: "Hoy llegaron doce tablones y un leñador contento. Aquí está tu parte.",
    obj: [{ m: ["arana"], k: 10, x: "Arañas tejedoras", d: "Bosque, claro de las arañas al noreste", en: bo(45.6, 8) }],
    exp: 850,
    oro: 420,
    da: [["vida", 5]]
  },
  {
    id: "quilla",
    de: "Rufo",
    nv: 8,
    tras: "faro",
    n: "Algo bajo la quilla",
    ofr: "Lo que pasó bajo mi barco no era una ballena, y no soy el único que lo oye. Mira la reja vieja del malecón y la puerta del faro, y dime si suena igual.",
    vas: "La reja está junto al puesto verde. El faro, al final del muelle.",
    fin: "Así que suena bajo la reja, bajo el faro y bajo mi barco. Es una sola cosa, y es grande. Buscaré quién tiene la llave.",
    obj: [{ p: "reja", x: "Escuchar en la reja vieja", d: "Puerto Bruma, malecón, junto al puesto verde", en: [304.1, -17.4] }, { p: "faro", x: "Tocar la puerta del faro", d: "Puerto Bruma, al sureste", en: [307.3, -36] }],
    exp: 600,
    oro: 380,
    da: [["manaG", 2]]
  },
  {
    id: "llave",
    de: "Rufo",
    a: "Garrido",
    nv: 8,
    tras: "quilla",
    n: "La llave de la reja",
    ofr: "Ya sé quién tiene la llave: Garrido, el guardia de la puerta. Lleva años diciendo que ahí abajo no hay nada. Dile que vas de mi parte y que yo respondo por ti.",
    vas: "Garrido está junto a la puerta del bosque. No le digas que te dije terco.",
    fin: "¿De parte de Rufo? Ese viejo... Está bien. Toma la llave. Pero lo que suba por esa reja es asunto tuyo.",
    abre: "alcant",
    obj: [{ h: "Garrido", x: "Pedirle la llave a Garrido", d: "Puerto Bruma, junto a la puerta del bosque", en: [269.2, 4.2] }],
    exp: 350,
    oro: 150,
    da: [["vidaG", 2]]
  },
  {
    id: "plaga",
    de: "Nerea",
    nv: 8,
    tras: "llave",
    n: "Lo que muerde las redes",
    ofr: "¡Abriste la reja! Entonces ya sabes qué me come las redes: ratas del tamaño de un perro. Baja y quítame diez de encima.",
    vas: "Muerden y envenenan. Lleva pociones.",
    fin: "Hoy saqué la red entera. ¡Entera! Esto es para ti.",
    obj: [{ m: ["ratona"], k: 10, x: "Ratas de alcantarilla", d: "Alcantarillas, nido al oeste y canal del norte", en: al(6.6, 17) }],
    exp: 900,
    oro: 420,
    da: [["vida", 8]]
  },
  {
    id: "negro",
    de: "Garrido",
    nv: 10,
    tras: "llave",
    n: "Mercado negro",
    ofr: "Si hay luz ahí abajo, hay gente. Contrabandistas. Meten por el desagüe lo que yo no dejo pasar por la puerta. Ciérrales el negocio.",
    vas: "Tienen su mercado en el centro de las alcantarillas.",
    fin: "Ocho menos. Voy a hacer como que no vi las botellas que traes en la mochila.",
    obj: [{ m: ["contrab"], k: 8, x: "Contrabandistas", d: "Alcantarillas, mercado negro y canal del norte", en: al(24.5, 16.5) }, { m: ["arponero"], k: 4, x: "Contrabandistas arponeros", d: "Alcantarillas, mercado negro y canal del norte", en: al(24.5, 16.5) }],
    exp: 1400,
    oro: 900,
    da: [["r_rayo", 6]]
  },
  {
    id: "ahogados",
    de: "Baltasar",
    nv: 11,
    tras: "llave",
    n: "Los que no volvieron",
    ofr: "Los marineros ahogados eran clientes míos. Dicen que caminan ahí abajo, con el uniforme puesto. No los dejes así. Se merecen dormir.",
    vas: "Están donde el agua es más honda: la cisterna, el túnel, el osario.",
    fin: "Brindaré por cada uno. Por ellos y por ti. Gracias.",
    obj: [{ m: ["ahogado"], k: 10, x: "Marineros ahogados", d: "Alcantarillas, cisterna, túnel ahogado y osario", en: al(45, 19.8) }],
    exp: 1800,
    oro: 950,
    da: [["vidaG", 4]]
  },
  {
    id: "valvulas",
    de: "Rufo",
    nv: 10,
    tras: "llave",
    n: "Tres válvulas",
    ofr: "En los planos viejos hay una compuerta en el centro de las alcantarillas. Se levanta con tres válvulas: una en la cisterna, otra en la cámara de bombas y otra en el osario. Gíralas y sabremos qué guardaban.",
    vas: "Cisterna, cámara de bombas y osario. Tres ruedas rojas.",
    fin: "¿La oíste levantarse desde aquí arriba? Todo el muelle tembló. Lo que esté detrás, ya sabe que vas.",
    obj: [{ p: "val0", x: "Válvula de la cisterna", d: "Alcantarillas, gran cisterna, al noreste", en: al(45, 3) }, { p: "val1", x: "Válvula de las bombas", d: "Alcantarillas, cámara de bombas, al suroeste", en: al(9.8, 26) }, { p: "val2", x: "Válvula del osario", d: "Alcantarillas, osario inundado, al sureste", en: al(50, 26) }],
    exp: 1500,
    oro: 700,
    da: [["manaG", 4]]
  },
  {
    id: "marea",
    de: "Rufo",
    nv: 12,
    tras: "valvulas",
    n: "La Madre de la Marea",
    ofr: "No era una ballena. Es más vieja que el puerto, y sube cada vez que alguien se ahoga. Mientras respire, ningún barco sale de aquí. Ve, y vuelve entero.",
    vas: "Cuando el agua brille bajo tus pies, corre.",
    fin: "La niebla se está abriendo... ¡Mírala! Le debes un barco al mar y el mar te debe uno a ti. Cuando zarpe, tú subes gratis.",
    obj: [{ m: ["marea"], k: 1, x: "Madre de la Marea", d: "Alcantarillas, tras la compuerta del centro", en: al(29.5, 28) }],
    exp: 3e3,
    oro: 2200,
    da: [["vidaG", 5], ["manaG", 5], ["perla", 3]]
  },
  {
    id: "corazon",
    de: "Bram",
    nv: 10,
    tras: "bandidos",
    n: "El corazón del bosque",
    ofr: "Ya viste el claro maldito desde lejos. Lo que hay ahí era el bosque mismo, antes de la ceniza. No tiene cura. Dale un final digno.",
    vas: "Cuando golpee el suelo, aléjate. Las espinas salen donde estás parado.",
    fin: "El fuego de mi campamento ya no tiembla. El bosque te debe una, y yo también.",
    obj: [{ m: ["maldito"], k: 1, x: "Guardián Maldito", d: "Bosque, claro maldito al sureste", en: bo(45.8, 26) }],
    exp: 1700,
    oro: 1100,
    da: [["vidaG", 5], ["r_vida", 2]]
  },
  {
    id: "brasas",
    de: "Padre Osric",
    nv: 10,
    tras: "guardian",
    n: "Brasas que no se apagan",
    ofr: "Bajo la cripta hay otra más antigua, y arde. Tráeme ocho ascuas vivas de las Fosas. Necesito saber de qué fuego nacen.",
    vas: "Las llevan los esqueletos de brasa y los acólitos, bajo la reja del Guardián.",
    fin: "No es fuego nuestro... Es el del primer rey, el que quemó su propia corte. Entonces él también despertó.",
    obj: [{ t: "ascuaV", k: 8, d: "Las sueltan los esqueletos de brasa y los acólitos de las Fosas", en: c2(20, 14) }],
    exp: 1300,
    oro: 650,
    da: [["vidaG", 2], ["manaG", 3]]
  },
  {
    id: "caidos",
    de: "Borgan",
    nv: 12,
    tras: "acero",
    n: "Placas de un ejército muerto",
    ofr: "Mi abuelo forjó las armaduras de esos caballeros. Quiero cinco placas de vuelta, y que quien las lleve deje de caminar.",
    vas: "Los caballeros caídos pegan fuerte. No aguantes sus golpes quieto.",
    fin: "La marca de mi abuelo, aquí, ¿la ves? Gracias. De verdad. Esto te protegerá más que cualquier palabra.",
    obj: [{ m: ["caido"], k: 6, x: "Caballeros caídos", d: "Fosas de Ceniza, bajo la cripta", en: c2(24, 28) }, { t: "placaN", k: 5, d: "La sueltan los caballeros caídos", en: c2(24, 28) }],
    exp: 2400,
    oro: 1200,
    da: [["sello", 1]]
  },
  {
    id: "senor",
    de: "Padre Osric",
    nv: 14,
    tras: "brasas",
    n: "El Señor de las Cenizas",
    ofr: "Este pueblo lleva su nombre por él. Quemó a los suyos para no morir, y sigue sentado en su trono. Baja y termina lo que nadie pudo terminar.",
    vas: "Lleva las mejores pociones. Y no te quedes quieto cuando llueva fuego.",
    fin: "Se acabó... Siglos rezando y se acabó hoy, contigo. Mientras este templo esté en pie, tu nombre se dirá aquí.",
    obj: [{ m: ["senor"], k: 1, x: "Señor de las Cenizas", d: "Fosas de Ceniza, trono", en: c2(13.5, 25.9) }],
    exp: 4200,
    oro: 3e3,
    da: [["vidaG", 6], ["manaG", 6], ["r_fin", 4]]
  }
];
MIS.push(
  { id: "mon_caballo", de: "Godric", nv: 15, n: "Un caballo que nadie monta", ofr: "En la cuadra hay un caballo de guerra sin jinete. Muerde a todos. Limpia de lobos los llanos y tráeme cuero para una silla nueva, y es tuyo.", vas: "El caballo pregunta por ti. Bueno, relincha.", fin: "Mira, no te mordió. Ya eres su jinete.", mon: "caballo", obj: [{ m: ["lobo", "bandido", "ballestero"], k: 25, x: "Lobos y bandidos de los llanos", d: "Llanos de Valdoria y Robledal Rojo", en: [1700, 880] }, { t: "piel", k: 12, d: "La sueltan los lobos", en: [1600, 930] }], exp: 9e3, oro: 500, da: [] },
  { id: "mon_lobo", de: "Völva Sigrun", nv: 45, n: "La manada elige", ofr: "Un lobo de batalla no se compra ni se doma. Demuéstrale a la manada que eres más fiero que ella y uno se quedará contigo.", vas: "La manada todavía te mira como comida.", fin: "Escucha ese aullido. Es por ti.", mon: "lobo", obj: [{ m: ["lobob", "lobor"], k: 40, x: "Lobos blancos y de guerra", d: "Tundra y Bosque Blanco, cerca de Skarnheim", en: [1800, 444] }], exp: 6e4, oro: 1e3, da: [] },
  { id: "mon_oso", de: "Brígida", nv: 70, n: "El oso de la forja", ofr: "Crié a este oso desde que cabía en una bota. Necesita armadura, y yo necesito núcleos de gólem para hacerla. Tráelos y se va contigo.", vas: "El oso ya se comió la medida.", fin: "Le queda perfecta. Y tú le caes bien, creo.", mon: "oso", obj: [{ t: "nucleog", k: 8, d: "Los sueltan los gólems", en: [2550, 1205] }, { m: ["yeti", "golemh"], k: 25, x: "Yetis y gólems de hielo", d: "Glaciar Eterno e Isla de Hielo", en: [1640, 494] }], exp: 14e4, oro: 2e3, da: [] },
  { id: "mon_arana", de: "Nocturna", nv: 100, n: "Ocho patas y una silla", ofr: "Las arañas de las criptas obedecen a quien no les tiene miedo. Tráeme seda, mucha, y acaba con las que no quieran obedecer.", vas: "Te tiembla la mano. Ellas lo notan.", fin: "Sube. Despacio. Eso es: ahora ella te tiene miedo a ti.", mon: "arana", obj: [{ t: "seda", k: 40, d: "La sueltan las arañas", en: [1780, 1270] }, { m: ["arana", "ara2"], k: 60, x: "Arañas", d: "Pinar de Lirien, selvas y madrigueras", en: [2105, 1882] }], exp: 32e4, oro: 3e3, da: [] },
  { id: "mon_dragon", de: "Lancel", nv: 150, n: "El último huevo", ofr: "La Orden guarda un huevo de dragón desde hace cien años. Se está abriendo. Solo se deja criar por alguien que huela a dragón vencido.", vas: "El cascarón tiembla cada noche un poco más.", fin: "Te miró a ti primero. Ya no hay vuelta atrás: es tu cría.", mon: "dragon", obj: [{ m: ["dragon", "dragonh"], k: 50, x: "Dragones y dragones de escarcha", d: "Montes de Dragón e Isla de Hielo", en: [2825, 522] }, { t: "escamad", k: 30, d: "La sueltan los dragones", en: [2825, 522] }], exp: 9e5, oro: 5e3, da: [] }
);
MIS.push(...MISI, ...MISM, ...MISU);

// ../g16/historia-datos.js
var PAG = [
  { l: "El pueblo, camino al cementerio", x: 7, y: -29, t: "Me llamo Ilva", d: "Era la archivista del rey. Anoto esto porque mañana dirán que el fuego fue un accidente. No lo fue. Yo tenía la llave de la sala, y él me la pidió sonriendo." },
  { l: "Bosque de las Sombras, cerca del campamento", x: 203, y: -3, t: "La cena", d: "Había cuarenta platos en la mesa y ninguno tenía comida. Cuando la corte se sentó, el rey mandó trabar las puertas por fuera. Yo estaba del lado de afuera. Todavía no me lo perdono." },
  { l: "Los muelles de Puerto Bruma", x: 281, y: -20.5, t: "Lo que ganó", d: "No murió. Eso fue lo que compró con cuarenta vidas: no morir. Lo vi levantarse de la silla con la corona pegada a la piel, preguntando por qué nadie aplaudía." },
  { l: "Valdoria, dentro de las murallas", x: 1760, y: 900, t: "Huir de noche", d: "Llegué a Valdoria con los zapatos quemados. El rey de aquí me escuchó, cerró la ventana y dijo que no quería problemas con un vecino. Todos dijeron lo mismo, con otras palabras." },
  { l: "El Puente de los Enanos", x: 1947, y: 1084, t: "El peaje", d: "Los enanos no cobran oro por cruzar, cobran una verdad. Les conté lo del rey. Guardaron silencio un buen rato y después me devolvieron tres monedas de cambio." },
  { l: "Lirien, la ciudad blanca", x: 1640, y: 1240, t: "El mapa de Lirien", d: "La reina de Lirien me enseñó un mapa viejo con siete coronas dibujadas. Siete reyes habían jurado apagar el Primer Fuego si alguien lo despertaba. Seis de ellos ya estaban muertos." },
  { l: "Vadoscuro, junto al agua", x: 2100, y: 850, t: "El primer juramento", d: "En Vadoscuro queda la nieta de uno de los siete. Vende velas. Dice que su abuelo juró sobre agua, y que por eso en su casa el fuego nunca prende a la primera." },
  { l: "Khazgar, en la montaña", x: 1955, y: 1010, t: "El segundo juramento", d: "El rey enano juró sobre hierro. Forjó siete clavos para cerrar la puerta del Primer Fuego. Seis siguen en su lugar. El séptimo lo compró un forastero que pagó con ceniza templada." },
  { l: "Aelunor, entre los árboles", x: 2018.3, y: 1199, t: "El tercer juramento", d: "Los elfos juraron sobre un árbol. Todavía está de pie, negro por un lado y verde por el otro. Me dijeron que la mitad que pierda decidirá cómo termina esto." },
  { l: "Puerto Selva, al sur", x: 1975.9, y: 1752.5, t: "El cuarto juramento", d: "Aquí juraron sobre sangre de serpiente y después construyeron un templo para olvidarlo. Se hundió en una noche. Los pescadores dicen que las campanas suenan cuando alguien miente cerca." },
  { l: "El Paso de la Cordillera", x: 2187, y: 1794, t: "Alguien me sigue", d: "Llevo cuatro días viendo la misma fogata detrás de mí. Hoy bajé a mirar. No había nadie, solo un círculo de ceniza con marcas de rodillas, como si el fuego se hubiera sentado a esperar." },
  { l: "Sekhara, la ciudad del desierto", x: 2365, y: 1812, t: "El quinto juramento", d: "El faraón juró sobre su propio nombre y luego lo mandó borrar de todas las paredes. Sin nombre nadie puede reclamarle la promesa. Tampoco pueden despertarlo, por suerte." },
  { l: "Dar-Zahir, en el mercado", x: 1224, y: 910, t: "El precio de la arena", d: "Un mercader me ofreció una botella con fuego que no quema. Le pregunté de dónde la sacó. «Del norte, señora. Un hombre con corona las regala». La tiré al pozo. El agua hirvió tres días." },
  { l: "Edrath, la ciudadela de la Orden", x: 2795, y: 1340, t: "El sexto juramento", d: "La Orden juró sobre la espada. Guardan la suya envainada desde entonces, y me dejaron tocarla. Está caliente. No se lo han dicho a nadie, y ahora yo tampoco." },
  { l: "Bahía Corsaria", x: 1202, y: 264, t: "Sin puerto", d: "Los corsarios no juraron nada, y por eso son los únicos que duermen tranquilos. Me cruzaron gratis. El capitán dijo que cobrarle a alguien que huye del fuego trae mala mar." },
  { l: "Cerca de la Gran Forja de los Quemados", x: 1985, y: 788, t: "La forja", d: "Encontré el séptimo clavo. Está fundido en la corona. Los herreros que lo hicieron siguen trabajando ahí abajo, y cuando les hablé me contestaron sin dejar de martillar. No tenían ojos." },
  { l: "Yelmar, en la costa oeste", x: 1230, y: 1760, t: "La academia", d: "Los magos de Yelmar calcularon cuánto vive un hombre que se alimenta de otros. El número no cabía en la pizarra. Hundieron la academia entera para que nadie más leyera la cuenta." },
  { l: "Skarnheim, en la nieve", x: 1800, y: 444, t: "El séptimo juramento", d: "El último rey no juró sobre nada. Dijo: «Si alguien despierta ese fuego, seré yo». Todos se rieron. Era joven, era simpático, y le quedaba muy bien la corona." },
  { l: "Issara, al suroeste", x: 2521.7, y: 813, t: "Lo que no ardió", d: "En Issara conocí a un niño que recuerda su nombre. Era un paje de la corte y estaba en la cena. Ardió y no murió, pero tampoco creció. Me pidió que no escribiera cómo se llama." },
  { l: "Minaferro, entre las minas", x: 2685.4, y: 432.3, t: "El peso de la corona", d: "Pregunté a un minero cuánto aguanta el hierro. «Lo que aguante quien lo lleva», dijo. Entonces entendí: el rey no manda sobre el fuego. Es la puerta. Y las puertas también se cierran." },
  { l: "Rathmoor, entre la niebla", x: 2460, y: 1145, t: "Los de rodillas", d: "Aquí le rezan. Los vi, de rodillas alrededor de un brasero, contándole sus penas. El fuego se inclinaba para escuchar. Es lo más triste que he visto, porque a ellos sí les contestaba." },
  { l: "Cerca del Jardín de los Cristales Vivos", x: 2922.4, y: 964.3, t: "El jardín", d: "Cada cristal guarda una voz de la cena. Las conté: cuarenta. No gritan. Repiten lo último que estaban diciendo, y casi todas hablaban de cosas pequeñas. Una pedía que le pasaran el pan." },
  { l: "Cerca del Nido del Dragón Rojo", x: 2758, y: 555, t: "El dragón no quiso", d: "Hasta el dragón le dijo que no. El rey le ofreció vivir para siempre y el dragón le contestó que ya había visto a quienes viven para siempre, y que ninguno sabía qué hacer un martes por la tarde." },
  { l: "Cerca de la Catedral de la Ceniza Negra", x: 2918, y: 857, t: "La última página", d: "Volví al pueblo donde empezó. Le puse el nombre yo: Pueblo de las Cenizas, para que nadie olvidara. Está sentado ahí abajo y ya no recuerda por qué quería tanto tiempo. Si lees esto, no lo odies. Ciérralo." }
];
var SEC = [
  { x: -7.6, y: -37.4, n: "El tesoro de los que no se cansan", a: "Siete héroes de piedra entrenan bajo techo, de día y de noche, y ninguno suda. Sal por su puerta, baja a la calle y da cuatro pasos hacia donde se pone el sol. Cava ahí.", oro: 600, da: [["vidaG", 3], ["manaG", 3]] },
  { x: 1858, y: 1128, n: "La ofrenda de los siete", a: "Siete duermen con la corona puesta. No bajes a molestarlos: cava frente a su puerta, del lado del sur.", oro: 1500, da: [["perla", 2], ["vidaG", 4]] },
  { x: 2239, y: 817, n: "El cofre del ejército ahogado", a: "Un ejército entero cruzó el lago por el fondo. Lo que pesaba demasiado lo dejaron en la orilla, donde sale el sol.", oro: 3e3, da: [["r_rayo", 8], ["manaG", 6]] },
  { x: 1982, y: 1837, n: "La campana muda", a: "Ixmal se hundió con sus campanas, menos una. Está enterrada donde el sol se despide del templo.", oro: 5e3, da: [["sello", 2], ["r_vida", 4]] },
  { x: 1160, y: 341, n: "La paga del Albatros", a: "El Albatros se hundió cargado, y su capitán no confiaba en el mar. Cavó al norte de su propio naufragio.", oro: 8e3, da: [["perla", 5], ["r_fin", 4]] },
  { x: 1288, y: 1672, n: "La cuenta que no cabía", a: "Los sabios de Yelmar hundieron su academia, pero un aprendiz salvó la pizarra. Salió corriendo hacia el sur.", oro: 14e3, da: [["sello", 4], ["r_fin", 6]] },
  { x: 1689, y: 556, n: "El regalo de la reina helada", a: "La reina helada recibe regalos y los entierra sin abrirlos, al norte de su palacio, donde nunca da el sol.", oro: 25e3, da: [["am_alma", 1], ["sello", 5]] },
  { x: 2472, y: 1917, n: "El nombre del rey dormido", a: "El faraón mandó borrar su nombre de todas las paredes menos de una losa. La enterró al este de su pirámide.", oro: 45e3, da: [["am_alma", 1], ["sello", 8], ["r_fin", 12]] }
];
var LEJOSP = 4.5;
var BONOH = 1.03;
var TODAS = (1 << PAG.length) - 1;
var expPag = (n) => Math.round((expDe(n + 1) - expDe(n)) * 0.05);
var abreSec = (i) => i * 3 + 2;

// ../g16/hallazgos-sitios.js
var SITIO = { "gaviota": [396, 797, 796.3, 12, 5], "atalaya": [438, 1450, 1448.8, 34, 9], "gigante": [1032, 1446, 1444.1, 38, 12], "globo": [1298.4, 1392, 1391, 44, 13], "dragon": [1317, 668, 666.8, 52, 16], "puente_s": [143.5, 726.5, 725.5, 36, 18], "puente_n": [1505.5, 1943, 1942, 50, 21], "molino": [690, 790, 788.7, 6, 1], "cartas": [850, 1230, 1229.3, 20, 8], "caravana": [1019.4, 920, 919, 28, 15], "portal": [1810, 1417, 1416.2, 26, 35], "nieve": [897, 466, 463.4, 56, 33], "jaulas": [1609, 424, 422.8, 60, 38], "totems": [1076, 1800, 1799.2, 38, 24], "mesa": [1408, 1188, 1187.2, 70, 42], "mercado": [1589, 863, 863.2, 50, 46], "biblioteca": [291, 1808, 1807.2, 86, 48], "baile": [1752, 1690, 1689.4, 24, 51], "trono": [170, 210, 210.4, 30, 27], "espejos": [1822, 953, 952.2, 130, 49], "yunque": [221, 1280, 1279.3, 76, 52], "nidos": [163, 522, 521.3, 100, 53], "faro": [1278, 131, 129.8, 34, 54] };

// ../g16/hallazgos.js
var HAL = [
  { k: "gaviota", n: "El Último Viaje de la Gaviota", d: "Encalló hace tanto que solo le quedan las costillas. En la bitácora hay una última línea: «Vimos la costa. No estaba ahí ayer»." },
  { k: "atalaya", n: "La Atalaya Torcida", d: "El vigía avisó tres veces que la torre se estaba cayendo. Le respondieron que siguiera mirando el mar. Arriba todavía hay una luz." },
  { k: "gigante", n: "El Gigante Dormido", d: "Los elfos plantaron un árbol en su espalda para que nadie lo confundiera con un cerro. Respira una vez al año. Este año ya respiró." },
  { k: "globo", n: "El Globo Caído", d: "Iba a ser el primero en ver el mundo desde arriba. Dejó el mapa a medio dibujar, y las islas del dibujo no están donde deberían." },
  { k: "dragon", n: "Los Huesos del Dragón", d: "Lo mató una espada muy corta y alguien muy cansado. En la cuenca del ojo sigue ardiendo algo, y no parece dormido." },
  { k: "puente_s", n: "El Puente que se Tragó el Mar", d: "Al otro lado estaba Sekhara. Una noche el mar pasó por aquí con prisa y se llevó el puente, el peaje y al que lo cobraba." },
  { k: "puente_n", n: "La Otra Mitad del Puente", d: "En Dar-Zahir está la primera mitad. Dicen que con marea baja todavía se oye a alguien contando monedas en medio." },
  { k: "molino", n: "El Molino sin Viento", d: "Dejó de girar la noche en que se apagó el sol. El molinero sigue adentro, esperando. A veces, sin que sople nada, un aspa se mueve." },
  { k: "cartas", n: "El Árbol de las Cartas", d: "Aquí se cuelgan las cartas para quien no volvió. No las leas. Bueno, una sí: «Dejé la puerta abierta. Ven cuando quieras»." },
  { k: "caravana", n: "La Caravana que no Llegó", d: "La carga está completa. Los caballos, no. Lo que los detuvo no buscaba dinero." },
  { k: "portal", n: "La Puerta a Ninguna Parte", d: "Los caballeros la vigilan desde hace cien años por si alguien entra. Nadie les ha dicho que deberían vigilar por si alguien sale." },
  { k: "nieve", n: "El Ejército de Nieve", d: "Los niños de Skarnheim hacen uno por cada guerrero que se va. Cuando el guerrero vuelve, lo deshacen. Aquí hay muchos." },
  { k: "jaulas", n: "Las Jaulas Vacías", d: "Los candados siguen cerrados y las llaves cuelgan en su lugar. Adentro no queda nadie. Eso es lo que da miedo." },
  { k: "totems", n: "El Consejo de los Tótems", d: "Se miran entre ellos y discuten desde antes de que hubiera selva. Si te paras en medio, sientes que te están votando." },
  { k: "mesa", n: "La Mesa de los Cuarenta", d: "La comida está caliente y los cuarenta lugares, vacíos. Alguien la sirve todas las noches. Nadie sabe quién, ni para quién." },
  { k: "mercado", n: "El Mercado Fantasma", d: "Los puestos amanecen con precios nuevos. No hay vendedores. Quien se lleva algo sin pagar vuelve a la semana a devolverlo, y nunca explica por qué." },
  { k: "biblioteca", n: "La Biblioteca al Aire Libre", d: "El edificio se fue y los libros se quedaron. El último que alguien abrió habla de ti, pero le falta el final." },
  { k: "baile", n: "El Baile de Piedra", d: "Eran siete y bailaban tan bien que le pidieron al bosque que la noche no terminara. El bosque les hizo caso." },
  { k: "trono", n: "El Trono del Náufrago", d: "Reinó once años sobre una playa, dos cangrejos y un barril. Dejó escrito que fue un buen reinado." },
  { k: "espejos", n: "Los Espejos que Miran", d: "Ponte en medio y cuéntate. Si te sobra uno, no corras: eso es lo que quiere." },
  { k: "yunque", n: "El Yunque del Trueno", d: "Cada rayo de esta isla cae aquí. Algo se está forjando desde hace mucho, golpe a golpe, y ya casi tiene forma de llave." },
  { k: "nidos", n: "El Nido Abandonado", d: "La madre lleva años muerta a un lado y los huevos siguen tibios. Alguien los tapa cuando llueve." },
  { k: "faro", n: "Los que Esperan la Luz", d: "Siete tumbas mirando al faro. Cada una dice lo mismo: «Hoy sí se ve el barco»." }
];
HAL.forEach((h, i) => {
  const s = SITIO[h.k];
  if (s) {
    h.x = s[0] + 1e3;
    h.y = s[1];
    h.fy = s[2];
    h.ni = s[3];
    h.r = s[4];
  }
});
var LEJOSH = 5.5;
var oroHal = (h) => Math.round((60 + h.ni * 14) / 10) * 10;
var expHal = (n, expDe2) => Math.round((expDe2(n + 1) - expDe2(n)) * 0.03);
var TODOSH = (1 << HAL.length) - 1;

// ../g16/logros-datos.js
var lo = (k) => (E2) => E2.lo && E2.lo[k] || 0;
var bits = (n) => {
  let c = 0;
  for (; n; n &= n - 1) c++;
  return c;
};
var mis = (E2) => Object.values(E2.mis).filter((v) => v === 1).length;
var LOG = [
  { k: "m1", g: "Combate", n: "Primera sangre", d: "Derrota 100 monstruos", c: 100, v: lo("m"), o: 500 },
  { k: "m2", g: "Combate", n: "Oficio de cazador", d: "Derrota 1.000 monstruos", c: 1e3, v: lo("m"), o: 5e3, t: "Cazador" },
  { k: "m3", g: "Combate", n: "Nadie queda en pie", d: "Derrota 10.000 monstruos", c: 1e4, v: lo("m"), o: 6e4, t: "Exterminador" },
  { k: "j1", g: "Combate", n: "El más grande cae más fuerte", d: "Derrota 5 jefes", c: 5, v: lo("j"), o: 3e3, t: "Matagigantes" },
  { k: "j2", g: "Combate", n: "Tronos vacíos", d: "Derrota 60 jefes", c: 60, v: lo("j"), o: 5e4, t: "Verdugo de reyes" },
  { k: "a1", g: "Combate", n: "De este muro no pasan", d: "Resiste 3 asaltos", c: 3, v: lo("a"), o: 4e3, t: "Defensor" },
  { k: "a2", g: "Combate", n: "La muralla eres tú", d: "Resiste 30 asaltos", c: 30, v: lo("a"), o: 6e4, t: "Muralla viviente" },
  { k: "n1", g: "Camino", n: "Ya no eres novato", d: "Llega al nivel 20", c: 20, v: (E2, n) => n, o: 1e3 },
  { k: "n2", g: "Camino", n: "Medio centenar", d: "Llega al nivel 50", c: 50, v: (E2, n) => n, o: 5e3, t: "Veterano" },
  { k: "n3", g: "Camino", n: "Tres cifras", d: "Llega al nivel 100", c: 100, v: (E2, n) => n, o: 2e4, t: "Centurión" },
  { k: "n4", g: "Camino", n: "Te conocen en los puertos", d: "Llega al nivel 200", c: 200, v: (E2, n) => n, o: 8e4, t: "Héroe" },
  { k: "n5", g: "Camino", n: "Ya cantan sobre ti", d: "Llega al nivel 350", c: 350, v: (E2, n) => n, o: 2e5, t: "Leyenda" },
  { k: "n6", g: "Camino", n: "No queda más arriba", d: "Llega al nivel 500", c: 500, v: (E2, n) => n, o: 5e5, t: "Inmortal" },
  { k: "c1", g: "Camino", n: "Otra vez de pie", d: "Cae 10 veces y sigue jugando", c: 10, v: lo("c"), o: 1e3, t: "Terco" },
  { k: "q1", g: "Historia", n: "Alguien tenía que hacerlo", d: "Cumple 10 misiones", c: 10, v: mis, o: 2e3 },
  { k: "q2", g: "Historia", n: "El reino te debe una", d: "Cumple 50 misiones", c: 50, v: mis, o: 25e3, t: "Mano del reino" },
  { k: "q3", g: "Historia", n: "Quién estaba de guardia", d: "Termina La última guardia", c: 1, v: (E2) => E2.mis.u22 === 1 ? 1 : 0, o: 2e5, t: "La última guardia" },
  { k: "p1", g: "Historia", n: "Letra pequeña", d: "Encuentra 6 páginas del Diario de Ilva", c: 6, v: (E2) => bits(E2.pag ? E2.pag[0] : 0), o: 2e3, t: "Lector" },
  { k: "p2", g: "Historia", n: "Nadie lo olvidará", d: "Encuentra las 24 páginas", c: 24, v: (E2) => bits(E2.pag ? E2.pag[0] : 0), o: 5e4, t: "Voz de Ilva" },
  { k: "p3", g: "Historia", n: "Bajo tus pies", d: "Desentierra los 8 tesoros", c: 8, v: (E2) => bits(E2.pag ? E2.pag[1] : 0), o: 8e4, t: "Buscatesoros" },
  { k: "f1", g: "Oficios", n: "Hierro vivo", d: "Lleva puesta una pieza mejorada a +5", c: 5, v: (E2) => Math.max(0, ...Object.values(E2.eq).map((x) => x && x[1] || 0)), o: 5e3, t: "Herrero de corazón" },
  { k: "z1", g: "Oficios", n: "Paciencia", d: "Pesca 50 veces", c: 50, v: lo("p"), o: 4e3, t: "Pescador" },
  { k: "g1", g: "Oficios", n: "Techo propio", d: "Alquila una casa", c: 1, v: (E2) => E2.casa ? 1 : 0, o: 2e3 },
  { k: "r1", g: "Oficios", n: "Cuentas claras", d: "Guarda 1.000.000 de oro en el banco", c: 1e6, v: (E2) => E2.banco, o: 2e4, t: "Magnate" },
  { k: "b1", g: "Oficios", n: "Establo lleno", d: "Consigue 4 monturas con misiones", c: 4, v: (E2) => E2.mon.length, o: 2e4, t: "Jinete" },
  { k: "a3", g: "Combate", n: "El muro aguantó", d: "Resiste un gran asalto", c: 1, v: lo("g"), o: 15e3, t: "Rompeasedios" },
  { k: "v1", g: "Combate", n: "La quinta puerta", d: "Termina la Senda de las Cinco Puertas", c: 1, v: lo("v"), o: 2e4, t: "Cierrapuertas" },
  { k: "v2", g: "Combate", n: "Camino de siempre", d: "Termina la Senda 12 veces, una por semana y dificultad", c: 12, v: lo("v"), o: 15e4, t: "Caminante de las Cinco Puertas" },
  { k: "p4", g: "Historia", n: "Sin prisa", d: "Encuentra 8 hallazgos del camino", c: 8, v: (E2) => bits(E2.pag ? E2.pag[2] | 0 : 0), o: 4e3, t: "Andariego" },
  { k: "p5", g: "Historia", n: "Ojos bien abiertos", d: "Encuentra los 23 hallazgos del camino", c: 23, v: (E2) => bits(E2.pag ? E2.pag[2] | 0 : 0), o: 6e4, t: "El que lo vio todo" }
];
var POL = { ...Object.fromEntries(LOG.map((q) => [q.k, q])), ...Object.fromEntries(Object.entries(TITX).map(([k, t]) => [k, { k, t, c: 1e9, v: () => 0, o: 0 }])) };
var pasosL = (q) => q.c <= 500 ? q.c : 20;

// ../g16/comida.js
var COMIDA = {
  calabaza: { m: 4 },
  pan: { m: 3, p: 9 },
  queso: { m: 6, p: 20 },
  carne: { m: 2 },
  boga: { m: 2 },
  trucha: { m: 4 },
  anguila: { m: 5 },
  pezluna: { m: 10 },
  asado: { m: 12, de: [["carne", 2]], oro: 5 },
  sopam: { m: 12, de: [["boga", 3]], oro: 5 },
  guisof: { m: 18, nv: 15, b: "fz", de: [["carne", 4], ["queso", 1], ["pan", 1]], oro: 60 },
  caldos: { m: 18, nv: 15, b: "mg", de: [["trucha", 3], ["calabaza", 1]], oro: 60 },
  empanada: { m: 18, nv: 20, b: "vl", de: [["carne", 2], ["anguila", 1], ["pan", 1]], oro: 80 },
  potaje: { m: 18, nv: 25, b: "df", de: [["anguila", 2], ["carne", 2], ["calabaza", 1]], oro: 90 },
  banquete: { m: 20, nv: 40, b: "to", de: [["pezluna", 1], ["carne", 4], ["queso", 2], ["pan", 2]], oro: 300 }
};
var PESCA = { cana: 180, lombriz: 3 };
var DESC = { cada: 8, tope: 10800, mas: 1.5 };

// ../g16/traje-datos.js
var SKINS = [
  // br: que zona brilla en los legendarios (1 a 6; 0 ninguna; sin decirlo, la cuarta)
  // v: par = hombre, impar = mujer. Desde el 2 son otras cabezas del mismo traje (h: como se llaman; hd: trae dibujo grande para la vista previa)
  { n: "Acero", z: ["Pluma", "Capa", "Armadura", "Cuero"], v: [{ f: "CabK", h: "Con casco", hd: 1, z: ["Pluma", "Tela", "Armadura", "Cuero", "Casco"] }, { f: "CabKF", h: "Con casco", hd: 1, z: ["Pluma", "Tela", "Armadura", "Cabello", "Cuero", "Piel"] }, { f: "CabP1", h: "Sin barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Tela", "Armadura", "Cuero y oro"], no: 1 }, { f: "CabF1", h: "Pelo largo", hd: 1, z: ["Cabello", "Guantes", "Piel", "Tela", "Armadura", "Cuero"] }, { f: "CabP2", h: "Con barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Tela", "Armadura", "Cuero y oro"] }, { f: "CabF2", h: "Pelo corto", hd: 1, z: ["Cabello", "Guantes", "Piel", "Tela", "Armadura", "Cuero"] }, , { f: "CabF3", h: "Coleta", hd: 1, z: ["Cabello", "Guantes", "Piel", "Tela", "Armadura", "Cuero"] }] },
  { n: "Alado", z: ["Casco", "Capa", "Armadura", "Oro"], v: [{ f: "PalK", h: "Con casco", hd: 1, z: ["Casco", "Tela", "Armadura", "Cuero y malla"] }, { f: "PalKF", h: "Con tiara", hd: 1, z: ["Tiara", "Tela", "Armadura", "Cuero y malla", "Cabello", "Piel"] }, { f: "PalH1", h: "Sin barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Tela", "Armadura", "Cuero y malla"], no: 1 }, { f: "PalM1", h: "Pelo largo", hd: 1, z: ["Cabello", "Malla", "Piel", "Tela", "Armadura", "Cuero"] }, { f: "PalH2", h: "Con barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Tela", "Armadura", "Cuero y malla"] }, { f: "PalM2", h: "Pelo corto", hd: 1, z: ["Cabello", "Malla", "Piel", "Tela", "Armadura", "Cuero"] }, , { f: "PalM3", h: "Coleta", hd: 1, z: ["Cabello", "Malla", "Piel", "Tela", "Armadura", "Cuero"] }] },
  { n: "Arcano", z: ["Sombrero", "Túnica", "Capucha", "Ribete"], v: [{ f: "MagK", h: "Con sombrero", hd: 1, z: ["Sombrero", "Abrigo", "Camisa y cuello", "Piel", "Barba", "Cuero"] }, { f: "MagKF", h: "Con sombrero", hd: 1, z: ["Sombrero", "Abrigo", "Cuello", "Piel", "Cabello", "Cuero"] }, { f: "MagH1", h: "Sin barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Abrigo", "Camisa y cuello", "Cuero"], no: 1 }, { f: "MagM1", h: "Pelo largo", hd: 1, z: ["Cabello", "Guantes", "Piel", "Abrigo", "Cuello", "Cuero"] }, { f: "MagH2", h: "Con barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Abrigo", "Camisa y cuello", "Cuero"] }, { f: "MagM2", h: "Pelo corto", hd: 1, z: ["Cabello", "Guantes", "Piel", "Abrigo", "Cuello", "Cuero"] }, , { f: "MagM3", h: "Coleta", hd: 1, z: ["Cabello", "Guantes", "Piel", "Abrigo", "Cuello", "Cuero"] }] },
  { n: "Astado", z: ["Capucha", "Túnica", "Hojas", "Cuero"], v: [{ f: "DruK", h: "Con astas", hd: 1, z: ["Capucha", "Túnica", "Pelaje", "Cuero y hojas", "Piel", "Barba"] }, { f: "DruKF", h: "Con corona", hd: 1, z: ["Pelaje", "Túnica", "Hojas", "Cuero", "Cabello", "Piel"] }, { f: "DruH1", h: "Sin barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Túnica", "Pelaje", "Cuero y hojas"], no: 1 }, { f: "DruM1", h: "Pelo largo", hd: 1, z: ["Cabello", "Hojas", "Piel", "Túnica", "Pelaje", "Cuero"] }, { f: "DruH2", h: "Con barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Túnica", "Pelaje", "Cuero y hojas"] }, { f: "DruM2", h: "Pelo corto", hd: 1, z: ["Cabello", "Hojas", "Piel", "Túnica", "Pelaje", "Cuero"] }, , { f: "DruM3", h: "Coleta", hd: 1, z: ["Cabello", "Hojas", "Piel", "Túnica", "Pelaje", "Cuero"] }] },
  { n: "Dragón", p: 1, b: "#ff7a22", z: ["Alas", "Tela", "Escamas", "Lava"], v: [{ h: "Con casco", f: "DraK", hd: 1, br: 0, z: ["Alas y tela", "Correas", "Escamas", "Casco"] }, { f: "DraKF", h: "Con corona", hd: 1, br: 0, z: ["Alas y tela", "Hombreras", "Escamas", "Oro", "Cabello", "Piel"] }, { f: "DraH1", h: "Sin barba", hd: 1, br: 0, z: ["Cabello", "Barba", "Piel", "Escamas", "Alas y tela", "Correas"], no: 1 }, { f: "DraM1", h: "Pelo largo", hd: 1, br: 0, z: ["Cabello", "Hombreras", "Piel", "Escamas", "Alas y tela", "Oro"] }, { f: "DraH2", h: "Con barba", hd: 1, br: 0, z: ["Cabello", "Barba", "Piel", "Escamas", "Alas y tela", "Correas"] }, { f: "DraM2", h: "Pelo corto", hd: 1, br: 0, z: ["Cabello", "Hombreras", "Piel", "Escamas", "Alas y tela", "Oro"] }, , { f: "DraM3", h: "Coleta", hd: 1, br: 0, z: ["Cabello", "Hombreras", "Piel", "Escamas", "Alas y tela", "Oro"] }] },
  { n: "Escarcha", p: 1, b: "#5fe6ff", z: ["Capa", "Pelaje", "Armadura", "Hielo"], v: [{ f: "HieK", h: "Con corona", hd: 1, z: ["Piel", "Pelaje", "Armadura", "Cristales", "Barba"] }, { f: "HieKF", h: "Con corona", hd: 1, z: ["Abrigo", "Pelaje", "Cuero", "Cristales", "Cabello", "Piel"] }, { f: "HieH1", h: "Sin barba", hd: 1, br: 5, z: ["Cabello", "Barba", "Piel", "Armadura", "Cristales", "Pelaje"], no: 1 }, { f: "HieM1", h: "Pelo largo", hd: 1, br: 2, z: ["Cabello", "Cristales", "Piel", "Abrigo", "Cuero", "Pelaje"] }, { f: "HieH2", h: "Con barba", hd: 1, br: 5, z: ["Cabello", "Barba", "Piel", "Armadura", "Cristales", "Pelaje"] }, { f: "HieM2", h: "Pelo corto", hd: 1, br: 2, z: ["Cabello", "Cristales", "Piel", "Abrigo", "Cuero", "Pelaje"] }, , { f: "HieM3", h: "Coleta", hd: 1, br: 2, z: ["Cabello", "Cristales", "Piel", "Abrigo", "Cuero", "Pelaje"] }] },
  { n: "Segador", p: 1, b: "#5bff4a", z: ["Huesos", "Túnica", "Faja", "Fuego"], v: [{ f: "SegK", h: "Con capucha", hd: 1, z: ["Huesos", "Ropa", "Capucha", "Fuego"] }, { f: "SegKF", h: "Con capucha", hd: 1, z: ["Huesos", "Ropa", "Faja", "Fuego", "Cabello", "Piel"] }, { f: "SegH1", h: "Sin barba", hd: 1, br: 6, z: ["Cabello", "Barba", "Piel", "Ropa", "Huesos", "Fuego"], no: 1 }, { f: "SegM1", h: "Pelo largo", hd: 1, br: 2, z: ["Cabello", "Fuego", "Piel", "Ropa", "Huesos", "Faja"] }, { f: "SegH2", h: "Rapado, con barba", hd: 1, br: 6, z: ["Cabello", "Barba", "Piel", "Ropa", "Huesos", "Fuego"] }, { f: "SegM2", h: "Pelo corto", hd: 1, br: 2, z: ["Cabello", "Fuego", "Piel", "Ropa", "Huesos", "Faja"] }, , { f: "SegM3", h: "Coleta", hd: 1, br: 2, z: ["Cabello", "Fuego", "Piel", "Ropa", "Huesos", "Faja"] }] },
  { n: "Fénix", p: 1, b: "#ff9a2a", z: ["Tela", "Armadura", "Forro", "Plumas"], v: [{ f: "FenK", h: "Con casco", hd: 1, z: ["Tela", "Armadura", "Casco", "Plumas"] }, { f: "FenKF", h: "Con tiara", hd: 1, z: ["Tela", "Armadura", "Cabello", "Plumas", "Guantes", "Piel"] }, { f: "FenH1", h: "Sin barba", hd: 1, br: 5, z: ["Cabello", "Barba", "Piel", "Armadura", "Fuego", "Tela"], no: 1 }, { f: "FenM1", h: "Pelo largo", hd: 1, br: 2, z: ["Cabello", "Fuego", "Piel", "Armadura", "Tela", "Guantes"] }, { f: "FenH2", h: "Con barba", hd: 1, br: 5, z: ["Cabello", "Barba", "Piel", "Armadura", "Fuego", "Tela"] }, { f: "FenM2", h: "Pelo corto", hd: 1, br: 2, z: ["Cabello", "Fuego", "Piel", "Armadura", "Tela", "Guantes"] }, , { f: "FenM3", h: "Coleta", hd: 1, br: 2, z: ["Cabello", "Fuego", "Piel", "Armadura", "Tela", "Guantes"] }] },
  { n: "Ritual", z: ["Túnica", "Huesos", "Cuero", "Pantalón"], v: [{ f: "InvK", h: "Con capucha", hd: 1, z: ["Túnica", "Huesos", "Cuero", "Capucha", "Piel", "Barba"] }, { f: "InvKF", h: "Con máscara", hd: 1, z: ["Túnica", "Huesos", "Cuero", "Faja", "Cabello", "Piel"] }, { f: "InvH1", h: "Sin barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Túnica", "Huesos", "Cuero"], no: 1 }, { f: "InvM1", h: "Pelo largo", hd: 1, z: ["Cabello", "Faja", "Piel", "Túnica", "Huesos", "Cuero"] }, { f: "InvH2", h: "Con barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Túnica", "Huesos", "Cuero"] }, { f: "InvM2", h: "Pelo corto", hd: 1, z: ["Cabello", "Faja", "Piel", "Túnica", "Huesos", "Cuero"] }, , { f: "InvM3", h: "Coleta", hd: 1, z: ["Cabello", "Faja", "Piel", "Túnica", "Huesos", "Cuero"] }] },
  { n: "Vacío", p: 1, b: "#c04aff", z: ["Capa", "Armadura", "Cuernos", "Cristal"], v: [{ h: "Con cuernos", f: "VacK", hd: 1, z: ["Capa", "Armadura", "Casco", "Cristales"] }, { h: "Con cuernos", f: "VacKF", hd: 1, z: ["Capa", "Armadura", "Cuero", "Cristales", "Cabello", "Piel"] }, { f: "VacH1", h: "Sin barba", hd: 1, br: 5, z: ["Cabello", "Barba", "Piel", "Armadura", "Cristales", "Capa"], no: 1 }, { f: "VacM1", h: "Pelo largo", hd: 1, br: 2, z: ["Cabello", "Cristales", "Piel", "Armadura", "Capa", "Cuero"] }, { f: "VacH2", h: "Con barba", hd: 1, br: 5, z: ["Cabello", "Barba", "Piel", "Armadura", "Cristales", "Capa"] }, { f: "VacM2", h: "Pelo corto", hd: 1, br: 2, z: ["Cabello", "Cristales", "Piel", "Armadura", "Capa", "Cuero"] }, , { f: "VacM3", h: "Coleta", hd: 1, br: 2, z: ["Cabello", "Cristales", "Piel", "Armadura", "Capa", "Cuero"] }] },
  { n: "Templo", z: ["Túnica", "Faja", "Vendas", "Pantalón", "Cabello", "Collar"], v: [{ f: "MonK", h: "Con sombrero", hd: 1, z: ["Túnica", "Faja", "Sombrero", "Pantalón", "Piel"] }, { f: "MonKF", h: "Con sombrero", hd: 1, z: ["Túnica", "Faja", "Sombrero", "Pantalón", "Cabello", "Piel"] }, { f: "MonH1", h: "Rapado", hd: 1, z: ["Cabello", "Barba", "Piel", "Túnica", "Faja", "Pantalón"], no: 1 }, { f: "MonM1", h: "Coleta", hd: 1, z: ["Cabello", "Vendas", "Piel", "Túnica", "Faja", "Pantalón"] }, { f: "MonH2", h: "Con barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Túnica", "Faja", "Pantalón"], no: 1 }, { f: "MonM2", h: "Pelo largo", hd: 1, z: ["Cabello", "Vendas", "Piel", "Túnica", "Faja", "Pantalón"] }, { f: "MonH3", h: "Con pelo", hd: 1, z: ["Cabello", "Barba", "Piel", "Túnica", "Faja", "Pantalón"], no: 1 }, { f: "MonM3", h: "Pelo corto", hd: 1, z: ["Cabello", "Vendas", "Piel", "Túnica", "Faja", "Pantalón"] }] }
];
SKINS.push({ n: "Renacido", z: ["Tela", "Armadura", "Huesos", "Pantalón", "Cabello", "Piel"], v: [{ f: "RenK", h: "Con máscara", hd: 1, z: ["Tela", "Armadura", "Casco", "Pantalón", "Piel"] }, { f: "RenF1", h: "Pelo largo", hd: 1, z: ["Cabello", "Huesos", "Piel", "Tela", "Armadura", "Pantalón"] }, { f: "RenH1", h: "Sin barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Tela", "Armadura", "Pantalón"], no: 1 }, { f: "RenF2", h: "Pelo corto", hd: 1, z: ["Cabello", "Huesos", "Piel", "Tela", "Armadura", "Pantalón"] }, { f: "RenH2", h: "Con barba", hd: 1, z: ["Cabello", "Barba", "Piel", "Tela", "Armadura", "Pantalón"] }, { f: "RenF3", h: "Coleta", hd: 1, z: ["Cabello", "Huesos", "Piel", "Tela", "Armadura", "Pantalón"] }] });
var ADORNOS = [[{ n: "Estandarte", pide: [["hueso", 40], ["placaN", 6]], oro: 1500 }, { n: "Mandoble a la espalda", pide: [["oxidada", 4], ["sello", 1]], oro: 3e3 }], [{ n: "Carcaj dorado", pide: [["colmillo", 30], ["piel", 20]], oro: 1500 }, { n: "Halcón", pide: [["seda", 30], ["corazonB", 1]], oro: 3e3 }], [{ n: "Gran tomo", pide: [["ascuaV", 20], ["runaB", 10]], oro: 1500 }, { n: "Cristal flotante", pide: [["perla", 8], ["corona", 1]], oro: 3e3 }], [{ n: "Cesto de hierbas", pide: [["cola", 30], ["seda", 20]], oro: 1500 }, { n: "Búho", pide: [["perla", 8], ["escama", 1]], oro: 3e3 }], [{ n: "Cráneo colgante", pide: [["hueso", 40], ["cola", 20]], oro: 1500 }, { n: "Ánimas en vela", pide: [["ascuaV", 15], ["placaN", 6]], oro: 3e3 }], [{ n: "Bastón de viaje", pide: [["colmillo", 30], ["cola", 20]], oro: 1500 }, { n: "Rueda del templo", pide: [["perla", 8], ["sello", 1]], oro: 3e3 }], [{ n: "Tu propio ataúd", pide: [["hueso", 40], ["placaN", 6]], oro: 1500 }, { n: "Cuervo", pide: [["ascuaV", 15], ["sello", 1]], oro: 3e3 }]];

// ../g16/caz-datos.js
var frasco = (t, L2) => t + (L2 < 20 ? "" : L2 < 100 ? "G" : t === "vida" ? L2 < 190 ? "U" : L2 < 320 ? "S" : "R" : L2 < 170 ? "U" : L2 < 300 ? "S" : "R");
var PREM = (L2) => [[["oro", 50 + L2 * 25]], [[frasco("vida", L2), 5]], [[frasco("mana", L2), 6]], [["oro", 100 + L2 * 45]], [[frasco("vida", L2), 8], [frasco("mana", L2), 8]], [["marca", 5]], [["oro", 200 + L2 * 90], ["marca", 8], ["am_alma", 1]]];
var TROC = [["am_alma", 8], ["an_cazador", 30], ["am_cazador", 45]];
var cambioDe = (n) => Math.round(20 + n * 12);

// econ.js
var AP = new Set(T2.ap);
var OB = new Set(T2.ob);
var LIM = { moch: 120, cofre: 80, alm: 60, band: 20, arc: 120 };
var SEM = 7 * 864e5;
var hip = Math.hypot;
var MI = Object.fromEntries(MIS.map((q) => [q.id, q]));
var has = (o, k) => typeof k === "string" && Object.hasOwn(o, k);
var ent = (v, a, b) => Number.isInteger(v) && v >= a && v <= b ? v : null;
var TIPO = Object.fromEntries(T2.k.map((k, i) => [k, { k, vida: T2.t[i][0], exp: T2.t[i][1], vu: T2.t[i][2], j: T2.t[i][3], llave: T2.t[i][4], bot: T2.t[i][5], n: T2.t[i][6] }]));
var SIT = new Map(T2.s.split(";").map((q) => {
  const [id, k, x, y] = q.split(",");
  return [id, [T2.k[+k], +x, +y]];
}));
var CASAS = T2.alq;
var MUE = T2.mue;
var capM = (E2) => HUM * (1 + (E2.bol | 0));
var nivDe = (e) => {
  let a = 1, b = 2;
  while (e >= expDe(b)) b *= 2;
  while (b - a > 1) {
    const m = a + b >> 1;
    e >= expDe(m) ? a = m : b = m;
  }
  return a;
};
var CI_ = T2.ci;
var ciudad = (x, y) => {
  let m = null, d = 130;
  CI_.forEach(([a, b], i) => {
    const q = hip(a - x, b - y);
    if (q < d) {
      d = q;
      m = i;
    }
  });
  return m;
};
var GO2 = [[1, 130], [5, 340], [10, 400], [20, 1330], [35, 2900], [50, 5400], [58, 8300], [80, 10800], [100, 19e3], [200, 43e3], [300, 65e3], [400, 82e3], [500, 165e3], [3e3, 2e6]];
var golpeMax = (l) => {
  for (let i = 1; i < GO2.length; i++) if (l <= GO2[i][0]) {
    const [a, b] = GO2[i - 1], [c, d] = GO2[i];
    return 1.5 * (1 + 0.2 * Math.min(1, Math.max(0, l - 50) / 250)) * (b + (d - b) * (Math.max(l, 1) - a) / (c - a));
  }
  return 3e6;
};
var nueva = (v) => ({ v, exp: 0, asc: 0, ben: 0, sab: HECH[v].filter((H) => H.niv <= 2).map((H) => H.id), ad: [], mon: [], mar: 0, eq: { arma: [INICIO[v], 0], escudo: v === 0 ? ["escudo", 0] : null, casco: null, torso: null, botas: null, amuleto: null, anillo: null }, sk: { arma: [10, 0], escudo: [10, 0], magia: [0, 0] }, ts: Date.now(), moch: [["gorro", 1], ["vida", 12], ["mana", 8], ["oro", 150], ["flecha", 60], ["calabaza", 3]], cofre: [], alm: [], band: [["carta", 1]], arc: [], banco: 0, mue: [], casa: null, mudo: 0, ...v === 4 ? { al: { rata: ALMAN } } : {}, lla: {}, mis: {}, caz: { h: 0, a: null }, dia: [0, 0, 0] });
var objs = (L2, n) => (Array.isArray(L2) ? L2 : []).filter((o) => Array.isArray(o) && OB.has(o[0]) && Number.isInteger(o[1]) && o[1] > 0).slice(0, n).map((o) => o[2] > 0 && EQ[o[0]] ? [o[0], 1, Math.min(TOPE, o[2] | 0)] : [o[0], AP.has(o[0]) ? o[1] : 1]);
var par = (a, mn) => Array.isArray(a) && Number.isFinite(a[0]) && Number.isFinite(a[1]) && a[0] >= mn && a[0] < 400 && a[1] >= 0 ? [Math.floor(a[0]), a[1]] : [mn, 0];
function importa(v, g, chico, tope = 1e12) {
  const E2 = nueva(v), h = g && g.h || {}, d = g && g.d || {}, q = g && g.q || {};
  if (!g || !g.h) return E2;
  let exp = Number.isFinite(h.exp) ? Math.max(0, Math.floor(h.exp)) : 0;
  if (chico) exp = Math.min(exp, expDe(13) - 1);
  E2.exp = Math.min(exp, tope);
  const n = nivDe(E2.exp);
  E2.asc = Math.max(0, Math.min(2, h.asc | 0));
  while (E2.asc && n < ASC[E2.asc].nv) E2.asc--;
  E2.ben = Math.max(0, Math.min(5, h.ben | 0));
  const ok = HECH[v];
  if (Array.isArray(h.sab)) E2.sab = [.../* @__PURE__ */ new Set([...E2.sab, ...h.sab.filter((x) => ok.some((H) => H.id === x && H.niv <= n + 3))])];
  else E2.sab = ok.filter((H) => !H.nue && H.niv <= n).map((H) => H.id);
  if (!chico) {
    E2.ad = (Array.isArray(h.ad) ? h.ad : []).filter((x) => /^[0-5]-[01]$/.test(x));
    E2.mon = (Array.isArray(h.mon) ? h.mon : []).filter((k) => ["caballo", "lobo", "oso", "arana", "dragon"].includes(k));
    E2.mar = Math.max(0, Math.min(500, h.mar | 0));
  }
  E2.sk = { arma: par(h.arma, 10), escudo: par(h.escudo, 10), magia: par(h.magia, 0) };
  if (chico) for (const k in E2.sk) E2.sk[k][0] = Math.min(E2.sk[k][0], k === "magia" ? 15 : 35);
  const buena = (k) => EQ[k] && (chico ? !EQ[k].raro && EQ[k].nv <= 13 : EQ[k].nv <= n + 40);
  if (h.eq && typeof h.eq === "object") {
    for (const s2 in E2.eq) {
      const x = h.eq[s2];
      E2.eq[s2] = Array.isArray(x) && buena(x[0]) && EQ[x[0]].s === s2 && EQ[x[0]].v.includes(v) ? [x[0], Math.max(0, Math.min(chico ? 2 : TOPE, x[1] | 0))] : null;
    }
    if (!E2.eq.arma) E2.eq.arma = [INICIO[v], 0];
  }
  for (const c3 in LIM) if (Array.isArray(d[c3])) E2[c3] = objs(d[c3], LIM[c3]).filter((o) => !chico || !EQ[o[0]] || buena(o[0])).map((o) => chico && o[0] !== "oro" && o[1] > 40 && o[0] !== "flecha" ? [o[0], 40] : !chico && o[0] !== "oro" && o[1] > 5e3 ? [o[0], 5e3] : o);
  E2.banco = Number.isFinite(d.banco) ? Math.max(0, Math.floor(d.banco)) : 0;
  const topo = chico ? 2500 : Math.floor(3e4 + E2.exp * 0.6);
  let s = 0;
  for (const c3 of ["moch", "cofre", "alm", "band", "arc"]) E2[c3] = E2[c3].filter((o) => {
    if (o[0] !== "oro") return true;
    const p = Math.min(o[1], topo - s);
    s += Math.max(0, p);
    o[1] = p;
    return p > 0;
  });
  E2.banco = Math.min(E2.banco, Math.max(0, topo - s));
  if (!chico) {
    E2.mue = (Array.isArray(d.mue) ? d.mue : []).filter((k) => has(MUE, k)).slice(0, 90);
    E2.mudo = d.mudo ? 1 : 0;
    if (d.casa && Array.isArray(d.casa.mb)) {
      const id0 = Math.round(d.casa.x) + "_" + Math.round(d.casa.y), id = CASAS[id0] ? id0 : mudaCasa(id0), mb = d.casa.mb.filter((m) => Array.isArray(m) && has(MUE, m[0])).slice(0, 30);
      if (CASAS[id]) E2.casa = { id, p: CASAS[id][0], v: Math.min(Number(d.casa.v) || 0, Date.now() + 5 * SEM), mb, inv: (d.casa.inv || []).filter((x) => typeof x === "string").slice(0, 20) };
      else {
        E2.mue.push(...mb.map((m) => m[0]));
        E2.banco += Math.min(15e4, Number(d.casa.p) || 0);
      }
    }
  }
  for (const k of ["piso2", "piso3", "alcant", "compuerta", "val0", "val1", "val2", "reja", "faro"]) if (d[k]) E2.lla[k] = 1;
  for (const k in d) if (d[k] === 1 && /^[a-z0-9]{3,12}$/.test(k) && !["mudo"].includes(k)) E2.lla[k] = 1;
  for (const m of MIS) {
    const x = q[m.id];
    if (x === 1) E2.mis[m.id] = 1;
    else if (Array.isArray(x)) E2.mis[m.id] = m.obj.map((b, i) => Math.max(0, Math.min(b.k || 1, x[i] | 0)));
  }
  const c = h.caz;
  if (c && typeof c === "object") {
    E2.caz.h = Math.max(0, c.h | 0);
    if (Array.isArray(c.a) && T2.cazo[c.a[0]]) E2.caz.a = [c.a[0], Math.max(0, Math.min(T2.cazo[c.a[0]].n, c.a[1] | 0))];
  }
  if (Array.isArray(h.dia)) E2.dia = [h.dia[0] | 0, Math.max(0, h.dia[1] | 0), 0];
  return E2;
}
var cuenta = (E2, k) => E2.moch.reduce((a, o) => a + (o[0] === k ? o[1] : 0), 0);
var dinero = (E2) => cuenta(E2, "oro") + E2.banco;
var cabe2 = (E2, k) => E2.moch.length < capM(E2) || AP.has(k) && E2.moch.some((o) => o[0] === k);
var quita = (E2, k, n) => {
  if (cuenta(E2, k) < n) return false;
  for (let i = E2.moch.length - 1; i >= 0 && n > 0; i--) {
    const o = E2.moch[i];
    if (o[0] !== k) continue;
    const q = Math.min(n, o[1]);
    o[1] -= q;
    n -= q;
    if (o[1] < 1) E2.moch.splice(i, 1);
  }
  return true;
};
var suma2 = (E2, k, n, mj) => {
  const y = AP.has(k) && E2.moch.find((o) => o[0] === k);
  if (y) y[1] += n;
  else {
    if (E2.moch.length >= capM(E2)) return false;
    E2.moch.push(mj ? [k, n, mj] : [k, n]);
  }
  return true;
};
var paga = (E2, p) => {
  if (!(p >= 0) || dinero(E2) < p) return false;
  const a = Math.min(p, cuenta(E2, "oro"));
  if (a) quita(E2, "oro", a);
  E2.banco -= p - a;
  return true;
};
var cobra = (E2, n) => {
  if (n > 0 && !suma2(E2, "oro", n)) E2.banco += n;
};
var pieza = (E2, k, n, mj) => E2.moch.findIndex((o) => o[0] === k && o[1] >= n && (o[2] || 0) === (mj || 0));
var sacaP = (E2, k, n, mj) => {
  const i = pieza(E2, k, n, mj);
  if (i < 0) return false;
  const o = E2.moch[i];
  if (o[1] > n) o[1] -= n;
  else E2.moch.splice(i, 1);
  return true;
};
var dame = (E2, L2) => {
  for (const [k, n, mj] of L2 || []) if (OB.has(k) && !suma2(E2, k, n, mj || 0)) (E2.cofre.length < LIM.cofre ? E2.cofre : E2.arc).push(mj ? [k, n, mj] : [k, n]);
};
var de = (b) => b.k || 1;
var van = (E2, q, i) => {
  const b = q.obj[i];
  return b.t ? Math.min(b.k, cuenta(E2, b.t)) : b.h ? 1 : E2.mis[q.id][i];
};
var activa = (E2, q) => Array.isArray(E2.mis[q.id]);
var lista = (E2, q) => activa(E2, q) && q.obj.every((b, i) => van(E2, q, i) >= de(b));
var reserva = (E2, k) => MIS.reduce((a, q) => a + (activa(E2, q) ? q.obj.reduce((s, b) => s + (b.t === k ? b.k : 0), 0) : 0), 0);
var cta_ = (E2, k) => {
  const L2 = E2.lo || (E2.lo = {});
  L2[k] = (L2[k] || 0) + 1;
};
var llevaL = (E2, q, n) => Math.min(q.c, Math.max(0, q.v(E2, n) || 0));
var suben = (E2, f) => {
  for (const q of MIS) if (activa(E2, q)) q.obj.forEach((b, i) => {
    if (f(b) && E2.mis[q.id][i] < de(b)) E2.mis[q.id][i]++;
  });
};
var MAL = "No se pudo. Inténtalo otra vez.";
var SINO = "No te alcanza el oro.";
var LLE = "Tu mochila está llena.";
var npcCerca = (q, j) => q.en === void 0 || hip(q.en[0] - j.x, q.en[1] - j.y) < 30;
var ACC = {
  c(E2, a, j) {
    const n = ent(a.n, 1, 100), k = a.k, l = nivDe(E2.exp), c = ciudad(j.x, j.y);
    if (!n) return MAL;
    let p;
    if (has(POCION, k)) {
      if (!frascoAqui(k, c) || l < (POCION[k].nv || 0)) return MAL;
      p = POCION[k].p;
    } else if (has(RUNA, k)) p = RUNA[k];
    else if (k === "runaB") p = BLANCA;
    else if (has(EQ, k)) {
      if (n !== 1 || !EQ[k].p || !vendeAqui(k, c) || l < EQ[k].nv) return MAL;
      p = EQ[k].p;
    } else if (has(COMIDA, k) && COMIDA[k].p) p = COMIDA[k].p;
    else if (has(PESCA, k)) {
      if (k === "cana" && n !== 1) return MAL;
      p = PESCA[k];
    } else return MAL;
    if (!cabe2(E2, k)) return LLE;
    if (!paga(E2, p * n)) return SINO;
    if (!suma2(E2, k, n)) {
      cobra(E2, p * n);
      return LLE;
    }
  },
  cp(E2, a, j) {
    const k = a.k, e = has(EQ, k) && EQ[k], c = ciudad(j.x, j.y);
    if (!e || !e.p || !vendeAqui(k, c) || nivDe(E2.exp) < e.nv || !e.v.includes(E2.v)) return MAL;
    const x = E2.eq[e.s], d = credito(x, k);
    if (!d) return MAL;
    if (!paga(E2, e.p - d)) return SINO;
    E2.eq[e.s] = [k, 0];
  },
  v(E2, a, j) {
    const n = ent(a.n, 1, 1e7);
    if (!n || !has(PAGA, a.k) || !quita(E2, a.k, n)) return MAL;
    cobra(E2, pagaAqui(a.k, ciudad(j.x, j.y)) * n);
  },
  vt(E2, a, j) {
    const c = ciudad(j.x, j.y);
    let t = 0;
    for (const k in PAGA) {
      if (POCION[k] || RUNA[k] || ["runaB", "calabaza", "flecha", "sello", "carne", "boga", "trucha", "anguila", "pezluna"].includes(k)) continue;
      const n = cuenta(E2, k) - Math.min(cuenta(E2, k), reserva(E2, k));
      if (n > 0) {
        quita(E2, k, n);
        t += pagaAqui(k, c) * n;
      }
    }
    cobra(E2, t);
  },
  ve(E2, a) {
    const n = ent(a.n, 1, 1e7);
    if (!n || !has(ESPECIAL, a.q) || !has(ESPECIAL[a.q], a.k) || !quita(E2, a.k, n)) return MAL;
    cobra(E2, ESPECIAL[a.q][a.k] * n);
  },
  vq(E2, a, j) {
    if (!has(EQ, a.k) || !sacaP(E2, a.k, 1, a.mj | 0)) return MAL;
    cobra(E2, precioDe(a.k, a.mj | 0, ciudad(j.x, j.y)));
  },
  f(E2, a, j) {
    const x = has(E2.eq, a.s) && E2.eq[a.s];
    if (!x || JOYA(a.s) || x[1] >= TOPE) return MAL;
    const f = forja(x[0], x[1]);
    if (cuenta(E2, "hueso") < f.hueso || cuenta(E2, "sello") < f.sello) return "Te faltan materiales.";
    if (a.m !== void 0 && a.m !== x[1]) return MAL;
    if (!paga(E2, f.oro)) return SINO;
    quita(E2, "hueso", f.hueso);
    if (f.sello) quita(E2, "sello", f.sello);
    const ok = f.ok >= 1 || Math.random() < f.ok;
    if (ok) x[1]++;
    if (f.ok < 1) j.res = { ok: ok ? 1 : 0, m: x[1] };
  },
  // grabados: gb tira uno nuevo y queda en espera; gk se lo queda en lugar del que habia
  gb(E2, a, j) {
    const s = a.s, x = has(E2.eq, s) && E2.eq[s], n = nivDe(E2.exp);
    if (!x || JOYA(s) || n < GRAN) return MAL;
    if (!paga(E2, costoG(n))) return SINO;
    const [k, q] = tiraG(s), nu = [k, q, x[0]], G2 = E2.gra || (E2.gra = {}), v = G2[s];
    if (!v || v[2] !== x[0]) {
      G2[s] = nu;
      delete E2.grn;
    } else E2.grn = [s, ...nu];
    j.res = { s, k, q, ya: E2.grn ? 0 : 1 };
  },
  gk(E2, a) {
    const g = E2.grn;
    if (!g) return MAL;
    if (a.si && E2.eq[g[0]] && E2.eq[g[0]][0] === g[3]) (E2.gra || (E2.gra = {}))[g[0]] = g.slice(1);
    delete E2.grn;
  },
  // lujos: titulos, auras y monturas que solo se consiguen con oro
  lu(E2, a) {
    const q = has(LUJO, a.k) && LUJO[a.k], L2 = E2.lu || (E2.lu = []);
    if (!q || !q.p || L2.includes(a.k)) return MAL;
    if (!paga(E2, q.p)) return SINO;
    L2.push(a.k);
    if (a.k[0] === "t") {
      (E2.lg || (E2.lg = {}))[a.k] = 1;
      E2.tit = a.k;
    }
    if (a.k[0] === "m" && !E2.mon.includes(a.k.slice(2))) E2.mon.push(a.k.slice(2));
  },
  // dados contra Zurdo: los tira el servidor. dad: [dia, lo apostado hoy]
  da(E2, a, j) {
    const n = nivDe(E2.exp), p = ent(a.n, DADO.min, DADO.tope(n)), t = Date.now(), d = Math.floor((t - 5 * 36e5) / 864e5);
    if (n < DADO.nv) return "Zurdo no juega con nadie de menos de nivel " + DADO.nv + ".";
    if (!p) return MAL;
    if (!DADO.ci.includes(ciudad(j.x, j.y))) return MAL;
    if (t - (j.tda || 0) < 1500) return "Espera un momento.";
    if (!E2.dad || E2.dad[0] !== d) E2.dad = [d, 0];
    if (E2.dad[1] + p > DADO.dia(n)) return "Por hoy ya jugaste bastante. Vuelve mañana.";
    if (!paga(E2, p)) return SINO;
    j.tda = t;
    E2.dad[1] += p;
    const D3 = tiraD(), g = D3[0] + D3[1] > D3[2] + D3[3];
    if (g) cobra(E2, p * 2);
    j.res = { d: D3, g: g ? 1 : 0, p };
  },
  bo(E2) {
    const q = BOLSAS[(E2.bol | 0) + 1];
    if (!q) return "Ya llevas todas las mochilas.";
    if (!paga(E2, q[1])) return SINO;
    E2.bol = (E2.bol | 0) + 1;
  },
  b(E2, a) {
    const n = ent(a.n, 1, 5);
    if (!n || E2.ben + n > 5) return MAL;
    if (!paga(E2, bendicion(nivDe(E2.exp)) * n)) return SINO;
    E2.ben += n;
  },
  ap(E2, a) {
    const H = HECH[E2.v].find((H2) => H2.id === a.k);
    if (!H || E2.sab.includes(H.id) || nivDe(E2.exp) < H.niv) return MAL;
    if (!paga(E2, precioH(H))) return SINO;
    E2.sab.push(H.id);
  },
  // arbol de poder: subir algo, u olvidarlo todo para repartir otra vez
  pt(E2, a) {
    const k = a.k, cu = has(CUERPO, k), n = cu ? ent(a.n, 1, 10) : 1;
    if (!n || !cu && !(E2.sab.includes(k) && HECH[E2.v].some((H) => H.id === k && H.f))) return MAL;
    const c = cuesta(E2.arb, k, n);
    if (!c) return MAL;
    if (libres(E2.arb, nivDe(E2.exp)) < c) return "No te alcanzan los puntos de poder.";
    (E2.arb || (E2.arb = {}))[k] = rango(E2.arb, k) + n;
  },
  pz(E2) {
    if (!gastados(E2.arb)) return MAL;
    if (!paga(E2, olvidar(nivDe(E2.exp)))) return SINO;
    E2.arb = {};
  },
  as(E2) {
    const q = ASC[E2.asc + 1];
    if (!q || nivDe(E2.exp) < q.nv) return MAL;
    if (!paga(E2, q.p)) return SINO;
    E2.asc++;
  },
  ad(E2, a) {
    const [v, k] = String(a.k).split("-").map(Number), q = ADORNOS[v] && ADORNOS[v][k];
    if (!q || !/^[0-5]-[01]$/.test(a.k) || E2.ad.includes(a.k) || q.pide.some(([o, n]) => cuenta(E2, o) < n)) return MAL;
    if (!paga(E2, q.oro)) return SINO;
    for (const [o, n] of q.pide) quita(E2, o, n);
    E2.ad.push(a.k);
  },
  g(E2, a) {
    const p = ent(a.p, 0, 1e9);
    if (p === null) return MAL;
    if (!paga(E2, p)) return SINO;
  },
  // gastos que no dan nada de valor: viajes y recuerdos
  e(E2, a) {
    const k = a.k, e = has(EQ, k) && EQ[k], i = pieza(E2, k, 1, a.mj | 0);
    if (!e || i < 0 || !e.v.includes(E2.v) || nivDe(E2.exp) < e.nv) return MAL;
    const x = E2.eq[e.s];
    E2.moch.splice(i, 1);
    E2.eq[e.s] = [k, a.mj | 0];
    if (x) suma2(E2, x[0], 1, x[1]);
  },
  q(E2, a) {
    const x = has(E2.eq, a.s) && E2.eq[a.s];
    if (!x || a.s === "arma") return MAL;
    if (!cabe2(E2, x[0])) return LLE;
    E2.eq[a.s] = null;
    suma2(E2, x[0], 1, x[1]);
  },
  bm(E2, a) {
    const n = ent(a.n, 1, 1e12);
    if (!n || !quita(E2, "oro", n)) return MAL;
    E2.banco += n;
  },
  br(E2, a) {
    const n = ent(a.n, 1, 1e12);
    if (!n || E2.banco < n) return MAL;
    if (!suma2(E2, "oro", n)) return LLE;
    E2.banco -= n;
  },
  mv(E2, a) {
    const { de: d, a: h } = a;
    if (!has(LIM, d) || !has(LIM, h) || d === h || h === "band" || d !== "moch" && h !== "moch" || h === "alm" && !AP.has(a.k)) return MAL;
    const i = E2[d].findIndex((o2) => o2[0] === a.k && o2[1] === a.n && (o2[2] || 0) === (a.mj | 0));
    if (i < 0) return MAL;
    const o = E2[d][i], y = AP.has(o[0]) && E2[h].find((q) => q[0] === o[0]);
    const lim = h === "arc" ? E2.casa ? Math.min(120, E2.casa.mb.reduce((s, m) => s + (MUE[m[0]][1] || 0), 0)) : 0 : h === "moch" ? capM(E2) : LIM[h];
    if (!y && E2[h].length >= lim) return "No queda espacio.";
    if (h === "arc" && !lim) return MAL;
    E2[d].splice(i, 1);
    y ? y[1] += o[1] : E2[h].push(o);
  },
  u(E2, a) {
    if (!(has(POCION, a.k) || has(RUNA, a.k) || has(COMIDA, a.k) && nivDe(E2.exp) >= (COMIDA[a.k].nv || 0)) || !quita(E2, a.k, 1)) return MAL;
  },
  // cocinar y pescar. La pesca va al ritmo de la vida real y el pez raro no sale mas de una vez cada 15 minutos
  co(E2, a) {
    const n = ent(a.n, 1, 50), q = has(COMIDA, a.k) && COMIDA[a.k];
    if (!n || !q || !q.de || nivDe(E2.exp) < (q.nv || 0)) return MAL;
    if (q.de.some(([k, c]) => cuenta(E2, k) < c * n)) return "Te faltan ingredientes.";
    if (!paga(E2, q.oro * n)) return SINO;
    for (const [k, c] of q.de) quita(E2, k, c * n);
    if (!suma2(E2, a.k, n)) {
      for (const [k, c] of q.de) suma2(E2, k, c * n);
      cobra(E2, q.oro * n);
      return LLE;
    }
  },
  pe(E2, a, j) {
    const t = Date.now();
    if (t - (j.tpe || 0) < 4200 || !cuenta(E2, "cana") || !cuenta(E2, "lombriz")) return MAL;
    j.tpe = t;
    quita(E2, "lombriz", 1);
    let k = a.k;
    if (!["boga", "trucha", "anguila", "pezluna", ""].includes(k)) return MAL;
    if (k === "pezluna") {
      if (t - (E2.tl || 0) < 9e5) k = "anguila";
      else E2.tl = t;
    }
    if (k === "anguila") {
      if (t - (j.tan || 0) < 9e3) k = "trucha";
      else j.tan = t;
    }
    if (k && !suma2(E2, k, 1)) return LLE;
    if (k) cta_(E2, "p");
  },
  // logros: cobrar (k) y elegir que titulo ven los demas
  lg(E2, a) {
    const q = has(POL, a.k) && POL[a.k];
    if (!q || E2.lg && E2.lg[q.k] || llevaL(E2, q, nivDe(E2.exp)) < q.c) return MAL;
    (E2.lg || (E2.lg = {}))[q.k] = 1;
    cobra(E2, q.o);
    if (q.t && !E2.tit) E2.tit = q.k;
  },
  tt(E2, a) {
    if (a.k !== "" && !(has(POL, a.k) && POL[a.k].t && E2.lg && E2.lg[a.k])) return MAL;
    E2.tit = a.k;
  },
  // tirar al suelo y recoger: el objeto sale de la mochila antes de aparecer, y desaparece del suelo antes de entrar en otra
  ti(E2, a, j, x) {
    const n = ent(a.n, 1, 1e9), mj = a.mj | 0;
    if (!n || !OB.has(a.k) || !x.puedeTirar(j)) return MAL;
    if (!sacaP(E2, a.k, n, mj)) return MAL;
    const l = hip(a.x - j.x, a.y - j.y), ok = l < 7;
    x.tira(j, a.k, n, mj, ok ? a.x : j.x, ok ? a.y : j.y);
  },
  to(E2, a, j, x) {
    const o = x.ver(a.id);
    if (!o || hip(o.x - j.x, o.y - j.y) > 7) return "Ya se lo llevó alguien.";
    if (o.L) {
      let r = 0;
      for (let i = 0; i < o.L.length; ) {
        const [k, n, mj] = o.L[i];
        if (suma2(E2, k, n, mj || 0)) {
          o.L.splice(i, 1);
          r++;
        } else i++;
      }
      if (!r) return LLE;
      x.tumbaQ(o, j);
      return;
    }
    if (!cabe2(E2, o.k)) return LLE;
    x.levanta(o);
    suma2(E2, o.k, o.n, o.mj);
  },
  gr(E2, a, j) {
    const H = RUNAS.find((H2) => H2.id === a.k), t = Date.now(), l = nivDe(E2.exp);
    if (!H || !H.por.includes(E2.v) || l < H.niv) return MAL;
    const M2 = mmax({ n: l }, E2.v), b = j.gb || (j.gb = { v: M2 * 4, t });
    b.v = Math.min(M2 * 4, b.v + (t - b.t) / 1e3 * (M2 * 0.06 + 8));
    b.t = t;
    if (b.v < H.gm) return "Espera un momento para grabar más.";
    if (!cuenta(E2, "runaB")) return MAL;
    if (!cabe2(E2, H.id) && cuenta(E2, "runaB") > 1) return LLE;
    b.v -= H.gm;
    quita(E2, "runaB", 1);
    suma2(E2, H.id, H.gn);
  },
  pr(E2, a) {
    const q = (E2.prem || []).find((q2) => q2.t === a.t);
    if (!q || !q.L.length || Date.now() - q.t > DIASP * 864e5) return "Ese premio ya no está.";
    let r = 0;
    for (let i = 0; i < q.L.length; ) {
      const o = q.L[i];
      if (suma2(E2, o[0], o[1])) {
        q.L.splice(i, 1);
        r++;
      } else i++;
    }
    if (!r) return LLE;
    E2.prem = E2.prem.filter((q2) => q2.L.length);
  },
  lt(E2, a, j, M2) {
    const c = j.cu && j.cu.get(a.c);
    if (!c || !c.L.length || hip(c.x - j.x, c.y - j.y) > 9) return "Ya no queda nada.";
    if (c.pub && !c.ok.has(j.uid) && Date.now() < c.pub) return "Es de quien lo derribó. Espera unos segundos.";
    if (a.i === void 0) {
      let r = 0;
      for (let i = 0; i < c.L.length; ) {
        const o = c.L[i];
        if (suma2(E2, o[0], o[1], o[2] || 0)) {
          c.L.splice(i, 1);
          r++;
        } else i++;
      }
      if (!r) return LLE;
    } else {
      let i = ent(a.i, 0, 60);
      if (typeof a.k === "string" && (!c.L[i] || c.L[i][0] !== a.k)) i = c.L.findIndex((o2) => o2[0] === a.k);
      const o = c.L[i];
      if (!o) return "Otro jugador lo tomó antes.";
      if (!suma2(E2, o[0], o[1], o[2] || 0)) return LLE;
      c.L.splice(i, 1);
    }
    if (c.de && M2 && M2.cuerpo) M2.cuerpo(a.c, c);
    if (!c.L.length && !c.pub) j.cu.delete(a.c);
  },
  // dejar algo en el cuerpo de un monstruo comun: lo ven todos los que lo tienen cerca, y se pierde con el cuerpo
  lp(E2, a, j, M2) {
    const c = j.cu && j.cu.get(a.c), n = ent(a.n, 1, 1e9), mj = a.mj | 0, t = Date.now();
    if (!c || !c.pub || t - c.t > 24e4 || hip(c.x - j.x, c.y - j.y) > 9) return "Ese cuerpo ya no está.";
    if (!c.ok.has(j.uid) && t < c.pub) return "Es de quien lo derribó. Espera unos segundos.";
    if (!n || !OB.has(a.k)) return MAL;
    const y = AP.has(a.k) && c.L.find((o) => o[0] === a.k);
    if (!y && c.L.length >= 20) return "Este cuerpo ya está lleno.";
    if (!sacaP(E2, a.k, n, mj)) return MAL;
    if (y) y[1] += n;
    else c.L.push(mj ? [a.k, n, mj] : [a.k, n]);
    c.t = t;
    if (M2 && M2.cuerpo) M2.cuerpo(a.c, c);
  },
  // caer: la mochila que llevas queda en el suelo donde caiste. Cada bendicion da 20 % de conservarla; el amuleto del alma la salva siempre, y antes del nivel 8 no se cae
  ca(E2, a, j, x) {
    if (x && x.aventura && x.aventura(j)) return;
    cta_(E2, "c");
    const n0 = nivDe(E2.exp), b = E2.ben, am = E2.eq.amuleto, al2 = am && EQ[am[0]].alma, k = pierde(n0, E2.asc, b, al2), L2 = E2.moch.filter((o) => o[0] !== "carta");
    E2.exp -= Math.floor(E2.exp * k);
    if (L2.length && (j.cal === 2 || n0 >= 8 && !al2 && Math.random() >= b * 0.2) && x && x.tumba && x.tumba(j, L2)) E2.moch = E2.moch.filter((o) => o[0] === "carta");
    E2.ben = 0;
    if (al2) E2.eq.amuleto = null;
  },
  en(E2, a) {
    const q = has(ENC, a.k) && ENC[a.k], t = ent(a.t, 0, 2);
    if (!q || t === null || !E2.eq[q.s] || nivDe(E2.exp) < NVE[t]) return MAL;
    const [m, n] = q.m[t];
    if (cuenta(E2, m) < n) return "Te faltan materiales.";
    if (!paga(E2, OROE[t])) return SINO;
    quita(E2, m, n);
    (E2.enc || (E2.enc = {}))[q.s] = [a.k, t, DURE];
  },
  // el diario perdido: paginas (k) y tesoros (s). Hay que estar ahi, y cada cosa se toma una sola vez
  pg(E2, a, j) {
    const P2 = E2.pag || (E2.pag = [0, 0]);
    if (a.h !== void 0) {
      const i2 = ent(a.h, 0, HAL.length - 1), q2 = HAL[i2];
      if (!q2 || P2[2] >> i2 & 1 || hip(q2.x - j.x, q2.fy - j.y) > LEJOSH + 3) return MAL;
      P2[2] = P2[2] | 0 | 1 << i2;
      cobra(E2, oroHal(q2));
      E2.exp += expHal(nivDe(E2.exp), expDe);
      return;
    }
    if (a.s === void 0) {
      const i2 = ent(a.k, 0, PAG.length - 1), q2 = PAG[i2];
      if (!q2 || P2[0] >> i2 & 1 || hip(q2.x - j.x, q2.y - j.y) > LEJOSP + 3) return MAL;
      P2[0] |= 1 << i2;
      E2.exp += expPag(nivDe(E2.exp));
      return;
    }
    const i = ent(a.s, 0, SEC.length - 1), q = SEC[i];
    if (!q || !(P2[0] >> abreSec(i) & 1) || P2[1] >> i & 1 || hip(q.x - j.x, q.y - j.y) > LEJOSP + 3) return MAL;
    if (q.da.filter(([k]) => !(AP.has(k) && E2.moch.some((o) => o[0] === k))).length > capM(E2) - E2.moch.length) return LLE;
    P2[1] |= 1 << i;
    cobra(E2, q.oro);
    for (const [k, n] of q.da) suma2(E2, k, n);
  },
  ma(E2, a) {
    const q = has(MI, a.k) && MI[a.k];
    if (!q || E2.mis[q.id] || q.tras && E2.mis[q.tras] !== 1 || nivDe(E2.exp) < q.nv) return MAL;
    E2.mis[q.id] = q.obj.map((b) => b.p && E2.lla[b.p] ? 1 : 0);
  },
  me(E2, a) {
    const q = has(MI, a.k) && MI[a.k];
    if (!q || !lista(E2, q) || nivDe(E2.exp) < q.nv) return MAL;
    let li = capM(E2) - E2.moch.length;
    for (const b of q.obj) if (b.t) {
      for (const o of E2.moch) if (o[0] === b.t && cuenta(E2, b.t) <= b.k) li++;
    }
    if (q.da.filter(([k]) => !(AP.has(k) && E2.moch.some((o) => o[0] === k))).length > li) return LLE;
    for (const b of q.obj) if (b.t) quita(E2, b.t, b.k);
    E2.mis[q.id] = 1;
    if (q.abre) E2.lla[q.abre] = 1;
    cobra(E2, q.oro);
    for (const [k, n] of q.da) suma2(E2, k, n);
    if (q.mon && !E2.mon.includes(q.mon)) E2.mon.push(q.mon);
    E2.exp += q.exp;
  },
  mt(E2, a, j) {
    const c = a.p ? "p" : "v", k = String(a.p || a.v || "");
    if (c === "p" && !/^[a-z0-9]{3,12}$/.test(k)) return MAL;
    if (MIS.some((q) => q.obj.some((b) => b[c] === k))) suben(E2, (b) => b[c] === k && npcCerca(b, j));
  },
  ll(E2, a) {
    if (!/^(compuerta|val[0-2])$/.test(a.k)) return MAL;
    E2.lla[a.k] = 1;
  },
  zt(E2, a) {
    if (E2.caz.a || !has(T2.cazo, a.k)) return MAL;
    E2.caz.a = [a.k, 0];
  },
  zd(E2) {
    E2.caz.a = null;
  },
  zo(E2) {
    if (!paga(E2, cambioDe(nivDe(E2.exp)))) return SINO;
  },
  zc(E2) {
    const z = E2.caz.a, o = z && T2.cazo[z[0]];
    if (!o || z[1] < o.n) return MAL;
    E2.caz.a = null;
    E2.caz.h++;
    E2.mar += o.m;
    cobra(E2, o.oro);
    E2.exp += Math.round(o.exp * etapaExp(nivDe(E2.exp)));
  },
  zm(E2, a) {
    const q = TROC[ent(a.i, 0, TROC.length - 1) ?? -1];
    if (!q || E2.mar < q[1]) return "Te faltan marcas.";
    if (!cabe2(E2, q[0])) return LLE;
    E2.mar -= q[1];
    suma2(E2, q[0], 1);
  },
  di(E2, a) {
    const t = Date.now(), d = Math.floor((t - Math.max(-840, Math.min(840, +a.z || 0)) * 6e4) / 864e5);
    const z = Math.max(-840, Math.min(840, +a.z || 0));
    if (E2.dia[0] >= d || E2.dia[3] !== void 0 && E2.dia[3] !== z && t - (E2.dia[2] || 0) < 12 * 36e5) return "El premio de hoy ya lo recogiste.";
    const r = E2.dia[0] === d - 1 ? E2.dia[1] : 0, L2 = PREM(nivDe(E2.exp))[r % 7];
    if (L2.filter(([k]) => k !== "marca" && !(AP.has(k) && E2.moch.some((o) => o[0] === k))).length > capM(E2) - E2.moch.length) return LLE;
    E2.dia = [d, r + 1, t, z];
    for (const [k, n] of L2) k === "marca" ? E2.mar += n : k === "oro" ? cobra(E2, n) : suma2(E2, k, n);
  },
  mc(E2, a) {
    if (!has(MUE, a.k) || E2.mue.length >= 60) return MAL;
    if (!paga(E2, MUE[a.k][0])) return SINO;
    E2.mue.push(a.k);
  },
  mb(E2, a) {
    const i = E2.mue.indexOf(a.k);
    if (i < 0) return MAL;
    E2.mue.splice(i, 1);
    cobra(E2, MUE[a.k][0] / 2);
  },
  hs(E2, a, j, x) {
    const c = E2.casa;
    if (!c) return MAL;
    const T3 = {};
    for (const m of c.mb) T3[m[0]] = (T3[m[0]] || 0) + 1;
    for (const k of E2.mue) T3[k] = (T3[k] || 0) + 1;
    const mb = (Array.isArray(a.mb) ? a.mb : []).slice(0, 30).filter((m) => Array.isArray(m) && has(MUE, m[0]) && Math.abs(m[1]) < 999 && Math.abs(m[2]) < 999).map((m) => [m[0], Math.round(m[1]), Math.round(m[2])]);
    for (const m of mb) {
      if (!T3[m[0]]) return MAL;
      T3[m[0]]--;
    }
    const cp = mb.reduce((s, m) => s + (MUE[m[0]][1] || 0), 0);
    if (E2.arc.length > Math.min(120, cp) && cp < c.mb.reduce((s, m) => s + (MUE[m[0]][1] || 0), 0)) return "Vacía primero ese arcón.";
    c.mb = mb;
    E2.mue = Object.keys(T3).flatMap((k) => Array(T3[k]).fill(k));
    if (Array.isArray(a.inv)) c.inv = a.inv.filter((q) => typeof q === "string").map((q) => q.replace(/[^\p{L}\p{N} '\-]/gu, "").slice(0, 14)).slice(0, 20);
    x.casa(j);
  },
  re(E2, a, j, x) {
    const c = E2.casa;
    if (!c || c.v - Date.now() >= 4 * SEM) return MAL;
    if (!paga(E2, c.p)) return SINO;
    c.v += SEM;
    x.casa(j);
  },
  sk(E2, a) {
    const t = Date.now(), s = Math.max(5, (t - E2.ts) / 1e3), V = VOC[E2.v], pt = (k, [l, p]) => {
      let q = p;
      for (let i = k === "magia" ? 0 : 10; i < l; i++) q += pide(k, i, V);
      return q;
    };
    const R2 = { arma: 1.6 * s + 60, escudo: 10 * s + 100, magia: (30 + nivDe(E2.exp) * 8) * 2 * s + 2e3 };
    for (const k in R2) {
      const n = par(a[k], k === "magia" ? 0 : 10), d = pt(k, n) - pt(k, E2.sk[k]);
      if (d <= R2[k]) E2.sk[k] = n;
    }
    E2.ts = t;
  }
};
var sacaTodo = (E2, l, oro) => {
  for (const [k, n, m] of l) if (!sacaP(E2, k, n, m)) return false;
  return paga(E2, oro);
};
var mete = (E2, l, oro) => {
  for (const [k, n, m] of l) if (!suma2(E2, k, n, m)) return false;
  cobra(E2, oro);
  return true;
};
var cambia = (A, B, a, b) => {
  const X = [A, B].map((E2) => ({ moch: structuredClone(E2.moch), banco: E2.banco }));
  if (!sacaTodo(X[0], a.l, a.oro) || !sacaTodo(X[1], b.l, b.oro)) return "Falta algo de lo ofrecido.";
  if (!mete(X[0], b.l, b.oro) || !mete(X[1], a.l, a.oro)) return "No hay espacio en una de las mochilas.";
  Object.assign(A, X[0]);
  Object.assign(B, X[1]);
};
var descansa = (E2) => {
  const t = Date.now();
  if (E2.uv && t > E2.uv) E2.des = Math.min(DESC.tope, (E2.des || 0) + Math.floor((t - E2.uv) / 1e3 / DESC.cada));
  E2.uv = t;
};
var gastaD = (E2) => {
  if (!(E2.des > 0)) return 1;
  const t = Date.now(), d = Math.min(45, Math.max(1, (t - (E2.dk || 0)) / 1e3));
  E2.dk = t;
  E2.des = Math.max(0, E2.des - d);
  return DESC.mas;
};
var gastaE = (E2) => {
  if (!E2.enc) return;
  const t = Date.now(), d = Math.min(45, Math.max(0, (t - (E2.ek || 0)) / 1e3));
  E2.ek = t;
  for (const s in E2.enc) {
    const x = E2.enc[s];
    x[2] -= d;
    if (x[2] <= 0) delete E2.enc[s];
  }
};
function premioAs(E2, a) {
  const n = topeAs(a, nivDe(E2.exp)), G2 = a.gran ? 1 : 0, ex = Math.round((expDe(n + 1) - expDe(n)) * (G2 ? 0.75 : 0.25)), oro = (Math.round(n * 45 / 10) * 10 + 100) * (G2 ? 4 : 1), L2 = [[n < 40 ? "vidaG" : n < 100 ? "vidaU" : n < 200 ? "vidaS" : "vidaR", 4], [n < 40 ? "manaG" : n < 100 ? "manaU" : n < 200 ? "manaS" : "manaR", 4], ["r_fin", 3], ["sello", 1]];
  E2.exp += ex;
  cta_(E2, "a");
  if (G2) {
    cta_(E2, "g");
    for (const q of L2) q[1] *= q[0] === "sello" ? 3 : 2;
  }
  cobra(E2, oro);
  const di = [];
  for (const [k, c] of L2) if (suma2(E2, k, c)) di.push([k, c]);
  return { ex, oro, L: di };
}
var guardaP = (E2, n, L2, t) => {
  const v = (E2.prem || []).filter((q) => q.L.length && t - q.t < DIASP * 864e5);
  let id = t;
  while (v.some((q) => q.t === id)) id++;
  v.push({ n, t: id, L: L2 });
  E2.prem = v.slice(-TOPEP);
};
function vence(E2, D3, s, b, x2, ob, su = 1) {
  const O = ob || {};
  const r = { ex: 0 };
  if (s > 0) gastaE(E2);
  if (s > 0) {
    cta_(E2, "m");
    if (D3.j) cta_(E2, "j");
    else if (E2.v === 4) {
      const A = E2.al || (E2.al = { rata: ALMAN });
      if ((A[D3.k] || 0) < ALMAN) A[D3.k] = (A[D3.k] || 0) + 1;
    }
    r.ex = Math.max(1, Math.round(D3.exp * etapaExp(nivDe(E2.exp)) * s * (x2 ? 2 : 1) * (E2.pag && E2.pag[0] === TODAS ? BONOH : 1) * (1 + (O.ex || 0) + (O.cl || 0) / 100) * gastaD(E2)));
    E2.exp += r.ex;
    suben(E2, (q) => q.m && q.m.includes(D3.k));
    const z = E2.caz.a;
    if (z && z[0] === D3.k && T2.cazo[z[0]] && z[1] < T2.cazo[z[0]].n) z[1]++;
    if (D3.j && D3.llave) E2.lla[D3.llave] = 1;
  }
  if (b) r.L = D3.bot.filter((q) => Math.random() < q[1] * (EQ[q[0]] ? su : 1) * (O.ra && EQ[q[0]] ? 1 + O.ra : 1)).map(([k, , m, n]) => [k, Math.round((m + Math.floor(Math.random() * (n - m + 1))) * (k === "oro" && O.or ? 1 + O.or : 1))]);
  return r;
}
var PAR = { prem: (E2) => (E2.prem || []).filter((q) => q.L.length && Date.now() - q.t < DIASP * 864e5).map((q) => [q.n, q.t, q.L]), x: (E2) => E2.exp, b: (E2) => E2.banco, h: (E2) => [E2.asc, E2.ben, E2.sab, E2.ad, E2.mon, E2.mar, E2.dia.slice(0, 2), E2.bol | 0, Math.ceil((E2.des || 0) / 60), E2.arb || {}], z: (E2) => E2.caz, eq: (E2) => E2.eq, moch: (E2) => E2.moch, cofre: (E2) => E2.cofre, alm: (E2) => E2.alm, band: (E2) => E2.band, arc: (E2) => E2.arc, mue: (E2) => [E2.mue, E2.mudo], casa: (E2) => E2.casa, lla: (E2) => E2.lla, enc: (E2) => Object.fromEntries(Object.entries(E2.enc || {}).map(([s, x]) => [s, [x[0], x[1], Math.ceil(x[2] / 60)]])), pag: (E2) => E2.pag || [0, 0], gra: (E2) => [E2.gra || {}, E2.grn || 0], lu: (E2) => [E2.lu || [], E2.dad && E2.dad[0] === Math.floor((Date.now() - 5 * 36e5) / 864e5) ? E2.dad[1] : 0], lg: (E2) => {
  const n = nivDe(E2.exp);
  return [LOG.map((q) => E2.lg && E2.lg[q.k] ? -1 : Math.floor(llevaL(E2, q, n) / q.c * pasosL(q) + 1e-9)), E2.tit || ""];
}, al: (E2) => E2.v === 4 ? E2.al || { rata: ALMAN } : 0, mis: (E2) => E2.mis, sk: (E2) => E2.sk };

// ../g16/pk.js
var NV = [20, 35, 60, 100, 160, 250, 400];
var PEGA = [[0.78, 1.13, 1.17, 1.01, 1.23, 1.05, 0.81], [0.36, 0.57, 0.53, 0.56, 0.55, 0.46, 0.54], [0.28, 0.48, 0.46, 0.44, 0.48, 0.41, 0.4], [0.23, 0.4, 0.38, 0.39, 0.39, 0.35, 0.29], [0.2, 0.34, 0.32, 0.33, 0.37, 0.33, 0.24], [0.18, 0.29, 0.26, 0.26, 0.29, 0.28, 0.2], [0.15, 0.25, 0.23, 0.23, 0.24, 0.23, 0.19]];
var SUFRE = [[1.34, 0.93, 0.9, 1.04, 0.86, 1, 1.24], [1.39, 0.87, 0.94, 0.89, 0.91, 1.09, 1.56], [1.5, 0.87, 0.91, 0.94, 0.88, 1.01, 1.58], [1.52, 0.87, 0.93, 0.89, 0.89, 1.01, 1.71], [1.49, 0.9, 0.96, 0.95, 0.84, 0.94, 1.97], [1.38, 0.89, 0.99, 0.99, 0.9, 0.91, 2.05], [1.39, 0.89, 0.95, 0.96, 0.91, 0.95, 2.16]];
var ent2 = (T3, v, l) => {
  if (l <= NV[0]) return T3[0][v];
  for (let k = 1; k < NV.length; k++) if (l <= NV[k]) return T3[k - 1][v] + (T3[k][v] - T3[k - 1][v]) * Math.log(l / NV[k - 1]) / Math.log(NV[k] / NV[k - 1]);
  return T3[NV.length - 1][v];
};
var PAR2 = [0.93, 0.89, 1.05, 1, 1.01, 1.12, 1];
var par2 = (a, b) => a === 6 ? PAR2[b] : b === 6 ? 1 / PAR2[a] : 1;
var golpePJ = (d, va, la, vb, lb, vm) => {
  const r = Math.min(Math.round(d) * 0.5 * (ent2(PEGA, va, la) || 1) * par2(va, vb), 300 + la * 35) / vm;
  return vm * Math.min(0.3, Math.min(0.22, r <= 0.08 ? r : 0.08 + (r - 0.08) * 0.25) * (ent2(SUFRE, vb, lb) || 1));
};

// mundo.js
var LANZA = Date.UTC(2026, 11, 24, 1);
var FUN = "https://us-central1-ciudad-onlycrash.cloudfunctions.net/cenizasRubies";
var PROY = "ciudad-onlycrash";
var ORI = /^(https:\/\/o-nlycrash\.github\.io|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/;
var VE2 = 30;
var hip2 = Math.hypot;
var num2 = (v, a, b, d = 0) => typeof v === "number" && isFinite(v) ? Math.max(a, Math.min(b, v)) : d;
var ent3 = (v, a, b, d = 0) => Math.round(num2(v, a, b, d));
var txt = (s, n = 110) => String(s ?? "").replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
var nk = (s) => txt(s, 16).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
var CLA = /^[a-zA-Z0-9_]{1,24}$/;
var b64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
var LL3 = { t: 0, k: {} };
async function quien(tok, env, dos) {
  const S2 = dos ? "_2" : "";
  if (env.PRUEBA && /^prueba:/.test(tok)) {
    const [, u, n, v, l] = tok.split(":");
    return { uid: u + S2, n, v: +v, l: +l, e: 0, cr: "p", ad: u === "duena" };
  }
  const [h, p, f] = String(tok).split("."), H = JSON.parse(new TextDecoder().decode(b64(h))), P2 = JSON.parse(new TextDecoder().decode(b64(p))), s = Date.now() / 1e3;
  if (H.alg !== "RS256" || P2.aud !== PROY || P2.iss !== "https://securetoken.google.com/" + PROY || !(P2.exp > s) || !(P2.iat < s + 300) || !P2.sub) throw 0;
  if (!LL3.k[H.kid] || Date.now() - LL3.t > 36e5) {
    const r2 = await fetch("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com");
    LL3 = { t: Date.now(), k: Object.fromEntries((await r2.json()).keys.map((k2) => [k2.kid, k2])) };
  }
  const j = LL3.k[H.kid];
  if (!j) throw 0;
  const k = await crypto.subtle.importKey("jwk", j, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  if (!await crypto.subtle.verify("RSASSA-PKCS1-v1_5", k, b64(f), new TextEncoder().encode(h + "." + p))) throw 0;
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROY}/databases/(default)/documents/cenizas/${P2.sub + S2}?mask.fieldPaths=n&mask.fieldPaths=voc&mask.fieldPaths=niv&mask.fieldPaths=exp&mask.fieldPaths=cr`, { headers: { Authorization: "Bearer " + tok } });
  if (!r.ok) throw 0;
  const F3 = (await r.json()).fields || {}, nu = (q) => Number(q && (q.integerValue ?? q.doubleValue) || 0);
  if (!F3.n) throw 0;
  return { uid: P2.sub + S2, n: txt(F3.n.stringValue, 14), v: nu(F3.voc), l: Math.max(1, nu(F3.niv)), e: nu(F3.exp), cr: F3.cr && F3.cr.timestampValue || "", tok, ad: P2.email_verified === true && await huellaS(P2.email) === DUENO };
}
var huellaS = async (t) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(t || "").toLowerCase())))].map((b) => b.toString(16).padStart(2, "0")).join("");
var DUENO = "8769fd3c19beabe4b64b0c28a8916e64ee535ee50321532fa656b5154c0f9478";
var CINTA_D = 7 * 864e5;
var CINTA_T = 3e8;
var CINTA_M = 6e5;
var viejo = async (u) => {
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROY}/databases/(default)/documents/cenizas/${u.uid}?mask.fieldPaths=d`, { headers: { Authorization: "Bearer " + u.tok } });
  if (!r.ok) throw 0;
  const F3 = (await r.json()).fields || {};
  try {
    return JSON.parse(F3.d.stringValue);
  } catch (e) {
    return null;
  }
};
var SALEN = [{ "giro": 2, "tajo": 10, "torbellino": 12, "voluntad": 18, "onda": 24, "pielp": 28, "titan": 32, "filog": 42, "sentencia": 95, "marea0": 170, "cuchilla": 210, "quiebra": 300, "ejecuta": 360, "tempestad": 430, "fin0": 500 }, { "lluvia": 2, "clava": 5, "triple": 8, "voltereta": 8, "gracia": 10, "granada": 12, "perfora": 16, "diluvio": 18, "caldera": 20, "alba": 24, "juicio": 28, "cielo": 32, "enjambre": 170, "halo": 210, "gracia4": 250, "cometa": 300, "sentencia1": 360, "galaxia": 430, "fin1": 500 }, { "estallido": 2, "cadena": 4, "parpadeo": 8, "anillof": 12, "drena": 18, "meteoros": 20, "tormenta": 24, "flujo": 28, "solneg": 32, "orbe2": 170, "cadena4": 210, "vigor2": 250, "haz4": 300, "juicio2": 360, "meteoro4": 430, "fin2": 500 }, { "ventisca": 2, "zarza": 4, "raices": 6, "enreda": 8, "corteza": 12, "golpeh": 14, "espinas": 18, "invierno": 20, "granizo": 24, "renacer": 28, "abrazo": 130, "avalan3": 170, "zarzal": 210, "savia4": 250, "glaciar4": 300, "colera": 360, "diluvio3": 430, "fin3": 500 }, { "cambio": 8, "necro": 170, "coro": 210, "vinculo4": 250, "camino4": 300, "juicio4": 360, "legion4": 430, "fin4": 500 }];
var propiosH = (E2) => {
  if (E2.pv === 3) return 0;
  const antes = E2.pv === void 0, n = nivDe(E2.exp), L2 = HECH[E2.v];
  if (E2.pv === 2) {
    E2.pv = 3;
    const F3 = L2.filter((H) => H.esc === 2 && !H.nue && H.niv <= n && !E2.sab.includes(H.id));
    E2.sab.push(...F3.map((H) => H.id));
    return n > 3 ? 4 : 0;
  }
  const hay = (k) => L2.some((H) => H.id === k), an = E2.sab.some((k) => !hay(k));
  E2.pv = 3;
  let oro = 0;
  if (an && !antes) {
    for (const H of L2) if ((H.esc || H.ap) && H.niv > 2 && E2.sab.includes(H.id)) oro += precioH(H);
  }
  E2.banco += oro;
  E2.sab = [.../* @__PURE__ */ new Set([...E2.sab.filter(hay), ...L2.filter((H) => !H.nue && H.niv <= (an || antes ? n : 2)).map((H) => H.id)])];
  let p = 0;
  if (E2.arb) {
    for (const k in E2.arb) if (!["f", "v", "m", "d"].includes(k) && !hay(k)) {
      delete E2.arb[k];
      p = 1;
    }
  }
  return an ? 1 + p : 0;
};
var cambiaH = (E2) => {
  if (E2.tm) return 0;
  E2.tm = 1;
  const S = SALEN[E2.v], n = nivDe(E2.exp);
  let d = 0;
  for (const k of E2.sab) if (S[k] > 2) d += precioH({ niv: S[k] });
  E2.sab = [.../* @__PURE__ */ new Set([...E2.sab.filter((k) => HECH[E2.v].some((H) => H.id === k)), ...HECH[E2.v].filter((H) => !H.nue && H.niv <= n).map((H) => H.id)])];
  E2.banco += d;
  return d;
};
var COMP = ["granito", "criadora", "diablillo", "loboesp"];
var sinComp = (E2) => {
  const n = E2.sab.length;
  E2.sab = E2.sab.filter((k) => !COMP.includes(k));
  if (E2.sab.length < n) E2.banco += 3560;
  return E2;
};
var CET = ["jefe", "guardia", "pk", "apuros", "muerte", "racha", "grupo", "evento"];
var LLENO = 26;
var VID = [[170, 15], [150, 10], [125, 5], [130, 5], [125, 6], [155, 10], [185, 14]];
var mundo_default = { async fetch(q, env) {
  const u = new URL(q.url);
  if (u.pathname === "/") return new Response("Pueblo de las Cenizas: servidor en marcha.");
  if (u.pathname === "/aviso" || u.pathname === "/avisos" || u.pathname === "/copias" || u.pathname === "/boleto" || u.pathname === "/cinta" || u.pathname === "/cintas") return env.MUNDO.get(env.MUNDO.idFromName("uno")).fetch(q);
  if (u.pathname !== "/mundo") return new Response("", { status: 404 });
  if (q.headers.get("Upgrade") !== "websocket") return new Response("", { status: 426 });
  if (!ORI.test(q.headers.get("Origin") || "")) return new Response("", { status: 403 });
  return env.MUNDO.get(env.MUNDO.idFromName("uno")).fetch(q);
} };
var INI = { oro: 15e3, o: [["vidaG", 30], ["manaG", 30], ["am_alma", 1], ["r_fin", 10]] };
var COPT = ["jug", "eco", "amigo", "clan", "clanm", "fondo", "obra", "merc", "pend", "casa", "sub", "boleto", "gue", "tumba", "mqv"];
var LUG = [{ "k": "ev_valdoria", "n": "Mordak, el Sin Tumba", "c": "Valdoria", "x": 1671, "y": 899, "mv": 45e3 }, { "k": "ev_khazgar", "n": "Gorvash, el Rompemontes", "c": "Khazgar", "x": 1876, "y": 1001, "mv": 26e4 }, { "k": "ev_lirien", "n": "La Zarza Madre", "c": "Lirien", "x": 1639, "y": 1173, "mv": 11e4 }, { "k": "ev_vadoscuro", "n": "Vesna, la Dama del Pantano", "c": "Vadoscuro", "x": 2089, "y": 913, "mv": 52e4 }, { "k": "ev_darzahir", "n": "Azhar, el Sol Negro", "c": "Dar-Zahir", "x": 1223, "y": 971, "mv": 11e5 }, { "k": "ev_edrath", "n": "Kaelthor, el Ala Rota", "c": "Edrath", "x": 2784, "y": 1413, "mv": 24e5 }, { "k": "ev_corsaria", "n": "Capitán Ahogado Drevan", "c": "Bahía Corsaria", "x": 1200, "y": 323, "mv": 8e5 }, { "k": "ev_skarnheim", "n": "Hrimgar, el Invierno", "c": "Skarnheim", "x": 1801, "y": 383, "mv": 42e5 }];
var TUM = 20 * 6e4;
var DURA = 30 * 6e4;
var NIVEV = { ev_valdoria: 30, ev_lirien: 50, ev_khazgar: 80, ev_vadoscuro: 120, ev_corsaria: 150, ev_darzahir: 180, ev_edrath: 260, ev_skarnheim: 350 };
var Mundo = class {
  constructor(ctx, env) {
    this.env = env;
    this.S = ctx.storage.sql;
    this.J = /* @__PURE__ */ new Map();
    this.M = /* @__PURE__ */ new Map();
    this.G = /* @__PURE__ */ new Map();
    this.AV = /* @__PURE__ */ new Map();
    this.T = /* @__PURE__ */ new Map();
    this.id = 1;
    this.reloj = null;
    this.ev = null;
    this.LU = LUG;
    this.SU = /* @__PURE__ */ new Map();
    this.S.exec(`CREATE TABLE IF NOT EXISTS jug(uid TEXT PRIMARY KEY,n TEXT,nk TEXT,v INT,l INT,e REAL,t INT,cal INT DEFAULT 0,ch INT DEFAULT 0,fr TEXT DEFAULT '[]');CREATE INDEX IF NOT EXISTS j1 ON jug(nk);CREATE INDEX IF NOT EXISTS j2 ON jug(e);
CREATE TABLE IF NOT EXISTS chat(id INTEGER PRIMARY KEY AUTOINCREMENT,de TEXT,a TEXT,n TEXT,m TEXT,t INT,le INT DEFAULT 0);CREATE INDEX IF NOT EXISTS ch1 ON chat(a,id);CREATE INDEX IF NOT EXISTS ch2 ON chat(de,id);CREATE TABLE IF NOT EXISTS tumba(id INTEGER PRIMARY KEY AUTOINCREMENT,uid TEXT,n TEXT,x REAL,y REAL,j TEXT,t INT);CREATE TABLE IF NOT EXISTS repo(id INTEGER PRIMARY KEY AUTOINCREMENT,n TEXT,m TEXT,c TEXT,t INT);CREATE TABLE IF NOT EXISTS amigo(uid TEXT,otro TEXT,PRIMARY KEY(uid,otro));CREATE TABLE IF NOT EXISTS clan(id INTEGER PRIMARY KEY AUTOINCREMENT,n TEXT,nk TEXT UNIQUE,lider TEXT,av TEXT DEFAULT '');CREATE TABLE IF NOT EXISTS cita(k TEXT PRIMARY KEY,t INT,i INT);CREATE TABLE IF NOT EXISTS gue(id INTEGER PRIMARY KEY AUTOINCREMENT,a INT,b INT,na TEXT,nb TEXT,pa INT DEFAULT 0,pb INT DEFAULT 0,fin INT,est INT DEFAULT 0,gan INT DEFAULT 0);CREATE TABLE IF NOT EXISTS clanm(uid TEXT PRIMARY KEY,cid INT,r INT);
CREATE TABLE IF NOT EXISTS merc(id INTEGER PRIMARY KEY AUTOINCREMENT,uid TEXT,n TEXT,k TEXT,c INT,mj INT,p INT,t INT);CREATE TABLE IF NOT EXISTS pend(id INTEGER PRIMARY KEY AUTOINCREMENT,uid TEXT,j TEXT);CREATE TABLE IF NOT EXISTS casa(id TEXT PRIMARY KEY,uid TEXT,n TEXT,v INT,mb TEXT DEFAULT '[]',inv TEXT DEFAULT '[]');CREATE TABLE IF NOT EXISTS sub(id TEXT PRIMARY KEY,uid TEXT,n TEXT,p INT,fin INT);CREATE TABLE IF NOT EXISTS fallo(v INT,ap TEXT,m TEXT,n INT,t0 INT,t1 INT,PRIMARY KEY(v,ap,m));CREATE TABLE IF NOT EXISTS eco(uid TEXT PRIMARY KEY,cr TEXT,j TEXT,t INT);CREATE TABLE IF NOT EXISTS boleto(c TEXT PRIMARY KEY,uid TEXT,cta TEXT,id TEXT,p INT,r INT,est INT,t INT);CREATE TABLE IF NOT EXISTS cinta(id INTEGER PRIMARY KEY AUTOINCREMENT,uid TEXT,n TEXT,l INT,t INT,dur INT,x REAL,y REAL,et TEXT,qs TEXT,pts INT,sz INT,g INT DEFAULT 0);CREATE INDEX IF NOT EXISTS ci1 ON cinta(t);CREATE TABLE IF NOT EXISTS cintab(id INTEGER PRIMARY KEY,b BLOB);CREATE TABLE IF NOT EXISTS nocin(nk TEXT PRIMARY KEY);CREATE TABLE IF NOT EXISTS fluidez(v INT,ap TEXT,n INT,ms REAL,lentos REAL,pausas REAL,PRIMARY KEY(v,ap))`);
    this.S.exec("CREATE TABLE IF NOT EXISTS obra(k TEXT PRIMARY KEY,n INT,meta INT,fin INT,t INT,top TEXT DEFAULT '{}');CREATE TABLE IF NOT EXISTS mqv(s INT,i INT,uid TEXT,PRIMARY KEY(s,i,uid));CREATE TABLE IF NOT EXISTS fondo(cid INTEGER PRIMARY KEY,f INT,top TEXT DEFAULT '{}')");
    this.OB = Object.fromEntries(this.q("SELECT * FROM obra").map((o) => [o.k, { ...o, top: JSON.parse(o.top) }]));
    for (const k in OBRA) if (!this.OB[k]) this.OB[k] = { k, n: 0, meta: OBM, fin: 0, t: 0, top: {} };
    this.CF = new Map(this.q("SELECT cid,f FROM fondo").map((q) => [q.cid, q.f]));
    this.GU = this.q("SELECT * FROM gue WHERE est=1");
    if (!this.q("SELECT k FROM cita WHERE k='mapa2'")[0]) {
      for (const t of ["casa", "sub"]) for (const q of this.q("SELECT id FROM " + t)) {
        const id = mudaCasa(q.id);
        if (id !== q.id && !CASAS[q.id] && CASAS[id]) this.S.exec("UPDATE " + t + " SET id=? WHERE id=?", id, q.id);
      }
      for (const q of this.q("SELECT id,j FROM pend")) {
        const o = JSON.parse(q.j);
        if (o.casa && !CASAS[o.casa]) {
          o.casa = mudaCasa(o.casa);
          this.S.exec("UPDATE pend SET j=? WHERE id=?", JSON.stringify(o), q.id);
        }
      }
      for (const q of this.q("SELECT id,x,y FROM tumba")) {
        const [x, y] = muda(q.x, q.y);
        if (x !== q.x || y !== q.y) this.S.exec("UPDATE tumba SET x=?,y=? WHERE id=?", x, y, q.id);
      }
      this.S.exec("INSERT INTO cita VALUES('mapa2',1,0)");
    }
    for (const q of this.q("SELECT * FROM tumba")) {
      const o = { id: "t" + q.id, tb: q.id, k: "tumba", n: 1, mj: 0, x: q.x, y: q.y, t: q.t, de: q.uid, due: q.n, L: JSON.parse(q.j) };
      this.SU.set(o.id, o);
    }
  }
  q(s, ...a) {
    return [...this.S.exec(s, ...a)];
  }
  manda(j, o) {
    try {
      j.ws.send(JSON.stringify(o));
    } catch (e) {
    }
  }
  cerca(x, y, o, menos, r = VE2) {
    const s = JSON.stringify(o);
    for (const j of this.J.values()) if (j !== menos && hip2(j.x - x, j.y - y) < r && (!menos || (j.av || null) === (menos.av || null))) try {
      j.ws.send(s);
    } catch (e) {
    }
  }
  por(id) {
    for (const j of this.J.values()) if (j.id === id) return j;
  }
  porN(n) {
    const k = nk(n);
    for (const j of this.J.values()) if (j.nk === k) return j;
  }
  // ---------- copia de seguridad: una al dia, en otro objeto aparte, comprimida. Se guardan 14. Desde ahi se recupera a un jugador o todo
  async copia(t) {
    const d = diaDe(t);
    if (this.cop === d) return;
    this.cop = d;
    if (this.q("SELECT t FROM cita WHERE k='copia'")[0]?.t === d) return;
    try {
      for (const j of this.J.values()) this.escribe(j);
      const o = {};
      for (const k of COPT) o[k] = this.q("SELECT * FROM " + k);
      const b = await new Response(new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
      const r = await this.env.MUNDO.get(this.env.MUNDO.idFromName("copia")).fetch("https://copia/guardar?d=" + d + "&n=" + o.eco.length, { method: "POST", body: b });
      if (!r.ok) throw 0;
      this.S.exec("INSERT OR REPLACE INTO cita VALUES('copia',?,0)", d);
    } catch (e) {
      this.cop = 0;
      this.copT = t + 6e5;
      if (this.env.PRUEBA) console.log("ERR copia", e && e.stack);
    }
  }
  // el objeto de las copias solo atiende al mundo: desde afuera no se llega aqui
  async guardaC_(rq, u) {
    this.S.exec("CREATE TABLE IF NOT EXISTS copia(d INT,p INT,n INT,t INT,b BLOB,PRIMARY KEY(d,p))");
    if (u.pathname === "/guardar") {
      const b = new Uint8Array(await rq.arrayBuffer()), d = +u.searchParams.get("d"), n = +u.searchParams.get("n");
      if (!d || !b.length) return new Response("", { status: 400 });
      this.S.exec("DELETE FROM copia WHERE d=?", d);
      for (let i = 0, p = 0; i < b.length; i += 1e6, p++) this.S.exec("INSERT INTO copia VALUES(?,?,?,?,?)", d, p, n, Date.now(), b.slice(i, i + 1e6).buffer);
      this.S.exec("DELETE FROM copia WHERE d NOT IN (SELECT DISTINCT d FROM copia ORDER BY d DESC LIMIT 14)");
      return new Response("ok");
    }
    if (u.pathname === "/lista") return Response.json(this.q("SELECT d,n,max(t) t,sum(length(b)) bytes FROM copia GROUP BY d ORDER BY d DESC"));
    const L2 = this.q("SELECT b FROM copia WHERE d=? ORDER BY p", +u.searchParams.get("d"));
    return L2.length ? new Response(new Blob(L2.map((q) => q.b))) : new Response("", { status: 404 });
  }
  // solo con la llave de lectura. ?j=nombre&d=dia mira a un jugador en esa copia; con &si=1 lo devuelve a como estaba
  async copias(u) {
    const R2 = (o2, s = 200) => new Response(JSON.stringify(o2, null, 1), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
    if (!this.env.LEE || u.searchParams.get("k") !== this.env.LEE) return R2({}, 403);
    const C = this.env.MUNDO.get(this.env.MUNDO.idFromName("copia")), d = Math.floor(+u.searchParams.get("d")) || 0, n = u.searchParams.get("j");
    if (!d) return R2({ copias: await (await C.fetch("https://copia/lista")).json() });
    const r = await C.fetch("https://copia/lee?d=" + d);
    if (!r.ok) return R2({ error: "no hay copia de ese dia" }, 404);
    const o = JSON.parse(await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).text());
    if (!n) return R2({ d, filas: Object.fromEntries(COPT.map((k) => [k, o[k].length])) });
    const f = o.jug.find((q) => q.nk === nk(n)), e = f && o.eco.find((q) => q.uid === f.uid);
    if (!e) return R2({ error: "ese jugador no esta en la copia" }, 404);
    const E2 = JSON.parse(e.j), v = { n: f.n, nivel: nivDe(E2.exp), exp: E2.exp, oro: dinero(E2), eq: E2.eq, moch: E2.moch.length, cofre: E2.cofre.length };
    if (u.searchParams.get("si") !== "1") return R2(v);
    const j = this.J.get(f.uid);
    if (j) {
      try {
        j.ws.close(4e3, "copia");
      } catch (x) {
      }
      this.sale(j);
    }
    const an = this.q("SELECT j FROM eco WHERE uid=?", f.uid)[0];
    this.S.exec("CREATE TABLE IF NOT EXISTS antes(uid TEXT,t INT,j TEXT)");
    if (an) this.S.exec("INSERT INTO antes VALUES(?,?,?)", f.uid, Date.now(), an.j);
    this.S.exec("INSERT OR REPLACE INTO eco VALUES(?,?,?,?)", e.uid, e.cr, e.j, Date.now());
    return R2({ ...v, devuelto: 1 });
  }
  // avisos anonimos: fallos del juego y como le va de fluidez a cada tipo de aparato. No guarda nombres, cuentas ni direcciones
  async aviso(q) {
    const u0 = new URL(q.url);
    if (u0.pathname === "/boleto") {
      const b = this.q("SELECT cta,id,p FROM boleto WHERE c=? AND est=0", String(u0.searchParams.get("c")).slice(0, 40))[0];
      return new Response(JSON.stringify(b || {}), { status: b ? 200 : 404, headers: { "content-type": "application/json", "cache-control": "no-store" } });
    }
    const o = q.headers.get("Origin") || "", C = { "access-control-allow-origin": ORI.test(o) ? o : "null", "cache-control": "no-store" };
    if (new URL(q.url).pathname === "/avisos") return new Response(JSON.stringify({ ahora: (/* @__PURE__ */ new Date()).toISOString(), jugando: this.J.size, maximo: this.mxj || 0, ...this.env.LEE && u0.searchParams.get("k") === this.env.LEE ? { ...u0.searchParams.get("j") ? { jugador: (() => {
      const u = this.uidDe(u0.searchParams.get("j"));
      if (!u) return null;
      const v2 = this.J.get(u.uid), r = v2 ? 0 : this.q("SELECT j FROM eco WHERE uid=?", u.uid)[0], E2 = v2 ? v2.E : r && JSON.parse(r.j);
      return E2 && { n: u.n, on: !!v2, v: E2.v, nivel: nivDe(E2.exp), exp: E2.exp, oro: dinero(E2), sab: E2.sab, eq: E2.eq, sk: E2.sk, moch: E2.moch, cofre: E2.cofre };
    })() } : {}, reportes: this.q("SELECT id,n,m,c,t FROM repo ORDER BY id DESC LIMIT 60") } : {}, fallos: this.q("SELECT v,ap,m,n,t0,t1 FROM fallo ORDER BY t1 DESC LIMIT 60"), fluidez: this.q("SELECT v,ap,n,ms,lentos,pausas FROM fluidez ORDER BY v DESC LIMIT 60") }, null, 1), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
    if (q.method !== "POST" || !ORI.test(o)) return new Response("", { status: 403 });
    const t = Date.now();
    if (t - (this.ta || 0) > 6e4) {
      this.ta = t;
      this.na = 0;
    }
    if (++this.na > 120) return new Response("", { status: 429, headers: C });
    let d;
    try {
      const s = await q.text();
      if (s.length > 1500) throw 0;
      d = JSON.parse(s);
    } catch (e) {
      return new Response("", { status: 400, headers: C });
    }
    const v = ent3(d.v, 0, 99999), ap = txt(d.ap, 24);
    if (d.f) {
      const m = txt(d.f, 260);
      if (m) {
        if (this.q("SELECT count(*) c FROM fallo")[0].c > 400) this.S.exec("DELETE FROM fallo WHERE t1<?", t - 3 * 864e5);
        if (this.q("SELECT count(*) c FROM fallo")[0].c < 600) this.S.exec("INSERT INTO fallo(v,ap,m,n,t0,t1) VALUES(?,?,?,1,?,?) ON CONFLICT(v,ap,m) DO UPDATE SET n=n+1,t1=excluded.t1", v, ap, m, t, t);
      }
    } else if (d.s > 20) this.S.exec("INSERT INTO fluidez(v,ap,n,ms,lentos,pausas) VALUES(?,?,1,?,?,?) ON CONFLICT(v,ap) DO UPDATE SET ms=(ms*n+excluded.ms)/(n+1),lentos=(lentos*n+excluded.lentos)/(n+1),pausas=(pausas*n+excluded.pausas)/(n+1),n=n+1", v, ap, num2(d.ms, 1, 500), num2(d.le, 0, 9999), num2(d.pa, 0, 999));
    return new Response("ok", { headers: C });
  }
  // ---------- repeticiones de las peleas: las manda cada jugador, solo las lee la cuenta duena, y se borran a los 7 dias salvo las guardadas
  async cintas(q) {
    const u = new URL(q.url), o = q.headers.get("Origin") || "", C = { "access-control-allow-origin": ORI.test(o) ? o : "null", "cache-control": "no-store" }, no = (e) => new Response("", { status: e, headers: C });
    const llave = !!this.env.LEE && u.searchParams.get("k") === this.env.LEE;
    if (q.method === "GET") {
      if (!llave) return no(403);
      return new Response(JSON.stringify({ n: this.q("SELECT count(*) c,coalesce(sum(sz),0) s FROM cinta")[0], l: this.listaC(60) }), { headers: C });
    }
    if (q.method !== "POST" || !ORI.test(o) && !llave || +(q.headers.get("content-length") || 0) > CINTA_M + 4e3) return no(403);
    const B = new Uint8Array(await q.arrayBuffer());
    if (B.length < 4 || B.length > CINTA_M + 4e3) return no(413);
    const L2 = B[0] | B[1] << 8;
    let m;
    try {
      m = JSON.parse(new TextDecoder().decode(B.subarray(2, 2 + L2)));
    } catch (e) {
      return no(400);
    }
    let j = null;
    if (typeof m.s === "string" && m.s.length > 20) {
      for (const v of this.J.values()) if (v.ci === m.s) j = v;
    }
    if (!j && !llave) return no(403);
    if (u.pathname === "/cintas" || m.id) {
      if (!llave && !j.ad) return no(403);
      if (!m.id) return new Response(JSON.stringify({ l: this.listaC(300) }), { headers: C });
      const f = this.q("SELECT b FROM cintab WHERE id=?", ent3(m.id, 1, 1e12))[0];
      return f ? new Response(f.b, { headers: C }) : no(404);
    }
    const t = Date.now();
    if (!j || j.sinC) return no(403);
    if (t - (j.ct || 0) < 15e3) return no(429);
    j.ct = t;
    const D3 = B.slice(2 + L2);
    if (D3.length < 60 || D3[0] !== 31 || D3[1] !== 139) return no(400);
    const h = this.q("SELECT count(*) c FROM cinta WHERE uid=? AND t>?", j.uid, t - 864e5)[0].c;
    if (h >= 80) return no(429);
    const et = (Array.isArray(m.et) ? m.et : []).filter((k) => CET.includes(k)).slice(0, 10);
    if (j.raro) {
      et.push("raro");
      j.raro = 0;
    }
    const qs = (Array.isArray(m.qs) ? m.qs : []).slice(0, 12).map((n) => txt(n, 30)).filter(Boolean);
    this.S.exec("INSERT INTO cinta(uid,n,l,t,dur,x,y,et,qs,pts,sz) VALUES(?,?,?,?,?,?,?,?,?,?,?)", j.uid, j.n, j.l, t, ent3(m.dur, 0, 600), num2(m.x, -9999, 9999), num2(m.y, -9999, 9999), et.join(), qs.join("|"), ent3(m.pts, 0, 999) + (et.includes("raro") ? 200 : 0), D3.length);
    const id = this.q("SELECT last_insert_rowid() i")[0].i;
    this.S.exec("INSERT INTO cintab(id,b) VALUES(?,?)", id, D3.buffer);
    this.limpiaC(t);
    return new Response("ok", { headers: C });
  }
  listaC(n) {
    const no = new Set(this.q("SELECT nk FROM nocin").map((q) => q.nk));
    return this.q("SELECT * FROM cinta ORDER BY g DESC,t DESC LIMIT ?", n).map(({ uid, ...c }) => ({ ...c, oc: c.qs.split("|").filter((k) => no.has(nk(k))) }));
  }
  borraC(id) {
    this.S.exec("DELETE FROM cinta WHERE id=?", id);
    this.S.exec("DELETE FROM cintab WHERE id=?", id);
  }
  limpiaC(t) {
    for (const c of this.q("SELECT id FROM cinta WHERE g=0 AND t<?", t - CINTA_D)) this.borraC(c.id);
    for (let k = 0; k < 50 && this.q("SELECT coalesce(sum(sz),0) s FROM cinta")[0].s > CINTA_T; k++) {
      const c = this.q("SELECT id FROM cinta WHERE g=0 ORDER BY pts,t LIMIT 1")[0];
      if (!c) break;
      this.borraC(c.id);
    }
  }
  m_cg(j, d) {
    if (j.ad) this.S.exec("UPDATE cinta SET g=? WHERE id=?", d.g ? 1 : 0, ent3(d.id, 1, 1e12));
  }
  m_cb(j, d) {
    if (j.ad) this.borraC(ent3(d.id, 1, 1e12));
  }
  // quien no quiere salir en los videos: no se graba lo suyo, y en lo de los demas sale sin nombre
  m_nc(j, d) {
    j.sinC = d.v ? 1 : 0;
    if (d.v) {
      this.S.exec("INSERT OR IGNORE INTO nocin VALUES(?)", j.nk);
      for (const c of this.q("SELECT id FROM cinta WHERE uid=?", j.uid)) this.borraC(c.id);
    } else this.S.exec("DELETE FROM nocin WHERE nk=?", j.nk);
  }
  async fetch(rq) {
    const u_ = new URL(rq.url), pt = u_.pathname;
    if (u_.host === "copia") return this.guardaC_(rq, u_);
    if (pt === "/copias") return this.copias(u_);
    if (pt === "/cinta" || pt === "/cintas") return this.cintas(rq);
    if (pt !== "/mundo") return this.aviso(rq);
    const [a, b] = Object.values(new WebSocketPair());
    b.accept();
    let j = null, cola = Promise.resolve(), cu = 40, tc = Date.now(), mal = 0;
    const t0 = setTimeout(() => {
      if (!j) b.close(4001, "sin saludo");
    }, 12e3);
    b.addEventListener("message", (m) => {
      const t = Date.now();
      cu = Math.min(60, cu + (t - tc) * 0.03);
      tc = t;
      if ((cu -= 1) < 0) {
        if (++mal > 400) b.close(4008, "demasiado");
        return;
      }
      if (typeof m.data !== "string" || m.data.length > (this.env.PRUEBA ? 3e5 : 6e3)) return;
      let d;
      try {
        d = JSON.parse(m.data);
      } catch (e) {
        return;
      }
      if (!d || typeof d !== "object") return;
      if (!j) {
        if (d.t === "hola") cola = cola.then(async () => {
          if (j) return;
          try {
            j = await this.entra(b, d);
          } catch (e) {
            this.manda({ ws: b }, { t: "no" });
            b.close(4003, "cuenta");
          }
        });
        return;
      }
      j.vis = t;
      const f = this["m_" + d.t];
      if (typeof d.t === "string" && /^[a-z]{1,3}$/.test(d.t) && f) try {
        const q = f.call(this, j, d);
        q && q.catch && q.catch(() => 0);
      } catch (e) {
        if (this.env.PRUEBA) console.log("ERR", d.t, e.stack);
      }
    });
    const fin = () => {
      clearTimeout(t0);
      if (j && this.J.get(j.uid) === j) this.sale(j);
    };
    b.addEventListener("close", fin);
    b.addEventListener("error", fin);
    return new Response(null, { status: 101, webSocket: a });
  }
  // ---------- economia: el estado de cada personaje vive aqui y se guarda cada pocos segundos
  async abreE(u, d) {
    const f = this.q("SELECT cr,j FROM eco WHERE uid=?", u.uid)[0];
    if (f && f.cr === u.cr) {
      const E3 = { ...nueva(u.v), ...JSON.parse(f.j) };
      if (E3.casa && !CASAS[E3.casa.id]) {
        const id = mudaCasa(E3.casa.id);
        if (CASAS[id]) {
          E3.casa.id = id;
          this.S.exec("UPDATE eco SET j=? WHERE uid=?", JSON.stringify(E3), u.uid);
        }
      }
      if (E3.v === u.v) return sinComp(E3);
    }
    let g, ch = false, tp = 1e12;
    if (this.env.PRUEBA) {
      g = d.pr || { h: { exp: expDe(u.l) } };
      ch = !!d.ch;
    } else {
      g = await viejo(u);
      ch = !(Date.parse(u.cr) < LANZA) || !!f;
      const a = this.q("SELECT e FROM jug WHERE uid=?", u.uid)[0];
      tp = a ? a.e * 1.2 + 2e5 : expDe(101) - 1;
    }
    const E2 = importa(u.v, g, ch, tp);
    E2.tm = 1;
    this.S.exec("INSERT OR REPLACE INTO eco VALUES(?,?,?,?)", u.uid, u.cr, JSON.stringify(E2), Date.now());
    return E2;
  }
  escribe(j) {
    j.suc = 0;
    this.S.exec("UPDATE eco SET j=?,t=? WHERE uid=?", JSON.stringify(j.E), Date.now(), j.uid);
  }
  // partes que cambiaron desde lo ultimo que se le mando; todo: manda el estado entero
  partes(j, todo) {
    const S = {};
    let h = 0;
    for (const k in PAR) {
      const v = PAR[k](j.E), t = JSON.stringify(v === void 0 ? null : v);
      if (todo || j.sg[k] !== t) {
        j.sg[k] = t;
        S[k] = v === void 0 ? null : v;
        h = 1;
      }
    }
    if (h && !todo) j.suc = 1;
    const l = nivDe(j.E.exp);
    j.e = j.E.exp;
    if (l !== j.l) {
      j.l = l;
      this.cambia(j);
    }
    return h ? S : void 0;
  }
  eco(j, o = {}, todo) {
    const S = this.partes(j, todo);
    if (S || o.q !== void 0 || o.m) this.manda(j, { t: "ec", u: j.uq, ...o, S });
  }
  conE(uid, f) {
    const j = this.J.get(uid);
    if (j) {
      const r2 = f(j.E, j);
      this.eco(j);
      this.escribe(j);
      return r2;
    }
    const q = this.q("SELECT j FROM eco WHERE uid=?", uid)[0];
    if (!q) return;
    const E2 = JSON.parse(q.j), r = f(E2);
    this.S.exec("UPDATE eco SET j=?,t=? WHERE uid=?", JSON.stringify(E2), Date.now(), uid);
    return r;
  }
  m_ac(j, d) {
    const q = ent3(d.q, 0, 1e9), f = typeof d.o === "string" && Object.hasOwn(ACC, d.o) && ACC[d.o];
    let m = "No se pudo.";
    if (f) {
      try {
        m = f(j.E, d.a && typeof d.a === "object" ? d.a : {}, j, { tumba: (o, L2) => this.tumba(o, L2), tumbaQ: (q2, o) => this.tumbaQ(q2, o), cuerpo: (id, q2) => {
          for (const o of this.J.values()) if (o.cu.get(id) === q2) {
            this.manda(o, { t: "lx", c: id, L: q2.L });
            if (!q2.L.length && !q2.pub) o.cu.delete(id);
          }
        }, aventura: (o) => o.av ? (this.avCae(o), 1) : 0, casa: (o) => this.casaE(o), puedeTirar: (o) => {
          let n = 0;
          for (const q2 of this.SU.values()) if (q2.de === o.uid) n++;
          return n < 60 && this.SU.size < 4e3;
        }, tira: (o, k, n, mj, x, y) => {
          const id = this.id++, q2 = { id, k, n, mj, x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, t: Date.now(), de: o.uid };
          this.SU.set(id, q2);
          this.sueloA(q2);
        }, ver: (id) => this.SU.get(id), levanta: (q2) => this.sueloQ(q2) }) || "";
      } catch (e) {
        if (this.env.PRUEBA) console.log("ERR ac", d.o, e.stack);
        m = "No se pudo.";
      }
    }
    j.uq = q;
    if (d.o === "sk") j.sg.sk = "";
    const r = j.res;
    j.res = null;
    m ? this.eco(j, { q, m, o: d.o }, 1) : this.eco(j, r ? { q, r, o: d.o } : { q });
    if (!m && (d.o === "tt" || d.o === "lg")) this.cambia(j);
    if (!m && ["di", "pr", "gb", "gk", "lu", "da", "ap", "as", "bo", "ad", "me", "cp", "f", "mc", "zm", "e", "lg", "tt", "en", "pg", "ca", "to", "lp"].includes(d.o) || !m && d.o === "c" && EQ[d.a && d.a.k]) this.escribe(j);
  }
  m_ae(j) {
    this.eco(j, {}, 1);
  }
  casaE(j) {
    const c = j.E.casa;
    if (c) this.S.exec("INSERT INTO casa(id,uid,n,v,mb,inv) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET uid=excluded.uid,n=excluded.n,v=excluded.v,mb=excluded.mb,inv=excluded.inv", c.id, j.uid, j.n, Math.max(c.v + SEM, Date.now() + SEM), JSON.stringify(c.mb), JSON.stringify(c.inv));
  }
  sinCasa(j) {
    const E2 = j.E, c = E2.casa;
    if (!c) return;
    E2.mue.push(...c.mb.map((m) => m[0]));
    E2.casa = null;
    for (const q of this.q("SELECT id FROM casa WHERE uid=?", j.uid)) {
      this.S.exec("DELETE FROM casa WHERE id=?", q.id);
      this.todos({ t: "hd", id: q.id, n: "" });
    }
  }
  // la renta sale sola del banco; con dos semanas de deuda la casa se pierde
  renta(j, entra) {
    const c = j.E.casa, t = Date.now();
    if (!c) return;
    const o = this.q("SELECT uid,n FROM casa WHERE id=? AND v>?", c.id, t)[0];
    if (o && o.uid !== j.uid) {
      j.E.mue.push(...c.mb.map((m) => m[0]));
      j.E.casa = null;
      j.E.banco += c.p;
      return this.manda(j, { t: "av", m: "Tu casa ahora es de " + o.n + ". Te devolvimos una semana de renta y tus muebles están guardados." });
    }
    let p = 0;
    while (t >= c.v && j.E.banco >= c.p) {
      j.E.banco -= c.p;
      c.v += SEM;
      p++;
    }
    if (p) this.manda(j, { t: "av", m: "Se pagó la renta de tu casa: " + (c.p * p).toLocaleString("es") + " de oro del banco." });
    if (t >= c.v + SEM) {
      this.sinCasa(j);
      return this.manda(j, { t: "av", m: "Perdiste tu casa por no pagar la renta. Tus muebles están guardados y lo de los arcones te espera en el casillero." });
    }
    if (p || entra) this.casaE(j);
  }
  async entra(ws, d) {
    const u = await quien(d.tok, this.env, d.p === 2), E2 = d.e === 2 && d.mp === 2 ? await this.abreE(u, d) : null, bas = u.uid.replace(/_2$/, "");
    if (!E2) {
      this.manda({ ws }, { t: "vj" });
      throw 0;
    }
    u.l = nivDe(E2.exp);
    u.e = E2.exp;
    this.cierraSub(Date.now());
    for (const v of [this.J.get(bas), this.J.get(bas + "_2")]) if (v) {
      this.manda(v, { t: "otro" });
      try {
        v.ws.close(4009, "otra ventana");
      } catch (e) {
      }
      this.sale(v);
    }
    const f = this.q("SELECT * FROM jug WHERE uid=?", u.uid)[0] || { cal: 0, ch: 0, fr: "[]" }, c = this.q("SELECT m.cid,m.r,c.n FROM clanm m JOIN clan c ON c.id=m.cid WHERE m.uid=?", u.uid)[0];
    const j = { ws, uid: u.uid, id: this.id++, n: u.n, nk: nk(u.n), v: ent3(u.v, 0, 6), l: u.l, e: Math.max(u.e, 0), te: Date.now(), x: num2(d.x, -9999, 9999), y: num2(d.y, -9999, 9999), a: 0, h: 100, s: 0, k: txt(d.k, 80), cal: f.ch > Date.now() ? f.cal : 0, ch: f.ch, fr: JSON.parse(f.fr || "[]").filter((t) => Date.now() - t < 864e5), vs: /* @__PURE__ */ new Set(), ve: /* @__PURE__ */ new Set(), vm: /* @__PURE__ */ new Set(), ag: /* @__PURE__ */ new Map(), vis: Date.now(), clan: c ? { id: c.cid, n: c.n, r: c.r } : null, tc: 0, E: null, sg: {}, cu: /* @__PURE__ */ new Map(), uq: 0, suc: 0, pt: Date.now(), gp: { t: 0, s: 0 }, tok: u.tok, ad: u.ad === true && !/_2$/.test(u.uid), ci: crypto.randomUUID(), sinC: this.q("SELECT nk FROM nocin WHERE nk=?", nk(u.n)).length };
    {
      const r = this.q("SELECT j FROM eco WHERE uid=?", u.uid)[0];
      j.E = { ...nueva(u.v), ...JSON.parse(r.j) };
      j.l = nivDe(j.E.exp);
      j.e = j.E.exp;
      j.dev = cambiaH(j.E);
      j.prop = propiosH(j.E);
      descansa(j.E);
    }
    this.J.set(u.uid, j);
    this.mxj = Math.max(this.mxj || 0, this.J.size);
    this.guarda(j);
    this.manda(j, { t: "hola", ci: j.ci, sc: j.sinC ? 1 : 0, ...j.ad ? { ad: 1 } : {}, id: j.id, h: Date.now(), cal: j.cal, ch: j.ch, clan: j.clan && { n: j.clan.n, r: j.clan.r }, en: this.J.size, casas: this.q("SELECT id,n FROM casa WHERE v>?", Date.now()).map((q) => [q.id, q.n]), ev: this.evento(), as: this.asalto(), px: this.proximos(), x2: this.x2(), sub: this.q("SELECT * FROM sub").map((s) => [s.id, s.n, s.p, s.fin, s.uid === j.uid ? 1 : 0]) });
    this.avVuelve(j);
    this.renta(j, 1);
    this.entrega(j);
    this.eco(j, {}, 1);
    if (j.dev) this.manda(j, { t: "av", m: "Los hechizos cambiaron. Ya sabes todos los nuevos de tu nivel y te devolvimos " + j.dev.toLocaleString("es") + " de oro al banco." });
    if (j.prop === 4) this.manda(j, { t: "av", k: "ev", m: "El ataque básico ahora va aparte y en tu barra cabe una habilidad más. Abre el libro para verlas." });
    else if (j.prop) this.manda(j, { t: "av", k: "ev", m: "¡Los poderes ahora son nuestros! Ya sabes todos los de tu nivel." + (j.prop > 1 ? " También recuperaste los puntos del Árbol de poder que tenías en los de antes." : "") + " Abre el libro para verlos." });
    {
      const l = this.misT(j);
      if (l.length) this.manda(j, { t: "tu", l });
    }
    this.boletos(j);
    this.todos({ t: "en", n: this.J.size });
    for (const a of this.q("SELECT uid FROM amigo WHERE otro=?", j.uid)) {
      const o = this.J.get(a.uid);
      o && this.manda(o, { t: "av", m: j.n + " entró al juego.", k: "amigo" });
    }
    if (!this.reloj) this.reloj = setInterval(() => this.tic(), 130);
    return j;
  }
  sale(j) {
    this.J.delete(j.uid);
    if (j.E) j.E.uv = Date.now();
    this.guarda(j);
    this.escribe(j);
    this.trCorta(j);
    if (j.g) this.grSale(j, 1);
    if (j.av) {
      j.av.u.get(j.uid).f = Date.now();
      j.av = null;
    }
    for (const o of this.J.values()) if (o.ve.delete(j.id)) this.manda(o, { t: "s", id: j.id });
    for (const m of this.M.values()) if (m.du === j) this.hereda(m);
    this.todos({ t: "en", n: this.J.size });
    if (!this.J.size) {
      this.AV.clear();
      clearInterval(this.reloj);
      this.reloj = null;
      this.M.clear();
    }
  }
  guarda(j) {
    this.S.exec("INSERT INTO jug(uid,n,nk,v,l,e,t,cal,ch,fr) VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(uid) DO UPDATE SET n=excluded.n,nk=excluded.nk,v=excluded.v,l=excluded.l,e=excluded.e,t=excluded.t,cal=excluded.cal,ch=excluded.ch,fr=excluded.fr", j.uid, j.n, j.nk, j.v, j.l, j.e, Date.now(), j.cal, j.ch, JSON.stringify(j.fr));
  }
  todos(o) {
    for (const j of this.J.values()) this.manda(j, o);
  }
  ficha(j) {
    return { t: "f", id: j.id, n: j.n, v: j.v, l: j.l, k: j.k, x: j.x, y: j.y, a: j.a, h: j.h, s: j.s, c: j.cal, cl: j.clan ? j.clan.n : "", g: j.g ? j.g.id : 0, mo: j.mo || 0, al: j.al || "", ti: j.E && j.E.tit || "" };
  }
  x2() {
    const d = new Date(Date.now() - 5 * 36e5).getUTCDay();
    return d === 6 || d === 0;
  }
  // ---------- cada tanto: posiciones, monstruos y relojes
  tic() {
    const t = Date.now();
    this.nt = (this.nt || 0) + 1;
    if (this.nt % 38 === 0 && this.J.size !== this.nd) {
      this.nd = this.J.size;
      this.todos({ t: "on", n: this.nd });
    }
    const J = [...this.J.values()];
    for (const j of J) {
      if (t - j.vis > 9e4) {
        try {
          j.ws.close(4e3, "dormido");
        } catch (e) {
        }
        this.sale(j);
        continue;
      }
      const l = [];
      for (const o of J) {
        if (o === j) continue;
        const c = (o.av || null) === (j.av || null) ? hip2(o.x - j.x, o.y - j.y) : 1e9, ya = j.ve.has(o.id);
        if (ya ? c < VE2 + 6 : c < VE2 && (j.ve.size < LLENO || j.g && j.g === o.g)) {
          if (!ya) {
            j.ve.add(o.id);
            this.manda(j, this.ficha(o));
          } else if (o.mov) l.push([o.id, o.x, o.y, o.a, o.h]);
        } else if (ya) {
          j.ve.delete(o.id);
          this.manda(j, { t: "s", id: o.id });
        }
      }
      const ml = [];
      for (const m of this.M.values()) if ((m.mov || m.gol) && m.du !== j && (m.av || null) === (j.av || null) && hip2(m.x - j.x, m.y - j.y) < VE2 + 4) ml.push(m.mov ? [m.id, m.v, m.x, m.y, m.a, m.ac] : [m.id, m.v]);
      else if (m.gol && m.du === j) ml.push([m.id, m.v]);
      if (l.length || ml.length) this.manda(j, { t: "p", l, m: ml });
    }
    for (const j of J) j.mov = 0;
    for (const m of this.M.values()) {
      if (m.j && !m.m && m.du && m.d.size && t - m.tp < 1500 && hip2(m.du.x - m.x, m.du.y - m.y) < 4.5) (m.ta || (m.ta = /* @__PURE__ */ new Map())).set(m.du.uid, (m.ta.get(m.du.uid) || 0) + 0.13);
      m.mov = m.gol = 0;
      if (m.inm && m.du) m.tu = t;
      if (m.m) {
        if (t > m.m) this.M.delete(m.id);
      } else if (t - m.tu > 12e3) this.M.delete(m.id);
      else if (m.du && (t - m.tp > 3500 || !this.J.has(m.du.uid))) this.hereda(m);
    }
    if (this.nt % 8 === 0) {
      this.suelo(t);
      for (const g of this.G.values()) this.grCuenta(g);
      for (const j of J) if (j.cal && t > j.ch) {
        j.cal = 0;
        this.cambia(j);
      }
    }
    if (this.nt % 60 === 0) {
      for (const j of J) if (j.suc && this.J.get(j.uid) === j) this.escribe(j);
    }
    if (this.nt % 1800 === 0) for (const j of J) {
      this.renta(j);
      this.eco(j);
    }
    if (this.nt % 300 === 0) for (const j of J) this.guarda(j);
    if (this.nt % 80 === 0) {
      this.relojEv(t);
      this.relojAs(t);
      this.relojCitas(t);
      this.relojG(t);
      this.relojAv(t);
      if (!(this.copT > t)) this.copia(t);
      this.cierraSub(t);
    }
    if (this.nt % 4600 === 0) this.barre(t);
  }
  cambia(j) {
    const f = this.ficha(j);
    this.manda(j, { t: "yo", cal: j.cal, ch: j.ch, clan: j.clan && { n: j.clan.n, r: j.clan.r } });
    for (const o of this.J.values()) if (o.ve.has(j.id)) this.manda(o, f);
  }
  barre(t) {
    for (const o of this.q("SELECT * FROM merc WHERE t<?", t - 7 * 864e5)) {
      this.S.exec("DELETE FROM merc WHERE id=?", o.id);
      this.pend(o.uid, { o: [[o.k, o.c, o.mj]], m: "Tu oferta venció y te la devolvemos." });
    }
    this.S.exec("DELETE FROM casa WHERE v<?", t);
    this.limpiaC(t);
  }
  pend(uid, o) {
    this.S.exec("INSERT INTO pend(uid,j) VALUES(?,?)", uid, JSON.stringify(o));
    const j = this.J.get(uid);
    if (j) this.entrega(j);
  }
  entrega(j) {
    const L2 = this.q("SELECT * FROM pend WHERE uid=? LIMIT 40", j.uid);
    if (!L2.length) return;
    for (const p of L2) {
      const o = JSON.parse(p.j);
      if (o.oro > 0) j.E.banco += Math.floor(o.oro);
      if (o.o) dame(j.E, o.o);
      if (o.casa && CASAS[o.casa]) {
        if (j.E.casa) this.S.exec("DELETE FROM casa WHERE id=?", o.casa);
        else this.daCasa(j, o.casa);
      }
      this.S.exec("DELETE FROM pend WHERE id=?", p.id);
      this.manda(j, { t: "pe", id: p.id, ...o });
    }
    this.eco(j);
    this.escribe(j);
  }
  daCasa(j, id) {
    const E2 = j.E;
    E2.casa = { id, p: CASAS[id][0], v: Date.now() + SEM, mb: [], inv: [] };
    if (!E2.mudo) {
      E2.mudo = 1;
      E2.mue.push("cama", "arcon");
    }
    this.casaE(j);
  }
  // ---------- obras del reino, fondo del clan y mercader viajero: gastos compartidos
  ayuda(j) {
    const t = Date.now(), r = {};
    for (const k in OBRA) if (this.OB[k].fin > t) {
      const { ex, or, ra } = OBRA[k];
      if (ex) r.ex = ex;
      if (or) r.or = or;
      if (ra) r.ra = ra;
    }
    if (j.clan) r.cl = gradoC(this.CF.get(j.clan.id) || 0);
    return r;
  }
  obras(j) {
    return { t: "ob", l: Object.values(this.OB).map((o) => ({ k: o.k, n: o.n, meta: o.meta, fin: o.fin, top: Object.entries(o.top).sort((a, b) => b[1] - a[1]).slice(0, 3), y: o.top[j.n] || 0 })) };
  }
  m_ob(j, d) {
    if (d.k === void 0) return this.manda(j, this.obras(j));
    const o = Object.hasOwn(OBRA, String(d.k)) && this.OB[d.k], t = Date.now(), no = (m) => this.manda(j, { t: "obn", m });
    if (!o) return;
    if (o.fin > t) return no("Esa obra ya está en marcha. Se puede volver a juntar cuando termine.");
    let n = ent3(d.n, 0, 1e10);
    n = Math.min(n, o.meta - o.n);
    if (n < Math.min(OBMIN, o.meta - o.n)) return no("Lo mínimo son " + OBMIN.toLocaleString("es") + " de oro.");
    if (!paga(j.E, n)) return no("No te alcanza el oro.");
    this.eco(j);
    this.escribe(j);
    o.n += n;
    o.top[j.n] = (o.top[j.n] || 0) + n;
    if (o.n >= o.meta) {
      const dias = (t - (o.t || t - 3 * 864e5)) / 864e5, f = dias < 2 ? 1.35 : dias > 6 ? 0.75 : 1.05;
      o.fin = t + 864e5;
      o.n = 0;
      o.t = o.fin;
      o.meta = Math.max(5e4, Math.min(5e8, Math.round(o.meta * f / 1e4) * 1e4));
      const mj = Object.entries(o.top).sort((a, b) => b[1] - a[1])[0];
      this.todos({ t: "av", m: "¡" + OBRA[o.k].n + "! " + OBRA[o.k].d + ". Quien más puso: " + mj[0] + ".", k: "ev" });
      const top = o.top;
      o.top = {};
      this.obG(o);
      for (const q of this.J.values()) this.manda(q, this.obras(q));
      return;
    }
    this.obG(o);
    this.manda(j, { ...this.obras(j), ok: n });
  }
  obG(o) {
    this.S.exec("INSERT OR REPLACE INTO obra VALUES(?,?,?,?,?,?)", o.k, o.n, o.meta, o.fin, o.t, JSON.stringify(o.top));
  }
  m_cf(j, d) {
    const no = (m) => this.manda(j, { t: "cn", m }), n = ent3(d.n, 0, 1e10);
    if (!j.clan) return;
    if (n < OBMIN) return no("Lo mínimo son " + OBMIN.toLocaleString("es") + " de oro.");
    const id = j.clan.id, a = this.CF.get(id) || 0, tp = FONDO[FONDO.length - 1];
    if (a >= tp) return no("El fondo ya está completo.");
    const p = Math.min(n, tp - a);
    if (!paga(j.E, p)) return no("No te alcanza el oro.");
    this.eco(j);
    this.escribe(j);
    const f = a + p;
    this.CF.set(id, f);
    this.S.exec("INSERT INTO fondo(cid,f) VALUES(?,?) ON CONFLICT(cid) DO UPDATE SET f=excluded.f", id, f);
    if (gradoC(f) > gradoC(a)) this.delC(id, "¡El clan subió a grado " + gradoC(f) + "! Todos ganan " + gradoC(f) + " % más de experiencia.");
    else this.manda(j, { t: "av", m: "Aportaste " + p.toLocaleString("es") + " de oro al clan." });
    this.m_cl(j);
  }
  m_mvj(j, d) {
    const t = Date.now(), s = semV(t), L2 = puesto(s), V = this.q("SELECT i,count(*) c FROM mqv WHERE s=? GROUP BY i", s), v = Object.fromEntries(V.map((q2) => [q2.i, q2.c])), mias = new Set(this.q("SELECT i FROM mqv WHERE s=? AND uid=?", s, j.uid).map((q2) => q2.i)), lista2 = (x = {}) => this.manda(j, { t: "mvj", s, fin: (s + 1) * SEMV + 4 * 864e5, l: L2.map((q2, i2) => [q2.k, q2.n, q2.p, q2.c - (v[i2] || 0), mias.has(i2) ? 1 : 0]), ...x });
    if (d.i === void 0) return lista2();
    const i = ent3(d.i, 0, L2.length - 1, -1), q = L2[i], no = (m) => lista2({ m });
    if (!q || d.s !== s) return no("El mercader ya cambió de mercancía.");
    if (ciudad(j.x, j.y) !== ciuV(s)) return no("El mercader no está en esta ciudad.");
    if (mias.has(i)) return no("Ya compraste uno de esos esta semana.");
    if ((v[i] || 0) >= q.c) return no("Alguien se llevó el último.");
    if (!cabe2(j.E, q.k)) return no("Tu mochila está llena.");
    if (!paga(j.E, q.p)) return no("No te alcanza el oro.");
    suma2(j.E, q.k, q.n);
    this.S.exec("INSERT INTO mqv VALUES(?,?,?)", s, i, j.uid);
    this.S.exec("DELETE FROM mqv WHERE s<?", s - 4);
    this.eco(j);
    this.escribe(j);
    v[i] = (v[i] || 0) + 1;
    mias.add(i);
    lista2({ ok: i });
  }
  // ---------- cosas tiradas en el suelo
  // ---------- mochila caida: 20 minutos, y la abre quien llegue primero
  tumba(j, L2) {
    const t = Date.now(), x = Math.round(j.x * 100) / 100, y = Math.round(j.y * 100) / 100;
    this.S.exec("INSERT INTO tumba(uid,n,x,y,j,t) VALUES(?,?,?,?,?,?)", j.uid, j.n, x, y, JSON.stringify(L2), t);
    const id = this.q("SELECT max(id) m FROM tumba")[0].m, q = { id: "t" + id, tb: id, k: "tumba", n: 1, mj: 0, x, y, t, de: j.uid, due: j.n, L: L2.map((o) => [...o]) };
    this.SU.set(q.id, q);
    this.sueloA(q);
    this.manda(j, { t: "tu", l: [[q.id, x, y, t + TUM]] });
    return true;
  }
  tumbaQ(q, j) {
    if (q.L.length) {
      this.S.exec("UPDATE tumba SET j=? WHERE id=?", JSON.stringify(q.L), q.tb);
      this.manda(j, { t: "av", m: "No te cupo todo: el resto sigue en el suelo." });
      this.cerca(q.x, q.y, { t: "su", l: [[q.id, q.k, 1, 0, q.x, q.y, q.due]] });
      return;
    }
    this.sueloQ(q);
    if (j.uid !== q.de) {
      const o = this.J.get(q.de);
      o && this.manda(o, { t: "av", m: j.n + " se llevó tu mochila." });
    }
  }
  sueloA(q) {
    for (const j of this.J.values()) if (hip2(j.x - q.x, j.y - q.y) < VE2) {
      j.vs.add(q.id);
      this.manda(j, { t: "su", l: [[q.id, q.k, q.n, q.mj, q.x, q.y, q.due || ""]] });
    }
  }
  misT(j) {
    return [...this.SU.values()].filter((q) => q.tb && q.de === j.uid).map((q) => [q.id, q.x, q.y, q.t + TUM]);
  }
  sueloQ(q) {
    this.SU.delete(q.id);
    if (q.tb) {
      this.S.exec("DELETE FROM tumba WHERE id=?", q.tb);
      const o = this.J.get(q.de);
      o && this.manda(o, { t: "tu", l: this.misT(o) });
    }
    for (const j of this.J.values()) if (j.vs.delete(q.id)) this.manda(j, { t: "sq", id: q.id });
  }
  suelo(t) {
    for (const q of this.SU.values()) if (t - q.t > (q.tb ? TUM : 6e5)) this.sueloQ(q);
    if (!this.SU.size) return;
    for (const j of this.J.values()) {
      const l = [];
      for (const q of this.SU.values()) {
        const d = hip2(j.x - q.x, j.y - q.y), ya = j.vs.has(q.id);
        if (!ya && d < VE2) {
          j.vs.add(q.id);
          l.push([q.id, q.k, q.n, q.mj, q.x, q.y, q.due || ""]);
          if (l.length > 60) break;
        } else if (ya && d > VE2 + 8) {
          j.vs.delete(q.id);
          this.manda(j, { t: "sq", id: q.id });
        }
      }
      if (l.length) this.manda(j, { t: "su", l });
    }
  }
  // ---------- lo mio
  m_p(j, d) {
    {
      const x = num2(d.x, -9999, 9999, j.x), y = num2(d.y, -9999, 9999, j.y), t = Date.now();
      if (hip2(x - j.x, y - j.y) > 25 + (t - j.pt) * 0.014) j.salto = t;
      j.pt = t;
      j.x = x;
      j.y = y;
    }
    j.a = num2(d.a, -9, 9);
    j.h = ent3(d.h, 0, 100, 100);
    const s = ent3(d.s, 0, 2), cs = s !== j.s;
    j.s = s;
    j.mov = 1;
    if (cs) this.cambia(j);
    if (d.m) this.m_mp(j, { l: d.m });
  }
  m_n() {
  }
  m_k(j, d) {
    j.k = txt(d.k, 80);
    j.mo = ent3(d.mo, 0, 99);
    j.al = String(d.al || "").split(",").filter((k) => Object.hasOwn(TIPO, k) && !TIPO[k].j).slice(0, j.v === 4 ? 3 : 1).join();
    this.cambia(j);
  }
  m_v() {
  }
  // el chat se guarda: susurros 60 dias (y esperan a quien no esta), Todos y clan 3 dias
  anotaC(j, a, m) {
    const t = Date.now();
    this.S.exec("INSERT INTO chat(de,a,n,m,t) VALUES(?,?,?,?,?)", j.uid, a, j.n, m, t);
    if ((this.nch = (this.nch || 0) + 1) % 200 === 1) this.S.exec("DELETE FROM chat WHERE t<? OR (t<? AND (a='*' OR a='*en' OR a LIKE '#%'))", t - 5184e6, t - 2592e5);
  }
  m_ch(j, d) {
    if (d && d.i === "en") j.en = 1;
    const M2 = (k, l) => this.q("SELECT de,n,m,t FROM chat WHERE a=? ORDER BY id DESC LIMIT ?", k, l).reverse().map((q) => [q.n, q.m, q.t, q.de === j.uid ? 1 : 0]);
    const S = this.q("SELECT c.id,c.de,c.a,c.n,c.m,c.t,c.le,j.n AS o FROM (SELECT * FROM (SELECT * FROM chat WHERE a=? ORDER BY id DESC LIMIT 150) UNION SELECT * FROM (SELECT * FROM chat WHERE de=? AND a NOT LIKE '#%' AND a NOT LIKE '*%' ORDER BY id DESC LIMIT 150)) c LEFT JOIN jug j ON j.uid=CASE WHEN c.de=? THEN c.a ELSE c.de END ORDER BY c.id DESC LIMIT 200", j.uid, j.uid, j.uid).reverse().map((q) => {
      const y = q.de === j.uid ? 1 : 0;
      return [q.o || q.n, q.m, q.t, y, y || q.le ? 0 : 1];
    });
    this.manda(j, { t: "ch", s: S, g: M2("*", 50), ...j.en ? { e: M2("*en", 50) } : {}, c: j.clan ? M2("#" + j.clan.id, 50) : [] });
  }
  m_cv(j, d) {
    const o = this.uidDe(d.n);
    if (o) this.S.exec("UPDATE chat SET le=1 WHERE a=? AND de=? AND le=0", j.uid, o.uid);
  }
  m_c(j, d) {
    const t = Date.now(), m = txt(d.m, 240);
    if (!m || t < j.tc) return;
    j.tc = t + (d.k === "todos" || d.k === "en" ? 3500 : 900);
    const o = { t: "c", k: d.k, n: j.n, id: j.id, m };
    if (d.k === "todos") this.anotaC(j, "*", m);
    else if (d.k === "en") this.anotaC(j, "*en", m);
    else if (d.k === "clan" && j.clan) this.anotaC(j, "#" + j.clan.id, m);
    if (d.k === "todos") for (const q of this.J.values()) q !== j && this.manda(q, o);
    else if (d.k === "en") {
      for (const q of this.J.values()) q !== j && q.en && this.manda(q, o);
    } else if (d.k === "grupo") {
      if (j.g) for (const q of j.g.l) q !== j && this.manda(q, o);
    } else if (d.k === "clan") {
      if (j.clan) for (const q of this.J.values()) q !== j && q.clan && q.clan.id === j.clan.id && this.manda(q, o);
    } else if (d.k === "priv") {
      const q = this.porN(d.a), u = q || this.uidDe(txt(d.a, 14));
      if (!u || u.uid === j.uid) return this.manda(j, { t: "c", k: "sin", n: txt(d.a, 14), m: "" });
      this.anotaC(j, u.uid, m);
      if (q) this.manda(q, o);
      else this.manda(j, { t: "c", k: "gua", n: u.n, m: "" });
    } else {
      o.k = "cerca";
      this.cerca(j.x, j.y, o, j, 22);
    }
  }
  m_z(j, d) {
    if (CLA.test(d.k || "")) this.cerca(j.x, j.y, { t: "z", id: j.id, k: d.k, x: num2(d.x, -9999, 9999, null), y: num2(d.y, -9999, 9999, null) }, j);
  }
  // buscar a un jugador: solo el rumbo y mas o menos que tan lejos, nunca el sitio exacto
  m_bq(j, d) {
    const t = Date.now(), di = (m) => this.manda(j, { t: "av", m, s: 6 });
    if (t < (j.bqT || 0) || j.l < 8) return;
    j.bqT = t + 1500;
    const n = txt(d.n, 20), o = this.porN(n);
    if (!o || !o.E) return di("No encuentro a nadie conectado con ese nombre.");
    if (o === j) return di("Ese eres tú.");
    const Z = (x2) => x2 < 900 ? 0 : x2 >= 4e3 ? 2 : 1, a = Z(j.x), b = Z(o.x), k = (x2) => x2 >= 4e3 ? x2 - 3e3 : x2;
    if (a !== b && (a === 0 || b === 0)) return di(o.n + (b === 0 ? " anda por el pueblo, el puerto o sus alrededores." : b === 2 ? " está bajo tierra, en el mundo abierto." : " está en el mundo abierto, del otro lado del mar."));
    const x = k(o.x) - k(j.x), y = o.y - j.y, l = Math.hypot(x, y), R2 = ["al este", "al noreste", "al norte", "al noroeste", "al oeste", "al suroeste", "al sur", "al sureste"][(Math.round(Math.atan2(y, x) / (Math.PI / 4)) + 8) % 8];
    di(l < 6 ? o.n + " está a tu lado." : o.n + " está " + (l < 30 ? "cerca" : l < 120 ? "a buena distancia" : l < 400 ? "lejos" : "muy lejos") + ", " + R2 + (a !== b ? b === 2 ? ", bajo tierra." : ", en la superficie." : "."));
  }
  // ---------- equipo: curar a otro y apoyos de grupo. Lo que se cura a quien pelea con un jefe cuenta para el premio
  m_cu(j, d) {
    const o = this.por(d.id), t = Date.now();
    if (!o || o === j || o.s === 2 || j.s === 2 || !(o.h > 0) || hip2(o.x - j.x, o.y - j.y) > 14 || o.cal && !(j.g && j.g === o.g)) return;
    const z = j.cz || (j.cz = { t: 0, n: 0 });
    z.n = Math.max(0, z.n - (t - z.t) * 8e-3);
    z.t = t;
    if (z.n > 9) return;
    z.n++;
    const V = VID[o.v], vm = V[0] + V[1] * (o.l - 1), q = ent3(d.d, 0, 1e7), n = Math.min(q, curaMax(j.l)), e = Math.min(n, Math.round(vm * (100 - o.h) / 100));
    if (n < 1) return;
    o.h = Math.min(100, o.h + e / vm * 100);
    this.manda(o, { t: "cu", de: j.id, n: j.n, d: n });
    if (e < 1) return;
    for (const m of this.M.values()) if (!m.m && (m.j || this.as && this.as.S.has(m.id)) && hip2(m.x - o.x, m.y - o.y) < 20 && (m.du === o || m.d.has(o.uid) || m.ta && m.ta.has(o.uid))) {
      if (m.j) {
        (m.sn || (m.sn = /* @__PURE__ */ new Map())).set(j.uid, (m.sn.get(j.uid) || 0) + e);
        m.vr = Math.max(m.vr || 0, vm);
      }
      if (this.as && this.as.S.has(m.id)) {
        this.as.p.set(j.uid, (this.as.p.get(j.uid) || 0) + e);
        break;
      }
    }
  }
  m_gb(j, d) {
    const G2 = Object.hasOwn(GRU, String(d.k)) && GRU[d.k], t = Date.now();
    if (!G2 || G2.v !== j.v || j.l < G2.niv || j.s === 2 || !j.g) return;
    const c = j.cg || (j.cg = {});
    if (t < (c[d.k] || 0)) return;
    c[d.k] = t + G2.cd * 900;
    for (const o of j.g.l) if (o !== j && o.s !== 2 && hip2(o.x - j.x, o.y - j.y) <= G2.r + 1.5) this.manda(o, { t: "gb", k: d.k, n: j.n });
  }
  // lo que aporto cada uno contra un jefe: daño, tiempo aguantandolo y curas a los demas. Suma 1
  aporte(m) {
    const S = (q) => {
      let a = 0;
      if (q) for (const v of q.values()) a += v;
      return a;
    }, D3 = S(m.d), A = S(m.ta), C = S(m.sn), wa = PESO.aguanta * Math.min(1, A / AGS), wc = C ? PESO.cura * Math.min(1, C / (m.vr || 1)) : 0, P2 = /* @__PURE__ */ new Map(), tt = 1 + wa + wc;
    const mas = (q, w, s) => {
      if (q && s > 0) for (const [u, v] of q) P2.set(u, (P2.get(u) || 0) + w * v / s / tt);
    };
    mas(m.d, 1, D3);
    mas(m.ta, wa, A);
    mas(m.sn, wc, C);
    return P2;
  }
  // ---------- monstruos compartidos: los mueve quien los provoco, pero la vida la lleva el servidor
  hereda(m) {
    let b = null, bd = 0;
    for (const [u, d] of m.d) {
      const j = this.J.get(u);
      if (j && hip2(j.x - m.x, j.y - m.y) < 20 && d >= bd && j !== m.du) {
        b = j;
        bd = d;
      }
    }
    m.du = b;
    m.tp = Date.now();
    this.cerca(m.x, m.y, { t: "mu", id: m.id, du: b ? b.id : 0, v: m.v });
  }
  m_m(j, d) {
    const t = Date.now(), id = txt(d.id, 24);
    if (!/^[a-z]+[-\d_]*$/.test(id)) return;
    let m = this.M.get(id);
    if (m && m.m > t) return this.manda(j, { t: "md", id, s: Math.ceil((m.m - t) / 1e3) });
    const x = num2(d.x, -9999, 9999), y = num2(d.y, -9999, 9999);
    if (hip2(x - j.x, y - j.y) > 24) return;
    if (!m) {
      if (this.M.size > 4e3) return;
      const R2 = /^av/.test(id) ? j.av : null;
      if (/^av/.test(id) && !R2) return;
      const e = this.ev && this.ev.id === id ? this.ev : null, si = e ? null : R2 ? R2.S.get(id) : this.as && this.as.S.get(id) || SIT.get(id);
      if (!e && (!si || hip2(si[1] - x, si[2] - y) > 50)) return;
      const D3 = TIPO[e ? e.k : si[0]];
      if (!D3) return;
      m = { id, D: D3, mv: e ? e.mv : D3.vida, v: 0, vu: e || /^a[sv]/.test(id) ? 86400 : Math.max(5, Math.round(D3.vu)), j: e || si && /^(gj|av)_/.test(si[0]) ? 2 : D3.j, av: R2, x, y, a: 0, ac: 0, du: null, d: /* @__PURE__ */ new Map(), tu: t, tp: t };
      m.v = e ? e.v ?? m.mv : m.mv;
      m.mu = e && e.mu || 1;
      if (R2 && m.j === 2 && R2.z === ULT) this.avCero(R2);
      this.M.set(id, m);
    }
    m.tu = t;
    this.sana(m, t);
    if (!m.du) {
      if (d.q !== 0) {
        m.du = j;
        m.tp = t;
      } else m.ms = t;
    }
    this.cerca(m.x, m.y, { t: "mu", id, du: m.du ? m.du.id : 0, v: m.v, x: m.x, y: m.y, ...m.j === 2 ? { mv: m.mv } : {} });
  }
  sana(m, t) {
    if (m.ms) {
      m.v = Math.min(m.mv, m.v + m.mv * 0.035 * (t - m.ms) / 1e3);
      m.ms = 0;
      if (m.v >= m.mv) m.d.clear();
    }
  }
  m_mp(j, d) {
    const t = Date.now();
    if (Array.isArray(d.l)) for (const q of d.l.slice(0, 24)) {
      const m = Array.isArray(q) && this.M.get(q[0]);
      if (!m || m.du !== j || m.m) continue;
      const x = num2(q[1], -9999, 9999, m.x), y = num2(q[2], -9999, 9999, m.y);
      if (hip2(x - j.x, y - j.y) > 40) continue;
      m.x = x;
      m.y = y;
      m.a = num2(q[3], -9, 9);
      m.ac = ent3(q[4], 0, 3);
      m.tu = m.tp = t;
      m.mov = 1;
    }
  }
  m_ms(j, d) {
    const m = this.M.get(d.id);
    if (m && m.du === j && m.j !== 2 && !m.j && !/^a[sv]/.test(m.id)) {
      m.du = null;
      m.ms = m.ms || Date.now();
      m.ta = m.sn = null;
      m.rt = 0;
      this.cerca(m.x, m.y, { t: "mu", id: m.id, du: 0, v: m.v });
      return;
    }
    if (m && m.du === j) {
      m.du = null;
      m.d.clear();
      m.ta = m.sn = null;
      m.rt = 0;
      if (m.av && m.j === 2) this.avCero(m.av, m);
      if (!(this.ev && this.ev.id === m.id)) {
        if (m.mu > 1) {
          m.mv = Math.round(m.mv / m.mu);
          m.mu = 1;
        }
        m.v = m.mv;
      }
      this.cerca(m.x, m.y, { t: "mu", id: m.id, du: 0, v: m.v, ...m.j === 2 ? { mv: m.mv } : {} });
    }
  }
  m_mr(j, d) {
    const m = this.M.get(d.id), t = Date.now();
    if (m && (m.av || null) === (j.av || null) && !m.m && j.s !== 2 && j.v === 0 && hip2(m.x - j.x, m.y - j.y) < 14 && (m.du === j || !(m.rt > t))) {
      m.rt = t + num2(d.s, 0, 15, 0) * 1e3;
      m.du = j;
      m.tp = Date.now();
      this.cerca(m.x, m.y, { t: "mu", id: m.id, du: j.id, v: m.v });
    }
  }
  m_d(j, d) {
    if (Array.isArray(d.l)) {
      for (const q of d.l.slice(0, 40)) if (Array.isArray(q)) this.m_d(j, { id: q[0], d: q[1] });
      return;
    }
    let m = this.M.get(d.id);
    if (!m && SIT.has(d.id)) {
      this.m_m(j, { id: d.id, x: j.x, y: j.y });
      m = this.M.get(d.id);
    }
    if (!m || m.m || hip2(m.x - j.x, m.y - j.y) > 16 || (m.av || null) !== (j.av || null)) return;
    if (m.inm) {
      return this.manda(j, { t: "mu", id: m.id, du: m.du ? m.du.id : 0, v: m.v });
    }
    const t = Date.now();
    if (j.s === 2 || t - (j.salto || 0) < 2500) return this.manda(j, { t: "mu", id: m.id, du: m.du ? m.du.id : 0, v: m.v });
    const tope = golpeMax(j.l) * 1.95, g = j.gp;
    if (t - g.t > 2e3) {
      g.t = t;
      g.s = 0;
    }
    if (num2(d.d, 0, 1e7) > tope * 4 && m.v > tope) j.raro = 1;
    this.sana(m, t);
    const D3 = Math.min(num2(d.d, 0, 1e7), m.v, tope, Math.max(0, tope * 9 - g.s));
    if (!(D3 > 0)) return;
    g.s += D3;
    m.v -= D3;
    m.tu = t;
    m.gol = 1;
    m.d.set(j.uid, (m.d.get(j.uid) || 0) + D3);
    if (m.j === 2) this.crece(m, t);
    if (!m.du) {
      m.du = j;
      m.tp = t;
      this.cerca(m.x, m.y, { t: "mu", id: m.id, du: j.id, v: m.v });
    }
    if (this.ev && this.ev.id === m.id) this.ev.v = m.v;
    if (m.av && m.j === 2 && m.av.z === ULT) this.avFase(m);
    if (m.v <= 0) this.muere(m, t);
  }
  // los jefes de todos tienen mas vida mientras mas gente les pega de verdad. Se cuenta por el daño, asi quien da un golpe y se va casi no suma. Solo sube, y guarda la misma parte de la barra
  crece(m, t) {
    if (m.v <= 0 || t - (m.cr || 0) < 700) return;
    m.cr = t;
    let a = 0, b = 0;
    for (const d of m.d.values()) {
      a += d;
      b += d * d;
    }
    const k = Math.max(1, Math.min(12, 0.4 * (b ? a * a / b : 1)));
    m.mu = m.mu || 1;
    if (k < m.mu * 1.04) return;
    const p = m.v / m.mv, b0 = m.mv / m.mu;
    m.mu = k;
    m.mv = Math.round(b0 * k);
    m.v = Math.max(1, Math.round(m.mv * p));
    if (this.ev && this.ev.id === m.id) {
      this.ev.mv = m.mv;
      this.ev.v = m.v;
      this.ev.mu = k;
    }
    this.cerca(m.x, m.y, { t: "mu", id: m.id, du: m.du ? m.du.id : 0, v: m.v, mv: m.mv });
  }
  muere(m, t) {
    m.m = t + m.vu * 1e3;
    const DD = m.j ? this.aporte(m) : m.d, com = !m.j || RAP.has(m.D.k), tot = [...DD.values()].reduce((a, b) => a + b, 0) || 1, R2 = /* @__PURE__ */ new Map(), pa = /* @__PURE__ */ new Map();
    let mej = null, md = 0;
    for (const [u, d] of DD) {
      const j = this.J.get(u);
      if (!j || hip2(j.x - m.x, j.y - m.y) > 40) continue;
      if (d > md) {
        md = d;
        mej = j;
      }
      const s = d / tot;
      if (j.g) {
        const g = pa.get(j.g) || 0;
        pa.set(j.g, g + s);
      } else R2.set(j, s);
    }
    for (const [g, s] of pa) {
      const L2 = g.l.filter((o) => hip2(o.x - m.x, o.y - m.y) < VE2), mx = Math.max(...L2.map((o) => o.l)), ok = L2.length > 1 && L2.every((o) => o.l >= mx * 2 / 3);
      if (ok) for (const o of L2) R2.set(o, s * (1 + 0.2 * (L2.length - 1)) / L2.length);
      else for (const o of L2) {
        const d = DD.get(o.uid);
        if (d) R2.set(o, d / tot);
      }
    }
    let SH = null;
    const DD_ = DD;
    const TO = [], np = [...DD.values()].filter((d) => d / tot > 0.02).length || 1;
    for (const o of this.J.values()) if ((hip2(o.x - m.x, o.y - m.y) < VE2 + 6 || R2.has(o)) && (o.av || null) === (m.av || null)) {
      const s = Math.min(1, (R2.get(o) || 0) * (m.mu || 1)), mio = (DD.get(o.uid) || 0) / tot;
      const b = o === mej || !com && (mio > (m.j === 2 ? 4e-3 : 0.1) || m.av && hip2(o.x - m.x, o.y - m.y) < VE2) ? 1 : 0, w = s > 0 || b ? vence(o.E, m.D, s, b, this.x2(), this.ayuda(o), com ? 1 : suerte(mio, np)) : {};
      let c;
      if (!com && w.L && w.L.length) guardaP(o.E, m.D.n, w.L, t);
      if (w.L && (com || w.L.length)) {
        c = this.id++;
        if (com) SH = { id: c, q: { L: w.L, x: m.x, y: m.y, t, pub: t + 1e4, ok: new Set([...R2.keys()].map((r) => r.uid).concat([...DD.keys()])), de: 0 } };
        if (o.cu.size > 50) {
          for (const [k, q] of o.cu) if (t - q.t > 24e4 || o.cu.size > 200) o.cu.delete(k);
        }
        o.cu.set(c, SH && SH.id === c ? SH.q : { L: w.L, x: m.x, y: m.y, t });
      }
      TO.push([o, { t: "mm", id: m.id, s: +s.toFixed(4), b, q: mej ? mej.n : "", ap: m.j && mio > 0 ? +mio.toFixed(3) : void 0, ex: w.ex || 0, L: w.L, c, u: o.uq, S: w.ex ? this.partes(o) : void 0 }]);
      if (m.j && w.L) this.escribe(o);
    }
    for (const [o, q] of TO) {
      if (SH && !q.c && hip2(o.x - m.x, o.y - m.y) < VE2 + 6) {
        SH.q.de = 1;
        o.cu.set(SH.id, SH.q);
        q.L = SH.q.L;
        q.c = SH.id;
        q.lb = SH.q.ok.has(o.uid) ? 0 : 10;
      }
      this.manda(o, q);
    }
    if (m.av) this.avMata(m, DD_, tot);
    if (this.as && this.as.S.delete(m.id)) {
      for (const u of m.d.keys()) this.as.p.set(u, (this.as.p.get(u) || 0) + m.d.get(u));
      this.as.S.size ? this.todos({ t: "as", as: this.asalto() }) : this.oleada();
    }
    if (this.ev && this.ev.id === m.id) {
      this.todos({ t: "av", m: "¡" + this.ev.n + " cayó en " + this.ev.c + "! Lo derribaron " + m.d.size + (m.d.size === 1 ? " aventurero." : " aventureros."), k: "ev" });
      this.ev = null;
      this.todos({ t: "ev", ev: null });
    }
  }
  // ---------- asaltos: cuatro oleadas contra las afueras de una ciudad. El que toca depende del nivel de quienes estan jugando
  asalto() {
    const e = this.as;
    return e && { n: e.a.n, c: e.a.c, x: e.a.x, y: e.a.y, nv: e.a.nv, ol: e.ol + 1, de: e.a.o.length, g: e.a.gran ? 1 : 0, q: e.S.size, fin: e.fin, l: [...e.S].map(([id, q]) => [id, ...q]) };
  }
  relojAs(t) {
    const e = this.as;
    if (e) {
      if (t > e.fin) {
        this.todos({ t: "av", m: e.a.n + " se retiró de " + e.a.c + " con lo que pudo cargar. Nadie la detuvo a tiempo.", k: "ev" });
        this.as = null;
        this.todos({ t: "as", as: null });
      }
      return;
    }
    if (!this.J.size) return;
    const g = this.cita("ga", t);
    if (t >= g.t) {
      this.pasa("ga", t);
      if (t < g.t + 25 * 6e4) {
        this.asalta(Math.floor(g.t / 36e5), g.i < 0 ? void 0 : g.i, 1);
        return;
      }
    }
    if (this.ev || !buenaHora(t)) return;
    const c = this.cita("as", t);
    if (c.i === 1 || t < c.t) return;
    this.S.exec("UPDATE cita SET i=1 WHERE k='as'");
    this.asalta(Math.floor(t / 36e5));
  }
  // ---------- citas: la del jefe (viernes y domingo 8 pm), la del gran asalto (primer sabado del mes 8 pm) y la sorpresa de cada dia. Quedan escritas para que lo anunciado se cumpla
  media() {
    const N = this.q("SELECT l FROM jug WHERE t>? ORDER BY l", Date.now() - 14 * 864e5).map((q) => q.l);
    return N.length ? N[N.length >> 1] : 8;
  }
  pasa(k, t) {
    this.S.exec("DELETE FROM cita WHERE k=?", k);
    this.cita(k, t);
  }
  cita(k, t) {
    let c = this.q("SELECT t,i FROM cita WHERE k=?", k)[0];
    const n = () => {
      this.S.exec("INSERT OR REPLACE INTO cita VALUES(?,?,?)", k, c.t, c.i);
      this.pxS = "";
      return c;
    };
    if (k === "as") {
      if (c && diaDe(c.t) === diaDe(t)) return c;
      c = { t: sorpresa(t), i: 0 };
      return n();
    }
    if (!c || t > c.t + 25 * 6e4) {
      c = { t: k === "ev" ? proxJefe(t) : proxGran(t), i: -1 };
      n();
    }
    if (c.i < 0 && c.t - t < SEMANA) {
      const me = this.media(), w = Math.floor(c.t / 864e5);
      if (k === "ev") {
        const L2 = LUG.map((l, i) => [NIVEV[l.k], i]).sort((a, b) => a[0] - b[0]), P2 = L2.filter((q) => q[0] <= Math.max(50, me * 1.6 + 15)).slice(-3);
        c.i = P2[w % P2.length][1];
      } else c.i = this.elige(me, w);
      n();
    }
    return c;
  }
  proximos() {
    const t = Date.now(), e = this.cita("ev", t), g = this.cita("ga", t), G2 = g.i < 0 ? null : grande(g.i);
    return { ev: [e.t, LUG[e.i] ? LUG[e.i].n : "", LUG[e.i] ? LUG[e.i].c : "", LUG[e.i] ? NIVEV[LUG[e.i].k] : 0], ga: [g.t, G2 ? G2.jefe : "", G2 ? G2.c : "", G2 ? G2.nv : 0] };
  }
  // avisos: una hora y diez minutos antes, y a todos cuando cambia la proxima cita
  relojCitas(t) {
    if (!this.J.size) return;
    const p = this.proximos(), s = JSON.stringify(p);
    if (s !== this.pxS) {
      this.pxS = s;
      this.todos({ t: "px", px: p });
    }
    for (const [k, a] of [["ev", p.ev], ["ga", p.ga]]) for (const m of [60, 10]) {
      const f = a[0] - t, id = k + a[0] + m;
      if (f <= m * 6e4 && f > (m - 3) * 6e4 && this.avc !== id) {
        this.avc = id;
        const c = m === 60 ? "una hora" : "10 minutos";
        this.todos({ t: "av", m: k === "ev" ? "En " + c + " " + a[1] + " ataca " + a[2] + " (nivel " + a[3] + "). Junta a tu gente." : "En " + c + " empieza el gran asalto a " + a[2] + " (nivel " + a[3] + "). Lo encabeza " + a[1] + ".", k: "ev" });
      }
    }
  }
  elige(me, n) {
    const L2 = ASALTOS.map((a, k) => [Math.abs(Math.log((a.nv + 4) / (me + 4))) + (a.nv > me * 1.25 + 4 ? 9 : 0), k]).sort((a, b) => a[0] - b[0]).slice(0, me < 18 ? 1 : 2);
    return L2[n % L2.length][1];
  }
  asalta(n, i, g) {
    const N = [...this.J.values()].map((j) => j.l).sort((a2, b) => a2 - b), me = N.length ? N[N.length >> 1] : 8;
    if (i === void 0) i = this.elige(me, n);
    const a = g ? grande(i) : ASALTOS[i];
    this.as = { id: n, a, ol: -1, S: /* @__PURE__ */ new Map(), p: /* @__PURE__ */ new Map(), fin: Date.now() + (g ? DURAG : DURAA) };
    this.todos({ t: "av", m: (g ? "¡GRAN ASALTO! " : "¡Asalto! ") + a.n + " ataca las afueras de " + a.c + " (nivel " + a.nv + ")." + (g ? " La encabeza " + a.jefe + "." : "") + " Sal a defenderla.", k: "ev" });
    this.oleada();
  }
  oleada() {
    const e = this.as;
    e.ol++;
    if (e.ol >= e.a.o.length) return this.gana();
    const cer = [...this.J.values()].filter((j) => hip2(j.x - e.a.x, j.y - e.a.y) < 60).length, mu = 1 + Math.min(1.5, Math.max(0, cer - 1) * 0.3);
    let z = 0;
    const L2 = [];
    for (const [k, n] of e.a.o[e.ol]) for (let q = /^gj_/.test(k) ? 1 : Math.round(n * mu); q--; ) L2.push(k);
    const g = L2.length;
    e.S.clear();
    L2.forEach((k, q) => {
      const an = q * 2.399, r = 2.2 + Math.sqrt(q + 0.5) * 1.35;
      e.S.set("as" + e.id % 1e5 + "_" + e.ol + "_" + z++, [k, +(e.a.x + Math.cos(an) * r).toFixed(1), +(e.a.y + Math.sin(an) * r * 0.8).toFixed(1)]);
    });
    if (e.ol) this.todos({ t: "av", m: e.a.c[0].toUpperCase() + e.a.c.slice(1) + " resiste. Oleada " + (e.ol + 1) + " de " + e.a.o.length + (e.ol === e.a.o.length - 1 ? e.a.gran ? ": ¡llega " + e.a.jefe + "!" : ": ¡la última!" : "."), k: "as" });
    this.todos({ t: "as", as: this.asalto() });
  }
  gana() {
    const e = this.as;
    this.as = null;
    let n = 0;
    const tot = [...e.p.values()].reduce((a, b) => a + b, 0) || 1;
    for (const [u, d] of e.p) {
      const j = this.J.get(u);
      if (!j || d / tot < 0.02) continue;
      n++;
      const r = premioAs(j.E, e.a);
      this.eco(j);
      this.escribe(j);
      this.manda(j, { t: "ag", ...r, c: e.a.c, g: e.a.gran ? 1 : 0 });
    }
    this.todos({ t: "as", as: null });
    this.todos({ t: "av", m: "¡" + e.a.c[0].toUpperCase() + e.a.c.slice(1) + " resistió! La defendieron " + n + (n === 1 ? " aventurero." : " aventureros."), k: "ev" });
  }
  m_za(j, d) {
    if (this.env.PRUEBA) {
      this.as = null;
      this.asalta(ent3(d.n, 0, 1e5, 1), d.i, d.g);
    }
  }
  // ---------- aventura en equipo: cada grupo tiene la suya, en el mismo sitio del mapa pero sin verse con los demas
  m_av(j, d) {
    const t = Date.now(), no = (m) => this.manda(j, { t: "avn", m }), g = j.g;
    const o = String(d.o);
    if (o === "ver") return this.manda(j, { t: "avi", s: DIF.map((_, i) => j.E.avs && j.E.avs[i] === semAv(t) ? 1 : 0), fin: (semAv(t) + 1) * 6048e5 + 5 * 36e5 + 4 * 864e5 });
    if (o === "sale") return j.av && this.avSale(j);
    if (o === "sig") return this.avSig(j, t);
    if (o === "abre") {
      const D3 = DIF[ent3(d.d, 0, DIF.length - 1, -1)], di = ent3(d.d, 0, 9, -1), MN = this.env.PRUEBA && d.solo ? 1 : MINJ;
      if (!D3) return;
      if (j.av) return no("Ya estás en una aventura.");
      if (MN > 1 && !g) return no("Esta senda no se camina solo. Junta un grupo de " + MINJ + " a " + MAXJ + ".");
      const L2 = g ? g.l : [j];
      if (g && g.l[0] !== j) return no("Quien lidera el grupo es quien toca la puerta.");
      if (L2.length < MN) return no("Son " + L2.length + ". Hacen falta " + MINJ + " como mínimo.");
      if (L2.length > MAXJ) return no("Son " + L2.length + ". Entran " + MAXJ + " como máximo.");
      for (const q of L2) {
        if (q.av) return no(q.n + " ya está en una aventura.");
        if (q.l < D3.min) return no(q.n + " es nivel " + q.l + ". Esta senda pide " + D3.min + ".");
        if (q.s === 2) return no(q.n + " está caído.");
        if (hip2(q.x - j.x, q.y - j.y) > 40) return no(q.n + " está lejos. Tienen que estar todos aquí.");
      }
      if (L2.length === 1) return this.avEmpieza(L2, di, t);
      g.ap = { d: di, ok: /* @__PURE__ */ new Set([j.uid]), t };
      for (const q of L2) this.manda(q, { t: "avp", d: di, n: j.n, yo: q === j ? 1 : 0, s: LISTO / 1e3 });
      return;
    }
    if (!g || !g.ap) return;
    if (t - g.ap.t > LISTO) {
      g.ap = null;
      return no("La puerta se cerró de tanto esperar. Tóquenla otra vez.");
    }
    if (o === "no") {
      g.ap = null;
      for (const q of g.l) this.manda(q, { t: "avn", m: j.n + " todavía no está listo.", x: 1 });
      return;
    }
    if (o === "ok") {
      g.ap.ok.add(j.uid);
      const f = g.l.filter((q) => !g.ap.ok.has(q.uid));
      if (f.length) {
        for (const q of g.l) if (g.ap.ok.has(q.uid)) this.manda(q, { t: "avn", m: "Falta que acepte" + (f.length > 1 ? "n " : " ") + f.map((q2) => q2.n).join(" y ") + ".", w: 1 });
        return;
      }
      const di = g.ap.d, D3 = DIF[di];
      g.ap = null;
      const mal = g.l.length < MINJ || g.l.length > MAXJ ? 1 : g.l.find((q) => q.av || q.l < D3.min || q.s === 2 || hip2(q.x - g.l[0].x, q.y - g.l[0].y) > 45);
      if (mal) {
        for (const q of g.l) this.manda(q, { t: "avn", m: mal === 1 ? "El grupo cambió. Tóquenla otra vez." : mal.n + " se alejó de la puerta.", x: 1 });
        return;
      }
      this.avEmpieza(g.l.slice(), di, t);
    }
  }
  avEmpieza(L2, d, t) {
    const id = this.id++ % 1e6, R2 = { id, d, z: 0, u: new Map(L2.map((q) => [q.uid, { n: q.n, f: 0 }])), n0: L2.length, S: /* @__PURE__ */ new Map(), vid: VIDAS, fin: t + DURAV, t0: t, P: /* @__PURE__ */ new Map(), ab: 0, fa: 0 };
    this.AV.set(id, R2);
    for (const q of L2) q.av = R2;
    this.avZona(R2, 0);
  }
  avZona(R2, z) {
    for (const k of R2.S.keys()) this.M.delete(k);
    R2.S.clear();
    R2.z = z;
    R2.ab = 0;
    R2.fa = 0;
    const Z = ZONAS[z], K = QUIEN[z][R2.d], n = R2.n0;
    Z.mob.forEach((q, i) => {
      const c = Math.min(q.length, n <= 3 ? 1 + i % 2 : n === 4 ? 2 : 2 + (i % 3 === 0 ? 1 : 0));
      for (let k = 0; k < c; k++) R2.S.set("av" + R2.id + "_" + z + "_" + (i * 3 + k), [K[(i * 2 + k) % K.length], q[k][0], q[k][1]]);
    });
    R2.S.set("av" + R2.id + "_" + z + "_99", [claveJ(z, R2.d), ...Z.jefe]);
    this.avTodos(R2, 1);
  }
  avEst(R2) {
    return { d: R2.d, z: R2.z, ab: R2.ab, vid: R2.vid, fin: R2.fin, gan: R2.gan || 0, l: [...R2.S].map(([k, q]) => [k, ...q]) };
  }
  avTodos(R2, va, x) {
    const o = { t: "avz", av: this.avEst(R2), ...va ? { va: 1 } : {}, ...x };
    for (const j of this.J.values()) if (j.av === R2) this.manda(j, o);
  }
  avVuelve(j) {
    for (const R2 of this.AV.values()) {
      const q = R2.u.get(j.uid);
      if (q) {
        q.f = 0;
        j.av = R2;
        this.manda(j, { t: "avz", av: this.avEst(R2), va: 1 });
        return;
      }
    }
  }
  avSale(j, m) {
    const R2 = j.av;
    if (!R2) return;
    R2.u.delete(j.uid);
    j.av = null;
    for (const q of this.M.values()) if (q.av === R2 && q.du === j) this.hereda(q);
    this.manda(j, { t: "avz", av: null, sal: 1, m });
    this.avVacia(R2);
  }
  avVacia(R2) {
    if (R2.u.size) return;
    for (const k of R2.S.keys()) this.M.delete(k);
    this.AV.delete(R2.id);
  }
  avCierra(R2, m) {
    for (const j of [...this.J.values()]) if (j.av === R2) this.avSale(j, m);
    R2.u.clear();
    this.avVacia(R2);
  }
  avSig(j, t) {
    const R2 = j.av;
    if (!R2 || !R2.ab || j.s === 2) return;
    const P2 = ZONAS[R2.z].portal;
    if (hip2(j.x - P2[0], j.y - P2[1]) > 5) return;
    if (R2.z === ULT) return this.avSale(j);
    const L2 = [...this.J.values()].filter((q) => q.av === R2), f = L2.filter((q) => q !== j && (q.s === 2 || hip2(q.x - P2[0], q.y - P2[1]) > 14));
    if (f.length && t - R2.abT < 9e4) return this.manda(j, { t: "avn", m: "Falta que llegue" + (f.length > 1 ? "n " : " ") + f.map((q) => q.n).join(" y ") + "." });
    this.avZona(R2, R2.z + 1);
  }
  avMata(m, DD, tot) {
    const R2 = m.av;
    if (!R2.S.delete(m.id)) return;
    this.M.delete(m.id);
    const pe = m.j === 2 ? R2.z === ULT ? 2 : 1 : 0;
    if (pe) for (const [u, d] of DD) R2.P.set(u, (R2.P.get(u) || 0) + d / tot * pe);
    if (m.j === 2) {
      R2.ab = 1;
      R2.abT = Date.now();
      if (R2.z === ULT) return this.avGana(R2);
    } else if (/_[1-9]\d\d$/.test(m.id) && ![...R2.S.keys()].some((k) => /_[1-9]\d\d$/.test(k))) {
      for (const q of this.M.values()) if (q.av === R2 && q.j === 2) q.inm = 0;
    }
    this.avTodos(R2);
  }
  avCero(R2, m) {
    if (m) m.inm = 0;
    if (!R2.fa) return;
    R2.fa = 0;
    for (const k of [...R2.S.keys()]) if (/_[1-9]\d\d$/.test(k)) {
      R2.S.delete(k);
      this.M.delete(k);
    }
    this.avTodos(R2);
  }
  // el ultimo jefe se encierra y llama a los suyos
  avFase(m) {
    const R2 = m.av, k = R2.fa;
    if (k >= FASES.length || m.v > m.mv * FASES[k]) return;
    R2.fa = k + 1;
    m.v = Math.max(1, Math.round(m.mv * FASES[k]));
    m.inm = 1;
    const n = Math.max(2, GUAR[k] - Math.max(0, 5 - R2.n0)), K = QUIEN[ULT][R2.d];
    for (let i = 0; i < n; i++) {
      const a = i * 6.283 / n + 0.4;
      R2.S.set("av" + R2.id + "_" + R2.z + "_" + (100 + (R2.gk = ((R2.gk || 0) + 1) % 900)), [K[i % K.length], +(m.x + Math.cos(a) * 3.6).toFixed(1), +(m.y + Math.sin(a) * 2.7).toFixed(1)]);
    }
    this.cerca(m.x, m.y, { t: "mu", id: m.id, du: m.du ? m.du.id : 0, v: m.v, mv: m.mv });
    this.avTodos(R2, 0, { fa: 1 });
  }
  avGana(R2) {
    const t = Date.now(), se = semAv(t), tt = [...R2.P.values()].reduce((a, b) => a + b, 0) || 1, n = [...R2.P.values()].filter((v) => v / tt > 0.02).length || 1;
    R2.gan = 1;
    R2.fin = Math.min(R2.fin, t + 3 * 6e4);
    R2.abT = 0;
    for (const [u] of R2.u) {
      const p = (R2.P.get(u) || 0) / tt;
      let L2 = null, ya = 0;
      const pj = this.J.get(u);
      if (p > 0.02 || pj && pj.av === R2 && hip2(pj.x - ZONAS[ULT].jefe[0], pj.y - ZONAS[ULT].jefe[1]) < 30) this.conE(u, (E2) => {
        const S = E2.avs || (E2.avs = []);
        if (S[R2.d] === se) {
          ya = 1;
          return;
        }
        S[R2.d] = se;
        E2.lo || (E2.lo = {});
        E2.lo.v = (E2.lo.v || 0) + 1;
        L2 = premioSenda(E2.v, R2.d, suerte(p, n));
        guardaP(E2, SENDA, L2.map((q) => [...q]), t);
      });
      const j = this.J.get(u);
      if (j) this.manda(j, { t: "avg", d: R2.d, p: +p.toFixed(3), L: L2, ya, min: Math.round((t - R2.t0) / 6e4) });
    }
    this.avTodos(R2);
    const N = [...R2.u.values()].map((q) => q.n);
    for (const j of this.J.values()) if (!j.av) this.manda(j, { t: "c", k: "aviso", m: N.slice(0, -1).join(", ") + (N.length > 1 ? " y " : "") + N.at(-1) + " cerraron " + SENDA + " (" + DIF[R2.d].n.toLowerCase() + ")." });
  }
  avCae(j) {
    const R2 = j.av;
    if (!R2 || R2.gan) return;
    if (--R2.vid < 0) return this.avCierra(R2, "Se acabaron las vidas del grupo. La senda se cerró.");
    this.avTodos(R2);
  }
  relojAv(t) {
    for (const R2 of [...this.AV.values()]) {
      if (t > R2.fin) {
        this.avCierra(R2, R2.gan ? "" : "Se acabó el tiempo. La senda se cerró.");
        continue;
      }
      for (const [u, q] of R2.u) if (q.f && t - q.f > 5 * 6e4) R2.u.delete(u);
      this.avVacia(R2);
    }
  }
  // ---------- jefes de evento
  evento() {
    const e = this.ev;
    return e && { id: e.id, k: e.k, n: e.n, c: e.c, x: e.x, y: e.y, mv: e.mv, fin: e.fin };
  }
  relojEv(t) {
    if (this.ev) {
      if (t > this.ev.fin) {
        this.todos({ t: "av", m: this.ev.n + " se retiró de " + this.ev.c + ".", k: "ev" });
        this.ev = null;
        this.todos({ t: "ev", ev: null });
      }
      return;
    }
    if (!this.J.size) return;
    const c = this.cita("ev", t);
    if (t < c.t) return;
    const i = c.i;
    this.pasa("ev", c.t + 1);
    if (t < c.t + 25 * 6e4 && i >= 0 && !this.as) this.nace(i, Math.floor(c.t / 36e5));
  }
  nace(i, n = 0) {
    const L2 = this.LU[i % this.LU.length];
    const t = Date.now();
    this.ev = { id: "ev" + n, k: L2.k, n: L2.n, c: L2.c, x: L2.x, y: L2.y, mv: L2.mv, v: L2.mv, fin: t + DURA };
    this.todos({ t: "ev", ev: this.evento() });
    this.todos({ t: "av", m: "¡" + L2.n + " ataca " + L2.c + "! Hay media hora para derribarlo entre todos.", k: "ev" });
  }
  m_zz() {
    if (this.env.PRUEBA) this.nace(0);
  }
  m_zt(j, d) {
    if (this.env.PRUEBA) {
      if (d.r) {
        const L2 = [];
        this.S.exec("DELETE FROM cita");
        for (let a = d.r[0]; a < d.r[1]; a += 6e4) {
          const e = this.ev, s = this.as;
          this.relojEv(a);
          this.relojAs(a);
          if (this.ev && this.ev !== e) L2.push([a, 0]);
          if (this.as && this.as !== s) L2.push([a, this.as.a.gran ? 2 : 1]);
          if (this.as) this.as.fin = Math.min(this.as.fin, a + 15e5);
          if (this.ev) this.ev.fin = Math.min(this.ev.fin, a + 18e5);
        }
        return this.manda(j, { t: "zr", L: L2 });
      }
      this.relojEv(d.a);
      this.relojAs(d.a);
      this.manda(j, { t: "zt", ev: !!this.ev, as: this.as && (this.as.a.gran ? 2 : 1), c: Object.fromEntries(this.q("SELECT * FROM cita").map((q) => [q.k, [q.t, q.i]])) });
    }
  }
  // ---------- duelos: nadie ataca a un inocente dentro de una ciudad; el marcado no esta a salvo en la calle
  puede(j, o) {
    if (!o || o === j) return "No está.";
    if (j.l < 20) return "Necesitas nivel 20 para pelear con jugadores.";
    if (o.l < 20) return "Está protegido: es menor de nivel 20.";
    if (j.g && j.g === o.g) return "Es de tu grupo.";
    if (hip2(j.x - o.x, j.y - o.y) > 11) return "Está muy lejos.";
    if (o.s === 2 || j.s === 2) return "Aquí nadie puede pelear.";
    const def = j.ag.get(o.uid) > Date.now();
    if (o.s === 1 && !o.cal && !def) return "Está protegido dentro de la ciudad.";
    return "";
  }
  m_a(j, d) {
    const o = this.por(d.id), t = Date.now(), no = this.puede(j, o);
    if (no) return this.manda(j, { t: "an", id: d.id, m: no });
    const c = j.pg || (j.pg = { t: 0, s: 0 });
    if (t - c.t > 2e3) {
      c.t = t;
      c.s = 0;
    }
    const vm = VID[o.v][0] + VID[o.v][1] * (o.l - 1), D3 = golpePJ(num2(d.d, 0, 1e6), j.v, j.l, o.v, o.l, vm);
    if ((c.s += D3) > 900 + j.l * 110) return;
    const def = j.ag.get(o.uid) > t || o.cal > 0 || !!this.enG(j, o);
    if (!def && j.cal < 1) {
      j.cal = 1;
      j.ch = t + 9e5;
      this.cambia(j);
    } else if (!def && j.cal === 1) j.ch = t + 9e5;
    o.ag.set(j.uid, t + 9e4);
    o.ult = o.ult || /* @__PURE__ */ new Map();
    o.ult.set(j.uid, t);
    if (!o.ve.has(j.id)) {
      o.ve.add(j.id);
      this.manda(o, this.ficha(j));
    }
    this.manda(o, { t: "g", de: j.id, n: j.n, d: Math.round(D3) });
    this.cerca(o.x, o.y, { t: "gv", de: j.id, a: o.id, d: Math.round(D3) }, o, 22);
  }
  // ver la ficha de otro jugador que este en linea
  // reporte escrito por un jugador: solo lo lee el creador
  m_rp(j, d) {
    const t = Date.now(), m = txt(d.m, 500);
    if (m.length < 5 || t - (j.trp || 0) < 2e4) return this.manda(j, { t: "av", m: "Espera un momento antes de mandar otro reporte." });
    j.trp = t;
    const E2 = j.E, c = JSON.stringify({ c: txt(d.c, 300), l: j.l, v: j.v, x: Math.round(j.x), y: Math.round(j.y), oro: dinero(E2), sab: E2.sab.length });
    this.S.exec("INSERT INTO repo(n,m,c,t) VALUES(?,?,?,?)", j.n, m, c, t);
    this.S.exec("DELETE FROM repo WHERE t<?", t - 60 * 864e5);
    this.manda(j, { t: "av", m: "¡Gracias! Tu reporte ya llegó." });
  }
  m_li(j) {
    const L2 = [...this.J.values()].sort((a, b) => b.l - a.l);
    this.manda(j, { t: "li", n: L2.length, l: L2.slice(0, 150).map((o) => [o.n, o.v, o.l, o.clan ? o.clan.n : ""]) });
  }
  m_in(j, d) {
    const o = typeof d.n === "string" && this.porN(d.n);
    if (!o || !o.E) return this.manda(j, { t: "av", m: "Ese jugador no está en línea." });
    const E2 = o.E;
    this.manda(j, { t: "in", id: o.id, n: o.n, v: o.v, l: o.l, asc: E2.asc | 0, ben: E2.ben | 0, cl: o.clan ? o.clan.n : "", eq: E2.eq, sk: [E2.sk.arma[0], E2.sk.escudo[0], E2.sk.magia[0]] });
  }
  // estados entre jugadores: solo a quien ya estas peleando, cortos, y despues de cada uno queda inmune un rato
  m_ag(j, d) {
    const o = this.por(d.id), t = Date.now();
    if (!o || this.puede(j, o) || !(o.ag.get(j.uid) > t) || !Array.isArray(d.e)) return;
    const im = o.im || (o.im = [0, 0, 0]), MX = [2.2, 0.8, 1.2], e = [0, 0, 0];
    for (let k = 0; k < 3; k++) {
      const v = num2(d.e[k], 0, 99) * [0.6, 0.4, 0.4][k];
      if (v > 0 && t > im[k]) {
        e[k] = +Math.min(MX[k], v).toFixed(2);
        im[k] = t + e[k] * 1e3 + [6e3, 12e3, 1e4][k];
      }
    }
    if (e[0] || e[1] || e[2]) this.manda(o, { t: "ge", de: j.id, e });
  }
  m_x(j) {
    const t = Date.now();
    if (!j.ult) return;
    let q = null;
    for (const [u, w] of j.ult) {
      const o = this.J.get(u);
      if (!o || t - w > 3e4) continue;
      const gu = this.enG(j, o);
      if (gu && !q) this.punto(gu, o, j, t);
      q = q || o.n;
      if (!gu && !j.cal && !(o.ag.get(j.uid) > t)) {
        o.fr = o.fr.filter((f) => t - f < 864e5);
        o.fr.push(t);
        if (o.fr.length >= 3) {
          o.cal = 2;
          o.ch = t + 3 * 864e5;
        } else if (o.cal < 2) {
          o.cal = 1;
          o.ch = t + 9e5;
        }
        this.cambia(o);
        this.guarda(o);
        this.manda(o, { t: "av", m: "Mataste a un inocente. Llevas " + o.fr.length + " en un día" + (o.fr.length >= 3 ? ": quedas marcado en rojo por 3 días." : "; con 3 quedas marcado en rojo.") });
      }
    }
    j.ult = null;
    if (q) this.cerca(j.x, j.y, { t: "c", k: "aviso", m: j.n + " cayó a manos de " + q + "." }, null);
  }
  // ---------- grupo
  m_gi(j, d) {
    const o = this.por(d.id) || this.porN(d.n);
    if (!o || o === j) return this.manda(j, { t: "av", m: "No está en línea." });
    if (o.g) return this.manda(j, { t: "av", m: o.n + " ya está en un grupo." });
    if (j.g && j.g.l.length >= 6) return this.manda(j, { t: "av", m: "El grupo está lleno." });
    (o.ig = o.ig || /* @__PURE__ */ new Map()).set(j.uid, Date.now());
    this.manda(o, { t: "pre", k: "grupo", id: j.id, n: j.n });
    this.manda(j, { t: "av", m: "Invitaste a " + o.n + "." });
  }
  m_ga(j, d) {
    const o = this.por(d.id);
    if (!o || !j.ig || !(Date.now() - j.ig.get(o.uid) < 6e4) || j.g) return;
    j.ig.delete(o.uid);
    let g = o.g;
    if (!g) {
      g = o.g = { id: this.id++, l: [o] };
      this.G.set(g.id, g);
    }
    if (g.l.length >= 6) return this.manda(j, { t: "av", m: "El grupo está lleno." });
    g.l.push(j);
    j.g = g;
    for (const q of g.l) {
      this.manda(q, { t: "av", m: j.n + " se unió al grupo." });
      this.cambia(q);
    }
    this.grCuenta(g);
  }
  m_gs(j, d) {
    if (!j.g) return;
    const o = d.id ? j.g.l.find((q) => q.id === d.id) : j;
    if (o && (o === j || j.g.l[0] === j)) this.grSale(o);
  }
  grSale(j) {
    const g = j.g;
    g.l = g.l.filter((q) => q !== j);
    j.g = null;
    this.manda(j, { t: "gr", l: [] });
    for (const q of g.l) this.manda(q, { t: "av", m: j.n + " dejó el grupo." });
    if (g.l.length < 2) {
      for (const q of g.l) {
        q.g = null;
        this.manda(q, { t: "gr", l: [] });
        this.cambia(q);
      }
      this.G.delete(g.id);
    } else this.grCuenta(g);
    if (this.J.has(j.uid)) this.cambia(j);
  }
  grCuenta(g) {
    const L2 = g.l.map((q) => ({ id: q.id, n: q.n, l: q.l, v: q.v, h: q.h, x: Math.round(q.x), y: Math.round(q.y) })), mx = Math.max(...g.l.map((q) => q.l));
    for (const q of g.l) this.manda(q, { t: "gr", l: L2, c: g.l.every((o) => o.l >= mx * 2 / 3) ? 1 : 0 });
  }
  // ---------- trueque
  m_ti(j, d) {
    const o = this.por(d.id);
    if (!o || hip2(o.x - j.x, o.y - j.y) > 8) return this.manda(j, { t: "av", m: "Acércate más para intercambiar." });
    if (o.tr || j.tr) return this.manda(j, { t: "av", m: "Ya hay un intercambio abierto." });
    (o.it = o.it || /* @__PURE__ */ new Map()).set(j.uid, Date.now());
    this.manda(o, { t: "pre", k: "trueque", id: j.id, n: j.n });
    this.manda(j, { t: "av", m: "Le ofreciste un intercambio a " + o.n + "." });
  }
  m_ta(j, d) {
    const o = this.por(d.id);
    if (!o || !j.it || !(Date.now() - j.it.get(o.uid) < 6e4) || o.tr || j.tr) return;
    j.it.delete(o.uid);
    const T3 = { a: o, b: j, o: { [o.uid]: { l: [], oro: 0 }, [j.uid]: { l: [], oro: 0 } }, ok: /* @__PURE__ */ new Set(), v: 0 };
    o.tr = j.tr = T3;
    this.trVe(T3);
  }
  trVe(T3) {
    for (const [j, o] of [[T3.a, T3.b], [T3.b, T3.a]]) this.manda(j, { t: "tr", n: o.n, v: T3.v, yo: T3.o[j.uid], el: T3.o[o.uid], oky: T3.ok.has(j.uid), oke: T3.ok.has(o.uid) });
  }
  m_to(j, d) {
    const T3 = j.tr;
    if (!T3 || !Array.isArray(d.l)) return;
    T3.o[j.uid] = { l: d.l.slice(0, 10).filter((q) => Array.isArray(q) && CLA.test(q[0]) && q[0] !== "oro").map((q) => [q[0], ent3(q[1], 1, 1e6, 1), ent3(q[2], 0, 20)]), oro: ent3(d.oro, 0, 1e10) };
    T3.ok.clear();
    T3.v++;
    this.trVe(T3);
  }
  m_tk(j, d) {
    const T3 = j.tr;
    if (!T3 || d.v !== T3.v) return;
    T3.ok.add(j.uid);
    if (T3.ok.size < 2) return this.trVe(T3);
    const no = cambia(T3.a.E, T3.b.E, T3.o[T3.a.uid], T3.o[T3.b.uid]);
    if (no) {
      T3.a.tr = T3.b.tr = null;
      for (const q of [T3.a, T3.b]) this.manda(q, { t: "tx", m: no + " No se cambió nada." });
      return;
    }
    for (const q of [T3.a, T3.b]) {
      this.eco(q);
      this.escribe(q);
    }
    for (const [a, b] of [[T3.a, T3.b], [T3.b, T3.a]]) this.manda(a, { t: "tf", n: b.n, da: T3.o[a.uid], re: T3.o[b.uid] });
    T3.a.tr = T3.b.tr = null;
  }
  m_tx(j) {
    this.trCorta(j);
  }
  trCorta(j) {
    const T3 = j.tr;
    if (!T3) return;
    T3.a.tr = T3.b.tr = null;
    for (const q of [T3.a, T3.b]) this.manda(q, { t: "tx", m: q === j ? "Cancelaste el intercambio." : j.n + " canceló el intercambio." });
  }
  // ---------- amigos, clanes y tabla
  uidDe(n) {
    return this.q("SELECT uid,n FROM jug WHERE nk=? ORDER BY t DESC LIMIT 1", nk(n))[0];
  }
  m_fl(j) {
    this.manda(j, { t: "fl", l: this.q("SELECT j.uid,j.n,j.v,j.l,j.t FROM amigo a JOIN jug j ON j.uid=a.otro WHERE a.uid=? LIMIT 100", j.uid).map((q) => {
      const o = this.J.get(q.uid);
      return { n: q.n, v: q.v, l: o ? o.l : q.l, on: o ? 1 : 0, t: q.t };
    }) });
  }
  m_fa(j, d) {
    const o = this.uidDe(d.n);
    if (!o || o.uid === j.uid) return this.manda(j, { t: "av", m: "Nadie se llama así todavía." });
    if (this.q("SELECT count(*) c FROM amigo WHERE uid=?", j.uid)[0].c >= 100) return;
    this.S.exec("INSERT OR IGNORE INTO amigo VALUES(?,?)", j.uid, o.uid);
    this.manda(j, { t: "av", m: o.n + " ya está en tu lista." });
    this.m_fl(j);
  }
  m_fq(j, d) {
    const o = this.uidDe(d.n);
    if (o) this.S.exec("DELETE FROM amigo WHERE uid=? AND otro=?", j.uid, o.uid);
    this.m_fl(j);
  }
  m_rk(j, d) {
    for (const q of this.J.values()) this.guarda(q);
    const v = d.v === void 0 || d.v === null ? -1 : ent3(d.v, 0, 6);
    this.manda(j, { t: "rk", v, l: v < 0 ? this.q("SELECT n,v,l,e FROM jug ORDER BY e DESC LIMIT 50") : this.q("SELECT n,v,l,e FROM jug WHERE v=? ORDER BY e DESC LIMIT 50", v), yo: this.q("SELECT count(*)+1 c FROM jug WHERE e>?" + (v < 0 ? "" : " AND v=" + v), j.e)[0].c });
  }
  m_cl(j) {
    if (!j.clan) return this.manda(j, { t: "cl", c: null });
    const c = this.q("SELECT * FROM clan WHERE id=?", j.clan.id)[0];
    this.manda(j, { t: "cl", c: { n: c.n, av: c.av, f: this.CF.get(c.id) || 0, r: j.clan.r, l: this.q("SELECT j.uid,j.n,j.l,j.v,m.r FROM clanm m JOIN jug j ON j.uid=m.uid WHERE m.cid=? ORDER BY m.r DESC,j.l DESC LIMIT 100", c.id).map((q) => ({ n: q.n, l: q.l, v: q.v, r: q.r, on: this.J.has(q.uid) ? 1 : 0 })) } });
  }
  m_cc(j, d) {
    const n = txt(d.n, 20);
    if (j.clan) return;
    if (!/^[\p{L}\p{N} ']{3,20}$/u.test(n)) return this.manda(j, { t: "cn", m: "El nombre lleva de 3 a 20 letras." });
    if (j.l < 20) return this.manda(j, { t: "cn", m: "Necesitas nivel 20 para fundar un clan." });
    if (this.q("SELECT 1 FROM clan WHERE nk=?", nk(n)).length) return this.manda(j, { t: "cn", m: "Ese nombre ya existe." });
    if (!paga(j.E, 5e4)) return this.manda(j, { t: "cn", m: "Fundar un clan cuesta 50.000 de oro." });
    this.eco(j);
    this.escribe(j);
    this.S.exec("INSERT INTO clan(n,nk,lider) VALUES(?,?,?)", n, nk(n), j.uid);
    const id = this.q("SELECT id FROM clan WHERE nk=?", nk(n))[0].id;
    this.S.exec("INSERT OR REPLACE INTO clanm VALUES(?,?,3)", j.uid, id);
    j.clan = { id, n, r: 3 };
    this.manda(j, { t: "ck" });
    this.cambia(j);
    this.m_cl(j);
  }
  m_ci(j, d) {
    const o = this.por(d.id) || this.porN(d.n);
    if (!j.clan || j.clan.r < 2) return;
    if (!o) return this.manda(j, { t: "av", m: "No está en línea." });
    if (o.clan) return this.manda(j, { t: "av", m: o.n + " ya tiene clan." });
    (o.ic = o.ic || /* @__PURE__ */ new Map()).set(j.clan.id, Date.now());
    this.manda(o, { t: "pre", k: "clan", id: j.clan.id, n: j.n, c: j.clan.n });
    this.manda(j, { t: "av", m: "Invitaste a " + o.n + " al clan." });
  }
  m_ca(j, d) {
    const id = ent3(d.id, 0, 1e9);
    if (j.clan || !j.ic || !(Date.now() - j.ic.get(id) < 12e4)) return;
    const c = this.q("SELECT * FROM clan WHERE id=?", id)[0];
    if (!c || this.q("SELECT count(*) c FROM clanm WHERE cid=?", id)[0].c >= 100) return;
    this.S.exec("INSERT OR REPLACE INTO clanm VALUES(?,?,1)", j.uid, id);
    j.clan = { id, n: c.n, r: 1 };
    for (const q of this.J.values()) q.clan && q.clan.id === id && this.manda(q, { t: "av", m: j.n + " se unió a " + c.n + "." });
    this.cambia(j);
    this.m_cl(j);
  }
  m_cs(j, d) {
    if (!j.clan) return;
    const id = j.clan.id;
    let u = j.uid;
    if (d.n) {
      const o2 = this.uidDe(d.n), m = o2 && this.q("SELECT * FROM clanm WHERE uid=? AND cid=?", o2.uid, id)[0];
      if (!m || j.clan.r <= m.r) return;
      u = o2.uid;
    } else if (j.clan.r === 3) {
      this.S.exec("DELETE FROM clanm WHERE uid=?", u);
      const h = this.q("SELECT uid FROM clanm WHERE cid=? ORDER BY r DESC LIMIT 1", id)[0];
      if (h) {
        this.S.exec("UPDATE clanm SET r=3 WHERE uid=?", h.uid);
        const o2 = this.J.get(h.uid);
        if (o2) {
          o2.clan.r = 3;
          this.cambia(o2);
        }
      } else {
        for (const g of this.q("SELECT * FROM gue WHERE est<2 AND (a=? OR b=?)", id, id)) this.finG(g, g.a === id ? g.b : g.a, "se deshizo");
        this.S.exec("DELETE FROM clan WHERE id=?", id);
        this.S.exec("DELETE FROM fondo WHERE cid=?", id);
        this.CF.delete(id);
      }
    }
    this.S.exec("DELETE FROM clanm WHERE uid=?", u);
    const o = this.J.get(u);
    if (o) {
      o.clan = null;
      this.cambia(o);
      this.m_cl(o);
    }
    if (u !== j.uid) this.m_cl(j);
  }
  m_cr(j, d) {
    if (!j.clan || j.clan.r < 3) return;
    const o = this.uidDe(d.n);
    if (!o || o.uid === j.uid) return;
    const r = ent3(d.r, 1, 2, 1);
    this.S.exec("UPDATE clanm SET r=? WHERE uid=? AND cid=?", r, o.uid, j.clan.id);
    const q = this.J.get(o.uid);
    if (q && q.clan && q.clan.id === j.clan.id) {
      q.clan.r = r;
      this.cambia(q);
    }
    this.m_cl(j);
  }
  // ---------- guerras de clanes: las dos partes aceptan; pelear entre enemigos no marca a nadie. Dura 3 dias o hasta 30 bajas
  enG(j, o) {
    if (!j.clan || !o.clan) return;
    const x = j.clan.id, y = o.clan.id, t = Date.now();
    return this.GU.find((g) => t < g.fin && (g.a === x && g.b === y || g.a === y && g.b === x));
  }
  delC(id, o) {
    const s = typeof o === "string" ? { t: "av", m: o, k: "ev" } : o;
    for (const q of this.J.values()) if (q.clan && q.clan.id === id) this.manda(q, s);
  }
  guL(c) {
    const t = Date.now();
    return { t: "gu", l: this.q("SELECT * FROM gue WHERE est<2 AND fin>? AND (a=? OR b=?)", t, c, c).map((g) => g.a === c ? { id: g.id, n: g.nb, e: g.est, y: g.pa, s: g.pb, fin: g.fin, mio: 1 } : { id: g.id, n: g.na, e: g.est, y: g.pb, s: g.pa, fin: g.fin, mio: 0 }), v: this.q("SELECT count(*) c FROM gue WHERE est=2 AND gan=?", c)[0].c };
  }
  guA(...I) {
    for (const c of I) this.delC(c, this.guL(c));
  }
  finG(g, gan, mot) {
    this.S.exec("UPDATE gue SET est=2,gan=? WHERE id=?", g.est ? gan : 0, g.id);
    this.GU = this.GU.filter((q) => q.id !== g.id);
    if (g.est) {
      const n = gan === g.a ? g.na : gan === g.b ? g.nb : "", m = "Terminó la guerra entre " + g.na + " y " + g.nb + " (" + g.pa + " a " + g.pb + ")" + (mot ? ": " + (gan === g.a ? g.nb : g.na) + " " + mot : "") + ". " + (n ? "Gana " + n + "." : "Empate.");
      this.todos({ t: "av", m, k: "ev" });
    }
    this.guA(g.a, g.b);
  }
  punto(g, o, j, t) {
    if (t - (j.tgu || 0) < 18e4) return;
    j.tgu = t;
    const k = o.clan.id === g.a ? "pa" : "pb";
    g[k]++;
    this.S.exec("UPDATE gue SET " + k + "=" + k + "+1 WHERE id=?", g.id);
    if (g[k] >= 30) return this.finG(g, o.clan.id);
    this.guA(g.a, g.b);
  }
  relojG(t) {
    for (const g of [...this.GU]) if (t >= g.fin) this.finG(g, g.pa > g.pb ? g.a : g.pb > g.pa ? g.b : 0);
  }
  m_gwd(j, d) {
    const no = (m) => this.manda(j, { t: "cn", m }), t = Date.now();
    if (!j.clan) return;
    if (j.clan.r < 3) return no("Solo el líder declara guerras.");
    const c = this.q("SELECT id,n FROM clan WHERE nk=?", nk(txt(d.n, 20)))[0];
    if (!c) return no("No hay ningún clan con ese nombre.");
    if (c.id === j.clan.id) return no("Ese es tu propio clan.");
    this.S.exec("DELETE FROM gue WHERE est=0 AND fin<?", t);
    const L2 = this.q("SELECT a,b FROM gue WHERE est<2 AND (a=? OR b=?)", j.clan.id, j.clan.id);
    if (L2.some((g) => g.a === c.id || g.b === c.id)) return no("Ya hay una guerra o un reto con ese clan.");
    if (L2.length >= 3) return no("Tu clan ya tiene 3 guerras o retos.");
    if (t - (j.tgd || 0) < 2e4) return no("Espera un momento.");
    j.tgd = t;
    this.S.exec("INSERT INTO gue(a,b,na,nb,fin) VALUES(?,?,?,?,?)", j.clan.id, c.id, j.clan.n, c.n, t + 3 * 864e5);
    this.delC(c.id, j.clan.n + " reta a tu clan a una guerra. El líder puede aceptarla en Gente, Clan.");
    this.guA(j.clan.id, c.id);
    no("Reto enviado. Empieza cuando su líder lo acepte.");
  }
  m_gwa(j, d) {
    if (!j.clan || j.clan.r < 3) return;
    const g = this.q("SELECT * FROM gue WHERE id=? AND b=? AND est=0 AND fin>?", ent3(d.id, 0, 1e9), j.clan.id, Date.now())[0];
    if (!g) return this.manda(j, { t: "cn", m: "Ese reto ya no está." });
    g.est = 1;
    g.fin = Date.now() + 3 * 864e5;
    this.S.exec("UPDATE gue SET est=1,fin=? WHERE id=?", g.fin, g.id);
    this.GU.push(g);
    this.todos({ t: "av", m: "¡Guerra! " + g.na + " contra " + g.nb + ". Gana quien llegue a 30 bajas o lleve más en tres días.", k: "ev" });
    this.guA(g.a, g.b);
  }
  m_gwx(j, d) {
    if (!j.clan || j.clan.r < 3) return;
    const g = this.q("SELECT * FROM gue WHERE id=? AND est<2 AND (a=? OR b=?)", ent3(d.id, 0, 1e9), j.clan.id, j.clan.id)[0];
    if (!g) return;
    if (!g.est) {
      this.S.exec("DELETE FROM gue WHERE id=?", g.id);
      return this.guA(g.a, g.b);
    }
    this.finG(g, g.a === j.clan.id ? g.b : g.a, "se rindió");
  }
  m_gu(j) {
    this.manda(j, j.clan ? this.guL(j.clan.id) : { t: "gu", l: [], v: 0 });
  }
  // ---------- mercado: el objeto queda guardado aqui hasta que alguien lo compra
  m_ml(j, d) {
    const mias = d.m ? 1 : 0, k = Array.isArray(d.k) ? d.k.filter((q) => CLA.test(q)).slice(0, 60) : null;
    const w = mias ? "uid=?" : k ? `k IN (${k.map(() => "?").join(",") || "''"})` : "1=1", a = mias ? [j.uid] : k || [];
    this.manda(j, { t: "ml", m: mias, l: this.q(`SELECT id,n,k,c,mj,p,t,uid FROM merc WHERE ${w} ORDER BY ${mias || !k ? "t DESC" : "k,p*1.0/c"} LIMIT 60`, ...a).map((q) => ({ id: q.id, n: q.n, k: q.k, c: q.c, mj: q.mj, p: q.p, t: q.t, mio: q.uid === j.uid ? 1 : 0 })) });
  }
  m_mn(j, d) {
    const c = ent3(d.c, 1, 1e6, 1), p = ent3(d.p, 1, 1e10, 1);
    const no = (m) => this.manda(j, { t: "mno", m });
    if (!CLA.test(d.k || "") || ["oro", "carta", "sello"].includes(d.k)) return no("Eso no se vende aquí.");
    if (this.q("SELECT count(*) c FROM merc WHERE uid=?", j.uid)[0].c >= 12) return no("Ya tienes 12 ofertas puestas.");
    if (!sacaP(j.E, d.k, c, ent3(d.mj, 0, 20))) return no("Ya no tienes eso en la mochila.");
    this.eco(j);
    this.escribe(j);
    this.S.exec("INSERT INTO merc(uid,n,k,c,mj,p,t) VALUES(?,?,?,?,?,?,?)", j.uid, j.n, d.k, c, ent3(d.mj, 0, 20), p, Date.now());
    this.manda(j, { t: "mok", m: "Tu oferta ya está en el mercado." });
    this.m_ml(j, { m: 1 });
  }
  m_mc(j, d) {
    const o = this.q("SELECT * FROM merc WHERE id=?", ent3(d.id, 0, 1e12))[0];
    if (!o) return this.manda(j, { t: "mno", m: "Alguien se te adelantó." });
    if (o.uid === j.uid || d.p !== o.p) return;
    if (!cabe2(j.E, o.k)) return this.manda(j, { t: "mno", m: "Tu mochila está llena." });
    if (!paga(j.E, o.p)) return this.manda(j, { t: "mno", m: "No te alcanza el oro." });
    dame(j.E, [[o.k, o.c, o.mj]]);
    this.eco(j);
    this.escribe(j);
    this.S.exec("DELETE FROM merc WHERE id=?", o.id);
    this.manda(j, { t: "mk", o: [o.k, o.c, o.mj], p: o.p });
    this.pend(o.uid, { oro: Math.floor(o.p * 0.97), m: "Se vendió en el mercado", v: [o.k, o.c, o.mj] });
  }
  m_mq(j, d) {
    const o = this.q("SELECT * FROM merc WHERE id=? AND uid=?", ent3(d.id, 0, 1e12), j.uid)[0];
    if (!o) return;
    this.S.exec("DELETE FROM merc WHERE id=?", o.id);
    this.pend(j.uid, { o: [[o.k, o.c, o.mj]], m: "Quitaste tu oferta." });
    this.m_ml(j, { m: 1 });
  }
  // ---------- casas: una por cuenta y cada casa con un solo dueno
  m_ha(j, d) {
    const id = txt(d.id, 16), t = Date.now(), no = (m, n) => this.manda(j, { t: "hno", id, m, n });
    if (!Object.hasOwn(CASAS, id) || CASAS[id][1] === "c3") return;
    if (j.E.casa) return no("Ya tienes una casa.");
    const s = this.q("SELECT * FROM sub WHERE id=?", id)[0];
    if (s) return no("Esta casa está en subasta.");
    if (this.q("SELECT id FROM sub WHERE uid=?", j.uid)[0]) return no("Vas ganando la subasta de otra casa. Espera a que termine.");
    const o = this.q("SELECT * FROM casa WHERE id=? AND v>?", id, t)[0];
    if (o && o.uid !== j.uid) return no("Esta casa ya es de " + o.n + ".", o.n);
    if (!paga(j.E, CASAS[id][0])) return no("No te alcanza el oro.");
    this.S.exec("DELETE FROM casa WHERE uid=? OR id=?", j.uid, id);
    this.daCasa(j, id);
    this.eco(j);
    this.escribe(j);
    this.manda(j, { t: "hok", id, nu: 1 });
    this.todos({ t: "hd", id, n: j.n });
  }
  // subastas de las casas grandes: la primera oferta abre 24 horas; el oro queda apartado y vuelve al que superan
  m_su(j, d) {
    const id = txt(d.id, 16), t = Date.now(), no = (m) => this.manda(j, { t: "sno", id, m });
    if (!Object.hasOwn(CASAS, id) || CASAS[id][1] !== "c3") return;
    this.cierraSub(t);
    const o = this.q("SELECT * FROM casa WHERE id=? AND v>?", id, t)[0];
    if (o) return no("Esta casa ya es de " + o.n + ".");
    if (j.E.casa) return no("Ya tienes una casa. Déjala antes de pujar por otra.");
    if (this.q("SELECT id FROM sub WHERE uid=? AND id<>?", j.uid, id)[0]) return no("Ya vas ganando otra subasta.");
    const s = this.q("SELECT * FROM sub WHERE id=?", id)[0], p = ent3(d.p, 0, 1e10), mi = s ? Math.max(s.p + 500, Math.ceil(s.p * 1.05 / 500) * 500) : CASAS[id][0];
    if (p < mi) return no("La oferta mínima ahora es " + mi.toLocaleString("es") + " de oro.");
    const mio = s && s.uid === j.uid;
    if (!paga(j.E, p - (mio ? s.p : 0))) return no("No te alcanza el oro.");
    this.eco(j);
    this.escribe(j);
    const fin = s ? Math.max(s.fin, t + 3e5) : t + 864e5;
    this.S.exec("INSERT INTO sub(id,uid,n,p,fin) VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET uid=excluded.uid,n=excluded.n,p=excluded.p,fin=excluded.fin", id, j.uid, j.n, p, fin);
    for (const q of this.J.values()) this.manda(q, { t: "sb", id, n: j.n, p, fin, mio: q === j ? 1 : 0 });
    this.manda(j, { t: "sok", id, p, co: p - (mio ? s.p : 0) });
    if (s && !mio) this.pend(s.uid, { oro: s.p, m: j.n + " superó tu oferta por la casa" });
  }
  cierraSub(t) {
    for (const s of this.q("SELECT * FROM sub WHERE fin<=?", t)) {
      this.S.exec("DELETE FROM sub WHERE id=?", s.id);
      this.S.exec("INSERT INTO casa(id,uid,n,v) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET uid=excluded.uid,n=excluded.n,v=excluded.v,mb='[]',inv='[]'", s.id, s.uid, s.n, t + 14 * 864e5);
      this.todos({ t: "sb", id: s.id });
      this.todos({ t: "hd", id: s.id, n: s.n });
      this.pend(s.uid, { casa: s.id, m: "¡Ganaste la subasta! La casa es tuya" });
    }
  }
  m_zp(j, d) {
    if (this.env.PRUEBA) {
      j.E = importa(j.v, d.pr, false);
      if (d.pr.d && d.pr.d.banco >= 0) j.E.banco = d.pr.d.banco;
      j.salto = 0;
      this.escribe(j);
      this.eco(j, {}, 1);
    }
  }
  m_zs(j, d) {
    if (this.env.PRUEBA) {
      this.S.exec("UPDATE sub SET fin=?", Date.now() - 1);
      this.cierraSub(Date.now());
    }
  }
  m_hx(j) {
    this.sinCasa(j);
    this.eco(j);
    this.escribe(j);
  }
  m_hv(j, d) {
    const o = this.q("SELECT * FROM casa WHERE id=? AND v>?", txt(d.id, 16), Date.now())[0];
    if (o) this.manda(j, { t: "hv", id: o.id, n: o.n, mb: JSON.parse(o.mb), ent: o.uid === j.uid || JSON.parse(o.inv).some((q) => nk(q) === j.nk) ? 1 : 0 });
  }
  // ---------- rubies por oro: el oro sale de aqui y queda un boleto; la tienda de rubies lo comprueba antes de entregar
  async tienda(tok, d) {
    let r;
    try {
      r = await fetch(this.env.PRUEBA && this.env.FUN || FUN, { method: "POST", headers: { "content-type": "application/json", Authorization: "Bearer " + tok }, body: JSON.stringify({ data: d }), signal: AbortSignal.timeout(2e4) });
    } catch (e) {
      return { duda: 1 };
    }
    let o;
    try {
      o = await r.json();
    } catch (e) {
      return { duda: 1 };
    }
    if (o && o.result) return o.result;
    const s = o && o.error && o.error.status;
    return /^(NOT_FOUND|FAILED_PRECONDITION|INVALID_ARGUMENT|ABORTED|ALREADY_EXISTS|RESOURCE_EXHAUSTED|PERMISSION_DENIED)$/.test(s) ? { no: txt(o.error.message, 140) } : { duda: 1 };
  }
  async m_rb(j, d) {
    const no = (m) => this.manda(j, { t: "rb", m });
    const id = txt(d.id, 40), p = ent3(d.p, 1, 1e10), r = ent3(d.r, 1, 1e5);
    if (!/^\w{4,40}$/.test(id) || typeof d.tok !== "string") return;
    if (j.rb || this.q("SELECT c FROM boleto WHERE uid=? AND est=0", j.uid)[0]) {
      j.tok = d.tok;
      this.boletos(j);
      return no("Tu compra anterior se está aclarando. Espera un momento.");
    }
    if (!paga(j.E, p)) return no("No te alcanza el oro.");
    const c = crypto.randomUUID().replace(/-/g, "");
    this.S.exec("INSERT INTO boleto VALUES(?,?,?,?,?,?,0,?)", c, j.uid, j.uid.replace(/_2$/, ""), id, p, r, Date.now());
    this.eco(j);
    this.escribe(j);
    j.tok = d.tok;
    await this.boletos(j);
  }
  async boletos(j) {
    if (j.rb || !j.tok) return;
    j.rb = 1;
    try {
      for (const b of this.q("SELECT * FROM boleto WHERE uid=? AND est=0", j.uid)) {
        const r = await this.tienda(j.tok, { op: "comprar", id: b.id, p: b.p, c: b.c });
        if (r.duda) {
          this.manda(j, { t: "rb", m: "La tienda no respondió. Tu compra se aclara sola en un momento." });
          continue;
        }
        if (this.q("SELECT est FROM boleto WHERE c=?", b.c)[0].est !== 0) continue;
        this.S.exec("UPDATE boleto SET est=? WHERE c=?", r.no ? 2 : 1, b.c);
        if (r.no) this.conE(b.uid, (E2) => {
          cobra(E2, b.p);
        });
        const q = this.J.get(b.uid) || j;
        this.manda(q, { t: "rb", ok: r.no ? 0 : 1, r: b.r, m: r.no ? r.no + " Te devolvimos el oro." : "" });
      }
    } finally {
      j.rb = 0;
    }
  }
  // el oro de los rubies que vendio
  async m_rc(j, d) {
    if (j.rk || typeof d.tok !== "string") return;
    j.rk = 1;
    try {
      let c = j.E.rc;
      if (!c) {
        c = j.E.rc = crypto.randomUUID().replace(/-/g, "").slice(0, 20);
        this.escribe(j);
      }
      const r = await this.tienda(d.tok, { op: "cobrar", c });
      if (r.duda || r.no) return;
      this.conE(j.uid, (E2) => {
        if (E2.rc !== c) return;
        E2.rc = "";
        const o = ent3(r.oro, 0, 1e12);
        if (r.ini && !E2.ini) {
          E2.ini = 1;
          E2.banco += INI.oro;
          E2.bol = Math.max(1, E2.bol | 0);
          dame(E2, INI.o);
          const L2 = E2.lu || (E2.lu = []);
          for (const k of ["t_fund", "a_fund"]) if (!L2.includes(k)) L2.push(k);
          (E2.lg || (E2.lg = {})).t_fund = 1;
          E2.tit = "t_fund";
          const q = this.J.get(j.uid);
          if (q) {
            this.cambia(q);
            this.manda(q, { t: "av", m: "¡Tu paquete de fundador ya está en tu cuenta! Mira tu mochila, tu banco y tu título.", k: "ev" });
          }
        }
        if (o) {
          E2.banco += o;
          const q = this.J.get(j.uid);
          q && this.manda(q, { t: "av", m: "Vendiste rubíes: +" + o.toLocaleString("es") + " de oro en tu banco." });
        }
      });
    } finally {
      j.rk = 0;
    }
  }
};
export {
  Mundo,
  mundo_default as default
};
