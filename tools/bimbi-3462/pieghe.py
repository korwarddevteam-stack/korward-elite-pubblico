"""pieghe della stoffa: R,G = pendenza, B = chiaro/scuro (128 = 1). meta' sinistra maglia (76x64 cm da x -38, y 70), meta' destra gamba (26x96 cm)"""
import numpy as np,cv2,sys
from scipy.interpolate import CubicSpline
r=np.random.RandomState(12);N=512
def campo(w,h):
    y,x=np.mgrid[0:N,0:N];return (x+.5)/N*w,(1-(y+.5)/N)*h
def cresta(H,X,Y,pts,amp,lar,asim=1.6):
    pts=np.array(pts,float);t=np.linspace(0,1,len(pts));q=np.linspace(0,1,26);c=np.stack([CubicSpline(t,pts[:,0])(q),CubicSpline(t,pts[:,1])(q)],1) if len(pts)>2 else pts[0]+(pts[-1]-pts[0])*q[:,None]
    best=np.full(X.shape,1e9);tt=np.zeros(X.shape);sg=np.zeros(X.shape)
    for i in range(25):
        a,b=c[i],c[i+1];d=b-a;L=(d@d)+1e-9;u=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1])/L,0,1);ex=X-a[0]-u*d[0];ey=Y-a[1]-u*d[1];D=np.hypot(ex,ey);m=D<best;best[m]=D[m];tt[m]=(i+u[m])/25;sg[m]=np.sign(d[0]*ey-d[1]*ex)[m]
    l=np.where(sg>0,lar,lar*asim);H+=1.35*amp*np.exp(-(best/l)**2)*np.sin(np.pi*np.clip(tt*.92+.04,0,1))**.7
def J(a):return r.uniform(-a,a)
X,Y=campo(76,64);x=X-38;y=Y+70;S=np.zeros((N,N))
for s in(-1,1):
    for (ex,ey,am) in ((4,112,.35),(6,106,.5),(9,99,.55),(13,92,.45),(15,86,.3)):cresta(S,x,y,[(s*(16.5+J(.5)),118+J(1)),(s*(ex*.45+16.5*.55),(ey+118)/2+J(1.2)),(s*ex,ey+J(1))],am,1.0+.4*r.rand())
    for a_ in (19.5,22.5,25.5,28.5,31.):cresta(S,x,y,[(s*(a_+J(.6)),119+J(1)),(s*(a_+1.2+J(.6)),125),(s*(a_-.4+J(.8)),131)],.32+.2*r.rand(),.8)
    cresta(S,x,y,[(s*6,127),(s*11,124),(s*17,122)],.3,1.3)
for (yy,x0,x1,am) in ((101,-13,3,.3),(97,1,14,.4),(93,-15,-2,.45),(90,-4,10,.35),(87,5,16,.45),(84,-14,2,.35),(81,-3,13,.3)):cresta(S,x,y,[(x0,yy+1.5+J(1)),((x0+x1)/2,yy-1.2),(x1,yy+1.2+J(1))],am,1.0+.5*r.rand())
S+=.30*np.sin(x*.62+1.3*np.sin(x*.21))*np.clip((92-y)/14,0,1)
X,Y=campo(26,96);lx=X-13;y2=Y;G=np.zeros((N,N))
for yy in(3.5,6.8,10.,13.6,17.5):cresta(G,lx,y2,[(-12,yy+J(1.4)),(-5,yy+J(1.5)),(3,yy+J(1.5)),(12,yy+J(1.5))],.62*(1-yy/40),1.05)
for k in range(9):
    yy=30+k*3.4;a0=r.uniform(-12,0);cresta(G,lx,y2,[(a0,yy+J(2)),(a0+5,yy+J(1.6)),(a0+r.uniform(8,13),yy+J(2.4))],.5*np.exp(-((yy-44)/12)**2)+.12,1.1)
for k in range(5):cresta(G,lx,y2,[(-8,80-k*2.2+J(1)),(-2,78-k*4),(6+J(2),74-k*6)],.5-.06*k,1.2)
cresta(G,lx,y2,[(4,72),(5,55),(3,40)],.3,1.8);cresta(G,lx,y2,[(-3,38),(-4,27),(-2,16)],.35,1.6);cresta(G,lx,y2,[(6,34),(7,24),(5,14)],.3,1.5)
def esce(H,w,h,forza,tr):
    H=cv2.GaussianBlur(H,(0,0),2.2);gx=np.gradient(H,axis=1)*N/w;gy=-np.gradient(H,axis=0)*N/h;om=H-cv2.GaussianBlur(H,(0,0),20);om=np.clip(om,-.35,.3);c=1+.42*om
    n=r.randn(N,N);n=cv2.GaussianBlur(n,(0,0),.7)*1.9
    if tr:
        yy,xx=np.mgrid[0:N,0:N];tw=np.sin((xx*1.0+yy*.55)*2.1)*.5;c+=.045*n+.03*tw;fade=np.exp(-((lx-1)/6)**2)*np.exp(-((y2-58)/20)**2);c+=.16*fade+.05*cv2.GaussianBlur(r.randn(N,N),(0,0),9)*9*.5;c-=.05*np.exp(-((y2-1)/2.)**2)
    else:c+=.022*n+.02*cv2.GaussianBlur(r.randn(N,N),(0,0),14)*14*.5
    return np.dstack([c*128,128+gy*forza,128+gx*forza])
o=np.hstack([esce(S,76,64,110,0),esce(G,26,96,110,1)]);o=np.clip(o,0,255).round().astype(np.uint8);cv2.imwrite(sys.argv[1],o,[cv2.IMWRITE_WEBP_QUALITY,86]);cv2.imwrite('p.png',o)
