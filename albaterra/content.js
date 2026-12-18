// Contenido: sets raros de jefes, quests especiales con recompensa elegida, nombres de mazmorras y raids
(function(){
EQ.l='';SLOTN.l='Piernas';
const _def=def;def=function(){let d=_def();if(ITEMS[EQ.l])d+=ITEMS[EQ.l].v;return d};
const SN={a:'Armadura',h:'Yelmo',s:'Escudo',b:'Botas',l:'Grebas',r:'Anillo'},EM={a:'🛡️',h:'⛑️',s:'🔰',b:'🥾',l:'👖',r:'💍'},WEM={Espada:'⚔️',Hacha:'🪓',Maza:'🔨',Lanza:'🔱',Katana:'🗡️',Alabarda:'🪓'};
const WN=['Espada','Hacha','Maza','Lanza','Katana','Alabarda'],WWT={w:25,a:60,h:16,s:26,b:12,l:30,r:1},BP={w:800,a:600,h:250,s:450,b:250,l:350,r:900};
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_');
function addItem(t,n,R,mult){const A=8+.5*R,id='x_'+slug(n);
 const v=t==='w'?Math.round((10+.8*R)*mult):t==='a'?Math.round(A*mult):t==='h'?Math.round(A*.3*mult):t==='s'?Math.round(A*.6*mult):t==='b'?Math.round(A*.2*mult):t==='l'?Math.round(A*.5*mult):0;
 const it={n,t,v:Math.max(t==='r'?0:1,v),p:Math.round(BP[t]*Math.pow(R,1.1)*mult*2),e:t==='w'?(WEM[n.split(' ')[0]]||'⚔️'):EM[t],wt:WWT[t],req:R,rare:1};
 if(t==='b')it.sp=1.12+Math.min(.18,R/3000)+.04;if(t==='r')it.mr=1+Math.min(.8,R/500);
 ITEMS[id]=it;NM[n]=id;SELLP[n]=Math.round(it.p*.4);return id}
// ---- sets raros que solo caen de jefes (poca probabilidad) ----
const BANDS=[[18,'Rey Trasgo'],[30,'Cíclope Mayor'],[45,'Minotauro Bravo'],[60,'Bruja Oscura'],[75,'Dragón Verde'],[95,'Dragón Señor'],[115,'Demonio Menor'],[140,'Hidra Antigua'],[170,'Behemot'],[205,'Fénix Negro'],[245,'Coloso Azul'],[285,'Heraldo Abismal'],[330,'Titán Roto'],[385,'Eclipse Real'],[440,'Serafín Caído'],[480,'Rey del Alba']];
const BSET=BANDS.map(([R,nm],i)=>'wahsbl'.split('').map(t=>addItem(t,(t==='w'?WN[i%WN.length]:SN[t])+' de '+nm,R,1.32)));
const _dl=dropLoot;dropLoot=function(m){_dl(m);try{const L=m.lv||1;let bi=-1;for(let i=0;i<BANDS.length;i++)if(BANDS[i][0]<=L+6)bi=i;if(bi<0)return;
 const p=m.boss?(m.rare?.12:.07):(L>=40?.002:0);if(Math.random()<p){const set=BSET[Math.max(0,bi-(Math.random()<.35?1:0))],it=ITEMS[set[Math.floor(Math.random()*6)]];
  LOOT.push({x:m.x,y:m.y+.4,k:it.n,n:1,e:it.e,t:0});say('¡Botín raro de jefe: '+it.n+'!')}}catch(e){}};
// ---- quests especiales (elige 1 recompensa, una sola vez) ----
// [nombre, nivel, jefe, tema del equipo, piezas ofrecidas]
const QR=[['Sala del Oso',6,'Oso Anciano','Oso','ah'],['Guardia Novato',8,'Capitán Bandido','Guardia','was'],['Cadáver de Dragón',10,'Dragoncillo Hambriento','Cobre','sh'],['La Katana',12,'Maestro Ronin','Ronin','wh'],
['Torre Torcida',15,'Brujo Menor','Torre','al'],['Cripta Olvidada',18,'Rey Esqueleto','Cripta','hs'],['Faro de la Bruma',22,'Guardián del Faro','Faro','wb'],['La Carga del Padre',25,'Espectro del Padre','Capa Vieja','al'],
['Escudo del Grifo',28,'Grifo Gigante','Grifo','sw'],['Cámara del Mago Loco',32,'Mago Loco','Loco','hr'],['Koshei el Inmortal',36,'Koshei','Koshei','lb'],['Fibula Profunda',40,'Cíclope Rey','Fibula','wsh'],
['La Orden del Cuervo',44,'Gran Cuervo','Cuervo','ahb'],['Hacha de Fuego',50,'Señor del Fuego','Llama','wr'],['Reina de las Banshees',55,'Reina Banshee','Banshee','bw'],['Escudo Vampiro',60,'Conde Vampiro','Vampiro','sw'],
['Pozos de Fuego',66,'Archidemonio Menor','Infierno','alw'],['Behemot',72,'Behemot Primordial','Behemot','sal'],['Esferas Elementales',78,'Guardián Elemental','Esfera','ahl'],['Laberinto del Minotauro',84,'Minotauro Rey','Laberinto','wsh'],
['Gruta de la Hidra',90,'Hidra Madre','Hidra','alb'],['Casco Demoníaco',96,'Demonio Guardián','Demoníaco','hsb'],['El Aniquilador',100,'Demonio Mayor','Demonio','awl'],['Roble Demoníaco',110,'Roble Demonio','Roble','lsr'],
['Inquisición I',120,'Inquisidor Oscuro','Inquisidor','ahw'],['Inquisición II',130,'Inquisidor Supremo','Gran Inquisidor','slb'],['Ascensión del Brujo Supremo',140,'Ferumbrás','Grieta','ahw'],['Corazón de la Destrucción',150,'Corazón Ardiente','Destrucción','aws'],
['Cortes del Sueño',165,'Reina de la Pesadilla','Pesadilla','hlr'],['Ciudad Oculta',180,'Soberano Subterráneo','Hondura','swa'],['Islas de Hielo',195,'Gran Mamut Blanco','Glaciar','abl'],['Tierra del Mal',210,'Señor del Mal','Maldad','wah'],
['Marea Negra',225,'Leviatán','Marea','sbl'],['Guerra de las Almas I',240,'Devorador de Almas','Alma','awl'],['Devoradora de Almas',255,'Madre de Almas','Segador','hsw'],['Sangre Podrida',270,'Tirano Pútrido','Putrefacto','alb'],
['Ordalía Primigenia',285,'Primigenio','Primigenio','whs'],['Torre del Eclipse',300,'Cronista del Eclipse','Eclipse','alr'],['Abismo Abierto',320,'Abismal','Abismo','shw'],['Santuario Celestial',345,'Arcángel Caído','Celeste','abh'],
['Vacío Dorado',370,'Rey del Vacío','Dorado','wls'],['Fortaleza de Éter',395,'Coloso de Éter','Etéreo','ahb'],['Trono del Alba',420,'Emperador del Alba','Alba','swa'],['El Último Dragón',445,'Dragón Final','Último','alw'],
['Mundo Roto',470,'Hacedor Roto','Fractura','hsb'],['Corona de Albaterra',490,'Rey de Albaterra','Albaterra','awlsh']];
const QUESTS=QR.map((r,i)=>{const [name,lv,boss,th,pcs]=r;const items=[...pcs].map((t,k)=>addItem(t,(t==='w'?WN[(i+k)%WN.length]:SN[t])+' de '+th,lv,1.2));
 return {id:'q'+i,name,lv,boss,th,items,bt:[10,2,4,11,9,5,7,6,1,8,0,3][i%12],pz:lv<25?0:i%3,bp:lv<25?0:(i*2)%3,w:3+(lv>200?1:0)+(lv>400?1:0),hard:+Math.min(2.2,1.3+lv/400).toFixed(2)}});
let QDONE={};try{QDONE=JSON.parse(localStorage.getItem('pm_qdone')||'{}')}catch(e){}
window.QUESTS=QUESTS;window.QX={done:id=>!!QDONE[id],mark(id){QDONE[id]=1;try{localStorage.setItem('pm_qdone',JSON.stringify(QDONE))}catch(e){}}};
// ---- nombres de mazmorras ----
window.DNAMES=['Cueva de Ratas','Alcantarillas','Cueva de Trolls','Catacumbas','Minas Enanas','Guarida de Orcos','Cripta de Esqueletos','Pantano Maldito','Cueva de Arañas','Nido de Escorpiones','Tumba de Momias','Cueva de Cíclopes','Fortaleza Goblin','Mina de Hielo','Cavernas de Yetis','Laberinto de Minotauros','Guarida de Dragones','Isla de los Piratas','Ruinas Élficas','Templo Hundido','Cripta de Vampiros','Fosa de Hidras','Cueva de Wyrms','Cavernas de Gigantes','Guarida de Behemotes','Catacumbas Antiguas','Pirámide del Desierto','Torre de Brujos','Bosque Corrupto','Volcán Ardiente','Ciénaga Negra','Cueva de Dragones de Hielo','Cámaras de Demonios','Santuario Caído','Fosa de Lava','Ciudad Hundida','Cueva de Huargos','Gruta de Cristal','Trono Olvidado','Fortaleza Oscura','Pantano de las Almas','Palacio del Vacío','Cripta Real','Foso del Abismo','Jardín de Espinas','Mina de Éter','Templo del Eclipse','Torre Celestial','Cámara de Titanes','Laberinto Espejo','Cueva del Dragón Anciano','Reino Subterráneo','Dominio del Caos','Altar Roto','Corazón de la Montaña'];
// ---- raids: [título, nivel base, jefe (o null=invasión), tipo de monstruo, escoltas, intervalo (min), temporada [m1,d1,m2,d2], aviso] ----
window.RAIDS=[
['Orshabal el Demonio',120,'Orshabal',11,8,55,0,'Una sombra roja cubre el cielo: ¡Orshabal ha despertado!'],['Ghazbarán el Destructor',200,'Ghazbarán',2,10,90,0,'El suelo tiembla: ¡Ghazbarán ataca!'],['Morgarot el Oscuro',180,'Morgarot',9,10,80,0,'Un grito de ultratumba: ¡Morgarot llega!'],
['Zulaza la Bruja',160,'Zulaza',4,8,70,0,'Telarañas negras cubren el pueblo: ¡Zulaza la Bruja se acerca!'],['Zugurós el Herrero Infernal',150,'Zugurós',11,8,70,0,'El fuego brota de las alcantarillas: ¡Zugurós!'],['Infernátil el Ígneo',210,'Infernátil',6,8,95,0,'Una fosa se abre en llamas: ¡Infernátil!'],
['Ferumbrás el Brujo Supremo',250,'Ferumbrás',2,12,140,0,'¡Ferumbrás ha cruzado la grieta y marcha sobre el pueblo!'],['La Vieja Viuda',90,'Vieja Viuda',4,6,45,0,'Se oyen tejer en la oscuridad: ¡la Vieja Viuda!'],['Rey Orco Gharak',60,'Gharak',11,8,38,0,'¡Tambores de guerra! El Rey Orco Gharak ataca.'],
['Cíclope Mayor Grol',45,'Grol',10,6,30,0,'¡Pasos enormes! El Cíclope Mayor Grol se acerca.'],['Dragón Lord Sarthax',100,'Sarthax',6,8,50,0,'¡Una sombra alada! Sarthax cruza el cielo.'],['Hidra Antigua Nhyx',140,'Nhyx',8,8,65,0,'El agua se agita: ¡Nhyx emerge!'],
['Behemot Kazrok',170,'Kazrok',1,8,75,0,'Un rugido sordo: ¡Kazrok el Behemot embiste!'],['Titán del Hielo Yarn',130,'Yarn',5,8,60,0,'Una ventisca repentina: ¡Yarn el Titán de Hielo!'],['Mamut Blanco Borr',80,'Borr',5,6,42,0,'Se oye un barrito helado: ¡el Mamut Borr!'],
['Invasión de Ratas',15,null,3,14,20,0,'¡Ratas por todas partes! Defiende el pueblo.'],['Invasión de Orcos',35,null,11,14,28,0,'¡Una horda de orcos se acerca al pueblo!'],['Plaga de Esqueletos',55,null,2,14,32,0,'Huesos crujen en la noche: ¡esqueletos atacan!'],
['Incursión de Arañas',75,null,4,14,36,0,'¡Las arañas salen de las grietas!'],['Marea de Slimes',10,null,0,16,16,0,'¡Una marea de slimes llega al pueblo!'],['Asalto de Lobos',30,null,1,14,26,0,'¡Una manada de lobos ataca!'],
['Tormenta de Escorpiones',85,null,6,14,40,0,'¡La arena se agita: escorpiones!'],['Marcha de Momias',95,null,7,14,44,0,'¡Las momias despiertan y marchan!'],['Plaga de Zombis',110,null,9,14,48,0,'¡Los muertos caminan hacia el pueblo!'],
['Invasión del Clan Grynch (goblins)',40,null,10,16,6,[12,20,12,28],'¡El Clan Grynch viene por regalos… y por tu oro!'],['Invasión de Bufones No Muertos',50,null,2,14,6,[4,1,4,15],'¡Los bufones no muertos invaden el pueblo!'],['Invasión de Dríadas',70,null,4,14,8,[6,1,6,30],'¡Las dríadas salen del bosque!'],
['Gran Asalto a Puerto Alba',20,null,3,18,50,0,'¡Una gran fuerza ataca Puerto Alba!']];
// ---- UI: pieza de piernas y registro de quests ----
const _rq=rQs;rQs=function(){let h=_rq();h+='<h5>Quests especiales ('+QUESTS.filter(q=>QX.done(q.id)).length+'/'+QUESTS.length+')</h5><div style="opacity:.7;font-size:11px;margin-bottom:4px">Portales dorados 📜 cerca de los pueblos. Elige 1 recompensa única al vencer al jefe.</div>';
 for(const q of QUESTS){const d=QX.done(q.id);h+='<div class="qst" style="'+(d?'opacity:.55':'')+'"><b>'+(d?'✔ ':'📜 ')+q.name+'</b> <span style="opacity:.7">Nv '+q.lv+'</span><div style="font-size:11px;opacity:.85">Jefe: '+q.boss+(q.town?' · cerca de '+q.town:'')+'<br>Recompensa (1): '+q.items.map(i=>ITEMS[i].e+' '+ITEMS[i].n).join(' · ')+'</div></div>'}return h};
})();
