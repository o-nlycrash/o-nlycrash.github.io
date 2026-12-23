// Pantalla de computadora: columna derecha con mapa, vida, modos de pelea, mochila, batalla y habilidades.
const $=i=>document.getElementById(i),ANC=240; export const tactil=matchMedia('(pointer:coarse)').matches; export let PC=false;
export const ancho=()=>innerWidth-(PC?ANC:0);
const MUEVE=['mini','hud','modos','bot','bata','hab','latb']; // en este orden dentro de la columna
export function acomoda(){ const v=!tactil&&innerWidth>=980&&innerHeight>=500; if(v===PC&&acomoda.ya)return; acomoda.ya=1; PC=v; document.body.classList.toggle('pc',v); $('lat').hidden=!v; for(const k of MUEVE){const e=$(k);if(v)$('lat').append(e);else if(k==='modos')$('hab').insertBefore(e,$('heqh'));else if(k==='latb')$('hab').insertBefore(e,$('habl'));else if(k==='bata'){}else document.body.insertBefore(e,$('ets'))} }
