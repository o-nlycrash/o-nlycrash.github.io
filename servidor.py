# sirve el set de rodaje, recibe ordenes y guarda lo grabado. Se apaga solo a los 40 min sin ordenes.
import http.server,socketserver,threading,os,sys,json,time,urllib.request,urllib.parse,queue
D=os.path.dirname(os.path.abspath(__file__));SAL=sys.argv[1];os.makedirs(SAL,exist_ok=True);PTO=9777;C=queue.Queue();R={};ult=[time.time()]
WEB='https://o-nlycrash.github.io/cenizas/'
T={'html':'text/html; charset=utf-8','js':'text/javascript; charset=utf-8','webp':'image/webp','json':'application/json','glb':'model/gltf-binary','jpg':'image/jpeg','png':'image/png'}
class H(http.server.BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(s,*a):pass
    def da(s,b,c='application/octet-stream',k=200):
        s.send_response(k);s.send_header('content-type',c);s.send_header('content-length',str(len(b)));s.send_header('cache-control','no-store');s.end_headers();s.wfile.write(b)
    def do_GET(s):
        u=urllib.parse.urlparse(s.path);p=u.path
        if p=='/orden':
            try:j=C.get(timeout=20)
            except queue.Empty:j=None
            return s.da(json.dumps(j).encode(),T['json'])
        if p=='/marco':return s.da(b'<!DOCTYPE html><body style="margin:0;background:#000"><iframe src="/cenizas/index.html?dbg" style="border:0;width:540px;height:960px;display:block"></iframe>',T['html'])
        n=p.replace('/cenizas/','').strip('/').replace('..','');f=os.path.join(D,'web',*n.split('/'))
        if not os.path.exists(f):
            try:
                b=urllib.request.urlopen(urllib.request.Request(WEB+n,headers={'User-Agent':'rodaje'}),timeout=60).read();os.makedirs(os.path.dirname(f),exist_ok=True);open(f,'wb').write(b)
            except Exception as e:return s.da(b'',k=404)
        b=open(f,'rb').read()
        if n=='index.html':b=b.replace(b'<head>',b'<head><script src="/cenizas/gancho.js"></script>',1)
        s.da(b,T.get(n.rsplit('.',1)[-1],'application/octet-stream'))
    def do_POST(s):
        b=s.rfile.read(int(s.headers.get('content-length',0)));u=urllib.parse.urlparse(s.path);ult[0]=time.time()
        if u.path=='/manda':
            j=json.loads(b);C.put(j)
        elif u.path=='/hecho':
            j=json.loads(b);json.dump(j,open(os.path.join(SAL,'r_%s.json'%j['id']),'w'))
        elif u.path=='/guarda':
            n=urllib.parse.parse_qs(u.query)['n'][0].replace('..','');open(os.path.join(SAL,n),'wb').write(b)
        elif u.path=='/fin':
            s.da(b'ok');os._exit(0)
        s.da(b'{}',T['json'])
class S(socketserver.ThreadingMixIn,http.server.HTTPServer):daemon_threads=True
def vela():
    while 1:
        time.sleep(30)
        if time.time()-ult[0]>2400:os._exit(0)
threading.Thread(target=vela,daemon=True).start();S(('127.0.0.1',PTO),H).serve_forever()
