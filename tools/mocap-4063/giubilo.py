# maglia tolta: corsa vera (CMU 16_35, corpo intero) e poi i saltelli di gioia della 142_09 fino a fermarsi. La strada si raddrizza e prende una curva dolce
from cuoci import *
from innesto import ciclo
def sm(x,s):
    r=int(4*s);k=np.exp(-.5*(np.arange(-r,r+1)/s)**2);k/=k.sum();return np.convolve(np.pad(x,r,mode='edge'),k,'valid')
s=lambda x,a,b:(lambda u:u*u*(3-2*u))(min(1,max(0,(x-a)/(b-a))))
c=leggi('bvh/142_09.bvh');dt=c.dt;P=c.p;nj=len(c.names)
q=c.q[:,0];hb=np.unwrap(np.arctan2(2*(q[:,0]*q[:,2]+q[:,3]*q[:,1]),1-2*(q[:,0]**2+q[:,1]**2)));vx=sm(np.gradient(P[:,0]),3);vz=sm(np.gradient(P[:,2]),3);sp=np.hypot(vx,vz);hv=np.unwrap(np.arctan2(vx,vz));hv+=2*np.pi*np.round((hb-hv)[480]/2/np.pi)
lo=np.minimum(c.h['ball_l'][:,1],c.h['ball_r'][:,1])+P[:,1];env=np.array([lo[max(0,i-7):i+8].min() for i in range(len(lo))]);Y=P[:,1]-sm(env,3)
print('verso bacino',np.degrees(hb[456:640:8]-hb[480]).round().tolist());print('verso salto',np.degrees(hb[44:96:4]-hb[54]).round().tolist());print('verso strada',np.degrees(hv[456:640:8]-hb[480]).round().tolist())
Hs=sm(hb,7)
def dritto(a,b): # fotogrammi col verso medio tolto e i passi nello stesso sistema
    Q=[];D=[];
    for i in range(a,b):
        g,_=gira(c.q[i],np.zeros((nj,3)),-Hs[i]);Q.append(g);d=(P[min(i+1,len(P)-1)]-P[i])*[1,0,1];_,d=gira(c.q[i][:1],d[None],-Hs[i]);D.append(d[0])
    return np.array(Q),np.array(D),Y[a:b]
CQ,CY,CV,CT=ciclo();PASSO=.90;NR=int(round(3.7/dt)+4);pz=[]
fa=0.;Q=[];D=[];YY=[]
for i in range(NR):
    k=int(fa)%CT;u=fa-int(fa);Q.append(slerp(CQ[k],CQ[(k+1)%CT],u));D.append([0,0,CV*PASSO]);YY.append(CY[k]*(1-u)+CY[(k+1)%CT]*u);fa+=PASSO
def attacca(Q,D,YY,seg,n=9,cerca=14):
    """sfuma sul punto in cui le gambe somigliano di piu'"""
    a,b=seg;j=[c.names.index(k) for k in('thigh_l','calf_l','thigh_r','calf_r')];best=(9,0,0)
    for da in range(0,cerca):
        qs,_,_=dritto(a+da,a+da+n)
        for tg in range(0,cerca):
            L=len(Q)-tg;e=sum((1-abs((Q[L-n+k][j]*qs[k][j]).sum(-1))).mean() for k in range(0,n,2))
            if e<best[0]:best=(e,da,tg)
    e,da,tg=best;print('attacco',seg,'errore',round(float(e),3),'da',da,'taglio',tg)
    if tg:Q,D,YY=Q[:-tg],D[:-tg],YY[:-tg]
    q2,d2,y2=dritto(a+da,b)
    for k in range(n):
        w=s(k+.5,0,n);t=len(Q)-n+k;q2[k]=slerp(Q[t],q2[k],w);d2[k]=np.array(D[t])*(1-w)+d2[k]*w;y2[k]=YY[t]*(1-w)+y2[k]*w
    return Q[:-n]+list(q2),D[:-n]+list(d2),YY[:-n]+list(y2)
Q,D,YY=attacca(Q,D,YY,(478,534),cerca=12);Q,D,YY=attacca(Q,D,YY,(50,84),cerca=8);i1=len(Q);Q,D,YY=attacca(Q,D,YY,(590,627),cerca=8)
n=len(Q);print('fotogrammi',n,'secondi',round(n*dt,2),'saltelli da',round((NR*dt),2),'fine salti',round(i1*dt,2))
# curva: si gira piano verso la camera
he=np.array([np.radians(38)*s(i*dt,1.6,5.4)-np.radians(8)*np.sin(np.pi*min(1,i*dt/2.2)) for i in range(n)]);N=np.zeros((n,3))
for i in range(n):
    Q[i],_=gira(Q[i],np.zeros((nj,3)),he[i]);N[i,1]=YY[i]
    if i+1<n:N[i+1,[0,2]]=(N[i]+gira(Q[i][:1],np.array(D[i])[None],he[i])[1][0])[[0,2]]
Q=np.array(Q)
for i in range(1,n):Q[i]=np.where((Q[i]*Q[i-1]).sum(-1,keepdims=True)<0,-Q[i],Q[i])
Q=liscia(Q,.7);Q/=np.linalg.norm(Q,axis=-1,keepdims=True);N=liscia(N,.7);N[:,[0,2]]-=N[0,[0,2]]
S,q,p,T=tempo(Q,N,dt,lambda t:1.0);print('durata',S[-1],'strada',N[::15][:,[0,2]].round(1).tolist())
glb('/tmp/cmu/mocap-giubilo.glb',{'giubilo':(S,q,p)},c.names)
