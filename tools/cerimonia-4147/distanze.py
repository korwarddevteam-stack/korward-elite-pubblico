# distanza minima fra una ballerina e l'altra (piume comprese) in ogni stacco della scena: legge posti, stacchi e sfasamenti da src/16
import sys,re,json,pickle,numpy as np
from scipy.spatial import cKDTree
d=pickle.load(open(sys.argv[1],'rb'));S=open(sys.argv[2]).read();Q,B,P,pa=d['Q'],d['B'],d['P'],d['pa'];F=len(Q);X=np.zeros((F,len(pa),3))
for k,p in enumerate(pa):X[:,k]=B if p is None else X[:,p]+np.einsum('fab,b->fa',Q[:,p],P[k]-P[p])
PO=json.loads(re.search(r'POSTI4147=(\[\[.*?\]\]);',S)[1]);ST=[(float(a),float(b)) for a,b in re.findall(r'\{fine:([\d.]+),da:([\d.]+)',S)];ST[-1]=(14.6,ST[-1][1]);gr=[np.concatenate([d['prim'][k][c] for k in('pelle','penne')])[::3] for c in('v','b','w')]
def corpo(f):v,b,w=gr;return sum(w[:,a:a+1]*(np.einsum('vab,vb->va',Q[f][b[:,a]],v-P[b[:,a]])+X[f][b[:,a]]) for a in range(4))
C={};t0=0
for n,(fi,da) in enumerate(ST):
    m=(9,)
    for t in np.arange(t0,fi,.1):
        L=[]
        for i,c in enumerate(PO):
            p=0 if i==0 and n==1 else .72 if i==0 and n==3 else ((i*5)%7)*35/60*.55;f=int(round((da+p+t-t0)*30))%F
            if f not in C:C[f]=corpo(f)
            h=[1,.97,1.03,1.01,.98,1.02,.96][i%7];L.append(C[f]*[h*(-1 if i%2 else 1),h,h]+[c[0],0,c[1]])
        K=[cKDTree(x) for x in L]
        for i in range(len(L)):
            for j in range(i):
                if np.hypot(*(np.array(PO[i][:2])-PO[j][:2]))<4.3:
                    q=K[i].query(L[j],distance_upper_bound=1)[0].min();m=min(m,(round(float(q),3),round(float(t),2),i,j))
    print('stacco',n,'distanza minima (m, secondo, coppia)',m);t0=fi
