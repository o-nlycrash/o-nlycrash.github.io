# arma poderes.html (pagina de prueba con todas las habilidades) a partir de index.html
import re
s=open('index.html').read(); v=open('poderes.html').read()
s=re.sub(r'<script>/\* idioma:.*?</script>','<meta name="robots" content="noindex">',s,1,re.S)
s=re.sub(r'<link rel="alternate"[^>]*>|<meta property="og:[^>]*>|<meta name="twitter[^>]*>','',s)
s=re.sub(r'<title>.*?</title>','<title>Prueba de habilidades · Pueblo de las Cenizas</title>',s,1)
a=s.index('<div id="ini"'); b=s.index('<div id="carga"'); s=s[:a]+s[b:]
if '<canvas id="c"' not in s and 'id=c' not in s: raise SystemExit('falta canvas')
i=s.rindex('<script>{const j='); s=s[:i]
CSS='''<style>#pru{position:fixed;z-index:3;left:calc(10px + env(safe-area-inset-left));top:calc(92px + env(safe-area-inset-top));display:grid;gap:6px;justify-items:start}#pru button{min-height:44px;padding:0 13px;font:inherit;font-size:14px;color:#ffe9c4;background:#0b0f13d8;border:1px solid #6a4f31;border-radius:8px;cursor:pointer}#pru button.si{border-color:#ffd45e;background:#4a2912}#mis{display:none!important}
#pvv{position:fixed;inset:0;z-index:99;display:grid;place-items:center;background:#05070bd0;padding:14px;overflow:auto}#pvv[hidden]{display:none}#pvv section{width:min(430px,100%);background:#17110c;border:1px solid #7a5326;border-radius:10px;padding:16px;text-align:center}#pvv h2{margin:0 0 6px;font-size:21px;color:#ffe0a8}#pvv p{margin:0 0 12px;font-size:14.5px;line-height:1.4}#pvv div{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}#pvv button{font:inherit;font-size:16px;min-height:46px;border-radius:8px;border:1px solid #7a5326;background:#2a1b10;color:#fff;cursor:pointer}#pvv button.si{border-color:#ffd45e;background:#5a3212}
@media(max-height:480px){#pvv div{grid-template-columns:repeat(3,1fr)}#pvv section{width:min(600px,100%);padding:12px}#pru{grid-auto-flow:column;top:calc(84px + env(safe-area-inset-top))}#pru button{min-height:38px;padding:0 9px;font-size:13px}}</style>'''
HTML='''<div id="pru" hidden><button id="pvoc"></button><button id="phab">Elegir habilidades</button><button id="pesp"></button></div><div id="pvv" hidden><section role="dialog" aria-modal="true" aria-labelledby="pvt"><h2 id="pvt">Prueba de habilidades</h2><p id="pvp"></p><div id="pvb"></div></section></div>'''
JS=open('gen-poderes.js').read()
s=s.replace('</head>',CSS+'</head>',1)+HTML+'<script>{'+JS+'}</script></body></html>'
open('poderes.html','w').write(s); print(len(s))
