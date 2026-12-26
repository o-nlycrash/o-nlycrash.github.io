// Cuarto tomo: los poderes de los que pasan del nivel 150. fx: dibujo de base, ti: color, gr: numero, epi: remate propio (ver fx)
export const TOMO4=(fis,mag)=>{ const RO=[1,.14,.10],OR=[1,.84,.40],HI=[.45,.85,1],PL=[.80,.88,1],MU=[.78,.12,.30],VE=[.45,1,.35],EN=[.72,.45,1],FU=[1,.35,.06],TI=[.72,.55,.25],NO=[.42,.20,.75];
 return [[
  {id:'marea0',n:'Marea de acero',mana:380,niv:170,cd:8,rad:3.4,t:'yo',f:fis(3.5,5.9),fx:'torbellino',ti:PL,gr:4,epi:'corte'},{id:'cuchilla',n:'Cuchilla del cometa',mana:300,niv:210,cd:10,alc:6.4,anc:1.4,t:'linea',f:fis(4.2,7),fx:'onda',ti:OR,gr:2,epi:'grieta'},
  {id:'sangrar',n:'Corazón de hierro',mana:480,niv:250,cd:20,t:'cura',f:mag(24,900,36,1400),fx:'voluntad',ti:RO,gr:3,epi:'luz'},{id:'quiebra',n:'Quiebramundos',mana:620,niv:300,cd:16,rad:4.2,t:'yo',f:fis(5.6,9.2),aturde:1.4,fx:'rompe',ti:OR,gr:3,epi:'grieta'},
  {id:'ejecuta',n:'Ejecución',mana:560,niv:360,cd:24,alc:1.8,t:'uno',f:fis(13,20),fx:'aniquila',ti:RO,gr:3,epi:'corte'},{id:'tempestad',n:'Tempestad de espadas',mana:820,niv:430,cd:12,rad:4,t:'yo',f:fis(6.4,10.6),fx:'torbellino',ti:OR,gr:5,epi:'corte'},
  {id:'fin0',n:'El último caballero',mana:1600,niv:500,cd:60,g:4,rad:5.4,t:'yo',f:fis(15,24),aturde:2,fx:'titan',ti:PL,gr:5,epi:'cielo'}],
 [
  {id:'enjambre',n:'Enjambre de virotes',mana:260,niv:170,cd:6,alc:6,rad:3,t:'zona',f:fis(2.6,4.4),fx:'diluvio',ti:HI,gr:3,epi:'luz'},{id:'halo',n:'Halo del alba',mana:380,niv:210,cd:4,rad:4,t:'yo',f:mag(13,120,20,215),fx:'caldera',ti:OR,gr:3,epi:'luz'},
  {id:'gracia4',n:'Gracia del cielo',mana:420,niv:250,cd:1,t:'cura',f:mag(26,520,40,860),fx:'alba',rad:.1,ti:HI,gr:4,epi:'luz'},{id:'cometa',n:'Virote cometa',mana:320,niv:300,cd:8,alc:8,anc:1.3,t:'linea',f:fis(5,8.3),fx:'perfora',ti:OR,gr:3,epi:'grieta'},
  {id:'sentencia1',n:'Sentencia del cielo',mana:420,niv:360,cd:20,alc:6.4,t:'uno',f:fis(8.6,13.5),fx:'juicio',ti:PL,gr:3,epi:'cielo'},{id:'galaxia',n:'Mil estrellas',mana:560,niv:430,cd:8,alc:6.4,rad:3.6,t:'zona',f:fis(5,8.4),fx:'diluvio',ti:PL,gr:4,epi:'cielo'},
  {id:'fin1',n:'El primer amanecer',mana:2200,niv:500,cd:60,g:4,rad:5.4,t:'yo',f:mag(44,520,68,900),fx:'cielo',ti:OR,gr:5,epi:'cielo'}],
 [
  {id:'orbe2',n:'Orbe abrasador',mana:420,niv:170,cd:6,alc:6,rad:3,t:'zona',f:mag(9,90,14,165),fx:'estallido',ti:FU,gr:4,epi:'grieta'},{id:'cadena4',n:'Cadena de tormentas',mana:380,niv:210,cd:6,alc:6.2,t:'cadena',k:6,f:mag(11.5,110,18,205),fx:'cadena',ti:PL,gr:3,epi:'rayo'},
  {id:'vigor2',n:'Marea de vida',mana:480,niv:250,cd:5,rad:5,t:'cura',f:mag(24,420,36,700),fx:'renacer',ti:EN,gr:4,epi:'luz'},{id:'haz4',n:'Haz del vacío',mana:520,niv:300,cd:8,alc:8.4,anc:1.4,t:'linea',f:mag(15,150,24,275),fx:'haz',ti:NO,gr:4,epi:'grieta'},
  {id:'juicio2',n:'Fulgor final',mana:560,niv:360,cd:20,alc:6.4,t:'uno',f:mag(30,340,47,610),fx:'saeta',ti:PL,gr:5,epi:'rayo'},{id:'meteoro4',n:'Caída de estrellas',mana:1300,niv:430,cd:24,alc:6,rad:4.6,t:'zona',f:mag(24,270,38,480),fx:'meteoros',ti:FU,gr:4,epi:'cielo'},
  {id:'fin2',n:'Eclipse total',mana:3600,niv:500,cd:60,g:4,alc:6.4,rad:5.6,t:'zona',f:mag(48,560,74,980),fx:'solneg',ti:NO,gr:5,epi:'cielo'}],
 [
  {id:'avalan3',n:'Avalancha viva',mana:420,niv:170,cd:6,alc:6,rad:3,t:'zona',f:mag(8.6,86,13.4,158),frena:3,fx:'granizo',ti:HI,gr:4,epi:'grieta'},{id:'zarzal',n:'Zarzal eterno',mana:360,niv:210,cd:6,alc:5.6,ang:.8,t:'cono',f:mag(10,100,15.6,185),dot:[6,.14,'envenena'],fx:'espinas',ti:VE,gr:3,epi:'grieta'},
  {id:'savia4',n:'Savia del árbol madre',mana:560,niv:250,cd:2,t:'cura',rad:5,f:mag(32,600,48,980),fx:'renacer',ti:VE,gr:4,epi:'luz'},{id:'glaciar4',n:'Grieta glacial',mana:500,niv:300,cd:8,alc:8,anc:1.4,t:'linea',f:mag(14,142,22.5,262),frena:4,fx:'haz',ti:HI,gr:4,epi:'grieta'},
  {id:'colera',n:'Cólera de la montaña',mana:540,niv:360,cd:20,alc:6.2,t:'uno',f:mag(28.5,325,45,585),aturde:1.4,fx:'roca',ti:TI,gr:5,epi:'grieta'},{id:'diluvio3',n:'Diluvio ancestral',mana:1250,niv:430,cd:24,rad:4.8,t:'yo',f:mag(23,258,36.5,460),frena:5,fx:'invierno',ti:HI,gr:4,epi:'cielo'},
  {id:'fin3',n:'El bosque despierta',mana:3500,niv:500,cd:60,g:4,rad:5.8,t:'yo',f:mag(46,540,71,940),raiz:3,fx:'ira',ti:VE,gr:5,epi:'cielo'}]] };
