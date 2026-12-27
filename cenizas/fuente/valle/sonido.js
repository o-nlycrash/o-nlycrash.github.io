let A,mg,sg;const B={},UL={};let quiere='pueblo',mus=null,silencio=false;
const F=['espada','fuego','hielo','rayo','giro','pega','dano','caer','jefe_fx','vara','tierra','paso','muere','nivel','senor'];
export function arrancaSon(){if(A){A.resume();return}try{A=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}sg=A.createGain();sg.gain.value=.8;mg=A.createGain();mg.gain.value=.30;const c=A.createDynamicsCompressor();sg.connect(c);mg.connect(c);c.connect(A.destination);for(const f of F)trae('s_'+f).then(b=>{if(b)B[f]=b});musica(quiere)}
const trae=n=>fetch(n+'.mp3?v='+VER).then(r=>r.arrayBuffer()).then(b=>new Promise((s,j)=>A.decodeAudioData(b,s,j))).catch(()=>null);
export function suena(f,v=.5,r=1){if(!A||!B[f]||silencio)return;const t=A.currentTime;if(t-(UL[f]||0)<.045)return;UL[f]=t;const s=A.createBufferSource(),g=A.createGain();s.buffer=B[f];s.playbackRate.value=r;g.gain.value=v;s.connect(g);g.connect(sg);s.start()}
export async function musica(n){quiere=n;if(!A)return;const b=B['m_'+n]||(B['m_'+n]=await trae('mus_'+n));if(!b||quiere!==n)return;if(mus){const v=mus;v.g.gain.linearRampToValueAtTime(0,A.currentTime+1);setTimeout(()=>v.s.stop(),1100)}const s=A.createBufferSource(),g=A.createGain();s.buffer=b;s.loop=true;s.connect(g);g.connect(mg);s.start();mus={s,g}}
export const calla=v=>{silencio=v;if(mg)mg.gain.value=v?0:.30};
document.addEventListener('visibilitychange',()=>{if(A)document.hidden?A.suspend():A.resume()});
