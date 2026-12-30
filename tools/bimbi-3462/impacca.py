"""pieno.npz + snello.json + capelli.npz -> assets/bimbi/forme.bin (testa + capelli) e forme.json dentro lo stesso file"""
import json,struct,sys
import numpy as np;from scipy.spatial import cKDTree
Z=np.load('pieno.npz',allow_pickle=True);S=json.load(open('snello.json'));a=np.array(S['a']);b=np.array(S['b']);us=np.unique(np.concatenate([a,b]));rin=-np.ones(Z['pos'].shape[1],int);
# prima i vertici del modello leggero, poi gli altri
ub=np.unique(b);ua=np.setdiff1d(us,ub);us=np.concatenate([ub,ua]);rin[us]=np.arange(len(us));B=bytearray();T={}
def metti(n,x,t):
    x=np.ascontiguousarray(x,dtype=t)
    while len(B)%4:B.append(0)
    T[n]=[len(B),x.size,{'<i2':'i2','<u2':'u2','|u1':'u1','|i1':'i1'}[x.dtype.str]];B.extend(x.tobytes())
Q=20000.;pos=Z['pos'][:,us];M=Z['M'][:,us];n=len(us)
metti('pos',np.round(pos*Q).clip(-32767,32767),'<i2')
sc=[];mm=[]
for m in M:k=float(np.abs(m).max()) or 1.;sc.append(k/127);mm.append(np.round(m/k*127))
metti('forme',np.array(mm),'i1');metti('nor',np.round(Z['nor'][us]*127),'i1');metti('uv',np.round(Z['uv'][us]*32000),'<u2');metti('tri',rin[a],'<u2');metti('triB',rin[b],'<u2')
C=np.load('capelli.npz');st=sorted({k.rsplit('_',1)[0] for k in C.files});base=pos[2]*0+Z['pos'][:,us][2];kt=cKDTree(base);cap={}
for s in st:
    g=lambda k:C[f'{s}_{k}'];p=g('p');d,i=kt.query(p,k=3);w=1/(d+.02);w/=w.sum(1,keepdims=True);w8=np.round(w*255)
    metti(s+'.p',np.round(p*Q).clip(-32767,32767),'<i2');metti(s+'.n',np.round(g('n')*127),'i1');metti(s+'.u',np.round(g('u')*32000),'<u2');metti(s+'.c',np.stack([g('c').clip(0,1.2)/1.2*255,g('a')*255],1),'u1');metti(s+'.i',i,'<u2');metti(s+'.w',w8,'u1');metti(s+'.t',g('t'),'<u2')
import os
J=dict(eta=[3,5,7,10,13],q=Q,n=n,nB=len(ub),forme=[str(x) for x in Z['nomi']],scala=[round(x,8) for x in sc],stili=[s for s in st if not s.endswith('B')],campi=T,volti=json.load(open('volti.json')) if os.path.exists('volti.json') else [])
h=json.dumps(J,separators=(',',':')).encode();h+=b' '*(-len(h)%4);out=sys.argv[1];open(out,'wb').write(b'BMB1'+struct.pack('<I',len(h))+h+bytes(B));print(n,len(ub),len(B),len(h))
