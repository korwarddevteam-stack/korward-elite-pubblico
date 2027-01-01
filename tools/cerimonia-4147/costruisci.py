# la ballerina della cerimonia d'apertura (giro 4147): corpo Rocketbox (MIT) + costume disegnato qui + samba Mixamo -> un solo GLB
# uso: python costruisci.py <cartella di lavoro coi pickle di estrai.py> <cartella texture Rocketbox> <uscita.glb>
import sys,os,json,struct,io,pickle,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from moto import *
from PIL import Image,ImageDraw,ImageFilter
LAV,TEX,USC=sys.argv[1:4];rnd=np.random.RandomState(4147)
c=pickle.load(open(LAV+'/party2.pkl','rb'));me=c['mesh'][0];V=me['V'].copy();P0=np.array([c['bones'][bip(n)]['t'] for n in NOMI]);I=NOMI.index
CORPO=[n for n in NOMI if n not in DITA]
# --- pesi: ogni osso di Rocketbox risale al primo che teniamo
nome2={bip(n):n for n in NOMI}
def su(b):
    while b and b not in nome2:b=c['bones'][b]['p']
    return nome2.get(b,'pelvis')
WF=np.zeros((len(V),len(NOMI)))
for i,w in enumerate(me['W']):
    for b,x in w:WF[i,I(su(b))]+=x
ze=WF.sum(1)<1e-6;print('senza peso',ze.sum(),V[ze].min(0) if ze.any() else '');WF[ze,I('head')]=1;WF/=WF.sum(1,keepdims=True)
# --- un sorriso appena accennato
for i,w in enumerate(me['W']):
    for b,x in w:
        if 'MouthCorner' in b:V[i]+=x*np.array([np.sign(V[i,0])*.0045,.0065,-.002])
# --- samba: rotazioni e bacino
m=pickle.load(open(LAV+'/samba.pkl','rb'));Q,B=porta(m,P0,mix);SF=22
# tratto pulito della ripresa (prima la mano passa dietro la testa, dove stanno le piume), chiuso dove inizio e fine si somigliano di piu'
ze0=[(np.abs(Q[i:i+SF]-Q[j:j+SF]).mean()+.6*np.abs((B[i:i+SF]-B[i])-(B[j:j+SF]-B[j])).mean(),i,j) for i in range(168,212) for j in range(488,len(Q)-SF+1)];_,i0,i1=min(ze0);print('tratto',i0,i1,'scarto',min(ze0)[0].round(3));Q=Q[i0:i1+SF];B=B[i0:i1+SF];F=len(Q)-SF
def so3(a,b,t):
    M=a*(1-t)+b*t;u,_,v=np.linalg.svd(M);return u@v
t=(.5-.5*np.cos(np.pi*(np.arange(SF)+.5)/SF))
for i in range(SF):
    for k in range(Q.shape[1]):Q[i,k]=so3(Q[F+i,k],Q[i,k],t[i])
    B[i]=B[F+i]*(1-t[i])+B[i]*t[i]
Q=Q[:F];B=B[:F].copy()
# --- dita: una posa sola, morbida (media della ripresa nel riferimento della mano), cotta nella pelle
VG=V.copy()
# ritocco delle braccia dove sfiorerebbero piume o testa (angoli calcolati da braccia.py, pochi gradi, entrata e uscita morbide)
if os.path.exists(LAV+'/braccia.npy'):
    AG=np.load(LAV+'/braccia.npy')
    for s,ag in zip('LR',AG.T):
        for i in range(F):
            z=Q[i,I('spine2')]@np.array([0,0,1.]);K_=np.array([[0,-z[2],z[1]],[z[2],0,-z[0]],[-z[1],z[0],0]]);R_=np.eye(3)+np.sin(ag[i])*K_+(1-np.cos(ag[i]))*K_@K_
            for k,n in enumerate(NOMI):
                if n[0]==s and (n[1:] in('up','fore','hand') or n in DITA):Q[i,k]=R_@Q[i,k]
for s in 'LR':
    h=I(s+'hand');Qm={}
    for d in range(5):
        for j in range(3):
            k=I(f'{s}f{d}{j}');M=np.einsum('fba,fbc->ac',Q[:,h],Q[:,k]);u,_,v=np.linalg.svd(M);Qm[k]=u@v
    T0={h:P0[h]}
    for d in range(5):
        for j in range(3):k=I(f'{s}f{d}{j}');p=PAD[k];T0[k]=T0[p]+(Qm[p] if p in Qm else np.eye(3))@(P0[k]-P0[p])
    ix=[h]+list(Qm);wt=WF[:,ix];su_=wt.sum(1)
    dv=sum(wt[:,a:a+1]*(((V-P0[k])@(Qm[k].T if k in Qm else np.eye(3)))+T0[k]-V) for a,k in enumerate(ix));VG+=dv
    WF[:,h]=su_;WF[:,ix[1:]]=0
V=VG;W=WF[:,[I(n) for n in CORPO]];CP=[None if PAD[I(n)] is None else CORPO.index(OSSA[I(n)][1]) for n in CORPO];P=P0[[I(n) for n in CORPO]];Q=Q[:,[I(n) for n in CORPO]];C=CORPO.index
# --- piedi a terra: il punto piu' basso della suola tocca sempre il prato (con un filo di morbidezza)
def fk2(Q,B,P,pa):
    X=np.zeros((len(Q),len(pa),3))
    for k,p in enumerate(pa):X[:,k]=B if p is None else X[:,p]+np.einsum('fab,b->fa',Q[:,p],P[k]-P[p])
    return X
def pelle(v,w,Q,X,P):return np.einsum('vk,fva->fva',w,np.zeros((len(Q),len(v),3))) if 0 else sum(w[:,k][None,:,None]*(np.einsum('fab,vb->fva',Q[:,k],v-P[k])+X[:,k][:,None]) for k in range(len(P)) if w[:,k].max()>1e-4)
sl=np.where(V[:,1]<.03)[0];X=fk2(Q,B,P,CP);Y=pelle(V[sl],W[sl],Q,X,P)[:,:,1].min(1)
def liscia(a,s):
    n=len(a);k=np.exp(-.5*(np.minimum(np.arange(n),n-np.arange(n))/s)**2);return np.real(np.fft.ifft(np.fft.fft(a,axis=0)*np.fft.fft(k/k.sum()).reshape((-1,)+(1,)*(a.ndim-1)),axis=0))
print('suola min/max prima',Y.min().round(3),Y.max().round(3));B[:,1]-=liscia(Y,2.0);B[:,[0,2]]-=B[:,[0,2]].mean(0);X=fk2(Q,B,P,CP);Y=pelle(V[sl],W[sl],Q,X,P)[:,:,1].min(1);print('dopo',Y.min().round(3),Y.max().round(3),'giro del bacino',B.min(0).round(2),B.max(0).round(2))
# === geometria ===
prim={k:dict(v=[],n=[],u=[],c=[],b=[],w=[],t=[]) for k in ('pelle','stoffa','penne','capelli')};cnt={k:0 for k in prim}
EX=[('penT','head'),('penT2','penT'),('ventS','spine2'),('ventS2','ventS'),('ventD','spine2'),('ventD2','ventD'),('gonA','pelvis'),('gonS','pelvis'),('gonD','pelvis'),('gonI','pelvis')]
TUTTE=CORPO+[n for n,_ in EX];E=TUTTE.index
def quattro(d):
    L=sorted(d.items(),key=lambda x:-x[1])[:4];s=sum(x for _,x in L);L=[(k,x/s) for k,x in L]+[(0,0)]*(4-len(L));return [k for k,_ in L],[x for _,x in L]
def agg(k,v,n,u,t,w,zona=0,luce=1.):
    g=prim[k];o=cnt[k];v=np.asarray(v,float)
    g['v'].append(v);g['n'].append(np.asarray(n,float));g['u'].append(np.asarray(u,float));z=np.broadcast_to(zona,len(v));l=np.broadcast_to(luce,len(v));g['c'].append(np.stack([z/15.,np.where(z==2,l*1.2,l),np.zeros(len(v))],1))
    for d in w:a,b=quattro(d);g['b'].append(a);g['w'].append(b)
    g['t'].append(np.asarray(t,int)+o);cnt[k]+=len(v)
def normali(v,t):
    v=np.asarray(v);t=np.asarray(t);n=np.zeros_like(v);f=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])
    for a in range(3):np.add.at(n,t[:,a],f)
    return nz(n+1e-12)
# corpo: isole UV -> pelle, abito, sandali
imB=Image.open(TEX+'/f022_body_color.tga').convert('RGB');A=np.asarray(imB).astype(float);par={}
def f(x):
    while par.setdefault(x,x)!=x:par[x]=par[par[x]];x=par[x]
    return x
key=lambda l:(l[0],round(l[1][0],4),round(l[1][1],4));T0=[t for t in me['T'] if t[0]==0];Isole={}
for _,q in T0:
    a,b,d=map(key,q);par[f(a)]=f(b);par[f(b)]=f(d)
for _,q in T0:Isole.setdefault(f(key(q[0])),[]).append(q)
oro=Image.new('L',imB.size,0);dr=ImageDraw.Draw(oro);abito=[];via=[];sand=0
for L in Isole.values():
    uv=np.array([l[1] for q in L for l in q]).reshape(-1,3,2);ct=uv.mean(1);px=A[np.clip(((1-ct[:,1])*2048).astype(int),0,2047),np.clip((ct[:,0]*2048).astype(int),0,2047)];lu=np.median(px.sum(1)/3);y=V[[l[0] for q in L for l in q],1]
    if lu<75 and y.min()>1.0 and uv[...,0].max()<.345 and len(L)<60:via+=L # il nastro in vita del vestito originale: sporgerebbe
    elif lu<75 and y.min()>.6:abito+=L
    elif lu<75:
        sand+=len(L)
        for q in uv:dr.polygon([(a*2048,(1-b)*2048) for a,b in q],fill=255,outline=255)
calze=[q for _,q in T0 if V[[l[0] for l in q],1].min()>.60 and V[[l[0] for l in q],1].max()<1.02 and np.abs(V[[l[0] for l in q],0]).max()<.3];ia={id(q) for q in abito};calze=[q for q in calze if id(q) not in ia];print('pantaloncini',len(calze));idab={id(q) for q in abito+via+calze};pel=[q for _,q in T0 if id(q) not in idab]
g=np.asarray(oro.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1)))[...,None]/255.;lum=A.mean(2,keepdims=True);A=A*(1-g)+g*np.clip(np.array([214,160,52])*(.62+lum/70.),0,255)
H=Image.open(TEX+'/f022_head_color.tga').convert('RGB');atl=Image.new('RGB',(2048,1024));atl.paste(Image.fromarray(A.astype('uint8')).resize((1024,1024),3),(0,0));atl.paste(H.resize((1024,1024),3),(1024,0))
def gruppo(L,mod):
    d={};v=[];n=[];u=[];w=[];t=[]
    for q in L:
        tr=[]
        for l in q:
            k=(l[0],round(l[1][0],5),round(l[1][1],5),tuple(np.round(l[2],1)))
            if k not in d:
                d[k]=len(v);v.append(V[l[0]]);n.append(l[2]);u.append(mod(l[1]));w.append({a:W[l[0],a] for a in np.nonzero(W[l[0]]>.004)[0]})
            tr.append(d[k])
        t.append(tr)
    return v,n,u,t,w
v,n,u,t_,w=gruppo(pel,lambda q:(q[0]/2,1-q[1]));agg('pelle',v,n,u,t_,w)
v,n,u,t_,w=gruppo([q for a,q in me['T'] if a==1],lambda q:(.5+q[0]/2,1-q[1]));agg('pelle',v,n,u,t_,w)
v,n,u,t_,w=gruppo([q for a,q in me['T'] if a==2],lambda q:(q[0],1-q[1]));agg('capelli',v,n,u,t_,w)
# abito: paillettes a tinta unita con galloni a V dal taglio netto (i triangoli si tagliano lungo il disegno)
v,n,u,t_,w=gruppo(abito,lambda q:(q[0]*13,q[1]*13));va=np.array(v);va[:,1]=np.maximum(va[:,1],0);na=np.array(n);ua=np.array(u);fa=np.sin(va[:,1]*27+2.1*np.sqrt(va[:,0]**2+.0004)*9-.6)-.62-3*((va[:,1]<1.24)|((va[:,1]<1.37)&(np.abs(va[:,0])<.15))|((va[:,2]>0)&(np.abs(va[:,0])<.105)));pz={0:([],[],[],[]),1:([],[],[],[])}
def misto(a,b,x):
    d={k:y*(1-x) for k,y in w[a].items()}
    for k,y in w[b].items():d[k]=d.get(k,0)+y*x
    return va[a]*(1-x)+va[b]*x,nz(na[a]*(1-x)+na[b]*x),ua[a]*(1-x)+ua[b]*x,d
for q in t_:
    for z in (0,1):
        sg=1 if z else -1;L=[]
        for e in range(3):
            a,b=q[e],q[(e+1)%3];x,y=fa[a]*sg,fa[b]*sg
            if x>=0:L.append((va[a],na[a],ua[a],w[a]))
            if (x>=0)!=(y>=0):L.append(misto(a,b,x/(x-y)))
        if len(L)>=3:
            G=pz[z];o=len(G[0])
            for k in range(4):G[k].extend(l[k] for l in L)
            pz.setdefault(('t',z),[]).extend([o,o+k,o+k+1] for k in range(1,len(L)-1))
for z in (0,1):
    G=pz[z];vis={};ri=[];te=[]
    for k in range(len(G[0])):
        h=tuple(np.round(np.r_[G[0][k],G[2][k]],4))
        if h not in vis:vis[h]=len(te);te.append(k)
        ri.append(vis[h])
    agg('stoffa',np.array([G[0][k] for k in te])+np.array([G[1][k] for k in te])*.0015,[G[1][k] for k in te],[G[2][k] for k in te],[[ri[a] for a in t] for t in pz[('t',z)]],[G[3][k] for k in te],zona=z)
v,n,u,t_,w=gruppo(calze,lambda q:(q[0]*13,q[1]*13));agg('stoffa',np.array(v)+np.array(n)*.001,n,u,t_,w,zona=0,luce=.8)
# raggi dal di dentro contro la pelle, per far calzare ori e cinture
TB=np.array([[l[0] for l in q] for a,q in me['T'] if a<2]);TT=V[TB]
def raggio(o,d,lim=9.):
    e1=TT[:,1]-TT[:,0];e2=TT[:,2]-TT[:,0];h=np.cross(d,e2);a=(e1*h).sum(1);ok=np.abs(a)>1e-9;i=np.where(ok,1/np.where(ok,a,1),0);s=o-TT[:,0];x=i*(s*h).sum(1);q=np.cross(s,e1);y=i*(q@d);r=i*(e2*q).sum(1);g=ok&(x>=-1e-4)&(y>=-1e-4)&(x+y<=1.0001)&(r>.004)&(r<lim)
    if not g.any():return None
    k=np.where(g)[0];j=k[np.argmin(r[k])];return o+d*r[j],{b:float(z) for b,z in enumerate(W[TB[j]].mean(0)) if z>.01}
def fascia(orig,dirf,righe,N,sp,zona,chiuso=True,uvk=6,bordo=None):
    """orig(v,a)->origine, dirf(v,a)->direzione; righe=valori v; sp=spessore (o funzione)"""
    vv=[];uu=[];ww=[];zz=[];ult=None;M=N+1
    for r in righe:
        for j in range(M):
            a=2*np.pi*j/N;z=raggio(np.asarray(orig(r,a),float),nz(np.asarray(dirf(r,a),float)),.45);d=nz(np.asarray(dirf(r,a),float))
            if z is None:z=ult
            ult=z;vv.append(z[0]+d*(sp(r,a) if callable(sp) else sp));ww.append(z[1]);uu.append((a*uvk/np.pi,r*uvk));zz.append(zona(r,a) if callable(zona) else zona)
    vv=np.array(vv).reshape(len(righe),M,3)
    for _ in range(2):
        q=vv[:,:-1];vv[:,:-1]=.5*q+.25*(np.roll(q,1,1)+np.roll(q,-1,1));vv[:,-1]=vv[:,0]
    lu_=np.cumsum(np.r_[0,np.linalg.norm(np.diff(vv.mean(0),axis=0),axis=1)]);lu_*=max(1,round(lu_[-1]*15))/lu_[-1];al_=np.cumsum(np.r_[0,np.linalg.norm(np.diff(vv,axis=0),axis=2).mean(1)])*15;uu=[(a,b) for b in al_ for a in lu_]
    vv=vv.reshape(-1,3);tt=[]
    for i in range(len(righe)-1):
        for j in range(N):a=i*M+j;tt+=[[a,a+1,a+M],[a+1,a+M+1,a+M]]
    n=normali(vv,tt);cen=vv.mean(0)
    if ((vv-cen)*n).sum()<0:tt=[q[::-1] for q in tt];n=-n
    n=n.reshape(len(righe),M,3);n[:,0]=n[:,-1]=nz(n[:,0]+n[:,-1]);agg('stoffa',vv,n.reshape(-1,3),uu,tt,ww,zona=np.array(zz));return vv.reshape(len(righe),M,3)
def gemma(p,n,r,w,zona):
    n=nz(n);x=nz(np.cross(n,[.02,1,.01]));y=np.cross(n,x);K=8;vv=[p+n*r*.75]+[p+r*(x*np.cos(a)+y*np.sin(a))*1. for a in np.arange(K)*2*np.pi/K]+[p+r*1.35*(x*np.cos(a)+y*np.sin(a))-n*.002 for a in np.arange(K)*2*np.pi/K]
    tt=[[0,1+i,1+(i+1)%K] for i in range(K)];agg('stoffa',vv[:9],normali(vv[:9],tt),[(.5,.5)]*9,tt,[w]*9,zona,1.35)
    t2=[];
    for i in range(K):a,b=i,(i+1)%K;t2+=[[a,K+a,b],[b,K+a,K+b]]
    agg('stoffa',vv[1:],np.repeat(n[None],16,0),[(.1,.1)]*16,t2,[w]*16,2)
ORO=2;solo=lambda b,x=1.:{E(b):x}
# collare: dalla base del collo scende sulle spalle e sul petto, orlo a punte
cn=P[C('neck')]+np.array([0,-.035,.0]);lat=lambda a:abs(np.sin(a))
def elev(r,a):return np.radians((1-lat(a)**1.5)*(18-48*r)+lat(a)**1.5*(62-34*r))
fv=lambda r,a:(np.sin(a)*np.cos(elev(r,a)),np.sin(elev(r,a)),np.cos(a)*np.cos(elev(r,a)))
col=fascia(lambda r,a:cn,fv,np.linspace(.0,1,7),48,lambda r,a:.006+.003*(r>.9),lambda r,a:ORO if (int(round(r*6))%3!=1) else 1)
for j in range(0,48,4):
    p=col[4,j];q=raggio(cn,nz(p-cn));n=nz(np.cross(col[4,(j+1)%48]-col[4,j-1 if j else 47],col[5,j]-col[3,j]));n=n if n@(p-cn)>0 else -n;gemma(p+n*.002,n,.0085,q[1] if q else solo('spine2'),3 if j%8 else 4)
# cintura
cb=np.array([0,.985,P[C('pelvis')][2]]);cin=fascia(lambda r,a:cb+[0,r,0],lambda r,a:(np.sin(a),0,np.cos(a)),[-.032,-.024,0,.024,.032],44,lambda r,a:.010 if abs(r)<.03 else .002,ORO)
for j in range(0,44,4):p=cin[2,j];n=nz((p-cb)*[1,0,1]);gemma(p,n,.011,solo('pelvis'),3 if j%8 else 4)
# bracciali e cavigliere
for s in 'LR':
    for a_,b_,t0,lg in [('up','fore',.5,.020),('fore','hand',.80,.026),('calf','foot',.80,.018)]:
        a,b=P[C(s+a_)],P[C(s+b_)];ax=nz(b-a);x=nz(np.cross(ax,[0,0,1.]));y=np.cross(ax,x);o=a+(b-a)*t0
        r=fascia(lambda r,t:o+ax*r,lambda r,t:x*np.cos(t)+y*np.sin(t),[-lg,-lg*.7,lg*.7,lg],20,lambda r,t:.006 if abs(r)<lg*.9 else .001,ORO)
        for j in range(0,20,5):p=(r[1,j]+r[2,j])/2;gemma(p,nz(p-o-ax*((p-o)@ax)),.007,solo(s+a_),4 if j%2 else 3)
# --- penne
def penna(base,dirz,fuori,L,lar,curva,zona,w0,w1,tipo=0,R=6,luce=1.,zpunta=None):
    """base: attacco; dirz: dove va; fuori: verso la faccia; curva: la punta ricade dalla parte di -fuori"""
    d=nz(np.asarray(dirz,float));f=np.asarray(fuori,float);f=nz(f-d*(f@d));x=np.cross(d,f);vv=[];uu=[];ww=[];nn=[];zz=[]
    for i in range(R+1):
        s=i/R;a=curva*s**1.6;q=base+L*(d*(np.sin(a)/a if abs(a)>1e-4 else 1)*s-f*(1-np.cos(a))/(a if abs(a)>1e-4 else 1)*s);nq=f*np.cos(a)+d*np.sin(a)
        for e in (-1,0,1):
            vv.append(q+x*e*lar/2-nq*.10*lar*abs(e));nn.append(nz(nq+x*e*.35));uu.append(((.25 if tipo==0 else .75)+e*.245,1-(.01+.98*s)));m_={};b=s**1.3
            for o,z in ((w0,1-b),(w1,b)):
                for k,y in o.items():m_[k]=m_.get(k,0)+y*z
            ww.append(m_);zz.append(zona if zpunta is None or s<.62 else zpunta)
    tt=[]
    for i in range(R):
        for e in range(2):a=i*3+e;tt+=[[a,a+1,a+3],[a+1,a+4,a+3]]
    agg('penne',vv,nn,uu,tt,ww,np.array(zz),luce)
# diadema: fascia attorno ai capelli, cresta davanti
hv=V[np.unique([l[0] for a,q in me['T'] if a>0 for l in q])];yf=P[C('head')][1]+.118;sch=hv[(hv[:,1]>yf-.02)&(hv[:,1]<yf+.05)];hc=np.array([0,yf,(sch[:,2].min()+sch[:,2].max())/2]);print('testa',P[C('head')],'cima',hv[:,1].max(),'fascia',hc,'larghezza',sch.min(0),sch.max(0))
def bordo(a,y):
    d=np.array([np.sin(a),0,np.cos(a)]);q=hv[(np.abs(hv[:,1]-y)<.022)]-[0,0,hc[2]];return np.quantile(q@d,.985)
N=40;dv=[];du=[];dz=[];al=[0,.018,.022]
for i,r in enumerate([0,.5,1,1.15]):
    for j in range(N+1):
        a=2*np.pi*j/N;y=yf-.012*np.cos(a)*0+(-.03*(1-np.cos(a))/2);R_=np.mean([bordo(a+o,y+.01) for o in (-.2,0,.2)])+.005;pu=max(0,np.cos(a));h=.020+.075*pu**2.2*(.72+.28*abs(np.cos(a*9/2*2)));d=np.array([np.sin(a),0,np.cos(a)])
        dv.append(hc*[0,0,1]+[0,y+min(r,1)*h,0]+d*(R_+(.004 if r in(.5,1) else 0)-.035*max(0,min(r,1)*h-.02)/.08*0.6-(.006 if r>1 else 0)));du.append((j/N*9,min(r,1)*h*15));dz.append(ORO)
dt=[]
for i in range(3):
    for j in range(N):a=i*(N+1)+j;dt+=[[a,a+1,a+N+1],[a+1,a+N+2,a+N+1]]
dv=np.array(dv);n=normali(dv,dt)
if ((dv-hc)*n)[:82].sum()<0:dt=[q[::-1] for q in dt];n=-n
agg('stoffa',dv,n,du,dt,[solo('head')]*len(dv),ORO)
for j,rr,zz in [(0,.0165,3),(3,.011,4),(37,.011,4),(6,.008,3),(34,.008,3)]:
    a=dv[(N+1)+j];b=dv[2*(N+1)+j];gemma(a*.75+b*.25,n[(N+1)+j],rr,solo('head'),zz)
for j in range(9,32,2):gemma(dv[(N+1)+j],n[(N+1)+j],.006,solo('head'),4)
for st,(nn_,L0,ti,zb,zf) in enumerate([(13,.50,-.34,0,.000),(12,.33,-.16,1,.022),(9,.20,-.02,5,.040)]):
    for i in range(nn_):
        e=(i-(nn_-1)/2)/((nn_-1)/2);an=e*1.18;L=L0*(1-.30*abs(e)**1.7)*(1+.05*rnd.randn()*.6);ba=np.array([np.sin(an*.92)*.072,yf+.052-.022*abs(e)+zf*.0,hc[2]+.018+zf]);penna(ba,[np.sin(an),np.cos(an)+.05,ti],[0,.15,1],L,(.105,.10,.08)[st],.85+.12*rnd.randn(),zb,{E('penT'):1.},{E('penT2'):1.},luce=.93+.1*rnd.rand())
# ventaglio sulla schiena: piastra dorata e tre giri di piume lunghe
sp=raggio(np.array([0,1.27,P[C('spine2')][2]]),np.array([0,0,-1.]));bz=sp[0][2];print('schiena z',bz);cz=np.array([0,1.27,bz-.062])
for st,(nn_,L0,zo,zp,z_,lt,inc) in enumerate([(21,.98,0,0,-.050,.20,-.42),(20,.78,1,1,-.028,.18,-.27),(17,.55,5,5,-.006,.145,-.13)]):
    for i in range(nn_):
        e=(i-(nn_-1)/2)/((nn_-1)/2);an=e*1.36;L=L0*(1-.10*abs(e)**2)*(1+.035*rnd.randn());s_='ventS' if e>0 else 'ventD';k=min(1,abs(e)*3)*.5+.5
        alt='ventD' if e>0 else 'ventS';w0={E(s_):k,E(alt):1-k+1e-6};w1={E(s_+'2'):k,E(alt+'2'):1-k+1e-6}
        penna(cz+[np.sin(an)*.10,np.cos(an)*.07,z_],[np.sin(an),np.cos(an)*.98+.02,inc],[0,.2,1],L,lt,.62+.1*rnd.randn(),zo,w0,w1,R=7,luce=.92+.1*rnd.rand(),zpunta=None)
K=18;pv=[cz+[0,0,.045]]+[cz+[.125*np.sin(a),.10*np.cos(a),.038] for a in np.arange(K)*2*np.pi/K]+[cz+[.14*np.sin(a),.115*np.cos(a),-.05] for a in np.arange(K)*2*np.pi/K]
pt=[[0,1+(i+1)%K,1+i] for i in range(K)]
for i in range(K):a,b=1+i,1+(i+1)%K;pt+=[[a,b,a+K],[b,b+K,a+K]]
pn=normali(pv,pt);pn=pn if pn[0][2]>0 else -pn;agg('stoffa',pv,pn,[(q[0]*20,q[1]*20) for q in pv],pt,[{E('spine2'):.6,E('ventS'):.2,E('ventD'):.2}]*len(pv),ORO)
# spallacci: due ciuffi che coprono l'attacco del ventaglio
# gonna di piume: fianchi e dietro lunghe, davanti corte
for st,(nn_,L0,zo,inc) in enumerate([(28,.34,0,.40),(28,.25,1,.58),(26,.15,5,.80)]):
    for i in range(nn_):
        a=2*np.pi*(i+.5*st)/nn_;j=a/(2*np.pi)*44;p=cin[0,int(round(j))%44];dietro=(1-np.cos(a))/2;L=L0*(.80+.32*dietro)*(1+.05*rnd.randn());o=np.array([np.sin(a),0,np.cos(a)])
        ws={'gonA':max(0,np.cos(a))**2,'gonI':max(0,-np.cos(a))**2,'gonS':max(0,np.sin(a))**2,'gonD':max(0,-np.sin(a))**2};w1={E(k):x for k,x in ws.items() if x>.01}
        penna(p+[0,.012+.004*st,0]+o*(.004+.004*st),o*(inc+.25*dietro)+[0,-1,0],o+[0,.3,0],L,(.115,.10,.085)[st],-.28,zo,solo('pelvis'),w1,R=5,luce=.92+.1*rnd.rand())
# piumini alle caviglie e ai polsi
for s in 'LR':
    for a_,b_,t0,nn_,L,gi in [('calf','foot',.83,16,.13,1.6),('fore','hand',.74,14,.085,-1.3)]:
        a,b=P[C(s+a_)],P[C(s+b_)];ax=nz(b-a);x=nz(np.cross(ax,[0,0,1.]));y=np.cross(ax,x);o=a+(b-a)*t0
        for i in range(nn_):
            q=2*np.pi*i/nn_;r=x*np.cos(q)+y*np.sin(q);z=raggio(o,r,.2);penna(z[0]+r*.003,r*.85+ax*gi,r-ax*gi*.3,L*(.9+.2*rnd.rand()),.05,-.35,1 if i%2 else 0,solo(s+a_),solo(s+a_),R=3)
# === molle delle piume, cotte nella ripresa ===
rest=dict(penT=[0,1,-.25],penT2=[0,1,-.6],ventS=[.75,.8,-.35],ventS2=[.8,.6,-.6],ventD=[-.75,.8,-.35],ventD2=[-.8,.6,-.6],gonA=[0,-.8,.5],gonS=[.6,-.8,0],gonD=[-.6,-.8,0],gonI=[0,-.7,-.7])
PX=dict(penT=[0,yf+.05,hc[2]+.02],penT2=[0,yf+.24,hc[2]-.05],ventS=cz+[.04,.03,0],ventS2=cz+[.36,.42,-.2],ventD=cz+[-.04,.03,0],ventD2=cz+[-.36,.42,-.2])
for k in ('gonA','gonS','gonD','gonI'):PX[k]=cb+np.array(rest[k])*[.2,0,.2]
ML=dict(penT=(.3,2.6,.34,7),penT2=(.25,2.0,.30,11),ventS=(.5,2.1,.34,5),ventS2=(.45,1.7,.30,8),gonA=(.25,2.3,.28,16),gonI=(.3,2.0,.28,16));ML['ventD']=ML['ventS'];ML['ventD2']=ML['ventS2'];ML['gonS']=ML['gonD']=ML['gonA']
pa=CP+[E(p) for _,p in EX];PP=np.concatenate([P,np.array([PX[n] for n,_ in EX],float)]);QQ=np.concatenate([Q,np.zeros((F,len(EX),3,3))],1);fps=m['fps'];SUB=8;mx={}
for n,p in EX:
    k,kp=E(n),E(p);X=fk2(np.where(np.abs(QQ)>0,QQ,0),B,PP,pa)[:,k];L,hz,ze,gr=ML[n];d0=nz(np.array(rest[n],float));t3=X+np.einsum('fab,b->fa',QQ[:,kp],d0)*L;w2=(2*np.pi*hz)**2;c_=2*ze*2*np.pi*hz;y=t3[0].copy();vy=np.zeros(3);dt_=1/fps/SUB;out=np.zeros((F,3))
    for i in range(3*F):
        a,b=t3[(i-1)%F],t3[i%F];xa,xb=X[(i-1)%F],X[i%F];vt=(b-a)*fps
        for s_ in range(SUB):
            r=(s_+1)/SUB;tg=a+(b-a)*r;vy+=dt_*(w2*(tg-y)-c_*(vy-vt*.35));y=y+dt_*vy;o=xa+(xb-xa)*r;d=nz(y-o);e=nz(tg-o);an=np.arccos(np.clip(d@e,-1,1));lim=np.radians(gr)
            d=nz(e*np.cos(lim*np.tanh(an/lim))+nz(d-e*(d@e)+1e-12)*np.sin(lim*np.tanh(an/lim))) if an>1e-5 else d;y_=o+d*L
            if an>lim*2:y=o+nz(e*np.cos(2*lim)+nz(d-e*(d@e)+1e-12)*np.sin(2*lim))*L
        if i>=2*F:out[i%F]=d
    for i in range(F):QQ[i,k]=swing(QQ[i,kp]@d0,out[i])@QQ[i,kp]
    mx[n]=np.degrees(np.arccos(np.clip((out*np.einsum('fab,b->fa',QQ[:,kp],d0)).sum(1),-1,1))).max().round(1)
print('piume, angolo massimo',mx)
# === texture ===
def jpg(im,q=86):b=io.BytesIO();im.save(b,'JPEG',quality=q,optimize=True);return b.getvalue(),'image/jpeg'
def png(im):b=io.BytesIO();im.save(b,'PNG',optimize=True);return b.getvalue(),'image/png'
S=1024;pg=Image.new('L',(S,2*S//2),0);al=Image.new('L',(S,S),0);lu=Image.new('L',(S,S),215);da=ImageDraw.Draw(al);dl=ImageDraw.Draw(lu);rr=np.random.RandomState(7)
def piuma(cx,mezza,den):
    for i in range(den):
        s=.035+.955*((i+.5)/den)+rr.randn()*.003;e=1 if rr.rand()>.5 else -1;sag=mezza*np.clip(np.sin(np.pi*np.clip(s*.86+.13,0,1))**.62,.05,1)*(.84+.18*rr.rand());pts=[]
        for j in range(10):r=j/9;pts.append((cx+e*sag*r**.88+rr.randn()*.7,S*(1-s)-sag*(.62*r-.62*r*r*(.55+.5*rr.rand()))*.9))
        g=int(105+120*rr.rand()**.8+30*s);wd=rr.randint(3,7);da.line(pts,fill=255,width=wd);dl.line(pts,fill=g,width=wd);dl.line(pts[6:],fill=min(255,g+28),width=wd)
    da.line([(cx,S*.995),(cx,S*.05)],fill=255,width=7);dl.line([(cx,S*.995),(cx,S*.04)],fill=250,width=6)
piuma(S*.25,S*.222,1100);piuma(S*.75,S*.12,800)
al=al.filter(ImageFilter.GaussianBlur(1.1)).resize((512,512),3);lu=lu.filter(ImageFilter.GaussianBlur(.6)).resize((512,512),3);penT=Image.merge('RGBA',[lu,lu,lu,al])
q=256;pa_=Image.new('L',(q*2,q*2),120);dp=ImageDraw.Draw(pa_);n_=11;st=2*q/n_
for i in range(-1,n_+1):
    for j in range(-1,n_+1):
        gr=int(np.random.RandomState((i%n_)*31+(j%n_)*7+5).randint(150,256));x=(i+(.5 if j%2 else 0)+.5)*st;y=(j+.5)*st;r=st*.50;dp.ellipse([x-r,y-r,x+r,y+r],fill=gr-22);dp.ellipse([x-r*.72,y-r*.8,x+r*.55,y+r*.45],fill=gr)
pai=pa_.resize((q,q),3).convert('RGB')
op=Image.open(TEX+'/f022_opacity_color.tga').convert('RGBA');op=op.resize((1024,1024),3) if op.size[0]>1024 else op;print('capelli',op.size,np.asarray(op)[...,3].min(),np.asarray(op)[...,3].max())
# === GLB ===
bin_=b'';acc=[];bv=[]
def vista(b):
    global bin_
    bv.append(dict(buffer=0,byteOffset=len(bin_),byteLength=len(b)));bin_+=b+b'\0'*(-len(b)%4);return len(bv)-1
def add(a,ct,ty,norm=False,mm=False):
    d=dict(bufferView=vista(a.tobytes()),componentType=ct,count=len(a),type=ty)
    if norm:d['normalized']=True
    if mm:d['min']=np.atleast_1d(a.min(0)).astype(float).tolist();d['max']=np.atleast_1d(a.max(0)).astype(float).tolist()
    acc.append(d);return len(acc)-1
NM=['pelle','stoffa','penne','capelli'];img=[jpg(atl),jpg(pai,80),png(penT),png(op)];ims=[dict(bufferView=vista(b),mimeType=mt) for b,mt in img];mat=[];pr=[]
for i,k in enumerate(NM):
    g=prim[k];v=np.concatenate(g['v']).astype('<f4');a=dict(POSITION=add(v,5126,'VEC3',mm=True),NORMAL=add(np.pad(np.round(nz(np.concatenate(g['n']))*127),((0,0),(0,1))).astype('i1'),5120,'VEC3',True),TEXCOORD_0=add(np.concatenate(g['u']).astype('<f4'),5126,'VEC2'),JOINTS_0=add(np.array(g['b'],'u1'),5121,'VEC4'))
    bv[acc[a['NORMAL']]['bufferView']]['byteStride']=4;w=np.round(np.array(g['w'])*255);w[:,0]+=255-w.sum(1);a['WEIGHTS_0']=add(w.astype('u1'),5121,'VEC4',True)
    if k in('stoffa','penne'):a['COLOR_0']=add(np.pad(np.clip(np.round(np.concatenate(g['c'])*[15,170,0]),0,255),((0,0),(0,1)),constant_values=255).astype('u1'),5121,'VEC4',True)
    t_=np.concatenate(g['t']);pr.append(dict(attributes=a,indices=add(t_.reshape(-1).astype('<u2'),5123,'SCALAR'),material=i));mt=dict(name=k,pbrMetallicRoughness=dict(baseColorTexture=dict(index=i),metallicFactor=0,roughnessFactor=[.62,.48,.85,.7][i]))
    if k in('penne','capelli'):mt.update(alphaMode='MASK',alphaCutoff=.4,doubleSided=True)
    if k=='stoffa':mt['doubleSided']=True
    mat.append(mt);print(k,'vertici',len(v),'triangoli',len(t_))
J=len(TUTTE);nodes=[dict(name=n,translation=(PP[i]-(0 if pa[i] is None else PP[pa[i]])).tolist()) for i,n in enumerate(TUTTE)]
for i,p in enumerate(pa):
    if p is not None:nodes[p].setdefault('children',[]).append(i)
ib=np.tile(np.eye(4),(J,1,1));ib[:,:3,3]=-PP;nodes+=[dict(name='ballerina',children=[0,J+1]),dict(name='corpo',mesh=0,skin=0)]
def quat(M):
    from scipy.spatial.transform import Rotation as R;return R.from_matrix(M).as_quat()
ti=add((np.arange(F+1)/fps).astype('<f4'),5126,'SCALAR',mm=True);sm=[];ch=[];giro=np.r_[np.arange(F),0]
for k,p in enumerate(pa):
    M=QQ[giro,k] if p is None else np.einsum('fba,fbc->fac',QQ[giro,p],QQ[giro,k]);q_=quat(M)
    for i in range(1,len(q_)):
        if q_[i]@q_[i-1]<0:q_[i]*=-1
    sm.append(dict(input=ti,output=add(np.round(q_*32767).astype('<i2'),5122,'VEC4',True),interpolation='LINEAR'));ch.append(dict(sampler=len(sm)-1,target=dict(node=k,path='rotation')))
sm.append(dict(input=ti,output=add(B[giro].astype('<f4'),5126,'VEC3'),interpolation='LINEAR'));ch.append(dict(sampler=len(sm)-1,target=dict(node=0,path='translation')))
g=dict(asset=dict(version='2.0',generator='tools/cerimonia-4147'),scene=0,scenes=[dict(nodes=[J])],nodes=nodes,meshes=[dict(primitives=pr)],skins=[dict(joints=list(range(J)),inverseBindMatrices=add(ib.transpose(0,2,1).astype('<f4').reshape(-1,16),5126,'MAT4'),skeleton=0)],materials=mat,textures=[dict(source=i,sampler=0) for i in range(4)],samplers=[dict(wrapS=10497,wrapT=10497,magFilter=9729,minFilter=9987)],images=ims,animations=[dict(name='samba',samplers=sm,channels=ch)],accessors=acc,bufferViews=bv,buffers=[dict(byteLength=len(bin_))])
j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4);open(USC,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(j)+len(bin_))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(bin_),b'BIN\0')+bin_);print(USC,28+len(j)+len(bin_),'byte',F,'fotogrammi',round(F/fps,2),'s')
pickle.dump(dict(prim={k:dict(v=np.concatenate(x['v']),b=np.array(x['b']),w=np.array(x['w']),t=np.concatenate(x['t'])) for k,x in prim.items()},Q=QQ,B=B,P=PP,pa=pa,nomi=TUTTE,fps=fps),open(LAV+'/ballerina.pkl','wb'))
