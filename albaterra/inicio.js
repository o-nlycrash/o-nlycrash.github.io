// ===== Albaterra · pantalla de inicio, escena del amanecer y creador de héroe =====
(function(){
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
let SEED=11;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647};
const GL={
A:['.###.','#...#','#...#','#####','#...#','#...#','#...#'],
L:['#....','#....','#....','#....','#....','#....','#####'],
B:['####.','#...#','#...#','####.','#...#','#...#','####.'],
T:['#####','..#..','..#..','..#..','..#..','..#..','..#..'],
E:['#####','#....','#....','####.','#....','#....','#####'],
R:['####.','#...#','#...#','####.','#.#..','#..#.','#...#']};
const GOLD=['#fff6b0','#ffe36a','#ffc83a','#ffab22','#f08a14','#c8620e','#a04a0c'];
const SKY=['#150f3d','#22155a','#3b1f72','#64297f','#9a3a84','#cf5282','#ee7a73','#ffa56a','#ffcf84','#ffedb0'];

function disc(g,cx,cy,r,col,a){g.fillStyle=col;if(a!=null)g.globalAlpha=a;for(let dy=-r;dy<=r;dy++){const dx=Math.floor(Math.sqrt(r*r-dy*dy));g.fillRect(cx-dx,cy+dy,2*dx+1,1)}g.globalAlpha=1}

function mkSky(W,H,hz){const c=mk(W,H),x=c.getContext('2d'),im=x.createImageData(W,H),d=im.data,B=SKY.map(rgb);
 for(let y=0;y<H;y++)for(let i=0;i<W;i++){let col;
  if(y>=hz)col=B[0];else{const f=y/hz*(B.length-1),k=Math.min(B.length-2,Math.floor(f)),fr=f-k;col=fr>(((i+y)&1)?.62:.38)?B[k+1]:B[k]}
  const o=(y*W+i)*4;d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255}
 x.putImageData(im,0,0);return c}

function mkRidge(W,H,col,rim,base,amp,ks,seed,peaks){const c=mk(W,H),x=c.getContext('2d'),ph=ks.map((k,i)=>seed*1.7+i*2.3),tops=[];
 const hh=i=>{const s=j=>peaks?1-Math.abs(Math.sin(2*Math.PI*ks[j]*i/W+ph[j])):.5+.5*Math.sin(2*Math.PI*ks[j]*i/W+ph[j]);return base-amp*(s(0)*.5+s(1)*.3+s(2)*.2)};
 for(let i=0;i<W;i++){const y=Math.round(hh(i));tops.push(y);x.fillStyle=col;x.fillRect(i,y,1,H-y);x.fillStyle=rim;x.fillRect(i,y,1,1)}
 c.tops=tops;return c}

function pines(c,col,n,hmin,hmax,sd){const x=c.getContext('2d'),W=c.width;const sv=SEED;SEED=sd;x.fillStyle=col;
 for(let i=0,px=4;i<n&&px<W-4;i++,px+=6+Math.floor(rnd()*14)){const y=c.tops[px],h=hmin+Math.floor(rnd()*(hmax-hmin)),w=Math.max(2,Math.floor(h/3));
  x.fillRect(px,y-2,1,3);const th=Math.ceil(h/2.4);for(let j=0;j<3;j++){const top=y-2-h+j*Math.floor(h/3.2),ww=Math.max(1,Math.round(w*(.55+.25*j)));for(let r=0;r<th;r++){const hw=Math.floor(r*(ww+.99)/th);x.fillRect(px-hw,top+r,2*hw+1,1)}}}
 SEED=sv}

function castle(c,cx,col){const x=c.getContext('2d'),y=c.tops[cx]+2;x.fillStyle=col;
 x.fillRect(cx-5,y-9,11,9);x.fillRect(cx-8,y-15,4,15);x.fillRect(cx+4,y-13,4,13);x.fillRect(cx-2,y-14,3,5);
 for(let i=0;i<3;i++)x.fillRect(cx-5+i*4,y-11,2,2);
 x.fillRect(cx-7,y-18,2,3);x.fillRect(cx+5,y-16,2,3);x.fillRect(cx-1,y-17,1,3);
 x.fillStyle='#ffd36b';x.fillRect(cx-1,y-6,2,3);x.fillRect(cx-7,y-11,1,2);x.fillRect(cx+5,y-9,1,2);
 x.fillStyle='#ff6a8a';x.fillRect(cx,y-20,3,1);x.fillRect(cx,y-19,1,3)}

function Scene(W,H){const S=this;S.W=W;S.H=H;const hz=S.hz=Math.floor(H*.62);
 S.sky=mkSky(W,H,hz);
 S.r1=mkRidge(W,H,'#7a3a86','#b2589a',hz+3,H*.17,[2,5,9],1,true);castle(S.r1,Math.floor(W*.3),'#4a2370');
 S.r2=mkRidge(W,H,'#52286f','#8a3f8e',hz+14,H*.12,[3,7,11],2,true);pines(S.r2,'#3a1c5c',Math.floor(W/9),5,9,7);
 S.r3=mkRidge(W,H,'#331a58','#5c2f78',hz+30,H*.09,[2,6,13],3,false);pines(S.r3,'#241447',Math.floor(W/8),7,12,9);
 S.fg=mkRidge(W,H,'#1b1240','#2e2060',Math.floor(H*.9),H*.05,[3,8,15],4,false);pines(S.fg,'#120a2e',Math.floor(W/11),11,19,13);
 const sh=mk(W,H),sx=sh.getContext('2d');for(let y=Math.floor(H*.66);y<H;y++){const a=Math.min(.78,(y-H*.66)/(H*.34)*.9);sx.fillStyle='rgba(8,4,24,'+a.toFixed(3)+')';sx.fillRect(0,y,W,1)}S.shade=sh;
 SEED=21;S.stars=[];for(let i=0;i<70;i++)S.stars.push({x:Math.floor(rnd()*W),y:Math.floor(rnd()*hz*.55),p:rnd()*6});
 S.clouds=[];for(let i=0;i<6;i++)S.clouds.push({x:rnd()*(W+60),y:Math.floor(H*.06+rnd()*hz*.6),w:20+Math.floor(rnd()*26),sp:1.5+rnd()*3});
 S.birds=[];for(let i=0;i<4;i++)S.birds.push({x:rnd()*(W+20),y:hz*.35+rnd()*hz*.25,sp:6+rnd()*5,p:rnd()*6});
 S.flies=[];for(let i=0;i<26;i++)S.flies.push({x:rnd()*W,y:hz+14+rnd()*(H-hz-14),p:rnd()*6,sp:2+rnd()*4});
 S.drawLogo=(g,t,o)=>drawLogo(g,W,H,t,o)}

Scene.prototype.draw=function(g,t,o){o=o||{};const S=this,W=S.W,H=S.H,hz=S.hz;g.imageSmoothingEnabled=false;
 g.drawImage(S.sky,0,0);
 const al=Math.max(0,Math.min(1,(hz*.55-0)/hz));
 for(const s of S.stars){const a=(.35+.65*Math.abs(Math.sin(t*1.2+s.p)))*(1-s.y/(hz*.55));g.globalAlpha=a;g.fillStyle='#fff';g.fillRect(s.x,s.y,1,1);if(s.p>5.2&&a>.5){g.fillRect(s.x-1,s.y,3,1);g.fillRect(s.x,s.y-1,1,3)}}g.globalAlpha=1;
 const ease=o.still?1:Math.min(1,t/5),e=ease*ease*(3-2*ease),cx=o.sunx!=null?o.sunx:Math.floor(W*.5),cy=Math.round(hz-Math.round(H*.1)-6+(1-e)*34);
 for(let i=0;i<9;i++){const an=t*.05+i*Math.PI*2/9;g.fillStyle='rgba(255,216,144,.07)';g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(an-.07)*W,cy+Math.sin(an-.07)*W);g.lineTo(cx+Math.cos(an+.07)*W,cy+Math.sin(an+.07)*W);g.fill()}
 for(let r=48;r>=16;r-=4)disc(g,cx,cy,r,'#ffb45a',.035);
 disc(g,cx,cy,11,'#ffcf5a');disc(g,cx,cy,9,'#ffe58a');disc(g,cx-1,cy-1,6,'#fff6c8');
 for(const c of S.clouds){const x=Math.floor(((c.x+t*c.sp)%(W+70))-35),y=c.y,w=c.w,warm=y>hz*.42;
  g.fillStyle=warm?'#ffd9b8':'#d89ac0';g.fillRect(x+Math.floor(w*.2),y,Math.floor(w*.5),1);
  g.fillStyle=warm?'#e58aa0':'#9a5aa8';g.fillRect(x,y+1,w,2);g.fillRect(x+3,y-1+1,Math.floor(w*.4),1);
  g.fillStyle=warm?'#a04e80':'#6a3a86';g.fillRect(x+2,y+3,w-4,1)}
 const dr=(c,sp)=>{const off=Math.floor((t*sp)%W);g.drawImage(c,-off,0);g.drawImage(c,W-off,0)};
 dr(S.r1,1.2);
 for(const b of S.birds){const x=Math.floor(((b.x+t*b.sp)%(W+20))-10),y=Math.floor(b.y+Math.sin(t*1.3+b.p)*3),up=Math.sin(t*9+b.p)>0;g.fillStyle='#1a0f38';
  g.fillRect(x,y,1,1);g.fillRect(x-1,y+(up?-1:0),1,1);g.fillRect(x+1,y+(up?-1:0),1,1);g.fillRect(x-2,y+(up?-2:1),1,1);g.fillRect(x+2,y+(up?-2:1),1,1)}
 dr(S.r2,2.5);dr(S.r3,5);g.drawImage(S.fg,0,0);g.drawImage(S.shade,0,0);
 for(const f of S.flies){const x=f.x+Math.sin(t*.5+f.p)*7,y=hz+14+((f.y-hz-14-t*f.sp)%(H-hz-14)+(H-hz-14))%(H-hz-14),a=.4+.6*Math.abs(Math.sin(t*1.7+f.p));
  g.globalAlpha=a*.28;g.fillStyle='#ffe27a';g.fillRect(Math.floor(x)-1,Math.floor(y)-1,3,3);g.globalAlpha=a;g.fillStyle='#fff3a0';g.fillRect(Math.floor(x),Math.floor(y),1,1)}
 g.globalAlpha=1;
 if(o.logo!==false)S.logoBottom=drawLogo(g,W,H,t,o)};

function blocks(word,s,gap){const out=[];let x=0;for(const ch of word){const gl=GL[ch];for(let r=0;r<7;r++)for(let c=0;c<5;c++)if(gl[r][c]==='#')out.push([x+c*s,r*s,r]);x+=5*s+gap*s}return{b:out,w:x-gap*s,h:7*s}}

function drawLogo(g,W,H,t,o){o=o||{};let words,s;
 if(o.letter){words=[o.letter];s=o.s||10}
 else if(W>=53*3+10){words=['ALBATERRA'];s=Math.min(6,Math.floor((W-10)/53))}
 else{words=['ALBA','TERRA'];s=Math.max(2,Math.min(6,Math.floor((W-6)/29)))}
 const lines=words.map(w=>blocks(w,s,1)),lh=7*s,gap=Math.max(2,Math.floor(s*1.1)),th=lines.length*lh+(lines.length-1)*gap;
 let y0=o.y!=null?o.y:Math.round(H*.1),ol=Math.max(1,Math.round(s/3)),sweep=o.noshine?-9999:((t*.35)%1.8-.4)*W;
 const sparkle=[];
 lines.forEach((L,li)=>{const x0=Math.floor((W-L.w)/2),yy=y0+li*(lh+gap);
  g.fillStyle='rgba(10,4,30,.55)';for(const [bx,by] of L.b)g.fillRect(x0+bx,yy+by+Math.round(s*.7),s,s);
  g.fillStyle='#2a0d05';for(const [bx,by] of L.b)for(let dx=-ol;dx<=ol;dx++)for(let dy=-ol;dy<=ol;dy++)g.fillRect(x0+bx+dx,yy+by+dy,s,s);
  for(const [bx,by,r] of L.b){g.fillStyle=GOLD[r];g.fillRect(x0+bx,yy+by,s,s);
   const d=(x0+bx+s/2)+(yy+by)*.6-sweep;if(Math.abs(d)<s*1.3){g.globalAlpha=.7*(1-Math.abs(d)/(s*1.3));g.fillStyle='#fff';g.fillRect(x0+bx,yy+by,s,s);g.globalAlpha=1}}
  if(li===lines.length-1)sparkle.push([x0+L.w-Math.floor(s*.8),yy-Math.floor(s*.5)])});
 if(!o.nosparkle)for(const [sx,sy] of sparkle){const p=.5+.5*Math.sin(t*3),r=Math.max(2,Math.round(s*.9*(.6+.6*p)));g.fillStyle='#fff';g.fillRect(sx-r,sy,2*r+1,1);g.fillRect(sx,sy-r,1,2*r+1);g.fillStyle='#ffe58a';g.fillRect(sx-1,sy-1,3,3)}
 return y0+th}

window.ALBA={Scene,drawLogo};
if(window.__NOUI)return;

// ---------------- interfaz ----------------
const $=id=>document.getElementById(id);
const css=document.createElement('style');
css.textContent=`#ld{display:none!important}
#tt{position:fixed;inset:0;z-index:1000;background:#150f3d;color:#fff;font:14px monospace;overflow:hidden;transition:opacity .5s}
#tt canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
#ttSub{position:absolute;left:0;right:0;text-align:center;font:bold 13px monospace;letter-spacing:3px;color:#ffe9b8;text-shadow:0 2px 0 #2a0d05,0 0 12px #ff9a50aa}
#ttUI{position:absolute;left:50%;bottom:max(7%,34px);transform:translateX(-50%);width:min(330px,86vw);display:flex;flex-direction:column;gap:11px;align-items:stretch}
.tb{font:bold 15px monospace;letter-spacing:1px;color:#2a0d05;background:linear-gradient(#ffe36a,#ffab22);border:3px solid #2a0d05;border-radius:12px;padding:13px 10px;box-shadow:0 4px 0 #8a4a08,0 8px 18px #0008;cursor:pointer;transition:transform .08s,box-shadow .08s}
.tb:active{transform:translateY(3px);box-shadow:0 1px 0 #8a4a08}
.tb small{display:block;font-size:10px;font-weight:normal;opacity:.75;margin-top:2px}
.tb.sec{background:linear-gradient(#5b4ba8,#3b2f7e);color:#fff;border-color:#150f3d;box-shadow:0 4px 0 #1d1650,0 8px 18px #0008}
.tb.gg{background:linear-gradient(#fff,#e4e4ee);color:#333;border-color:#150f3d;box-shadow:0 4px 0 #8a8aa0,0 8px 18px #0008;font-size:13px;position:relative}
.tb.gg i{position:absolute;right:8px;top:-9px;background:#ff5a7a;color:#fff;font:bold 9px monospace;padding:2px 6px;border-radius:8px;font-style:normal;letter-spacing:1px}
.tb[disabled]{opacity:.45;pointer-events:none}
#ttBar{height:14px;border:3px solid #2a0d05;border-radius:9px;background:#150f3d;overflow:hidden}
#ttBar i{display:block;height:100%;width:0;background:linear-gradient(#fff6b0,#ffab22);transition:width .2s}
#ttLd{text-align:center;font-size:12px;color:#ffe9b8;text-shadow:0 1px 0 #2a0d05}
#ttVer{position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:10px;opacity:.6}
#ttMsg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(320px,86vw);background:#1a1240f2;border:3px solid #ffe36a;border-radius:14px;padding:16px;text-align:center;display:none;line-height:1.45;box-shadow:0 10px 40px #000a}
#ttMsg button{margin-top:12px}
.tfade{animation:tf .5s both}@keyframes tf{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
#cr{position:absolute;inset:0;display:none;overflow:auto;background:rgba(10,5,30,.55);-webkit-overflow-scrolling:touch}
.crb{max-width:760px;margin:0 auto;padding:14px 14px 24px;display:grid;gap:12px;grid-template-columns:1fr}
.crb h2{margin:4px 0 0;text-align:center;font:bold 20px monospace;letter-spacing:2px;color:#ffe36a;text-shadow:0 3px 0 #2a0d05}
.crb h3{margin:2px 0 6px;font:bold 11px monospace;letter-spacing:2px;color:#ffe9b8;opacity:.85}
.crc{background:#1a1240e6;border:2px solid #fff3;border-radius:14px;padding:12px}
#crPv{display:flex;flex-direction:column;align-items:center;gap:8px}
#tt #crPv canvas{position:static;inset:auto;width:150px;height:216px;image-rendering:pixelated}
#crTag{font-size:11px;opacity:.8;text-align:center;min-height:14px}
.crn{display:flex;gap:6px;width:100%}
#crName{flex:1;min-width:0;font:bold 16px monospace;padding:10px;border-radius:10px;border:2px solid #ffe36a;background:#0e0a28;color:#fff;text-align:center}
#crDice{font-size:20px;border-radius:10px;border:2px solid #fff4;background:#2a2060;color:#fff;padding:0 12px;cursor:pointer}
.g5{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.g5 button{background:#231a58;border:2px solid #fff2;border-radius:10px;padding:3px 0 2px;color:#fff;font:9px monospace;cursor:pointer;display:flex;flex-direction:column;align-items:center}
.g5{--cw:44px}.g5 button i{display:block;width:var(--cw);height:calc(var(--cw)*1.125);background:url(chars.png?v=2) no-repeat;background-size:calc(var(--cw)*10) 100%;background-position:calc(var(--n)*var(--cw)*-1) 0}
.g5 button.on,.g2 button.on{border-color:#ffe36a;background:#3a2a80;box-shadow:0 0 12px #ffe36a88}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.g2 button{background:#231a58;border:2px solid #fff2;border-radius:12px;padding:9px 8px;color:#fff;font:11px monospace;cursor:pointer;text-align:left}
.g2 b{font-size:13px;display:block;margin-bottom:2px}
.g2 .em{font-size:20px;float:right}
.g2 small{display:block;opacity:.75;font-size:10px;line-height:1.25;margin-bottom:5px}
.sb{display:flex;align-items:center;gap:4px;font-size:9px;opacity:.9;margin-top:2px}.sb u{width:34px;text-decoration:none;opacity:.7}.sb s{display:block;height:5px;border-radius:3px;text-decoration:none}
#crGo{position:sticky;bottom:8px;margin-top:4px}
@media (max-width:699px){#tt #crPv canvas{width:112px;height:161px}}
@media (min-width:700px){.crb{grid-template-columns:230px 1fr;align-items:start}.crb h2{grid-column:1/3}#crGo{grid-column:1/3}.g5{--cw:54px}}`;
document.head.appendChild(css);
const tt=document.createElement('div');tt.id='tt';
tt.innerHTML=`<canvas id="ttC"></canvas><div id="ttSub">UN MUNDO DE AVENTURA</div>
<div id="ttUI"><div id="ttLd">Cargando Albaterra… <span id="ttPc">0%</span></div><div id="ttBar"><i></i></div>
<div id="ttBt" style="display:none;gap:11px;flex-direction:column"></div></div>
<div id="ttVer">v1.4 · @o_nlycrash</div>
<div id="ttMsg"><div id="ttMt"></div><button class="tb" id="ttMo">Entendido</button></div>
<div id="cr"></div>`;
document.body.insertBefore(tt,document.body.firstChild);
const TT=window.TT={};
const cv=$('ttC'),g=cv.getContext('2d');let sc=null,k=4,run=true,t0=performance.now(),last=0,pv=null;
function size(){k=Math.max(2,Math.round(innerHeight/240));cv.width=Math.ceil(innerWidth/k);cv.height=Math.ceil(innerHeight/k);sc=new Scene(cv.width,cv.height);
 const lb=drawLogo(document.createElement('canvas').getContext('2d'),cv.width,cv.height,0);$('ttSub').style.top=(lb*k+10)+'px'}
size();let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(size,150)});
function frame(now){if(!run)return;requestAnimationFrame(frame);if(now-last<33)return;last=now;const t=(now-t0)/1000;sc.draw(g,t);if(pv)pv(t)}
requestAnimationFrame(frame);
TT.prog=p=>{p=Math.max(0,Math.min(1,p));$('ttBar').firstChild.style.width=(p*100)+'%';$('ttPc').textContent=Math.round(p*100)+'%'};
const msg=(h)=>{$('ttMt').innerHTML=h;$('ttMsg').style.display='block'};$('ttMo').onclick=()=>{$('ttMsg').style.display='none'};
const hide=()=>{tt.style.opacity=0;tt.style.pointerEvents='none';setTimeout(()=>{run=false;tt.style.display='none'},520)};
const WIPE=['pm_inv','pm_char','pm_mg','pm_bots','pm_botsT','pm_so','pm_pos','pm_name'];

// --------- el juego avisa cuando todo está cargado ---------
TT.ready=info=>{$('ttLd').style.display='none';$('ttBar').style.display='none';const bt=$('ttBt');bt.style.display='flex';bt.className='tfade';let h='';
 if(info.save)h+=`<button class="tb" id="bC">▶ CONTINUAR<small>${info.name?info.name+' · ':''}${info.race} ${info.voc} · Nv ${info.lv}</small></button>`;
 h+=`<button class="tb ${info.save?'sec':''}" id="bN">✦ ${info.save?'NUEVA AVENTURA':'COMENZAR AVENTURA'}</button><button class="tb gg" id="bG"><i>PRONTO</i>☁ Guardar con Google</button>`;bt.innerHTML=h;
 if(info.save)$('bC').onclick=()=>{hide();window.__start(false)};
 $('bN').onclick=()=>{if(info.save){msg('<b>¿Empezar de cero?</b><br>Se borra tu héroe actual. Antes puedes guardarlo desde Ajustes (⚙️) → Exportar.<br><button class="tb sec" id="bY" style="margin:10px 4px 0">Sí, borrar</button>');
   $('ttMo').style.display='none';$('bY').onclick=()=>{WIPE.forEach(x=>localStorage.removeItem(x));try{sessionStorage.setItem('pm_new','1')}catch(e){}location.reload()}}else creator(info)};
 $('bG').onclick=()=>{$('ttMo').style.display='';msg('☁️ <b>Muy pronto</b><br>Guarda tu héroe en la nube con tu cuenta de Google y sigue jugando desde cualquier celular o PC.<br><small style="opacity:.7">Mientras tanto usa Ajustes (⚙️) → Exportar.</small>')};
 let skip=0;try{skip=sessionStorage.getItem('pm_new');sessionStorage.removeItem('pm_new')}catch(e){}
 if(skip&&!info.save)creator(info)};

// --------- creador de héroe ---------
const NA=['Al','Ber','Cal','Dor','El','Fen','Gar','Hal','Is','Kor','Lu','Mor','Nar','Or','Pel','Ran','Sil','Tor','Ul','Val','Zer'],NB=['an','ar','en','il','or','us','ia','eth','mir','dan','wen','ric'];
const rname=()=>NA[Math.floor(Math.random()*NA.length)]+NB[Math.floor(Math.random()*NB.length)];
const EM={g:'⚔️',a:'🏹',m:'🔮',s:'💚'};
function creator(info){const cr=$('cr');let ri=Math.floor(Math.random()*10),vk='g';cr.style.display='block';cr.className='tfade';$('ttUI').style.display='none';$('ttSub').style.display='none';
 const V=VOCS,bar=(v,m,c)=>`<s style="width:${Math.round(v/m*46)}px;background:${c}"></s>`;
 cr.innerHTML=`<div class="crb"><h2>CREA TU HÉROE</h2>
 <div class="crc" id="crPv"><canvas id="crCv" width="64" height="92"></canvas><div class="crn"><input id="crName" maxlength="14" value="${rname()}" autocomplete="off" spellcheck="false"><button id="crDice" title="Nombre al azar">🎲</button></div><div id="crTag"></div></div>
 <div style="display:grid;gap:12px"><div class="crc"><h3>RAZA</h3><div class="g5" id="crR">${CHARS.map((c,i)=>`<button data-i="${i}"><i style="--n:${i}"></i>${c[0].split(' ')[0]}</button>`).join('')}</div></div>
 <div class="crc"><h3>VOCACIÓN</h3><div class="g2" id="crV">${Object.keys(V).map(x=>`<button data-k="${x}"><span class="em">${EM[x]}</span><b>${V[x].n}</b><small>${V[x].d}</small><div class="sb"><u>Vida</u>${bar(V[x].hp,15,'#e24a4a')}</div><div class="sb"><u>Maná</u>${bar(V[x].mp,30,'#4a7ae2')}</div><div class="sb"><u>Alcance</u>${bar(Math.max(1,V[x].rng),5,'#e2c24a')}</div></button>`).join('')}</div></div></div>
 <button class="tb" id="crGo">¡ENTRAR A ALBATERRA!</button></div>`;
 const sel=()=>{[...$('crR').children].forEach((b,i)=>b.classList.toggle('on',i===ri));[...$('crV').children].forEach(b=>b.classList.toggle('on',b.dataset.k===vk));$('crTag').textContent=CHARS[ri][0]+' · '+CHARS[ri][1]};
 [...$('crR').children].forEach(b=>b.onclick=()=>{ri=+b.dataset.i;sel()});[...$('crV').children].forEach(b=>b.onclick=()=>{vk=b.dataset.k;sel()});sel();
 $('crDice').onclick=()=>{$('crName').value=rname()};
 const pc=$('crCv').getContext('2d');pc.imageSmoothingEnabled=false;
 pv=t=>{pc.clearRect(0,0,64,92);pc.fillStyle='rgba(255,220,120,.25)';pc.beginPath();pc.ellipse(32,84,20,5,0,0,7);pc.fill();pc.fillStyle='rgba(0,0,0,.35)';pc.beginPath();pc.ellipse(32,84,13,3,0,0,7);pc.fill();
  const bob=Math.round(Math.sin(t*3)*1);{const fw=IMG.chars.width/10,fh=IMG.chars.height;pc.drawImage(IMG.chars,ri*fw,0,fw,fh,0,14+bob,64,72)}
  pc.font='11px serif';pc.textAlign='center';pc.fillText(EM[vk],32+Math.sin(t*2)*5,10+Math.round(Math.sin(t*4)*1.5))};
 $('crGo').onclick=()=>{let n=$('crName').value.replace(/[^\p{L}\p{N} ]/gu,'').trim().slice(0,14);if(n.length<2){$('crName').focus();$('crName').style.borderColor='#ff5a7a';return}
  try{localStorage.setItem('pm_name',n)}catch(e){}window.PNAME=n;pv=null;hide();window.__start(true,ri,vk)}}
})();
