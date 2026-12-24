# braccio.py <lod0.glb> <trama lod0 braccia.webp> <uscita.webp>: la faccia interna del braccio non aveva pelle dipinta (trama trasparente o strisciata).
# Colore = media morbida della pelle buona piu' vicina nello spazio; grana = quella dell'avambraccio.
import sys,json,struct,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as N
from scipy.spatial import cKDTree
src=open(__file__.rsplit('/',1)[0]+'/largo.py').read();a0=src.index('T8=');a1=src.index('pieno=leggi')
exec(src[a0:a1])
a=np.array(Image.open(sys.argv[2]).convert('RGBA')).astype(np.float32);S=a.shape[0];q=S/512
P,U,I,Nn=leggi(sys.argv[1])[0]
im=Image.new('L',(S,S));d=ImageDraw.Draw(im);d.polygon([(0,205*q),(105*q+200*q,212*q),(330*q,216*q),(512*q,175*q),(512*q,512*q),(0,512*q)],fill=1);d.polygon([(205*q,150*q),(262*q,88*q),(292*q,128*q),(300*q,190*q),(258*q,190*q)],fill=1)
buono=(np.array(im)>0)&(a[...,3]>=250);buono=N.binary_erosion(buono,iterations=int(q*1.5))
# posizione nello spazio di ogni punto della trama
X=np.zeros((S,S,3),np.float32);C=np.zeros((S,S),bool)
for t in I:
    v=U[t]*S-.5;lo=np.maximum(np.floor(v.min(0)-3).astype(int),0);hi=np.minimum(np.ceil(v.max(0)+3).astype(int),S-1);D=np.array([v[0]-v[2],v[1]-v[2]]).T;det=np.linalg.det(D)
    if abs(det)<1e-6:continue
    x,y=np.meshgrid(np.arange(lo[0],hi[0]+1),np.arange(lo[1],hi[1]+1));w=np.linalg.solve(D,np.stack([x.ravel()-v[2][0],y.ravel()-v[2][1]]));w=np.vstack([w,1-w.sum(0)]).T;h=np.array([abs(det)/max(1e-6,np.linalg.norm(v[(k+1)%3]-v[(k+2)%3])) for k in range(3)])
    ok=((w*h)>-2.5).all(1);x,y,w=x.ravel()[ok],y.ravel()[ok],w[ok];n=~C[y,x]|((w>0).all(1));X[y[n],x[n]]=(w@P[t])[n];C[y[n],x[n]]=True
f=max(1,S//512);g=np.zeros((S,S),bool);g[::f,::f]=True;k=buono&C&g&(np.abs(X[...,0])>.3);lisc=N.gaussian_filter(a[...,:3]*buono[...,None],(4*q,4*q,0))/np.maximum(N.gaussian_filter(buono.astype(np.float32),4*q),1e-3)[...,None]
K=cKDTree(X[k]);col=lisc[k];manca=C&~buono&~((a[...,3]>=250)&(np.arange(S)[:,None]>212*q))
gy,gx=np.nonzero(manca&g);dd,ii=K.query(X[gy,gx],k=600);w=1/(dd+.004)**2;w/=w.sum(1,keepdims=True);r=(w[...,None]*col[ii]).sum(1)
L=np.zeros((S//f,S//f,3),np.float32);m=np.zeros((S//f,S//f),np.float32);L[gy//f,gx//f]=r;m[gy//f,gx//f]=1
_,(yy,xx)=N.distance_transform_edt(m==0,return_indices=True);L=L[yy,xx];L=N.gaussian_filter(L,(2,2,0));L=np.stack([N.zoom(L[...,c],f,order=1) for c in range(3)],2)
# grana: il ritaglio dell'avambraccio ribaltato a specchio
z=(a[...,:3]-lisc)[int(235*q):int(335*q),int(215*q):int(335*q)];z=np.concatenate([z,z[::-1]],0);z=np.concatenate([z,z[:,::-1]],1);z=np.tile(z,(S//z.shape[0]+1,S//z.shape[1]+1,1))[:S,:S]
o=a.copy();o[manca,:3]=(L+z*.8)[manca];o[manca,3]=255;o[...,:3][C&(o[...,3]<250)]=L[C&(o[...,3]<250)];o[C,3]=255
Image.fromarray(o.clip(0,255).astype(np.uint8)).save(sys.argv[3],quality=86,method=4);print('ridipinti',int(manca.sum()),'su',int(C.sum()))
