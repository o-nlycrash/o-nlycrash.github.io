#!/usr/bin/env python3
"""Genera voidspire3d/index.html a partir de voidspire/index.html (misma logica y datos; solo cambia el dibujo)."""
import re,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s=open(R+'/voidspire/index.html').read()
s=s.replace('<head>','<head>\n<base href="../voidspire/">',1)
s=s.replace('<title>VoidSpire — RPG de mazmorras</title>','<title>VoidSpire 3D</title>',1)
s=s.replace('src="js/world.js?v=20261213x49"','src="../voidspire3d/js/world.js?v=2"')
tag='<script type="module" src="../voidspire3d/js/r3d.js?v=20261215i"></script>\n'
i=s.rindex('</body>')
s=s[:i]+tag+s[i:]
open(R+'/voidspire3d/index.html','w').write(s)
print('ok')
