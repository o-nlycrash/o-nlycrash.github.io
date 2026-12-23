// lo que vale un monstruo segun su nivel. Ritmo del mundo: hasta el 12 se sube rapido y de ahi en adelante cada nivel cuesta mas
const curva=P=>L=>{ if(L<=P[0][0])return P[0][1]; for(let i=1;i<P.length;i++)if(L<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i],u=Math.log(L/a)/Math.log(c/a);return b*Math.pow(d/b,u)} return P[P.length-1][1] };
export const RIT_E=curva([[9,1],[24,.44],[60,.32],[120,.27],[500,.205]]), RIT_O=curva([[12,1],[24,.6],[60,.42],[120,.30],[500,.18]]);
export const vidaDe=(L,f=1)=>Math.round(21*Math.pow(L,1.12)*f), expDeM=(L,f=1)=>Math.round(12.5*Math.pow(L,1.18)*(.7+.3*f)*RIT_E(L)), maxDe=(L,g=1)=>Math.round(4.9*Math.pow(L,.91)*g);
// probabilidad de que suelten una pieza de familia, por pieza
export const PIEZA=nv=>nv<70?.0011:nv<160?.0008:.0004;
