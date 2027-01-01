# feste nello spogliatoio: tre balli di persone vere (CMU 143_34, 141_12, 93_03), di fronte, sul posto, chiusi in giro
from cuoci import *
def sm(x,s):
    r=int(4*s);k=np.exp(-.5*(np.arange(-r,r+1)/s)**2);k/=k.sum();return np.convolve(np.pad(x,r,mode='edge'),k,'valid')
PEN=.25
def giro(f,lo,hi,Tmin,Tmax,fade=6,vis=True):
    c=leggi(f'bvh/{f}.bvh');q=c.q;P=c.p;best=(9,)
    for a in range(lo,hi-Tmin):
        for T in range(Tmin,min(Tmax,hi-a)+1):
            if a+T+2>=len(q) or a<3:continue
            e=sum((1-abs((q[a+k]*q[a+T+k]).sum(-1))).mean() for k in(-2,0,2))+.02*abs(P[a+T,1]-P[a,1])+PEN*np.hypot(*(P[a+T,[0,2]]-P[a,[0,2]]))
            if e<best[0]:best=(e,a,T)
    e,a,T=best;b=q[a:a+T,0];h=np.unwrap(np.arctan2(2*(b[:,0]*b[:,2]+b[:,3]*b[:,1]),1-2*(b[:,0]**2+b[:,1]**2)));h0=h.mean()
    def pz(i,j):
        Q=q[i:j].copy();p=P[i:j].copy();R=[gira(Q[k],p[k:k+1],-h0) for k in range(j-i)];return np.array([r[0] for r in R]),np.array([r[1][0] for r in R])
    Q,p=pz(a,a+T);m=min(fade,a-1);Qa,pa=pz(a-m,a);d=p[-1]+(p[-1]-p[-2])-p[0]
    p=p-np.linspace(0,1,T)[:,None]*(d*[1,0,1]);off=(pa[-1]+(pa[-1]-pa[-2])-p[0])*[1,0,1]
    for k in range(m):
        w=(k+1)/(m+1);w=w*w*(3-2*w);Q[T-m+k]=slerp(Q[T-m+k],Qa[k],w);p[T-m+k,1]=p[T-m+k,1]*(1-w)+pa[k,1]*w
    p[:,[0,2]]-=p[:,[0,2]].mean(0);Q=np.concatenate([Q,Q[:1]]);p=np.concatenate([p,p[:1]])
    for i in range(1,len(Q)):Q[i]=np.where((Q[i]*Q[i-1]).sum(-1,keepdims=True)<0,-Q[i],Q[i])
    S=np.arange(len(Q))*c.dt;print(f,'da',a,'giro',T,'s',round(T*c.dt,2),'errore',round(float(e),4),'deriva',d.round(2),'strada',np.ptp(p,axis=0).round(2),'verso',np.degrees(h-h0).round()[::12]);return (S,Q,p),c.names
C={};C['ballo'],N=giro('143_34',10,178,100,165);C['twist'],N=giro('141_12',24,130,60,104);C['assolo'],N=giro('93_03',14,104,38,46)
glb('/tmp/cmu/spogliatoio.glb',C,N)
