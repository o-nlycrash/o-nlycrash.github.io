# arma looks.html (prueba de looks del Caballero por piezas) a partir de poderes.html ya publicada
import re,time,sys
D=sys.argv[1]; s=open(D+'/poderes.html').read(); N=re.search(r'poderes-juego\.js\?v=(\d+)',s)[1]
i=s.rindex('<script>{/* prueba aparte'); s=s[:i]
s=re.sub(r'<title>.*?</title>','<title>Prueba de looks · Pueblo de las Cenizas</title>',s,1)
CSS='<style>#mib,.et.yo{translate:0 -13px}#pvv #pvb{grid-template-columns:repeat(4,1fr)}#pvv section{width:min(640px,100%)}#pvv #pvb button{display:grid;justify-items:center;align-content:start;gap:4px;padding:8px 4px;font-size:14px;line-height:1.2}#pvb img{display:block;height:min(210px,42vh);width:100%;object-fit:contain}@media(max-height:480px){#pru{top:calc(94px + env(safe-area-inset-top))}}@media(max-width:480px){#pvv #pvb{grid-template-columns:1fr 1fr}#pvb img{height:min(190px,26vh)}}</style>'
J=open('looks.js').read().replace('__N__',N).replace('__V__',str(int(time.time())))
s=s.replace('</head>',CSS+'</head>',1)+'<script>{'+J+'}</script></body></html>'
open(D+'/looks.html','w').write(s); print(len(s))
