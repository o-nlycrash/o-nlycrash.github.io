// Lo que se juega en equipo: poderes que ayudan a los demas y como se reparte el premio de un jefe. Lo usan el juego y el servidor.
// jefes cuyo cuerpo es uno solo: se lo lleva quien llegue primero
export const RAP=new Set(['jefe_13','jefe_72','jefe_78','jefe_107']);
// apoyos para todo el grupo. v: quien lo lanza, b: que efecto deja, r: hasta donde llega
export const GRU={...(typeof __VORT__!=='undefined'&&__VORT__?{bastion:{tu:'recibes 20 % menos daño',v:0,niv:18,s:10,cd:18,r:9,b:'muralla'},flechasg:{tu:'pegas 15 % más',v:1,niv:18,s:10,cd:16,r:9,b:'filo'},espejos:{tu:'recibes 20 % menos daño',v:2,niv:18,s:9,cd:18,r:9,b:'muralla'},cortezav:{tu:'recibes 20 % menos daño',v:3,niv:18,s:10,cd:18,r:9,b:'muralla'},pactoh:{tu:'recuperas maná cada segundo',v:4,niv:28,s:9,cd:18,r:9,b:'marea'},puertas:{tu:'pegas 15 % más',v:5,niv:38,s:10,cd:22,r:9,b:'filo'}}:{}),muralla:{tu:'pegas 15 % más',v:0,niv:32,s:20,cd:45,r:9,b:'filo'},marcha:{tu:'recibes 20 % menos daño',v:1,niv:32,s:20,cd:45,r:9,b:'muralla'},filo:{tu:'pegas 15 % más',v:2,niv:32,s:20,cd:45,r:9,b:'filo'},brotes:{tu:'recuperas vida cada segundo',v:3,niv:32,s:10,cd:22,r:5,b:'brota'},compas:{tu:'recibes 20 % menos daño',v:5,niv:32,s:20,cd:45,r:9,b:'muralla'},marea:{tu:'recuperas maná cada segundo',v:4,niv:35,s:15,cd:45,r:9,b:'marea'}};
// lo maximo que una cura le puede dar a otro jugador, segun el nivel de quien cura
export const curaMax=l=>300+l*42;
// peso de aguantar y de curar frente al daño, al contar lo que aporto cada uno
export const PESO={aguanta:.35,cura:.35}, AGS=20;
// cuanto sube o baja la suerte con las piezas raras: aportar lo justo deja la de siempre
export const suerte=(p,n)=>Math.max(.75,Math.min(1.6,.5+.5*p*n));
export const DIASP=7, TOPEP=20;
export const EQUI=mag=>{ const G=(id,n,mana,x,fx,ti)=>({id,n,mana,niv:GRU[id].niv,cd:GRU[id].cd,rad:GRU[id].r,t:'bufo',b:GRU[id].b,s:GRU[id].s,gru:1,x,fx,ti,gr:1});
 return [[],[],[],[],
 [G('marea','Marea de almas',60,'tú y tu grupo recuperan maná cada segundo','flujo',[.35,.95,.85])]] };
