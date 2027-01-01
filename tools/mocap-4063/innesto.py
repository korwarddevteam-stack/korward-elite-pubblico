# le gambe di una corsa vera (CMU 16_35) sotto il busto e le braccia dell'aeroplano: la 143_36 e' un trotto da stanza
from cuoci import *
def ciclo(f='bvh/16_35.bvh',J=('thigh_l','calf_l','thigh_r','calf_r'),da=None):
    c=leggi(f);n=len(c.q);P=c.p;j=[c.names.index(k) for k in J];best=(9,)
    for a in range(2,n-16):
        for T in range(17,29):
            if a+T+3>=n:continue
            e=sum((1-abs((c.q[a+k][j]*c.q[a+T+k][j]).sum(-1))).mean() for k in(-2,0,2))
            if e<best[0]:best=(e,a,T)
    e,a,T=best;vx,vz=P[a+T,0]-P[a,0],P[a+T,2]-P[a,2];h=np.arctan2(vx,vz)
    q=np.stack([gira(c.q[i:i+1],P[i:i+1],-h)[0][0] for i in range(n)]);y=P[:,1].copy();lo=np.minimum(c.h['ball_l'][:,1],c.h['ball_r'][:,1])+P[:,1]
    # chiusura del giro: gli ultimi fotogrammi sfumano su quelli prima dell'inizio
    Q=q[a:a+T].copy();Y=y[a:a+T]-lo[a:a+T].min();m=min(4,a)
    for k in range(m):
        w=(k+1)/(m+1);Q[T-m+k]=slerp(Q[T-m+k],q[a-m+k],w);Y[T-m+k]=Y[T-m+k]*(1-w)+(y[a-m+k]-lo[a:a+T].min())*w
    print('ciclo',a,T,'errore',round(e,4),'passo',round(float(np.hypot(vx,vz)),2));return Q,Y,float(np.hypot(vx,vz))/T,T
