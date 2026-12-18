// Regiones, pasos de montaña y rutas de barco
const WORLD={pasos:[["Paso del Lobo", 1208, 1094], ["Camino de la Costa", 1090, 1459], ["Desfiladero de la Niebla", 748, 881], ["Garganta del Roble", 1309, 787], ["Paso de Granito", 1868, 687]],
 reg:{"A": ["Puerto Alba", "Lunamar", "Arenal"], "B": ["Lianar", "Selvaverde", "Esmeralda", "Brasaviva"], "C": ["Valdoro", "Pinoclaro", "Hierrobajo", "Dunadorada", "Riscoalto"], "D": ["Robledal", "Sedalta", "Granitor", "Escarcha"], "E": ["Pasarela", "Cienagal"], "F": ["Villablanca", "Cumbrenieve"]},
 regN:{"A": "Alba y el Centro", "B": "Costa Sur", "C": "Tierras del Este", "D": "Cumbres del Norte", "E": "Marismas del Oeste", "F": "Isla de la Bruma Blanca"},
 rutas:{'Puerto Alba':['Dunadorada','Brasaviva','Cienagal','Escarcha'],'Cienagal':['Puerto Alba','Villablanca'],'Villablanca':['Cienagal','Escarcha'],'Escarcha':['Villablanca','Puerto Alba'],'Brasaviva':['Puerto Alba','Dunadorada'],'Dunadorada':['Puerto Alba','Brasaviva']}};
function townIdx(n){return META.towns.findIndex(t=>t[0]===n)}
function regionOf(n){for(const k in WORLD.reg)if(WORLD.reg[k].includes(n))return WORLD.regN[k];return ''}
function tkPrice(a,b){const A=META.towns[townIdx(a)],B=META.towns[townIdx(b)];return Math.max(20,Math.round((30+Math.hypot(A[1]-B[1],A[2]-B[2])*.3)/10)*10)}
let capsDone=false;function addCaptains(){if(capsDone)return;capsDone=true;const nm=['Marén','Olvar','Quillo','Berta','Tomás','Ivo'];let k=0;
 for(const town in WORLD.rutas){const i=townIdx(town);if(i<0)continue;NPCS.push({n:'Capitán '+nm[k++%nm.length]+' · Barquero',tipo:'cap',sp:6,ox:0,oy:-7,town:i,stock:[],txt:'Zarpo a donde el mar y el oficio me lleven. Pregúntame por mis destinos y paga el pasaje.',dest:WORLD.rutas[town]})}}
const _in3=initNpcs;initNpcs=function(){addCaptains();_in3()};
const _rs3=renderShop;renderShop=function(){_rs3();if(!SHOP||SHOP.tipo!=='cap'||SHT!=='t')return;const el=$('shopb');let h='<div style="margin-top:10px;font-weight:bold">Destinos</div>';
 for(const d of SHOP.dest){const i=townIdx(d),t=META.towns[i],pr=tkPrice(NPCS_TOWN(SHOP),d),zl=Math.round(zoneLv(t[1],t[2]));h+='<div class="row"><span>⚓ '+d+'<small> '+regionOf(d)+' · monstruos ~Nv '+zl+(zl>LV*1.6+8?' ⚠':'')+'</small></span><button '+(GOLD<pr?'disabled':'')+' onclick="sail(\''+d+'\')">'+pr+' 🪙</button></div>'}
 el.innerHTML+=h};
function NPCS_TOWN(n){for(const t in WORLD.rutas)if(WORLD.rutas[t]===n.dest)return t;return 'Puerto Alba'}
function sail(d){if(!SHOP||SHOP.tipo!=='cap')return;const from=NPCS_TOWN(SHOP),pr=tkPrice(from,d);if(GOLD<pr)return;const cap=NPCS.find(n=>n.tipo==='cap'&&NPCS_TOWN(n)===d);if(!cap||!cap.x)return;
 let best=null;for(let r=1;r<8&&!best;r++)for(let dy=-r;dy<=r&&!best;dy++)for(let dx=-r;dx<=r;dx++){const x=Math.floor(cap.x)+dx,y=Math.floor(cap.y)+dy;if(free(x,y)&&free(x+1,y)&&free(x-1,y)&&free(x,y+1)&&free(x,y-1)){best=[x+.5,y+.5];break}}
 if(!best)return;GOLD-=pr;P.x=best[0];P.y=best[1];TARGET=null;PATH=null;MON.length=0;closeShop();say('Zarpaste hacia '+d+' ('+regionOf(d)+')');saveInv()}
