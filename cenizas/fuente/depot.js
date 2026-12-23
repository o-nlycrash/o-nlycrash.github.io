// Ventana de los casilleros: cofre, almacen, bandeja y mercado. Todos los casilleros abren la misma boveda del personaje.
const $=i=>document.getElementById(i), T='#0b0d12';
const s=(b)=>`<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="${T}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
const frasco=(c,l)=>s(`<path d="M16 6h8v8l7 10a7 7 0 0 1-6 11H15a7 7 0 0 1-6-11l7-10z" fill="#8fa3ad"/><path d="M12.5 21h15l2.500 4a5.500 5.500 0 0 1-5 7.500H15A5.500 5.500 0 0 1 10 25z" fill="${c}" stroke="none"/><path d="M14 25q2 5 6 5" fill="none" stroke="${l}" stroke-width="2"/><rect x="15" y="4" width="10" height="5" rx="1" fill="#8a5a2c"/>`);
import {EQ,FAMI} from './objetos.js';
const espada=(a,b,g,m)=>s(`<path d="M31 4h5v5L18 27l-5-5z" fill="${a}"/><path d="M33 7L16 24" stroke="${b}" stroke-width="1.600"/><path d="M9 19l12 12" stroke-width="7"/><path d="M9 19l12 12" stroke="${g}" stroke-width="3.200"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="${m}" stroke-width="3"/>`);
const ballesta=(m,a,g)=>s(`<path d="M6 34L30 10" stroke-width="8"/><path d="M6 34L30 10" stroke="${m}" stroke-width="4.500"/><path d="M14 5c10-1 20 9 21 21" fill="none" stroke-width="7"/><path d="M14 5c10-1 20 9 21 21" fill="none" stroke="${a}" stroke-width="3.600"/><path d="M14 5L35 26" stroke="#d8cba8" stroke-width="1.400"/><path d="M36 4l-3 9-6-6z" fill="${g}"/>`);
const baston=(m,o,b,x='')=>s(`<path d="M7 35L25 15" stroke-width="7"/><path d="M7 35L25 15" stroke="${m}" stroke-width="3.400"/>${x}<circle cx="28" cy="11" r="7" fill="${o}"/><circle cx="26" cy="9" r="2.400" fill="${b}" stroke="none"/>`);
const escudo=(c,b,m)=>s(`<path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="${c}"/><path d="M20 5v30M8 18h24" stroke="${b}" stroke-width="2.600"/><circle cx="20" cy="18" r="4.600" fill="${m}"/>`);
const yelmo=(c,l,x='')=>s(`<path d="M7 27V18C7 9 13 5 20 5s13 4 13 13v9l-5 6V22H12v11z" fill="${c}"/><path d="M20 5v17M7 21h26" stroke="${l}" stroke-width="2.200"/>${x}`);
const torso=(c,l,x='')=>s(`<path d="M12 5l8 4 8-4 7 7-5 6v17H10V18l-5-6z" fill="${c}"/><path d="M20 9v26M10 24h20" stroke="${l}" stroke-width="2.200"/>${x}`);
const botas=(c,l)=>s(`<path d="M9 6h9v17l7 5c5 1 8 2 8 6H9z" fill="${c}"/><path d="M9 12h9M9 30h23" stroke="${l}" stroke-width="2.400"/>`);
const grande=(c,l)=>s(`<path d="M15 5h10v7l9 11a9 9 0 0 1-7 13H13A9 9 0 0 1 6 23l9-11z" fill="#8fa3ad"/><path d="M10 20h20l3 5a7 7 0 0 1-6 9H13a7 7 0 0 1-6-9z" fill="${c}" stroke="none"/><path d="M12 25q2 6 7 6" fill="none" stroke="${l}" stroke-width="2.200"/><path d="M14 3h12v6H14z" fill="#c8902c"/>`);
const runa=(c,l,x)=>s(`<path d="M9 6l14-2 10 6 2 16-9 10-15-1-6-11z" fill="${c}"/><path d="M9 6l14-2 10 6-9 1-12 3-7 11z" fill="${l}" stroke="none"/><path d="M9 6l14-2 10 6 2 16-9 10-15-1-6-11z" fill="none"/>${x}`);
export const OBJ={
 espada:{n:'Espada corta',i:s('<path d="M31 5l4 0 0 4L18 26l-4-4z" fill="#a9b6bf"/><path d="M33 7L17 23" stroke="#e3ebef" stroke-width="1.500"/><path d="M10 20l10 10" stroke-width="7"/><path d="M10 20l10 10" stroke="#b98a35" stroke-width="3"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="#7a4722" stroke-width="3"/>')},
 escudo:{n:'Escudo de roble',i:s('<path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="#8a5427"/><path d="M20 4v32M7.500 19h25" stroke="#4c2c14" stroke-width="2"/><path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="none"/><circle cx="20" cy="18" r="5" fill="#9aa7b0"/>')},
 casco:{n:'Casco de hierro',i:s('<path d="M7 27V18C7 9 13 5 20 5s13 4 13 13v9l-5 6V22H12v11z" fill="#7d8a94"/><path d="M20 5v17M7 21h26" stroke="#4d5861" stroke-width="2.200"/>')},
 vida:{n:'Poción de vida',m:1,i:frasco('#c3352b','#ff9c86')},
 mana:{n:'Poción de maná',m:1,i:frasco('#2f5fc4','#9cc0ff')},
 oro:{n:'Moneda de oro',m:1,i:s('<ellipse cx="14" cy="28" rx="9" ry="5" fill="#c8902c"/><ellipse cx="14" cy="24" rx="9" ry="5" fill="#e8b545"/><ellipse cx="27" cy="25" rx="8" ry="4.500" fill="#c8902c"/><ellipse cx="27" cy="21" rx="8" ry="4.500" fill="#e8b545"/><ellipse cx="19" cy="15" rx="8" ry="4.500" fill="#f4cc66"/>')},
 flecha:{n:'Flecha',m:1,i:s('<path d="M8 32L29 11" stroke-width="6"/><path d="M8 32L29 11" stroke="#9a6733" stroke-width="2.600"/><path d="M34 6l-3 11-8-8z" fill="#a9b6bf"/><path d="M6 28l6-1 1 7-6 1z" fill="#c0463a"/>')},
 calabaza:{n:'Calabaza',m:1,i:s('<ellipse cx="12.500" cy="24" rx="8" ry="9" fill="#c96a1e"/><ellipse cx="27.500" cy="24" rx="8" ry="9" fill="#c96a1e"/><ellipse cx="20" cy="24" rx="7.500" ry="10" fill="#e58a33"/><path d="M20 14c0-4 2-6 5-7" stroke-width="6"/><path d="M20 14c0-4 2-6 5-7" stroke="#5f7a35" stroke-width="2.600"/>')},
 larga:{n:'Espada larga',i:espada('#b9c8d4','#f2f8fb','#d0a040','#5a3a80')},vigia:{n:'Hoja del vigía',i:espada('#7fa6d8','#dcecff','#e6c25a','#2c4a7a')},negra:{n:'Hoja negra',i:espada('#3a3d4c','#ff6a4a','#b03a2a','#20222c')},
 ballesta:{n:'Ballesta ligera',i:ballesta('#8a5a2c','#a9b6bf','#cfd8de')},caza:{n:'Ballesta de caza',i:ballesta('#6b4522','#c39a4a','#e9eef2')},asedio:{n:'Ballesta de asedio',i:ballesta('#3c4a66','#8fb4e0','#e9f4ff')},real:{n:'Ballesta real',i:ballesta('#7a2a2a','#f0c850','#fff2c0')},
 brasa:{n:'Bastón de brasas',i:baston('#8a5a2c','#f0741c','#ffe08a')},ascua:{n:'Bastón de ascuas',i:baston('#5a3a22','#ff5a2a','#ffd45e','<path d="M20 12l-4-5M27 20l6 3" stroke="#d0a040" stroke-width="3"/>')},igneo:{n:'Bastón ígneo',i:baston('#4a2a4a','#e02a1a','#ffb05a','<path d="M19 13l-5-7M26 21l8 4" stroke="#e6c25a" stroke-width="3.400"/>')},volcan:{n:'Cetro del volcán',i:baston('#25232c','#ffb01c','#fff6cf','<path d="M18 14l-7-7M26 22l9 6" stroke="#c0301a" stroke-width="4"/>')},
 rama:{n:'Rama helada',i:baston('#6b4a2a','#7cc8f2','#f2fcff')},escarcha:{n:'Rama de escarcha',i:baston('#4a5a3a','#5cb4e8','#eafaff','<path d="M20 12l-5-3M27 20l4 5" stroke="#7fae5a" stroke-width="3"/>')},glaciar:{n:'Báculo del glaciar',i:baston('#3a5a6a','#3aa0f0','#ffffff','<path d="M19 13l-5-7M26 21l8 4" stroke="#bfeaff" stroke-width="3.400"/>')},invernal:{n:'Báculo invernal',i:baston('#e4eef4','#8a7cf2','#ffffff','<path d="M18 14l-7-7M26 22l9 6" stroke="#7fd8ff" stroke-width="4"/>')},
 eshierro:{n:'Escudo de hierro',i:escudo('#6f7f8c','#3f4a54','#d0a040')},estorre:{n:'Escudo de la torre',i:escudo('#2f4f8c','#d9b04a','#f2e2a0')},
 gorro:{n:'Gorro de cuero',i:yelmo('#8a5a34','#573619')},capucha:{n:'Capucha encantada',i:yelmo('#4a3a78','#b48cf0','<circle cx="20" cy="13" r="3" fill="#7ff0ff"/>')},yelmo:{n:'Yelmo de la guardia',i:yelmo('#9fb0bd','#d0a040')},yelmoG:{n:'Yelmo del Guardián',i:yelmo('#2f3f46','#7fae90','<path d="M8 14L2 5l9 4M32 14l6-9-9 4" fill="#c9bfa0"/><path d="M13 24h5M22 24h5" stroke="#7ff0ff" stroke-width="3"/>')},
 cuero:{n:'Coraza de cuero',i:torso('#8a5a34','#573619')},malla:{n:'Cota de malla',i:torso('#8896a2','#55626e','<path d="M13 15l3 3 3-3 3 3 3-3" stroke="#cfd8de" stroke-width="1.600" fill="none"/>')},tunica:{n:'Túnica encantada',i:torso('#4a3a78','#b48cf0')},placas:{n:'Armadura de placas',i:torso('#b4c2cd','#d0a040')},manto:{n:'Manto arcano',i:torso('#7a2438','#f0c850','<circle cx="20" cy="15" r="3" fill="#7ff0ff"/>')},
 botas:{n:'Botas de cuero',i:botas('#8a5a34','#573619')},grebas:{n:'Grebas de hierro',i:botas('#7d8a94','#3f4a54')},viento:{n:'Botas del viento',i:botas('#3f8a6a','#c9f7d8')},
 vidaG:{n:'Poción grande de vida',m:1,i:grande('#d8261c','#ffb0a0')},manaG:{n:'Poción grande de maná',m:1,i:grande('#2450c8','#a8c8ff')},
 cola:{n:'Cola de rata',m:1,i:s('<path d="M5 31c8 5 13-2 11-9s2-14 10-13 8 10 2 11" stroke-width="8" fill="none"/><path d="M5 31c8 5 13-2 11-9s2-14 10-13 8 10 2 11" stroke="#d98a86" stroke-width="4" fill="none"/>')},
 hueso:{n:'Hueso viejo',m:1,i:s('<path d="M11 24L24 11a5 5 0 1 1 6-1 5 5 0 1 1-1 6L16 29a5 5 0 1 1-6 1 5 5 0 1 1 1-6z" fill="#e4d9bb"/><path d="M15 25L25 15" stroke="#b5a884" stroke-width="2"/>')},
 oxidada:{n:'Espada oxidada',i:s('<path d="M31 5l4 0 0 4L18 26l-4-4z" fill="#9a6a45"/><path d="M33 7L17 23" stroke="#c79a6c" stroke-width="1.500"/><path d="M10 20l10 10" stroke-width="7"/><path d="M10 20l10 10" stroke="#6b5a45" stroke-width="3"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="#4d3423" stroke-width="3"/>')},
 sello:{n:'Sello del Guardián',i:s('<circle cx="20" cy="20" r="14" fill="#2c5f6b"/><circle cx="20" cy="20" r="9" fill="#123139"/><path d="M20 12v16M14 16l12 8M26 16l-12 8" stroke="#7ff0ff" stroke-width="2.400"/>')},
 ascuaV:{n:'Ascua viva',m:1,i:s('<path d="M20 4c3 7 12 10 12 20a12 11 0 0 1-24 0c0-7 5-9 6-14 3 2 4 4 4 7 3-4 3-8 2-13z" fill="#e8541c"/><path d="M20 18c2 5 6 6 6 11a6 6 0 0 1-12 0c0-5 4-6 6-11z" fill="#ffd45e" stroke="none"/><path d="M9 34h22" stroke="#4a2a22" stroke-width="4"/>')},
 placaN:{n:'Placa ennegrecida',m:1,i:s('<path d="M8 8l12-4 12 4 2 14-14 14L6 22z" fill="#3c3a44"/><path d="M13 12l6 8-3 5 6 6M27 11l-4 7" stroke="#ff7a2a" stroke-width="2.400" fill="none"/>')},
 corona:{n:'Fragmento de corona',m:1,i:s('<path d="M5 30l3-20 7 9 4-15 5 14 8-8 1 20z" fill="#2c2a33"/><path d="M7 27h25" stroke="#d0a040" stroke-width="3.200"/><circle cx="19" cy="22" r="3" fill="#ff5a2a"/>')},
 coronaC:{n:'Corona de cenizas',i:s('<path d="M5 31l1-20 7 8 3-15 4 12 4-12 3 15 7-8 1 20z" fill="#25232c"/><path d="M6 28h28" stroke="#ff7a2a" stroke-width="3.600"/><circle cx="20" cy="22" r="3.400" fill="#ffd45e"/>')},
 runaB:{n:'Piedra rúnica',m:1,i:runa('#8d949c','#a9b1b8','')},
 r_dardo:{n:'Runa de dardo',m:1,i:runa('#6f7680','#8c949e','<path d="M13 28L26 13M26 13l-7 1M26 13l-1 7" stroke="#c9b4ff" stroke-width="2.800" fill="none"/>')},r_vida:{n:'Runa de sanación',m:1,i:runa('#5f7a66','#7c9a83','<path d="M20 12v16M12 20h16" stroke="#9dffa6" stroke-width="4"/>')},
 r_campo:{n:'Runa de campo ígneo',m:1,i:runa('#7a5a4c','#987261','<path d="M11 28h18M14 25c-1-4 3-5 2-9M20 25c-1-5 4-6 2-12M26 25c0-3 2-4 1-7" stroke="#ffb04a" stroke-width="2.600" fill="none"/>')},r_rayo:{n:'Runa de rayo',m:1,i:runa('#565f86','#737da6','<path d="M23 11l-8 10h6l-3 8 8-11h-6z" fill="#dfe6ff" stroke="#8fa0ff" stroke-width="1.400"/>')},
 r_para:{n:'Runa de parálisis',m:1,i:runa('#6b6a52','#89886c','<path d="M14 12v16M20 12v16M26 12v16M12 17h16M12 24h16" stroke="#e8e27a" stroke-width="2.200"/>')},r_fuego:{n:'Runa de gran fuego',m:1,i:runa('#84483a','#a55f4d','<circle cx="20" cy="20" r="7.500" fill="#ffb02a" stroke="#ff5a1c" stroke-width="2.600"/><circle cx="20" cy="20" r="2.600" fill="#fff3c0" stroke="none"/>')},
 r_espina:{n:'Runa de espinas',m:1,i:runa('#4d6a3a','#6b8a52','<path d="M13 28L26 13M26 13l-7 1M26 13l-1 7M15 18l5 4M19 27l1-6" stroke="#b6ff7a" stroke-width="2.600" fill="none"/>')},r_piedra:{n:'Runa de lluvia de piedras',m:1,i:runa('#6a5638','#8a7450','<path d="M13 14l5-2 3 4-4 4-5-2zM23 20l5 1 1 5-5 2-3-4z" fill="#d9b67a" stroke="#4a3818" stroke-width="1.400"/>')},
 r_trueno:{n:'Runa de tormenta',m:1,i:runa('#574a7a','#74659c','<path d="M12 17c0-4 5-6 8-3 4-2 8 1 7 4H13zM18 20l-3 5h4l-2 5 6-7h-4l2-3z" fill="#d9c8ff" stroke="#5a3cff" stroke-width="1.200"/>')},r_santa:{n:'Runa sagrada',m:1,i:runa('#7a6a3a','#a08c52','<path d="M20 10l2.500 7.500L30 20l-7.500 2.500L20 30l-2.500-7.500L10 20l7.500-2.500z" fill="#ffe9a0" stroke="#c98a1c" stroke-width="1.400"/>')},
 r_explo:{n:'Runa de explosión',m:1,i:runa('#7a5a30','#a07a44','<path d="M20 10l2 6 6-3-3 6 6 2-6 2 3 6-6-3-2 6-2-6-6 3 3-6-6-2 6-2-3-6 6 3z" fill="#ffc84a" stroke="#ff5a1c" stroke-width="1.400"/>')},r_vidas:{n:'Runa de sanación suprema',m:1,i:runa('#3f6f7a','#5a919c','<path d="M20 11v18M11 20h18" stroke="#aef4ff" stroke-width="5"/>')},
 r_hielo:{n:'Runa de avalancha',m:1,i:runa('#4d7390','#6a93b2','<path d="M20 11v18M12 15.500l16 9M28 15.500l-16 9" stroke="#e6f8ff" stroke-width="2.800"/>')},r_muro:{n:'Runa de muro',m:1,i:runa('#4c5fa0','#6b80c4','<path d="M12 14h16v12H12zM12 20h16M20 14v6M16 20v6M24 20v6" fill="none" stroke="#cfe0ff" stroke-width="2.200"/>')},
 r_fin:{n:'Runa del último aliento',m:1,i:runa('#3c3548','#564c66','<path d="M20 11c5 0 8 3 8 7.500 0 3-1 4-3 5.500v4H15v-4c-2-1.500-3-2.500-3-5.500C12 14 15 11 20 11z" fill="#d7c2ff" stroke="none"/><circle cx="16.500" cy="19" r="2.200" fill="#1c0a30" stroke="none"/><circle cx="23.500" cy="19" r="2.200" fill="#1c0a30" stroke="none"/>')},
 filoS:{n:'Filo del sepulcro',i:espada('#5f9a86','#baffee','#3f4a54','#20222c')},huesosB:{n:'Ballesta de huesos',i:ballesta('#5a7a6c','#e4d9bb','#7ff0ff')},cetroS:{n:'Cetro espectral',i:baston('#33363f','#5fe8ff','#f2ffff','<path d="M19 13l-5-7M26 21l8 4" stroke="#7fae90" stroke-width="3.400"/>')},baculoS:{n:'Báculo del sepulcro',i:baston('#5c626e','#8cf0d8','#ffffff','<path d="M18 14l-7-5M26 22l5 7" stroke="#7fae90" stroke-width="3.400"/>')},
 eszarza:{n:'Escudo de zarza',i:escudo('#4a6a34','#6b4a2a','#ff8a2a')},cornam:{n:'Cornamenta maldita',i:yelmo('#5a4326','#7fd05a','<path d="M9 14L4 3l4 3 1-4 5 9M31 14l5-11-4 3-1-4-5 9" fill="#c9bfa0"/><path d="M13 24h5M22 24h5" stroke="#ff8a2a" stroke-width="3"/>')},
 corazaM:{n:'Coraza de la marea',i:torso('#2c6a78','#8fe8ff','<circle cx="20" cy="15" r="3" fill="#f2fcff"/>')},tunicaM:{n:'Túnica de la marea',i:torso('#1f4a6a','#5fd0f0','<path d="M13 28q3-4 7 0t7 0" stroke="#bfeaff" stroke-width="2" fill="none"/>')},
 filoC:{n:'Filo de las cenizas',i:espada('#2c2a33','#ffb02a','#e8541c','#5a1410')},infiernoB:{n:'Ballesta del infierno',i:ballesta('#2c2a33','#ff7a2a','#ffd45e')},cetroC:{n:'Cetro de las cenizas',i:baston('#6a1a14','#ff8a1c','#fff6cf','<path d="M18 14l-7-7M26 22l9 6" stroke="#f0c850" stroke-width="4"/>')},baculoC:{n:'Báculo de las cenizas',i:baston('#2c2a33','#ffb01c','#fff6cf','<path d="M20 12l-6-4M27 20l5 6" stroke="#c0301a" stroke-width="3.600"/>')},
 piel:{n:'Piel de lobo',m:1,i:s('<path d="M8 7l7 4h10l7-4 1 9-4 5 4 9-7 6-6-4-6 4-7-6 4-9-4-5z" fill="#6f737c"/><path d="M14 14l6 3 6-3M15 24l5 2 5-2" stroke="#a9aeb8" stroke-width="2.200" fill="none"/>')},
 colmillo:{n:'Colmillo',m:1,i:s('<path d="M10 6c8 1 20 8 22 28C20 32 9 22 10 6z" fill="#e8dfc4"/><path d="M14 11c2 9 8 16 14 19" stroke="#b9ad88" stroke-width="2.200" fill="none"/>')},
 seda:{n:'Seda de araña',m:1,i:s('<ellipse cx="20" cy="21" rx="11" ry="14" fill="#cfd6dc"/><path d="M10 16c6 4 14 4 20 0M9 23c7 4 15 4 22 0M14 9c4 3 8 3 12 0" stroke="#8c98a4" stroke-width="2" fill="none"/>')},
 corazonB:{n:'Corazón del bosque',m:1,i:s('<path d="M20 35C7 26 5 18 8 12c3-5 10-5 12 1 2-6 9-6 12-1 3 6 1 14-12 23z" fill="#5a4326"/><path d="M20 30c-6-5-8-9-6-12 2-2 5-1 6 2 1-3 4-4 6-2 2 3 0 7-6 12z" fill="#ff8a2a" stroke="none"/><path d="M20 13c0-4 3-7 7-8" stroke="#7fd05a" stroke-width="3" fill="none"/>')},
 mantoB:{n:'Manto del bosque',i:torso('#3f5a34','#d0a040','<path d="M20 12c5 0 7 3 7 7-5 0-7-3-7-7z" fill="#8fe06a"/>')},
 perla:{n:'Perla negra',m:1,i:s('<path d="M4 24c4-10 28-10 32 0-4 10-28 10-32 0z" fill="#8f8574"/><path d="M8 24c4-6 20-6 24 0" stroke="#d8cdb4" stroke-width="2" fill="none"/><circle cx="20" cy="19" r="8.500" fill="#2c3040"/><circle cx="17" cy="16" r="2.600" fill="#a9b8e0" stroke="none"/>')},
 ron:{n:'Ron de contrabando',m:1,i:s('<path d="M16 5h8v8c5 2 7 5 7 9v12H9V22c0-4 2-7 7-9z" fill="#6b3a1a"/><path d="M12 21h16v9H12z" fill="#e0cfa0"/><path d="M16 25h8" stroke="#8a2a20" stroke-width="2.600"/><rect x="16" y="3" width="8" height="5" rx="1" fill="#c79a5a"/>')},
 escama:{n:'Escama abisal',m:1,i:s('<path d="M20 4c9 5 14 13 13 22-4 7-9 10-13 10S11 33 7 26C6 17 11 9 20 4z" fill="#1f5c66"/><path d="M20 9c5 4 8 9 8 16M20 9c-5 4-8 9-8 16M20 9v24" stroke="#6fe0e8" stroke-width="2" fill="none"/>')},
 botasM:{n:'Botas de la marea',i:botas('#1f5c66','#7ff0ff')},
 carta:{n:'Carta de bienvenida',txt:'Bienvenido a Cenizas. Este casillero es tuyo: lo que guardes aquí estará en todos los depósitos del reino. — El banquero',i:s('<path d="M5 10h30v21H5z" fill="#d9c8a0"/><path d="M5 10l15 12 15-12" fill="none"/><circle cx="20" cy="24" r="4.500" fill="#a8302a"/>')}
};
for(const f of FAMI){const[a,b,g,m]=f.c,gema=`<circle cx="20" cy="15" r="3.400" fill="${g}"/>`,o=(k,n,ic)=>{OBJ[k+'_'+f.q]={n,i:ic}},pl=/^de/.test(f.n)?f.n:f.n+'s';
 o('esp','Espada '+f.n,espada(a,b,g,m));o('bal','Ballesta '+f.n,ballesta(m,a,g));o('cet','Cetro '+f.m,baston(m,g,b,`<path d="M20 13l-6-5M26 20l6 5" stroke="${a}" stroke-width="3.200"/>`));o('bac','Báculo '+f.m,baston(m,a,b,`<path d="M19 14c-6 0-8-4-8-8M26 21c0 6 4 8 8 8" stroke="${g}" stroke-width="2.800" fill="none"/>`));
 o('esc','Escudo '+f.m,escudo(a,b,g));o('yel','Yelmo '+f.m,yelmo(a,b,`<path d="M20 5l-3-4h6z" fill="${g}"/>`));o('cap','Capucha '+f.n,yelmo(m,g,`<circle cx="20" cy="13" r="2.800" fill="${b}"/>`));o('cor','Coraza '+f.n,torso(a,b,gema));o('tun','Túnica '+f.n,torso(m,g,`<circle cx="20" cy="15" r="3" fill="${b}"/>`));o('bot','Botas '+pl,botas(a,g))}
const LIM={moch:16,cofre:40,alm:40,band:20}, LL='cenizas-deposito-1'+(globalThis.CZ?CZ.suf:'');
const nuevo=()=>({moch:[['gorro',1],['vida',12],['mana',8],['oro',150],['flecha',60],['calabaza',3]],cofre:[],alm:[],band:[['carta',1]]});
const valido=d=>d&&Object.keys(LIM).every(k=>Array.isArray(d[k])&&d[k].length<=LIM[k]&&d[k].every(o=>Array.isArray(o)&&Object.hasOwn(OBJ,o[0])&&Number.isInteger(o[1])&&o[1]>0));
let D; try{D=JSON.parse(localStorage.getItem(LL))}catch(e){} if(!valido(D))D=nuevo();
if(!(Number.isFinite(D.banco)&&D.banco>=0))D.banco=0; D.banco=Math.floor(D.banco);
const guarda=()=>{try{localStorage.setItem(LL,JSON.stringify(D))}catch(e){}};
const TAB={cofre:['Cofre','Guarda de todo'],alm:['Almacén','Solo lo que se apila'],band:['Bandeja','Cartas, paquetes y compras'],merc:['Mercado','Comprar y vender']};
let tab='cofre',abierta=false;
const di=t=>{$('dmsg').textContent=t};
export function mueve(de,a,ix){
  const o=D[de]&&D[de][ix]; if(!o)return false; const O=OBJ[o[0]];
  if(a==='alm'&&!O.m){di(O.n+' no se apila: va en el Cofre.');return false}
  if(a==='band'||a==='merc'){di(a==='band'?'En la Bandeja solo recibes. Guarda en Cofre o Almacén.':'El mercado abre con el modo online.');return false}
  const ya=O.m&&D[a].find(q=>q[0]===o[0]); if(!ya&&D[a].length>=LIM[a]){di(a==='moch'?'Tu mochila está llena.':'No queda espacio.');return false}
  D[de].splice(ix,1); if(ya)ya[1]+=o[1];else D[a].push(o); guarda(); di(O.txt&&a==='moch'?O.txt:(a==='moch'?'Sacaste: ':'Guardaste: ')+O.n+(o[1]>1?' ×'+o[1]:'')); return true;
}
function rejilla(el,k,n){ el.textContent=''; for(let i=0;i<n;i++){const o=D[k][i],b=document.createElement(o?'button':'div');b.className='hu';if(o){b.innerHTML=OBJ[o[0]].i+(o[1]>1?`<b>${o[1]}</b>`:o[2]?`<b>+${o[2]}</b>`:'');b.title=OBJ[o[0]].n;b.setAttribute('aria-label',(k==='moch'?'Guardar ':'Sacar ')+OBJ[o[0]].n+(o[1]>1?', '+o[1]:''));b.onclick=()=>{mueve(k,k==='moch'?tab:'moch',i);dibuja()}}el.append(b)} }
function dibuja(){
  document.querySelectorAll('#dtabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===tab)); $('dsub').textContent=TAB[tab][1]+(tab==='merc'?'':` · ${D[tab].length}/${LIM[tab]}`);
  const m=tab==='merc'; $('dg').hidden=m;$('dmer').hidden=!m; if(!m)rejilla($('dg'),tab,Math.max(D[tab].length,LIM[tab])); $('dmo').textContent=`Mochila · ${D.moch.length}/${LIM.moch}`; rejilla($('dm'),'moch',LIM.moch);
}
for(const k in TAB){const b=document.createElement('button');b.textContent=TAB[k][0];b.dataset.t=k;b.setAttribute('role','tab');b.onclick=()=>{tab=k;di('');dibuja()};$('dtabs').append(b)}
export const ventana={get abierta(){return abierta},abre(n){abierta=true;tab='cofre';$('dtit').textContent='Casillero '+n;di('Toca un objeto para guardarlo o sacarlo.');dibuja();$('dep').hidden=false;$('dv').focus({preventScroll:true})},cierra(){if(!abierta)return;abierta=false;$('dep').hidden=true},datos:()=>D,reinicia(){D=nuevo();guarda()}};
$('dx').onclick=()=>ventana.cierra(); addEventListener('keydown',e=>{if(e.key==='Escape')ventana.cierra()});

// lo que lleva encima
export const cuenta=k=>D.moch.reduce((a,o)=>a+(o[0]===k?o[1]:0),0);
export const quita=(k,n=1)=>{if(cuenta(k)<n)return false;for(let i=D.moch.length-1;i>=0&&n>0;i--){const o=D.moch[i];if(o[0]!==k)continue;const q=Math.min(n,o[1]);o[1]-=q;n-=q;if(o[1]<1)D.moch.splice(i,1)}guarda();return true};
export const gasta=k=>quita(k,1);
export const saca=ix=>{const o=D.moch.splice(ix,1)[0];guarda();return o};
export const cabe=k=>D.moch.length<LIM.moch||!!(OBJ[k].m&&D.moch.some(q=>q[0]===k));
export const suma=(k,n,mj)=>{const O=OBJ[k],y=O.m&&D.moch.find(q=>q[0]===k);if(y)y[1]+=n;else{if(D.moch.length>=LIM.moch)return false;D.moch.push(mj?[k,n,mj]:[k,n])}guarda();return true};
export const mochila=()=>D.moch, LLENA=LIM.moch;
// dinero: primero el de la mochila, luego el del banco
export const banco=()=>D.banco, dinero=()=>cuenta('oro')+D.banco;
export const paga=n=>{if(dinero()<n)return false;const a=Math.min(n,cuenta('oro'));if(a)quita('oro',a);D.banco-=n-a;guarda();return true};
export const cobra=n=>{if(!suma('oro',n)){D.banco+=n;guarda()}};
export const mete=n=>{n=Math.min(n,cuenta('oro'));if(n<1)return 0;quita('oro',n);D.banco+=n;guarda();return n}, retira=n=>{n=Math.min(n,D.banco);if(n<1)return 0;if(!suma('oro',n))return -1;D.banco-=n;guarda();return n};

// puertas que se abren para siempre al vencer a un jefe (llevar su sello tambien cuenta)
export const abreLlave=k=>{if(!D[k]){D[k]=1;guarda()}}, llave=k=>!!D[k]||(k==='piso2'&&(cuenta('sello')>0||D.cofre.some(o=>o[0]==='sello')));
