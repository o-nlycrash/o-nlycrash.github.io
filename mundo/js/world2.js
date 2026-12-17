/* Props extra de Mundo de Alba: munecos y estatuas de entrenamiento (mismo estilo low-poly pintado). */
(function(){
const GB=MUNDO.GB,B=MUNDO.B;
B.train_dummy=()=>{const g=new GB();
 g.cyl(.52,.58,.14,10,0,0,0,'#6e6a62','#a8a498');
 g.cyl(.09,.11,1.5,7,0,.14,0,'#5a3d24','#8a6a3a');
 g.box(.95,.09,.09,0,1.12,0,'#5a3d24','#8a6a3a');
 g.blob(.34,0,.98,0,'#a98a48','#dcc070',{sy:1.15,sx:.92,sz:.8,disp:.12,k:0});
 g.blob(.18,0,1.66,0,'#bda060','#e8cf88',{disp:.1,k:0});
 g.box(.52,.05,.05,0,1.38,.18,'#a82a22','#d84a3a',{k:0});
 g.cyl(.22,.22,.05,10,-.46,.8,.08,'#7a5230','#a87a48',{rx:1.5708,k:0});
 g.cyl(.025,.025,.75,5,.5,.14,.12,'#8a8a96','#d4d4e0',{k:0});
 return g.geo()};
B.train_statue=()=>{const g=new GB();
 g.box(1.05,.3,1.05,0,0,0,'#6a6a64','#8c8a82');g.box(.8,.7,.8,0,.3,0,'#7a7a74','#a8a69c');
 g.cyl(.2,.27,.85,8,0,1.0,0,'#8e8c84','#c4c0b4');
 g.blob(.36,0,1.85,0,'#9a9890','#d2cec2',{sy:.5,sx:1.2,disp:.06,k:0});
 g.blob(.17,0,2.07,0,'#a8a69c','#dcd8cc',{disp:.05,k:0});
 g.cyl(.03,.03,1.5,5,.42,1.0,.1,'#8a8a96','#d4d4e0',{k:0});g.box(.3,.05,.05,.42,1.38,.1,'#8a8a96','#d4d4e0',{k:0});
 g.blob(.09,0,2.3,0,'#e8c850','#ffe27a',{disp:0,jit:0,k:8});
 return g.geo()};

/* Embarcadero con barco y capitan (se coloca sobre la orilla; +z mira hacia el agua). */
B.dock_boat=()=>{const g=new GB();
 g.box(1.7,.12,3.0,0,.3,1.9,'#6b4a2a','#a07a46');
 for(const z of[.7,1.9,3.1])for(const x of[-.78,.78])g.cyl(.1,.12,.75,6,x,0,z,'#4e3520','#7a5632');
 g.box(1.55,.05,.12,0,.44,.55,'#5a3d24','#8a6a3a');
 // barco
 g.box(1.35,.55,2.5,0,-.1,4.5,'#5e3220','#a0643a');
 g.blob(.72,0,.2,5.9,'#5e3220','#a0643a',{sy:.8,sx:.95,sz:1.1,disp:.04,k:0});
 g.box(1.05,.05,2.3,0,.45,4.5,'#b08a56','#d9b57a');
 g.box(1.4,.07,.14,0,.52,3.3,'#7a4a2a','#b07a46');
 g.cyl(.06,.09,3.1,6,0,.45,4.4,'#5a3d24','#8a6a3a');
 g.box(.05,2.1,1.35,0,1.0,4.4,'#e6dfcb','#fffaf0',{k:0});
 g.box(.05,.4,.5,0,3.15,4.2,'#b8322a','#e85040',{k:0});
 g.blob(.1,.0,.8,3.2,'#ffd27a','#fff0b0',{disp:0,jit:0,k:8});
 // capitan
 g.cyl(.2,.28,.85,7,1.05,.34,.35,'#2a4472','#4f78b8');
 g.blob(.18,1.05,1.3,.35,'#c89a72','#e8bc92',{disp:.03,k:0});
 g.cyl(.3,.3,.05,8,1.05,1.42,.35,'#2a2a30','#4a4a54');g.cyl(.17,.2,.2,8,1.05,1.45,.35,'#2a2a30','#4a4a54');
 g.cyl(.05,.05,1.3,5,-1.0,.34,.2,'#5a3d24','#8a6a3a');g.box(.6,.3,.06,-1.0,1.25,.2,'#8a6a3a','#c8a060');
 return g.geo()};
})();
