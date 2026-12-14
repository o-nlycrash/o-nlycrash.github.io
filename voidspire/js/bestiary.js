/* =========================================================
   BESTIARIO · Fase 3
   Cada monstruo tiene hoja propia a/mobs/<id>.webp (792x160, 6 cuadros de 132x160, igual que los personajes:
   0 frente, 1 frente paso, 2 espalda, 3 espalda paso, 4 lado, 5 lado paso). Mientras la hoja no exista
   se dibuja una piel PROVISIONAL a partir de un cuerpo de raza (prov). Al soltar la hoja real en a/mobs/
   el juego la usa solo, sin tocar código.
   ai: melee | fast (golpe rápido) | charger (embiste) | ranged (ataca de lejos, esquivable) | brute (lento y fuerte)
   ========================================================= */
const MOBS={
 lobo_nieve:{n:'Lobo de nieve',biomes:['meadow','frost','forest'],lv:[1,10],hp:1,spd:1.25,dmg:.9,ai:'fast',sc:.95,xp:1,prov:{b:'beast_m',t:[235,240,255],a:.55,sc:.9}},
 muneco:{n:'Muñeco de entrenamiento',biomes:[],lv:[1,1],hp:5e7,spd:0,dmg:0,ai:'melee',sc:1,xp:0,noq:1,prov:{b:'dwarf_m',t:[190,160,100],a:.4,sc:1}},
 rata_gigante:{n:'Rata gigante',biomes:['meadow','sewer'],lv:[1,9],hp:.8,spd:1.2,dmg:.8,ai:'fast',sc:.8,xp:.8,prov:{b:'beast_f',t:[140,120,105],a:.7,sc:.75}},
 cocodrilo:{n:'Cocodrilo del lago',biomes:['lake','swamp','coast'],lv:[3,18],hp:1.5,spd:.85,dmg:1.05,ai:'charger',sc:1.15,xp:1.4,prov:{b:'orc_f',t:[95,150,90],a:.75,sc:1.05}},
 ahogado:{n:'Ahogado',biomes:['lake','swamp','wreck'],lv:[4,18],hp:1.1,spd:.8,dmg:1,ai:'melee',sc:1,xp:1.2,prov:{b:'undead_m',t:[90,150,190],a:.6,sc:1}},
 oso_polar:{n:'Oso polar',biomes:['frost','ice'],lv:[8,20],hp:2,spd:.8,dmg:1.15,ai:'brute',sc:1.3,rad:80,xp:2,prov:{b:'beast_m',t:[250,250,255],a:.85,sc:1.25}},
 duende_hielo:{n:'Duende de escarcha',biomes:['frost','ice','frostcave'],lv:[8,28],hp:.8,spd:1,dmg:1.1,ai:'ranged',sc:.85,xp:1.5,prov:{b:'elf_f',t:[150,210,255],a:.6,sc:.8}},
 trasgo:{n:'Trasgo',biomes:['forest','mine'],lv:[6,16],hp:1,spd:1.1,dmg:1,ai:'melee',sc:.85,xp:1.1,prov:{b:'orc_m',t:[190,200,90],a:.55,sc:.85}},
 arana_bosque:{n:'Araña del bosque',biomes:['forest','mine','mount'],lv:[8,20],hp:1,spd:1.3,dmg:1.1,ai:'fast',sc:1,xp:1.3,prov:{b:'beast_f',t:[60,45,70],a:.8,sc:.95}},
 ghoul:{n:'Ghoul',biomes:['swamp','sewer','crypt'],lv:[10,26],hp:1.3,spd:1,dmg:1.05,ai:'melee',sc:1,xp:1.6,prov:{b:'undead_f',t:[150,190,130],a:.55,sc:1}},
 bruja_cienaga:{n:'Bruja de la ciénaga',biomes:['swamp'],lv:[12,26],hp:.9,spd:.9,dmg:1.3,ai:'ranged',sc:1,xp:2,prov:{b:'darkelf_f',t:[110,180,90],a:.6,sc:1}},
 cangrejo:{n:'Cangrejo colosal',biomes:['coast','lake','wreck'],lv:[8,18],hp:1.6,spd:.75,dmg:1.1,ai:'brute',sc:1.1,xp:1.5,prov:{b:'dwarf_m',t:[230,110,70],a:.7,sc:1}},
 pirata_muerto:{n:'Pirata no muerto',biomes:['coast','wreck'],lv:[9,20],hp:1.2,spd:1,dmg:1.1,ai:'melee',sc:1,xp:1.7,prov:{b:'undead_m',t:[200,190,150],a:.5,sc:1}},
 yeti:{n:'Yeti',biomes:['ice','frostcave','mount'],lv:[20,34],hp:2.2,spd:.9,dmg:1.4,ai:'charger',sc:1.35,rad:84,xp:2.8,prov:{b:'beast_m',t:[225,240,255],a:.7,sc:1.3}},
 golem_hielo:{n:'Gólem de hielo',biomes:['ice','frostcave'],lv:[22,36],hp:2.8,spd:.6,dmg:1.5,ai:'brute',sc:1.3,rad:86,xp:3.2,prov:{b:'dwarf_m',t:[170,225,255],a:.8,sc:1.25}},
 gargola:{n:'Gárgola',biomes:['mount','forge'],lv:[18,40],hp:1.4,spd:1.05,dmg:1.3,ai:'charger',sc:1.05,xp:2.4,prov:{b:'demon_m',t:[140,140,155],a:.7,sc:1}},
 troll:{n:'Troll de montaña',biomes:['mount'],lv:[18,30],hp:2.4,spd:.7,dmg:1.5,ai:'brute',sc:1.4,rad:88,xp:3,prov:{b:'orc_m',t:[130,150,160],a:.55,sc:1.35}},
 momia:{n:'Momia',biomes:['desert','tomb'],lv:[25,38],hp:1.5,spd:.8,dmg:1.3,ai:'melee',sc:1,xp:2.6,prov:{b:'undead_m',t:[230,215,170],a:.8,sc:1}},
 escorpion:{n:'Escorpión gigante',biomes:['desert','tomb','fire'],lv:[25,40],hp:1.4,spd:1.1,dmg:1.15,ai:'fast',sc:1.05,xp:2.7,prov:{b:'beast_f',t:[200,150,70],a:.8,sc:1}},
 chacal:{n:'Chacal del desierto',biomes:['desert'],lv:[24,36],hp:1.1,spd:1.35,dmg:1.1,ai:'fast',sc:.95,xp:2.2,prov:{b:'beast_m',t:[215,175,110],a:.7,sc:.9}},
 diablillo:{n:'Diablillo',biomes:['fire','forge'],lv:[34,48],hp:1,spd:1.15,dmg:1.5,ai:'ranged',sc:.85,xp:3.4,prov:{b:'demon_f',t:[255,110,60],a:.4,sc:.85}},
 elemental_lava:{n:'Elemental de lava',biomes:['fire','forge'],lv:[34,50],hp:2.6,spd:.7,dmg:1.7,ai:'brute',sc:1.3,rad:90,xp:4,prov:{b:'demon_m',t:[255,140,40],a:.85,sc:1.25}},
 esqueleto:{n:'Esqueleto guerrero',biomes:['crypt','tomb'],lv:[18,34],hp:1.2,spd:1,dmg:1.25,ai:'melee',sc:1,xp:2.2,prov:{b:'undead_m',t:[235,235,225],a:.85,sc:1}},
 cultista:{n:'Cultista de Morgath',biomes:['sewer','crypt'],lv:[6,30],hp:.9,spd:.95,dmg:1.3,ai:'ranged',sc:1,xp:2,prov:{b:'darkelf_m',t:[170,60,60],a:.5,sc:1}},
 golem_cristal:{n:'Gólem de cristal',biomes:['mine'],lv:[8,28],hp:2.5,spd:.65,dmg:1.4,ai:'brute',sc:1.3,rad:84,xp:3,prov:{b:'dwarf_f',t:[170,140,255],a:.8,sc:1.2}},
 /* ---- Nido de la Reina Araña (Nv 14-24) ---- */
 arana_tejedora:{n:'Araña tejedora',biomes:['nest'],lv:[10,22],hp:.9,spd:.95,dmg:1.2,ai:'ranged',sc:1,xp:1.8,prov:{b:'beast_f',t:[110,70,150],a:.8,sc:1}},
 cria_arana:{n:'Cría de araña',biomes:['nest'],lv:[8,18],hp:.6,spd:1.45,dmg:.8,ai:'fast',sc:.7,xp:1,prov:{b:'beast_f',t:[70,50,80],a:.85,sc:.65}},
 reina_arana:{n:'Reina Araña',boss:'nid2',lv:[18,18],hp:11,spd:.85,dmg:1.2,ai:'brute',sc:2,rad:125,cd:1.8,xp:90,prov:{b:'beast_f',t:[90,40,130],a:.85,sc:1.95}},
 /* ---- Templo Hundido (Nv 40-50) ---- */
 sirena_corrupta:{n:'Sirena corrupta',biomes:['temple'],lv:[26,38],hp:.95,spd:1,dmg:1.45,ai:'ranged',sc:1,xp:3.4,prov:{b:'darkelf_f',t:[60,200,170],a:.65,sc:1}},
 guardian_coral:{n:'Guardián de coral',biomes:['temple'],lv:[26,40],hp:2.6,spd:.65,dmg:1.5,ai:'brute',sc:1.3,rad:86,xp:3.8,prov:{b:'dwarf_m',t:[255,130,140],a:.8,sc:1.25}},
 anguila_electrica:{n:'Anguila eléctrica',biomes:['temple'],lv:[26,40],hp:1.1,spd:1.35,dmg:1.3,ai:'fast',sc:1,xp:3.2,prov:{b:'beast_m',t:[120,220,255],a:.7,sc:.9}},
 kraken_menor:{n:'Kraken Menor',boss:'tem2',lv:[38,38],hp:15,spd:.8,dmg:1.35,ai:'brute',sc:2.1,rad:135,cd:1.8,xp:200,prov:{b:'orc_f',t:[60,130,190],a:.85,sc:2}},
 /* ---- Fortaleza de Morgath (Nv 46-60) ---- */
 caballero_oscuro:{n:'Caballero oscuro',biomes:['fort'],lv:[34,48],hp:2.2,spd:.85,dmg:1.55,ai:'melee',sc:1.1,rad:70,xp:4.2,prov:{b:'dwarf_m',t:[60,55,80],a:.85,sc:1.1}},
 inquisidor:{n:'Inquisidor de Morgath',biomes:['fort'],lv:[34,48],hp:1,spd:1,dmg:1.7,ai:'ranged',sc:1,xp:4,prov:{b:'darkelf_f',t:[190,40,60],a:.6,sc:1}},
 perro_infernal:{n:'Perro infernal',biomes:['fort'],lv:[34,48],hp:1.2,spd:1.4,dmg:1.45,ai:'fast',sc:1,xp:3.8,prov:{b:'beast_m',t:[255,70,40],a:.65,sc:1}},
 morgath:{n:'Morgath, el Señor Oscuro',boss:'mor3',lv:[48,48],hp:18,spd:.85,dmg:1.5,ai:'brute',sc:2.25,rad:145,cd:1.7,xp:320,prov:{b:'demon_m',t:[120,40,170],a:.9,sc:2.2}},
 /* ---- Grieta del Vacío: 5 reinos, niveles 50-100 ---- */
 acechador_vacio:{n:'Acechador del Vacío',biomes:['riftA'],lv:[50,58],hp:1.2,spd:1.35,dmg:1.23,ai:'fast',sc:1.0,xp:4.2,prov:{b:'beast_m',t:[150, 60, 220],a:0.7,sc:1}},
 centinela_vacio:{n:'Centinela del Vacío',biomes:['riftA'],lv:[50,58],hp:2.3,spd:0.8,dmg:1.27,ai:'melee',sc:1.15,rad:75,xp:4.4,prov:{b:'dwarf_m',t:[110, 70, 190],a:0.85,sc:1.15}},
 vidente_vacio:{n:'Vidente del Vacío',biomes:['riftA'],lv:[50,58],hp:1.0,spd:1,dmg:1.48,ai:'ranged',sc:1,xp:4.3,prov:{b:'darkelf_f',t:[190, 90, 255],a:0.65,sc:1}},
 heraldo_vacio:{n:'Heraldo del Vacío',boss:'grA2',lv:[60,60],hp:16,spd:0.85,dmg:1.23,ai:'brute',sc:2.3,rad:140,cd:1.7,xp:250,prov:{b:'demon_m',t:[170, 70, 230],a:0.9,sc:2.2}},
 esqueleto_gigante:{n:'Esqueleto gigante',biomes:['riftB'],lv:[60,68],hp:2.6,spd:0.8,dmg:1.27,ai:'brute',sc:1.35,rad:90,xp:4.5,prov:{b:'undead_m',t:[225, 225, 200],a:0.8,sc:1.3}},
 planidera:{n:'Plañidera espectral',biomes:['riftB'],lv:[60,68],hp:1.0,spd:1,dmg:1.52,ai:'ranged',sc:1,xp:4.4,prov:{b:'darkelf_f',t:[150, 230, 210],a:0.6,sc:1}},
 sabueso_osario:{n:'Sabueso del osario',biomes:['riftB'],lv:[60,68],hp:1.3,spd:1.4,dmg:1.27,ai:'fast',sc:1.05,xp:4.3,prov:{b:'beast_m',t:[200, 200, 170],a:0.7,sc:1}},
 rey_huesos:{n:'Rey de los Huesos',boss:'grB2',lv:[70,70],hp:17,spd:0.85,dmg:1.27,ai:'brute',sc:2.4,rad:145,cd:1.7,xp:250,prov:{b:'undead_m',t:[240, 235, 200],a:0.85,sc:2.3}},
 guardian_escarcha:{n:'Guardián de escarcha',biomes:['riftC'],lv:[70,78],hp:2.5,spd:0.8,dmg:1.31,ai:'brute',sc:1.3,rad:85,xp:4.6,prov:{b:'dwarf_m',t:[120, 190, 255],a:0.85,sc:1.25}},
 lobo_ventisca:{n:'Lobo de la ventisca',biomes:['riftC'],lv:[70,78],hp:1.3,spd:1.45,dmg:1.31,ai:'fast',sc:1.1,xp:4.4,prov:{b:'beast_m',t:[190, 235, 255],a:0.8,sc:1.05}},
 hechicero_glacial:{n:'Hechicero glacial',biomes:['riftC'],lv:[70,78],hp:1.0,spd:1,dmg:1.56,ai:'ranged',sc:1,xp:4.5,prov:{b:'darkelf_f',t:[90, 170, 255],a:0.65,sc:1}},
 emperatriz_escarcha:{n:'Emperatriz de la Escarcha',boss:'grC2',lv:[80,80],hp:17,spd:0.85,dmg:1.31,ai:'brute',sc:2.35,rad:145,cd:1.7,xp:250,prov:{b:'orc_f',t:[150, 220, 255],a:0.85,sc:2.2}},
 coloso_magma:{n:'Coloso de magma',biomes:['riftD'],lv:[80,88],hp:2.7,spd:0.75,dmg:1.39,ai:'brute',sc:1.4,rad:95,xp:4.7,prov:{b:'orc_m',t:[255, 90, 30],a:0.8,sc:1.35}},
 salamandra_ardiente:{n:'Salamandra ardiente',biomes:['riftD'],lv:[80,88],hp:1.5,spd:0.95,dmg:1.35,ai:'charger',sc:1.15,xp:4.6,prov:{b:'beast_f',t:[255, 150, 40],a:0.8,sc:1.1}},
 invocador_brasas:{n:'Invocador de brasas',biomes:['riftD'],lv:[80,88],hp:1.0,spd:1,dmg:1.64,ai:'ranged',sc:1,xp:4.6,prov:{b:'darkelf_f',t:[255, 120, 60],a:0.65,sc:1}},
 senor_nucleo:{n:'Señor del Núcleo',boss:'grD2',lv:[90,90],hp:18,spd:0.85,dmg:1.35,ai:'brute',sc:2.45,rad:150,cd:1.7,xp:250,prov:{b:'demon_m',t:[255, 110, 30],a:0.9,sc:2.3}},
 guardian_titan:{n:'Guardián del Titán',biomes:['riftE'],lv:[90,98],hp:2.8,spd:0.8,dmg:1.43,ai:'brute',sc:1.4,rad:95,xp:4.8,prov:{b:'dwarf_m',t:[255, 215, 90],a:0.85,sc:1.35}},
 serafin_caido:{n:'Serafín caído',biomes:['riftE'],lv:[90,98],hp:1.1,spd:1.05,dmg:1.68,ai:'ranged',sc:1.05,xp:4.8,prov:{b:'darkelf_f',t:[255, 235, 150],a:0.6,sc:1.05}},
 bestia_primordial:{n:'Bestia primordial',biomes:['riftE'],lv:[90,98],hp:1.6,spd:1.1,dmg:1.43,ai:'charger',sc:1.25,xp:4.7,prov:{b:'beast_m',t:[255, 200, 70],a:0.75,sc:1.2}},
 titan:{n:'El Titán',boss:'grE2',lv:[100,100],hp:20,spd:0.85,dmg:1.43,ai:'brute',sc:2.6,rad:160,cd:1.6,xp:260,prov:{b:'orc_m',t:[255, 225, 120],a:0.9,sc:2.5}},
 /* ---- jefes: uno por mazmorra con jefe ---- */
 carcelero:{n:'El Carcelero',boss:'clo2',lv:[14,14],hp:14,spd:.8,dmg:1.3,ai:'brute',sc:1.9,rad:120,cd:1.7,xp:60,prov:{b:'orc_m',t:[90,80,95],a:.6,sc:1.8}},
 titan_cristal:{n:'Titán de cristal',boss:'min2',lv:[13,13],hp:13,spd:.7,dmg:1.3,ai:'brute',sc:2,rad:125,cd:1.7,xp:70,prov:{b:'dwarf_m',t:[150,120,255],a:.85,sc:1.9}},
 rey_hielo:{n:'Rey del Hielo',boss:'gru2',lv:[22,22],hp:12,spd:.85,dmg:1.2,ai:'brute',sc:1.9,rad:125,cd:1.9,xp:110,prov:{b:'elf_m',t:[150,215,255],a:.7,sc:1.8}},
 faraon:{n:'Faraón Eterno',boss:'tum2',lv:[26,26],hp:12,spd:.8,dmg:1.15,ai:'brute',sc:1.9,rad:125,cd:1.9,xp:120,prov:{b:'undead_m',t:[255,210,90],a:.8,sc:1.85}},
 capitan_naufrago:{n:'Capitán Naufragio',boss:'nau1',lv:[15,15],hp:10,spd:.9,dmg:1.15,ai:'brute',sc:1.8,rad:115,cd:1.9,xp:60,prov:{b:'undead_m',t:[90,160,170],a:.65,sc:1.75}},
 rey_lich:{n:'Rey Lich',boss:'cri2',lv:[24,24],hp:12,spd:.8,dmg:1.2,ai:'brute',sc:1.9,rad:130,cd:1.9,xp:130,prov:{b:'undead_f',t:[160,90,230],a:.8,sc:1.85}},
 senor_magma:{n:'Señor del Magma',boss:'for2',lv:[34,34],hp:15,spd:.75,dmg:1.3,ai:'brute',sc:2.1,rad:135,cd:1.8,xp:180,prov:{b:'demon_m',t:[255,100,30],a:.9,sc:2}},
 /* ---- Isla Esmeralda (primer mapa nuevo, Nv 22-36). noq:1 = no entra en las cacerías diarias (así las de siempre no cambian) ---- */
 pantera_selva:{n:'Pantera de la selva',biomes:['selva'],lv:[22,30],hp:1.2,spd:1.4,dmg:1.2,ai:'fast',sc:1,xp:2.6,noq:1,prov:{b:'beast_f',t:[40,80,70],a:.8,sc:1}},
 gorila_esmeralda:{n:'Gorila esmeralda',biomes:['selva'],lv:[22,32],hp:2.4,spd:.75,dmg:1.45,ai:'brute',sc:1.3,rad:84,xp:3,noq:1,prov:{b:'beast_m',t:[70,140,85],a:.75,sc:1.25}},
 chaman_selva:{n:'Chamán de la selva',biomes:['selva','ruinas_isla'],lv:[22,34],hp:.95,spd:.95,dmg:1.35,ai:'ranged',sc:1,xp:2.8,noq:1,prov:{b:'darkelf_m',t:[130,210,110],a:.55,sc:1}},
 bucanero_maldito:{n:'Bucanero maldito',biomes:['ruinas_isla'],lv:[26,36],hp:1.6,spd:.95,dmg:1.35,ai:'melee',sc:1.05,xp:3.1,noq:1,prov:{b:'undead_m',t:[90,175,155],a:.6,sc:1.05}},
 guardian_ruinas:{n:'Guardián de las ruinas',biomes:['ruinas_isla'],lv:[28,36],hp:2.6,spd:.65,dmg:1.5,ai:'brute',sc:1.3,rad:86,xp:3.5,noq:1,prov:{b:'dwarf_m',t:[150,175,130],a:.8,sc:1.25}},
 /* ---- Isla de Hielo (Nv 30-42) ---- */
 lobo_artico:{n:'Lobo ártico',biomes:['taiga_hielo'],lv:[30,38],hp:1.1,spd:1.45,dmg:1.25,ai:'fast',sc:1,xp:3.4,noq:1,prov:{b:'beast_m',t:[200,225,245],a:.7,sc:1}},
 oso_escarcha:{n:'Oso de escarcha',biomes:['taiga_hielo'],lv:[31,40],hp:2.8,spd:.7,dmg:1.55,ai:'brute',sc:1.35,rad:88,xp:4,noq:1,prov:{b:'beast_m',t:[235,240,250],a:.8,sc:1.3}},
 espectro_escarcha:{n:'Espectro de escarcha',biomes:['taiga_hielo','glaciar'],lv:[32,40],hp:.95,spd:.95,dmg:1.4,ai:'ranged',sc:1,xp:3.6,noq:1,prov:{b:'undead_f',t:[140,210,255],a:.55,sc:1}},
 yeti_ventisca:{n:'Yeti de la ventisca',biomes:['glaciar'],lv:[34,42],hp:3.2,spd:.7,dmg:1.6,ai:'brute',sc:1.5,rad:96,xp:4.6,noq:1,prov:{b:'orc_m',t:[225,235,245],a:.8,sc:1.45}},
 coloso_cristal:{n:'Coloso de cristal helado',biomes:['glaciar'],lv:[33,41],hp:3,spd:.6,dmg:1.5,ai:'brute',sc:1.35,rad:90,xp:4.2,noq:1,prov:{b:'dwarf_m',t:[150,215,255],a:.85,sc:1.35}},
 /* ---- Isla Volcánica (Nv 36-48) ---- */
 salamandra_ceniza:{n:'Salamandra de ceniza',biomes:['ceniza'],lv:[36,44],hp:1.2,spd:1.4,dmg:1.3,ai:'fast',sc:1,xp:3.8,noq:1,prov:{b:'beast_f',t:[230,90,40],a:.75,sc:1}},
 diablillo_fuego:{n:'Diablillo de fuego',biomes:['ceniza','crater'],lv:[37,46],hp:.95,spd:.95,dmg:1.45,ai:'ranged',sc:1,xp:4,noq:1,prov:{b:'demon_f',t:[255,120,40],a:.6,sc:1}},
 golem_obsidiana:{n:'Gólem de obsidiana',biomes:['ceniza','crater'],lv:[38,46],hp:3.2,spd:.6,dmg:1.55,ai:'brute',sc:1.4,rad:92,xp:4.6,noq:1,prov:{b:'dwarf_m',t:[60,50,75],a:.85,sc:1.4}},
 elemental_magma:{n:'Elemental de magma',biomes:['crater'],lv:[39,48],hp:3,spd:.65,dmg:1.6,ai:'brute',sc:1.4,rad:90,xp:5,noq:1,prov:{b:'demon_m',t:[255,90,20],a:.9,sc:1.35}},
 /* ---- Archipiélago Pirata (Nv 34-46) ---- */
 cangrejo_gigante:{n:'Cangrejo gigante',biomes:['archi'],lv:[34,42],hp:1.7,spd:.85,dmg:1.35,ai:'melee',sc:1.15,xp:3.6,noq:1,prov:{b:'beast_m',t:[220,110,80],a:.75,sc:1.1}},
 contrabandista:{n:'Contrabandista',biomes:['archi','calavera'],lv:[34,42],hp:.95,spd:.95,dmg:1.4,ai:'ranged',sc:1,xp:3.7,noq:1,prov:{b:'human_m',t:[150,70,60],a:.5,sc:1}},
 sirena_maldita:{n:'Sirena maldita',biomes:['archi'],lv:[36,44],hp:1,spd:.95,dmg:1.45,ai:'ranged',sc:1,xp:4,noq:1,prov:{b:'elf_f',t:[70,200,200],a:.6,sc:1}},
 pirata_esqueleto:{n:'Pirata esqueleto',biomes:['archi','calavera'],lv:[35,44],hp:1.6,spd:.95,dmg:1.4,ai:'melee',sc:1.05,xp:4,noq:1,prov:{b:'undead_m',t:[220,215,190],a:.6,sc:1.05}},
 capitan_espectral:{n:'Capitán espectral',biomes:['calavera'],lv:[38,46],hp:3,spd:.7,dmg:1.6,ai:'brute',sc:1.35,rad:88,xp:5,noq:1,prov:{b:'undead_m',t:[120,200,190],a:.7,sc:1.3}},
 /* ---- jefes de las islas ---- */
 reina_ventisca:{n:'Reina de la Ventisca',boss:'hid2',lv:[42,42],hp:15.5,spd:.85,dmg:1.4,ai:'brute',sc:2,rad:130,cd:1.8,xp:240,prov:{b:'elf_f',t:[170,225,255],a:.75,sc:1.9}},
 guardian_sello:{n:'Guardián del Décimo Sello',boss:'sel2',lv:[44,44],hp:20,spd:.8,dmg:1.6,ai:'brute',sc:2.1,rad:135,cd:1.8,xp:320,prov:{b:'undead_m',t:[120,170,255],a:.85,sc:2.05}},
 coloso_lava:{n:'Coloso de Lava',boss:'vod2',lv:[48,48],hp:18,spd:.75,dmg:1.5,ai:'brute',sc:2.1,rad:135,cd:1.8,xp:280,prov:{b:'demon_m',t:[255,110,30],a:.9,sc:2.05}},
 barbaverde:{n:'Barbaverde el Condenado',boss:'pid2',lv:[46,46],hp:16.5,spd:.9,dmg:1.45,ai:'brute',sc:1.95,rad:125,cd:1.8,xp:260,prov:{b:'undead_m',t:[90,200,160],a:.75,sc:1.9}},
 /* ---- jefes mundiales de grupo (wb:1): vagan por la isla, reaparecen a los 10 min; pensados para 3-5 jugadores ---- */
 yeti_alfa:{n:'Yeti Alfa, Rey de la Taiga',boss:'hie1',wb:1,lv:[40,40],hp:36,spd:.8,dmg:1.45,ai:'brute',sc:2.2,rad:140,cd:1.7,xp:600,prov:{b:'orc_m',t:[225,235,245],a:.85,sc:2.15}},
 titan_ceniza:{n:'Titán de Ceniza',boss:'vol1',wb:1,lv:[46,46],hp:40,spd:.75,dmg:1.55,ai:'brute',sc:2.3,rad:145,cd:1.7,xp:700,prov:{b:'demon_m',t:[95,75,75],a:.9,sc:2.2}},
 cangrejo_rey:{n:'Rey Cangrejo Abisal',boss:'pir1',wb:1,lv:[42,42],hp:38,spd:.85,dmg:1.5,ai:'brute',sc:2.2,rad:140,cd:1.7,xp:640,prov:{b:'beast_m',t:[200,80,60],a:.85,sc:2.15}}
};
Object.keys(MOBS).forEach(id=>{const m=MOBS[id];m.id=id;m.reach=m.reach||(m.boss?150:112);m.rad=m.rad||66;m.cd=m.cd||1.8});
/* ---- Mundo nuevo: cada ciudad/región tiene SUS monstruos (ninguno se repite en otra). [id, nombre, cuerpo, color, ia, hp, vel, daño, tamaño, xp, botín] ---- */
const REGIONES={
 w_ciudad:{place:'Llanuras del Reino',lv:[1,6],mobs:[['venado_bravo','Venado bravo','beast_m',[190,140,90],'charger',1.49,1.05,1.22,1,.9,[['piel_lobo',.4],['colmillo',.15]]],['avispa_gigante','Avispa gigante','beast_f',[240,210,70],'fast',0.94,1.4,1.08,.8,.8,[['veneno_escorpion',.3]]],['bandido_camino','Bandido del camino','human_m',[150,120,100],'melee',1.35,1,1.35,.95,1.1,[['mena_hierro',.2],['hueso',.2]]]]},
 w_bosque:{place:'Bosque de Villa Fronda',lv:[6,15],mobs:[['ent_joven','Ent joven','dwarf_m',[110,140,70],'brute',1.77,.7,1.08,1.3,1.6,[['hierba_venenosa',.3],['garra_oso',.2]]],['hada_traviesa','Hada traviesa','elf_f',[200,255,170],'ranged',0.88,1.1,1.39,.75,1.5,[['cristal',.15],['hierba_venenosa',.3]]],['oso_pardo','Oso pardo','beast_m',[120,85,55],'brute',1.74,.8,1.1,1.3,1.7,[['garra_oso',.45],['piel_lobo',.3]]]]},
 w_pantano:{place:'Ciénagas de Puerto Cieno',lv:[9,19],mobs:[['sapo_venenoso','Sapo venenoso','beast_f',[90,170,80],'ranged',0.84,1,1.07,.9,1.5,[['veneno_escorpion',.4]]],['sanguijuela','Sanguijuela gigante','beast_m',[110,60,70],'fast',0.91,1.3,1,1,1.5,[['alga',.3],['colmillo',.2]]],['zombi_lodo','Zombi del lodo','undead_m',[110,120,70],'melee',1.07,.75,0.84,1.05,1.7,[['hueso',.4],['alga',.2]]]]},
 w_montana:{place:'Cumbres de Kar-Dun',lv:[14,26],mobs:[['enano_renegado','Enano renegado','dwarf_m',[170,120,90],'melee',0.96,.95,0.89,.9,2.2,[['mena_hierro',.45]]],['golem_roca','Gólem de roca','dwarf_m',[130,130,140],'brute',1.53,.6,0.88,1.4,2.6,[['mena_hierro',.4],['cristal',.15]]],['murcielago_cueva','Murciélago de cueva','beast_f',[70,60,90],'fast',0.79,1.5,1.09,.8,1.9,[['colmillo',.3]]]]},
 w_escarcha:{place:'Tundra de Escarcha',lv:[20,31],mobs:[['mamut_lanudo','Mamut lanudo','beast_m',[150,120,100],'brute',1.56,.65,0.87,1.5,3,[['piel_lobo',.4],['colmillo',.4]]],['elfo_nieve','Elfo de la nieve','elf_f',[200,230,255],'ranged',0.73,1,1.18,.95,3,[['esquirla_hielo',.4]]],['zorro_artico','Zorro ártico','beast_f',[245,245,255],'fast',0.8,1.45,1.07,.8,2.6,[['piel_lobo',.5]]]]},
 w_ankra:{place:'Dunas de Ankrahmun',lv:[22,34],mobs:[['cobra_real','Cobra real','beast_f',[120,170,70],'fast',0.76,1.35,1.03,.95,2.8,[['veneno_escorpion',.5]]],['sacerdote_momia','Sacerdote momificado','undead_m',[215,195,140],'ranged',0.79,.85,0.99,1.05,3,[['hueso',.4],['esencia_vacio',.1]]],['escarabajo_carronero','Escarabajo carroñero','beast_m',[60,80,70],'melee',0.95,.9,0.82,1,2.7,[['pinza',.45]]]]},
 w_khet:{place:'Oasis de Khet',lv:[26,36],mobs:[['nomada_saqueador','Nómada saqueador','human_m',[200,160,100],'melee',0.83,1.1,0.86,1,3.2,[['mena_hierro',.3],['hueso',.2]]],['genio_oasis','Genio del oasis','demon_m',[90,190,230],'ranged',0.66,1,1.08,1.1,3.5,[['cristal',.25]]],['camello_salvaje','Camello salvaje','beast_m',[210,170,110],'charger',0.99,.95,0.72,1.25,3,[['piel_lobo',.4]]]]},
 w_darashia:{place:'Sierras de Darashia',lv:[30,41],mobs:[['esfinge_menor','Esfinge menor','beast_m',[225,200,130],'brute',1.51,.7,0.93,1.35,3.8,[['cristal',.2],['mena_hierro',.3]]],['serpiente_arena','Serpiente de arena','beast_f',[230,190,100],'charger',0.9,1.1,0.99,1.1,3.6,[['veneno_escorpion',.45]]],['brujo_desierto','Brujo del desierto','darkelf_f',[180,110,60],'ranged',0.74,.95,1.21,1,4,[['esencia_vacio',.15],['cristal',.2]]]]},
 w_palma:{place:'Selvas de Puerto Palma',lv:[10,20],mobs:[['cangrejo_coco','Cangrejo de coco','dwarf_m',[200,90,60],'brute',1.61,.75,1.14,1,1.7,[['pinza',.5]]],['pirata_isla','Pirata de isla','human_m',[90,130,180],'melee',1.08,1,1.08,1,1.8,[['mena_hierro',.25],['alga',.2]]],['mono_saqueador','Mono saqueador','beast_f',[150,100,60],'fast',1,1.45,1.16,.85,1.6,[['colmillo',.25]]]]},
 w_brisa:{place:'Costas de Isla Brisa',lv:[16,27],mobs:[['tortuga_gigante','Tortuga gigante','dwarf_m',[90,150,110],'brute',1.55,.55,0.81,1.4,2.4,[['pinza',.35],['alga',.3]]],['gaviota_gigante','Gaviota gigante','beast_f',[235,240,245],'fast',0.73,1.5,1.1,.9,2.2,[['colmillo',.3]]],['chaman_brisa','Chamán de la brisa','elf_m',[120,200,220],'ranged',0.72,1,1.11,1,2.7,[['alga',.4],['cristal',.15]]]]}};
/* zona lejana de cada ciudad (estilo Tibia: más lejos = más peligro): especies propias, más fuertes */
Object.assign(REGIONES,{
 wd_ciudad:{place:'Monte Alto del Reino',lv:[12,24],mobs:[['huargo_llanura','Huargo de la llanura','beast_m',[110,100,100],'charger',1.82,1.1,1.28,1.3,2.4,[['piel_lobo',.5],['colmillo',.3]]],['capitan_bandido','Capitán bandido','human_m',[120,70,60],'melee',1.93,1,1.21,1.1,2.8,[['mena_hierro',.4],['hueso',.2]]]]},
 wd_bosque:{place:'Corazón del Bosque',lv:[18,30],mobs:[['ent_anciano','Ent anciano','dwarf_m',[80,110,60],'brute',2.55,.6,1.28,1.6,3.2,[['hierba_venenosa',.4],['garra_oso',.3]]],['reina_hadas','Reina de las hadas','elf_f',[255,170,230],'ranged',1.32,1.05,1.68,1.1,3.6,[['cristal',.3]]]]},
 wd_pantano:{place:'Fango Profundo',lv:[22,34],mobs:[['hidra_fango','Hidra del fango','beast_f',[70,110,60],'brute',2.22,.7,1.26,1.5,3.6,[['veneno_escorpion',.5],['alga',.3]]],['bruja_lodo','Bruja del lodo','darkelf_f',[100,130,70],'ranged',1.15,.95,1.65,1.05,4,[['esencia_vacio',.15],['alga',.3]]]]},
 wd_montana:{place:'Picos Rotos de Kar-Dun',lv:[30,44],mobs:[['troll_cumbres','Troll de las cumbres','orc_m',[110,120,130],'brute',2.34,.65,1.31,1.5,4.5,[['mena_hierro',.5],['cristal',.2]]],['wyvern_roca','Wyvern de roca','demon_m',[120,120,130],'charger',1.58,1.1,1.32,1.3,4.8,[['colmillo',.4],['cristal',.25]]]]},
 wd_escarcha:{place:'Glaciar Negro',lv:[34,46],mobs:[['gigante_escarcha','Gigante de escarcha','orc_m',[170,210,240],'brute',2.21,.6,1.29,1.6,5,[['esquirla_hielo',.5],['garra_oso',.3]]],['bruja_nieves','Bruja de las nieves','elf_f',[220,235,255],'ranged',1.16,1,1.67,1.05,5.2,[['esquirla_hielo',.5],['cristal',.2]]]]},
 wd_ankra:{place:'Tumbas de Ankrahmun',lv:[36,48],mobs:[['faraon_menor','Faraón menor','undead_m',[240,210,90],'ranged',1.3,.9,1.43,1.2,5.4,[['esencia_vacio',.2],['hueso',.4]]],['golem_arenisca','Gólem de arenisca','dwarf_m',[210,170,110],'brute',2.22,.6,1.23,1.5,5.2,[['mena_hierro',.4],['cristal',.2]]]]},
 wd_khet:{place:'Ruinas Hundidas de Khet',lv:[40,52],mobs:[['efrit','Efrit','demon_m',[60,170,230],'ranged',1.4,1,1.59,1.2,6,[['cristal',.35],['esencia_vacio',.15]]],['cocodrilo_ancestral','Cocodrilo ancestral','beast_m',[90,120,60],'charger',1.86,.85,1.2,1.5,6,[['pinza',.4],['colmillo',.4]]]]},
 wd_darashia:{place:'Dunas Malditas',lv:[44,56],mobs:[['gusano_colosal','Gusano de arena colosal','beast_m',[220,190,130],'brute',2.26,.7,1.35,1.7,6.8,[['pinza',.5],['cristal',.25]]],['sombra_sultan','Sombra del sultán','undead_m',[90,60,120],'ranged',1.3,.95,1.6,1.1,7,[['esencia_vacio',.3],['hueso',.4]]]]},
 wd_palma:{place:'Jungla Honda de Palma',lv:[24,36],mobs:[['pirata_capitan','Capitán pirata','human_m',[200,60,60],'melee',1.61,1,1.11,1.15,4,[['mena_hierro',.4],['alga',.25]]],['tigre_jungla','Tigre de la jungla','beast_m',[230,150,50],'charger',1.44,1.25,1.24,1.25,3.8,[['piel_lobo',.5],['colmillo',.4]]]]},
 wd_brisa:{place:'Acantilados de Brisa',lv:[30,42],mobs:[['elemental_tormenta','Elemental de tormenta','demon_f',[150,200,255],'ranged',1.49,1,1.43,1.2,4.6,[['cristal',.3],['alga',.2]]],['tortuga_ancestral','Tortuga ancestral','dwarf_m',[60,120,90],'brute',2.64,.5,1.19,1.7,4.4,[['pinza',.5],['alga',.4]]]]}});
Object.keys(REGIONES).forEach(bi=>REGIONES[bi].mobs.forEach(r=>{MOBS[r[0]]={id:r[0],n:r[1],biomes:[bi],lv:REGIONES[bi].lv,hp:r[5],spd:r[6],dmg:r[7],ai:r[4],sc:r[8],xp:r[9],noq:1,reach:112,rad:66,cd:1.8,prov:{b:r[2],t:r[3],a:.7,sc:r[8]}}}));



/* Estilo Tibia: algunas especies viven en varias regiones (las únicas de cada región siguen siendo solo suyas) */
const COMPARTIDOS={w_ciudad:['rata_gigante','lobo_nieve'],wd_ciudad:['trasgo','troll'],w_bosque:['lobo_nieve','trasgo','arana_bosque'],wd_bosque:['arana_bosque','troll'],
 w_pantano:['cocodrilo','ahogado','rata_gigante'],wd_pantano:['ghoul','bruja_cienaga','cocodrilo'],w_montana:['trasgo','arana_bosque'],wd_montana:['troll','gargola'],
 w_escarcha:['lobo_nieve','oso_polar'],wd_escarcha:['yeti','golem_hielo','oso_polar'],w_ankra:['escorpion','chacal'],wd_ankra:['momia','ghoul'],
 w_khet:['chacal','escorpion','cocodrilo'],wd_khet:['momia','escorpion'],w_darashia:['chacal','escorpion'],wd_darashia:['momia','gargola'],
 w_palma:['cangrejo','pirata_muerto','ahogado'],wd_palma:['pirata_muerto','cocodrilo'],w_brisa:['cangrejo','ahogado'],wd_brisa:['pirata_muerto','gargola']};
Object.keys(COMPARTIDOS).forEach(bi=>COMPARTIDOS[bi].forEach(id=>{if(MOBS[id]&&!MOBS[id].biomes.includes(bi))MOBS[id].biomes.push(bi)}));
/* ---- Abismo Eterno: 20 reinos de 2 pisos (Nv 100-300), generados con esta tabla. Cada reino: 3 monstruos + 1 jefe ---- */
const ABISMO=[
 ['Páramo de Ceniza Eterna','ASH','crypt',['Errante de ceniza','Coloso calcinado','Hechicero cenizo'],'Rey Ceniciento'],
 ['Arboleda Marchita','DIRT','crypt',['Ent marchito','Lobo de savia negra','Dríade corrupta'],'Madre Raíz'],
 ['Desierto de Cristal','SAND','crypt',['Escarabajo de cristal','Gólem de sal','Hechicera de espejismos'],'Faraón de Vidrio'],
 ['Catacumbas Sumergidas','BRICK','crypt',['Ahogado ancestral','Mastín abisal','Sacerdote anegado'],'Kraken Cadavérico'],
 ['Cumbres de la Tormenta','GRAVEL','mine',['Gigante de rayos','Grifo tormentoso','Chamán del trueno'],'Señor de la Tormenta'],
 ['Ciudad de Espejos','BRICK','crypt',['Guardián de azogue','Reflejo hambriento','Ilusionista roto'],'El Gran Reflejo'],
 ['Selva de Ónix','DIRT','crypt',['Coloso de ónix','Pantera de obsidiana','Cazador de sombras verdes'],'Reina Pantera'],
 ['Fosa de Obsidiana','ASH','crypt',['Titán de obsidiana','Sabueso de brasas negras','Brujo de la fosa'],'Archidemonio de la Fosa'],
 ['Santuario Caído','COBBLE','crypt',['Paladín caído','Ángel mutilado','Clérigo del olvido'],'Arcángel Roto'],
 ['Glaciar Profundo','ICE','mine',['Coloso de hielo azul','Oso de escarcha eterna','Bruja de la ventisca'],'Leviatán Helado'],
 ['Forja Infernal','ASH','crypt',['Yunque viviente','Perro de fundición','Maestro de la forja'],'Herrero del Infierno'],
 ['Jardín Astral','CAVE','mine',['Guardián de estrellas','Mariposa de nova','Jardinero cósmico'],'Flor Primordial'],
 ['Templo del Eclipse','BRICK','crypt',['Monje del eclipse','Serpiente lunar','Oráculo eclipsado'],'Sumo Sacerdote Eclipse'],
 ['Abismo de Sombras','ASH','crypt',['Gigante de sombras','Acechador sin rostro','Nigromante de la nada'],'Devorador de Luz'],
 ['Laberinto de Huesos','GRAVEL','crypt',['Minotauro de huesos','Quimera esquelética','Ocultista del laberinto'],'Rey Minotauro'],
 ['Ciudadela Cósmica','COBBLE','crypt',['Centinela cósmico','Cometa vivo','Astrónomo loco'],'Emperador Estelar'],
 ['Trono Carmesí','BRICK','crypt',['Verdugo carmesí','Murciélago de sangre','Condesa de la sangre'],'Rey Carmesí'],
 ['Corazón del Vacío','ASH','crypt',['Coloso del vacío profundo','Devorador sin forma','Vidente del fin'],'Latido del Vacío'],
 ['Umbral de la Eternidad','SAND','crypt',['Guardián del tiempo','Reloj demoníaco','Cronomante'],'Señor del Tiempo'],
 ['Cámara Primigenia','COBBLE','crypt',['Gigante primigenio','Bestia del origen','Voz del principio'],'El Primigenio']];
(function(){const hsl=(h,s,l)=>{s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12,c=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(255*c)};return[f(0),f(8),f(4)]};
 const TANK=['dwarf_m','orc_m','undead_m','demon_m'],FAST=['beast_m','beast_f'],RNG=['darkelf_f','elf_f','undead_f','darkelf_f'],BOSS=['demon_m','orc_m','undead_m','orc_f','demon_f'];
 ABISMO.forEach((R,i)=>{const L='FGHIJKLMNOPQRSTUVWXY'[i],base=100+10*i,col=hsl((i*37+10)%360,70,62),bi='rift'+L,k=(s)=>'ab'+L+s;
  MOBS[k('t')]={n:R[3][0],biomes:[bi],lv:[base,base+8],hp:2.8,spd:.8,dmg:1.36,ai:'brute',sc:1.4,rad:95,xp:4.8,prov:{b:TANK[i%4],t:col,a:.85,sc:1.35}};
  MOBS[k('f')]={n:R[3][1],biomes:[bi],lv:[base,base+8],hp:1.5,spd:1.3,dmg:1.36,ai:i%3===0?'charger':'fast',sc:1.15,xp:4.8,prov:{b:FAST[i%2],t:col,a:.75,sc:1.1}};
  MOBS[k('r')]={n:R[3][2],biomes:[bi],lv:[base,base+8],hp:1.1,spd:1,dmg:1.62,ai:'ranged',sc:1.05,xp:4.9,prov:{b:RNG[i%4],t:col,a:.65,sc:1.05}};
  MOBS[k('b')]={n:R[4],boss:'gr'+L+'2',lv:[base+10,base+10],hp:20,spd:.85,dmg:1.36,ai:'brute',sc:2.4+i*.01,rad:150,cd:1.6,xp:270,prov:{b:BOSS[i%5],t:col,a:.9,sc:2.4}};
  ['t','f','r','b'].forEach(s=>{const m=MOBS[k(s)];m.id=k(s);m.reach=m.boss?150:112;m.rad=m.rad||66;m.cd=m.cd||1.8})})})();

const BOSS_OF={};Object.values(MOBS).forEach(m=>{if(m.boss)BOSS_OF[m.boss]=m.id});
const ZONE_BIOME={'Pradera Nevada':'meadow','Lago del Pescador':'lake','Bosque Helado':'frost','Bosque Antiguo':'forest','Pantano Podrido':'swamp','Marismas Podridas':'swamp','Costa Rota':'coast','Glaciar Eterno':'ice','Cordillera del Norte':'mount','Cordillera Este':'mount','Montaña del Vigía':'mount','Mina de Cristal (entrada)':'mount','Desierto Dorado':'desert','Cordillera Ígnea':'fire','Tierras Quemadas':'fire','Selva Esmeralda':'selva','Ruinas del Norte':'ruinas_isla','Taiga Helada':'taiga_hielo','Glaciar Cristalino':'glaciar','Laderas de Ceniza':'ceniza','Cráter del Volcán':'crater','Islotes Piratas':'archi','Isla Calavera':'calavera'};
const DUNGEON_BIOME={sel:'crypt',nid:'nest',hid:'glaciar',vod:'crater',pid:'calavera',tem:'temple',mor:'fort',clo:'sewer',min:'mine',gru:'frostcave',tum:'tomb',nau:'wreck',cri:'crypt',for:'forge',grA:'riftA',grB:'riftB',grC:'riftC',grD:'riftD',grE:'riftE'};
'FGHIJKLMNOPQRSTUVWXY'.split('').forEach(L=>{DUNGEON_BIOME['gr'+L]='rift'+L});
function biomeOf(L,spw){
  if(spw.bi)return spw.bi;
  const p=DUNGEON_BIOME[(L.id||'').slice(0,3)];if(p)return p;
  const tx=((spw.x0+spw.x1)/2)/TS,ty=((spw.y0+spw.y1)/2)/TS;
  for(const z of L.zones||[]){if(ZONE_BIOME[z.n]&&tx>=z.x0&&tx<=z.x1&&ty>=z.y0&&ty<=z.y1)return ZONE_BIOME[z.n]}
  return 'meadow'}
function pickMob(L,spw){
  const bi=biomeOf(L,spw);let c=Object.values(MOBS).filter(m=>!m.boss&&m.biomes.includes(bi));
  if(!c.length)c=Object.values(MOBS).filter(m=>!m.boss&&m.biomes.includes('meadow'));
  const mid=(spw.lv[0]+spw.lv[1])/2,w=c.map(m=>1/(1+Math.max(0,m.lv[0]-mid,mid-m.lv[1])*.4));
  let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<c.length;i++){r-=w[i];if(r<=0)return c[i]}return c[0]}
/* hoja del monstruo: real si existe, si no piel provisional teñida desde un cuerpo de raza */
const mobSheets={};
function mobStrip(id){
  const m=MOBS[id],real=IMG('a/mobs/'+id+'.webp');
  if(ok(real))return {im:real,real:1,k:1};
  if(mobSheets[id])return mobSheets[id];
  let src=IMG(BODY_SRC(m.prov.b));if(!ok(src))return null;src=flipSides(src,m.prov.b);
  const c=mk(792,160),g=c.getContext('2d');g.drawImage(src,0,0);
  const d=g.getImageData(0,0,792,160),a=m.prov.a,t=m.prov.t,q=d.data;
  for(let i=0;i<q.length;i+=4){if(q[i+3]<8)continue;const l=Math.min(1.15,(q[i]*.3+q[i+1]*.59+q[i+2]*.11)/255*1.12);
    q[i]=q[i]*(1-a)+Math.min(255,l*t[0])*a;q[i+1]=q[i+1]*(1-a)+Math.min(255,l*t[1])*a;q[i+2]=q[i+2]*(1-a)+Math.min(255,l*t[2])*a}
  g.putImageData(d,0,0);return mobSheets[id]={im:c,real:0,k:m.prov.sc/m.sc*m.sc};
}
const mobIcons={};
function mobIcon(id){const st=mobStrip(id);if(!st)return mk(22,22);if(mobIcons[id]&&mobIcons[id].r===st.real)return mobIcons[id].c;
  const c=mk(22,22),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(st.im,0,0,132,160,2,0,18,22);mobIcons[id]={c,r:st.real};return c}
/* Escala de los jefes según los jugadores que peleen juntos (compartido.js y evento.js).
   La vida del jefe = base × N^alfa (N = jugadores cerca): con más gente cae más rápido pero no se derrite.
   WB_HP: los jefes mundiales de grupo (wb) tienen 1.5× la vida de antes porque están pensados para 3-5 jugadores. */
const WB_HP=1.5,BOSS_ALPHA={wb:.8,boss:.7},BOSS_SC_R=1000,EVT_ALPHA=.75;
