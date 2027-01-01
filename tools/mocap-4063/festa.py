# feste nello spogliatoio (giro 4135): riprese lunghe, mai ripetute, di persone che saltano ed esultano. «salti» = 49_03 intera (gambe e braccia);
# «braccio1/2» = «salti» dal quinto secondo col solo braccio esterno di chi esulta (gli altri due si abbracciano)
# «gioia1/2» = le stesse gambe sotto il busto e le braccia di due giocatori di football che esultano (33_02, 34_02), senza i loro giri per la stanza
from cuoci import *
from spog import gl
GAMBE=('pelvis','thigh_l','calf_l','foot_l','ball_l','thigh_r','calf_r','foot_r','ball_r')
def presa(f,a,b,ls=.03,fps=30,fisso=False):
    """a,b in secondi; fisso = toglie il giro del corpo a ogni istante (serve solo al busto)"""
    c=leggi(f'bvh/{f}.bvh',1);q=c.q.copy()
    for i in range(1,len(q)):q[i]=np.where((q[i]*q[i-1]).sum(-1,keepdims=True)<0,-q[i],q[i])
    s=ls/c.dt;q=gl(q,s);q/=np.linalg.norm(q,axis=-1,keepdims=True);P=gl(c.p,s);a,b=round(a/c.dt),min(len(q)-1,round(b/c.dt))
    j=c.names.index('spine_02') if fisso else 0;w=q[:,j];h=np.unwrap(np.arctan2(2*(w[:,0]*w[:,2]+w[:,3]*w[:,1]),1-2*(w[:,0]**2+w[:,1]**2)))
    if fisso:h=gl(h[:,None],.35/c.dt)[:,0]
    else:h=np.full(len(q),h[a:b+1].mean())
    R=np.stack([gira(q[i],P[i:i+1],-h[i])[0] for i in range(a,b+1)]);p=np.stack([gira(q[i],P[i:i+1],-h[i])[1][0] for i in range(a,b+1)]);p=p-p.mean(0)*[1,0,1]
    N=int((b-a)*c.dt*fps);x=np.linspace(0,len(R)-1,N+1);i=np.minimum(x.astype(int),len(R)-2);g=x-i
    return np.arange(N+1)/fps,slerp(R[i],R[i+1],g[:,None,None]),p[i]*(1-g[:,None])+p[i+1]*g[:,None],c.names
def coppia(f1,f2,b,ls=.025,fps=30):
    # due persone riprese insieme: ognuna guarda +z, l'origine e' il punto fra le due al momento piu' vicino
    c=[leggi(f'bvh/{f}.bvh',1) for f in (f1,f2)];O=[x.p*x.leg for x in c];a=round(.1/c[0].dt);i=a+np.argmin(np.linalg.norm((O[0]-O[1])[a:,[0,2]],axis=1));M=(O[0][i]+O[1][i])/2;R=[]
    for k in (0,1):
        d=O[1-k][i]-O[k][i];h=np.arctan2(d[0],d[2]);x=c[k];q=x.q.copy()
        for j in range(1,len(q)):q[j]=np.where((q[j]*q[j-1]).sum(-1,keepdims=True)<0,-q[j],q[j])
        s=ls/x.dt;q=gl(q[a:],s);q/=np.linalg.norm(q,axis=-1,keepdims=True);P=gl((x.p-[M[0]/x.leg,0,M[2]/x.leg])[a:],s);n=int(min(b,(len(q)-1)*x.dt)*fps);y=np.arange(n+1)/fps/x.dt;j=np.minimum(y.astype(int),len(q)-2);g=y-j
        r=np.stack([gira(q[t],P[t:t+1],-h)[0] for t in range(len(q))]);p=np.stack([gira(q[t],P[t:t+1],-h)[1][0] for t in range(len(q))])
        R.append((np.arange(n+1)/fps,slerp(r[j],r[j+1],g[:,None,None]),p[j]*(1-g[:,None])+p[j+1]*g[:,None]))
    return R
def braccio(g,b,da,l):
    S,Q,P,N=g;q=b[1];n=min(len(Q)-da,len(q));R=Q[da:da+n].copy()
    for k in ('clavicle_','upperarm_','lowerarm_','hand_'):
        if k+l in N:R[:,N.index(k+l)]=q[:n,N.index(k+l)]
    return S[:n],R,P[da:da+n]
def innesta(g,b,da):
    S,Q,P,N=g;_,q,_,_=b;n=min(len(Q)-da,len(q));R=q[:n].copy()
    for k in GAMBE:R[:,N.index(k)]=Q[da:da+n,N.index(k)]
    k=N.index('spine_01');R[:,k]=slerp(Q[da:da+n,k],q[:n,k],.5);return S[:n],R,P[da:da+n]
if __name__=='__main__':
    s=presa('49_03',.9,12.5);N=s[3];C=dict(salti=s[:3],gioia1=innesta(s,presa('33_02',2.4,10.6,fisso=True),8),gioia2=innesta(s,presa('34_02',.15,9.5,fisso=True),60))
    C.update(braccio1=braccio(s,presa('33_02',.25,10.6,fisso=True),150,'l'),braccio2=braccio(s,presa('34_02',1.2,9.9,fisso=True),150,'r'))
    C['stretta1'],C['stretta2']=coppia('18_01','19_01',2.2)
    for k,(S,Q,P) in C.items():print(k,'s',S[-1].round(1),'strada',np.ptp(P,axis=0).round(2),'gradi/s',(2*np.degrees(np.arccos(np.clip(abs((Q[1:]*Q[:-1]).sum(-1)),0,1)))*30).max(0).round().astype(int))
    glb('/tmp/cmu/spogliatoio.glb',C,N)
