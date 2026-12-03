#!/bin/bash
# Solo lectura: prueba con detalle un solo caso (índice $1) de /tmp/cr.json con las reglas de ahora.
python3 -c "import json,sys;c=json.load(open('/tmp/cr.json'));i=int(sys.argv[1]);x=c[i];json.dump([x],open('/tmp/c1.json','w'));o,d=x['o'],x['d'];print({k:(o.get(k),d.get(k)) for k in d if k!='updated'})" $1
python3 tools/probar-casos.py /tmp/c1.json firestore.rules 2>&1 | grep -E '^(OK|FALLA)|L[0-9]+:' | head -30
