#!/usr/bin/env python3
"""[giro 1798 PO-2025] L'attaccatura dei capelli nelle quattro trame della testa. La ricolorazione di partenza era un taglio netto «scuro = capello, chiaro = pelle»:
buchi color pelle nel ciuffo, bordo a puntini alle tempie, puntini neri in cima, capelli dipinti sul collo dietro l'orecchio destro. Qui il colore dei capelli si
riapplica alla trama originale (dentro il corpo lod0) con un peso sfumato che segue le ciocche, i pixel spenti si riempiono dal vicino e il bordo delle isole si allarga.
Occhi e sopracciglia del giro 1796 non si toccano. La tinta di ogni variante e' quella di prima: retta colore/luminosita' misurata sulla trama vecchia.
Si applica UNA volta (marca «giro1798» nel PNG: se c'e', non fa nulla); per rifarlo da capo si parte dalle trame del giro 1796 nella storia del repo degli asset.
Uso: python3 tools/capelli-1798/rifai.py ../korward-elite-asset"""
import io, json, struct, sys
import numpy as np
from PIL import Image
from PIL.PngImagePlugin import PngInfo
from scipy import ndimage as N
A = sys.argv[1] + '/assets/'
if all(Image.open(A + f'hair-colors/source-textures/HEAD_hair_{k}.png').info.get('giro1798') == '1' for k in ('black', 'blond', 'brown', 'auburn')): print('gia fatto'); sys.exit(0)
d=open(A+'cgtrader-review-lod0-kit-adapter.glb','rb').read();n=struct.unpack('<I',d[12:16])[0];j=json.loads(d[20:20+n]);b=d[28+n:]
v=j['bufferViews'][[i for i in j['images'] if i['name']=='HEAD'][0]['bufferView']];o0=v.get('byteOffset',0)
O=np.asarray(Image.open(io.BytesIO(b[o0:o0+v['byteLength']])).convert('RGBA'))
K={k:np.asarray(Image.open(A+f'hair-colors/source-textures/HEAD_hair_{k}.png').convert('RGBA')) for k in('black','blond','brown','auburn')}
Y,X=np.mgrid[0:2048,0:2048]
# la calotta: dove due varianti differiscono, isole grandi, buchi chiusi
ka=K['black'][...,:3].astype(float); kb=K['blond'][...,:3].astype(float)
m=(np.abs(ka-kb).max(-1)>10)&(X>700)&(Y>560)
m=N.binary_closing(np.pad(m,20),iterations=6)[20:-20,20:-20]|m
lab,n=N.label(m); sz=N.sum(m,lab,range(1,n+1)); big=np.isin(lab,[i+1 for i in range(n) if sz[i]>30000]); 
big=N.binary_fill_holes(big)
o=O[...,:3].astype(float); al=O[...,3]>127
isl=N.binary_fill_holes(N.binary_closing(al,iterations=3))
L=o.mean(-1);c=(o[...,0]-o[...,2])/np.maximum(o[...,0],1)
ss=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
zona=N.binary_dilation(big,iterations=26)
# pozzi neri: pixel spenti dentro la chioma
def sana(a,ok):
    i=N.distance_transform_edt(~ok,return_distances=False,return_indices=True);return a[i[0],i[1]]
med=N.median_filter(np.where(al,L,0),13)
buoni=al&~(zona&((L<med*.6)|(L<9)))
o2=sana(o,buoni);L2=o2.mean(-1);c2=(o2[...,0]-o2[...,2])/np.maximum(o2[...,0],1)
din=N.distance_transform_edt(big|~isl)
Ls=N.gaussian_filter(L2,1.0)
ore=(((X>740)&(X<1030)&(Y>1560)&(Y<1700))|((X>1480)&(X<1712)&(Y>775)&(Y<1015))).astype(float);ore=N.gaussian_filter(ore,9)
fuori=N.distance_transform_edt(~big)
col=ss(130,94,Ls)*(1-ss(.47,.62,c2)*ore)*(1-ss(2,13,fuori))*np.where(Y<850,ss(1610,1672,X),1)
w=np.maximum(col*zona,ss(10,40,din)*big*(1-ore)*np.where(Y<850,ss(1610,1672,X),1))
w=ss(.25,.70,N.gaussian_filter(w,.7))  # bordo stretto: la maschera del gioco non tinge la pelle mescolata ai capelli (attaccatura-414)
chiara=N.gaussian_filter(((X>955)&(X<1190)&(Y>1690)&(Y<1850)).astype(float),12);Lb=N.gaussian_filter(L2,5)
o2=o2*(1-chiara[...,None]*(1-np.minimum(1,118/np.maximum(Lb,1)))[...,None])
R={}
box=lambda x0,y0,x1,y1:(X>=x0)&(X<x1)&(Y>=y0)&(Y<y1)
tieni=box(1535,1170,1660,1320)|box(1190,1465,1330,1580)
for k in K:
    a=K[k][...,:3].astype(float);s=N.binary_erosion(big,iterations=12)&al&(L>12)&(L<98)
    a=np.where((tieni|~al)[...,None],a,np.where((np.abs(a-o).max(-1)>8)[...,None]&~zona[...,None],o,a))
    P=np.stack([np.polyfit(L[s],a[...,i][s],1) for i in range(3)])
    r=np.stack([P[i][0]*np.minimum(L2,92)+P[i][1] for i in range(3)],-1)
    base=np.where((zona)[...,None],o2,a)
    out=np.exp(np.log(base+1)*(1-w[...,None])+np.log(np.maximum(r,0)+1)*w[...,None])-1  # miscela in logaritmo: a meta' strada resta scura, niente orlo chiaro
    out=np.where(zona[...,None],out,sana(a,al))
    # sopracciglia/altro restano quelle di prima; bordo delle isole allargato
    out=sana(out,isl);A2=np.where(N.binary_dilation(isl,iterations=8)&zona|isl,255,K[k][...,3])
    d=N.distance_transform_edt(~isl);keep=(d>8)|(~zona&(~isl|al));out[keep]=a[keep]
    R[k]=np.dstack([np.clip(np.rint(out),0,255),np.where(keep,K[k][...,3],A2)]).astype('uint8')
for k in R:
    im = Image.fromarray(R[k], 'RGBA'); t = PngInfo(); t.add_text('giro1796', '1'); t.add_text('giro1798', '1')
    im.save(A + f'hair-colors/source-textures/HEAD_hair_{k}.png', pnginfo=t); im.save(A + f'hair-colors/webp/HEAD_hair_{k}.webp', quality=90, method=6, alpha_quality=100, exact=True); print(k, 'fatto')
