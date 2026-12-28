# lista: nombre cuerpo cabeza(sexo pelo barba colPelo colBarba) piel
cd /home/claude/demo/piezas
L="MagH1:magoM:h:pelo1:0:#6b3a1e:#6b3a1e:#d8a988
MagH2:magoM:h:pelo1:barba1:#b9bec4:#a9aeb4:#ecbd9c
MagM1:magoF:m:largo:0:#7a3c22:#7a3c22:#ecbd9c
MagM2:magoF:m:corto:0:#5e3a22:#5e3a22:#ecbd9c
MagM3:magoF:m:coleta:0:#b98a4a:#b98a4a:#ecbd9c
DruH1:druidaM:h:pelo2:0:#5e3a22:#5e3a22:#c98d68
DruH2:druidaM:h:pelo2:barba1:#5e3a22:#4a2c1a:#c98d68
DruM1:druidaF:m:largo:0:#74351d:#74351d:#dda684
DruM2:druidaF:m:corto:0:#5e3a22:#5e3a22:#dda684
DruM3:druidaF:m:coleta:0:#874f28:#874f28:#dda684
InvH1:invocM:h:pelo1:0:#2a2220:#2a2220:#ecbd9c
InvH2:invocM:h:pelo2:barba1:#2a2220:#2a2220:#ecbd9c
InvM1:invocF:m:largo:0:#d9d3cc:#d9d3cc:#f6d3bb
InvM2:invocF:m:corto:0:#2a2220:#2a2220:#f6d3bb
InvM3:invocF:m:coleta:0:#2a2220:#2a2220:#f6d3bb
MonH1:monjeM:h:0:0:#3d281d:#3d281d:#c98d68
MonH2:monjeM:h:0:barba1:#3d281d:#3d281d:#c98d68
MonH3:monjeM:h:pelo1:0:#2a2220:#2a2220:#c98d68
MonM1:monjeF:m:coleta:0:#3d281d:#3d281d:#dda684
MonM2:monjeF:m:largo:0:#2a2220:#2a2220:#dda684
MonM3:monjeF:m:corto:0:#5e3a22:#5e3a22:#dda684
CabF1:cabaF:m:largo:0:#b98a4a:#b98a4a:#ecbd9c
CabF2:cabaF:m:corto:0:#2a2220:#2a2220:#ecbd9c
CabF3:cabaF:m:coleta:0:#5e3a22:#5e3a22:#dda684
PalH1:palaM:h:pelo1:0:#a9854a:#a9854a:#ecbd9c
PalH2:palaM:h:pelo2:barba1:#a9854a:#8a6a3a:#ecbd9c
PalM1:palaF:m:largo:0:#e2dcd0:#e2dcd0:#ecbd9c
PalM2:palaF:m:corto:0:#b98a4a:#b98a4a:#ecbd9c
PalM3:palaF:m:coleta:0:#2a2220:#2a2220:#c98d68
DraH1:dragM:h:pelo1:0:#2a2220:#2a2220:#ecbd9c
DraH2:dragM:h:pelo2:barba1:#5a1c14:#4a1810:#dda684
DraM1:dragF:m:largo:0:#7a1f16:#7a1f16:#ecbd9c
DraM2:dragF:m:corto:0:#2a2220:#2a2220:#ecbd9c
DraM3:dragF:m:coleta:0:#d9d3cc:#d9d3cc:#c98d68
HieH1:hielM:h:pelo1:0:#dfe6ec:#dfe6ec:#f0cdb4
HieH2:hielM:h:pelo2:barba1:#cfd6dc:#cfd6dc:#ecbd9c
HieM1:hielF:m:largo:0:#cdd6e0:#cdd6e0:#f6d3bb
HieM2:hielF:m:corto:0:#2a2220:#2a2220:#f6d3bb
HieM3:hielF:m:coleta:0:#b98a4a:#b98a4a:#ecbd9c
SegH1:segaM:h:pelo1:0:#d9d3cc:#d9d3cc:#d8c4b4
SegH2:segaM:h:0:barba1:#2a2220:#2a2220:#d8a988
SegM1:segaF:m:largo:0:#2a2220:#2a2220:#ecd6c8
SegM2:segaF:m:corto:0:#d9d3cc:#d9d3cc:#ecd6c8
SegM3:segaF:m:coleta:0:#5a1c14:#5a1c14:#ecbd9c
FenH1:feniM:h:pelo1:0:#b4481c:#b4481c:#dda684
FenH2:feniM:h:pelo2:barba1:#8a3a18:#8a3a18:#c98d68
FenM1:feniF:m:largo:0:#c4521e:#c4521e:#ecbd9c
FenM2:feniF:m:corto:0:#b98a4a:#b98a4a:#dda684
FenM3:feniF:m:coleta:0:#2a2220:#2a2220:#c98d68
VacH1:vaciM:h:pelo1:0:#cfc6e4:#cfc6e4:#e0c8c0
VacH2:vaciM:h:pelo2:barba1:#2a2230:#2a2230:#d8a988
VacM1:vaciF:m:largo:0:#cfc6e4:#cfc6e4:#ecd0c4
VacM2:vaciF:m:corto:0:#2a2230:#2a2230:#ecbd9c
VacM3:vaciF:m:coleta:0:#5a3a7a:#5a3a7a:#ecbd9c
RenH1:renaM:h:pelo1:0:#d9d5d6:#d9d5d6:#877f8f
RenH2:renaM:h:pelo2:barba1:#3a3338:#3a3338:#877f8f
RenF1:renaF:m:largo:0:#dcd8da:#dcd8da:#9b91a3
RenF2:renaF:m:corto:0:#7d1a1e:#7d1a1e:#9b91a3
RenF3:renaF:m:coleta:0:#2f282e:#2f282e:#9b91a3"
[ -n "$1" ] && L=$(echo "$L" | grep -E "^($1):")
uno(){ IFS=: read n c s p b cp cb pi <<<"$1"; k=$([ $s = m ] && echo F$p$n || echo M$n); python3 cabezas.py $k $s $p $b "$cp" "$cb" "$pi" 2>&1 | grep "Error\|line [0-9]"; [ ${n:0:3} = Ren ] && python3 ojos.py $k pinta >/dev/null 2>&1; python3 arma2.py $n $c $k "$pi" 2>&1 | grep "LISTO\|Error\|hueco\|line [0-9]"; }
export -f uno; [ -z "$PINTA" ] && echo "$L" | xargs -P2 -d '\n' -I{} bash -c 'uno "{}"'
N=$(echo "$L" | cut -d: -f1 | tr '\n' ' ')
[ -n "$SOLO" ] && exit
rm -rf /tmp/rm2; mkdir -p /tmp/rm2; for n in $N; do cp ../g16/out/$n.glb /tmp/rm2/; done
cd ../npc; node ext.mjs /tmp/rm2/ | tail -1; node extuv.mjs $N 2>&1 | tail -1; python3 pincel.py $N; cd ../rel; python3 relieve.py $N; for n in $N; do cp /tmp/at_$n.png /tmp/or_$n.png; done; python3 color.py $N; for n in $N; do cp nor_$n.webp col_$n.webp ../g16/out/; done; cd ../piezas
python3 - $N <<'P'
import cv2,sys
for n in sys.argv[1:]:
    f=f'../g16/out/pin_{n}.jpg';p=cv2.imread(f);A=cv2.imread(f'/tmp/at_{n}.png');a=cv2.resize(A,(p.shape[1],p.shape[0]),interpolation=cv2.INTER_AREA);a=cv2.bilateralFilter(a,7,28,4);k=int(p.shape[1]*.72);p[:,k:]=a[:,k:];p[k:,:]=a[k:,:];cv2.imwrite(f,p,[1,92])
P
python3 zonas2.py $(echo "$L" | awk -F: '{print $1","$2","($5=="0"?0:1)}'); echo TANDA
python3 - $N <<'P'
import cv2,sys
for n in sys.argv[1:]: cv2.imwrite(f'../g16/out/vis_{n}.webp',cv2.imread(f'/tmp/at_{n}.png'),[cv2.IMWRITE_WEBP_QUALITY,84])
P
