"""Bambini 3462: teste per eta', forme, capelli e pelli -> /tmp/lab/pieno.npz + json per lo snellimento (snellisci.mjs), poi impacca.py"""
import json
from capelli import *
ETA=[3,5,7,10,13]
EX={'mouth/mouth-angles-up':.25,'cheek/l-cheek-volume-incr':.2,'cheek/r-cheek-volume-incr':.2,'eyes/l-eye-scale-incr':.22,'eyes/r-eye-scale-incr':.22,'eyebrows/eyebrows-trans-up':.35,'mouth/mouth-scale-horiz-incr':.15}
b7=corpo(7,.7,(1,0,0),extra=EX)
def quote(Q):
    e=Q[13606:13614].mean(0);cim=Q[:13380,1].max();return cim
# il mento: il punto piu' avanti e basso del viso sulla linea di mezzo
T0u=np.unique(T0);mid=T0u[(np.abs(P7[T0u,0])<.02*alt)&(P7[T0u,1]<le[1]-.25*alt)&(P7[T0u,2]>C[2]+.2*alt)&(P7[T0u,1]>le[1]-.62*alt)]
lab152=mid[np.argmin(np.hypot(P7[mid,1]-(le[1]-.40*alt),0))]
# mento = vertice della riga di mezzo piu' vicino al punto 152 del viso
im,_=campi();x,y=L[152].astype(int)
d2=np.hypot(xy[mid,0]-L[152,0],xy[mid,1]-L[152,1]);kM=mid[d2.argmin()]
print('mento',P7[kM],'alt',alt,'cima',top)
def nor(Q):
    m=Q[kM,1];h=quote(Q)-m;zc=np.mean([Q[T0u][Q[T0u,1]>m][:,2].min(),Q[T0u][Q[T0u,1]>m][:,2].max()]);return m,h,zc
def N_(Q,ref):m,h,zc=ref;return np.stack([Q[:,0]/h,(Q[:,1]-m)/h,(Q[:,2]-zc)/h],1)
def corpoN(*a,ref=None,**k):Q=corpo(*a,**k);return N_(Q,ref or nor(Q))
R7=nor(b7);A7=N_(b7,R7)
# facce: testa e collo fino a 0,42 sotto il mento
keep=(A7[T][:,:,1].min(1)>-.42);Tk=T[keep]
def collo(q):
    """sotto il mento il collo scende dritto e un po' stretto: sotto la maglia non buca"""
    q=q.copy();y=q[:,1];w=np.clip((-.10-y)/.14,0,1);w=w*w*(3-2*w);r=np.hypot(q[:,0],q[:,2]+.10);m=np.where(r>.235,.235/np.maximum(r,1e-6),1);m=1+(m-1)*w;q[:,0]*=m;q[:,2]=-.10+(q[:,2]+.10)*m;return q
pos=[collo(corpoN(a,.7,(1,0,0),extra=EX)) for a in ETA];base=collo(A7)
forme={'af':dict(etnia=(0,1,0)),'as':dict(etnia=(0,0,1)),'fe':dict(maschio=0.)}
def delta(**k):
    ms=k.pop('maschio',.7);et=k.pop('etnia',(1,0,0));ex=dict(EX);ex.update(k.pop('extra',{}));return collo(corpoN(7,ms,et,extra=ex))-base
M={n:delta(**k) for n,k in forme.items()}
M['ri']=delta(extra={'mouth/mouth-angles-up':1.0,'mouth/mouth-scale-horiz-incr':.55,'cheek/l-cheek-volume-incr':.55,'cheek/r-cheek-volume-incr':.55,'cheek/l-cheek-trans-up':.5,'cheek/r-cheek-trans-up':.5,'eyes/l-eye-height2-decr':.35,'eyes/r-eye-height2-decr':.35} if 0 else {'mouth/mouth-angles-up':.95,'mouth/mouth-scale-horiz-incr':.5,'cheek/l-cheek-volume-incr':.5,'cheek/r-cheek-volume-incr':.5})
def prova(d):
    try:return delta(extra=d)
    except FileNotFoundError as e:print('manca',e);return np.zeros_like(base)
M['oc']=prova({'expression/units/caucasian/eye-left-closure':1.,'expression/units/caucasian/eye-right-closure':1.});M['na']=prova({'nose/nose-scale-horiz-incr':.8,'nose/nose-volume-incr':.4});M['nl']=prova({'nose/nose-scale-horiz-decr':.7,'chin/chin-width-decr':.6});M['gu']=prova({'cheek/l-cheek-volume-incr':1.,'cheek/r-cheek-volume-incr':1.,'chin/chin-width-incr':.5})
# la bocca ha un taglio aperto: un ventaglio scuro lo chiude da dietro
ec={}
for t_ in Tk:
    for i,j in((0,1),(1,2),(2,0)):
        e=(t_[i],t_[j]);k=(min(e),max(e));ec.setdefault(k,[]).append(e)
bo=[v[0] for v in ec.values() if len(v)==1];ym=A7[[a for a,b in bo]];bo=[e for e in bo if abs(A7[e[0],0])<.22 and .06<A7[e[0],1]<.40 and A7[e[0],2]>.15]
bv=sorted({v for e in bo for v in e});print('orlo bocca',len(bo),A7[bv].mean(0));n0=len(P);per=[*pos,base,*M.values()]
def con(x,giu=.03):c_=x[bv].mean(0);c_[2]-=giu;return np.vstack([x,c_])
pos=[con(p) for p in pos];base=con(base);M={k:con(v,0) for k,v in M.items()};b7=np.vstack([b7,b7[bv].mean(0)]);P=np.vstack([P,P[bv].mean(0)]);uc=UV[bv].mean(0);UV=np.vstack([UV,uc])
Tk=np.concatenate([Tk,np.array([[e[1],e[0],n0] for e in bo])])
U=UV;cav=np.ptp(U[Tk][:,:,0],1)>.5;n1=len(P);Tq=Tk.copy();m_=U[Tk][:,:,0]<.5;Tq[cav]=np.where(m_[cav],Tk[cav]+n1,Tk[cav]);us,inv=np.unique(Tq,return_inverse=True);inv=inv.reshape(-1,3);U2=np.concatenate([U,U+[1,0]])[us];us=us%n1
Nr=normali(b7,Tk)[us]
np.savez('pieno.npz',pos=np.array([p[us] for p in pos]),M=np.array([M[k][us] for k in M]),nor=Nr,uv=U2,idx=inv,nomi=list(M),us=us)
json.dump(dict(pos=(base[us]*1.).round(6).reshape(-1).tolist(),nor=Nr.round(4).reshape(-1).tolist(),uv=U2.round(5).reshape(-1).tolist(),idx=inv.reshape(-1).tolist()),open('pieno.json','w'))
# capelli: nati sulla testa P7, portati sulla base in misure normali
D7=(b7[:len(P7)]-P7);kt=cKDTree(P7[T0u]*CM);H={}
def su_base(p):
    d,i=kt.query(p,k=6);w=1/(d+.3);w/=w.sum(1,keepdims=True);q=p/CM+(D7[T0u[i]]*w[...,None]).sum(1);return N_(q,R7)
cal=calotta();calb=calotta(na=24,ne=5)
sys_st=sys.argv[1].split(',') if len(sys.argv)>1 else ['corti','mossi','ricci','coda','ciuffo','caschetto']
for st0 in sys_st:
    for bb in (0,1):
        RADO[0]=4 if bb else 0;ca=calb if bb else cal;p,nn,u,c,tt=stile(st0);st=st0+('B' if bb else '');nk=len(ca[0]);H[st]=dict(p=np.concatenate([su_base(ca[0]),su_base(p)]),n=np.concatenate([ca[1],nn]),u=np.concatenate([ca[2],u]),c=np.concatenate([ca[3],c]),a=np.concatenate([ca[4],np.ones(len(p))]),t=np.concatenate([ca[5],tt+nk]),nk=nk);print(st,len(H[st]['p']),len(H[st]['t']))
np.savez('capelli.npz',**{f'{s}_{k}':v for s,h in H.items() for k,v in h.items()})
t,al=atlante();cv2.imwrite('l_cap.png',np.dstack([t*255]*3+[al*255]))
