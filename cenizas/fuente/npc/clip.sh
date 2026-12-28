# baja los clips de animacion: clip.sh archivo_json
jq -r '.tasks[]|select(.task_type=="retarget_model" and .status=="success")|.task_id+" "+.retarget_result.model_id+" "+.retarget_result.download_url' "$1" | while read t m u; do curl -sS -m 60 -o "c_$t.glb" "$u"; echo $t $m $(stat -c %s c_$t.glb); done
