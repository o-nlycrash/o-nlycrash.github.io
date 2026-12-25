# reune en un solo archivo las formas ya hechas y las nuevas
import ast
def src(f,names):
    s=open('../s/'+f).read(); t=ast.parse(s); L=s.split('\n'); d={}
    for n in t.body:
        if isinstance(n,ast.FunctionDef) and n.name in names: d[n.name]='\n'.join(L[n.lineno-1:n.end_lineno])
    assert set(d)==set(names),set(names)-set(d); return '\n'.join(d[k] for k in names)
o=open('cab.py').read()
o+=src('mundo.py',['col','add','prism','rect','box','beam','cyl','masonry','plane','shingles','pave','barrel','crate','lamp','fence','brazier','pine','rock'])+'\n'
o+=src('puerto.py',['seco','casillero','separador','piso','cama','mesa4','silla','hogar','estante','alf','banca','barco'])+'\n'
o+=src('cripta2.py',['craneo','hueso','pila','columna','rocon','sarco','cristal','estatua','jaula','cadenas'])+'\n'
o+=src('bosque_deco.py',['tienda_','pen','capullo','mata'])+'\n'+src('puerto_geo.py',['puesto','noray','bote'])+'\n'
o+=open('nuevo.py').read()+open('muebles.py').read()+open('rotulos.py').read()+open('render.py').read(); open('todo.py','w').write(o); print(len(o))
