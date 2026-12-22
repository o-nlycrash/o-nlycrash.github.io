s=open('cripta1.py').read()
def r(a,b):
    global s
    assert a in s,a[:70]; s=s.replace(a,b,1)
r("os.chdir('/home/claude/demo/p8'); random.seed(23)","os.chdir('/home/claude/demo/p9'); random.seed(41)")
i=s.index('P[\'b1\']=brazier'); j=s.index('\n',i); s=s[:i]+s[j+1:]
i=s.index('MAPA="""'); j=s.index('NC,NR=27,34'); s=s[:i]+'''G_=[['#']*27 for _ in range(34)]
for c0,c1,r0,r1 in((1,7,2,8),(10,25,1,7),(8,9,5,6),(1,9,12,19),(3,4,9,11),(13,25,11,17),(18,19,8,10),(10,12,14,15),(7,19,23,32),(8,9,20,22),(17,18,18,22),(1,4,24,30),(5,6,27,28),(22,25,22,30),(24,25,18,21),(20,21,27,28)):
    for a in range(r0,r1+1):
        for b in range(c0,c1+1): G_[a][b]='.'
MAPA=[''.join(q) for q in G_]
'''+s[j:]
r("X0,Y0=68.1,8.5","X0,Y0=122.1,8.5")
r("NEG=(.016,.018,.024); S3=(.215,.225,.24); S4=(.155,.165,.185); SU=(.165,.17,.18); SU2=(.135,.14,.155)","NEG=(.020,.017,.020); S3=(.215,.195,.195); S4=(.150,.135,.142); SU=(.165,.150,.152); SU2=(.135,.12,.125); LAVA=(1.0,.27,.03); ROJO=(.24,.035,.03); CARB=(.055,.045,.045)")
r("and (r,i)!=(24,8)","and (r,i) not in((22,10),(1,1))")
r("    if (r,i)==(24,8): ho=[(1.05,2.75,0,1.85)]\n    if (r,i)==(0,8): ho=[(8.55,10.25,0,1.85)]\n","    if (r,i)==(1,1): ho=[(2.65,4.35,0,1.85)]\n")
r("if (r,i) in((24,8),(0,8)): continue","if (r,i)==(1,1): continue")
i=s.index('# entrada: escalera al pueblo'); j=s.index('# muros para el juego'); s=s[:i]+open('salas2.py').read()+s[j:]
r("WM,HM=27.0,14.0; W,H=int(WM*PX),int(HM*PX); CO,FIL=3","WM,HM=27.0,14.0; W,H=int(WM*PX),int(HM*PX); CO,FIL=5")
r("    elif k[0]=='z':","    elif k[0]=='m': LA.append(lt((x,y,z+.45),95,.35,(1,.30,.06)))\n    elif k[0]=='z':")
r("CRI=P.pop('_cri')","CRI=P.pop('_cri',[])")
r("lt((cx_,cy_,.7),60,.6,(.16,.6,1))","lt((cx_,cy_,.7),70,.6,(1,.30,.06))")
r("n=str(14+FIL)","n=str(16+FIL)")
r("bg.inputs[0].default_value=(.10,.19,.34,1)","bg.inputs[0].default_value=(.13,.18,.31,1)")
open('cripta2.py','w').write(s)
