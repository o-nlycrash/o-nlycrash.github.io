// lo que vale un monstruo segun su nivel. Ritmo del mundo: hasta el 12 se sube rapido y de ahi en adelante cada nivel cuesta mas
const curva=P=>L=>{ if(L<=P[0][0])return P[0][1]; for(let i=1;i<P.length;i++)if(L<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i],u=Math.log(L/a)/Math.log(c/a);return b*Math.pow(d/b,u)} return P[P.length-1][1] };
export const RIT_E=curva([[9,1],[24,.44],[60,.32],[120,.27],[500,.205]]), RIT_O=curva([[12,1],[24,.6],[60,.46],[120,.42],[250,.34],[500,.28]]);
export const vidaDe=(L,f=1)=>Math.round(21*Math.pow(L,1.12)*f), expDeM=(L,f=1)=>Math.round(12.5*Math.pow(L,1.18)*(.7+.3*f)*RIT_E(L)), maxDe=(L,g=1)=>Math.round(4.9*Math.pow(L,.91)*g);
// probabilidad de que suelten una pieza de familia, por pieza
// (las que se compran en tienda caen poco para que valga la pena ahorrar; las demas, unas cuantas de cada clase mientras se cazan los niveles de esa familia)
export const PIEZA=curva([[25,.0005],[35,.00036],[50,.00030],[69,.00030],[70,.00048],[95,.00024],[125,.00015],[160,.00011],[200,.00009],[245,.00008],[295,.00007],[350,.00005],[420,.00004],[500,.00004]]);
// cuanto aguantan los jefes de mazmorra, en veces la vida de un monstruo de su nivel: pensado para algo mas de un minuto a solas
export const JEFEV=curva([[8,6],[14,8],[20,11],[40,13],[80,14.5],[500,17]]);
