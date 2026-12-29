# [giro 3759 · PO-3986] IL RITRATTO DI NADIA FRACASSI. Personaggio inventato: si parte dal volto ai-0008 del catalogo (generato con l'API di OpenAI, giro 23/09) e si aggiunge il
# trucco da studio: riga degli occhi e ciglia, ombretto, rossetto, angoli della bocca un filo piu' su, luce. Uso: python3 tools/ritratti/nadia-3759.py (dalla radice del repo).
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
S=4;src=Image.open('assets/portraits/ai/pilota-budget5/volto-0008.webp').convert('RGB')
im=src.resize((2048,2048),Image.LANCZOS);A=np.asarray(im).astype(np.float32)
k=2048/900
Y,X=np.mgrid[0:2048,0:2048].astype(np.float32)
g=lambda cx,cy,sx,sy:np.exp(-(((X-cx*k)/(sx*k))**2+((Y-cy*k)/(sy*k))**2))
# sorriso: angoli della bocca su e in fuori, guance appena alzate, occhi un filo piu' grandi
dy=9*g(372,458,26,24)+9*g(518,457,26,24)+3*g(350,400,45,40)+3*g(545,400,45,40)
dx=4*g(372,458,26,24)-4*g(518,457,26,24)
sx=X+dx*k;sy=Y+dy*k
for cx,cy in((353,292),(523,291)):
  w=g(cx,cy,44,30)*0.07;sx-=(X-cx*k)*w;sy-=(Y-cy*k)*w*1.3
x0=np.clip(sx,0,2046);y0=np.clip(sy,0,2046);xi=x0.astype(int);yi=y0.astype(int);fx=(x0-xi)[...,None];fy=(y0-yi)[...,None]
A=(A[yi,xi]*(1-fx)+A[yi,xi+1]*fx)*(1-fy)+(A[yi+1,xi]*(1-fx)+A[yi+1,xi+1]*fx)*fy
def masc(f,b):
  m=Image.new('L',(2048,2048));f(ImageDraw.Draw(m));return np.asarray(m.filter(ImageFilter.GaussianBlur(b*k))).astype(np.float32)[...,None]/255
P=lambda L:[(x*k,y*k) for x,y in L]
# pelle: grana piu' morbida, senza toccare occhi e bocca
B=np.asarray(Image.fromarray(A.clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3.2*k))).astype(np.float32)
D=np.abs(A-B).mean(2,keepdims=True);pel=masc(lambda d:d.ellipse(P([(285,110),(605,560)]),fill=255),10)
pel=pel*np.exp(-(D/9)**2)*.55
for cx,cy,a,b in((353,275,60,40),(523,275,60,40),(445,462,85,34),(440,385,55,30)):pel*=1-g(cx,cy,a,b)[...,None]
A=A*(1-pel)+B*pel
# rossetto: dove la bocca e' piu' rosa della pelle
r=(A[...,0]-A[...,1])/(A[...,0]+1);lab=masc(lambda d:d.polygon(P([(366,451),(405,443),(430,441),(445,446),(462,441),(490,444),(524,450),(505,470),(480,487),(445,494),(410,488),(385,471)]),fill=255),3)
L=A.mean(2,keepdims=True);ross=np.array([196,58,72],np.float32)*(L/128)**.95
A=A*(1-lab*.52)+ross*lab*.52
# occhi: ombretto, riga, ciglia, bianco piu' vivo
def occhio(c,s):
  global A
  o=masc(lambda d:d.polygon(P([(c-s*34,293),(c-s*20,276),(c+s*2,268),(c+s*28,272),(c+s*52,284),(c+s*44,290),(c+s*22,280),(c,277),(c-s*18,281)]),fill=255),5);A*=1-o*np.array([.26,.36,.38])
  def riga(d):
    pt=[(c-s*30,298),(c-s*20,287),(c-s*6,280.5),(c+s*8,280),(c+s*22,284.5),(c+s*35,292),(c+s*46,289)]
    from numpy import interp
    T=np.linspace(0,6,120);xs=np.interp(T,range(7),[p[0] for p in pt]);ys=np.interp(T,range(7),[p[1] for p in pt])
    ker=np.ones(15)/15;xs=np.convolve(np.pad(xs,7,'edge'),ker,'valid');ys=np.convolve(np.pad(ys,7,'edge'),ker,'valid')
    for i,(x,y) in enumerate(zip(xs,ys)):
      u=i/119;w=(1+2.1*min(u/.7,1))*(1 if u<.8 else (1-u)/.2);d.ellipse(P([(x-w,y-w),(x+w,y+w)]),fill=255)
    for j in range(13):
      u=.3+j/12*.6;i=int(u*119);x,y=xs[i],ys[i];q=6+6*u
      d.line(P([(x,y),(x+s*q*(u-.25)*.9,y-q*.55),(x+s*q*(u-.12)*1.25,y-q)]),fill=235,width=2)
  m=masc(riga,.7);A=A*(1-m*.86)+np.array([28,17,15],np.float32)*m*.86
occhio(353,-1);occhio(523,1)
for c in(353,523):
  w=g(c,293,24,9)[...,None];l=A.mean(2,keepdims=True);bi=w*np.clip((l-120)/60,0,1);A=A+(np.array([236,234,232])-A)*bi*.35
# sopracciglia appena piu' definite, luce da studio
for c in(348,535):A*=1-g(c,248,48,9)[...,None]*np.clip((150-A.mean(2,keepdims=True))/70,0,1)*.22
f=masc(lambda d:d.ellipse(P([(285,110),(605,560)]),fill=255),25);A=A*(1+f*.05)+f*2
out=Image.fromarray(A.clip(0,255).astype(np.uint8)).resize((512,512),Image.LANCZOS)
out.save('assets/portraits/ai/voci/nadia-fracassi.webp',quality=90,method=6)
