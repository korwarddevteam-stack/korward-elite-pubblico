import numpy as np,gzip,json,functools
D='/tmp/mh/an/anny/data/mpfb2/'
V=[];VT=[];F=[];FT=[];FG=[];g=''
for l in open(D+'3dobjs/base.obj'):
    s=l.split()
    if not s: continue
    if s[0]=='v':V.append([float(x) for x in s[1:4]])
    elif s[0]=='vt':VT.append([float(x) for x in s[1:3]])
    elif s[0]=='g':g=s[1]
    elif s[0]=='f':
        a=[p.split('/') for p in s[1:]];F.append([int(p[0])-1 for p in a]);FT.append([int(p[1])-1 for p in a]);FG.append(g)
V=np.array(V);VT=np.array(VT)
@functools.lru_cache(None)
def tgt(n):
    i=[];d=[]
    for l in gzip.open(D+'targets/'+n+'.target.gz','rt'):
        s=l.split()
        if len(s)==4 and s[0]!='#':i.append(int(s[0]));d.append([float(x) for x in s[1:]])
    return np.array(i,int),np.array(d).reshape(-1,3)
def add(P,n,w):
    if w:
        i,d=tgt(n);P[i]+=w*d
def corpo(anni,maschio=.5,etnia=(1,0,0),peso=.5,extra={}):
    """anni 1..25 · etnia=(caucasico,africano,asiatico)"""
    P=V.copy();eta={'baby':max(0,1-(anni-1)/9),'child':(anni-1)/9 if anni<=10 else max(0,1-(anni-10)/15),'young':max(0,(anni-10)/15)}
    for e,w in eta.items():
        for s,ws in (('male',maschio),('female',1-maschio)):
            for r,wr in zip(('caucasian','african','asian'),etnia):add(P,f'macrodetails/{r}-{s}-{e}',w*ws*wr)
            for q,wq in (('averageweight',1-abs(peso-.5)*2),('maxweight',max(0,peso-.5)*2),('minweight',max(0,.5-peso)*2)):add(P,f'macrodetails/universal-{s}-{e}-averagemuscle-{q}',w*ws*wq)
    for n,w in extra.items():add(P,n,w)
    return P
def raster(P2,z,T,W,H,attr):
    """P2 pixel xy, z grande=vicino; attr (n,k) per vertice"""
    img=np.zeros((H,W,attr.shape[1]));zb=np.full((H,W),-1e9);tid=np.full((H,W),-1)
    for k,(a,b,c) in enumerate(T):
        p=P2[[a,b,c]];x0,y0=np.maximum(0,np.floor(p.min(0))).astype(int);x1=min(W-1,int(p[:,0].max())+1);y1=min(H-1,int(p[:,1].max())+1)
        if x1<x0 or y1<y0:continue
        d=(p[1,1]-p[2,1])*(p[0,0]-p[2,0])+(p[2,0]-p[1,0])*(p[0,1]-p[2,1])
        if abs(d)<1e-9:continue
        X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));u=((p[1,1]-p[2,1])*(X-p[2,0])+(p[2,0]-p[1,0])*(Y-p[2,1]))/d;v=((p[2,1]-p[0,1])*(X-p[2,0])+(p[0,0]-p[2,0])*(Y-p[2,1]))/d;w=1-u-v
        m=(u>=-1e-4)&(v>=-1e-4)&(w>=-1e-4)
        if not m.any():continue
        Z=u*z[a]+v*z[b]+w*z[c];S=zb[y0:y1+1,x0:x1+1];m&=Z>S;S[m]=Z[m];tid[y0:y1+1,x0:x1+1][m]=k
        img[y0:y1+1,x0:x1+1][m]=(u[...,None]*attr[a]+v[...,None]*attr[b]+w[...,None]*attr[c])[m]
    return img,zb,tid
def normali(P,T):
    n=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);N=np.zeros_like(P)
    for i in range(3):np.add.at(N,T[:,i],n)
    return N/np.maximum(1e-9,np.linalg.norm(N,axis=1,keepdims=True))
def tri(sel):
    o=[]
    for i in sel:
        f=F[i];o.append(f[:3])
        if len(f)==4:o.append([f[0],f[2],f[3]])
    return np.array(o)
def gruppi(*n):return [i for i,g in enumerate(FG) if g in n]
