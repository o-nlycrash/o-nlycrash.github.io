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
function premioSenda(v, d, su, R = Math.random) {
  const D2 = DIF[d], n = D2.nv, L2 = [["oro", Math.round(n * (420 + R() * 260))], [n < 100 ? "vidaU" : n < 250 ? "vidaS" : "vidaR", 8], [n < 100 ? "manaU" : n < 250 ? "manaS" : "manaR", 8], ["sello", 2]];
  const P2 = Object.keys(EQ).filter((k) => k.endsWith("_" + D2.q) && (!EQ[k].v || EQ[k].v.includes(v)));
  const saca = () => P2.length && L2.push([P2.splice(Math.floor(R() * P2.length), 1)[0], 1]);
  saca();
  if (R() < 0.3 * su) saca();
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
  const G = (id, n, mana, x, fx, ti) => ({ id, n, mana, niv: GRU[id].niv, cd: GRU[id].cd, rad: GRU[id].r, t: "bufo", b: GRU[id].b, s: GRU[id].s, gru: 1, x, fx, ti, gr: 1 });
  return [
    [],
    [],
    [],
    [],
    [G("marea", "Marea de almas", 60, "tú y tu grupo recuperan maná cada segundo", "flujo", [0.35, 0.95, 0.85])]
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
  P("darzahir", "Dar-Zahir", 2419, 951, 68, "La marea de arena", [[["bandidoa", 8]], [["escorpion", 7]], [["escarabajo", 6]], [["momia", 5], ["escarabajo", 3]]]),
  P("corsaria", "Bahía Corsaria", 2488, 619, 82, "La tripulación hundida", [[["pirata", 8]], [["ara2", 5], ["pirata", 3]], [["momia", 5]], [["caid2", 5]]]),
  P("skarnheim", "Skarnheim", 1561, 1579, 105, "El invierno que camina", [[["lobob", 8]], [["barbaro", 8]], [["yeti", 5]], [["golemh", 4], ["yeti", 3]]]),
  P("edrath", "Edrath", 2379, 1273, 135, "Fuego sobre la ciudadela", [[["dragoncito", 9]], [["demoniete", 9]], [["dragon", 5]], [["dragon", 4], ["demonio", 2]]]),
  P("skarnheim", "Skarnheim", 1561, 1579, 190, "Los que no aceptaron morir", [[["yetip", 7]], [["malde", 7]], [["liche", 6]], [["verdu", 5], ["venti", 3]]]),
  P("edrath", "Edrath", 2379, 1273, 260, "Los hornos se vaciaron", [[["magma", 8]], [["averno", 6]], [["demonio", 6]], [["infer", 5]]]),
  P("corsaria", "Bahía Corsaria", 2488, 619, 370, "La cosecha del rey", [[["dragv", 7]], [["segad", 6]], [["nada", 6]], [["segad", 5], ["nada", 4]]])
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
var T2 = { "k": ["dragon", "pantera", "lagartom", "gargolap", "cultista", "demonio", "demoniete", "lagarto", "arana", "escorpion", "cangrejo", "esqueleto", "minotauro", "esfingem", "escarabajo", "momia", "pirata", "panteraj", "lagaj", "lobar", "orcoe", "escarj", "escor", "orcor", "minoj", "bandidoa", "grume", "lobo", "bandido", "trol", "caidoa", "quemado", "ballestero", "orco", "cantor", "caido", "ahogado", "rata", "dembn", "dragoncito", "enanomalo", "elfo", "enanoj", "acolito", "golem", "gargola", "gargn", "cultn", "elfoj", "golen", "mutante", "ciclope", "mutn", "orcoch", "lobor", "lobob", "barbaro", "yeti", "yetij", "lobez", "golemh", "barbj", "dragonh", "jefe_0", "jefe_1", "jefe_2", "jefe_3", "ara2", "jefe_4", "trolv", "jefe_5", "jefe_6", "ciclh", "grani", "minoc", "jefe_8", "esq2", "jefe_10", "rat2", "jefe_11", "acol2", "jefe_13", "vampi", "vampn", "esqe", "inqui", "jefe_15", "adama", "titac", "jefe_16", "momir", "escoe", "jefe_17", "jefe_18", "jefe_20", "orcoj", "raizc", "aranh", "devor", "jefe_22", "jefe_23", "jefe_24", "jefe_25", "jefe_26", "matri", "ent", "lagaf", "cazae", "fango", "jefe_28", "jefe_30", "jefe_31", "jefe_33", "jefe_35", "jefe_36", "quem2", "caid2", "jefe_39", "malde", "verdu", "liche", "jefe_41", "jefe_44", "jefe_46", "jefe_47", "jefe_49", "jefe_51", "jefe_52", "jefe_53", "jefe_55", "jefe_57", "jefe_58", "pilar", "jefe_61", "jefe_63", "jefe_65", "jefe_67", "jefe_68", "jefe_69", "jefe_72", "jefe_74", "hechi", "jefe_75", "jefe_78", "magma", "infer", "diabl", "heral", "jefe_80", "jefe_83", "jefe_85", "jefe_86", "jefe_87", "momij", "jefe_90", "avata", "soles", "farao", "jefe_92", "anubs", "jefe_93", "jefe_95", "huesog", "jefe_97", "jefe_100", "jefe_102", "jefe_103", "jefe_104", "jefe_107", "jefe_109", "jefe_112", "jefe_114", "jefe_117", "jefe_119", "jefe_120", "jefe_121", "jefe_124", "jefe_126", "jefe_127", "jefe_129", "jefe_131", "jefe_132", "jefe_134", "jefe_136", "jefe_137", "jefe_140", "jefe_142", "jefe_145", "jefe_147", "averno", "jefe_150", "jefe_152", "jefe_155", "jefe_157", "jefe_158", "jefe_159", "yetip", "venti", "jefe_162", "jefe_164", "jefe_165", "jefe_168", "jefe_170", "jefe_171", "coloh", "jefe_174", "jefe_176", "jefe_177", "jefe_179", "jefe_181", "jefe_182", "jefe_183", "jefe_186", "jefe_188", "jefe_189", "jefe_192", "jefe_194", "jefe_195", "jefe_198", "jefe_200", "jefe_201", "jefe_202", "jefe_205", "jefe_207", "jefe_208", "jefe_211", "jefe_213", "jefe_214", "jefe_217", "jefe_219", "jefe_222", "jefe_224", "jefe_225", "jefe_228", "jefe_230", "jefe_233", "jefe_235", "jefe_236", "jefe_237", "jefe_240", "jefe_242", "jefe_243", "jefe_246", "jefe_248", "jefe_251", "jefe_253", "jefe_254", "jefe_257", "jefe_259", "dragv", "segad", "acech", "nada", "jefe_262", "jefe_264", "jefe_265", "jefe_266", "jefe_269", "reym", "lichea", "sombr", "condeh", "jefe_271", "jefe_273", "jefe_275", "jefe_276", "jefe_277", "jefe_280", "jefe_282", "jefe_283", "jefe_284", "jefe_287", "jefe_289", "jefe_290", "jefe_291", "jefe_294", "jefe_296", "espantajo", "guardian", "senor", "maldito", "ratona", "contrab", "arponero", "marea", "ev_valdoria", "ev_khazgar", "ev_lirien", "ev_vadoscuro", "ev_darzahir", "ev_edrath", "ev_corsaria", "ev_skarnheim", "gj_0", "gj_1", "gj_2", "gj_3", "gj_4", "gj_5", "gj_6", "gj_7", "gj_8", "gj_9", "gj_10", "gj_11", "av_0_0", "av_0_1", "av_0_2", "av_1_0", "av_1_1", "av_1_2", "av_2_0", "av_2_1", "av_2_2", "av_3_0", "av_3_1", "av_3_2", "av_4_0", "av_4_1", "av_4_2"], "t": [[5352, 912, 140, 0, "", [["oro", 0.92, 68, 194], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 3]], "Dragón"], [1381, 373, 75, 0, "", [["oro", 0.92, 34, 99], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 2]], "Pantera negra"], [2725, 589, 75, 0, "", [["oro", 0.92, 49, 142], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamal", 0.32, 1, 1]], "Templario lagarto"], [6255, 1114, 75, 0, "", [["oro", 0.92, 84, 243], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gárgola del vacío"], [2922, 672, 75, 0, "", [["oro", 0.92, 58, 167], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Cultista del vacío"], [11494, 1553, 180, 0, "", [["oro", 0.92, 95, 272], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Demonio"], [1604, 499, 75, 0, "", [["oro", 0.92, 48, 138], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Diablillo"], [1090, 313, 75, 0, "", [["oro", 0.92, 30, 85], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamal", 0.32, 1, 1]], "Hombre lagarto"], [125, 104, 65, 0, "", [["seda", 0.46, 1, 2], ["oro", 0.4, 6, 22], ["mana", 0.1, 1, 1], ["r_para", 0.05, 1, 1]], "Araña tejedora"], [1235, 343, 75, 0, "", [["oro", 0.92, 32, 92], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["aguijon", 0.32, 1, 1]], "Escorpión de arena"], [277, 173, 75, 0, "", [["oro", 0.92, 16, 46], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["seda", 0.4, 1, 2], ["carne", 0.45, 1, 2]], "Cangrejo de roca"], [120, 75, 60, 0, "", [["oro", 0.9, 12, 34], ["hueso", 0.45, 1, 2], ["vida", 0.17, 1, 1], ["mana", 0.17, 1, 1], ["oxidada", 0.06, 1, 1], ["r_dardo", 0.06, 1, 3], ["casco", 0.02, 1, 1]], "Esqueleto"], [1042, 290, 75, 0, "", [["oro", 0.92, 27, 78], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["cuerno", 0.32, 1, 1]], "Minotauro"], [3695, 715, 75, 0, "", [["oro", 0.92, 57, 163], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 2]], "Guardián de arena"], [1604, 416, 75, 0, "", [["oro", 0.92, 38, 108], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["seda", 0.4, 1, 2], ["carne", 0.35, 1, 2]], "Escarabajo sagrado"], [2013, 473, 75, 0, "", [["oro", 0.92, 41, 118], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["venda", 0.32, 1, 1]], "Momia"], [948, 282, 75, 0, "", [["oro", 0.92, 27, 78], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["ron", 0.34, 1, 1]], "Pirata"], [469, 204, 75, 0, "", [["oro", 0.92, 21, 60], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 2]], "Pantera joven"], [277, 173, 75, 0, "", [["oro", 0.92, 16, 46], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["escamal", 0.32, 1, 1]], "Cría de lagarto"], [308, 179, 75, 0, "", [["oro", 0.92, 18, 51], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.45, 1, 2]], "Chacal"], [807, 250, 75, 0, "", [["oro", 0.92, 24, 70], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["colmilloo", 0.32, 1, 1]], "Orco explorador"], [602, 220, 75, 0, "", [["oro", 0.92, 22, 63], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["seda", 0.4, 1, 2], ["carne", 0.35, 1, 2]], "Escarabajo de cobre"], [246, 167, 75, 0, "", [["oro", 0.92, 14, 41], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["aguijon", 0.32, 1, 1]], "Escorpión joven"], [340, 184, 75, 0, "", [["oro", 0.92, 19, 55], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["colmilloo", 0.32, 1, 1]], "Orco recluta"], [535, 212, 75, 0, "", [["oro", 0.92, 21, 61], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["cuerno", 0.32, 1, 1]], "Minotauro joven"], [1162, 328, 75, 0, "", [["oro", 0.92, 31, 88], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Ladrón del desierto"], [308, 179, 75, 0, "", [["oro", 0.92, 18, 51], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4]], "Grumete"], [130, 92, 60, 0, "", [["piel", 0.42, 1, 1], ["colmillo", 0.4, 1, 2], ["oro", 0.35, 4, 16], ["vida", 0.05, 1, 1], ["carne", 0.45, 1, 2]], "Lobo de ceniza"], [215, 158, 80, 0, "", [["oro", 0.95, 24, 66], ["vida", 0.22, 1, 1], ["r_dardo", 0.08, 2, 4], ["larga", 0.015, 1, 1], ["cuero", 0.03, 1, 1]], "Bandido"], [803, 241, 75, 0, "", [["oro", 0.92, 23, 65], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["pelot", 0.32, 1, 1]], "Trol de monte"], [3126, 647, 75, 0, "", [["oro", 0.92, 53, 152], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Guardia del faraón"], [230, 165, 70, 0, "", [["oro", 0.9, 22, 58], ["hueso", 0.55, 1, 3], ["ascuaV", 0.22, 1, 1], ["vida", 0.12, 1, 1], ["manaG", 0.07, 1, 1], ["r_dardo", 0.07, 2, 4], ["r_campo", 0.05, 1, 2]], "Esqueleto de brasa"], [165, 150, 80, 0, "", [["oro", 0.95, 20, 58], ["flecha", 0.6, 4, 12], ["mana", 0.18, 1, 1], ["caza", 0.015, 1, 1]], "Bandido ballestero"], [1601, 399, 75, 0, "", [["oro", 0.92, 35, 102], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["colmilloo", 0.32, 1, 1]], "Orco guerrero"], [260, 280, 90, 0, "", [["oro", 0.9, 36, 90], ["perla", 0.2, 1, 1], ["manaG", 0.18, 1, 1], ["r_hielo", 0.12, 1, 2], ["runaB", 0.25, 1, 3], ["tunica", 0.02, 1, 1]], "Cantor de la marea"], [430, 370, 95, 0, "", [["oro", 1, 55, 130], ["placaN", 0.32, 1, 1], ["vidaG", 0.25, 1, 1], ["vida", 0.3, 1, 2], ["r_vida", 0.08, 1, 1], ["r_fin", 0.05, 1, 1], ["vigia", 0.012, 1, 1], ["placas", 0.012, 1, 1]], "Caballero caído"], [400, 310, 90, 0, "", [["oro", 0.9, 40, 105], ["perla", 0.24, 1, 1], ["ron", 0.12, 1, 1], ["vidaG", 0.1, 1, 1], ["manaG", 0.1, 1, 1], ["r_hielo", 0.06, 1, 2], ["estorre", 8e-3, 1, 1]], "Marinero ahogado"], [60, 28, 45, 0, "", [["oro", 0.85, 4, 14], ["cola", 0.35, 1, 1], ["vida", 0.06, 1, 1], ["mana", 0.08, 1, 1]], "Rata de cripta"], [428, 199, 75, 0, "", [["oro", 0.92, 21, 61], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["cuernod", 0.32, 1, 1]], "Chispa del horno"], [1579, 432, 75, 0, "", [["oro", 0.92, 40, 115], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 2]], "Cría de dragón"], [1019, 297, 75, 0, "", [["oro", 0.92, 28, 81], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Enano renegado"], [686, 239, 75, 0, "", [["oro", 0.92, 24, 70], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["flechae", 0.32, 1, 1]], "Elfo salvaje"], [340, 184, 75, 0, "", [["oro", 0.92, 19, 55], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4]], "Enano ratero"], [185, 195, 75, 0, "", [["oro", 0.9, 28, 70], ["ascuaV", 0.34, 1, 2], ["mana", 0.25, 1, 2], ["manaG", 0.14, 1, 1], ["r_fuego", 0.1, 1, 2], ["r_rayo", 0.07, 1, 3], ["runaB", 0.2, 1, 2], ["capucha", 0.025, 1, 1]], "Acólito de ceniza"], [5693, 890, 75, 0, "", [["oro", 0.92, 62, 177], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gólem de guerra"], [2684, 626, 75, 0, "", [["oro", 0.92, 54, 156], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gárgola"], [807, 250, 75, 0, "", [["oro", 0.92, 24, 70], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gárgola pequeña"], [363, 189, 75, 0, "", [["oro", 0.92, 20, 57], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4]], "Iniciado del vacío"], [289, 176, 75, 0, "", [["oro", 0.92, 19, 55], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["flechae", 0.32, 1, 1]], "Elfo aprendiz"], [1222, 315, 75, 0, "", [["oro", 0.92, 28, 81], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gólem averiado"], [3602, 728, 75, 0, "", [["oro", 0.92, 59, 170], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Mutante"], [3763, 645, 75, 0, "", [["oro", 0.92, 47, 134], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Cíclope"], [371, 190, 75, 0, "", [["oro", 0.92, 20, 56], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4]], "Vecino cambiado"], [1709, 486, 75, 0, "", [["oro", 0.92, 45, 131], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["colmilloo", 0.32, 1, 1]], "Chamán orco"], [2379, 517, 75, 0, "", [["oro", 0.92, 43, 124], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 2]], "Lobo de guerra"], [1455, 387, 75, 0, "", [["oro", 0.92, 35, 102], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 2]], "Lobo blanco"], [1679, 431, 75, 0, "", [["oro", 0.92, 39, 112], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Bárbaro del hielo"], [2883, 562, 75, 0, "", [["oro", 0.92, 44, 127], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Yeti"], [888, 258, 75, 0, "", [["oro", 0.92, 24, 70], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Yeti joven"], [246, 167, 75, 0, "", [["oro", 0.92, 14, 41], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.45, 1, 2]], "Lobezno blanco"], [4421, 756, 75, 0, "", [["oro", 0.92, 55, 159], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gólem de hielo"], [436, 199, 75, 0, "", [["oro", 0.92, 20, 59], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2]], "Bárbaro joven"], [4540, 821, 140, 0, "", [["oro", 0.92, 63, 181], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 3]], "Dragón de escarcha"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo"], [4772, 2217, 900, 1, "", [["oro", 1, 374, 816], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, el Viejo"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, el Terrible"], [6619, 2637, 900, 1, "", [["oro", 1, 440, 960], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, Dos Coronas"], [2183, 470, 75, 0, "", [["oro", 0.92, 39, 112], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["seda", 0.4, 1, 2]], "Araña gigante"], [36024, 8883, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1584, 3456], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Hambriento"], [4972, 953, 75, 0, "", [["oro", 0.92, 76, 218], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Trol ancestral"], [52651, 12204, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2156, 4704], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Mano Rota"], [23770, 6363, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1144, 2496], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Ferum, señor del túnel, el Ciego"], [6840, 1121, 75, 0, "", [["oro", 0.92, 82, 235], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Cíclope de hierro"], [12566, 1916, 75, 0, "", [["oro", 0.92, 120, 345], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Centinela de granito"], [8031, 1388, 75, 0, "", [["oro", 0.92, 99, 285], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuerno", 0.32, 1, 1]], "Minotauro coloso"], [135127, 27684, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4708, 10272], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Ferum, señor del túnel, Sangre Fría"], [877, 266, 75, 0, "", [["oro", 0.92, 26, 74], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["hueso", 0.4, 1, 2]], "Esqueleto antiguo"], [25172, 7413, 900, 1, "", [["oro", 1, 1462, 3096], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_gorrak", 0.012, 1, 1]], "Gorrak, señor del foso"], [469, 204, 75, 0, "", [["oro", 0.92, 21, 60], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2]], "Rata gigante"], [8967, 3036, 900, 1, "", [["oro", 1, 550, 1200], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Viejo"], [1455, 387, 75, 0, "", [["oro", 0.92, 35, 102], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Nigromante"], [22174, 6733, 900, 1, "", [["oro", 1, 1326, 2808], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_carcel", 0.012, 1, 1], ["u_cepo", 0.012, 1, 1]], "El Carcelero Ciego"], [5571, 1101, 75, 0, "", [["oro", 0.92, 87, 251], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Vampiro"], [9093, 1616, 75, 0, "", [["oro", 0.92, 113, 324], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Vampiro noble"], [3892, 777, 75, 0, "", [["oro", 0.92, 63, 181], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["hueso", 0.4, 1, 2]], "Esqueleto de guardia"], [15026, 2321, 75, 0, "", [["oro", 0.92, 141, 404], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Inquisidor caído"], [174096, 34605, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5808, 12672], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_conde", 0.012, 1, 1], ["u_zarpas", 0.012, 1, 1]], "Conde Malvar, Mano Rota"], [18499, 2611, 75, 0, "", [["oro", 0.92, 148, 424], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Gólem de adamanto"], [28007, 3564, 75, 0, "", [["oro", 0.92, 179, 513], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Titán de la cantera"], [254828, 48402, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7964, 17376], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1]], "Ferum, señor del túnel, el Ciego"], [7360, 1285, 75, 0, "", [["oro", 0.92, 94, 269], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["venda", 0.32, 1, 1]], "Momia real"], [10427, 1747, 75, 0, "", [["oro", 0.92, 117, 336], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["aguijon", 0.32, 1, 1]], "Escorpión emperador"], [115572, 24123, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4136, 9024], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Eterno"], [170918, 34047, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5720, 12480], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1]], "Ferum, señor del túnel, Sangre Fría"], [16940, 5485, 900, 1, "", [["oro", 1, 1088, 2304], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_arakna", 0.012, 1, 1]], "Arakna, reina de la cuna"], [6486, 1200, 75, 0, "", [["oro", 0.92, 91, 261], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["colmilloo", 0.32, 1, 1]], "Caudillo orco"], [10903, 1690, 75, 0, "", [["oro", 0.92, 110, 316], ["vidaU", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Coloso de raíces"], [10452, 1917, 75, 0, "", [["oro", 0.92, 130, 374], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["seda", 0.4, 1, 2]], "Tejedora del hondo"], [16542, 2624, 75, 0, "", [["oro", 0.92, 157, 451], ["vidaS", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Devorador de la tierra"], [188521, 37119, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6204, 13536], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Terrible"], [163804, 32796, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5522, 12048], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Dos Coronas"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Hambriento"], [5354, 2355, 900, 1, "", [["oro", 1, 396, 864], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, Mano Rota"], [13627, 4173, 900, 1, "", [["oro", 1, 748, 1632], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Ciego"], [10196, 1713, 75, 0, "", [["oro", 0.92, 115, 331], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["seda", 0.4, 1, 2]], "Matriarca de la seda"], [17614, 2500, 75, 0, "", [["oro", 0.92, 143, 411], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Ent oscuro"], [7471, 1303, 75, 0, "", [["oro", 0.92, 95, 272], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamal", 0.32, 1, 1]], "Lagarto alfa"], [16068, 2800, 75, 0, "", [["oro", 0.92, 171, 493], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["flechae", 0.32, 1, 1]], "Cazador espectral"], [33024, 4229, 75, 0, "", [["oro", 0.92, 206, 592], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamal", 0.32, 1, 1]], "Rey del fango"], [304884, 56688, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 9240, 20160], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Sangre Fría"], [207229, 40344, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6710, 14640], ["vidaS", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1]], "Ferum, señor del túnel"], [71306, 15771, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 2772, 6048], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1]], "Ferum, señor del túnel, el Viejo"], [82372, 17904, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3124, 6816], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1]], "Ferum, señor del túnel, Dos Coronas"], [54603, 12582, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2222, 4848], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1]], "Ferum, señor del túnel, Mano Rota"], [20890, 5772, 900, 1, "", [["oro", 1, 1034, 2256], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Ciego"], [1529, 402, 75, 0, "", [["oro", 0.92, 37, 105], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["hueso", 0.4, 1, 2]], "Esqueleto de brasa mayor"], [2777, 564, 75, 0, "", [["oro", 0.92, 45, 131], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Caballero de la muerte"], [36084, 9736, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1938, 4104], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_oswin", 0.012, 1, 1]], "Oswin, séptimo rey"], [5819, 1045, 75, 0, "", [["oro", 0.92, 81, 232], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Caballero maldito"], [13620, 2128, 75, 0, "", [["oro", 0.92, 132, 380], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuerno", 0.32, 1, 1]], "Verdugo sepulcral"], [6525, 1336, 75, 0, "", [["oro", 0.92, 102, 295], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Liche"], [140479, 28647, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4862, 10608], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Viejo"], [34474, 9404, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1870, 3960], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_durgan", 0.012, 1, 1]], "Durgan Barba de Hierro"], [5969, 2496, 900, 1, "", [["oro", 1, 418, 912], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Ciego"], [25536, 6717, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1210, 2640], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Eterno"], [17546, 5058, 900, 1, "", [["oro", 1, 902, 1968], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Traidor"], [17001, 4938, 900, 1, "", [["oro", 1, 880, 1920], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Viejo"], [4772, 2217, 900, 1, "", [["oro", 1, 374, 816], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Terrible"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, Dos Coronas"], [95133, 20325, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3520, 7680], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Mano Rota"], [65206, 14595, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 2574, 5616], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1]], "Ferum, señor del túnel, el Eterno"], [6619, 2637, 900, 1, "", [["oro", 1, 440, 960], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Sangre Fría"], [33856, 4323, 75, 0, "", [["oro", 0.92, 209, 602], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Guardián del pilar"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1]], "Ferum, señor del túnel, el Viejo"], [44973, 10695, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1892, 4128], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1]], "Ferum, señor del túnel, Dos Coronas"], [8967, 3036, 900, 1, "", [["oro", 1, 550, 1200], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Mano Rota"], [288318, 53964, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 8822, 19248], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1]], "Ferum, señor del túnel, el Eterno"], [22609, 6126, 900, 1, "", [["oro", 1, 1100, 2400], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Ferum, señor del túnel, Sangre Fría"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, el Traidor"], [48632, 12436, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2448, 5184], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["u_nerea", 0.012, 1, 1]], "Nerea, madre del lago"], [12548, 3918, 900, 1, "", [["oro", 1, 704, 1536], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Hambriento"], [3506, 828, 75, 0, "", [["oro", 0.92, 72, 208], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["flechae", 0.32, 1, 1]], "Hechicera de la maleza"], [108928, 22899, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3938, 8592], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Mano Rota"], [97185, 22264, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4318, 9144], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["u_vulkar", 0.012, 1, 1]], "Vulkar, maestro de la forja"], [17026, 2427, 140, 0, "", [["oro", 0.92, 140, 402], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 3]], "Dragón de magma"], [19788, 2958, 75, 0, "", [["oro", 0.92, 168, 483], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Infernal"], [30129, 3901, 75, 0, "", [["oro", 0.92, 194, 558], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Diablo mayor"], [38950, 4767, 160, 0, "", [["oro", 0.92, 221, 635], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 3]], "Heraldo de la ceniza"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_azkarath", 0.012, 1, 1]], "Azkarath"], [37708, 10067, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 2006, 4248], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_khepra", 0.012, 1, 1]], "Khepra, guardiana de la garganta"], [22609, 6126, 900, 1, "", [["oro", 1, 1100, 2400], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Mano Rota"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Ciego"], [36024, 8883, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1584, 3456], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Eterno"], [502, 208, 75, 0, "", [["oro", 0.92, 21, 60], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_bola", 0.03, 1, 2], ["r_rayo", 0.03, 1, 3], ["r_campov", 0.02, 1, 2], ["venda", 0.32, 1, 1]], "Momia sin nombre"], [24356, 6483, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1166, 2544], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Anubet, el Pesador"], [16789, 2473, 75, 0, "", [["oro", 0.92, 145, 415], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Avatar de arena"], [31316, 4152, 75, 0, "", [["oro", 0.92, 207, 595], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["carne", 0.35, 1, 3]], "Devorador de soles"], [22410, 3189, 75, 0, "", [["oro", 0.92, 174, 500], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["venda", 0.32, 1, 1]], "Faraón olvidado"], [336695, 61866, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10032, 21888], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Anubet, el Pesador, el Terrible"], [3779, 856, 75, 0, "", [["oro", 0.92, 74, 212], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3]], "Sacerdote de Anubet"], [64534, 14469, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 2552, 5568], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, Dos Coronas"], [366316, 66639, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10758, 23472], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Ferum, señor del túnel, Mano Rota"], [16238, 2582, 75, 0, "", [["oro", 0.92, 155, 446], ["vidaS", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["hueso", 0.4, 1, 2]], "Guardia de marfil"], [201503, 39360, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6556, 14304], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Eterno"], [50069, 11700, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2068, 4512], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1]], "Anubet, el Pesador"], [15289, 4554, 900, 1, "", [["oro", 1, 814, 1776], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1]], "Anubet, el Pesador, el Terrible"], [7073, 2706, 900, 1, "", [["oro", 1, 462, 1008], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, Dos Coronas"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Hambriento"], [138178, 30349, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 5780, 12240], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre"], [9459, 3162, 900, 1, "", [["oro", 1, 572, 1248], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Traidor"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1]], "Anubet, el Pesador, el Terrible"], [24356, 6483, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1166, 2544], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Anubet, el Pesador, el Hambriento"], [39350, 10412, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 2074, 4392], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_ixmal", 0.012, 1, 1]], "Ixmal, dios de la maleza"], [29148, 7437, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1342, 2928], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Traidor"], [5354, 2355, 900, 1, "", [["oro", 1, 396, 864], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel"], [104538, 22083, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3806, 8304], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Viejo"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Hambriento"], [349209, 63888, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10340, 22560], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Ferum, señor del túnel, el Ciego"], [141246, 28785, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4884, 10656], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Eterno"], [5969, 2496, 900, 1, "", [["oro", 1, 418, 912], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, el Traidor"], [14730, 4428, 900, 1, "", [["oro", 1, 792, 1728], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1]], "Anubet, el Pesador, el Viejo"], [55910, 12834, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2266, 4944], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Terrible"], [19761, 5532, 900, 1, "", [["oro", 1, 990, 2160], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1]], "Ferum, señor del túnel, el Hambriento"], [32090, 8908, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1768, 3744], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_coral", 0.012, 1, 1]], "Capitán Barbacoral"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1]], "Ferum, señor del túnel, el Eterno"], [423791, 77340, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12232, 26688], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora"], [164592, 32934, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5544, 12096], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Terrible"], [22609, 6126, 900, 1, "", [["oro", 1, 1100, 2400], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Ferum, señor del túnel, Mano Rota"], [18646, 5295, 900, 1, "", [["oro", 1, 946, 2064], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Eterno"], [11105, 1778, 75, 0, "", [["oro", 0.92, 116, 334], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Señor del averno"], [144323, 29337, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4972, 10848], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_azkarath", 0.012, 1, 1]], "Azkarath"], [8967, 3036, 900, 1, "", [["oro", 1, 550, 1200], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Terrible"], [38600, 9411, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1672, 3648], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, Mano Rota"], [9958, 3288, 900, 1, "", [["oro", 1, 594, 1296], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, el Eterno"], [4224, 2079, 900, 1, "", [["oro", 1, 352, 768], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Sangre Fría"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, el Traidor"], [7471, 1211, 75, 0, "", [["oro", 0.92, 86, 248], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1]], "Yeti patriarca"], [6029, 1327, 75, 0, "", [["oro", 0.92, 104, 300], ["vidaU", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Espectro de ventisca"], [148045, 32248, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 6120, 12960], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_ysolde", 0.012, 1, 1]], "Ysolde, reina helada"], [26729, 6954, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1254, 2736], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, el Hambriento"], [52651, 12204, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2156, 4704], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, Mano Rota"], [27932, 7191, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1298, 2832], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, Sangre Fría"], [12548, 3918, 900, 1, "", [["oro", 1, 704, 1536], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha"], [11493, 3666, 900, 1, "", [["oro", 1, 660, 1440], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, el Viejo"], [14841, 2150, 75, 0, "", [["oro", 0.92, 128, 368], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["nucleog", 0.32, 1, 1]], "Coloso glacial"], [162230, 32520, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5478, 11952], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_escarcha", 0.012, 1, 1]], "Corazón de Escarcha, el Hambriento"], [162230, 32520, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5478, 11952], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Ciego"], [248048, 47265, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7788, 16992], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Eterno"], [16425, 4809, 900, 1, "", [["oro", 1, 858, 1872], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Traidor"], [9958, 3288, 900, 1, "", [["oro", 1, 594, 1296], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Viejo"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Terrible"], [25536, 6717, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1210, 2640], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Dos Coronas"], [416116, 75864, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12034, 26256], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Ciego"], [26729, 6954, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1254, 2736], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Sangre Fría"], [36024, 8883, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1584, 3456], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Traidor"], [211336, 41046, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6820, 14880], ["vidaS", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1]], "Ferum, señor del túnel, el Terrible"], [86591, 18711, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3256, 7104], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1]], "Ferum, señor del túnel, el Hambriento"], [97290, 20730, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3586, 7824], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1]], "Ferum, señor del túnel, Mano Rota"], [71989, 15903, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 2794, 6096], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Sangre Fría"], [8483, 2910, 900, 1, "", [["oro", 1, 528, 1152], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos"], [6619, 2637, 900, 1, "", [["oro", 1, 440, 960], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Viejo"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Terrible"], [284193, 57267, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10506, 22248], ["vidaS", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["u_ascuaron", 0.012, 1, 1]], "Ascuarón"], [210513, 40905, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6798, 14832], ["vidaS", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["u_azkarath", 0.012, 1, 1]], "Azkarath, el Eterno"], [23770, 6363, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1144, 2496], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_azkarath", 0.012, 1, 1]], "Azkarath, Sangre Fría"], [27329, 7071, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1276, 2784], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Anubet, el Pesador, el Viejo"], [186103, 36699, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6138, 13392], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1]], "Anubet, el Pesador, Dos Coronas"], [12548, 3918, 900, 1, "", [["oro", 1, 704, 1536], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, el Hambriento"], [52004, 12078, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2134, 4656], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Eterno"], [57223, 13083, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2310, 5040], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Traidor"], [51357, 11952, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 2112, 4608], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["esp_o", 0.011, 1, 1], ["bal_o", 0.011, 1, 1], ["cet_o", 0.011, 1, 1], ["bac_o", 0.011, 1, 1], ["far_o", 0.011, 1, 1], ["pun_o", 0.011, 1, 1], ["esc_o", 0.011, 1, 1], ["yel_o", 0.011, 1, 1], ["cas_o", 0.011, 1, 1], ["cap_o", 0.011, 1, 1], ["dia_o", 0.011, 1, 1], ["cor_o", 0.011, 1, 1], ["bri_o", 0.011, 1, 1], ["tun_o", 0.011, 1, 1], ["pie_o", 0.011, 1, 1], ["bot_o", 0.011, 1, 1], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Terrible"], [102354, 21678, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3740, 8160], ["vidaU", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Hambriento"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Mano Rota"], [182086, 36e3, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6028, 13152], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Sangre Fría"], [182086, 36e3, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 6028, 13152], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1]], "Ferum, señor del túnel"], [14730, 4428, 900, 1, "", [["oro", 1, 792, 1728], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, Dos Coronas"], [83073, 18039, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["am_eclipse", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 3146, 6864], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.011, 1, 1], ["bal_c", 0.011, 1, 1], ["cet_c", 0.011, 1, 1], ["bac_c", 0.011, 1, 1], ["far_c", 0.011, 1, 1], ["pun_c", 0.011, 1, 1], ["esc_c", 0.011, 1, 1], ["yel_c", 0.011, 1, 1], ["cas_c", 0.011, 1, 1], ["cap_c", 0.011, 1, 1], ["dia_c", 0.011, 1, 1], ["cor_c", 0.011, 1, 1], ["bri_c", 0.011, 1, 1], ["tun_c", 0.011, 1, 1], ["pie_c", 0.011, 1, 1], ["bot_c", 0.011, 1, 1], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Mano Rota"], [31611, 7962, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1430, 3120], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Ciego"], [2860, 1713, 900, 1, "", [["oro", 1, 286, 624], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Eterno"], [152065, 30717, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 5192, 11328], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Anubet, el Pesador"], [26131, 6837, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1232, 2688], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Terrible"], [152065, 30717, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 5192, 11328], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_faraon", 0.012, 1, 1]], "Faraón Sin Nombre, Dos Coronas"], [138946, 28371, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4818, 10512], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Ciego"], [12548, 3918, 900, 1, "", [["oro", 1, 704, 1536], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Sangre Fría"], [179339, 38182, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 7174, 15192], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_archivo", 0.012, 1, 1]], "El Archivista Ahogado"], [5969, 2496, 900, 1, "", [["oro", 1, 418, 912], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, Dos Coronas"], [132844, 27273, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4642, 10128], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Ferum, señor del túnel, el Hambriento"], [172506, 34326, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["am_estrella", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 5764, 12576], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Eterno"], [30374, 7698, 900, 1, "", [["am_fuego", 0.035, 1, 1], ["an_brasa", 0.035, 1, 1], ["oro", 1, 1386, 3024], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Traidor"], [22188, 2979, 150, 0, "", [["oro", 0.92, 160, 459], ["vidaS", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["carne", 0.35, 1, 3]], "Dragón del vacío"], [24992, 3511, 75, 0, "", [["oro", 0.92, 187, 537], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Segador del abismo"], [12765, 2088, 75, 0, "", [["oro", 0.92, 133, 382], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1]], "Acechador abisal"], [38505, 4719, 75, 0, "", [["oro", 0.92, 219, 630], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Eco de la Nada"], [462972, 88028, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 15742, 33336], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["u_cristal", 0.012, 1, 1]], "Corazón de Cristal"], [342942, 62877, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10186, 22224], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Susurro del Vacío, el Hambriento"], [342942, 62877, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10186, 22224], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Susurro del Vacío, Mano Rota"], [363605, 66204, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 10692, 23328], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1]], "Susurro del Vacío, el Ciego"], [431482, 78819, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 12430, 27120], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_azkarath", 0.012, 1, 1]], "Azkarath, el Traidor"], [37617, 4623, 75, 0, "", [["oro", 0.92, 216, 621], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Rey sin sepulcro"], [19245, 3129, 75, 0, "", [["oro", 0.92, 182, 524], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Liche ancestral"], [17245, 2841, 75, 0, "", [["oro", 0.92, 170, 488], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Sombra del conde"], [30300, 4033, 75, 0, "", [["oro", 0.92, 203, 583], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3]], "Bestia de la cripta"], [582501, 110347, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 19210, 40680], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["esp_i", 8e-3, 1, 1], ["bal_i", 8e-3, 1, 1], ["cet_i", 8e-3, 1, 1], ["bac_i", 8e-3, 1, 1], ["far_i", 8e-3, 1, 1], ["pun_i", 8e-3, 1, 1], ["esc_i", 8e-3, 1, 1], ["yel_i", 8e-3, 1, 1], ["cas_i", 8e-3, 1, 1], ["cap_i", 8e-3, 1, 1], ["dia_i", 8e-3, 1, 1], ["cor_i", 8e-3, 1, 1], ["bri_i", 8e-3, 1, 1], ["tun_i", 8e-3, 1, 1], ["pie_i", 8e-3, 1, 1], ["bot_i", 8e-3, 1, 1], ["esp_z", 8e-3, 1, 1], ["bal_z", 8e-3, 1, 1], ["cet_z", 8e-3, 1, 1], ["bac_z", 8e-3, 1, 1], ["far_z", 8e-3, 1, 1], ["pun_z", 8e-3, 1, 1], ["esc_z", 8e-3, 1, 1], ["yel_z", 8e-3, 1, 1], ["cas_z", 8e-3, 1, 1], ["cap_z", 8e-3, 1, 1], ["dia_z", 8e-3, 1, 1], ["cor_z", 8e-3, 1, 1], ["bri_z", 8e-3, 1, 1], ["tun_z", 8e-3, 1, 1], ["pie_z", 8e-3, 1, 1], ["bot_z", 8e-3, 1, 1], ["u_malachar", 0.012, 1, 1], ["u_condena", 0.012, 1, 1], ["u_penitencia", 0.012, 1, 1]], "Arzobispo Malachar"], [16425, 4809, 900, 1, "", [["oro", 1, 858, 1872], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Dos Coronas"], [19761, 5532, 900, 1, "", [["oro", 1, 990, 2160], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, Mano Rota"], [19761, 5532, 900, 1, "", [["oro", 1, 990, 2160], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["filoS", 0.02, 1, 1], ["huesosB", 0.02, 1, 1], ["cetroS", 0.02, 1, 1], ["baculoS", 0.02, 1, 1], ["farolS", 0.02, 1, 1], ["punoS", 0.02, 1, 1], ["coronaC", 0.02, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["botasM", 0.02, 1, 1], ["corazaM", 0.02, 1, 1], ["tunicaM", 0.02, 1, 1], ["mantoB", 0.02, 1, 1], ["eszarza", 0.02, 1, 1], ["cornam", 0.02, 1, 1], ["esp_r", 0.011, 1, 1], ["bal_r", 0.011, 1, 1], ["cet_r", 0.011, 1, 1], ["bac_r", 0.011, 1, 1], ["far_r", 0.011, 1, 1], ["pun_r", 0.011, 1, 1], ["esc_r", 0.011, 1, 1], ["yel_r", 0.011, 1, 1], ["cas_r", 0.011, 1, 1], ["cap_r", 0.011, 1, 1], ["dia_r", 0.011, 1, 1], ["cor_r", 0.011, 1, 1], ["bri_r", 0.011, 1, 1], ["tun_r", 0.011, 1, 1], ["pie_r", 0.011, 1, 1], ["bot_r", 0.011, 1, 1], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1]], "Ferum, señor del túnel, el Ciego"], [23770, 6363, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1144, 2496], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1]], "Ferum, señor del túnel, el Eterno"], [125284, 25899, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4422, 9648], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Ferum, señor del túnel"], [125284, 25899, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4422, 9648], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Terrible"], [125284, 25899, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 4422, 9648], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1]], "Ferum, señor del túnel, Dos Coronas"], [152065, 30717, 900, 1, "", [["am_eclipse", 0.035, 1, 1], ["an_luna", 0.035, 1, 1], ["oro", 1, 5192, 11328], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_v", 0.011, 1, 1], ["bal_v", 0.011, 1, 1], ["cet_v", 0.011, 1, 1], ["bac_v", 0.011, 1, 1], ["far_v", 0.011, 1, 1], ["pun_v", 0.011, 1, 1], ["esc_v", 0.011, 1, 1], ["yel_v", 0.011, 1, 1], ["cas_v", 0.011, 1, 1], ["cap_v", 0.011, 1, 1], ["dia_v", 0.011, 1, 1], ["cor_v", 0.011, 1, 1], ["bri_v", 0.011, 1, 1], ["tun_v", 0.011, 1, 1], ["pie_v", 0.011, 1, 1], ["bot_v", 0.011, 1, 1], ["esp_a", 8e-3, 1, 1], ["bal_a", 8e-3, 1, 1], ["cet_a", 8e-3, 1, 1], ["bac_a", 8e-3, 1, 1], ["far_a", 8e-3, 1, 1], ["pun_a", 8e-3, 1, 1], ["esc_a", 8e-3, 1, 1], ["yel_a", 8e-3, 1, 1], ["cas_a", 8e-3, 1, 1], ["cap_a", 8e-3, 1, 1], ["dia_a", 8e-3, 1, 1], ["cor_a", 8e-3, 1, 1], ["bri_a", 8e-3, 1, 1], ["tun_a", 8e-3, 1, 1], ["pie_a", 8e-3, 1, 1], ["bot_a", 8e-3, 1, 1], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Hambriento"], [230401, 44292, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7326, 15984], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Eterno"], [230401, 44292, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7326, 15984], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Traidor"], [230401, 44292, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7326, 15984], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1]], "Ferum, señor del túnel"], [255678, 48546, 900, 1, "", [["am_estrella", 0.035, 1, 1], ["an_titan", 0.035, 1, 1], ["oro", 1, 7986, 17424], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 8e-3, 1, 1], ["bal_m", 8e-3, 1, 1], ["cet_m", 8e-3, 1, 1], ["bac_m", 8e-3, 1, 1], ["far_m", 8e-3, 1, 1], ["pun_m", 8e-3, 1, 1], ["esc_m", 8e-3, 1, 1], ["yel_m", 8e-3, 1, 1], ["cas_m", 8e-3, 1, 1], ["cap_m", 8e-3, 1, 1], ["dia_m", 8e-3, 1, 1], ["cor_m", 8e-3, 1, 1], ["bri_m", 8e-3, 1, 1], ["tun_m", 8e-3, 1, 1], ["pie_m", 8e-3, 1, 1], ["bot_m", 8e-3, 1, 1], ["esp_t", 8e-3, 1, 1], ["bal_t", 8e-3, 1, 1], ["cet_t", 8e-3, 1, 1], ["bac_t", 8e-3, 1, 1], ["far_t", 8e-3, 1, 1], ["pun_t", 8e-3, 1, 1], ["esc_t", 8e-3, 1, 1], ["yel_t", 8e-3, 1, 1], ["cas_t", 8e-3, 1, 1], ["cap_t", 8e-3, 1, 1], ["dia_t", 8e-3, 1, 1], ["cor_t", 8e-3, 1, 1], ["bri_t", 8e-3, 1, 1], ["tun_t", 8e-3, 1, 1], ["pie_t", 8e-3, 1, 1], ["bot_t", 8e-3, 1, 1], ["esp_g", 8e-3, 1, 1], ["bal_g", 8e-3, 1, 1], ["cet_g", 8e-3, 1, 1], ["bac_g", 8e-3, 1, 1], ["far_g", 8e-3, 1, 1], ["pun_g", 8e-3, 1, 1], ["esc_g", 8e-3, 1, 1], ["yel_g", 8e-3, 1, 1], ["cas_g", 8e-3, 1, 1], ["cap_g", 8e-3, 1, 1], ["dia_g", 8e-3, 1, 1], ["cor_g", 8e-3, 1, 1], ["bri_g", 8e-3, 1, 1], ["tun_g", 8e-3, 1, 1], ["pie_g", 8e-3, 1, 1], ["bot_g", 8e-3, 1, 1], ["esp_s", 8e-3, 1, 1], ["bal_s", 8e-3, 1, 1], ["cet_s", 8e-3, 1, 1], ["bac_s", 8e-3, 1, 1], ["far_s", 8e-3, 1, 1], ["pun_s", 8e-3, 1, 1], ["esc_s", 8e-3, 1, 1], ["yel_s", 8e-3, 1, 1], ["cas_s", 8e-3, 1, 1], ["cap_s", 8e-3, 1, 1], ["dia_s", 8e-3, 1, 1], ["cor_s", 8e-3, 1, 1], ["bri_s", 8e-3, 1, 1], ["tun_s", 8e-3, 1, 1], ["pie_s", 8e-3, 1, 1], ["bot_s", 8e-3, 1, 1], ["u_tejedora", 0.012, 1, 1]], "Reina Tejedora, el Viejo"], [26729, 6954, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1254, 2736], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_garrok", 0.012, 1, 1], ["u_candil", 0.012, 1, 1], ["u_nudillo", 0.012, 1, 1]], "Garrok el Hediondo, el Hambriento"], [26729, 6954, 900, 1, "", [["an_brasa", 0.035, 1, 1], ["oro", 1, 1254, 2736], ["vidaG", 1, 2, 4], ["manaG", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_e", 0.011, 1, 1], ["bal_e", 0.011, 1, 1], ["cet_e", 0.011, 1, 1], ["bac_e", 0.011, 1, 1], ["far_e", 0.011, 1, 1], ["pun_e", 0.011, 1, 1], ["esc_e", 0.011, 1, 1], ["yel_e", 0.011, 1, 1], ["cas_e", 0.011, 1, 1], ["cap_e", 0.011, 1, 1], ["dia_e", 0.011, 1, 1], ["cor_e", 0.011, 1, 1], ["bri_e", 0.011, 1, 1], ["tun_e", 0.011, 1, 1], ["pie_e", 0.011, 1, 1], ["bot_e", 0.011, 1, 1], ["esp_d", 0.011, 1, 1], ["bal_d", 0.011, 1, 1], ["cet_d", 0.011, 1, 1], ["bac_d", 0.011, 1, 1], ["far_d", 0.011, 1, 1], ["pun_d", 0.011, 1, 1], ["esc_d", 0.011, 1, 1], ["yel_d", 0.011, 1, 1], ["cas_d", 0.011, 1, 1], ["cap_d", 0.011, 1, 1], ["dia_d", 0.011, 1, 1], ["cor_d", 0.011, 1, 1], ["bri_d", 0.011, 1, 1], ["tun_d", 0.011, 1, 1], ["pie_d", 0.011, 1, 1], ["bot_d", 0.011, 1, 1], ["u_huesos", 0.012, 1, 1]], "Capitán de los Huesos, el Ciego"], [70, 24, 14, 0, "", [], "Espantajo"], [1700, 900, 240, 1, "piso2", [["oro", 1, 180, 320], ["vida", 1, 2, 3], ["mana", 1, 1, 2], ["sello", 0.6, 1, 1], ["yelmoG", 0.08, 1, 1], ["filoS", 0.025, 1, 1], ["huesosB", 0.025, 1, 1], ["cetroS", 0.025, 1, 1], ["baculoS", 0.025, 1, 1], ["farolS", 0.025, 1, 1], ["punoS", 0.025, 1, 1], ["u_ojo", 0.02, 1, 1]], "Guardián de la cripta"], [6500, 4300, 300, 1, "", [["oro", 1, 700, 1300], ["vidaG", 1, 2, 3], ["manaG", 1, 2, 3], ["corona", 0.7, 1, 1], ["sello", 0.5, 1, 1], ["r_fin", 1, 2, 5], ["r_muro", 0.6, 1, 3], ["coronaC", 0.08, 1, 1], ["filoC", 0.02, 1, 1], ["infiernoB", 0.02, 1, 1], ["cetroC", 0.02, 1, 1], ["baculoC", 0.02, 1, 1], ["farolC", 0.02, 1, 1], ["punoC", 0.02, 1, 1], ["u_brasa", 0.02, 1, 1]], "Señor de las Cenizas"], [3700, 2500, 280, 1, "bosque", [["oro", 1, 420, 780], ["vidaG", 1, 1, 3], ["manaG", 1, 1, 2], ["corazonB", 0.7, 1, 1], ["r_vida", 0.8, 1, 2], ["mantoB", 0.09, 1, 1], ["eszarza", 0.03, 1, 1], ["cornam", 0.04, 1, 1], ["u_corteza", 0.02, 1, 1]], "Guardián Maldito"], [200, 150, 65, 0, "", [["cola", 0.6, 1, 2], ["oro", 0.6, 10, 30], ["perla", 0.05, 1, 1], ["mana", 0.08, 1, 1]], "Rata de alcantarilla"], [300, 225, 85, 0, "", [["oro", 0.95, 36, 92], ["ron", 0.42, 1, 2], ["vida", 0.2, 1, 1], ["vidaG", 0.08, 1, 1], ["r_rayo", 0.06, 1, 2], ["malla", 0.015, 1, 1]], "Contrabandista"], [235, 215, 85, 0, "", [["oro", 0.95, 32, 84], ["ron", 0.35, 1, 1], ["flecha", 0.6, 6, 16], ["mana", 0.2, 1, 1], ["asedio", 0.01, 1, 1]], "Contrabandista arponero"], [5200, 3500, 300, 1, "", [["oro", 1, 560, 1e3], ["vidaG", 1, 2, 3], ["manaG", 1, 1, 3], ["escama", 0.75, 1, 1], ["perla", 1, 1, 3], ["r_hielo", 0.8, 2, 4], ["botasM", 0.09, 1, 1], ["corazaM", 0.03, 1, 1], ["tunicaM", 0.03, 1, 1], ["u_marea", 0.02, 1, 1]], "Madre de la Marea"], [45e3, 112800, 86400, 1, "", [["oro", 0.92, 27, 78], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 7500, 15600], ["esp_r", 0.04, 1, 1], ["bal_r", 0.04, 1, 1], ["cet_r", 0.04, 1, 1], ["bac_r", 0.04, 1, 1], ["far_r", 0.04, 1, 1], ["pun_r", 0.04, 1, 1], ["esc_r", 0.04, 1, 1], ["yel_r", 0.04, 1, 1], ["cas_r", 0.04, 1, 1], ["cap_r", 0.04, 1, 1], ["dia_r", 0.04, 1, 1], ["cor_r", 0.04, 1, 1], ["bri_r", 0.04, 1, 1], ["tun_r", 0.04, 1, 1], ["pie_r", 0.04, 1, 1], ["bot_r", 0.04, 1, 1], ["esp_e", 0.04, 1, 1], ["bal_e", 0.04, 1, 1], ["cet_e", 0.04, 1, 1], ["bac_e", 0.04, 1, 1], ["far_e", 0.04, 1, 1], ["pun_e", 0.04, 1, 1], ["esc_e", 0.04, 1, 1], ["yel_e", 0.04, 1, 1], ["cas_e", 0.04, 1, 1], ["cap_e", 0.04, 1, 1], ["dia_e", 0.04, 1, 1], ["cor_e", 0.04, 1, 1], ["bri_e", 0.04, 1, 1], ["tun_e", 0.04, 1, 1], ["pie_e", 0.04, 1, 1], ["bot_e", 0.04, 1, 1]], "Mordak, el Sin Tumba"], [26e4, 262400, 86400, 1, "", [["oro", 0.92, 57, 163], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1], ["oro", 1, 2e4, 41600], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["u_gorvash", 0.15, 1, 1]], "Gorvash, el Rompemontes"], [11e4, 172400, 86400, 1, "", [["oro", 0.92, 39, 112], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 12500, 26e3], ["esp_r", 0.04, 1, 1], ["bal_r", 0.04, 1, 1], ["cet_r", 0.04, 1, 1], ["bac_r", 0.04, 1, 1], ["far_r", 0.04, 1, 1], ["pun_r", 0.04, 1, 1], ["esc_r", 0.04, 1, 1], ["yel_r", 0.04, 1, 1], ["cas_r", 0.04, 1, 1], ["cap_r", 0.04, 1, 1], ["dia_r", 0.04, 1, 1], ["cor_r", 0.04, 1, 1], ["bri_r", 0.04, 1, 1], ["tun_r", 0.04, 1, 1], ["pie_r", 0.04, 1, 1], ["bot_r", 0.04, 1, 1], ["esp_e", 0.04, 1, 1], ["bal_e", 0.04, 1, 1], ["cet_e", 0.04, 1, 1], ["bac_e", 0.04, 1, 1], ["far_e", 0.04, 1, 1], ["pun_e", 0.04, 1, 1], ["esc_e", 0.04, 1, 1], ["yel_e", 0.04, 1, 1], ["cas_e", 0.04, 1, 1], ["cap_e", 0.04, 1, 1], ["dia_e", 0.04, 1, 1], ["cor_e", 0.04, 1, 1], ["bri_e", 0.04, 1, 1], ["tun_e", 0.04, 1, 1], ["pie_e", 0.04, 1, 1], ["bot_e", 0.04, 1, 1], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["u_zarza", 0.15, 1, 1]], "La Zarza Madre"], [52e4, 383600, 86400, 1, "", [["oro", 0.92, 81, 232], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 3e4, 62400], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_vesna", 0.15, 1, 1], ["u_fanal", 0.15, 1, 1]], "Vesna, la Dama del Pantano"], [11e5, 572400, 86400, 1, "", [["oro", 0.92, 108, 309], ["vidaU", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["venda", 0.32, 1, 1], ["oro", 1, 45e3, 93600], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["esp_a", 0.04, 1, 1], ["bal_a", 0.04, 1, 1], ["cet_a", 0.04, 1, 1], ["bac_a", 0.04, 1, 1], ["far_a", 0.04, 1, 1], ["pun_a", 0.04, 1, 1], ["esc_a", 0.04, 1, 1], ["yel_a", 0.04, 1, 1], ["cas_a", 0.04, 1, 1], ["cap_a", 0.04, 1, 1], ["dia_a", 0.04, 1, 1], ["cor_a", 0.04, 1, 1], ["bri_a", 0.04, 1, 1], ["tun_a", 0.04, 1, 1], ["pie_a", 0.04, 1, 1], ["bot_a", 0.04, 1, 1], ["am_eclipse", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_azhar", 0.15, 1, 1], ["u_ocaso", 0.15, 1, 1]], "Azhar, el Sol Negro"], [24e5, 822800, 86400, 1, "", [["oro", 0.92, 140, 402], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["oro", 1, 65e3, 135200], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["esp_a", 0.04, 1, 1], ["bal_a", 0.04, 1, 1], ["cet_a", 0.04, 1, 1], ["bac_a", 0.04, 1, 1], ["far_a", 0.04, 1, 1], ["pun_a", 0.04, 1, 1], ["esc_a", 0.04, 1, 1], ["yel_a", 0.04, 1, 1], ["cas_a", 0.04, 1, 1], ["cap_a", 0.04, 1, 1], ["dia_a", 0.04, 1, 1], ["cor_a", 0.04, 1, 1], ["bri_a", 0.04, 1, 1], ["tun_a", 0.04, 1, 1], ["pie_a", 0.04, 1, 1], ["bot_a", 0.04, 1, 1], ["esp_m", 0.04, 1, 1], ["bal_m", 0.04, 1, 1], ["cet_m", 0.04, 1, 1], ["bac_m", 0.04, 1, 1], ["far_m", 0.04, 1, 1], ["pun_m", 0.04, 1, 1], ["esc_m", 0.04, 1, 1], ["yel_m", 0.04, 1, 1], ["cas_m", 0.04, 1, 1], ["cap_m", 0.04, 1, 1], ["dia_m", 0.04, 1, 1], ["cor_m", 0.04, 1, 1], ["bri_m", 0.04, 1, 1], ["tun_m", 0.04, 1, 1], ["pie_m", 0.04, 1, 1], ["bot_m", 0.04, 1, 1], ["esp_t", 0.04, 1, 1], ["bal_t", 0.04, 1, 1], ["cet_t", 0.04, 1, 1], ["bac_t", 0.04, 1, 1], ["far_t", 0.04, 1, 1], ["pun_t", 0.04, 1, 1], ["esc_t", 0.04, 1, 1], ["yel_t", 0.04, 1, 1], ["cas_t", 0.04, 1, 1], ["cap_t", 0.04, 1, 1], ["dia_t", 0.04, 1, 1], ["cor_t", 0.04, 1, 1], ["bri_t", 0.04, 1, 1], ["tun_t", 0.04, 1, 1], ["pie_t", 0.04, 1, 1], ["bot_t", 0.04, 1, 1], ["am_eclipse", 0.15, 1, 1], ["am_estrella", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["an_titan", 0.15, 1, 1], ["u_kaelthor", 0.15, 1, 1]], "Kaelthor, el Ala Rota"], [8e5, 478e3, 86400, 1, "", [["oro", 0.92, 95, 272], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 37500, 78e3], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["am_eclipse", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_drevan", 0.15, 1, 1]], "Capitán Ahogado Drevan"], [42e5, 1103200, 86400, 1, "", [["oro", 0.92, 173, 498], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1], ["oro", 1, 87500, 182e3], ["esp_m", 0.04, 1, 1], ["bal_m", 0.04, 1, 1], ["cet_m", 0.04, 1, 1], ["bac_m", 0.04, 1, 1], ["far_m", 0.04, 1, 1], ["pun_m", 0.04, 1, 1], ["esc_m", 0.04, 1, 1], ["yel_m", 0.04, 1, 1], ["cas_m", 0.04, 1, 1], ["cap_m", 0.04, 1, 1], ["dia_m", 0.04, 1, 1], ["cor_m", 0.04, 1, 1], ["bri_m", 0.04, 1, 1], ["tun_m", 0.04, 1, 1], ["pie_m", 0.04, 1, 1], ["bot_m", 0.04, 1, 1], ["esp_t", 0.04, 1, 1], ["bal_t", 0.04, 1, 1], ["cet_t", 0.04, 1, 1], ["bac_t", 0.04, 1, 1], ["far_t", 0.04, 1, 1], ["pun_t", 0.04, 1, 1], ["esc_t", 0.04, 1, 1], ["yel_t", 0.04, 1, 1], ["cas_t", 0.04, 1, 1], ["cap_t", 0.04, 1, 1], ["dia_t", 0.04, 1, 1], ["cor_t", 0.04, 1, 1], ["bri_t", 0.04, 1, 1], ["tun_t", 0.04, 1, 1], ["pie_t", 0.04, 1, 1], ["bot_t", 0.04, 1, 1], ["esp_g", 0.04, 1, 1], ["bal_g", 0.04, 1, 1], ["cet_g", 0.04, 1, 1], ["bac_g", 0.04, 1, 1], ["far_g", 0.04, 1, 1], ["pun_g", 0.04, 1, 1], ["esc_g", 0.04, 1, 1], ["yel_g", 0.04, 1, 1], ["cas_g", 0.04, 1, 1], ["cap_g", 0.04, 1, 1], ["dia_g", 0.04, 1, 1], ["cor_g", 0.04, 1, 1], ["bri_g", 0.04, 1, 1], ["tun_g", 0.04, 1, 1], ["pie_g", 0.04, 1, 1], ["bot_g", 0.04, 1, 1], ["esp_s", 0.04, 1, 1], ["bal_s", 0.04, 1, 1], ["cet_s", 0.04, 1, 1], ["bac_s", 0.04, 1, 1], ["far_s", 0.04, 1, 1], ["pun_s", 0.04, 1, 1], ["esc_s", 0.04, 1, 1], ["yel_s", 0.04, 1, 1], ["cas_s", 0.04, 1, 1], ["cap_s", 0.04, 1, 1], ["dia_s", 0.04, 1, 1], ["cor_s", 0.04, 1, 1], ["bri_s", 0.04, 1, 1], ["tun_s", 0.04, 1, 1], ["pie_s", 0.04, 1, 1], ["bot_s", 0.04, 1, 1], ["am_estrella", 0.15, 1, 1], ["an_titan", 0.15, 1, 1], ["u_hrimgar", 0.15, 1, 1]], "Hrimgar, el Invierno"], [7100, 38800, 86400, 1, "", [["oro", 0.92, 20, 57], ["vida", 0.14, 1, 1], ["mana", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["r_dardo", 0.05, 1, 4], ["piel", 0.4, 1, 1], ["colmillo", 0.3, 1, 2], ["oro", 1, 2100, 4480], ["u_ariete", 0.15, 1, 1], ["u_clavo", 0.15, 1, 1]], "Rasgo, el Primer Aullido"], [23900, 53200, 86400, 1, "", [["oro", 0.92, 26, 74], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["larga", 35e-4, 1, 1], ["caza", 35e-4, 1, 1], ["ascua", 35e-4, 1, 1], ["escarcha", 35e-4, 1, 1], ["farolh", 35e-4, 1, 1], ["nudosh", 35e-4, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_r", 5e-4, 1, 1], ["bal_r", 5e-4, 1, 1], ["cet_r", 5e-4, 1, 1], ["bac_r", 5e-4, 1, 1], ["far_r", 5e-4, 1, 1], ["pun_r", 5e-4, 1, 1], ["esc_r", 5e-4, 1, 1], ["yel_r", 5e-4, 1, 1], ["cas_r", 5e-4, 1, 1], ["cap_r", 5e-4, 1, 1], ["dia_r", 5e-4, 1, 1], ["cor_r", 5e-4, 1, 1], ["bri_r", 5e-4, 1, 1], ["tun_r", 5e-4, 1, 1], ["pie_r", 5e-4, 1, 1], ["bot_r", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 4200, 8960], ["esp_r", 0.04, 1, 1], ["bal_r", 0.04, 1, 1], ["cet_r", 0.04, 1, 1], ["bac_r", 0.04, 1, 1], ["far_r", 0.04, 1, 1], ["pun_r", 0.04, 1, 1], ["esc_r", 0.04, 1, 1], ["yel_r", 0.04, 1, 1], ["cas_r", 0.04, 1, 1], ["cap_r", 0.04, 1, 1], ["dia_r", 0.04, 1, 1], ["cor_r", 0.04, 1, 1], ["bri_r", 0.04, 1, 1], ["tun_r", 0.04, 1, 1], ["pie_r", 0.04, 1, 1], ["bot_r", 0.04, 1, 1], ["u_ariete", 0.15, 1, 1], ["u_clavo", 0.15, 1, 1]], "Osric, el Abanderado Muerto"], [55100, 79e3, 86400, 1, "", [["oro", 0.92, 36, 104], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["casco", 35e-4, 1, 1], ["capucha", 35e-4, 1, 1], ["malla", 35e-4, 1, 1], ["tunica", 35e-4, 1, 1], ["grebas", 35e-4, 1, 1], ["eshierro", 35e-4, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_e", 36e-5, 1, 1], ["bal_e", 36e-5, 1, 1], ["cet_e", 36e-5, 1, 1], ["bac_e", 36e-5, 1, 1], ["far_e", 36e-5, 1, 1], ["pun_e", 36e-5, 1, 1], ["esc_e", 36e-5, 1, 1], ["yel_e", 36e-5, 1, 1], ["cas_e", 36e-5, 1, 1], ["cap_e", 36e-5, 1, 1], ["dia_e", 36e-5, 1, 1], ["cor_e", 36e-5, 1, 1], ["bri_e", 36e-5, 1, 1], ["tun_e", 36e-5, 1, 1], ["pie_e", 36e-5, 1, 1], ["bot_e", 36e-5, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["cuerno", 0.32, 1, 1], ["oro", 1, 6750, 14400], ["esp_r", 0.04, 1, 1], ["bal_r", 0.04, 1, 1], ["cet_r", 0.04, 1, 1], ["bac_r", 0.04, 1, 1], ["far_r", 0.04, 1, 1], ["pun_r", 0.04, 1, 1], ["esc_r", 0.04, 1, 1], ["yel_r", 0.04, 1, 1], ["cas_r", 0.04, 1, 1], ["cap_r", 0.04, 1, 1], ["dia_r", 0.04, 1, 1], ["cor_r", 0.04, 1, 1], ["bri_r", 0.04, 1, 1], ["tun_r", 0.04, 1, 1], ["pie_r", 0.04, 1, 1], ["bot_r", 0.04, 1, 1], ["esp_e", 0.04, 1, 1], ["bal_e", 0.04, 1, 1], ["cet_e", 0.04, 1, 1], ["bac_e", 0.04, 1, 1], ["far_e", 0.04, 1, 1], ["pun_e", 0.04, 1, 1], ["esc_e", 0.04, 1, 1], ["yel_e", 0.04, 1, 1], ["cas_e", 0.04, 1, 1], ["cap_e", 0.04, 1, 1], ["dia_e", 0.04, 1, 1], ["cor_e", 0.04, 1, 1], ["bri_e", 0.04, 1, 1], ["tun_e", 0.04, 1, 1], ["pie_e", 0.04, 1, 1], ["bot_e", 0.04, 1, 1], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["u_ariete", 0.15, 1, 1], ["u_clavo", 0.15, 1, 1]], "Brumgar, el Ariete"], [88800, 99e3, 86400, 1, "", [["oro", 0.92, 44, 125], ["vidaG", 0.14, 1, 1], ["manaG", 0.12, 1, 1], ["vigia", 35e-4, 1, 1], ["asedio", 35e-4, 1, 1], ["igneo", 35e-4, 1, 1], ["glaciar", 35e-4, 1, 1], ["farolt", 35e-4, 1, 1], ["garras", 35e-4, 1, 1], ["yelmo", 35e-4, 1, 1], ["placas", 35e-4, 1, 1], ["manto", 35e-4, 1, 1], ["estorre", 35e-4, 1, 1], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_fuego", 0.03, 1, 2], ["r_hielo", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_muro", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["colmilloo", 0.32, 1, 1], ["oro", 1, 8850, 18880], ["esp_e", 0.04, 1, 1], ["bal_e", 0.04, 1, 1], ["cet_e", 0.04, 1, 1], ["bac_e", 0.04, 1, 1], ["far_e", 0.04, 1, 1], ["pun_e", 0.04, 1, 1], ["esc_e", 0.04, 1, 1], ["yel_e", 0.04, 1, 1], ["cas_e", 0.04, 1, 1], ["cap_e", 0.04, 1, 1], ["dia_e", 0.04, 1, 1], ["cor_e", 0.04, 1, 1], ["bri_e", 0.04, 1, 1], ["tun_e", 0.04, 1, 1], ["pie_e", 0.04, 1, 1], ["bot_e", 0.04, 1, 1], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["an_brasa", 0.15, 1, 1], ["u_ariete", 0.15, 1, 1], ["u_clavo", 0.15, 1, 1]], "Dorgrim, el Destronado"], [123e3, 117400, 86400, 1, "", [["oro", 0.92, 51, 147], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_d", 3e-4, 1, 1], ["bal_d", 3e-4, 1, 1], ["cet_d", 3e-4, 1, 1], ["bac_d", 3e-4, 1, 1], ["far_d", 3e-4, 1, 1], ["pun_d", 3e-4, 1, 1], ["esc_d", 3e-4, 1, 1], ["yel_d", 3e-4, 1, 1], ["cas_d", 3e-4, 1, 1], ["cap_d", 3e-4, 1, 1], ["dia_d", 3e-4, 1, 1], ["cor_d", 3e-4, 1, 1], ["bri_d", 3e-4, 1, 1], ["tun_d", 3e-4, 1, 1], ["pie_d", 3e-4, 1, 1], ["bot_d", 3e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["escamal", 0.32, 1, 1], ["oro", 1, 10650, 22720], ["esp_e", 0.04, 1, 1], ["bal_e", 0.04, 1, 1], ["cet_e", 0.04, 1, 1], ["bac_e", 0.04, 1, 1], ["far_e", 0.04, 1, 1], ["pun_e", 0.04, 1, 1], ["esc_e", 0.04, 1, 1], ["yel_e", 0.04, 1, 1], ["cas_e", 0.04, 1, 1], ["cap_e", 0.04, 1, 1], ["dia_e", 0.04, 1, 1], ["cor_e", 0.04, 1, 1], ["bri_e", 0.04, 1, 1], ["tun_e", 0.04, 1, 1], ["pie_e", 0.04, 1, 1], ["bot_e", 0.04, 1, 1], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["u_catapulta", 0.15, 1, 1], ["u_puertas", 0.15, 1, 1]], "Sszarak, Lengua de Fango"], [172300, 140400, 86400, 1, "", [["oro", 0.92, 60, 174], ["vidaG", 0.14, 1, 2], ["manaG", 0.12, 1, 2], ["negra", 35e-4, 1, 1], ["real", 35e-4, 1, 1], ["volcan", 35e-4, 1, 1], ["invernal", 35e-4, 1, 1], ["farola", 35e-4, 1, 1], ["garrasn", 35e-4, 1, 1], ["yelmoG", 35e-4, 1, 1], ["viento", 35e-4, 1, 1], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["venda", 0.32, 1, 1], ["oro", 1, 12900, 27520], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["u_catapulta", 0.15, 1, 1], ["u_puertas", 0.15, 1, 1]], "Nebkar, el Que Vino Andando"], [232700, 164800, 86400, 1, "", [["oro", 0.92, 70, 201], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_o", 48e-5, 1, 1], ["bal_o", 48e-5, 1, 1], ["cet_o", 48e-5, 1, 1], ["bac_o", 48e-5, 1, 1], ["far_o", 48e-5, 1, 1], ["pun_o", 48e-5, 1, 1], ["esc_o", 48e-5, 1, 1], ["yel_o", 48e-5, 1, 1], ["cas_o", 48e-5, 1, 1], ["cap_o", 48e-5, 1, 1], ["dia_o", 48e-5, 1, 1], ["cor_o", 48e-5, 1, 1], ["bri_o", 48e-5, 1, 1], ["tun_o", 48e-5, 1, 1], ["pie_o", 48e-5, 1, 1], ["bot_o", 48e-5, 1, 1], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["an_brasa", 5e-4, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 15300, 32640], ["esp_d", 0.04, 1, 1], ["bal_d", 0.04, 1, 1], ["cet_d", 0.04, 1, 1], ["bac_d", 0.04, 1, 1], ["far_d", 0.04, 1, 1], ["pun_d", 0.04, 1, 1], ["esc_d", 0.04, 1, 1], ["yel_d", 0.04, 1, 1], ["cas_d", 0.04, 1, 1], ["cap_d", 0.04, 1, 1], ["dia_d", 0.04, 1, 1], ["cor_d", 0.04, 1, 1], ["bri_d", 0.04, 1, 1], ["tun_d", 0.04, 1, 1], ["pie_d", 0.04, 1, 1], ["bot_d", 0.04, 1, 1], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["u_catapulta", 0.15, 1, 1], ["u_puertas", 0.15, 1, 1]], "Varga, el Contramaestre"], [356600, 207600, 86400, 1, "", [["oro", 0.92, 85, 245], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_c", 24e-5, 1, 1], ["bal_c", 24e-5, 1, 1], ["cet_c", 24e-5, 1, 1], ["bac_c", 24e-5, 1, 1], ["far_c", 24e-5, 1, 1], ["pun_c", 24e-5, 1, 1], ["esc_c", 24e-5, 1, 1], ["yel_c", 24e-5, 1, 1], ["cas_c", 24e-5, 1, 1], ["cap_c", 24e-5, 1, 1], ["dia_c", 24e-5, 1, 1], ["cor_c", 24e-5, 1, 1], ["bri_c", 24e-5, 1, 1], ["tun_c", 24e-5, 1, 1], ["pie_c", 24e-5, 1, 1], ["bot_c", 24e-5, 1, 1], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_brasa", 5e-4, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_piedra", 0.03, 1, 2], ["r_trueno", 0.03, 1, 2], ["r_fin", 0.035, 1, 2], ["r_maleza", 0.02, 1, 1], ["runaB", 0.06, 1, 3], ["pelot", 0.32, 1, 1], ["oro", 1, 19500, 41600], ["esp_o", 0.04, 1, 1], ["bal_o", 0.04, 1, 1], ["cet_o", 0.04, 1, 1], ["bac_o", 0.04, 1, 1], ["far_o", 0.04, 1, 1], ["pun_o", 0.04, 1, 1], ["esc_o", 0.04, 1, 1], ["yel_o", 0.04, 1, 1], ["cas_o", 0.04, 1, 1], ["cap_o", 0.04, 1, 1], ["dia_o", 0.04, 1, 1], ["cor_o", 0.04, 1, 1], ["bri_o", 0.04, 1, 1], ["tun_o", 0.04, 1, 1], ["pie_o", 0.04, 1, 1], ["bot_o", 0.04, 1, 1], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["am_eclipse", 0.15, 1, 1], ["an_brasa", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_catapulta", 0.15, 1, 1], ["u_puertas", 0.15, 1, 1]], "Uldra, Madre de Yetis"], [548300, 264200, 86400, 1, "", [["oro", 0.92, 102, 292], ["vidaU", 0.14, 1, 2], ["manaU", 0.12, 1, 2], ["esp_v", 15e-5, 1, 1], ["bal_v", 15e-5, 1, 1], ["cet_v", 15e-5, 1, 1], ["bac_v", 15e-5, 1, 1], ["far_v", 15e-5, 1, 1], ["pun_v", 15e-5, 1, 1], ["esc_v", 15e-5, 1, 1], ["yel_v", 15e-5, 1, 1], ["cas_v", 15e-5, 1, 1], ["cap_v", 15e-5, 1, 1], ["dia_v", 15e-5, 1, 1], ["cor_v", 15e-5, 1, 1], ["bri_v", 15e-5, 1, 1], ["tun_v", 15e-5, 1, 1], ["pie_v", 15e-5, 1, 1], ["bot_v", 15e-5, 1, 1], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["am_fuego", 5e-4, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["escamad", 0.32, 1, 1], ["oro", 1, 24900, 53120], ["esp_c", 0.04, 1, 1], ["bal_c", 0.04, 1, 1], ["cet_c", 0.04, 1, 1], ["bac_c", 0.04, 1, 1], ["far_c", 0.04, 1, 1], ["pun_c", 0.04, 1, 1], ["esc_c", 0.04, 1, 1], ["yel_c", 0.04, 1, 1], ["cas_c", 0.04, 1, 1], ["cap_c", 0.04, 1, 1], ["dia_c", 0.04, 1, 1], ["cor_c", 0.04, 1, 1], ["bri_c", 0.04, 1, 1], ["tun_c", 0.04, 1, 1], ["pie_c", 0.04, 1, 1], ["bot_c", 0.04, 1, 1], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["esp_a", 0.04, 1, 1], ["bal_a", 0.04, 1, 1], ["cet_a", 0.04, 1, 1], ["bac_a", 0.04, 1, 1], ["far_a", 0.04, 1, 1], ["pun_a", 0.04, 1, 1], ["esc_a", 0.04, 1, 1], ["yel_a", 0.04, 1, 1], ["cas_a", 0.04, 1, 1], ["cap_a", 0.04, 1, 1], ["dia_a", 0.04, 1, 1], ["cor_a", 0.04, 1, 1], ["bri_a", 0.04, 1, 1], ["tun_a", 0.04, 1, 1], ["pie_a", 0.04, 1, 1], ["bot_a", 0.04, 1, 1], ["am_fuego", 0.15, 1, 1], ["am_eclipse", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_cuerno", 0.15, 1, 1], ["u_sitio", 0.15, 1, 1]], "Pyrrax, el Asador"], [988300, 367600, 86400, 1, "", [["oro", 0.92, 129, 371], ["vidaS", 0.14, 1, 2], ["manaS", 0.12, 1, 2], ["esp_a", 11e-5, 1, 1], ["bal_a", 11e-5, 1, 1], ["cet_a", 11e-5, 1, 1], ["bac_a", 11e-5, 1, 1], ["far_a", 11e-5, 1, 1], ["pun_a", 11e-5, 1, 1], ["esc_a", 11e-5, 1, 1], ["yel_a", 11e-5, 1, 1], ["cas_a", 11e-5, 1, 1], ["cap_a", 11e-5, 1, 1], ["dia_a", 11e-5, 1, 1], ["cor_a", 11e-5, 1, 1], ["bri_a", 11e-5, 1, 1], ["tun_a", 11e-5, 1, 1], ["pie_a", 11e-5, 1, 1], ["bot_a", 11e-5, 1, 1], ["esp_m", 9e-5, 1, 1], ["bal_m", 9e-5, 1, 1], ["cet_m", 9e-5, 1, 1], ["bac_m", 9e-5, 1, 1], ["far_m", 9e-5, 1, 1], ["pun_m", 9e-5, 1, 1], ["esc_m", 9e-5, 1, 1], ["yel_m", 9e-5, 1, 1], ["cas_m", 9e-5, 1, 1], ["cap_m", 9e-5, 1, 1], ["dia_m", 9e-5, 1, 1], ["cor_m", 9e-5, 1, 1], ["bri_m", 9e-5, 1, 1], ["tun_m", 9e-5, 1, 1], ["pie_m", 9e-5, 1, 1], ["bot_m", 9e-5, 1, 1], ["am_eclipse", 15e-5, 1, 1], ["an_luna", 15e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 34800, 74240], ["esp_v", 0.04, 1, 1], ["bal_v", 0.04, 1, 1], ["cet_v", 0.04, 1, 1], ["bac_v", 0.04, 1, 1], ["far_v", 0.04, 1, 1], ["pun_v", 0.04, 1, 1], ["esc_v", 0.04, 1, 1], ["yel_v", 0.04, 1, 1], ["cas_v", 0.04, 1, 1], ["cap_v", 0.04, 1, 1], ["dia_v", 0.04, 1, 1], ["cor_v", 0.04, 1, 1], ["bri_v", 0.04, 1, 1], ["tun_v", 0.04, 1, 1], ["pie_v", 0.04, 1, 1], ["bot_v", 0.04, 1, 1], ["esp_a", 0.04, 1, 1], ["bal_a", 0.04, 1, 1], ["cet_a", 0.04, 1, 1], ["bac_a", 0.04, 1, 1], ["far_a", 0.04, 1, 1], ["pun_a", 0.04, 1, 1], ["esc_a", 0.04, 1, 1], ["yel_a", 0.04, 1, 1], ["cas_a", 0.04, 1, 1], ["cap_a", 0.04, 1, 1], ["dia_a", 0.04, 1, 1], ["cor_a", 0.04, 1, 1], ["bri_a", 0.04, 1, 1], ["tun_a", 0.04, 1, 1], ["pie_a", 0.04, 1, 1], ["bot_a", 0.04, 1, 1], ["esp_m", 0.04, 1, 1], ["bal_m", 0.04, 1, 1], ["cet_m", 0.04, 1, 1], ["bac_m", 0.04, 1, 1], ["far_m", 0.04, 1, 1], ["pun_m", 0.04, 1, 1], ["esc_m", 0.04, 1, 1], ["yel_m", 0.04, 1, 1], ["cas_m", 0.04, 1, 1], ["cap_m", 0.04, 1, 1], ["dia_m", 0.04, 1, 1], ["cor_m", 0.04, 1, 1], ["bri_m", 0.04, 1, 1], ["tun_m", 0.04, 1, 1], ["pie_m", 0.04, 1, 1], ["bot_m", 0.04, 1, 1], ["am_eclipse", 0.15, 1, 1], ["an_luna", 0.15, 1, 1], ["u_cuerno", 0.15, 1, 1], ["u_sitio", 0.15, 1, 1]], "Veldrin, el Juez Helado"], [1702500, 498600, 86400, 1, "", [["oro", 0.92, 161, 463], ["vidaS", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_t", 8e-5, 1, 1], ["bal_t", 8e-5, 1, 1], ["cet_t", 8e-5, 1, 1], ["bac_t", 8e-5, 1, 1], ["far_t", 8e-5, 1, 1], ["pun_t", 8e-5, 1, 1], ["esc_t", 8e-5, 1, 1], ["yel_t", 8e-5, 1, 1], ["cas_t", 8e-5, 1, 1], ["cap_t", 8e-5, 1, 1], ["dia_t", 8e-5, 1, 1], ["cor_t", 8e-5, 1, 1], ["bri_t", 8e-5, 1, 1], ["tun_t", 8e-5, 1, 1], ["pie_t", 8e-5, 1, 1], ["bot_t", 8e-5, 1, 1], ["esp_g", 7e-5, 1, 1], ["bal_g", 7e-5, 1, 1], ["cet_g", 7e-5, 1, 1], ["bac_g", 7e-5, 1, 1], ["far_g", 7e-5, 1, 1], ["pun_g", 7e-5, 1, 1], ["esc_g", 7e-5, 1, 1], ["yel_g", 7e-5, 1, 1], ["cas_g", 7e-5, 1, 1], ["cap_g", 7e-5, 1, 1], ["dia_g", 7e-5, 1, 1], ["cor_g", 7e-5, 1, 1], ["bri_g", 7e-5, 1, 1], ["tun_g", 7e-5, 1, 1], ["pie_g", 7e-5, 1, 1], ["bot_g", 7e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["cuernod", 0.32, 1, 1], ["oro", 1, 47400, 101120], ["esp_a", 0.04, 1, 1], ["bal_a", 0.04, 1, 1], ["cet_a", 0.04, 1, 1], ["bac_a", 0.04, 1, 1], ["far_a", 0.04, 1, 1], ["pun_a", 0.04, 1, 1], ["esc_a", 0.04, 1, 1], ["yel_a", 0.04, 1, 1], ["cas_a", 0.04, 1, 1], ["cap_a", 0.04, 1, 1], ["dia_a", 0.04, 1, 1], ["cor_a", 0.04, 1, 1], ["bri_a", 0.04, 1, 1], ["tun_a", 0.04, 1, 1], ["pie_a", 0.04, 1, 1], ["bot_a", 0.04, 1, 1], ["esp_m", 0.04, 1, 1], ["bal_m", 0.04, 1, 1], ["cet_m", 0.04, 1, 1], ["bac_m", 0.04, 1, 1], ["far_m", 0.04, 1, 1], ["pun_m", 0.04, 1, 1], ["esc_m", 0.04, 1, 1], ["yel_m", 0.04, 1, 1], ["cas_m", 0.04, 1, 1], ["cap_m", 0.04, 1, 1], ["dia_m", 0.04, 1, 1], ["cor_m", 0.04, 1, 1], ["bri_m", 0.04, 1, 1], ["tun_m", 0.04, 1, 1], ["pie_m", 0.04, 1, 1], ["bot_m", 0.04, 1, 1], ["esp_t", 0.04, 1, 1], ["bal_t", 0.04, 1, 1], ["cet_t", 0.04, 1, 1], ["bac_t", 0.04, 1, 1], ["far_t", 0.04, 1, 1], ["pun_t", 0.04, 1, 1], ["esc_t", 0.04, 1, 1], ["yel_t", 0.04, 1, 1], ["cas_t", 0.04, 1, 1], ["cap_t", 0.04, 1, 1], ["dia_t", 0.04, 1, 1], ["cor_t", 0.04, 1, 1], ["bri_t", 0.04, 1, 1], ["tun_t", 0.04, 1, 1], ["pie_t", 0.04, 1, 1], ["bot_t", 0.04, 1, 1], ["esp_g", 0.04, 1, 1], ["bal_g", 0.04, 1, 1], ["cet_g", 0.04, 1, 1], ["bac_g", 0.04, 1, 1], ["far_g", 0.04, 1, 1], ["pun_g", 0.04, 1, 1], ["esc_g", 0.04, 1, 1], ["yel_g", 0.04, 1, 1], ["cas_g", 0.04, 1, 1], ["cap_g", 0.04, 1, 1], ["dia_g", 0.04, 1, 1], ["cor_g", 0.04, 1, 1], ["bri_g", 0.04, 1, 1], ["tun_g", 0.04, 1, 1], ["pie_g", 0.04, 1, 1], ["bot_g", 0.04, 1, 1], ["am_estrella", 0.15, 1, 1], ["an_titan", 0.15, 1, 1], ["u_bandera", 0.15, 1, 1], ["u_eslabon", 0.15, 1, 1]], "Moloq, el Fogonero"], [3146900, 703800, 86400, 1, "", [["oro", 0.92, 207, 595], ["vidaR", 0.14, 1, 2], ["manaR", 0.12, 1, 2], ["esp_s", 5e-5, 1, 1], ["bal_s", 5e-5, 1, 1], ["cet_s", 5e-5, 1, 1], ["bac_s", 5e-5, 1, 1], ["far_s", 5e-5, 1, 1], ["pun_s", 5e-5, 1, 1], ["esc_s", 5e-5, 1, 1], ["yel_s", 5e-5, 1, 1], ["cas_s", 5e-5, 1, 1], ["cap_s", 5e-5, 1, 1], ["dia_s", 5e-5, 1, 1], ["cor_s", 5e-5, 1, 1], ["bri_s", 5e-5, 1, 1], ["tun_s", 5e-5, 1, 1], ["pie_s", 5e-5, 1, 1], ["bot_s", 5e-5, 1, 1], ["esp_i", 4e-5, 1, 1], ["bal_i", 4e-5, 1, 1], ["cet_i", 4e-5, 1, 1], ["bac_i", 4e-5, 1, 1], ["far_i", 4e-5, 1, 1], ["pun_i", 4e-5, 1, 1], ["esc_i", 4e-5, 1, 1], ["yel_i", 4e-5, 1, 1], ["cas_i", 4e-5, 1, 1], ["cap_i", 4e-5, 1, 1], ["dia_i", 4e-5, 1, 1], ["cor_i", 4e-5, 1, 1], ["bri_i", 4e-5, 1, 1], ["tun_i", 4e-5, 1, 1], ["pie_i", 4e-5, 1, 1], ["bot_i", 4e-5, 1, 1], ["am_estrella", 4e-5, 1, 1], ["an_titan", 4e-5, 1, 1], ["r_explo", 0.03, 1, 2], ["r_alma", 0.03, 1, 2], ["r_fin", 0.035, 1, 3], ["r_para", 0.015, 1, 1], ["runaB", 0.06, 1, 3], ["oro", 1, 67200, 143360], ["esp_t", 0.04, 1, 1], ["bal_t", 0.04, 1, 1], ["cet_t", 0.04, 1, 1], ["bac_t", 0.04, 1, 1], ["far_t", 0.04, 1, 1], ["pun_t", 0.04, 1, 1], ["esc_t", 0.04, 1, 1], ["yel_t", 0.04, 1, 1], ["cas_t", 0.04, 1, 1], ["cap_t", 0.04, 1, 1], ["dia_t", 0.04, 1, 1], ["cor_t", 0.04, 1, 1], ["bri_t", 0.04, 1, 1], ["tun_t", 0.04, 1, 1], ["pie_t", 0.04, 1, 1], ["bot_t", 0.04, 1, 1], ["esp_g", 0.04, 1, 1], ["bal_g", 0.04, 1, 1], ["cet_g", 0.04, 1, 1], ["bac_g", 0.04, 1, 1], ["far_g", 0.04, 1, 1], ["pun_g", 0.04, 1, 1], ["esc_g", 0.04, 1, 1], ["yel_g", 0.04, 1, 1], ["cas_g", 0.04, 1, 1], ["cap_g", 0.04, 1, 1], ["dia_g", 0.04, 1, 1], ["cor_g", 0.04, 1, 1], ["bri_g", 0.04, 1, 1], ["tun_g", 0.04, 1, 1], ["pie_g", 0.04, 1, 1], ["bot_g", 0.04, 1, 1], ["esp_s", 0.04, 1, 1], ["bal_s", 0.04, 1, 1], ["cet_s", 0.04, 1, 1], ["bac_s", 0.04, 1, 1], ["far_s", 0.04, 1, 1], ["pun_s", 0.04, 1, 1], ["esc_s", 0.04, 1, 1], ["yel_s", 0.04, 1, 1], ["cas_s", 0.04, 1, 1], ["cap_s", 0.04, 1, 1], ["dia_s", 0.04, 1, 1], ["cor_s", 0.04, 1, 1], ["bri_s", 0.04, 1, 1], ["tun_s", 0.04, 1, 1], ["pie_s", 0.04, 1, 1], ["bot_s", 0.04, 1, 1], ["esp_i", 0.04, 1, 1], ["bal_i", 0.04, 1, 1], ["cet_i", 0.04, 1, 1], ["bac_i", 0.04, 1, 1], ["far_i", 0.04, 1, 1], ["pun_i", 0.04, 1, 1], ["esc_i", 0.04, 1, 1], ["yel_i", 0.04, 1, 1], ["cas_i", 0.04, 1, 1], ["cap_i", 0.04, 1, 1], ["dia_i", 0.04, 1, 1], ["cor_i", 0.04, 1, 1], ["bri_i", 0.04, 1, 1], ["tun_i", 0.04, 1, 1], ["pie_i", 0.04, 1, 1], ["bot_i", 0.04, 1, 1], ["am_estrella", 0.15, 1, 1], ["an_titan", 0.15, 1, 1], ["u_bandera", 0.15, 1, 1], ["u_eslabon", 0.15, 1, 1]], "La Abadesa de la Nada"], [78200, 59040, 86400, 1, "", [["oro", 1, 3600, 7200], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 6e-3, 1, 1], ["bal_c", 6e-3, 1, 1], ["cet_c", 6e-3, 1, 1], ["bac_c", 6e-3, 1, 1], ["far_c", 6e-3, 1, 1], ["pun_c", 6e-3, 1, 1], ["esc_c", 6e-3, 1, 1], ["yel_c", 6e-3, 1, 1], ["cas_c", 6e-3, 1, 1], ["cap_c", 6e-3, 1, 1], ["dia_c", 6e-3, 1, 1], ["cor_c", 6e-3, 1, 1], ["bri_c", 6e-3, 1, 1], ["tun_c", 6e-3, 1, 1], ["pie_c", 6e-3, 1, 1], ["bot_c", 6e-3, 1, 1], ["am_fuego", 0.03, 1, 1], ["an_brasa", 0.03, 1, 1]], "Yrma, la Raíz Primera"], [301500, 142830, 86400, 1, "", [["oro", 1, 9e3, 18e3], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 6e-3, 1, 1], ["bal_m", 6e-3, 1, 1], ["cet_m", 6e-3, 1, 1], ["bac_m", 6e-3, 1, 1], ["far_m", 6e-3, 1, 1], ["pun_m", 6e-3, 1, 1], ["esc_m", 6e-3, 1, 1], ["yel_m", 6e-3, 1, 1], ["cas_m", 6e-3, 1, 1], ["cap_m", 6e-3, 1, 1], ["dia_m", 6e-3, 1, 1], ["cor_m", 6e-3, 1, 1], ["bri_m", 6e-3, 1, 1], ["tun_m", 6e-3, 1, 1], ["pie_m", 6e-3, 1, 1], ["bot_m", 6e-3, 1, 1], ["am_eclipse", 0.03, 1, 1], ["an_luna", 0.03, 1, 1]], "Yrma, la Raíz Primera"], [714400, 248220, 86400, 1, "", [["oro", 1, 15750, 31500], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_s", 6e-3, 1, 1], ["bal_s", 6e-3, 1, 1], ["cet_s", 6e-3, 1, 1], ["bac_s", 6e-3, 1, 1], ["far_s", 6e-3, 1, 1], ["pun_s", 6e-3, 1, 1], ["esc_s", 6e-3, 1, 1], ["yel_s", 6e-3, 1, 1], ["cas_s", 6e-3, 1, 1], ["cap_s", 6e-3, 1, 1], ["dia_s", 6e-3, 1, 1], ["cor_s", 6e-3, 1, 1], ["bri_s", 6e-3, 1, 1], ["tun_s", 6e-3, 1, 1], ["pie_s", 6e-3, 1, 1], ["bot_s", 6e-3, 1, 1], ["am_estrella", 0.03, 1, 1], ["an_titan", 0.03, 1, 1]], "Yrma, la Raíz Primera"], [84300, 60480, 86400, 1, "", [["oro", 1, 3690, 7380], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 6e-3, 1, 1], ["bal_c", 6e-3, 1, 1], ["cet_c", 6e-3, 1, 1], ["bac_c", 6e-3, 1, 1], ["far_c", 6e-3, 1, 1], ["pun_c", 6e-3, 1, 1], ["esc_c", 6e-3, 1, 1], ["yel_c", 6e-3, 1, 1], ["cas_c", 6e-3, 1, 1], ["cap_c", 6e-3, 1, 1], ["dia_c", 6e-3, 1, 1], ["cor_c", 6e-3, 1, 1], ["bri_c", 6e-3, 1, 1], ["tun_c", 6e-3, 1, 1], ["pie_c", 6e-3, 1, 1], ["bot_c", 6e-3, 1, 1], ["am_fuego", 0.03, 1, 1], ["an_brasa", 0.03, 1, 1]], "Ormund, el Juramento Roto"], [325100, 147060, 86400, 1, "", [["oro", 1, 9270, 18540], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 6e-3, 1, 1], ["bal_m", 6e-3, 1, 1], ["cet_m", 6e-3, 1, 1], ["bac_m", 6e-3, 1, 1], ["far_m", 6e-3, 1, 1], ["pun_m", 6e-3, 1, 1], ["esc_m", 6e-3, 1, 1], ["yel_m", 6e-3, 1, 1], ["cas_m", 6e-3, 1, 1], ["cap_m", 6e-3, 1, 1], ["dia_m", 6e-3, 1, 1], ["cor_m", 6e-3, 1, 1], ["bri_m", 6e-3, 1, 1], ["tun_m", 6e-3, 1, 1], ["pie_m", 6e-3, 1, 1], ["bot_m", 6e-3, 1, 1], ["am_eclipse", 0.03, 1, 1], ["an_luna", 0.03, 1, 1]], "Ormund, el Juramento Roto"], [770300, 255870, 86400, 1, "", [["oro", 1, 16245, 32490], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_s", 6e-3, 1, 1], ["bal_s", 6e-3, 1, 1], ["cet_s", 6e-3, 1, 1], ["bac_s", 6e-3, 1, 1], ["far_s", 6e-3, 1, 1], ["pun_s", 6e-3, 1, 1], ["esc_s", 6e-3, 1, 1], ["yel_s", 6e-3, 1, 1], ["cas_s", 6e-3, 1, 1], ["cap_s", 6e-3, 1, 1], ["dia_s", 6e-3, 1, 1], ["cor_s", 6e-3, 1, 1], ["bri_s", 6e-3, 1, 1], ["tun_s", 6e-3, 1, 1], ["pie_s", 6e-3, 1, 1], ["bot_s", 6e-3, 1, 1], ["am_estrella", 0.03, 1, 1], ["an_titan", 0.03, 1, 1]], "Ormund, el Juramento Roto"], [90400, 62550, 86400, 1, "", [["oro", 1, 3825, 7650], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 6e-3, 1, 1], ["bal_c", 6e-3, 1, 1], ["cet_c", 6e-3, 1, 1], ["bac_c", 6e-3, 1, 1], ["far_c", 6e-3, 1, 1], ["pun_c", 6e-3, 1, 1], ["esc_c", 6e-3, 1, 1], ["yel_c", 6e-3, 1, 1], ["cas_c", 6e-3, 1, 1], ["cap_c", 6e-3, 1, 1], ["dia_c", 6e-3, 1, 1], ["cor_c", 6e-3, 1, 1], ["bri_c", 6e-3, 1, 1], ["tun_c", 6e-3, 1, 1], ["pie_c", 6e-3, 1, 1], ["bot_c", 6e-3, 1, 1], ["am_fuego", 0.03, 1, 1], ["an_brasa", 0.03, 1, 1]], "Cindra, la Brasa Eterna"], [348700, 151290, 86400, 1, "", [["oro", 1, 9540, 19080], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 6e-3, 1, 1], ["bal_m", 6e-3, 1, 1], ["cet_m", 6e-3, 1, 1], ["bac_m", 6e-3, 1, 1], ["far_m", 6e-3, 1, 1], ["pun_m", 6e-3, 1, 1], ["esc_m", 6e-3, 1, 1], ["yel_m", 6e-3, 1, 1], ["cas_m", 6e-3, 1, 1], ["cap_m", 6e-3, 1, 1], ["dia_m", 6e-3, 1, 1], ["cor_m", 6e-3, 1, 1], ["bri_m", 6e-3, 1, 1], ["tun_m", 6e-3, 1, 1], ["pie_m", 6e-3, 1, 1], ["bot_m", 6e-3, 1, 1], ["am_eclipse", 0.03, 1, 1], ["an_luna", 0.03, 1, 1]], "Cindra, la Brasa Eterna"], [826200, 262890, 86400, 1, "", [["oro", 1, 16695, 33390], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_s", 6e-3, 1, 1], ["bal_s", 6e-3, 1, 1], ["cet_s", 6e-3, 1, 1], ["bac_s", 6e-3, 1, 1], ["far_s", 6e-3, 1, 1], ["pun_s", 6e-3, 1, 1], ["esc_s", 6e-3, 1, 1], ["yel_s", 6e-3, 1, 1], ["cas_s", 6e-3, 1, 1], ["cap_s", 6e-3, 1, 1], ["dia_s", 6e-3, 1, 1], ["cor_s", 6e-3, 1, 1], ["bri_s", 6e-3, 1, 1], ["tun_s", 6e-3, 1, 1], ["pie_s", 6e-3, 1, 1], ["bot_s", 6e-3, 1, 1], ["am_estrella", 0.03, 1, 1], ["an_titan", 0.03, 1, 1]], "Cindra, la Brasa Eterna"], [96600, 63900, 86400, 1, "", [["oro", 1, 3915, 7830], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 6e-3, 1, 1], ["bal_c", 6e-3, 1, 1], ["cet_c", 6e-3, 1, 1], ["bac_c", 6e-3, 1, 1], ["far_c", 6e-3, 1, 1], ["pun_c", 6e-3, 1, 1], ["esc_c", 6e-3, 1, 1], ["yel_c", 6e-3, 1, 1], ["cas_c", 6e-3, 1, 1], ["cap_c", 6e-3, 1, 1], ["dia_c", 6e-3, 1, 1], ["cor_c", 6e-3, 1, 1], ["bri_c", 6e-3, 1, 1], ["tun_c", 6e-3, 1, 1], ["pie_c", 6e-3, 1, 1], ["bot_c", 6e-3, 1, 1], ["am_fuego", 0.03, 1, 1], ["an_brasa", 0.03, 1, 1]], "Vrimar, el Aliento Blanco"], [372200, 155520, 86400, 1, "", [["oro", 1, 9810, 19620], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 6e-3, 1, 1], ["bal_m", 6e-3, 1, 1], ["cet_m", 6e-3, 1, 1], ["bac_m", 6e-3, 1, 1], ["far_m", 6e-3, 1, 1], ["pun_m", 6e-3, 1, 1], ["esc_m", 6e-3, 1, 1], ["yel_m", 6e-3, 1, 1], ["cas_m", 6e-3, 1, 1], ["cap_m", 6e-3, 1, 1], ["dia_m", 6e-3, 1, 1], ["cor_m", 6e-3, 1, 1], ["bri_m", 6e-3, 1, 1], ["tun_m", 6e-3, 1, 1], ["pie_m", 6e-3, 1, 1], ["bot_m", 6e-3, 1, 1], ["am_eclipse", 0.03, 1, 1], ["an_luna", 0.03, 1, 1]], "Vrimar, el Aliento Blanco"], [882100, 270540, 86400, 1, "", [["oro", 1, 17190, 34380], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_s", 6e-3, 1, 1], ["bal_s", 6e-3, 1, 1], ["cet_s", 6e-3, 1, 1], ["bac_s", 6e-3, 1, 1], ["far_s", 6e-3, 1, 1], ["pun_s", 6e-3, 1, 1], ["esc_s", 6e-3, 1, 1], ["yel_s", 6e-3, 1, 1], ["cas_s", 6e-3, 1, 1], ["cap_s", 6e-3, 1, 1], ["dia_s", 6e-3, 1, 1], ["cor_s", 6e-3, 1, 1], ["bri_s", 6e-3, 1, 1], ["tun_s", 6e-3, 1, 1], ["pie_s", 6e-3, 1, 1], ["bot_s", 6e-3, 1, 1], ["am_estrella", 0.03, 1, 1], ["an_titan", 0.03, 1, 1]], "Vrimar, el Aliento Blanco"], [159800, 190580, 86400, 1, "", [["oro", 1, 10800, 21600], ["vidaU", 1, 2, 4], ["manaU", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_c", 0.02, 1, 1], ["bal_c", 0.02, 1, 1], ["cet_c", 0.02, 1, 1], ["bac_c", 0.02, 1, 1], ["far_c", 0.02, 1, 1], ["pun_c", 0.02, 1, 1], ["esc_c", 0.02, 1, 1], ["yel_c", 0.02, 1, 1], ["cas_c", 0.02, 1, 1], ["cap_c", 0.02, 1, 1], ["dia_c", 0.02, 1, 1], ["cor_c", 0.02, 1, 1], ["bri_c", 0.02, 1, 1], ["tun_c", 0.02, 1, 1], ["pie_c", 0.02, 1, 1], ["bot_c", 0.02, 1, 1], ["am_fuego", 0.1, 1, 1], ["an_brasa", 0.1, 1, 1]], "Nhar, el que Cierra las Puertas"], [616e3, 461500, 86400, 1, "", [["oro", 1, 26880, 53760], ["vidaS", 1, 2, 4], ["manaS", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_m", 0.02, 1, 1], ["bal_m", 0.02, 1, 1], ["cet_m", 0.02, 1, 1], ["bac_m", 0.02, 1, 1], ["far_m", 0.02, 1, 1], ["pun_m", 0.02, 1, 1], ["esc_m", 0.02, 1, 1], ["yel_m", 0.02, 1, 1], ["cas_m", 0.02, 1, 1], ["cap_m", 0.02, 1, 1], ["dia_m", 0.02, 1, 1], ["cor_m", 0.02, 1, 1], ["bri_m", 0.02, 1, 1], ["tun_m", 0.02, 1, 1], ["pie_m", 0.02, 1, 1], ["bot_m", 0.02, 1, 1], ["am_eclipse", 0.1, 1, 1], ["an_luna", 0.1, 1, 1]], "Nhar, el que Cierra las Puertas"], [1459800, 801840, 86400, 1, "", [["oro", 1, 47040, 94080], ["vidaR", 1, 2, 4], ["manaR", 1, 2, 4], ["r_fin", 0.8, 2, 5], ["esp_s", 0.02, 1, 1], ["bal_s", 0.02, 1, 1], ["cet_s", 0.02, 1, 1], ["bac_s", 0.02, 1, 1], ["far_s", 0.02, 1, 1], ["pun_s", 0.02, 1, 1], ["esc_s", 0.02, 1, 1], ["yel_s", 0.02, 1, 1], ["cas_s", 0.02, 1, 1], ["cap_s", 0.02, 1, 1], ["dia_s", 0.02, 1, 1], ["cor_s", 0.02, 1, 1], ["bri_s", 0.02, 1, 1], ["tun_s", 0.02, 1, 1], ["pie_s", 0.02, 1, 1], ["bot_s", 0.02, 1, 1], ["am_estrella", 0.1, 1, 1], ["an_titan", 0.1, 1, 1]], "Nhar, el que Cierra las Puertas"]], "s": "s13_10_0,0,1174,136;s13_10_1,0,1176,135;s17_10_0,1,1228,136;s19_10_0,2,1251,138;s19_10_1,2,1252,136;s10_11_0,2,1140,150;s12_11_0,0,1160,148;s12_11_1,0,1161,146;s18_11_0,0,1240,149;s18_11_1,0,1239,151;s9_12_0,1,1121,164;s9_12_1,1,1119,165;s9_12_2,1,1120,163;s11_12_0,0,1146,164;s11_12_1,0,1145,163;s14_12_0,0,1190,164;s14_12_1,0,1191,163;s17_12_0,1,1227,163;s17_12_1,1,1226,165;s17_12_2,1,1227,162;s19_12_0,2,1257,165;s19_12_1,2,1256,167;s19_12_2,2,1256,164;s21_12_0,0,1280,164;s21_12_1,0,1282,165;s137_12_0,3,2790,164;s137_12_1,3,2791,163;s137_12_2,3,2790,166;s139_12_0,4,2815,166;s140_12_0,4,2828,165;s140_12_1,4,2827,166;s15_13_0,1,1205,172;s15_13_1,1,1204,171;s21_13_0,2,1276,176;s21_13_1,2,1274,176;s135_13_0,5,2760,177;s135_13_1,5,2759,176;s138_13_0,4,2800,177;s138_13_1,4,2800,179;s139_13_0,4,2816,177;s139_13_1,4,2818,177;s9_14_0,2,1120,190;s9_14_1,2,1121,188;s14_14_0,0,1186,185;s14_14_1,0,1187,186;s14_14_2,0,1184,185;s15_14_0,1,1203,187;s15_14_1,1,1201,187;s15_14_2,1,1204,185;s16_14_0,2,1218,185;s17_14_0,2,1227,186;s17_14_1,2,1226,185;s19_14_0,1,1257,191;s19_14_1,1,1258,192;s20_14_0,1,1267,192;s20_14_1,1,1268,193;s21_14_0,1,1280,191;s21_14_1,1,1280,192;s135_14_0,3,2760,188;s135_14_1,3,2758,188;s136_14_0,5,2774,191;s136_14_1,5,2776,192;s136_14_2,5,2772,192;s137_14_0,5,2784,192;s137_14_1,5,2785,190;s137_14_2,5,2785,193;s142_14_0,5,2849,186;s142_14_1,5,2851,186;s142_14_2,5,2848,187;s144_14_0,0,2877,191;s144_14_1,0,2878,192;s144_14_2,0,2875,192;s146_14_0,5,2904,190;s146_14_1,5,2905,191;s146_14_2,5,2902,191;s9_15_0,2,1121,204;s9_15_1,2,1122,205;s16_15_0,1,1218,202;s17_15_0,2,1230,204;s17_15_1,2,1231,205;s18_15_0,2,1241,205;s18_15_1,2,1241,204;s18_15_2,2,1242,207;s19_15_0,0,1251,204;s19_15_1,0,1253,203;s23_15_0,1,1303,203;s23_15_1,1,1302,201;s134_15_0,4,2749,201;s137_15_0,3,2790,203;s137_15_1,3,2789,205;s140_15_0,3,2825,203;s140_15_1,3,2823,202;s144_15_0,0,2879,201;s144_15_1,0,2880,202;s145_15_0,6,2892,200;s145_15_1,6,2894,201;s145_15_2,6,2890,200;s146_15_0,0,2904,202;s7_16_0,0,1101,216;s7_16_1,0,1100,215;s8_16_0,2,1113,218;s8_16_1,2,1111,218;s8_16_2,2,1115,217;s10_16_0,0,1140,212;s10_16_1,0,1138,212;s10_16_2,0,1141,211;s20_16_0,0,1269,218;s20_16_1,0,1269,217;s133_16_0,3,2735,214;s133_16_1,3,2733,214;s137_16_0,5,2786,217;s139_16_0,4,2814,216;s142_16_0,3,2855,211;s145_16_0,5,2894,217;s145_16_1,5,2893,216;s146_16_0,6,2906,218;s146_16_1,6,2905,217;s147_16_0,6,2918,216;s10_17_0,0,1139,226;s14_17_0,0,1190,225;s14_17_1,0,1191,227;s19_17_0,2,1256,229;s19_17_1,2,1256,231;s134_17_0,5,2751,230;s134_17_1,5,2752,231;s135_17_0,5,2763,228;s135_17_1,5,2764,230;s140_17_0,4,2826,228;s140_17_1,4,2826,229;s140_17_2,4,2825,226;s19_18_0,1,1255,243;s19_18_1,1,1255,245;s20_18_0,1,1263,241;s21_18_0,1,1283,242;s21_18_1,1,1283,241;s133_18_0,4,2737,243;s133_18_1,4,2739,242;s138_18_0,5,2803,241;s143_18_0,4,2862,238;s143_18_1,4,2862,240;s144_18_0,5,2877,242;s144_18_1,5,2879,241;s144_18_2,5,2876,243;s146_18_0,0,2901,242;s12_19_0,2,1164,253;s18_19_0,1,1242,252;s18_19_1,1,1240,252;s18_19_2,1,1243,251;s19_19_0,0,1255,254;s19_19_1,0,1256,253;s20_19_0,2,1263,256;s132_19_0,5,2724,253;s132_19_1,5,2722,252;s132_19_2,5,2726,253;s134_19_0,4,2752,255;s134_19_1,4,2750,256;s134_19_2,4,2752,253;s135_19_0,5,2765,257;s135_19_1,5,2764,255;s138_19_0,4,2804,250;s142_19_0,4,2853,250;s143_19_0,5,2863,257;s143_19_1,5,2863,255;s145_19_0,4,2890,257;s145_19_1,4,2888,258;s146_19_0,6,2903,257;s146_19_1,6,2902,258;s146_19_2,6,2902,255;s11_20_0,0,1152,269;s11_20_1,0,1152,270;s16_20_0,2,1217,267;s16_20_1,2,1217,265;s16_20_2,2,1219,268;s20_20_0,0,1266,264;s20_20_1,0,1267,264;s133_20_0,3,2736,270;s134_20_0,4,2747,266;s134_20_1,4,2745,267;s137_20_0,3,2788,268;s137_20_1,3,2788,270;s137_20_2,3,2786,267;s142_20_0,5,2856,265;s145_20_0,5,2888,268;s145_20_1,5,2890,268;s145_20_2,5,2888,270;s147_20_0,5,2917,268;s147_20_1,5,2919,269;s147_20_2,5,2916,269;s149_20_0,4,2942,266;s149_20_1,4,2940,267;s149_20_2,4,2943,265;s150_20_0,3,2959,269;s10_21_0,2,1136,282;s11_21_0,2,1151,280;s12_21_0,1,1165,280;s14_21_0,2,1185,282;s15_21_0,2,1201,280;s15_21_1,2,1202,281;s15_21_2,2,1199,280;s16_21_0,0,1217,283;s16_21_1,0,1217,285;s19_21_0,0,1251,279;s19_21_1,0,1250,280;s19_21_2,0,1252,277;s131_21_0,4,2710,279;s132_21_0,5,2722,281;s132_21_1,5,2722,283;s132_21_2,5,2722,280;s133_21_0,5,2739,276;s133_21_1,5,2737,276;s133_21_2,5,2740,275;s134_21_0,5,2751,280;s135_21_0,4,2758,283;s135_21_1,4,2757,284;s135_21_2,4,2758,282;s139_21_0,3,2813,281;s140_21_0,5,2830,278;s140_21_1,5,2831,277;s141_21_0,3,2838,276;s141_21_1,3,2838,274;s141_21_2,3,2840,276;s143_21_0,4,2863,280;s143_21_1,4,2862,279;s143_21_2,4,2865,279;s148_21_0,4,2928,279;s149_21_0,3,2946,282;s149_21_1,3,2947,280;s151_21_0,4,2967,281;s151_21_1,4,2969,280;s14_22_0,1,1192,293;s14_22_1,1,1194,293;s14_22_2,1,1191,294;s16_22_0,2,1216,292;s134_22_0,5,2750,293;s134_22_1,5,2749,292;s134_22_2,5,2752,293;s137_22_0,5,2785,294;s137_22_1,5,2786,293;s138_22_0,5,2804,294;s138_22_1,5,2803,295;s142_22_0,5,2853,293;s146_22_0,5,2901,296;s146_22_1,5,2900,295;s146_22_2,5,2903,297;s147_22_0,5,2918,294;s148_22_0,3,2932,289;s130_23_0,5,2700,309;s131_23_0,5,2708,307;s131_23_1,5,2706,306;s132_23_0,3,2722,308;s132_23_1,3,2721,306;s146_23_0,3,2908,304;s149_23_0,5,2944,308;s149_23_1,5,2943,309;s149_23_2,5,2944,306;s150_23_0,4,2956,308;s151_23_0,4,2969,305;s151_23_1,4,2971,306;s131_24_0,4,2708,321;s132_24_0,5,2722,321;s133_24_0,5,2739,322;s133_24_1,5,2740,320;s138_24_0,5,2802,317;s141_24_0,5,2843,316;s141_24_1,5,2841,316;s141_24_2,5,2844,315;s146_24_0,5,2902,322;s56_25_0,7,1738,333;s67_25_0,8,1874,333;s67_25_1,8,1876,332;s67_25_2,8,1874,335;s68_25_0,7,1887,331;s68_25_1,7,1888,330;s70_25_0,7,1914,332;s70_25_1,7,1913,332;s70_25_2,7,1915,330;s71_25_0,7,1932,333;s71_25_1,7,1930,333;s72_25_0,7,1943,333;s73_25_0,1,1953,333;s74_25_0,7,1971,333;s131_25_0,4,2710,332;s131_25_1,4,2710,334;s131_25_2,4,2708,331;s132_25_0,5,2723,332;s132_25_1,5,2721,333;s136_25_0,5,2771,332;s136_25_1,5,2773,332;s137_25_0,4,2784,335;s139_25_0,3,2813,333;s139_25_1,3,2811,332;s139_25_2,3,2815,332;s141_25_0,3,2836,333;s142_25_0,5,2852,328;s142_25_1,5,2854,328;s148_25_0,5,2930,334;s56_26_0,7,1734,347;s56_26_1,7,1732,347;s56_26_2,7,1735,346;s67_26_0,7,1874,342;s71_26_0,8,1926,344;s72_26_0,8,1944,348;s73_26_0,7,1956,344;s73_26_1,7,1956,342;s73_26_2,7,1957,345;s76_26_0,9,1995,346;s77_26_0,9,2005,344;s133_26_0,4,2739,347;s133_26_1,4,2737,346;s135_26_0,5,2759,348;s135_26_1,5,2761,348;s135_26_2,5,2757,349;s136_26_0,5,2771,346;s137_26_0,5,2791,345;s137_26_1,5,2790,344;s139_26_0,4,2817,345;s140_26_0,5,2825,341;s140_26_1,5,2825,342;s140_26_2,5,2823,340;s141_26_0,3,2842,346;s143_26_0,5,2868,345;s53_27_0,10,1698,358;s53_27_1,10,1697,357;s53_27_2,10,1700,358;s54_27_0,7,1709,359;s66_27_0,8,1865,360;s66_27_1,8,1866,360;s68_27_0,7,1893,359;s68_27_1,7,1892,360;s69_27_0,7,1902,355;s69_27_1,7,1904,356;s72_27_0,7,1943,359;s73_27_0,7,1957,359;s75_27_0,9,1981,358;s75_27_1,9,1981,360;s75_27_2,9,1980,357;s78_27_0,7,2020,360;s78_27_1,7,2020,359;s78_27_2,7,2021,361;s115_27_0,11,2501,357;s131_27_0,5,2711,361;s131_27_1,5,2711,359;s133_27_0,5,2733,359;s133_27_1,5,2733,360;s133_27_2,5,2733,357;s134_27_0,3,2745,354;s134_27_1,3,2746,353;s135_27_0,4,2764,358;s139_27_0,5,2816,359;s139_27_1,5,2815,357;s142_27_0,5,2851,360;s146_27_0,5,2901,358;s146_27_1,5,2903,357;s147_27_0,5,2921,356;s147_27_1,5,2919,356;s147_27_2,5,2922,355;s148_27_0,5,2931,360;s29_28_0,12,1380,374;s29_28_1,12,1379,372;s29_28_2,12,1382,374;s32_28_0,13,1424,373;s52_28_0,10,1685,373;s52_28_1,10,1685,374;s53_28_0,10,1697,372;s56_28_0,7,1738,372;s60_28_0,7,1788,372;s60_28_1,7,1786,373;s65_28_0,7,1850,370;s66_28_0,7,1868,372;s67_28_0,1,1881,374;s67_28_1,1,1879,374;s71_28_0,1,1928,370;s71_28_1,1,1930,371;s71_28_2,1,1926,371;s75_28_0,9,1982,368;s75_28_1,9,1984,368;s75_28_2,9,1980,368;s77_28_0,7,2004,371;s77_28_1,7,2002,372;s79_28_0,9,2032,370;s79_28_1,9,2034,371;s131_28_0,5,2711,373;s131_28_1,5,2712,374;s134_28_0,3,2745,370;s134_28_1,3,2747,369;s138_28_0,5,2802,372;s143_28_0,5,2865,370;s144_28_0,5,2876,374;s144_28_1,5,2877,373;s145_28_0,3,2891,370;s148_28_0,5,2929,373;s22_29_0,13,1289,386;s22_29_1,13,1289,387;s23_29_0,14,1309,387;s23_29_1,14,1308,386;s25_29_0,14,1333,381;s25_29_1,14,1334,382;s27_29_0,13,1355,387;s27_29_1,13,1356,385;s27_29_2,13,1357,388;s28_29_0,9,1374,384;s28_29_1,9,1375,383;s29_29_0,13,1381,381;s29_29_1,13,1380,383;s29_29_2,13,1380,380;s31_29_0,12,1409,381;s55_29_0,7,1720,381;s58_29_0,7,1764,380;s58_29_1,7,1763,379;s64_29_0,7,1838,386;s64_29_1,7,1838,387;s64_29_2,7,1836,385;s65_29_0,1,1853,385;s65_29_1,1,1855,386;s66_29_0,7,1867,380;s66_29_1,7,1867,382;s66_29_2,7,1866,379;s70_29_0,7,1917,387;s70_29_1,7,1919,387;s77_29_0,7,2004,384;s92_29_0,15,2206,386;s92_29_1,15,2208,387;s92_29_2,15,2204,387;s93_29_0,14,2212,387;s95_29_0,15,2239,386;s95_29_1,15,2240,388;s96_29_0,14,2256,385;s97_29_0,9,2269,381;s110_29_0,11,2440,385;s111_29_0,16,2453,383;s112_29_0,16,2466,386;s113_29_0,16,2475,384;s113_29_1,16,2473,383;s113_29_2,16,2477,383;s138_29_0,3,2799,381;s140_29_0,5,2829,385;s140_29_1,5,2831,384;s140_29_2,5,2829,386;s141_29_0,4,2841,386;s143_29_0,5,2863,384;s145_29_0,4,2890,383;s17_30_0,14,1227,398;s20_30_0,13,1266,397;s20_30_1,13,1264,398;s23_30_0,13,1307,399;s27_30_0,9,1357,398;s28_30_0,12,1371,398;s28_30_1,12,1372,400;s32_30_0,12,1423,395;s32_30_1,12,1424,394;s32_30_2,12,1423,397;s35_30_0,9,1459,395;s49_30_0,10,1646,398;s50_30_0,10,1660,396;s50_30_1,10,1662,395;s51_30_0,10,1668,400;s51_30_1,10,1667,402;s52_30_0,10,1685,399;s53_30_0,7,1694,398;s55_30_0,7,1721,396;s55_30_1,7,1722,394;s59_30_0,10,1771,400;s65_30_0,17,1848,399;s67_30_0,17,1879,398;s70_30_0,8,1920,397;s70_30_1,8,1921,396;s70_30_2,8,1919,399;s71_30_0,1,1928,398;s71_30_1,1,1927,396;s73_30_0,1,1953,395;s73_30_1,1,1953,393;s75_30_0,7,1985,399;s77_30_0,9,2007,399;s77_30_1,9,2005,398;s80_30_0,9,2045,397;s80_30_1,9,2043,396;s80_30_2,9,2047,397;s82_30_0,9,2075,400;s84_30_0,9,2097,396;s84_30_1,9,2098,397;s87_30_0,15,2134,397;s87_30_1,15,2136,397;s87_30_2,15,2133,399;s89_30_0,14,2161,397;s89_30_1,14,2159,398;s89_30_2,14,2161,396;s90_30_0,9,2173,398;s90_30_1,9,2175,399;s90_30_2,9,2172,399;s91_30_0,14,2193,393;s91_30_1,14,2193,391;s91_30_2,14,2195,394;s92_30_0,14,2204,394;s92_30_1,14,2203,393;s92_30_2,14,2205,395;s93_30_0,9,2219,398;s93_30_1,9,2220,398;s93_30_2,9,2217,399;s96_30_0,9,2254,400;s97_30_0,15,2267,399;s97_30_1,15,2266,398;s98_30_0,15,2284,398;s98_30_1,15,2283,397;s99_30_0,9,2293,399;s99_30_1,9,2294,398;s111_30_0,16,2446,399;s111_30_1,16,2448,399;s111_30_2,16,2445,401;s112_30_0,11,2462,396;s112_30_1,11,2461,396;s113_30_0,11,2478,398;s117_30_0,16,2531,400;s131_30_0,5,2713,399;s131_30_1,5,2714,400;s134_30_0,5,2751,400;s134_30_1,5,2749,399;s134_30_2,5,2752,400;s140_30_0,3,2825,393;s140_30_1,3,2827,393;s141_30_0,3,2838,394;s144_30_0,3,2880,396;s144_30_1,3,2879,394;s144_30_2,3,2881,397;s145_30_0,5,2888,400;s145_30_1,5,2890,400;s16_31_0,13,1218,409;s17_31_0,15,1229,412;s17_31_1,15,1227,412;s19_31_0,14,1250,408;s21_31_0,15,1278,413;s23_31_0,14,1305,413;s23_31_1,14,1305,411;s23_31_2,14,1307,414;s25_31_0,15,1332,410;s25_31_1,15,1331,408;s25_31_2,15,1334,410;s27_31_0,12,1358,406;s27_31_1,12,1357,404;s29_31_0,12,1382,406;s29_31_1,12,1381,407;s33_31_0,12,1432,408;s34_31_0,13,1449,410;s34_31_1,13,1447,409;s48_31_0,10,1634,410;s49_31_0,10,1644,412;s50_31_0,10,1656,412;s50_31_1,10,1657,412;s51_31_0,10,1672,410;s51_31_1,10,1674,410;s51_31_2,10,1671,411;s60_31_0,8,1787,410;s60_31_1,8,1786,408;s60_31_2,8,1788,411;s66_31_0,8,1867,413;s66_31_1,8,1866,414;s71_31_0,1,1931,411;s71_31_1,1,1933,412;s71_31_2,1,1930,412;s75_31_0,7,1982,411;s77_31_0,9,2005,410;s77_31_1,9,2003,409;s82_31_0,7,2076,408;s82_31_1,7,2075,407;s83_31_0,7,2087,411;s83_31_1,7,2085,411;s88_31_0,15,2152,410;s91_31_0,15,2192,408;s91_31_1,15,2190,407;s94_31_0,15,2232,408;s95_31_0,14,2245,410;s99_31_0,15,2293,411;s112_31_0,16,2464,411;s112_31_1,16,2462,411;s115_31_0,11,2499,407;s131_31_0,4,2712,407;s133_31_0,5,2737,411;s133_31_1,5,2735,411;s133_31_2,5,2737,409;s134_31_0,3,2750,412;s135_31_0,4,2760,406;s135_31_1,4,2761,407;s137_31_0,4,2787,409;s139_31_0,5,2812,408;s139_31_1,5,2813,409;s142_31_0,3,2850,412;s144_31_0,5,2882,407;s145_31_0,3,2893,412;s16_32_0,13,1216,425;s17_32_0,14,1226,424;s17_32_1,14,1224,423;s18_32_0,13,1237,425;s21_32_0,13,1283,422;s24_32_0,15,1315,424;s24_32_1,15,1315,425;s24_32_2,15,1313,423;s27_32_0,13,1361,425;s28_32_0,12,1374,423;s29_32_0,9,1380,424;s29_32_1,9,1381,425;s31_32_0,9,1410,424;s32_32_0,12,1426,422;s36_32_0,9,1472,422;s36_32_1,9,1474,422;s36_32_2,9,1471,424;s46_32_0,1,1607,426;s46_32_1,1,1605,426;s47_32_0,10,1619,421;s48_32_0,10,1628,425;s48_32_1,10,1626,426;s48_32_2,10,1627,424;s49_32_0,10,1646,424;s50_32_0,7,1653,422;s50_32_1,7,1653,421;s52_32_0,10,1682,424;s52_32_1,10,1683,422;s52_32_2,10,1682,425;s54_32_0,10,1709,426;s61_32_0,8,1798,419;s61_32_1,8,1797,417;s67_32_0,18,1875,425;s68_32_0,17,1893,425;s68_32_1,17,1892,426;s68_32_2,17,1893,424;s70_32_0,1,1916,422;s70_32_1,1,1918,423;s74_32_0,7,1965,425;s75_32_0,7,1981,424;s76_32_0,7,1992,424;s77_32_0,9,2010,423;s78_32_0,7,2023,421;s78_32_1,7,2021,422;s84_32_0,9,2097,424;s85_32_0,7,2115,422;s85_32_1,7,2114,421;s85_32_2,7,2117,422;s86_32_0,15,2128,424;s86_32_1,15,2129,425;s87_32_0,9,2140,426;s90_32_0,9,2179,422;s90_32_1,9,2177,422;s92_32_0,9,2206,424;s94_32_0,9,2229,425;s96_32_0,15,2252,423;s96_32_1,15,2253,421;s113_32_0,11,2477,423;s113_32_1,11,2478,422;s114_32_0,16,2491,424;s114_32_1,16,2492,425;s125_32_0,16,2631,425;s125_32_1,16,2631,424;s126_32_0,16,2646,424;s128_32_0,1,2673,425;s128_32_1,1,2672,424;s142_32_0,4,2853,423;s142_32_1,4,2851,423;s24_33_0,19,1318,433;s28_33_0,20,1370,438;s29_33_0,12,1383,434;s30_33_0,20,1397,439;s32_33_0,9,1422,435;s32_33_1,9,1423,436;s33_33_0,12,1437,438;s33_33_1,12,1438,440;s35_33_0,9,1460,436;s48_33_0,7,1628,439;s48_33_1,7,1630,440;s48_33_2,7,1626,439;s51_33_0,7,1672,438;s54_33_0,10,1711,439;s54_33_1,10,1713,438;s67_33_0,18,1877,436;s68_33_0,17,1891,432;s72_33_0,8,1941,436;s75_33_0,9,1985,436;s80_33_0,9,2045,438;s83_33_0,7,2084,438;s88_33_0,21,2151,439;s89_33_0,15,2161,435;s89_33_1,15,2159,435;s92_33_0,14,2203,434;s92_33_1,14,2202,433;s92_33_2,14,2205,434;s95_33_0,9,2241,435;s98_33_0,14,2282,437;s113_33_0,11,2479,432;s123_33_0,1,2606,438;s128_33_0,1,2671,433;s128_33_1,1,2673,433;s129_33_0,16,2686,434;s15_34_0,13,1200,451;s17_34_0,14,1227,449;s21_34_0,22,1276,452;s22_34_0,19,1290,449;s23_34_0,19,1306,451;s24_34_0,23,1316,451;s24_34_1,23,1318,452;s27_34_0,24,1357,451;s28_34_0,23,1373,451;s29_34_0,23,1382,452;s29_34_1,23,1382,454;s31_34_0,12,1406,449;s34_34_0,12,1448,448;s34_34_1,12,1449,447;s34_34_2,12,1449,450;s50_34_0,1,1654,452;s50_34_1,1,1655,453;s51_34_0,7,1673,449;s51_34_1,7,1671,448;s51_34_2,7,1675,448;s53_34_0,7,1694,448;s53_34_1,7,1695,449;s53_34_2,7,1692,448;s54_34_0,10,1711,449;s54_34_1,10,1709,449;s54_34_2,10,1712,447;s70_34_0,8,1913,452;s70_34_1,8,1914,453;s71_34_0,1,1928,449;s71_34_1,1,1926,450;s71_34_2,1,1929,448;s73_34_0,8,1956,445;s73_34_1,8,1956,443;s73_34_2,8,1958,446;s77_34_0,7,2005,449;s77_34_1,7,2004,447;s79_34_0,9,2035,451;s79_34_1,9,2034,450;s83_34_0,7,2087,449;s83_34_1,7,2086,448;s85_34_0,25,2112,450;s85_34_1,25,2113,451;s87_34_0,21,2140,449;s88_34_0,9,2148,450;s88_34_1,9,2149,449;s89_34_0,21,2162,451;s89_34_1,21,2160,452;s89_34_2,21,2163,450;s92_34_0,9,2204,451;s92_34_1,9,2206,452;s93_34_0,21,2216,450;s93_34_1,21,2218,451;s98_34_0,21,2283,451;s98_34_1,21,2281,451;s126_34_0,16,2645,450;s126_34_1,16,2645,448;s13_35_0,14,1178,462;s37_35_0,12,1490,462;s37_35_1,12,1489,463;s38_35_0,9,1498,463;s38_35_1,9,1497,462;s38_35_2,9,1499,464;s46_35_0,1,1607,464;s46_35_1,1,1608,465;s51_35_0,7,1672,460;s54_35_0,17,1712,464;s67_35_0,8,1876,464;s67_35_1,8,1874,464;s70_35_0,7,1914,461;s70_35_1,7,1914,462;s73_35_0,7,1955,460;s73_35_1,7,1957,460;s77_35_0,7,2008,461;s78_35_0,9,2018,462;s78_35_1,9,2018,463;s80_35_0,7,2047,458;s80_35_1,7,2047,456;s80_35_2,7,2049,458;s83_35_0,7,2086,459;s86_35_0,19,2122,461;s86_35_1,19,2120,461;s87_35_0,22,2140,462;s87_35_1,22,2142,462;s88_35_0,19,2153,462;s88_35_1,19,2154,460;s88_35_2,19,2154,463;s90_35_0,22,2178,464;s90_35_1,22,2179,465;s90_35_2,22,2176,464;s93_35_0,19,2219,460;s93_35_1,19,2219,462;s97_35_0,19,2264,463;s97_35_1,19,2265,464;s100_35_0,21,2305,464;s101_35_0,9,2323,462;s101_35_1,9,2324,461;s101_35_2,9,2324,464;s14_36_0,13,1189,476;s14_36_1,13,1187,476;s14_36_2,13,1190,475;s16_36_0,14,1218,478;s33_36_0,12,1439,475;s33_36_1,12,1438,474;s48_36_0,7,1630,474;s48_36_1,7,1628,473;s52_36_0,8,1683,475;s54_36_0,17,1707,476;s55_36_0,17,1722,478;s55_36_1,17,1723,479;s67_36_0,18,1878,477;s72_36_0,8,1946,478;s72_36_1,8,1945,479;s74_36_0,1,1965,478;s74_36_1,1,1963,478;s75_36_0,8,1978,476;s76_36_0,7,1995,474;s76_36_1,7,1995,475;s76_36_2,7,1995,472;s79_36_0,9,2033,476;s83_36_0,22,2086,473;s83_36_1,22,2086,472;s83_36_2,22,2087,474;s99_36_0,19,2290,476;s99_36_1,19,2292,477;s102_36_0,15,2332,474;s102_36_1,15,2330,475;s102_36_2,15,2333,472;s123_36_0,16,2608,477;s124_36_0,16,2619,476;s124_36_1,16,2621,477;s125_36_0,1,2629,475;s125_36_1,1,2631,476;s129_36_0,16,2687,478;s14_37_0,15,1189,490;s14_37_1,15,1187,489;s15_37_0,14,1199,491;s15_37_1,14,1198,493;s16_37_0,14,1212,490;s18_37_0,21,1239,488;s18_37_1,21,1241,488;s18_37_2,21,1239,490;s34_37_0,12,1448,485;s34_37_1,12,1450,486;s36_37_0,12,1477,487;s39_37_0,13,1516,487;s39_37_1,13,1516,489;s39_37_2,13,1515,486;s45_37_0,8,1589,487;s46_37_0,8,1605,488;s47_37_0,1,1618,486;s47_37_1,1,1617,485;s52_37_0,7,1685,490;s75_37_0,1,1985,490;s75_37_1,1,1987,490;s75_37_2,1,1984,491;s76_37_0,7,1997,485;s83_37_0,24,2085,487;s83_37_1,24,2087,487;s102_37_0,9,2336,488;s102_37_1,9,2337,488;s102_37_2,9,2334,489;s112_37_0,26,2462,490;s112_37_1,26,2460,490;s115_37_0,26,2499,484;s116_37_0,10,2511,490;s116_37_1,10,2509,490;s118_37_0,26,2543,490;s118_37_1,26,2542,489;s125_37_0,1,2631,488;s125_37_1,1,2633,489;s12_38_0,13,1161,503;s12_38_1,13,1159,503;s12_38_2,13,1162,501;s14_38_0,15,1187,503;s14_38_1,15,1185,502;s15_38_0,13,1198,503;s15_38_1,13,1197,505;s33_38_0,12,1436,502;s33_38_1,12,1434,501;s34_38_0,9,1448,504;s35_38_0,12,1464,501;s35_38_1,12,1463,502;s35_38_2,12,1465,499;s36_38_0,9,1472,502;s36_38_1,9,1474,501;s37_38_0,12,1489,500;s37_38_1,12,1487,500;s37_38_2,12,1491,499;s48_38_0,7,1627,502;s48_38_1,7,1625,503;s49_38_0,8,1643,503;s50_38_0,1,1656,499;s50_38_1,1,1658,500;s50_38_2,1,1654,499;s51_38_0,7,1673,501;s52_38_0,7,1683,503;s68_38_0,7,1890,504;s68_38_1,7,1892,503;s68_38_2,7,1889,505;s72_38_0,7,1946,500;s72_38_1,7,1945,502;s72_38_2,7,1944,499;s73_38_0,7,1955,500;s73_38_1,7,1955,498;s77_38_0,8,2009,501;s77_38_1,8,2007,500;s78_38_0,9,2019,501;s78_38_1,9,2019,502;s79_38_0,15,2032,501;s79_38_1,15,2033,500;s80_38_0,14,2047,504;s81_38_0,14,2058,501;s81_38_1,14,2057,500;s101_38_0,15,2320,500;s104_38_0,14,2355,502;s104_38_1,14,2357,503;s104_38_2,14,2353,503;s105_38_0,14,2371,502;s123_38_0,16,2605,502;s127_38_0,1,2660,500;s127_38_1,1,2661,501;s128_38_0,16,2672,503;s128_38_1,16,2670,504;s129_38_0,16,2686,502;s129_38_1,16,2688,503;s14_39_0,14,1192,510;s35_39_0,9,1458,517;s35_39_1,9,1458,519;s36_39_0,12,1475,516;s38_39_0,12,1498,515;s38_39_1,12,1499,514;s39_39_0,12,1512,513;s46_39_0,7,1607,515;s47_39_0,7,1620,517;s48_39_0,1,1632,514;s48_39_1,1,1634,514;s48_39_2,1,1631,515;s50_39_0,7,1653,517;s53_39_0,7,1696,515;s55_39_0,8,1719,517;s71_39_0,1,1930,517;s74_39_0,7,1970,516;s74_39_1,7,1971,517;s76_39_0,1,1991,514;s83_39_0,19,2088,513;s104_39_0,15,2360,515;s104_39_1,15,2359,514;s11_40_0,12,1153,528;s11_40_1,12,1153,527;s11_40_2,12,1154,530;s12_40_0,12,1160,528;s15_40_0,9,1204,528;s15_40_1,9,1202,527;s15_40_2,9,1206,528;s16_40_0,9,1211,529;s17_40_0,13,1226,528;s31_40_0,23,1412,523;s37_40_0,12,1488,526;s45_40_0,8,1595,529;s49_40_0,7,1645,530;s52_40_0,8,1682,527;s52_40_1,8,1684,527;s54_40_0,17,1706,530;s54_40_1,17,1708,529;s54_40_2,17,1706,532;s67_40_0,18,1877,529;s67_40_1,18,1875,530;s69_40_0,1,1907,529;s70_40_0,8,1920,524;s72_40_0,1,1945,525;s75_40_0,8,1985,530;s75_40_1,8,1985,528;s76_40_0,7,1997,530;s81_40_0,14,2059,526;s81_40_1,14,2059,524;s81_40_2,14,2060,527;s99_40_0,19,2291,527;s99_40_1,19,2293,526;s101_40_0,15,2323,526;s12_41_0,13,1161,543;s17_41_0,9,1225,541;s31_41_0,24,1410,541;s31_41_1,24,1412,541;s32_41_0,20,1419,540;s32_41_1,20,1421,539;s37_41_0,12,1489,540;s38_41_0,9,1504,541;s38_41_1,9,1506,540;s46_41_0,1,1608,543;s49_41_0,1,1647,542;s49_41_1,1,1646,541;s51_41_0,8,1669,539;s51_41_1,8,1669,541;s52_41_0,7,1685,542;s52_41_1,7,1687,542;s52_41_2,7,1683,543;s59_41_0,17,1771,541;s59_41_1,17,1773,540;s61_41_0,18,1796,542;s61_41_1,18,1795,540;s61_41_2,18,1798,542;s62_41_0,18,1813,541;s65_41_0,17,1852,539;s71_41_0,1,1931,539;s75_41_0,7,1984,536;s78_41_0,8,2017,539;s78_41_1,8,2018,537;s78_41_2,8,2017,540;s79_41_0,14,2036,541;s79_41_1,14,2036,542;s80_41_0,9,2045,543;s83_41_0,22,2088,537;s102_41_0,14,2333,541;s102_41_1,14,2332,542;s104_41_0,15,2359,541;s104_41_1,15,2357,542;s12_42_0,9,1163,553;s12_42_1,9,1164,554;s15_42_0,13,1199,554;s18_42_0,24,1240,554;s34_42_0,25,1446,553;s35_42_0,25,1459,555;s35_42_1,25,1458,556;s36_42_0,12,1472,549;s47_42_0,8,1618,555;s48_42_0,7,1632,554;s48_42_1,7,1634,553;s50_42_0,8,1654,555;s52_42_0,1,1683,553;s52_42_1,1,1685,554;s53_42_0,8,1695,555;s55_42_0,7,1721,549;s55_42_1,7,1721,550;s56_42_0,17,1735,554;s56_42_1,17,1737,554;s56_42_2,17,1734,555;s61_42_0,17,1798,553;s61_42_1,17,1798,552;s61_42_2,17,1799,554;s73_42_0,1,1955,550;s74_42_0,2,1967,556;s74_42_1,2,1969,555;s75_42_0,8,1984,554;s76_42_0,1,1993,552;s76_42_1,1,1994,550;s76_42_2,1,1993,553;s79_42_0,14,2034,554;s84_42_0,19,2095,556;s84_42_1,19,2096,554;s84_42_2,19,2095,557;s100_42_0,25,2308,555;s102_42_0,9,2332,552;s104_42_0,9,2360,553;s104_42_1,9,2360,554;s13_43_0,12,1179,565;s13_43_1,12,1178,564;s17_43_0,13,1224,567;s18_43_0,12,1244,567;s33_43_0,27,1435,562;s33_43_1,27,1435,560;s34_43_0,25,1449,567;s36_43_0,25,1477,568;s36_43_1,25,1478,566;s37_43_0,12,1488,566;s38_43_0,13,1500,569;s38_43_1,13,1502,569;s46_43_0,7,1606,569;s46_43_1,7,1608,569;s49_43_0,8,1643,566;s49_43_1,8,1641,565;s49_43_2,8,1645,565;s52_43_0,7,1685,567;s60_43_0,17,1783,562;s65_43_0,1,1850,566;s66_43_0,17,1863,564;s66_43_1,17,1864,564;s67_43_0,8,1875,569;s67_43_1,8,1873,569;s68_43_0,7,1887,562;s68_43_1,7,1886,561;s68_43_2,7,1889,562;s69_43_0,7,1903,569;s70_43_0,1,1919,565;s70_43_1,1,1921,566;s73_43_0,1,1958,564;s74_43_0,1,1970,565;s74_43_1,1,1968,564;s74_43_2,1,1971,565;s75_43_0,1,1982,568;s75_43_1,1,1982,570;s77_43_0,8,2005,567;s78_43_0,8,2022,566;s80_43_0,15,2046,562;s80_43_1,15,2044,562;s80_43_2,15,2046,560;s81_43_0,9,2062,566;s83_43_0,19,2088,562;s83_43_1,19,2086,561;s84_43_0,22,2096,567;s100_43_0,21,2304,568;s100_43_1,21,2302,567;s100_43_2,21,2305,566;s15_44_0,12,1202,581;s17_44_0,12,1225,578;s17_44_1,12,1226,577;s19_44_0,24,1254,578;s27_44_0,19,1354,579;s27_44_1,19,1356,579;s28_44_0,19,1369,581;s28_44_1,19,1368,580;s28_44_2,19,1371,581;s30_44_0,28,1400,578;s30_44_1,28,1402,578;s30_44_2,28,1399,580;s36_44_0,27,1475,582;s36_44_1,27,1477,582;s36_44_2,27,1474,583;s37_44_0,27,1490,581;s47_44_0,7,1616,576;s47_44_1,7,1618,576;s48_44_0,8,1628,579;s50_44_0,7,1653,582;s50_44_1,7,1651,583;s51_44_0,1,1672,580;s53_44_0,8,1699,578;s53_44_1,8,1700,576;s54_44_0,7,1706,577;s59_44_0,1,1770,578;s59_44_1,1,1768,579;s59_44_2,1,1771,577;s63_44_0,7,1829,581;s64_44_0,7,1839,580;s64_44_1,7,1840,580;s64_44_2,7,1838,582;s66_44_0,7,1866,575;s66_44_1,7,1865,573;s66_44_2,7,1868,576;s68_44_0,1,1892,578;s68_44_1,1,1894,578;s68_44_2,1,1891,580;s69_44_0,1,1902,582;s69_44_1,1,1904,583;s69_44_2,1,1901,582;s73_44_0,8,1957,581;s75_44_0,1,1979,579;s75_44_1,1,1981,580;s81_44_0,15,2058,576;s81_44_1,15,2059,574;s81_44_2,15,2058,577;s101_44_0,14,2320,576;s101_44_1,14,2319,575;s101_44_2,14,2322,576;s13_45_0,13,1178,590;s13_45_1,13,1178,592;s13_45_2,13,1176,590;s15_45_0,13,1199,588;s15_45_1,13,1197,588;s15_45_2,13,1200,587;s16_45_0,12,1211,592;s16_45_1,12,1212,591;s17_45_0,12,1225,592;s17_45_1,12,1224,593;s18_45_0,24,1241,594;s20_45_0,24,1268,592;s20_45_1,24,1267,590;s21_45_0,20,1280,593;s22_45_0,19,1294,592;s22_45_1,19,1293,590;s22_45_2,19,1295,593;s24_45_0,12,1319,593;s24_45_1,12,1317,594;s24_45_2,12,1319,591;s32_45_0,29,1420,592;s36_45_0,27,1472,592;s36_45_1,27,1472,594;s48_45_0,1,1628,592;s48_45_1,1,1627,590;s49_45_0,8,1641,593;s51_45_0,7,1671,592;s51_45_1,7,1673,592;s51_45_2,7,1669,592;s53_45_0,1,1693,589;s53_45_1,1,1695,588;s55_45_0,7,1721,592;s55_45_1,7,1720,591;s55_45_2,7,1722,593;s56_45_0,1,1735,594;s56_45_1,1,1737,594;s62_45_0,1,1809,592;s62_45_1,1,1809,590;s64_45_0,7,1841,595;s64_45_1,7,1842,594;s65_45_0,7,1854,592;s66_45_0,1,1868,593;s66_45_1,1,1866,594;s66_45_2,1,1869,592;s70_45_0,2,1913,595;s70_45_1,2,1915,595;s75_45_0,8,1984,593;s75_45_1,8,1985,592;s75_45_2,8,1984,595;s77_45_0,2,2006,591;s77_45_1,2,2005,590;s80_45_0,14,2047,592;s80_45_1,14,2048,591;s80_45_2,14,2046,593;s82_45_0,25,2069,594;s99_45_0,22,2291,590;s99_45_1,22,2289,591;s99_45_2,22,2292,589;s101_45_0,14,2322,592;s101_45_1,14,2321,594;s104_45_0,14,2362,594;s104_45_1,14,2363,596;s104_45_2,14,2360,594;s14_46_0,9,1186,608;s14_46_1,9,1188,609;s15_46_0,12,1204,605;s16_46_0,12,1211,601;s16_46_1,12,1210,601;s16_46_2,12,1213,601;s20_46_0,12,1267,602;s21_46_0,20,1281,607;s21_46_1,20,1281,606;s23_46_0,20,1304,604;s23_46_1,20,1306,604;s28_46_0,29,1374,606;s29_46_0,25,1380,608;s29_46_1,25,1380,610;s31_46_0,25,1412,605;s31_46_1,25,1411,604;s47_46_0,1,1616,608;s47_46_1,1,1616,609;s49_46_0,7,1643,606;s54_46_0,8,1705,606;s54_46_1,8,1704,605;s54_46_2,8,1706,607;s57_46_0,8,1750,606;s57_46_1,8,1748,606;s58_46_0,7,1763,608;s58_46_1,7,1764,607;s58_46_2,7,1762,609;s59_46_0,8,1771,601;s59_46_1,8,1771,603;s63_46_0,8,1823,601;s63_46_1,8,1822,601;s66_46_0,1,1862,607;s71_46_0,2,1931,601;s71_46_1,2,1930,602;s73_46_0,1,1954,606;s73_46_1,1,1953,607;s73_46_2,1,1955,605;s77_46_0,8,2007,607;s77_46_1,8,2009,606;s77_46_2,8,2007,609;s80_46_0,15,2047,601;s80_46_1,15,2047,603;s81_46_0,15,2057,606;s81_46_1,15,2057,605;s82_46_0,21,2071,607;s83_46_0,22,2089,606;s83_46_1,22,2087,605;s103_46_0,14,2347,606;s103_46_1,14,2348,605;s103_46_2,14,2346,607;s16_47_0,9,1217,618;s18_47_0,12,1242,614;s18_47_1,12,1242,612;s18_47_2,12,1244,615;s23_47_0,13,1306,615;s24_47_0,9,1319,620;s24_47_1,9,1321,620;s26_47_0,12,1342,614;s26_47_1,12,1340,614;s26_47_2,12,1342,612;s29_47_0,25,1384,620;s29_47_1,25,1386,621;s31_47_0,27,1413,618;s37_47_0,25,1485,618;s37_47_1,25,1484,618;s46_47_0,7,1608,614;s47_47_0,8,1614,619;s47_47_1,8,1615,620;s48_47_0,7,1631,619;s50_47_0,8,1657,617;s53_47_0,7,1694,619;s53_47_1,7,1693,621;s53_47_2,7,1694,618;s55_47_0,1,1720,619;s55_47_1,1,1721,617;s56_47_0,1,1735,620;s57_47_0,7,1751,615;s57_47_1,7,1750,617;s59_47_0,1,1777,618;s60_47_0,7,1785,619;s60_47_1,7,1784,620;s60_47_2,7,1783,618;s62_47_0,7,1815,618;s62_47_1,7,1815,620;s64_47_0,7,1840,620;s64_47_1,7,1839,622;s64_47_2,7,1839,619;s67_47_0,1,1878,616;s67_47_1,1,1877,617;s67_47_2,1,1879,614;s68_47_0,8,1891,619;s79_47_0,15,2032,616;s80_47_0,15,2048,619;s80_47_1,15,2047,620;s85_47_0,22,2110,616;s86_47_0,22,2123,619;s87_47_0,19,2134,614;s87_47_1,19,2136,614;s87_47_2,19,2133,616;s91_47_0,22,2186,618;s16_48_0,12,1218,628;s20_48_0,9,1267,627;s21_48_0,12,1282,633;s21_48_1,12,1282,635;s22_48_0,13,1294,634;s22_48_1,13,1294,636;s22_48_2,13,1293,633;s23_48_0,13,1305,629;s24_48_0,13,1320,633;s24_48_1,13,1322,632;s30_48_0,25,1396,633;s30_48_1,25,1395,633;s31_48_0,25,1413,632;s31_48_1,25,1413,631;s41_48_0,9,1536,630;s41_48_1,9,1538,631;s41_48_2,9,1534,630;s43_48_0,7,1562,632;s43_48_1,7,1564,633;s45_48_0,7,1594,634;s45_48_1,7,1596,635;s45_48_2,7,1592,634;s47_48_0,7,1614,631;s49_48_0,7,1642,630;s49_48_1,7,1642,631;s51_48_0,7,1673,628;s51_48_1,7,1671,628;s54_48_0,8,1705,632;s54_48_1,8,1706,633;s55_48_0,7,1720,631;s57_48_0,8,1744,627;s59_48_0,1,1775,633;s59_48_1,1,1776,635;s60_48_0,1,1785,630;s60_48_1,1,1786,632;s63_48_0,1,1827,627;s69_48_0,1,1907,630;s69_48_1,1,1909,631;s70_48_0,2,1913,632;s70_48_1,2,1912,631;s73_48_0,2,1957,633;s73_48_1,2,1955,633;s73_48_2,2,1958,632;s80_48_0,14,2047,634;s80_48_1,14,2045,633;s83_48_0,9,2083,630;s84_48_0,25,2099,631;s85_48_0,21,2111,627;s85_48_1,21,2111,626;s85_48_2,21,2111,629;s88_48_0,21,2152,634;s88_48_1,21,2153,635;s93_48_0,21,2214,633;s93_48_1,21,2213,635;s93_48_2,21,2212,632;s100_48_0,15,2308,627;s102_48_0,14,2332,634;s102_48_1,14,2334,633;s103_48_0,15,2343,633;s105_48_0,30,2370,633;s114_48_0,10,2492,627;s115_48_0,26,2503,632;s118_48_0,26,2538,631;s118_48_1,26,2537,630;s118_48_2,26,2540,630;s125_48_0,31,2635,633;s128_48_0,6,2669,634;s23_49_0,12,1306,646;s24_49_0,9,1318,647;s25_49_0,12,1328,641;s26_49_0,13,1345,647;s26_49_1,13,1344,647;s27_49_0,13,1354,644;s27_49_1,13,1353,643;s30_49_0,27,1397,643;s30_49_1,27,1395,643;s32_49_0,25,1421,646;s32_49_1,25,1422,647;s33_49_0,27,1434,644;s35_49_0,27,1465,647;s35_49_1,27,1463,648;s44_49_0,7,1578,642;s44_49_1,7,1576,643;s58_49_0,8,1757,647;s58_49_1,8,1757,645;s62_49_0,7,1815,643;s62_49_1,7,1814,641;s64_49_0,7,1838,646;s64_49_1,7,1839,645;s66_49_0,1,1861,641;s71_49_0,2,1928,644;s72_49_0,2,1944,646;s78_49_0,2,2020,640;s82_49_0,15,2075,643;s82_49_1,15,2077,643;s83_49_0,15,2089,645;s83_49_1,15,2091,645;s84_49_0,21,2099,641;s84_49_1,21,2099,642;s88_49_0,25,2152,643;s88_49_1,25,2153,643;s89_49_0,15,2161,645;s91_49_0,9,2186,643;s93_49_0,9,2218,645;s95_49_0,9,2238,644;s95_49_1,9,2240,644;s95_49_2,9,2237,645;s96_49_0,30,2253,646;s100_49_0,30,2307,647;s100_49_1,30,2308,645;s100_49_2,30,2308,648;s114_49_0,26,2491,645;s123_49_0,31,2605,645;s127_49_0,6,2655,640;s127_49_1,6,2656,639;s19_50_0,9,1251,654;s20_50_0,12,1270,658;s24_50_0,9,1316,654;s24_50_1,9,1316,655;s24_50_2,9,1315,653;s25_50_0,9,1328,654;s27_50_0,9,1354,660;s32_50_0,27,1424,660;s32_50_1,27,1425,658;s33_50_0,25,1436,655;s33_50_1,25,1434,655;s33_50_2,25,1438,654;s60_50_0,8,1786,655;s60_50_1,8,1786,654;s68_50_0,1,1890,656;s71_50_0,8,1926,657;s71_50_1,8,1924,657;s74_50_0,2,1965,657;s75_50_0,8,1983,658;s78_50_0,8,2017,660;s79_50_0,9,2031,657;s79_50_1,9,2030,658;s79_50_2,9,2031,655;s80_50_0,14,2048,659;s80_50_1,14,2049,658;s81_50_0,15,2062,653;s81_50_1,15,2063,654;s83_50_0,9,2087,656;s83_50_1,9,2088,657;s84_50_0,9,2102,653;s84_50_1,9,2101,654;s84_50_2,9,2102,651;s92_50_0,9,2199,654;s98_50_0,30,2277,659;s98_50_1,30,2278,661;s100_50_0,14,2303,659;s100_50_1,14,2301,659;s102_50_0,15,2335,654;s102_50_1,15,2334,655;s105_50_0,30,2369,655;s114_50_0,16,2485,656;s114_50_1,16,2484,655;s114_50_2,16,2487,656;s123_50_0,31,2609,660;s124_50_0,6,2622,660;s124_50_1,6,2624,660;s126_50_0,6,2647,659;s126_50_1,6,2645,659;s20_51_0,13,1269,671;s66_51_0,8,1865,669;s66_51_1,8,1865,670;s71_51_0,1,1932,666;s71_51_1,1,1934,666;s72_51_0,8,1940,667;s72_51_1,8,1940,665;s77_51_0,2,2010,672;s77_51_1,2,2008,672;s78_51_0,8,2023,667;s81_51_0,9,2061,668;s83_51_0,15,2087,671;s84_51_0,9,2102,669;s87_51_0,9,2137,670;s87_51_1,9,2137,669;s87_51_2,9,2138,672;s88_51_0,14,2148,672;s88_51_1,14,2149,673;s90_51_0,15,2179,671;s94_51_0,9,2228,666;s94_51_1,9,2228,665;s95_51_0,15,2244,669;s95_51_1,15,2243,668;s95_51_2,15,2245,670;s97_51_0,14,2271,666;s98_51_0,15,2277,672;s101_51_0,14,2318,667;s103_51_0,30,2347,666;s103_51_1,30,2345,664;s108_51_0,10,2413,671;s108_51_1,10,2414,670;s128_51_0,6,2667,666;s128_51_1,6,2667,665;s21_52_0,12,1283,685;s21_52_1,12,1283,683;s21_52_2,12,1284,686;s24_52_0,13,1315,679;s24_52_1,13,1313,680;s25_52_0,12,1329,683;s47_52_0,28,1615,685;s47_52_1,28,1616,684;s76_52_0,1,1995,682;s76_52_1,1,1996,681;s76_52_2,1,1996,684;s83_52_0,9,2089,681;s87_52_0,9,2139,685;s87_52_1,9,2137,685;s87_52_2,9,2140,683;s95_52_0,9,2243,684;s96_52_0,15,2253,683;s96_52_1,15,2251,684;s99_52_0,14,2296,684;s99_52_1,14,2295,683;s99_52_2,14,2298,685;s100_52_0,15,2305,685;s101_52_0,15,2321,685;s101_52_1,15,2321,687;s104_52_0,15,2360,685;s105_52_0,9,2375,683;s105_52_1,9,2374,682;s107_52_0,9,2394,685;s107_52_1,9,2392,685;s107_52_2,9,2395,684;s108_52_0,16,2409,679;s108_52_1,16,2407,679;s108_52_2,16,2409,677;s109_52_0,10,2427,682;s110_52_0,16,2435,685;s115_52_0,16,2501,685;s115_52_1,16,2500,684;s115_52_2,16,2503,685;s127_52_0,6,2658,679;s127_52_1,6,2657,680;s127_52_2,6,2658,677;s26_53_0,9,1344,697;s26_53_1,9,1342,697;s26_53_2,9,1346,697;s27_53_0,12,1357,697;s27_53_1,12,1356,695;s46_53_0,28,1608,698;s47_53_0,27,1620,696;s48_53_0,28,1631,698;s48_53_1,28,1632,700;s50_53_0,27,1656,696;s51_53_0,27,1666,696;s51_53_1,27,1666,697;s54_53_0,1,1711,698;s54_53_1,1,1710,699;s78_53_0,9,2020,694;s79_53_0,8,2031,696;s79_53_1,8,2030,697;s85_53_0,15,2110,695;s103_53_0,15,2348,698;s103_53_1,15,2350,699;s103_53_2,15,2346,698;s104_53_0,25,2362,699;s105_53_0,25,2369,697;s105_53_1,25,2368,696;s105_53_2,25,2371,697;s108_53_0,25,2410,697;s108_53_1,25,2408,697;s112_53_0,16,2462,697;s114_53_0,10,2486,698;s116_53_0,9,2515,696;s116_53_1,9,2517,695;s26_54_0,13,1348,708;s27_54_0,9,1356,706;s27_54_1,9,1354,706;s40_54_0,10,1528,710;s42_54_0,10,1553,706;s44_54_0,10,1579,708;s44_54_1,10,1577,708;s47_54_0,28,1619,711;s47_54_1,28,1619,713;s54_54_0,7,1709,711;s59_54_0,32,1776,712;s101_54_0,15,2322,711;s101_54_1,15,2324,710;s101_54_2,15,2322,712;s102_54_0,15,2332,710;s104_54_0,9,2361,708;s106_54_0,9,2384,708;s106_54_1,9,2386,709;s107_54_0,7,2395,710;s107_54_1,7,2396,711;s107_54_2,7,2393,710;s108_54_0,25,2410,706;s109_54_0,7,2426,706;s109_54_1,7,2425,706;s109_54_2,7,2428,705;s110_54_0,9,2435,708;s110_54_1,9,2435,709;s113_54_0,7,2472,708;s114_54_0,7,2485,705;s115_54_0,7,2504,708;s115_54_1,7,2505,707;s117_54_0,10,2530,711;s117_54_1,10,2530,709;s117_54_2,10,2532,712;s118_54_0,10,2543,707;s118_54_1,10,2543,705;s118_54_2,10,2544,708;s119_54_0,9,2550,711;s119_54_1,9,2548,710;s119_54_2,9,2551,710;s37_55_0,10,1485,722;s39_55_0,28,1510,723;s40_55_0,28,1527,723;s40_55_1,28,1528,722;s40_55_2,28,1528,725;s41_55_0,10,1541,718;s41_55_1,10,1540,719;s42_55_0,10,1554,721;s42_55_1,10,1555,720;s43_55_0,28,1566,723;s43_55_1,28,1567,721;s46_55_0,28,1604,718;s48_55_0,28,1633,724;s48_55_1,28,1634,725;s52_55_0,28,1681,725;s52_55_1,28,1679,725;s52_55_2,28,1682,723;s53_55_0,32,1698,719;s54_55_0,32,1710,725;s54_55_1,32,1712,724;s54_55_2,32,1709,726;s56_55_0,27,1733,725;s57_55_0,32,1749,722;s57_55_1,32,1750,721;s57_55_2,32,1748,723;s59_55_0,27,1776,723;s63_55_0,27,1829,722;s63_55_1,27,1831,722;s64_55_0,29,1839,718;s64_55_1,29,1841,718;s65_55_0,29,1851,723;s65_55_1,29,1852,722;s66_55_0,12,1865,724;s71_55_0,12,1928,723;s75_55_0,33,1981,725;s75_55_1,33,1983,725;s101_55_0,34,2320,724;s101_55_1,34,2318,723;s104_55_0,25,2358,725;s106_55_0,7,2381,723;s106_55_1,7,2381,724;s107_55_0,7,2395,724;s107_55_1,7,2395,726;s109_55_0,7,2425,718;s110_55_0,25,2438,725;s111_55_0,9,2452,722;s113_55_0,7,2473,725;s114_55_0,9,2486,722;s114_55_1,9,2485,721;s117_55_0,9,2526,723;s117_55_1,9,2524,722;s35_56_0,10,1464,737;s38_56_0,10,1499,734;s38_56_1,10,1497,734;s40_56_0,10,1528,738;s40_56_1,10,1529,739;s41_56_0,28,1537,733;s45_56_0,28,1593,737;s45_56_1,28,1595,737;s47_56_0,28,1616,737;s47_56_1,28,1617,736;s48_56_0,27,1628,735;s52_56_0,28,1684,734;s52_56_1,28,1684,735;s53_56_0,27,1697,733;s53_56_1,27,1699,733;s53_56_2,27,1696,733;s54_56_0,27,1709,735;s54_56_1,27,1710,734;s54_56_2,27,1710,737;s55_56_0,28,1724,737;s55_56_1,28,1722,737;s55_56_2,28,1725,736;s56_56_0,27,1736,736;s57_56_0,27,1749,737;s57_56_1,27,1750,736;s59_56_0,27,1773,738;s60_56_0,27,1789,736;s61_56_0,29,1797,736;s61_56_1,29,1795,737;s62_56_0,27,1812,737;s62_56_1,27,1810,738;s64_56_0,12,1841,736;s64_56_1,12,1840,737;s64_56_2,12,1840,734;s66_56_0,29,1863,736;s69_56_0,12,1902,733;s70_56_0,27,1915,736;s70_56_1,27,1913,737;s71_56_0,12,1926,737;s71_56_1,12,1926,738;s71_56_2,12,1924,736;s73_56_0,35,1959,736;s75_56_0,35,1979,734;s75_56_1,35,1980,733;s93_56_0,34,2217,737;s94_56_0,34,2229,736;s94_56_1,34,2228,736;s94_56_2,34,2231,735;s100_56_0,34,2303,731;s100_56_1,34,2304,732;s101_56_0,7,2320,735;s102_56_0,9,2335,735;s102_56_1,9,2337,734;s102_56_2,9,2335,737;s107_56_0,9,2401,736;s107_56_1,9,2401,737;s108_56_0,7,2407,737;s109_56_0,9,2421,736;s110_56_0,9,2434,733;s111_56_0,25,2452,735;s111_56_1,25,2452,734;s114_56_0,9,2490,738;s114_56_1,9,2490,737;s116_56_0,10,2512,736;s116_56_1,10,2512,735;s117_56_0,10,2527,734;s117_56_1,10,2525,734;s117_56_2,10,2528,732;s40_57_0,10,1527,746;s40_57_1,10,1528,746;s41_57_0,10,1542,748;s42_57_0,10,1555,751;s42_57_1,10,1556,752;s42_57_2,10,1553,751;s44_57_0,10,1576,750;s44_57_1,10,1574,751;s45_57_0,28,1590,746;s45_57_1,28,1591,745;s46_57_0,27,1604,748;s46_57_1,27,1605,750;s46_57_2,27,1602,748;s50_57_0,27,1655,744;s51_57_0,27,1669,749;s53_57_0,27,1699,749;s53_57_1,27,1701,748;s53_57_2,27,1698,750;s58_57_0,28,1757,744;s58_57_1,28,1759,744;s60_57_0,28,1786,748;s60_57_1,28,1784,747;s62_57_0,12,1810,749;s62_57_1,12,1811,750;s62_57_2,12,1809,748;s64_57_0,27,1837,749;s64_57_1,27,1838,750;s64_57_2,27,1835,749;s67_57_0,29,1880,749;s69_57_0,27,1903,750;s69_57_1,27,1905,751;s69_57_2,27,1901,751;s71_57_0,35,1932,749;s72_57_0,35,1941,750;s72_57_1,35,1939,749;s82_57_0,7,2072,748;s85_57_0,36,2115,750;s85_57_1,36,2115,749;s87_57_0,7,2139,749;s88_57_0,36,2150,749;s88_57_1,36,2150,751;s100_57_0,36,2310,748;s100_57_1,36,2312,747;s100_57_2,36,2310,750;s102_57_0,9,2336,747;s103_57_0,25,2344,747;s103_57_1,25,2342,748;s103_57_2,25,2345,746;s106_57_0,25,2384,747;s106_57_1,25,2385,748;s109_57_0,9,2423,747;s111_57_0,7,2453,748;s115_57_0,9,2505,749;s118_57_0,9,2539,747;s118_57_1,9,2538,748;s118_57_2,9,2539,745;s34_58_0,10,1446,762;s42_58_0,28,1550,762;s42_58_1,28,1548,762;s43_58_0,28,1567,762;s48_58_0,37,1633,762;s48_58_1,37,1633,760;s48_58_2,37,1634,763;s61_58_0,28,1801,763;s62_58_0,27,1811,760;s63_58_0,29,1827,758;s64_58_0,29,1839,763;s64_58_1,29,1838,761;s65_58_0,29,1849,760;s67_58_0,27,1879,763;s70_58_0,12,1914,762;s70_58_1,12,1912,762;s70_58_2,12,1915,760;s72_58_0,35,1944,763;s73_58_0,33,1952,762;s73_58_1,33,1952,760;s73_58_2,33,1953,763;s74_58_0,33,1966,760;s77_58_0,35,2010,759;s82_58_0,18,2071,764;s82_58_1,18,2071,762;s82_58_2,18,2072,765;s83_58_0,8,2083,763;s84_58_0,36,2095,761;s84_58_1,36,2094,763;s87_58_0,8,2134,762;s87_58_1,8,2135,761;s87_58_2,8,2135,764;s90_58_0,7,2178,757;s92_58_0,7,2199,762;s95_58_0,7,2239,763;s105_58_0,9,2369,761;s105_58_1,9,2368,760;s107_58_0,7,2395,761;s109_58_0,7,2423,762;s111_58_0,25,2448,764;s111_58_1,25,2446,763;s113_58_0,9,2475,758;s113_58_1,9,2473,757;s115_58_0,9,2502,761;s115_58_1,9,2502,759;s115_58_2,9,2503,762;s116_58_0,10,2514,761;s116_58_1,10,2515,763;s116_58_2,10,2512,761;s118_58_0,10,2540,764;s118_58_1,10,2539,763;s34_59_0,10,1449,777;s36_59_0,28,1475,770;s36_59_1,28,1477,772;s36_59_2,28,1473,771;s37_59_0,28,1491,775;s37_59_1,28,1492,776;s44_59_0,10,1579,777;s48_59_0,37,1633,774;s48_59_1,37,1634,772;s48_59_2,37,1633,775;s51_59_0,27,1667,776;s51_59_1,27,1668,775;s53_59_0,27,1698,773;s54_59_0,27,1709,774;s54_59_1,27,1709,773;s54_59_2,27,1711,775;s58_59_0,32,1758,777;s58_59_1,32,1759,778;s60_59_0,28,1788,776;s64_59_0,29,1838,773;s70_59_0,29,1915,774;s70_59_1,29,1916,775;s72_59_0,35,1944,776;s73_59_0,35,1954,776;s75_59_0,35,1983,775;s75_59_1,35,1981,776;s75_59_2,35,1983,773;s79_59_0,36,2032,770;s79_59_1,36,2034,771;s87_59_0,8,2136,774;s87_59_1,8,2138,774;s89_59_0,8,2161,775;s89_59_1,8,2162,774;s105_59_0,7,2369,773;s105_59_1,7,2367,772;s106_59_0,25,2386,774;s106_59_1,25,2388,775;s106_59_2,25,2384,775;s109_59_0,7,2423,773;s111_59_0,9,2453,773;s111_59_1,9,2454,772;s111_59_2,9,2452,775;s112_59_0,9,2464,772;s112_59_1,9,2462,772;s112_59_2,9,2466,772;s114_59_0,9,2492,775;s115_59_0,9,2503,776;s37_60_0,28,1488,787;s37_60_1,28,1486,788;s40_60_0,10,1526,787;s40_60_1,10,1525,786;s40_60_2,10,1528,786;s50_60_0,27,1654,788;s50_60_1,27,1653,787;s50_60_2,27,1656,788;s51_60_0,27,1668,785;s51_60_1,27,1666,785;s52_60_0,27,1679,790;s52_60_1,27,1680,791;s52_60_2,27,1677,789;s56_60_0,37,1733,789;s59_60_0,27,1773,787;s59_60_1,27,1775,788;s62_60_0,27,1812,787;s62_60_1,27,1812,789;s62_60_2,27,1810,787;s63_60_0,29,1827,785;s63_60_1,29,1826,786;s64_60_0,12,1838,783;s65_60_0,29,1848,785;s65_60_1,29,1847,784;s65_60_2,29,1850,785;s67_60_0,12,1879,789;s70_60_0,12,1918,787;s70_60_1,12,1918,789;s75_60_0,35,1980,788;s75_60_1,35,1980,790;s77_60_0,38,2007,788;s92_60_0,8,2205,787;s92_60_1,8,2206,789;s95_60_0,7,2239,783;s102_60_0,9,2329,788;s102_60_1,9,2328,787;s102_60_2,9,2331,788;s103_60_0,25,2344,788;s103_60_1,25,2346,789;s106_60_0,25,2384,788;s106_60_1,25,2382,788;s107_60_0,25,2394,789;s107_60_1,25,2392,790;s110_60_0,9,2439,783;s111_60_0,25,2452,788;s111_60_1,25,2450,789;s117_60_0,9,2525,788;s34_61_0,10,1448,801;s34_61_1,10,1450,802;s35_61_0,10,1460,802;s35_61_1,10,1458,801;s37_61_0,28,1491,803;s37_61_1,28,1493,803;s40_61_0,10,1530,800;s40_61_1,10,1530,801;s43_61_0,10,1569,800;s45_61_0,28,1593,801;s45_61_1,28,1594,802;s45_61_2,28,1591,800;s58_61_0,32,1758,799;s58_61_1,32,1760,799;s59_61_0,27,1776,796;s59_61_1,27,1778,796;s60_61_0,27,1785,800;s60_61_1,27,1787,800;s61_61_0,27,1799,799;s61_61_1,27,1798,798;s65_61_0,27,1854,803;s65_61_1,27,1855,804;s65_61_2,27,1853,802;s66_61_0,29,1866,800;s67_61_0,27,1881,800;s68_61_0,29,1892,802;s68_61_1,29,1894,802;s68_61_2,29,1891,804;s69_61_0,29,1902,799;s69_61_1,29,1902,798;s69_61_2,29,1903,800;s71_61_0,39,1931,797;s71_61_1,39,1933,797;s73_61_0,35,1955,801;s73_61_1,35,1955,800;s91_61_0,8,2193,801;s91_61_1,8,2195,801;s91_61_2,8,2192,803;s95_61_0,7,2238,797;s95_61_1,7,2237,796;s95_61_2,7,2240,797;s96_61_0,7,2257,796;s96_61_1,7,2259,797;s96_61_2,7,2255,796;s101_61_0,25,2319,801;s101_61_1,25,2320,803;s101_61_2,25,2317,801;s103_61_0,7,2345,801;s103_61_1,7,2345,803;s104_61_0,7,2355,800;s107_61_0,7,2399,800;s110_61_0,7,2437,799;s110_61_1,7,2437,797;s112_61_0,25,2462,798;s112_61_1,25,2462,796;s113_61_0,21,2479,799;s113_61_1,21,2479,800;s113_61_2,21,2477,798;s114_61_0,26,2486,797;s118_61_0,9,2542,798;s119_61_0,9,2557,797;s120_61_0,9,2570,800;s120_61_1,9,2571,799;s120_61_2,9,2569,802;s37_62_0,10,1485,809;s37_62_1,10,1484,807;s38_62_0,28,1501,811;s38_62_1,28,1499,810;s45_62_0,28,1595,814;s46_62_0,27,1601,812;s50_62_0,37,1657,812;s51_62_0,37,1668,816;s51_62_1,37,1667,814;s51_62_2,37,1669,817;s56_62_0,28,1737,812;s56_62_1,28,1738,811;s69_62_0,27,1904,813;s69_62_1,27,1903,815;s70_62_0,29,1916,814;s70_62_1,29,1915,815;s71_62_0,33,1933,815;s72_62_0,33,1943,815;s72_62_1,33,1941,815;s76_62_0,38,1992,812;s76_62_1,38,1990,811;s93_62_0,36,2217,815;s93_62_1,36,2219,815;s95_62_0,7,2239,813;s95_62_1,7,2239,811;s102_62_0,7,2331,814;s102_62_1,7,2330,816;s107_62_0,22,2394,814;s107_62_1,22,2392,814;s107_62_2,22,2395,813;s109_62_0,22,2425,814;s109_62_1,22,2427,813;s109_62_2,22,2425,815;s111_62_0,19,2446,814;s111_62_1,19,2446,815;s112_62_0,19,2459,814;s114_62_0,19,2486,816;s117_62_0,9,2528,813;s38_63_0,28,1499,828;s39_63_0,10,1516,827;s41_63_0,28,1537,827;s41_63_1,28,1538,829;s41_63_2,28,1535,827;s42_63_0,10,1550,827;s42_63_1,10,1551,825;s42_63_2,10,1550,828;s44_63_0,28,1579,828;s44_63_1,28,1580,829;s46_63_0,28,1605,828;s50_63_0,28,1658,827;s70_63_0,12,1916,828;s77_63_0,38,2004,827;s77_63_1,38,2006,827;s93_63_0,36,2214,828;s93_63_1,36,2213,827;s109_63_0,19,2426,822;s109_63_1,19,2426,823;s119_63_0,10,2556,826;s119_63_1,10,2555,824;s119_63_2,10,2557,826;s32_64_0,28,1425,839;s37_64_0,10,1488,835;s40_64_0,28,1526,839;s44_64_0,8,1580,840;s69_64_0,27,1904,838;s69_64_1,27,1905,839;s70_64_0,12,1915,840;s70_64_1,12,1913,840;s92_64_0,18,2199,839;s92_64_1,18,2200,840;s92_64_2,18,2197,839;s117_64_0,16,2529,841;s117_64_1,16,2531,839;s118_64_0,10,2538,837;s119_64_0,10,2553,835;s119_64_1,10,2554,834;s35_65_0,10,1463,848;s35_65_1,10,1464,850;s35_65_2,10,1461,848;s36_65_0,28,1472,851;s36_65_1,28,1474,851;s36_65_2,28,1472,853;s38_65_0,10,1501,855;s38_65_1,10,1502,854;s45_65_0,8,1589,849;s46_65_0,8,1606,855;s46_65_1,8,1604,856;s47_65_0,8,1615,849;s47_65_1,8,1616,847;s50_65_0,32,1660,854;s50_65_1,32,1662,855;s70_65_0,29,1914,853;s76_65_0,8,1995,850;s76_65_1,8,1997,849;s76_65_2,8,1995,851;s95_65_0,7,2242,854;s39_66_0,28,1514,867;s39_66_1,28,1512,867;s48_66_0,28,1629,866;s50_66_0,27,1657,868;s50_66_1,27,1659,869;s68_66_0,32,1889,866;s69_66_0,28,1902,868;s70_66_0,29,1919,867;s70_66_1,29,1919,865;s71_66_0,28,1933,863;s73_66_0,32,1952,865;s74_66_0,40,1972,863;s76_66_0,8,1998,866;s76_66_1,8,1999,865;s94_66_0,36,2232,867;s94_66_1,36,2233,866;s94_66_2,36,2233,869;s116_66_0,7,2517,861;s24_67_0,41,1321,877;s24_67_1,41,1319,877;s24_67_2,41,1322,876;s25_67_0,27,1329,878;s25_67_1,27,1328,880;s25_67_2,27,1328,877;s35_67_0,28,1461,877;s35_67_1,28,1460,875;s35_67_2,28,1463,877;s42_67_0,28,1555,881;s42_67_1,28,1553,880;s43_67_0,27,1566,878;s45_67_0,28,1594,880;s48_67_0,27,1634,880;s48_67_1,27,1632,881;s48_67_2,27,1634,878;s49_67_0,28,1640,878;s67_67_0,27,1874,876;s67_67_1,27,1875,876;s67_67_2,27,1873,878;s68_67_0,27,1889,880;s78_67_0,8,2017,877;s78_67_1,8,2015,878;s93_67_0,36,2215,878;s93_67_1,36,2213,880;s93_67_2,36,2215,877;s122_67_0,25,2595,874;s122_67_1,25,2595,876;s22_68_0,41,1294,890;s22_68_1,41,1295,891;s22_68_2,41,1292,890;s23_68_0,27,1302,888;s25_68_0,41,1328,893;s27_68_0,41,1354,888;s27_68_1,41,1356,888;s27_68_2,41,1353,890;s35_68_0,10,1462,893;s35_68_1,10,1463,891;s35_68_2,10,1463,894;s37_68_0,10,1487,889;s38_68_0,28,1500,894;s38_68_1,28,1500,896;s39_68_0,27,1514,890;s40_68_0,28,1528,894;s41_68_0,28,1539,887;s42_68_0,28,1550,891;s44_68_0,27,1577,891;s44_68_1,27,1578,890;s66_68_0,32,1863,891;s70_68_0,27,1918,893;s70_68_1,27,1916,894;s72_68_0,40,1941,892;s72_68_1,40,1939,891;s92_68_0,18,2200,892;s93_68_0,8,2216,893;s93_68_1,8,2215,891;s95_68_0,36,2242,887;s95_68_1,36,2244,887;s116_68_0,22,2512,892;s116_68_1,22,2514,892;s116_68_2,22,2510,893;s20_69_0,27,1263,907;s20_69_1,27,1262,905;s20_69_2,27,1265,907;s25_69_0,41,1328,906;s25_69_1,41,1328,904;s25_69_2,41,1330,907;s26_69_0,27,1348,903;s31_69_0,41,1411,906;s35_69_0,41,1461,906;s39_69_0,28,1517,905;s43_69_0,28,1566,905;s44_69_0,28,1577,905;s44_69_1,28,1577,906;s47_69_0,8,1620,905;s47_69_1,8,1620,904;s51_69_0,27,1668,906;s51_69_1,27,1669,907;s70_69_0,28,1918,905;s71_69_0,40,1933,907;s71_69_1,40,1935,906;s76_69_0,29,1994,907;s94_69_0,8,2230,900;s101_69_0,7,2317,903;s115_69_0,19,2504,903;s115_69_1,19,2505,905;s116_69_0,19,2513,907;s116_69_1,19,2513,905;s20_70_0,41,1266,918;s20_70_1,41,1268,917;s23_70_0,41,1306,916;s23_70_1,41,1307,916;s23_70_2,41,1305,918;s24_70_0,27,1321,917;s30_70_0,27,1395,919;s30_70_1,27,1393,920;s38_70_0,8,1497,917;s39_70_0,8,1516,913;s39_70_1,8,1514,913;s44_70_0,28,1582,914;s44_70_1,28,1584,914;s50_70_0,27,1656,917;s50_70_1,27,1654,917;s66_70_0,32,1866,915;s66_70_1,32,1867,916;s68_70_0,27,1893,913;s68_70_1,27,1895,913;s70_70_0,40,1919,917;s70_70_1,40,1920,916;s75_70_0,12,1979,918;s75_70_1,12,1978,917;s75_70_2,12,1981,918;s85_70_0,8,2112,920;s87_70_0,18,2139,917;s87_70_1,18,2138,919;s88_70_0,8,2148,919;s90_70_0,36,2176,919;s90_70_1,36,2174,918;s90_70_2,36,2178,919;s91_70_0,8,2193,920;s91_70_1,8,2195,919;s91_70_2,8,2194,921;s94_70_0,8,2230,914;s18_71_0,41,1240,932;s18_71_1,41,1241,930;s18_71_2,41,1242,933;s21_71_0,41,1280,926;s21_71_1,41,1280,928;s21_71_2,41,1278,925;s24_71_0,27,1318,926;s24_71_1,27,1316,925;s28_71_0,41,1368,931;s28_71_1,41,1367,930;s31_71_0,27,1411,928;s31_71_1,27,1410,927;s37_71_0,28,1491,932;s37_71_1,28,1489,931;s41_71_0,8,1543,933;s41_71_1,8,1541,933;s43_71_0,8,1565,927;s43_71_1,8,1567,928;s44_71_0,28,1581,926;s48_71_0,27,1631,930;s48_71_1,27,1633,931;s48_71_2,27,1629,931;s71_71_0,42,1932,931;s71_71_1,42,1932,933;s72_71_0,12,1943,927;s72_71_1,12,1941,928;s73_71_0,27,1955,932;s75_71_0,24,1978,933;s75_71_1,24,1978,934;s75_71_2,24,1977,931;s76_71_0,12,1991,927;s80_71_0,36,2044,930;s80_71_1,36,2044,932;s85_71_0,18,2108,930;s85_71_1,18,2106,930;s87_71_0,36,2138,931;s87_71_1,36,2139,930;s88_71_0,8,2147,930;s90_71_0,8,2176,929;s90_71_1,8,2177,928;s90_71_2,8,2176,931;s91_71_0,36,2193,929;s92_71_0,36,2205,928;s92_71_1,36,2205,926;s93_71_0,7,2212,932;s94_71_0,7,2229,928;s116_71_0,22,2512,931;s116_71_1,22,2512,932;s17_72_0,41,1228,945;s17_72_1,41,1229,944;s18_72_0,27,1239,942;s23_72_0,41,1303,942;s25_72_0,41,1331,939;s26_72_0,27,1345,945;s29_72_0,27,1386,942;s29_72_1,27,1387,942;s30_72_0,41,1396,946;s30_72_1,41,1397,944;s30_72_2,41,1398,947;s31_72_0,41,1406,939;s31_72_1,41,1407,940;s31_72_2,41,1404,938;s36_72_0,41,1474,946;s36_72_1,41,1475,945;s37_72_0,27,1484,944;s37_72_1,27,1486,944;s38_72_0,8,1503,943;s43_72_0,8,1567,940;s43_72_1,8,1569,940;s43_72_2,8,1566,941;s44_72_0,27,1582,943;s47_72_0,8,1618,943;s47_72_1,8,1619,944;s49_72_0,27,1641,944;s49_72_1,27,1639,943;s49_72_2,27,1643,944;s69_72_0,27,1904,942;s69_72_1,27,1905,944;s70_72_0,27,1916,944;s70_72_1,27,1914,945;s72_72_0,27,1941,943;s76_72_0,27,1998,940;s83_72_0,36,2083,945;s84_72_0,8,2097,940;s84_72_1,8,2097,938;s85_72_0,7,2109,944;s85_72_1,7,2110,946;s86_72_0,7,2126,942;s86_72_1,7,2126,944;s88_72_0,7,2154,945;s88_72_1,7,2156,945;s91_72_0,7,2191,946;s100_72_0,25,2310,945;s102_72_0,22,2332,939;s102_72_1,22,2330,939;s102_72_2,22,2333,938;s115_72_0,19,2503,943;s115_72_1,19,2505,942;s115_72_2,19,2503,945;s18_73_0,27,1238,959;s18_73_1,27,1237,958;s18_73_2,27,1240,960;s19_73_0,27,1252,956;s20_73_0,27,1268,953;s20_73_1,27,1270,953;s21_73_0,41,1280,955;s21_73_1,41,1282,956;s24_73_0,41,1316,956;s24_73_1,41,1316,954;s27_73_0,41,1361,959;s27_73_1,41,1360,958;s28_73_0,41,1369,955;s28_73_1,41,1370,956;s30_73_0,41,1395,953;s30_73_1,41,1396,952;s39_73_0,8,1517,958;s39_73_1,8,1516,956;s40_73_0,8,1525,956;s40_73_1,8,1523,956;s42_73_0,28,1550,957;s44_73_0,8,1580,956;s44_73_1,8,1581,956;s49_73_0,8,1641,958;s50_73_0,28,1659,959;s50_73_1,28,1661,959;s66_73_0,43,1863,955;s66_73_1,43,1862,954;s66_73_2,43,1864,956;s80_73_0,27,2050,955;s82_73_0,8,2071,959;s82_73_1,8,2072,960;s83_73_0,7,2082,955;s83_73_1,7,2081,956;s85_73_0,7,2108,956;s86_73_0,36,2121,959;s88_73_0,7,2151,957;s89_73_0,8,2165,959;s89_73_1,8,2167,958;s89_73_2,8,2165,961;s90_73_0,36,2177,959;s90_73_1,36,2177,957;s100_73_0,12,2309,954;s100_73_1,12,2308,953;s101_73_0,24,2323,958;s101_73_1,24,2325,958;s101_73_2,24,2322,959;s102_73_0,24,2336,959;s102_73_1,24,2337,957;s107_73_0,22,2401,956;s107_73_1,22,2403,957;s111_73_0,19,2451,958;s111_73_1,19,2452,956;s112_73_0,19,2459,959;s112_73_1,19,2460,960;s18_74_0,41,1240,971;s18_74_1,41,1241,973;s19_74_0,41,1250,970;s19_74_1,41,1251,972;s31_74_0,27,1412,971;s31_74_1,27,1412,973;s37_74_0,28,1490,969;s37_74_1,28,1492,969;s37_74_2,28,1489,970;s38_74_0,8,1504,972;s38_74_1,8,1506,972;s40_74_0,8,1524,971;s43_74_0,8,1563,970;s43_74_1,8,1562,970;s46_74_0,28,1606,971;s49_74_0,28,1645,966;s49_74_1,28,1647,966;s82_74_0,36,2075,970;s99_74_0,33,2294,968;s99_74_1,33,2296,969;s100_74_0,9,2309,970;s106_74_0,12,2384,972;s106_74_1,12,2386,971;s106_74_2,12,2384,974;s107_74_0,25,2400,972;s107_74_1,25,2402,972;s17_75_0,41,1227,985;s18_75_0,27,1239,980;s18_75_1,27,1240,982;s18_75_2,27,1237,981;s19_75_0,27,1250,985;s19_75_1,27,1248,984;s28_75_0,27,1370,978;s31_75_0,41,1407,985;s31_75_1,41,1405,985;s40_75_0,8,1528,982;s40_75_1,8,1530,983;s43_75_0,28,1563,983;s43_75_1,28,1561,984;s44_75_0,8,1575,984;s44_75_1,8,1573,984;s46_75_0,28,1602,980;s46_75_1,28,1603,979;s47_75_0,8,1615,982;s47_75_1,8,1613,983;s47_75_2,8,1615,980;s48_75_0,28,1630,983;s51_75_0,8,1666,979;s51_75_1,8,1668,980;s82_75_0,12,2071,985;s82_75_1,12,2073,984;s82_75_2,12,2070,986;s91_75_0,7,2191,984;s92_75_0,7,2201,982;s92_75_1,7,2199,981;s100_75_0,33,2303,983;s100_75_1,33,2302,981;s100_75_2,33,2305,983;s101_75_0,33,2316,983;s101_75_1,33,2314,983;s102_75_0,12,2332,985;s102_75_1,12,2331,986;s103_75_0,12,2349,982;s103_75_1,12,2347,983;s104_75_0,25,2360,979;s104_75_1,25,2362,978;s106_75_0,12,2382,982;s108_75_0,21,2408,985;s110_75_0,25,2437,983;s114_75_0,7,2486,979;s114_75_1,7,2485,977;s130_75_0,44,2698,984;s130_75_1,44,2699,983;s130_75_2,44,2697,986;s133_75_0,4,2736,982;s133_75_1,4,2736,983;s133_75_2,4,2735,981;s135_75_0,45,2758,985;s135_75_1,45,2756,984;s135_75_2,45,2759,984;s18_76_0,41,1241,997;s20_76_0,41,1266,993;s22_76_0,41,1289,994;s22_76_1,41,1287,992;s30_76_0,27,1398,991;s32_76_0,41,1421,996;s36_76_0,8,1476,994;s37_76_0,8,1485,994;s37_76_1,8,1486,993;s37_76_2,8,1484,996;s41_76_0,27,1542,997;s42_76_0,8,1554,996;s42_76_1,8,1554,998;s43_76_0,27,1568,995;s43_76_1,27,1569,994;s43_76_2,27,1569,996;s49_76_0,8,1643,998;s49_76_1,8,1643,996;s50_76_0,32,1657,998;s82_76_0,12,2069,997;s89_76_0,12,2161,998;s91_76_0,8,2192,996;s91_76_1,8,2191,996;s93_76_0,33,2219,997;s93_76_1,33,2220,998;s94_76_0,33,2226,998;s94_76_1,33,2228,997;s98_76_0,33,2281,997;s98_76_1,33,2281,998;s100_76_0,33,2308,994;s102_76_0,12,2332,998;s108_76_0,7,2409,993;s108_76_1,7,2411,992;s130_76_0,46,2695,997;s130_76_1,46,2697,998;s130_76_2,46,2693,997;s133_76_0,47,2736,998;s133_76_1,47,2734,997;s134_76_0,47,2748,994;s134_76_1,47,2749,996;s135_76_0,8,2759,994;s135_76_1,8,2758,993;s135_76_2,8,2761,994;s136_76_0,46,2777,998;s138_76_0,47,2800,997;s138_76_1,47,2798,998;s20_77_0,27,1263,1005;s21_77_0,41,1280,1008;s21_77_1,41,1279,1010;s21_77_2,41,1278,1007;s24_77_0,41,1315,1009;s24_77_1,41,1317,1009;s24_77_2,41,1314,1011;s27_77_0,27,1359,1007;s27_77_1,27,1357,1006;s28_77_0,41,1370,1004;s28_77_1,41,1370,1005;s28_77_2,41,1369,1003;s37_77_0,27,1486,1010;s42_77_0,8,1556,1009;s42_77_1,8,1556,1011;s42_77_2,8,1555,1008;s43_77_0,32,1565,1009;s44_77_0,32,1580,1010;s49_77_0,28,1643,1009;s49_77_1,28,1642,1008;s50_77_0,32,1657,1007;s50_77_1,32,1655,1007;s51_77_0,27,1670,1004;s51_77_1,27,1669,1005;s55_77_0,32,1722,1009;s55_77_1,32,1723,1007;s59_77_0,32,1773,1010;s60_77_0,27,1784,1011;s60_77_1,27,1782,1010;s60_77_2,27,1785,1010;s61_77_0,27,1800,1007;s61_77_1,27,1800,1009;s65_77_0,28,1852,1004;s66_77_0,11,1866,1011;s80_77_0,27,2043,1004;s80_77_1,27,2042,1006;s81_77_0,24,2056,1009;s81_77_1,24,2058,1009;s81_77_2,24,2055,1010;s85_77_0,33,2108,1011;s87_77_0,12,2136,1007;s87_77_1,12,2136,1005;s91_77_0,9,2190,1008;s103_77_0,12,2348,1010;s103_77_1,12,2346,1009;s104_77_0,9,2356,1008;s107_77_0,7,2395,1011;s129_77_0,8,2685,1011;s130_77_0,8,2694,1008;s130_77_1,8,2692,1008;s132_77_0,8,2725,1009;s132_77_1,8,2725,1008;s133_77_0,46,2738,1005;s133_77_1,46,2737,1004;s133_77_2,46,2739,1006;s135_77_0,47,2758,1004;s135_77_1,47,2759,1002;s136_77_0,46,2777,1008;s136_77_1,46,2779,1007;s141_77_0,46,2836,1011;s143_77_0,44,2862,1010;s143_77_1,44,2861,1011;s143_77_2,44,2863,1009;s20_78_0,41,1269,1023;s20_78_1,41,1268,1022;s26_78_0,41,1342,1022;s28_78_0,41,1373,1020;s28_78_1,41,1373,1021;s36_78_0,27,1475,1022;s39_78_0,27,1515,1024;s42_78_0,8,1554,1020;s42_78_1,8,1554,1019;s44_78_0,27,1575,1019;s48_78_0,27,1633,1023;s48_78_1,27,1635,1023;s49_78_0,32,1640,1023;s50_78_0,28,1658,1019;s50_78_1,28,1658,1017;s50_78_2,28,1660,1020;s52_78_0,32,1680,1017;s52_78_1,32,1682,1016;s59_78_0,32,1771,1020;s59_78_1,32,1772,1021;s59_78_2,32,1769,1021;s62_78_0,27,1813,1021;s62_78_1,27,1813,1023;s63_78_0,28,1827,1023;s63_78_1,28,1829,1022;s63_78_2,28,1827,1025;s64_78_0,32,1839,1024;s65_78_0,28,1852,1021;s65_78_1,28,1850,1021;s81_78_0,29,2057,1022;s81_78_1,29,2059,1021;s81_78_2,29,2057,1024;s87_78_0,33,2137,1021;s87_78_1,33,2137,1019;s93_78_0,12,2213,1021;s101_78_0,9,2319,1021;s101_78_1,9,2319,1020;s102_78_0,9,2329,1017;s102_78_1,9,2331,1017;s128_78_0,46,2670,1024;s128_78_1,46,2672,1023;s131_78_0,47,2710,1017;s131_78_1,47,2711,1019;s134_78_0,8,2751,1021;s134_78_1,8,2751,1019;s142_78_0,47,2854,1022;s20_79_0,41,1268,1035;s20_79_1,41,1266,1035;s23_79_0,27,1307,1035;s23_79_1,27,1305,1035;s23_79_2,27,1309,1033;s25_79_0,27,1335,1035;s25_79_1,27,1335,1033;s27_79_0,41,1357,1034;s27_79_1,41,1357,1032;s27_79_2,41,1359,1035;s28_79_0,27,1371,1037;s28_79_1,27,1373,1036;s36_79_0,32,1477,1035;s36_79_1,32,1478,1036;s37_79_0,27,1488,1035;s37_79_1,27,1487,1034;s37_79_2,27,1490,1034;s38_79_0,27,1498,1035;s38_79_1,27,1497,1036;s38_79_2,27,1498,1033;s41_79_0,8,1536,1034;s41_79_1,8,1537,1035;s42_79_0,32,1553,1037;s42_79_1,32,1554,1037;s44_79_0,27,1582,1030;s47_79_0,8,1617,1035;s47_79_1,8,1616,1037;s48_79_0,32,1630,1034;s48_79_1,32,1631,1034;s48_79_2,32,1628,1036;s50_79_0,27,1655,1030;s51_79_0,27,1673,1036;s51_79_1,27,1674,1037;s60_79_0,28,1784,1031;s60_79_1,28,1782,1033;s61_79_0,28,1798,1034;s61_79_1,28,1800,1033;s62_79_0,27,1811,1037;s62_79_1,27,1812,1036;s63_79_0,32,1822,1034;s66_79_0,29,1861,1030;s80_79_0,27,2045,1036;s80_79_1,27,2043,1036;s82_79_0,12,2076,1035;s82_79_1,12,2075,1034;s85_79_0,33,2111,1036;s90_79_0,33,2175,1036;s90_79_1,33,2177,1037;s90_79_2,33,2173,1036;s98_79_0,12,2283,1035;s98_79_1,12,2282,1034;s99_79_0,33,2290,1035;s101_79_0,33,2316,1030;s101_79_1,33,2314,1030;s103_79_0,9,2347,1033;s103_79_1,9,2346,1034;s22_80_0,27,1292,1049;s23_80_0,41,1304,1049;s23_80_1,41,1302,1049;s36_80_0,27,1478,1048;s36_80_1,27,1480,1049;s36_80_2,27,1476,1049;s37_80_0,8,1491,1046;s38_80_0,27,1504,1050;s38_80_1,27,1505,1048;s39_80_0,8,1512,1048;s40_80_0,32,1525,1044;s43_80_0,32,1563,1048;s43_80_1,32,1565,1048;s45_80_0,32,1593,1048;s45_80_1,32,1592,1047;s45_80_2,32,1595,1049;s47_80_0,32,1619,1047;s47_80_1,32,1619,1045;s47_80_2,32,1621,1048;s51_80_0,32,1666,1048;s52_80_0,28,1682,1048;s52_80_1,28,1680,1049;s53_80_0,27,1694,1046;s53_80_1,27,1695,1047;s56_80_0,27,1733,1050;s60_80_0,27,1786,1043;s65_80_0,32,1848,1049;s65_80_1,32,1847,1047;s80_80_0,42,2047,1048;s84_80_0,12,2095,1046;s84_80_1,12,2095,1045;s87_80_0,33,2141,1049;s90_80_0,12,2178,1049;s91_80_0,12,2186,1043;s97_80_0,12,2269,1049;s97_80_1,12,2269,1051;s128_80_0,47,2670,1050;s142_80_0,47,2856,1046;s142_80_1,47,2856,1045;s143_80_0,8,2862,1050;s143_80_1,8,2861,1048;s145_80_0,45,2893,1049;s37_81_0,8,1489,1060;s38_81_0,32,1503,1057;s38_81_1,32,1504,1058;s38_81_2,32,1501,1056;s53_81_0,27,1692,1062;s54_81_0,27,1708,1059;s58_81_0,32,1759,1063;s58_81_1,32,1759,1062;s63_81_0,27,1826,1058;s81_81_0,24,2062,1061;s83_81_0,12,2088,1061;s84_81_0,12,2099,1063;s84_81_1,12,2097,1064;s87_81_0,33,2138,1056;s87_81_1,33,2136,1057;s90_81_0,12,2173,1063;s90_81_1,12,2173,1064;s126_81_0,44,2647,1061;s126_81_1,44,2649,1060;s127_81_0,46,2658,1061;s128_81_0,46,2667,1061;s129_81_0,27,2680,1061;s129_81_1,27,2680,1059;s141_81_0,8,2842,1060;s141_81_1,8,2843,1061;s144_81_0,44,2880,1061;s146_81_0,45,2906,1061;s36_82_0,27,1472,1073;s40_82_0,32,1525,1070;s49_82_0,8,1646,1072;s50_82_0,32,1660,1070;s50_82_1,32,1662,1069;s51_82_0,27,1669,1075;s53_82_0,28,1697,1075;s54_82_0,28,1707,1072;s54_82_1,28,1706,1072;s54_82_2,28,1709,1071;s55_82_0,28,1720,1069;s55_82_1,28,1720,1071;s60_82_0,32,1790,1072;s62_82_0,32,1812,1074;s62_82_1,32,1811,1075;s63_82_0,27,1826,1072;s64_82_0,27,1838,1074;s68_82_0,42,1887,1073;s68_82_1,42,1886,1072;s68_82_2,42,1889,1073;s71_82_0,42,1933,1073;s71_82_1,42,1931,1074;s74_82_0,42,1966,1075;s76_82_0,27,1994,1073;s78_82_0,42,2017,1076;s83_82_0,12,2087,1070;s84_82_0,33,2095,1069;s84_82_1,33,2097,1069;s90_82_0,33,2178,1074;s91_82_0,33,2192,1074;s91_82_1,33,2193,1075;s105_82_0,28,2370,1073;s105_82_1,28,2371,1074;s106_82_0,28,2382,1073;s106_82_1,28,2380,1072;s125_82_0,44,2633,1073;s126_82_0,45,2647,1073;s127_82_0,46,2659,1076;s127_82_1,46,2657,1075;s141_82_0,47,2836,1074;s141_82_1,47,2835,1073;s141_82_2,47,2838,1074;s142_82_0,46,2852,1075;s142_82_1,46,2854,1075;s144_82_0,4,2881,1074;s145_82_0,44,2891,1074;s145_82_1,44,2890,1073;s145_82_2,44,2893,1074;s146_82_0,4,2908,1073;s146_82_1,4,2910,1074;s37_83_0,32,1487,1086;s39_83_0,27,1515,1088;s39_83_1,27,1516,1087;s39_83_2,27,1515,1089;s40_83_0,27,1523,1088;s40_83_1,27,1525,1088;s41_83_0,27,1541,1089;s41_83_1,27,1541,1090;s42_83_0,32,1555,1085;s44_83_0,8,1575,1084;s46_83_0,27,1608,1089;s46_83_1,27,1609,1091;s46_83_2,27,1606,1089;s48_83_0,32,1634,1082;s49_83_0,27,1641,1089;s49_83_1,27,1643,1089;s53_83_0,27,1694,1088;s53_83_1,27,1696,1088;s57_83_0,28,1746,1088;s57_83_1,28,1748,1088;s60_83_0,27,1783,1088;s61_83_0,28,1803,1088;s61_83_1,28,1805,1088;s62_83_0,32,1814,1086;s62_83_1,32,1814,1085;s66_83_0,12,1868,1086;s68_83_0,42,1893,1082;s68_83_1,42,1895,1083;s68_83_2,42,1891,1082;s69_83_0,12,1903,1088;s69_83_1,12,1905,1089;s72_83_0,12,1942,1087;s72_83_1,12,1941,1086;s72_83_2,12,1944,1086;s75_83_0,12,1981,1088;s77_83_0,29,2004,1087;s77_83_1,29,2003,1086;s79_83_0,41,2035,1087;s79_83_1,41,2037,1087;s79_83_2,41,2034,1088;s80_83_0,41,2045,1089;s80_83_1,41,2045,1087;s81_83_0,29,2063,1085;s81_83_1,29,2061,1085;s83_83_0,12,2087,1088;s91_83_0,12,2186,1088;s104_83_0,12,2358,1088;s104_83_1,12,2359,1089;s105_83_0,12,2373,1088;s110_83_0,27,2440,1087;s110_83_1,27,2439,1086;s112_83_0,12,2460,1089;s112_83_1,12,2461,1090;s112_83_2,12,2458,1089;s126_83_0,45,2647,1086;s126_83_1,45,2648,1085;s142_83_0,35,2855,1087;s142_83_1,35,2853,1088;s142_83_2,35,2855,1085;s143_83_0,45,2865,1088;s36_84_0,32,1474,1100;s36_84_1,32,1476,1099;s36_84_2,32,1473,1101;s39_84_0,27,1515,1097;s40_84_0,27,1526,1100;s40_84_1,27,1524,1099;s40_84_2,27,1528,1099;s41_84_0,27,1541,1100;s47_84_0,27,1621,1095;s48_84_0,27,1632,1096;s48_84_1,27,1634,1096;s52_84_0,8,1686,1101;s52_84_1,8,1685,1099;s54_84_0,27,1709,1097;s54_84_1,27,1708,1099;s56_84_0,27,1731,1097;s56_84_1,27,1729,1096;s58_84_0,28,1758,1095;s58_84_1,28,1756,1096;s61_84_0,28,1796,1101;s64_84_0,32,1839,1102;s64_84_1,32,1839,1103;s64_84_2,32,1838,1100;s66_84_0,40,1864,1095;s66_84_1,40,1863,1096;s71_84_0,12,1931,1098;s71_84_1,12,1930,1097;s72_84_0,12,1939,1102;s72_84_1,12,1941,1101;s73_84_0,12,1954,1095;s73_84_1,12,1954,1096;s75_84_0,40,1982,1100;s75_84_1,40,1983,1099;s75_84_2,40,1980,1101;s76_84_0,29,1991,1097;s78_84_0,41,2021,1095;s82_84_0,12,2070,1097;s85_84_0,12,2110,1101;s85_84_1,12,2108,1100;s87_84_0,33,2139,1101;s87_84_1,33,2139,1103;s99_84_0,12,2297,1100;s100_84_0,12,2310,1102;s101_84_0,28,2318,1102;s101_84_1,28,2316,1101;s102_84_0,28,2336,1099;s104_84_0,28,2358,1099;s108_84_0,12,2412,1099;s109_84_0,28,2424,1101;s110_84_0,28,2439,1100;s110_84_1,28,2439,1099;s110_84_2,28,2440,1102;s111_84_0,27,2453,1096;s112_84_0,12,2464,1102;s126_84_0,4,2646,1100;s126_84_1,4,2648,1100;s127_84_0,46,2659,1096;s141_84_0,47,2837,1096;s141_84_1,47,2836,1094;s141_84_2,47,2838,1097;s142_84_0,35,2851,1100;s142_84_1,35,2853,1099;s142_84_2,35,2851,1102;s143_84_0,35,2867,1101;s143_84_1,35,2869,1102;s37_85_0,8,1484,1114;s37_85_1,8,1483,1112;s39_85_0,27,1512,1115;s39_85_1,27,1513,1113;s43_85_0,27,1562,1111;s46_85_0,27,1601,1114;s54_85_0,28,1707,1109;s54_85_1,28,1708,1110;s54_85_2,28,1705,1109;s57_85_0,27,1744,1113;s57_85_1,27,1744,1112;s57_85_2,27,1744,1115;s60_85_0,27,1785,1114;s60_85_1,27,1783,1115;s60_85_2,27,1785,1112;s61_85_0,27,1799,1113;s61_85_1,27,1801,1113;s61_85_2,27,1798,1114;s62_85_0,28,1809,1114;s64_85_0,32,1836,1113;s66_85_0,40,1867,1111;s69_85_0,29,1900,1111;s69_85_1,29,1901,1112;s69_85_2,29,1898,1112;s70_85_0,40,1916,1110;s70_85_1,40,1917,1112;s72_85_0,40,1944,1109;s72_85_1,40,1944,1108;s72_85_2,40,1946,1110;s76_85_0,41,1998,1115;s79_85_0,41,2033,1114;s82_85_0,41,2069,1109;s82_85_1,41,2067,1109;s86_85_0,12,2124,1111;s88_85_0,12,2153,1113;s88_85_1,12,2155,1114;s109_85_0,28,2426,1114;s110_85_0,28,2437,1113;s114_85_0,27,2486,1114;s114_85_1,27,2485,1113;s114_85_2,27,2487,1114;s142_85_0,47,2856,1114;s142_85_1,47,2857,1115;s142_85_2,47,2854,1114;s144_85_0,44,2880,1109;s144_85_1,44,2881,1111;s144_85_2,44,2878,1109;s35_86_0,8,1465,1126;s35_86_1,8,1465,1124;s35_86_2,8,1466,1127;s41_86_0,32,1543,1126;s49_86_0,32,1643,1124;s53_86_0,27,1696,1123;s58_86_0,8,1762,1127;s58_86_1,8,1762,1125;s59_86_0,8,1776,1127;s60_86_0,28,1787,1127;s60_86_1,28,1787,1129;s60_86_2,28,1785,1126;s65_86_0,43,1849,1126;s65_86_1,43,1850,1125;s65_86_2,43,1849,1128;s67_86_0,11,1877,1125;s67_86_1,11,1878,1126;s67_86_2,11,1875,1125;s68_86_0,35,1889,1125;s68_86_1,35,1887,1124;s69_86_0,43,1900,1124;s71_86_0,27,1926,1126;s72_86_0,8,1945,1126;s72_86_1,8,1944,1124;s74_86_0,48,1966,1128;s76_86_0,48,1991,1125;s80_86_0,48,2047,1128;s80_86_1,48,2048,1127;s81_86_0,48,2056,1126;s81_86_1,48,2058,1125;s82_86_0,8,2071,1126;s84_86_0,48,2096,1126;s87_86_0,41,2140,1124;s87_86_1,41,2139,1122;s87_86_2,41,2142,1124;s94_86_0,27,2225,1126;s96_86_0,28,2257,1127;s99_86_0,27,2295,1126;s99_86_1,27,2297,1126;s99_86_2,27,2293,1127;s115_86_0,28,2498,1127;s127_86_0,46,2659,1127;s128_86_0,47,2672,1127;s128_86_1,47,2674,1126;s143_86_0,35,2868,1127;s143_86_1,35,2867,1129;s143_86_2,35,2867,1126;s38_87_0,27,1499,1140;s40_87_0,27,1524,1139;s40_87_1,27,1525,1140;s44_87_0,32,1577,1134;s44_87_1,32,1575,1134;s44_87_2,32,1579,1134;s45_87_0,32,1590,1136;s45_87_1,32,1592,1135;s46_87_0,32,1606,1140;s48_87_0,27,1633,1136;s49_87_0,28,1640,1140;s49_87_1,28,1638,1141;s49_87_2,28,1640,1139;s52_87_0,28,1685,1139;s53_87_0,27,1692,1139;s56_87_0,27,1733,1138;s56_87_1,27,1733,1139;s56_87_2,27,1731,1137;s57_87_0,8,1746,1139;s57_87_1,8,1748,1139;s58_87_0,8,1764,1134;s60_87_0,29,1784,1137;s60_87_1,29,1782,1138;s60_87_2,29,1785,1136;s61_87_0,11,1802,1139;s62_87_0,11,1813,1138;s62_87_1,11,1813,1140;s62_87_2,11,1811,1137;s63_87_0,35,1828,1140;s63_87_1,35,1829,1139;s63_87_2,35,1828,1142;s67_87_0,35,1874,1141;s67_87_1,35,1874,1139;s72_87_0,8,1942,1135;s72_87_1,8,1943,1135;s89_87_0,8,2165,1139;s89_87_1,8,2165,1137;s89_87_2,8,2167,1140;s95_87_0,27,2245,1139;s96_87_0,28,2256,1139;s96_87_1,28,2255,1137;s97_87_0,28,2270,1136;s97_87_1,28,2269,1137;s97_87_2,28,2269,1134;s99_87_0,27,2292,1140;s113_87_0,28,2477,1139;s115_87_0,28,2501,1141;s115_87_1,28,2500,1142;s132_87_0,27,2724,1140;s133_87_0,8,2732,1139;s134_87_0,27,2752,1139;s134_87_1,27,2754,1140;s136_87_0,8,2776,1140;s136_87_1,8,2774,1140;s37_88_0,27,1486,1152;s37_88_1,27,1485,1150;s37_88_2,27,1488,1152;s38_88_0,8,1501,1151;s39_88_0,32,1515,1153;s40_88_0,32,1525,1153;s40_88_1,32,1527,1153;s42_88_0,8,1550,1154;s42_88_1,8,1550,1155;s42_88_2,8,1549,1153;s44_88_0,32,1580,1150;s44_88_1,32,1578,1149;s45_88_0,8,1590,1153;s45_88_1,8,1591,1153;s49_88_0,27,1640,1151;s49_88_1,27,1640,1150;s52_88_0,27,1685,1151;s52_88_1,27,1683,1152;s52_88_2,27,1685,1150;s54_88_0,28,1707,1154;s55_88_0,28,1722,1148;s56_88_0,28,1736,1147;s56_88_1,28,1738,1147;s57_88_0,29,1747,1153;s57_88_1,29,1748,1154;s58_88_0,29,1761,1149;s58_88_1,29,1763,1148;s58_88_2,29,1761,1150;s59_88_0,27,1772,1151;s63_88_0,35,1822,1151;s63_88_1,35,1823,1152;s66_88_0,43,1865,1151;s66_88_1,43,1863,1150;s67_88_0,35,1874,1150;s70_88_0,35,1915,1150;s70_88_1,35,1913,1150;s71_88_0,48,1932,1152;s85_88_0,8,2110,1154;s86_88_0,27,2127,1149;s86_88_1,27,2128,1150;s89_88_0,27,2165,1152;s95_88_0,28,2244,1151;s95_88_1,28,2242,1152;s97_88_0,12,2264,1154;s97_88_1,12,2262,1153;s99_88_0,28,2296,1152;s99_88_1,28,2296,1151;s113_88_0,28,2477,1154;s113_88_1,28,2476,1153;s117_88_0,27,2529,1153;s118_88_0,28,2540,1153;s131_88_0,8,2710,1147;s131_88_1,8,2712,1147;s133_88_0,46,2739,1153;s136_88_0,46,2771,1152;s136_88_1,46,2771,1151;s136_88_2,46,2772,1153;s138_88_0,11,2802,1149;s138_88_1,11,2804,1149;s141_88_0,49,2843,1149;s141_88_1,49,2843,1151;s143_88_0,44,2864,1153;s143_88_1,44,2866,1154;s38_89_0,32,1498,1162;s38_89_1,32,1500,1161;s40_89_0,8,1530,1165;s42_89_0,8,1550,1161;s42_89_1,8,1550,1160;s43_89_0,32,1569,1165;s43_89_1,32,1569,1163;s43_89_2,32,1571,1166;s44_89_0,32,1582,1166;s44_89_1,32,1584,1166;s44_89_2,32,1581,1167;s49_89_0,32,1642,1160;s49_89_1,32,1643,1161;s49_89_2,32,1640,1160;s50_89_0,28,1659,1165;s52_89_0,32,1681,1160;s55_89_0,32,1720,1165;s55_89_1,32,1721,1166;s55_89_2,32,1718,1164;s56_89_0,27,1733,1163;s56_89_1,27,1735,1162;s57_89_0,8,1745,1164;s58_89_0,8,1760,1164;s58_89_1,8,1760,1163;s62_89_0,11,1815,1164;s62_89_1,11,1813,1163;s62_89_2,11,1816,1163;s63_89_0,43,1826,1164;s65_89_0,43,1854,1161;s65_89_1,43,1852,1161;s66_89_0,11,1868,1166;s71_89_0,8,1931,1164;s85_89_0,8,2111,1163;s85_89_1,8,2110,1162;s85_89_2,8,2113,1163;s88_89_0,27,2153,1163;s88_89_1,27,2155,1163;s88_89_2,27,2152,1165;s89_89_0,27,2167,1161;s129_89_0,45,2680,1167;s130_89_0,46,2696,1164;s130_89_1,46,2697,1166;s130_89_2,46,2695,1164;s134_89_0,47,2749,1164;s138_89_0,35,2799,1165;s138_89_1,35,2798,1166;s140_89_0,49,2830,1166;s140_89_1,49,2830,1168;s38_90_0,32,1498,1179;s38_90_1,32,1496,1178;s38_90_2,32,1499,1178;s58_90_0,27,1758,1174;s61_90_0,8,1797,1179;s61_90_1,8,1798,1181;s63_90_0,11,1828,1179;s63_90_1,11,1830,1179;s65_90_0,11,1853,1177;s65_90_1,11,1854,1178;s65_90_2,11,1851,1176;s68_90_0,43,1893,1175;s96_90_0,12,2253,1176;s96_90_1,12,2253,1178;s97_90_0,27,2271,1175;s97_90_1,27,2269,1175;s99_90_0,28,2290,1176;s99_90_1,28,2288,1177;s114_90_0,12,2492,1179;s114_90_1,12,2491,1177;s114_90_2,12,2494,1179;s116_90_0,28,2511,1179;s116_90_1,28,2510,1180;s118_90_0,28,2542,1179;s118_90_1,28,2540,1178;s119_90_0,28,2554,1177;s119_90_1,28,2555,1179;s130_90_0,4,2699,1178;s131_90_0,44,2709,1174;s131_90_1,44,2711,1175;s133_90_0,4,2733,1178;s133_90_1,4,2733,1179;s136_90_0,45,2778,1173;s136_90_1,45,2776,1173;s136_90_2,45,2779,1172;s137_90_0,44,2790,1177;s137_90_1,44,2791,1178;s140_90_0,44,2830,1177;s140_90_1,44,2832,1178;s37_91_0,28,1490,1192;s37_91_1,28,1489,1193;s38_91_0,27,1503,1190;s38_91_1,27,1505,1190;s41_91_0,32,1542,1191;s41_91_1,32,1541,1190;s41_91_2,32,1544,1190;s42_91_0,28,1554,1193;s42_91_1,28,1554,1191;s60_91_0,27,1783,1191;s60_91_1,27,1785,1191;s60_91_2,27,1782,1192;s61_91_0,8,1798,1189;s61_91_1,8,1800,1191;s64_91_0,35,1841,1191;s64_91_1,35,1841,1193;s64_91_2,35,1840,1191;s65_91_0,35,1854,1192;s72_91_0,48,1942,1189;s72_91_1,48,1942,1187;s88_91_0,8,2147,1191;s88_91_1,8,2145,1192;s94_91_0,12,2230,1186;s94_91_1,12,2231,1187;s95_91_0,28,2239,1189;s99_91_0,32,2293,1192;s114_91_0,27,2492,1192;s114_91_1,27,2490,1193;s114_91_2,27,2492,1191;s115_91_0,28,2504,1188;s131_91_0,45,2713,1186;s131_91_1,45,2712,1184;s131_91_2,45,2715,1186;s136_91_0,44,2775,1189;s138_91_0,44,2801,1189;s138_91_1,44,2803,1189;s139_91_0,44,2816,1186;s139_91_1,44,2816,1188;s20_92_0,50,1264,1206;s20_92_1,50,1262,1205;s36_92_0,12,1478,1205;s37_92_0,12,1489,1204;s37_92_1,12,1488,1206;s39_92_0,27,1517,1201;s40_92_0,27,1528,1203;s41_92_0,28,1542,1206;s42_92_0,28,1555,1204;s42_92_1,28,1553,1204;s56_92_0,32,1731,1201;s56_92_1,32,1729,1202;s56_92_2,32,1732,1199;s57_92_0,8,1748,1203;s57_92_1,8,1746,1202;s57_92_2,8,1750,1202;s64_92_0,11,1835,1204;s64_92_1,11,1833,1205;s69_92_0,27,1901,1204;s69_92_1,27,1899,1204;s70_92_0,8,1919,1206;s86_92_0,46,2128,1206;s86_92_1,46,2128,1205;s86_92_2,46,2130,1207;s98_92_0,28,2282,1206;s98_92_1,28,2284,1205;s98_92_2,28,2281,1207;s115_92_0,28,2500,1200;s115_92_1,28,2498,1201;s115_92_2,28,2500,1199;s18_93_0,44,1243,1212;s18_93_1,44,1245,1211;s19_93_0,44,1253,1217;s21_93_0,44,1276,1217;s21_93_1,44,1277,1219;s35_93_0,12,1463,1215;s37_93_0,29,1485,1217;s37_93_1,29,1486,1215;s40_93_0,28,1523,1212;s42_93_0,32,1550,1217;s42_93_1,32,1549,1218;s56_93_0,8,1735,1219;s61_93_0,29,1796,1219;s61_93_1,29,1797,1221;s62_93_0,29,1814,1216;s62_93_1,29,1814,1215;s66_93_0,35,1867,1215;s67_93_0,43,1877,1217;s70_93_0,41,1920,1213;s72_93_0,48,1939,1216;s87_93_0,41,2135,1219;s87_93_1,41,2133,1217;s89_93_0,8,2163,1217;s94_93_0,28,2232,1217;s96_93_0,29,2257,1217;s98_93_0,29,2278,1217;s98_93_1,29,2278,1219;s98_93_2,29,2276,1216;s99_93_0,27,2292,1215;s99_93_1,27,2290,1215;s116_93_0,12,2514,1213;s116_93_1,12,2516,1213;s118_93_0,12,2539,1218;s118_93_1,12,2540,1219;s119_93_0,28,2556,1217;s119_93_1,28,2554,1218;s119_93_2,28,2557,1216;s20_94_0,4,1265,1225;s20_94_1,4,1266,1226;s34_94_0,29,1451,1230;s34_94_1,29,1453,1229;s36_94_0,29,1477,1226;s36_94_1,29,1479,1225;s40_94_0,27,1527,1228;s40_94_1,27,1529,1229;s40_94_2,27,1525,1229;s41_94_0,27,1537,1226;s41_94_1,27,1535,1226;s55_94_0,8,1724,1229;s60_94_0,8,1788,1229;s60_94_1,8,1789,1228;s61_94_0,29,1797,1229;s61_94_1,29,1795,1227;s61_94_2,29,1799,1229;s62_94_0,8,1813,1225;s63_94_0,27,1828,1230;s63_94_1,27,1829,1232;s68_94_0,43,1887,1230;s68_94_1,43,1886,1228;s69_94_0,8,1904,1228;s69_94_1,8,1904,1226;s69_94_2,8,1906,1229;s72_94_0,27,1944,1228;s85_94_0,8,2114,1226;s85_94_1,8,2113,1227;s87_94_0,46,2135,1228;s87_94_1,46,2133,1228;s87_94_2,46,2136,1226;s90_94_0,8,2180,1228;s95_94_0,8,2238,1229;s96_94_0,29,2256,1226;s98_94_0,28,2277,1229;s98_94_1,28,2277,1230;s98_94_2,28,2277,1227;s99_94_0,8,2295,1231;s99_94_1,8,2297,1231;s99_94_2,8,2294,1233;s117_94_0,28,2525,1231;s117_94_1,28,2526,1232;s120_94_0,27,2566,1229;s120_94_1,27,2565,1228;s120_94_2,27,2568,1229;s121_94_0,28,2581,1230;s121_94_1,28,2581,1232;s16_95_0,4,1215,1241;s22_95_0,44,1291,1242;s23_95_0,44,1308,1238;s23_95_1,44,1307,1237;s25_95_0,4,1328,1244;s25_95_1,4,1327,1242;s26_95_0,50,1342,1245;s26_95_1,50,1341,1247;s34_95_0,29,1449,1243;s34_95_1,29,1447,1243;s34_95_2,29,1450,1241;s35_95_0,29,1464,1245;s35_95_1,29,1463,1247;s38_95_0,12,1497,1238;s38_95_1,12,1496,1238;s39_95_0,12,1516,1242;s41_95_0,27,1539,1239;s41_95_1,27,1538,1240;s42_95_0,28,1556,1239;s61_95_0,8,1803,1245;s62_95_0,29,1814,1242;s62_95_1,29,1814,1240;s64_95_0,8,1836,1245;s65_95_0,8,1854,1242;s65_95_1,8,1855,1240;s67_95_0,11,1874,1238;s67_95_1,11,1872,1238;s67_95_2,11,1875,1237;s68_95_0,27,1892,1242;s87_95_0,41,2138,1238;s87_95_1,41,2139,1240;s87_95_2,41,2136,1238;s88_95_0,41,2149,1241;s91_95_0,41,2186,1243;s91_95_1,41,2187,1244;s95_95_0,29,2245,1238;s95_95_1,29,2243,1238;s96_95_0,29,2256,1242;s96_95_1,29,2258,1241;s98_95_0,28,2282,1244;s99_95_0,28,2293,1242;s99_95_1,28,2291,1240;s114_95_0,27,2488,1239;s114_95_1,27,2487,1240;s116_95_0,28,2511,1241;s119_95_0,12,2553,1239;s119_95_1,12,2552,1238;s11_96_0,44,1151,1256;s18_96_0,44,1238,1254;s19_96_0,50,1253,1257;s19_96_1,50,1255,1257;s22_96_0,44,1290,1258;s22_96_1,44,1291,1257;s23_96_0,4,1302,1254;s25_96_0,44,1328,1254;s25_96_1,44,1326,1254;s26_96_0,50,1347,1256;s26_96_1,50,1347,1254;s26_96_2,50,1348,1257;s27_96_0,50,1361,1256;s28_96_0,4,1367,1258;s28_96_1,4,1368,1259;s36_96_0,12,1476,1251;s36_96_1,12,1478,1250;s39_96_0,29,1513,1257;s39_96_1,29,1512,1255;s55_96_0,28,1725,1256;s56_96_0,8,1731,1257;s57_96_0,8,1749,1258;s59_96_0,27,1777,1251;s59_96_1,27,1779,1252;s59_96_2,27,1775,1252;s62_96_0,29,1812,1251;s62_96_1,29,1813,1249;s62_96_2,29,1813,1252;s64_96_0,8,1837,1253;s64_96_1,8,1835,1252;s65_96_0,27,1850,1256;s65_96_1,27,1852,1256;s69_96_0,8,1903,1254;s69_96_1,8,1901,1253;s69_96_2,8,1905,1253;s71_96_0,27,1927,1258;s87_96_0,41,2136,1256;s89_96_0,41,2162,1256;s98_96_0,28,2282,1253;s98_96_1,28,2283,1254;s98_96_2,28,2280,1253;s99_96_0,28,2290,1251;s99_96_1,28,2292,1251;s99_96_2,28,2289,1252;s115_96_0,29,2500,1255;s115_96_1,29,2502,1254;s117_96_0,12,2528,1256;s117_96_1,12,2530,1257;s119_96_0,12,2551,1257;s119_96_1,12,2549,1257;s121_96_0,51,2582,1256;s121_96_1,51,2582,1257;s121_96_2,51,2580,1255;s14_97_0,4,1186,1264;s14_97_1,4,1188,1263;s15_97_0,44,1200,1268;s15_97_1,44,1202,1267;s15_97_2,44,1200,1270;s18_97_0,44,1241,1267;s19_97_0,4,1253,1268;s20_97_0,50,1268,1267;s20_97_1,50,1267,1266;s25_97_0,44,1332,1268;s25_97_1,44,1333,1266;s26_97_0,44,1342,1269;s57_97_0,29,1746,1271;s57_97_1,29,1746,1273;s57_97_2,29,1745,1270;s64_97_0,8,1839,1268;s64_97_1,8,1839,1266;s64_97_2,8,1839,1269;s67_97_0,29,1874,1270;s67_97_1,29,1873,1269;s72_97_0,48,1940,1264;s72_97_1,48,1941,1265;s73_97_0,48,1952,1264;s73_97_1,48,1954,1264;s76_97_0,8,1994,1269;s76_97_1,8,1996,1268;s78_97_0,48,2024,1264;s78_97_1,48,2026,1264;s79_97_0,8,2036,1270;s79_97_1,8,2036,1272;s81_97_0,8,2063,1270;s81_97_1,8,2061,1271;s83_97_0,47,2084,1267;s83_97_1,47,2085,1269;s97_97_0,29,2269,1266;s115_97_0,29,2500,1269;s115_97_1,29,2498,1269;s116_97_0,12,2511,1264;s119_97_0,51,2554,1269;s119_97_1,51,2556,1269;s10_98_0,50,1137,1281;s10_98_1,50,1136,1282;s10_98_2,50,1137,1279;s11_98_0,44,1148,1283;s11_98_1,44,1146,1284;s11_98_2,44,1148,1281;s12_98_0,47,1166,1283;s12_98_1,47,1165,1282;s14_98_0,47,1192,1280;s14_98_1,47,1193,1281;s14_98_2,47,1190,1280;s15_98_0,49,1201,1282;s17_98_0,49,1224,1282;s18_98_0,47,1238,1284;s18_98_1,47,1238,1286;s20_98_0,47,1270,1282;s20_98_1,47,1268,1282;s20_98_2,47,1271,1280;s24_98_0,52,1321,1279;s25_98_0,49,1332,1282;s25_98_1,49,1333,1284;s25_98_2,49,1331,1282;s26_98_0,44,1342,1277;s27_98_0,4,1358,1281;s28_98_0,44,1370,1283;s29_98_0,44,1385,1281;s39_98_0,12,1517,1283;s39_98_1,12,1517,1281;s40_98_0,29,1527,1277;s55_98_0,27,1724,1281;s57_98_0,29,1746,1281;s57_98_1,29,1747,1280;s58_98_0,29,1762,1281;s58_98_1,29,1764,1281;s62_98_0,8,1814,1282;s67_98_0,29,1880,1281;s68_98_0,29,1894,1284;s68_98_1,29,1894,1286;s68_98_2,29,1893,1283;s77_98_0,8,2010,1282;s77_98_1,8,2008,1281;s81_98_0,41,2058,1281;s81_98_1,41,2059,1280;s84_98_0,41,2101,1280;s84_98_1,41,2103,1280;s85_98_0,47,2114,1280;s85_98_1,47,2113,1282;s89_98_0,8,2166,1283;s90_98_0,8,2177,1280;s90_98_1,8,2177,1279;s90_98_2,8,2179,1281;s96_98_0,33,2257,1283;s96_98_1,33,2256,1281;s98_98_0,29,2284,1281;s99_98_0,28,2296,1281;s99_98_1,28,2295,1282;s100_98_0,28,2310,1283;s100_98_1,28,2312,1283;s100_98_2,28,2308,1284;s101_98_0,8,2319,1280;s101_98_1,8,2318,1279;s103_98_0,28,2346,1283;s103_98_1,28,2345,1283;s103_98_2,28,2348,1282;s106_98_0,32,2381,1278;s106_98_1,32,2379,1278;s106_98_2,32,2382,1277;s108_98_0,27,2411,1280;s117_98_0,51,2531,1284;s117_98_1,51,2533,1284;s117_98_2,51,2530,1286;s9_99_0,4,1125,1293;s9_99_1,4,1127,1292;s9_99_2,4,1124,1294;s11_99_0,47,1152,1295;s11_99_1,47,1150,1294;s11_99_2,47,1153,1295;s12_99_0,49,1165,1290;s12_99_1,49,1163,1290;s13_99_0,47,1179,1293;s13_99_1,47,1179,1291;s13_99_2,47,1181,1294;s14_99_0,52,1192,1296;s14_99_1,52,1191,1297;s19_99_0,47,1250,1297;s19_99_1,47,1252,1296;s20_99_0,47,1266,1297;s24_99_0,47,1319,1295;s24_99_1,47,1319,1297;s25_99_0,49,1333,1297;s28_99_0,50,1370,1293;s28_99_1,50,1368,1292;s28_99_2,50,1371,1292;s29_99_0,4,1381,1293;s29_99_1,4,1381,1291;s42_99_0,42,1556,1295;s59_99_0,29,1776,1294;s59_99_1,29,1778,1294;s60_99_0,29,1785,1290;s62_99_0,27,1809,1295;s64_99_0,29,1836,1296;s64_99_1,29,1836,1295;s70_99_0,8,1917,1293;s70_99_1,8,1919,1293;s70_99_2,8,1916,1294;s71_99_0,8,1928,1293;s71_99_1,8,1929,1293;s74_99_0,27,1967,1293;s74_99_1,27,1967,1291;s75_99_0,8,1984,1294;s75_99_1,8,1982,1294;s78_99_0,41,2022,1293;s80_99_0,8,2045,1296;s80_99_1,8,2047,1297;s85_99_0,41,2114,1296;s85_99_1,41,2114,1298;s86_99_0,8,2123,1292;s86_99_1,8,2124,1291;s86_99_2,8,2123,1294;s89_99_0,8,2163,1296;s89_99_1,8,2163,1298;s89_99_2,8,2162,1295;s90_99_0,8,2173,1294;s104_99_0,27,2361,1297;s105_99_0,12,2372,1296;s105_99_1,12,2372,1295;s105_99_2,12,2373,1297;s106_99_0,28,2381,1290;s106_99_1,28,2381,1292;s107_99_0,27,2398,1294;s107_99_1,27,2398,1296;s108_99_0,28,2412,1296;s111_99_0,12,2451,1290;s111_99_1,12,2450,1289;s113_99_0,12,2479,1296;s113_99_1,12,2481,1296;s113_99_2,12,2478,1297;s118_99_0,12,2542,1295;s118_99_1,12,2542,1293;s12_100_0,47,1159,1309;s12_100_1,47,1158,1310;s12_100_2,47,1158,1308;s25_100_0,52,1328,1305;s26_100_0,49,1345,1307;s26_100_1,49,1343,1306;s26_100_2,49,1347,1307;s28_100_0,50,1370,1310;s30_100_0,50,1396,1310;s58_100_0,8,1760,1308;s58_100_1,8,1761,1310;s58_100_2,8,1758,1308;s61_100_0,27,1797,1307;s61_100_1,27,1798,1308;s61_100_2,27,1795,1306;s62_100_0,8,1809,1310;s68_100_0,27,1891,1308;s68_100_1,27,1893,1309;s69_100_0,41,1903,1309;s70_100_0,27,1920,1304;s70_100_1,27,1922,1303;s71_100_0,8,1928,1303;s72_100_0,27,1944,1308;s74_100_0,8,1965,1308;s78_100_0,8,2021,1310;s78_100_1,8,2023,1309;s79_100_0,41,2034,1309;s82_100_0,41,2070,1306;s83_100_0,8,2084,1305;s96_100_0,29,2252,1310;s96_100_1,29,2250,1309;s100_100_0,28,2303,1306;s100_100_1,28,2303,1308;s103_100_0,29,2343,1307;s108_100_0,12,2408,1308;s109_100_0,12,2420,1308;s112_100_0,24,2464,1308;s112_100_1,24,2466,1308;s112_100_2,24,2462,1309;s113_100_0,12,2479,1307;s116_100_0,51,2515,1310;s116_100_1,51,2517,1310;s118_100_0,12,2544,1307;s118_100_1,12,2545,1309;s118_100_2,12,2542,1307;s11_101_0,47,1149,1322;s11_101_1,47,1150,1323;s27_101_0,44,1354,1322;s27_101_1,44,1355,1324;s27_101_2,44,1352,1322;s29_101_0,44,1385,1319;s29_101_1,44,1384,1320;s30_101_0,44,1394,1322;s30_101_1,44,1396,1322;s47_101_0,32,1621,1320;s50_101_0,28,1659,1318;s50_101_1,28,1661,1318;s62_101_0,8,1813,1322;s62_101_1,8,1814,1321;s63_101_0,29,1824,1316;s63_101_1,29,1823,1314;s63_101_2,29,1826,1316;s67_101_0,27,1874,1323;s68_101_0,29,1888,1316;s68_101_1,29,1890,1316;s69_101_0,41,1902,1320;s69_101_1,41,1904,1320;s70_101_0,41,1917,1319;s70_101_1,41,1915,1319;s70_101_2,41,1918,1317;s71_101_0,27,1927,1322;s71_101_1,27,1929,1323;s72_101_0,27,1944,1321;s73_101_0,41,1954,1318;s73_101_1,41,1953,1316;s74_101_0,8,1965,1319;s74_101_1,8,1964,1318;s74_101_2,8,1967,1319;s76_101_0,27,1994,1323;s76_101_1,27,1993,1322;s77_101_0,27,2010,1319;s78_101_0,8,2021,1319;s78_101_1,8,2022,1317;s79_101_0,8,2037,1319;s80_101_0,41,2047,1321;s80_101_1,41,2045,1321;s80_101_2,41,2048,1319;s82_101_0,41,2076,1321;s82_101_1,41,2076,1322;s82_101_2,41,2074,1320;s83_101_0,41,2082,1323;s85_101_0,41,2115,1322;s85_101_1,41,2113,1322;s87_101_0,41,2135,1320;s87_101_1,41,2136,1322;s87_101_2,41,2133,1320;s101_101_0,29,2319,1320;s101_101_1,29,2318,1319;s106_101_0,12,2388,1322;s106_101_1,12,2389,1322;s106_101_2,12,2387,1324;s107_101_0,12,2394,1319;s109_101_0,51,2425,1323;s109_101_1,51,2425,1322;s115_101_0,12,2501,1319;s115_101_1,12,2501,1318;s115_101_2,12,2502,1320;s9_102_0,4,1121,1335;s13_102_0,52,1176,1334;s13_102_1,52,1178,1333;s25_102_0,47,1328,1333;s29_102_0,50,1387,1330;s29_102_1,50,1385,1331;s30_102_0,44,1396,1334;s30_102_1,44,1395,1333;s43_102_0,12,1565,1331;s44_102_0,24,1581,1330;s44_102_1,24,1581,1332;s45_102_0,12,1593,1332;s47_102_0,27,1615,1335;s47_102_1,27,1615,1334;s47_102_2,27,1616,1336;s48_102_0,28,1629,1333;s52_102_0,28,1686,1335;s52_102_1,28,1688,1336;s52_102_2,28,1684,1335;s53_102_0,27,1692,1334;s53_102_1,27,1690,1334;s56_102_0,8,1737,1332;s57_102_0,29,1749,1335;s57_102_1,29,1748,1333;s58_102_0,27,1760,1336;s60_102_0,8,1790,1331;s61_102_0,8,1796,1329;s61_102_1,8,1797,1330;s70_102_0,27,1914,1334;s70_102_1,27,1916,1333;s71_102_0,8,1927,1335;s71_102_1,8,1927,1333;s75_102_0,27,1979,1335;s75_102_1,27,1977,1336;s76_102_0,27,1995,1332;s76_102_1,27,1994,1331;s77_102_0,41,2004,1334;s81_102_0,41,2058,1329;s81_102_1,41,2059,1330;s83_102_0,8,2082,1332;s83_102_1,8,2080,1332;s98_102_0,33,2278,1334;s98_102_1,33,2278,1336;s98_102_2,33,2277,1333;s100_102_0,8,2304,1336;s100_102_1,8,2303,1335;s103_102_0,29,2345,1332;s103_102_1,29,2345,1330;s104_102_0,33,2357,1335;s106_102_0,27,2386,1331;s106_102_1,27,2385,1330;s107_102_0,12,2401,1329;s108_102_0,51,2412,1332;s108_102_1,51,2412,1334;s108_102_2,51,2411,1331;s110_102_0,51,2433,1333;s114_102_0,12,2490,1335;s114_102_1,12,2492,1336;s7_103_0,50,1095,1348;s25_103_0,52,1332,1349;s25_103_1,52,1330,1349;s29_103_0,50,1385,1346;s30_103_0,44,1395,1349;s30_103_1,44,1394,1350;s44_103_0,12,1579,1346;s44_103_1,12,1580,1346;s47_103_0,12,1617,1348;s49_103_0,28,1641,1347;s50_103_0,28,1658,1349;s54_103_0,27,1709,1347;s54_103_1,27,1711,1348;s54_103_2,27,1707,1347;s60_103_0,8,1788,1348;s60_103_1,8,1790,1348;s63_103_0,8,1823,1345;s63_103_1,8,1821,1346;s63_103_2,8,1824,1344;s72_103_0,41,1946,1346;s72_103_1,41,1944,1346;s77_103_0,41,2009,1346;s78_103_0,41,2019,1346;s78_103_1,41,2019,1345;s80_103_0,8,2048,1346;s80_103_1,8,2049,1346;s81_103_0,8,2057,1345;s81_103_1,8,2058,1346;s99_103_0,33,2292,1345;s103_103_0,8,2346,1346;s103_103_1,8,2346,1344;s105_103_0,8,2372,1349;s105_103_1,8,2370,1349;s106_103_0,27,2385,1345;s107_103_0,12,2395,1346;s107_103_1,12,2394,1346;s110_103_0,12,2436,1343;s110_103_1,12,2437,1343;s111_103_0,51,2449,1347;s111_103_1,51,2447,1347;s111_103_2,51,2451,1346;s136_103_0,53,2775,1349;s137_103_0,33,2791,1345;s137_103_1,33,2791,1343;s8_104_0,44,1109,1355;s9_104_0,44,1126,1360;s9_104_1,44,1127,1359;s12_104_0,47,1163,1356;s12_104_1,47,1162,1355;s47_104_0,29,1615,1360;s49_104_0,28,1641,1359;s49_104_1,28,1640,1358;s50_104_0,28,1659,1360;s50_104_1,28,1657,1359;s51_104_0,28,1667,1362;s51_104_1,28,1665,1361;s51_104_2,28,1669,1361;s52_104_0,27,1681,1357;s52_104_1,27,1680,1359;s53_104_0,28,1696,1358;s54_104_0,28,1710,1362;s54_104_1,28,1711,1360;s54_104_2,28,1710,1363;s56_104_0,29,1732,1362;s56_104_1,29,1732,1360;s56_104_2,29,1734,1363;s57_104_0,27,1750,1356;s57_104_1,27,1751,1356;s57_104_2,27,1749,1357;s59_104_0,29,1776,1356;s70_104_0,8,1917,1362;s70_104_1,8,1916,1362;s71_104_0,8,1933,1362;s72_104_0,27,1942,1358;s72_104_1,27,1940,1358;s75_104_0,27,1980,1357;s78_104_0,8,2018,1361;s78_104_1,8,2016,1361;s79_104_0,27,2031,1356;s102_104_0,29,2332,1362;s103_104_0,33,2342,1358;s106_104_0,33,2381,1360;s106_104_1,33,2380,1362;s109_104_0,51,2424,1358;s109_104_1,51,2425,1357;s113_104_0,51,2472,1358;s136_104_0,53,2777,1359;s136_104_1,53,2777,1357;s137_104_0,33,2789,1362;s137_104_1,33,2790,1360;s139_104_0,53,2810,1361;s140_104_0,53,2827,1358;s140_104_1,53,2828,1360;s140_104_2,53,2825,1358;s7_105_0,50,1094,1375;s7_105_1,50,1094,1377;s9_105_0,44,1121,1368;s24_105_0,52,1321,1369;s24_105_1,52,1322,1370;s29_105_0,50,1383,1368;s30_105_0,4,1397,1372;s47_105_0,29,1618,1375;s47_105_1,29,1618,1377;s47_105_2,29,1617,1374;s48_105_0,29,1631,1372;s48_105_1,29,1630,1371;s54_105_0,27,1712,1369;s54_105_1,27,1711,1368;s54_105_2,27,1714,1369;s55_105_0,8,1723,1369;s55_105_1,8,1721,1369;s76_105_0,41,1997,1370;s76_105_1,41,1995,1370;s76_105_2,41,1998,1369;s77_105_0,41,2008,1371;s77_105_1,41,2010,1371;s78_105_0,8,2020,1368;s79_105_0,41,2032,1372;s79_105_1,41,2030,1372;s79_105_2,41,2033,1370;s80_105_0,41,2045,1374;s80_105_1,41,2043,1374;s80_105_2,41,2046,1373;s82_105_0,8,2072,1369;s82_105_1,8,2074,1369;s101_105_0,8,2321,1374;s102_105_0,29,2333,1370;s102_105_1,29,2332,1371;s102_105_2,29,2333,1368;s104_105_0,29,2356,1375;s104_105_1,29,2358,1376;s104_105_2,29,2354,1375;s105_105_0,29,2374,1372;s106_105_0,28,2385,1372;s106_105_1,28,2383,1372;s137_105_0,33,2786,1372;s137_105_1,33,2788,1371;s139_105_0,54,2813,1371;s139_105_1,54,2814,1370;s140_105_0,53,2826,1372;s140_105_1,53,2825,1370;s7_106_0,50,1099,1384;s7_106_1,50,1101,1383;s10_106_0,44,1137,1388;s11_106_0,52,1151,1383;s26_106_0,7,1342,1386;s26_106_1,7,1344,1386;s26_106_2,7,1340,1387;s27_106_0,50,1354,1384;s27_106_1,50,1356,1383;s75_106_0,41,1980,1385;s75_106_1,41,1982,1385;s78_106_0,41,2021,1383;s78_106_1,41,2023,1382;s81_106_0,8,2062,1383;s81_106_1,8,2060,1383;s102_106_0,33,2330,1382;s105_106_0,8,2374,1381;s106_106_0,28,2383,1387;s106_106_1,28,2385,1387;s106_106_2,28,2381,1388;s128_106_0,33,2672,1387;s128_106_1,33,2672,1389;s128_106_2,33,2671,1386;s130_106_0,54,2693,1384;s132_106_0,33,2723,1387;s133_106_0,53,2733,1388;s137_106_0,33,2789,1386;s138_106_0,53,2798,1384;s138_106_1,53,2798,1385;s139_106_0,33,2814,1387;s141_106_0,33,2842,1383;s8_107_0,44,1113,1394;s8_107_1,44,1114,1393;s10_107_0,50,1139,1397;s10_107_1,50,1140,1398;s12_107_0,49,1162,1396;s24_107_0,18,1320,1400;s24_107_1,18,1322,1400;s121_107_0,53,2578,1400;s121_107_1,53,2578,1399;s125_107_0,33,2635,1399;s132_107_0,54,2720,1396;s132_107_1,54,2722,1396;s133_107_0,53,2734,1398;s133_107_1,53,2732,1397;s133_107_2,53,2736,1398;s134_107_0,54,2748,1394;s135_107_0,33,2760,1397;s136_107_0,53,2773,1400;s136_107_1,53,2772,1399;s138_107_0,54,2800,1400;s138_107_1,54,2801,1398;s138_107_2,54,2801,1401;s139_107_0,54,2814,1401;s140_107_0,33,2823,1397;s140_107_1,33,2821,1397;s141_107_0,33,2842,1400;s141_107_1,33,2844,1400;s142_107_0,33,2854,1400;s142_107_1,33,2854,1399;s142_107_2,33,2855,1402;s144_107_0,53,2878,1398;s144_107_1,53,2878,1400;s146_107_0,53,2904,1398;s146_107_1,53,2902,1399;s8_108_0,44,1113,1409;s8_108_1,44,1111,1410;s10_108_0,50,1139,1414;s11_108_0,50,1147,1413;s12_108_0,49,1161,1407;s12_108_1,49,1162,1406;s13_108_0,52,1173,1410;s13_108_1,52,1171,1411;s25_108_0,36,1333,1412;s119_108_0,53,2557,1410;s119_108_1,53,2555,1410;s120_108_0,53,2570,1412;s127_108_0,51,2656,1414;s128_108_0,53,2668,1410;s128_108_1,53,2668,1411;s130_108_0,54,2694,1410;s130_108_1,54,2692,1409;s130_108_2,54,2696,1410;s131_108_0,53,2707,1412;s131_108_1,53,2705,1413;s135_108_0,53,2762,1407;s135_108_1,53,2761,1405;s135_108_2,53,2764,1407;s141_108_0,33,2842,1413;s141_108_1,33,2842,1411;s142_108_0,53,2854,1410;s142_108_1,53,2856,1411;s12_109_0,49,1159,1422;s12_109_1,49,1158,1423;s13_109_0,52,1175,1421;s15_109_0,47,1199,1422;s15_109_1,47,1198,1421;s15_109_2,47,1201,1421;s16_109_0,11,1215,1420;s16_109_1,11,1214,1422;s17_109_0,47,1225,1420;s17_109_1,47,1226,1422;s18_109_0,47,1242,1422;s27_109_0,36,1355,1424;s27_109_1,36,1356,1426;s27_109_2,36,1353,1425;s29_109_0,36,1387,1424;s29_109_1,36,1385,1423;s29_109_2,36,1389,1423;s119_109_0,51,2552,1426;s119_109_1,51,2550,1425;s121_109_0,53,2578,1426;s121_109_1,53,2579,1424;s121_109_2,53,2579,1427;s123_109_0,51,2609,1427;s124_109_0,33,2615,1423;s129_109_0,54,2681,1423;s129_109_1,54,2680,1421;s129_109_2,54,2683,1423;s130_109_0,33,2693,1425;s131_109_0,54,2707,1424;s131_109_1,54,2707,1423;s133_109_0,33,2735,1424;s133_109_1,33,2737,1424;s134_109_0,33,2749,1426;s135_109_0,53,2759,1425;s135_109_1,53,2758,1424;s135_109_2,53,2761,1426;s136_109_0,54,2778,1425;s136_109_1,54,2779,1424;s136_109_2,54,2778,1426;s137_109_0,33,2785,1421;s137_109_1,33,2786,1420;s141_109_0,33,2840,1425;s141_109_1,33,2839,1426;s145_109_0,33,2889,1427;s9_110_0,44,1121,1437;s9_110_1,44,1121,1436;s10_110_0,44,1137,1440;s10_110_1,44,1139,1441;s10_110_2,44,1135,1440;s11_110_0,4,1149,1437;s12_110_0,47,1165,1438;s12_110_1,47,1165,1436;s12_110_2,47,1166,1439;s13_110_0,47,1174,1436;s14_110_0,52,1186,1435;s14_110_1,52,1186,1436;s15_110_0,49,1200,1438;s15_110_1,49,1199,1439;s15_110_2,49,1200,1436;s17_110_0,49,1230,1436;s17_110_1,49,1230,1434;s17_110_2,49,1231,1437;s18_110_0,49,1239,1433;s18_110_1,49,1241,1433;s21_110_0,47,1282,1437;s25_110_0,7,1335,1439;s25_110_1,7,1337,1439;s25_110_2,7,1334,1440;s26_110_0,36,1348,1433;s26_110_1,36,1347,1435;s27_110_0,36,1358,1438;s27_110_1,36,1356,1438;s27_110_2,36,1359,1437;s119_110_0,33,2551,1436;s125_110_0,33,2632,1439;s125_110_1,33,2633,1440;s131_110_0,33,2711,1438;s131_110_1,33,2712,1437;s138_110_0,54,2801,1437;s138_110_1,54,2801,1435;s138_110_2,54,2802,1438;s141_110_0,33,2842,1436;s141_110_1,33,2842,1435;s141_110_2,33,2843,1438;s144_110_0,54,2876,1437;s144_110_1,54,2878,1438;s144_110_2,54,2874,1438;s145_110_0,53,2889,1436;s145_110_1,53,2887,1437;s147_110_0,33,2914,1440;s147_110_1,33,2915,1438;s149_110_0,53,2947,1437;s149_110_1,53,2949,1437;s149_110_2,53,2945,1437;s11_111_0,44,1151,1449;s12_111_0,44,1163,1446;s13_111_0,50,1174,1449;s13_111_1,50,1174,1448;s17_111_0,47,1227,1448;s17_111_1,47,1227,1447;s20_111_0,49,1266,1450;s21_111_0,52,1276,1451;s21_111_1,52,1278,1452;s23_111_0,7,1307,1447;s24_111_0,36,1317,1451;s26_111_0,36,1344,1453;s26_111_1,36,1345,1453;s115_111_0,51,2502,1453;s118_111_0,33,2543,1446;s118_111_1,33,2541,1445;s124_111_0,53,2616,1453;s125_111_0,51,2628,1451;s125_111_1,51,2630,1450;s127_111_0,33,2654,1451;s127_111_1,33,2655,1450;s127_111_2,33,2655,1453;s128_111_0,54,2672,1451;s128_111_1,54,2673,1450;s131_111_0,53,2708,1451;s132_111_0,54,2720,1446;s132_111_1,54,2721,1447;s132_111_2,54,2718,1446;s134_111_0,54,2749,1449;s136_111_0,53,2774,1452;s137_111_0,33,2787,1447;s137_111_1,33,2785,1447;s137_111_2,33,2787,1445;s138_111_0,53,2799,1452;s139_111_0,53,2812,1449;s148_111_0,54,2928,1452;s148_111_1,54,2927,1451;s150_111_0,53,2953,1452;s13_112_0,44,1174,1460;s13_112_1,44,1174,1458;s13_112_2,44,1175,1461;s14_112_0,50,1186,1465;s14_112_1,50,1184,1465;s14_112_2,50,1187,1464;s16_112_0,50,1212,1460;s16_112_1,50,1212,1462;s17_112_0,44,1228,1459;s17_112_1,44,1230,1459;s20_112_0,50,1264,1465;s20_112_1,50,1263,1464;s21_112_0,50,1278,1464;s26_112_0,50,1347,1462;s115_112_0,53,2505,1462;s115_112_1,53,2503,1462;s115_112_2,53,2507,1462;s118_112_0,53,2542,1461;s118_112_1,53,2542,1462;s124_112_0,53,2619,1463;s128_112_0,33,2673,1466;s128_112_1,33,2671,1466;s134_112_0,33,2747,1460;s134_112_1,33,2748,1462;s138_112_0,54,2800,1463;s141_112_0,33,2839,1463;s141_112_1,33,2837,1464;s142_112_0,53,2851,1460;s147_112_0,33,2918,1461;s147_112_1,33,2920,1461;s147_112_2,33,2918,1463;s148_112_0,53,2928,1466;s148_112_1,53,2929,1464;s13_113_0,50,1177,1477;s14_113_0,44,1191,1472;s14_113_1,44,1189,1471;s18_113_0,44,1242,1477;s20_113_0,50,1266,1475;s20_113_1,50,1268,1474;s21_113_0,36,1280,1477;s21_113_1,36,1278,1477;s24_113_0,2,1319,1478;s118_113_0,51,2539,1478;s118_113_1,51,2541,1478;s125_113_0,33,2629,1476;s126_113_0,24,2646,1478;s126_113_1,24,2646,1476;s128_113_0,20,2667,1475;s128_113_1,20,2669,1475;s128_113_2,20,2666,1475;s129_113_0,24,2686,1478;s129_113_1,24,2686,1479;s129_113_2,24,2684,1477;s134_113_0,24,2750,1478;s134_113_1,24,2752,1477;s134_113_2,24,2750,1479;s137_113_0,23,2788,1478;s138_113_0,20,2800,1479;s138_113_1,20,2802,1478;s139_113_0,33,2813,1475;s139_113_1,33,2815,1475;s141_113_0,53,2839,1478;s142_113_0,54,2854,1477;s142_113_1,54,2853,1476;s143_113_0,33,2863,1477;s143_113_1,33,2861,1477;s145_113_0,53,2894,1478;s145_113_1,53,2894,1479;s145_113_2,53,2892,1477;s146_113_0,33,2906,1476;s146_113_1,33,2908,1476;s151_113_0,53,2968,1475;s151_113_1,53,2969,1475;s23_114_0,2,1305,1485;s117_114_0,53,2524,1491;s120_114_0,33,2569,1485;s120_114_1,33,2570,1483;s121_114_0,33,2582,1488;s121_114_1,33,2583,1489;s127_114_0,23,2661,1489;s127_114_1,23,2662,1490;s127_114_2,23,2659,1488;s128_114_0,19,2670,1492;s128_114_1,19,2668,1492;s130_114_0,20,2694,1486;s132_114_0,19,2726,1490;s132_114_1,19,2727,1491;s134_114_0,23,2749,1490;s134_114_1,23,2747,1491;s136_114_0,20,2775,1487;s136_114_1,20,2775,1488;s140_114_0,54,2825,1492;s140_114_1,54,2826,1493;s142_114_0,53,2849,1491;s142_114_1,53,2850,1492;s147_114_0,33,2917,1491;s148_114_0,33,2933,1490;s148_114_1,33,2935,1491;s34_115_0,55,1447,1503;s34_115_1,55,1446,1502;s102_115_0,10,2331,1503;s114_115_0,53,2492,1499;s115_115_0,53,2503,1502;s115_115_1,53,2501,1501;s115_115_2,53,2505,1501;s117_115_0,33,2528,1503;s117_115_1,33,2529,1502;s118_115_0,33,2538,1501;s118_115_1,33,2538,1500;s118_115_2,33,2540,1502;s119_115_0,51,2557,1505;s120_115_0,54,2563,1504;s122_115_0,33,2596,1505;s122_115_1,33,2595,1506;s124_115_0,33,2616,1499;s135_115_0,24,2761,1501;s139_115_0,20,2816,1505;s140_115_0,33,2828,1502;s142_115_0,54,2849,1498;s143_115_0,54,2869,1503;s143_115_1,54,2871,1502;s143_115_2,54,2869,1505;s145_115_0,53,2890,1498;s146_115_0,54,2905,1504;s146_115_1,54,2906,1503;s147_115_0,53,2916,1501;s150_115_0,53,2954,1505;s150_115_1,53,2955,1507;s150_115_2,53,2952,1504;s152_115_0,33,2986,1501;s33_116_0,56,1436,1517;s34_116_0,57,1452,1516;s35_116_0,55,1462,1515;s35_116_1,55,1463,1513;s35_116_2,55,1462,1516;s36_116_0,56,1476,1515;s39_116_0,55,1512,1518;s40_116_0,55,1527,1515;s40_116_1,55,1529,1514;s45_116_0,56,1595,1518;s45_116_1,56,1593,1518;s45_116_2,56,1595,1517;s46_116_0,56,1604,1517;s46_116_1,56,1603,1519;s47_116_0,57,1620,1515;s50_116_0,57,1654,1518;s99_116_0,10,2290,1517;s101_116_0,16,2319,1516;s102_116_0,16,2330,1517;s104_116_0,16,2357,1516;s116_116_0,53,2517,1517;s116_116_1,53,2517,1515;s117_116_0,51,2526,1517;s118_116_0,33,2540,1516;s118_116_1,33,2539,1517;s119_116_0,53,2550,1514;s119_116_1,53,2552,1514;s119_116_2,53,2549,1515;s124_116_0,54,2616,1511;s124_116_1,54,2614,1512;s139_116_0,20,2810,1516;s139_116_1,20,2810,1518;s140_116_0,20,2823,1517;s143_116_0,33,2866,1514;s143_116_1,33,2867,1515;s143_116_2,33,2864,1514;s144_116_0,54,2876,1516;s144_116_1,54,2874,1516;s144_116_2,54,2876,1515;s145_116_0,54,2892,1516;s145_116_1,54,2892,1517;s145_116_2,54,2891,1514;s148_116_0,54,2929,1515;s151_116_0,54,2966,1518;s33_117_0,56,1439,1528;s33_117_1,56,1441,1529;s34_117_0,56,1449,1529;s34_117_1,56,1448,1530;s35_117_0,55,1464,1529;s37_117_0,56,1490,1530;s38_117_0,57,1504,1527;s41_117_0,55,1541,1526;s41_117_1,55,1543,1526;s46_117_0,57,1606,1526;s46_117_1,57,1607,1528;s48_117_0,56,1631,1530;s48_117_1,56,1631,1531;s49_117_0,55,1642,1528;s49_117_1,55,1643,1529;s49_117_2,55,1640,1527;s50_117_0,55,1658,1528;s53_117_0,55,1693,1526;s53_117_1,55,1695,1525;s55_117_0,55,1719,1529;s103_117_0,10,2344,1524;s103_117_1,10,2344,1522;s106_117_0,16,2384,1529;s106_117_1,16,2385,1530;s107_117_0,16,2399,1530;s107_117_1,16,2398,1528;s118_117_0,33,2543,1527;s118_117_1,33,2542,1526;s119_117_0,33,2554,1530;s119_117_1,33,2555,1529;s119_117_2,33,2555,1532;s122_117_0,53,2592,1524;s125_117_0,20,2629,1530;s126_117_0,23,2646,1525;s126_117_1,23,2645,1524;s138_117_0,19,2800,1530;s145_117_0,33,2892,1529;s148_117_0,33,2934,1530;s148_117_1,33,2934,1529;s148_117_2,33,2936,1531;s149_117_0,53,2941,1529;s149_117_1,53,2943,1528;s152_117_0,54,2979,1531;s152_117_1,54,2978,1530;s33_118_0,56,1433,1543;s33_118_1,56,1435,1543;s33_118_2,56,1432,1544;s34_118_0,55,1450,1542;s34_118_1,55,1449,1541;s35_118_0,57,1459,1541;s35_118_1,57,1461,1540;s37_118_0,56,1488,1541;s37_118_1,56,1489,1539;s37_118_2,56,1489,1542;s38_118_0,55,1499,1543;s38_118_1,55,1498,1544;s43_118_0,55,1565,1541;s43_118_1,55,1564,1540;s44_118_0,57,1577,1542;s44_118_1,57,1577,1540;s46_118_0,57,1606,1537;s46_118_1,57,1607,1538;s46_118_2,57,1604,1536;s47_118_0,55,1619,1541;s47_118_1,55,1617,1540;s47_118_2,55,1620,1540;s50_118_0,57,1657,1544;s50_118_1,57,1655,1545;s56_118_0,57,1738,1542;s56_118_1,57,1739,1543;s97_118_0,10,2271,1542;s97_118_1,10,2269,1541;s103_118_0,16,2346,1543;s103_118_1,16,2345,1542;s103_118_2,16,2348,1543;s107_118_0,10,2401,1541;s107_118_1,10,2401,1543;s116_118_0,33,2511,1542;s116_118_1,33,2510,1541;s120_118_0,53,2567,1542;s120_118_1,53,2565,1543;s123_118_0,54,2603,1540;s123_118_1,54,2604,1539;s123_118_2,54,2604,1542;s139_118_0,24,2816,1542;s145_118_0,33,2890,1540;s145_118_1,33,2891,1542;s145_118_2,33,2889,1540;s146_118_0,54,2901,1542;s146_118_1,54,2901,1541;s146_118_2,54,2902,1544;s147_118_0,53,2920,1543;s147_118_1,53,2919,1541;s147_118_2,53,2921,1543;s149_118_0,54,2944,1541;s149_118_1,54,2946,1541;s149_118_2,54,2943,1542;s150_118_0,33,2958,1544;s153_118_0,53,2995,1542;s153_118_1,53,2994,1540;s32_119_0,57,1426,1556;s33_119_0,55,1438,1554;s45_119_0,58,1590,1553;s45_119_1,58,1590,1552;s46_119_0,59,1605,1555;s46_119_1,59,1604,1554;s46_119_2,59,1607,1555;s49_119_0,58,1640,1554;s50_119_0,55,1659,1551;s50_119_1,55,1658,1550;s51_119_0,57,1669,1557;s52_119_0,55,1686,1555;s54_119_0,55,1710,1555;s54_119_1,55,1712,1554;s57_119_0,56,1746,1555;s100_119_0,10,2309,1554;s100_119_1,10,2307,1555;s100_119_2,10,2310,1553;s101_119_0,10,2321,1556;s101_119_1,10,2323,1555;s105_119_0,16,2375,1553;s105_119_1,16,2377,1552;s107_119_0,10,2395,1550;s117_119_0,54,2528,1553;s117_119_1,54,2528,1552;s118_119_0,54,2539,1554;s118_119_1,54,2540,1552;s120_119_0,33,2566,1553;s120_119_1,33,2566,1554;s121_119_0,33,2580,1555;s125_119_0,24,2632,1552;s125_119_1,24,2634,1553;s138_119_0,24,2802,1556;s138_119_1,24,2804,1555;s138_119_2,24,2802,1558;s141_119_0,33,2836,1557;s141_119_1,33,2838,1557;s143_119_0,33,2864,1555;s145_119_0,0,2889,1555;s148_119_0,33,2931,1554;s148_119_1,33,2933,1553;s149_119_0,54,2941,1557;s149_119_1,54,2940,1557;s151_119_0,54,2968,1555;s151_119_1,54,2967,1555;s27_120_0,57,1359,1568;s27_120_1,57,1360,1569;s28_120_0,60,1372,1567;s28_120_1,60,1374,1568;s30_120_0,57,1400,1568;s31_120_0,55,1406,1568;s32_120_0,55,1424,1566;s32_120_1,55,1425,1565;s33_120_0,56,1437,1563;s33_120_1,56,1439,1563;s39_120_0,61,1511,1569;s39_120_1,61,1513,1570;s39_120_2,61,1509,1569;s42_120_0,59,1550,1569;s44_120_0,59,1578,1568;s47_120_0,59,1619,1565;s47_120_1,59,1617,1566;s47_120_2,59,1618,1563;s48_120_0,61,1634,1570;s48_120_1,61,1636,1569;s53_120_0,55,1696,1567;s53_120_1,55,1694,1566;s54_120_0,56,1708,1568;s54_120_1,56,1709,1567;s58_120_0,57,1763,1566;s58_120_1,57,1763,1568;s100_120_0,10,2305,1568;s104_120_0,16,2358,1568;s105_120_0,16,2375,1569;s118_120_0,33,2541,1568;s118_120_1,33,2539,1568;s118_120_2,33,2542,1567;s119_120_0,54,2551,1567;s119_120_1,54,2552,1568;s122_120_0,33,2596,1568;s122_120_1,33,2598,1568;s123_120_0,33,2608,1569;s123_120_1,33,2608,1570;s124_120_0,53,2621,1568;s142_120_0,54,2852,1566;s142_120_1,54,2853,1566;s142_120_2,54,2850,1568;s143_120_0,53,2867,1570;s143_120_1,53,2869,1571;s145_120_0,6,2892,1569;s145_120_1,6,2894,1569;s151_120_0,39,2971,1569;s151_120_1,39,2970,1570;s26_121_0,55,1345,1582;s26_121_1,55,1346,1580;s27_121_0,60,1360,1576;s27_121_1,60,1358,1577;s29_121_0,60,1384,1581;s29_121_1,60,1382,1580;s29_121_2,60,1385,1581;s33_121_0,57,1439,1583;s35_121_0,59,1465,1582;s36_121_0,61,1471,1581;s49_121_0,59,1643,1582;s49_121_1,59,1642,1581;s50_121_0,58,1656,1581;s52_121_0,55,1683,1576;s52_121_1,55,1682,1575;s55_121_0,55,1722,1581;s59_121_0,57,1776,1580;s59_121_1,57,1776,1579;s60_121_0,60,1790,1581;s60_121_1,60,1791,1580;s100_121_0,10,2305,1578;s101_121_0,10,2321,1579;s101_121_1,10,2323,1580;s106_121_0,10,2386,1581;s106_121_1,10,2388,1582;s106_121_2,10,2384,1581;s119_121_0,53,2550,1579;s119_121_1,53,2552,1579;s122_121_0,53,2595,1580;s122_121_1,53,2594,1579;s122_121_2,53,2596,1581;s123_121_0,53,2608,1580;s123_121_1,53,2608,1582;s123_121_2,53,2606,1579;s125_121_0,20,2633,1582;s126_121_0,19,2645,1578;s126_121_1,19,2647,1577;s126_121_2,19,2646,1580;s145_121_0,39,2893,1579;s145_121_1,39,2894,1577;s146_121_0,0,2905,1581;s146_121_1,0,2903,1581;s147_121_0,0,2918,1581;s150_121_0,0,2957,1581;s150_121_1,0,2957,1579;s151_121_0,39,2968,1581;s25_122_0,60,1329,1593;s30_122_0,57,1398,1593;s31_122_0,60,1412,1594;s33_122_0,57,1432,1594;s34_122_0,58,1451,1595;s36_122_0,61,1474,1596;s36_122_1,61,1473,1594;s52_122_0,56,1681,1591;s52_122_1,56,1682,1590;s57_122_0,55,1751,1589;s57_122_1,55,1750,1588;s59_122_0,60,1776,1596;s59_122_1,60,1777,1594;s59_122_2,60,1777,1597;s60_122_0,60,1788,1595;s100_122_0,10,2304,1594;s102_122_0,10,2332,1595;s102_122_1,10,2331,1596;s102_122_2,10,2332,1594;s105_122_0,10,2371,1593;s105_122_1,10,2372,1593;s106_122_0,16,2383,1593;s106_122_1,16,2381,1594;s115_122_0,53,2499,1593;s115_122_1,53,2497,1592;s115_122_2,53,2501,1593;s117_122_0,2,2526,1594;s118_122_0,2,2542,1592;s119_122_0,2,2551,1590;s119_122_1,2,2551,1589;s119_122_2,2,2553,1591;s123_122_0,54,2605,1595;s123_122_1,54,2603,1595;s123_122_2,54,2607,1595;s127_122_0,19,2656,1595;s127_122_1,19,2654,1595;s127_122_2,19,2657,1594;s139_122_0,24,2814,1596;s139_122_1,24,2816,1597;s140_122_0,53,2826,1594;s142_122_0,39,2855,1590;s142_122_1,39,2854,1591;s148_122_0,6,2934,1596;s148_122_1,6,2934,1597;s149_122_0,39,2947,1595;s149_122_1,39,2945,1594;s26_123_0,60,1347,1606;s28_123_0,55,1374,1608;s28_123_1,55,1373,1606;s29_123_0,55,1385,1607;s29_123_1,55,1385,1605;s32_123_0,55,1420,1608;s32_123_1,55,1418,1608;s33_123_0,55,1439,1607;s34_123_0,61,1451,1607;s35_123_0,59,1464,1609;s35_123_1,59,1465,1608;s36_123_0,61,1474,1602;s36_123_1,61,1473,1600;s49_123_0,61,1642,1607;s49_123_1,61,1644,1605;s50_123_0,59,1658,1606;s50_123_1,59,1656,1607;s53_123_0,56,1698,1603;s53_123_1,56,1699,1605;s53_123_2,56,1696,1603;s55_123_0,55,1724,1609;s59_123_0,62,1774,1609;s87_123_0,45,2136,1607;s87_123_1,45,2135,1605;s87_123_2,45,2138,1607;s104_123_0,10,2356,1605;s105_123_0,10,2374,1605;s116_123_0,1,2518,1607;s118_123_0,2,2540,1607;s118_123_1,2,2542,1607;s118_123_2,2,2538,1607;s119_123_0,2,2553,1607;s119_123_1,2,2551,1606;s119_123_2,2,2554,1606;s123_123_0,2,2609,1603;s123_123_1,2,2611,1603;s125_123_0,24,2631,1605;s126_123_0,24,2641,1602;s126_123_1,24,2639,1602;s126_123_2,24,2643,1601;s138_123_0,19,2803,1609;s145_123_0,39,2889,1608;s145_123_1,39,2888,1609;s145_123_2,39,2890,1607;s146_123_0,39,2902,1608;s148_123_0,0,2931,1608;s26_124_0,60,1342,1622;s26_124_1,60,1343,1621;s26_124_2,60,1343,1624;s27_124_0,60,1361,1615;s28_124_0,57,1372,1618;s33_124_0,57,1438,1622;s33_124_1,57,1439,1620;s35_124_0,61,1460,1619;s35_124_1,61,1459,1619;s36_124_0,59,1476,1620;s36_124_1,59,1476,1618;s50_124_0,61,1659,1619;s50_124_1,61,1658,1621;s61_124_0,60,1803,1621;s61_124_1,60,1801,1622;s82_124_0,45,2075,1622;s83_124_0,51,2087,1618;s83_124_1,51,2089,1617;s85_124_0,45,2115,1618;s86_124_0,45,2127,1619;s86_124_1,45,2128,1618;s90_124_0,45,2180,1622;s101_124_0,16,2318,1618;s101_124_1,16,2318,1617;s101_124_2,16,2319,1620;s116_124_0,2,2512,1621;s116_124_1,2,2513,1620;s116_124_2,2,2511,1622;s120_124_0,1,2565,1620;s126_124_0,20,2645,1616;s126_124_1,20,2647,1617;s126_124_2,20,2643,1616;s128_124_0,19,2673,1619;s128_124_1,19,2675,1618;s129_124_0,23,2686,1621;s130_124_0,23,2694,1622;s130_124_1,23,2696,1622;s132_124_0,23,2723,1622;s132_124_1,23,2721,1623;s136_124_0,19,2775,1619;s136_124_1,19,2776,1619;s138_124_0,24,2803,1619;s141_124_0,39,2842,1620;s141_124_1,39,2843,1622;s141_124_2,39,2840,1620;s146_124_0,0,2901,1620;s147_124_0,6,2921,1621;s150_124_0,0,2955,1620;s28_125_0,57,1370,1635;s29_125_0,60,1381,1631;s32_125_0,55,1419,1632;s32_125_1,55,1420,1630;s33_125_0,57,1438,1635;s33_125_1,57,1438,1636;s34_125_0,58,1450,1634;s34_125_1,58,1449,1634;s36_125_0,59,1476,1634;s54_125_0,56,1706,1634;s54_125_1,56,1707,1635;s57_125_0,56,1745,1635;s58_125_0,55,1759,1633;s58_125_1,55,1760,1631;s60_125_0,62,1785,1632;s60_125_1,62,1785,1633;s64_125_0,62,1836,1631;s64_125_1,62,1835,1633;s80_125_0,51,2045,1635;s80_125_1,51,2043,1634;s85_125_0,45,2111,1629;s85_125_1,45,2112,1628;s87_125_0,45,2140,1629;s87_125_1,45,2139,1628;s87_125_2,45,2142,1630;s91_125_0,51,2189,1635;s118_125_0,1,2537,1631;s118_125_1,1,2535,1631;s118_125_2,1,2538,1630;s119_125_0,1,2554,1635;s119_125_1,1,2556,1634;s121_125_0,1,2582,1631;s121_125_1,1,2583,1633;s122_125_0,1,2589,1628;s122_125_1,1,2589,1627;s122_125_2,1,2591,1629;s124_125_0,2,2619,1629;s124_125_1,2,2619,1631;s125_125_0,2,2628,1634;s127_125_0,20,2655,1632;s127_125_1,20,2655,1631;s128_125_0,24,2668,1632;s128_125_1,24,2668,1631;s128_125_2,24,2670,1633;s135_125_0,23,2758,1632;s136_125_0,23,2777,1635;s141_125_0,0,2841,1633;s141_125_1,0,2839,1632;s143_125_0,6,2863,1628;s143_125_1,6,2863,1629;s143_125_2,6,2861,1627;s148_125_0,39,2933,1635;s149_125_0,0,2943,1633;s149_125_1,0,2945,1633;s26_126_0,60,1346,1643;s26_126_1,60,1345,1641;s28_126_0,55,1370,1643;s28_126_1,55,1371,1644;s31_126_0,60,1406,1647;s31_126_1,60,1407,1649;s32_126_0,57,1423,1646;s54_126_0,55,1705,1646;s55_126_0,57,1720,1645;s56_126_0,55,1735,1644;s59_126_0,60,1777,1642;s59_126_1,60,1775,1642;s59_126_2,60,1778,1642;s63_126_0,60,1824,1645;s63_126_1,60,1822,1644;s64_126_0,62,1836,1643;s65_126_0,62,1853,1643;s66_126_0,60,1867,1646;s66_126_1,60,1869,1645;s80_126_0,51,2047,1646;s83_126_0,45,2086,1648;s83_126_1,45,2088,1647;s84_126_0,45,2095,1641;s84_126_1,45,2093,1641;s85_126_0,45,2112,1644;s86_126_0,51,2125,1648;s86_126_1,51,2123,1648;s86_126_2,51,2126,1647;s87_126_0,45,2141,1648;s87_126_1,45,2140,1650;s88_126_0,45,2152,1643;s89_126_0,51,2164,1648;s89_126_1,51,2164,1650;s91_126_0,45,2186,1645;s91_126_1,45,2188,1646;s93_126_0,45,2212,1645;s93_126_1,45,2210,1644;s94_126_0,51,2227,1647;s94_126_1,51,2227,1649;s115_126_0,2,2505,1648;s115_126_1,2,2507,1648;s119_126_0,1,2550,1643;s119_126_1,1,2548,1644;s125_126_0,2,2634,1646;s127_126_0,53,2656,1648;s127_126_1,53,2656,1647;s128_126_0,24,2668,1644;s128_126_1,24,2669,1643;s128_126_2,24,2668,1645;s130_126_0,53,2699,1647;s130_126_1,53,2700,1646;s131_126_0,23,2709,1644;s131_126_1,23,2708,1645;s131_126_2,23,2708,1643;s135_126_0,20,2760,1647;s135_126_1,20,2758,1646;s136_126_0,24,2775,1646;s136_126_1,24,2776,1647;s144_126_0,6,2875,1646;s145_126_0,39,2890,1645;s145_126_1,39,2889,1643;s150_126_0,0,2953,1645;s150_126_1,0,2953,1644;s26_127_0,55,1348,1658;s26_127_1,55,1349,1656;s31_127_0,55,1407,1657;s33_127_0,57,1433,1656;s36_127_0,61,1475,1660;s50_127_0,61,1654,1655;s55_127_0,55,1720,1661;s55_127_1,55,1718,1660;s55_127_2,55,1722,1661;s56_127_0,55,1733,1658;s56_127_1,55,1734,1659;s56_127_2,55,1731,1658;s60_127_0,62,1789,1656;s60_127_1,62,1787,1656;s62_127_0,62,1812,1660;s63_127_0,60,1829,1660;s69_127_0,60,1903,1659;s69_127_1,60,1904,1660;s78_127_0,51,2023,1654;s81_127_0,45,2061,1660;s85_127_0,51,2109,1660;s85_127_1,51,2107,1659;s89_127_0,45,2162,1659;s91_127_0,51,2190,1658;s117_127_0,1,2525,1657;s117_127_1,1,2523,1656;s117_127_2,1,2526,1656;s119_127_0,2,2554,1658;s121_127_0,2,2579,1660;s121_127_1,2,2578,1660;s125_127_0,1,2632,1658;s125_127_1,1,2630,1657;s128_127_0,33,2674,1657;s128_127_1,33,2672,1658;s129_127_0,53,2681,1659;s129_127_1,53,2681,1658;s132_127_0,54,2720,1657;s132_127_1,54,2721,1656;s133_127_0,33,2737,1659;s133_127_1,33,2736,1660;s133_127_2,33,2737,1657;s136_127_0,53,2778,1655;s136_127_1,53,2778,1654;s138_127_0,33,2798,1661;s141_127_0,0,2843,1660;s141_127_1,0,2843,1661;s25_128_0,55,1334,1668;s31_128_0,57,1410,1673;s31_128_1,57,1410,1672;s31_128_2,57,1411,1674;s34_128_0,61,1450,1668;s34_128_1,61,1451,1669;s49_128_0,61,1645,1673;s50_128_0,61,1656,1672;s56_128_0,55,1735,1674;s56_128_1,55,1733,1675;s59_128_0,60,1772,1674;s60_128_0,62,1783,1672;s62_128_0,60,1810,1673;s62_128_1,60,1810,1674;s62_128_2,60,1808,1672;s65_128_0,60,1855,1674;s65_128_1,60,1856,1674;s65_128_2,60,1853,1674;s68_128_0,62,1891,1667;s77_128_0,51,2007,1672;s77_128_1,51,2009,1673;s80_128_0,51,2045,1672;s80_128_1,51,2044,1674;s80_128_2,51,2044,1671;s83_128_0,45,2084,1673;s87_128_0,45,2139,1670;s87_128_1,45,2138,1671;s92_128_0,45,2204,1670;s92_128_1,45,2203,1671;s92_128_2,45,2203,1669;s93_128_0,51,2218,1670;s93_128_1,51,2219,1671;s95_128_0,45,2242,1672;s119_128_0,1,2555,1672;s121_128_0,1,2577,1670;s121_128_1,1,2578,1669;s121_128_2,1,2577,1671;s124_128_0,2,2620,1673;s124_128_1,2,2621,1674;s125_128_0,2,2630,1668;s125_128_1,2,2631,1669;s125_128_2,2,2628,1668;s126_128_0,1,2644,1671;s128_128_0,54,2672,1668;s128_128_1,54,2670,1669;s135_128_0,54,2760,1669;s135_128_1,54,2758,1668;s136_128_0,53,2773,1669;s136_128_1,53,2773,1668;s137_128_0,33,2785,1672;s137_128_1,33,2787,1672;s138_128_0,6,2802,1670;s25_129_0,55,1333,1684;s25_129_1,55,1331,1684;s28_129_0,60,1374,1683;s28_129_1,60,1372,1684;s29_129_0,57,1380,1686;s29_129_1,57,1379,1686;s31_129_0,60,1411,1684;s49_129_0,59,1647,1681;s57_129_0,56,1747,1682;s57_129_1,56,1747,1684;s59_129_0,60,1771,1683;s60_129_0,60,1786,1680;s60_129_1,60,1788,1679;s62_129_0,62,1814,1684;s62_129_1,62,1814,1683;s62_129_2,62,1815,1685;s63_129_0,60,1829,1683;s63_129_1,60,1831,1684;s64_129_0,62,1836,1686;s64_129_1,62,1837,1685;s64_129_2,62,1835,1687;s66_129_0,62,1865,1685;s66_129_1,62,1863,1686;s66_129_2,62,1866,1684;s79_129_0,45,2034,1682;s82_129_0,51,2075,1685;s82_129_1,51,2076,1684;s82_129_2,51,2076,1687;s85_129_0,51,2108,1683;s86_129_0,45,2126,1684;s88_129_0,45,2154,1681;s88_129_1,45,2155,1680;s96_129_0,45,2253,1681;s119_129_0,1,2555,1684;s120_129_0,1,2564,1685;s120_129_1,1,2564,1683;s121_129_0,1,2578,1687;s122_129_0,1,2590,1681;s122_129_1,1,2588,1681;s122_129_2,1,2591,1680;s123_129_0,2,2602,1684;s123_129_1,2,2600,1685;s124_129_0,2,2622,1687;s124_129_1,2,2620,1686;s125_129_0,1,2629,1684;s125_129_1,1,2627,1685;s130_129_0,54,2693,1685;s132_129_0,33,2721,1687;s133_129_0,53,2736,1680;s145_129_0,0,2888,1681;s145_129_1,0,2886,1681;s145_129_2,0,2889,1680;s26_130_0,60,1346,1695;s27_130_0,57,1355,1696;s27_130_1,57,1354,1695;s29_130_0,60,1380,1700;s29_130_1,60,1381,1701;s32_130_0,55,1426,1698;s32_130_1,55,1424,1698;s32_130_2,55,1427,1697;s33_130_0,60,1434,1698;s34_130_0,58,1447,1698;s34_130_1,58,1445,1699;s50_130_0,59,1653,1698;s50_130_1,59,1653,1696;s51_130_0,58,1672,1693;s59_130_0,62,1773,1700;s59_130_1,62,1775,1701;s61_130_0,62,1796,1697;s61_130_1,62,1795,1698;s61_130_2,62,1797,1695;s68_130_0,60,1894,1698;s70_130_0,60,1917,1696;s70_130_1,60,1919,1695;s80_130_0,51,2048,1699;s80_130_1,51,2050,1699;s81_130_0,45,2056,1700;s81_130_1,45,2056,1702;s82_130_0,51,2069,1696;s85_130_0,51,2114,1697;s85_130_1,51,2112,1697;s89_130_0,45,2167,1696;s89_130_1,45,2169,1695;s89_130_2,45,2167,1698;s91_130_0,45,2193,1699;s92_130_0,45,2204,1699;s92_130_1,45,2206,1699;s94_130_0,51,2229,1698;s94_130_1,51,2231,1698;s118_130_0,1,2541,1697;s118_130_1,1,2543,1698;s118_130_2,1,2539,1698;s120_130_0,2,2568,1700;s121_130_0,2,2578,1698;s121_130_1,2,2580,1698;s122_130_0,1,2592,1693;s122_130_1,1,2594,1694;s122_130_2,1,2590,1694;s123_130_0,2,2604,1693;s125_130_0,1,2632,1698;s125_130_1,1,2633,1697;s125_130_2,1,2632,1700;s128_130_0,33,2674,1698;s128_130_1,33,2674,1696;s128_130_2,33,2676,1698;s129_130_0,33,2680,1698;s130_130_0,54,2700,1696;s131_130_0,33,2713,1696;s132_130_0,54,2719,1696;s132_130_1,54,2717,1697;s133_130_0,33,2738,1695;s133_130_1,33,2738,1693;s134_130_0,33,2746,1700;s27_131_0,55,1356,1710;s37_131_0,61,1484,1712;s37_131_1,61,1486,1712;s42_131_0,61,1555,1713;s43_131_0,59,1567,1708;s43_131_1,59,1566,1709;s47_131_0,59,1619,1708;s47_131_1,59,1618,1706;s49_131_0,58,1646,1712;s51_131_0,59,1666,1712;s56_131_0,57,1733,1713;s57_131_0,62,1744,1713;s59_131_0,60,1777,1711;s68_131_0,62,1892,1708;s81_131_0,51,2061,1709;s81_131_1,51,2063,1709;s82_131_0,51,2075,1712;s82_131_1,51,2076,1713;s91_131_0,45,2193,1706;s93_131_0,51,2218,1710;s94_131_0,45,2231,1712;s94_131_1,45,2233,1711;s95_131_0,45,2241,1710;s95_131_1,45,2242,1709;s95_131_2,45,2241,1712;s118_131_0,2,2543,1710;s118_131_1,2,2545,1711;s118_131_2,2,2542,1711;s119_131_0,1,2556,1711;s119_131_1,1,2555,1711;s120_131_0,1,2570,1713;s120_131_1,1,2572,1712;s120_131_2,1,2570,1714;s125_131_0,2,2634,1713;s126_131_0,2,2646,1711;s127_131_0,33,2661,1709;s129_131_0,53,2680,1709;s133_131_0,53,2735,1712;s135_131_0,33,2760,1708;s138_131_0,6,2801,1709;s138_131_1,6,2800,1710;s29_132_0,60,1384,1719;s30_132_0,55,1396,1722;s30_132_1,55,1396,1721;s32_132_0,60,1425,1719;s32_132_1,60,1425,1721;s33_132_0,60,1432,1723;s35_132_0,58,1464,1725;s35_132_1,58,1465,1724;s47_132_0,58,1616,1726;s48_132_0,58,1628,1721;s51_132_0,55,1667,1724;s56_132_0,55,1735,1720;s56_132_1,55,1737,1720;s57_132_0,60,1750,1724;s57_132_1,60,1752,1725;s57_132_2,60,1749,1726;s61_132_0,60,1798,1724;s61_132_1,60,1798,1725;s61_132_2,60,1796,1723;s62_132_0,60,1809,1723;s62_132_1,60,1809,1724;s63_132_0,62,1825,1725;s63_132_1,62,1826,1724;s63_132_2,62,1825,1727;s68_132_0,60,1888,1722;s69_132_0,62,1900,1725;s76_132_0,51,1991,1722;s76_132_1,51,1991,1723;s76_132_2,51,1990,1721;s77_132_0,51,2007,1723;s77_132_1,51,2008,1725;s77_132_2,51,2005,1723;s79_132_0,51,2033,1725;s83_132_0,45,2085,1723;s84_132_0,51,2099,1720;s84_132_1,51,2097,1719;s85_132_0,51,2114,1725;s85_132_1,51,2116,1724;s85_132_2,51,2114,1726;s86_132_0,51,2125,1721;s87_132_0,51,2135,1725;s87_132_1,51,2137,1724;s89_132_0,51,2162,1724;s89_132_1,51,2161,1723;s89_132_2,51,2164,1724;s91_132_0,45,2193,1723;s91_132_1,45,2191,1722;s130_132_0,53,2699,1720;s132_132_0,33,2721,1725;s132_132_1,33,2719,1726;s132_132_2,33,2721,1724;s31_133_0,55,1410,1737;s37_133_0,59,1489,1735;s37_133_1,59,1489,1734;s37_133_2,59,1490,1736;s44_133_0,55,1581,1737;s50_133_0,57,1654,1736;s50_133_1,57,1652,1735;s54_133_0,55,1709,1739;s56_133_0,60,1737,1739;s56_133_1,60,1737,1738;s64_133_0,62,1839,1738;s64_133_1,62,1839,1736;s64_133_2,62,1840,1739;s65_133_0,60,1855,1738;s65_133_1,60,1854,1739;s66_133_0,60,1864,1736;s66_133_1,60,1864,1737;s66_133_2,60,1863,1735;s76_133_0,51,1994,1732;s76_133_1,51,1992,1731;s85_133_0,45,2110,1738;s85_133_1,45,2111,1739;s86_133_0,45,2126,1736;s86_133_1,45,2128,1736;s131_133_0,33,2709,1737;s131_133_1,33,2710,1738;s131_133_2,33,2707,1738;s132_133_0,53,2720,1738;s132_133_1,53,2720,1739;s30_134_0,57,1399,1749;s30_134_1,57,1401,1749;s33_134_0,57,1437,1749;s33_134_1,57,1439,1750;s33_134_2,57,1436,1750;s37_134_0,56,1486,1749;s37_134_1,56,1484,1749;s37_134_2,56,1487,1747;s41_134_0,55,1537,1749;s43_134_0,56,1566,1752;s46_134_0,56,1604,1750;s49_134_0,57,1640,1750;s49_134_1,57,1642,1749;s51_134_0,55,1670,1752;s51_134_1,55,1670,1753;s52_134_0,55,1683,1748;s52_134_1,55,1682,1749;s52_134_2,55,1684,1747;s55_134_0,62,1722,1751;s56_134_0,60,1735,1749;s56_134_1,60,1736,1748;s56_134_2,60,1736,1751;s58_134_0,62,1762,1751;s58_134_1,62,1764,1751;s60_134_0,60,1789,1747;s64_134_0,62,1842,1751;s64_134_1,62,1841,1753;s64_134_2,62,1841,1750;s69_134_0,60,1904,1748;s80_134_0,45,2049,1748;s80_134_1,45,2047,1748;s87_134_0,51,2136,1749;s87_134_1,51,2138,1748;s87_134_2,51,2136,1750;s88_134_0,51,2147,1749;s88_134_1,51,2148,1748;s89_134_0,45,2165,1749;s90_134_0,45,2177,1749;s90_134_1,45,2179,1748;s94_134_0,51,2230,1750;s34_135_0,60,1447,1762;s34_135_1,60,1448,1763;s35_135_0,55,1463,1763;s35_135_1,55,1465,1763;s36_135_0,57,1473,1761;s36_135_1,57,1472,1762;s38_135_0,57,1503,1765;s42_135_0,56,1554,1762;s42_135_1,56,1555,1763;s42_135_2,56,1552,1761;s45_135_0,55,1595,1763;s46_135_0,55,1603,1759;s48_135_0,56,1630,1764;s50_135_0,56,1658,1764;s51_135_0,55,1670,1759;s51_135_1,55,1672,1758;s51_135_2,55,1670,1761;s54_135_0,57,1712,1763;s54_135_1,57,1714,1763;s54_135_2,57,1711,1764;s55_135_0,56,1723,1765;s56_135_0,62,1735,1762;s56_135_1,62,1737,1762;s57_135_0,62,1750,1761;s57_135_1,62,1752,1759;s57_135_2,62,1751,1762;s66_135_0,62,1867,1763;s82_135_0,45,2069,1763;s82_135_1,45,2068,1763;s83_135_0,51,2083,1763;s83_135_1,51,2084,1763;s84_135_0,45,2098,1763;s84_135_1,45,2096,1762;s84_135_2,45,2100,1763;s85_135_0,51,2112,1762;s85_135_1,51,2114,1761;s85_135_2,51,2112,1763;s88_135_0,51,2152,1760;s88_135_1,51,2154,1760;s89_135_0,45,2165,1764;s89_135_1,45,2166,1763;s89_135_2,45,2166,1766;s29_136_0,60,1385,1776;s29_136_1,60,1383,1776;s30_136_0,57,1396,1776;s30_136_1,57,1394,1776;s31_136_0,60,1407,1778;s39_136_0,57,1513,1772;s40_136_0,57,1528,1771;s40_136_1,57,1526,1770;s42_136_0,57,1553,1777;s42_136_1,57,1552,1775;s43_136_0,55,1566,1774;s43_136_1,55,1564,1774;s46_136_0,57,1601,1776;s46_136_1,57,1599,1777;s58_136_0,62,1761,1776;s58_136_1,62,1762,1775;s60_136_0,62,1786,1777;s60_136_1,62,1787,1778;s60_136_2,62,1784,1777;s87_136_0,51,2136,1777;s87_136_1,51,2137,1776;s90_136_0,51,2174,1774;s90_136_1,51,2172,1774;s90_136_2,51,2176,1774;s59_137_0,62,1774,1789;s59_137_1,62,1773,1788;s41_138_0,57,1539,1800;s41_138_1,57,1539,1798;b0_0,11,4025,17;b0_1,8,4038,38;b0_2,8,4034,38;b0_3,11,4048,46;b0_4,11,4046,24;b0_5,8,4057,42;b0_6,8,4052,39;b0_7,32,4068,46;j0,63,4065,46;b1_0,42,4130,45;b1_1,32,4118,19;b1_2,42,4117,32;b1_3,28,4115,37;b1_4,28,4107,21;b1_5,28,4106,29;b1_6,42,4093,38;b1_7,28,4094,28;b1_8,28,4087,11;b1_9,28,4088,16;j1,64,4085,15;b2_0,27,4184,14;b2_1,32,4179,15;b2_2,27,4209,17;b2_3,27,4200,17;b2_4,27,4204,36;b2_5,27,4207,41;b2_6,28,4184,45;b2_7,32,4190,40;b2_8,27,4165,43;b2_9,32,4167,43;j2,65,4161,43;b3_0,24,4253,44;b3_1,42,4249,41;b3_2,24,4252,17;b3_3,24,4253,14;b3_4,24,4271,38;b3_5,42,4268,43;b3_6,28,4267,17;b3_7,24,4266,16;b3_8,42,4259,29;b3_9,42,4257,34;b3_10,28,4253,29;j3,66,4257,31;b4_0,67,4317,20;b4_1,67,4327,31;b4_2,2,4315,25;b4_3,67,4312,33;b4_4,67,4325,27;b4_5,67,4330,29;b4_6,67,4325,18;b4_7,2,4350,35;b4_8,7,4332,43;b4_9,7,4310,36;j4,68,4305,40;b5_0,53,4393,17;b5_1,53,4398,26;b5_2,69,4382,35;b5_3,51,4395,39;b5_4,51,4418,34;b5_5,51,4423,42;b5_6,51,4414,22;b5_7,69,4421,18;b5_8,51,4421,20;j5,70,4417,20;b6_0,33,4478,39;b6_1,33,4475,43;b6_2,33,4482,18;b6_3,40,4478,16;b6_4,33,4457,37;b6_5,33,4459,40;b6_6,40,4459,20;b6_7,33,4460,18;b6_8,33,4475,29;b6_9,40,4472,25;b6_10,40,4472,27;j6,71,4469,29;b7_0,45,4525,38;b7_1,44,4536,20;b7_2,44,4538,30;b7_3,45,4544,41;b7_4,72,4545,29;b7_5,72,4551,17;b7_6,45,4558,40;b7_7,72,4568,19;b7_8,44,4567,14;b8_0,73,4592,16;b8_1,72,4597,19;b8_2,72,4604,39;b8_3,74,4603,41;b8_4,74,4609,16;b8_5,72,4612,14;b8_6,74,4609,13;b8_7,72,4611,25;b8_8,72,4626,47;b8_9,74,4627,44;b8_10,73,4624,21;b8_11,74,4624,23;j8,75,4627,23;b9_0,76,4668,28;b9_1,76,4668,31;b9_2,29,4664,42;b9_3,76,4679,33;b9_4,12,4691,43;b9_5,76,4683,20;b9_6,12,4685,17;b9_7,76,4704,19;b9_8,12,4704,20;b9_9,12,4707,29;b10_0,76,4734,42;b10_1,29,4785,19;b10_2,29,4785,44;b10_3,33,4759,25;b10_4,33,4758,25;b10_5,33,4766,30;b10_6,76,4760,34;b10_7,33,4768,36;b10_8,76,4768,30;b10_9,33,4769,29;b10_10,76,4758,30;j10,77,4761,32;b11_0,29,4832,19;b11_1,29,4840,15;b11_2,29,4856,14;b11_3,29,4851,14;b11_4,78,4854,38;b11_5,29,4850,42;b11_6,29,4834,41;b11_7,78,4825,37;b11_8,78,4805,38;b11_9,29,4809,38;j11,79,4809,42;b12_0,47,4880,36;b12_1,43,4890,36;b12_2,47,4915,39;b12_3,47,4919,40;b12_4,47,4880,15;b12_5,47,4889,20;b12_6,76,4895,14;b12_7,47,4904,20;b12_8,76,4915,15;b12_9,76,4922,20;b12_10,43,4926,27;b12_11,76,4928,25;b12_12,47,4923,24;b13_0,76,4952,35;b13_1,76,4961,33;b13_2,76,4980,33;b13_3,76,4990,37;b13_4,80,4999,36;b13_5,80,4951,16;b13_6,47,4951,13;b13_7,80,5000,15;b13_8,80,4998,14;b13_9,76,4979,45;b13_10,80,4982,44;b13_11,76,4980,49;j13,81,4975,46;b14_0,82,5042,12;b14_1,82,5043,14;b14_2,83,5038,12;b14_3,82,5056,30;b14_4,82,5057,33;b14_5,82,5061,33;b14_6,83,5069,44;b14_7,84,5071,42;b14_8,82,5067,41;b14_9,84,5070,22;b14_10,82,5072,20;b14_11,83,5067,23;b15_0,85,5100,41;b15_1,83,5106,39;b15_2,83,5114,41;b15_3,82,5125,40;b15_4,85,5131,40;b15_5,83,5140,41;b15_6,85,5099,19;b15_7,85,5117,21;b15_8,83,5124,20;b15_9,85,5132,19;b15_10,85,5140,20;b15_11,85,5140,26;b15_12,83,5143,27;b15_13,85,5140,29;j15,86,5143,31;b16_0,87,5217,42;b16_1,88,5205,26;b16_2,88,5191,23;b16_3,87,5181,24;b16_4,88,5169,20;b16_5,87,5178,33;b16_6,73,5196,31;b16_7,88,5195,29;b16_8,88,5203,30;j16,89,5197,35;b17_0,90,5265,26;b17_1,91,5270,35;b17_2,91,5265,38;b17_3,91,5249,28;b17_4,91,5260,24;b17_5,90,5269,27;b17_6,91,5262,23;b17_7,91,5245,21;b17_8,90,5276,22;j17,92,5279,23;b18_0,87,5330,43;b18_1,73,5328,43;b18_2,74,5326,14;b18_3,87,5330,17;b18_4,87,5350,39;b18_5,73,5343,45;b18_6,73,5349,21;b18_7,74,5344,18;b18_8,74,5338,26;b18_9,87,5340,28;j18,93,5335,31;b19_0,78,5389,24;b19_1,29,5391,31;b19_2,29,5393,34;b19_3,78,5404,18;b19_4,78,5401,30;b19_5,78,5412,41;b19_6,78,5412,27;b19_7,29,5422,24;b19_8,78,5416,37;b19_9,78,5425,40;b19_10,23,5427,25;b19_11,23,5434,17;b20_0,78,5468,13;b20_1,78,5491,19;b20_2,29,5501,26;b20_3,76,5505,42;b20_4,76,5483,44;b20_5,29,5468,46;b20_6,29,5456,34;b20_7,78,5484,24;b20_8,29,5484,28;b20_9,76,5481,23;b20_10,29,5486,36;j20,94,5479,30;b21_0,95,5568,16;b21_1,95,5554,37;b21_2,96,5558,24;b21_3,95,5546,16;b21_4,96,5535,41;b21_5,95,5538,40;b21_6,95,5540,29;b21_7,96,5528,21;b21_8,95,5527,15;b21_9,69,5523,14;b22_0,97,5643,35;b22_1,98,5634,37;b22_2,96,5627,23;b22_3,97,5636,32;b22_4,98,5632,26;b22_5,96,5612,35;b22_6,98,5615,33;b22_7,97,5615,41;b22_8,98,5602,44;b22_9,96,5604,25;b22_10,97,5606,17;b22_11,96,5608,25;b22_12,96,5614,14;j22,99,5617,15;b23_0,97,5688,21;b23_1,96,5683,34;b23_2,95,5682,38;b23_3,96,5695,37;b23_4,96,5695,25;b23_5,96,5699,28;b23_6,96,5692,24;b23_7,97,5702,38;b23_8,96,5669,29;b23_9,96,5692,20;j23,100,5689,17;b24_0,11,5755,40;b24_1,11,5764,45;b24_2,8,5786,41;b24_3,8,5783,42;b24_4,8,5787,21;b24_5,11,5792,19;b24_6,8,5759,15;b24_7,11,5767,16;b24_8,11,5741,17;b24_9,8,5747,19;j24,101,5745,17;b25_0,42,5832,27;b25_1,28,5830,28;b25_2,42,5842,42;b25_3,42,5841,43;b25_4,28,5849,16;b25_5,28,5846,32;b25_6,42,5853,30;b25_7,28,5864,25;b25_8,42,5863,44;j25,102,5863,41;b26_0,76,5892,43;b26_1,76,5906,37;b26_2,29,5902,37;b26_3,29,5905,33;b26_4,29,5915,17;b26_5,76,5925,44;b26_6,76,5920,43;b26_7,29,5930,23;b26_8,76,5940,40;b26_9,76,5938,44;j26,103,5937,42;b27_0,104,5973,19;b27_1,104,5992,29;b27_2,105,5982,29;b27_3,106,5978,38;b27_4,104,5995,18;b27_5,106,6003,23;b27_6,104,5968,32;b27_7,104,5961,34;b27_8,106,6008,39;b28_0,105,4053,97;b28_1,107,4050,100;b28_2,108,4045,69;b28_3,105,4051,77;b28_4,105,4027,97;b28_5,108,4025,98;b28_6,107,4028,78;b28_7,107,4034,75;b28_8,107,4043,91;b28_9,107,4045,92;b28_10,108,4041,90;j28,109,4041,87;b29_0,74,4113,71;b29_1,74,4112,74;b29_2,73,4138,72;b29_3,74,4133,71;b29_4,73,4133,96;b29_5,72,4131,99;b29_6,72,4111,97;b29_7,73,4106,98;b29_8,74,4093,98;b29_9,74,4094,97;b30_0,87,4182,89;b30_1,74,4165,83;b30_2,87,4176,86;b30_3,73,4183,78;b30_4,73,4188,87;b30_5,73,4175,79;b30_6,87,4178,81;b30_7,73,4168,77;b30_8,87,4163,85;b30_9,73,4164,74;b30_10,73,4180,72;b30_11,74,4204,78;j30,110,4199,80;b31_0,72,4231,98;b31_1,44,4237,102;b31_2,44,4258,89;b31_3,44,4256,78;b31_4,72,4259,82;b31_5,44,4266,97;b31_6,44,4263,101;b31_7,72,4279,96;b31_8,45,4275,76;j31,111,4279,78;b32_0,45,4347,75;b32_1,45,4345,78;b32_2,51,4329,101;b32_3,45,4322,80;b32_4,44,4324,88;b32_5,45,4316,102;b32_6,45,4317,104;b32_7,44,4302,77;b32_8,45,4306,76;b32_9,51,4301,70;b33_0,44,4403,76;b33_1,72,4408,87;b33_2,74,4410,82;b33_3,72,4400,91;b33_4,74,4396,91;b33_5,72,4413,92;b33_6,44,4399,79;b33_7,72,4410,71;b33_8,44,4423,97;b33_9,74,4415,96;b33_10,44,4374,89;j33,112,4377,88;b34_0,33,4495,76;b34_1,51,4491,75;b34_2,33,4479,82;b34_3,40,4472,69;b34_4,33,4466,73;b34_5,51,4468,85;b34_6,33,4467,88;b34_7,40,4475,96;b34_8,51,4450,89;b34_9,33,4453,76;b35_0,45,4532,98;b35_1,44,4537,100;b35_2,51,4532,68;b35_3,44,4532,74;b35_4,45,4556,96;b35_5,44,4554,95;b35_6,44,4553,71;b35_7,44,4557,76;b35_8,45,4542,88;b35_9,44,4543,86;b35_10,44,4538,83;j35,113,4541,85;b36_0,33,4621,98;b36_1,76,4618,100;b36_2,12,4633,97;b36_3,12,4641,99;b36_4,33,4636,75;b36_5,76,4636,71;b36_6,33,4613,72;b36_7,12,4618,72;b36_8,33,4595,69;b36_9,76,4603,70;j36,114,4599,73;b37_0,76,4704,75;b37_1,76,4700,78;b37_2,76,4685,96;b37_3,80,4687,93;b37_4,76,4689,96;b37_5,76,4679,70;b37_6,115,4675,69;b37_7,76,4679,78;b37_8,76,4660,93;b37_9,80,4666,92;b37_10,76,4668,94;b38_0,76,4783,86;b38_1,76,4783,100;b38_2,80,4771,86;b38_3,80,4758,86;b38_4,76,4765,75;b38_5,115,4769,66;b38_6,80,4758,96;b38_7,115,4759,76;b38_8,80,4747,78;b38_9,115,4741,86;b38_10,80,4732,84;b38_11,80,4750,95;b38_12,115,4741,75;b38_13,115,4738,68;b39_0,115,4804,70;b39_1,80,4818,74;b39_2,80,4840,71;b39_3,116,4858,73;b39_4,115,4808,91;b39_5,115,4857,85;b39_6,80,4819,90;b39_7,115,4825,103;b39_8,115,4822,104;b39_9,116,4836,99;b39_10,115,4838,103;b39_11,80,4837,103;b39_12,115,4832,84;j39,117,4831,101;b40_0,44,4879,68;b40_1,44,4887,67;b40_2,118,4890,73;b40_3,84,4892,84;b40_4,118,4903,86;b40_5,118,4883,86;b40_6,84,4879,97;b40_7,118,4898,97;b40_8,84,4911,99;b40_9,118,4920,88;b40_10,118,4915,88;b40_11,118,4922,75;b40_12,118,4900,66;b40_13,84,4907,68;b40_14,84,4910,72;b41_0,119,4965,76;b41_1,119,4965,73;b41_2,118,4962,75;b41_3,120,4977,94;b41_4,119,4978,96;b41_5,119,4981,97;b41_6,119,4987,75;b41_7,119,4990,74;b41_8,120,4990,71;b41_9,120,4992,71;b41_10,120,5004,91;b41_11,119,4967,84;j41,121,5001,93;b42_0,49,5068,80;b42_1,40,5070,77;b42_2,40,5061,96;b42_3,49,5050,78;b42_4,49,5039,93;b42_5,40,5021,78;b42_6,40,5026,97;b42_7,40,5023,98;b42_8,49,5026,100;b43_0,40,5105,85;b43_1,33,5111,82;b43_2,40,5103,94;b43_3,40,5124,81;b43_4,33,5125,77;b43_5,40,5121,93;b43_6,40,5113,97;b43_7,49,5113,95;b43_8,49,5143,74;b43_9,40,5140,84;b43_10,33,5133,85;b43_11,49,5136,87;b44_0,40,5189,73;b44_1,40,5186,73;b44_2,40,5213,75;b44_3,33,5210,84;b44_4,33,5207,87;b44_5,40,5190,87;b44_6,40,5191,91;b44_7,40,5166,86;b44_8,33,5170,85;b44_9,40,5191,103;b44_10,49,5168,102;b44_11,33,5174,101;b44_12,33,5205,99;b44_13,33,5209,94;b44_14,40,5217,100;b44_15,33,5214,93;j44,122,5211,99;b45_0,8,5281,95;b45_1,11,5274,93;b45_2,8,5275,80;b45_3,8,5270,80;b45_4,23,5272,85;b45_5,8,5255,93;b45_6,8,5244,75;b45_7,11,5239,91;b45_8,8,5239,96;b45_9,11,5239,94;b46_0,43,5351,73;b46_1,35,5347,70;b46_2,43,5345,91;b46_3,43,5342,95;b46_4,35,5319,86;b46_5,11,5333,90;b46_6,11,5331,77;b46_7,35,5331,83;b46_8,35,5326,85;b46_9,35,5329,79;b46_10,43,5333,96;b46_11,35,5335,100;j46,123,5329,97;b47_0,33,5396,75;b47_1,40,5393,77;b47_2,33,5411,89;b47_3,67,5412,76;b47_4,67,5391,78;b47_5,67,5392,75;b47_6,67,5403,75;b47_7,33,5396,73;b47_8,33,5424,71;b47_9,33,5415,95;b47_10,33,5384,88;j47,124,5383,92;b48_0,41,5473,101;b48_1,41,5474,99;b48_2,7,5477,75;b48_3,41,5474,75;b48_4,41,5489,101;b48_5,7,5492,100;b48_6,41,5498,75;b48_7,41,5478,88;b48_8,41,5481,88;b48_9,41,5481,86;b49_0,7,5573,72;b49_1,7,5573,71;b49_2,78,5570,85;b49_3,41,5572,87;b49_4,7,5558,82;b49_5,7,5559,83;b49_6,7,5548,98;b49_7,78,5546,101;b49_8,41,5531,74;b49_9,7,5531,77;b49_10,41,5524,95;b49_11,41,5533,89;b49_12,41,5531,93;j49,125,5527,92;b50_0,78,5610,69;b50_1,78,5616,95;b50_2,29,5620,76;b50_3,78,5621,89;b50_4,29,5638,98;b50_5,29,5639,99;b50_6,78,5644,78;b50_7,78,5644,99;b50_8,78,5648,93;b50_9,29,5652,97;b51_0,80,5719,85;b51_1,76,5720,73;b51_2,80,5715,68;b51_3,80,5716,99;b51_4,80,5706,98;b51_5,80,5708,70;b51_6,76,5698,70;b51_7,76,5693,67;b51_8,76,5690,76;b51_9,80,5697,85;b51_10,35,5687,98;b51_11,35,5689,100;b51_12,80,5671,72;b51_13,76,5676,74;b51_14,80,5679,89;b51_15,76,5677,83;b51_16,80,5675,96;j51,126,5671,98;b52_0,18,5782,81;b52_1,18,5780,81;b52_2,48,5777,93;b52_3,18,5758,95;b52_4,18,5748,97;b52_5,48,5750,79;b52_6,8,5758,84;b52_7,18,5745,70;b52_8,18,5765,71;b52_9,18,5767,80;b52_10,48,5765,79;j52,127,5767,77;b53_0,27,5841,76;b53_1,8,5838,74;b53_2,8,5850,82;b53_3,27,5850,70;b53_4,42,5861,85;b53_5,27,5851,99;b53_6,42,5856,96;b53_7,8,5848,92;b53_8,27,5831,91;b53_9,27,5820,85;b53_10,27,5822,85;j53,128,5819,88;b54_0,69,5906,73;b54_1,53,5911,75;b54_2,53,5931,67;b54_3,69,5931,69;b54_4,69,5933,96;b54_5,51,5932,101;b54_6,51,5900,95;b54_7,53,5903,100;b54_8,51,5892,96;b54_9,53,5888,96;b55_0,95,5980,101;b55_1,69,5983,100;b55_2,69,5985,77;b55_3,96,5976,76;b55_4,95,5996,99;b55_5,69,5998,101;b55_6,96,6000,74;b55_7,69,5996,75;b55_8,95,5988,90;b55_9,69,5990,84;b55_10,95,5985,84;j55,129,5987,87;b56_0,51,4038,152;b56_1,45,4043,154;b56_2,33,4058,154;b56_3,33,4057,156;b56_4,45,4056,128;b56_5,33,4060,124;b56_6,45,4036,128;b56_7,45,4041,123;b56_8,45,4026,128;b56_9,51,4017,127;b57_0,45,4119,130;b57_1,45,4129,146;b57_2,44,4132,139;b57_3,44,4121,129;b57_4,45,4116,131;b57_5,45,4130,146;b57_6,45,4115,133;b57_7,44,4124,147;b57_8,45,4128,138;b57_9,44,4099,147;b57_10,44,4122,125;j57,130,4119,126;b58_0,23,4201,155;b58_1,23,4202,144;b58_2,23,4195,133;b58_3,23,4185,154;b58_4,78,4177,137;b58_5,23,4171,151;b58_6,78,4161,130;b58_7,23,4160,142;b58_8,23,4158,147;b58_9,23,4161,147;b58_10,78,4162,145;j58,131,4157,151;b59_0,88,4233,152;b59_1,73,4254,135;b59_2,87,4253,134;b59_3,88,4253,156;b59_4,87,4255,155;b59_5,88,4270,139;b59_6,87,4272,150;b59_7,87,4273,152;b59_8,73,4276,131;b59_9,87,4278,125;b60_0,132,4315,136;b60_1,88,4320,154;b60_2,88,4319,151;b60_3,88,4321,150;b60_4,88,4329,155;b60_5,132,4328,145;b60_6,88,4331,142;b60_7,88,4332,127;b60_8,88,4335,129;b60_9,88,4349,136;b60_10,88,4340,132;b60_11,132,4326,144;b61_0,132,4397,150;b61_1,88,4396,147;b61_2,87,4394,152;b61_3,88,4396,141;b61_4,88,4416,145;b61_5,88,4403,137;b61_6,132,4417,148;b61_7,88,4413,145;b61_8,132,4392,140;b61_9,88,4394,156;b61_10,88,4380,143;b61_11,87,4391,130;b61_12,88,4415,133;b61_13,132,4419,144;j61,133,4419,131;b62_0,33,4481,153;b62_1,40,4484,155;b62_2,33,4477,130;b62_3,33,4484,130;b62_4,33,4459,153;b62_5,33,4459,155;b62_6,33,4463,130;b62_7,40,4463,128;b62_8,33,4476,144;b62_9,33,4475,142;b62_10,33,4470,139;b63_0,45,4548,129;b63_1,45,4540,124;b63_2,45,4545,125;b63_3,51,4567,127;b63_4,51,4567,133;b63_5,44,4565,127;b63_6,45,4566,155;b63_7,51,4568,156;b63_8,45,4560,153;b63_9,45,4537,160;b63_10,45,4544,156;b63_11,51,4541,157;b63_12,51,4525,154;b63_13,51,4518,157;b63_14,44,4526,158;j63,134,4521,157;b64_0,18,4599,126;b64_1,48,4601,136;b64_2,48,4605,158;b64_3,48,4619,135;b64_4,18,4621,148;b64_5,18,4626,155;b64_6,48,4632,131;b64_7,18,4635,138;b64_8,48,4637,147;b64_9,18,4637,149;b65_0,78,4669,152;b65_1,17,4668,157;b65_2,48,4677,125;b65_3,78,4685,137;b65_4,78,4688,132;b65_5,17,4686,134;b65_6,17,4687,153;b65_7,17,4687,155;b65_8,78,4706,148;b65_9,17,4700,148;b65_10,78,4703,146;b65_11,78,4701,132;j65,135,4705,132;b66_0,73,4740,146;b66_1,73,4739,149;b66_2,73,4743,129;b66_3,73,4741,127;b66_4,74,4755,153;b66_5,87,4753,153;b66_6,87,4765,134;b66_7,74,4774,138;b66_8,73,4784,150;b66_9,73,4784,152;b67_0,87,4825,154;b67_1,87,4823,157;b67_2,87,4857,150;b67_3,87,4854,149;b67_4,132,4851,130;b67_5,88,4857,123;b67_6,88,4840,131;b67_7,87,4837,129;b67_8,87,4818,134;b67_9,132,4817,125;b67_10,132,4843,150;j67,136,4815,130;b68_0,33,4920,134;b68_1,33,4918,147;b68_2,7,4910,157;b68_3,7,4907,155;b68_4,40,4907,144;b68_5,7,4903,133;b68_6,33,4903,142;b68_7,33,4885,147;b68_8,33,4886,148;b68_9,33,4887,140;b68_10,33,4880,127;b68_11,33,4875,125;j68,137,4877,129;b69_0,8,4965,144;b69_1,8,4979,154;b69_2,8,4978,141;b69_3,42,4986,139;b69_4,42,4978,133;b69_5,8,4977,132;b69_6,8,4999,128;b69_7,42,5002,127;b69_8,42,4996,129;b69_9,8,5000,148;b69_10,8,4999,151;b69_11,8,4949,154;j69,138,4953,154;b70_0,7,5041,152;b70_1,7,5039,153;b70_2,67,5042,129;b70_3,67,5035,129;b70_4,7,5054,152;b70_5,7,5057,151;b70_6,67,5062,132;b70_7,7,5055,131;b70_8,67,5050,142;b70_9,7,5048,143;b70_10,67,5052,144;b71_0,7,5116,124;b71_1,67,5115,127;b71_2,7,5115,124;b71_3,7,5137,127;b71_4,67,5145,128;b71_5,67,5142,129;b71_6,7,5143,157;b71_7,67,5139,151;b71_8,7,5143,154;b71_9,7,5109,151;b71_10,67,5115,156;b71_11,2,5115,152;b71_12,7,5098,152;b71_13,2,5095,151;b71_14,2,5093,152;b72_0,7,5173,135;b72_1,2,5178,131;b72_2,7,5185,128;b72_3,67,5215,153;b72_4,2,5212,153;b72_5,2,5200,134;b72_6,7,5204,128;b72_7,67,5210,140;b72_8,67,5199,153;b72_9,2,5203,151;b72_10,7,5180,150;b72_11,2,5183,149;b72_12,7,5186,150;b72_13,2,5188,138;b72_14,2,5191,137;b72_15,2,5197,142;j72,139,5193,140;b73_0,35,5254,134;b73_1,34,5255,133;b73_2,43,5249,134;b73_3,43,5266,148;b73_4,34,5260,148;b73_5,43,5266,150;b73_6,34,5261,145;b73_7,34,5273,132;b73_8,43,5281,131;b73_9,35,5288,147;b73_10,43,5289,148;b74_0,76,5317,149;b74_1,35,5324,151;b74_2,35,5331,149;b74_3,35,5337,149;b74_4,35,5347,152;b74_5,76,5356,152;b74_6,35,5315,132;b74_7,35,5330,129;b74_8,76,5337,130;b74_9,35,5348,132;b74_10,35,5357,133;b74_11,35,5356,144;b74_12,76,5354,139;b74_13,43,5358,144;j74,140,5359,141;b75_0,141,5427,139;b75_1,141,5416,130;b75_2,141,5406,134;b75_3,141,5416,148;b75_4,106,5425,145;b75_5,141,5421,132;b75_6,104,5426,148;b75_7,141,5405,132;b75_8,106,5432,147;b75_9,106,5397,149;b75_10,106,5392,129;j75,142,5397,131;b76_0,39,5487,129;b76_1,39,5478,122;b76_2,39,5502,127;b76_3,39,5496,126;b76_4,6,5503,154;b76_5,6,5480,157;b76_6,6,5483,154;b76_7,6,5461,155;b76_8,39,5453,152;b76_9,39,5487,154;b77_0,0,5543,143;b77_1,6,5543,141;b77_2,39,5541,137;b77_3,6,5544,155;b77_4,0,5543,156;b77_5,0,5546,155;b77_6,6,5554,132;b77_7,0,5555,128;b77_8,6,5553,128;b77_9,39,5560,150;b77_10,0,5560,148;b77_11,0,5573,128;b77_12,39,5577,130;b77_13,6,5574,158;b77_14,6,5580,155;b78_0,6,5608,136;b78_1,6,5624,125;b78_2,6,5623,131;b78_3,6,5638,126;b78_4,6,5642,127;b78_5,6,5642,129;b78_6,0,5644,152;b78_7,6,5652,148;b78_8,0,5644,149;b78_9,5,5624,152;b78_10,0,5626,151;b78_11,5,5605,148;b78_12,0,5611,150;b78_13,0,5608,156;b78_14,0,5608,151;b78_15,6,5611,152;b78_16,6,5599,154;b78_17,0,5611,157;j78,143,5603,156;b79_0,144,5691,154;b79_1,144,5684,154;b79_2,145,5691,127;b79_3,145,5693,123;b79_4,144,5708,151;b79_5,144,5706,150;b79_6,145,5707,127;b79_7,144,5707,129;b79_8,144,5695,139;b79_9,144,5698,141;b79_10,144,5699,137;b80_0,146,5781,131;b80_1,147,5784,130;b80_2,147,5782,133;b80_3,147,5774,152;b80_4,146,5773,148;b80_5,146,5763,158;b80_6,146,5765,158;b80_7,147,5762,160;b80_8,146,5758,132;b80_9,147,5754,134;b80_10,146,5748,147;b80_11,146,5751,146;b80_12,145,5740,131;j80,148,5743,129;b81_0,9,5854,139;b81_1,25,5859,147;b81_2,9,5848,158;b81_3,9,5843,150;b81_4,9,5851,140;b81_5,9,5839,134;b81_6,9,5831,149;b81_7,25,5837,140;b81_8,9,5819,127;b81_9,9,5818,125;b81_10,9,5818,142;b81_11,9,5811,154;b81_12,9,5818,153;b82_0,9,5897,132;b82_1,14,5893,132;b82_2,9,5890,133;b82_3,15,5906,156;b82_4,9,5907,156;b82_5,14,5905,158;b82_6,15,5907,142;b82_7,9,5906,145;b82_8,9,5924,151;b82_9,14,5929,130;b82_10,15,5934,131;b82_11,15,5928,134;b82_12,15,5939,152;b83_0,14,5981,157;b83_1,15,5975,154;b83_2,15,5961,144;b83_3,15,5963,144;b83_4,14,5976,130;b83_5,9,5974,130;b83_6,15,5997,135;b83_7,14,5997,133;b83_8,9,5993,147;b83_9,15,5997,143;b83_10,15,5981,146;b83_11,15,5986,148;b83_12,9,5987,141;b83_13,14,5986,145;b83_14,15,5981,138;b83_15,14,5985,139;j83,149,5983,141;b84_0,29,4048,209;b84_1,78,4050,210;b84_2,29,4046,184;b84_3,76,4046,188;b84_4,78,4027,208;b84_5,29,4030,208;b84_6,29,4032,188;b84_7,78,4022,190;b84_8,76,4042,195;b84_9,76,4038,200;b84_10,76,4043,198;b85_0,115,4122,186;b85_1,80,4122,188;b85_2,115,4117,186;b85_3,80,4117,207;b85_4,115,4117,210;b85_5,80,4120,206;b85_6,115,4102,197;b85_7,80,4101,196;b85_8,80,4097,195;b85_9,115,4096,213;b85_10,115,4091,215;b85_11,76,4090,209;j85,150,4093,212;b86_0,22,4172,184;b86_1,19,4176,211;b86_2,22,4170,210;b86_3,19,4186,199;b86_4,22,4184,199;b86_5,22,4194,215;b86_6,19,4194,191;b86_7,19,4193,184;b86_8,22,4205,208;b86_9,19,4213,209;b86_10,22,4211,211;j86,151,4209,207;b87_0,67,4244,203;b87_1,53,4237,213;b87_2,53,4254,208;b87_3,53,4254,199;b87_4,53,4253,193;b87_5,51,4258,193;b87_6,53,4257,181;b87_7,53,4271,206;b87_8,67,4268,209;b87_9,67,4269,191;b87_10,67,4270,191;j87,152,4273,190;b88_0,153,4336,194;b88_1,153,4332,194;b88_2,153,4314,197;b88_3,153,4329,198;b88_4,21,4325,190;b88_5,153,4321,201;b88_6,153,4325,200;b88_7,153,4323,205;b88_8,153,4299,193;b88_9,21,4328,186;b88_10,153,4352,194;b89_0,153,4412,183;b89_1,9,4415,198;b89_2,153,4414,200;b89_3,21,4380,185;b89_4,153,4382,207;b89_5,153,4402,192;b89_6,21,4397,205;b89_7,21,4401,192;b89_8,21,4400,201;b89_9,9,4396,189;b89_10,153,4398,191;b89_11,21,4400,208;b89_12,153,4393,207;b90_0,14,4482,184;b90_1,9,4482,185;b90_2,9,4448,186;b90_3,9,4453,201;b90_4,9,4449,200;b90_5,9,4450,206;b90_6,9,4470,205;b90_7,9,4465,189;b90_8,14,4468,197;b90_9,9,4467,190;b90_10,14,4466,200;b90_11,9,4464,204;b90_12,14,4470,196;b90_13,15,4460,208;b90_14,9,4471,209;j90,154,4465,209;b91_0,91,4527,191;b91_1,155,4527,193;b91_2,91,4527,203;b91_3,91,4538,211;b91_4,91,4552,186;b91_5,155,4551,184;b91_6,91,4560,205;b91_7,155,4560,209;b91_8,155,4566,187;b91_9,91,4572,186;b91_10,91,4566,194;b92_0,156,4594,204;b92_1,155,4603,205;b92_2,157,4609,208;b92_3,156,4624,205;b92_4,156,4631,205;b92_5,157,4596,182;b92_6,157,4605,184;b92_7,156,4618,183;b92_8,156,4626,182;b92_9,155,4637,186;b92_10,156,4596,196;b92_11,156,4595,198;b92_12,156,4599,194;j92,158,4593,196;b93_0,30,4683,216;b93_1,159,4689,195;b93_2,30,4690,196;b93_3,159,4693,192;b93_4,159,4696,204;b93_5,159,4697,205;b93_6,15,4703,188;b93_7,30,4708,211;b93_8,30,4707,212;b93_9,159,4712,195;b93_10,30,4710,197;j93,160,4713,199;b94_0,87,4754,213;b94_1,73,4759,211;b94_2,87,4780,205;b94_3,88,4784,209;b94_4,73,4778,183;b94_5,88,4779,184;b94_6,87,4767,181;b94_7,88,4756,183;b94_8,87,4736,185;b94_9,73,4735,187;b95_0,132,4820,208;b95_1,132,4823,209;b95_2,88,4826,181;b95_3,132,4819,182;b95_4,132,4838,209;b95_5,88,4844,206;b95_6,132,4840,185;b95_7,132,4845,187;b95_8,132,4831,192;b95_9,87,4826,195;b95_10,88,4830,194;j95,161,4829,197;b96_0,96,4893,197;b96_1,69,4895,198;b96_2,69,4901,206;b96_3,95,4905,189;b96_4,95,4912,182;b96_5,95,4923,187;b96_6,96,4923,183;b96_7,95,4922,194;b96_8,95,4920,212;b97_0,119,4996,197;b97_1,162,4991,199;b97_2,119,4980,199;b97_3,119,4977,213;b97_4,119,4961,198;b97_5,162,4951,198;b97_6,119,4969,208;b97_7,119,4951,209;b97_8,120,4957,178;b97_9,119,4950,183;b97_10,119,4974,181;b97_11,120,4969,189;b97_12,120,4993,183;b97_13,162,4995,181;j97,163,4995,185;b98_0,14,5042,188;b98_1,14,5062,200;b98_2,15,5052,197;b98_3,14,5045,190;b98_4,14,5065,198;b98_5,14,5045,201;b98_6,15,5047,199;b98_7,14,5068,179;b98_8,14,5073,198;b98_9,14,5046,207;b99_0,30,5128,183;b99_1,15,5127,182;b99_2,14,5132,187;b99_3,15,5118,212;b99_4,30,5119,208;b99_5,15,5121,207;b99_6,15,5112,196;b99_7,30,5107,194;b99_8,15,5109,198;b99_9,15,5101,188;b99_10,30,5098,182;b99_11,30,5098,184;b100_0,30,5200,187;b100_1,15,5209,182;b100_2,13,5205,187;b100_3,13,5204,181;b100_4,13,5188,207;b100_5,13,5192,204;b100_6,13,5194,207;b100_7,30,5188,202;b100_8,13,5190,208;b100_9,30,5183,187;b100_10,13,5176,186;b100_11,13,5180,186;b100_12,30,5171,203;b100_13,30,5170,202;b100_14,15,5163,203;j100,164,5167,204;b101_0,21,5281,189;b101_1,19,5279,188;b101_2,153,5269,208;b101_3,21,5257,193;b101_4,21,5259,192;b101_5,153,5260,200;b101_6,19,5248,212;b101_7,153,5249,204;b101_8,21,5239,193;b101_9,21,5237,189;b101_10,21,5241,186;b101_11,153,5239,186;b102_0,21,5362,209;b102_1,9,5357,189;b102_2,21,5346,199;b102_3,9,5346,191;b102_4,21,5335,193;b102_5,9,5350,210;b102_6,21,5326,203;b102_7,21,5323,213;b102_8,21,5310,212;b102_9,21,5311,203;b102_10,9,5312,190;b102_11,21,5308,190;b102_12,21,5327,179;b102_13,9,5338,181;b102_14,153,5347,182;b102_15,9,5360,179;j102,165,5357,180;b103_0,19,5427,193;b103_1,153,5420,188;b103_2,153,5422,186;b103_3,19,5411,185;b103_4,153,5406,191;b103_5,153,5406,193;b103_6,19,5406,207;b103_7,21,5405,210;b103_8,153,5387,194;b103_9,153,5388,207;b103_10,153,5383,212;j103,166,5383,209;b104_0,22,5495,210;b104_1,22,5490,188;b104_2,19,5491,202;b104_3,19,5485,207;b104_4,19,5484,199;b104_5,22,5474,189;b104_6,22,5469,205;b104_7,22,5469,196;b104_8,19,5460,194;b104_9,19,5463,195;b104_10,22,5454,211;b104_11,19,5459,206;b104_12,19,5458,204;j104,167,5455,209;b105_0,13,5547,210;b105_1,13,5549,208;b105_2,30,5553,209;b105_3,159,5556,187;b105_4,13,5555,184;b105_5,159,5552,183;b105_6,159,5562,197;b105_7,13,5564,197;b105_8,159,5560,198;b105_9,13,5572,188;b105_10,159,5573,183;b105_11,30,5572,184;b106_0,159,5641,197;b106_1,159,5638,212;b106_2,90,5644,211;b106_3,90,5608,184;b106_4,159,5613,200;b106_5,13,5610,212;b106_6,90,5619,197;b106_7,90,5627,186;b106_8,90,5623,199;b106_9,13,5621,206;b106_10,159,5628,195;b106_11,159,5625,206;b106_12,90,5631,210;b107_0,90,5679,191;b107_1,90,5681,191;b107_2,90,5671,201;b107_3,90,5724,197;b107_4,159,5722,193;b107_5,91,5718,207;b107_6,90,5722,208;b107_7,90,5682,209;b107_8,159,5690,199;b107_9,159,5693,210;b107_10,159,5705,201;b107_11,90,5687,201;b107_12,91,5698,200;b107_13,159,5691,201;b107_14,90,5688,206;b107_15,159,5702,204;b107_16,159,5694,200;j107,168,5695,204;b108_0,11,5785,202;b108_1,35,5787,202;b108_2,43,5788,201;b108_3,35,5767,207;b108_4,43,5766,204;b108_5,35,5763,204;b108_6,35,5767,184;b108_7,43,5760,185;b108_8,43,5762,185;b108_9,35,5748,181;b108_10,35,5746,181;b108_11,43,5749,184;b109_0,43,5850,197;b109_1,43,5849,204;b109_2,35,5854,209;b109_3,35,5851,208;b109_4,43,5816,182;b109_5,43,5819,182;b109_6,43,5840,199;b109_7,35,5833,203;b109_8,35,5838,192;b109_9,76,5839,187;b109_10,35,5835,201;b109_11,43,5836,205;b109_12,35,5832,205;b109_13,43,5840,208;b109_14,43,5830,211;b109_15,35,5835,207;j109,169,5833,209;b110_0,155,5906,182;b110_1,91,5916,195;b110_2,155,5921,199;b110_3,90,5936,206;b110_4,155,5935,208;b110_5,90,5911,208;b110_6,155,5917,205;b110_7,91,5930,184;b110_8,91,5929,188;b110_9,155,5897,204;b110_10,91,5887,201;b110_11,155,5895,203;b111_0,156,5970,191;b111_1,156,5971,187;b111_2,156,5974,186;b111_3,155,5986,205;b111_4,156,5987,206;b111_5,157,5982,206;b111_6,156,5996,184;b111_7,156,5998,187;b111_8,157,5999,188;b111_9,157,5994,189;b111_10,156,6011,206;b111_11,156,6012,207;b111_12,157,6013,211;b112_0,156,4017,265;b112_1,156,4026,261;b112_2,156,4043,266;b112_3,156,4049,266;b112_4,155,4018,242;b112_5,157,4029,240;b112_6,155,4034,241;b112_7,157,4042,241;b112_8,156,4052,242;b112_9,156,4018,256;b112_10,156,4017,250;b112_11,156,4017,257;b112_12,157,4015,250;j112,170,4017,253;b113_0,7,4109,255;b113_1,7,4101,254;b113_2,7,4115,264;b113_3,153,4102,263;b113_4,7,4116,252;b113_5,7,4105,258;b113_6,153,4106,254;b113_7,153,4105,260;b113_8,153,4091,255;b113_9,21,4134,255;b113_10,21,4125,269;b114_0,14,4161,262;b114_1,9,4168,264;b114_2,15,4186,265;b114_3,14,4192,262;b114_4,9,4159,245;b114_5,15,4169,246;b114_6,14,4175,242;b114_7,14,4186,242;b114_8,15,4195,241;b114_9,9,4203,245;b114_10,14,4158,250;b114_11,14,4164,250;b114_12,14,4161,257;j114,171,4161,254;b115_0,7,4238,250;b115_1,7,4242,243;b115_2,7,4259,247;b115_3,7,4246,252;b115_4,7,4251,244;b115_5,7,4259,261;b115_6,7,4250,258;b115_7,7,4245,256;b115_8,7,4231,259;b115_9,7,4269,243;b116_0,41,4314,269;b116_1,41,4306,269;b116_2,7,4323,244;b116_3,7,4337,260;b116_4,7,4339,259;b116_5,41,4331,253;b116_6,7,4343,246;b116_7,7,4348,258;b116_8,7,4353,262;b116_9,7,4349,259;b116_10,7,4356,261;b116_11,67,4353,265;b117_0,7,4379,244;b117_1,2,4418,244;b117_2,67,4380,262;b117_3,7,4420,263;b117_4,7,4404,255;b117_5,7,4401,248;b117_6,2,4403,248;b117_7,67,4395,260;b117_8,7,4396,257;b117_9,67,4395,254;b117_10,67,4396,251;b117_11,7,4393,260;b117_12,67,4405,250;j117,172,4399,253;b118_0,67,4472,264;b118_1,1,4469,265;b118_2,1,4496,266;b118_3,1,4490,263;b118_4,67,4498,237;b118_5,67,4490,237;b118_6,67,4474,239;b118_7,1,4471,237;b118_8,1,4447,237;b118_9,67,4453,241;b119_0,7,4538,265;b119_1,67,4532,265;b119_2,67,4531,241;b119_3,67,4533,240;b119_4,7,4558,263;b119_5,67,4552,265;b119_6,7,4557,245;b119_7,67,4555,239;b119_8,67,4536,254;b119_9,67,4544,251;b119_10,7,4545,250;b119_11,67,4561,252;j119,173,4543,254;b120_0,8,4621,268;b120_1,42,4622,266;b120_2,42,4623,241;b120_3,42,4625,243;b120_4,8,4604,266;b120_5,42,4604,264;b120_6,8,4605,239;b120_7,8,4604,242;b120_8,8,4614,250;b120_9,8,4612,251;b120_10,42,4608,249;j120,174,4613,254;b121_0,96,4689,265;b121_1,69,4687,272;b121_2,96,4710,266;b121_3,95,4707,260;b121_4,96,4706,237;b121_5,96,4697,239;b121_6,95,4688,241;b121_7,95,4672,241;b121_8,69,4672,245;b121_9,69,4696,249;j121,175,4667,242;b122_0,107,4758,250;b122_1,107,4773,254;b122_2,105,4769,254;b122_3,107,4757,268;b122_4,105,4752,267;b122_5,107,4759,267;b122_6,108,4768,262;b122_7,107,4768,260;b122_8,105,4766,255;b122_9,108,4753,269;b122_10,107,4748,248;b123_0,108,4854,255;b123_1,108,4850,252;b123_2,107,4847,241;b123_3,108,4844,243;b123_4,107,4833,252;b123_5,108,4836,251;b123_6,107,4821,238;b123_7,108,4820,240;b123_8,105,4821,262;b123_9,108,4816,262;b123_10,108,4817,266;b123_11,108,4822,259;b123_12,107,4815,250;b123_13,107,4811,250;b124_0,108,4890,265;b124_1,108,4892,267;b124_2,107,4892,269;b124_3,108,4890,240;b124_4,108,4897,239;b124_5,108,4895,238;b124_6,107,4910,266;b124_7,107,4918,263;b124_8,105,4913,268;b124_9,108,4914,244;b124_10,108,4911,240;b124_11,107,4910,243;b124_12,107,4908,252;b124_13,108,4903,251;b124_14,107,4898,252;b124_15,107,4906,255;j124,176,4903,255;b125_0,73,4963,244;b125_1,87,4959,238;b125_2,73,4967,271;b125_3,87,4971,236;b125_4,87,4982,267;b125_5,73,4980,260;b125_6,87,4983,239;b125_7,73,4995,260;b125_8,87,5002,239;b125_9,73,5000,241;b125_10,73,4999,249;b126_0,132,5062,258;b126_1,132,5061,264;b126_2,88,5057,265;b126_3,87,5069,246;b126_4,88,5046,260;b126_5,87,5045,261;b126_6,88,5042,257;b126_7,88,5030,267;b126_8,132,5045,249;b126_9,87,5044,241;b126_10,132,5035,245;b126_11,87,5039,242;b126_12,132,5024,245;b126_13,87,5030,244;j126,177,5025,249;b127_0,119,5093,235;b127_1,119,5106,244;b127_2,120,5105,237;b127_3,118,5096,255;b127_4,120,5099,255;b127_5,119,5108,268;b127_6,119,5096,266;b127_7,120,5119,265;b127_8,119,5121,257;b127_9,119,5131,253;b127_10,119,5130,244;b127_11,118,5129,234;b127_12,118,5134,267;b127_13,119,5144,266;b127_14,119,5145,256;b127_15,120,5145,242;b127_16,120,5148,236;b127_17,118,5114,243;b127_18,119,5123,240;j127,178,5117,240;b128_0,42,5197,269;b128_1,10,5191,270;b128_2,10,5209,264;b128_3,10,5213,265;b128_4,10,5214,239;b128_5,42,5211,241;b128_6,10,5192,243;b128_7,10,5194,238;b128_8,42,5178,237;b128_9,42,5176,238;b129_0,24,5266,250;b129_1,42,5259,265;b129_2,42,5279,251;b129_3,24,5258,252;b129_4,42,5273,260;b129_5,42,5260,250;b129_6,24,5261,253;b129_7,42,5266,260;b129_8,24,5276,269;b129_9,42,5256,268;b129_10,42,5250,246;j129,179,5247,245;b130_0,21,5310,250;b130_1,21,5325,259;b130_2,153,5326,242;b130_3,21,5350,239;b130_4,19,5352,240;b130_5,21,5347,260;b130_6,19,5349,262;b130_7,21,5354,266;b130_8,19,5352,248;b131_0,21,5402,268;b131_1,9,5402,266;b131_2,21,5404,267;b131_3,9,5404,243;b131_4,9,5399,240;b131_5,9,5399,244;b131_6,21,5417,246;b131_7,21,5418,243;b131_8,21,5422,242;b131_9,21,5426,264;b131_10,9,5432,266;b131_11,21,5425,266;j131,180,5429,264;b132_0,159,5464,261;b132_1,30,5468,261;b132_2,159,5468,259;b132_3,30,5481,237;b132_4,30,5479,240;b132_5,30,5496,240;b132_6,15,5496,244;b132_7,30,5491,242;b132_8,30,5485,264;b132_9,159,5479,260;b132_10,159,5482,261;b132_11,159,5499,261;j132,181,5503,264;b133_0,12,5573,246;b133_1,16,5567,257;b133_2,12,5556,239;b133_3,12,5558,251;b133_4,16,5550,261;b133_5,16,5535,241;b133_6,12,5537,250;b133_7,12,5534,262;b133_8,12,5525,247;b133_9,16,5528,249;b134_0,12,5616,267;b134_1,40,5620,267;b134_2,49,5619,242;b134_3,49,5622,241;b134_4,12,5641,264;b134_5,40,5637,263;b134_6,49,5638,243;b134_7,40,5634,245;b134_8,40,5623,257;b134_9,49,5630,255;b134_10,40,5622,255;j134,182,5625,255;b135_0,12,5687,267;b135_1,40,5689,270;b135_2,40,5695,238;b135_3,12,5688,241;b135_4,49,5710,263;b135_5,40,5708,264;b135_6,12,5714,244;b135_7,49,5707,245;b135_8,40,5701,255;b135_9,49,5696,259;b135_10,49,5695,256;b136_0,33,5750,241;b136_1,33,5752,239;b136_2,40,5780,237;b136_3,33,5787,265;b136_4,49,5785,267;b136_5,40,5754,267;b136_6,40,5751,265;b136_7,33,5760,251;b136_8,49,5756,253;b136_9,33,5768,250;b136_10,40,5767,251;b136_11,40,5787,253;b136_12,40,5785,252;b136_13,33,5776,251;j136,183,5781,253;b137_0,10,5848,240;b137_1,10,5843,237;b137_2,10,5860,239;b137_3,42,5858,238;b137_4,42,5866,261;b137_5,10,5859,266;b137_6,42,5834,268;b137_7,42,5835,267;b137_8,10,5821,266;b137_9,10,5811,269;j137,184,5817,268;b138_0,105,5896,269;b138_1,106,5892,270;b138_2,104,5911,245;b138_3,105,5918,261;b138_4,104,5918,247;b138_5,106,5929,241;b138_6,106,5931,251;b138_7,105,5936,266;b138_8,105,5941,263;b138_9,104,5936,264;b139_0,108,5988,235;b139_1,107,5991,243;b139_2,108,5993,240;b139_3,105,6006,241;b139_4,107,6009,241;b139_5,107,6004,242;b139_6,105,6000,265;b139_7,108,6003,264;b139_8,105,6006,268;b139_9,107,5977,263;b139_10,105,5981,268;b139_11,105,5973,263;b139_12,105,5965,263;b139_13,107,5957,265;b139_14,107,5958,268;b140_0,107,4053,319;b140_1,108,4051,322;b140_2,107,4049,322;b140_3,108,4043,295;b140_4,105,4050,299;b140_5,108,4048,297;b140_6,107,4032,322;b140_7,107,4031,320;b140_8,107,4033,319;b140_9,107,4026,300;b140_10,108,4033,296;b140_11,107,4024,300;b140_12,108,4044,311;b140_13,105,4046,310;b140_14,105,4045,305;b140_15,105,4038,309;j140,185,4041,310;b141_0,69,4124,306;b141_1,96,4126,302;b141_2,95,4115,296;b141_3,96,4119,297;b141_4,69,4123,313;b141_5,95,4120,299;b141_6,69,4114,298;b141_7,95,4089,300;b141_8,95,4124,295;b141_9,69,4132,307;b142_0,120,4168,298;b142_1,120,4174,297;b142_2,162,4175,300;b142_3,120,4188,320;b142_4,120,4186,319;b142_5,120,4183,317;b142_6,119,4197,298;b142_7,119,4200,297;b142_8,162,4196,301;b142_9,120,4213,316;b142_10,119,4213,320;b142_11,119,4208,316;b142_12,120,4205,319;j142,186,4209,319;b143_0,24,4266,300;b143_1,29,4256,303;b143_2,42,4254,297;b143_3,24,4248,301;b143_4,42,4246,311;b143_5,24,4233,312;b143_6,42,4231,313;b143_7,42,4236,320;b143_8,24,4233,300;b143_9,24,4258,317;b143_10,24,4263,321;b143_11,29,4264,317;b144_0,29,4315,321;b144_1,12,4318,300;b144_2,29,4313,297;b144_3,29,4323,302;b144_4,29,4325,315;b144_5,12,4333,316;b144_6,29,4326,318;b144_7,29,4332,301;b144_8,12,4337,302;b144_9,29,4354,317;b144_10,29,4351,317;b144_11,12,4350,303;b144_12,40,4351,301;b145_0,40,4397,296;b145_1,49,4399,294;b145_2,40,4397,290;b145_3,40,4427,297;b145_4,33,4421,296;b145_5,33,4423,295;b145_6,40,4423,322;b145_7,33,4424,320;b145_8,33,4427,320;b145_9,40,4395,320;b145_10,40,4388,322;b145_11,33,4395,326;b145_12,33,4379,322;b145_13,33,4381,326;b145_14,33,4381,322;j145,187,4377,325;b146_0,35,4490,298;b146_1,76,4488,313;b146_2,35,4482,322;b146_3,16,4455,296;b146_4,35,4451,309;b146_5,35,4453,321;b146_6,16,4472,310;b146_7,35,4468,314;b146_8,16,4477,304;b146_9,76,4468,306;b146_10,35,4477,321;b147_0,115,4533,298;b147_1,80,4533,305;b147_2,76,4534,303;b147_3,80,4528,300;b147_4,115,4546,316;b147_5,80,4542,317;b147_6,80,4556,299;b147_7,76,4553,301;b147_8,76,4551,299;b147_9,76,4571,319;b147_10,76,4571,323;b147_11,76,4569,317;b147_12,76,4573,320;j147,188,4569,321;b148_0,6,4617,292;b148_1,6,4621,296;b148_2,39,4613,293;b148_3,6,4640,293;b148_4,39,4637,299;b148_5,6,4634,292;b148_6,6,4635,325;b148_7,39,4632,323;b148_8,6,4634,321;b148_9,6,4611,324;b148_10,6,4613,322;b148_11,6,4616,320;b148_12,39,4591,321;b148_13,6,4593,321;b148_14,6,4590,320;b149_0,6,4670,314;b149_1,0,4665,310;b149_2,6,4665,315;b149_3,5,4666,319;b149_4,5,4696,302;b149_5,5,4691,300;b149_6,0,4695,309;b149_7,0,4703,303;b149_8,5,4703,301;b149_9,0,4702,299;b149_10,0,4712,312;b149_11,5,4700,325;b149_12,6,4700,318;b149_13,0,4692,326;b149_14,0,4686,321;b150_0,189,4784,320;b150_1,5,4780,322;b150_2,189,4773,304;b150_3,189,4768,313;b150_4,5,4770,321;b150_5,189,4767,324;b150_6,5,4755,305;b150_7,189,4762,304;b150_8,5,4755,302;b150_9,189,4744,321;b150_10,5,4746,310;b150_11,5,4740,301;b150_12,5,4742,300;b150_13,189,4734,317;b150_14,189,4732,321;b150_15,5,4739,320;j150,190,4735,322;b151_0,31,4826,301;b151_1,31,4809,296;b151_2,11,4804,295;b151_3,31,4858,292;b151_4,43,4853,298;b151_5,31,4854,316;b151_6,11,4853,322;b151_7,43,4839,323;b151_8,31,4836,312;b151_9,31,4828,312;b151_10,31,4826,322;b151_11,43,4811,313;b151_12,11,4809,309;b151_13,31,4811,324;b152_0,76,4879,321;b152_1,43,4884,325;b152_2,76,4885,323;b152_3,76,4879,323;b152_4,35,4901,322;b152_5,76,4903,320;b152_6,43,4904,321;b152_7,35,4905,323;b152_8,35,4919,303;b152_9,43,4913,304;b152_10,35,4915,308;b152_11,43,4920,306;b152_12,35,4921,316;b152_13,35,4920,321;b152_14,35,4925,321;b152_15,35,4926,320;j152,191,4923,319;b153_0,55,4954,323;b153_1,55,4967,299;b153_2,55,4980,321;b153_3,55,4975,311;b153_4,55,4983,300;b153_5,55,4992,321;b153_6,55,4989,311;b153_7,56,5002,299;b153_8,55,5000,298;b153_9,55,5002,300;b154_0,55,5059,321;b154_1,57,5051,326;b154_2,56,5055,298;b154_3,55,5053,299;b154_4,55,5037,323;b154_5,56,5033,322;b154_6,56,5032,301;b154_7,55,5045,311;b154_8,55,5052,311;b154_9,56,5044,310;b154_10,57,5030,309;b155_0,56,5115,312;b155_1,57,5114,314;b155_2,56,5122,323;b155_3,56,5120,324;b155_4,56,5127,294;b155_5,57,5122,293;b155_6,57,5129,307;b155_7,56,5122,305;b155_8,56,5128,310;b155_9,60,5135,320;b155_10,56,5137,319;b155_11,57,5134,322;b155_12,57,5146,300;b155_13,60,5139,304;b155_14,60,5141,306;j155,192,5143,303;b156_0,61,5183,311;b156_1,59,5193,314;b156_2,61,5185,315;b156_3,61,5204,308;b156_4,59,5192,301;b156_5,59,5203,304;b156_6,61,5190,303;b156_7,61,5184,303;b156_8,61,5189,324;b156_9,59,5170,311;b156_10,59,5190,298;b157_0,61,5250,297;b157_1,59,5269,302;b157_2,61,5270,296;b157_3,58,5265,311;b157_4,58,5256,317;b157_5,58,5258,316;b157_6,58,5283,308;b157_7,61,5283,303;b157_8,58,5282,305;b157_9,58,5278,321;b157_10,59,5241,314;b157_11,61,5245,309;j157,193,5245,313;b158_0,11,5313,323;b158_1,43,5319,322;b158_2,11,5336,318;b158_3,11,5343,317;b158_4,11,5353,323;b158_5,11,5325,298;b158_6,43,5331,302;b158_7,43,5338,297;b158_8,11,5347,301;b158_9,43,5357,302;b158_10,43,5310,307;b158_11,11,5315,307;b158_12,43,5310,312;j158,194,5313,310;b159_0,59,5432,307;b159_1,59,5429,305;b159_2,59,5416,324;b159_3,59,5421,327;b159_4,59,5408,314;b159_5,59,5393,327;b159_6,59,5399,324;b159_7,59,5398,299;b159_8,59,5398,297;b159_9,59,5392,316;b159_10,59,5391,314;b159_11,59,5384,312;j159,195,5387,315;b160_0,196,5472,325;b160_1,62,5479,324;b160_2,62,5470,319;b160_3,62,5500,320;b160_4,62,5503,325;b160_5,62,5496,323;b160_6,196,5501,292;b160_7,196,5505,294;b160_8,62,5503,291;b160_9,60,5475,297;b160_10,196,5478,295;b160_11,62,5485,295;b160_12,60,5460,296;b160_13,60,5463,294;b160_14,196,5459,293;b161_0,62,5560,298;b161_1,62,5562,299;b161_2,62,5572,314;b161_3,197,5570,316;b161_4,196,5571,323;b161_5,196,5548,323;b161_6,62,5555,318;b161_7,197,5552,316;b161_8,197,5534,321;b161_9,62,5541,320;b161_10,62,5535,319;b161_11,196,5539,311;b161_12,62,5538,302;b161_13,62,5534,296;b162_0,197,5600,299;b162_1,196,5606,300;b162_2,196,5602,301;b162_3,62,5651,302;b162_4,196,5643,302;b162_5,197,5601,319;b162_6,197,5602,316;b162_7,197,5646,315;b162_8,62,5645,317;b162_9,197,5610,307;b162_10,197,5632,307;b162_11,196,5617,326;b162_12,197,5631,325;b162_13,196,5619,328;b162_14,197,5625,327;b162_15,196,5626,321;j162,198,5623,325;b163_0,61,5690,324;b163_1,58,5690,328;b163_2,59,5692,323;b163_3,61,5714,321;b163_4,61,5718,325;b163_5,58,5720,322;b163_6,61,5720,297;b163_7,58,5712,300;b163_8,58,5719,293;b163_9,59,5699,291;b163_10,58,5705,294;b163_11,61,5703,298;b163_12,61,5684,297;b163_13,59,5684,294;b163_14,59,5681,298;b164_0,55,5764,323;b164_1,55,5761,322;b164_2,57,5764,325;b164_3,55,5765,295;b164_4,56,5760,296;b164_5,55,5761,298;b164_6,57,5781,322;b164_7,57,5778,321;b164_8,56,5780,324;b164_9,57,5784,303;b164_10,56,5778,296;b164_11,55,5786,302;b164_12,56,5771,309;b164_13,56,5766,313;b164_14,56,5767,309;b164_15,56,5765,307;j164,199,5769,311;b165_0,60,5818,310;b165_1,60,5837,301;b165_2,60,5834,305;b165_3,60,5851,298;b165_4,60,5857,302;b165_5,60,5862,301;b165_6,60,5859,319;b165_7,60,5853,309;b165_8,60,5857,314;b165_9,60,5856,309;b165_10,62,5832,320;b165_11,60,5832,323;b165_12,60,5841,318;j165,200,5835,321;b166_0,58,5904,317;b166_1,61,5901,321;b166_2,58,5898,311;b166_3,61,5922,309;b166_4,61,5914,307;b166_5,58,5902,322;b166_6,61,5910,304;b166_7,61,5911,316;b166_8,61,5934,312;b166_9,58,5900,328;b166_10,58,5889,310;b167_0,55,5966,316;b167_1,55,5962,314;b167_2,58,5977,298;b167_3,58,5982,299;b167_4,58,5976,310;b167_5,58,5988,323;b167_6,58,6003,298;b167_7,55,5999,296;b167_8,55,6003,304;b167_9,61,6009,316;b167_10,61,6004,318;b167_11,61,6007,316;b167_12,61,6007,319;b168_0,57,4057,369;b168_1,56,4060,360;b168_2,55,4055,354;b168_3,56,4037,358;b168_4,55,4040,352;b168_5,55,4033,358;b168_6,55,4022,361;b168_7,57,4017,361;b168_8,55,4016,355;b168_9,57,4026,377;b168_10,56,4024,376;b168_11,57,4020,371;b168_12,57,4031,376;b168_13,56,4022,371;b168_14,56,4039,375;b168_15,56,4036,379;j168,201,4039,379;b169_0,61,4098,376;b169_1,61,4112,353;b169_2,59,4113,351;b169_3,61,4108,361;b169_4,61,4117,374;b169_5,61,4122,377;b169_6,61,4118,377;b169_7,59,4130,357;b169_8,61,4131,355;b169_9,59,4137,372;b169_10,61,4135,374;b169_11,61,4133,372;b170_0,61,4175,380;b170_1,58,4180,380;b170_2,58,4174,356;b170_3,61,4175,356;b170_4,59,4181,356;b170_5,58,4192,378;b170_6,59,4191,382;b170_7,58,4196,380;b170_8,58,4197,356;b170_9,61,4196,355;b170_10,61,4192,354;b170_11,59,4187,365;b170_12,58,4187,369;b170_13,61,4189,367;b170_14,59,4184,363;j170,202,4183,367;b171_0,61,4246,360;b171_1,58,4267,361;b171_2,59,4251,367;b171_3,59,4255,355;b171_4,61,4256,374;b171_5,59,4263,359;b171_6,61,4268,364;b171_7,59,4250,369;b171_8,58,4258,350;b171_9,61,4283,368;b171_10,58,4262,378;b171_11,61,4237,369;j171,203,4239,368;b172_0,62,4325,381;b172_1,196,4333,379;b172_2,197,4335,380;b172_3,196,4348,382;b172_4,197,4345,380;b172_5,62,4354,377;b172_6,196,4346,351;b172_7,196,4348,353;b172_8,197,4353,350;b172_9,62,4329,354;b172_10,197,4321,351;b172_11,196,4327,352;b172_12,62,4310,357;b172_13,196,4310,351;b172_14,197,4303,351;b173_0,196,4380,349;b173_1,196,4382,350;b173_2,196,4384,380;b173_3,196,4390,372;b173_4,197,4391,381;b173_5,196,4383,378;b173_6,197,4407,368;b173_7,196,4403,366;b173_8,196,4405,382;b173_9,197,4407,384;b173_10,196,4411,380;b173_11,196,4417,357;b173_12,196,4418,356;b173_13,197,4424,371;b173_14,196,4425,375;b174_0,204,4488,359;b174_1,197,4487,357;b174_2,197,4480,365;b174_3,197,4476,364;b174_4,197,4462,361;b174_5,204,4466,359;b174_6,204,4466,350;b174_7,196,4464,353;b174_8,197,4462,375;b174_9,204,4471,371;b174_10,204,4471,373;b174_11,204,4466,374;b174_12,197,4452,373;b174_13,196,4451,375;b174_14,197,4455,370;b174_15,197,4454,351;b174_16,197,4448,353;b174_17,204,4452,349;j174,205,4451,353;b175_0,119,4523,378;b175_1,118,4529,380;b175_2,118,4535,378;b175_3,118,4555,376;b175_4,118,4561,376;b175_5,119,4520,354;b175_6,120,4527,360;b175_7,120,4539,355;b175_8,120,4554,355;b175_9,118,4562,359;b175_10,120,4569,364;b175_11,120,4564,367;b175_12,120,4563,371;b176_0,120,4626,368;b176_1,120,4627,361;b176_2,120,4617,368;b176_3,119,4613,360;b176_4,120,4601,360;b176_5,120,4606,372;b176_6,120,4597,369;b176_7,162,4609,346;b176_8,119,4609,351;b176_9,119,4603,348;b176_10,162,4604,381;b176_11,119,4590,346;b176_12,119,4591,357;b176_13,162,4588,371;b176_14,120,4592,380;b176_15,162,4635,348;b176_16,120,4633,349;b176_17,119,4636,356;b176_18,120,4639,369;b176_19,119,4641,378;j176,206,4637,380;b177_0,119,4702,352;b177_1,162,4699,352;b177_2,119,4697,367;b177_3,119,4700,366;b177_4,162,4663,378;b177_5,119,4667,375;b177_6,119,4687,363;b177_7,119,4682,356;b177_8,162,4678,361;b177_9,162,4682,372;b177_10,119,4689,365;b177_11,162,4685,370;b177_12,162,4676,376;b177_13,162,4680,374;j177,207,4681,377;b178_0,29,4760,353;b178_1,29,4755,350;b178_2,29,4778,356;b178_3,29,4777,357;b178_4,78,4777,377;b178_5,78,4775,377;b178_6,78,4757,377;b178_7,78,4750,377;b178_8,78,4739,376;b178_9,78,4732,377;b179_0,76,4827,380;b179_1,78,4819,377;b179_2,29,4825,351;b179_3,76,4827,354;b179_4,78,4845,376;b179_5,76,4846,375;b179_6,29,4840,355;b179_7,76,4846,354;b179_8,76,4828,367;b179_9,29,4828,370;b179_10,76,4834,370;j179,208,4831,367;b180_0,23,4926,350;b180_1,23,4909,372;b180_2,78,4905,352;b180_3,23,4908,358;b180_4,78,4900,376;b180_5,78,4898,367;b180_6,23,4895,353;b180_7,78,4896,361;b180_8,28,4890,375;b180_9,23,4889,363;b180_10,23,4876,353;b180_11,23,4880,363;b181_0,35,4967,351;b181_1,43,4964,356;b181_2,35,4967,355;b181_3,43,4971,375;b181_4,35,4979,374;b181_5,43,4985,351;b181_6,43,4991,358;b181_7,35,4988,354;b181_8,35,4993,356;b181_9,43,4998,370;b181_10,76,5004,369;b181_11,43,5004,371;j181,209,5001,372;b182_0,11,5040,353;b182_1,11,5053,360;b182_2,8,5051,362;b182_3,8,5052,372;b182_4,8,5056,373;b182_5,8,5060,372;b182_6,28,5065,356;b182_7,8,5071,380;b182_8,8,5068,371;b182_9,11,5070,365;j182,210,5071,368;b183_0,12,5138,362;b183_1,33,5115,364;b183_2,33,5118,363;b183_3,67,5139,352;b183_4,67,5116,361;b183_5,67,5140,370;b183_6,33,5132,362;b183_7,12,5133,353;b183_8,33,5109,350;b183_9,67,5143,349;b183_10,12,5147,369;j183,211,5145,373;b184_0,104,5204,358;b184_1,106,5187,372;b184_2,106,5190,359;b184_3,104,5188,360;b184_4,104,5188,374;b184_5,104,5187,362;b184_6,104,5176,356;b184_7,104,5209,359;b184_8,104,5219,371;b185_0,105,5277,359;b185_1,107,5277,377;b185_2,105,5274,379;b185_3,107,5267,357;b185_4,104,5266,359;b185_5,105,5260,379;b185_6,105,5264,377;b185_7,107,5254,356;b185_8,107,5253,358;b185_9,107,5255,368;b185_10,107,5245,371;b185_11,105,5239,354;b185_12,105,5239,352;b185_13,105,5239,359;b186_0,108,5348,380;b186_1,107,5343,378;b186_2,107,5348,379;b186_3,107,5350,354;b186_4,107,5343,353;b186_5,107,5347,354;b186_6,108,5330,379;b186_7,107,5322,377;b186_8,108,5327,381;b186_9,105,5326,358;b186_10,107,5321,356;b186_11,108,5325,357;b186_12,107,5334,369;b186_13,108,5336,365;b186_14,107,5338,370;b186_15,107,5335,366;j186,212,5339,367;b187_0,41,5388,374;b187_1,7,5402,357;b187_2,41,5402,353;b187_3,29,5412,367;b187_4,29,5408,364;b187_5,7,5412,375;b187_6,41,5414,380;b187_7,29,5424,360;b187_8,29,5427,359;b187_9,7,5432,373;b187_10,29,5426,376;b188_0,7,5462,367;b188_1,7,5460,364;b188_2,41,5458,365;b188_3,67,5479,362;b188_4,41,5477,358;b188_5,67,5483,360;b188_6,67,5487,351;b188_7,67,5480,380;b188_8,7,5479,375;b188_9,67,5504,355;b188_10,41,5506,362;b188_11,7,5497,362;b188_12,7,5506,364;b188_13,67,5495,375;j188,213,5497,377;b189_0,53,5554,378;b189_1,51,5546,381;b189_2,51,5574,375;b189_3,51,5577,376;b189_4,53,5568,357;b189_5,67,5568,354;b189_6,53,5557,355;b189_7,51,5557,351;b189_8,53,5528,350;b189_9,67,5536,348;j189,214,5531,351;b190_0,45,5613,372;b190_1,72,5625,375;b190_2,72,5619,376;b190_3,45,5627,360;b190_4,72,5637,364;b190_5,72,5631,359;b190_6,72,5621,378;b190_7,44,5614,355;b190_8,45,5646,360;b191_0,72,5673,364;b191_1,74,5696,363;b191_2,74,5689,364;b191_3,72,5691,362;b191_4,73,5703,375;b191_5,74,5703,378;b191_6,72,5700,354;b191_7,73,5681,378;b191_8,74,5718,373;b191_9,72,5710,371;b191_10,74,5721,374;b191_11,73,5716,370;b191_12,72,5718,354;b192_0,73,5786,356;b192_1,73,5782,350;b192_2,87,5778,378;b192_3,73,5775,366;b192_4,73,5770,352;b192_5,73,5768,353;b192_6,87,5760,374;b192_7,87,5755,371;b192_8,73,5745,361;b192_9,73,5746,359;b192_10,73,5747,372;b192_11,73,5742,367;b192_12,88,5740,373;j192,215,5743,372;b193_0,44,5838,377;b193_1,44,5832,381;b193_2,44,5857,379;b193_3,44,5855,381;b193_4,45,5865,352;b193_5,45,5857,353;b193_6,44,5845,351;b193_7,45,5841,350;b193_8,51,5821,350;b193_9,45,5821,354;b193_10,51,5851,352;b194_0,72,5926,369;b194_1,74,5930,373;b194_2,74,5918,379;b194_3,74,5914,382;b194_4,74,5913,355;b194_5,74,5914,361;b194_6,74,5915,358;b194_7,74,5910,353;b194_8,72,5907,354;b194_9,74,5900,349;b194_10,74,5889,383;b194_11,74,5891,380;b194_12,74,5891,354;b194_13,72,5886,353;j194,216,5887,356;b195_0,74,5982,378;b195_1,74,5976,378;b195_2,72,5979,353;b195_3,72,5983,352;b195_4,72,6000,376;b195_5,74,5997,376;b195_6,74,5998,353;b195_7,74,5983,362;b195_8,74,5983,364;b195_9,74,5991,370;j195,217,5987,366;b196_0,51,4049,427;b196_1,53,4054,418;b196_2,53,4037,410;b196_3,53,4052,418;b196_4,51,4057,422;b196_5,51,4049,414;b196_6,51,4053,421;b196_7,51,4034,420;b196_8,53,4029,406;b196_9,53,4063,404;b196_10,53,4064,421;b196_11,51,4056,428;b197_0,116,4128,412;b197_1,116,4127,413;b197_2,44,4121,433;b197_3,84,4122,435;b197_4,44,4092,432;b197_5,116,4088,431;b197_6,116,4111,429;b197_7,44,4108,429;b197_8,84,4107,415;b197_9,44,4108,414;b197_10,84,4106,418;b197_11,84,4111,425;b197_12,116,4114,430;b197_13,44,4113,432;b198_0,51,4187,420;b198_1,51,4192,416;b198_2,69,4179,408;b198_3,95,4182,408;b198_4,69,4179,425;b198_5,69,4175,430;b198_6,69,4178,427;b198_7,69,4168,420;b198_8,69,4162,428;b198_9,69,4164,427;b198_10,69,4162,424;b198_11,95,4160,432;b198_12,69,4162,433;b198_13,51,4161,438;b198_14,95,4163,437;b198_15,51,4161,410;b198_16,51,4155,410;j198,218,4159,413;b199_0,23,4252,437;b199_1,11,4250,433;b199_2,23,4275,432;b199_3,23,4275,436;b199_4,23,4274,407;b199_5,23,4283,410;b199_6,8,4251,409;b199_7,11,4254,408;b199_8,23,4241,407;b199_9,11,4245,406;b199_10,23,4273,422;b200_0,35,4342,409;b200_1,35,4344,410;b200_2,43,4341,413;b200_3,35,4340,409;b200_4,35,4334,433;b200_5,35,4333,432;b200_6,43,4329,433;b200_7,43,4329,435;b200_8,35,4314,426;b200_9,43,4313,421;b200_10,35,4319,426;b200_11,35,4318,425;b200_12,35,4309,409;b200_13,43,4310,406;b200_14,43,4304,404;b200_15,11,4304,409;j200,219,4307,407;b201_0,19,4378,427;b201_1,19,4393,436;b201_2,22,4392,435;b201_3,19,4405,432;b201_4,19,4391,421;b201_5,22,4389,425;b201_6,153,4400,417;b201_7,153,4387,421;b201_8,19,4404,410;b201_9,19,4418,413;b201_10,19,4420,415;b201_11,153,4422,428;b201_12,22,4419,423;j201,220,4419,427;b202_0,11,4494,416;b202_1,11,4480,425;b202_2,23,4472,406;b202_3,11,4472,427;b202_4,8,4475,427;b202_5,8,4472,418;b202_6,11,4458,415;b202_7,11,4466,411;b202_8,8,4464,420;b202_9,8,4456,436;b202_10,8,4449,409;b202_11,11,4444,404;b202_12,8,4449,406;j202,221,4445,408;b203_0,144,4547,403;b203_1,144,4542,408;b203_2,5,4552,410;b203_3,189,4569,411;b203_4,5,4564,406;b203_5,144,4561,408;b203_6,144,4560,434;b203_7,144,4565,438;b203_8,189,4569,435;b203_9,189,4543,434;b203_10,144,4543,430;b203_11,144,4546,431;b203_12,144,4516,431;b203_13,5,4523,434;b203_14,189,4522,432;b204_0,5,4621,420;b204_1,5,4605,413;b204_2,144,4605,420;b204_3,144,4614,423;b204_4,144,4599,420;b204_5,144,4608,414;b204_6,5,4620,415;b204_7,189,4604,425;b204_8,5,4613,415;b204_9,189,4609,424;b204_10,5,4611,425;b204_11,189,4622,406;b204_12,144,4627,407;b204_13,144,4629,431;b204_14,144,4628,427;b204_15,144,4603,432;b204_16,144,4604,432;b205_0,189,4671,411;b205_1,145,4666,413;b205_2,144,4690,407;b205_3,144,4695,408;b205_4,144,4710,411;b205_5,144,4710,408;b205_6,144,4709,431;b205_7,189,4709,433;b205_8,144,4687,437;b205_9,189,4684,436;b205_10,144,4693,420;b205_11,145,4691,419;b205_12,189,4698,424;b205_13,144,4685,423;b205_14,189,4686,419;b205_15,189,4694,418;j205,222,4691,423;b206_0,144,4771,417;b206_1,189,4752,422;b206_2,189,4760,417;b206_3,144,4757,429;b206_4,5,4754,421;b206_5,189,4753,416;b206_6,144,4755,418;b206_7,144,4768,431;b206_8,144,4759,414;b206_9,5,4758,431;b206_10,144,4769,415;b206_11,144,4766,433;b206_12,144,4770,433;b206_13,144,4732,418;b206_14,144,4740,418;b207_0,189,4826,435;b207_1,144,4822,437;b207_2,189,4847,436;b207_3,144,4850,438;b207_4,189,4857,434;b207_5,145,4855,405;b207_6,144,4858,405;b207_7,189,4851,405;b207_8,189,4839,406;b207_9,189,4831,406;b207_10,189,4834,407;b207_11,189,4811,407;b207_12,144,4808,410;b207_13,144,4809,412;j207,223,4813,410;b208_0,39,4915,420;b208_1,39,4909,421;b208_2,115,4915,435;b208_3,39,4915,433;b208_4,39,4911,436;b208_5,39,4898,437;b208_6,39,4895,425;b208_7,39,4892,428;b208_8,115,4893,415;b208_9,115,4898,412;b208_10,115,4900,413;b208_11,39,4886,411;b208_12,39,4884,411;b208_13,115,4878,433;b208_14,39,4877,434;j208,224,4881,436;b209_0,19,4960,430;b209_1,19,4965,428;b209_2,19,4970,418;b209_3,153,4983,440;b209_4,21,4996,407;b209_5,21,4993,405;b209_6,153,4995,406;b209_7,153,4998,433;b209_8,21,5003,428;b209_9,153,5001,429;b209_10,153,4998,427;b209_11,153,4994,432;b209_12,21,4996,426;b210_0,9,5025,426;b210_1,21,5025,412;b210_2,9,5032,413;b210_3,21,5024,405;b210_4,153,5038,403;b210_5,153,5041,405;b210_6,9,5055,402;b210_7,153,5044,415;b210_8,9,5055,415;b210_9,21,5050,428;b210_10,21,5052,437;b210_11,9,5064,417;b210_12,21,5073,417;b210_13,21,5068,405;b210_14,9,5074,404;b210_15,9,5068,433;b210_16,9,5071,432;b210_17,9,5071,428;b210_18,21,5038,429;b210_19,9,5034,430;b211_0,15,5131,413;b211_1,14,5134,411;b211_2,14,5130,416;b211_3,14,5132,417;b211_4,15,5122,432;b211_5,15,5121,431;b211_6,9,5115,431;b211_7,15,5117,427;b211_8,14,5117,432;b211_9,14,5104,411;b211_10,15,5103,412;b211_11,9,5111,414;b211_12,14,5113,412;b211_13,15,5091,429;b211_14,14,5097,426;b211_15,15,5100,429;b211_16,14,5098,428;b211_17,9,5092,427;j211,225,5095,430;b212_0,91,5207,423;b212_1,159,5206,431;b212_2,90,5195,418;b212_3,159,5193,416;b212_4,91,5187,408;b212_5,159,5179,411;b212_6,90,5175,409;b212_7,159,5179,409;b212_8,159,5177,418;b212_9,159,5168,430;b212_10,90,5173,426;b212_11,159,5174,423;b212_12,90,5193,434;b213_0,155,5253,416;b213_1,155,5250,414;b213_2,155,5250,416;b213_3,90,5250,412;b213_4,91,5254,434;b213_5,155,5261,432;b213_6,155,5256,434;b213_7,90,5260,435;b213_8,90,5276,421;b213_9,91,5274,426;b213_10,155,5279,420;b213_11,155,5279,426;b213_12,91,5285,404;b213_13,155,5286,406;b213_14,155,5288,406;b213_15,91,5286,409;j213,226,5283,407;b214_0,153,5313,432;b214_1,21,5308,434;b214_2,21,5326,427;b214_3,21,5328,427;b214_4,21,5328,412;b214_5,19,5330,412;b214_6,21,5343,421;b214_7,19,5337,417;b214_8,153,5333,422;b214_9,21,5346,408;b214_10,153,5363,410;b214_11,153,5356,410;b214_12,153,5358,411;j214,227,5361,413;b215_0,41,5398,434;b215_1,7,5396,433;b215_2,1,5405,411;b215_3,41,5405,409;b215_4,7,5418,432;b215_5,41,5420,435;b215_6,7,5417,410;b215_7,41,5424,414;b215_8,7,5409,427;b215_9,7,5410,420;b215_10,41,5405,421;b216_0,7,5492,433;b216_1,67,5487,433;b216_2,67,5484,435;b216_3,7,5491,412;b216_4,2,5484,408;b216_5,67,5489,409;b216_6,2,5465,431;b216_7,67,5470,434;b216_8,7,5468,434;b216_9,2,5463,413;b216_10,7,5470,409;b216_11,7,5466,413;b216_12,2,5483,419;b216_13,67,5476,421;b216_14,67,5483,420;b216_15,67,5482,422;b217_0,2,5547,409;b217_1,141,5553,405;b217_2,67,5547,407;b217_3,2,5571,414;b217_4,141,5575,409;b217_5,141,5578,413;b217_6,2,5572,433;b217_7,67,5569,432;b217_8,141,5575,436;b217_9,2,5546,433;b217_10,2,5554,429;b217_11,67,5557,431;b217_12,141,5535,437;b217_13,2,5533,430;b217_14,141,5526,433;j217,228,5529,435;b218_0,116,5642,408;b218_1,115,5638,421;b218_2,115,5608,412;b218_3,80,5612,421;b218_4,116,5608,432;b218_5,116,5609,434;b218_6,115,5625,423;b218_7,115,5631,416;b218_8,115,5623,416;b218_9,115,5627,411;b218_10,115,5624,424;b218_11,116,5627,432;b218_12,115,5626,430;b219_0,44,5674,428;b219_1,84,5682,430;b219_2,84,5689,429;b219_3,116,5700,429;b219_4,44,5706,427;b219_5,84,5716,427;b219_6,44,5681,412;b219_7,44,5691,408;b219_8,84,5697,408;b219_9,44,5705,408;b219_10,116,5711,411;b219_11,84,5722,418;b219_12,44,5713,416;b219_13,44,5715,425;j219,229,5719,420;b220_0,76,5751,418;b220_1,29,5765,416;b220_2,76,5769,425;b220_3,33,5760,418;b220_4,29,5771,431;b220_5,29,5765,432;b220_6,29,5752,419;b220_7,29,5757,430;b220_8,76,5766,434;b220_9,76,5765,439;b220_10,76,5744,420;b221_0,80,5849,410;b221_1,115,5855,411;b221_2,115,5842,432;b221_3,80,5838,434;b221_4,80,5841,433;b221_5,80,5844,429;b221_6,115,5831,409;b221_7,80,5830,412;b221_8,80,5823,411;b221_9,115,5824,408;b221_10,115,5815,427;b221_11,80,5811,428;b221_12,80,5819,433;b221_13,80,5814,429;b222_0,51,5920,433;b222_1,51,5925,433;b222_2,67,5925,432;b222_3,53,5924,410;b222_4,53,5922,406;b222_5,51,5918,407;b222_6,53,5906,434;b222_7,51,5902,430;b222_8,53,5898,433;b222_9,51,5899,411;b222_10,67,5904,409;b222_11,51,5896,412;b222_12,51,5911,426;b222_13,51,5917,420;b222_14,67,5911,417;b222_15,51,5915,426;j222,230,5913,422;b223_0,44,5987,420;b223_1,69,5965,432;b223_2,69,5978,432;b223_3,69,5981,431;b223_4,44,5974,425;b223_5,95,5966,422;b223_6,69,5987,424;b223_7,44,5971,424;b223_8,69,5979,417;b223_9,44,5958,418;b223_10,69,5991,409;b223_11,44,5986,437;b224_0,120,4042,492;b224_1,118,4047,469;b224_2,84,4045,463;b224_3,120,4033,492;b224_4,118,4027,483;b224_5,120,4023,473;b224_6,120,4027,464;b224_7,120,4025,462;b224_8,118,4016,463;b224_9,120,4013,490;b224_10,118,4011,490;b224_11,118,4051,460;b224_12,120,4058,462;b224_13,118,4060,472;b224_14,120,4052,471;b224_15,118,4060,482;b224_16,118,4065,493;j224,231,4061,492;b225_0,8,4126,472;b225_1,11,4124,473;b225_2,8,4127,480;b225_3,11,4121,481;b225_4,23,4117,473;b225_5,23,4108,462;b225_6,11,4111,463;b225_7,8,4093,484;b225_8,8,4091,472;b225_9,11,4083,468;b225_10,11,4092,470;b225_11,8,4087,468;j225,232,4087,472;b226_0,120,4175,463;b226_1,120,4173,466;b226_2,118,4172,467;b226_3,120,4176,462;b226_4,119,4176,465;b226_5,118,4195,490;b226_6,120,4194,488;b226_7,120,4193,485;b226_8,120,4190,490;b226_9,118,4195,487;b226_10,118,4197,467;b226_11,118,4196,465;b226_12,118,4199,467;b226_13,119,4202,467;b226_14,120,4195,469;b227_0,119,4268,467;b227_1,120,4273,468;b227_2,120,4270,475;b227_3,119,4266,487;b227_4,120,4233,462;b227_5,120,4233,478;b227_6,119,4231,490;b227_7,120,4232,487;b227_8,119,4254,470;b227_9,120,4251,480;b227_10,120,4248,483;b227_11,120,4254,486;b227_12,119,4249,478;b227_13,119,4253,487;b227_14,119,4255,487;b228_0,162,4305,485;b228_1,119,4305,486;b228_2,119,4313,483;b228_3,120,4315,485;b228_4,162,4321,484;b228_5,162,4329,485;b228_6,162,4336,488;b228_7,120,4347,485;b228_8,120,4305,464;b228_9,162,4317,465;b228_10,162,4316,462;b228_11,162,4323,469;b228_12,119,4329,465;b228_13,162,4348,466;b228_14,119,4348,477;b228_15,162,4345,476;b228_16,119,4346,480;b228_17,162,4345,472;j228,233,4351,476;b229_0,74,4401,491;b229_1,87,4394,487;b229_2,73,4399,489;b229_3,74,4419,487;b229_4,73,4419,490;b229_5,74,4425,490;b229_6,73,4416,470;b229_7,87,4419,469;b229_8,87,4424,469;b229_9,73,4405,467;b229_10,73,4401,468;b229_11,73,4397,463;b229_12,73,4381,463;b229_13,74,4377,464;b229_14,74,4385,463;b230_0,73,4457,478;b230_1,73,4456,482;b230_2,74,4464,465;b230_3,73,4459,467;b230_4,73,4463,488;b230_5,74,4473,486;b230_6,87,4479,489;b230_7,73,4481,471;b230_8,87,4480,469;b230_9,73,4485,474;b230_10,73,4482,475;b230_11,87,4497,479;b230_12,73,4490,478;b230_13,73,4484,478;j230,234,4493,479;b231_0,23,4564,489;b231_1,8,4569,491;b231_2,11,4552,472;b231_3,23,4554,475;b231_4,23,4539,488;b231_5,8,4536,477;b231_6,11,4528,484;b231_7,23,4527,487;b231_8,11,4527,475;b231_9,11,4523,476;b231_10,23,4517,471;b232_0,43,4630,481;b232_1,35,4639,481;b232_2,43,4625,461;b232_3,35,4614,459;b232_4,35,4617,470;b232_5,43,4637,461;b232_6,35,4615,479;b232_7,76,4616,490;b232_8,43,4602,470;b232_9,76,4604,460;b232_10,43,4594,482;b232_11,43,4596,491;b232_12,35,4589,490;b232_13,35,4591,469;b232_14,35,4587,461;b232_15,35,4637,493;b233_0,78,4680,472;b233_1,29,4685,476;b233_2,76,4687,477;b233_3,29,4685,472;b233_4,29,4689,466;b233_5,76,4687,464;b233_6,29,4704,472;b233_7,29,4700,470;b233_8,76,4712,478;b233_9,78,4708,482;b233_10,29,4706,489;b233_11,76,4707,485;b233_12,78,4708,488;b233_13,76,4692,490;b233_14,78,4697,492;b233_15,29,4678,486;b233_16,76,4680,489;j233,235,4675,488;b234_0,118,4775,469;b234_1,44,4777,468;b234_2,44,4774,466;b234_3,84,4763,483;b234_4,44,4756,488;b234_5,44,4765,484;b234_6,84,4755,482;b234_7,118,4747,466;b234_8,84,4750,470;b234_9,44,4734,486;b234_10,84,4732,491;b234_11,84,4736,487;b235_0,44,4821,478;b235_1,44,4822,476;b235_2,118,4819,477;b235_3,118,4818,478;b235_4,84,4839,465;b235_5,118,4842,466;b235_6,44,4847,466;b235_7,118,4841,462;b235_8,118,4850,489;b235_9,84,4855,491;b235_10,118,4850,491;b235_11,118,4851,494;b235_12,118,4851,472;b235_13,118,4855,474;b235_14,84,4856,476;b235_15,84,4854,478;j235,236,4853,476;b236_0,116,4915,466;b236_1,115,4917,475;b236_2,80,4877,479;b236_3,80,4886,488;b236_4,115,4892,480;b236_5,80,4899,484;b236_6,80,4900,468;b236_7,80,4899,475;b236_8,115,4901,479;b236_9,116,4895,487;b236_10,115,4900,487;j236,237,4897,489;b237_0,11,4966,479;b237_1,11,4966,487;b237_2,11,4964,484;b237_3,11,4989,476;b237_4,8,4982,471;b237_5,8,4968,486;b237_6,23,4970,470;b237_7,11,4964,478;b237_8,8,4985,478;b237_9,11,4983,468;b237_10,8,5001,477;b237_11,11,4962,485;j237,238,4963,489;b238_0,90,5026,468;b238_1,159,5021,465;b238_2,159,5050,489;b238_3,159,5041,489;b238_4,159,5052,488;b238_5,159,5051,463;b238_6,159,5061,470;b238_7,91,5066,473;b238_8,159,5070,492;b238_9,91,5065,490;b238_10,90,5061,491;b238_11,159,5073,478;b238_12,90,5068,485;b239_0,91,5097,485;b239_1,159,5112,486;b239_2,90,5121,487;b239_3,90,5130,483;b239_4,91,5138,483;b239_5,159,5136,485;b239_6,90,5096,462;b239_7,90,5098,469;b239_8,159,5112,463;b239_9,90,5120,468;b239_10,159,5139,464;b239_11,91,5098,476;b239_12,90,5096,471;b239_13,90,5095,475;b239_14,91,5099,472;b240_0,91,5166,476;b240_1,90,5171,483;b240_2,90,5164,492;b240_3,90,5176,472;b240_4,91,5177,484;b240_5,91,5181,492;b240_6,155,5190,472;b240_7,90,5187,461;b240_8,91,5189,460;b240_9,155,5193,489;b240_10,155,5194,493;b240_11,91,5199,486;b240_12,90,5209,491;b240_13,155,5207,484;b240_14,90,5213,491;b240_15,90,5199,471;b240_16,91,5209,471;b240_17,91,5217,474;b240_18,90,5202,459;j240,239,5213,460;b241_0,35,5276,480;b241_1,76,5276,482;b241_2,43,5276,478;b241_3,35,5281,480;b241_4,76,5262,489;b241_5,76,5259,488;b241_6,43,5261,488;b241_7,76,5262,487;b241_8,43,5255,465;b241_9,35,5258,462;b241_10,76,5255,466;b241_11,35,5261,465;b241_12,35,5241,483;b241_13,43,5237,484;b241_14,35,5238,486;b241_15,76,5243,483;b242_0,115,5348,468;b242_1,115,5346,466;b242_2,80,5351,465;b242_3,80,5340,481;b242_4,115,5334,484;b242_5,76,5340,484;b242_6,80,5335,487;b242_7,80,5339,485;b242_8,115,5320,465;b242_9,80,5323,469;b242_10,80,5323,465;b242_11,76,5329,466;b242_12,80,5317,486;b242_13,115,5316,484;b242_14,115,5308,484;b242_15,80,5314,487;j242,240,5311,486;b243_0,91,5426,469;b243_1,90,5421,482;b243_2,155,5417,492;b243_3,91,5417,489;b243_4,90,5418,484;b243_5,90,5410,469;b243_6,90,5414,471;b243_7,91,5412,486;b243_8,155,5400,492;b243_9,90,5399,471;b243_10,90,5398,474;b243_11,91,5391,487;b243_12,91,5396,477;b243_13,155,5385,470;b243_14,155,5383,473;b243_15,91,5384,464;j243,241,5381,468;b244_0,67,5476,459;b244_1,51,5482,464;b244_2,51,5502,466;b244_3,51,5506,462;b244_4,51,5502,494;b244_5,53,5497,490;b244_6,53,5483,490;b244_7,67,5473,489;b244_8,67,5462,486;b244_9,67,5457,488;b245_0,84,5570,467;b245_1,84,5572,476;b245_2,118,5575,491;b245_3,84,5536,466;b245_4,84,5540,478;b245_5,118,5535,489;b245_6,118,5540,489;b245_7,118,5558,484;b245_8,84,5556,481;b245_9,118,5551,481;b245_10,44,5555,476;b245_11,44,5548,488;b245_12,44,5553,487;b246_0,96,5640,480;b246_1,95,5638,475;b246_2,96,5641,476;b246_3,95,5637,477;b246_4,96,5627,475;b246_5,95,5623,474;b246_6,97,5621,463;b246_7,96,5623,465;b246_8,95,5615,473;b246_9,96,5617,469;b246_10,95,5607,470;b246_11,95,5609,488;b246_12,96,5618,492;b246_13,96,5619,489;b246_14,95,5615,489;b246_15,96,5602,465;j246,242,5599,468;b247_0,23,5705,491;b247_1,23,5704,489;b247_2,78,5697,465;b247_3,29,5698,467;b247_4,78,5683,488;b247_5,23,5685,489;b247_6,23,5681,467;b247_7,78,5677,470;b247_8,78,5697,476;b247_9,23,5691,476;b247_10,78,5698,477;b248_0,35,5752,490;b248_1,35,5759,490;b248_2,35,5769,485;b248_3,43,5778,491;b248_4,43,5786,486;b248_5,76,5745,468;b248_6,76,5753,466;b248_7,35,5762,470;b248_8,43,5780,467;b248_9,76,5793,481;b248_10,43,5792,480;b248_11,76,5786,476;b248_12,76,5785,481;j248,243,5791,478;b249_0,84,5817,474;b249_1,118,5830,471;b249_2,84,5837,472;b249_3,118,5836,462;b249_4,84,5850,460;b249_5,118,5831,485;b249_6,120,5835,490;b249_7,120,5867,462;b249_8,118,5857,469;b249_9,118,5857,471;b249_10,118,5861,468;b249_11,84,5861,484;b249_12,118,5862,491;b249_13,84,5849,489;b249_14,84,5823,462;b249_15,120,5815,458;b250_0,118,5930,467;b250_1,118,5926,464;b250_2,118,5894,465;b250_3,84,5892,466;b250_4,120,5898,476;b250_5,118,5901,489;b250_6,84,5910,484;b250_7,120,5917,483;b250_8,120,5909,472;b250_9,118,5910,479;b250_10,118,5914,485;b250_11,120,5915,469;b250_12,118,5910,475;b250_13,120,5906,487;b250_14,118,5915,489;b251_0,118,5988,466;b251_1,119,5989,465;b251_2,120,5990,463;b251_3,119,5993,467;b251_4,118,6002,468;b251_5,118,6001,464;b251_6,120,5984,480;b251_7,119,5990,477;b251_8,119,5983,477;b251_9,118,6004,477;b251_10,120,6010,478;b251_11,118,6005,489;b251_12,118,5999,495;b251_13,118,5983,493;b251_14,120,5987,492;b251_15,120,5968,494;b251_16,118,5957,494;j251,244,5963,491;b252_0,11,4015,542;b252_1,43,4025,544;b252_2,43,4033,541;b252_3,43,4033,545;b252_4,11,4040,543;b252_5,11,4058,543;b252_6,43,4023,523;b252_7,43,4032,521;b252_8,11,4048,520;b252_9,11,4059,533;b252_10,11,4059,529;b252_11,43,4067,530;b252_12,11,4065,534;b253_0,11,4123,519;b253_1,35,4123,521;b253_2,35,4121,521;b253_3,43,4121,519;b253_4,35,4110,545;b253_5,35,4108,544;b253_6,43,4108,545;b253_7,43,4110,547;b253_8,43,4097,532;b253_9,35,4100,535;b253_10,43,4097,537;b253_11,43,4101,534;b253_12,35,4090,550;b253_13,43,4094,550;b253_14,43,4095,549;b253_15,43,4095,547;j253,245,4091,548;b254_0,72,4180,529;b254_1,74,4177,526;b254_2,74,4193,533;b254_3,74,4197,530;b254_4,74,4190,540;b254_5,72,4201,530;b254_6,72,4192,525;b254_7,74,4200,535;b254_8,74,4185,521;b254_9,73,4185,523;b254_10,73,4191,545;b254_11,74,4165,532;b254_12,74,4174,521;j254,246,4171,520;b255_0,104,4277,550;b255_1,106,4278,544;b255_2,106,4271,527;b255_3,104,4265,536;b255_4,104,4260,541;b255_5,106,4258,540;b255_6,106,4247,517;b255_7,104,4239,545;b255_8,104,4241,547;b255_9,104,4238,535;b255_10,104,4233,527;b255_11,106,4228,521;b255_12,106,4230,524;b256_0,106,4351,526;b256_1,104,4350,524;b256_2,106,4345,526;b256_3,106,4343,536;b256_4,104,4347,534;b256_5,104,4333,524;b256_6,106,4335,528;b256_7,105,4332,527;b256_8,104,4309,536;b256_9,104,4311,538;b256_10,106,4306,536;b256_11,106,4314,549;b256_12,106,4311,552;b256_13,104,4306,549;b256_14,104,4310,521;b257_0,105,4394,546;b257_1,105,4391,547;b257_2,104,4392,550;b257_3,104,4419,543;b257_4,104,4427,544;b257_5,106,4422,545;b257_6,105,4423,525;b257_7,104,4418,525;b257_8,105,4421,520;b257_9,105,4402,519;b257_10,105,4399,519;b257_11,105,4404,522;b257_12,104,4380,523;b257_13,106,4388,525;b257_14,105,4384,524;b257_15,106,4395,543;j257,247,4383,521;b258_0,41,4465,546;b258_1,41,4462,546;b258_2,36,4462,544;b258_3,41,4463,522;b258_4,41,4466,521;b258_5,7,4484,544;b258_6,7,4482,546;b258_7,7,4486,545;b258_8,7,4488,524;b258_9,41,4487,520;b258_10,7,4485,521;b258_11,7,4476,530;b258_12,7,4477,536;b258_13,7,4468,532;b259_0,67,4538,546;b259_1,7,4534,550;b259_2,7,4533,546;b259_3,67,4535,521;b259_4,67,4531,522;b259_5,67,4539,519;b259_6,67,4557,543;b259_7,67,4556,547;b259_8,2,4555,545;b259_9,67,4556,522;b259_10,67,4556,525;b259_11,2,4558,524;b259_12,2,4537,535;b259_13,67,4547,532;b259_14,7,4544,532;b259_15,67,4542,540;j259,248,4541,535;b260_0,249,4630,519;b260_1,250,4632,519;b260_2,250,4622,540;b260_3,251,4625,536;b260_4,251,4622,538;b260_5,249,4619,540;b260_6,250,4613,518;b260_7,249,4614,522;b260_8,249,4609,542;b260_9,249,4611,544;b260_10,251,4601,533;b260_11,250,4598,533;b260_12,250,4597,544;b260_13,250,4590,543;b260_14,249,4595,543;b260_15,250,4597,545;b261_0,249,4682,547;b261_1,250,4679,543;b261_2,250,4685,549;b261_3,249,4676,518;b261_4,250,4684,516;b261_5,252,4683,518;b261_6,250,4704,541;b261_7,252,4698,544;b261_8,252,4697,546;b261_9,249,4703,522;b261_10,250,4697,521;b261_11,250,4687,535;b261_12,250,4684,534;b261_13,249,4693,531;b261_14,249,4690,532;b261_15,249,4686,530;b262_0,250,4745,524;b262_1,252,4736,533;b262_2,252,4739,529;b262_3,252,4756,519;b262_4,252,4754,523;b262_5,249,4762,542;b262_6,250,4765,531;b262_7,249,4767,537;b262_8,250,4766,533;b262_9,250,4771,528;b262_10,252,4774,524;b262_11,250,4770,525;b262_12,250,4785,521;b262_13,250,4778,546;b262_14,249,4783,543;b262_15,252,4782,539;b262_16,250,4776,542;j262,253,4779,544;b263_0,250,4815,521;b263_1,250,4813,520;b263_2,250,4811,521;b263_3,250,4825,530;b263_4,250,4820,527;b263_5,252,4834,541;b263_6,250,4832,539;b263_7,250,4828,543;b263_8,249,4843,549;b263_9,250,4843,546;b263_10,249,4838,548;b263_11,252,4847,523;b263_12,249,4848,526;b263_13,250,4844,526;b263_14,250,4844,533;b263_15,252,4850,532;b263_16,250,4844,536;b264_0,249,4884,542;b264_1,250,4884,545;b264_2,250,4894,546;b264_3,252,4895,546;b264_4,250,4897,542;b264_5,252,4906,537;b264_6,250,4901,535;b264_7,250,4907,531;b264_8,250,4901,538;b264_9,252,4908,526;b264_10,250,4905,527;b264_11,250,4919,522;b264_12,250,4923,522;b264_13,252,4930,528;b264_14,252,4926,531;b264_15,252,4925,528;b264_16,252,4922,543;b264_17,252,4915,545;b264_18,252,4920,542;j264,254,4919,546;b265_0,250,4965,522;b265_1,250,4960,526;b265_2,250,4959,536;b265_3,250,4966,549;b265_4,249,4972,551;b265_5,252,4982,522;b265_6,250,4983,529;b265_7,252,4989,546;b265_8,252,4991,544;b265_9,252,4993,539;b265_10,252,4995,521;b265_11,249,5002,514;b265_12,250,4995,519;b265_13,252,5000,515;b265_14,252,4995,516;b265_15,250,4974,537;j265,255,4999,519;b266_0,250,5049,545;b266_1,250,5052,533;b266_2,249,5063,540;b266_3,252,5060,535;b266_4,252,5055,531;b266_5,250,5049,530;b266_6,252,5040,536;b266_7,252,5048,542;b266_8,249,5044,537;b266_9,252,5061,531;b266_10,249,5056,541;b266_11,252,5042,543;b266_12,249,5058,521;b266_13,250,5061,518;b266_14,250,5068,541;b266_15,250,5072,542;b266_16,252,5050,551;b266_17,252,5045,547;j266,256,5047,550;b267_0,146,5119,542;b267_1,146,5127,535;b267_2,146,5112,530;b267_3,147,5116,523;b267_4,145,5117,533;b267_5,147,5121,535;b267_6,146,5132,537;b267_7,147,5118,539;b267_8,146,5115,526;b267_9,146,5117,536;b267_10,147,5117,526;b267_11,146,5107,523;b267_12,145,5106,521;b267_13,147,5140,527;b267_14,146,5142,523;b267_15,147,5140,539;b267_16,147,5146,541;b267_17,147,5120,544;b267_18,147,5117,543;b268_0,145,5183,546;b268_1,146,5189,547;b268_2,146,5186,547;b268_3,146,5185,521;b268_4,146,5190,520;b268_5,147,5187,521;b268_6,147,5208,543;b268_7,146,5202,546;b268_8,146,5201,550;b268_9,146,5205,520;b268_10,146,5206,523;b268_11,145,5190,536;b268_12,147,5195,535;b268_13,147,5193,534;b268_14,146,5197,531;b268_15,147,5191,539;b269_0,145,5246,520;b269_1,146,5247,522;b269_2,147,5244,549;b269_3,145,5242,549;b269_4,146,5256,531;b269_5,146,5261,530;b269_6,145,5257,528;b269_7,147,5264,536;b269_8,146,5264,544;b269_9,145,5268,541;b269_10,146,5263,535;b269_11,147,5284,541;b269_12,147,5279,541;b269_13,147,5276,545;b269_14,147,5287,533;b269_15,147,5292,532;b269_16,147,5286,530;j269,257,5289,530;b270_0,258,5318,519;b270_1,259,5324,520;b270_2,259,5328,522;b270_3,258,5318,521;b270_4,258,5321,523;b270_5,258,5324,521;b270_6,259,5338,541;b270_7,259,5339,538;b270_8,258,5340,537;b270_9,258,5333,539;b270_10,258,5352,521;b270_11,259,5346,522;b270_12,259,5349,522;b270_13,258,5353,523;b270_14,162,5364,542;b270_15,258,5358,541;b270_16,162,5364,545;b270_17,258,5363,541;b271_0,260,5388,532;b271_1,261,5388,535;b271_2,261,5384,527;b271_3,261,5433,539;b271_4,261,5429,535;b271_5,85,5434,532;b271_6,260,5423,540;b271_7,260,5424,541;b271_8,260,5410,528;b271_9,261,5412,526;b271_10,85,5408,529;b271_11,261,5412,550;b271_12,261,5404,544;b271_13,261,5412,543;b271_14,260,5405,543;b271_15,261,5409,543;j271,262,5407,546;b272_0,41,5472,548;b272_1,78,5472,543;b272_2,78,5496,548;b272_3,41,5503,545;b272_4,41,5507,522;b272_5,41,5500,523;b272_6,78,5481,522;b272_7,41,5476,517;b272_8,41,5457,522;b272_9,41,5460,521;b273_0,7,5544,533;b273_1,7,5550,549;b273_2,7,5542,547;b273_3,7,5552,538;b273_4,7,5557,533;b273_5,41,5563,546;b273_6,41,5560,543;b273_7,7,5573,519;b273_8,41,5574,520;b273_9,78,5573,548;b273_10,7,5577,546;j273,263,5577,550;b274_0,7,5627,550;b274_1,41,5624,545;b274_2,7,5639,546;b274_3,7,5645,545;b274_4,41,5641,521;b274_5,7,5643,526;b274_6,41,5616,521;b274_7,41,5625,521;b274_8,41,5601,515;b274_9,41,5605,516;b275_0,7,5687,546;b275_1,7,5685,546;b275_2,7,5689,520;b275_3,7,5694,521;b275_4,67,5707,546;b275_5,41,5710,546;b275_6,7,5714,526;b275_7,41,5708,522;b275_8,41,5702,532;b275_9,41,5692,533;b275_10,41,5702,536;j275,264,5697,535;b276_0,40,5792,538;b276_1,49,5787,549;b276_2,40,5772,537;b276_3,49,5779,533;b276_4,49,5770,547;b276_5,49,5774,542;b276_6,40,5767,517;b276_7,40,5747,531;b276_8,49,5754,538;b276_9,40,5748,529;b276_10,40,5749,520;j276,265,5747,522;b277_0,49,5857,541;b277_1,33,5865,533;b277_2,49,5846,524;b277_3,40,5851,531;b277_4,49,5840,540;b277_5,49,5844,530;b277_6,49,5841,521;b277_7,33,5833,522;b277_8,33,5830,544;b277_9,33,5822,526;b277_10,40,5819,537;b277_11,40,5815,540;b277_12,33,5815,545;b277_13,33,5813,538;j277,266,5813,543;b278_0,72,5924,522;b278_1,72,5928,524;b278_2,74,5923,547;b278_3,72,5929,547;b278_4,74,5906,553;b278_5,44,5904,551;b278_6,44,5902,546;b278_7,72,5908,524;b278_8,44,5904,522;b278_9,74,5894,543;b278_10,44,5889,546;b278_11,74,5887,532;b278_12,44,5891,529;b279_0,72,6000,538;b279_1,74,5980,541;b279_2,72,5994,532;b279_3,72,5985,531;b279_4,72,5987,527;b279_5,74,5979,527;b279_6,72,5988,529;b279_7,72,5996,534;b279_8,72,5994,531;b279_9,74,5983,527;b279_10,72,5971,548;b279_11,44,5976,549;b279_12,74,5966,538;b279_13,72,5963,537;b279_14,74,5978,525;b279_15,44,5982,523;b280_0,74,4061,598;b280_1,73,4056,600;b280_2,73,4050,576;b280_3,72,4051,573;b280_4,73,4040,600;b280_5,72,4046,597;b280_6,74,4030,580;b280_7,74,4033,585;b280_8,74,4036,593;b280_9,73,4030,605;b280_10,72,4027,602;b280_11,74,4020,583;b280_12,73,4019,593;b280_13,73,4016,603;b280_14,73,4019,595;b280_15,74,4017,601;j280,267,4013,601;b281_0,120,4131,585;b281_1,120,4123,595;b281_2,120,4135,594;b281_3,120,4127,605;b281_4,118,4115,595;b281_5,118,4111,596;b281_6,118,4111,575;b281_7,118,4094,570;b281_8,120,4086,573;b281_9,120,4088,587;b281_10,120,4095,586;b281_11,118,4088,600;b281_12,120,4090,602;b281_13,120,4098,596;b281_14,84,4130,573;b281_15,120,4131,570;b282_0,119,4203,580;b282_1,120,4199,580;b282_2,119,4196,590;b282_3,120,4203,598;b282_4,120,4200,599;b282_5,120,4178,584;b282_6,120,4183,581;b282_7,120,4182,595;b282_8,118,4181,593;b282_9,118,4178,579;b282_10,120,4184,595;b282_11,118,4183,578;b282_12,118,4187,599;b282_13,118,4185,601;j282,268,4181,601;b283_0,74,4262,602;b283_1,72,4266,601;b283_2,74,4259,604;b283_3,74,4262,579;b283_4,73,4259,577;b283_5,73,4263,580;b283_6,74,4249,606;b283_7,74,4241,601;b283_8,74,4247,601;b283_9,74,4241,581;b283_10,74,4247,581;b283_11,73,4240,583;b283_12,73,4260,590;b283_13,73,4259,591;b283_14,73,4260,594;b283_15,74,4256,587;j283,269,4255,591;b284_0,119,4319,575;b284_1,119,4311,576;b284_2,120,4312,578;b284_3,119,4320,578;b284_4,119,4332,602;b284_5,119,4324,600;b284_6,119,4327,601;b284_7,120,4322,599;b284_8,120,4343,580;b284_9,119,4339,583;b284_10,119,4338,581;b284_11,119,4356,601;b284_12,120,4350,596;b284_13,120,4350,599;b284_14,119,4350,598;j284,270,4353,600;b285_0,104,4408,577;b285_1,105,4406,575;b285_2,106,4407,577;b285_3,104,4426,592;b285_4,104,4426,589;b285_5,105,4425,595;b285_6,106,4413,600;b285_7,104,4409,600;b285_8,105,4413,597;b285_9,105,4397,593;b285_10,104,4388,578;b285_11,104,4382,587;b285_12,104,4378,585;b285_13,105,4378,597;b285_14,105,4377,595;b286_0,107,4483,597;b286_1,105,4478,593;b286_2,104,4475,594;b286_3,105,4482,599;b286_4,104,4472,594;b286_5,104,4469,594;b286_6,104,4488,580;b286_7,104,4468,592;b286_8,104,4472,582;b286_9,105,4485,582;b286_10,104,4482,586;b286_11,107,4492,581;b286_12,107,4490,582;b286_13,107,4483,605;b286_14,104,4483,603;b287_0,107,4552,575;b287_1,105,4544,575;b287_2,105,4556,580;b287_3,105,4546,576;b287_4,107,4563,574;b287_5,105,4561,575;b287_6,104,4570,577;b287_7,107,4569,571;b287_8,104,4566,601;b287_9,107,4565,605;b287_10,105,4560,600;b287_11,104,4566,603;b287_12,104,4548,605;b287_13,107,4545,604;b287_14,107,4541,603;b287_15,107,4538,605;b287_16,105,4518,601;b287_17,104,4519,598;b287_18,107,4523,601;b287_19,107,4526,602;j287,271,4521,603;b288_0,104,4601,599;b288_1,104,4600,593;b288_2,105,4611,576;b288_3,105,4622,598;b288_4,104,4620,598;b288_5,104,4624,599;b288_6,105,4632,575;b288_7,107,4632,579;b288_8,107,4637,577;b288_9,105,4644,600;b288_10,104,4636,601;b288_11,105,4639,600;b288_12,104,4644,597;b288_13,105,4640,603;b288_14,105,4641,597;b289_0,104,4703,600;b289_1,104,4697,593;b289_2,107,4693,593;b289_3,104,4681,583;b289_4,105,4690,584;b289_5,107,4676,582;b289_6,104,4673,577;b289_7,107,4671,575;b289_8,105,4685,597;b289_9,105,4681,604;b289_10,105,4677,596;b289_11,105,4678,597;b289_12,105,4701,579;b289_13,105,4695,581;b289_14,105,4704,578;b289_15,105,4664,594;j289,272,4663,597;b290_0,87,4743,591;b290_1,87,4740,593;b290_2,73,4743,595;b290_3,87,4756,576;b290_4,87,4752,579;b290_5,87,4756,601;b290_6,88,4756,604;b290_7,87,4755,605;b290_8,87,4762,592;b290_9,88,4759,593;b290_10,73,4764,578;b290_11,87,4769,577;b290_12,87,4766,574;b290_13,87,4786,598;b290_14,88,4780,603;b290_15,73,4780,600;j290,273,4783,602;b291_0,107,4822,588;b291_1,105,4815,598;b291_2,104,4834,594;b291_3,104,4827,602;b291_4,105,4837,600;b291_5,107,4828,593;b291_6,105,4813,587;b291_7,107,4831,595;b291_8,107,4828,584;b291_9,105,4819,598;b291_10,107,4823,586;b291_11,107,4820,596;b291_12,105,4844,579;b291_13,105,4840,584;b291_14,107,4829,602;b291_15,104,4828,605;j291,274,4833,606;b292_0,76,4894,603;b292_1,76,4901,604;b292_2,76,4902,575;b292_3,16,4897,578;b292_4,16,4920,601;b292_5,16,4914,603;b292_6,76,4917,581;b292_7,16,4921,579;b292_8,33,4910,591;b292_9,16,4902,589;b292_10,16,4908,594;b293_0,115,4985,574;b293_1,115,4987,573;b293_2,115,4992,572;b293_3,80,4980,584;b293_4,80,4979,588;b293_5,76,4981,587;b293_6,115,4957,577;b293_7,115,4953,574;b293_8,80,4959,575;b293_9,115,4951,591;b293_10,115,4956,593;b293_11,115,4952,594;b294_0,33,5047,600;b294_1,53,5044,603;b294_2,33,5050,604;b294_3,67,5074,600;b294_4,33,5070,600;b294_5,53,5066,599;b294_6,67,5067,572;b294_7,67,5065,574;b294_8,67,5072,575;b294_9,67,5047,576;b294_10,33,5043,578;b294_11,67,5044,574;b294_12,67,5028,575;b294_13,33,5022,578;b294_14,67,5030,578;j294,275,5025,578;b295_0,33,5113,604;b295_1,67,5112,604;b295_2,67,5115,579;b295_3,67,5112,578;b295_4,67,5129,602;b295_5,67,5137,601;b295_6,33,5135,582;b295_7,67,5135,580;b295_8,33,5124,587;b295_9,67,5123,594;b295_10,33,5124,592;b296_0,115,5209,580;b296_1,115,5205,582;b296_2,80,5203,582;b296_3,80,5195,597;b296_4,115,5189,597;b296_5,80,5190,596;b296_6,116,5196,600;b296_7,115,5178,579;b296_8,80,5178,576;b296_9,116,5176,577;b296_10,115,5169,598;b296_11,116,5170,593;b296_12,80,5170,594;j296,276,5167,596;b297_0,1,5282,602;b297_1,9,5277,602;b297_2,1,5267,574;b297_3,9,5261,576;b297_4,9,5261,587;b297_5,9,5261,590;b297_6,9,5264,592;b297_7,1,5256,601;b297_8,14,5252,603;b297_9,1,5252,579;b297_10,9,5235,589;s_2,277,-7,-39;s_3,277,2,-38;s_4,37,82,-21;s_5,37,72,-21;s_6,37,73,-19;s_7,37,91,-20;s_8,37,93,-22;s_9,37,91,-22;s_10,11,82,-7;s_11,11,80,-9;s_12,11,73,-9;s_13,11,71,-9;s_14,11,90,-8;s_15,37,93,-9;s_16,11,71,0;s_17,11,73,0;s_18,37,72,4;s_19,11,90,1;s_20,11,92,1;s_21,278,82,5;s_22,31,134,3;s_23,35,141,5;s_24,31,138,1;s_25,43,145,6;s_26,43,147,2;s_27,31,125,-5;s_28,43,128,-10;s_29,31,131,-8;s_30,31,131,-5;s_31,43,137,-5;s_32,31,141,-7;s_33,43,143,-4;s_34,35,146,-8;s_35,31,147,-12;s_36,35,146,-20;s_37,31,146,-17;s_38,35,125,-19;s_39,43,131,-20;s_40,43,140,-20;s_41,31,132,-18;s_42,31,140,-18;s_43,279,136,-17;s_44,27,191,-19;s_45,27,194,-19;s_46,27,190,-21;s_47,27,195,-21;s_48,27,192,-22;s_49,27,187,-15;s_50,27,201,-20;s_51,27,205,-19;s_52,27,198,-2;s_53,27,206,-4;s_54,8,220,3;s_55,8,222,3;s_56,8,224,2;s_57,8,221,1;s_58,8,218,0;s_59,8,218,-9;s_60,28,199,-13;s_61,28,203,-13;s_62,32,201,-15;s_63,32,200,-8;s_64,28,217,-4;s_65,32,222,-2;s_66,28,226,-3;s_67,27,218,-16;s_68,27,226,-17;s_69,280,222,-14;s_70,281,356,0;s_71,281,361,5;s_72,282,369,5;s_73,283,371,5;s_74,282,366,0;s_75,281,342,-9;s_76,281,344,-7;s_77,281,348,-7;s_78,281,349,-10;s_79,281,342,-12;s_80,282,359,-9;s_81,282,365,-11;s_82,283,368,-9;s_83,283,362,-6;s_84,282,358,-10;s_85,36,379,2;s_86,34,383,5;s_87,36,388,3;s_88,36,384,-2;s_89,36,378,-8;s_90,36,386,-11;s_91,34,390,-8;s_92,36,377,-12;s_93,36,345,-19;s_94,34,350,-19;s_95,36,349,-21;s_96,36,383,-21;s_97,34,389,-18;s_98,36,387,-19;s_99,284,368,-20", "cazo": { "rata": { "k": "rata", "n": 15, "exp": 150, "oro": 70, "m": 2 }, "esqueleto": { "k": "esqueleto", "n": 15, "exp": 390, "oro": 185, "m": 2 }, "quemado": { "k": "quemado", "n": 25, "exp": 1440, "oro": 540, "m": 3 }, "caido": { "k": "caido", "n": 25, "exp": 3240, "oro": 1390, "m": 3 }, "lobo": { "k": "lobo", "n": 15, "exp": 480, "oro": 30, "m": 2 }, "arana": { "k": "arana", "n": 15, "exp": 550, "oro": 50, "m": 2 }, "bandido": { "k": "bandido", "n": 15, "exp": 830, "oro": 385, "m": 2 }, "ballestero": { "k": "ballestero", "n": 15, "exp": 790, "oro": 335, "m": 2 }, "ahogado": { "k": "ahogado", "n": 25, "exp": 2710, "oro": 980, "m": 3 }, "cangrejo": { "k": "cangrejo", "n": 15, "exp": 910, "oro": 255, "m": 2 }, "trol": { "k": "trol", "n": 25, "exp": 2110, "oro": 605, "m": 3 }, "minotauro": { "k": "minotauro", "n": 25, "exp": 2540, "oro": 725, "m": 3 }, "enanomalo": { "k": "enanomalo", "n": 25, "exp": 2600, "oro": 750, "m": 3 }, "elfo": { "k": "elfo", "n": 25, "exp": 2090, "oro": 650, "m": 3 }, "orco": { "k": "orco", "n": 35, "exp": 4890, "oro": 1325, "m": 3 }, "orcoch": { "k": "orcoch", "n": 35, "exp": 5950, "oro": 1700, "m": 3 }, "lagarto": { "k": "lagarto", "n": 25, "exp": 2740, "oro": 795, "m": 3 }, "lagartom": { "k": "lagartom", "n": 35, "exp": 7220, "oro": 1845, "m": 3 }, "dragoncito": { "k": "dragoncito", "n": 35, "exp": 5290, "oro": 1495, "m": 3 }, "dragon": { "k": "dragon", "n": 35, "exp": 11170, "oro": 2530, "m": 3 }, "dragonh": { "k": "dragonh", "n": 35, "exp": 10060, "oro": 2355, "m": 3 }, "escorpion": { "k": "escorpion", "n": 25, "exp": 3e3, "oro": 855, "m": 3 }, "bandidoa": { "k": "bandidoa", "n": 25, "exp": 2870, "oro": 820, "m": 3 }, "momia": { "k": "momia", "n": 35, "exp": 5790, "oro": 1535, "m": 3 }, "escarabajo": { "k": "escarabajo", "n": 35, "exp": 5100, "oro": 1410, "m": 3 }, "caidoa": { "k": "caidoa", "n": 35, "exp": 7930, "oro": 1980, "m": 3 }, "esfingem": { "k": "esfingem", "n": 35, "exp": 8760, "oro": 2125, "m": 3 }, "pantera": { "k": "pantera", "n": 35, "exp": 4570, "oro": 1285, "m": 3 }, "pirata": { "k": "pirata", "n": 25, "exp": 2470, "oro": 725, "m": 3 }, "demoniete": { "k": "demoniete", "n": 35, "exp": 6110, "oro": 1795, "m": 3 }, "demonio": { "k": "demonio", "n": 50, "exp": 27180, "oro": 5065, "m": 3 }, "lobob": { "k": "lobob", "n": 35, "exp": 4740, "oro": 1325, "m": 3 }, "lobor": { "k": "lobor", "n": 35, "exp": 6330, "oro": 1615, "m": 3 }, "yeti": { "k": "yeti", "n": 35, "exp": 6880, "oro": 1650, "m": 3 }, "barbaro": { "k": "barbaro", "n": 35, "exp": 5280, "oro": 1460, "m": 3 }, "golemh": { "k": "golemh", "n": 35, "exp": 9260, "oro": 2065, "m": 3 }, "ciclope": { "k": "ciclope", "n": 35, "exp": 7900, "oro": 1750, "m": 3 }, "gargola": { "k": "gargola", "n": 35, "exp": 7670, "oro": 2030, "m": 3 }, "gargolap": { "k": "gargolap", "n": 50, "exp": 19500, "oro": 4515, "m": 3 }, "golem": { "k": "golem", "n": 35, "exp": 10900, "oro": 2310, "m": 3 }, "mutante": { "k": "mutante", "n": 35, "exp": 8920, "oro": 2210, "m": 3 }, "cultista": { "k": "cultista", "n": 35, "exp": 8230, "oro": 2175, "m": 3 }, "esq2": { "k": "esq2", "n": 25, "exp": 2330, "oro": 690, "m": 3 }, "quem2": { "k": "quem2", "n": 35, "exp": 4920, "oro": 1370, "m": 3 }, "acol2": { "k": "acol2", "n": 35, "exp": 4740, "oro": 1325, "m": 3 }, "caid2": { "k": "caid2", "n": 35, "exp": 6910, "oro": 1700, "m": 3 }, "rat2": { "k": "rat2", "n": 25, "exp": 1790, "oro": 560, "m": 3 }, "ara2": { "k": "ara2", "n": 35, "exp": 5760, "oro": 1460, "m": 3 }, "lagaj": { "k": "lagaj", "n": 15, "exp": 910, "oro": 255, "m": 2 }, "enanoj": { "k": "enanoj", "n": 25, "exp": 1610, "oro": 510, "m": 3 }, "minoj": { "k": "minoj", "n": 25, "exp": 1850, "oro": 565, "m": 3 }, "orcor": { "k": "orcor", "n": 25, "exp": 1610, "oro": 510, "m": 3 }, "orcoe": { "k": "orcoe", "n": 25, "exp": 2190, "oro": 650, "m": 3 }, "grume": { "k": "grume", "n": 15, "exp": 940, "oro": 285, "m": 2 }, "elfoj": { "k": "elfoj", "n": 25, "exp": 1540, "oro": 510, "m": 3 }, "cultn": { "k": "cultn", "n": 25, "exp": 1650, "oro": 530, "m": 3 }, "gargn": { "k": "gargn", "n": 25, "exp": 2190, "oro": 650, "m": 3 }, "golen": { "k": "golen", "n": 25, "exp": 2760, "oro": 750, "m": 3 }, "mutn": { "k": "mutn", "n": 25, "exp": 1660, "oro": 525, "m": 3 }, "escor": { "k": "escor", "n": 15, "exp": 880, "oro": 230, "m": 2 }, "escarj": { "k": "escarj", "n": 25, "exp": 1920, "oro": 585, "m": 3 }, "lobar": { "k": "lobar", "n": 15, "exp": 940, "oro": 285, "m": 2 }, "momij": { "k": "momij", "n": 25, "exp": 1820, "oro": 560, "m": 3 }, "panteraj": { "k": "panteraj", "n": 25, "exp": 1790, "oro": 560, "m": 3 }, "lobez": { "k": "lobez", "n": 15, "exp": 880, "oro": 230, "m": 2 }, "barbj": { "k": "barbj", "n": 25, "exp": 1740, "oro": 545, "m": 3 }, "yetij": { "k": "yetij", "n": 25, "exp": 2260, "oro": 650, "m": 3 }, "esqe": { "k": "esqe", "n": 35, "exp": 9520, "oro": 2355, "m": 3 }, "trolv": { "k": "trolv", "n": 35, "exp": 11670, "oro": 2840, "m": 3 }, "orcoj": { "k": "orcoj", "n": 50, "exp": 21e3, "oro": 4860, "m": 3 }, "raizc": { "k": "raizc", "n": 50, "exp": 29570, "oro": 5880, "m": 3 }, "aranh": { "k": "aranh", "n": 50, "exp": 33550, "oro": 6955, "m": 3 }, "devor": { "k": "devor", "n": 50, "exp": 45920, "oro": 8390, "m": 3 }, "ciclh": { "k": "ciclh", "n": 50, "exp": 19620, "oro": 4375, "m": 3 }, "minoc": { "k": "minoc", "n": 50, "exp": 24290, "oro": 5300, "m": 3 }, "grani": { "k": "grani", "n": 50, "exp": 33530, "oro": 6415, "m": 3 }, "adama": { "k": "adama", "n": 50, "exp": 45690, "oro": 7895, "m": 3 }, "titac": { "k": "titac", "n": 50, "exp": 62370, "oro": 9550, "m": 3 }, "pilar": { "k": "pilar", "n": 50, "exp": 75650, "oro": 11190, "m": 3 }, "averno": { "k": "averno", "n": 50, "exp": 31110, "oro": 6210, "m": 3 }, "magma": { "k": "magma", "n": 50, "exp": 42470, "oro": 7480, "m": 3 }, "infer": { "k": "infer", "n": 50, "exp": 51770, "oro": 8985, "m": 3 }, "diabl": { "k": "diabl", "n": 50, "exp": 68270, "oro": 10380, "m": 3 }, "heral": { "k": "heral", "n": 50, "exp": 83420, "oro": 11815, "m": 3 }, "yetip": { "k": "yetip", "n": 50, "exp": 21190, "oro": 4610, "m": 3 }, "venti": { "k": "venti", "n": 50, "exp": 23220, "oro": 5575, "m": 3 }, "coloh": { "k": "coloh", "n": 50, "exp": 37630, "oro": 6845, "m": 3 }, "hechi": { "k": "hechi", "n": 35, "exp": 10140, "oro": 2705, "m": 3 }, "lagaf": { "k": "lagaf", "n": 50, "exp": 22800, "oro": 5065, "m": 3 }, "matri": { "k": "matri", "n": 50, "exp": 29980, "oro": 6155, "m": 3 }, "ent": { "k": "ent", "n": 50, "exp": 43750, "oro": 7645, "m": 3 }, "cazae": { "k": "cazae", "n": 50, "exp": 49e3, "oro": 9165, "m": 3 }, "fango": { "k": "fango", "n": 50, "exp": 74010, "oro": 11010, "m": 3 }, "anubs": { "k": "anubs", "n": 35, "exp": 10490, "oro": 2765, "m": 3 }, "momir": { "k": "momir", "n": 50, "exp": 22490, "oro": 5010, "m": 3 }, "escoe": { "k": "escoe", "n": 50, "exp": 30570, "oro": 6250, "m": 3 }, "avata": { "k": "avata", "n": 50, "exp": 43280, "oro": 7730, "m": 3 }, "farao": { "k": "farao", "n": 50, "exp": 55810, "oro": 9300, "m": 3 }, "soles": { "k": "soles", "n": 50, "exp": 72660, "oro": 11070, "m": 3 }, "acech": { "k": "acech", "n": 50, "exp": 36540, "oro": 7105, "m": 3 }, "dragv": { "k": "dragv", "n": 50, "exp": 52130, "oro": 8540, "m": 3 }, "segad": { "k": "segad", "n": 50, "exp": 61440, "oro": 9990, "m": 3 }, "nada": { "k": "nada", "n": 50, "exp": 82580, "oro": 11715, "m": 3 }, "malde": { "k": "malde", "n": 50, "exp": 18290, "oro": 4320, "m": 3 }, "liche": { "k": "liche", "n": 50, "exp": 23380, "oro": 5480, "m": 3 }, "verdu": { "k": "verdu", "n": 50, "exp": 37240, "oro": 7065, "m": 3 }, "huesog": { "k": "huesog", "n": 50, "exp": 45190, "oro": 8295, "m": 3 }, "lichea": { "k": "lichea", "n": 50, "exp": 54760, "oro": 9745, "m": 3 }, "reym": { "k": "reym", "n": 50, "exp": 80900, "oro": 11550, "m": 3 }, "vampi": { "k": "vampi", "n": 50, "exp": 19270, "oro": 4665, "m": 3 }, "vampn": { "k": "vampn", "n": 50, "exp": 28280, "oro": 6030, "m": 3 }, "inqui": { "k": "inqui", "n": 50, "exp": 40620, "oro": 7520, "m": 3 }, "sombr": { "k": "sombr", "n": 50, "exp": 49720, "oro": 9080, "m": 3 }, "condeh": { "k": "condeh", "n": 50, "exp": 70580, "oro": 10845, "m": 3 } }, "ci": [[1760, 900], [1640, 1240], [1955, 1010], [2020, 1200], [2100, 850], [2420, 890], [2190, 540], [2390, 1200], [1800, 480], [2490, 560], [1560, 1640], [1250, 1360], [2720, 1560], [2760, 1080], [1330, 520]], "alq": { "8098_8487": [144e3, "c3"], "8227_8838": [144e3, "c3"], "8346_9215": [144e3, "c3"], "7824_9756": [48e3, "c2"], "8261_8612": [48e3, "c2"], "7281_8613": [48e3, "c2"], "7675_9549": [48e3, "c2"], "7128_8864": [48e3, "c2"], "7859_9264": [48e3, "c2"], "7548_9527": [18e3, "c1"], "7143_8628": [18e3, "c1"], "7171_9217": [18e3, "c1"], "7457_8705": [18e3, "c1"], "7390_8675": [18e3, "c1"], "7311_8703": [18e3, "c1"], "7113_9197": [18e3, "c1"], "7394_9538": [18e3, "c1"], "5940_12583": [48e3, "c2"], "6380_12742": [48e3, "c2"], "5801_12267": [48e3, "c2"], "6853_12287": [48e3, "c2"], "6820_12743": [48e3, "c2"], "6615_12868": [48e3, "c2"], "6359_12839": [18e3, "c1"], "6298_12195": [18e3, "c1"], "6530_12571": [18e3, "c1"], "6768_12855": [18e3, "c1"], "6541_12009": [18e3, "c1"], "5957_12447": [18e3, "c1"], "6176_11903": [18e3, "c1"], "6474_11917": [18e3, "c1"], "9776_9717": [12e4, "c3"], "9563_9865": [4e4, "c2"], "9694_10436": [4e4, "c2"], "9155_9786": [4e4, "c2"], "10028_10049": [4e4, "c2"], "9177_10004": [15e3, "c1"], "10010_10216": [15e3, "c1"], "9515_9669": [15e3, "c1"], "9708_10309": [15e3, "c1"], "9868_10114": [15e3, "c1"], "10029_10293": [15e3, "c1"], "9807_10107": [15e3, "c1"], "9328_9913": [15e3, "c1"], "10394_12346": [132e3, "c3"], "10702_12146": [132e3, "c3"], "9777_11756": [132e3, "c3"], "10351_11790": [132e3, "c3"], "10703_11840": [44e3, "c2"], "10191_12181": [44e3, "c2"], "9884_11727": [44e3, "c2"], "10149_11659": [44e3, "c2"], "10445_12234": [44e3, "c2"], "9888_11895": [44e3, "c2"], "10774_11894": [16500, "c1"], "10754_12014": [16500, "c1"], "10113_11815": [16500, "c1"], "9878_12332": [16500, "c1"], "10426_12097": [16500, "c1"], "10486_11782": [16500, "c1"], "10154_11524": [16500, "c1"], "9906_12026": [16500, "c1"], "11094_8916": [12e4, "c3"], "11199_8671": [12e4, "c3"], "11419_8754": [12e4, "c3"], "10691_8809": [12e4, "c3"], "10749_8090": [4e4, "c2"], "11292_8547": [4e4, "c2"], "11093_8827": [4e4, "c2"], "11327_8786": [4e4, "c2"], "11334_8156": [4e4, "c2"], "11538_8541": [4e4, "c2"], "11278_8887": [15e3, "c1"], "10441_8569": [15e3, "c1"], "10499_8505": [15e3, "c1"], "10421_8716": [15e3, "c1"], "10752_8551": [15e3, "c1"], "11164_8273": [15e3, "c1"], "11672_8539": [15e3, "c1"], "10767_8918": [15e3, "c1"], "13864_9253": [12e4, "c3"], "14668_8583": [12e4, "c3"], "13628_8731": [12e4, "c3"], "13720_8748": [4e4, "c2"], "14555_8530": [4e4, "c2"], "14728_9022": [4e4, "c2"], "13853_8758": [4e4, "c2"], "13953_9225": [4e4, "c2"], "14670_9168": [4e4, "c2"], "14110_8567": [15e3, "c1"], "13978_8743": [15e3, "c1"], "13973_8478": [15e3, "c1"], "14611_8766": [15e3, "c1"], "14110_8729": [15e3, "c1"], "14807_8929": [15e3, "c1"], "14499_8824": [15e3, "c1"], "14044_9094": [15e3, "c1"], "11461_5205": [12e4, "c3"], "11712_5818": [12e4, "c3"], "11194_5269": [12e4, "c3"], "11633_5574": [12e4, "c3"], "11548_5343": [4e4, "c2"], "11308_5270": [4e4, "c2"], "11574_4905": [4e4, "c2"], "12100_5597": [4e4, "c2"], "11410_5069": [4e4, "c2"], "12116_4921": [4e4, "c2"], "12154_5039": [15e3, "c1"], "12378_5299": [15e3, "c1"], "12086_5266": [15e3, "c1"], "11297_5665": [15e3, "c1"], "12019_5817": [15e3, "c1"], "11419_5308": [15e3, "c1"], "11187_5613": [15e3, "c1"], "11230_5409": [15e3, "c1"], "13959_11614": [156e3, "c3"], "13703_12384": [156e3, "c3"], "13659_12077": [156e3, "c3"], "14153_11958": [52e3, "c2"], "13551_11879": [52e3, "c2"], "13692_12233": [52e3, "c2"], "13194_12155": [52e3, "c2"], "14131_12338": [52e3, "c2"], "14469_12161": [52e3, "c2"], "13440_11903": [19500, "c1"], "14188_12051": [19500, "c1"], "13646_11598": [19500, "c1"], "13794_11740": [19500, "c1"], "13327_11811": [19500, "c1"], "13232_12066": [19500, "c1"], "13795_11824": [19500, "c1"], "13578_12138": [19500, "c1"], "8244_4746": [102e3, "c3"], "7555_4705": [102e3, "c3"], "7899_5138": [102e3, "c3"], "8478_4720": [34e3, "c2"], "8097_5054": [34e3, "c2"], "8215_4636": [34e3, "c2"], "7860_4697": [34e3, "c2"], "8233_5055": [13e3, "c1"], "8095_4504": [13e3, "c1"], "7526_4857": [13e3, "c1"], "8363_4950": [13e3, "c1"], "7723_4829": [13e3, "c1"], "7819_5095": [13e3, "c1"], "8174_5069": [13e3, "c1"], "7688_5027": [13e3, "c1"], "14503_5918": [4e4, "c2"], "15310_5613": [4e4, "c2"], "14450_5721": [4e4, "c2"], "14981_5989": [4e4, "c2"], "14759_5996": [4e4, "c2"], "15413_5740": [4e4, "c2"], "14552_5545": [15e3, "c1"], "14778_5215": [15e3, "c1"], "14857_5982": [15e3, "c1"], "15125_5811": [15e3, "c1"], "14546_5365": [15e3, "c1"], "15376_5596": [15e3, "c1"], "15055_5975": [15e3, "c1"], "14421_5335": [15e3, "c1"], "6071_16554": [12e4, "c3"], "5745_16793": [12e4, "c3"], "5258_16424": [12e4, "c3"], "5379_16744": [4e4, "c2"], "5954_16083": [4e4, "c2"], "5700_16121": [4e4, "c2"], "6190_16289": [4e4, "c2"], "5291_16549": [4e4, "c2"], "5859_16114": [4e4, "c2"], "5683_16208": [15e3, "c1"], "5498_16188": [15e3, "c1"], "5841_15973": [15e3, "c1"], "5436_16193": [15e3, "c1"], "6209_16440": [15e3, "c1"], "5337_16064": [15e3, "c1"], "5341_16431": [15e3, "c1"], "5646_15967": [15e3, "c1"], "2711_13644": [28e3, "c2"], "2471_13385": [28e3, "c2"], "2229_13710": [28e3, "c2"], "2693_13943": [28e3, "c2"], "2366_13940": [28e3, "c2"], "2632_13279": [28e3, "c2"], "2263_13607": [10500, "c1"], "2424_13844": [10500, "c1"], "2364_13460": [10500, "c1"], "2876_13600": [10500, "c1"], "2201_13633": [10500, "c1"], "2549_13225": [10500, "c1"], "2723_13395": [10500, "c1"], "2779_13470": [10500, "c1"], "16939_15490": [32e3, "c2"], "17277_15383": [32e3, "c2"], "17031_15871": [32e3, "c2"], "16953_15843": [12e3, "c1"], "17035_15325": [12e3, "c1"], "16795_15675": [12e3, "c1"], "17662_15515": [12e3, "c1"], "17573_15724": [12e3, "c1"], "17641_10578": [132e3, "c3"], "17139_10904": [132e3, "c3"], "17494_10614": [44e3, "c2"], "17307_10685": [44e3, "c2"], "17811_11108": [44e3, "c2"], "17745_11052": [16500, "c1"], "17133_10822": [16500, "c1"], "18090_10843": [16500, "c1"], "17854_10653": [16500, "c1"], "17867_10809": [16500, "c1"], "18026_10852": [16500, "c1"], "17428_10608": [16500, "c1"], "17366_10624": [16500, "c1"], "3473_4859": [156e3, "c3"], "3760_5056": [156e3, "c3"], "3422_5533": [156e3, "c3"], "3100_4843": [156e3, "c3"], "3350_4824": [52e3, "c2"], "3691_4968": [52e3, "c2"], "2965_4965": [52e3, "c2"], "2847_5264": [52e3, "c2"], "3041_5414": [52e3, "c2"], "3528_5107": [52e3, "c2"], "3647_5254": [19500, "c1"], "3284_5019": [19500, "c1"], "3660_5330": [19500, "c1"], "3223_5027": [19500, "c1"], "3429_5449": [19500, "c1"], "2921_5287": [19500, "c1"], "3707_5191": [19500, "c1"], "3094_5183": [19500, "c1"] }, "mue": { "cama": [1500, 0], "camag": [6e4, 0], "arcon": [3e3, 20], "arcong": [45e3, 50], "silla": [400, 0], "mesa": [900, 0], "banquete": [22e3, 0], "sillon": [9e3, 0], "trono": [25e4, 0], "libros": [7e3, 0], "frascos": [7e3, 0], "alquimia": [18e3, 0], "armero": [14e3, 0], "maniqui": [2e4, 0], "tonel": [5e3, 0], "candil": [3500, 0], "reloj": [16e3, 0], "globo": [15e3, 0], "espejo": [12e3, 0], "pecera": [4e4, 0], "trofeo": [12e4, 0], "hoja": [800, 0], "flor": [800, 0], "cactus": [800, 0], "alfr": [6e3, 0], "alfa": [6e3, 0], "alfv": [6e3, 0], "alfm": [6e3, 0], "piel": [25e3, 0] }, "ap": ["lombriz", "pan", "queso", "carne", "boga", "trucha", "anguila", "pezluna", "asado", "sopam", "guisof", "caldos", "potaje", "empanada", "banquete", "vida", "mana", "oro", "flecha", "calabaza", "vidaG", "manaG", "vidaU", "manaU", "vidaS", "manaS", "vidaR", "manaR", "cola", "hueso", "ascuaV", "placaN", "corona", "runaB", "r_dardo", "r_rayo", "r_espina", "r_caram", "r_santa", "r_alma", "r_fin", "r_bola", "r_fuego", "r_hielo", "r_piedra", "r_trueno", "r_explo", "r_campo", "r_campov", "r_campoe", "r_bombaf", "r_bombav", "r_bombae", "r_cercof", "r_cercov", "r_cercoe", "r_quita", "r_muro", "r_maleza", "r_desint", "r_anti", "r_vida", "r_vidas", "r_para", "r_alza", "r_sombra", "r_disfraz", "piel", "colmillo", "seda", "corazonB", "perla", "pelot", "cuerno", "escamal", "aguijon", "venda", "colmilloo", "nucleog", "flechae", "escamad", "cuernod", "ron", "escama"], "ob": ["pagina", "secreto", "tumba", "cana", "lombriz", "pan", "queso", "carne", "boga", "trucha", "anguila", "pezluna", "asado", "sopam", "guisof", "caldos", "potaje", "empanada", "banquete", "espada", "escudo", "casco", "vida", "mana", "oro", "flecha", "calabaza", "larga", "vigia", "negra", "ballesta", "caza", "asedio", "real", "brasa", "ascua", "igneo", "volcan", "farol", "farolh", "farolt", "farola", "farolS", "farolC", "nudos", "nudosh", "garras", "garrasn", "punoS", "punoC", "rama", "escarcha", "glaciar", "invernal", "eshierro", "estorre", "gorro", "capucha", "yelmo", "yelmoG", "cuero", "malla", "tunica", "placas", "manto", "botas", "grebas", "viento", "vidaG", "manaG", "vidaU", "manaU", "vidaS", "manaS", "vidaR", "manaR", "cola", "hueso", "oxidada", "sello", "ascuaV", "placaN", "corona", "coronaC", "runaB", "r_dardo", "r_rayo", "r_espina", "r_caram", "r_santa", "r_alma", "r_fin", "r_bola", "r_fuego", "r_hielo", "r_piedra", "r_trueno", "r_explo", "r_campo", "r_campov", "r_campoe", "r_bombaf", "r_bombav", "r_bombae", "r_cercof", "r_cercov", "r_cercoe", "r_quita", "r_muro", "r_maleza", "r_desint", "r_anti", "r_vida", "r_vidas", "r_para", "r_alza", "r_sombra", "r_disfraz", "filoS", "huesosB", "cetroS", "baculoS", "eszarza", "cornam", "corazaM", "tunicaM", "filoC", "infiernoB", "cetroC", "baculoC", "piel", "colmillo", "seda", "corazonB", "mantoB", "perla", "pelot", "cuerno", "escamal", "aguijon", "venda", "colmilloo", "nucleog", "flechae", "escamad", "am_colmillo", "am_alma", "am_plata", "am_cazador", "am_fuego", "am_eclipse", "am_estrella", "an_vida", "an_mana", "an_viento", "an_cazador", "an_brasa", "an_luna", "an_titan", "cuernod", "ron", "escama", "botasM", "carta", "esp_r", "bal_r", "cet_r", "far_r", "pun_r", "bac_r", "esc_r", "yel_r", "cap_r", "cor_r", "tun_r", "bot_r", "cas_r", "bri_r", "dia_r", "pie_r", "esp_e", "bal_e", "cet_e", "far_e", "pun_e", "bac_e", "esc_e", "yel_e", "cap_e", "cor_e", "tun_e", "bot_e", "cas_e", "bri_e", "dia_e", "pie_e", "esp_d", "bal_d", "cet_d", "far_d", "pun_d", "bac_d", "esc_d", "yel_d", "cap_d", "cor_d", "tun_d", "bot_d", "cas_d", "bri_d", "dia_d", "pie_d", "esp_o", "bal_o", "cet_o", "far_o", "pun_o", "bac_o", "esc_o", "yel_o", "cap_o", "cor_o", "tun_o", "bot_o", "cas_o", "bri_o", "dia_o", "pie_o", "esp_c", "bal_c", "cet_c", "far_c", "pun_c", "bac_c", "esc_c", "yel_c", "cap_c", "cor_c", "tun_c", "bot_c", "cas_c", "bri_c", "dia_c", "pie_c", "esp_v", "bal_v", "cet_v", "far_v", "pun_v", "bac_v", "esc_v", "yel_v", "cap_v", "cor_v", "tun_v", "bot_v", "cas_v", "bri_v", "dia_v", "pie_v", "esp_a", "bal_a", "cet_a", "far_a", "pun_a", "bac_a", "esc_a", "yel_a", "cap_a", "cor_a", "tun_a", "bot_a", "cas_a", "bri_a", "dia_a", "pie_a", "esp_m", "bal_m", "cet_m", "far_m", "pun_m", "bac_m", "esc_m", "yel_m", "cap_m", "cor_m", "tun_m", "bot_m", "cas_m", "bri_m", "dia_m", "pie_m", "esp_t", "bal_t", "cet_t", "far_t", "pun_t", "bac_t", "esc_t", "yel_t", "cap_t", "cor_t", "tun_t", "bot_t", "cas_t", "bri_t", "dia_t", "pie_t", "esp_g", "bal_g", "cet_g", "far_g", "pun_g", "bac_g", "esc_g", "yel_g", "cap_g", "cor_g", "tun_g", "bot_g", "cas_g", "bri_g", "dia_g", "pie_g", "esp_s", "bal_s", "cet_s", "far_s", "pun_s", "bac_s", "esc_s", "yel_s", "cap_s", "cor_s", "tun_s", "bot_s", "cas_s", "bri_s", "dia_s", "pie_s", "esp_i", "bal_i", "cet_i", "far_i", "pun_i", "bac_i", "esc_i", "yel_i", "cap_i", "cor_i", "tun_i", "bot_i", "cas_i", "bri_i", "dia_i", "pie_i", "esp_z", "bal_z", "cet_z", "far_z", "pun_z", "bac_z", "esc_z", "yel_z", "cap_z", "cor_z", "tun_z", "bot_z", "cas_z", "bri_z", "dia_z", "pie_z", "e1_A", "e2_A", "b1_A", "b2_A", "c1_A", "c2_A", "k1_A", "k2_A", "f1_A", "f2_A", "g1_A", "g2_A", "p1_A", "p2_A", "l1_A", "l2_A", "yp_A", "yl_A", "bt_A", "es_A", "e1_B", "e2_B", "b1_B", "b2_B", "c1_B", "c2_B", "k1_B", "k2_B", "f1_B", "f2_B", "g1_B", "g2_B", "p1_B", "p2_B", "l1_B", "l2_B", "yp_B", "yl_B", "bt_B", "es_B", "e1_C", "e2_C", "b1_C", "b2_C", "c1_C", "c2_C", "k1_C", "k2_C", "f1_C", "f2_C", "g1_C", "g2_C", "p1_C", "p2_C", "l1_C", "l2_C", "yp_C", "yl_C", "bt_C", "es_C", "e1_D", "e2_D", "b1_D", "b2_D", "c1_D", "c2_D", "k1_D", "k2_D", "f1_D", "f2_D", "g1_D", "g2_D", "p1_D", "p2_D", "l1_D", "l2_D", "yp_D", "yl_D", "bt_D", "es_D", "e1_E", "e2_E", "b1_E", "b2_E", "c1_E", "c2_E", "k1_E", "k2_E", "f1_E", "f2_E", "g1_E", "g2_E", "p1_E", "p2_E", "l1_E", "l2_E", "yp_E", "yl_E", "bt_E", "es_E", "e1_F", "e2_F", "b1_F", "b2_F", "c1_F", "c2_F", "k1_F", "k2_F", "f1_F", "f2_F", "g1_F", "g2_F", "p1_F", "p2_F", "l1_F", "l2_F", "yp_F", "yl_F", "bt_F", "es_F", "e1_G", "e2_G", "b1_G", "b2_G", "c1_G", "c2_G", "k1_G", "k2_G", "f1_G", "f2_G", "g1_G", "g2_G", "p1_G", "p2_G", "l1_G", "l2_G", "yp_G", "yl_G", "bt_G", "es_G", "e1_H", "e2_H", "b1_H", "b2_H", "c1_H", "c2_H", "k1_H", "k2_H", "f1_H", "f2_H", "g1_H", "g2_H", "p1_H", "p2_H", "l1_H", "l2_H", "yp_H", "yl_H", "bt_H", "es_H", "e1_I", "e2_I", "b1_I", "b2_I", "c1_I", "c2_I", "k1_I", "k2_I", "f1_I", "f2_I", "g1_I", "g2_I", "p1_I", "p2_I", "l1_I", "l2_I", "yp_I", "yl_I", "bt_I", "es_I", "e1_J", "e2_J", "b1_J", "b2_J", "c1_J", "c2_J", "k1_J", "k2_J", "f1_J", "f2_J", "g1_J", "g2_J", "p1_J", "p2_J", "l1_J", "l2_J", "yp_J", "yl_J", "bt_J", "es_J", "e1_K", "e2_K", "b1_K", "b2_K", "c1_K", "c2_K", "k1_K", "k2_K", "f1_K", "f2_K", "g1_K", "g2_K", "p1_K", "p2_K", "l1_K", "l2_K", "yp_K", "yl_K", "bt_K", "es_K", "e1_L", "e2_L", "b1_L", "b2_L", "c1_L", "c2_L", "k1_L", "k2_L", "f1_L", "f2_L", "g1_L", "g2_L", "p1_L", "p2_L", "l1_L", "l2_L", "yp_L", "yl_L", "bt_L", "es_L", "e1_M", "e2_M", "b1_M", "b2_M", "c1_M", "c2_M", "k1_M", "k2_M", "f1_M", "f2_M", "g1_M", "g2_M", "p1_M", "p2_M", "l1_M", "l2_M", "yp_M", "yl_M", "bt_M", "es_M", "u_ojo", "u_garrok", "u_marea", "u_corteza", "u_brasa", "u_arakna", "u_carcel", "u_gorrak", "u_zarza", "u_coral", "u_durgan", "u_oswin", "u_khepra", "u_ixmal", "u_tejedora", "u_nerea", "u_gorvash", "u_escarcha", "u_vesna", "u_azkarath", "u_vulkar", "u_huesos", "u_drevan", "u_faraon", "u_azhar", "u_ysolde", "u_archivo", "u_kaelthor", "u_ascuaron", "u_hrimgar", "u_cristal", "u_malachar", "u_candil", "u_fanal", "u_conde", "u_condena", "u_nudillo", "u_cepo", "u_zarpas", "u_ocaso", "u_penitencia", "u_ariete", "u_clavo", "u_catapulta", "u_puertas", "u_cuerno", "u_sitio", "u_bandera", "u_eslabon"] };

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
  }, R = [];
  const F3 = FAMI.map((f, j) => j).filter((j) => j > 2);
  for (let v = 0; v < 4; v++) {
    const j = F3[Math.floor(r() * F3.length * (v < 2 ? 0.5 : 1))], q = FAMI[j].q, k = PFAM[Math.floor(r() * PFAM.length)] + "_" + q;
    if (R.some((z) => z.k === k)) continue;
    R.push({ k, n: 1, p: Math.round(EQ[k].vende * 7 / 1e3) * 1e3, c: 1 });
  }
  const J = Object.keys(EQ).filter((k) => k[2] === "_" && /^a[mn]_/.test(k) && EQ[k].raro), jk = J[Math.floor(r() * J.length)];
  R.push({ k: jk, n: 1, p: Math.round(EQ[jk].vende * 5 / 1e3) * 1e3, c: 1 });
  const M2 = ["cuernod", "escamad", "nucleog", "venda", "colmilloo", "aguijon", "perla", "cuerno"];
  for (let v = 0; v < 2; v++) {
    const k = M2.splice(Math.floor(r() * M2.length), 1)[0];
    R.push({ k, n: 15, p: Math.round(PAGA[k] * 15 * 4 / 100) * 100, c: 6 });
  }
  R.push({ k: "sello", n: 2, p: 6e3, c: 8 }, { k: "am_alma", n: 1, p: 9e3, c: 6 });
  return R;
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
var D;
try {
  D = JSON.parse(localStorage.getItem(LL2));
} catch (e) {
}
D = VOC.map((_, i) => Array.isArray(D) && bien(D[i]) ? D[i] : nuevo(i));
var arbM = (h, k, x) => h.arb && h.arb[k] ? Math.round(x * (1 + h.arb[k] * CUERPO[k].x / 100)) : x;
var vmax = (h, i) => arbM(h, "v", VOC[i].vida + VOC[i].vn * (h.n - 1));
var mmax = (h, i) => arbM(h, "m", VOC[i].mana + VOC[i].mn * (h.n - 1));
var nivel = (h) => {
  while (h.exp >= expDe(h.n + 1)) h.n++;
  while (h.n > 1 && h.exp < expDe(h.n)) h.n--;
};
D.forEach((h, i) => {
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
D.forEach((h, i) => {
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
var conoce = (i, H) => !!H.runa || D[i].sab.includes(H.id);
var sola = (H) => VOR5 && ["luz", "busca", "prisag"].includes(H.b);
D.forEach((h, i) => {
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
D.forEach((h, i) => {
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
  const h = D[i];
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
D.forEach((h, i) => ponArb(i, h.arb));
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
  { "id": "vadoscuro_m", "de": "Vermeer", "a": "Nasir", "nv": 26, "n": "Correo para Dar-Zahir", "ofr": "Hay una letra de cambio que debe llegar a Dar-Zahir. Se llama Nasir y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Nasir está en Dar-Zahir, a la izquierda del templo.", "fin": "¿De Vermeer? Sellado y sin abrir. Bienvenido a Dar-Zahir.", "obj": [{ "h": "Nasir", "x": "Hablar con Nasir en Dar-Zahir", "d": "Dar-Zahir, plaza", "en": [2413, 890.4] }], "exp": 11850, "oro": 4550, "da": [] },
  { "id": "darzahir_h", "de": "Karim", "nv": 34, "n": "La caravana de las especias", "ofr": "Tres caravanas este mes. Tres. Yo hago cimitarras, no milagros. Haz tú el milagro.", "vas": "El camino es largo; vuelve entero.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["bandidoa"], "k": 22, "x": "Ladrones del desierto", "d": "Arenas de Dar-Zahir, cerca de Dar-Zahir", "en": [2420, 890] }], "exp": 29150, "oro": 4030, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "darzahir_t", "de": "Neferet", "nv": 34, "n": "Veneno que cura", "ofr": "Una gota de aguijón mata; media gota quita la fiebre. Yo sé medir. Tú tráeme los aguijones.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "t": "aguijon", "k": 8, "d": "Lo sueltan los escorpiones. Busca en Arenas de Dar-Zahir", "en": [2420, 890] }], "exp": 32400, "oro": 5040, "da": [["manaG", 10]] },
  { "id": "darzahir_p", "de": "Imán Yusuf", "nv": 46, "n": "Rojo sobre rojo", "ofr": "En el cañón la piedra es roja y ya no sabemos si es la piedra. Límpialo, viajero.", "vas": "Aún falta. Se nota en el aire.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "m": ["escorpion", "minotauro", "orco"], "k": 28, "x": "Bestias del cañón", "d": "Cañón Escarlata", "en": [2330, 980] }], "exp": 69100, "oro": 7390, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "darzahir_j", "de": "Zoraida", "nv": 57, "tras": "darzahir_h", "n": "La tumba abierta", "ofr": "El viento destapó una tumba y algo salió a cerrarla por dentro. Mis mapas dicen que ahí descansa un rey. Ya no descansa.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "m": ["jefe_87"], "k": 1, "x": "Garrok el Hediondo, el Eterno", "d": "Cueva en Arenas de Dar-Zahir", "en": [2382, 945.25] }], "exp": 174050, "oro": 16520, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "darzahir_m", "de": "Nasir", "a": "Ptolem", "nv": 37, "n": "Correo para Sekhara", "ofr": "El correo no se atreve a cruzar. ¿Llevas esto a Sekhara? Se llama Ptolem y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Ptolem está en Sekhara, a la izquierda del templo.", "fin": "¿De Nasir? Sellado y sin abrir. Bienvenido a Sekhara.", "obj": [{ "h": "Ptolem", "x": "Hablar con Ptolem en Sekhara", "d": "Sekhara, plaza", "en": [2183, 547.4] }], "exp": 23950, "oro": 6480, "da": [] },
  { "id": "sekhara_h", "de": "Menkaura", "nv": 48, "n": "Los que no pagan entierro", "ofr": "Trabajo el bronce para los vivos y los muertos me lo roban para la otra vida. Que se lo ganen.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "m": ["momia", "escarabajo"], "k": 25, "x": "Momias y escarabajos", "d": "Desierto de Sekhara, cerca de Sekhara", "en": [2190, 540] }], "exp": 56250, "oro": 5600, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "sekhara_t", "de": "Brígida", "nv": 68, "n": "Lino de mil años", "ofr": "La venda antigua no arde ni se pudre. Con diez hago mortajas nuevas para muertos decentes.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "t": "venda", "k": 10, "d": "Lo sueltan las momias. Busca en Valle de los Reyes", "en": [2290, 630] }], "exp": 122500, "oro": 9800, "da": [["manaG", 15], ["r_fin", 5]] },
  { "id": "sekhara_p", "de": "Sumo Khafen", "nv": 68, "n": "Custodios sin rey", "ofr": "La guardia del faraón juró proteger el valle hasta el final. Hazles saber que el final llegó.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "m": ["momia", "caidoa", "escarabajo"], "k": 28, "x": "Guardias del valle", "d": "Valle de los Reyes", "en": [2290, 630] }], "exp": 147e3, "oro": 10780, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5]] },
  { "id": "sekhara_j", "de": "Imhotar", "nv": 76, "tras": "sekhara_h", "n": "El sueño del faraón", "ofr": "Tres pisos bajo la arena duerme quien no debía despertar. Ya mueve los labios. Baja antes de que termine la frase.", "vas": "Sigo esperando buenas noticias.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["jefe_100"], "k": 1, "x": "Anubet, el Pesador", "d": "Tumba en Desierto de Sekhara, piso 3", "en": [2301, 530.25] }], "exp": 304200, "oro": 21840, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5], ["runaB", 10]] },
  { "id": "sekhara_m", "de": "Ptolem", "a": "Morgan", "nv": 34, "n": "Correo para Bahía Corsaria", "ofr": "Lleva esta carta sellada a mi colega de Bahía Corsaria. Se llama Morgan y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Morgan está en Bahía Corsaria, a la izquierda del templo.", "fin": "¿De Ptolem? Sellado y sin abrir. Bienvenido a Bahía Corsaria.", "obj": [{ "h": "Morgan", "x": "Hablar con Morgan en Bahía Corsaria", "d": "Bahía Corsaria, plaza", "en": [2483, 557.4] }], "exp": 20250, "oro": 5950, "da": [] },
  { "id": "edrath_h", "de": "Rolan", "nv": 34, "n": "Prueba de escudero", "ofr": "Todo caballero de la isla empezó limpiando el bosque del sur. Veinticinco, y te enseño el nudo secreto de la vaina.", "vas": "Sigo esperando buenas noticias.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "m": ["orco", "trol"], "k": 25, "x": "Orcos y troles", "d": "Bosque de Edrath, cerca de Edrath", "en": [2290, 1300] }], "exp": 29150, "oro": 4030, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "edrath_t", "de": "Yara", "nv": 34, "n": "Trofeos de la academia", "ofr": "La academia paga por colmillos de orco. Los cuelgan en el comedor. Sí, donde comen.", "vas": "No bajes solo si no estás seguro.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "t": "colmilloo", "k": 8, "d": "Lo sueltan los orcos. Busca en Bosque de Edrath", "en": [2290, 1300] }], "exp": 32400, "oro": 5040, "da": [["manaG", 10]] },
  { "id": "edrath_p", "de": "Madre Elena", "nv": 50, "n": "Pasos que tiran campanas", "ofr": "Cuando los cíclopes caminan, la campana del templo suena sola. Quisiera elegir yo la hora.", "vas": "El camino es largo; vuelve entero.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "m": ["ciclope", "minotauro"], "k": 28, "x": "Gigantes de los montes", "d": "Montes de Edrath", "en": [2490, 1310] }], "exp": 81100, "oro": 8010, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "edrath_j", "de": "Lancel", "nv": 42, "tras": "edrath_h", "n": "El reto de la montaña", "ofr": "La orden mandó a cinco caballeros a esa caverna. Volvieron los caballos. Demuestra que no eres un caballo.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "m": ["jefe_183"], "k": 1, "x": "Garrok el Hediondo, Dos Coronas", "d": "Cueva en Prados de Edrath", "en": [2306, 1147.25] }], "exp": 96800, "oro": 12320, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "edrath_m", "de": "Alaric", "a": "Alaric", "nv": 30, "n": "Correo para Edrath", "ofr": "Hay una letra de cambio que debe llegar a Edrath. Se llama Alaric y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Alaric está en Edrath, a la izquierda del templo.", "fin": "¿De Alaric? Sellado y sin abrir. Bienvenido a Edrath.", "obj": [{ "h": "Alaric", "x": "Hablar con Alaric en Edrath", "d": "Edrath, plaza", "en": [2383, 1200.4] }], "exp": 15750, "oro": 5250, "da": [] },
  { "id": "puertoselva_h", "de": "Tupak", "nv": 36, "n": "Ojos amarillos", "ofr": "No le temo a lo que ruge. Le temo a lo que no hace ruido. Quítame veinticinco de encima.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "m": ["pantera"], "k": 25, "x": "Panteras negras", "d": "Selva de Puerto Selva, cerca de Puerto Selva", "en": [1820, 500] }], "exp": 32500, "oro": 4260, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "puertoselva_t", "de": "Coral", "nv": 36, "n": "Canoas de escama", "ofr": "La canoa forrada en lagarto pasa sobre las pirañas y ellas ni se enteran. Diez pieles y te presto una.", "vas": "Aún falta. Se nota en el aire.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "t": "escamal", "k": 10, "d": "Lo sueltan los hombres lagarto. Busca en Selva de Puerto Selva", "en": [1820, 500] }], "exp": 36100, "oro": 5320, "da": [["manaG", 10]] },
  { "id": "puertoselva_p", "de": "Chamán Tau", "nv": 56, "n": "Donde no entra la luz", "ofr": "Mi abuelo cruzó la Selva Profunda cantando. Ya nadie canta ahí. Haz lugar para una canción.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "m": ["pantera", "lagartom", "arana"], "k": 28, "x": "Bestias de la selva profunda", "d": "Selva Profunda", "en": [1930, 610] }], "exp": 100900, "oro": 8930, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "puertoselva_j", "de": "Itzel", "nv": 48, "tras": "puertoselva_h", "n": "El corazón de la maleza", "ofr": "La selva late. Pon la mano en el suelo. ¿Lo sientes? Hay algo abajo que marca el ritmo. Páralo.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "m": ["jefe_119"], "k": 1, "x": "Reina Tejedora, el Traidor", "d": "Madriguera en Selva de Puerto Selva, piso 2", "en": [1807, 584.25] }], "exp": 125e3, "oro": 14e3, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "puertoselva_m", "de": "Kuno", "a": "Godric", "nv": 17, "n": "Correo para Valdoria", "ofr": "El correo no se atreve a cruzar. ¿Llevas esto a Valdoria? Se llama Godric y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Godric está en Valdoria, a la izquierda del templo.", "fin": "¿De Kuno? Sellado y sin abrir. Bienvenido a Valdoria.", "obj": [{ "h": "Godric", "x": "Hablar con Godric en Valdoria", "d": "Valdoria, plaza", "en": [1753, 903.8] }], "exp": 5050, "oro": 2980, "da": [] },
  { "id": "corsaria_h", "de": "Ancla", "nv": 28, "n": "Deudas de taberna", "ofr": "Les arreglé cuarenta sables a crédito. Se acabó el crédito. Cóbrales tú, a tu manera.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "m": ["pirata"], "k": 25, "x": "Piratas", "d": "Isla Corsaria, cerca de Bahía Corsaria", "en": [2490, 560] }], "exp": 20250, "oro": 3360, "da": [["vidaG", 4], ["manaG", 4]] },
  { "id": "corsaria_t", "de": "Hilda", "nv": 28, "n": "Ron del que no pregunta", "ofr": "Los piratas llevan mi ron en el cinto sin haberlo pagado. Ocho botellas y brindamos.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "t": "ron", "k": 8, "d": "Lo sueltan los piratas. Busca en Isla Corsaria", "en": [2490, 560] }], "exp": 22500, "oro": 4200, "da": [["manaG", 4]] },
  { "id": "corsaria_p", "de": "Padre Ron", "nv": 42, "n": "La tripulación que no bajó", "ofr": "Naufragaron hace un siglo y todavía reman. Diles que la guardia terminó.", "vas": "Sigo esperando buenas noticias.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "m": ["pirata", "esqueleto"], "k": 28, "x": "Malditos del cayo", "d": "Cayo Calavera", "en": [2485, 392] }], "exp": 58100, "oro": 6780, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "corsaria_j", "de": "Bruna", "nv": 34, "tras": "corsaria_h", "n": "El tesoro que muerde", "ofr": "El mapa era verdadero, el cofre también. Lo que nadie dijo es quién lo cuida. Ve a presentarte.", "vas": "No bajes solo si no estás seguro.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "m": ["jefe_134"], "k": 1, "x": "Ferum, señor del túnel, el Hambriento", "d": "Caverna en Isla Corsaria, piso 2", "en": [2432, 519.25] }], "exp": 64800, "oro": 10080, "da": [["vidaG", 8], ["manaG", 10], ["runaB", 10]] },
  { "id": "corsaria_m", "de": "Morgan", "a": "Kuno", "nv": 28, "n": "Correo para Puerto Selva", "ofr": "Lleva esta carta sellada a mi colega de Puerto Selva. Se llama Kuno y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Kuno está en Puerto Selva, a la izquierda del templo.", "fin": "¿De Morgan? Sellado y sin abrir. Bienvenido a Puerto Selva.", "obj": [{ "h": "Kuno", "x": "Hablar con Kuno en Puerto Selva", "d": "Puerto Selva, plaza", "en": [1793, 484.4] }], "exp": 13700, "oro": 4900, "da": [] },
  { "id": "skarnheim_h", "de": "Bjarni", "nv": 42, "n": "Hachas sin dueño", "ofr": "Los clanes del hielo no comercian: toman. Toma tú también, a ver qué les parece.", "vas": "No bajes solo si no estás seguro.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "m": ["barbaro"], "k": 25, "x": "Bárbaros del hielo", "d": "Tundra de Skarnheim, cerca de Skarnheim", "en": [1560, 1640] }], "exp": 43550, "oro": 4930, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "skarnheim_t", "de": "Oriana", "nv": 54, "n": "Abrigo de yeti", "ofr": "El yeti deja mechones cuando pelea. Déjalo pelear, y tráeme doce para el invierno, que aquí dura once meses.", "vas": "El camino es largo; vuelve entero.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "t": "pelot", "k": 12, "d": "Lo sueltan los troles y yetis. Busca en Bosque Blanco", "en": [1690, 1690] }], "exp": 78400, "oro": 7840, "da": [["manaG", 10]] },
  { "id": "skarnheim_p", "de": "Völva Sigrun", "nv": 70, "n": "Lo que camina sin aliento", "ofr": "No dejan huella ni vapor. Las abuelas dicen que son los que no quisieron morir de frío. Ayúdalos.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "m": ["yeti", "golemh", "lobob"], "k": 30, "x": "Hijos del glaciar", "d": "Glaciar Eterno", "en": [1400, 1690] }], "exp": 155500, "oro": 11090, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5]] },
  { "id": "skarnheim_j", "de": "Hakon", "nv": 61, "tras": "skarnheim_h", "n": "El corazón del glaciar", "ofr": "Bajo el hielo hay tres pisos y un latido. El fuego de la plaza baja cada vez que suena. Apágalo tú primero.", "vas": "Aún falta. Se nota en el aire.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "m": ["jefe_155"], "k": 1, "x": "Corazón de Escarcha, Mano Rota", "d": "Gruta helada en Tundra de Skarnheim, piso 3", "en": [1675, 1595.25] }], "exp": 198450, "oro": 17640, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5], ["runaB", 10]] },
  { "id": "skarnheim_m", "de": "Ulf", "a": "Barrena", "nv": 46, "n": "Correo para Minaferro", "ofr": "Hay una letra de cambio que debe llegar a Minaferro. Se llama Barrena y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Barrena está en Minaferro, a la izquierda del templo.", "fin": "¿De Ulf? Sellado y sin abrir. Bienvenido a Minaferro.", "obj": [{ "h": "Barrena", "x": "Hablar con Barrena en Minaferro", "d": "Minaferro, plaza", "en": [2713, 1563.4] }], "exp": 37050, "oro": 8050, "da": [] },
  { "id": "yelmar_h", "de": "Engranes", "nv": 76, "n": "Vecinos de antes", "ofr": "Ahí vivía mi hermana. Lo que hay ahora en su casa no es mi hermana. Haz lo que yo no pude.", "vas": "Aún falta. Se nota en el aire.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "m": ["mutante", "golem"], "k": 28, "x": "Engendros de los barrios", "d": "Barrios de Yelmar, cerca de Yelmar", "en": [1250, 1360] }], "exp": 136900, "oro": 8740, "da": [["vidaG", 12], ["manaG", 15]] },
  { "id": "yelmar_t", "de": "Rosca", "nv": 76, "n": "Lámparas para la ruina", "ofr": "El núcleo de un gólem alumbra cien años. Con ocho enciendo la calle mayor otra vez.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "t": "nucleog", "k": 8, "d": "Lo sueltan los gólems y gárgolas. Busca en Barrios de Yelmar", "en": [1250, 1360] }], "exp": 152100, "oro": 10920, "da": [["manaG", 15], ["r_fin", 5]] },
  { "id": "yelmar_p", "de": "Padre Gris", "nv": 84, "n": "El agua que cambia", "ofr": "Quien bebe de esa agua cambia. Quien cambia vuelve con sed. Rompe el círculo.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["mutante", "lagartom", "ahogado"], "k": 30, "x": "Aberraciones de la ciénaga", "d": "Ciénaga de Yelmar", "en": [1330, 1440] }], "exp": 221900, "oro": 13240, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5]] },
  { "id": "yelmar_j", "de": "Nocturna", "nv": 178, "tras": "yelmar_h", "n": "La sala del consejo", "ofr": "El consejo de Yelmar no huyó: se encerró. Tres pisos abajo sigue la reunión. Ciérrala.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "m": ["jefe_251"], "k": 1, "x": "El Archivista Ahogado", "d": "Academia Sumergida de Yelmar en Barrios de Yelmar, piso 3", "en": [1308, 1279.25] }], "exp": 162e4, "oro": 50400, "da": [["vidaG", 15], ["manaG", 20], ["r_fin", 10], ["runaB", 10]] },
  { "id": "yelmar_m", "de": "Silas", "a": "Rashad", "nv": 60, "n": "Correo para Issara", "ofr": "El correo no se atreve a cruzar. ¿Llevas esto a Issara? Se llama Rashad y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Rashad está en Issara, a la izquierda del templo.", "fin": "¿De Silas? Sellado y sin abrir. Bienvenido a Issara.", "obj": [{ "h": "Rashad", "x": "Hablar con Rashad en Issara", "d": "Issara, plaza", "en": [1323, 523.4] }], "exp": 63e3, "oro": 10500, "da": [] },
  { "id": "minaferro_h", "de": "Pico Viejo", "nv": 58, "n": "Tambores al amanecer", "ofr": "Cada amanecer suenan más cerca los tambores. Yo tengo doce mineros y once picos. Ayúdanos.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "m": ["orco", "orcoch"], "k": 28, "x": "Orcos de la estepa", "d": "Estepa de Minaferro, cerca de Minaferro", "en": [2740, 1560] }], "exp": 81e3, "oro": 6720, "da": [["vidaG", 8], ["manaG", 10]] },
  { "id": "minaferro_t", "de": "Clotilde", "nv": 70, "n": "Dientes por dinamita", "ofr": "Los goblins del norte cambian pólvora por colmillos de orco. Doce colmillos y abrimos la veta.", "vas": "Sigo esperando buenas noticias.", "fin": "Eso es trabajo bien hecho. Cobra tranquilo.", "obj": [{ "t": "colmilloo", "k": 12, "d": "Lo sueltan los orcos. Busca en Cañada Roja", "en": [2610, 1450] }], "exp": 129600, "oro": 10080, "da": [["manaG", 15], ["r_fin", 5]] },
  { "id": "minaferro_p", "de": "Padre Pico", "nv": 93, "n": "Humo en la montaña", "ofr": "Yo rezo contra el fuego y el fuego se ríe. Tal vez tu acero le haga menos gracia.", "vas": "No bajes solo si no estás seguro.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "m": ["dragon", "dragoncito", "demoniete"], "k": 30, "x": "Dragones y diablillos", "d": "Montes de Dragón", "en": [2860, 1650] }], "exp": 270750, "oro": 14630, "da": [["vidaG", 15], ["manaG", 20], ["r_fin", 10]] },
  { "id": "minaferro_j", "de": "Gretchen", "nv": 105, "tras": "minaferro_h", "n": "La galería cuatro", "ofr": "La galería cuatro no se derrumbó: la cerraron desde dentro. Y ahora golpean para salir. Entra tú antes.", "vas": "El camino es largo; vuelve entero.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "m": ["jefe_198"], "k": 1, "x": "Garrok el Hediondo, Sangre Fría", "d": "Cueva en Estepa de Minaferro, piso 3", "en": [2793, 1505.25] }], "exp": 572450, "oro": 29960, "da": [["vidaG", 15], ["manaG", 20], ["r_fin", 10], ["runaB", 10]] },
  { "id": "minaferro_m", "de": "Barrena", "a": "Percival", "nv": 59, "n": "Correo para Rathmoor", "ofr": "Lleva esta carta sellada a mi colega de Rathmoor. Se llama Percival y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Percival está en Rathmoor, a la izquierda del templo.", "fin": "¿De Barrena? Sellado y sin abrir. Bienvenido a Rathmoor.", "obj": [{ "h": "Percival", "x": "Hablar con Percival en Rathmoor", "d": "Rathmoor, plaza", "en": [2753, 1081.4] }], "exp": 60900, "oro": 10330, "da": [] },
  { "id": "rathmoor_h", "de": "Vulcano", "nv": 68, "n": "Máquinas sin amo", "ofr": "Las hicimos para cuidar la ciudad. Ya no saben de quién. Desármalas, y tráeme el orgullo de vuelta.", "vas": "El camino es largo; vuelve entero.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["golem", "gargola"], "k": 28, "x": "Gárgolas y gólems", "d": "Páramo de Rathmoor, cerca de Rathmoor", "en": [2760, 1080] }], "exp": 110250, "oro": 7840, "da": [["vidaG", 12], ["manaG", 15]] },
  { "id": "rathmoor_t", "de": "Samira", "nv": 86, "n": "Corazones de repuesto", "ofr": "Mis hornos funcionan con núcleos de gólem. Se están apagando. Diez, y la ciudad sigue caliente.", "vas": "Tómate tu tiempo, pero no todo el tiempo.", "fin": "Trato es trato. Y este fue de los buenos.", "obj": [{ "t": "nucleog", "k": 10, "d": "Lo sueltan los gólems y gárgolas. Busca en Ruinas de Rathmoor", "en": [2850, 1140] }], "exp": 193600, "oro": 12320, "da": [["manaG", 15], ["r_fin", 5]] },
  { "id": "rathmoor_p", "de": "Madre Hollín", "nv": 86, "n": "Alas de piedra", "ofr": "Las gárgolas del templo viejo se fueron volando. Eso no debía pasar nunca. Tráeme paz, aunque sea en pedazos.", "vas": "Aún falta. Se nota en el aire.", "fin": "Contaré esta historia y no me van a creer.", "obj": [{ "m": ["golem", "gargola", "caido"], "k": 30, "x": "Guardianes de las ruinas", "d": "Ruinas de Rathmoor", "en": [2850, 1140] }], "exp": 232300, "oro": 13550, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5]] },
  { "id": "rathmoor_j", "de": "Octavio", "nv": 142, "tras": "rathmoor_h", "n": "El ingeniero enterrado", "ofr": "El primer ingeniero se enterró con sus planos. Algo aprendió a leerlos. Llega antes de que los construya.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "Ni un rasguño. Bueno, casi. Aquí tienes.", "obj": [{ "m": ["jefe_224"], "k": 1, "x": "Capitán de los Huesos, el Hambriento", "d": "Cueva en Páramo de Rathmoor, piso 2", "en": [2775, 1164.25] }], "exp": 1036800, "oro": 40320, "da": [["vidaG", 15], ["manaG", 20], ["r_fin", 10], ["runaB", 10]] },
  { "id": "rathmoor_m", "de": "Percival", "a": "Ulf", "nv": 51, "n": "Correo para Skarnheim", "ofr": "Hay una letra de cambio que debe llegar a Skarnheim. Se llama Ulf y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Ulf está en Skarnheim, a la izquierda del templo.", "fin": "¿De Percival? Sellado y sin abrir. Bienvenido a Skarnheim.", "obj": [{ "h": "Ulf", "x": "Hablar con Ulf en Skarnheim", "d": "Skarnheim, plaza", "en": [1553, 1639.4] }], "exp": 45500, "oro": 8930, "da": [] },
  { "id": "issara_h", "de": "Zahid", "nv": 62, "n": "El acertijo de la arena", "ofr": "Preguntan antes de comerte. Si respondes bien, te comen igual. Mejor responde con acero.", "vas": "Lleva pociones. Y luego lleva más.", "fin": "La ciudad te debe una. Yo te pago esta.", "obj": [{ "m": ["esfingem", "minotauro"], "k": 28, "x": "Guardianes y minotauros", "d": "Estepa de Issara, cerca de Issara", "en": [1330, 520] }], "exp": 92150, "oro": 7170, "da": [["vidaG", 12], ["manaG", 15]] },
  { "id": "issara_t", "de": "Dalia", "nv": 62, "n": "Tinta azul", "ofr": "El azul de las cúpulas lleva veneno de escorpión. Se está despintando el cielo. Doce aguijones, por favor.", "vas": "¿Ya? No, todavía no. Te lo veo en la cara.", "fin": "Pensé que no volvías. Me alegra pensar mal.", "obj": [{ "t": "aguijon", "k": 12, "d": "Lo sueltan los escorpiones. Busca en Estepa de Issara", "en": [1330, 520] }], "exp": 102400, "oro": 8960, "da": [["manaG", 15], ["r_fin", 5]] },
  { "id": "issara_p", "de": "Solara Ishtar", "nv": 80, "n": "El sol que no perdona", "ofr": "El sol ve todo lo que pasa en el desierto. Dale algo bueno que mirar.", "vas": "Si se pone feo, corre. Correr también es un plan.", "fin": "Sabía que no me equivocaba contigo. Toma, lo ganaste.", "obj": [{ "m": ["esfingem", "momia", "escarabajo"], "k": 30, "x": "Hijos de la arena", "d": "Desierto de Issara", "en": [1250, 430] }], "exp": 201700, "oro": 12630, "da": [["vidaG", 12], ["manaG", 15], ["r_fin", 5]] },
  { "id": "issara_j", "de": "Tamir", "nv": 119, "tras": "issara_h", "n": "Bajo la cúpula rota", "ofr": "Hay una cúpula que no sale en los planos porque está bajo tierra. Algo canta en ella al mediodía. Hazlo callar.", "vas": "Sigo esperando buenas noticias.", "fin": "Hoy se duerme mejor por tu culpa. Gracias.", "obj": [{ "m": ["jefe_235"], "k": 1, "x": "Capitán de los Huesos, Mano Rota", "d": "Catacumbas en Estepa de Issara, piso 2", "en": [1294, 585.25] }], "exp": 732050, "oro": 33880, "da": [["vidaG", 15], ["manaG", 20], ["r_fin", 10], ["runaB", 10]] },
  { "id": "issara_m", "de": "Rashad", "a": "Silas", "nv": 60, "n": "Correo para Yelmar", "ofr": "El correo no se atreve a cruzar. ¿Llevas esto a Yelmar? Se llama Silas y está junto al templo. Pagan bien porque el camino es largo.", "vas": "Silas está en Yelmar, a la izquierda del templo.", "fin": "¿De Rashad? Sellado y sin abrir. Bienvenido a Yelmar.", "obj": [{ "h": "Silas", "x": "Hablar con Silas en Yelmar", "d": "Yelmar, plaza", "en": [1243, 1361.4] }], "exp": 63e3, "oro": 10500, "da": [] }
];

// ../g16/mis-ult.js
var MISU = [
  { "id": "u1", "de": "Nocturna", "nv": 180, "n": "Lo que nació del agua", "ofr": "¿Leíste el diario de Ilva? Entonces ya sabes que el agua de Yelmar no se pudrió sola. Algo la calentó desde abajo. Baja a la madriguera y apaga lo que puedas.", "vas": "Mientras hierva, sigue ahí.", "fin": "El agua ya no humea. Hacía años que no dormía sin oírla.", "obj": [{ "m": ["lagaf", "matri"], "k": 30, "x": "Crías de la madriguera", "d": "Madriguera en Ciénaga de Yelmar, piso 2", "en": [1296, 1463.25] }], "exp": 1134e3, "oro": 37800, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15]] },
  { "id": "u2", "de": "Nocturna", "nv": 186, "tras": "u1", "n": "El que calentaba el pozo", "ofr": "Encontré quién encendía el agua. No es un monstruo cualquiera: lleva una brasa en el pecho, igual que el rey. Tráeme esa brasa, o mejor, déjala allá abajo sin dueño.", "vas": "Si ves que brilla, no lo mires fijo.", "fin": "Así que hay más de uno. Avisa a Solara, en Issara. Ella guarda el reloj de sol.", "obj": [{ "m": ["jefe_254"], "k": 1, "x": "Ferum, señor del túnel, el Hambriento", "d": "Caverna en Barrios de Yelmar", "en": [1150, 1356.25] }], "exp": 2076e3, "oro": 65100, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15], ["am_alma", 1]] },
  { "id": "u3", "de": "Solara Ishtar", "nv": 196, "n": "La sombra que va al revés", "ofr": "Desde hace un mes la sombra de mi reloj camina al revés. Los guardias de la pirámide se levantaron ese mismo día. No creo en las casualidades, y el sol tampoco.", "vas": "La sombra retrocede otro dedo cada tarde.", "fin": "Hoy la sombra se quedó quieta. No es una victoria, pero es un descanso.", "obj": [{ "m": ["escoe", "anubs", "momir"], "k": 30, "x": "Guardias de la pirámide", "d": "Tumba en Desierto de Issara, piso 2", "en": [1286, 414.25] }], "exp": 1344500, "oro": 41200, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15]] },
  { "id": "u4", "de": "Solara Ishtar", "nv": 202, "tras": "u3", "n": "La hora que falta", "ofr": "Alguien se robó una hora del día. No te rías: cuéntalas. Está en una tumba al oeste, y quien la tiene no va a devolverla con buenas palabras.", "vas": "Faltan horas y tú aquí conversando.", "fin": "Las campanas dieron doce. Hacía un mes que daban once. Gracias, viajero.", "obj": [{ "m": ["jefe_243"], "k": 1, "x": "Faraón Sin Nombre, Dos Coronas", "d": "Tumba en Desierto de Issara", "en": [1233, 447.25] }], "exp": 2448e3, "oro": 70700, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15], ["am_alma", 1]] },
  { "id": "u5", "de": "Völva Sigrun", "nv": 208, "n": "Los que no aceptaron morir", "ofr": "El rey les prometió no morir, y cumplió. Míralos ahora. Baja a las catacumbas y dales lo que de verdad necesitaban.", "vas": "Los oigo desde aquí. Piden permiso para irse.", "fin": "Silencio. Del bueno. Uno me dio las gracias antes de apagarse.", "obj": [{ "m": ["malde", "liche", "verdu"], "k": 35, "x": "Muertos de las catacumbas", "d": "Catacumbas en Isla de Hielo, piso 1", "en": [1776, 1660.25] }], "exp": 1514e3, "oro": 43700, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15]] },
  { "id": "u6", "de": "Hakon", "nv": 213, "tras": "u5", "n": "El regalo de cada invierno", "ofr": "El rey le mandaba a Ysolde, la reina helada, un regalo cada invierno, para que se olvidara de su juramento. El último regalo sigue latiendo en el fondo de una gruta. Rómpelo antes de que lo abra alguien.", "vas": "Lleva abrigo. Y luego lleva otro.", "fin": "Se está derritiendo la entrada de la gruta. Los niños salieron a ver agua por primera vez.", "obj": [{ "m": ["jefe_174"], "k": 1, "x": "Corazón de Escarcha, el Hambriento", "d": "Gruta helada en Isla de Hielo, piso 3", "en": [1827, 1738.25] }], "exp": 2722e3, "oro": 74600, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15], ["am_alma", 1]] },
  { "id": "u7", "de": "Madre Hollín", "nv": 222, "n": "Piedra que respira", "ofr": "Las estatuas de la caverna tienen pulso. Lo comprobé con dos dedos y perdí uno. Quiero que dejen de tenerlo.", "vas": "No te fíes de la que parece rota.", "fin": "Volvieron a ser piedra. Es lo mejor que puede ser una piedra.", "obj": [{ "m": ["minoc", "grani", "adama"], "k": 35, "x": "Gigantes de la caverna", "d": "Caverna en Ruinas de Rathmoor, piso 1", "en": [2822, 1127.25] }], "exp": 1725e3, "oro": 46600, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15]] },
  { "id": "u8", "de": "Vulcano", "nv": 233, "tras": "u7", "n": "El plano del séptimo clavo", "ofr": "El primer ingeniero dibujó el clavo que cierra el Primer Fuego. Se enterró con el plano para que nadie lo copiara. Algo ya lo está copiando.", "vas": "Si ves un clavo, no lo toques con la mano.", "fin": "Tengo el plano. Ahora solo me falta un fuego que lo aguante, y sé dónde hay uno.", "obj": [{ "m": ["jefe_228"], "k": 1, "x": "Capitán de los Huesos, Sangre Fría", "d": "Catacumbas en Ruinas de Rathmoor, piso 3", "en": [2806, 1135.25] }], "exp": 3257500, "oro": 81600, "da": [["vidaS", 20], ["manaS", 25], ["r_fin", 15], ["am_alma", 1]] },
  { "id": "u9", "de": "Padre Pico", "nv": 242, "n": "Hornos sin herrero", "ofr": "Los hornos del dragón se encendieron solos y nadie los atiende. Bueno, alguien sí. Muchos. Haz sitio para un herrero de verdad.", "vas": "Todavía se oye el fuelle.", "fin": "Ya se puede trabajar ahí abajo. Hace calor de horno, no de infierno.", "obj": [{ "m": ["magma", "averno", "demonio"], "k": 40, "x": "Criaturas de los hornos", "d": "Hornos en Montes de Dragón, piso 1", "en": [2895, 1621.25] }], "exp": 2049500, "oro": 50800, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3]] },
  { "id": "u10", "de": "Gretchen", "nv": 256, "tras": "u9", "n": "El fundidor", "ofr": "Hay un demonio que funde coronas. Las que le lleva la gente, y las que le lleva con gente dentro. Que se quede sin oficio.", "vas": "Dicen que cobra por adelantado.", "fin": "Encontraron cuarenta coronas en el fondo. Cuarenta. ¿Te suena ese número?", "obj": [{ "m": ["jefe_207"], "k": 1, "x": "Azkarath, el Eterno", "d": "Hornos en Montes de Dragón, piso 2", "en": [2895, 1621.25] }], "exp": 3932e3, "oro": 89600, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3], ["am_alma", 1]] },
  { "id": "u11", "de": "Barrena", "nv": 264, "tras": "u10", "n": "El dragón que dijo que sí", "ofr": "El viejo dragón rojo le dijo que no al rey. Su hijo dijo que sí. Ascuarón lleva una corona pequeña, y es lo único pequeño que tiene.", "vas": "No subas con ropa que quieras conservar.", "fin": "El viejo te vio pasar y no te comió. Entre dragones, eso es un abrazo.", "obj": [{ "m": ["jefe_205"], "k": 1, "x": "Ascuarón", "d": "Nido del Dragón Rojo en Montes de Dragón, piso 3", "en": [2793, 1677.25] }], "exp": 4182e3, "oro": 92400, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3], ["am_alma", 1]] },
  { "id": "u12", "de": "Tamir", "nv": 270, "n": "Raíces hacia el fuego", "ofr": "En la selva del oeste los árboles crecen hacia abajo. Buscan calor. Corta lo que camina y tal vez lo que crece se acuerde del sol.", "vas": "Las raíces ya llegan al camino.", "fin": "Hoy vi una hoja apuntando al cielo. Una. Se empieza por una.", "obj": [{ "m": ["matri", "ent", "cazae"], "k": 40, "x": "Bestias de la madriguera", "d": "Madriguera en Isla Perdida, piso 1", "en": [1176, 271.25] }], "exp": 2551500, "oro": 56700, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3]] },
  { "id": "u13", "de": "Dalia", "nv": 284, "tras": "u12", "n": "La madre del bosque negro", "ofr": "La mitad negra del árbol de los elfos tiene madre, y vive aquí. Ilva escribió que esa mitad decidiría cómo termina esto. Decide tú primero.", "vas": "El bosque sabe que vas.", "fin": "Llegó carta de Aelunor: al árbol le salió un brote verde en el lado negro.", "obj": [{ "m": ["jefe_287"], "k": 1, "x": "Reina Tejedora, el Eterno", "d": "Madriguera en Isla Perdida, piso 3", "en": [1157, 231.25] }], "exp": 4839500, "oro": 99400, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3], ["am_alma", 1]] },
  { "id": "u14", "de": "Rashad", "nv": 312, "tras": "u13", "n": "El pozo del fin del mundo", "ofr": "Más allá de la selva hay un agujero que no sale en ningún mapa, porque quien lo dibuja no vuelve. Vuelve tú y dibújalo.", "vas": "Te guardo tinta.", "fin": "Bonito dibujo. No pienso ir nunca.", "obj": [{ "m": ["jefe_291"], "k": 1, "x": "Reina Tejedora, el Viejo", "d": "Madriguera en Isla Perdida", "en": [1167, 162.25] }], "exp": 5840500, "oro": 109200, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3], ["am_alma", 1]] },
  { "id": "u15", "de": "Padre Ron", "nv": 348, "n": "Cuarenta voces", "ofr": "En el Jardín de los Cristales están las voces de la cena, las cuarenta. Los segadores las cosechan para el rey. Se acabó la cosecha.", "vas": "Una de las voces pide pan. Todavía.", "fin": "Callaron. No porque las callaran: porque alguien por fin las oyó.", "obj": [{ "m": ["dragv", "segad", "acech"], "k": 45, "x": "Guardianes de los cristales", "d": "Jardín de los Cristales Vivos en Isla de la Pesadilla, piso 1", "en": [2884, 318.25] }], "exp": 4238500, "oro": 73100, "da": [["vidaR", 20], ["manaR", 25], ["sello", 3]] },
  { "id": "u16", "de": "Morgan", "nv": 378, "tras": "u15", "n": "Lo que hay detrás del cristal", "ofr": "Un cristal se rompió y del otro lado no había nada. Pero una nada que mira. Se está saliendo. Métela de vuelta.", "vas": "No le contestes si pregunta tu nombre.", "fin": "¿Le dijiste tu nombre? Bien. Entonces sigues siendo tú.", "obj": [{ "m": ["segad", "nada"], "k": 45, "x": "Segadores y vacío", "d": "Grieta en Isla de la Pesadilla, piso 1", "en": [2762, 305.25] }], "exp": 5001e3, "oro": 79400, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6]] },
  { "id": "u17", "de": "Ancla", "nv": 397, "tras": "u16", "n": "La voz cuarenta y uno", "ofr": "Eran cuarenta voces y alguien contó cuarenta y una. La que sobra es la más hermosa y no estaba en la cena. Rómpele el corazón.", "vas": "Si te canta, canta tú más fuerte.", "fin": "Era la voz del fuego, imitándonos. Lo hacía muy bien. Eso es lo que me asusta.", "obj": [{ "m": ["jefe_262"], "k": 1, "x": "Corazón de Cristal", "d": "Jardín de los Cristales Vivos en Isla de la Pesadilla, piso 3", "en": [2884, 318.25] }], "exp": 9456500, "oro": 139e3, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6], ["am_alma", 1]] },
  { "id": "u18", "de": "Bruna", "nv": 418, "n": "La última puerta sin llave", "ofr": "Antes de la catedral hay una puerta que se abre sola. Nunca confíes en eso. Mata a quien la abre y pasaremos nosotros.", "vas": "La puerta está abierta. Por eso me preocupa.", "fin": "Ahora se abre cuando nosotros queremos. Mucho mejor.", "obj": [{ "m": ["jefe_266"], "k": 1, "x": "Susurro del Vacío, el Ciego", "d": "Grieta en Isla de la Pesadilla", "en": [2849, 197.25] }], "exp": 10483500, "oro": 146300, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6], ["am_alma", 1]] },
  { "id": "u19", "de": "Padre Ron", "nv": 452, "n": "Los que rezan al revés", "ofr": "En la catedral rezan para que no amanezca. Llevo cuarenta años rezando lo contrario y voy perdiendo. Ayúdame a emparejar la cuenta.", "vas": "Ellos no se cansan. Tú sí. Descansa antes.", "fin": "Hoy amaneció tres minutos antes. Los conté. Lloré un poco, no lo cuentes.", "obj": [{ "m": ["diabl", "heral", "infer"], "k": 50, "x": "Fieles de la catedral", "d": "Hornos en Campo de Lava, piso 1", "en": [2888, 224.25] }], "exp": 7150500, "oro": 94900, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6]] },
  { "id": "u20", "de": "Hilda", "nv": 470, "tras": "u19", "n": "Reyes sin corona", "ofr": "Seis reyes juraron y seis reyes cayeron. Están ahí abajo, montando guardia para el séptimo. Releva la guardia.", "vas": "No les hagas una reverencia, que se animan.", "fin": "El último se quitó el casco antes de caer. Creo que esperaba a alguien como tú.", "obj": [{ "m": ["reym", "lichea", "huesog"], "k": 50, "x": "Reyes muertos", "d": "Catedral de la Ceniza Negra en Campo de Lava, piso 1", "en": [2880, 211.25] }], "exp": 7731500, "oro": 98700, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6]] },
  { "id": "u21", "de": "Capitán Garfio", "nv": 486, "tras": "u19", "n": "El que vendió el clavo", "ofr": "El demonio Azkarath tiene muchas caras, y una le vendió el séptimo clavo al rey a cambio de una noche muy larga. Lleva mil años siendo de noche. Cóbrale.", "vas": "Yo cobro deudas, pero esa es tuya.", "fin": "Tenía el clavo colgado del cuello. Te toca a ti usarlo.", "obj": [{ "m": ["jefe_269"], "k": 1, "x": "Azkarath, el Traidor", "d": "Hornos en Campo de Lava, piso 3", "en": [2888, 224.25] }], "exp": 14172e3, "oro": 170100, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6], ["am_alma", 1]] },
  { "id": "u22", "de": "Capitán Garfio", "nv": 490, "tras": "u21", "n": "La última guardia", "ofr": "Queda Malachar, el arzobispo, el que puso el fuego en manos del rey y le dijo que era una bendición. Cierra la puerta por la que entró todo esto. Ilva te lo pidió en la última página: no lo odies. Ciérralo.", "vas": "Aquí te esperamos. Todos. Hasta los que no conoces.", "fin": "Se apagó. Lo vimos desde el mar. Mañana alguien contará que esto fue un accidente. Que lo cuente. Nosotros sabemos quién estaba de guardia.", "obj": [{ "m": ["jefe_271"], "k": 1, "x": "Arzobispo Malachar", "d": "Catedral de la Ceniza Negra en Campo de Lava, piso 2", "en": [2880, 211.25] }], "exp": 18e6, "oro": 411600, "da": [["vidaR", 35], ["manaR", 45], ["sello", 6], ["am_alma", 1]] }
];

// ../g16/mis-ini.js
var MISI = [
  { "id": "lirien_b", "de": "Madre Irina", "nv": 8, "n": "Los que rondan la muralla", "ofr": "La reina ve las torres desde su ventana, pero no lo que ronda debajo. Sal por la puerta y ocúpate de lo que encuentres.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Lirien.", "obj": [{ "m": ["lobo", "bandido"], "k": 14, "x": "Lobos y bandidos", "d": "Afueras de Lirien, junto a la muralla", "en": [1640, 1169] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "khazgar_b", "de": "Padre Dorim", "nv": 8, "n": "Manos largas", "ofr": "Hay enanos que nunca bajaron a una mina y viven de lo que otros sacan. Rondan cerca de la puerta. Enséñales a trabajar.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Khazgar.", "obj": [{ "m": ["enanoj", "minoj", "lobo"], "k": 14, "x": "Rateros de la montaña", "d": "Afueras de Khazgar, junto a la muralla", "en": [1955, 943] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "aelunor_b", "de": "Sílfide Naia", "nv": 8, "n": "Flechas sin maestro", "ofr": "Los más jóvenes de los salvajes disparan a las linternas de la ciudad. Todavía fallan. Que no aprendan.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Aelunor.", "obj": [{ "m": ["elfoj", "lobo"], "k": 14, "x": "Aprendices y lobos", "d": "Afueras de Aelunor, junto a la muralla", "en": [2020, 1129] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "vadoscuro_b", "de": "Fray Lodo", "nv": 8, "n": "Lo que sale del barro", "ofr": "Las crías de lagarto ya muerden los postes del muelle. Si crecen, morderán otra cosa. Empieza por las pequeñas.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Vadoscuro.", "obj": [{ "m": ["lagaj", "arana"], "k": 14, "x": "Crías y arañas", "d": "Afueras de Vadoscuro, junto a la muralla", "en": [2100, 775] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "darzahir_b", "de": "Imán Yusuf", "nv": 8, "n": "Sandalias vacías", "ofr": "Sacude tus botas antes de ponértelas, viajero. Mejor aún: sal y quítame unos cuantos de la puerta.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Dar-Zahir.", "obj": [{ "m": ["escor", "lobar"], "k": 14, "x": "Escorpiones y chacales", "d": "Afueras de Dar-Zahir, junto a la muralla", "en": [2420, 825] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "sekhara_b", "de": "Sumo Khafen", "nv": 8, "n": "Los que guardan la arena", "ofr": "Los chacales huelen las tumbas abiertas y los escorpiones hacen nido en ellas. Limpia los alrededores y te bendigo.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Sekhara.", "obj": [{ "m": ["escor", "lobar"], "k": 14, "x": "Escorpiones y chacales", "d": "Afueras de Sekhara, junto a la muralla", "en": [2190, 469] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "edrath_b", "de": "Madre Elena", "nv": 8, "n": "Primer escudo", "ofr": "Antes de los gigantes vienen los lobos. Todo caballero de la Orden empezó así, y más de uno lo cuenta distinto.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Edrath.", "obj": [{ "m": ["lobo", "bandido"], "k": 14, "x": "Lobos y bandidos", "d": "Afueras de Edrath, junto a la muralla", "en": [2390, 1123] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "puertoselva_b", "de": "Chamán Tau", "nv": 8, "n": "La selva aprende", "ofr": "La selva manda primero a sus hijos para ver quién eres. Contéstale antes de que mande a los padres.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Puerto Selva.", "obj": [{ "m": ["lagaj", "arana", "panteraj"], "k": 14, "x": "Bestias jóvenes", "d": "Afueras de Puerto Selva, junto a la muralla", "en": [1800, 421] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "corsaria_b", "de": "Padre Ron", "nv": 8, "n": "Limpieza de cubierta", "ofr": "Los grumetes desertan del barco y se esconden entre los cangrejos. Los dos pellizcan. Barre la playa.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Bahía Corsaria.", "obj": [{ "m": ["cangrejo", "grume"], "k": 14, "x": "Cangrejos y grumetes", "d": "Afueras de Bahía Corsaria, junto a la muralla", "en": [2490, 489] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "skarnheim_b", "de": "Völva Sigrun", "nv": 8, "n": "La primera nevada", "ofr": "El hielo pone a prueba a todos por igual. Sal, aguanta, y vuelve con los dedos completos.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Skarnheim.", "obj": [{ "m": ["lobez", "barbj"], "k": 14, "x": "Lobeznos y bárbaros jóvenes", "d": "Afueras de Skarnheim, junto a la muralla", "en": [1560, 1575] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "yelmar_b", "de": "Padre Gris", "nv": 8, "n": "Los que tocan la puerta", "ofr": "De noche golpean la muralla y piden entrar por su nombre. Ya no son ellos. Dales descanso, por favor.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Yelmar.", "obj": [{ "m": ["mutn", "cultn", "esqueleto"], "k": 14, "x": "Vecinos cambiados", "d": "Afueras de Yelmar, junto a la muralla", "en": [1250, 1301] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "minaferro_b", "de": "Padre Pico", "nv": 8, "n": "Tambores pequeños", "ofr": "Los orcos mandan a los novatos a tocar cerca de la mina, para que no durmamos. Rómpeles el tambor.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Minaferro.", "obj": [{ "m": ["orcor", "lobar"], "k": 14, "x": "Reclutas orcos y chacales", "d": "Afueras de Minaferro, junto a la muralla", "en": [2720, 1500] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "rathmoor_b", "de": "Madre Hollín", "nv": 8, "n": "Ceniza en los zapatos", "ofr": "Entre el humo y el páramo hay de todo: lobos, arañas y gente con capucha. Empieza por lo que tengas más cerca.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Rathmoor.", "obj": [{ "m": ["lobo", "arana", "cultn"], "k": 14, "x": "Merodeadores del páramo", "d": "Afueras de Rathmoor, junto a la muralla", "en": [2760, 1021] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] },
  { "id": "issara_b", "de": "Solara Ishtar", "nv": 8, "n": "Sombra de cúpula", "ofr": "Al mediodía los chacales buscan la sombra de nuestras cúpulas, y los orcos los siguen. Despeja la puerta.", "vas": "Están ahí mismo, al salir de la muralla.", "fin": "Bien hecho. Ya no eres un extraño en Issara.", "obj": [{ "m": ["lobar", "orcor"], "k": 14, "x": "Chacales y reclutas", "d": "Afueras de Issara, junto a la muralla", "en": [1330, 461] }], "exp": 2200, "oro": 500, "da": [["vida", 5], ["mana", 5]] }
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
  { id: "mon_lobo", de: "Völva Sigrun", nv: 45, n: "La manada elige", ofr: "Un lobo de batalla no se compra ni se doma. Demuéstrale a la manada que eres más fiero que ella y uno se quedará contigo.", vas: "La manada todavía te mira como comida.", fin: "Escucha ese aullido. Es por ti.", mon: "lobo", obj: [{ m: ["lobob", "lobor"], k: 40, x: "Lobos blancos y de guerra", d: "Tundra y Bosque Blanco, cerca de Skarnheim", en: [1560, 1640] }], exp: 6e4, oro: 1e3, da: [] },
  { id: "mon_oso", de: "Brígida", nv: 70, n: "El oso de la forja", ofr: "Crié a este oso desde que cabía en una bota. Necesita armadura, y yo necesito núcleos de gólem para hacerla. Tráelos y se va contigo.", vas: "El oso ya se comió la medida.", fin: "Le queda perfecta. Y tú le caes bien, creo.", mon: "oso", obj: [{ t: "nucleog", k: 8, d: "Los sueltan los gólems", en: [2850, 1140] }, { m: ["yeti", "golemh"], k: 25, x: "Yetis y gólems de hielo", d: "Glaciar Eterno e Isla de Hielo", en: [1400, 1690] }], exp: 14e4, oro: 2e3, da: [] },
  { id: "mon_arana", de: "Nocturna", nv: 100, n: "Ocho patas y una silla", ofr: "Las arañas de las criptas obedecen a quien no les tiene miedo. Tráeme seda, mucha, y acaba con las que no quieran obedecer.", vas: "Te tiembla la mano. Ellas lo notan.", fin: "Sube. Despacio. Eso es: ahora ella te tiene miedo a ti.", mon: "arana", obj: [{ t: "seda", k: 40, d: "La sueltan las arañas", en: [1780, 1270] }, { m: ["arana", "ara2"], k: 60, x: "Arañas", d: "Pinar de Lirien, selvas y madrigueras", en: [1930, 610] }], exp: 32e4, oro: 3e3, da: [] },
  { id: "mon_dragon", de: "Lancel", nv: 150, n: "El último huevo", ofr: "La Orden guarda un huevo de dragón desde hace cien años. Se está abriendo. Solo se deja criar por alguien que huela a dragón vencido.", vas: "El cascarón tiembla cada noche un poco más.", fin: "Te miró a ti primero. Ya no hay vuelta atrás: es tu cría.", mon: "dragon", obj: [{ m: ["dragon", "dragonh"], k: 50, x: "Dragones y dragones de escarcha", d: "Montes de Dragón e Isla de Hielo", en: [2860, 1650] }, { t: "escamad", k: 30, d: "La sueltan los dragones", en: [2860, 1650] }], exp: 9e5, oro: 5e3, da: [] }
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
  { l: "Puerto Selva, al sur", x: 1800.9, y: 480.5, t: "El cuarto juramento", d: "Aquí juraron sobre sangre de serpiente y después construyeron un templo para olvidarlo. Se hundió en una noche. Los pescadores dicen que las campanas suenan cuando alguien miente cerca." },
  { l: "El Paso de la Cordillera", x: 2012, y: 522, t: "Alguien me sigue", d: "Llevo cuatro días viendo la misma fogata detrás de mí. Hoy bajé a mirar. No había nadie, solo un círculo de ceniza con marcas de rodillas, como si el fuego se hubiera sentado a esperar." },
  { l: "Sekhara, la ciudad del desierto", x: 2190, y: 540, t: "El quinto juramento", d: "El faraón juró sobre su propio nombre y luego lo mandó borrar de todas las paredes. Sin nombre nadie puede reclamarle la promesa. Tampoco pueden despertarlo, por suerte." },
  { l: "Dar-Zahir, en el mercado", x: 2420, y: 890, t: "El precio de la arena", d: "Un mercader me ofreció una botella con fuego que no quema. Le pregunté de dónde la sacó. «Del norte, señora. Un hombre con corona las regala». La tiré al pozo. El agua hirvió tres días." },
  { l: "Edrath, la ciudadela de la Orden", x: 2390, y: 1200, t: "El sexto juramento", d: "La Orden juró sobre la espada. Guardan la suya envainada desde entonces, y me dejaron tocarla. Está caliente. No se lo han dicho a nadie, y ahora yo tampoco." },
  { l: "Bahía Corsaria", x: 2490, y: 560, t: "Sin puerto", d: "Los corsarios no juraron nada, y por eso son los únicos que duermen tranquilos. Me cruzaron gratis. El capitán dijo que cobrarle a alguien que huye del fuego trae mala mar." },
  { l: "Cerca de la Gran Forja de los Quemados", x: 1985, y: 788, t: "La forja", d: "Encontré el séptimo clavo. Está fundido en la corona. Los herreros que lo hicieron siguen trabajando ahí abajo, y cuando les hablé me contestaron sin dejar de martillar. No tenían ojos." },
  { l: "Yelmar, en la costa oeste", x: 1250, y: 1360, t: "La academia", d: "Los magos de Yelmar calcularon cuánto vive un hombre que se alimenta de otros. El número no cabía en la pizarra. Hundieron la academia entera para que nadie más leyera la cuenta." },
  { l: "Skarnheim, en la nieve", x: 1560, y: 1640, t: "El séptimo juramento", d: "El último rey no juró sobre nada. Dijo: «Si alguien despierta ese fuego, seré yo». Todos se rieron. Era joven, era simpático, y le quedaba muy bien la corona." },
  { l: "Issara, al suroeste", x: 1331.7, y: 521, t: "Lo que no ardió", d: "En Issara conocí a un niño que recuerda su nombre. Era un paje de la corte y estaba en la cena. Ardió y no murió, pero tampoco creció. Me pidió que no escribiera cómo se llama." },
  { l: "Minaferro, entre las minas", x: 2720.4, y: 1560.3, t: "El peso de la corona", d: "Pregunté a un minero cuánto aguanta el hierro. «Lo que aguante quien lo lleva», dijo. Entonces entendí: el rey no manda sobre el fuego. Es la puerta. Y las puertas también se cierran." },
  { l: "Rathmoor, entre la niebla", x: 2760, y: 1080, t: "Los de rodillas", d: "Aquí le rezan. Los vi, de rodillas alrededor de un brasero, contándole sus penas. El fuego se inclinaba para escuchar. Es lo más triste que he visto, porque a ellos sí les contestaba." },
  { l: "Cerca del Jardín de los Cristales Vivos", x: 2884.4, y: 324.3, t: "El jardín", d: "Cada cristal guarda una voz de la cena. Las conté: cuarenta. No gritan. Repiten lo último que estaban diciendo, y casi todas hablaban de cosas pequeñas. Una pedía que le pasaran el pan." },
  { l: "Cerca del Nido del Dragón Rojo", x: 2793, y: 1683, t: "El dragón no quiso", d: "Hasta el dragón le dijo que no. El rey le ofreció vivir para siempre y el dragón le contestó que ya había visto a quienes viven para siempre, y que ninguno sabía qué hacer un martes por la tarde." },
  { l: "Cerca de la Catedral de la Ceniza Negra", x: 2880, y: 217, t: "La última página", d: "Volví al pueblo donde empezó. Le puse el nombre yo: Pueblo de las Cenizas, para que nadie olvidara. Está sentado ahí abajo y ya no recuerda por qué quería tanto tiempo. Si lees esto, no lo odies. Ciérralo." }
];
var SEC = [
  { x: -7.6, y: -37.4, n: "El tesoro de los que no se cansan", a: "Siete héroes de piedra entrenan bajo techo, de día y de noche, y ninguno suda. Sal por su puerta, baja a la calle y da cuatro pasos hacia donde se pone el sol. Cava ahí.", oro: 600, da: [["vidaG", 3], ["manaG", 3]] },
  { x: 1858, y: 1128, n: "La ofrenda de los siete", a: "Siete duermen con la corona puesta. No bajes a molestarlos: cava frente a su puerta, del lado del sur.", oro: 1500, da: [["perla", 2], ["vidaG", 4]] },
  { x: 2239, y: 817, n: "El cofre del ejército ahogado", a: "Un ejército entero cruzó el lago por el fondo. Lo que pesaba demasiado lo dejaron en la orilla, donde sale el sol.", oro: 3e3, da: [["r_rayo", 8], ["manaG", 6]] },
  { x: 1807, y: 565, n: "La campana muda", a: "Ixmal se hundió con sus campanas, menos una. Está enterrada donde el sol se despide del templo.", oro: 5e3, da: [["sello", 2], ["r_vida", 4]] },
  { x: 2448, y: 637, n: "La paga del Albatros", a: "El Albatros se hundió cargado, y su capitán no confiaba en el mar. Cavó al norte de su propio naufragio.", oro: 8e3, da: [["perla", 5], ["r_fin", 4]] },
  { x: 1308, y: 1272, n: "La cuenta que no cabía", a: "Los sabios de Yelmar hundieron su academia, pero un aprendiz salvó la pizarra. Salió corriendo hacia el sur.", oro: 14e3, da: [["sello", 4], ["r_fin", 6]] },
  { x: 1449, y: 1752, n: "El regalo de la reina helada", a: "La reina helada recibe regalos y los entierra sin abrirlos, al norte de su palacio, donde nunca da el sol.", oro: 25e3, da: [["am_alma", 1], ["sello", 5]] },
  { x: 2297, y: 645, n: "El nombre del rey dormido", a: "El faraón mandó borrar su nombre de todas las paredes menos de una losa. La enterró al este de su pirámide.", oro: 45e3, da: [["am_alma", 1], ["sello", 8], ["r_fin", 12]] }
];
var LEJOSP = 4.5;
var BONOH = 1.03;
var TODAS = (1 << PAG.length) - 1;
var expPag = (n) => Math.round((expDe(n + 1) - expDe(n)) * 0.05);
var abreSec = (i) => i * 3 + 2;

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
  { k: "v2", g: "Combate", n: "Camino de siempre", d: "Termina la Senda 12 veces, una por semana y dificultad", c: 12, v: lo("v"), o: 15e4, t: "Caminante de las Cinco Puertas" }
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
      const id = Math.round(d.casa.x) + "_" + Math.round(d.casa.y), mb = d.casa.mb.filter((m) => Array.isArray(m) && has(MUE, m[0])).slice(0, 30);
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
    const [k, q] = tiraG(s), nu = [k, q, x[0]], G = E2.gra || (E2.gra = {}), v = G[s];
    if (!v || v[2] !== x[0]) {
      G[s] = nu;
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
    const D2 = tiraD(), g = D2[0] + D2[1] > D2[2] + D2[3];
    if (g) cobra(E2, p * 2);
    j.res = { d: D2, g: g ? 1 : 0, p };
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
    const R = { arma: 1.6 * s + 60, escudo: 10 * s + 100, magia: (30 + nivDe(E2.exp) * 8) * 2 * s + 2e3 };
    for (const k in R) {
      const n = par(a[k], k === "magia" ? 0 : 10), d = pt(k, n) - pt(k, E2.sk[k]);
      if (d <= R[k]) E2.sk[k] = n;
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
  const n = topeAs(a, nivDe(E2.exp)), G = a.gran ? 1 : 0, ex = Math.round((expDe(n + 1) - expDe(n)) * (G ? 0.75 : 0.25)), oro = (Math.round(n * 45 / 10) * 10 + 100) * (G ? 4 : 1), L2 = [[n < 40 ? "vidaG" : n < 100 ? "vidaU" : n < 200 ? "vidaS" : "vidaR", 4], [n < 40 ? "manaG" : n < 100 ? "manaU" : n < 200 ? "manaS" : "manaR", 4], ["r_fin", 3], ["sello", 1]];
  E2.exp += ex;
  cta_(E2, "a");
  if (G) {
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
function vence(E2, D2, s, b, x2, ob, su = 1) {
  const O = ob || {};
  const r = { ex: 0 };
  if (s > 0) gastaE(E2);
  if (s > 0) {
    cta_(E2, "m");
    if (D2.j) cta_(E2, "j");
    else if (E2.v === 4) {
      const A = E2.al || (E2.al = { rata: ALMAN });
      if ((A[D2.k] || 0) < ALMAN) A[D2.k] = (A[D2.k] || 0) + 1;
    }
    r.ex = Math.max(1, Math.round(D2.exp * etapaExp(nivDe(E2.exp)) * s * (x2 ? 2 : 1) * (E2.pag && E2.pag[0] === TODAS ? BONOH : 1) * (1 + (O.ex || 0) + (O.cl || 0) / 100) * gastaD(E2)));
    E2.exp += r.ex;
    suben(E2, (q) => q.m && q.m.includes(D2.k));
    const z = E2.caz.a;
    if (z && z[0] === D2.k && T2.cazo[z[0]] && z[1] < T2.cazo[z[0]].n) z[1]++;
    if (D2.j && D2.llave) E2.lla[D2.llave] = 1;
  }
  if (b) r.L = D2.bot.filter((q) => Math.random() < q[1] * (EQ[q[0]] ? su : 1) * (O.ra && EQ[q[0]] ? 1 + O.ra : 1)).map(([k, , m, n]) => [k, Math.round((m + Math.floor(Math.random() * (n - m + 1))) * (k === "oro" && O.or ? 1 + O.or : 1))]);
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
var LUG = [{ "k": "ev_valdoria", "n": "Mordak, el Sin Tumba", "c": "Valdoria", "x": 1671, "y": 899, "mv": 45e3 }, { "k": "ev_khazgar", "n": "Gorvash, el Rompemontes", "c": "Khazgar", "x": 1876, "y": 1001, "mv": 26e4 }, { "k": "ev_lirien", "n": "La Zarza Madre", "c": "Lirien", "x": 1639, "y": 1173, "mv": 11e4 }, { "k": "ev_vadoscuro", "n": "Vesna, la Dama del Pantano", "c": "Vadoscuro", "x": 2089, "y": 913, "mv": 52e4 }, { "k": "ev_darzahir", "n": "Azhar, el Sol Negro", "c": "Dar-Zahir", "x": 2419, "y": 951, "mv": 11e5 }, { "k": "ev_edrath", "n": "Kaelthor, el Ala Rota", "c": "Edrath", "x": 2379, "y": 1273, "mv": 24e5 }, { "k": "ev_corsaria", "n": "Capitán Ahogado Drevan", "c": "Bahía Corsaria", "x": 2488, "y": 619, "mv": 8e5 }, { "k": "ev_skarnheim", "n": "Hrimgar, el Invierno", "c": "Skarnheim", "x": 1561, "y": 1579, "mv": 42e5 }];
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
    const R = (o2, s = 200) => new Response(JSON.stringify(o2, null, 1), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
    if (!this.env.LEE || u.searchParams.get("k") !== this.env.LEE) return R({}, 403);
    const C = this.env.MUNDO.get(this.env.MUNDO.idFromName("copia")), d = Math.floor(+u.searchParams.get("d")) || 0, n = u.searchParams.get("j");
    if (!d) return R({ copias: await (await C.fetch("https://copia/lista")).json() });
    const r = await C.fetch("https://copia/lee?d=" + d);
    if (!r.ok) return R({ error: "no hay copia de ese dia" }, 404);
    const o = JSON.parse(await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).text());
    if (!n) return R({ d, filas: Object.fromEntries(COPT.map((k) => [k, o[k].length])) });
    const f = o.jug.find((q) => q.nk === nk(n)), e = f && o.eco.find((q) => q.uid === f.uid);
    if (!e) return R({ error: "ese jugador no esta en la copia" }, 404);
    const E2 = JSON.parse(e.j), v = { n: f.n, nivel: nivDe(E2.exp), exp: E2.exp, oro: dinero(E2), eq: E2.eq, moch: E2.moch.length, cofre: E2.cofre.length };
    if (u.searchParams.get("si") !== "1") return R(v);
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
    return R({ ...v, devuelto: 1 });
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
    const D2 = B.slice(2 + L2);
    if (D2.length < 60 || D2[0] !== 31 || D2[1] !== 139) return no(400);
    const h = this.q("SELECT count(*) c FROM cinta WHERE uid=? AND t>?", j.uid, t - 864e5)[0].c;
    if (h >= 80) return no(429);
    const et = (Array.isArray(m.et) ? m.et : []).filter((k) => CET.includes(k)).slice(0, 10);
    if (j.raro) {
      et.push("raro");
      j.raro = 0;
    }
    const qs = (Array.isArray(m.qs) ? m.qs : []).slice(0, 12).map((n) => txt(n, 30)).filter(Boolean);
    this.S.exec("INSERT INTO cinta(uid,n,l,t,dur,x,y,et,qs,pts,sz) VALUES(?,?,?,?,?,?,?,?,?,?,?)", j.uid, j.n, j.l, t, ent3(m.dur, 0, 600), num2(m.x, -9999, 9999), num2(m.y, -9999, 9999), et.join(), qs.join("|"), ent3(m.pts, 0, 999) + (et.includes("raro") ? 200 : 0), D2.length);
    const id = this.q("SELECT last_insert_rowid() i")[0].i;
    this.S.exec("INSERT INTO cintab(id,b) VALUES(?,?)", id, D2.buffer);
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
    const u = await quien(d.tok, this.env, d.p === 2), E2 = d.e === 2 ? await this.abreE(u, d) : null, bas = u.uid.replace(/_2$/, "");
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
    const x = k(o.x) - k(j.x), y = o.y - j.y, l = Math.hypot(x, y), R = ["al este", "al noreste", "al norte", "al noroeste", "al oeste", "al suroeste", "al sur", "al sureste"][(Math.round(Math.atan2(y, x) / (Math.PI / 4)) + 8) % 8];
    di(l < 6 ? o.n + " está a tu lado." : o.n + " está " + (l < 30 ? "cerca" : l < 120 ? "a buena distancia" : l < 400 ? "lejos" : "muy lejos") + ", " + R + (a !== b ? b === 2 ? ", bajo tierra." : ", en la superficie." : "."));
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
    const G = Object.hasOwn(GRU, String(d.k)) && GRU[d.k], t = Date.now();
    if (!G || G.v !== j.v || j.l < G.niv || j.s === 2 || !j.g) return;
    const c = j.cg || (j.cg = {});
    if (t < (c[d.k] || 0)) return;
    c[d.k] = t + G.cd * 900;
    for (const o of j.g.l) if (o !== j && o.s !== 2 && hip2(o.x - j.x, o.y - j.y) <= G.r + 1.5) this.manda(o, { t: "gb", k: d.k, n: j.n });
  }
  // lo que aporto cada uno contra un jefe: daño, tiempo aguantandolo y curas a los demas. Suma 1
  aporte(m) {
    const S = (q) => {
      let a = 0;
      if (q) for (const v of q.values()) a += v;
      return a;
    }, D2 = S(m.d), A = S(m.ta), C = S(m.sn), wa = PESO.aguanta * Math.min(1, A / AGS), wc = C ? PESO.cura * Math.min(1, C / (m.vr || 1)) : 0, P2 = /* @__PURE__ */ new Map(), tt = 1 + wa + wc;
    const mas = (q, w, s) => {
      if (q && s > 0) for (const [u, v] of q) P2.set(u, (P2.get(u) || 0) + w * v / s / tt);
    };
    mas(m.d, 1, D2);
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
      const R = /^av/.test(id) ? j.av : null;
      if (/^av/.test(id) && !R) return;
      const e = this.ev && this.ev.id === id ? this.ev : null, si = e ? null : R ? R.S.get(id) : this.as && this.as.S.get(id) || SIT.get(id);
      if (!e && (!si || hip2(si[1] - x, si[2] - y) > 50)) return;
      const D2 = TIPO[e ? e.k : si[0]];
      if (!D2) return;
      m = { id, D: D2, mv: e ? e.mv : D2.vida, v: 0, vu: e || /^a[sv]/.test(id) ? 86400 : Math.max(5, Math.round(D2.vu)), j: e || si && /^(gj|av)_/.test(si[0]) ? 2 : D2.j, av: R, x, y, a: 0, ac: 0, du: null, d: /* @__PURE__ */ new Map(), tu: t, tp: t };
      m.v = e ? e.v ?? m.mv : m.mv;
      m.mu = e && e.mu || 1;
      if (R && m.j === 2 && R.z === ULT) this.avCero(R);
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
    const D2 = Math.min(num2(d.d, 0, 1e7), m.v, tope, Math.max(0, tope * 9 - g.s));
    if (!(D2 > 0)) return;
    g.s += D2;
    m.v -= D2;
    m.tu = t;
    m.gol = 1;
    m.d.set(j.uid, (m.d.get(j.uid) || 0) + D2);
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
    const DD = m.j ? this.aporte(m) : m.d, com = !m.j || RAP.has(m.D.k), tot = [...DD.values()].reduce((a, b) => a + b, 0) || 1, R = /* @__PURE__ */ new Map(), pa = /* @__PURE__ */ new Map();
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
      } else R.set(j, s);
    }
    for (const [g, s] of pa) {
      const L2 = g.l.filter((o) => hip2(o.x - m.x, o.y - m.y) < VE2), mx = Math.max(...L2.map((o) => o.l)), ok = L2.length > 1 && L2.every((o) => o.l >= mx * 2 / 3);
      if (ok) for (const o of L2) R.set(o, s * (1 + 0.2 * (L2.length - 1)) / L2.length);
      else for (const o of L2) {
        const d = DD.get(o.uid);
        if (d) R.set(o, d / tot);
      }
    }
    let SH = null;
    const DD_ = DD;
    const TO = [], np = [...DD.values()].filter((d) => d / tot > 0.02).length || 1;
    for (const o of this.J.values()) if ((hip2(o.x - m.x, o.y - m.y) < VE2 + 6 || R.has(o)) && (o.av || null) === (m.av || null)) {
      const s = Math.min(1, (R.get(o) || 0) * (m.mu || 1)), mio = (DD.get(o.uid) || 0) / tot;
      const b = o === mej || !com && (mio > (m.j === 2 ? 4e-3 : 0.1) || m.av && hip2(o.x - m.x, o.y - m.y) < VE2) ? 1 : 0, w = s > 0 || b ? vence(o.E, m.D, s, b, this.x2(), this.ayuda(o), com ? 1 : suerte(mio, np)) : {};
      let c;
      if (!com && w.L && w.L.length) guardaP(o.E, m.D.n, w.L, t);
      if (w.L && (com || w.L.length)) {
        c = this.id++;
        if (com) SH = { id: c, q: { L: w.L, x: m.x, y: m.y, t, pub: t + 1e4, ok: new Set([...R.keys()].map((r) => r.uid).concat([...DD.keys()])), de: 0 } };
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
    const t = Date.now(), e = this.cita("ev", t), g = this.cita("ga", t), G = g.i < 0 ? null : grande(g.i);
    return { ev: [e.t, LUG[e.i] ? LUG[e.i].n : "", LUG[e.i] ? LUG[e.i].c : "", LUG[e.i] ? NIVEV[LUG[e.i].k] : 0], ga: [g.t, G ? G.jefe : "", G ? G.c : "", G ? G.nv : 0] };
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
      const D2 = DIF[ent3(d.d, 0, DIF.length - 1, -1)], di = ent3(d.d, 0, 9, -1), MN = this.env.PRUEBA && d.solo ? 1 : MINJ;
      if (!D2) return;
      if (j.av) return no("Ya estás en una aventura.");
      if (MN > 1 && !g) return no("Esta senda no se camina solo. Junta un grupo de " + MINJ + " a " + MAXJ + ".");
      const L2 = g ? g.l : [j];
      if (g && g.l[0] !== j) return no("Quien lidera el grupo es quien toca la puerta.");
      if (L2.length < MN) return no("Son " + L2.length + ". Hacen falta " + MINJ + " como mínimo.");
      if (L2.length > MAXJ) return no("Son " + L2.length + ". Entran " + MAXJ + " como máximo.");
      for (const q of L2) {
        if (q.av) return no(q.n + " ya está en una aventura.");
        if (q.l < D2.min) return no(q.n + " es nivel " + q.l + ". Esta senda pide " + D2.min + ".");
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
      const di = g.ap.d, D2 = DIF[di];
      g.ap = null;
      const mal = g.l.length < MINJ || g.l.length > MAXJ ? 1 : g.l.find((q) => q.av || q.l < D2.min || q.s === 2 || hip2(q.x - g.l[0].x, q.y - g.l[0].y) > 45);
      if (mal) {
        for (const q of g.l) this.manda(q, { t: "avn", m: mal === 1 ? "El grupo cambió. Tóquenla otra vez." : mal.n + " se alejó de la puerta.", x: 1 });
        return;
      }
      this.avEmpieza(g.l.slice(), di, t);
    }
  }
  avEmpieza(L2, d, t) {
    const id = this.id++ % 1e6, R = { id, d, z: 0, u: new Map(L2.map((q) => [q.uid, { n: q.n, f: 0 }])), n0: L2.length, S: /* @__PURE__ */ new Map(), vid: VIDAS, fin: t + DURAV, t0: t, P: /* @__PURE__ */ new Map(), ab: 0, fa: 0 };
    this.AV.set(id, R);
    for (const q of L2) q.av = R;
    this.avZona(R, 0);
  }
  avZona(R, z) {
    for (const k of R.S.keys()) this.M.delete(k);
    R.S.clear();
    R.z = z;
    R.ab = 0;
    R.fa = 0;
    const Z = ZONAS[z], K = QUIEN[z][R.d], n = R.n0;
    Z.mob.forEach((q, i) => {
      const c = Math.min(q.length, n <= 3 ? 1 + i % 2 : n === 4 ? 2 : 2 + (i % 3 === 0 ? 1 : 0));
      for (let k = 0; k < c; k++) R.S.set("av" + R.id + "_" + z + "_" + (i * 3 + k), [K[(i * 2 + k) % K.length], q[k][0], q[k][1]]);
    });
    R.S.set("av" + R.id + "_" + z + "_99", [claveJ(z, R.d), ...Z.jefe]);
    this.avTodos(R, 1);
  }
  avEst(R) {
    return { d: R.d, z: R.z, ab: R.ab, vid: R.vid, fin: R.fin, gan: R.gan || 0, l: [...R.S].map(([k, q]) => [k, ...q]) };
  }
  avTodos(R, va, x) {
    const o = { t: "avz", av: this.avEst(R), ...va ? { va: 1 } : {}, ...x };
    for (const j of this.J.values()) if (j.av === R) this.manda(j, o);
  }
  avVuelve(j) {
    for (const R of this.AV.values()) {
      const q = R.u.get(j.uid);
      if (q) {
        q.f = 0;
        j.av = R;
        this.manda(j, { t: "avz", av: this.avEst(R), va: 1 });
        return;
      }
    }
  }
  avSale(j, m) {
    const R = j.av;
    if (!R) return;
    R.u.delete(j.uid);
    j.av = null;
    for (const q of this.M.values()) if (q.av === R && q.du === j) this.hereda(q);
    this.manda(j, { t: "avz", av: null, sal: 1, m });
    this.avVacia(R);
  }
  avVacia(R) {
    if (R.u.size) return;
    for (const k of R.S.keys()) this.M.delete(k);
    this.AV.delete(R.id);
  }
  avCierra(R, m) {
    for (const j of [...this.J.values()]) if (j.av === R) this.avSale(j, m);
    R.u.clear();
    this.avVacia(R);
  }
  avSig(j, t) {
    const R = j.av;
    if (!R || !R.ab || j.s === 2) return;
    const P2 = ZONAS[R.z].portal;
    if (hip2(j.x - P2[0], j.y - P2[1]) > 5) return;
    if (R.z === ULT) return this.avSale(j);
    const L2 = [...this.J.values()].filter((q) => q.av === R), f = L2.filter((q) => q !== j && (q.s === 2 || hip2(q.x - P2[0], q.y - P2[1]) > 14));
    if (f.length && t - R.abT < 9e4) return this.manda(j, { t: "avn", m: "Falta que llegue" + (f.length > 1 ? "n " : " ") + f.map((q) => q.n).join(" y ") + "." });
    this.avZona(R, R.z + 1);
  }
  avMata(m, DD, tot) {
    const R = m.av;
    if (!R.S.delete(m.id)) return;
    this.M.delete(m.id);
    const pe = m.j === 2 ? R.z === ULT ? 2 : 1 : 0;
    if (pe) for (const [u, d] of DD) R.P.set(u, (R.P.get(u) || 0) + d / tot * pe);
    if (m.j === 2) {
      R.ab = 1;
      R.abT = Date.now();
      if (R.z === ULT) return this.avGana(R);
    } else if (/_[1-9]\d\d$/.test(m.id) && ![...R.S.keys()].some((k) => /_[1-9]\d\d$/.test(k))) {
      for (const q of this.M.values()) if (q.av === R && q.j === 2) q.inm = 0;
    }
    this.avTodos(R);
  }
  avCero(R, m) {
    if (m) m.inm = 0;
    if (!R.fa) return;
    R.fa = 0;
    for (const k of [...R.S.keys()]) if (/_[1-9]\d\d$/.test(k)) {
      R.S.delete(k);
      this.M.delete(k);
    }
    this.avTodos(R);
  }
  // el ultimo jefe se encierra y llama a los suyos
  avFase(m) {
    const R = m.av, k = R.fa;
    if (k >= FASES.length || m.v > m.mv * FASES[k]) return;
    R.fa = k + 1;
    m.v = Math.max(1, Math.round(m.mv * FASES[k]));
    m.inm = 1;
    const n = Math.max(2, GUAR[k] - Math.max(0, 5 - R.n0)), K = QUIEN[ULT][R.d];
    for (let i = 0; i < n; i++) {
      const a = i * 6.283 / n + 0.4;
      R.S.set("av" + R.id + "_" + R.z + "_" + (100 + (R.gk = ((R.gk || 0) + 1) % 900)), [K[i % K.length], +(m.x + Math.cos(a) * 3.6).toFixed(1), +(m.y + Math.sin(a) * 2.7).toFixed(1)]);
    }
    this.cerca(m.x, m.y, { t: "mu", id: m.id, du: m.du ? m.du.id : 0, v: m.v, mv: m.mv });
    this.avTodos(R, 0, { fa: 1 });
  }
  avGana(R) {
    const t = Date.now(), se = semAv(t), tt = [...R.P.values()].reduce((a, b) => a + b, 0) || 1, n = [...R.P.values()].filter((v) => v / tt > 0.02).length || 1;
    R.gan = 1;
    R.fin = Math.min(R.fin, t + 3 * 6e4);
    R.abT = 0;
    for (const [u] of R.u) {
      const p = (R.P.get(u) || 0) / tt;
      let L2 = null, ya = 0;
      const pj = this.J.get(u);
      if (p > 0.02 || pj && pj.av === R && hip2(pj.x - ZONAS[ULT].jefe[0], pj.y - ZONAS[ULT].jefe[1]) < 30) this.conE(u, (E2) => {
        const S = E2.avs || (E2.avs = []);
        if (S[R.d] === se) {
          ya = 1;
          return;
        }
        S[R.d] = se;
        E2.lo || (E2.lo = {});
        E2.lo.v = (E2.lo.v || 0) + 1;
        L2 = premioSenda(E2.v, R.d, suerte(p, n));
        guardaP(E2, SENDA, L2.map((q) => [...q]), t);
      });
      const j = this.J.get(u);
      if (j) this.manda(j, { t: "avg", d: R.d, p: +p.toFixed(3), L: L2, ya, min: Math.round((t - R.t0) / 6e4) });
    }
    this.avTodos(R);
    const N = [...R.u.values()].map((q) => q.n);
    for (const j of this.J.values()) if (!j.av) this.manda(j, { t: "c", k: "aviso", m: N.slice(0, -1).join(", ") + (N.length > 1 ? " y " : "") + N.at(-1) + " cerraron " + SENDA + " (" + DIF[R.d].n.toLowerCase() + ")." });
  }
  avCae(j) {
    const R = j.av;
    if (!R || R.gan) return;
    if (--R.vid < 0) return this.avCierra(R, "Se acabaron las vidas del grupo. La senda se cerró.");
    this.avTodos(R);
  }
  relojAv(t) {
    for (const R of [...this.AV.values()]) {
      if (t > R.fin) {
        this.avCierra(R, R.gan ? "" : "Se acabó el tiempo. La senda se cerró.");
        continue;
      }
      for (const [u, q] of R.u) if (q.f && t - q.f > 5 * 6e4) R.u.delete(u);
      this.avVacia(R);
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
    const vm = VID[o.v][0] + VID[o.v][1] * (o.l - 1), D2 = golpePJ(num2(d.d, 0, 1e6), j.v, j.l, o.v, o.l, vm);
    if ((c.s += D2) > 900 + j.l * 110) return;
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
    this.manda(o, { t: "g", de: j.id, n: j.n, d: Math.round(D2) });
    this.cerca(o.x, o.y, { t: "gv", de: j.id, a: o.id, d: Math.round(D2) }, o, 22);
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
