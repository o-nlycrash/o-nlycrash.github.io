// Las runas: ocho, todas de apoyo (v181). No compiten en daño con los poderes: cada una resuelve algo que ellos no hacen. Las usa cualquiera con el nivel; no gastan mana y cada una tiene su espera.
// por: vocaciones que saben grabarlas. gm: mana al grabar, gn: cuantas salen de una piedra. cl: cajon del libro y de la tienda
export const CAJ=[['frena','Para frenarlos'],['ayuda','Para ayudarte']];
const VE=[.45,1,.35];
// lo que hacen crece con el nivel y no con la magia, para que le sirvan igual a un caballero que a un mago
const PV=(a,b)=>h=>[a+b*h.n,(a+b*h.n)*1.3], VN=k=>h=>{const x=.2*Math.pow(Math.max(5,h.n),1.315)*k;return[x*.85,x*1.15]};
const VIVAS=[
 {id:'r_muro',te:'Un muro que nadie cruza, 14 segundos',cl:'frena',n:'Runa de cristal',niv:14,ml:0,cd:3,t:'muro',s:14,x:'levanta un muro de cristal frente a ti que nadie cruza',por:[2,3,4],gm:200,gn:3},
 {id:'r_campov',te:'Un charco de veneno que hiere a quien lo pise, 16 segundos',cl:'frena',n:'Runa de veneno',niv:10,ml:0,cd:12,alc:6,rad:2.1,t:'zona',f:VN(1),campo:16,forma:9,cf:'veneno',por:[3,4,6],gm:140,gn:3,fx:'r_campo',ti:VE},
 {id:'r_para',te:'El enemigo no puede moverse durante 5 segundos',cl:'frena',n:'Runa de grilletes',niv:20,ml:0,cd:16,alc:6,t:'uno',f:VN(.5),raiz:5,frena:9,por:[1,3,4],gm:260,gn:2},
 {id:'r_hielo',te:'Frena 6 segundos a todos los de una zona',cl:'frena',n:'Runa de alud',niv:16,ml:0,cd:12,alc:6,rad:2.6,t:'zona',f:VN(1.5),frena:6,por:[2,3],gm:180,gn:3},
 {id:'r_vida',te:'Cura a todo tu grupo cercano y te quita el veneno',cl:'ayuda',n:'Runa de alivio',niv:8,ml:0,cd:8,rad:4.5,t:'cura',f:PV(95,4.4),limpia:1,por:[0,1,3,5],gm:140,gn:2,fx:'alivio_'},
 {id:'r_quita',te:'Rompe el muro que tengas cerca y limpia el suelo',cl:'ayuda',n:'Runa de soplo',niv:12,ml:0,cd:3,t:'quita',que:'todo',x:'rompe el muro que tengas cerca y apaga los charcos del suelo',por:[0,1,2,5],gm:60,gn:3},
 {id:'r_alza',te:'Un esqueleto pelea a tu lado 3 minutos',cl:'ayuda',n:'Runa del sepulturero',niv:16,ml:0,cd:20,t:'cria',que:'alza',s:180,x:'levanta un esqueleto que pelea y aguanta golpes por ti',por:[2,4,6],gm:240,gn:1},
 {id:'r_disfraz',te:'Te escondes en un barril hasta que ataques',cl:'ayuda',n:'Runa de disfraz',niv:12,ml:0,cd:20,t:'bufo',b:'disfraz',s:200,x:'te escondes dentro de un barril hasta que ataques',por:[1,3,5],gm:200,gn:1}];
// las que habia antes: ya no se venden ni se usan. Quedan aqui por si alguna sigue en un puesto del mercado o en un cofre; al llegar a una mochila se vuelven oro
export const VIEJAS={r_dardo:["Runa de chispa",14],r_rayo:["Runa de relámpago",24],r_espina:["Runa de colmillo de piedra",24],r_caram:["Runa de astilla helada",36],r_santa:["Runa de lucero",46],r_alma:["Runa de quemadura negra",58],r_fin:["Runa del último aliento",120],r_bola:["Runa de brasa",36],r_fuego:["Runa de incendio",52],r_piedra:["Runa de derrumbe",52],r_trueno:["Runa de tempestad",52],r_explo:["Runa de reventón",75],r_campo:["Runa de charco de fuego",32],r_campoe:["Runa de charco de rayos",42],r_bombaf:["Runa de pozo de fuego",95],r_bombav:["Runa de pozo de veneno",78],r_bombae:["Runa de pozo de rayos",125],r_cercof:["Runa de cerco de fuego",72],r_cercov:["Runa de cerco de veneno",58],r_cercoe:["Runa de cerco de rayos",96],r_maleza:["Runa de zarzal",110],r_desint:["Runa rompemuros",30],r_anti:["Runa de antídoto",40],r_vidas:["Runa de milagro",210],r_sombra:["Runa de sombra fiel",120]};
export const LISTA=()=>VIVAS.map(q=>({...q,runa:1,mana:0}));
export const NOMR={...Object.fromEntries(VIVAS.map(q=>[q.id,q.n])),...Object.fromEntries(Object.entries(VIEJAS).map(([k,q])=>[k,q[0]]))};
export const PRECIO={r_muro:120,r_campov:120,r_para:220,r_hielo:130,r_vida:110,r_quita:40,r_alza:220,r_disfraz:100};
// cambia por oro lo viejo de una lista de objetos [clave, cantidad]. Devuelve cuanto fue
export const cambiaR=L=>{let t=0;if(Array.isArray(L))for(let i=L.length-1;i>=0;i--){const o=L[i];if(Array.isArray(o)&&Object.hasOwn(VIEJAS,o[0])){t+=VIEJAS[o[0]][1]*(o[1]|0);L.splice(i,1)}}return t};
// [piedra, borde, dibujo]. b: gota, f: llama, r: rayito; se repiten para charco (1), pozo (varios) y cerco (fila)
const LL=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-7c1 3 5 5 5 9a5 5 0 0 1-10 0c0-3 2-3 2-6 1 1 2 2 2 3 1-2 1-4 1-6z" fill="#ffb02a" stroke="#ff5a1c" stroke-width="1.6"/>`, GO=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-7c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z" fill="#9cf05a" stroke="#3f8a1c" stroke-width="1.6"/>`, RY=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M2-8l-6 9h4l-2 7 7-10h-4z" fill="#efe9ff" stroke="#7a5cff" stroke-width="1.4"/>`;
const CH='<ellipse cx="20" cy="27" rx="9" ry="3" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/>', uno=f=>CH+f(20,19,1.35), pozo=f=>f(14,15,.8)+f(26,15,.8)+f(20,20,.9)+f(14,26,.8)+f(26,26,.8), cerco=f=>'<path d="M9 28h22" stroke="#fff" stroke-opacity=".5" stroke-width="1.8"/>'+f(12,20,.95)+f(20,20,.95)+f(28,20,.95);
const PF=['#7a4636','#98604a'],PV_=['#47602f','#66824a'],PE=['#4c4680','#6b63a6'];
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
 r_campo:[...PF,uno(LL)],r_campov:[...PV_,uno(GO)],r_campoe:[...PE,uno(RY)],r_bombaf:[...PF,pozo(LL)],r_bombav:[...PV_,pozo(GO)],r_bombae:[...PE,pozo(RY)],r_cercof:[...PF,cerco(LL)],r_cercov:[...PV_,cerco(GO)],r_cercoe:[...PE,cerco(RY)],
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
export const FRASE_R={r_muro:'Levanta un muro delante de ti. Con dos o tres dejas a cualquiera encerrado.',r_campov:'Encharca el suelo de veneno. Mientras lo pisen, se les va la vida, sea cual sea tu nivel.',r_para:'Deja al enemigo clavado en el sitio, ideal para escapar o rodearlo.',r_hielo:'Un alud que hiere poco y frena a todo el grupo un buen rato.',r_vida:'Cura a todo tu grupo en el acto y le saca el veneno a quien la usa.',r_quita:'Un soplo: el muro que te estorba se hace polvo y el suelo queda limpio.',
 r_alza:'La tierra se abre y alguien vuelve a ponerse de pie, esta vez de tu lado.',r_disfraz:'Nadie sospecha de un barril. Casi nadie.'};
