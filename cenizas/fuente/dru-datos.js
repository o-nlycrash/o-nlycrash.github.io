// Las 13 habilidades nuevas del druida
export const DRU2=[
 ['garrao','Garra de oso',12,45,4,'cono',{alc:2.5,ang:.95},1.3,'tierra','Dos zarpazos de cerca. Te curas un poco por cada enemigo que alcances.'],
 ['enjamb','Enjambre',24,90,6,'uno',{alc:6},0.4,'tierra','Insectos que lo pican sin parar. Si cae, se van con el siguiente.'],
 ['lanzap','Lanza de piedra',36,140,5.5,'uno',{alc:6.6},1.9,'tierra','Una lanza de roca sale del suelo bajo sus pies y lo manda al aire.'],
 ['saltol','Salto de lobo',21,70,7,'zona',{alc:7,rad:1.9},1.2,'tierra','Saltas como un lobo encima de donde señales y desgarras a los de alrededor.'],
 ['espinad','Espinas',34,120,14,'yo',{rad:3,libre:1},.55,'tierra','Cinco segundos cubierto de espinas: quien te pegue se lastima.'],
 ['hongos','Hongo saltarín',48,150,11,'zona',{alc:5,rad:1.7},.75,'tierra','Un hongo elástico. Todo el que lo pise sale rebotando; si lo pisas tú, saltas hacia adelante.'],
 ['pantanod','Pantano',32,140,13,'zona',{alc:6,rad:3.3},.28,'tierra','El suelo se vuelve lodo: los hunde, los frena y los ahoga poco a poco.'],
 ['enredad','Enredadera',62,220,13,'zona',{alc:6,rad:3.2},0.972,'tierra','Ata a dos enemigos entre sí. Lo que le hagas a uno le duele también al otro.'],
 ['rocar','Roca rodante',52,260,17,'linea',{alc:9,anc:2.4},1.1,'tierra','Una bola de piedra enorme que aplasta todo y rebota en las paredes.'],
 ['cuervos','Cuervos',90,380,18,'zona',{alc:7,rad:3},.3,'muerte','Una bandada baja del cielo y picotea lo que haya donde señales.'],
 ['formaoso','Forma de oso',70,420,65,'yo',{rad:3.6,libre:1},1.6,'tierra','Diez segundos convertido en oso: aguantas mucho más y cada golpe básico es un zarpazo que alcanza a todos.'],
 ['ojohur','Ojo del huracán',100,520,65,'yo',{rad:5,libre:1},.5,'tierra','La tormenta gira a tu alrededor siete segundos. Adentro, en la calma, tu grupo se cura.'],
 ['manadad','Manada',130,640,60,'yo',{rad:8,libre:1},.8,'tierra','Cinco lobos espirituales cazan contigo durante ocho segundos.']];
export const DD2={garrao:['#d8a86a','M8 4c0 12 2 22 6 32M18 3c0 12 1 22 4 33M28 5c0 11 0 20 2 29M4 12l4-8M14 11l4-8M24 13l4-8'],enjamb:['#c8e05a','M10 12a4 3 0 108 0 4 3 0 10-8 0M24 9a4 3 0 108 0 4 3 0 10-8 0M8 27a4 3 0 108 0 4 3 0 10-8 0M22 24a5 4 0 1010 0 5 4 0 10-10 0M12 9l-3-5M16 9l3-5M25 20l-3-4M29 20l4-4'],lanzap:['#c0a078','M20 2l7 22H13zM6 36l8-10M34 36l-8-10M20 24v12M3 36h34'],
 saltol:['#cfd8e6','M4 30c4-12 10-18 18-19l4-7 3 6 7 3-4 5c0 6-4 9-8 9M10 30c4-2 8-2 12 3M27 14h.1'],espinad:['#a6e85a','M20 10a10 10 0 100 20 10 10 0 000-20M20 10V1M20 39v-9M10 20H1M39 20h-9M13 13L6 6M27 13l7-7M13 27l-7 7M27 27l7 7'],hongos:['#ff8a7a','M4 20C4 10 12 4 20 4s16 6 16 16zM15 20l-2 14h14l-2-14M12 12h.1M21 9h.1M28 14h.1M4 38l4-3M36 38l-4-3'],
 pantanod:['#8fa85a','M3 24a17 9 0 1034 0 17 9 0 10-34 0M12 24c3-3 6 3 9 0s6 3 9 0M14 14a2 2 0 104 0 2 2 0 10-4 0M24 9a3 3 0 106 0 3 3 0 10-6 0'],enredad:['#7fdc6a','M7 20a5 5 0 100-.1M33 20a5 5 0 100-.1M12 20c3-8 6 8 9 0s5 7 7 0M7 14V6M33 26v8M7 8l-4-2M33 32l4 2'],rocar:['#b9a88a','M6 22a13 13 0 1026 0 13 13 0 10-26 0M13 16l6 4-3 7M22 12l4 5M2 36h34M34 10l4-3M36 16h3'],
 cuervos:['#a9b4c8','M4 14c5-2 8 0 10 4 2-5 6-8 12-7-3 2-5 4-6 8-2 5-9 5-12 1zM18 30c3-1 5 0 6 3 2-4 5-5 10-4-3 1-4 3-5 6-2 3-7 3-9 0zM28 6l6-3'],formaoso:['#d0a070','M8 12a5 5 0 116-6h12a5 5 0 116 6v10c0 8-6 14-12 14S8 30 8 22zM15 18h.1M25 18h.1M17 25h6l-3 4zM20 29v3'],ojohur:['#a9e0d0','M20 20a4 4 0 104-4M20 20a9 9 0 0113-8M20 20c-6 0-9 5-7 10M20 20a14 14 0 0114 11M20 20A15 15 0 015 12M34 12l3-5M13 30l-4 5'],manadad:['#bfe6c0','M4 30V16l4 4h6l4-4v8c0 5-3 8-7 8s-7-1-7-2zM22 24V8l5 5h6l5-5v10c0 6-4 9-8 9s-8-1-8-3zM8 24h.1M14 24h.1M27 18h.1M33 18h.1']};
