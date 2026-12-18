// Eventos del mundo: invasiones y jefes errantes que aparecen en el mapa con aviso y recompensa
(function(){
let EV=null,nextT=75,chip=null,hist=[];
const tone=(f,d)=>{try{if(AC&&AC.state==='running'&&S.sfx)note(AC.currentTime,f,d||.3,'triangle',.14,sg)}catch(e){}};
const POPN=['slime','lobo','esqueleto','rata','araña','yeti','escorpión','momia','sapo','zombi','goblin','orco'];
const BADG=[2,3,9,14,15,7,12];
function freeT(x,y){const tx=Math.floor(x),ty=Math.floor(y);if(tx<4||ty<4||tx>=WS-4||ty>=WS-4)return false;const i=ty*WS+tx;return !SOL[i]&&!(HB&&HB[i])&&!BADG.includes(GR[i])}
function spot(cx,cy,r){for(let k=0;k<30;k++){const a=Math.random()*6.283,d=Math.random()*r,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d;if(freeT(x,y))return [Math.floor(x)+.5,Math.floor(y)+.5]}return null}
function place(){for(let k=0;k<80;k++){const a=Math.random()*6.283,d=20+Math.random()*12,x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;
 if(!freeT(x,y)||inTown(x,y,4))continue;let n=0;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(freeT(x+dx,y+dy))n++;if(n>=26)return [Math.floor(x)+.5,Math.floor(y)+.5]}return null}
function mkM(t,x,y,lv,boss,hpk){const T=MT[t],hp=Math.round(T.hp*(hpk||1)*mHp(lv));return {lv,boss,t,x,y,hp,mhp:hp,st:0,dir:3,wt:0,cd:0,fl:0,dead:0,ph:Math.random()*9,wx:0,wy:0,wd:0,kx:0,ky:0,fr:0,mv:0,ev:1}}
function nearTown(x,y){let b=null,bd=1e9;for(const t of META.towns){const d=Math.hypot(t[1]-x,t[2]-y);if(d<bd){bd=d;b=t[0]}}return b}
function start(kind){const p=place();if(!p)return false;const gid=GR[Math.floor(p[1])*WS+Math.floor(p[0])],set=GM[gid]||[0,4];
 const zl=zoneLv(p[0],p[1]),ms=[];const near=nearTown(p[0],p[1]);
 if(kind==='inv'){const t=set[Math.floor(Math.random()*set.length)],n=9+Math.floor(Math.random()*4);
  for(let i=0;i<n;i++){const q=spot(p[0],p[1],3.5)||p;ms.push(mkM(t,q[0],q[1],Math.max(1,Math.round(zl*(.95+Math.random()*.15))),false,1.15))}
  EV={kind,x:p[0],y:p[1],lv:zl,ms,T:420,tot:n,title:'¡Invasión de '+pl(MT[t].n)+'!',near,t}}
 else{const t=set[Math.floor(Math.random()*set.length)],lv=Math.max(2,zl+2);const b=mkM(t,p[0],p[1],lv,true,8);ms.push(b);
  for(let i=0;i<4;i++){const q=spot(p[0],p[1],3)||p;ms.push(mkM(t,q[0],q[1],Math.max(1,zl),false,1))}
  EV={kind,x:p[0],y:p[1],lv,ms,T:480,tot:ms.length,title:'¡Jefe errante: '+MT[t].n+' gigante!',near,t,boss:b}}
 for(const m of ms)MON.push(m);
 say(EV.title+' Cerca de '+EV.near+'. Sigue la flecha ➤ (Nv '+EV.lv+')');tone(196,.5);setTimeout(()=>tone(147,.7),350);return true}
function pl(n){return n.endsWith('ón')?n.slice(0,-2)+'ones':n+(/[lrz]$/.test(n)?'es':'s')}

function inSeason(r){const se=r[6];if(!se)return true;const d=new Date(),m=d.getMonth()+1,dd=d.getDate(),a=se[0]*100+se[1],b=se[2]*100+se[3],c=m*100+dd;return c>=a&&c<=b}
function pickRaid(){const L=typeof LV!=='undefined'?LV:1;const el=(window.RAIDS||[]).filter(r=>inSeason(r)&&L>=r[1]*.45&&L<=r[1]*2.6+20);if(!el.length)return null;
 const w=el.map(r=>(r[6]?4:1)/Math.sqrt(r[5]));let t=w.reduce((a,b)=>a+b,0)*Math.random();for(let i=0;i<el.length;i++){t-=w[i];if(t<=0)return el[i]}return el[el.length-1]}
function startRaid(r){let bt=null,bd=1e9;for(const tw of META.towns){const d=Math.hypot(tw[1]-P.x,tw[2]-P.y);const z=zoneLv(tw[1],tw[2]);if(d<bd&&d>14&&z>=r[1]*.35&&z<=r[1]*1.6+10){bd=d;bt=tw}}
 if(!bt){for(const tw of META.towns){const d=Math.hypot(tw[1]-P.x,tw[2]-P.y);if(d<bd&&d>14){bd=d;bt=tw}}}if(!bt)return false;
 let p=null;for(let k=0;k<80&&!p;k++){const a=Math.random()*6.283,d=bt[3]+4+Math.random()*5,x=bt[1]+Math.cos(a)*d,y=bt[2]+Math.sin(a)*d;if(freeT(x,y))p=[Math.floor(x)+.5,Math.floor(y)+.5]}if(!p)return false;
 const zl=zoneLv(bt[1],bt[2]),lv=Math.max(2,Math.round(zl*(r[2]?1.1:1))),ms=[],t=r[3];
 if(r[2]){const b=mkM(t,p[0],p[1],lv+2,true,9);b.nm=r[2];b.rare=1;ms.push(b)}
 for(let i=0;i<r[4];i++){const q=spot(p[0],p[1],4)||p;ms.push(mkM(t,q[0],q[1],Math.max(1,Math.round(lv*(.95+Math.random()*.1))),false,1.1))}
 EV={kind:'raid',x:p[0],y:p[1],lv,ms,T:r[2]?600:540,tot:ms.length,title:r[0],near:bt[0],t,boss:ms[0],age:0,sched:[[0,r[7]],[22,'Los monstruos están cerca de '+bt[0]+'. ¡Ve a defenderlo!'],[75,'Quedan pocos minutos para que el pueblo caiga…']]};
 for(const m of ms)MON.push(m);tone(196,.5);setTimeout(()=>tone(147,.7),350);return true}
function pot(lv){return POTS[POTS.reduce((a,n,i)=>(ITEMS[NM[n]]&&(ITEMS[NM[n]].req||0)<=lv?i:a),0)]}
function win(){const lv=EV.lv,g=Math.round((EV.kind==='inv'?140:EV.kind==='raid'?420:260)*Math.pow(lv,1.1)),n=EV.kind==='inv'?2+Math.floor(Math.random()*2):3+Math.floor(Math.random()*3),pn=pot(lv);
 GOLD+=g;INV[pn]=(INV[pn]||0)+n;TXP+=Math.round(MT[EV.t].xp*mXp(lv)*(EV.kind==='inv'?12:EV.kind==='raid'?40:30));try{saveInv();invUp()}catch(e){}
 fxText(P.x,P.y-1.6,'+'+g+' oro','#ffd23c');say('¡Evento superado! +'+g+' oro y '+n+' '+pn+' y experiencia extra');tone(784,.3);setTimeout(()=>tone(1047,.5),250);end()}
function fail(){for(const m of EV.ms){if(!m.dead){const i=MON.indexOf(m);if(i>=0)MON.splice(i,1);if(TARGET===m)TARGET=null}}say('El evento terminó: los monstruos se dispersaron');end()}
function end(){EV=null;nextT=240+Math.random()*180;if(chip)chip.style.display='none'}
function mkChip(){chip=document.createElement('div');chip.style.cssText='position:fixed;left:50%;top:124px;transform:translateX(-50%);padding:5px 10px;border-radius:10px;background:rgba(40,10,10,.82);border:1px solid #ff7a5a;color:#ffd9c9;font:bold 11px sans-serif;z-index:30;pointer-events:none;display:none;text-align:center;white-space:nowrap;max-width:92vw;overflow:hidden;text-overflow:ellipsis';document.body.appendChild(chip)}
const _u=drawFX;drawFX=function(camx,camy,dt){_u(camx,camy,dt);
 const dg=window.DGX&&DGX.DG;
 if(!EV||dg){if(chip)chip.style.display='none';if(!EV&&!dg&&typeof LV!=='undefined'&&LV>=5&&HP>0&&!(window.SHOP)){nextT-=dt;if(nextT<=0){nextT=30;if(Math.random()<.6){const rr=Math.random()<.5?pickRaid():null;if(!(rr&&startRaid(rr)))start(Math.random()<.65?'inv':'boss')}}}return}
 EV.T-=dt;if(EV.sched){EV.age=(EV.age||0)+dt;while(EV.sched.length&&EV.sched[0][0]<=EV.age){const m=EV.sched.shift();say(m[1])}}let alive=0;for(const m of EV.ms)if(!m.dead&&MON.indexOf(m)>=0)alive++;
 if(!alive){if(EV.ms.every(m=>m.hp<=0))win();else{say('El evento se disolvió');end()}return}if(EV.T<=0){fail();return}
 if(!chip)mkChip();const d=Math.hypot(EV.x-P.x,EV.y-P.y),mm=Math.floor(EV.T/60),ss=String(Math.floor(EV.T%60)).padStart(2,'0');
 chip.style.display='block';chip.textContent='⚔ '+EV.title.replace('¡','').replace('!','')+' · '+(EV.tot-alive)+'/'+EV.tot+' · '+Math.round(d)+' m · '+mm+':'+ss;
 const ZZ=g.getTransform().a,W=cv.width/ZZ,H=cv.height/ZZ,sx=EV.x*TS-camx,sy=EV.y*TS-camy;
 g.save();g.globalAlpha=.9;
 if(sx>20&&sx<W-20&&sy>20&&sy<H-20){g.strokeStyle='#ff5a3a';g.lineWidth=2;g.setLineDash([6,5]);g.beginPath();g.arc(sx,sy,7*TS*.5+Math.sin(performance.now()/300)*3,0,7);g.stroke();g.setLineDash([])}
 else{const cx=W/2,cy=H/2,a=Math.atan2(sy-cy,sx-cx),r=Math.min(W,H)*.36;g.translate(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.rotate(a);g.scale(.7,.7);g.fillStyle='#ff5a3a';g.strokeStyle='#300';g.lineWidth=2;g.beginPath();g.moveTo(14,0);g.lineTo(-8,-10);g.lineTo(-3,0);g.lineTo(-8,10);g.closePath();g.fill();g.stroke()}
 g.restore()};
window.EVX={place,freeT,startRaid,pickRaid,get EV(){return EV},start,force(k){if(EV)fail();return start(k)}};
})();
