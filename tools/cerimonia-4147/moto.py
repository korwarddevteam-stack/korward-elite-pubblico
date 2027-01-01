# ballo ripreso -> rotazioni nel mondo rispetto al riposo del corpo, per le 22 ossa che restano (+ dita), con le misure del corpo nuovo
import numpy as np,pickle
OSSA=[('pelvis',None),('spine','pelvis'),('spine1','spine'),('spine2','spine1'),('neck','spine2'),('head','neck')]
for s in 'LR': OSSA+=[(s+'clav','neck' if 0 else 'spine2'),(s+'up',s+'clav'),(s+'fore',s+'up'),(s+'hand',s+'fore'),(s+'thigh','pelvis'),(s+'calf',s+'thigh'),(s+'foot',s+'calf'),(s+'toe',s+'foot')]
DITA=[]
for s in 'LR':
    for d in range(5):
        for j in range(3): OSSA.append((f'{s}f{d}{j}',f'{s}hand' if j==0 else f'{s}f{d}{j-1}'));DITA.append(f'{s}f{d}{j}')
def bip(n):
    B={'pelvis':'Pelvis','spine':'Spine','spine1':'Spine1','spine2':'Spine2','neck':'Neck','head':'Head'}
    if n in B:return 'Bip01 '+B[n]
    s=n[0];k=n[1:]
    if k[0]=='f' and k[1:].isdigit(): return f'Bip01 {s} Finger{k[1]}'+('' if k[2]=='0' else k[2])
    return f'Bip01 {s} '+dict(clav='Clavicle',up='UpperArm',fore='Forearm',hand='Hand',thigh='Thigh',calf='Calf',foot='Foot',toe='Toe0')[k]
def mix(n):
    B={'pelvis':'Hips','spine':'Spine','spine1':'Spine1','spine2':'Spine2','neck':'Neck','head':'Head'}
    if n in B:return 'mixamorig:'+B[n]
    s={'L':'Left','R':'Right'}[n[0]];k=n[1:]
    if k[0]=='f' and k[1:].isdigit(): return f'mixamorig:{s}Hand'+['Thumb','Index','Middle','Ring','Pinky'][int(k[1])]+str(int(k[2])+1)
    return f'mixamorig:{s}'+dict(clav='Shoulder',up='Arm',fore='ForeArm',hand='Hand',thigh='UpLeg',calf='Leg',foot='Foot',toe='ToeBase')[k]
NOMI=[n for n,_ in OSSA];PAD=[None if p is None else NOMI.index(p) for _,p in OSSA]
def nz(v):return v/np.linalg.norm(v,axis=-1,keepdims=True)
def swing(a,b):
    a,b=nz(a),nz(b);v=np.cross(a,b);c=a@b;K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
def frame(x,y):
    x=nz(x);y=nz(y-x*(y@x));return np.stack([x,y,np.cross(x,y)],1)
def dirs(P):
    """direzioni di riposo: ogni osso verso il figlio; la mano con piano del palmo"""
    D={};g=lambda n:P[NOMI.index(n)]
    for s in 'LR':
        for a,b in [('up','fore'),('fore','hand'),('thigh','calf'),('calf','foot'),('foot','toe')]:D[s+a]=g(s+b)-g(s+a)
        D[s+'hand']=(g(s+'f20')-g(s+'hand'),g(s+'f10')-g(s+'f40'))
        for d in range(5):
            for j in range(2):D[f'{s}f{d}{j}']=g(f'{s}f{d}{j+1}')-g(f'{s}f{d}{j}')
            D[f'{s}f{d}2']=D[f'{s}f{d}1']
    return D
def porta(m,P0,nomef):
    """m = ripresa; P0 = giunti di riposo del corpo nuovo"""
    ix=[m['n'].index(nomef(n)) for n in NOMI];Ps=m['T0'][ix];Ds=dirs(Ps);Dd=dirs(P0);F=len(m['R']);Q=np.zeros((F,len(NOMI),3,3))
    for k,n in enumerate(NOMI):
        d=np.einsum('fab,cb->fac',m['R'][:,ix[k]],m['R0'][ix[k]]);A=np.eye(3)
        if n in Ds:
            if n.endswith('hand'):A=frame(*Ds[n])@frame(*Dd[n]).T
            elif n[1]=='f' and n[2:].isdigit():
                h=n[0]+'hand';H=frame(*Ds[h])@frame(*Dd[h]).T;A=swing(H@Dd[n],Ds[n])@H
            else:A=swing(Dd[n],Ds[n])
        Q[:,k]=d@A
    leg=lambda P:np.linalg.norm(P[NOMI.index('Lthigh')]-P[NOMI.index('Lcalf')])+np.linalg.norm(P[NOMI.index('Lcalf')]-P[NOMI.index('Lfoot')])
    r=leg(P0)/leg(Ps);B=m['T'][:,ix[0]]*r
    return Q,B
def fk(Q,B,P0):
    F=len(Q);P=np.zeros((F,len(NOMI),3))
    for k,p in enumerate(PAD):P[:,k]=B if p is None else P[:,p]+np.einsum('fab,b->fa',Q[:,p],P0[k]-P0[p])
    return P
