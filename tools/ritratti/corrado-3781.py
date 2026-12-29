# [giro 3781 · PO-4008] IL RITRATTO DI CORRADO BERTELLI, curato come quello di Nadia (nadia-3759.py): personaggio inventato, si parte dal volto ai-0501 del catalogo e la persona resta
# quella. Fronte distesa, mezzo sorriso, luce calda da studio, testa della stessa grandezza di Nadia, maglia nel blu della telecronaca. Scrive il ritratto e il ritaglio.
# Uso: python3 tools/ritratti/corrado-3781.py (dalla radice del repo).
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
N=2048;im=Image.open('assets/portraits/ai/lotto-05/volto-0501.webp').convert('RGB').resize((N,N),Image.LANCZOS);A=np.asarray(im).astype(np.float32);k=N/900
Y,X=np.mgrid[0:N,0:N].astype(np.float32)
g=lambda cx,cy,sx,sy:np.exp(-(((X-cx*k)/(sx*k))**2+((Y-cy*k)/(sy*k))**2))
def prendi(A,sx,sy):
  x0=np.clip(sx,0,N-2);y0=np.clip(sy,0,N-2);xi=x0.astype(int);yi=y0.astype(int);fx=(x0-xi)[...,None];fy=(y0-yi)[...,None]
  return (A[yi,xi]*(1-fx)+A[yi,xi+1]*fx)*(1-fy)+(A[yi+1,xi]*(1-fx)+A[yi+1,xi+1]*fx)*fy
# mezzo sorriso: angoli della bocca su e in fuori, guance un filo alzate; sopracciglia meno strette al centro
dy=11*g(386,574,30,22)+11*g(528,572,30,22)+3*g(335,480,45,40)+3*g(590,480,45,40)-5*g(425,330,34,24)-5*g(505,326,34,24)
dx=6*g(386,574,30,22)-6*g(528,572,30,22)+5*g(425,330,34,24)-5*g(505,326,34,24)
sx=X+dx*k;sy=Y+dy*k
for cx,cy in((364,365),(548,365)):w=g(cx,cy,42,26)*0.06;sx-=(X-cx*k)*w;sy-=(Y-cy*k)*w*1.4
A=prendi(A,sx,sy)
def masc(f,b):
  m=Image.new('L',(N,N));f(ImageDraw.Draw(m));return np.asarray(m.filter(ImageFilter.GaussianBlur(b*k))).astype(np.float32)[...,None]/255
P=lambda L:[(x*k,y*k) for x,y in L]
# la ruga fra le sopracciglia e quelle della fronte si distendono, la grana della pelle resta
B=np.asarray(Image.fromarray(A.clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(9*k))).astype(np.float32)
fr=masc(lambda d:d.polygon(P([(300,200),(440,165),(600,190),(615,300),(480,312),(300,300)]),fill=255),12)*.45+g(458,322,22,34)[...,None]*.75
A=A*(1-fr.clip(0,1))+B*fr.clip(0,1)
b=np.asarray(Image.fromarray(A.clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.6*k))).astype(np.float32);D=np.abs(A-b).mean(2,keepdims=True)
pel=masc(lambda d:d.polygon(P([(285,190),(610,190),(640,470),(540,510),(380,510),(275,470)]),fill=255),10)*np.exp(-(D/8)**2)*.5
for cx,cy in((364,360),(548,360)):pel*=1-g(cx,cy,62,42)[...,None]
A=A*(1-pel)+b*pel
# sguardo: bianco piu' vivo, iride piu' chiara, occhiaie piu' leggere
for c in(364,548):
  l=A.mean(2,keepdims=True);w=g(c,366,34,11)[...,None];A+=(np.array([236,234,232])-A)*w*np.clip((l-125)/60,0,1)*.35
  iri=g(c-1,365,13,12)[...,None]*np.clip((l-45)/50,0,1);A=A*(1+iri*.22)
  A*=1+g(c,405,44,15)[...,None]*.07
# luce calda: piu' stacco fra viso illuminato e lati, incarnato meno rosato
v=masc(lambda d:d.ellipse(P([(255,120),(660,740)]),fill=255),35);A=A*(1+v*np.array([.035,.045,.0]))+v*2
lat=(g(690,450,110,380)+g(225,450,70,380))[...,None].clip(0,1);A*=1-lat*.13*(A.mean(2,keepdims=True)<215)
m=A.mean(2,keepdims=True);sog=np.clip((225-m)/30,0,1);A=A+((A-m)*.10+(A-128)*.07)*sog
# la testa grande come quella di Nadia: si rimpicciolisce da sotto, le spalle si allargano fino al bordo
q=.93;u=(X-N/2)/(N/2);a=1/q-1;A=prendi(A,N/2+(u*(1+a*(1-np.abs(u)**4)))*N/2,N-(N-Y)/q)
alto=int(N*(1-q))+6;A[:alto]=A[alto:alto+1].mean(1,keepdims=True)
S=512;out=Image.fromarray(A.clip(0,255).astype(np.uint8)).resize((S,S),Image.LANCZOS);out.save('assets/portraits/ai/voci/corrado-bertelli.webp',quality=90,method=6)
# --- ritaglio: fondo tolto ciocca per ciocca, maglia blu della telecronaca (#2a3346) come la camicia di Nadia
A=np.asarray(out).astype(np.float32);Y,X=np.mgrid[0:S,0:S].astype(np.float32);l=A.mean(2)
fo=(l>228)&(Y<370)&((np.abs(X-256)>150)|(Y<55));x=X/S;y=Y/S;M=np.stack([np.ones_like(x),x,y,x*x,x*y,y*y],-1)
B=np.stack([M@np.linalg.lstsq(M[fo],A[...,c][fo],rcond=None)[0] for c in range(3)],-1)
def mas(P,b):
  m=Image.new('L',(S*4,S*4));ImageDraw.Draw(m).polygon([(p*4,r*4) for p,r in P],fill=255);return np.asarray(m.filter(ImageFilter.GaussianBlur(b*4)).resize((S,S),Image.LANCZOS)).astype(np.float32)/255
a=np.clip((B.mean(2)-l-9)/62,0,1)
# tutto cio' che sta dentro il contorno e' pieno: si riempie riga per riga fra il primo e l'ultimo punto di persona
pie=np.zeros((S,S),np.float32)
for r in range(S):
  c=np.where(a[r]>(.75 if r<368 else .42))[0]
  if len(c)>8:pie[r,c[0]+3:c[-1]-2]=1
pie=np.asarray(Image.fromarray((pie*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(.8))).astype(np.float32)/255
a=np.maximum(a,pie);C=np.clip((A-(1-a[...,None])*B)/np.maximum(a[...,None],.12),0,255)
bordo=np.clip(1-np.asarray(Image.fromarray(((a>.9)*255).astype(np.uint8)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1))).astype(np.float32)/255,0,1)[...,None]
lc=C.mean(2,keepdims=True);C=C*(1-bordo)+bordo*np.where(lc>112,C*112/np.maximum(lc,1),C)
s=A.max(2);sat=(s-A.min(2))/np.maximum(s,1);cam=((sat<.16)&(s>60)&(Y>372)&(a>.3)).astype(np.uint8)*255
cam=Image.fromarray(cam).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.1));w=(np.asarray(cam).astype(np.float32)/255)[...,None]
C=C*(1-w)+np.array([42,51,70],np.float32)*np.minimum(1.4,(s/182)**2.0)[...,None]*w
Image.fromarray(np.dstack([C.clip(0,255),a*255]).astype(np.uint8)).save('assets/portraits/ai/voci/corrado-bertelli-ritaglio.webp',quality=88,method=6)
