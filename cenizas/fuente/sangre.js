// La sangre del Renacido (vocacion 6): lo que gasta queda en gris y se recupera pegando; cuanto roba y con que tope. Sin graficos.
export const REV=6, BORDE=.35, T_DEUDA=6, FROB=.55, MATA=.04; // FROB: cuanto rinde cada robo; MATA: lo que cura cada muerte
 const min=Math.min,max=Math.max;
export const S={deu:0,t:0,cad:[],bol:0,rob:0,cu:0,cuT:0};
export const enBorde=(h,vm)=>h.v<vm*BORDE;
export const luna=p=>!!(p.buf&&p.buf.lunas>0);
// cuanto le cuesta: un % de la vida de ahora; al borde, la mitad; con luna, nada
export const cuesta=(H,h,vm,p)=>!H.sang||luna(p)?0:h.v*H.sang/100*(enBorde(h,vm)?.5:1);
export function gasta(H,h,vm,p){ const c=min(cuesta(H,h,vm,p),h.v-1); if(c>0){h.v-=c;S.deu+=c;S.t=T_DEUDA} return c }
// cada golpe que acierta salda parte de la deuda. No cuenta para el tope de robo: esa vida ya era suya
export function pega(h,vm){ if(!(S.deu>0))return 0; S.t=max(S.t,3.5); const r=min(S.deu,S.sal=min(S.sal??0,vm*.08),vm*.013,vm-h.v); S.sal-=r; h.v+=r; S.deu-=r; S.cu+=r; return r }
// vida robada, en % de la total. Como mucho un 8 % por segundo; contra jugadores, la mitad
export function roba(k,h,vm,p,pk){ let r=vm*k*FROB/100*(luna(p)?2:1)*(pk?.5:1); r=max(0,min(r,S.rob,vm-h.v)); S.rob-=r; h.v+=r; S.cu+=r; return r }
export function murio(e){ S.cad.push({x:e.x,y:e.y,t:12}); if(S.cad.length>10)S.cad.shift() }
export function tic(dt,vm){ S.rob=min(vm*.08,S.rob+vm*.08*dt); S.sal=min(vm*.08,(S.sal??0)+vm*.08*dt); if(S.deu>0&&(S.t-=dt)<=0)S.deu=max(0,S.deu-vm*.12*dt); if(S.deu<.5)S.deu=0; for(let i=S.cad.length-1;i>=0;i--)if((S.cad[i].t-=dt)<=0)S.cad.splice(i,1) }
export const limpia=()=>{S.deu=0;S.cad.length=0;S.cu=0};
