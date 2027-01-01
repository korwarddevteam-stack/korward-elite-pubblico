# cerca, fotogramma per fotogramma, il minimo giro della spalla che tiene mano e avambraccio lontani da piume, testa e busto
import sys,pickle,numpy as np
from scipy.spatial import cKDTree
from concurrent.futures import ProcessPoolExecutor
LAV=sys.argv[1];d=pickle.load(open(LAV+'/ballerina.pkl','rb'));Q,B,P,pa,N=d['Q'],d['B'],d['P'],d['pa'],d['nomi'];F=len(Q);X=np.zeros((F,len(pa),3));ix=N.index
for k,p in enumerate(pa):X[:,k]=B if p is None else X[:,p]+np.einsum('fab,b->fa',Q[:,p],P[k]-P[p])
def sk(g,f):
    v,b,w=g['v'],g['b'],g['w'];return sum(w[:,a:a+1]*(np.einsum('vab,vb->va',Q[f][b[:,a]],v-P[b[:,a]])+X[f][b[:,a]]) for a in range(4))
pe,pn,ca,st=(d['prim'][k] for k in('pelle','penne','capelli','stoffa'));dom=lambda g:g['b'][np.arange(len(g['b'])),g['w'].argmax(1)];dp,dn,ds=dom(pe),dom(pn),dom(st)
rb=np.array([[a/6,b/6,1-(a+b)/6] for a in range(7) for b in range(7-a)]);T=pn['t'][np.isin(dn[pn['t'][:,1]],[i for i,n in enumerate(N) if n[:4] in('vent','penT') or n[:3]=='gon'])]
MARG=.035
def uno(f):
    O=np.concatenate([np.einsum('rk,tka->tra',rb,sk(pn,f)[T]).reshape(-1,3),sk(ca,f),sk(st,f)[np.isin(ds,[ix(n) for n in('pelvis','spine','spine1')])]]);vs=sk(pe,f);O=np.concatenate([O,vs[dp==ix('head')]]);t=cKDTree(O);r=[]
    for s in 'LR':
        m=np.concatenate([vs[dp==ix(s+'hand')],vs[dp==ix(s+'fore')][::2]]);o=X[f,ix(s+'up')];z=Q[f,ix('spine2')]@np.array([0,0,1.]);K=np.array([[0,-z[2],z[1]],[z[2],0,-z[0]],[-z[1],z[0],0]]);best=None
        for a in np.radians([0,1.5,-1.5,3,-3,4.5,-4.5,6,-6,8,-8,10,-10,12,-12,15,-15,18,-18,22,-22]):
            R=np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K;q=t.query((m-o)@R.T+o,distance_upper_bound=.2)[0].min()
            if best is None or q>best[0]+1e-3:best=(q,a)
            if q>=MARG:best=(q,a);break
        r.append((best[1],best[0]))
    return r
if __name__=='__main__':
    with ProcessPoolExecutor() as e:r=np.array(list(e.map(uno,range(0,F,2),chunksize=8)))
    a=np.zeros((F,2));g=np.arange(0,F,2)
    for s in range(2):a[:,s]=np.interp(np.arange(F),g,r[:,s,0])
    print('da correggere',[(int(f),'LR'[s],round(np.degrees(r[i,s,0]),1),round(r[i,s,1],3)) for s in range(2) for i,f in enumerate(g) if r[i,s,0]!=0])
    # inviluppo: tiene il massimo (col segno) in +-5 fotogrammi, poi lo ammorbidisce
    o=np.zeros_like(a)
    for s in range(2):
        for f in range(F):w=a[(f+np.arange(-6,7))%F,s];o[f,s]=w[np.abs(w).argmax()]
    k=np.exp(-.5*(np.arange(-12,13)/4.5)**2);k/=k.sum();o=sum(k[j]*np.roll(o,j-12,0) for j in range(25));pr=LAV+'/braccia.npy'
    if len(sys.argv)>2:o=o+np.load(pr)
    np.save(pr,o)
