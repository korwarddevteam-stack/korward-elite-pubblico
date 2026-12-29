#!/usr/bin/env python3
"""[giro 3522 · PO-3749] TRIBAL HOUSE MODERNA, nostra: «Terrazza» (121 battiti al minuto) e «Notte» (124), composte qui con seme fisso e cucite per girare in tondo.
Antonio, 28/12/2026: «musica tribal house con bonghetti per qualche scena?», poi «tribal più sofisticata e moderna».
Colpi registrati (tabla accordate a fare da bonghi, legnetti, pianoforte, piatti): pacchetti npm dichiarati CC0-1.0, non salvati nel repository:
  supersonic-scsynth-samples 0.107.2 (campioni di Sonic Pi) e @minicut/music-samples-1 e -2 1.0.0 (VCSL e VSCO-2-CE).
Uso: scaricare i tre .tgz da registry.npmjs.org, estrarre il primo in CARTELLA/sp e gli altri due in CARTELLA/mc (senza installarli), poi
  python3 -I tools/audio-3522/genera.py CARTELLA      (vuole numpy, scipy e ffmpeg). Scrive i file e le righe in LICENZE.json."""
import numpy as np, subprocess, glob, sys, os, json
from scipy.signal import butter, sosfilt, fftconvolve
SR=48000; RAD=sys.argv[1].rstrip('/'); S=RAD+'/sp/package/samples/'; P=RAD+'/mc/package/VCSL/'; AUD=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/audio')
def leggi(p):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
def f(x,t,fr,o=2): return sosfilt(butter(o,fr,t,fs=SR,output='sos'),x,axis=0)
def taglia(x,soglia=.02):
    m=np.abs(x).max(); i=np.argmax(np.abs(x)>m*soglia); return x[max(0,i-20):]/m
def tono(x,r,dur):                       # cambia altezza (r>1 = piu' acuto) e chiude la coda
    n=int(min(len(x)/r-2,dur*SR)); y=np.interp(np.arange(n)*r,np.arange(len(x)),x)
    k=min(n,int(.04*SR)); y[-k:]*=np.linspace(1,0,k); return y
def hz(m): return 440*2**((m-69)/12)
R=np.random.default_rng(3522)
def sala(dur,alto=6500):
    n=int(dur*SR); e=np.exp(-6.9*np.arange(n)/n)[:,None]; h=R.standard_normal((n,2))*e
    h=f(f(h,'low',alto),'high',260); return h/np.sqrt((h**2).sum(0))
def cassa():
    t=np.arange(int(.34*SR))/SR; fr=47+95*np.exp(-t/.028); y=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t/.13)
    y+=.25*f(R.standard_normal(len(t)),'high',2500)*np.exp(-t/.004); y=np.tanh(1.9*y); y[-400:]*=np.linspace(1,0,400); return y
def shaker(lung):
    n=int(.09*SR); t=np.arange(n)/SR; e=np.minimum(t/.012,1)*np.exp(-np.maximum(t-.012,0)/lung); return f(R.standard_normal(n),'band',[5200,12500])*e
def battito():
    n=int(.22*SR); t=np.arange(n)/SR; e=sum(np.where(t>=d,np.exp(-(t-d)/.007),0) for d in(0,.011,.022))+.7*np.exp(-t/.06); return f(R.standard_normal(n),'band',[900,6000])*e
def tronco(m,dur,forza=1):               # basso "log drum": legno intonato con attacco che scende
    t=np.arange(int(dur*SR))/SR; fr=hz(m)*(1+.9*np.exp(-t/.016)); ph=2*np.pi*np.cumsum(fr)/SR
    y=np.sin(ph+1.6*np.exp(-t/.07)*np.sin(2*ph))+.28*np.sin(2*ph)*np.exp(-t/.16)+.12*np.sin(3*ph)*np.exp(-t/.09)
    y=np.tanh(1.7*forza*y)*np.exp(-t/(dur*.55)); y[-300:]*=np.linspace(1,0,300); return y
def pizzico(m,dur=.9):                   # lamella (kalimba elettronica)
    t=np.arange(int(dur*SR))/SR; w=2*np.pi*hz(m)*t
    y=np.sin(w+1.1*np.exp(-t/.05)*np.sin(3*w))*np.exp(-t/.26)+.22*np.sin(5.4*w)*np.exp(-t/.035); y[:40]*=np.linspace(0,1,40); y[-400:]*=np.linspace(1,0,400); return y
def tappeto(note,dur,apri):              # accordo largo con filtro che si muove
    n=int(dur*SR); t=np.arange(n)/SR; o=np.zeros((n,2))
    for m in note:
        for d in(-.09,-.03,.04,.1):
            ph=R.random(); s=2*((hz(m+d)*t+ph)%1)-1; o[:,0]+=s*(.5-d*3); o[:,1]+=s*(.5+d*3)
    a=f(o,'low',500); b=f(o,'low',apri); q=(.5-.5*np.cos(2*np.pi*t/dur))[:,None]; o=a*(1-q)+b*q
    k=int(.12*SR); e=np.ones(n); e[:k]=np.linspace(0,1,k); e[-k:]=np.linspace(1,0,k); return f(o,'high',180)*e[:,None]/len(note)
T={k:taglia(leggi(S+v+'.flac')) for k,v in dict(basso='tabla_ghe4',apre='tabla_tun1',tono='tabla_tun3',schiaffo='tabla_te1',tocco='tabla_te_ne',na='tabla_na_o',piatto='hat_zild',chiuso='hat_gem',schiocco='perc_snap').items()}
LEG=[taglia(leggi(p)) for p in sorted(glob.glob(P+'Idiophones/*/Woodblock/wood_click_f*.wav'))]
CLA=taglia(leggi(glob.glob(P+'Idiophones/*/Claves/*.wav')[0]))
PN=[]
for p in sorted(glob.glob(RAD+'/mc/**/Player_*.wav',recursive=True)):
    x=taglia(leggi(p),.01); b=21+2*int(p[-7:-4])      # il numero del file e' il tasto: 000=la grave, 044=l'ultimo
    PN.append((b,x))
def piano(m,dur):
    b,x=min(PN,key=lambda q:abs(q[0]-m)); return tono(x,2**((m-b)/12),dur)
def brano(nome,titolo,evento,bpm,accordi,bassi,mot,sez,duro,reg):
    q=60/bpm; st=q/4; bat=len(sez); GIRO=round(bat*4*q*SR); N=GIRO+3*SR; sw=.1*st
    B={k:np.zeros((N,2)) for k in('cassa','perc','alti','basso','pluck','pad','piano','eff')}; man={k:np.zeros((N,2)) for k in('corta','lunga')}
    def metti(b,x,t,g=1,pan=0,c=0,l=0):
        i=int(t*SR); 
        if x.ndim==1: a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a),x*np.sin(a)],1)*1.2
        j=min(N,i+len(x)); x=x[:j-i]*g; B[b][i:j]+=x
        if c: man['corta'][i:j]+=x*c
        if l: man['lunga'][i:j]+=x*l
    kick=cassa(); colpi=[]
    # frasi di mani su 2 battute: (passo, voce, altezza, forza, lato)
    M=[(0,'basso',1.45,.7,-.25),(2,'tocco',1.3,.3,.3),(3,'apre',.89,.75,.15),(5,'schiaffo',1.2,.45,.35),(6,'apre',.89,.6,.15),(8,'tocco',1.2,.3,.3),(9,'schiaffo',1.0,.4,-.2),(10,'tono',1.121,.8,.3),(12,'basso',1.6,.5,-.25),(13,'tono',1.121,.5,.3),(14,'apre',1.0,.8,.15),(15,'tocco',1.4,.35,.35),
       (16,'basso',1.45,.7,-.25),(18,'tocco',1.3,.3,.3),(19,'apre',.89,.75,.15),(21,'tono',1.333,.7,.35),(22,'tono',1.121,.55,.35),(24,'schiaffo',1.1,.45,-.2),(25,'apre',1.0,.55,.1),(26,'tono',1.333,.85,.35),(27,'tono',1.333,.4,.35),(28,'apre',.89,.6,.1),(29,'basso',1.8,.6,-.25),(30,'tono',1.5,.8,.4),(31,'schiaffo',1.4,.5,.4)]
    for b,s in enumerate(sez):
        t0=b*4*q; ac=accordi[(b//2)%len(accordi)]; ba=bassi[(b//2)%len(bassi)]
        T16=lambda p:t0+p*st+(sw if p%2 else 0)
        ult=(b+1<bat and sez[b+1]!=s)
        if 'k' in s:
            for p in(0,4,8,12):
                if ult and p==12: continue
                metti('cassa',kick,T16(p),.95); colpi.append(T16(p))
        if 'm' in s:
            for p,v,r,g,pn in M:
                if p//16!=b%2: continue
                u=R.normal(0,.0028); metti('perc',tono(T[v],r*(1+R.normal(0,.004)),.42 if v!='basso' else .5),max(0,T16(p%16)+u),g*R.uniform(.86,1.1)*.8,pn,.28,.05)
        if ult and 'm' in s:                      # passaggio di mani prima di cambiare
            for i,p in enumerate((8,9,10,11,12,12.5,13,13.5,14,14.5,15,15.5)): metti('perc',tono(T['tono'],1.15+.05*i,.25),t0+p*st,.3+.045*i,-.4+.07*i,.35,.12)
        if 's' in s:
            for p in range(16): metti('alti',shaker(.03 if p%4==2 else .014),T16(p),(.62,.3,.95,.36)[p%4]*R.uniform(.9,1.1)*.3,.35*np.sin(p),.08)
        if 'h' in s:
            for p in(2,6,10,14): metti('alti',tono(T['piatto'],1.05,.16),T16(p),.34,-.15,.06)
            for p in(7,11,15): metti('alti',tono(T['chiuso'],1,.08),T16(p),.14,.3)
        if 'c' in s:
            for p in(4,12): metti('alti',battito(),T16(p),.2,0,.3,.12); metti('alti',tono(T['schiocco'],1,.2),T16(p),.25,.1,.3,.1)
        if 'w' in s:
            for i,p in enumerate((0,3,6,10,12) if b%2==0 else (2,4,10,13)): metti('perc',tono(LEG[i%len(LEG)],1.5 if i%2 else 1.25,.12),T16(p),.2,-.5,.25,.12)
        if 'b' in s:
            for p,dm,d,g in (duro if b%2==0 else duro[:-2]+[(11,0,.2,.75),(13,7,.2,.7),(14,12,.24,.85)]): metti('basso',tronco(ba+dm,d*1.6,g),T16(p),.62*g)
        if 'p' in s and b%2==0:
            metti('pad',tappeto(ac,8*q+.12,2600 if 'k' in s else 4200),t0,.5,0,0,.35)
        if 'a' in s:
            for p,d in((3,.30),(6,.22),(11,.34)) if b%2==0 else ((3,.3),(6,.22),(9,.2),(14,.3)):
                for i,m in enumerate(ac[1:]): metti('piano',f(piano(m,d+.18),'high',220),T16(p)+.004*i,.24,-.3+.2*i,.2,.2)
        if 'l' in s:
            for p,m,g in mot[b%len(mot)]:
                x=pizzico(m); pn=.25*(-1)**int(p); metti('pluck',x,T16(p),.36*g,pn,.1,.2)
                for e in range(1,5): metti('pluck',f(x,'low',5200-900*e),T16(p)+e*3*st,.36*g*.52**e,.75*(-1)**e,0,.25)
        if 'r' in s:                               # salita: fruscio che si apre
            n=int(4*q*SR); z=R.standard_normal((n,2)); u=np.linspace(0,1,n)[:,None]; z=f(z,'band',[700,3000])*(1-u)+f(z,'high',3200)*u
            metti('eff',z*u**2,t0,.16,0,0,.25)
        if b and sez[b-1]!=s and 'k' in s:
            n=int(2.2*SR); t=np.arange(n)/SR; metti('eff',f(R.standard_normal((n,2)),'high',4200)*np.exp(-t/.5)[:,None],t0,.13,0,0,.3)
    g=np.ones(N); 
    for c in colpi:
        i=int(c*SR); n=int(.42*SR); e=1-.8*np.exp(-np.arange(n)/SR/.1); g[i:i+n]=np.minimum(g[i:i+n],e[:max(0,N-i)])
    g=g[:,None]; r1=fftconvolve(man['corta'],sala(.5),axes=0)[:N]; r2=fftconvolve(man['lunga'],sala(2.6,5500),axes=0)[:N]
    G=dict(cassa=.92,perc=.8,alti=1.0,basso=.85,pluck=.95,pad=.85,piano=.95); print('  livelli',{k:round(20*np.log10(1e-9+np.sqrt((B[k]**2).mean())*v),1) for k,v in G.items()})
    x=B['cassa']*.92+(B['perc']+.9*f(B['perc'],'high',1500))*.64*(.55+.45*g)+B['alti']*1.5*(.7+.3*g)+f(B['basso'],'low',2600)*.85*g+B['pluck']*1.45*(.5+.5*g)+(B['pad']+.8*f(B['pad'],'high',900))*1.25*(.1+.9*g)+(B['piano']+.6*f(B['piano'],'high',900))*1.55*(.35+.65*g)+B['eff']+f(r1,'high',200)*.8+r2*.9*(.25+.75*g)
    x=f(x,'high',30); x[:3*SR]+=x[GIRO:]; x=x[:GIRO]        # la coda rientra in testa: il giro si chiude senza stacco
    x/=np.sort(np.abs(x).ravel())[int(x.size*.9995)]; x=np.tanh(1.15*x)*.86
    ff=lambda *a,d=None:subprocess.run(['ffmpeg','-hide_banner','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','-',*a],input=d.astype(np.float32).tobytes(),capture_output=True,check=True).stderr.decode()
    I=float([l for l in ff('-af','ebur128','-f','null','-',d=x).splitlines() if l.strip().startswith('I:')][-1].split()[1]); x=x*10**((-20-I)/20); base=f'{AUD}/music/temi/2696-{nome}'
    for e,c in(('ogg',['-c:a','libopus','-b:a','72k','-vbr','on','-serial_offset','3522']),('mp3',['-c:a','libmp3lame','-b:a','96k'])): ff(*c,'-map_metadata','-1','-fflags','+bitexact','-flags:a','+bitexact',f'{base}.{e}',d=x)
    by={e:os.path.getsize(f'{base}.{e}') for e in('ogg','mp3')}
    for e in by: reg['altri'][f'music/temi/2696-{nome}.{e}']={'evento':evento,'licenza':'brano nostro (tools/audio-3522/genera.py, seme fisso); colpi registrati CC0-1.0 dai pacchetti npm supersonic-scsynth-samples 0.107.2 e @minicut/music-samples-1/2 1.0.0','cc0':True,'titolo':titolo,'generatore':'tools/audio-3522/genera.py','durata_s':round(GIRO/SR,3),'canali':2,'lufs':-20.0,'picco_dbfs':round(float(20*np.log10(np.abs(x).max())),1),'loop':True,'byte':by}
    m=x.mean(1); passi=np.abs(np.diff(m)); print(nome,round(GIRO/SR,2),'s',by,'giunto',round(float(abs(m[0]-m[-1])),4),'p99 dei passi',round(float(np.quantile(passi,.99)),4))
if __name__=='__main__':
    p=AUD+'/LICENZE.json'; reg=json.load(open(p,encoding='utf8'))
    # Re maggiore: accordi larghi e luminosi, nessuno minore
    A=[[43,59,62,66,69],[45,57,61,64,71],[50,61,64,66,69],[45,59,62,64,69]]
    brano('terrazza','Terrazza','tema.estate: vacanza, preparazione estiva e casa al mare (a turno col brano sereno)',121,A,[31,33,38,33],
      [[(0,78,1),(3,74,.7),(6,76,.9),(10,81,1),(14,78,.6)],[(3,76,.8),(6,74,.9),(11,69,.7)],[(0,78,1),(3,74,.7),(6,76,.9),(10,83,1),(13,81,.7)],[(2,78,.8),(6,76,.9),(8,74,.8),(14,69,.6)]],
      ['kmswbhcpla']*8+['pla','pla','plam','plamr']+['kmswbhcp']*4+['kmswbhcpla']*8,
      [(0,0,.3,.9),(3,0,.2,.8),(6,7,.2,.7),(8,0,.3,.8),(11,12,.2,.85),(14,7,.22,.7)],reg)
    # Mi misolidio: piu' notte, piu' spinta, basso protagonista
    brano('bonghi','Notte','tema.bonghi: palestra e pullman scoperto; festa nello spogliatoio (a turno con Virtual Rush)',124,[[40,56,59,62,66],[45,57,61,64,68],[38,57,61,66,69],[40,56,59,64,66]],[28,33,38,28],
      [[(0,71,1),(2,74,.6),(3,76,.9),(8,71,.8),(11,68,.8)],[(4,76,.8),(6,78,.9),(7,76,.6),(12,71,.8)]],
      ['kmswbhcpl']*8+['pl','plmr']+['kmswbhcpla']*8+['mpsl','mpslr']+['kmswbhcpl']*4,
      [(0,0,.24,1),(2,0,.14,.6),(3,12,.16,.85),(6,0,.2,.9),(7,10,.14,.65),(10,0,.22,.95),(12,12,.16,.7),(14,7,.2,.85)],reg)
    json.dump(reg,open(p,'w',encoding='utf8'),ensure_ascii=False,indent=1)
