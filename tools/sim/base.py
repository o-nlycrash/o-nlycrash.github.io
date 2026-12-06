import sys,json,subprocess,os,time
from playwright.sync_api import sync_playwright
FB=open('/tmp/h/fb.js').read()
srv=None
def start():
    global srv
    srv=subprocess.Popen(['python3','-m','http.server','8765','-d','/tmp/h/site'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
def page(p,w=1280,h=800):
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':w,'height':h})
    errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    def rt(route):
        u=route.request.url
        if 'gstatic.com/firebasejs' in u: route.fulfill(status=200,content_type='application/javascript',body=FB)
        elif 'localhost' in u: route.continue_()
        else: route.abort()
    pg.route('**/*',rt)
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(2500)
    return b,pg,errs
def ev(pg,code): return pg.evaluate("(c)=>window.__ev(c)",code)
