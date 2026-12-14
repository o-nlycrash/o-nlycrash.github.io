/* Kits de habilidades por raza: 3 base (Nv 1) + 6 que se desbloquean al subir de nivel.
   Cada habilidad = [nombre, icono, nivel, recarga s, maná, efectos...]. Los efectos los ejecuta game.js (runFx). */
const mkSk=(n,ic,lv,cd,mp,...fx)=>({id:n,n,ic,lv,cd,mp,fx});
const RACE_KITS={
human:[
 mkSk('Tajo en cruz','⚔️',1,5,15,{t:'aoe',r:130,m:1.4,c:'#fff',at:'self'}),
 mkSk('Escudo de fe','🛡️',1,16,25,{t:'shield',abs:.3,s:8,c:'#bfe0ff'}),
 mkSk('Voluntad','💚',1,12,30,{t:'heal',p:.3}),
 mkSk('Carga heroica','🐎',8,9,28,{t:'line',len:230,w:60,m:2,kb:220,dash:1,c:'#cfe3ff'}),
 mkSk('Grito de guerra','📣',14,16,34,{t:'stun',r:230,s:2.4,c:'#ffb04a',at:'cone'}),
 mkSk('Juicio sagrado','☀️',20,14,48,{t:'aoe',r:200,m:2.3,kb:300,c:'#ffe48a',at:'tgt'}),
 mkSk('Bendición del rey','✨',28,28,60,{t:'buff',atk:1.25,def:1.2,s:14,c:'#ffe48a'}),
 mkSk('Estandarte','🚩',38,30,70,{t:'buff',def:1.4,s:12,c:'#ff9a9a'},{t:'hot',p:.2,s:6}),
 mkSk('Ira del rey','👑',50,24,110,{t:'aoe',r:270,m:3.6,kb:420,c:'#ffd24a'})],
elf:[
 mkSk('Flecha certera','🏹',1,4,12,{t:'shot',len:420,m:1.8,c:'#bff0a8'}),
 mkSk('Lluvia de flechas','🌧️',1,9,26,{t:'aoe',r:170,m:1.2,c:'#9be07a',at:'self'},{t:'dot',r:170,dps:.35,s:4,c:'#9be07a',at:'tgt'}),
 mkSk('Paso del viento','🍃',1,12,20,{t:'blink',d:190},{t:'buff',spd:1.35,s:4,c:'#bff0e8'}),
 mkSk('Disparo perforante','🎯',8,8,30,{t:'shot',len:520,m:2.2,pierce:1,c:'#d8ffb0'}),
 mkSk('Raíces vivas','🌿',14,15,36,{t:'slow',r:240,f:.15,s:3.5,c:'#6fbf5a',at:'tgt'}),
 mkSk('Savia viva','🌱',20,22,46,{t:'hot',p:.45,s:8}),
 mkSk('Ojo del halcón','🦅',28,26,56,{t:'buff',atk:1.4,s:14,c:'#ffe9a8'}),
 mkSk('Tormenta de espinas','🌵',38,18,72,{t:'aoe',r:220,m:2,c:'#7fd05a',at:'cone'},{t:'dot',r:220,dps:.5,s:5,c:'#7fd05a',at:'tgt'}),
 mkSk('Lluvia estelar','🌠',50,22,115,{t:'shot',len:600,m:3.4,pierce:1,c:'#fff3a8'},{t:'stun',r:120,s:1.6,c:'#fff3a8'})],
darkelf:[
 mkSk('Daga sombría','🗡️',1,6,14,{t:'line',len:200,w:50,m:1.9,kb:140,dash:1,c:'#b9a0ff'}),
 mkSk('Veneno','☠️',1,9,22,{t:'dot',r:140,dps:.45,s:5,c:'#7dff8a',at:'tgt'}),
 mkSk('Velo de sombra','🌑',1,16,26,{t:'buff',spd:1.5,def:1.2,s:6,c:'#8a78c8'}),
 mkSk('Puñalada trasera','🔪',8,10,30,{t:'line',len:150,w:46,m:3,kb:100,dash:1,c:'#e0d0ff'}),
 mkSk('Niebla ponzoñosa','🌫️',14,16,40,{t:'dot',r:240,dps:.5,s:6,c:'#9bd070',at:'tgt'},{t:'slow',r:240,f:.55,s:4,at:'tgt'}),
 mkSk('Robo de vida','🩸',20,12,44,{t:'drain',r:160,m:1.8,pct:.6,c:'#ff4a6a',at:'cone'}),
 mkSk('Pesadilla','😱',28,22,62,{t:'stun',r:200,s:2.2,c:'#6a4ac8',at:'cone'},{t:'dot',r:200,dps:.4,s:4,c:'#6a4ac8',at:'tgt'}),
 mkSk('Danza de cuchillas','💫',38,14,76,{t:'aoe',r:160,m:2.7,kb:200,c:'#d0b8ff',at:'tgt'}),
 mkSk('Ejecución','💀',50,20,105,{t:'line',len:280,w:56,m:4.4,kb:260,dash:1,c:'#ff5a8a'})],
dwarf:[
 mkSk('Martillazo','🔨',1,6,16,{t:'aoe',r:120,m:1.6,kb:380,c:'#ffd9a0',at:'self'}),
 mkSk('Piel de roca','🪨',1,18,28,{t:'shield',abs:.4,s:9,c:'#c9b79a'},{t:'buff',def:1.25,s:9,c:'#c9b79a'}),
 mkSk('Cerveza de hierro','🍺',1,14,26,{t:'heal',p:.25},{t:'buff',atk:1.15,s:8,c:'#ffd24a'}),
 mkSk('Terremoto','🌋',8,12,34,{t:'aoe',r:210,m:1.5,kb:300,c:'#b08a5a',at:'cone'},{t:'stun',r:210,s:1.2,c:'#b08a5a',at:'cone'}),
 mkSk('Lanzar hacha','🪓',14,8,32,{t:'shot',len:380,m:2.4,kb:200,c:'#e8e0d0'}),
 mkSk('Muro de piedra','🧱',20,28,50,{t:'shield',abs:.7,s:10,c:'#a89a88'}),
 mkSk('Furia del forjador','🔥',28,28,58,{t:'buff',atk:1.5,s:12,c:'#ff9a3a'}),
 mkSk('Fisura','⛏️',38,16,74,{t:'line',len:320,w:70,m:2.7,kb:320,c:'#8a6a4a'}),
 mkSk('Colapso de la montaña','⛰️',50,26,118,{t:'aoe',r:290,m:3.6,kb:480,c:'#8a7a6a'},{t:'stun',r:290,s:2.4,c:'#8a7a6a'})],
beast:[
 mkSk('Zarpazo','🐾',1,4,12,{t:'aoe',r:120,m:1.5,c:'#ffd0a0',at:'self'}),
 mkSk('Aullido','🐺',1,14,24,{t:'slow',r:240,f:.3,s:3,c:'#cfe0ff',at:'tgt'}),
 mkSk('Instinto','👁️',1,15,22,{t:'buff',spd:1.35,s:7,c:'#e0ffc0'},{t:'heal',p:.15}),
 mkSk('Embestida','🐗',8,9,28,{t:'line',len:240,w:64,m:2.1,kb:240,dash:1,c:'#e0c090'}),
 mkSk('Mordisco feroz','🦷',14,11,34,{t:'drain',r:115,m:2.3,pct:.5,c:'#ff8a8a',at:'cone'}),
 mkSk('Rugido','🦁',20,20,46,{t:'stun',r:270,s:3,c:'#ffb04a',at:'cone'}),
 mkSk('Piel de lobo','🐕',28,26,56,{t:'buff',def:1.5,atk:1.1,s:12,c:'#b8c8d8'}),
 mkSk('Salto depredador','🐆',38,14,70,{t:'blink',d:230},{t:'aoe',r:150,m:2.4,kb:300,c:'#ffd24a',at:'tgt'}),
 mkSk('Furia de la manada','🐾',50,28,112,{t:'buff',atk:1.6,spd:1.3,s:12,c:'#ff8a4a'},{t:'aoe',r:200,m:2.2,c:'#ff8a4a'})],
orc:[
 mkSk('Golpe brutal','💥',1,5,16,{t:'aoe',r:110,m:1.8,kb:360,c:'#d8b080',at:'self'}),
 mkSk('Bramido orco','🗣️',1,15,24,{t:'buff',atk:1.3,s:9,c:'#ff9a5a'}),
 mkSk('Sangre ardiente','❤️‍🔥',1,13,28,{t:'heal',p:.3}),
 mkSk('Hachazo giratorio','🌀',8,9,32,{t:'aoe',r:175,m:2.2,kb:300,c:'#e8c8a0',at:'tgt'}),
 mkSk('Carga del jabalí','🐖',14,10,34,{t:'line',len:250,w:70,m:2.4,kb:300,dash:1,c:'#d0a070'}),
 mkSk('Piel de hierro','🪖',20,24,48,{t:'shield',abs:.55,s:10,c:'#9aa0a8'}),
 mkSk('Ansia de sangre','🩸',28,14,58,{t:'drain',r:155,m:1.9,pct:.45,c:'#c83a3a',at:'cone'}),
 mkSk('Pisotón','🦶',38,16,72,{t:'aoe',r:205,m:1.3,kb:260,c:'#b89868',at:'cone'},{t:'stun',r:205,s:2.2,c:'#b89868',at:'cone'}),
 mkSk('Waaagh','😡',50,28,116,{t:'buff',atk:1.7,s:12,c:'#ff5a3a'},{t:'aoe',r:230,m:2.8,kb:380,c:'#ff5a3a'})],
undead:[
 mkSk('Toque gélido','🥶',1,5,14,{t:'shot',len:300,m:1.5,c:'#a8e8ff'},{t:'slow',r:90,f:.5,s:2.5,at:'tgt'}),
 mkSk('Hueso protector','🦴',1,16,26,{t:'shield',abs:.35,s:9,c:'#e8e4d0'}),
 mkSk('Marchitar','🥀',1,10,22,{t:'dot',r:180,dps:.4,s:5,c:'#8a9a6a',at:'tgt'}),
 mkSk('Drenar alma','👻',8,9,30,{t:'drain',r:170,m:1.7,pct:.6,c:'#8affc8',at:'cone'}),
 mkSk('Aliento de tumba','🪦',14,13,38,{t:'aoe',r:195,m:1.6,c:'#9ac8c8',at:'cone'},{t:'slow',r:195,f:.5,s:3.5,at:'tgt'}),
 mkSk('Pacto oscuro','📜',20,22,26,{t:'heal',p:.4}),
 mkSk('Plaga','🦠',28,20,62,{t:'dot',r:270,dps:.7,s:7,c:'#9ad060',at:'tgt'}),
 mkSk('Lanza de huesos','🦴',38,12,74,{t:'shot',len:520,m:2.5,pierce:1,c:'#f0ecd8'}),
 mkSk('Legión de muertos','☠️',50,26,118,{t:'aoe',r:265,m:3.1,kb:300,c:'#7ae8c0'},{t:'stun',r:265,s:1.8,c:'#7ae8c0'})],
demon:[
 mkSk('Llamarada','🔥',1,5,16,{t:'aoe',r:140,m:1.5,c:'#ff9a3a',at:'self'},{t:'dot',r:140,dps:.3,s:3,c:'#ff7a2a',at:'tgt'}),
 mkSk('Garra infernal','😈',1,8,20,{t:'line',len:200,w:56,m:2.1,kb:180,dash:1,c:'#ff5a3a'},{t:'dot',r:90,dps:.3,s:3,c:'#ff7a2a',at:'tgt'}),
 mkSk('Pacto de sangre','🩸',1,12,22,{t:'drain',r:150,m:1.5,pct:.5,c:'#b8203a',at:'cone'}),
 mkSk('Bola de fuego','☄️',8,8,32,{t:'shot',len:460,m:2.7,kb:200,c:'#ff8a2a'}),
 mkSk('Cadenas ardientes','⛓️',14,15,40,{t:'slow',r:215,f:.3,s:3,c:'#ff6a3a',at:'tgt'},{t:'dot',r:215,dps:.4,s:4,c:'#ff6a3a',at:'tgt'}),
 mkSk('Escudo de brasas','🌋',20,24,50,{t:'shield',abs:.5,s:10,c:'#ff9a5a'}),
 mkSk('Alas oscuras','🦇',28,16,58,{t:'blink',d:260},{t:'buff',spd:1.4,s:5,c:'#6a3a8a'}),
 mkSk('Lluvia de azufre','🌧️',38,18,78,{t:'aoe',r:240,m:2.3,c:'#e8d03a',at:'tgt'},{t:'dot',r:240,dps:.55,s:5,c:'#e8d03a',at:'tgt'}),
 mkSk('Apocalipsis','🌑',50,28,125,{t:'aoe',r:300,m:4.2,kb:460,c:'#ff3a2a'})]
};
/* ===== VOCACIONES: el kit depende de la vocación, no de la raza ===== */
const VOC_KITS={
knight:[
 mkSk('Golpe de caballero','⚔️',1,3,12,{t:'aoe',r:110,m:1.6,c:'#fff',at:'self'}),
 mkSk('Guardia de acero','🛡️',1,16,24,{t:'shield',abs:.35,s:9,c:'#bfe0ff'},{t:'buff',def:1.2,s:9,c:'#bfe0ff'}),
 mkSk('Curación leve','💚',1,12,22,{t:'heal',p:.25}),
 mkSk('Torbellino','🌀',8,8,30,{t:'aoe',r:170,m:2,kb:280,c:'#e8c8a0',at:'cone'}),
 mkSk('Provocación','📣',14,16,34,{t:'stun',r:240,s:2.2,c:'#ffb04a',at:'cone'}),
 mkSk('Carga imparable','🐎',20,10,36,{t:'line',len:240,w:64,m:2.3,kb:260,dash:1,c:'#cfe3ff'}),
 mkSk('Furia del guerrero','😠',28,26,56,{t:'buff',atk:1.35,s:12,c:'#ff9a5a'}),
 mkSk('Protector','🏰',38,28,62,{t:'shield',abs:.6,s:12,c:'#9aa0a8'},{t:'buff',def:1.35,s:12,c:'#9aa0a8'}),
 mkSk('Golpe de titán','💥',50,18,102,{t:'aoe',r:230,m:3.2,kb:360,c:'#d8b080'})],
paladin:[
 mkSk('Flecha certera','🏹',1,3.5,10,{t:'shot',len:420,m:1.5,c:'#bff0a8'}),
 mkSk('Lluvia de flechas','🌧️',38,11,40,{t:'aoe',r:230,m:1.2,c:'#9be07a',at:'cone'},{t:'dot',r:230,dps:.32,s:4,c:'#9be07a',at:'tgt'}),
 mkSk('Curación divina','💛',1,12,28,{t:'heal',p:.3}),
 mkSk('Disparo perforante','🎯',8,11,30,{t:'shot',len:520,m:1.7,pierce:1,c:'#d8ffb0'}),
 mkSk('Salvación','🙏',14,22,46,{t:'hot',p:.5,s:8}),
 mkSk('Pie ligero','👟',20,16,32,{t:'blink',d:190},{t:'buff',spd:1.3,s:4,c:'#bff0e8'}),
 mkSk('Tirador experto','🦅',28,26,56,{t:'buff',atk:1.4,s:14,c:'#ffe9a8'}),
 mkSk('Misil sagrado','✨',1,5,18,{t:'shot',len:380,m:1.7,c:'#ffe48a'}),
 mkSk('Rayo divino','☀️',50,30,112,{t:'shot',len:600,m:2.7,pierce:1,c:'#fff3a8'},{t:'stun',r:120,s:1.4,c:'#fff3a8'})],
druid:[
 mkSk('Golpe de hielo','❄️',1,3.5,10,{t:'shot',len:360,m:2.9,c:'#a8e8ff'},{t:'slow',r:90,f:.5,s:2,at:'tgt'}),
 mkSk('Ola de hielo','🌊',8,12,30,{t:'aoe',r:190,m:1.39,c:'#9ad8ff',at:'cone'},{t:'slow',r:190,f:.4,s:3,at:'tgt'}),
 mkSk('Curación intensa','💚',1,10,26,{t:'heal',p:.5}),
 mkSk('Golpe de tierra','🌿',1,5,14,{t:'shot',len:360,m:2.3,c:'#8ad070'},{t:'dot',r:90,dps:0.25,s:4,c:'#8ad070',at:'tgt'}),
 mkSk('Raíces vivas','🌱',14,15,36,{t:'slow',r:240,f:.15,s:3.5,c:'#6fbf5a',at:'tgt'}),
 mkSk('Savia vital','🍃',20,22,46,{t:'hot',p:.7,s:8}),
 mkSk('Escudo mágico','🔮',28,26,54,{t:'shield',abs:.5,s:12,c:'#b8a8ff'}),
 mkSk('Ira de la naturaleza','🌳',38,22,76,{t:'aoe',r:250,m:1.97,c:'#7fd05a',at:'tgt'},{t:'dot',r:250,dps:0.41,s:5,c:'#7fd05a',at:'tgt'}),
 mkSk('Invierno eterno','🌨️',50,32,118,{t:'aoe',r:300,m:2.95,c:'#cfeaff'},{t:'stun',r:300,s:2,c:'#cfeaff'},{t:'slow',r:300,f:.4,s:4})],
sorcerer:[
 mkSk('Golpe de fuego','🔥',1,4.5,10,{t:'shot',len:400,m:2.48,c:'#ff9a3a'},{t:'dot',r:80,dps:0.28,s:3,c:'#ff7a2a',at:'tgt'}),
 mkSk('Ola de fuego','🌋',8,14,30,{t:'aoe',r:180,m:2.09,c:'#ff8a2a',at:'cone'}),
 mkSk('Curación leve','💚',1,12,24,{t:'heal',p:.3}),
 mkSk('Golpe de energía','⚡',1,6.5,14,{t:'shot',len:420,m:2.64,c:'#8ab8ff'}),
 mkSk('Rayo de energía','🌩️',14,18,38,{t:'line',len:420,w:50,m:2.75,kb:100,c:'#a8c8ff'}),
 mkSk('Golpe de muerte','💀',20,16,34,{t:'drain',r:170,m:2.09,pct:.35,c:'#b090d0',at:'cone'}),
 mkSk('Escudo mágico','🔮',28,26,52,{t:'shield',abs:.5,s:12,c:'#b8a8ff'}),
 mkSk('Rabia de los cielos','⚡',38,28,78,{t:'aoe',r:250,m:2.97,c:'#8ab8ff',at:'tgt'},{t:'stun',r:250,s:1.2,c:'#8ab8ff',at:'cone'}),
 mkSk('Núcleo infernal','☄️',50,42,125,{t:'aoe',r:310,m:4.62,kb:400,c:'#ff3a2a'},{t:'dot',r:310,dps:0.55,s:5,c:'#ff6a3a'})],
monk:[
 mkSk('Puño veloz','👊',1,3,12,{t:'aoe',r:105,m:1.75,c:'#ffd0a0',at:'self'}),
 mkSk('Respiración','🧘',1,14,22,{t:'heal',p:.2},{t:'buff',spd:1.2,s:6,c:'#e0ffc0'}),
 mkSk('Palma de energía','🖐️',1,4,20,{t:'shot',len:260,m:1.4,c:'#ffe9a8'}),
 mkSk('Patada giratoria','🌀',8,8,30,{t:'aoe',r:165,m:1.6,kb:220,c:'#e8c8a0',at:'cone'}),
 mkSk('Paso de la grulla','🕊️',14,14,30,{t:'blink',d:220},{t:'aoe',r:120,m:1.3,c:'#fff',at:'cone'}),
 mkSk('Cuerpo de hierro','🪨',20,22,44,{t:'shield',abs:.45,s:10,c:'#c9b79a'},{t:'buff',def:1.3,s:10,c:'#c9b79a'}),
 mkSk('Ráfaga de puños','🥊',28,12,52,{t:'line',len:200,w:60,m:2.3,kb:160,dash:1,c:'#ffb070'}),
 mkSk('Chi interior','✨',38,26,62,{t:'buff',atk:1.35,spd:1.2,s:12,c:'#ffe48a'},{t:'heal',p:.2}),
 mkSk('Dragón ascendente','🐉',50,22,106,{t:'aoe',r:240,m:3.3,kb:360,c:'#ff8a4a'},{t:'stun',r:240,s:1.4,c:'#ff8a4a'})]
};
const VOCS={
 knight:{n:'Caballero',ic:'🛡️',w:null,gain:[7,4.5],sr:{arma:1.4,mag:.6,esc:1.5},d:'Tanque cuerpo a cuerpo: la mayor vida, poco maná. Sube rápido Combate y Escudo.'},
 paladin:{n:'Paladín',ic:'🏹',w:'bow',gain:[6,7],sr:{arma:1.3,mag:.9,esc:1.1},d:'Arquero con magia sagrada: ataca de lejos, cura un poco. Vida y maná medios.'},
 druid:{n:'Druida',ic:'🌿',w:'staff',gain:[4.8,10],sr:{arma:.7,mag:1.5,esc:.8},d:'Mago de hielo y tierra: cura y controla. Mucho maná, poca vida.'},
 sorcerer:{n:'Hechicero',ic:'🔥',w:'staff',gain:[4,10],sr:{arma:.7,mag:1.5,esc:.8},d:'Mago de fuego, energía y muerte: el mayor daño en área. Mucho maná, poca vida.'},
 monk:{n:'Monje',ic:'👊',w:'claw',gain:[6,7],sr:{arma:1.3,mag:1.1,esc:1},d:'Puños y magia: cuerpo a cuerpo rápido con más maná que un caballero.'}};
const RACE_VOC={human:'knight',elf:'paladin',darkelf:'monk',dwarf:'knight',beast:'monk',orc:'knight',undead:'druid',demon:'sorcerer'};
const VOC=()=>(typeof hero!=='undefined'&&hero.voc&&VOCS[hero.voc]?hero.voc:RACE_VOC[typeof hero!=='undefined'?hero.race:'human']||'knight');
/* Cada raza: 9 habilidades de combate + 1 de captura propia (Nv 4) = 10, ninguna igual entre razas. La 1ª (Nv 1) es la básica. */
const SKILL_LV=[1,2,6,10,15,22,30,40,50];   /* nivel de cada habilidad de combate (la 1ª es la básica) */
const RACE_NET={human:['Red de cazador','🕸️'],elf:['Lazo de enredaderas','🌿'],darkelf:['Telaraña de sombras','🕷️'],dwarf:['Cadena de hierro','⛓️'],beast:['Trampa de instinto','🪤'],orc:['Lazo de huesos','🪢'],undead:['Mano de tumba','🖐️'],demon:['Grilletes infernales','🔗']};
const raceNet=r=>{const n=RACE_NET[r]||RACE_NET.human;return {id:'Red',n:n[0],ic:n[1],lv:4,cd:1,mp:0,fx:[{t:'net'}],cap:1}};
/* Hoja de efectos (img/fx) que usa cada habilidad: por palabra del nombre, o por color si no hay */
const SPR_KW=[['blood',/vida|sangre|mordisco|drenar|alma|pacto de sangre|ansia/i],['ice',/gélid|hielo|tumba|escarcha|congel|nieve/i],['holy',/juicio|bendici|voluntad|fe\b|estandarte|ira del rey|estelar|savia|carga heroica|sagrad|halc[oó]n/i],
 ['poison',/veneno|niebla|ra[ií]ces|espinas|lluvia de flechas|plaga|marchitar|ponzo/i],['shadow',/sombr|pesadilla|velo|cuchillas|ejecuci|pu[ñn]alada|alas oscuras|legi[oó]n|hueso|pacto oscuro|apocalipsis|robo/i],
 ['fire',/fuego|llama|brasa|infernal|azufre|forjador|ardiente|ardientes|bola de|garra/i],['earth',/terremoto|martillazo|fisura|colapso|pisot[oó]n|muro|piedra|roca|golpe brutal|embestida|salto|carga del|hachazo/i],
 ['wind',/viento|instinto|aullido|disparo|flecha|lanza/i],['roar',/grito|rugido|bramido|waaagh|manada|piel de|cerveza|furia|hierro|lobo/i],['slash',/tajo|zarpazo|daga|hacha|tajo|cruz/i]];
const SPR_MAP={'Tajo en cruz':'slash','Escudo de fe':'holy','Voluntad':'holy','Carga heroica':'wind','Grito de guerra':'roar','Juicio sagrado':'holy','Bendición del rey':'holy','Estandarte':'holy','Ira del rey':'roar',
 'Flecha certera':'slash','Lluvia de flechas':'wind','Paso del viento':'wind','Disparo perforante':'slash','Raíces vivas':'poison','Savia viva':'poison','Ojo del halcón':'holy','Tormenta de espinas':'poison','Lluvia estelar':'holy',
 'Daga sombría':'slash','Veneno':'poison','Velo de sombra':'shadow','Puñalada trasera':'slash','Niebla ponzoñosa':'poison','Robo de vida':'blood','Pesadilla':'shadow','Danza de cuchillas':'slash','Ejecución':'blood',
 'Martillazo':'earth','Piel de roca':'earth','Cerveza de hierro':'roar','Terremoto':'earth','Lanzar hacha':'slash','Muro de piedra':'earth','Furia del forjador':'fire','Fisura':'earth','Colapso de la montaña':'earth',
 'Zarpazo':'slash','Aullido':'wind','Instinto':'wind','Embestida':'earth','Mordisco feroz':'blood','Rugido':'roar','Piel de lobo':'roar','Salto depredador':'earth','Furia de la manada':'roar',
 'Golpe brutal':'earth','Bramido orco':'roar','Sangre ardiente':'blood','Hachazo giratorio':'slash','Carga del jabalí':'earth','Piel de hierro':'roar','Ansia de sangre':'blood','Pisotón':'earth','Waaagh':'fire',
 'Toque gélido':'ice','Hueso protector':'shadow','Marchitar':'poison','Drenar alma':'shadow','Aliento de tumba':'ice','Pacto oscuro':'shadow','Plaga':'poison','Lanza de huesos':'slash','Legión de muertos':'shadow',
 'Llamarada':'fire','Garra infernal':'slash','Pacto de sangre':'blood','Bola de fuego':'fire','Cadenas ardientes':'fire','Escudo de brasas':'fire','Alas oscuras':'shadow','Lluvia de azufre':'fire','Apocalipsis':'shadow'};
function sprKey(s){if(SPR_MAP[s.n])return SPR_MAP[s.n];const t=s.n||'';for(const [k,r] of SPR_KW)if(r.test(t))return k;
  const c=(s.fx.find(e=>e.c)||{}).c||'#ffffff',h=c.replace('#','');const R=parseInt(h.substr(0,2),16)||255,G=parseInt(h.substr(2,2),16)||255,B=parseInt(h.substr(4,2),16)||255;
  if(R>200&&G>200&&B>200)return 'slash';if(B>R&&B>G)return G>130?'ice':'shadow';if(G>R&&G>B)return 'poison';if(R>G&&G>B+40)return G>170?'holy':'fire';return R>G?'blood':'earth'}
/* ===== PODERES DE MISIÓN: 5 por vocación, se aprenden al cumplir una misión (además de tener el nivel). Valores en maná reales (no pasan por el ×0.4 de arriba). ===== */
const mkQ=(q,n,ic,lv,cd,mp,...fx)=>Object.assign(mkSk(n,ic,lv,cd,mp,...fx),{q});
const QSK={
knight:[
 mkQ('sel3','Sello de acero','🛡️',42,156,40,{t:'shield',abs:.7,s:10,c:'#bfe0ff'},{t:'buff',def:1.4,s:10,c:'#bfe0ff'}),
 mkQ('grieta5','Martillo del Titán','🔨',90,109,70,{t:'aoe',r:260,m:3.91,kb:420,c:'#d8b080',at:'self'},{t:'stun',r:260,s:1.2,c:'#d8b080',at:'self'}),
 mkQ('abis4','Muro del Guardián','🏯',140,234,120,{t:'shield',abs:.9,s:8,c:'#9aa0a8'},{t:'buff',def:1.5,s:8,c:'#9aa0a8'},{t:'heal',p:.15}),
 mkQ('abis12','Ira del Eclipse','🌘',220,176,160,{t:'buff',atk:1.6,s:12,c:'#8a5cff'},{t:'aoe',r:260,m:2.72,c:'#8a5cff',at:'self'}),
 mkQ('abis19','Embestida primigenia','🐗',290,125,200,{t:'line',len:320,w:80,m:4.08,kb:420,dash:1,c:'#ffe066'})],
paladin:[
 mkQ('sel3','Flecha sellada','🏹',42,86,32,{t:'shot',len:560,m:2.89,pierce:1,c:'#9ad0ff'}),
 mkQ('grieta5','Salva del Titán','🎯',90,117,70,{t:'aoe',r:260,m:3.4,c:'#bff0a8',at:'tgt'}),
 mkQ('abis4','Bendición de tormenta','⛈️',140,195,110,{t:'hot',p:.7,s:8},{t:'buff',spd:1.3,s:8,c:'#bfe0ff'}),
 mkQ('abis12','Lluvia del eclipse','🌑',220,140,150,{t:'aoe',r:300,m:2.99,c:'#8a5cff',at:'tgt'}),
 mkQ('abis19','Rayo primigenio','☀️',290,133,190,{t:'shot',len:700,m:4.08,pierce:1,c:'#ffe066'},{t:'stun',r:140,s:1.2,c:'#ffe066'})],
druid:[
 mkQ('sel3','Escarcha del sello','🧊',42,94,40,{t:'aoe',r:220,m:2.21,c:'#9ad8ff',at:'tgt'},{t:'slow',r:220,f:.4,s:3,at:'tgt'}),
 mkQ('grieta5','Savia del Titán','🌲',90,156,90,{t:'hot',p:1,s:8}),
 mkQ('abis4','Tormenta de espinas','🌵',140,117,120,{t:'aoe',r:280,m:2.89,c:'#7fd05a',at:'tgt'},{t:'dot',r:280,dps:.5,s:5,c:'#7fd05a',at:'tgt'}),
 mkQ('abis12','Eclipse helado','❄️',220,156,170,{t:'aoe',r:320,m:2.86,c:'#cfeaff',at:'tgt'},{t:'stun',r:320,s:1.5,c:'#cfeaff',at:'tgt'}),
 mkQ('abis19','Renacer primigenio','🌱',290,273,220,{t:'heal',p:.8},{t:'shield',abs:.5,s:10,c:'#b8ffb0'})],
sorcerer:[
 mkQ('sel3','Rayo del sello','⚡',42,78,40,{t:'line',len:460,w:56,m:3.06,kb:100,c:'#a8c8ff'}),
 mkQ('grieta5','Meteoro del Titán','☄️',90,125,90,{t:'aoe',r:280,m:4.08,kb:300,c:'#ff8a2a',at:'tgt'}),
 mkQ('abis4','Cadena de tormenta','🌩️',140,117,130,{t:'aoe',r:300,m:3.57,c:'#8ab8ff',at:'tgt'},{t:'stun',r:300,s:1,c:'#8ab8ff',at:'tgt'}),
 mkQ('abis12','Eclipse ardiente','🌑',220,172,190,{t:'aoe',r:340,m:3.81,c:'#ff3a2a',at:'tgt'},{t:'dot',r:340,dps:.5,s:5,c:'#ff6a3a',at:'tgt'}),
 mkQ('abis19','Núcleo primigenio','🌌',290,195,260,{t:'aoe',r:360,m:4.76,kb:500,c:'#ffe066'},{t:'dot',r:360,dps:.55,s:5,c:'#ffe066'})],
monk:[
 mkQ('sel3','Palma del sello','🖐️',42,78,36,{t:'shot',len:300,m:2.55,c:'#ffe9a8'},{t:'stun',r:100,s:.8,c:'#ffe9a8',at:'tgt'}),
 mkQ('grieta5','Puño del Titán','👊',90,101,70,{t:'aoe',r:230,m:3.74,kb:400,c:'#ff8a4a',at:'self'}),
 mkQ('abis4','Chi de tormenta','⚡',140,195,120,{t:'buff',atk:1.4,spd:1.3,s:10,c:'#bfe0ff'},{t:'heal',p:.25}),
 mkQ('abis12','Ráfaga del eclipse','🥊',220,109,160,{t:'line',len:260,w:70,m:3.13,kb:160,dash:1,c:'#8a5cff'}),
 mkQ('abis19','Dragón primigenio','🐲',290,140,200,{t:'aoe',r:280,m:4.08,kb:480,c:'#ffe066'},{t:'stun',r:280,s:1.4,c:'#ffe066'})]};
/* hechizos de utilidad (para todas las vocaciones): se aprenden con misiones del Camino del novato */
const USK=[
 mkQ('hz_prisa','Carrera','💨',3,30,25,{t:'haste',m:1.7,s:15,c:'#bff0e8'}),
 mkQ('hz_luz','Luz','💡',4,20,20,{t:'light',s:90,c:'#fff3b0'})];
const skOk=s=>!s.q||(typeof hero!=='undefined'&&hero.q&&hero.q[s.q]&&hero.q[s.q].s==='d');   /* ¿ya aprendiste este poder de misión? */
function kitOf(race){const mine=typeof hero!=='undefined'&&race===hero.race;const k=(mine?VOC_KITS[VOC()]:(RACE_KITS[race]||RACE_KITS.human)).map((x,i)=>Object.assign({},x,{lv:SKILL_LV[i]}));if(mine)(QSK[VOC()]||[]).concat(USK).forEach(x=>k.push(Object.assign({},x)));return k.sort((a,b)=>a.lv-b.lv)}
function fxDesc(f){const x=[];f.forEach(e=>{
  if(e.t==='aoe')x.push('Daño en área ×'+e.m);else if(e.t==='line')x.push('Embiste en línea ×'+e.m);else if(e.t==='shot')x.push((e.pierce?'Disparo que atraviesa ':'Disparo ')+'×'+e.m);
  else if(e.t==='heal')x.push('Cura '+Math.round(e.p*100)+'% de vida');else if(e.t==='hot')x.push('Cura '+Math.round(e.p*100)+'% durante '+e.s+' s');
  else if(e.t==='haste')x.push('Velocidad +'+Math.round((e.m-1)*100)+'% ('+e.s+' s)');else if(e.t==='light')x.push('Luz a tu alrededor ('+e.s+' s)');
  else if(e.t==='buff'){const b=[];if(e.atk)b.push('daño +'+Math.round((e.atk-1)*100)+'%');if(e.def)b.push('defensa +'+Math.round((e.def-1)*100)+'%');if(e.spd)b.push('velocidad +'+Math.round((e.spd-1)*100)+'%');x.push(b.join(', ')+' ('+e.s+' s)')}
  else if(e.t==='shield')x.push('Escudo de '+Math.round(e.abs*100)+'% de tu vida ('+e.s+' s)');else if(e.t==='dot')x.push('Daño continuo '+e.s+' s');else if(e.t==='slow')x.push('Ralentiza '+e.s+' s');
  else if(e.t==='stun')x.push('Aturde '+e.s+' s');else if(e.t==='drain')x.push('Roba vida ×'+e.m+' ('+Math.round(e.pct*100)+'%)');else if(e.t==='blink')x.push('Salto de '+e.d+' px');else if(e.t==='net')x.push('Lanza la red para atrapar bichos')});
  return x.join(' · ')}

/* costo de maná: pozo grande y poderes baratos (se aplica una sola vez) */
Object.values(RACE_KITS).concat(Object.values(VOC_KITS)).forEach(k=>k.forEach(s=>{s.mp=Math.max(3,Math.round(s.mp*.4))}));
