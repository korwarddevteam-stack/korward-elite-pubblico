# da una ripresa CMU (BVH) a un piccolo GLB: per ogni osso la rotazione nel mondo rispetto alla posa a T, per il bacino la strada in lunghezze di coscia
import sys,json,struct;from bvh import *
MAP=dict(pelvis='Hips',spine_01='LowerBack',spine_02='Spine',spine_03='Spine1',neck_01='Neck1',head='Head',clavicle_l='LeftShoulder',upperarm_l='LeftArm',lowerarm_l='LeftForeArm',hand_l='LeftHand',thigh_l='LeftUpLeg',calf_l='LeftLeg',foot_l='LeftFoot',ball_l='LeftToeBase')
MAP.update({k[:-1]+'r':v.replace('Left','Right') for k,v in MAP.items() if k.endswith('_l')})
def quat(R):
    K=np.zeros(R.shape[:-2]+(4,4));a=R
    K[...,0,0]=a[...,0,0]-a[...,1,1]-a[...,2,2];K[...,1,1]=a[...,1,1]-a[...,0,0]-a[...,2,2];K[...,2,2]=a[...,2,2]-a[...,0,0]-a[...,1,1];K[...,3,3]=a[...,0,0]+a[...,1,1]+a[...,2,2]
    K[...,0,1]=K[...,1,0]=a[...,1,0]+a[...,0,1];K[...,0,2]=K[...,2,0]=a[...,2,0]+a[...,0,2];K[...,1,2]=K[...,2,1]=a[...,2,1]+a[...,1,2]
    K[...,0,3]=K[...,3,0]=a[...,2,1]-a[...,1,2];K[...,1,3]=K[...,3,1]=a[...,0,2]-a[...,2,0];K[...,2,3]=K[...,3,2]=a[...,1,0]-a[...,0,1]
    return np.linalg.eigh(K)[1][...,:,-1]
def slerp(a,b,t):
    d=(a*b).sum(-1,keepdims=True);b=np.where(d<0,-b,b);q=a*(1-t)+b*t;return q/np.linalg.norm(q,axis=-1,keepdims=True)
class Clip: pass
def leggi(p,step=4):
    m=B(p,step);c=Clip();c.m=m;c.dt=m.dt;R0=m.R[0];c.names=list(MAP);I=[m.i[MAP[k]] for k in c.names]
    c.q=quat(np.einsum('njab,jcb->njac',m.R[:,I],R0[I]));c.leg=np.linalg.norm(m.off[m.i['LeftLeg']]);c.fl=min(m.p('LeftToeBase')[5:,1].min(),m.p('RightToeBase')[5:,1].min());c.p=m.p('Hips').copy();c.p[:,1]-=c.fl;c.p/=c.leg
    c.h={k:(m.p(v)-m.p('Hips'))/c.leg for k,v in MAP.items()};return c
def mulq(a,b):
    ax,ay,az,aw=[a[...,i] for i in range(4)];bx,by,bz,bw=[b[...,i] for i in range(4)]
    return np.stack([aw*bx+ax*bw+ay*bz-az*by,aw*by-ax*bz+ay*bw+az*bx,aw*bz+ax*by-ay*bx+az*bw,aw*bw-ax*bx-ay*by-az*bz],-1)
def gira(q,p,th):
    y=np.array([0,np.sin(th/2),0,np.cos(th/2)]);q=mulq(np.broadcast_to(y,q.shape),q);c,s=np.cos(th),np.sin(th);p=np.stack([p[...,0]*c+p[...,2]*s,p[...,1],-p[...,0]*s+p[...,2]*c],-1);return q,p
def monta(c,pezzi,fade=5):
    """pezzi [(da,a),...] fotogrammi; fra un pezzo e l'altro sfuma sovrapponendo «fade» fotogrammi prima e dopo; la strada continua"""
    Q=[];P=[];off=np.zeros(3)
    for k,(a,b) in enumerate(pezzi):
        q=c.q[a:b].copy();p=c.p[a:b].copy()
        if k:
            a0,b0=pezzi[k-1];off=off+(c.p[b0]-c.p[a])*[1,0,1]
            n=fade
            # coda del pezzo prima, oltre il taglio, sfumata sull'inizio di questo
            w=(np.arange(2*n)+0.5)/(2*n);w=w*w*(3-2*w)
            for i in range(2*n):
                if i<n: # ultimi n del pezzo prima verso questo
                    j=len(Q)-n+i;qa=Q[j];Q[j]=slerp(qa,c.q[a-n+i],w[i]);pb=c.p[a-n+i]+off;P[j]=P[j]*(1-w[i])+pb*w[i]
                else:
                    q[i-n]=slerp(c.q[b0+i-n],q[i-n],w[i]);pa=c.p[b0+i-n]+offp;p[i-n]=(pa-off)*(1-w[i])+p[i-n]*w[i]
        Q+=list(q);P+=list(p+off);offp=off
    Q=np.array(Q)
    for i in range(1,len(Q)):Q[i]=np.where((Q[i]*Q[i-1]).sum(-1,keepdims=True)<0,-Q[i],Q[i])
    return Q,np.array(P)
def liscia(x,s=1.0):
    k=np.exp(-0.5*(np.arange(-3,4)/s)**2);k/=k.sum();y=np.pad(x,[(3,3)]+[(0,0)]*(x.ndim-1),mode='edge');return sum(k[i]*y[i:len(y)-6+i] for i in range(7))
def tempo(Q,P,dt,ritmo,fps=24):
    """ritmo(t clip) = velocita'; ricampiona a fps"""
    n=len(Q);t=np.arange(n)*dt;v=np.array([ritmo(x) for x in t]);T=np.concatenate([[0],np.cumsum(dt/((v[1:]+v[:-1])/2))]);S=np.arange(0,T[-1],1/fps);x=np.interp(S,T,np.arange(n));i=np.minimum(x.astype(int),n-2);f=(x-i)
    return S,slerp(Q[i],Q[i+1],f[:,None,None]),P[i]*(1-f[:,None])+P[i+1]*f[:,None],T
def glb(path,clips,names):
    bin_=b'';acc=[];bv=[];an=[]
    def add(a,ct,ty,norm=False,mm=False):
        nonlocal bin_
        b=a.tobytes();bv.append(dict(buffer=0,byteOffset=len(bin_),byteLength=len(b)));bin_+=b+b'\0'*(-len(b)%4);d=dict(bufferView=len(bv)-1,componentType=ct,count=len(a),type=ty)
        if norm:d['normalized']=True
        if mm:d['min']=[float(a.min())];d['max']=[float(a.max())]
        acc.append(d);return len(acc)-1
    for nm,(S,Q,P) in clips.items():
        ti=add(S.astype('<f4'),5126,'SCALAR',mm=True);sm=[];ch=[]
        for j,k in enumerate(names):
            sm.append(dict(input=ti,output=add(np.round(Q[:,j]*32767).astype('<i2'),5122,'VEC4',True),interpolation='LINEAR'));ch.append(dict(sampler=len(sm)-1,target=dict(node=j,path='rotation')))
        sm.append(dict(input=ti,output=add(P.astype('<f4'),5126,'VEC3'),interpolation='LINEAR'));ch.append(dict(sampler=len(sm)-1,target=dict(node=0,path='translation')))
        an.append(dict(name=nm,samplers=sm,channels=ch))
    g=dict(asset=dict(version='2.0',generator='riprese CMU, tools/mocap-4063'),scene=0,scenes=[dict(nodes=list(range(len(names))))],nodes=[dict(name=k) for k in names],animations=an,accessors=acc,bufferViews=bv,buffers=[dict(byteLength=len(bin_))])
    j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4);open(path,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(j)+len(bin_))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(bin_),b'BIN\0')+bin_);print(path,28+len(j)+len(bin_))
