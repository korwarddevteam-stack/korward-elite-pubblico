# 143_36: corsa ad aeroplano. Il soggetto gira in tondo in una stanza: le curve si aprono (KTH) e la corsa diventa una serpentina, l'inclinazione del busto resta la sua
from cuoci import *
KTH=float(sys.argv[1]) if len(sys.argv)>1 else .34
c=leggi('bvh/143_36.bvh');A,E=24,190
def sm(x,s):
    r=int(4*s);k=np.exp(-.5*(np.arange(-r,r+1)/s)**2);k/=k.sum();return np.convolve(np.pad(x,r,mode='edge'),k,'valid')
P=c.p;vx=sm(np.gradient(P[:,0]),3);vz=sm(np.gradient(P[:,2]),3);sp=np.hypot(vx,vz)
# verso della corsa dalla velocita'; da fermo dal bacino
f=np.array([0,0,1.]);q=c.q[:,0];fw=np.stack([2*(q[:,0]*q[:,2]+q[:,3]*q[:,1]),1-2*(q[:,0]**2+q[:,1]**2)],-1);hb=np.unwrap(np.arctan2(fw[:,0],fw[:,1]));hv=np.unwrap(np.arctan2(vx,vz))
hv+=2*np.pi*np.round((hb-hv)[40]/2/np.pi);w=np.clip((sp-.08)/.08,0,1);print('scarto bacino/corsa',np.round(np.degrees((hb-hv)[24:160:8])))
th=sm(np.where(np.arange(len(P))<158,hv,hb),4);th=th-th[A];print('verso',np.round(np.degrees(th[A:E:8])))
n=th*KTH;rot=n-th-0  # quanto si gira ogni fotogramma
th0=sm(np.where(np.arange(len(P))<158,hv,hb),4)[A];rot=rot-th0
Q=np.stack([gira(c.q[i:i+1],P[i:i+1],rot[i])[0][0] for i in range(len(P))]);d=np.gradient(P,axis=0);dd=np.stack([gira(c.q[i:i+1],d[i:i+1],rot[i])[1][0] for i in range(len(P))])
N=np.zeros_like(P);N[:,1]=P[:,1];N[1:,0]=np.cumsum((dd[1:,0]+dd[:-1,0])/2);N[1:,2]=np.cumsum((dd[1:,2]+dd[:-1,2])/2)
# quota: il piede piu' basso di ogni passo tocca terra (la posa a T, da cui viene la quota, e' piu' alta della corsa); i voli restano
lo=np.minimum(c.h['ball_l'][:,1],c.h['ball_r'][:,1])+P[:,1];env=np.array([lo[max(0,i-5):i+6].min() for i in range(len(lo))]);env=sm(env,3);print('quota tolta',env[A:E:12].round(2));N[:,1]-=env-0.0
s=lambda x,a,b:(lambda u:u*u*(3-2*u))(min(1,max(0,(x-a)/(b-a))))
stop=(166-A)*c.dt;r=lambda t:.92+.16*s(t,.3,1.0)-.75*s(t,stop,stop+.3)
from innesto import ciclo
CQ,CY,CV,CT=ciclo();PASSO=1.05;GB=[c.names.index(k) for k in c.names if k[:4] in('pelv','thig','calf','foot','ball')];FM,FF=150,163;N2=N.copy();fa=0.
for i in range(A,E):
    w=1-s(i,FM,FF);d=PASSO/r((i-A)*c.dt);y=np.array([0,np.sin(n[i]/2),0,np.cos(n[i]/2)]) if 0 else None
    k=int(fa)%CT;u=fa-int(fa);g=slerp(CQ[k],CQ[(k+1)%CT],u);he=n[i]-n[A];g,_=gira(g,np.zeros((len(g),3)),he)
    if w>0:
        for b in GB:Q[i,b]=slerp(Q[i,b],g[b],w)
        N2[i,1]=N[i,1]*(1-w)+w*(CY[k]*(1-u)+CY[(k+1)%CT]*u)
    if i+1<E:
        st=np.array([np.sin(he),0,np.cos(he)])*CV*d;dv=(N[i+1]-N[i])*[1,0,1];N2[i+1,[0,2]]=(N2[i]+st*w+dv*(1-w))[[0,2]]
    fa+=d
N=N2
Q=Q[A:E];N=N[A:E];
for i in range(1,len(Q)):Q[i]=np.where((Q[i]*Q[i-1]).sum(-1,keepdims=True)<0,-Q[i],Q[i])
Q=liscia(Q,.7);Q/=np.linalg.norm(Q,axis=-1,keepdims=True);N=liscia(N,.7);N[:,[0,2]]-=N[0,[0,2]]
S,q,p,T=tempo(Q,N,c.dt,r);k=lambda t:float(np.interp(t,np.arange(len(T))*c.dt,T));print('durata',S[-1],'fermo',k(stop),'strada',N[::12][:,[0,2]].round(1).tolist())
glb('/tmp/cmu/mocap-aereo.glb',{'aereo':(S,q,p)},c.names)
