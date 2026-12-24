// Encantamientos: van en el lugar del cuerpo (no en la pieza), en tres grados, y se gastan solo peleando.
export const GRA=['I','II','III'], NVE=[30,80,160], OROE=[4000,20000,80000], DURE=20*3600;
// s: donde va; c: que cambia; v: cuanto por grado; m: material de cada grado
export const ENC={
 vampiro:{n:'Vampirismo',s:'arma',c:'lv',v:[.8,1.5,2.4],d:'robo de vida +% %',m:[['colmilloo',12],['venda',12],['cuernod',15]]},
 sed:{n:'Sed de maná',s:'arma',c:'lm',v:[1,2,3],d:'robo de maná +% %',m:[['pelot',12],['nucleog',12],['escamad',15]]},
 filo:{n:'Filo certero',s:'arma',c:'cr',v:[3,6,9],d:'golpe crítico +% %',m:[['colmillo',20],['cuerno',12],['cuernod',15]]},
 muralla:{n:'Muralla',s:'escudo',c:'red',v:[1,2,3],d:'recibes % % menos daño',m:[['placaN',8],['nucleog',10],['escamad',12]]},
 mente:{n:'Mente clara',s:'casco',c:'hm',v:[1,2,3],d:'nivel de magia +%',m:[['ascuaV',12],['perla',8],['nucleog',18]]},
 brio:{n:'Brío',s:'casco',c:'brio',v:[10,20,30],d:'recuperas % % más vida y maná',m:[['seda',18],['venda',10],['sello',3]]},
 ignea:{n:'Piel ígnea',s:'torso',c:'fuego',v:[8,14,20],d:'protección de fuego +% %',m:[['escamal',12],['nucleog',12],['escamad',15]]},
 escarcha:{n:'Piel de escarcha',s:'torso',c:'hielo',v:[8,14,20],d:'protección de hielo +% %',m:[['pelot',12],['cuerno',12],['escamad',15]]},
 sudario:{n:'Sudario',s:'torso',c:'muerte',v:[8,14,20],d:'protección de muerte +% %',m:[['hueso',35],['venda',12],['cuernod',12]]},
 viento:{n:'Pies de viento',s:'botas',c:'vel',v:[3,5,8],d:'velocidad +% %',m:[['seda',15],['aguijon',10],['escamad',12]]}
};
export const texE=(k,t)=>ENC[k].d.replace('%',String(ENC[k].v[t]).replace('.',','));
// suma los activos a las estadisticas V. rec: recibe lo que recupera de mas
export function aplicaE(V,enc,eq,rec){ for(const s in enc||{}){ const x=enc[s],q=x&&ENC[x[0]]; if(!q||q.s!==s||!eq[s]||!(x[2]>0))continue; const n=q.v[x[1]]||0; if(q.c==='vel')V.vel*=1+n/100; else if(q.c==='brio')rec(n/100); else if(['fuego','hielo','muerte'].includes(q.c))V.res[q.c]=Math.min(60,(V.res[q.c]||0)+n); else V[q.c]+=n } }
