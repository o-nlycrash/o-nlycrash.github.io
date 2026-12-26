// Todas las runas: que hacen, quien las graba, cuanto cuestan, como se dibujan en la mochila y que dice su ficha (sin graficos: tambien lo usa el servidor).
// por: vocaciones que saben grabarlas. gm: mana al grabar, gn: cuantas salen de una piedra. cl: cajon del libro y de la tienda
export const CAJ=[['uno','A un enemigo'],['area','En área'],['suelo','Charcos y cercos'],['muro','Muros'],['cura','Curación'],['otra','Trucos']];
const FU=[1,.50,.14],VE=[.45,1,.35],RA=[.62,.55,1],HI=[.55,.85,1],TI=[.72,.55,.25],SA=[1,.84,.40];
export const LISTA=run=>[
 {id:'r_dardo',cl:'uno',n:'Runa de chispa',niv:4,ml:0,cd:2,alc:6,t:'uno',f:run(.9,11,1.7,22),por:[2,3,4],gm:60,gn:5},
 {id:'r_rayo',cl:'uno',n:'Runa de relámpago',niv:10,ml:2,cd:2,alc:6,t:'uno',f:run(1.2,14,2.2,28),por:[2,3],gm:120,gn:5},
 {id:'r_espina',cl:'uno',n:'Runa de colmillo de piedra',niv:10,ml:2,cd:2,alc:6,t:'uno',f:run(1.2,14,2.2,28),por:[2,3,4],gm:120,gn:5,fx:'r_dardo',ti:TI},
 {id:'r_caram',cl:'uno',n:'Runa de astilla helada',niv:14,ml:3,cd:2,alc:6,t:'uno',f:run(1.9,20,3.2,38),frena:2,por:[3],gm:160,gn:5,fx:'r_dardo',ti:HI},
 {id:'r_santa',cl:'uno',n:'Runa de lucero',niv:20,ml:3,cd:2,alc:6,t:'uno',f:run(2.6,30,4.4,56),por:[1],gm:200,gn:4,fx:'r_dardo',ti:SA},
 {id:'r_alma',cl:'uno',n:'Runa de quemadura negra',niv:16,ml:4,cd:2,alc:6,t:'uno',f:run(1.2,14,2,26),dot:[9,.42,'quema'],por:[2,3,4],gm:150,gn:3,fx:'r_fin',ti:[1,.42,.20]},
 {id:'r_fin',cl:'uno',n:'Runa del último aliento',niv:16,ml:4,cd:2,alc:6,t:'uno',f:run(4.6,62,7.6,108),por:[2,4],gm:260,gn:3},
 {id:'r_bola',cl:'area',n:'Runa de brasa',niv:12,ml:2,cd:2,alc:6,rad:1.35,t:'zona',f:run(1.7,22,3,42),por:[2],gm:150,gn:5,fx:'r_fuego'},
 {id:'r_fuego',cl:'area',n:'Runa de incendio',niv:14,ml:3,cd:2,alc:6,rad:2.3,t:'zona',f:run(1.5,23,2.7,43),por:[2],gm:180,gn:4},
 {id:'r_hielo',cl:'area',n:'Runa de alud',niv:14,ml:3,cd:2,alc:6,rad:2.3,t:'zona',f:run(1.4,20,2.5,38),frena:3,por:[3],gm:180,gn:4},
 {id:'r_piedra',cl:'area',n:'Runa de derrumbe',niv:18,ml:4,cd:2,alc:6,rad:2.3,t:'zona',f:run(1.5,23,2.7,43),por:[3],gm:180,gn:4,fx:'r_fuego',ti:TI},
 {id:'r_trueno',cl:'area',n:'Runa de tempestad',niv:18,ml:4,cd:2,alc:6,rad:2.3,t:'zona',f:run(1.5,23,2.7,43),por:[2],gm:180,gn:4,fx:'r_hielo',ti:[.72,.45,1]},
 {id:'r_explo',cl:'area',n:'Runa de reventón',niv:24,ml:6,cd:2,alc:6,rad:1.5,t:'zona',f:run(2.6,36,4.4,66),por:[2,3],gm:290,gn:6,fx:'r_fuego',ti:[1,.75,.3]},
 {id:'r_campo',cl:'suelo',n:'Runa de charco de fuego',niv:8,ml:1,cd:2,alc:6,rad:1.35,t:'zona',f:run(.7,8,1.2,15),campo:10,por:[2,3],gm:90,gn:3},
 {id:'r_campov',cl:'suelo',n:'Runa de charco de veneno',niv:8,ml:1,cd:2,alc:6,rad:1.35,t:'zona',f:run(.5,6,.9,11),campo:16,cf:'veneno',por:[2,3,4],gm:80,gn:3,fx:'r_campo',ti:VE},
 {id:'r_campoe',cl:'suelo',n:'Runa de charco de rayos',niv:11,ml:2,cd:2,alc:6,rad:1.35,t:'zona',f:run(1,11,1.7,21),campo:8,cf:'rayo',por:[2,3],gm:110,gn:3,fx:'r_campo',ti:RA},
 {id:'r_bombaf',cl:'suelo',n:'Runa de pozo de fuego',niv:17,ml:4,cd:2,alc:6,rad:2.1,t:'zona',f:run(.7,8,1.2,15),campo:10,forma:9,por:[2,3],gm:210,gn:2,fx:'r_campo'},
 {id:'r_bombav',cl:'suelo',n:'Runa de pozo de veneno',niv:16,ml:3,cd:2,alc:6,rad:2.1,t:'zona',f:run(.5,6,.9,11),campo:16,forma:9,cf:'veneno',por:[3],gm:190,gn:2,fx:'r_campo',ti:VE},
 {id:'r_bombae',cl:'suelo',n:'Runa de pozo de rayos',niv:26,ml:7,cd:2,alc:6,rad:2.1,t:'zona',f:run(1,11,1.7,21),campo:8,forma:9,cf:'rayo',por:[2],gm:290,gn:2,fx:'r_campo',ti:RA},
 {id:'r_cercof',cl:'suelo',n:'Runa de cerco de fuego',niv:22,ml:5,cd:2,alc:6,rad:2.3,t:'zona',f:run(.7,8,1.2,15),campo:12,forma:5,por:[2,3],gm:260,gn:4,fx:'r_campo'},
 {id:'r_cercov',cl:'suelo',n:'Runa de cerco de veneno',niv:19,ml:4,cd:2,alc:6,rad:2.3,t:'zona',f:run(.5,6,.9,11),campo:18,forma:5,cf:'veneno',por:[2,3],gm:220,gn:4,fx:'r_campo',ti:VE},
 {id:'r_cercoe',cl:'suelo',n:'Runa de cerco de rayos',niv:28,ml:7,cd:2,alc:6,rad:2.3,t:'zona',f:run(1,11,1.7,21),campo:10,forma:5,cf:'rayo',por:[2,3],gm:320,gn:4,fx:'r_campo',ti:RA},
 {id:'r_quita',cl:'suelo',n:'Runa de soplo',niv:9,ml:1,cd:2,t:'quita',que:'campo',x:'apaga los charcos y cercos que tengas cerca',por:[1,2,3],gm:60,gn:3},
 {id:'r_muro',cl:'muro',n:'Runa de cristal',niv:14,ml:3,cd:2,t:'muro',s:12,x:'levanta un muro de cristal frente a ti que nadie cruza',por:[2,4],gm:200,gn:3},
 {id:'r_maleza',cl:'muro',n:'Runa de zarzal',niv:18,ml:4,cd:2,t:'muro',s:20,hoja:1,x:'hace crecer un zarzal frente a ti que nadie cruza',por:[3],gm:220,gn:2},
 {id:'r_desint',cl:'muro',n:'Runa rompemuros',niv:14,ml:3,cd:2,t:'quita',que:'muro',x:'rompe el muro de cristal o el zarzal que tengas cerca',por:[1,2,3],gm:90,gn:3},
 {id:'r_anti',cl:'cura',n:'Runa de antídoto',niv:7,ml:0,cd:1,t:'cura',f:run(1,10,1.6,18),limpia:1,por:[3],gm:80,gn:2,fx:'r_vida',ti:VE},
 {id:'r_vida',cl:'cura',n:'Runa de alivio',niv:8,ml:1,cd:1,t:'cura',f:run(6,75,10.5,130),por:[3],gm:140,gn:2},
 {id:'r_vidas',cl:'cura',n:'Runa de milagro',niv:24,ml:4,cd:1,t:'cura',f:run(14,170,22,290),por:[3],gm:400,gn:1,fx:'r_vida',ti:[.5,.85,1]},
 {id:'r_para',cl:'otra',n:'Runa de grilletes',niv:20,ml:5,cd:6,alc:6,t:'uno',f:run(.2,1,.3,3),raiz:5,frena:9,por:[3,4],gm:260,gn:2},
 {id:'r_alza',cl:'otra',n:'Runa del sepulturero',niv:16,ml:4,cd:4,t:'cria',que:'alza',s:180,x:'levanta un esqueleto que pelea a tu lado',por:[2,3,4],gm:240,gn:1},
 {id:'r_sombra',cl:'otra',n:'Runa de sombra fiel',niv:12,ml:3,cd:4,t:'cria',que:'sombra',alc:6,s:180,x:'copia la sombra del monstruo que tienes enfrente y la pone de tu lado',por:[3,4],gm:180,gn:1},
 {id:'r_disfraz',cl:'otra',n:'Runa de disfraz',niv:15,ml:2,cd:4,t:'bufo',b:'disfraz',s:200,x:'te escondes dentro de un barril hasta que ataques',por:[3],gm:200,gn:1}
].map(q=>({...q,runa:1,mana:0}));
export const PRECIO={r_dardo:14,r_rayo:24,r_espina:24,r_caram:36,r_santa:46,r_alma:58,r_fin:120,r_bola:36,r_fuego:52,r_hielo:52,r_piedra:52,r_trueno:52,r_explo:75,r_campo:32,r_campov:26,r_campoe:42,r_bombaf:95,r_bombav:78,r_bombae:125,r_cercof:72,r_cercov:58,r_cercoe:96,r_quita:18,r_muro:85,r_maleza:110,r_desint:30,r_anti:40,r_vida:90,r_vidas:210,r_para:150,r_alza:190,r_sombra:120,r_disfraz:90};
// [piedra, borde, dibujo]. b: gota, f: llama, r: rayito; se repiten para charco (1), pozo (varios) y cerco (fila)
const LL=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-7c1 3 5 5 5 9a5 5 0 0 1-10 0c0-3 2-3 2-6 1 1 2 2 2 3 1-2 1-4 1-6z" fill="#ffb02a" stroke="#ff5a1c" stroke-width="1.6"/>`, GO=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-7c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z" fill="#9cf05a" stroke="#3f8a1c" stroke-width="1.6"/>`, RY=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M2-8l-6 9h4l-2 7 7-10h-4z" fill="#efe9ff" stroke="#7a5cff" stroke-width="1.4"/>`;
const CH='<ellipse cx="20" cy="27" rx="9" ry="3" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/>', uno=f=>CH+f(20,19,1.35), pozo=f=>f(14,15,.8)+f(26,15,.8)+f(20,20,.9)+f(14,26,.8)+f(26,26,.8), cerco=f=>'<path d="M9 28h22" stroke="#fff" stroke-opacity=".5" stroke-width="1.8"/>'+f(12,20,.95)+f(20,20,.95)+f(28,20,.95);
const PF=['#7a4636','#98604a'],PV=['#47602f','#66824a'],PE=['#4c4680','#6b63a6'];
export const DIB={
 r_dardo:['#6f7680','#8c949e','<path d="M13 28L26 13M26 13l-7 1M26 13l-1 7" stroke="#c9b4ff" stroke-width="2.800" fill="none"/>'],
 r_rayo:['#565f86','#737da6','<path d="M23 11l-8 10h6l-3 8 8-11h-6z" fill="#dfe6ff" stroke="#8fa0ff" stroke-width="1.400"/>'],
 r_espina:['#6a5638','#8a7450','<path d="M20 10l5 18H15z" fill="#d9b67a" stroke="#4a3818" stroke-width="1.6"/><path d="M13 20l3 8h-6zM27 20l3 8h-6z" fill="#b98f55" stroke="#4a3818" stroke-width="1.4"/>'],
 r_caram:['#4d7390','#6a93b2','<path d="M20 9l4 9-4 13-4-13z" fill="#e6f8ff" stroke="#3f7fb0" stroke-width="1.6"/><path d="M12 15l3 5-3 6M28 15l-3 5 3 6" stroke="#bfe6ff" stroke-width="1.8" fill="none"/>'],
 r_santa:['#7a6a3a','#a08c52','<path d="M20 10l2.500 7.500L30 20l-7.500 2.500L20 30l-2.500-7.500L10 20l7.500-2.500z" fill="#ffe9a0" stroke="#c98a1c" stroke-width="1.400"/>'],
 r_alma:['#3a2230','#5a3648','<path d="M20 9c1 5 7 7 7 13a7 7 0 0 1-14 0c0-4 3-4 3-8 2 1 3 3 3 5 1-3 1-6 1-10z" fill="#2a0d18" stroke="#ff6a2c" stroke-width="2"/><circle cx="20" cy="23" r="2.4" fill="#ffb04a" stroke="none"/>'],
 r_fin:['#3c3548','#564c66','<path d="M20 11c5 0 8 3 8 7.500 0 3-1 4-3 5.500v4H15v-4c-2-1.500-3-2.500-3-5.500C12 14 15 11 20 11z" fill="#d7c2ff" stroke="none"/><circle cx="16.500" cy="19" r="2.200" fill="#1c0a30" stroke="none"/><circle cx="23.500" cy="19" r="2.200" fill="#1c0a30" stroke="none"/>'],
 r_bola:['#84483a','#a55f4d','<circle cx="20" cy="20" r="5" fill="#ffb02a" stroke="#ff5a1c" stroke-width="2.400"/>'],
 r_fuego:['#84483a','#a55f4d','<circle cx="20" cy="20" r="7.500" fill="#ffb02a" stroke="#ff5a1c" stroke-width="2.600"/><circle cx="20" cy="20" r="2.600" fill="#fff3c0" stroke="none"/>'],
 r_hielo:['#4d7390','#6a93b2','<path d="M20 11v18M12 15.500l16 9M28 15.500l-16 9" stroke="#e6f8ff" stroke-width="2.800"/>'],
 r_piedra:['#6a5638','#8a7450','<path d="M13 14l5-2 3 4-4 4-5-2zM23 20l5 1 1 5-5 2-3-4z" fill="#d9b67a" stroke="#4a3818" stroke-width="1.400"/>'],
 r_trueno:['#574a7a','#74659c','<path d="M12 17c0-4 5-6 8-3 4-2 8 1 7 4H13zM18 20l-3 5h4l-2 5 6-7h-4l2-3z" fill="#d9c8ff" stroke="#5a3cff" stroke-width="1.200"/>'],
 r_explo:['#7a5a30','#a07a44','<path d="M20 10l2 6 6-3-3 6 6 2-6 2 3 6-6-3-2 6-2-6-6 3 3-6-6-2 6-2-3-6 6 3z" fill="#ffc84a" stroke="#ff5a1c" stroke-width="1.400"/>'],
 r_campo:[...PF,uno(LL)],r_campov:[...PV,uno(GO)],r_campoe:[...PE,uno(RY)],r_bombaf:[...PF,pozo(LL)],r_bombav:[...PV,pozo(GO)],r_bombae:[...PE,pozo(RY)],r_cercof:[...PF,cerco(LL)],r_cercov:[...PV,cerco(GO)],r_cercoe:[...PE,cerco(RY)],
 r_quita:['#7d8a8c','#9fadb0','<path d="M10 17h12a3 3 0 1 0-3-3M10 22h17a3 3 0 1 1-3 3M10 27h8" stroke="#f0fbff" stroke-width="2.4" fill="none"/>'],
 r_muro:['#4c5fa0','#6b80c4','<path d="M12 14h16v12H12zM12 20h16M20 14v6M16 20v6M24 20v6" fill="none" stroke="#cfe0ff" stroke-width="2.200"/>'],
 r_maleza:['#3f5a30','#5b7a46','<path d="M11 28c4-3 3-8 8-9s5-6 10-8M14 21l-4-3M19 19l-1-5M24 15l4 3M17 24l5 2" stroke="#a6e85a" stroke-width="2.6" fill="none"/>'],
 r_desint:['#6b6a6a','#8c8a8a','<path d="M11 14h18v12H11z" fill="none" stroke="#cfe0ff" stroke-width="2"/><path d="M21 10l-4 8 5 2-5 10" stroke="#ffb04a" stroke-width="2.8" fill="none"/>'],
 r_anti:['#4f6a4a','#6d8c66','<path d="M20 10c4 5 7 8 7 12a7 7 0 0 1-14 0c0-4 3-7 7-12z" fill="#9cf05a" stroke="#2f6a1c" stroke-width="1.6"/><path d="M16.500 22.500h7M20 19v7" stroke="#fff" stroke-width="2.4"/>'],
 r_vida:['#5f7a66','#7c9a83','<path d="M20 12v16M12 20h16" stroke="#9dffa6" stroke-width="4"/>'],
 r_vidas:['#3f6f7a','#5a919c','<path d="M20 11v18M11 20h18" stroke="#aef4ff" stroke-width="5"/>'],
 r_para:['#6b6a52','#89886c','<path d="M14 12v16M20 12v16M26 12v16M12 17h16M12 24h16" stroke="#e8e27a" stroke-width="2.200"/>'],
 r_alza:['#4a4a44','#686860','<path d="M20 10v16M13 16h14M12 29h16" stroke="#e8e2cc" stroke-width="3.2"/><path d="M14 29c1-3 11-3 12 0" fill="#8a7450" stroke="none"/>'],
 r_sombra:['#2e3448','#4a5270','<path d="M20 10c5 0 7 4 7 9 0 4 2 6 2 10-3-2-4 0-5 0s-2-2-4-2-3 2-4 2-2-2-5 0c0-4 2-6 2-10 0-5 2-9 7-9z" fill="#11131f" stroke="#5af0dc" stroke-width="1.6"/><circle cx="17.500" cy="18" r="1.500" fill="#5af0dc" stroke="none"/><circle cx="22.500" cy="18" r="1.500" fill="#5af0dc" stroke="none"/>'],
 r_disfraz:['#6a5238','#8a6e4c','<path d="M14 11h12c2 6 2 12 0 18H14c-2-6-2-12 0-18z" fill="#b98450" stroke="#4a2f18" stroke-width="1.6"/><path d="M13 16h14M13 24h14" stroke="#3a3a40" stroke-width="2.2"/>']};
export const FRASE_R={r_dardo:'La runa más barata: una chispa de energía para cualquiera.',r_rayo:'Un relámpago grueso y directo contra un enemigo.',r_espina:'Un colmillo de roca sale del suelo y lo atraviesa.',r_caram:'Una astilla de hielo que hiere y entorpece.',r_santa:'Un lucero que cae sobre un solo enemigo.',r_alma:'Una llama oscura que se le pega y lo sigue quemando.',r_fin:'La runa más temida contra un solo objetivo.',r_bola:'Una bola de brasas que revienta en poco espacio.',r_fuego:'Una gran explosión de fuego para limpiar grupos.',r_hielo:'Un alud que hiere y frena a todo el grupo.',r_piedra:'Una lluvia de piedras sobre el grupo.',r_trueno:'Una tormenta de rayos sobre el grupo.',r_explo:'Una explosión corta y muy fuerte.',
 r_campo:'Deja una hoguera en el suelo: quien la pise se quema.',r_campov:'Deja un charco verde que envenena mucho rato.',r_campoe:'Deja el suelo cargado de rayos. Dura poco, pero duele más.',r_bombaf:'Prende fuego a un cuadro grande de suelo.',r_bombav:'Encharca de veneno un cuadro grande de suelo.',r_bombae:'Carga de rayos un cuadro grande de suelo.',r_cercof:'Una fila de fuego que corta el paso.',r_cercov:'Una fila de veneno que corta el paso.',r_cercoe:'Una fila de rayos que corta el paso.',r_quita:'Un soplo y el suelo queda limpio.',
 r_muro:'Levanta un muro de cristal delante de ti que nadie puede cruzar.',r_maleza:'Un zarzal enorme crece en un instante. Dura más que el cristal.',r_desint:'El muro que te estorba se hace polvo.',r_anti:'Te saca el veneno al momento.',r_vida:'Cura en el acto aunque no te quede maná.',r_vidas:'La mejor curación que cabe en una piedra.',r_para:'Deja al enemigo clavado en el sitio, ideal para escapar o rodearlo.',
 r_alza:'La tierra se abre y alguien vuelve a ponerse de pie, esta vez de tu lado.',r_sombra:'Le robas la sombra a un monstruo y la sombra pelea por ti.',r_disfraz:'Nadie sospecha de un barril. Casi nadie.'};
