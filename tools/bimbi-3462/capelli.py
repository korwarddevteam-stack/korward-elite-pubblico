"""Capelli a ciocche dei bambini: ciocche = strisce di 4-6 passi che partono dalla cute, seguono la pettinatura, cadono e scivolano sulla testa."""
from pelle import *;from scipy.spatial import cKDTree
CM=10.
P7=P.copy();T0=T[:nt]
# superficie fitta per gli urti
def fitta(P1):
    a=P1[T0];N1=normali(P1,T0);n=N1[T0];pt=[a.mean(1)];nn=[n.mean(1)];
    for w in ((.7,.15,.15),(.15,.7,.15),(.15,.15,.7),(.45,.45,.1),(.1,.45,.45),(.45,.1,.45)):
        w=np.array(w)[None,:,None];pt.append((a*w).sum(1));nn.append((n*w).sum(1))
    pt=np.concatenate(pt)*CM;nn=np.concatenate(nn);nn/=np.linalg.norm(nn,axis=1,keepdims=True)
    k=np.linalg.norm(np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]),axis=1);return pt,nn
# le orecchie non fanno da cute: superficie con e senza
PT,NN=fitta(P7);CR=np.array([0,(le[1]+.16*alt)*CM,C[2]*CM+.6]) # centro del cranio
HH=alt*CM/1.0
orecchio=(np.abs(PT[:,0])>ORE*CM*.99)&(PT[:,1]>EB*CM)&(PT[:,1]<(le[1]+.13*alt)*CM)
K0=cKDTree(PT);K1=cKDTree(PT[~orecchio]);P1_,N1_=PT[~orecchio],NN[~orecchio]
def pelle(p,cute=False):
    if cute:d,i=K1.query(p);q,n=P1_[i],N1_[i]
    else:d,i=K0.query(p);q,n=PT[i],NN[i]
    return ((p-q)*n).sum(-1),n,q
D=np.pi/180
def dirz(az,el):return np.stack([np.cos(el*D)*np.sin(az*D),np.sin(el*D),np.cos(el*D)*np.cos(az*D)],-1)
def cute(az,el):
    """raggio dal centro del cranio alla cute"""
    d=dirz(np.asarray(az,float),np.asarray(el,float));p=CR+d*11
    for _ in range(12):
        s,n,q=pelle(p,True);p=p-d*(s*np.clip(1/np.maximum(.35,(d*n).sum(-1)),1,2))[...,None]
    s,n,q=pelle(p,True);return p,n
ORLO=[[0,17],[22,18],[40,16],[54,5],[62,-7],[70,-17],[79,-19],[85,-4],[100,-3],[112,-14],[124,-34],[150,-50],[180,-53]]
def orlo(az,O=ORLO):
    O=np.array(O,float);return np.interp(np.abs(az),O[:,0],O[:,1])
rng=np.random.RandomState(5)
def semi(n,O=ORLO,dentro=1.5):
    o=[];az=[];el=[];cand=[]
    while len(cand)<n*14:
        a=rng.uniform(-180,180);e=np.degrees(np.arcsin(rng.uniform(-.85,1)))
        if e>orlo(a,O)+dentro:cand.append((a,e))
    cand=np.array(cand);d=dirz(cand[:,0],cand[:,1]);t=[0];dm=np.linalg.norm(d-d[0],axis=1)
    for _ in range(n-1):
        i=int(dm.argmax());t.append(i);dm=np.minimum(dm,np.linalg.norm(d-d[i],axis=1))
    return cand[t]
def norm(v):return v/np.maximum(1e-9,np.linalg.norm(v,axis=-1,keepdims=True))
def ciocca(az,el,L_,larg,verso,alza=.35,grav=.05,passi=5,onda=(0,0),sp=.35,caos=.15,seme=0,cute_=False,ade=0.):
    """L_ lunghezza cm · larg larghezza cm · verso(p,n)->direzione di pettinatura · alza quanto si stacca · sp spessore minimo sopra la pelle"""
    r=np.random.RandomState(seme);p,n=cute(az,el);p=p+n*.12;v=norm(verso(p,n)+r.randn(3)*caos);t=norm(v-n*(v@n));d=norm(t+n*alza);pts=[p];nor=[n];h=L_/passi
    for k in range(passi):
        w=norm(verso(p,n)+r.randn(3)*caos*.6);w=norm(w-n*(w@n)*.7);d=norm(d+w*.55+np.array([0,-grav*(k+1),0]));p=p+d*h;s,n,q=pelle(p,cute_);mi=max(.2,sp*(min(1,(k+1)/2)))
        if s<mi or ade:p=p+n*(mi-s)*(1 if s<mi else ade);d=norm(p-pts[-1])
        pts.append(p);nor.append(n)
    pts=np.array(pts);nor=np.array(nor)
    if onda[0]:
        f=np.linspace(0,1,passi+1);tt=norm(np.gradient(pts,axis=0));s_=norm(np.cross(tt,nor));ph=r.uniform(0,6.28);pts=pts+s_*(onda[0]*np.sin(f*onda[1]+ph)*f)[:,None]+nor*(onda[0]*.7*np.cos(f*onda[1]+ph)*f)[:,None]
    tt=norm(np.gradient(pts,axis=0));lato=norm(np.cross(tt,nor));wd=larg*np.array([.75]+[1]*(passi-1)+[.8])/2
    A=pts-lato*wd[:,None];B_=pts+lato*wd[:,None]
    # la striscia e' curva: i bordi stanno piu' vicini alla testa
    A-=nor*larg*.10;B_-=nor*larg*.10
    return A,B_,nor,tt
RADO=[0]
class Chioma:
    def __init__(s):s.p=[];s.n=[];s.u=[];s.c=[];s.t=[]
    def metti(s,A,B_,nor,tt,strip,tono,seme,u1=1.0,radice=.62):
        if RADO[0]:
            dav=nor[0][2]>.62 and nor[0][1]<.72  # la frangia, da lontano, e' quella che si vede
            if (seme%2 if dav else seme%(RADO[0]+1)):return
            i_=[0,len(A)//2,len(A)-1];m=(A+B_)/2;A,B_,nor,tt=[x[i_] for x in(m+(A-m)*1.75,m+(B_-m)*1.75,nor,tt)]
        k=len(A);b=sum(len(x) for x in s.p);q=np.empty((2*k,3));q[0::2]=A;q[1::2]=B_;lat=norm(B_-A);nn=np.empty((2*k,3));nn[0::2]=norm(nor-lat*.45);nn[1::2]=norm(nor+lat*.45);f=np.linspace(0,1,k)
        x0=strip/8+.004;x1=(strip+1)/8-.004
        if seme%2:x0,x1=x1,x0
        uu=np.empty((2*k,2));uu[0::2,0]=x0;uu[1::2,0]=x1;uu[0::2,1]=uu[1::2,1]=f*u1;cc=np.repeat(tono*(radice+(1-radice)*np.clip(f*2.2,0,1)),2)
        s.p.append(q);s.n.append(nn);s.u.append(uu);s.c.append(cc)
        for j in range(k-1):a=b+2*j;s.t+= [[a,a+2,a+1],[a+1,a+2,a+3]]
    def fine(s):
        p=np.concatenate(s.p);n=np.concatenate(s.n);t=np.array(s.t);f=np.cross(p[t[:,1]]-p[t[:,0]],p[t[:,2]]-p[t[:,0]]);g_=(f*n[t].sum(1)).sum(1)<0;t[g_]=t[g_][:,[0,2,1]]
        return p,n,np.concatenate(s.u),np.concatenate(s.c),t
def calotta(O=ORLO,sp=.14,na=48,ne=9,soff=9,ric=False):
    """il fondo: la cute coi capelli, sfumata all'attaccatura (alfa nel vertice)"""
    p=[];n=[];u=[];c=[];al=[];t=[]
    for i in range(na+1):
        a=-180+360*(i%na)/na;e0=orlo(a,O)-2
        for j in range(ne+1):
            f=j/ne;e=e0+(90-e0)*f**1.25;q,m=cute(a,min(89.9,e));w=np.clip((e-e0)/soff,0,1);p.append(q+m*(.06+sp*w));n.append(m);m_=(i/na*8)%2;m_=m_ if m_<1 else 2-m_;u.append([(7+.03+.94*m_)/8,.95-.9*f]);c.append(.72);al.append(w)
    for i in range(na):
        for j in range(ne):a=i*(ne+1)+j;b=a+ne+1;t+=[[a,b,a+1],[b,b+1,a+1]]
    return np.array(p),np.array(n),np.array(u),np.array(c),np.array(al),np.array(t)
VORT=dirz(172.,62.)
def dal_vortice(gir=.35,av=.25):
    def f(p,n):
        r=norm(p-CR);v=r-VORT;v=v-n*(v@n);v=norm(v);g_=np.cross(n,v);return v+g_*gir+np.array([0,0,av])*max(0,n[1])
    return f
def stile(nome,seme=1):
    global rng;rng=np.random.RandomState(seme*77+3);H=Chioma();r=np.random.RandomState(seme)
    if nome in('corti','ciuffo','mossi'):
        n={'corti':520,'ciuffo':500,'mossi':400}[nome];S_=semi(n);S_=S_[np.argsort(S_[:,1])] # dal basso all'alto
        for k,(a,e) in enumerate(S_):
            alto=np.clip((e-5)/45,0,1);fr=np.clip(1-abs(a)/75,0,1)*np.clip((e-20)/8,0,1)
            # attorno alle orecchie e sulla nuca: corti, fini, pettinati in giu'
            oa=orlo(a);lt=np.clip(1-(e-oa)/16,0,1)*np.clip((abs(a)-48)/14,0,1)
            if lt>(.25 if nome!='mossi' else .45):
                b0=dal_vortice(.25,.15);f=lambda p,n,b0=b0,lt=lt:b0(p,n)*(1-lt)+np.array([0,-1.,-.25 if abs(a)<95 else 0.])*lt
                H.metti(*ciocca(a,e,(1.75+1.4*(1-lt))*r.uniform(.75,1.2),r.uniform(.6,.95),f,alza=.10,grav=.03,passi=3,sp=.2,caos=.10,seme=k),r.randint(0,6),r.uniform(.88,1.06),k,radice=.9);continue
            if nome=='corti':L_=1.7+2.0*alto+.3*fr;f=dal_vortice(.35,.35);C_=ciocca(a,e,L_*r.uniform(.85,1.15),r.uniform(1.1,1.8),f,alza=.22+.22*alto,grav=.05,passi=4,sp=.22+.35*alto,caos=.16,seme=k)
            elif nome=='ciuffo':
                b=dal_vortice(.2,.1);f=(lambda p,n,b=b,alto=alto:b(p,n)*(1-.75*alto)+np.array([1.,.0,.45])*alto*.95);L_=1.5+4.2*alto;C_=ciocca(a,e,L_*r.uniform(.85,1.15),r.uniform(1.6,2.4),f,alza=.22+.42*alto,grav=.07,passi=5,sp=.2+.6*alto,caos=.13,seme=k)
            else:f=dal_vortice(.4,.25);L_=2.2+3.6*alto;C_=ciocca(a,e,L_*r.uniform(.8,1.2),r.uniform(1.3,2.0),f,alza=.45+.35*alto,grav=.05,passi=6,onda=(.42,7.5),sp=.3+.65*alto,caos=.38,seme=k)
            H.metti(*C_,r.randint(0,6),r.uniform(.86,1.1),k,radice=.82)
    elif nome=='ricci': # corti e fitti, africani
        for k,(a,e) in enumerate(semi(640)):
            alto=np.clip((e+5)/50,0,1);f=lambda p,n:np.random.RandomState(k).randn(3);C_=ciocca(a,e,(.9+.9*alto)*r.uniform(.8,1.2),r.uniform(.7,1.15),f,alza=1.6,grav=0,passi=3,onda=(.22,6),sp=.15,caos=.6,seme=k);H.metti(*C_,6,r.uniform(.78,1.1),k,radice=.7)
    elif nome=='coda':
        O=[[a,e+(3 if a<60 else 0)] for a,e in ORLO];N_=np.array(CR+dirz(180.,24.)*0);nodo,nn=cute(180.,20.);nodo=nodo+nn*.9
        for k,(a,e) in enumerate(semi(230,O,1)):
            f=lambda p,n:norm(nodo-p)+np.array([0,.25*np.clip((nodo-p)[2]*-.12,0,1),0]);p0,_=cute(a,e);L_=np.linalg.norm(nodo-p0)*1.22;C_=ciocca(a,e,max(1.5,min(L_,11)),r.uniform(1.6,2.3),f,alza=.1,grav=0,passi=5,sp=.3,caos=.05,seme=k,cute_=True,ade=.8);H.metti(*C_,r.randint(0,4),r.uniform(.86,1.08),k,u1=.72)
        for k in range(46): # la coda: cade dietro con una pancia
            r2=np.random.RandomState(900+k);th=r2.uniform(0,6.28);ra=r2.uniform(.2,1.);q=np.linspace(0,1,8);Lc=11.5*r2.uniform(.82,1.08);x=np.cos(th)*ra*(.5+1.25*np.sin(np.pi*np.clip(q*.85+.08,0,1)));y=1.0*np.sin(q*2.6)-Lc*q**1.35;z_=-(1.0+2.6*np.sin(np.clip(q*2.2,0,1.57)))+np.sin(th)*ra*(.5+1.0*np.sin(np.pi*np.clip(q*.85+.08,0,1)))+1.6*q*q
            pts=nodo+np.stack([x,y,z_],1);tt=norm(np.gradient(pts,axis=0));o=norm(np.stack([np.full(8,np.cos(th)),np.zeros(8),np.full(8,np.sin(th)*1.)-.2],1));la=norm(np.cross(tt,o));w=np.array([.35,.7,.9,1,1,.95,.8,.55])*1.05/1.;H.metti(pts-la*w[:,None]*.8,pts+la*w[:,None]*.8,o,tt,k%6,r2.uniform(.82,1.1),k,radice=.85)
    elif nome in('caschetto','lunghi'):
        lun=nome=='lunghi';riga=8. if lun else 0.
        for k,(a,e) in enumerate(semi(420 if lun else 380,ORLO,1)):
            p0,n0=cute(a,e);fr=(abs(a)<60 and e>18 and e<62 and not lun)
            s_=1 if p0[0]>(1.6 if lun else 0) else -1
            if fr:f=lambda p,n:np.array([p[0]*.02,-.35,1.]);L_=max(2.,(p0[1]-(le[1]+.115*alt)*CM)*1.15+2.2);C_=ciocca(a,e,min(L_,8.5)*r.uniform(.93,1.05),r.uniform(1.5,2.2),f,alza=.15,grav=.35,passi=6,sp=.35,caos=.05,seme=k)
            else:
                fondo=(le[1]-(.80 if lun else .43)*alt)*CM;L_=(p0[1]-fondo)*1.06+max(0,abs(p0[0])<6)*2.5
                f=lambda p,n,s_=s_:np.array([s_*1.5*np.clip((p[1]-CR[1])/5,0,1)-s_*(.10 if abs(p[0])>6 else 0.),-1.,(-.45 if p[1]>le[1]*CM else -.05)*(1 if p[2]>CR[2]-2 else 0)]) ;C_=ciocca(a,e,L_*r.uniform(.93,1.05),r.uniform(1.8,2.6),f,alza=.10,grav=.30,passi=9 if lun else 8,sp=.30,caos=.05,seme=k,onda=(.18,4) if lun else (0,0))
            H.metti(*C_,r.randint(0,6),r.uniform(.84,1.1),k)
    return H.fine()
def atlante():
    """8 strisce 64x512 (poi ridotte): 6 lisce, 2 ricce; grigio = tono del capello, alfa = capello"""
    w,h=128,1024;I=np.zeros((h,w*8,2),np.float32);r=np.random.RandomState(3)
    for s in range(8):
        a=np.zeros((h,w),np.float32);t=np.zeros((h,w),np.float32)+.8;ric=s==6
        for i in range(74 if not ric else 60):
            x0=r.uniform(.06,.94)*w;fine_=h*(r.uniform(.72,1.) if r.rand()<.75 else r.uniform(.45,.8));cx=w/2;x1=cx+(x0-cx)*r.uniform(.45,1.05);q=np.linspace(0,1,46);x=x0+(x1-x0)*q**1.5+(np.sin(q*r.uniform(2,5)+r.uniform(0,6))*3 if not ric else np.sin(q*r.uniform(16,26)+r.uniform(0,6))*r.uniform(5,11));y=q*fine_;g_=r.uniform(.5,1.)
            pt=np.stack([x,y],1);
            for j in range(45):
                sp=max(1,int(round((4.2 if not ric else 5)*(1-.72*max(0,q[j]-.45)/.55))));cv2.line(a,tuple(int(v*8) for v in pt[j]),tuple(int(v*8) for v in pt[j+1]),1.,sp,cv2.LINE_AA,3);cv2.line(t,tuple(int(v*8) for v in pt[j]),tuple(int(v*8) for v in pt[j+1]),float(g_),sp,cv2.LINE_AA,3)
        I[:,s*w:(s+1)*w,0]=t;I[:,s*w:(s+1)*w,1]=np.clip(a,0,1)
        if s==7: # il fondo: capelli fitti, tutto pieno
            t[:]=.62
            for i in range(420):x=r.uniform(0,w);y=r.uniform(-300,h);cv2.line(t,(int(x*8),int(y*8)),(int((x+r.uniform(-6,6))*8),int((y+r.uniform(200,500))*8)),float(r.uniform(.45,1.)),int(r.choice([2,3,4])),cv2.LINE_AA,3)
            a[:]=1;I[:,s*w:,0]=t;I[:,s*w:,1]=1;continue
        I[:26,s*w:(s+1)*w,1]*=np.linspace(0,1,26)[:,None]
    t=cv2.resize(I[...,0],(512,512),interpolation=cv2.INTER_AREA);a=cv2.resize(I[...,1],(512,512),interpolation=cv2.INTER_AREA);return t,a
