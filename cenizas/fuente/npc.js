// Vecinos del pueblo: quien es, donde esta, por donde camina y que dice
export const NPCS=[
 {f:'banquero',n:'Aldric',o:'Banquero',x:27,y:7.5,a:-1.57,g:'agree',ruta:[[26.3,7.5],[27.7,7.5],[27,7.5]],alc:2.6,casa:2,
  d:['Bienvenido al depósito. Lo que guardes aquí está más seguro que en tu mochila.','Párate en una casilla roja y abre tu casillero. Todos llevan a la misma bóveda, la tuya.','Pronto llevaré también tu oro, para que no lo pierdas si caes en la mazmorra.']},
 {f:'herrero',n:'Borgan',o:'Herrero',x:1.35,y:1.25,a:-1.57,g:'chop',h:'agree',alc:2.6,
  d:['¡Cuidado con las chispas! Este acero no se dobla solo.','Tráeme mineral de la cripta y te haré una hoja que no se rompa.','Todavía estoy avivando la forja. Vuelve pronto y mejoraré tus armas.']},
 {f:'tabernero',n:'Tobías',o:'Tabernero',x:-7.75,y:-16.12,a:-1.57,g:'agree',alc:2.4,casa:1,
  d:['¡Pasa, pasa! Aquí el fuego siempre está encendido.','Dicen que de noche se oye cavar bajo el cementerio... y nadie está cavando.','Cuando haya trabajo para alguien valiente, lo sabrás por mí.']},
 {f:'tendera',n:'Mirna',o:'Tendera',x:30.4,y:-16.6,a:-1.57,g:'greet_01',ruta:[[29.5,-16.6],[31.2,-16.6],[30.4,-16.6]],alc:2.6,casa:4,
  d:['Pociones, flechas, buen acero... Todo lo que necesitas para volver con vida.','Las rojas cierran heridas y las azules devuelven el maná. No las confundas.','Estoy ordenando la mercancía. Muy pronto podrás comprar y venderme lo que encuentres.']},
 {f:'sacerdote',n:'Padre Osric',o:'Sacerdote',x:21.9,y:-15.62,a:-1.57,g:'bow',ruta:[[19.9,-15.62],[21.9,-15.62]],alc:2.1,casa:3,
  d:['Que la llama te guarde, viajero.','Si caes en batalla, despertarás aquí, sobre el círculo.','Pronto podré curar tus heridas y bendecirte antes de que bajes a la cripta.']},
 {f:'guardia',n:'Hakon',o:'Guardia',x:5.55,y:-38.75,a:-1.57,g:'look_around',alc:1.9,
  d:['Alto. Nadie cruza la puerta sur de noche.','Allá afuera hay cosas que no le temen al fuego. Entrena antes de salir.']},
 {f:'guardia',n:'Sigrid',o:'Guardia',x:8.4,y:-38.75,a:-1.57,g:'look_around',ruta:[[8.35,-30.5],[8.35,-26.5],[8.4,-38.75]],alc:1.9,
  d:['Hago la ronda hasta la plaza. Todo tranquilo, por ahora.','¿Viste la luz azul de la cripta? No estaba ahí la semana pasada.']}
];
