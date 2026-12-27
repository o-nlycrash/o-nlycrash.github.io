/* prueba aparte: personaje propio en este aparato, sin conexion y sin tocar tu cuenta */
const $=i=>document.getElementById(i),V=['Caballero','Paladín','Mago','Druida','Invocador','Monje'],q=/[?&]voc=([0-5])/.exec(location.search),voc=q?+q[1]:0,S=':hab152'+voc;
/* la primera barra ya trae habilidades nuevas; el resto se elige en el libro */
const B=[['golpese','ascendt','cadenasg','tormesp','avatarh','alientoc','bastion','filoar','bramido','venganza',0,0,'tajop'],['clavadaf','volteref','redsag','halconf','milflech','luzviva','flechasg','senuelo','marcaz','alasl',0,0,'flechar'],['hielosm','parpam','murof','hidram','serpl','tiempoa','espejos','maldicion','parentesis','sobrecarga',0,0,'chispav'],['garrao','hongos','pantanod','rocar','formaoso','florece','cortezav','esporas','manadae','lluviav',0,0,'semilla'],['lluviah','senueloh','almarob','totema','reyh','cosechaa','desatar','pactoh','almaspena','tumba',0,0,'animar'],['palmah','relampa','campanat','sietes','dragoni','medita','contraq','reflejosm','puertas','presion',0,0,'doblep']][voc].map(k=>k||null);
const K='cenizas-heroes-1'+S,niv=200,X=n=>((n-6)*n+17)*n-12;
try{let y=null;try{y=JSON.parse(localStorage.getItem(K))[voc]}catch(e){}
for(const k of['misiones','mapa','diario','sigue'])localStorage.removeItem('cenizas-'+k+'-1'+S);
localStorage.setItem('cenizas-deposito-1'+S,JSON.stringify({moch:[['vida',50],['mana',50],['r_fuego',99],['r_hielo',99],['oro',100]],cofre:[],alm:[],band:[],arc:[]}));
const L=[null,null,null,null,null,null];L[voc]={pv:2,alm:{lobo:5,arana:5,bandido:5,rata:5},ele:['bandido','lobo','arana'],exp:Math.round(X(niv)/6*100)+5,n:niv,v:99999,m:99999,arma:[voc>1&&voc<5?20:95,0],escudo:[60,0],magia:[[10,28,80,80,78,18][voc],0],gui:-1,pos:[221.9,-20.4],tm:1,sab:[B[12]],barra:y&&y.barra&&y.barra[12]?y.barra:B};localStorage.setItem(K,JSON.stringify(L))}catch(e){}
window.CZ={suf:S,voc,n:'Aprendiz',inv:true,red:null,estado:'Prueba de habilidades: aquí no se guarda nada en tu cuenta.'};window.CZL=1;window.CZP=/[?&](ya|dbg)/.test(location.search)?0:1;window.CZE=0;
const A=$('pvv');$('pvp').textContent='Todas las habilidades abiertas, sin comprarlas ni subir de nivel. Nadie te mata, las esperas son cortas y los enemigos vuelven solos. Toca «Elegir habilidades» para cambiar las de tu barra. Tu cuenta no cambia. ¿Con quién quieres probar?';
V.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;if(i===voc)b.className='si';b.onclick=()=>{if(i===voc){A.hidden=true;CZP=0;return}location.href=location.pathname+'?voc='+i+(/dbg/.test(location.search)?'&dbg':'')+'&ya'};$('pvb').append(b)});
$('pvoc').textContent=V[voc]+' · cambiar';$('pvoc').onclick=()=>{$('pvoc').blur();A.hidden=false;CZP=1};
$('phab').onclick=()=>{$('phab').blur();$('plib').click()};
const E=()=>{$('pesp').textContent=CZE?'Esperas: las del juego':'Esperas: cortas';$('pesp').className=CZE?'si':''};E();$('pesp').onclick=()=>{$('pesp').blur();CZE=1-CZE;E()};
window.CZVP=__N__;{const w=document.createElement('script');w.src='avisos-prueba.js?v=__V__';document.body.append(w)}
const j=document.createElement('script');j.src='poderes-juego.js?v=__V__';j.onerror=()=>{$('msg').textContent='No se pudo cargar. Recarga la página.'};document.body.append(j);
const t=setInterval(()=>{if($('carga')&&!window.G)return;clearInterval(t);$('pru').hidden=false;if(!/[?&](ya|dbg)/.test(location.search))A.hidden=false},200);
