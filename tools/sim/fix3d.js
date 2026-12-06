
/* v290: en 3D el compañero (mascota que te sigue) va de pie como los monstruos, ya no pintado en el piso */
// en 3D: lo que va de pie (compañero, la figura de espaldas, la señora) no se pinta en el piso sino como figura parada
let MT3G=0;
{const _g3g=g3Ground;g3Ground=function(){const dc=drawComp;MT3G=1;drawComp=()=>{};try{return _g3g.apply(this,arguments)}finally{drawComp=dc;MT3G=0}}}
function g3Extra(d,list){const c=compCur(),q=d&&d.cp;if(c&&q&&!(d.D&&d.D.duel))list.push({x:q.x,y:q.y,foot:12,W:130,big:0,dist:0,e:q,draw:g=>drawComp(g,c[0],q.x,q.y,d.t,(d.p&&d.p.dir)||1,1.1)});
 const M=d&&d.D&&d.D.metro&&d.mt;if(M&&d.room===0){if(M.fig&&!M.figGone)list.push({x:M.fig.x,y:M.fig.y,foot:26,W:120,big:0,dist:0,e:M.fig,draw:g=>{g.save();g.translate(M.fig.x,M.fig.y);g.scale(1.4,1.4);MONX.mt_chamarra&&MONX.mt_chamarra(g,EN.mt_chamarra.col,'#111',d.t);g.restore()}});
  if(M.sen)list.push({x:M.sen.x,y:M.sen.y,foot:24,W:120,big:0,dist:0,e:M.sen,draw:g=>{try{mtSen(g,M.sen.x,M.sen.y,d.t)}catch(_){}}})}}
