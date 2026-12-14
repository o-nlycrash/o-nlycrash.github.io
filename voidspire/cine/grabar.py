#!/usr/bin/env python3
"""Graba un guion del modo cine, cuadro por cuadro, a 1080x1920 (o lo que diga "out").
Uso: python3 grabar.py guion.json salida.mp4 [--ss 2] [--url URL] [--solo N] [--stills 0,30,60]
  --ss 2     dibuja al doble y reduce (más nítido, más lento). 1 = directo.
  --solo N   graba solo los primeros N cuadros (pruebas rápidas)
  --stills   guarda PNG de esos cuadros junto al video para revisarlos
Necesita: playwright + chromium, ffmpeg."""
import sys, json, base64, subprocess, argparse, os, threading, http.server, socketserver, functools
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('guion');ap.add_argument('salida')
ap.add_argument('--ss',type=float,default=1);ap.add_argument('--url',default='');ap.add_argument('--solo',type=int,default=0)
ap.add_argument('--stills',default='');ap.add_argument('--chrome',default='')
a=ap.parse_args()
sc=json.load(open(a.guion));out=sc.get('out',{});W=out.get('w',1080);H=out.get('h',1920);fps=out.get('fps',30)
url=a.url
if not url:  # servidor local sobre la carpeta del repo
    root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
    h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root)
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self,*x):pass
    h=functools.partial(Q,directory=root);srv=socketserver.TCPServer(('127.0.0.1',0),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
    url='http://127.0.0.1:%d/voidspire/index.html'%srv.server_address[1]
ss=a.ss
with sync_playwright() as p:
    kw={'args':['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}
    if a.chrome:kw['executable_path']=a.chrome
    elif os.path.exists('/usr/bin/google-chrome'):kw['executable_path']='/usr/bin/google-chrome'
    b=p.chromium.launch(**kw);pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=ss)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.goto(url+('&' if '?' in url else '?')+'cine=1&dpr=%s'%ss);pg.wait_for_timeout(2500)
    pg.evaluate("()=>document.querySelector('#bPlay').click()");pg.wait_for_timeout(500)
    pg.fill('input[placeholder^="Tu nombre"]','Cine');pg.evaluate("()=>document.querySelector('#bGo').click()");pg.wait_for_timeout(2500)
    try:pg.get_by_text('Saltar').first.click(timeout=3000)
    except Exception:pass
    pg.wait_for_timeout(1200)
    info=pg.evaluate("async sc=>{try{return sc.out&&sc.out.mode==='3d'?await CINE.load3d(sc):CINE.load(sc)}catch(e){return {error:String(e.message||e)}}}",sc)
    if 'error' in info:print('ERROR en el guion:',info['error']);sys.exit(1)
    n=a.solo or info['frames'];print('cuadros:',n,'fps:',fps,'lienzo:',info['w'],'x',info['h'])
    stills=set(int(x) for x in a.stills.split(',') if x)
    vf='scale=%d:%d:flags=lanczos'%(W,H)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(fps),'-vcodec','mjpeg','-i','-','-vf',vf,'-c:v','libx264','-preset','slow','-crf','14','-pix_fmt','yuv420p','-movflags','+faststart',a.salida],stdin=subprocess.PIPE)
    base=os.path.splitext(a.salida)[0]
    for i in range(n):
        try:more=pg.evaluate("()=>CINE.frame()")
        except Exception as e:print('ERROR en el cuadro',i,e);break
        ff.stdin.write(base64.b64decode(pg.evaluate("()=>CINE.jpeg(.95)")))
        if i in stills:open('%s_%04d.png'%(base,i),'wb').write(base64.b64decode(pg.evaluate("()=>CINE.png()")))
        if i%30==0:print('.',i,end=' ',flush=True)
        if not more and not a.solo:break
    ff.stdin.close();ff.wait();print('\nlisto:',a.salida);
    if errs:print('avisos de página:',[e for e in errs if 'CLOUD' not in e][:3])
