// Simula cuánto tarda en caer cada jefe con 1, 2, 3, 5... jugadores (lee las fórmulas y constantes REALES del juego).
// Uso: node tools/sim-jefes.js
const fs=require('fs'),vm=require('vm'),path=require('path');
const J=path.join(__dirname,'..','juego','js')+'/';
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw new Error(a);return s.slice(i,j)};
const g=fs.readFileSync(J+'game.js','utf8'),b=fs.readFileSync(J+'bestiary.js','utf8'),e=fs.readFileSync(J+'evento.js','utf8');
const ctx={};vm.createContext(ctx);
vm.runInContext(cut(g,'const SETS=[','const SLOTN=').replace('const SETS','var SETS'),ctx);
vm.runInContext(b.replace(/^const /gm,'var '),ctx);
vm.runInContext(cut(e,'const BANDS=','];').replace('const BANDS','var BANDS')+'];',ctx);
const {SETS,MOBS,WB_HP,BOSS_ALPHA,EVT_ALPHA,BANDS}=ctx;
const tierFor=lv=>{let t=0;SETS.forEach((s,i)=>{if(s.req<=lv)t=i});return t};
// DPS sostenido de un jugador típico con el set de su nivel (+10% afinado/entrenador): golpe ligero cada .42 s, combo x1.35 cada 3, habilidades +30%, 62% de tiempo pegando (esquiva, se mueve)
function dps(lv){const t=tierFor(lv),atk=Math.round((SETS[t].atk*1.05+Math.round(SETS[t].atk*.12)+1+lv*.3)*1.10);return (atk*.9+5.5)*(1/.42)*((1+1+1.35)/3)*1.3*.62}
const base=mob=>{const m=MOBS[mob];return Math.round((20+m.lv[0]*9)*m.hp*(m.wb?WB_HP:1))};
const ns=[1,2,3,5];
console.log('JEFES DE MAPA / MAZMORRA (segundos para matarlo; entre paréntesis lo que tardaba antes, sin escala)');
for(const mob of ['yeti_alfa','cangrejo_rey','titan_ceniza','kraken_menor','senor_nucleo','titan']){
  const m=MOBS[mob],lv=m.lv[0],d=dps(lv),H=base(mob),old=Math.round((20+lv*9)*m.hp),al=m.wb?BOSS_ALPHA.wb:BOSS_ALPHA.boss;
  console.log((mob+'            ').slice(0,14),'Nv'+lv,'vida '+H,'dps/jug '+Math.round(d),' '+ns.map(n=>'N'+n+':'+Math.round(H*Math.pow(n,al)/(n*d))+'s ('+Math.round(old/(n*d))+')').join('  '))}
console.log('\nEVENTO MUNDIAL (20 min). Minutos para matarlo con N jugadores:');
for(const bd of BANDS){const m=MOBS[bd.mob],P=Math.round((20+bd.lv*9)*m.hp*1.4)*bd.K,d=dps(Math.max(bd.lv-5,1));
  console.log((bd.mob+'            ').slice(0,14),'K='+bd.K,ns.concat([10,20]).map(n=>'N'+n+':'+(P/(d*Math.pow(n,EVT_ALPHA))/60).toFixed(1)+'m').join('  '))}
