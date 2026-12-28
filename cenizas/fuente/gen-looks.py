# arma looks.html (prueba del creador de personaje) a partir de poderes.html ya publicada
import re,time,sys,subprocess
D=sys.argv[1]; s=open(D+'/poderes.html').read(); N=re.search(r'poderes-juego\.js\?v=(\d+)',s)[1]; C=subprocess.run(['node','--input-type=module','-e',"import {COLORES} from './traje-datos.js';console.log(JSON.stringify(COLORES))"],capture_output=True,text=True).stdout.strip(); assert C
i=s.rindex('<script>{/* prueba aparte'); s=s[:i]
s=re.sub(r'<title>.*?</title>','<title>Tu personaje · Pueblo de las Cenizas</title>',s,count=1)
CSS='''<style>#mib,.et.yo{translate:0 -13px}@media(max-height:480px){#pru{top:calc(94px + env(safe-area-inset-top))}}
#pvv{padding:8px max(8px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));overflow:hidden}
#pvv section{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:10px;width:min(820px,100%);height:min(520px,100%);max-height:100%;padding:10px;text-align:left;box-sizing:border-box;min-height:0}
#pvv section>div,#pvv section div{display:block}#pvv .lv{position:relative;min-height:0;border:1px solid #57432c;border-radius:9px;background:radial-gradient(circle at 50% 42%,#5a4030,#15110f 75%);overflow:hidden}#pvv .lv canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;transition:opacity .2s;transform:translateY(-3%) scale(1.08)}#pvv .lv.es canvas{opacity:.25}#pvv .lv i{position:absolute;left:0;right:0;bottom:5px;text-align:center;font-style:normal;font-size:12px;color:#cdb994;pointer-events:none}
#pvv section .ld{display:flex;flex-direction:column;gap:8px;min-height:0;min-width:0}#pvv button{font-size:14px;min-height:40px;padding:4px 6px;min-width:0}#pvv button[aria-pressed=true]{border-color:#ffd45e;background:#5a3212}
#pvv section .lp,#pvv section .lf{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;flex:none}#pvv section .lc{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;padding:3px}
#pvv section .lz{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px}#pvv .lz button{display:flex;align-items:center;gap:6px;min-height:36px;font-size:13px;text-align:left;line-height:1.05}#pvv .lz i{flex:none;width:16px;height:16px;border-radius:50%;border:1px solid #0009;box-shadow:0 0 0 1px #c9a86a}#pvv .lz i.or{background:linear-gradient(135deg,#8a8a8a 50%,#3a67b8 50%)}
#pvv section .la{display:grid;grid-template-columns:repeat(10,1fr);gap:5px}#pvv section .la.gr{grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:7px}#pvv .la button{min-height:32px;padding:0;border:1px solid #0008}#pvv .la.gr button{min-height:38px}#pvv .la button[aria-pressed=true]{outline:3px solid #ffd45e;outline-offset:1px}#pvv .lf .si{background:#7a4316;border-color:#ffd45e;font-weight:700}
@media(max-height:400px){#pvv section{padding:7px;gap:8px}#pvv button{min-height:36px}#pvv .la button{min-height:27px}#pvv .lz button{min-height:32px}#pvv section .lz{margin-bottom:6px}#pvv section .ld{gap:6px}}
@media(max-width:560px) and (orientation:portrait){#pvv section{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;height:100%}#pvv section .lc{overflow:visible}}</style>'''
J=open('looks.js').read().replace('__N__',N).replace('__V__',str(int(time.time()))).replace('__C__',C)
s=s.replace('</head>',CSS+'</head>',1)+'<script>{'+J+'}</script></body></html>'
open(D+'/looks.html','w').write(s); print(len(s))
