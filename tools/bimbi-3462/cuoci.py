import sys
from geo import *;import cv2,mediapipe as mp
from scipy.interpolate import RBFInterpolator
R0='/home/user/korward-elite-pubblico/'
z=np.load('corr.npz');L=z['L'];xy=z['xy'];P=z['P'];S0=1024
top=P[:13380,1].max();le=P[13606:13614].mean(0);re=P[[*range(13614,13622)]].mean(0);alt=2*(top-le[1])
# facce: testa e collo, senza interno della bocca
B=gruppi('body');sel=[i for i in B if P[F[i],1].min()>top-1.32*alt]
uvm=lambda i:np.mean([VT[t] for t in FT[i]],0)
sel=[i for i in sel if not(uvm(i)[0]>.74 and uvm(i)[1]<.145)]
EY=gruppi('helper-l-eye','helper-r-eye');EY=[i for i in EY if P[F[i],2].min()>P[14598:14670,2].mean()+.0]
T=np.concatenate([tri(sel),tri(EY)]);nt=len(tri(sel));N=normali(P,T)
C=np.array([0,le[1],np.mean([P[T[:nt],2].min(),P[T[:nt],2].max()])-.12*alt])
def uv(P):
    az=np.arctan2(P[:,0],P[:,2]-C[2]);u=.5+.5*np.sign(az)*np.interp(np.abs(az)/np.pi,[0,.26,.40,1],[0,.56,.70,1])
    v=(P[:,1]-C[1])/alt+.45*np.minimum(0,(P[:,2]-(C[2]+.3*alt))/alt)*(1/(1+np.exp((P[:,1]-(le[1]-.40*alt))/(.03*alt))))
    v=np.interp(v,[-1.05,-.5,.2,.52],[0,.13,.88,1]);return np.stack([u,v],1)
UV=uv(P)
W=1024
def tess(U):
    """maglia sulla trama, con la cucitura dietro ripetuta"""
    q=U.copy();q=np.stack([q[:,0]*W-.5,(1-q[:,1])*W-.5],1);return q
def cuci(T,U):
    o=[];P2=list(range(len(U)));return o
def bake(attr):
    """attributi per texel; i triangoli a cavallo della nuca si disegnano due volte"""
    U=UV;x=U[T][:,:,0];cav=np.ptp(x,1)>.5
    n=len(U);Ud=np.concatenate([U,U+[1,0],U-[1,0]]);A=np.concatenate([attr]*3);T1=T[~cav];Tc=T[cav];a=Tc.copy();a[x[cav]<.5]+=n;b=Tc.copy();b[x[cav]>.5]+=2*n
    TT=np.concatenate([T1,a,b]);dep=np.concatenate([np.hypot(P[:,0],P[:,2]-C[2])]*3)
    return raster(tess(Ud),dep,TT,W,W,A)
FM=mp.solutions.face_mesh.FaceMesh(static_image_mode=True,refine_landmarks=True)
_c=None
def campi():
    global _c
    if _c is None:
        im,_,tid=bake(np.concatenate([xy,N,P],1));_c=(im,tid)
    return _c
def punti(im):
    r=FM.process(im[:,:,::-1]);h,w=im.shape[:2];return np.array([[p.x*w,p.y*h] for p in r.multi_face_landmarks[0].landmark])
OVAL=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
LAB=[61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146]
OCD=[33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7];OCS=[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249]
SOD=[70,63,105,66,107,55,65,52,53,46];SOS=[300,293,334,296,336,285,295,282,283,276]
def masch(L,idx,s,cresce=0):
    m=np.zeros((S0,S0),np.uint8);p=L[idx].astype(np.int32);cv2.fillPoly(m,[cv2.convexHull(p) if cresce>=0 else p],255)
    if cresce>0:m=cv2.dilate(m,np.ones((cresce,cresce)))
    return cv2.GaussianBlur(m,(0,0),s).astype(float)/255
def sul_viso(n):
    """la foto portata sulla faccia del bambino (vista di fronte, 1024)"""
    import json
    m=json.load(open(R0+'assets/portraits/ai/manifest.json'));f=[x['file'] for x in m if x['id']=='ai-%04d'%n][0]
    im=cv2.imread(R0+f);im=cv2.resize(im,(1024,1024),interpolation=cv2.INTER_CUBIC);Q=punti(im)
    r=RBFInterpolator(L,Q,smoothing=2.0,kernel='thin_plate_spline',neighbors=None,degree=1);g=np.stack(np.meshgrid(np.arange(0,S0,8),np.arange(0,S0,8)),-1).reshape(-1,2).astype(float);M=r(g).reshape(S0//8,S0//8,2).astype(np.float32);M=cv2.resize(M,(S0,S0),interpolation=cv2.INTER_LINEAR)
    # il centro dei campioni a passo 8
    yy,xx=np.mgrid[0:S0,0:S0].astype(np.float32);M=cv2.remap(r(g).reshape(S0//8,S0//8,2).astype(np.float32),xx/8,yy/8,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    return cv2.remap(im,M[...,0],M[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
if __name__=='__main__':
    o=[]
    for n in map(int,sys.argv[1:]):o.append(cv2.resize(sul_viso(n)[200:900,180:850],(335,350)))
    k=8;o+= [np.zeros_like(o[0])]*(-len(o)%k);cv2.imwrite('warp.jpg',np.vstack([np.hstack(o[i:i+k]) for i in range(0,len(o),k)]))
