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
})();
