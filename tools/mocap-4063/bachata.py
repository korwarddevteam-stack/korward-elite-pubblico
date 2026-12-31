# bachata: tre passi di corsa, la frenata della 142_09 e poi il ballo di coppia della 55_02 (lambada), con la presa della dama che non c'e'
from cuoci import *
from innesto import ciclo
def sm(x,s):
    r=int(4*s);k=np.exp(-.5*(np.arange(-r,r+1)/s)**2);k/=k.sum();return np.convolve(np.pad(x,r,mode='edge'),k,'valid')
s=lambda x,a,b:(lambda u:u*u*(3-2*u))(min(1,max(0,(x-a)/(b-a))))
def prendi(f,rif):
    global c,dt,P,nj,Y,Hs
    c=leggi(f'bvh/{f}.bvh');dt=c.dt;P=c.p;nj=len(c.names)
    q=c.q[:,0];hb=np.unwrap(np.arctan2(2*(q[:,0]*q[:,2]+q[:,3]*q[:,1]),1-2*(q[:,0]**2+q[:,1]**2)));vx=sm(np.gradient(P[:,0]),3);vz=sm(np.gradient(P[:,2]),3);sp=np.hypot(vx,vz);hv=np.unwrap(np.arctan2(vx,vz));hv+=2*np.pi*np.round((hb-hv)[rif]/2/np.pi)
    lo=np.minimum(c.h['ball_l'][:,1],c.h['ball_r'][:,1])+P[:,1];env=np.array([lo[max(0,i-7):i+8].min() for i in range(len(lo))]);Y=P[:,1]-sm(env,3)
    Hs=sm(hb,7)
def dritto(a,b): # fotogrammi col verso medio tolto e i passi nello stesso sistema
    Q=[];D=[];
    for i in range(a,b):
        g,_=gira(c.q[i],np.zeros((nj,3)),-Hs[i]);Q.append(g);d=(P[min(i+1,len(P)-1)]-P[i])*[1,0,1];_,d=gira(c.q[i][:1],d[None],-Hs[i]);D.append(d[0])
    return np.array(Q),np.array(D),Y[a:b]
prendi('142_09',600)
CQ,CY,CV,CT=ciclo();PASSO=.86;NR=int(round(.75/dt));fa=0.;Q=[];D=[];YY=[]
for i in range(NR+14):
    k=int(fa)%CT;u=fa-int(fa);Q.append(slerp(CQ[k],CQ[(k+1)%CT],u));D.append([0,0,CV*PASSO]);YY.append(CY[k]*(1-u)+CY[(k+1)%CT]*u);fa+=PASSO
def attacca(Q,D,YY,seg,n=9,cerca=14,tagli=None):
    """sfuma sul punto in cui le gambe somigliano di piu'"""
    a,b=seg;j=[c.names.index(k) for k in('thigh_l','calf_l','thigh_r','calf_r')];best=(9,0,0)
    for da in range(0,cerca):
        qs,_,_=dritto(a+da,a+da+n)
        for tg in range(0,tagli or cerca):
            L=len(Q)-tg;e=sum((1-abs((Q[L-n+k][j]*qs[k][j]).sum(-1))).mean() for k in range(0,n,2))
            if e<best[0]:best=(e,da,tg)
    e,da,tg=best;print('attacco',seg,'errore',round(float(e),3),'da',da,'taglio',tg)
    if tg:Q,D,YY=Q[:-tg],D[:-tg],YY[:-tg]
    q2,d2,y2=dritto(a+da,b)
    for k in range(n):
        w=s(k+.5,0,n);t=len(Q)-n+k;q2[k]=slerp(Q[t],q2[k],w);d2[k]=np.array(D[t])*(1-w)+d2[k]*w;y2[k]=YY[t]*(1-w)+y2[k]*w
    return Q[:-n]+list(q2),D[:-n]+list(d2),YY[:-n]+list(y2)
Q,D,YY=attacca(Q,D,YY,(576,612),cerca=20,tagli=24)
Q,D,YY=Q[12:],D[12:],YY[12:]
prendi('55_02',300)
Hs=Hs*0;i1=len(Q);Q,D,YY=attacca(Q,D,YY,(130,420),n=10,cerca=12)
n=len(Q);print('fotogrammi',n,'ballo da',round(i1*dt,2));N=np.zeros((n,3))
for i in range(n):
    N[i,1]=YY[i]
    if i+1<n:N[i+1,[0,2]]=(N[i]+D[i])[[0,2]]
Q=np.array(Q)
for i in range(1,n):Q[i]=np.where((Q[i]*Q[i-1]).sum(-1,keepdims=True)<0,-Q[i],Q[i])
# la presa si apre (la dama non c'e': la mano non sale davanti al viso) e lo sguardo scende dai fari ai tifosi
for i in range(n):
    w=s(i,i1-4,i1+12)
    wt=s(i,14,26) # lo sguardo scende gia' in frenata
    for k,ax,g in (('upperarm_l',2,-38),('lowerarm_l',2,-40),('hand_l',2,-40),('head',0,11),('neck_01',0,6)):
        t=np.radians(g*(wt if k in('head','neck_01') else w))/2;r=np.zeros(4);r[ax]=np.sin(t);r[3]=np.cos(t);j=c.names.index(k);Q[i,j]=mulq(r[None],Q[i,j][None])[0]
# il piede che porta il peso durante la frenata resta dov'e': la strada del bacino viene da lui
def ruota(q,v):
    u=q[...,:3];w=q[...,3:];t=2*np.cross(u,v);return v+w*t+np.cross(u,t)
def piede(L):
    J=['pelvis','thigh_'+L,'calf_'+L,'foot_'+L,'ball_'+L];h=[c.h[k][0]*(k!='pelvis') for k in J];return sum(ruota(Q[:,c.names.index(J[k])],np.broadcast_to(h[k+1]-h[k],(n,3))) for k in range(4))
F=[piede('l'),piede('r')];M=N.copy();da,a_=int(.36/dt),int(1.6/dt);giu=min(f[i1:,1].min() for f in F)
for i in range(1,n):
    d=(N[i]-N[i-1])*[1,0,1];k=min((0,1),key=lambda k:F[k][i,1]+F[k][i-1,1]);f=F[k][i]-F[k][i-1];peso=s(i,da,da+3)*(1-s(i,a_,a_+8))*(1-s(F[k][i,1]+N[i,1]-min(F[0][i,1]+N[i,1],F[1][i,1]+N[i,1]),.05,.1))
    alto=F[k][i,1]+N[i,1];peso*=1-s(alto,.12,.22);M[i,[0,2]]=M[i-1,[0,2]]+(d*(1-peso)-f*peso)[[0,2]]
    if da-3<i<a_ and i%2==0:print(i,round(i*dt,2),'k',k,'alto',round(float(alto),2),'peso',round(float(peso),2),'d',d[[0,2]].round(3),'f',f[[0,2]].round(3))
V=np.diff(M[:,[0,2]],axis=0);V[da:a_,1]=np.maximum(V[da:a_,1],0);W=liscia(V,.6);w_=np.array([s(i,da-2,da+2)*(1-s(i,a_+4,a_+10)) for i in range(n-1)])[:,None];V=V*(1-w_)+W*w_;N[1:,[0,2]]=N[0,[0,2]]+np.cumsum(V,0)
Q=liscia(Q,.7);Q/=np.linalg.norm(Q,axis=-1,keepdims=True);N=liscia(N,.7);N[:,[0,2]]-=N[0,[0,2]]
S,q,p,T=tempo(Q,N,dt,lambda t:1.0+.15*s(t,1.0,1.6)+.22*s(t,.7,.95)*(1-s(t,1.4,1.75)));print('durata',S[-1],'strada',N[::20][:,[0,2]].round(1).tolist())
glb('/tmp/cmu/mocap-bachata.glb',{'bachata':(S,q,p)},c.names)
