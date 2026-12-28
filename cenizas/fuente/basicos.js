// Posturas de los golpes basicos: cada vocacion encadena tres distintos, con paso y piernas. El golpe (o el tiro) sale justo en la pose de contacto.
// av: paso al frente (negativo: retroceso del tiro); ba: cuanto baja el cuerpo. El ultimo de los tres es el remate
export const poneBasicos=POS=>{
 const D={RightUpLeg:[0,-40,0],RightLeg:[0,34,0],LeftUpLeg:[0,24,0],LeftLeg:[0,16,0]},I={LeftUpLeg:[0,-40,0],LeftLeg:[0,34,0],RightUpLeg:[0,24,0],RightLeg:[0,16,0]},
  d0={RightUpLeg:[0,10,0],RightLeg:[0,24,0],LeftUpLeg:[0,-12,0],LeftLeg:[0,20,0]},i0={LeftUpLeg:[0,10,0],LeftLeg:[0,24,0],RightUpLeg:[0,-12,0],RightLeg:[0,20,0]},
  g=(d,av,ba,a,b,c,ta=.14,tb=.31,tc=.54)=>({d,av,ba,k:[[0,0],[ta,a],[tb,b],[tc,c||b],[1,0]]});
 const B={};
 // ----- paladin: apunta y el disparo lo empuja; paso cruzado al otro lado; y rodilla abajo para el tiro cargado
 const ap=(s,e=0)=>({Spine1:[0,2+e,s],Head:[0,0,-s*.8],RightArm:[0,-72-e,10-s*.5],RightForeArm:[0,-20,6],LeftArm:[0,-74-e,-18-s*.5],LeftForeArm:[0,-22,-26]}),
  re=(s,f)=>({Spine1:[0,-10*f,s],Head:[0,6*f,-s*.8],RightArm:[0,-72-14*f,10-s*.5],RightForeArm:[0,-20-16*f,6],LeftArm:[0,-74-10*f,-18-s*.5],LeftForeArm:[0,-22-12*f,-26]});
 B[1]=[{d:.52,av:-.10,ba:.06,k:[[0,0],[.18,{...ap(-10),...I}],[.33,{...ap(-10),...I}],[.42,{...re(-14,1),...I}],[.64,{...ap(-8),...I}],[1,0]]},
  {d:.52,av:-.10,ba:.07,k:[[0,0],[.18,{...ap(16),...D}],[.33,{...ap(16),...D}],[.42,{...re(20,1),...D}],[.64,{...ap(12),...D}],[1,0]]},
  {d:.74,av:-.20,ba:.24,k:[[0,0],[.20,{...ap(-4,2),LeftUpLeg:[0,-74,0],LeftLeg:[0,84,0],RightUpLeg:[0,22,0],RightLeg:[0,66,0]}],[.34,{...ap(-4,2),LeftUpLeg:[0,-78,0],LeftLeg:[0,88,0],RightUpLeg:[0,24,0],RightLeg:[0,70,0]}],[.42,{...re(-8,1.7),LeftUpLeg:[0,-70,0],LeftLeg:[0,80,0],RightUpLeg:[0,24,0],RightLeg:[0,60,0]}],[.66,{...ap(-4),LeftUpLeg:[0,-66,0],LeftLeg:[0,76,0],RightUpLeg:[0,20,0],RightLeg:[0,56,0]}],[1,0]]}];
 // ----- mago: estocada con el baston, barrido de vuelta y golpe de arriba a dos manos
 B[2]=[g(.54,.22,.08,{Spine1:[0,-8,-34],Head:[0,4,26],RightArm:[0,-122,-40],RightForeArm:[0,-44,0],RightHand:[0,118,0],LeftArm:[0,-54,-8],LeftForeArm:[0,-40,0],...d0},
   {Spine1:[0,16,20],Head:[0,-10,-16],RightArm:[0,-84,8],RightForeArm:[0,-4,0],RightHand:[0,106,0],LeftArm:[0,28,28],LeftForeArm:[0,-34,0],...D}),
  g(.54,.20,.08,{Spine1:[0,8,42],Head:[0,-4,-32],RightArm:[0,-80,58],RightForeArm:[0,-30,30],RightHand:[0,112,0],LeftArm:[0,-20,34],LeftForeArm:[0,-50,0],...i0},
   {Spine1:[0,10,-24],Head:[0,-6,18],RightArm:[0,-82,-26],RightForeArm:[0,-4,0],RightHand:[0,106,0],LeftArm:[0,-86,-10],LeftForeArm:[0,-14,0],...I}),
  g(.68,.30,.13,{Spine1:[0,-22,-6],Head:[0,12,0],RightArm:[0,-168,-14],RightForeArm:[0,-36,0],RightHand:[0,120,0],LeftArm:[0,-152,26],LeftForeArm:[0,-46,0],RightUpLeg:[0,-44,0],RightLeg:[0,66,0],LeftUpLeg:[0,4,0],LeftLeg:[0,8,0]},
   {Spine1:[0,30,4],Head:[0,-22,0],RightArm:[0,-76,8],RightForeArm:[0,-4,0],RightHand:[0,98,0],LeftArm:[0,-78,-8],LeftForeArm:[0,-6,0],...D},0,.20,.37,.62)];
 // ----- druida: lanza la semilla por abajo, la suelta de reves girando, y clava la rama en el suelo
 B[3]=[g(.54,.22,.10,{Spine1:[0,22,-30],Head:[0,-16,22],RightArm:[0,38,-22],RightForeArm:[0,-20,0],RightHand:[0,70,0],LeftArm:[0,-60,4],LeftForeArm:[0,-30,0],...d0},
   {Spine1:[0,-4,22],Head:[0,0,-16],RightArm:[0,-104,6],RightForeArm:[0,-8,0],RightHand:[0,100,0],LeftArm:[0,24,30],LeftForeArm:[0,-30,0],...D}),
  g(.54,.18,.07,{Spine1:[0,10,50],Head:[0,-6,-38],RightArm:[0,-62,70],RightForeArm:[0,-60,20],RightHand:[0,100,0],LeftArm:[0,20,30],LeftForeArm:[0,-30,0],...i0},
   {Spine1:[0,4,-34],Head:[0,-2,26],RightArm:[0,-90,-44],RightForeArm:[0,-4,0],RightHand:[0,96,0],LeftArm:[0,-58,20],LeftForeArm:[0,-40,0],...I}),
  g(.70,.22,.16,{Spine1:[0,-18,0],Head:[0,10,0],RightArm:[0,-150,-8],RightForeArm:[0,-20,0],RightHand:[0,130,0],LeftArm:[0,-146,8],LeftForeArm:[0,-24,0],LeftUpLeg:[0,-46,0],LeftLeg:[0,68,0],RightUpLeg:[0,4,0],RightLeg:[0,8,0]},
   {Spine1:[0,34,0],Head:[0,-26,0],RightArm:[0,-62,6],RightForeArm:[0,-14,0],RightHand:[0,62,0],LeftArm:[0,-64,-6],LeftForeArm:[0,-16,0],...I},0,.20,.37,.64)];
 // ----- invocador: ofrece el farol y empuja con la otra mano, lo arrastra en arco, y llama al alma con los dos brazos
 B[4]=[g(.54,.18,.07,{Spine1:[0,-6,30],Head:[0,2,-22],RightArm:[0,-58,-20],RightForeArm:[0,-50,0],RightHand:[0,96,0],LeftArm:[0,-28,26],LeftForeArm:[0,-118,0],...i0},
   {Spine1:[0,16,-26],Head:[0,-10,20],RightArm:[0,-40,-46],RightForeArm:[0,-40,0],RightHand:[0,84,0],LeftArm:[0,-92,-10],LeftForeArm:[0,-4,0],...I}),
  g(.54,.20,.08,{Spine1:[0,-4,-42],Head:[0,0,32],RightArm:[0,-96,-62],RightForeArm:[0,-24,0],RightHand:[0,104,0],LeftArm:[0,-44,-8],LeftForeArm:[0,-60,0],...d0},
   {Spine1:[0,14,30],Head:[0,-8,-22],RightArm:[0,-82,30],RightForeArm:[0,-4,0],RightHand:[0,100,0],LeftArm:[0,10,40],LeftForeArm:[0,-44,0],...D}),
  g(.72,.10,.05,{Spine1:[0,26,0],Head:[0,-14,0],RightArm:[0,-20,-34],RightForeArm:[0,-50,0],RightHand:[0,78,0],LeftArm:[0,-20,34],LeftForeArm:[0,-50,0],...d0},
   {Spine1:[0,-16,0],Head:[0,-6,0],RightArm:[0,-146,-26],RightForeArm:[0,-14,0],RightHand:[0,130,0],LeftArm:[0,-146,30],LeftForeArm:[0,-14,0],...D},0,.18,.35,.66)];
 // ----- monje: uno-dos, gancho y codo, y puño con patada
 const PD={Spine1:[0,16,36],Head:[0,-10,-26],RightArm:[0,-90,16],RightForeArm:[0,-4,0],LeftArm:[0,-26,22],LeftForeArm:[0,-112,0],...D},PI_={Spine1:[0,16,-36],Head:[0,-10,26],LeftArm:[0,-90,-16],LeftForeArm:[0,-4,0],RightArm:[0,-26,-22],RightForeArm:[0,-112,0],...I};
 const cu={Spine1:[0,6,-30],RightArm:[0,-14,-28],RightForeArm:[0,-118,0],LeftArm:[0,-52,6],LeftForeArm:[0,-92,0],...d0};
 const pat={Spine1:[0,-24,-20],Head:[0,14,14],RightUpLeg:[0,-104,0],RightLeg:[0,6,0],LeftUpLeg:[0,10,0],LeftLeg:[0,14,0],RightArm:[0,18,-30],RightForeArm:[0,-60,0],LeftArm:[0,-50,16],LeftForeArm:[0,-96,0]};
 B[5]=[{d:.56,av:.30,ba:.10,k:[[0,0],[.09,cu],[.20,PD],[.27,PD],[.41,PI_],[.60,PI_],[1,0]]},
  {d:.56,av:.30,ba:.10,k:[[0,0],[.09,{Spine1:[0,10,34],LeftArm:[0,-10,52],LeftForeArm:[0,-84,0],RightArm:[0,-50,-6],RightForeArm:[0,-92,0],...i0}],[.20,{Spine1:[0,12,-38],Head:[0,-8,28],LeftArm:[0,-86,-44],LeftForeArm:[0,-54,-40],RightArm:[0,-24,-26],RightForeArm:[0,-112,0],...I}],[.27,{Spine1:[0,22,-34],Head:[0,-14,26],LeftArm:[0,-60,-30],LeftForeArm:[0,-80,-20],RightArm:[0,8,-16],RightForeArm:[0,-96,0],...I}],[.41,{Spine1:[0,-12,28],Head:[0,6,-20],RightArm:[0,-142,10],RightForeArm:[0,-46,0],LeftArm:[0,-18,24],LeftForeArm:[0,-100,0],...D}],[.60,{Spine1:[0,-10,26],Head:[0,6,-20],RightArm:[0,-146,10],RightForeArm:[0,-40,0],LeftArm:[0,-18,24],LeftForeArm:[0,-100,0],...D}],[1,0]]},
  {d:.66,av:.34,ba:.04,k:[[0,0],[.08,cu],[.18,PI_],[.24,PI_],[.31,{Spine1:[0,-4,-10],RightUpLeg:[0,-84,0],RightLeg:[0,104,0],LeftUpLeg:[0,6,0],LeftLeg:[0,14,0],RightArm:[0,-20,-22],RightForeArm:[0,-100,0],LeftArm:[0,-46,8],LeftForeArm:[0,-96,0]}],[.40,pat],[.58,pat],[1,0]]}];
 // ----- renacido: zarpazo de una mano, de la otra, y las dos a la vez
 const zr=(s,a,b)=>s>0?{RightArm:a,RightForeArm:b}:{LeftArm:[a[0],a[1],-a[2]],LeftForeArm:[b[0],b[1],-b[2]]};
 B[6]=[{d:.56,av:.32,ba:.12,k:[[0,0],[.09,{Spine1:[0,-6,-38],...zr(1,[0,-140,-46],[0,-50,0]),...zr(-1,[0,-20,-20],[0,-60,0]),...d0}],[.20,{Spine1:[0,24,36],Head:[0,-16,-26],...zr(1,[0,-50,46],[0,-10,0]),...zr(-1,[0,-60,-50],[0,-50,0]),...D}],[.27,{Spine1:[0,16,30],Head:[0,-12,-24],...zr(1,[0,-34,40],[0,-20,0]),...zr(-1,[0,-126,-46],[0,-50,0]),...D}],[.41,{Spine1:[0,26,-34],Head:[0,-16,26],...zr(-1,[0,-50,46],[0,-10,0]),...zr(1,[0,-10,-30],[0,-50,0]),...I}],[.60,{Spine1:[0,24,-32],Head:[0,-16,26],...zr(-1,[0,-42,50],[0,-10,0]),...zr(1,[0,-10,-30],[0,-50,0]),...I}],[1,0]]}];
 B[6][1]={d:.56,av:.32,ba:.12,k:[[0,0],[.09,{Spine1:[0,20,-40],...zr(-1,[0,-40,-50],[0,-30,0]),...zr(1,[0,10,-20],[0,-50,0]),...i0}],[.20,{Spine1:[0,-6,-4],...zr(-1,[0,-96,10],[0,-8,0]),...zr(1,[0,20,-30],[0,-50,0]),...I}],[.27,{Spine1:[0,16,-34],...zr(-1,[0,-110,40],[0,-20,0]),...zr(1,[0,24,-34],[0,-40,0]),...I}],[.41,{Spine1:[0,-12,26],Head:[0,6,-20],...zr(1,[0,-150,14],[0,-14,0]),...zr(-1,[0,-10,-30],[0,-60,0]),...D}],[.60,{Spine1:[0,-10,24],Head:[0,6,-20],...zr(1,[0,-156,16],[0,-14,0]),...zr(-1,[0,-10,-30],[0,-60,0]),...D}],[1,0]]};
 B[6][2]={d:.68,av:.42,ba:.16,k:[[0,0],[.16,{Spine1:[0,-24,0],Head:[0,12,0],...zr(1,[0,-160,-40],[0,-40,0]),...zr(-1,[0,-160,-40],[0,-40,0]),RightUpLeg:[0,-46,0],RightLeg:[0,68,0],LeftUpLeg:[0,4,0],LeftLeg:[0,8,0]}],[.29,{Spine1:[0,30,0],Head:[0,-22,0],...zr(1,[0,-64,30],[0,-8,0]),...zr(-1,[0,-64,30],[0,-8,0]),...D}],[.36,{Spine1:[0,36,0],Head:[0,-26,0],...zr(1,[0,-36,48],[0,-20,0]),...zr(-1,[0,-36,48],[0,-20,0]),...D}],[.62,{Spine1:[0,34,0],Head:[0,-26,0],...zr(1,[0,-32,50],[0,-20,0]),...zr(-1,[0,-32,50],[0,-20,0]),...D}],[1,0]]};
 POS.bas=B; return[1,2,3,4,5,6].flatMap(i=>B[i]); };
// cual de los tres toca: si pasa mucho rato empieza de nuevo
export const turno=p=>{const t=performance.now(),n=p.cbT&&t-p.cbT<1500?((p.cb||0)+1)%3:0;p.cb=n;p.cbT=t;return n};
