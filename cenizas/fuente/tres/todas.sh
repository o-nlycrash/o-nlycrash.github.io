for z in cripta cripta2 bosque alc puerto pueblo; do python3 zonas3d.py $z 24 2>&1 | grep -v "Deprec\|use_nodes\|WARN\|bpy" ; done
