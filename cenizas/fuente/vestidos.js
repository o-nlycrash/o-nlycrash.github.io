// Que cuerpo lleva cada vecino segun la ciudad: enanos en la montaña, elfos en el bosque, gente del desierto, del hielo, de la selva y del mar.
const MUJ={tendera:1,aldeana:1,pescadora:1,noble:1}, FEM=/^(Gerda|Mina|Berta|Ylva|Sigrid|Theda|Runa|Hild|Maude|Zafira|Capitana|Astrid|Jazmín|Jasmine|Lady|Queen|Mother|Sylph|Captain Vela|Big Foreman Gorda|Engineer Volta|Hilda|Gimra|Lola|Doña|Mamá|Dama|Anselma|Ingeniera|Capataz Gorda|Maren|Sitra|Jarl Ragnhild|Clío)(?=\s|$)/, HOM=/^Tobiah\b/, NINO=/^(Niño|Grumete|Cabin Boy)(?=\s|$)|\bBoy$/, NINA=/^(Niña|Girl)(?=\s|$)|\bGirl$/, ENL=/enana|elfa|Dwarf|Elf|Elven/i;
// cuerpo de mujer para los oficios que solo tenian cuerpo de hombre
const DAMA={banquero:'sacerdotisa',tabernero:'tendera',herrero:'pescadora',sacerdote:'sacerdotisa',anciano:'sacerdotisa'};
const h=s=>{let a=7;for(let i=0;i<s.length;i++)a=(a*31+s.charCodeAt(i))>>>0;return a};
const TIERRA={khazgar:'enano',minaferro:'enano',aelunor:'elfo',darzahir:'desierto',sekhara:'desierto',issara:'desierto',skarnheim:'nordico',puertoselva:'selva',corsaria:'mar'};
// [hombre, mujer] de cada tierra. DE: quienes cambian; los que no esten se quedan con su cuerpo de siempre
const CUE={enano:['enano','enana'],elfo:['elfoN','elfa'],desierto:['mercader','especiera'],nordico:['nordico','nordica']};
const SOLO={selva:{sacerdote:'chaman',anciano:'chaman'},mar:{}}, QUEDA={desierto:/^(sacerdote|anciano|noble|guardia|capitan)$/,nordico:/^(sacerdote|anciano|noble|capitan)$/,elfo:/^(guardia|capitan)$/,enano:/^capitan$/};
export function viste(p,k){ if(p.voc!==undefined||p.vis||/^(nino|nina|perro|gato)$/.test(p.f))return p; p.vis=1; const o=p.o||'',ni=ENL.test(o)?0:NINA.test(o)?'nina':NINO.test(o)?'nino':0; if(ni){p.f=ni;p.e=1.42;p.g='idle';return p} if(p.serv==='dados'){p.f='banquero';return p}
  const f=p.f,m=!HOM.test(p.n)&&(MUJ[f]||FEM.test(p.n))||/^(Madre|Mother|Sílfide|Sylph|Völva|Solara|Reina|Queen)\b/.test(p.n),t=TIERRA[k],a=CUE[t],z=h(p.n);
  if(/^(Rey|King) /.test(p.n)){p.f='rey';return p} if(/^(Reina|Queen) /.test(p.n)){p.f='noble';return p}
  if(a&&!(QUEDA[t]&&QUEDA[t].test(f)&&!(t==='nordico'&&m)&&!(t==='elfo'&&m))){ p.f=a[m?1:0]; if(t==='enano'){p.e=(p.e||2.2)*(p.e?1:.80);} if(p.g==='look_around')p.g='idle'; if(p.g==='chop'){if(f==='herrero')p.util='martillo';else p.g='agree'} if(f==='guardia')p.util='lanza'; return p }
  if(SOLO[t]&&SOLO[t][f]&&!m){p.f=SOLO[t][f];return p}
  if(f==='guardia'){if(m){p.f='guardiana';p.util='lanza'}return p}
  if(f==='capitan'){if(FEM.test(p.n))p.f='capitana';return p}
  if(t==='mar'&&m&&z%2){p.f='capitana';return p}
  if(/^(sacerdote|noble)$/.test(f)&&/^(Madre|Mother|Sílfide|Sylph|Völva|Solara)\b/.test(p.n)){p.f='sacerdotisa';return p}
  if(HOM.test(p.n)&&MUJ[f]){p.f='granjero';return p}
  if(m&&DAMA[f]){p.f=DAMA[f];if(p.g==='chop'||p.g==='bow')p.g='agree';return p}
  if(f==='aldeana'&&z%2)p.f='florista'; else if(f==='aldeano'&&z%2)p.f='granjero';
  return p }
