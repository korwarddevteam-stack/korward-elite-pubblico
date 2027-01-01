import numpy as np,re
def rot(ax,a):
    c,s=np.cos(a),np.sin(a);R=np.zeros(a.shape+(3,3));i='XYZ'.index(ax);j,k=(i+1)%3,(i+2)%3
    R[...,i,i]=1;R[...,j,j]=c;R[...,k,k]=c;R[...,j,k]=-s;R[...,k,j]=s;return R
class B:
    def __init__(S,p,step=4):
        L=open(p).read().split('\n');S.n=[];S.par=[];S.off=[];S.ch=[];st=[];i=0;end=0
        while not L[i].startswith('MOTION'):
            t=L[i].split()
            if t:
                if t[0] in('ROOT','JOINT'):S.par.append(st[-1] if st else -1);S.n.append(t[1]);st.append(len(S.n)-1);S.ch.append([]);S.off.append(None)
                elif t[0]=='End':S.par.append(st[-1]);S.n.append(S.n[st[-1]]+'_end');st.append(len(S.n)-1);S.ch.append([]);S.off.append(None)
                elif t[0]=='OFFSET':S.off[st[-1]]=list(map(float,t[1:]))
                elif t[0]=='CHANNELS':S.ch[st[-1]]=t[2:]
                elif t[0]=='}':st.pop()
            i+=1
        S.dt=float(L[i+2].split()[-1]);D=np.array([list(map(float,l.split())) for l in L[i+3:] if l.strip()])[::step];S.dt*=step
        S.off=np.array(S.off);N=len(D);J=len(S.n);S.R=np.zeros((N,J,3,3));S.P=np.zeros((N,J,3));c=0
        for j in range(J):
            r=np.broadcast_to(np.eye(3),(N,3,3)).copy();p=np.broadcast_to(S.off[j],(N,3)).copy()
            for h in S.ch[j]:
                v=D[:,c];c+=1
                if h.endswith('position'):p[:,'XYZ'.index(h[0])]=v
                else:r=r@rot(h[0],np.radians(v))
            q=S.par[j]
            if q<0:S.R[:,j]=r;S.P[:,j]=p
            else:S.R[:,j]=S.R[:,q]@r;S.P[:,j]=S.P[:,q]+np.einsum('nab,nb->na',S.R[:,q],p)
        S.i={n:k for k,n in enumerate(S.n)}
    def p(S,n):return S.P[:,S.i[n]]
