K='Key-Pair-Id=K1676C64NMVM2J'; B=https://tripo-data.rg1.data.tripo3d.com/creation/algo/mdl/12234658
P=$(printf '{"Statement":[{"Resource":"%s/%s/tripo_convert_%s_meshopt.glb","Condition":{"DateLessThan":{"AWS:EpochTime":%s}}}]}' $B $2 $2 $4 | base64 -w0 | tr '+=/' '-_~'); curl -sS -o z_$1.glb -w "$1 %{http_code} %{size_download}\n" "$B/$2/tripo_convert_$2_meshopt.glb?$K&Policy=$P&Signature=$3"
