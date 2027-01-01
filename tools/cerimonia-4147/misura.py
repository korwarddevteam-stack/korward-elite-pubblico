# quanto si avvicinano mani, piume, testa e gambe lungo tutta la ripresa (metri)
import sys,pickle,numpy as np
from scipy.spatial import cKDTree
d=pickle.load(open(sys.argv[1],'rb'));Q,B,P,pa,N=d['Q'],d['B'],d['P'],d['pa'],d['nomi'];F=len(Q);X=np.zeros((F,len(pa),3));ix=N.index
for k,p in enumerate(pa):X[:,k]=B if p is None else X[:,p]+np.einsum('fab,b->fa',Q[:,p],P[k]-P[p])
def sk(g,i,f):
    v,b,w=g['v'][i],g['b'][i],g['w'][i];return sum(w[:,a:a+1]*(np.einsum('vab,vb->va',Q[f][b[:,a]],v-P[b[:,a]])+X[f][b[:,a]]) for a in range(4))
pe,pn,ca,st=(d['prim'][k] for k in('pelle','penne','capelli','stoffa'));dom=lambda g:g['b'][np.arange(len(g['b'])),g['w'].argmax(1)]
dp,dn,dst=dom(pe),dom(pn),dom(st);rb=np.array([[a/6,b/6,1-(a+b)/6] for a in range(7) for b in range(7-a)])
fan=[ix(n) for n in N if n[:4] in('vent','penT') or n[:3]=='gon']
T=pn['t'][np.isin(dn[pn['t'][:,1]],fan)];gT=dn[T[:,1]]
res={}
def mett(k,f,x,q=None):
    res.setdefault(k,[]).append((x,f))
for f in range(0,F,3):
    vp=sk(pn,np.arange(len(pn['v'])),f);S=np.einsum('rk,tka->tra',rb,vp[T]);vs=sk(pe,np.arange(len(pe['v'])),f);vt=sk(st,np.arange(len(st['v'])),f);vc=sk(ca,np.arange(len(ca['v'])),f)
    for s in 'LR':
        m=vs[dp==ix(s+'hand')];a=vs[np.isin(dp,[ix(s+'fore')])];tm=cKDTree(m);ta=cKDTree(a)
        for nm,pre in(('testa','penT'),('ventaglio','vent'),('gonna','gon')):
            G=S[np.isin(gT,[ix(n) for n in N if n.startswith(pre)])].reshape(-1,3);mett(f'mano {s} - piume {nm}',f,tm.query(G)[0].min());mett(f'avambraccio {s} - piume {nm}',f,ta.query(G)[0].min())
        te=np.concatenate([vs[dp==ix('head')],vc]);mett(f'mano {s} - testa',f,tm.query(te)[0].min())
        tr=vt[np.isin(dst,[ix(n) for n in('pelvis','spine','spine1','spine2')])];mett(f'mano {s} - busto',f,tm.query(tr)[0].min())
        mett(f'coscia {s} - gonna',f,cKDTree(vs[dp==ix(s+'thigh')]).query(S[np.isin(gT,[ix(n) for n in N if n.startswith('gon')])].reshape(-1,3))[0].min())
    mett('mano - mano',f,cKDTree(vs[dp==ix('Lhand')]).query(vs[dp==ix('Rhand')])[0].min())
    g=lambda s:vs[np.isin(dp,[ix(s+'calf'),ix(s+'foot'),ix(s+'toe')])];mett('gamba - gamba',f,cKDTree(g('L')).query(g('R'))[0].min())
for k,v in res.items():
    v=np.array(v);b=v[v[:,0]<.02];print(f'{k:34s} min {v[:,0].min():.3f} al fotogramma {int(v[v[:,0].argmin(),1])}  sotto 2 cm: {len(b)}/{len(v)}',[int(x) for x in b[:,1]][:14])
