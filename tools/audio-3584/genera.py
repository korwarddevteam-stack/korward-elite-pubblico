#!/usr/bin/env python3
"""[giro 3584 — PO-3811] «Tutti in campo», la sigla di Korward Elite (scelta da Antonio il 29/12, stile pop punk anni 90, melodia e accordi nostri).
  python3 -I tools/audio-3584/genera.py CARTELLA [sigla]
CARTELLA contiene tre pacchetti npm estratti, tutti CC0: b/ = @kition/resource-instruments-electric-bass (Karoryfer), d/ = @kition/resource-instruments-acoustic-drums
(Versilian e Karoryfer), sp/ = supersonic-scsynth-samples. Le chitarre sono il basso vero suonato acuto dentro un amplificatore simulato. Seme fisso.
Senza altro: la versione della schermata iniziale, 40 battute (51,6 s) che girano senza stacco, -19 LUFS, in assets/audio/music/menu/ + registro LICENZE.json.
Con «sigla»: i 12 s dei video, in CARTELLA/sigla.wav."""
import numpy as np, subprocess, json, sys, os
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
SR=48000; D=12.0; ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..')); DIR=os.path.abspath(sys.argv[1]); SIGLA='sigla' in sys.argv[2:]; N=int((15 if SIGLA else 56)*SR); S=DIR+'/sp/package/samples/'; C=ROOT+'/assets/audio/sfx/crowd/'
def leggi(p,sec=600,norm=True):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-t',str(sec),'-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float).T
    if norm: m=np.abs(x).max(); i=np.argmax(np.abs(x).max(0)>m*.04); x=x[:,max(0,i-30):]/m
    return x
def f(x,t,fr,o=2): return sosfilt(butter(o,fr,t,fs=SR,output='sos'),x)
def camp(d,nome):
    b=f'{DIR}/{d}/package/instruments/{nome[0]}/{nome[1]}'; x=leggi(b+'.opus',norm=False); Z={}
    for z in json.load(open(b+'.json'))['zones']: Z.setdefault(int(z['root']),[]).append((z['velocity'],x[:,z['start']:z['end']]*z['gain']))
    return Z
BAS=camp('b',('electric-bass','electricBass')); DRU=camp('d',('acoustic-drums','acousticDrums'))
B1={k:[y.mean(0)/np.abs(y).max() for v,y in Z if v==1] for k,Z in BAS.items()}
W={k:leggi(S+v+'.flac') for k,v in dict(kick='bd_haus',gran='drum_heavy_kick',sn='drum_snare_hard',crash='drum_splash_hard',piatto='drum_cymbal_hard').items()}
rr={}
def colpo(k,vel=1.0):                                   # colpi veri, a turno
    V=[y for v,y in DRU[k] if abs(v-min((v for v,_ in DRU[k]),key=lambda q:abs(q-vel)))<.01]; rr[k]=rr.get(k,-1)+1; y=V[rr[k]%len(V)]; return y/max(1e-6,np.abs(y).max())
def metti(B,x,t,g=1,p=0):
    i=int(max(0,t)*SR); x=np.stack([x,x]) if x.ndim==1 else x; n=min(x.shape[1],N-i); B[:,i:i+n]+=x[:,:n]*np.array([[min(1,1-p)],[min(1,1+p)]])*g
def corda(m,dur,R,r=0,cent=0,mute=False,vib=0):
    k=min(B1,key=lambda q:abs(q-m)); x=B1[k][r%len(B1[k])]; rap=2**((m-k+cent/100)/12); n=int(min((len(x)-2)/rap,(dur+.03)*SR)); t=np.arange(n)/SR
    pos=np.cumsum(rap*(1+vib*.006*np.sin(2*np.pi*5.6*t)*np.clip((t-.18)/.2,0,1))); y=np.interp(np.minimum(pos,len(x)-1),np.arange(len(x)),x)
    y=y*np.exp(t*.9)                                    # le note acute tengono come su una chitarra
    if mute: y=f(y,'low',900)*np.exp(-t/.055)*1.5
    k=int(.012*SR); y[-k:]*=np.linspace(1,0,k); return y
def ampli(x,gain,ton=1.0):                              # stringe i bassi, due stadi di valvole, cassa 4x12
    x=f(x,'high',130); x=x+.9*f(x,'band',[600,1500],1); u=resample_poly(x,4,1); s4=SR*4; F=lambda y,t,fr,o=2: sosfilt(butter(o,fr,t,fs=s4,output='sos'),y)
    u=np.tanh(gain*u+.12)-np.tanh(.12); u=F(u,'high',90); u=np.tanh(3.2*u-.1)+np.tanh(.1); u=F(u,'low',9000,2); y=resample_poly(u,1,4)[:len(x)]
    y=f(f(y,'high',95),'low',5200*ton,4); y=y+.75*f(y,'band',[1900,3600],1)-.42*f(y,'band',[320,560],1)+.3*f(y,'band',[110,190],1); return y/np.abs(y).max()
def sala(sec,al,sm):
    r=np.random.default_rng(sm); n=int(sec*SR); t=np.arange(n)/SR; x=f(f(r.standard_normal((2,n))*np.exp(-6.9*t/sec),'low',al),'high',250); return x/np.sqrt((x*x).sum(1,keepdims=True))
def bagna(x,I): return np.stack([fftconvolve(x[c],I[c])[:N] for c in(0,1)])
def brano(cfg):
    R=np.random.default_rng(cfg['seme']); q=60/cfg['bpm']; s=q/2; b4=8*s
    CH=[np.zeros(N) for _ in range(4)]; LE=[np.zeros(N) for _ in range(2)]; BA=np.zeros(N); DR=np.zeros((2,N)); PI=np.zeros((2,N)); FX=np.zeros((2,N)); cassa=[]
    def m1(B,x,t,g=1): i=int(max(0,t)*SR); n=min(len(x),N-i); B[i:i+n]+=x[:n]*g
    def acc(r,t,d,mute=False,g=1):                      # power chord, quattro chitarre diverse (due a sinistra, due a destra)
        for j in range(4):
            h=R.uniform(0,.007)
            for i,(m,a) in enumerate(((r,1),(r+7,.8),(r+12,.7))): m1(CH[j],corda(m,d,R,int(R.integers(2)),R.uniform(-5,5)+(-3,3,4,-4)[j],mute),t+h+i*.0022*(1 if j%2 else 1.4),a*g*R.uniform(.9,1.05))
    def bas(m,t,d,g=1): m1(BA,corda(m,d,R,int(R.integers(2))),t+R.uniform(0,.004),g)
    def lead(m,t,d):                                    # ottave di chitarra, registrate due volte
        for j in range(2):
            for o in(0,-12): m1(LE[j],corda(m+o,d,R,j,R.uniform(-4,4),vib=1 if d>.3 else 0),t+R.uniform(0,.008),1 if o==0 else .8)
    def K(t,g=1): metti(DR,colpo(36),t,.8*g); metti(DR,W['kick'][:,:int(.16*SR)],t,.55*g); cassa.append(t)
    def Sn(t,g=1): metti(DR,colpo(38,max(.5,g)),t,.95*g,.05); metti(DR,W['sn'][:,:int(.3*SR)],t,.6*g,-.03)
    def H(t,g=1,ap=False): metti(PI,colpo(46 if ap else 42),t,g*(.42 if ap else .3),.35)
    def Cr(t,g=1,p=-.45): metti(PI,colpo(49),t,.62*g,p); metti(PI,W['piatto'],t,.25*g,-p)
    def T(k,t,g=1,p=0): metti(DR,colpo(k),t,.85*g,p)
    for b,(r,modo) in enumerate(cfg['giro']):
        t=b*b4
        if modo=='pieno':
            for p in range(8):
                rr_=r
                if p in cfg.get('stacco',()): continue
                acc(rr_,t+p*s,s*(.97 if p not in cfg.get('corti',()) else .55),False,1 if p in cfg['acc'] else .85); bas(r-12 if r-12>=28 else r,t+p*s,s*.95)
            for p in range(8): 
                if p%2==0: metti(PI,colpo(46),t+p*s,.5,.3)
                elif cfg.get('fitto'): H(t+p*s,.7,True)
            for p in cfg['cassa'][b%2]: K(t+p*s)
            for p in(2,6): Sn(t+p*s)
        if modo=='mute':
            for p in range(8): acc(r,t+p*s,s*.9,p not in(0,),1); bas(r-12 if r-12>=28 else r,t+p*s,s*.6,.8)
            for p in(0,3,4): K(t+p*s)
            for p in(2,6): Sn(t+p*s,.85)
            for p in range(8): H(t+p*s,.9)
        if modo=='mezzo':                               # ponte a tempo dimezzato: accordi che suonano
            acc(r,t,s*4.9); acc(r,t+5*s,s*2.9,False,.85); bas(r-12 if r-12>=28 else r,t,s*4.9); bas(r-12 if r-12>=28 else r,t+5*s,s*2.9)
            K(t); K(t+5*s,.9); Sn(t+4*s)
            for p in range(0,8,2): metti(PI,colpo(51),t+p*s,.45,.4)
        if modo=='salita':                              # rullata che cresce
            for p in range(8): acc(r,t+p*s,s*.95,p<4,1); bas(r-12 if r-12>=28 else r,t+p*s,s*.9)
            for p in range(16): Sn(t+p*s/2,.35+.6*p/15)
            for p in range(0,8,2): K(t+p*s)
        if b in cfg['crash']: Cr(t)
        if b in cfg.get('rull',()):
            for i,k in enumerate((38,38,48,48,45,45,41,41)): (Sn(t+(4+i/2)*s,.9) if k==38 else T(k,t+(4+i/2)*s,1,(-.4,-.4,-.3,-.3,.1,.1,.4,.4)[i]))
    for b,F in cfg['canto']:
        for p,m,d in F: lead(m,b*b4+p*s,d*s*.97)
    # firma: sol do re SOL, tutti insieme, poi lascia suonare
    F=len(cfg['giro'])*b4; tr=cfg['tr']
    for i,(m,r) in enumerate(zip((67,72,74,79),cfg['fr'])):
        t=F+i*s*1.0*cfg['fp'][i]; t=F+cfg['fp'][i]*s; d=(cfg['fp'][i+1]-cfg['fp'][i])*s*.8 if i<3 else 13-t; lead(m+tr,t,min(d,2.6)); acc(r,t,min(d,3)); bas(r-12 if r-12>=28 else r,t,min(d,3)); K(t); Sn(t,.95 if i<3 else 1); Cr(t,.6 if i<3 else 1.1,-.4 if i%2 else .4)
    fine=t
    if cfg['fr']: T(41,t,1); metti(FX,leggi(C+'esulta-1.ogg'),t+.05,.5)
    CH=[ampli(x*1.0,cfg['gain'],1+.04*(j-1.5)) for j,x in enumerate(CH)]; LE=[ampli(x,cfg['gain']*.8,1.12) for x in LE]
    bs=f(BA,'low',900)+.35*ampli(BA,9); bs=np.tanh(1.6*f(bs,'high',38)); 
    G=np.zeros((2,N)); pan=(-.95,.95,-.7,.7)
    for j in range(4): G+=np.array([[min(1,1-pan[j])],[min(1,1+pan[j])]])*CH[j]*(1 if j<2 else .55)
    L=np.array([[1],[.55]])*LE[0]+np.array([[.55],[1]])*LE[1]
    dl=int(1.5*q*SR); eco=np.zeros_like(L); eco[:,dl:]=L[:,:-dl]*.22; L=L+eco[::-1]
    dr=np.tanh(1.5*DR); dr=dr+bagna(DR+.4*PI,sala(.75,8500,3))*.42; dr+=np.tanh(4*f(dr,'band',[150,6000]))*.10      # stanza e compressione in parallelo
    x=G*.66+(L+bagna(L,sala(1.3,6000,4))*.25)*cfg['lv']+np.stack([bs,bs])*.27+dr*1.35+PI*.75+FX
    print(cfg['nome'],'firma',round(F,2),'accordo finale',round(fine,2)); return x
def master(x,nome):
    x=x+.35*f(x,'high',3500,1); x=f(x[:,:int(D*SR)],'high',42); x/=np.sort(np.abs(x).ravel())[int(x.size*.9997)]; x=np.tanh(1.05*x); n=int(1.0*SR); x[:,-n:]*=np.linspace(1,0,n)**1.5
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','acompressor=threshold=-13dB:ratio=1.8:attack=28:release=90:makeup=1.5,loudnorm=I=-13:TP=-1.2:LRA=7','-ar','48000',nome],input=x.T.astype(np.float32).tobytes(),check=True)
# 1. «Tutti in campo»: do maggiore, 186 battute al minuto
A=dict(nome='punk-1',seme=1,bpm=186,gain=26,lv=.62,tr=0,acc=(0,3,6),cassa=((0,3,4),(0,3,5)),crash=(0,2,4,6),rull=(3,),
 giro=[(48,'pieno'),(41,'pieno'),(45,'pieno'),(43,'pieno'),(41,'mute'),(43,'salita'),(48,'pieno')],
 canto=[(0,[(0,67,3),(3,72,3),(6,74,2)]),(1,[(0,77,3),(3,76,3),(6,72,2)]),(2,[(0,76,3),(3,72,3),(6,76,2)]),(3,[(0,74,6)]),(6,[(0,76,3),(3,74,3),(6,72,2)])],fr=(43,41,43,48),fp=(0,1,2,4))
# versione della schermata iniziale: tema, strofa stoppata, tema, ponte a tempo dimezzato, tema che risale e riporta all'inizio
t1=A['canto'][:4]; t2=[(0,A['canto'][0][1]),(1,[(0,77,3),(3,79,3),(6,81,2)]),(2,[(0,84,3),(3,81,3),(6,79,2)]),(3,[(0,79,3),(3,83,3)])]
dove=lambda L,b:[(b+k,F) for k,F in L]; TEMA=[(48,'pieno'),(41,'pieno'),(45,'pieno'),(43,'pieno')]
M=dict(A,nome='menu',fr=(),fp=(),giro=TEMA+TEMA+[(45,'mute'),(41,'mute'),(48,'mute'),(43,'mute')]*2+TEMA+TEMA+[(41,'mezzo'),(43,'mezzo'),(45,'mezzo'),(48,'mezzo'),(41,'mezzo'),(43,'mezzo'),(41,'mute'),(43,'salita')]+TEMA+TEMA,
 canto=dove(t1,0)+dove(t2,4)+dove([(0,[(0,72,2),(3,71,1),(4,72,3)]),(2,[(0,67,2),(3,69,1),(4,71,3)])],12)+dove(t1,16)+dove(t2,20)
  +dove([(0,[(0,69,5),(5,72,3)]),(1,[(0,74,8)]),(2,[(0,72,5),(5,76,3)]),(3,[(0,79,8)]),(4,[(0,81,5),(5,79,3)]),(5,[(0,74,8)])],24)+dove(t1,32)+dove(t2[:3],36)+[(39,[(0,67,1),(1,72,1),(2,74,1),(3,79,5)])],
 crash=(0,4,8,12,16,20,24,28,32,36),rull=(7,15,23,39))
def giro(x):                                            # la coda rientra nella testa: il giunto e' lo stesso suono che continua
    L=int(round(len(M['giro'])*4*60/M['bpm']*SR)); y=x[:,:L].copy(); c=x[:,L:]; y[:,:c.shape[1]]+=c; T=np.concatenate([y]*3,1); T=T+.35*f(T,'high',3500,1); T=f(T,'high',42); T/=np.sort(np.abs(T).ravel())[int(T.size*.9997)]; T=np.tanh(1.05*T)
    o=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','acompressor=threshold=-13dB:ratio=1.8:attack=28:release=90:makeup=1.5','-f','f32le','-'],input=T.T.astype(np.float32).tobytes(),capture_output=True,check=True).stdout
    return np.frombuffer(o,np.float32).reshape(-1,2).astype(float)[L:2*L]
def lufs(p): return float([l for l in subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr.splitlines() if l.strip().startswith('I:')][-1].split()[1])
def scrivi(p,x,*a): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',*a,p],input=x.astype(np.float32).tobytes(),check=True)
if SIGLA: master(brano(A),DIR+'/sigla.wav'); sys.exit()
x=giro(brano(M)); w=DIR+'/menu.wav'; scrivi(w,x); x*=10**((-19-lufs(w))/20); NOME='music/menu/3584-tutti-in-campo'; O=ROOT+'/assets/audio/'+NOME
scrivi(w,x); scrivi(O+'.ogg',x,'-c:a','libopus','-b:a','88k'); scrivi(O+'.mp3',x,'-c:a','libmp3lame','-b:a','128k'); d=np.abs(np.diff(x,axis=0)).max(1)
riga={'evento':'music.home: home, menu e video intro (scelta di Antonio 29/12, giro 3584)','cc0':True,'titolo':'Tutti in campo','generatore':'tools/audio-3584/genera.py','formati':['ogg','mp3'],'durata_s':round(len(x)/SR,3),'canali':2,'lufs':round(lufs(w),1),'picco_dbfs':round(float(20*np.log10(np.abs(x).max())),1),'loop':True,
 'giunto':{'salto':round(float(np.abs(x[0]-x[-1]).max()),5),'p99_passi':round(float(np.percentile(d,99)),5)},'byte':{e:os.path.getsize(O+'.'+e) for e in('ogg','mp3')},
 'sorgente':{'pagina':'https://github.com/sfzinstruments/karoryfer.black-and-blue-basses','file':'npm @kition/resource-instruments-electric-bass 1.0.0, @kition/resource-instruments-acoustic-drums 1.0.0 (https://github.com/sfzinstruments/virtuosity_drums), supersonic-scsynth-samples 0.107.2','autore':'Korward Elite (composizione nostra, fatta con l\'IA) su registrazioni di Karoryfer Samples e Versilian Studios','licenza':'CC0 1.0 (LICENSE dei tre pacchetti)','letta':'2026-12-29'}}
L=ROOT+'/assets/audio/LICENZE.json'; R=json.load(open(L)); [R['altri'].__setitem__(NOME+'.'+e,riga) for e in('ogg','mp3')]; open(L,'w').write(json.dumps(R,ensure_ascii=False,indent=1)+('\n' if open(L).read().endswith('\n') else '')); print(json.dumps(riga,ensure_ascii=False))
