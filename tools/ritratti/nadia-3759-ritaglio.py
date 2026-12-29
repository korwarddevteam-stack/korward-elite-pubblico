# [giro 3759 · PO-3986] IL RITAGLIO DI NADIA. Lo scontorno fatto dal gioco lascia un alone chiaro attorno ai capelli ricci: per lei il ritaglio si fa qui, una volta, togliendo il fondo
# ciuffo per ciuffo, e la camicia prende il blu della telecronaca. Uso: python3 tools/ritratti/nadia-3759-ritaglio.py (dopo nadia-3759.py, dalla radice del repo).
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
A=np.asarray(Image.open('assets/portraits/ai/voci/nadia-fracassi.webp').convert('RGB')).astype(np.float32);N=512
Y,X=np.mgrid[0:N,0:N].astype(np.float32);l=A.mean(2)
# il fondo della foto, stimato dai punti chiari in alto e ai lati (sfuma piano: basta una superficie di secondo grado)
fo=(l>205)&(Y<395)&((np.abs(X-256)>150)|(Y<8));x=X/N;y=Y/N;M=np.stack([np.ones_like(x),x,y,x*x,x*y,y*y],-1)
B=np.stack([M@np.linalg.lstsq(M[fo],A[...,c][fo],rcond=None)[0] for c in range(3)],-1)
def masc(P,b):
  m=Image.new('L',(N,N));ImageDraw.Draw(m).polygon(P,fill=255);return np.asarray(m.filter(ImageFilter.GaussianBlur(b))).astype(np.float32)/255
# quanto un punto e' capello e non fondo; dentro viso e collo e' sempre pieno
a=np.clip((B.mean(2)-l-14)/(B.mean(2)-62-14),0,1);a=np.clip(a*1.25,0,1)
viso=masc([(170,90),(256,40),(345,90),(362,200),(350,300),(345,400),(165,400),(150,300),(150,200)],8);a=np.maximum(a,viso)
# spalle: contorno disegnato sulla camicia
sp=masc([(-20,412),(12,402),(60,387),(128,364),(150,340),(360,340),(376,362),(440,382),(490,402),(511,414),(540,430),(540,540),(-20,540)],1.1);a=np.maximum(a,sp)
C=np.clip((A-(1-a[...,None])*B)/np.maximum(a[...,None],.12),0,255)
# capelli al bordo: mai piu' chiari del castano dei ricci
bordo=(1-np.maximum(viso,sp))[...,None];lc=C.mean(2,keepdims=True);C=C*(1-bordo)+bordo*np.where(lc>58,C*58/np.maximum(lc,1),C)
# camicia grigia → blu della telecronaca (#2a3346), pieghe comprese
s=A.max(2);sat=(s-A.min(2))/np.maximum(s,1);cam=((sat<np.where(s>88,.17,.24))&(s>34)&(Y>306)).astype(np.uint8)*255
cam=Image.fromarray(cam).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.2));w=(np.asarray(cam).astype(np.float32)/255*np.maximum(sp,masc([(150,306),(372,306),(372,350),(150,350)],1)))[...,None]# anche il dentro del colletto, dietro il collo
C=C*(1-w)+np.array([42,51,70],np.float32)*np.minimum(1.35,(s/186)**1.9)[...,None]*w
Image.fromarray(np.dstack([C.clip(0,255),a*255]).astype(np.uint8)).save('assets/portraits/ai/voci/nadia-fracassi-ritaglio.webp',quality=88,method=6)
