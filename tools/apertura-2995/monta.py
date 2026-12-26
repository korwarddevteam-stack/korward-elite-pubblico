"""Monta il filmato d'apertura dalle riprese: python3 monta.py <cartella riprese> → mont/base.mp4 (720x1440, 30 fps). Vedi LEGGIMI.md"""
import subprocess,sys,os
from PIL import Image,ImageEnhance
b=(sys.argv[1] if len(sys.argv)>1 else 'riprese').rstrip('/')+'/'
C=lambda k:b+f'cross-a/a0-{k:04d}-hl_result.jpg'; R=lambda k:b+f'rigore-c/a0-{k:04d}-hl_result.jpg'
F=lambda k:b+'firma/%05d.jpg'%k; P=lambda k:b+'parata/%05d.jpg'%k; EA=lambda k:fb+f'esulta-rovesciata/a0-{k:04d}-hl_result.jpg'; EB=lambda k:b+f'esulta-rigore/a0-{k:04d}-hl_result.jpg'; F2=lambda k:b+'firma-luce/%05d.jpg'%k; I=lambda k:b+'ingresso/%04d.jpg'%k
# (sorgente, da, a, zoom inizio, zoom fine, centro x, centro y)
T=[(C,84,128,1.0,1.06,.52,.42),(EA,170,206,1.28,1.36,.5,.36),(F2,110,151,1.0,1.1,.5,.45),(F,226,257,1.12,1.04,.5,.42),
(R,79,117,1.12,1.0,.45,.45),(EB,146,186,1.3,1.42,.52,.33),(P,146,189,1.0,1.1,.55,.3),(P,518,561,1.12,1.0,.5,.4),(I,8,71,1.1,1.36,.72,1.0)]
W,H=720,1440; os.makedirs('mont',exist_ok=True); n=0; t=[]
q=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','12','-preset','veryfast','-pix_fmt','yuv420p','mont/base.mp4'],stdin=subprocess.PIPE)
for (S,a,z,z0,z1,cx,cy) in T:
  t.append(round(n/30,2)); N=z-a+1
  for k in range(a,z+1):
    im=Image.open(S(k)); w,h=im.size; u=(k-a)/max(1,N-1); Z=z0+(z1-z0)*(1-(1-u)**2)
    cw,ch=w/Z,h/Z; x=(w-cw)*cx; y=(h-ch)*cy
    im=im.resize((W,H),Image.LANCZOS if w/Z<W*1.1 else Image.BICUBIC,box=(x,y,x+cw,y+ch))
    if k==a and n: im=ImageEnhance.Brightness(im).enhance(1.5)
    elif k==a+1 and n>1: im=ImageEnhance.Brightness(im).enhance(1.2)
    q.stdin.write(im.tobytes()); n+=1
q.stdin.close();q.wait();print('tagli',t,'fine',n/30)
