"""le pelli: 12 volti -> assets/bimbi/volto-N.webp (512) + volti.json con la tinta media"""
import sys,json
from pelle import *
ns=list(map(int,sys.argv[1].split(',')));dst=sys.argv[2]
for n in ns:
    t,med=trama(n);t=cv2.resize(t.astype(np.float32),(768,768),interpolation=cv2.INTER_AREA);cv2.imwrite(f'{dst}/volto-{n}.webp',np.clip(t*255,0,255).round().astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84])
    c=np.clip(cv2.cvtColor(med[None,None].astype(np.float32),cv2.COLOR_LAB2BGR)[0,0],0,1)[::-1];print('V',json.dumps([n,'#%02x%02x%02x'%tuple(int(round(v*255)) for v in c),round(float(med[0]))]))
