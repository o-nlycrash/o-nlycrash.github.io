/* Bestiario: variantes de monstruos con nombre propio, color, rasgo y más premio */
(function(){
const V=[
[0,6,'Slime ácido','#7f7',1.3,1.2,1.5],[0,60,'Slime de lava','#f73',1.6,1.5,1.9,'x'],[0,150,'Slime real','#c8f',2.2,1.7,2.4,'r'],
[1,10,'Lobo huargo','#a74',1.4,1.3,1.6],[1,80,'Lobo sombrío','#559',1.8,1.5,2],[1,200,'Lobo infernal','#f52',2.4,1.8,2.6,'x'],
[2,15,'Esqueleto guerrero','#ca8',1.4,1.3,1.6],[2,45,'Esqueleto mago','#6bf',1.3,1.6,1.9],[2,120,'Caballero de hueso','#fd5',2,1.6,2.3],[2,260,'Señor de huesos','#f8f',2.6,2,3,'r'],
[3,8,'Goblin saqueador','#8c6',1.3,1.2,1.5],[3,40,'Goblin chamán','#6df',1.4,1.5,1.8],[3,110,'Goblin jefe','#f96',2.1,1.7,2.3],
[4,4,'Rata gigante','#a96',1.5,1.2,1.5],[4,30,'Rata de cloaca','#9b5',1.6,1.4,1.7],[4,90,'Rata de la plaga','#b6c',2,1.6,2.2,'r'],
[5,12,'Araña venenosa','#7c4',1.4,1.4,1.7],[5,60,'Tejedora','#c9f',1.8,1.5,2],[5,180,'Reina araña menor','#f6a',2.4,1.8,2.7,'r'],
[6,25,'Lobo de escarcha','#9df',1.4,1.3,1.6],[6,100,'Lobo de tormenta','#ff8',1.9,1.6,2.2],[6,220,'Alfa ártico','#fff',2.5,1.9,2.8,'r'],
[7,50,'Golem de cristal','#9ef',1.5,1.3,1.7],[7,140,'Golem de obsidiana','#546',2.1,1.7,2.4],[7,300,'Coloso helado','#cff',2.8,2,3.1,'r'],
[8,20,'Escorpión rojo','#f65',1.4,1.4,1.7],[8,90,'Escorpión emperador','#fb4',2,1.7,2.3],[8,240,'Escorpión de cristal','#8ff',2.5,1.9,2.8,'x'],
[9,30,'Momia vendada','#eda',1.4,1.3,1.6],[9,100,'Momia real','#fd4',2,1.6,2.3],[9,230,'Faraón menor','#4fd',2.6,2,3,'r'],
[10,10,'Sapo venenoso','#6e8',1.4,1.3,1.6],[10,70,'Sapo gigante','#ae6',2,1.5,2.1],[10,190,'Sapo ancestral','#fa6',2.5,1.9,2.8,'r'],
[11,40,'Necrófago ansioso','#a8a',1.4,1.4,1.7],[11,130,'Devorador','#d56',2.1,1.7,2.4],[11,280,'Rey necrófago','#f4f',2.8,2.1,3.2,'r']];
const RT={x:'explota al morir',r:'se regenera'};
const cache={};
function sheet(col){const k=col;if(cache[k])return cache[k];const im=IMG.mon;if(!im||!im.width)return im;const o=document.createElement('canvas');o.width=im.width;o.height=im.height;const c=o.getContext('2d');c.drawImage(im,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha=.5;c.fillStyle=col;c.fillRect(0,0,o.width,o.height);return cache[k]=o}
function pick(m){const el=V.filter(v=>v[0]===m.t&&v[1]<=m.lv);if(!el.length||Math.random()>.35)return;const v=el[Math.floor(Math.random()*el.length)];
 m.vn=v[2];m.vc=v[3];m.hp=m.mhp=Math.round(m.hp*v[4]);m.dk=(m.dk||1)*v[5];m.vx=v[6];m.vt=v[7]||'';}
const _sp=spawnMon;spawnMon=function(){const n=MON.length;_sp.apply(this,arguments);for(let i=n;i<MON.length;i++){const m=MON[i];if(m&&!m.vn&&!m.boss&&!m.dgr&&!m.ev)pick(m)}};
const _dm=drawMon;drawMon=function(m,cx,cy){if(!m.vn){return _dm(m,cx,cy)}const o=IMG.mon;IMG.mon=sheet(m.vc);try{_dm(m,cx,cy)}finally{IMG.mon=o}
 if(!m.dead){const sx=Math.round(m.x*TS-cx),sy=Math.round(m.y*TS-cy-MCH*SC-9);g.font='bold 8px sans-serif';g.textAlign='center';g.fillStyle='#000';g.fillText(m.vn,sx+1,sy+1);g.fillStyle=m.vc;g.fillText(m.vn,sx,sy)}};
const _dl=dropLoot;dropLoot=function(m){try{if(m&&m.vn){const T=MT[m.t],ex=Math.round(T.xp*mXp(m.lv||1)*3*(m.vx-1)*stamMul());TXP+=ex;
 if(m.vt==='x'&&Math.hypot(m.x-P.x,m.y-P.y)<2.6&&HP>0){const d=Math.max(1,Math.round(MAXHP*.12));HP-=d;fxText(P.x,P.y-1.2,'-'+d+' 💥','#f93');if(typeof shake!=='undefined')shake=Math.max(shake,4);if(HP<=0&&typeof onDeath==='function')onDeath()}
 if(m.vt==='x')say('¡'+m.vn+' explota!')}}catch(e){}return _dl.apply(this,arguments)};
setInterval(()=>{try{for(const m of MON)if(m.vt==='r'&&!m.dead&&m.hp>0&&m.hp<m.mhp)m.hp=Math.min(m.mhp,m.hp+m.mhp*.02)}catch(e){}},1000);
window.BEST={V,RT,pick};
})();
