# largo.py <lod0.glb> <cartella glb ridotti> <cartella trame> [materiale, Material.001 = braccia; HyperLeg = gambe]: dove i triangoli ridotti escono dai pezzi della trama il colore si prende dal punto piu' vicino del corpo pieno
import sys,io,json,struct,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as N
from scipy.spatial import cKDTree
F0,G,T=sys.argv[1:4];M=(sys.argv+['Material.001'])[4];PRE=''if M=='Material.001'else M;T8={5126:np.float32,5123:np.uint16,5125:np.uint32}
def leggi(p):
    b=open(p,'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);o=28+n;R=[]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];t=T8[a['componentType']];c={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']];s=v.get('byteStride') or np.dtype(t).itemsize*c
        return np.lib.stride_tricks.as_strided(np.frombuffer(b,t,count=1,offset=o+v.get('byteOffset',0)+a.get('byteOffset',0)),(a['count'],c),(s,np.dtype(t).itemsize)).astype(float)
    for m in j['meshes']:
        q=m['primitives'][0]
        if j['materials'][q['material']]['name'].startswith(globals().get('M','Material.001')):R.append((acc(q['attributes']['POSITION']),acc(q['attributes']['TEXCOORD_0']),acc(q['indices']).astype(int).reshape(-1,3),acc(q['attributes']['NORMAL'])))
    return R
pieno=leggi(F0);rng=np.random.default_rng(1);A=[]
for P,U,I,Nn in pieno:
    p=P[I];ar=np.linalg.norm(np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]),axis=1);t=rng.choice(len(I),250000,p=ar/ar.sum());r=rng.random((250000,2));f=r.sum(1)>1;r[f]=1-r[f];w=np.c_[r,1-r.sum(1)][:,:,None]
    A.append((cKDTree(np.c_[(P[I[t]]*w).sum(1),(Nn[I[t]]*w).sum(1)*.01]),(U[I[t]]*w).sum(1)))
for l in ('lod0','lod1','lod2'):
    a=np.array(Image.open(f'{T}/{PRE}{l}.webp').convert('RGBA'));S=a.shape[0];c=a.copy();im=Image.new('L',(S*4,S*4));d=ImageDraw.Draw(im)
    for P,U,I,_ in pieno:
        for t in I:d.polygon([tuple(U[i]*S*4) for i in t],fill=255)
    m=(np.array(im.resize((S,S),Image.BOX))>=250);m=N.binary_erosion(m,iterations=max(1,S//512));fatto=m.copy();tot=0
    for (P,U,I,Nn),(K,V) in zip((pieno if l=='lod0' else leggi(f'{G}/cgtrader-review-{l}-kit-adapter.glb')),A):
        for t in I:
            q=U[t]*S-.5;lo=np.maximum(np.floor(q.min(0)-2).astype(int),0);hi=np.minimum(np.ceil(q.max(0)+2).astype(int),S-1);X,Y=np.meshgrid(np.arange(lo[0],hi[0]+1),np.arange(lo[1],hi[1]+1));D=np.array([q[0]-q[2],q[1]-q[2]]).T
            if abs(np.linalg.det(D))<1e-6:continue
            w=np.linalg.solve(D,np.stack([X.ravel()-q[2][0],Y.ravel()-q[2][1]]));w=np.vstack([w,1-w.sum(0)]).T;h=1/np.array([np.linalg.norm(q[(k+1)%3]-q[(k+2)%3])/abs(np.linalg.det(D)) for k in range(3)])
            # dentro il triangolo o entro 1,5 punti dal suo lato
            ok=((w*h)>-1.5).all(1);x,y=X.ravel()[ok],Y.ravel()[ok];w=np.clip(w[ok],0,1);w/=w.sum(1,keepdims=True);e=~fatto[y,x]
            if not e.any():continue
            x,y,w=x[e],y[e],w[e];_,k=K.query(np.c_[w@P[t],w@Nn[t]*.01]);u=np.clip((V[k]*S).astype(int),0,S-1)
            # la trama d'origine un punto dentro il pezzo
            c[y,x]=a[u[:,1],u[:,0]];fatto[y,x]=True;tot+=len(x)
    buono=fatto&(c[...,3]>=250);d_,(y,x)=N.distance_transform_edt(~buono,return_indices=True);z=(d_>0)&(d_<S/24);c[z]=c[y[z],x[z]];c[...,3]=np.where(buono|z,255,c[...,3])
    Image.fromarray(c).save(f'{T}/{PRE}{l}-largo.webp',quality=86,method=6);print(l,'punti ricalcolati',tot)
