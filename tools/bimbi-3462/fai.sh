cd /tmp/lab;D=/home/user/korward-elite-pubblico/assets/bimbi
(for g in 472,617,153 871,837,636 943,840,789 592,248,188; do timeout 100 /tmp/mh/v12/bin/python volti.py $g $D 2>/dev/null | grep ^V & done; wait) > v.txt &
timeout 110 /tmp/mh/v12/bin/python esporta2.py 2>&1 | grep -i "error" ; wait; node snellisci.mjs
python3 -c "
import json;L=[json.loads(l[2:]) for l in open('v.txt')];o=[472,617,153,871,837,636,943,840,789,592,248,188];L.sort(key=lambda x:o.index(x[0]));json.dump(L,open('volti.json','w'))"
/tmp/mh/v12/bin/python impacca.py $D/forme.bin; du -ch $D/* | tail -1
/tmp/mh/v12/bin/python pieghe.py $D/pieghe.webp
