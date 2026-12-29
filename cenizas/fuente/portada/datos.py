# pasa los puntos de la escena a portada-datos.js: [x, y, medio ancho, medio alto, color, fuerza, semilla] en partes de la imagen
import json,random,sys
B=sys.argv[1]
random.seed(4); O={}
for m in 'av':
    J=json.load(open(f'/tmp/{B}_{m}.json')); f=lambda k:J[k][:2]; at=[];fr=[]
    esp=[J['esp%d'%k] for k in range(9)]; kk=.135 if m=='a' else .062
    for i in range(17):
        t=i/2; a=int(t); b=min(8,a+1); u=t-a; x=esp[a][0]*(1-u)+esp[b][0]*u; y=esp[a][1]*(1-u)+esp[b][1]*u; h=kk*(1.0+.45*random.random())*(1-.28*i/16); at.append([x,y+h*.10,h*.72,h,0,.95,random.random()])
    for k in J:
        x,y,e=J[k]
        if k.startswith('casa') and -.05<x<1.05:
            for q in range(4): h=e*random.uniform(.55,.95); at.append([x+(q-1.5)*e*(.55 if m=='a' else 1.0),y+random.uniform(-.1,.2)*e,h*.62,h,0,.9,random.random()])
        if k.startswith('hog') and -.05<x<1.05:
            for q in range(3): h=e*random.uniform(.30,.44); at.append([x+(q-1)*e*(.10 if m=='a' else .2),y,h*.62,h,0,1,random.random()])
    x,y,e=J['mano']; at.append([x,y-e*.1,e*.9,e*1.25,0,.9,random.random()])
    for k,c,w,h,F in(('mago',0,.17,.27,1),('dru',1,.17,.22,.8),('inv',2,.17,.24,1),('ren',3,.15,.19,.95),('mon',4,.12,.14,.55)):
        x,y,e=J[k]; 
        for q in range(2): fr.append([x,y,e*w*(1-.2*q),e*h*(1-.15*q),c,F,random.random()])
    r=lambda L:[[round(v,4) for v in p] for p in L]
    O[m]=dict(sol=J['sol'][:2],pecho=J['pecho'][:2],atras=r(at),frente=r(fr))
open('/home/claude/demo/g16/portada-datos.js','w').write('// lo escribe port/datos.py con los puntos de port/escena2.py\nexport const PUNTOS='+json.dumps(O,separators=(',',':')).replace('"','')+';\n')
