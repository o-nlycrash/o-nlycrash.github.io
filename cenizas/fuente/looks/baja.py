# baja lo ultimo exportado de Tripo que aun no este aqui
import json,glob,os,subprocess
for f in sorted(glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'),key=os.path.getmtime)[-3:][::-1]:
    try: L=json.load(open(f)).get('exports',[])
    except Exception: continue
    for e in L:
        n=e['file_name'].replace(' ','_')
        if not os.path.exists(n) and e['format']=='glb' and n!='model.glb':
            r=subprocess.run(['curl','-sSf','-o',n,e['download_url']]); subprocess.run(['node','../npc/decm.mjs',n]) if r.returncode==0 else 0; print(n,r.returncode)
