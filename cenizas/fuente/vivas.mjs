// que ningun piso de cueva este vacio: en cada uno el juego tiene que sacar monstruos, y jefe donde toca. node vivas.mjs
import {sirve,nav} from './nube.mjs'; const sv=sirve(9431),b=await nav(),p=await b.newPage();p.setDefaultTimeout(250000);
await p.goto('http://localhost:9431/cenizas/?dbg');await p.waitForFunction(()=>window.G&&G.SQ,null,{timeout:150000});
console.log(await p.evaluate(async()=>{await G.MU.cargaMundo();const D=G.MU.datos(),yo=G.yo,o=[yo.x,yo.y],mal=[];let n=0;D.PIS.forEach((q,i)=>{if(q.ave)return;n++;const S=(x,y)=>{yo.x=x+4000;yo.y=y;return G.VI.pruebaV.sitios()};const m=q.mob.length?S(...q.mob[q.mob.length>>1]):[];if(!m.length)mal.push('piso '+i+' vacio');if(q.jefe&&!S(...q.jefe).some(e=>e[0]==='j'+i))mal.push('piso '+i+' sin jefe')});yo.x=o[0];yo.y=o[1];return n+' pisos, mal: '+(mal.join(', ')||'ninguno')}));
await b.close();sv.close();process.exit(0)
