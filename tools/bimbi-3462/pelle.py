from cuoci import *
def g(a,s):return cv2.GaussianBlur(a,(0,0),s)
OCCHIO={}
def specchia(A,n):
    """i due occhi e le due sopracciglia uguali: si prende il lato indicato (0 = sinistra della foto) e si riporta dall'altra parte"""
    lato=OCCHIO.get(n,0);ax=L[[168,6,197,1,152,10],0].mean();da,a=(( [*OCD,*SOD],[*OCS,*SOS]) if lato==0 else ([*OCS,*SOS],[*OCD,*SOD]))
    from scipy.interpolate import RBFInterpolator as R_
    r=R_(L[a],L[da],smoothing=4.,kernel='thin_plate_spline',degree=1);g_=np.stack(np.meshgrid(np.arange(0,S0,8),np.arange(0,S0,8)),-1).reshape(-1,2).astype(float);M=r(g_).reshape(S0//8,S0//8,2).astype(np.float32);yy,xx=np.mgrid[0:S0,0:S0].astype(np.float32);M=cv2.remap(M,xx/8,yy/8,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);B=cv2.remap(A,M[...,0],M[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    m=masch(L,a,9,34)[...,None].astype(np.float32);an=masch(L,a,3,60)-masch(L,a,3,34)>.5;d=np.median(A[an],0)-np.median(B[an],0);return A*(1-m)+(B+d*.8)*m
def visoB(n,sop=.46):
    """viso di fronte, senza luce di studio, barba ne' rughe; ritorna (bgr float, maschera del viso fotografico, tinta media)"""
    A=specchia(sul_viso(n).astype(np.float32),n);lab=cv2.cvtColor(A/255,cv2.COLOR_BGR2LAB)
    ov=masch(L,OVAL,1);ovs=masch(L,OVAL,1,-0) # convesso
    occ=np.maximum(masch(L,OCD,5,16),masch(L,OCS,5,16));bo=masch(L,LAB,4,8);so=np.maximum(masch(L,SOD,9,26),masch(L,SOS,9,26));nar=masch(L,[98,327,2,97,326,64,294],5,8)
    # la pelle di riferimento: guance e fronte
    gu=np.maximum(masch(L,[50,101,118,117,123,187,205],4),masch(L,[280,330,347,346,352,411,425],4));m0=gu>.5;med=np.median(lab[m0],0)
    tieni=np.clip(np.maximum.reduce([occ,bo,so,nar]),0,1)
    pel=(ov>.5)&(tieni<.05)&(np.abs(lab[...,0]-med[0])<28)&(np.abs(lab[...,1]-med[1])<16)
    w=pel.astype(np.float32)
    def bassa(x,s):return g(x*w[...,None],s)/np.maximum(1e-4,g(w,s))[...,None]
    lo=bassa(lab,34);lo2=bassa(lab,8) # luce larga, macchie medie
    pieno=np.where(w[...,None]>0,lab,lo2)
    det=pieno-g(pieno,5) # grana fine
    # tinta pulita: media + 35% della variazione larga + rossore dei bambini
    y=np.zeros((S0,S0),np.float32);yy,xx=np.mgrid[0:S0,0:S0]
    def mac(c,rx,ry):return np.exp(-(((xx-c[0])/rx)**2+((yy-c[1])/ry)**2))
    D=np.hypot(*(L[33]-L[263]));cd=(L[50]+L[205])/2;cs=(L[280]+L[425])/2
    ros=mac(cd,.23*D,.18*D)+mac(cs,.23*D,.18*D)+.7*mac(L[4],.10*D,.08*D)+.25*mac(L[199],.14*D,.08*D)
    sc=med[0]<52
    fw=g(cv2.erode(w,np.ones((9,9))),4)[...,None]
    base=med+.38*(lo-med)*np.array([1,.8,.6])+fw*(.30*(lo2-lo)*np.array([1,1,.7])+.55*det*np.array([1,.7,.7]))
    # barba: sotto il naso niente scuro ne' verdognolo
    sotto=1/(1+np.exp(-(yy-(L[2][1]+4))/6.));giu=np.clip(base-med,None,0);base-=sotto[...,None]*giu*np.array([.85,.8,.6])
    base[...,0]-=ros*(1.6 if not sc else 1.0);base[...,1]+=ros*(5.2 if not sc else 2.6);base[...,2]+=ros*1.0
    # la parte da tenere com'e' (occhi, bocca, sopracciglia, narici), portata alla luce della base
    cor=lab+(med+.38*(lo-med)-lo)
    # occhi: piu' luminosi, occhiaie leggere
    out=base.copy()
    out=out*(1-occ[...,None])+(cor*.93+base*.07)*occ[...,None]
    b2=cor.copy();b2[...,1]=med[1]+(b2[...,1]-med[1])*.55;b2[...,2]=med[2]+(b2[...,2]-med[2])*.75;b2[...,0]=b2[...,0]*.80+.20*(med[0]-5);out=out*(1-bo[...,None])+b2*bo[...,None]
    out=out*(1-nar[...,None]*.8)+(cor*.6+base*.4)*nar[...,None]*.8
    s2=base+(cor-base)*(1-sop);so1=so*(1-occ);out=out*(1-(so*occ)[...,None])+(out*.6+s2*.4)*(so*occ)[...,None];out=out*(1-so1[...,None])+s2*so1[...,None]
    v=np.clip(cv2.cvtColor(out.astype(np.float32),cv2.COLOR_LAB2BGR),0,1);return v,med,(occ,bo,so,nar)
def trama(n,capelli=None,**k):
    v,med,_=visoB(n,**k);A,tid=campi();X=A[...,0].astype(np.float32);Y=A[...,1].astype(np.float32);Nz=A[...,2:5]/np.maximum(1e-6,np.linalg.norm(A[...,2:5],axis=2,keepdims=True));Q=A[...,5:8]
    f=cv2.remap(v,X,Y,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    # quanto vale la foto: dentro l'ovale (ristretto) e rivolto in avanti
    ov=np.zeros((S0,S0),np.uint8);c=L[OVAL].mean(0);cv2.fillPoly(ov,[((L[OVAL]-c)*.93+c).astype(np.int32)],255);ov=g(ov.astype(np.float32)/255,16)
    w=cv2.remap(ov,X,Y,cv2.INTER_LINEAR)*np.clip((Nz[...,2]-.12)/.35,0,1);occhio=tid>=0
    # occhio e palpebre: sempre foto
    e=np.maximum(masch(L,OCD,5,16),masch(L,OCS,5,16)).astype(np.float32);w=np.maximum(w,cv2.remap(e,X,Y,cv2.INTER_LINEAR)*(Nz[...,2]>.0))
    lb=masch(L,LAB,3,4).astype(np.float32);w=np.maximum(w,cv2.remap(lb,X,Y,cv2.INTER_LINEAR)*(Q[...,2]>C[2]))
    rs=np.random.RandomState(n);gr=g(rs.randn(W,W).astype(np.float32),1.2)*2.2+g(rs.randn(W,W).astype(np.float32),14)*14
    pl=np.repeat(med[None,None],W,0).repeat(W,1).astype(np.float32).copy();pl[...,0]+=gr*.6;pl[...,1]+=g(rs.randn(W,W).astype(np.float32),30)*30*.35
    orec=(np.abs(Q[...,0])>.86*np.abs(P[T[:nt],0]).max()*.0+ORE).astype(np.float32)*(Q[...,1]>EB)*(Q[...,1]<ET);orec=g(orec,6);pl[...,1]+=orec*5;pl[...,0]-=orec*2
    p=np.clip(cv2.cvtColor(pl.astype(np.float32),cv2.COLOR_LAB2BGR),0,1);t=f*w[...,None]+p*(1-w[...,None]);b=tid<0
    if b.any():t[b]=np.clip(cv2.cvtColor(med[None,None].astype(np.float32),cv2.COLOR_LAB2BGR)[0,0],0,1)
    # il taglio della bocca: dove la maglia non copre si vede l'ombra fra le labbra
    mb=cv2.dilate(cv2.remap(masch(L,LAB,1,2).astype(np.float32),X,Y,cv2.INTER_LINEAR)*(tid>=0),np.ones((13,13)))>.5;q=g((mb&(tid<0)).astype(np.float32),1.3);q=np.clip(q*2.2,0,1)[...,None];t=t*(1-q)+np.clip(cv2.cvtColor(med[None,None].astype(np.float32),cv2.COLOR_LAB2BGR)[0,0],0,1)*np.array([.25,.25,.33])*q
    return t,med
# orecchie: fuori dalla larghezza del cranio
ORE=.0
_h=P[T[:nt]].reshape(-1,3);_z=(_h[:,1]>le[1]-.25*alt)&(_h[:,1]<le[1]+.12*alt);ORE=np.abs(_h[_z,0]).max()*.90;EB=le[1]-.30*alt;ET=le[1]+.15*alt
def vedi(P1,t,az=0,S=420,z0=1.0,luce=True,TT=None):
    TT=T if TT is None else TT;c,s=np.cos(az),np.sin(az);X=P1[:,0]*c-(P1[:,2]-C[2])*s;Z=P1[:,0]*s+(P1[:,2]-C[2])*c;top=P1[:13380,1].max();l1=P1[13606:13614].mean(0);al=2*(top-l1[1]);sc=S*.62/al*z0
    Nn=normali(P1,TT);n=np.stack([Nn[:,0]*c-Nn[:,2]*s,Nn[:,1],Nn[:,0]*s+Nn[:,2]*c],1);sh=np.clip(n@np.array([-.35,.45,.82]),0,1)*.62+.42
    n1=len(P1);U=UV.copy();cav=np.ptp(U[TT][:,:,0],1)>.5;Tq=TT.copy();Pd=np.stack([X,P1[:,1],Z],1);m=U[TT][:,:,0]<.5;U2=np.concatenate([U,U+[1,0]]);Tq[cav]=np.where(m[cav],TT[cav]+n1,TT[cav]);XY=np.stack([S/2+X*sc,S*.50-(P1[:,1]-l1[1])*sc],1)
    im,_,tid=raster(np.concatenate([XY,XY]),np.concatenate([Z,Z]),Tq,S,S,np.concatenate([np.concatenate([U,sh[:,None]],1),np.concatenate([U+[1,0],sh[:,None]],1)]))
    o=cv2.remap(t.astype(np.float32),((im[...,0]%1)*W-.5).astype(np.float32),((1-im[...,1])*W-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)*im[...,2:3];o[tid<0]=(.72,.65,.56);return np.clip(o*255,0,255)
if __name__=='__main__':
    R=[]
    for n,a,ms,et in ((617,5,1,(1,0,0)),(472,7,1,(1,0,0)),(871,6,0,(1,0,0)),(248,7,1,(0,1,0)),(943,9,1,(.6,.4,0)),(500,4,1,(1,0,0))):
        t,_=trama(n);P1=corpo(a,ms,et);R.append(np.vstack([vedi(P1,t,0),vedi(P1,t,.75)]))
        if n==617:cv2.imwrite('t617.jpg',t*255)
    cv2.imwrite('v.jpg',np.hstack(R))
