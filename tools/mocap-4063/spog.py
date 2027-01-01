# balli dello spogliatoio, seconda stesura (Antonio 1/1 «sembrano schizofrenici»): ripresa piena a 120 fotogrammi al secondo, lisciata, portata a velocita' COSTANTE sul tempo della musica (120 battiti), un giro intero chiuso con una sfumatura lunga
from cuoci import *
BPM=120
def gl(x,s):
    r=int(4*s);k=np.exp(-.5*(np.arange(-r,r+1)/s)**2);k/=k.sum();y=np.pad(x,[(r,r)]+[(0,0)]*(x.ndim-1),mode='edge');return np.stack([np.tensordot(k,y[i:i+2*r+1],1) for i in range(len(x))])
def ballo(f,a,b,battiti,fade,ls,fps=60):
    """a,b = fotogrammi (a 120/s) di due istanti uguali del giro; fra loro «battiti» battiti; ls = lisciatura in secondi del ballo finito"""
    c=leggi(f'bvh/{f}.bvh',1);q=c.q.copy()
    for i in range(1,len(q)):q[i]=np.where((q[i]*q[i-1]).sum(-1,keepdims=True)<0,-q[i],q[i])
    T=b-a;D=battiti*60/BPM;v=T*c.dt/D;s=ls*v/c.dt;lo,hi=max(3,a-fade-60),min(len(q),b+fade+60)
    q=gl(q[lo:hi],s);q/=np.linalg.norm(q,axis=-1,keepdims=True);P=gl(c.p[lo:hi],s);a-=lo;b-=lo
    w0=q[a:b,0];h=np.unwrap(np.arctan2(2*(w0[:,0]*w0[:,2]+w0[:,3]*w0[:,1]),1-2*(w0[:,0]**2+w0[:,1]**2))).mean()
    Q=[];p=[]
    for i in range(len(q)):
        x,y=gira(q[i],P[i:i+1],-h);Q.append(x);p.append(y[0])
    Q=np.array(Q);p=np.array(p);d=(p[b]-p[a])*[1,0,1];n=np.arange(len(p));p=p-((n-a)/T)[:,None]*d
    # chiusura: gli ultimi «fade» prima di b vanno verso quelli prima di a
    R=Q[a:b+1].copy();r=p[a:b+1].copy()
    for k in range(fade+1):
        i=T-fade+k;w=k/fade;w=w*w*w*(w*(6*w-15)+10);R[i]=slerp(R[i],Q[a-fade+k],w);r[i]=r[i]*(1-w)+p[a-fade+k]*w
    r[:,[0,2]]-=r[:-1][:,[0,2]].mean(0)
    for i in range(1,len(R)):R[i]=np.where((R[i]*R[i-1]).sum(-1,keepdims=True)<0,-R[i],R[i])
    N=round(D*fps);S=np.arange(N+1)/fps;x=np.linspace(0,T,N+1);i=np.minimum(x.astype(int),T-1);g=x-i
    Qf=slerp(R[i],R[i+1],g[:,None,None]);pf=r[i]*(1-g[:,None])+r[i+1]*g[:,None];Qf[-1]=Qf[0]*np.sign((Qf[-1]*Qf[0]).sum(-1,keepdims=True));pf[-1]=pf[0]
    acc=2*np.degrees(np.arccos(np.clip(abs((Qf[1:]*Qf[:-1]).sum(-1)),0,1)))*fps
    print(f,'velocita',round(v,2),'durata',D,'deriva',d.round(2),'strada',np.ptp(pf,axis=0).round(2),'gradi/s max per osso',dict(zip(c.names,acc.max(0).round().astype(int))))
    return (S,Qf,pf),c.names
if __name__=='__main__':
    C={};C['ballo'],N=ballo('143_34',300,574,8,36,.035);C['assolo'],N=ballo('93_03',14*4+2,14*4+2+164,4,30,.045)
    glb('/tmp/cmu/spogliatoio.glb',C,N)
