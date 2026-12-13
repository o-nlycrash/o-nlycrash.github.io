/* ============================================================
   Animaciones de combate (todo con código, sin imágenes nuevas).
   · Héroe: el arma se separa del cuerpo mientras ataca y gira en la mano (anclada a la mano de cada cuadro);
     el cuerpo se agacha, embiste, salta, gira… según el ataque o la habilidad.
   · Monstruos y jefes: respiran, se inclinan al caminar, se agachan antes de golpear (aviso), embisten,
     reaccionan a cada golpe, se aturden y caen al morir.
   Cada movimiento = lista de poses clave [t, adelante px, arriba px, giro cuerpo, ancho, alto, giro arma, arma visible, brillo]
   ============================================================ */
const ANIM=(function(){
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const sm=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
const I=[0,0,0,0,1,1,0,1,0];
/* ---------- movimientos del héroe ---------- */
const K={
 slashA:{d:.34,k:[I,[.26,-4,0,-.07,1,1.02,-1.25,1,0],[.46,15,0,.13,1.07,.97,1.75,1,0],[.72,8,0,.05,1,1,1.25,1,0],[1,0,0,0,1,1,0,1,0]]},
 slashB:{d:.34,k:[I,[.26,-3,0,.05,1,1,1.2,1,0],[.46,13,0,.1,1.06,.98,-1.45,1,0],[.72,7,0,.03,1,1,-.6,1,0],[1,0,0,0,1,1,0,1,0]]},
 smash:{d:.62,k:[I,[.38,-5,4,-.12,.97,1.06,-1.55,1,0],[.5,11,0,.18,1.08,.9,2.2,1,0],[.7,8,0,.12,1.04,.95,2.0,1,0],[1,0,0,0,1,1,0,1,0]]},
 heavy:{d:.45,k:[I,[.4,-8,5,-.16,.96,1.08,-1.8,1,.3],[.52,14,0,.22,1.1,.88,2.3,1,1],[.74,9,0,.12,1.05,.94,2.1,1,.4],[1,0,0,0,1,1,0,1,0]]},
 thrust:{d:.42,k:[I,[.25,-8,0,-.1,.97,1,.9,1,0],[.45,20,0,.16,1.1,.96,1.15,1,0],[.7,14,0,.1,1.05,.98,1.1,1,0],[1,0,0,0,1,1,0,1,0]]},
 spin:{d:.72,k:[I,[.12,0,2,-.1,.85,1,-.9,1,0],[.3,0,4,.05,1,1,1.9,1,.3],[.5,0,4,0,.85,1,4.0,1,.4],[.7,0,4,0,1,1,6.0,1,.3],[.88,0,0,.05,1,.96,7.2,1,0],[1,0,0,0,1,1,6.28,1,0]]},
 cast:{d:.55,k:[I,[.3,-3,4,-.06,1,1.04,-.5,1,.6],[.5,6,0,.08,1,1,.9,1,1],[.75,3,0,0,1,1,.6,1,.5],[1,0,0,0,1,1,0,1,0]]},
 castup:{d:.85,k:[I,[.3,0,6,-.1,1,1.06,-1.0,1,.6],[.6,0,8,-.05,1,1.07,-1.25,1,1],[.85,0,3,0,1,1.02,-.6,1,.6],[1,0,0,0,1,1,0,1,0]]},
 raise:{d:.95,k:[I,[.4,0,10,0,.98,1.04,-.9,1,.7],[.7,0,12,0,.98,1.05,-.95,1,1],[1,0,0,0,1,1,0,1,0]]},
 buffflex:{d:.75,k:[I,[.2,0,0,0,1.05,.93,-.2,1,.3],[.4,0,4,0,1.05,1.12,-1.4,1,1],[.55,0,0,0,1.04,.98,-1.2,1,1],[.75,0,3,0,1.03,1.06,-1.4,1,.8],[1,0,0,0,1,1,0,1,0]]},
 roar:{d:.85,jit:2,k:[I,[.25,0,0,-.12,1.05,.92,-.6,1,0],[.45,0,3,-.2,1.12,1.14,-1.6,1,.8],[.7,0,2,-.14,1.09,1.09,-1.5,1,.6],[1,0,0,0,1,1,0,1,0]]},
 guard:{d:.8,k:[I,[.15,3,0,.1,1.06,.9,1.0,1,.2],[.6,3,0,.08,1.06,.92,1.0,1,1],[1,0,0,0,1,1,0,1,0]]},
 kneel:{d:.85,k:[I,[.25,0,0,.2,1.1,.78,1.2,1,0],[.6,4,0,.22,1.1,.78,1.3,1,.9],[.9,0,0,.05,1.02,.95,.3,1,.3],[1,0,0,0,1,1,0,1,0]]},
 leap:{d:.8,k:[I,[.2,-3,0,0,1.08,.85,-1,1,0],[.4,12,38,.1,.95,1.1,-1.6,1,.4],[.58,20,22,.2,1,1,.6,1,.5],[.7,16,0,.3,1.15,.8,2.2,1,1],[.88,8,0,.05,1.03,1.02,1.6,1,.3],[1,0,0,0,1,1,0,1,0]]},
 dash:{d:.45,dist:1,gh:1,k:[[0,0,0,.2,1.2,.92,1.25,1,0],[.5,0,0,.2,1.2,.92,1.3,1,0],[1,0,0,0,1,1,0,1,0]]},
 thrustdash:{d:.42,dist:1,gh:1,k:[[0,0,0,.28,1.26,.9,1.15,1,0],[.5,0,0,.25,1.24,.9,1.1,1,0],[1,0,0,0,1,1,0,1,0]]},
 blink:{d:.55,dist:2,k:[I,[1,0,0,0,1,1,0,1,0]]},
 claw:{d:.52,k:[I,[.12,-3,0,-.05,1,1,-1.2,1,0],[.22,10,0,.1,1.06,.97,1.7,1,0],[.32,2,0,-.05,1,1,-1.3,1,0],[.44,12,0,.12,1.06,.96,1.8,1,0],[1,0,0,0,1,1,0,1,0]]},
 stomp:{d:.78,k:[I,[.35,0,9,-.05,.98,1.07,-.8,1,0],[.5,0,0,0,1.1,.84,1.0,1,.8],[.64,0,0,0,1.05,.92,.6,1,.3],[1,0,0,0,1,1,0,1,0]]},
 bite:{d:.72,k:[I,[.12,0,0,0,1,1,0,1,0],[.2,12,0,.08,1.05,.95,1.3,1,.5],[.32,2,0,0,1,1,.2,1,.3],[.42,12,0,.08,1.05,.95,1.3,1,.5],[.54,2,0,0,1,1,.2,1,.3],[.64,13,0,.1,1.06,.94,1.4,1,.6],[1,0,0,0,1,1,0,1,0]]},
 throw:{d:.62,k:[I,[.3,-6,2,-.12,.98,1.02,-1.6,1,0],[.45,12,0,.15,1.06,.97,1.6,1,0],[.5,12,0,.15,1.05,.97,1.6,0,0],[.85,4,0,.05,1,1,1.2,0,0],[.93,1,0,0,1,1,.4,1,0],[1,0,0,0,1,1,0,1,0]]},
 plant:{d:.82,k:[I,[.3,0,6,0,.98,1.06,-1.7,1,0],[.5,6,0,.1,1.07,.88,2.6,1,.5],[.8,6,0,.08,1.05,.9,2.6,1,1],[1,0,0,0,1,1,0,1,0]]},
 pshoot:{d:.78,k:[I,[.4,-7,0,-.1,.97,1,.5,1,.2],[.6,-7,0,-.1,.97,1,.6,1,.6],[.7,3,0,.05,1.04,1,1.3,1,1],[1,0,0,0,1,1,0,1,0]]},
 shoot:{d:.42,k:[I,[.18,-2,0,0,1,1,.4,1,0],[.3,-6,0,-.08,.98,1,1.3,1,.8],[1,0,0,0,1,1,0,1,0]]},
 drink:{d:.82,k:[I,[.3,0,0,-.2,1,1.03,-.4,1,0],[.55,0,0,-.22,1,1.03,-.5,1,.4],[.8,0,0,-.02,1,1,-.1,1,0],[1,0,0,0,1,1,0,1,0]]},
 cloak:{d:.72,k:[I,[.3,0,0,.15,.95,.88,1.4,1,.5],[.6,0,0,.12,.95,.9,1.4,1,.5],[1,0,0,0,1,1,0,1,0]]},
 sweep:{d:.52,k:[I,[.2,0,0,-.15,1.04,.85,-1.0,1,0],[.45,10,0,.3,1.1,.82,1.9,1,0],[.7,6,0,.15,1.05,.92,1.2,1,0],[1,0,0,0,1,1,0,1,0]]},
 bowshot:{d:.5,k:[I,[.28,-5,0,-.1,.98,1.02,-.4,1,.2],[.5,-7,0,-.13,.97,1.02,-.5,1,.7],[.6,3,0,.05,1.04,1,-.35,1,1],[.8,1,0,0,1,1,-.15,1,.2],[1,0,0,0,1,1,0,1,0]]},
 staffcast:{d:.5,k:[I,[.3,-4,4,-.08,1,1.04,-.9,1,.6],[.52,7,0,.1,1,1,.55,1,1],[.78,3,0,.03,1,1,.3,1,.4],[1,0,0,0,1,1,0,1,0]]},
 stab:{d:.3,k:[I,[.22,-6,0,-.09,.98,1,.8,1,0],[.42,16,0,.15,1.08,.97,1.25,1,0],[.7,8,0,.06,1.02,1,1.0,1,0],[1,0,0,0,1,1,0,1,0]]},
 chop:{d:.5,k:[I,[.34,-5,5,-.12,.97,1.07,-1.9,1,0],[.52,12,0,.17,1.09,.9,1.7,1,0],[.74,8,0,.09,1.03,.96,1.5,1,0],[1,0,0,0,1,1,0,1,0]]},
 uppercut:{d:.46,k:[I,[.2,-4,0,-.05,1,.92,1.4,1,0],[.45,8,6,.1,1.02,1.1,-1.2,1,.3],[.7,4,2,.05,1,1,-.5,1,0],[1,0,0,0,1,1,0,1,0]]}
};
/* ---------- qué movimiento usa cada habilidad ---------- */
const SK={
 'Tajo en cruz':'claw','Escudo de fe':'guard','Voluntad':'raise','Carga heroica':'dash','Grito de guerra':'roar','Juicio sagrado':'smash','Bendición del rey':'buffflex','Estandarte':'plant','Ira del rey':'leap',
 'Flecha certera':'shoot','Lluvia de flechas':'castup','Paso del viento':'blink','Disparo perforante':'pshoot','Raíces vivas':'kneel','Savia viva':'raise','Ojo del halcón':'buffflex','Tormenta de espinas':'spin','Lluvia estelar':'cast',
 'Daga sombría':'thrustdash','Veneno':'cast','Velo de sombra':'cloak','Puñalada trasera':'thrust','Niebla ponzoñosa':'castup','Robo de vida':'bite','Pesadilla':'roar','Danza de cuchillas':'spin','Ejecución':'dash',
 'Martillazo':'smash','Piel de roca':'guard','Cerveza de hierro':'drink','Terremoto':'stomp','Lanzar hacha':'throw','Muro de piedra':'plant','Furia del forjador':'buffflex','Fisura':'sweep','Colapso de la montaña':'leap',
 'Zarpazo':'claw','Aullido':'drink','Instinto':'raise','Embestida':'dash','Mordisco feroz':'bite','Rugido':'roar','Piel de lobo':'buffflex','Salto depredador':'leap','Furia de la manada':'stomp',
 'Golpe brutal':'smash','Bramido orco':'roar','Sangre ardiente':'raise','Hachazo giratorio':'spin','Carga del jabalí':'dash','Piel de hierro':'guard','Ansia de sangre':'bite','Pisotón':'stomp','Waaagh':'leap',
 'Toque gélido':'cast','Hueso protector':'guard','Marchitar':'castup','Drenar alma':'bite','Aliento de tumba':'drink','Pacto oscuro':'raise','Plaga':'kneel','Lanza de huesos':'throw','Legión de muertos':'stomp',
 'Llamarada':'cast','Garra infernal':'thrustdash','Pacto de sangre':'bite','Bola de fuego':'shoot','Cadenas ardientes':'plant','Escudo de brasas':'guard','Alas oscuras':'blink','Lluvia de azufre':'castup','Apocalipsis':'leap'};
const BY_FX={aoe:'smash',line:'thrust',shot:'shoot',heal:'raise',hot:'raise',buff:'buffflex',shield:'guard',dot:'cast',slow:'cast',stun:'roar',drain:'bite',blink:'blink',net:'shoot'};
function kindOf(sk){if(!sk)return 'cast';if(SK[sk.n])return SK[sk.n];const f=sk.fx&&sk.fx[0];return BY_FX[f&&f.t]||'cast'}

/* ---------- héroe ---------- */
let dbgU=null;
function play(kind,o){playOn(hero,kind,o)}
function playOn(h,kind,o){o=o||{};if(!K[kind])kind='slashA';const a=(o.ang===undefined?(typeof faceAngle==='function'&&h===hero?faceAngle():0):o.ang);
  h.an={k:kind,t0:T0,d:(o.d||K[kind].d),ax:Math.cos(a),ay:Math.sin(a)*.75,dist:o.dist||0,c:o.c||'#ffffff'}}
/* pose del héroe en el instante u (0..1) de su movimiento actual */
function poseAt(an,u){
  const D=K[an.k],kf=D.k;let i=1;while(i<kf.length-1&&u>kf[i][0])i++;
  const a=kf[i-1],b=kf[i],s=sm((u-a[0])/(b[0]-a[0]||1)),v=j=>a[j]+(b[j]-a[j])*s;
  let fx=v(1),alpha=1,sx=v(4),sy=v(5);
  if(D.dist===1){fx+=-an.dist*(1-sm(u/.55))}
  if(D.dist===2){ /* parpadeo: se desvanece en el origen y aparece en el destino */
    if(u<.3){const q=u/.3;fx=-an.dist;alpha=1-sm(q);sx=1-.7*q;sy=1+.5*q}
    else{const q=sm((u-.3)/.3);alpha=q;sx=1.35-.35*q;sy=.75+.25*q}}
  let dxj=0;if(D.jit&&u>.3&&u<.75)dxj=Math.sin(u*160)*D.jit;
  return {dx:an.ax*fx+dxj,dy:an.ay*fx,up:v(2),rot:v(3),sx,sy,wr:v(6),ws:v(7),gl:v(8),alpha}}
function heroPose(h){h=h||hero;
  const an=h.an;if(!an)return null;
  let u=dbgU!==null&&h===hero?dbgU:(T0-an.t0)/an.d;if(u>=1&&(dbgU===null||h!==hero)){h.an=null;return null}
  const P=poseAt(an,clamp(u,0,1));P.an=an;P.u=u;return P}
/* dibuja al héroe con el arma separada. Devuelve false si todavía no están listas las piezas */
function drawHero(key,eq,dir,x,y,sc,alpha,P,look){
  const ASK={bowshot:'bow',staffcast:'wand',heavy:'sword',slashA:'sword',slashB:'sword',stab:'sword',chop:'sword',smash:'sword',claw:'sword',sweep:'sword',thrust:'sword'};
  const RW={sword:'sword',bow:'bow',staff:'wand',dagger:'dagger',hammer:'hammer',claw:'claw',axe:'axe',scythe:'scythe'}[typeof WTYPE!=='undefined'?(typeof wType==='function'?wType(String(key).split('_')[0]):WTYPE[String(key).split('_')[0]]):''];/* la hoja solo se usa si el arma de la raza es esa (guadaña, hacha, martillo, dagas y garras usan el dibujo de siempre) */
  const SN=dir==='s'||dir==='n',NWK=SN?(typeof ATK_NWD!=='undefined'&&ATK_NWD[key+'_'+dir]?{h:ATK_NWD[key+'_'+dir]}:null):(typeof ATK_NW!=='undefined'?ATK_NW[key]:null);
  const RNG=RW==='bow'||RW==='wand',BK=RNG&&!SN;/* arco y bastón: de lado se usa la hoja con el arma ya dibujada (sin arma flotante encima) */
  const AS=(P.an&&ASK[P.an.k]&&(BK||NWK)&&typeof atkSheet==='function')?atkSheet(key,BK?RW:(SN?'nw'+dir:'nw'),look):null;/* hoja sin arma: se dibuja el cuerpo de la hoja y encima el arma equipada del jugador */
  const tW=eqTier(eq,'weapon'),body=composeStrip(key,eq,look,1),wep=tW>=0?composeStrip(key,eq,look,2):null;
  if(!body||(tW>=0&&!wep))return false;
  const s=.56*sc,w=132*s,h=160*s,fr=FR[dir],flip=dir==='w',sg=P.an.ax>=0?1:-1,wsg=dir==='n'?-1:1,bob=Math.sin(performance.now()/500+x)*.8,piv=wep&&wep.piv&&wep.piv[fr];
  const paint=(Q,al,withW,ghost)=>{
    if(AS&&!ghost){const f=Math.min(5,Math.max(0,Math.floor(clamp(P.u,0,.999)*6))),k=.56*sc;ctx.save();ctx.globalAlpha=al;ctx.imageSmoothingEnabled=false;ctx.translate(x+(SN?0:Q.dx*.5),y+Q.dy*.5-Q.up*.5);
      if(flip){ctx.scale(-1,1)}ctx.drawImage(AS,f*220,0,220,160,-110*k,-bob-160*k,220*k,160*k);
      if(wep&&piv&&Q.ws>.02&&!RNG){const hd=NWK.h[f];ctx.translate((-110+hd[0])*k,-bob-160*k+hd[1]*k);if(SN){const A=[0,-.2,-.3,2.1,3.0,.15][f],S=[1,1,1.05,.85,.7,1][f];ctx.rotate(A);ctx.scale(Q.ws*S,Q.ws*S)}else{ctx.rotate(Q.wr);ctx.scale(Q.ws,Q.ws)}ctx.drawImage(wep,fr*132,0,132,160,-piv[0]*k,-piv[1]*k,132*k,160*k)}
      ctx.restore();return}
    ctx.save();ctx.globalAlpha=al;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    const bi=(typeof bodyInfoCache!=='undefined'&&bodyInfoCache[key])?bodyInfoCache[key][fr]:null,mesh=false&&bi&&!ghost&&MESH.n<16;
    ctx.translate(x+Q.dx,y+Q.dy-Q.up);if(!mesh)ctx.rotate(Q.rot*sg);ctx.scale(Q.sx,Q.sy);ctx.translate(-x,-y);
    let fld=null,hp0=null;
    ctx.save();if(flip){ctx.translate(x,0);ctx.scale(-1,1)}
    if(mesh){const bh=bi.bot-bi.top,pv=piv||[bi.cx+bi.tw*.3,bi.top+bh*.55],cxx=(bi.x0+bi.x1)/2,
        pr={lean:Q.rot*sg*1.7,headL:Q.rot*sg*.7,arm:Math.abs(Q.rot)*.8,stance:clamp(Math.abs(Q.dx)/22,0,1)*.07*(Q.dx<0?-1:1)*(P.an&&K[P.an.k]&&K[P.an.k].dist?0:1),
          hand:{x:pv[0],y:pv[1],sx:pv[0]+(cxx-pv[0])*.5,sy:bi.top+bh*.3,r:bh*.3,ang:(Q.wr||0)*wsg*.45*(Q.ws>.02?1:0)}};
      fld=MESH.field(bi,pr,flip);hp0=piv?fld(piv[0],piv[1]):null;
      MESH.draw(ctx,body,fr*132,MESH.boxOf(body,fr),flip?-w/2:x-w/2,y-bob-h,s,fld,5,9)}
    else if(flip)ctx.drawImage(body,fr*132,0,132,160,-w/2,y-bob-h,w,h);else ctx.drawImage(body,fr*132,0,132,160,x-w/2,y-bob-h,w,h);ctx.restore();
    if(withW&&wep&&piv&&Q.ws>.02){
      const px=(flip?-w/2:x-w/2)+(piv[0]+(hp0?hp0[0]:0))*s,py=y-bob-h+(piv[1]+(hp0?hp0[1]:0))*s;
      const dw=(rr,aa)=>{ctx.save();ctx.globalAlpha=al*aa;if(flip){ctx.translate(x,0);ctx.scale(-1,1)}
        ctx.translate(px-(flip?0:0),py);ctx.rotate(rr*wsg);ctx.scale(Q.ws,Q.ws);ctx.drawImage(wep,fr*132,0,132,160,-piv[0]*s,-piv[1]*s,w,h);ctx.restore()};
      /* estela del arma cuando va rápido */
      if(!ghost&&P.u!==undefined){for(let g=3;g>=1;g--){const q=poseAt(P.an,clamp(P.u-.035*g,0,1));if(Math.abs(q.wr-Q.wr)>.3&&q.ws>.5)dw(q.wr,.2/g)}}
      dw(Q.wr,1)}
    ctx.restore()};
  shadowE(ctx,x+P.dx*.6,y+1,26*sc*.56*1.3*(1-P.up*.008),8*sc*.56*1.2,.28*(1-clamp(P.up/60,0,.5)));
  if(P.an&&K[P.an.k].gh&&P.u<.8)for(let g=3;g>=1;g--){const q=poseAt(P.an,clamp(P.u-.07*g,0,1));paint(q,alpha*.2*(1-g/4),false,true)}
  paint(P,alpha*P.alpha,true,false);
  if(P.gl>.02){ctx.save();ctx.globalCompositeOperation='lighter';const cy=y-34*sc*.56*1.6-P.up,g=ctx.createRadialGradient(x+P.dx,cy,4,x+P.dx,cy,54);
    const c=P.an.c||'#fff';g.addColorStop(0,hexA(c,.38*P.gl));g.addColorStop(1,hexA(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x+P.dx,cy,40,58,0,0,7);ctx.fill();ctx.restore()}
  return true}
function hexA(c,a){let h=(c||'#ffffff').replace('#','');if(h.length===3)h=h.split('').map(q=>q+q).join('');return 'rgba('+(parseInt(h.substr(0,2),16)||255)+','+(parseInt(h.substr(2,2),16)||255)+','+(parseInt(h.substr(4,2),16)||255)+','+a.toFixed(3)+')'}

/* ---------- otros jugadores (en línea) ---------- */
/* lo que se publica del ataque actual: [movimiento, ángulo, distancia, color, id] */
function pack(){const a=hero.an;return a?[a.k,Math.round(Math.atan2(a.ay/.75,a.ax)*100)/100,Math.round(a.dist),a.c,Math.round(a.t0*1000)]:0}
/* al recibir el paquete de otro jugador: si es un ataque nuevo y reciente, se anima en su personaje */
function onRemote(p,pk,age){if(!pk)return;const a=Array.isArray(pk)?pk:[pk[0],pk[1],pk[2],pk[3],pk[4]];if(a[4]===p.anId||!K[a[0]])return;p.anId=a[4];if(age>1500)return;
  const o={ang:+a[1]||0,dist:+a[2]||0,c:a[3]||'#ffffff'};playOn(p,a[0],o);try{remoteFx(p,a[0],o)}catch(e){}}


/* efectos solo visuales (sin daño) del ataque de otro jugador, para que se vea igual que el tuyo */
function remoteFx(p,k,o){const c=o.c,x=p.x,y=p.y,a=o.ang,dx=Math.cos(a),dy=Math.sin(a);
  const later=(f,ms)=>setTimeout(()=>{try{f()}catch(e){}},ms);
  switch(k){
   case 'slashA':VFX.slash(x,y,a,'#ffffff',{v:0,r:60});break;
   case 'slashB':VFX.slash(x,y,a,'#ffffff',{v:1,r:60});break;
   case 'smash':case 'heavy':later(()=>{VFX.slash(x,y,a,c,{v:2,r:84,w:1.5});VFX.shock(x,y,110,c,{cr:0})},230);break;
   case 'claw':VFX.slash(x,y,a,c,{v:0,r:62});later(()=>VFX.slash(x,y,a,c,{v:1,r:62}),200);break;
   case 'spin':VFX.slash(x,y,a,c,{v:2,r:80,w:1.4});VFX.shock(x,y,150,c,{cr:0});break;
   case 'thrust':VFX.slash(x,y,a,c,{v:0,r:70,w:1.3});break;
   case 'dash':case 'thrustdash':VFX.streak(x-dx*o.dist,y-dy*o.dist,x,y,c,34);VFX.slash(x,y,a,c,{v:0,r:72,w:1.3});break;
   case 'blink':VFX.smoke(x-dx*o.dist,y-dy*o.dist,c);later(()=>VFX.smoke(x,y,c),160);break;
   case 'bowshot':later(()=>{VFX.proj(x,y-30,x+dx*380,y-30+dy*380,'#e8dcb0',{arrow:true});VFX.burst(x+dx*30,y-30+dy*30,'#e8dcb0',.4)},230);break;
   case 'staffcast':later(()=>{VFX.proj(x,y-30,x+dx*340,y-30+dy*340,c==='#ffffff'?'#b48aff':c);VFX.burst(x+dx*30,y-30+dy*30,'#b48aff',.6)},250);break;
   case 'stab':VFX.slash(x,y,a,'#ffffff',{v:0,r:50});break;
   case 'chop':later(()=>VFX.slash(x,y,a,c,{v:2,r:72,w:1.3}),200);break;
   case 'shoot':case 'pshoot':case 'throw':{const L=k==='shoot'?380:480,d=k==='pshoot'?280:120;later(()=>{VFX.proj(x,y,x+dx*L,y+dy*L,c,{arrow:k!=='throw'});VFX.burst(x+dx*30,y-30+dy*30,c,.5)},d);break}
   case 'cast':later(()=>{VFX.shock(x,y,150,c,{cr:0,dust:c});VFX.puff(x,y-10,c,8,80)},250);break;
   case 'castup':VFX.rune(x,y,120,c,.8);VFX.motes(x,y-20,c,14,1.2);break;
   case 'raise':VFX.halo(x,y,c);VFX.crosses(x,y-10,c,10);break;
   case 'buffflex':VFX.rune(x,y,62,c,.7);VFX.pillar(x,y,c,130,28);VFX.motes(x,y-20,c,16,1.2);break;
   case 'guard':case 'cloak':VFX.dome(x,y,c);VFX.motes(x,y-20,c,10,1);break;
   case 'kneel':case 'plant':later(()=>{VFX.shock(x,y,170,c,{cr:1,dust:c});VFX.rune(x,y,120,c,.7)},300);break;
   case 'roar':VFX.shock(x,y,220,c);VFX.rune(x,y,150,c,.6);break;
   case 'stomp':later(()=>{VFX.shock(x,y,200,c);VFX.shake(2,.1)},330);break;
   case 'leap':later(()=>{VFX.shock(x,y,230,c);VFX.pillar(x,y,c,170,40)},560);break;
   case 'bite':VFX.shock(x,y,150,c);break;
   case 'sweep':later(()=>VFX.slash(x,y,a,c,{v:2,r:80}),200);break;
   case 'drink':VFX.puff(x,y-30,c,8,50);break}}
/* ---------- monstruos y jefes ---------- */
function strike(b,t){if(!b.mob)return;const M=MOBS[b.mob]||{},dx=hero.x-b.x,dy=hero.y-b.y,d=Math.hypot(dx,dy)||1;
  b.an={k:'strike',t0:T0,d:M.boss?.42:.32,ax:dx/d,ay:dy/d*.75,rg:M.ai==='ranged'?1:0,boss:M.boss?1:0}}
function hurt(b,mult){if(!b.mob)return;const dx=b.x-hero.x,dy=b.y-hero.y,d=Math.hypot(dx,dy)||1,M=MOBS[b.mob]||{};
  b.an={k:'hit',t0:T0,d:.3,ax:dx/d,ay:dy/d*.75,amp:clamp((mult||1)/1.2,.6,2)*(M.boss?.55:1)}}
function mobPose(b){
  const M=MOBS[b.mob]||{},boss=!!M.boss,sc=M.sc||1,t=T0,P={dx:0,dy:0,up:0,rot:0,sx:1,sy:1};
  const dirx=b.dir==='e'?1:b.dir==='w'?-1:0,br=Math.sin(t*(boss?1.5:2.3)+(b.bob||0)*.7);
  P.sy+=br*(boss?.024:.017);P.sx-=br*(boss?.013:.009);if(boss)P.rot+=Math.sin(t*.9+(b.bob||0))*.012;
  if(b.mv){const hp=Math.abs(Math.sin((b.ph||0)*Math.PI));P.sy+=hp*.02;P.sx-=hp*.01;if(M.ai==='fast')P.up+=hp*5;else if(boss)P.up+=hp*1.5}
  const sp=Math.hypot(b.kx||0,b.ky||0);if(sp>180){const e=clamp((sp-180)/300,0,1);P.sx+=.16*e;P.sy-=.1*e;P.rot+=dirx*.18*e}
  if(b.stun>0){P.rot+=Math.sin(t*15)*.07;P.sx+=Math.sin(t*15)*.02;P.up+=Math.abs(Math.sin(t*7))*2}
  if(b.tele){const k=clamp(b.tele.t/b.tele.dur,0,1),slam=boss&&b.tele.r>=190,cr=sm(k/.65),spr=sm((k-.65)/.35);
    P.dx+=Math.sin(t*80)*(boss?1.8:1.2)*k;
    if(slam){const rise=sm((k-.25)/.5)*(1-sm((k-.88)/.12));P.up+=22*rise;P.sy+=.14*rise-.1*cr*(1-sm((k-.25)/.2));P.sx-=.05*rise}
    else{P.sy+=-.15*cr*(1-spr)+.1*spr;P.sx+=.07*cr*(1-spr)-.04*spr;P.rot-=dirx*.02*cr*(1-spr)}}
  const A=b.an;
  if(A){const u=(T0-A.t0)/A.d;
    if(u>=1)b.an=null;
    else if(A.k==='strike'){const env=Math.sin(Math.PI*u),L=(A.rg?0:(A.boss?30:20))*sc;P.dx+=A.ax*L*env;P.dy+=A.ay*L*env;P.sx+=(A.rg?-.06:.14)*env;P.sy+=(A.rg?.12:-.1)*env;P.rot+=dirx*(A.rg?-.01:.03)*env;P.up+=(A.rg?6:(A.boss?4:0))*env}
    else{const e2=u<.15?u/.15:Math.pow(1-(u-.15)/.85,2);P.dx+=A.ax*7*A.amp*e2;P.dy+=A.ay*5*A.amp*e2;P.sx-=.1*A.amp*e2;P.sy+=.1*A.amp*e2;P.rot+=(A.ax>=0?1:-1)*.03*A.amp*e2}}
  return P}

/* ---------- deformación de la malla de cada monstruo (cuerpo que se dobla, brazos y patas) ---------- */
const FLOATY=new Set(['gargola','diablillo','planidera','vidente_vacio','serafin_caido','acechador_vacio','anguila_electrica','sirena_corrupta','heraldo_vacio','kraken_menor','centinela_vacio']);
function mobWarp(b,P){
  const M=MOBS[b.mob]||{},boss=!!M.boss,t=T0,bb=b.bob||0,p={},fl=FLOATY.has(b.mob),dirx=b.dir==='e'?1:b.dir==='w'?-1:0,side=dirx!==0;
  const idl=Math.sin(t*(boss?1.5:2.3)+bb*.7);
  p.arm=.06+idl*.05;p.headL=Math.sin(t*1.6+bb)*.018;p.lean=Math.sin(t*.9+bb)*.008;p.sy=1+idl*.012;
  if(fl){p.wave=.012+Math.sin(t*1.3+bb)*.012;p.wph=t*2.2+bb}
  if(b.mv){const ls=Math.sin((b.ph||0)*Math.PI),k=boss?.6:1;
    if(fl){p.wave=.05;p.wph=(b.ph||0)*Math.PI*2}
    else{p.ls=ls;p.lift=.05*k;p.stride=(side?.06:.02)*k}
    p.armL=ls*.22*k;p.armR=ls*.22*k;p.lean+=dirx*.035;p.headL=-dirx*.03*Math.abs(ls)+p.headL*.5}
  const hx=hero.x-b.x,hy=hero.y-b.y,hd=Math.hypot(hx,hy)||1,tx=hx/hd,ty=hy/hd*.75;
  const apply=(lean,arm,head,sy,sx)=>{p.lean+=tx*lean;p.pitch=(p.pitch||0)+ty*lean*1.2;p.arm+=arm;p.headL+=tx*head;p.headP=(p.headP||0)+ty*head;p.sy*=sy;p.sx=(p.sx||1)*sx};
  if(b.tele){const k=clampN(b.tele.t/b.tele.dur,0,1),cr=MESH.sm(k/.7),slam=boss&&b.tele.r>=190;
    apply(-.1*cr,(slam?.45:.35)*cr,-.04*cr,1-.07*cr+(slam?.1*cr:0),1+.04*cr)}
  const A=b.an;
  if(A&&A.k==='strike'){const u=clampN((T0-A.t0)/A.d,0,1),ant=MESH.sm(u/.28),thr=MESH.sm((u-.28)/.2),rec=Math.max(0,(u-.5)/.5);
    const back=ant*(1-thr),fwd=thr*(rec<=0?1:Math.exp(-4.5*rec)*Math.cos(9*rec));
    if(A.rg)apply(-.1*fwd+.04*back,.3*back-.4*fwd,-.05*fwd,1+.03*fwd,1)
    else apply(.2*fwd-.1*back,.25*back-.32*fwd,.09*fwd-.04*back,1-.09*back+.06*fwd,1+.05*back-.03*fwd)}
  else if(A&&A.k==='hit'){const u=clampN((T0-A.t0)/A.d,0,1),e2=u<.15?u/.15:Math.pow(1-(u-.15)/.85,2);
    p.lean+=-A.ax*.1*A.amp*e2;p.headL+=-A.ax*.14*A.amp*e2;p.arm+=-.25*A.amp*e2;p.headP=(p.headP||0)-A.ay*.1*A.amp*e2}
  if(b.stun>0){p.headL+=Math.sin(t*14)*.07;p.wave=(p.wave||0)+Math.sin(t*9)*.02;p.wph=t*5}
  return p}
const clampN=(v,a,b)=>v<a?a:v>b?b:v;

/* muerte: se tambalea, cae hacia atrás y se desvanece */
const dying=[],bodies=[];/* cadáveres que se quedan (como Tibia): fresco 5 min, podrido 5 min, huesos 1 min */
function die(b){if(!b.mob)return;const M=MOBS[b.mob]||{},dx=b.x-hero.x,dy=b.y-hero.y,d=Math.hypot(dx,dy)||1;
  if(dying.length>24)dying.shift();
  const o={mob:b.mob,x:b.x,y:b.y,dir:b.dir||'s',ph:b.ph||0,bob:b.bob||0,mv:false,flash:.14,stun:0,kx:0,ky:0,t0:T0,d:M.boss?1.5:.85,ax:dx/d,ay:dy/d*.75,lvl:(typeof LV!=='undefined'?LV.id:''),boss:!!M.boss};
  dying.push(o);
  if(!M.pl){let n=0;for(let i=bodies.length-1;i>=0;i--)if(bodies[i].lvl===o.lvl&&++n>=30)bodies.splice(i,1);if(bodies.length>90)bodies.shift();
    bodies.push({o:{mob:o.mob,x:o.x+o.ax*16,y:o.y+o.ay*10,dir:o.dir,ph:0,bob:o.bob,mv:false,flash:0,stun:0,kx:0,ky:0},x:o.x+o.ax*16,y:o.y+o.ay*10,lvl:o.lvl,born:T0+o.d,boss:o.boss,sg:o.ax>=0?1:-1,seed:Math.random()*6})}
  setTimeout(()=>{try{VFX.puff(o.x,o.y,'#cfc4aa',o.boss?12:6,o.boss?110:60);if(o.boss)VFX.shake(5,.25)}catch(e){}},Math.round(o.d*430))}
function deathPose(o){const u=clamp((T0-o.t0)/o.d,0,1);o.flash=u<.12?.1:0;const fall=sm((u-.12)/.55),P={dx:o.ax*16*sm(u),dy:o.ay*10*sm(u),up:6*Math.sin(Math.PI*clamp(u*4,0,1))*(1-fall),rot:(o.ax>=0?1:-1)*1.5*fall,sx:1+.1*fall,sy:1-.14*fall};
  P.alpha=1-sm((u-.55)/.45);return P}
function tick(){for(let i=bodies.length-1;i>=0;i--)if(T0-bodies[i].born>660)bodies.splice(i,1);for(let i=dying.length-1;i>=0;i--)if(T0-dying[i].t0>dying[i].d||T0<dying[i].t0)dying.splice(i,1)}
return{K,SK,kindOf,play,playOn,pack,onRemote,heroPose,drawHero,strike,hurt,mobPose,mobWarp,die,deathPose,dying,bodies,tick,dbg:v=>{dbgU=v}}})();
