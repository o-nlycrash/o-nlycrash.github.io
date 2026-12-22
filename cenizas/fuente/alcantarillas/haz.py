# arma alcantarilla.py a partir del script de las Fosas
s=open('../s/cripta2.py').read()
def r(a,b,n=1):
    global s
    assert a in s,a[:80]; s=s.replace(a,b,n)
r("SMP,PX,MODO=int(sys.argv[1])","if '--' in sys.argv: sys.argv=sys.argv[sys.argv.index('--'):]\nSMP,PX,MODO=int(sys.argv[1])")
r("os.chdir('/home/claude/demo/p9'); random.seed(41)","random.seed(61)")
i=s.index("G_=[['#']*27"); j=s.index("MAPA=[''.join"); s=s[:i]+open('mapa.py').read()+s[j:]
r("NC,NR=27,34","NC,NR=54,34"); r("X0,Y0=122.1,8.5; A=2.2; B_=.42","X0,Y0=338.1,8.5; A=2.2; B_=.42")
r("fl=lambda i,r: 0<=i<NC and 0<=r<NR and MAPA[r][i]=='.'","fl=lambda i,r: 0<=i<NC and 0<=r<NR and MAPA[r][i]!='#'\nag=lambda i,r: 0<=i<NC and 0<=r<NR and MAPA[r][i]=='~'")
r("NEG=(.020,.017,.020); S3=(.215,.195,.195); S4=(.150,.135,.142); SU=(.165,.150,.152); SU2=(.135,.12,.125)","NEG=(.012,.018,.020); S3=(.175,.205,.190); S4=(.115,.142,.138); SU=(.150,.172,.158); SU2=(.12,.14,.13); MUS=(.085,.150,.060); ZA=-.55; AGUA=[]")
r("pave(lambda x,y: fl(int(x-X0),int(Y0-y)),","pave(lambda x,y: fl(int(x-X0),int(Y0-y)) and not ag(int(x-X0),int(Y0-y)),")
r("box(X0,X0+NC,Y0-NR,Y0,-.25,-.06,(.05,.052,.06),0,0); ","[box(X_(i),X_(i)+1.001,YT(q)-1.001,YT(q),-1.0,-.06,(.045,.056,.054),0,0) for q in range(NR) for i in range(NC) if not ag(i,q)]; ")
r("-.6,-.4,NEG,0,0)","-1.4,-1.2,NEG,0,0)")
# sin huecos de calaveras en los muros: tubos y rejas
i=s.index("    if L_>=3 and (r,i) not in((22,10),(1,1)):"); j=s.index("    HU_[(r,i)]=ho"); s=s[:i]+"    if (r,i)==ESC: ho=[(ESCX-.85,ESCX+.85,0,1.85)]\n"+s[j:]
r("    if (r,i)==(1,1): continue\n","    if ag(i,r+1): continue\n")
i=s.index('# ---------- salas'); j=s.index('# muros para el juego'); s=s[:i]+open('salas.py').read()+s[j:]
r("CAJ.append((round(X_(i),2),round(X_(j),2),round(YT(r)-1,2),round(YT(r),2))); i=j\n        else: i+=1\n","CAJ.append((round(X_(i),2),round(X_(j),2),round(YT(r)-1,2),round(YT(r),2))); i=j\n        else: i+=1\n    i=0\n    while i<NC:      # agua: no se camina, pero se ve y se dispara por encima\n        if ag(i,r) and not PTE(i,r):\n            j=i\n            while j<NC and ag(j,r) and not PTE(j,r): j+=1\n            CAJ.append((round(X_(i)+.12,2),round(X_(j)-.12,2),round(YT(r)-(1 if ag(i,r+1) else .88),2),round(YT(r)-(0 if ag(i,r-1) else .12),2),1)); i=j\n        else: i+=1\n")
r("FIa[:,0]=FIa[:,0]*.98","FIa[:,0]=FIa[:,0]*.98; agua=np.zeros(len(F),bool)\nfor a,b in AGUA: agua[a:b]=True\nFIa[:,2]*=.98; FIa[agua]=(.5,.5,1.0)")
r("W_=mkobj(np.ones(len(F),bool),'cripta')","W_=mkobj(~agua,'alc'); A_=mkobj(agua,'agua')")
i=s.index("WM,HM=27.0,14.0"); s=s[:i]+open('fin.py').read(); open('alcantarilla.py','w').write(s); print(len(s))
