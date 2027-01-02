/* ========================================================================
 * KORWARD ELITE — frammento n° 13  (dei 21, numerati da 00 a 20)
 * src/13-prepartita-formazioni.jsx
 *
 * PRE-PARTITA · D-PAD · SCOUT · STAMPA · FORMAZIONI · MAGLIE
 *
 * DPad, ScoutReportScreen, PostMatchPress, PressScreen, AIDecisionOverlay,
 * MatchdayCard, JerseyIcon e i pattern/palette delle maglie,
 * FormationView, l’editor di aspetto (pelle/capelli), COACH_ORDERS, COACH_SHOUTS,
 * SUB_EVENTS, CHAIN_SITS, i testi della panchina e MatchErrorBoundary.
 *
 * ----------------------------------------------------------------------
 * RIGHE DELL'ORIGINALE: 17900-19168   ·   1269 righe di 41427
 * La prima riga dopo questa intestazione è la riga 17900 di CARRIER-MANAGER-AV.html.
 * CONVERSIONE: riga N di questo file  =  riga N + 17875 del file generato.
 *
 * NON si modifica CARRIER-MANAGER-AV.html: è GENERATO. Si modifica QUESTO file,
 * poi si esegue `node tools/build-src.mjs`. La prova che nulla è cambiato per
 * sbaglio è `node tools/check-src.mjs`: il ricomposto deve essere identico byte
 * per byte. La riga qui sotto chiude l'intestazione — la build taglia tutto fino
 * a essa compresa, ed è per questo che il risultato torna identico.
 * ========================================================================
 */
/* CMAV-SRC-HEADER-END */
/* ========================================
   D-PAD  (W/↑ = avanti) — pulsanti grandi
======================================== */
function DPad({onMove,dark=false,size=42,v94=false,mosse=null}){
  const SZ=size;
  /* [7.999.83 #94 — «migliora la grafica degli highlight: D-Pad»] con v94 (solo la scheda del movimento mobile) le
     frecce sono chevron disegnati invece dei triangoli di testo, il tasto premuto si illumina per 160 ms e al centro
     c'e' il numero di mosse rimaste al posto del puntino. Senza v94 il pad e' quello di prima. Rosso __CPM_NO_HL94. */
  const [prem94,setPrem94]=React.useState(null);
  const _ch94=(r)=>(<svg width={Math.round(SZ*0.42)} height={Math.round(SZ*0.42)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{transform:"rotate("+r+"deg)"}}><path d="M6 15l6-6 6 6"></path></svg>);
  const _ic94={"▲":0,"▶":90,"▼":180,"◀":270,"◥":45,"◢":135,"◣":225,"◤":315};
  /* [giro 210 PO-401, decisione PO 15/11 «alternativa A»] OTTO TASTI: le quattro celle d'angolo della griglia 3x3 (prima <div/> vuoti)
     diventano i tasti diagonali, con lo stesso chevron ruotato di 45 gradi; il pad non cresce di un pixel. Il PASSO DIAGONALE e' lungo
     quanto gli altri (2,5u, normalizzato: 2,5/√2 per asse), cosi' ogni mossa vale la stessa distanza in ogni direzione. Il vecchio
     pad a quattro tasti resta solo nel rosso __CPM_NO_G210. */
  const _no210=typeof window!=='undefined'&&!!window.__CPM_NO_G210;
  const _D210=2.5/Math.SQRT2;
  const _nome210={"▲":"Avanti","▼":"Indietro","◀":"Sinistra","▶":"Destra","◥":"Avanti a destra","◢":"Indietro a destra","◣":"Indietro a sinistra","◤":"Avanti a sinistra"};
  const btn=(lbl,dx,dy)=>v94?(
    <button aria-label={lbl} data-dir210={_no210?undefined:lbl} title={_no210?undefined:_nome210[lbl]} onPointerDown={e=>{e.preventDefault();setPrem94(lbl);setTimeout(()=>setPrem94(p=>p===lbl?null:p),160);onMove(dx,dy);}}
      style={{width:SZ,height:SZ,borderRadius:RAD.sm,background:prem94===lbl?"linear-gradient(180deg,rgba(167,139,250,0.55),rgba(124,58,237,0.45))":"linear-gradient(180deg,rgba(64,78,110,0.95),rgba(40,52,78,0.95))",
        border:"1px solid "+(prem94===lbl?"rgba(221,214,254,0.9)":"rgba(196,181,253,0.38)"),color:"#ede9fe",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
        userSelect:"none",WebkitUserSelect:"none",touchAction:"none",padding:0,transform:prem94===lbl?"scale(0.94)":"none",transition:"transform .08s, background .12s",
        boxShadow:"inset 0 1px 0 rgba(255,255,255,0.10), 0 2px 6px rgba(0,0,0,0.35)"}}>
      {_ch94(_ic94[lbl])}
    </button>
  ):(
    <button aria-label={lbl} data-dir210={_no210?undefined:lbl} title={_no210?undefined:_nome210[lbl]} onPointerDown={e=>{e.preventDefault();onMove(dx,dy);}}
      style={{width:SZ,height:SZ,borderRadius:RAD.sm,
        background:dark?"linear-gradient(180deg,rgba(51,65,92,0.92),rgba(34,45,68,0.92))":"rgba(30,42,60,0.08)",/* [7.919 collaudo PO «renderei un po' piu' chiari gli sfondi delle statistiche, del dpad e delle azioni»] il tasto scuro era quasi nero (0,52 di nero su fondo scuro): si vedeva il bordo, non il tasto */
        border:dark?"1px solid rgba(203,213,225,0.30)":"1px solid "+TH.cardBorder,
        color:dark?"#fff":TH.text,fontSize:FS.bodyLg,cursor:"pointer",
        display:"flex",alignItems:"center",justifyContent:"center",
        userSelect:"none",WebkitUserSelect:"none",touchAction:"none",
        fontWeight:600,
        boxShadow:dark?"none":TH.shadow}}>
      {_ic94[lbl]%90?<svg width={Math.round(SZ*0.46)} height={Math.round(SZ*0.46)} viewBox="0 0 24 24" style={{transform:"rotate("+(_ic94[lbl])+"deg)"}}><path d="M12 2.5l7 15.5H5z" fill="currentColor"></path></svg>:lbl}{/* [giro 210] diagonale: lo stesso triangolo, disegnato e ruotato di 45 gradi (niente testo «▲» doppio per chi cerca il tasto avanti) */}
    </button>
  );
  return(
    <div style={{display:"grid",gridTemplateColumns:`${SZ}px ${SZ}px ${SZ}px`,gridTemplateRows:`${SZ}px ${SZ}px ${SZ}px`,gap:4,userSelect:"none",flexShrink:0}}>
      {_no210?<div/>:btn("◤",+_D210,-_D210)}{btn("▲",+2.5,0)}{_no210?<div/>:btn("◥",+_D210,+_D210)}
      {btn("◀",0,-2.5)}<div style={{display:"flex",alignItems:"center",justifyContent:"center"}}>{v94&&mosse!=null?<div data-cpm="dpad-mosse" style={{display:"flex",flexDirection:"column",alignItems:"center",lineHeight:1}}><span style={{fontSize:FS.bodyLg,fontWeight:900,color:"#ede9fe",fontVariantNumeric:"tabular-nums"}}>{mosse}</span><span style={{fontSize:FS.caption,fontWeight:800,letterSpacing:.3,color:"rgba(196,181,253,0.85)",marginTop:1}}>{mosse===1?"mossa":"mosse"}</span></div>:<div style={{width:7,height:7,borderRadius:"50%",background:dark?"rgba(255,255,255,0.12)":"rgba(0,0,0,0.1)"}}/>}</div>{btn("▶",0,+2.5)}
      {_no210?<div/>:btn("◣",-_D210,-_D210)}{btn("▼",-2.5,0)}{_no210?<div/>:btn("◢",-_D210,+_D210)}
    </div>
  );
}

/* ========================================
   AI UI COMPONENTS
======================================== */
function ScoutReportScreen({report,opponent,onClose,loading,mister,mine}){
  /* [PO-217] l'altezza DISPONIBILE si misura: `100dvh` sforava di 28 px (il padding in fondo allo scorritore .cpm-scroll) e il piede
     col pulsante copriva il fondo dell'ultima card. Hook in testa, prima dei return condizionali (regole degli hook). */
  const _ref217=React.useRef(null);const[_h217,_setH217]=React.useState(null);
  React.useLayoutEffect(()=>{
    const misura=()=>{try{const el=_ref217.current;if(!el)return;const sc=el.closest('.cpm-scroll');if(!sc)return;
      const pb=parseFloat(getComputedStyle(sc).paddingBottom)||0;
      const v=Math.floor(sc.getBoundingClientRect().bottom-pb-el.getBoundingClientRect().top-sc.scrollTop*0);
      if(v>200)_setH217(h=>(h!=null&&Math.abs(h-v)<2)?h:v);}catch(_e){}};
    misura();window.addEventListener('resize',misura);return()=>window.removeEventListener('resize',misura);
  },[report,loading]);
  if(loading)return(
    <Card style={{padding:24,textAlign:"center",marginBottom:8}}>
      <div style={{fontSize:FS.h,marginBottom:6,animation:"pulse 1.2s infinite"}}>🔍</div>
      <div style={{fontSize:FS.body,color:TH.muted}}>Scout in osservazione…</div>
      <div style={{fontSize:FS.caption,color:TH.faint,marginTop:4}}>Analisi tattica di {opponent?.n||"avversario"} in corso</div>
    </Card>
  );
  if(!report)return null;
  const dc=report.difficulty>72?TH.danger:report.difficulty>48?TH.warning:TH.success;
  const diffLabel=report.difficulty>72?"🔴 Molto difficile":report.difficulty>55?"🟡 Difficile":report.difficulty>38?"🟢 Abbordabile":"🔵 Accessibile";
  const prestige=opponent?.p||65;
  /* [23/09 POC — collaudo PO «migliora standardizza ed uniforma la grafica» sull'analisi pre-partita]
     Una Card chiara come le altre al posto della testata blu notte; il numero della difficolta' coi token
     semantici; punti deboli/forti con l'intestazione di sezione del kit; il consiglio del mister in un
     riquadro neutro; l'azione e' il primario del kit. Rosso __CPM_NO_SCOUT23: la schermata di prima. */
  /* [PO-217 · giro 30 — foto PO 06/10 «migliora graficamente»] LA SCHERMATA DEL KIT CON UNA GERARCHIA.
     Prima: tre card di testo uguali e mezza schermata vuota sotto «Entra in campo». Ora, con GLI STESSI DATI:
     (1) testata-manifesto: i due stemmi della partita (il tuo club e l'avversario), il nome dell'avversario in grande e la
         difficolta' come numero display + barra + etichetta;
     (2) «Da neutralizzare»: i punti forti dell'avversario come righe numerate. NON c'e' una figurina del giocatore da
         neutralizzare perche' il report non nomina un giocatore (strengths sono due frasi di reparto): disegnarne uno
         sarebbe inventare un dato;
     (3) il consiglio del mister come VOCE: la sua figurina (Figurina tipo mister, il mister di questa partita: CT in
         Nazionale) col nome e la frase in un fumetto;
     (4) il pulsante primario in fondo, sempre visibile (piede appiccicato) — il contenuto si distribuisce sull'altezza
         dello schermo invece di lasciare il vuoto sotto.
     Rosso window.__CPM_NO_PRE217: la schermata di prima. Guardiano tests/visual/analisi-217.mjs. */
  if(!(typeof window!=='undefined'&&(window.__CPM_NO_PRE217||window.__CPM_NO_SCOUT23))){
    const tx=report.difficulty>72?TH.txRed:report.difficulty>55?TH.txAmber:TH.txGreen;
    const lab=report.difficulty>72?"Molto difficile":report.difficulty>55?"Difficile":report.difficulty>38?"Abbordabile":"Accessibile";
    const _mn=(mister&&mister.name)||null;
    /* taglia: sugli schermi alti (altezza utile >= 820, la 412x915 del PO) stemmi, numeri, figurina e corpo salgono di un passo
       della scala, cosi' l'altezza la riempie il contenuto e non una banda vuota nella testata */
    const G=_h217!=null&&_h217>=820;
    const _forti=(report.strengths||[]);
    const _deb=!(report.exploits&&report.exploits.length)?(report.weaknesses||[]):[];/* [7.999.49 parte A] come prima: solo se il pre-partita non li ha gia' mostrati */
    const Voce=({n,t,c})=>(<div style={{display:"flex",gap:SP.md,alignItems:"flex-start",padding:`${SP.sm}px 0`,borderTop:n>1?`1px solid ${TH.divider}`:"none"}}>
      <span className="cpm-num" style={{width:24,height:24,borderRadius:RAD.sm,background:c[0],color:c[1],fontSize:FS.small,fontWeight:FW.black,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{n}</span>
      <div style={{fontSize:G?FS.bodyLg:FS.body,color:TH.text,lineHeight:1.45,paddingTop:2}}>{t}</div></div>);
    return(
    <div ref={_ref217} data-cpm="analisi217" style={{display:"flex",flexDirection:"column",minHeight:_h217!=null?_h217:"100dvh",gap:SP.md}}>
      <div data-cpm="analisi217-corpo" style={{display:"flex",flexDirection:"column",gap:_sb(SP.md),flex:"1 0 auto"}}>
      {/* la testata ASSORBE l'altezza che avanza (contenuto centrato): il vuoto non finisce fra le card ne' sotto il pulsante */}
      <Card elevation={2} style={{position:"relative",padding:`${SP.lg}px ${SP.lg}px ${SP.md}px`,flex:"1 0 auto",display:"flex",flexDirection:"column",justifyContent:"center"}}>
        {/* [Antonio 31/12 «il player viene bloccato e costretto a fare entra in campo»] l'uscita si vede e dice dove porta: freccia in alto a sinistra come nella pre-partita, e il tasto in fondo (che gia' tornava alla pre-partita) non si chiama piu' «Entra in campo» */}
        {onClose&&<button type="button" data-cpm="analisi217-indietro" onClick={onClose} aria-label="Indietro" title="Indietro" className="cpm-press cpm-focus" style={{position:"absolute",left:SP.sm,top:SP.sm,width:44,height:44,padding:0,borderRadius:RAD.pill,border:"1px solid rgba(255,255,255,0.22)",background:"rgba(10,12,18,0.6)",color:TINTE.testo,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>}
        <div style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.muted,textTransform:"uppercase",letterSpacing:1.2,textAlign:"center"}}>Analisi pre-partita</div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:SP.lg,margin:`${SP.md}px 0 ${SP.sm}px`}}>
          {mine&&<div style={{opacity:.9}}><TeamBadge team={mine} size={G?64:52}/></div>}
          {mine&&<div style={{fontSize:FS.small,fontWeight:FW.black,color:TH.faint,letterSpacing:1}}>VS</div>}
          <TeamBadge team={opponent} size={G?96:72}/>
        </div>
        <div style={{textAlign:"center",fontSize:G?FS.h:FS.title,fontWeight:FW.black,color:TH.text,lineHeight:1.2,overflowWrap:"anywhere"}}>{opponent?.n||"Avversario"}</div>
        {opponent?.lg?<div style={{textAlign:"center",fontSize:FS.small,color:TH.muted,marginTop:2}}>{opponent.lg}</div>:null}
        <div style={{display:"flex",alignItems:"center",gap:SP.md,marginTop:SP.lg,padding:`${SP.md}px`,background:TH.surface2,borderRadius:RAD.md}}>
          <div style={{textAlign:"center",flexShrink:0,minWidth:56}}>
            <div className="cpm-num" style={{fontSize:G?FS.displayLg:FS.display,fontWeight:FW.black,color:tx,lineHeight:1}}>{report.difficulty}</div>
            <div style={{fontSize:FS.caption,color:TH.muted,marginTop:2}}>difficoltà</div>
          </div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:FS.body,fontWeight:FW.bold,color:tx,marginBottom:SP.xs}}>{lab}</div>
            <div style={{height:8,background:TH.track,borderRadius:RAD.pill,overflow:"hidden"}}><div style={{height:"100%",width:`${report.difficulty}%`,background:tx,borderRadius:RAD.pill}}/></div>
          </div>
        </div>
      </Card>
      {report.memNote&&(<Card bg={TH.bgAmber} border={TH.bdAmber} shadow={false} style={{padding:`${SP.sm}px ${SP.lg}px`}}>
        <div style={{fontSize:FS.small,color:TH.txAmber,fontWeight:FW.semibold,lineHeight:1.5}}>{report.memNote}</div></Card>)}
      {report.h2h&&(<Card style={{padding:`${SP.md}px ${SP.lg}px`}}>
        <SectionHeader>Precedenti</SectionHeader>
        <div style={{display:"flex",gap:SP.sm}}>{[["Vinte",report.h2h.w,TH.txGreen],["Pari",report.h2h.d,TH.txAmber],["Perse",report.h2h.l,TH.txRed]].map(([l,v,c])=>(
          <div key={l} style={{flex:1,textAlign:"center",background:TH.surface2,borderRadius:RAD.md,padding:`${SP.sm}px 0`}}>
            <div className="cpm-num" style={{fontSize:FS.title,fontWeight:FW.black,color:c}}>{v}</div>
            <div style={{fontSize:FS.caption,color:TH.muted}}>{l}</div></div>))}</div>
      </Card>)}
      {_deb.length>0&&(<Card style={{padding:`${SP.md}px ${SP.lg}px`}}>
        <SectionHeader icon="🎯">Da sfruttare</SectionHeader>
        {_deb.map((w,i)=><Voce key={i} n={i+1} t={w} c={[TH.bgGreen,TH.txGreen]}/>)}
      </Card>)}
      <Card data-cpm="analisi217-neutralizzare" style={{padding:`${SP.md}px ${SP.lg}px`}}>
        <SectionHeader icon="🛡️" style={{marginBottom:SP.xs}}>Da neutralizzare</SectionHeader>
        {_forti.map((w,i)=><Voce key={i} n={i+1} t={w} c={[TH.bgAmber,TH.txAmber]}/>)}
      </Card>
      <Card data-cpm="analisi217-mister" style={{padding:`${SP.md}px ${SP.lg}px`}}>
        <div style={{display:"flex",alignItems:"center",gap:SP.md,marginBottom:SP.md}}>
          {(()=>{try{return <Figurina tipo="mister" chiave={_mn||"mister"} larg={G?64:48}/>;}catch(_e){return null;}})()}
          <div style={{minWidth:0}}>
            <div style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.faint,textTransform:"uppercase",letterSpacing:1.2}}>Il consiglio del mister</div>
            <div style={{fontSize:FS.bodyLg,fontWeight:FW.bold,color:TH.text,overflowWrap:"anywhere"}}>{_mn||"Il mister"}</div>
          </div>
        </div>
        <div style={{background:TH.surface2,borderRadius:RAD.md,padding:`${SP.md}px ${SP.md}px`,borderLeft:`3px solid ${TH.primary}`}}>
          <div style={{fontSize:G?FS.bodyLg:FS.body,color:TH.text,lineHeight:1.55}}>«{report.recommendation}»</div>
        </div>
      </Card>
      </div>
      {onClose&&<div data-cpm="analisi217-piede" style={{position:"sticky",bottom:0,paddingTop:SP.sm,paddingBottom:`calc(${SP.md}px + env(safe-area-inset-bottom, 0px))`,background:TH.bg}}>
        <Btn onClick={onClose} v="primary" size="lg" fw>Torna alla partita</Btn></div>}
    </div>);
  }
  if(!(typeof window!=='undefined'&&window.__CPM_NO_SCOUT23)){
    const tx=report.difficulty>72?TH.txRed:report.difficulty>55?TH.txAmber:TH.txGreen;/* stesso taglio dell etichetta */
    const lab=report.difficulty>72?"Molto difficile":report.difficulty>55?"Difficile":report.difficulty>38?"Abbordabile":"Accessibile";
    const Riga=({t,c})=>(<div style={{display:"flex",gap:SP.sm,alignItems:"flex-start",padding:"6px 0"}}>
      <span style={{width:6,height:6,borderRadius:"50%",background:c,marginTop:7,flexShrink:0}}/>
      <div style={{fontSize:FS.small,color:TH.text,lineHeight:1.5}}>{t}</div></div>);
    /* [PO-217] il contenitore riempie l'altezza disponibile e il pulsante va in fondo (marginTop auto):
       prima le tre card finivano a meta' schermo e «Entra in campo» restava sotto, con mezza schermata vuota.
       Rosso window.__CPM_NO_PO217: il contenitore torna alto quanto il contenuto. */
    return(
    <div data-cpm="scout23" style={{display:"flex",flexDirection:"column",gap:_sb(SP.md),...((typeof window!=='undefined'&&window.__CPM_NO_PO217)?{marginBottom:SP.sm}:{minHeight:"100dvh",paddingBottom:SP.lg})}}>
      <Card style={{padding:`${SP.md}px ${SP.lg}px`}}>
        <div style={{display:"flex",alignItems:"center",gap:SP.md}}>
          <div style={{flexShrink:0}}><TeamBadge team={opponent} size={44}/></div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.muted,textTransform:"uppercase",letterSpacing:.8}}>Analisi pre-partita</div>
            <NomeSquadra182 as="div" team={opponent} fb="Avversario" style={{fontSize:FS.subhead,fontWeight:FW.bold,color:TH.text,lineHeight:1.2}}/>
            <div style={{fontSize:FS.small,color:TH.muted}}>{opponent?.lg||""}</div>
          </div>
          <div style={{textAlign:"right",flexShrink:0}}>
            <div className="cpm-num" style={{fontSize:FS.title,fontWeight:FW.black,color:tx,lineHeight:1}}>{report.difficulty}</div>
            <div style={{fontSize:FS.caption,color:TH.muted}}>difficoltà</div>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:SP.sm,marginTop:SP.md}}>
          <div style={{flex:1,height:6,background:TH.track,borderRadius:RAD.pill,overflow:"hidden"}}><div style={{height:"100%",width:`${report.difficulty}%`,background:tx,borderRadius:RAD.pill}}/></div>
          <span style={{fontSize:FS.small,fontWeight:FW.bold,color:tx}}>{lab}</span>
        </div>
      </Card>
      {report.memNote&&(<Card bg={TH.bgAmber} border={TH.bdAmber} shadow={false} style={{padding:`${SP.sm}px ${SP.lg}px`}}>
        <div style={{fontSize:FS.small,color:TH.txAmber,fontWeight:FW.semibold,lineHeight:1.5}}>{report.memNote}</div></Card>)}
      {report.h2h&&(<Card style={{padding:`${SP.md}px ${SP.lg}px`}}>
        <SectionHeader>Precedenti</SectionHeader>
        <div style={{display:"flex",gap:SP.sm}}>{[["Vinte",report.h2h.w,TH.txGreen],["Pari",report.h2h.d,TH.txAmber],["Perse",report.h2h.l,TH.txRed]].map(([l,v,c])=>(
          <div key={l} style={{flex:1,textAlign:"center",background:TH.surface2,borderRadius:RAD.md,padding:"8px 0"}}>
            <div className="cpm-num" style={{fontSize:FS.title,fontWeight:FW.black,color:c}}>{v}</div>
            <div style={{fontSize:FS.caption,color:TH.muted}}>{l}</div></div>))}</div>
      </Card>)}
      <Card style={{padding:`${SP.md}px ${SP.lg}px`}}>
        {/* [7.999.49 parte A] «Da sfruttare» ripeteva i consigli già letti nel pre-partita (exploits): qui solo se il pre-partita non li ha mostrati */}
        {!(report.exploits&&report.exploits.length)&&<><SectionHeader>Da sfruttare</SectionHeader>
        {(report.weaknesses||[]).map((w,i)=><Riga key={i} t={w} c={TH.success}/>)}</>}
        <SectionHeader style={{marginTop:(report.exploits&&report.exploits.length)?0:SP.md}}>Da neutralizzare</SectionHeader>
        {(report.strengths||[]).map((w,i)=><Riga key={i} t={w} c={TH.warning}/>)}
      </Card>
      <Card style={{padding:`${SP.md}px ${SP.lg}px`}}>
        <SectionHeader>Il consiglio del mister</SectionHeader>
        <div style={{fontSize:FS.small,color:TH.text,lineHeight:1.6}}>«{report.recommendation}»</div>
      </Card>
      {onClose&&<div style={{marginTop:(typeof window!=='undefined'&&window.__CPM_NO_PO217)?undefined:"auto"}}><Btn onClick={onClose} v="primary" size="lg" fw>Torna alla partita</Btn></div>}
    </div>);
  }
  return(
    <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:8}}>
      {/* Header */}
      <Card style={{padding:"7px 12px",background:"linear-gradient(135deg,#0f172a,#1a1f2e)",border:"1px solid rgba(255,255,255,0.08)"}}>
        <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:8}}>
          <TeamBadge team={opponent} size={40}/>
          <div style={{flex:1}}>
            <div style={{fontSize:FS.caption,color:"rgba(255,255,255,0.4)",textTransform:"uppercase",letterSpacing:2}}>Analisi Prematch</div>
            <div style={{fontSize:FS.bodyLg,fontWeight:900,color:"#f1f5f9"}}>{opponent?.n||"Avversario"}</div>
            <div style={{fontSize:FS.caption,color:"rgba(255,255,255,0.5)"}}>{opponent?.lg||""}{opponent?.nat?` ${opponent.nat}`:""}</div>
          </div>
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:FS.display,fontWeight:900,color:dc,lineHeight:1}}>{report.difficulty}</div>
            <div style={{fontSize:FS.caption,color:"rgba(255,255,255,0.35)",letterSpacing:1}}>DIFFICOLTÀ</div>
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontSize:FS.caption,fontWeight:700,color:dc}}>{diffLabel}</span>
          <div style={{height:5,background:"rgba(255,255,255,0.08)",borderRadius:RAD.pill,overflow:"hidden",width:120}}>
            <div style={{height:"100%",width:`${report.difficulty}%`,background:dc,borderRadius:RAD.pill,transition:"width .8s"}}/>
          </div>
        </div>
      </Card>
      {/* worldMemory note — storia con questa squadra */}
      {report.memNote&&(
        <Card bg={TH.bgAmber} border="#fde68a" style={{padding:"7px 12px"}}>
          <div style={{fontSize:FS.caption,color:TH.txAmber,fontWeight:700,lineHeight:1.5}}>{report.memNote}</div>
        </Card>
      )}
      {/* H2H if available */}
      {report.h2h&&(
        <Card style={{padding:"7px 12px"}}>
          <div style={{fontSize:FS.caption,color:TH.muted,fontWeight:700,letterSpacing:2,marginBottom:6}}>⚔️ PRECEDENTI</div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <div style={{textAlign:"center",flex:1,background:TH.bgGreen,borderRadius:RAD.sm,padding:"6px 0"}}>
              <div style={{fontSize:FS.title,fontWeight:900,color:TH.txGreen}}>{report.h2h.w}</div>
              <div style={{fontSize:FS.caption,color:TH.muted}}>VINTE</div>
            </div>
            <div style={{textAlign:"center",flex:1,background:TH.bgAmber,borderRadius:RAD.sm,padding:"6px 0"}}>
              <div style={{fontSize:FS.title,fontWeight:900,color:TH.txAmber}}>{report.h2h.d}</div>
              <div style={{fontSize:FS.caption,color:TH.muted}}>PAREGGIATE</div>
            </div>
            <div style={{textAlign:"center",flex:1,background:TH.lossBg,borderRadius:RAD.sm,padding:"6px 0"}}>
              <div style={{fontSize:FS.title,fontWeight:900,color:TH.txRed}}>{report.h2h.l}</div>
              <div style={{fontSize:FS.caption,color:TH.muted}}>PERSE</div>
            </div>
          </div>
        </Card>
      )}
      {/* Strengths & weaknesses */}
      <Card style={{padding:"9px 12px"}}>
        <div style={{marginBottom:8}}>
          <div style={{fontSize:FS.caption,fontWeight:700,color:TH.txRed,letterSpacing:1.5,marginBottom:5}}>⚠️ PUNTI DEBOLI — DA SFRUTTARE</div>
          {(report.weaknesses||[]).map((w,i)=>(
            <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start",padding:"5px 0",borderBottom:i<(report.weaknesses.length-1)?"1px solid "+TH.cardBorder:"none"}}>
              <span style={{fontSize:FS.small,marginTop:1,flexShrink:0}}>🎯</span>
              <div style={{fontSize:FS.caption,color:TH.text,lineHeight:1.5}}>{w}</div>
            </div>
          ))}
        </div>
        <div>
          <div style={{fontSize:FS.caption,fontWeight:700,color:TH.txGreen,letterSpacing:1.5,marginBottom:5}}>💪 PUNTI FORTI — DA NEUTRALIZZARE</div>
          {(report.strengths||[]).map((str,i)=>(
            <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start",padding:"5px 0",borderBottom:i<(report.strengths.length-1)?"1px solid "+TH.cardBorder:"none"}}>
              <span style={{fontSize:FS.small,marginTop:1,flexShrink:0}}>⚡</span>
              <div style={{fontSize:FS.caption,color:TH.text,lineHeight:1.5}}>{str}</div>
            </div>
          ))}
        </div>
      </Card>
      {/* Recommendation */}
      <Card style={{padding:"9px 12px",background:"linear-gradient(135deg,#eff6ff,#f0fdf4)",border:"1px solid "+TH.bdBlue}}>
        <div style={{fontSize:FS.caption,fontWeight:700,color:TH.brandText,letterSpacing:1.5,marginBottom:5}}>🎙️ CONSIGLIO DEL MISTER</div>
        <div style={{fontSize:FS.small,color:TH.text,lineHeight:1.65,fontStyle:"italic"}}>"{report.recommendation}"</div>
      </Card>
      {onClose&&<Btn onClick={onClose} v="primary" fw style={{padding:"12px",fontSize:FS.body}}>⚡ Capito — Entriamo in campo!</Btn>}
    </div>
  );
}

// [6.7.0 collaudo PO] RASSEGNA STAMPA post-partita — schermata AUTO-mostrata dopo il match (rimpiazza la card
//   "postmatch"): impaginazione da GIORNALE (masthead, titolone, tabellino, pagella, statistiche, altre testate,
//   voci dai tifosi). Il report è async (fallback locale → veloce): punteggio/statistiche escono subito, i titoli
//   riempiono con uno shimmer quando arrivano. Tema newsprint (distinto dal broadcast della FormationView).
function PostMatchPress({match,report,player,L,onClose}){
  const r=match||{}, rep=report||{};
  const won=r.won, drew=r.drew;
  const rc=(r.rating>=8)?"#15803d":(r.rating>=6.5)?"#b45309":"#b91c1c";
  // [6.31.0] in un match di NAZIONALE l'eroe rappresenta la NAZIONE, non il club → tabellino ITA, non WRK.
  const _natMatch=/^(national|nationsCup|euroMondiale)/.test((r.context)||"");
  const heroClub=_natMatch?{n:player?.nation||"Italia",a:(player?.nation||"NAZ").slice(0,3).toUpperCase()}:(player?.club||{});
  // [6.7.1 copyright] SOLO testate DI FANTASIA: il default attinge alle NEWSPAPERS del gioco (fittizie), mai a nomi reali.
  const paper=(rep.papers&&rep.papers[0])||((typeof NEWSPAPERS!=="undefined"&&NEWSPAPERS[0]&&NEWSPAPERS[0].name)||"Sport Korward");
  /* [giro 19 PO-244, collaudo 165 N4 — rosso __CPM_NO_GIORN244] la rassegna stampa scriveva la SETTIMANA come giornata: la giornata
     e' quella della voce di campionato della settimana (calendario); senza voce di campionato (coppe, Nazionale) si dice la settimana. */
  const _md244=(()=>{try{if(typeof window!=='undefined'&&window.__CPM_NO_GIORN244)return null;if(_natMatch)return 0;const w=player?.week||1;const m=(player?.calendar||[]).find(c=>c&&(!c.type||c.type==="league")&&c.week===w);return m&&m.matchday!=null?m.matchday:0;}catch(_e){return null;}})();
  const dateLine=_md244==null?`Stagione ${player?.season||1} · Giornata ${player?.week||1}`:_md244?`Stagione ${player?.season||1} · Giornata ${_md244}`:`Stagione ${player?.season||1} · Settimana ${player?.week||1}`;
  const lead=(rep.headlines&&rep.headlines[0])||null;
  const subs=(rep.headlines||[]).slice(1,4);
  const papers=rep.papers||["Sprint","Cronaca","Zona Mista","Sport in Rete"];
  const paperCols=rep.paperColors||["#e8000d","#003da5","#7c3aed","#16a34a"];
  const hasStats=r.shots!=null;
  // [6.77.0 collaudo PO «brutto il verde del giornale — valuta granata anche l'header»] l'hero-banner non è più
  //   colorato dall'ESITO (verde/ambra/rosso stonava con la palette granata della pagina): masthead SEMPRE
  //   granata di brand (TH.primary→primaryDk, come CTA/trofeo). L'esito resta detto dal label+emoji (VITTORIA 🏆).
  const resLabel=won?"VITTORIA":drew?"PAREGGIO":"SCONFITTA";
  const _shim={background:`linear-gradient(90deg,${TH.surface2},${TH.divider},${TH.surface2})`,backgroundSize:"200% 100%",animation:"pmShim 1.3s linear infinite"};
  // [6.65.0 collaudo PO «rendi la grafica del giornale più moderna»] rassegna stampa RIDISEGNATA: card moderna
  //   theme-aware (light/dark) con hero-banner del risultato, scoreboard, ring pagella e barre statistiche.
  return(
    <div style={{width:"100%",maxWidth:600,margin:"0 auto"}}>
      <style>{"@keyframes pmShim{0%{background-position:200% 0}100%{background-position:-200% 0}}@keyframes pmUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}"}</style>
      <div style={{background:TH.card,borderRadius:RAD.xl,overflow:"hidden",boxShadow:"0 16px 44px rgba(0,0,0,0.28)",border:`1px solid ${TH.cardBorder}`,animation:"pmUp .45s cubic-bezier(.2,.8,.2,1) both",fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"}}>
        {/* HERO risultato */}
        <div style={{padding:"16px 18px 15px",background:_filo2940()?scena2797(heroClub):`linear-gradient(135deg,${TH.primary},${TH.primaryDk})`,color:"#fff"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:FS.caption,letterSpacing:2,fontWeight:800,opacity:0.92,textTransform:"uppercase"}}>
            <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"60%"}}>📰 {paper}</span>
            <span>{resLabel}{_filo2940()?"":" "+(won?"🏆":drew?"🤝":"📉")}</span>
          </div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:14,marginTop:9}}>
            <div style={{flex:1,textAlign:"right",fontSize:FS.bodyLg,fontWeight:800,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{heroClub.a||heroClub.n||"NOI"}</div>
            <div style={{display:"flex",alignItems:"baseline",gap:8,flexShrink:0}}>
              <span style={{fontSize:40,fontWeight:900,lineHeight:1}}>{r.homeScore}</span>
              <span style={{fontSize:FS.title,opacity:0.7}}>–</span>
              <span style={{fontSize:40,fontWeight:900,lineHeight:1}}>{r.awayScore}</span>
            </div>
            <div style={{flex:1,textAlign:"left",fontSize:FS.bodyLg,fontWeight:800,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{r.oppAbbr||r.opponent||"AVV"}</div>
          </div>
          <div style={{textAlign:"center",fontSize:FS.caption,opacity:0.85,marginTop:8,letterSpacing:0.5}}>{dateLine}</div>
        </div>
        {/* TROFEO */}
        {rep.titleWon&&(
          <div style={{padding:"11px 16px",background:_filo2940()?TINTE.inc:"linear-gradient(135deg,#7a1f30,#a3263a 45%,#f0b33a)",color:"#fff",textAlign:"center"}}>
            <div style={{fontSize:FS.caption,letterSpacing:3,fontWeight:800,opacity:0.92}}>🏆 TROFEO CONQUISTATO</div>
            <div style={{fontSize:FS.subhead,fontWeight:900,letterSpacing:0.5,marginTop:2,textShadow:"0 1px 4px rgba(0,0,0,0.35)"}}>{String(rep.titleName||"").replace(/^(la|le|il|lo|l')\s*/i,"").toUpperCase()}</div>
          </div>
        )}
        {/* TITOLONE */}
        <div style={{padding:"15px 18px 8px"}}>
          {lead?(<div style={{fontSize:FS.title,fontWeight:900,color:TH.text,lineHeight:1.2,letterSpacing:-0.2}}>{lead}</div>):(<div style={{height:50,borderRadius:RAD.sm,...(_shim)}}/>)}
        </div>
        {/* PAGELLA + STATISTICHE */}
        <div style={{display:"flex",gap:9,padding:"6px 18px 12px",alignItems:"stretch"}}>
          <div style={{flexShrink:0,width:90,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:6,padding:"12px 6px",background:TH.surface2,borderRadius:RAD.md,border:`1px solid ${TH.cardBorder}`}}>
            <div style={{fontSize:FS.caption,letterSpacing:2,color:TH.faint,fontWeight:700}}>PAGELLA</div>
            <div style={{width:58,height:58,borderRadius:"50%",background:rc,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 4px 14px ${rc}55`}}><span style={{fontSize:FS.h,fontWeight:900,color:"#fff"}}>{r.rating}</span></div>
            <div style={{fontSize:FS.caption,color:TH.muted,fontWeight:600}}>{(r.goals>0?`⚽${r.goals} `:"")+(r.assists>0?`🎯${r.assists}`:"")||"—"}</div>
            {/* [7.268.0 batteria di regressione] MINUTI GIOCATI: il dato esiste da 7.38.0 ma viveva SOLO nel
                tabellone di fine partita di LiveMatch, che scorre via in un attimo — chi entra dalla panchina
                o viene sostituito atterrava sulla rassegna senza sapere quanto ha giocato. Qui si legge. */}
            {r.matchStatus&&r.matchStatus!=="starter"&&r.minutesPlayed!=null&&r.minutesPlayed<90&&(
              <div style={{fontSize:FS.caption,color:TH.faint,fontWeight:700,textAlign:"center",lineHeight:1.3}}>
                {r.matchStatus==="bench"?`Entrato · ${r.minutesPlayed}' giocati`:r.matchStatus==="sent_off"?`Espulso · ${r.minutesPlayed}' giocati`:`Sostituito al ${r.minutesPlayed}' · ${r.minutesPlayed}' giocati`}
              </div>)}
          </div>
          <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",gap:9}}>
            {hasStats?[["Possesso",r.possession+"%",r.possession,TH.primary],["Tiri",r.shots+"–"+r.oppShots,(r.shots+r.oppShots)>0?Math.round(r.shots/(r.shots+r.oppShots)*100):50,TH.accent],["Falli",""+r.fouls,null,null],["Corner",""+r.corners,null,null]].map((row,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:9,fontSize:FS.caption}}>
                <span style={{width:56,color:TH.muted,fontWeight:600}}>{row[0]}</span>
                {row[2]!=null?<div style={{flex:1,height:6,background:TH.divider,borderRadius:RAD.xs,overflow:"hidden"}}><div style={{width:clamp(row[2],0,100)+"%",height:"100%",background:row[3],borderRadius:RAD.xs}}/></div>:<div style={{flex:1,height:1,background:TH.divider}}/>}
                <span style={{fontWeight:800,minWidth:42,textAlign:"right",color:TH.text}}>{row[1]}</span>
              </div>
            )):<div style={{fontSize:FS.caption,color:TH.faint}}>Statistiche non disponibili</div>}
          </div>
        </div>
        {/* MVP + tifosi */}
        {(rep.motm||(rep.fanReactions||[]).length>0)&&(
          <div style={{display:"flex",gap:8,padding:"0 18px 12px",flexWrap:"wrap"}}>
            {rep.motm&&<div style={{flex:"1 1 42%",minWidth:130,background:TH.surface2,borderRadius:RAD.md,padding:"9px 12px",border:`1px solid ${TH.cardBorder}`}}><div style={{fontSize:FS.caption,letterSpacing:1,color:TH.txGreen,fontWeight:800,marginBottom:3}}>⭐ MIGLIORE IN CAMPO</div><div style={{fontSize:FS.small,fontWeight:700,color:TH.text}}>{rep.motm}</div></div>}
            {(rep.fanReactions||[]).length>0&&<div style={{flex:"1 1 42%",minWidth:130,background:TH.surface2,borderRadius:RAD.md,padding:"9px 12px",border:`1px solid ${TH.cardBorder}`}}><div style={{fontSize:FS.caption,letterSpacing:1,color:TH.txAmber,fontWeight:800,marginBottom:3}}>📣 VOCI DAI TIFOSI</div><div style={{fontSize:FS.caption,color:TH.muted,fontStyle:"italic",lineHeight:1.35}}>«{rep.fanReactions[0]}»</div></div>}
          </div>
        )}
        {/* ALTRE TESTATE */}
        <div style={{padding:"0 18px 6px"}}>
          <div style={{fontSize:FS.caption,letterSpacing:2,color:TH.faint,fontWeight:700,marginBottom:6}}>DALLE ALTRE TESTATE</div>
          {report?(subs.length?subs.map((h,i)=>(
            <div key={i} style={{display:"flex",gap:9,padding:"7px 0",borderTop:i>0?`1px solid ${TH.divider}`:"none"}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:paperCols[i+1]||TH.primary,flexShrink:0,marginTop:4}}/>
              <div style={{minWidth:0}}><div style={{fontSize:FS.caption,letterSpacing:1,color:paperCols[i+1]||TH.faint,fontWeight:800,textTransform:"uppercase"}}>{papers[i+1]||"Cronaca"}</div><div style={{fontSize:FS.small,color:TH.text,lineHeight:1.35,fontWeight:600}}>{h}</div></div>
            </div>
          )):<div style={{fontSize:FS.caption,color:TH.faint,fontStyle:"italic",padding:"4px 0"}}>Nessun altro titolo.</div>):([0,1].map(i=><div key={i} style={{height:26,borderRadius:RAD.xs,marginBottom:6,...(_shim)}}/>))}
        </div>
        {rep.trending&&<div style={{padding:"4px 18px 0"}}><span style={{display:"inline-block",fontSize:FS.caption,fontWeight:800,color:TH.brandText,background:TH.primary+"18",padding:"3px 10px",borderRadius:RAD.xl}}>#{String(rep.trending).replace(/^#/,"")}</span></div>}
        <div style={{padding:"12px 18px 16px"}}>
          <button onClick={onClose} style={{width:"100%",padding:"14px",borderRadius:RAD.md,border:"none",background:`linear-gradient(135deg,${TH.primary},${TH.primary}cc)`,color:"#fff",fontSize:FS.body,fontWeight:800,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 6px 18px ${TH.primary}44`}}>{(L&&L.backToDashboard)||(_no190("A")?"Torna alla dashboard":"Torna alla Home")} →</button>
        </div>
      </div>
    </div>
  );
}
function PressScreen({report,matchResult,onClose}){
  if(!report)return null;
  const won=matchResult?.won,drew=matchResult?.drew;
  const papers=report.papers||["Sprint","Cronaca","Zona Mista","Sport in Rete","Diretta TV"];// 5.49.3: testate di fantasia
  const pr=report.playerRating;
  const paperColors=report.paperColors||["#e8000d","#003da5","#7c3aed","#16a34a","#0099d6"];
  return(
    <div style={{display:"flex",flexDirection:"column",gap:8}}>
      {/* Header */}
      <Card style={{padding:"9px 14px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:FS.caption,color:TH.brandText,fontWeight:700,letterSpacing:2}}>RASSEGNA STAMPA</div>
            <div style={{fontSize:FS.bodyLg,fontWeight:900,color:TH.text}}>Post-Partita</div>
            {report.memoriaTag&&<div style={{fontSize:FS.caption,color:TH.accentText,marginTop:2}}>{report.memoriaTag}</div>}
            {report.paragone852&&<div data-cpm="paragone852" style={{fontSize:FS.caption,color:TH.text,marginTop:2}}>{report.paragone852}</div>}{/* [giro 852] */}
          </div>
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:FS.h}}>{won?"🏆":drew?"🤝":"📉"}</div>
            <div style={{fontSize:FS.caption,color:won?TH.txGreen:drew?TH.txAmber:TH.txRed,fontWeight:700}}>
              {won?"VITTORIA":drew?"PAREGGIO":"SCONFITTA"}
            </div>
          </div>
        </div>
      </Card>

      {/* Newspaper headlines */}
      <Card style={{padding:"9px 14px"}}>
        <div style={{fontSize:FS.caption,color:TH.muted,fontWeight:700,letterSpacing:2,marginBottom:8}}>PRIME PAGINE</div>
        {(report.headlines||[]).map((h,i)=>(
          <div key={i} style={{padding:"8px 10px",background:TH.surface2,borderRadius:RAD.xs,marginBottom:5,borderLeft:`3px solid ${paperColors[i]||TH.primary}`}}>
            <div style={{fontSize:FS.caption,color:legCol944(paperColors[i]||TH.brandText,TH.surface2),fontWeight:700,letterSpacing:1,marginBottom:2}}>{papers[i]||"—"}</div>{/* [PO-302 tappa 4] il colore della testata e' un DATO (#003da5 Cronaca di Sport): sul fondo notte faceva 1,76:1. legCol944 lo alza finche' si legge, tonalita' intatta */}
            <div style={{fontSize:FS.small,fontWeight:i===0?800:600,color:TH.text,lineHeight:1.3}}>{h}</div>
          </div>
        ))}
      </Card>

      {/* Player rating card */}
      {pr&&(
        <Card style={{padding:"9px 14px"}}>
          <div style={{fontSize:FS.caption,color:TH.muted,fontWeight:700,letterSpacing:2,marginBottom:8}}>PAGELLA</div>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <div style={{width:54,height:54,borderRadius:RAD.sm,background:pr.color,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <div style={{fontSize:FS.title,fontWeight:900,color:"#fff",lineHeight:1}}>{pr.value}</div>
              <div style={{fontSize:FS.caption,color:"rgba(255,255,255,0.8)",letterSpacing:0.5}}>VOTO</div>
            </div>
            <div>
              <div style={{fontSize:FS.body,fontWeight:800,color:pr.color}}>{pr.label}</div>
              <div style={{fontSize:FS.caption,color:TH.muted,marginTop:2}}>
                {pr.goals>0&&<span style={{marginRight:8}}>⚽ {pr.goals} gol</span>}
                {pr.assists>0&&<span>🎯 {pr.assists} assist</span>}
                {pr.goals===0&&pr.assists===0&&<span>Partita senza reti personali</span>}
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* MOTM + Flop */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
        <Card style={{padding:"7px 11px"}}>
          <div style={{fontSize:FS.caption,color:TH.txGreen,fontWeight:700,letterSpacing:1,marginBottom:4}}>⭐ MVP</div>
          <div style={{fontSize:FS.caption,fontWeight:700,color:TH.text}}>{report.motm||"—"}</div>
        </Card>
        <Card style={{padding:"7px 11px"}}>
          <div style={{fontSize:FS.caption,color:TH.txRed,fontWeight:700,letterSpacing:1,marginBottom:4}}>👎 FLOP</div>
          <div style={{fontSize:FS.caption,color:TH.muted,lineHeight:1.3}}>{(report.flop||"—").slice(0,60)}</div>
        </Card>
      </div>

      {/* Tactical note */}
      {report.tacticalNote&&(
        <Card style={{padding:"7px 12px"}}>
          <div style={{fontSize:FS.caption,color:TH.accentText,fontWeight:700,letterSpacing:1,marginBottom:4}}>🎯 ANALISI TATTICA</div>
          <div style={{fontSize:FS.caption,color:TH.muted,lineHeight:1.5}}>{report.tacticalNote}</div>
        </Card>
      )}

      {/* Fan reactions */}
      {(report.fanReactions||[]).length>0&&(
        <Card style={{padding:"7px 12px"}}>
          <div style={{fontSize:FS.caption,color:TH.txAmber,fontWeight:700,letterSpacing:1,marginBottom:6}}>📣 TIFOSI</div>
          {report.fanReactions.map((r,i)=><div key={i} style={{fontSize:FS.caption,color:TH.muted,padding:"3px 0",borderBottom:i<report.fanReactions.length-1?"1px solid "+TH.cardBorder:"none"}}>"{r}"</div>)}
        </Card>
      )}

      {/* Quotes */}
      {(report.quotes||[]).length>0&&(
        <Card style={{padding:"7px 12px"}}>
          <div style={{fontSize:FS.caption,color:TH.muted,fontWeight:700,letterSpacing:1,marginBottom:6}}>💬 DICHIARAZIONI</div>
          {report.quotes.map((q,i)=><div key={i} style={{fontSize:FS.caption,color:TH.muted,fontStyle:"italic",padding:"4px 0",borderBottom:i<report.quotes.length-1?"1px solid "+TH.cardBorder:"none"}}>{q}</div>)}
        </Card>
      )}

      {/* Trending */}
      <Card style={{padding:"8px 14px",background:TH.bgBlue}}>
        <span style={{fontSize:FS.caption,color:TH.brandText,fontWeight:700}}>📈 Trending: </span>
        <span style={{fontSize:FS.caption,color:TH.text}}>{report.trending}</span>
      </Card>

      {onClose&&<Btn onClick={onClose} v="primary" fw style={{padding:"12px",fontSize:FS.body}}>🔙 Torna alla Home</Btn>}
    </div>
  );
}

function AIDecisionOverlay({tactic,loading}){
  if(!tactic&&!loading)return null;
  return(
    <div style={{background:"rgba(239,68,68,0.07)",border:"1px solid rgba(239,68,68,0.2)",borderRadius:RAD.sm,padding:"9px 12px",marginBottom:8}}>
      <div style={{fontSize:FS.caption,fontWeight:700,color:TH.txRed,marginBottom:3}}>🤖 TATTICA AVVERSARIA (AI)</div>
      {loading?<div style={{fontSize:FS.caption,color:TH.muted}}>Analisi in corso…</div>:(
        <>
          <div style={{fontSize:FS.body,fontWeight:900,color:"#f1f5f9",marginBottom:1}}>{tactic.formation}</div>
          <div style={{fontSize:FS.caption,color:TH.muted}}>Pressing: {tactic.pressure}% · {tactic.reasoning}</div>
        </>
      )}
    </div>
  );
}

/* ========================================
   MATCHDAY CARD  (req #10 – calendario)
======================================== */
/* [7.148.0 collaudo PO «il nome della lega deve avere come sfondo il colore della bandiera nazionale (es Lega A → tricolore italiano)»]
   generale, non hardcoded per lega: decodifica la bandiera-emoji del club (regional indicators 🇮🇹 → "IT", oppure
   tag-sequence 🏴󠁧󠁢󠁥󠁮󠁧󠁿 → "GBENG") in un codice nazione → bande CSS che RICORDANO il tricolore/insegna. Il nome resta
   leggibile in una targhetta scura centrata sopra la bandiera (così regge anche sulle bande bianche/gialle). */
/* [7.151.0 collaudo PO «bandiera in stile moderno, sfumato!»] i colori SFUMANO l'uno nell'altro (niente bande nette)
   su un taglio DIAGONALE (110°) → look moderno; gli anchor solidi tengono l'identità della bandiera, le zone tra un
   anchor e l'altro sono il blend. Sheen leggero aggiunto nel render. */
const _FLAG_BG={
  IT:"linear-gradient(110deg,#009246 0%,#009246 16%,#eef1ec 44%,#eef1ec 56%,#ce2b37 84%,#ce2b37 100%)",
  FR:"linear-gradient(110deg,#0055a4 0%,#0055a4 16%,#eef1f4 44%,#eef1f4 56%,#ef4135 84%,#ef4135 100%)",
  BE:"linear-gradient(110deg,#1c1c1c 0%,#1c1c1c 16%,#fae042 44%,#fae042 56%,#ed2939 84%,#ed2939 100%)",
  DE:"linear-gradient(155deg,#1a1a1a 0%,#1a1a1a 14%,#dd0000 46%,#dd0000 56%,#ffce00 86%,#ffce00 100%)",
  NL:"linear-gradient(155deg,#ae1c28 0%,#ae1c28 16%,#eef1f4 44%,#eef1f4 56%,#21468b 84%,#21468b 100%)",
  ES:"linear-gradient(155deg,#aa151b 0%,#aa151b 14%,#f1bf00 42%,#f1bf00 58%,#aa151b 86%,#aa151b 100%)",
  PT:"linear-gradient(110deg,#006600 0%,#006600 26%,#da291c 66%,#da291c 100%)",
  TR:"linear-gradient(110deg,#e30a17 0%,#e30a17 52%,#f6cdd0 64%,#f6cdd0 70%,#e30a17 84%,#e30a17 100%)",
  GBENG:"linear-gradient(110deg,#eef1f4 0%,#eef1f4 30%,#ce1124 46%,#ce1124 54%,#eef1f4 70%,#eef1f4 100%)"
};
// [7.158.0 collaudo PO «disegnare il centrocampo dell'ingresso in campo coi colori della bandiera, sfumato»]
//   colori canvas-usable della bandiera (strisce dominanti) per il TAPPETO CERIMONIALE a centrocampo del walkout.
const _FLAG_COLS={
  IT:["#009246","#eef1ec","#ce2b37"], FR:["#0055a4","#eef1f4","#ef4135"], BE:["#1c1c1c","#fae042","#ed2939"],
  DE:["#1a1a1a","#dd0000","#ffce00"], NL:["#ae1c28","#eef1f4","#21468b"], ES:["#aa151b","#f1bf00","#aa151b"],
  PT:["#006600","#da291c"], TR:["#e30a17","#f6cdd0","#e30a17"], GBENG:["#eef1f4","#ce1124","#eef1f4"]
};
function flagColsOf(nat){const code=_flagCode(nat);return (code&&_FLAG_COLS[code])||null;}
function _flagCode(f){if(!f)return null;let ri="",tg="";for(const ch of String(f)){const c=ch.codePointAt(0);if(c>=0x1F1E6&&c<=0x1F1FF)ri+=String.fromCharCode(c-0x1F1E6+65);else if(c>=0xE0061&&c<=0xE007A)tg+=String.fromCharCode(c-0xE0061+97);}
  if(ri.length>=2)return ri.slice(0,2);if(tg)return tg.toUpperCase();return null;}
function leagueFlagBg(nat){const code=_flagCode(nat);return (code&&_FLAG_BG[code])||null;}
/* [giro 917 · PO-1116] testi della pre-partita: da titolare «tutti i 90 minuti», dalla panchina si dice che si entra a partita in corso. Il MINUTO non si scrive:
   decisione PO 7.140.0 «non indicare da nessuna parte il minuto in cui entrerà l'eroe dalla panchina» (resta «il mister ti chiamerà»). */
function _testi917(dallaPanchina){
  if(typeof window!=="undefined"&&window.__CPM_NO_G1160P){/* [stress da player] testi lunghi di prima (rosso) */
  if(!dallaPanchina)return{gioca:"Vedi le formazioni, entri in campo e giochi tutti i 90 minuti.",solo:"Giochi solo le tue azioni, il resto della partita scorre veloce. Il risultato lo decide la stessa partita."};
  return{gioca:"Parti dalla panchina: vedi le formazioni, guardi la gara e giochi dal momento in cui il mister ti chiama in campo.",solo:"Parti dalla panchina: la gara scorre veloce fino al tuo ingresso, poi giochi solo le tue azioni. Il risultato lo decide la stessa partita."};}
  if(!dallaPanchina)return{gioca:"Formazioni, ingresso in campo e tutti i 90 minuti.",solo:(typeof window!=="undefined"&&window.__CPM_NO_G2987)?"Solo le tue azioni, il resto scorre veloce: stesso risultato.":"Solo le tue azioni, senza vedere il campo tra una e l'altra."/* [giro 2987 PO-3214] dice che cosa non si vedra' */};
  return{gioca:"Dalla panchina: entri quando il mister ti chiama.",solo:"Gara veloce fino al tuo ingresso, poi solo le tue azioni."};}
/* [giro 4027 · PO-4254] «Chi ritrovi» nella prepartita: volti, nomi e legame, solo se c'e' qualcuno. Corta = una riga sola, quando la schermata non basta. */
function Ritrovi4027({L,corta}){if(!L||!L.length)return null;const V=corta?[]:L.slice(0,2),r=L.length-V.length;
  if(corta)return(<div data-cpm="ritrovi4027" data-corta="1" style={{textAlign:"center",fontSize:FS.small,lineHeight:1.35,color:TH.text,paddingBottom:SP.xs,overflowWrap:"anywhere"}}>{"Ritrovi "+cognomi4027(L,2)}</div>);
  return(<div data-cpm="ritrovi4027" style={{borderTop:"1px solid "+TH.divider,padding:`${SP.xs}px 0`,display:"flex",flexWrap:"wrap",gap:`${SP.xs}px ${SP.md}px`,alignItems:"center"}}>
    <div style={{flex:"1 1 100%",fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:.8}}>Chi ritrovi</div>
    {V.map(x=>(<div key={x.n} data-cpm="ritrovo4027" style={{flex:"1 1 220px",minWidth:0,display:"flex",alignItems:"center",gap:SP.sm}}>
      <span style={{width:36,height:36,flexShrink:0,borderRadius:RAD.pill,overflow:"hidden",background:"#2a3346",display:"flex",alignItems:"flex-end",justifyContent:"center"}}><Volto2797 sagoma tipo={x.tipo==="mister"?"mister":"giocatore"} chiave={x.n} tinta="#2a3346" h={36}/></span>
      <span style={{minWidth:0,lineHeight:1.25}}><b style={{display:"block",fontSize:FS.small,color:TH.text,overflowWrap:"anywhere"}}>{x.n}</b><span style={{display:"block",fontSize:FS.caption,color:TH.muted,overflowWrap:"anywhere"}}>{legame4027(x)}</span></span></div>))}
    {r>0&&<div data-cpm="altri4027" style={{flex:"1 1 100%",fontSize:FS.caption,lineHeight:1.35,color:TH.muted,overflowWrap:"anywhere"}}>{"E poi "+cognomi4027(L.slice(V.length),2)}</div>}
  </div>);}
/* ---- giro 4037 · Antonio 31/12 «Riusciamo a migliorare la schermata… è una di quelle che il giocatore vedrà più spesso. È molto sempliciotta» · «Dopo ogni gioco alla partita si
   deve entrare proprio nell'atmosfera della partita… statistiche, chi incontri, curiosità, far sentire la suspense» ----
   LA VIGILIA DI OGNI PARTITA. Una storia sola (la piu' forte fra quelle vere), i numeri che la provano, una volta sola ciascuno, chi ritrovi, il mister, e il tasto per giocare
   subito. `storia4037` e' pura: legge la carriera, non scrive e non sorteggia; un fatto che non c'e' non si racconta. */
const _g4037=()=>typeof window!=="undefined"&&!window.__CPM_NO_G4037&&typeof _filo2940==="function"&&_filo2940();/* [giro 4037 · PO-4264] approvata da Antonio il 31/12 (scheda 17:17). Rosso __CPM_NO_G4037 = la pre-partita di prima */
function storia4037(p,opp,ctx,o={}){const S=[],N=[],pl=(n,a,b)=>n===1?a:b,on=opp.n||opp.name||"",casa=o.casa!==false,loro=artClub1426(on,""),naz=/^(national|nationsCup|euroMondiale)/.test(ctx||""),lega=ctx==="career",gol=n=>n+" gol";
  const add=(pri,k,titolo,riga,usa,num)=>S.push({pri,k,titolo,riga,usa:usa||[],num:num||[]}),su=x=>x.charAt(0).toUpperCase()+x.slice(1),num=(k,n,l)=>N.push({k,n:String(n),l});
  const giro=String(o.giornata||""),lg=String(o.lega||"");
  /* i fatti */
  const st=lega?ordinaClassifica259(p.standings||[],(a,b)=>(b.pts||0)-(a.pts||0)||(b.gd||0)-(a.gd||0)||(b.gf||0)-(a.gf||0)):[],mi=st.findIndex(t=>t.id===(p.club||{}).id),oi=st.findIndex(t=>t.id===opp.id),me=st[mi],ro=st[oi],viva=!!me&&!!ro&&(me.played||0)>0&&(ro.played||0)>0,mp=mi+1,op=oi+1;
  const fm=viva?forma239(me):null,fo=viva?forma239(ro):null,fila=f=>{let n=0;if(f)for(let i=f.length-1;i>=0&&f[i]==="W";i--)n++;return n;},vm=fila(fm),vo=fila(fo);
  const MH=(p.matchHistory||[]).filter(h=>h&&!h.injured&&!h.svincolato&&typeof h.rating==="number"),TG=p.totalGoals|0,TM=p.totalMatches|0,G=p.goals|0,A=p.assists|0,M=p.matches|0;
  let sg=0,dg=0;for(let i=MH.length-1;i>=0&&(MH[i].goals|0)>0;i--)sg++;for(let i=MH.length-1;i>=0&&!(MH[i].goals|0);i--)dg++;
  const H=naz?[]:(p.history||[]).filter(h=>h&&typeof h==="object"&&((opp.id&&h.clubId===opp.id)||h.club===on)&&opp.id!==(p.club||{}).id);
  const and=(p.matchHistory||[]).filter(h=>h&&h.opponent===on&&typeof h.homeScore==="number").pop(),tg=_M279.gol.find(v=>v>TG),tp=_M279.pres.find(v=>v>TM);
  const casaLoro=casa?"":" · "+(o.stadio||"");
  /* i numeri, dal piu' parlante: ognuno esce una volta sola */
  if(viva){num("noi",mp+"ª","voi in classifica");num("essi",op+"ª","loro in classifica");}
  if(M>0)num("gol",G,pl(G,"tuo gol in stagione","tuoi gol in stagione"));
  if(naz&&(p.nationalCaps|0)>0){num("caps",p.nationalCaps|0,"tue presenze in Nazionale");num("cgol",p.nationalGoals|0,"tuoi gol in Nazionale");}
  if(M>0&&A>0)num("ass",A,pl(A,"tuo assist","tuoi assist"));
  if(TG>G)num("tot",TG,"tuoi gol in carriera");
  if(TM>M)num("pres",TM,"tue presenze in carriera");
  if(viva&&(ro.gf|0)>0)num("lgf",ro.gf|0,"gol segnati da loro");
  /* le storie */
  if(!lega&&ctx!=="trial"){const dove=naz?lg:lg||"coppa";
    if(/^finale/i.test(giro)||/·\s*finale/i.test(giro))add(100,"finale","È la finale",casa||naz?"Una partita sola e in fondo c'è il trofeo.":"Una partita sola e in fondo c'è il trofeo.");
    else if(/semifinale/i.test(giro))add(96,"semi","A un passo dalla finale","Semifinale: chi passa si gioca il trofeo.");
    else if(ctx==="cup"||/_ko$/.test(ctx))add(90,"ko",/andata/i.test(giro)?"Il primo dei due atti":"Dentro o fuori",/andata/i.test(giro)?"La qualificazione si gioca in due partite.":/ritorno/i.test(giro)?"Il ritorno decide chi passa il turno.":"Chi vince va avanti, chi perde saluta la coppa.");
    else if(ctx==="euro_group")add(40,"euro",casa?"Notte d'Europa".replace("Notte",(o.ora||0)>=18?"Notte":"Giornata"):"Trasferta d'Europa","Ogni punto conta per passare il turno.");
    else if(naz){const N0=artClub1426(p.nation||"Italia",""),q=giro.match(/Giornata (\d+) di (\d+)/i),am=ctx==="national"&&/amichevole/i.test(giro),qual=/qualif/i.test(ctx+" "+lg+" "+giro);
      if(!(p.nationalCaps|0))add(95,"prima-naz","La tua prima in Nazionale","Da oggi quella maglia è anche tua.");
      if(am)add(40,"naz","La maglia della Nazionale","Il commissario tecnico ti ha scelto: fagli vedere perché.");
      else if(qual)add(40,"naz","Un posto da conquistare","Le qualificazioni non aspettano: "+N0+" vuole esserci.");
      else if(q&&q[1]==="1")add(42,"naz","Si comincia","La prima del girone: partire bene cambia tutto.");
      else if(q&&q[1]===q[2])add(48,"naz","L'ultima del girone","Dopo oggi si sa chi va avanti e chi torna a casa.");
      else add(40,"naz","Un Paese intero vi guarda","Giochi per "+N0+".");}}
  if(H.length){const s=H.length,m=H.reduce((a,h)=>a+(h.matches|0),0),g=H.reduce((a,h)=>a+(h.goals|0),0);
    if(m>0)add(94,"ex","Il ritorno da ex",casa?"La tua vecchia squadra viene a giocare a casa tua.":"Entri da avversario nello stadio che era casa tua.",[],[{n:s,l:pl(s,"stagione con loro","stagioni con loro")},{n:m,l:pl(m,"presenza","presenze")},{n:g,l:"gol con quella maglia"}]);}
  const d=lega&&isDerby((p.club||{}).id,opp.id);if(d)add(93,"derby",d.name||"Derby","È la partita che nessuno vuole perdere.");
  if(viva&&(me.played||0)>=5){const df=Math.abs((me.pts|0)-(ro.pts|0));
    if(mp<=2&&op<=2)add(91,"vertice",mp===1?"Prima contro seconda":"A caccia della prima",df?"Fra voi e loro "+pl(df,"c'è un punto solo.","ci sono "+df+" punti."):"Siete a pari punti in cima alla classifica.",["noi","essi"]);
    else if(op===1)add(80,"capo",casa?"Arriva la capolista":"In casa della capolista",su(loro)+" ha "+(ro.pts|0)+" punti, "+df+" più di voi.",["essi"]);
    else if(st.length>6&&mp>st.length-5&&op>st.length-5)add(84,"salv","Punti che valgono doppio",df?"Lotta per non retrocedere: vi "+pl(df,"divide un punto.","dividono "+df+" punti."):"Lotta per non retrocedere: siete a pari punti.");
    else if(mp===1)add(56,"primi","Tutti vogliono battervi","Siete in testa alla classifica con "+(me.pts|0)+" punti.",["noi"]);
    else if(df<=2&&Math.abs(mp-op)<=3)add(58,"pari",df?"Gomito a gomito":"Pari punti",df?"In classifica vi "+pl(df,"divide un punto.","dividono "+df+" punti."):"Avete tutti e due "+(me.pts|0)+" punti.");}
  if(tg&&TG>0&&tg-TG<=3){const q=tg-TG;add(86,"trag",q===1?"A un gol da quota "+tg:"A "+q+" gol da quota "+tg,"Ne hai già segnati "+TG+" in carriera.",["tot"]);}
  if(tp&&tp-TM===1)add(82,"pres","La tua presenza numero "+tp,"Se scendi in campo, oggi è un traguardo.",["pres"]);
  if(and){const mio=and.won!=null?and.won:null,r=and.homeScore+"-"+and.awayScore,g=and.goals|0;if(mio===false&&!and.drew)add(78,"conto","Conto aperto","L'ultima volta è finita "+r+" per loro. Oggi si può rispondere.",[]);
    else if(g>0)add(72,"gia","Li hai già puniti","L'ultima volta, "+r+": "+pl(g,"un gol tuo.",g+" gol tuoi."),[]);}
  if(sg>=2)add(74+Math.min(6,sg),"serie","Segni da "+sg+" partite di fila","Un gol oggi e diventano "+(sg+1)+".");
  if(vo>=3)add(70+vo,"loro",su(loro)+" vola","Arriva da "+(vo>=5?"almeno 5":vo)+" vittorie di fila. Tocca a voi fermarla.");
  if(vm>=3)add(69+vm,"noi3",(vm>=5?"Cinque":vm===4?"Quattro":"Tre")+" vittorie di fila","E nessuna voglia di smettere.");
  if(dg>=4&&TG>0&&(p.position||"").match(/att|ala|punta|trequart/i))add(66,"digiuno","Il gol ti manca da "+dg+" partite","Quello di oggi peserebbe il doppio.");
  if(lega&&me&&!(me.played|0))add(68,"prima","Si comincia","Prima giornata: siete tutti a zero punti.");
  const f=(p.club||{}).p,fl=opp.p;if(lega&&f&&fl){if(fl-f>=10)add(50,"golia","Nessuno punta su di voi","Loro sono più forti. Sorprenderli dipende anche da te.");else if(f-fl>=10)add(44,"fav","Vietato sbagliare","Siete i favoriti: tutti si aspettano una vittoria.");}
  add(20,"base",casa?"Davanti alla tua gente":"Contro tutto lo stadio",o.gente>0?(casa?o.gente.toLocaleString("it-IT")+" persone sugli spalti.":o.gente.toLocaleString("it-IT")+" persone, quasi tutte contro di voi."):casa?"Lo stadio è dalla tua parte.":"Si gioca in casa loro.");
  S.sort((a,b)=>b.pri-a.pri);const s=S[0],num3=s.num.length?s.num.map(x=>({...x,n:String(x.n)})):N.filter(x=>!s.usa.includes(x.k)).slice(0,3);
  return{k:s.k,forma:{noi:fm,loro:fo},titolo:s.titolo,riga:s.riga,num:num3.length>=2?num3:[],tutte:S.map(x=>x.k)};}
/* l'avversario col volto: chi ritrovi per primo, altrimenti l'attaccante che le formazioni, un tocco dopo, mostrano come «Il loro attaccante» (stessa rosa, stesse righe) */
function faccia4037(p,opp,ctx,L,rosa){if(L&&L.length)return{nome:L[0].n,sotto:legame4027(L[0]),corto:L[0].tipo==="mister"?"Il tuo ex mister":L[0].tipo==="compagno"?"Tuo compagno":"Il tuo ex compagno",mister:L[0].tipo==="mister",rit:1};
  try{const q=rosa&&rosa.length?((rosterRows(rosa)||[])[0]||[])[0]:null;if(q&&q.name)return{nome:q.name,sotto:"Il loro attaccante"};const R=generateTeamRoster(opp,p.season||1)||[],T=(nomiPartita2356(p,opp,true)||[]).slice(12,23),i=[7,8,9,10].sort((x,y)=>((R[y]||{}).ovr||0)-((R[x]||{}).ovr||0)||y-x)[0];const n=T[i]||(R[i]||{}).name;return n?{nome:n,sotto:"Il loro "+(i===10?"centravanti":i===7?"trequartista":"attaccante")}:null;}catch(_e){return null;}}
/* due club dello stesso colore: il secondo prende l'altro suo colore, o uno piu' scuro */
function tinte4037(a,b){const v=h=>{const x=tinta2797(h).slice(1);return[0,2,4].map(i=>parseInt(x.substr(i,2),16));},lon=(x,y)=>{const A=v(x),B=v(y);return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2]);},A=a.c||"#8e1f33",B=b.c||"#334155";
  if(lon(A,B)>=70)return[tinta2797(A),tinta2797(B)];if(b.c2&&lon(A,b.c2)>=70)return[tinta2797(A),tinta2797(b.c2)];return[tinta2797(A),_misto509(tinta2797(B),TINTE.bg,.62)];}
const Volto4037=({f,tinta,motivo,max,i})=>{const rif=useRef(null),[h,setH]=useState(0);React.useLayoutEffect(()=>{const e=rif.current;if(!e)return;const g=()=>setH(Math.max(0,Math.min(max,e.clientHeight,e.clientWidth*1.42)));g();if(typeof ResizeObserver==="undefined")return;const ro=new ResizeObserver(g);ro.observe(e);return()=>ro.disconnect();},[max]);
  return <div ref={rif} style={{flex:"1 1 0",minHeight:0,width:"100%",display:"flex",alignItems:"flex-end",justifyContent:h<190?(i?"flex-start":"flex-end"):"center",overflow:"visible"}}>{h>40&&f&&<span style={{flexShrink:0,WebkitMaskImage:M4037,maskImage:M4037}}><Volto2797 sagoma tipo={f.mister?"mister":"giocatore"} chiave={f.nome} voltoId={f.voltoId} tinta={tinta} motivo={motivo} h={Math.round(h)} style={{WebkitMaskImage:"linear-gradient(#000 78%,transparent)",maskImage:"linear-gradient(#000 78%,transparent)"}}/></span>}</div>;};
const M4037="linear-gradient(90deg,transparent 0,#000 16%,#000 84%,transparent)";
const CSS4037="@keyframes a4037{from{transform:translateX(-14%);opacity:0}}@keyframes b4037{from{transform:translateX(14%);opacity:0}}@keyframes c4037{from{transform:translateY(16px);opacity:0}}@keyframes d4037{from{transform:scale(1.7);opacity:0}}@keyframes e4037{0%{opacity:0}40%{opacity:1}100%{opacity:.7}}"
  +".v4037 .sx{animation:a4037 .5s cubic-bezier(.2,.8,.2,1) both}.v4037 .dx{animation:b4037 .5s cubic-bezier(.2,.8,.2,1) both}.v4037 .su{animation:c4037 .4s .22s ease-out both}.v4037 .vs{animation:d4037 .34s .28s cubic-bezier(.2,.9,.3,1.2) both}.v4037 .lu{animation:e4037 .9s .1s ease-out both}"
  +"@media (prefers-reduced-motion:reduce){.v4037 *{animation:none!important}}";
function Vigilia4037({m,guardia,simula,simNodo}){const{homeTeam:H,awayTeam:A,mySide,player:p,opponent:opp}=m,alto=useAlto3000(),L=m.ritrovi4027||[],pc=typeof window!=="undefined"&&window.innerWidth>=900&&window.innerHeight>=560;
  const casa=mySide!=="away",T=React.useMemo(()=>tinte4037(H||{},A||{}),[H&&H.c,A&&A.c]),S=React.useMemo(()=>storia4037(p,opp,m.context,{casa,stadio:m.stadium,gente:m.attendance,giornata:m.roundLabel,lega:m.etichetta,ora:m.kickoffHour}),[p.week,opp&&opp.id]);
  const E=React.useMemo(()=>faccia4037(p,opp,m.context,L,m.rosaAvv4037),[p.week,opp&&opp.id,m.rosaAvv4037]),io={nome:p.name,sotto:m.benchMin?"Parti dalla panchina":"Tu",voltoId:p.voltoEroe,mio:1},F=casa?[io,E]:[E,io];
  /* si adatta da sola: finche' non ci sta, esce la cosa meno importante (mai i tasti, mai il titolo) */
  const rif=useRef(null),[liv,setLiv]=useState(0),MAX=9,via=k=>liv>=k,alta=e=>{const q=pc?[...e.querySelectorAll('[data-col4037]')]:[...e.children];return pc?Math.max(...q.map(x=>[...x.children].reduce((a,y)=>a+y.offsetHeight,0))):q.reduce((a,y)=>a+y.offsetHeight,0);};/* altezze di posa: i movimenti d'ingresso non contano */
  React.useLayoutEffect(()=>{const e=rif.current;if(e&&liv<MAX&&alta(e)-e.clientHeight>1)setLiv(l=>Math.min(MAX,l+1));});
  useEffect(()=>{const e=rif.current;if(!e||typeof ResizeObserver==="undefined")return;let w=e.clientWidth,h=e.clientHeight;const ro=new ResizeObserver(()=>{if(e.clientWidth!==w||e.clientHeight!==h){w=e.clientWidth;h=e.clientHeight;setLiv(0);}});ro.observe(e);return()=>ro.disconnect();},[]);// eslint-disable-line
  if(typeof window!=="undefined"){window.__CPM_LIV1256=liv;window.__CPM_STORIA4037=S;}
  const mis=(()=>{try{return misterInPartita(p,m.context);}catch(_e){return null;}})(),P=m.piano381,x0=m.scoutReport&&m.scoutReport.exploits&&m.scoutReport.exploits[0],pd=m.padre852,W=(typeof weatherNightDisp==="function")?weatherNightDisp(m.weatherObj,(m.kickoffHour!=null&&m.kickoffHour>=21)):m.weatherObj;
  const altri=E&&E.rit?L.slice(1):[],nota=[m.stadium,m.kickoffHour!=null?"ore "+m.kickoffHour:null,W&&W.name&&!via(5)?W.name.toLowerCase():null].filter(Boolean).join(" · "),tx=c=>contrasto2797(c);
  const riduci=typeof riduciScossa909==="function"&&riduciScossa909(),Forma=(f,i)=>f&&f.length>=3?<div data-cpm="forma4037" role="img" aria-label={"Ultime "+f.length+": "+f.map(x=>({W:"vinta",D:"pari",L:"persa"})[x]).join(", ")} style={{display:"flex",gap:3,marginTop:4,justifyContent:i?"flex-end":"flex-start"}}>{f.map((x,j)=><i key={j} style={{width:16,height:5,borderRadius:RAD.pill,background:x==="W"?TH.success:x==="L"?TH.danger:"rgba(255,255,255,.4)"}}/>)}</div>:null,Sq=(t,i)=><div style={{flex:"1 1 0",minWidth:0,display:"flex",flexDirection:i?"row-reverse":"row",alignItems:"center",gap:SP.sm}}><TeamBadge team={t} size={pc?64:46}/><div style={{flex:"1 1 0",minWidth:0,textAlign:i?"right":"left"}}><NomeSquadra182 as="div" team={t} style={{...fsTV(pc?FS.h:FS.title,FW.black),lineHeight:1.05,color:TINTE.testo}}/>{!via(4)&&Forma(casa===!i?S.forma.noi:S.forma.loro,i)}</div></div>;
  const targa=(f,i)=>f&&<div data-cpm={f.mio?"tu4037":"loro4037"} data-rit={f.rit?"1":undefined} style={{position:"absolute",bottom:SP.sm,[i?"right":"left"]:pc?28:14,maxWidth:"46%",textAlign:i?"right":"left",textShadow:"0 1px 3px rgba(0,0,0,.9)"}}><div style={{...fsTV(FS.subhead,FW.bold),lineHeight:1.05,overflowWrap:"anywhere"}}>{f.mister?f.nome:_cog3243(f.nome)}</div><div style={{fontSize:FS.caption,lineHeight:1.25,color:TINTE.testo}}>{(via(3)&&f.corto)||f.sotto}</div></div>;
  const lato=(i)=>({position:"absolute",top:0,bottom:0,[i?"right":"left"]:0,width:"62%",clipPath:i?"polygon(38.8% 0,100% 0,100% 100%,0 100%)":"polygon(0 0,100% 0,61.2% 100%,0 100%)",background:"linear-gradient(180deg,"+T[i]+"59 0,"+T[i]+"b0 50%,"+_misto509(T[i],TINTE.bg,.55)+" 100%)"});
  const testata=<div style={{position:"relative",display:"flex",alignItems:"center",gap:SP.md,flexShrink:0,minHeight:44}}>
    {m.onBack&&<button type="button" data-cpm="indietro-1233" onClick={m.onBack} aria-label="Torna alla home" title="Torna alla home (Esc)" className="cpm-press cpm-focus" style={{width:44,height:44,flexShrink:0,padding:0,borderRadius:RAD.pill,border:"1px solid rgba(255,255,255,0.22)",background:"rgba(10,12,18,0.6)",color:TINTE.testo,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>}
    <div style={{minWidth:0,flex:1,textShadow:"0 1px 3px rgba(0,0,0,.9)"}}><div style={{...fsTV(FS.bodyLg,FW.bold),lineHeight:1.15,color:TINTE.oro,overflowWrap:"anywhere"}}>{[m.etichetta,m.roundLabel].filter(Boolean).join(" · ")}</div>{!via(8)&&<div style={{fontSize:FS.caption,lineHeight:1.3}}>{nota}</div>}</div></div>;
  const palco=<div style={{position:"relative",flex:"1 1 0",minHeight:via(9)?0:via(6)?84:via(3)?112:150,display:"flex",overflow:"hidden"}}>
    <div className="sx" style={{flex:"1 1 0",minWidth:0,display:"flex"}}><Volto4037 i={0} f={F[0]} tinta={T[0]} max={pc?430:300}/></div><div className="dx" style={{flex:"1 1 0",minWidth:0,display:"flex"}}><Volto4037 i={1} f={F[1]} tinta={T[1]} max={pc?430:300}/></div></div>;
  const sfida=<div data-cpm="sfida-1240" style={{position:"relative",flexShrink:0,display:"flex",alignItems:"center",gap:SP.sm,padding:pc?"14px 28px":"8px 14px",background:"linear-gradient(90deg,"+_misto509(T[0],TINTE.bg,.45)+","+TINTE.bg+" 50%,"+_misto509(T[1],TINTE.bg,.45)+")"}}>{Sq(H,0)}<span className="vs" aria-hidden="true" style={{...fsTV(FS.h,FW.black),color:TINTE.oro,flexShrink:0}}>VS</span>{Sq(A,1)}</div>;
  const scena=<div style={{position:"relative",flex:"1 1 0",display:"flex",flexDirection:"column",background:luogo2797("stadio",H)+" center 30%/cover no-repeat,"+TINTE.bg}}>
    <i aria-hidden="true" className="sx" style={lato(0)}/><i aria-hidden="true" className="dx" style={lato(1)}/>
    <i aria-hidden="true" className="lu" style={{position:"absolute",inset:0,pointerEvents:"none",opacity:.7,background:"radial-gradient(60% 46% at 12% 0,rgba(255,246,214,.55),transparent),radial-gradient(60% 46% at 88% 0,rgba(255,246,214,.55),transparent)"}}/>
    <i aria-hidden="true" style={{position:"absolute",inset:0,pointerEvents:"none",background:"linear-gradient(180deg,rgba(10,12,18,.62),rgba(10,12,18,0) 26%,rgba(10,12,18,0) 60%,rgba(10,12,18,.66))"}}/>
    <div style={{position:"relative",padding:(pc?"20px 28px 0":"calc(10px + env(safe-area-inset-top,0px)) 14px 0")}}>{testata}</div>
    {palco}{!via(9)&&<>{targa(F[0],0)}{targa(F[1],1)}</>}</div>;
  const giu=<div className="su" style={{flexShrink:0,display:"flex",flexDirection:"column",gap:via(4)?SP.sm:SP.md,padding:pc?"0 28px":"10px 14px calc(12px + env(safe-area-inset-bottom,0px))"}}>
    <div data-cpm="storia4037" data-storia={S.k}><h1 style={{...fsTV(pc?FS.displayLg:FS.display,FW.black),lineHeight:1.02,margin:0,overflowWrap:"anywhere"}}>{S.titolo}</h1>{!via(7)&&<p style={{fontSize:FS.bodyLg,lineHeight:1.35,margin:"4px 0 0"}}>{S.riga}</p>}</div>
    {!!S.num.length&&!via(5)&&<div data-cpm="numeri4037" style={{display:"flex",gap:SP.md}}>{S.num.map((x,i)=><div key={i} style={{flex:"1 1 0",minWidth:0,borderLeft:"3px solid "+TINTE.oro,paddingLeft:SP.sm}}><div style={{...fsTV(FS.display,FW.black)}}>{x.n}</div><div style={{fontSize:FS.caption,lineHeight:1.25,color:TINTE.sec,marginTop:2}}>{x.l}</div></div>)}</div>}
    {!!(L.length)&&!via(8)&&(altri.length?<div data-cpm="ritrovi4027" data-corta={via(2)?"1":undefined} style={{display:"flex",alignItems:"center",gap:SP.sm}}>
      {!via(2)&&<span style={{display:"flex",flexShrink:0}}>{altri.slice(0,3).map((x,i)=><span key={x.n} data-cpm="ritrovo4027" style={{width:36,height:36,marginLeft:i?-10:0,borderRadius:RAD.pill,overflow:"hidden",background:T[casa?1:0],border:"2px solid "+TINTE.bg,display:"flex",alignItems:"flex-end",justifyContent:"center"}}><Volto2797 sagoma tipo={x.tipo==="mister"?"mister":"giocatore"} chiave={x.n} tinta={T[casa?1:0]} h={34}/></span>)}</span>}
      <span style={{fontSize:FS.body,lineHeight:1.35,minWidth:0}}>{"Ritrovi anche "+cognomi4027(altri,2)}</span></div>:null)}
    {pd&&!via(4)?<div data-cpm="padre852" style={{fontSize:FS.body,lineHeight:1.35}}><b>{pd.tribuna?"In tribuna c'è tuo padre":"Tuo padre ti scrive"}</b>: «{pd.consiglio}»</div>:null}
    {(P||x0)&&!via(6)&&<div data-cpm={P?"piano381":"consiglio4037"} style={{display:"flex",alignItems:"center",gap:SP.sm,background:TINTE.inc,border:"1px solid "+TINTE.bordo,borderRadius:RAD.lg,padding:"6px 12px 6px 8px"}}>
      {mis&&!via(4)&&<span style={{width:40,height:40,flexShrink:0,borderRadius:RAD.pill,overflow:"hidden",background:TINTE.tasto,display:"flex",alignItems:"flex-end",justifyContent:"center"}}><Volto2797 sagoma tipo="mister" chiave={mis.name} tinta={TINTE.tasto} h={40}/></span>}
      <div style={{minWidth:0,lineHeight:1.3}}><div style={{fontSize:FS.body}}><span style={{color:TINTE.sec}}>Il mister: </span><b>{P?P.txt:x0.fam}</b></div>{!via(1)&&<div style={{fontSize:FS.small,color:TINTE.sec}}>{(t=>t.charAt(0).toUpperCase()+t.slice(1))(String((P?P.parole:x0.tip)||""))}</div>}</div></div>}
    <div style={{display:"flex",flexDirection:"column",gap:SP.sm}}>
      <Tasto3000 cpm="gioca-336" onClick={m.onContinue} sotto={via(3)?null:<span data-cpm="gioca-336-nota">{m.testi.gioca}</span>}>Gioca la partita</Tasto3000>
      {m.onSolo243&&<Tasto3000 secondo cpm="solo-243" dati={{"data-pesante213":""}} onClick={m.onSolo243} sotto={via(3)?null:<span data-cpm="solo-243-nota">{m.testi.solo}</span>}>Gioca solo i momenti salienti</Tasto3000>}
      <div data-cpm="secondarie-336" style={{display:"flex",flexWrap:"wrap",gap:"0 "+SP.sm+"px"}}>{[(m.scoutReport||m.scoutLoading)&&["analisi-392","Studia l'avversario"+(m.studio392&&m.studio392.fatto?" ✓":""),m.onShowScout],["salta-336","Salta l'ingresso",m.onSkip],simula&&["simula-4037","Simula",simula]].filter(Boolean).map(b=><button key={b[0]} type="button" data-cpm={b[0]} onClick={b[2]} className="cpm-press cpm-focus" style={{flex:"1 1 auto",minHeight:44,padding:"0 6px",border:0,background:"none",color:TINTE.testo,fontFamily:"inherit",fontSize:FS.body,fontWeight:FW.semibold,cursor:"pointer"}}>{b[1]}</button>)}</div></div></div>;
  return(<div data-cpm="prepartita23" data-v4037="1" data-liv1256={liv} onClickCapture={guardia} className={riduci?undefined:"v4037"} style={{position:"fixed",top:0,left:0,right:0,...(alto?{height:alto}:{bottom:0}),zIndex:60,background:TINTE.bg,color:TINTE.testo}}><style>{CSS4037}</style>
    <div ref={rif} style={{height:"100%",overflowY:"auto",overflowX:"hidden",display:"flex",flexDirection:pc?"row":"column"}}>{pc?<><div data-col4037="" style={{flex:"1.25 1 0",minWidth:0,display:"flex",flexDirection:"column"}}>{scena}{sfida}</div><div data-col4037="" style={{flex:"1 1 0",minWidth:0,maxWidth:560,display:"flex",flexDirection:"column",justifyContent:"center"}}>{giu}</div></>:<>{scena}{sfida}{giu}</>}</div>{simNodo}</div>);}
function MatchdayCard({homeTeam,awayTeam,stadium,stadiumKind=null,attendance,league,onContinue,onSkip,scoutReport,scoutLoading,onShowScout,matchWeight=1,trial2653=false,matchContext,weatherObj=null,kickoffHour=null,onBack=null,onSimulate=null,roundLabel=null,exClub=null,mySide=null,onSolo243=null,padre852=null,benchMin=null}){/* [giro 852] padre852: {nome,consiglio,tribuna} il consiglio del padre nei momenti chiave */const _T917=_testi917(!!benchMin);/* [giro 243 PO-508] onSolo243: «Gioca solo i momenti salienti» da titolare in ogni gara (LiveMatch decide quando) *//* [7.999.49 parte A] mySide: quale delle due e' la squadra del giocatore *//* [7.313.0] exClub: l'avversario e' una EX squadra dell'eroe *//* [7.32.7 collaudo PO] roundLabel: giornata/turno della competizione *//* [7.14.0 collaudo PO «non posso simulare!»] onSimulate: le gare di NAZIONALE entrate dal CTA finivano su questa schermata SENZA uscita né Simula (6.80 vieta l'abbandono) → ora il bottone c'è qui *//* [6.77.0 collaudo PO] onBack: ritorno alla dashboard in caso di cambio idea (prima solo ESC da desktop) */
  const _simConf13=useConfermaSimula();const _chiediSim13=()=>_simConf13.chiedi({opp:((mySide==="away"?homeTeam:awayTeam)||{}).n||null,comp:roundLabel||league||null},onSimulate);/* [conferma Simula · Antonio 31/12] anche il Simula della pre-partita chiede conferma */
  /* [6.3.3 BUG-WX] meteo/orario REALI (seedati) della partita, passati da LiveMatch → niente più valori
     casuali che cambiavano entrando in campo e a ogni reload. Fallback ai vecchi pick() se assenti. */
  /* [giro 1256 · Antonio 22/12 «bisogna evitarlo assolutamente» lo scorrimento] LA PRE-PARTITA SI ADATTA ALL'ALTEZZA. Dopo ogni disegno,
     se la pagina scorre, si toglie la riga meno importante che resta (_liv sale di uno), fino a starci: tipo di stadio, consiglio giallo,
     «Quando c'e'…» del piano, stile dell'avversario, parole del mister, secondo consiglio, nota dello studio, padre, contesto del big
     match, spettatori/meteo/orario, primo consiglio, la scheda del mister, la riga dell'ex. Se lo spazio cresce si riparte da zero.
     I testi non si rimpiccioliscono. Sul banco window.__CPM_PP1256 provoca il caso peggiore (competizione, giornata, righe in piu',
     testi lunghi). Rosso __CPM_NO_G1256 = la 7.999.546 (nessun adattamento). */
  const _b1256=!(typeof window!=="undefined"&&(window.__CPM_NO_G1256||window.__CPM_NO_G1240||window.__CPM_NO_G1233||window.__CPM_NO_G509));
  /* [giro 2985 · PO-3212, Antonio 26/12 «La partita 2d non si vede più tra un azione ed un altra»] col filo il tasto «Gioca» della Home sta
     proprio dove, 0,2 s dopo, compare «Gioca solo i momenti salienti» (misurato a 384x758: 613-671 contro 621-678): un doppio tocco sceglieva
     quel modo e il campo 2D restava coperto per tutta la partita. Il tocco nato entro ATTESA2985 ms da quando la schermata si vede non
     sceglie niente (regola in tocco2985, src/11). */
  const _nata2985=useRef(null);React.useLayoutEffect(()=>vista2985(_nata2985),[]);
  const _ferma2985=e=>{if(tocco2985(e,_nata2985.current)){e.preventDefault();e.stopPropagation();}};
  const _MAX1256=13;const [_liv,_setLiv]=useState(0);const _ppRef=useRef(null);
  const _via=k=>_b1256&&_liv>=k;
  React.useLayoutEffect(()=>{if(!_b1256||_liv>=_MAX1256)return;const pp=_ppRef.current;const sc=pp&&pp.closest(".cpm-scroll");if(sc&&sc.scrollHeight-sc.clientHeight>1)_setLiv(l=>Math.min(_MAX1256,l+1));});
  useEffect(()=>{if(!_b1256||typeof ResizeObserver==="undefined")return;const pp=_ppRef.current;const sc=pp&&pp.closest(".cpm-scroll");if(!sc)return;let w=sc.clientWidth,h=sc.clientHeight;
    const ro=new ResizeObserver(()=>{if(sc.clientWidth!==w||sc.clientHeight!==h){w=sc.clientWidth;h=sc.clientHeight;_setLiv(0);}else if(sc.scrollHeight-sc.clientHeight>1)_setLiv(l=>Math.min(_MAX1256,l+1));});
    ro.observe(sc);ro.observe(pp);return()=>ro.disconnect();},[_b1256]);
  if(typeof window!=="undefined")window.__CPM_LIV1256=_liv;
  const [,_tick1256]=useState(0);useEffect(()=>{if(!_CPM_TEST)return;const f=()=>{_setLiv(0);_tick1256(x=>x+1);};window.addEventListener("cpm-pp1256",f);return()=>window.removeEventListener("cpm-pp1256",f);},[]);/* banco: ridisegna col caso nuovo */
  const _pg=(_CPM_TEST&&typeof window!=="undefined"&&window.__CPM_PP1256)||null;
  if(_pg){if(_pg.lega)league=_pg.lega;if(_pg.giornata)roundLabel=_pg.giornata;if(_pg.big)matchWeight=Math.max(matchWeight,_pg.big);if(_pg.contesto)matchContext=_pg.contesto;
    if(_pg.ex)exClub={side:mySide==="away"?"home":"away",line:_pg.ex};if(_pg.padre)padre852={nome:"Papà",consiglio:_pg.padre,tribuna:true};if(_pg.simula&&!onSimulate)onSimulate=()=>{};
    if(_pg.stadio)stadium=_pg.stadio;if(_pg.casa)homeTeam={...homeTeam,name:_pg.casa};if(_pg.ospite)awayTeam={...awayTeam,name:_pg.ospite};
    if(_pg.lungo&&scoutReport&&scoutReport.exploits)scoutReport={...scoutReport,exploits:scoutReport.exploits.map(e=>({...e,tip:e.tip+" "+_pg.lungo})),solid:scoutReport.solid?{...scoutReport.solid,tip:scoutReport.solid.tip+" "+_pg.lungo}:scoutReport.solid};}
  const _wDisp60=(typeof weatherNightDisp==="function")?weatherNightDisp(weatherObj,(kickoffHour!=null&&kickoffHour>=21)):weatherObj;/* [7.260.0] pre-partita coerente con la scena notturna */
  const weather=_wDisp60?`${_wDisp60.e||"☀️"} ${_wDisp60.name||"Sereno"}`:pick(["☀️ Sereno","🌥️ Nuvoloso","🌧️ Pioggia leggera","⛅ Parzialmente nuvoloso"]);
  const time=(kickoffHour!=null)?`${kickoffHour}:00`:pick(["15:00","17:30","18:00","20:45","19:00"]);
  useEffect(()=>{
    const h=e=>{if(_scrive386(e))return;if(e.key==="Enter"||e.key===" "){e.preventDefault();onContinue();}};
    window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h);
  },[onContinue]);
  const leagueName=league||(homeTeam?.isU18?(homeTeam?.lg||"Primavera"):(homeTeam?.lg||"Campionato"));
  // Sprint 99: competition identity
  const _isNatComp99=leagueName==="Nazionale"||leagueName==="Europeo"||leagueName==="Mondiale"||leagueName==="Coppa delle Nazioni"||leagueName===SUD4140||(typeof leagueName==="string"&&leagueName.indexOf("Qualif.")===0);/* [6.47.0] le competizioni nazionali specifiche usano lo stile NAT (verde 🌍) con la loro etichetta */
  const _compId99=(leagueName==="UCL"||leagueName==="KCC")?"UCL":(leagueName==="UEL"||leagueName==="KEC")?"UEL":(leagueName==="UECL"||leagueName==="KCF")?"UECL":(leagueName&&String(leagueName).indexOf("Coppa Nazionale")===0)?"CUP":_isNatComp99?"NAT":"LEAGUE";/* [7.180.0 collaudo PO «nelle coppe il prepartita deve prendere il colore della COMPETIZIONE, non la bandiera»] le gare europee arrivano con la SIGLA (KEC/KCC/KCF) e cadevano nel bucket LEAGUE col gradiente-bandiera; anche la Coppa Nazionale tier-aware («Coppa Nazionale Lega B») non matchava l uguaglianza stretta */
  const _lgFlag=leagueFlagBg(homeTeam?.nat);/* [7.148.0] sfondo bandiera nazionale per il banner di campionato */
  const _compStyle99={UCL:{bg:"linear-gradient(135deg,#1e3a8a,#2563eb)",e:"⭐",label:"Korward Champions Cup",col:"#93c5fd"},UEL:{bg:"linear-gradient(135deg,#9a3412,#f97316)",e:"🌍",label:"Korward Europa Cup",col:"#fed7aa"},UECL:{bg:"linear-gradient(135deg,#4c1d95,#7c3aed)",e:"🌍",label:"Korward Conference Cup",col:"#ddd6fe"},CUP:{bg:"linear-gradient(135deg,#713f12,#f59e0b)",e:"🏆",label:"Coppa Nazionale",col:"#fef08a"},NAT:{bg:"linear-gradient(135deg,#064e3b,#059669)",e:"🌍",label:"Competizione Nazionale",col:"#6ee7b7"},LEAGUE:{bg:_lgFlag||`linear-gradient(135deg,${homeTeam?.c||"#1e293b"},${homeTeam?.c2||"#334155"})`,e:"⚽",label:leagueName,col:"rgba(255,255,255,0.85)",flag:!!_lgFlag}};
  const _cs99base=_compStyle99[_compId99]||_compStyle99.LEAGUE;
  const _cs99=_compId99==="NAT"?{..._cs99base,label:(leagueName==="Nazionale"?"Competizione Nazionale":leagueName)}:_cs99base;/* [6.47.0] banner nazionale con la competizione SPECIFICA (Europeo/Mondiale/Coppa delle Nazioni) invece del generico */
  const isBigMatch=matchWeight>=6;
  const _c876=(arguments[0]&&arguments[0].compito876)||null;
  let _p381=(arguments[0]&&arguments[0].piano381)||null;if(_pg&&_pg.lungo&&_p381)_p381={..._p381,parole:_p381.parole+" "+_pg.lungo};
  const _n1233=!(typeof window!=="undefined"&&(window.__CPM_NO_G1233||window.__CPM_NO_G509));
  const _b1240=_n1233&&!(typeof window!=="undefined"&&window.__CPM_NO_G1240);/* [giro 1240 · Antonio 22/12 «la schermata con il pulsante e' davvero brutta… massimo livello di qualita'»] prepartita ricomposta: «Torna alla home» in una barra sua sopra la testata (non piu' schiacciato e tagliato in cima alla scheda), stile della barra delle formazioni; lo stile dell'avversario in una riga centrata sotto le due squadre (non una pillola a capo in una colonna sola); i due tasti secondari pieni e della stessa altezza, la nota dello studio fra i consigli del mister. Rosso __CPM_NO_G1240 = la 7.999.536 *//* il rosso del 509 rimette anche il tasto in fondo: e' il difetto che quel braccio provoca *//* [giro 1233] la nota «Apri l'analisi…» sta nel tasto Analisi, non in una riga sotto (la schermata non scorre). Rosso __CPM_NO_G1233 */
  const _r2789m=!!(arguments[0]&&arguments[0].riunione2789);/* [giro 2789] la riunione tecnica di questa partita e' gia' stata fatta */
  const _s392=(arguments[0]&&arguments[0].studio392)||null;/* [PO-392] {fatto}: studio gia' fatto in settimana o analisi aperta */
  const _n392=_s392?<div data-cpm="studio392-nota" style={{fontSize:FS.small,color:TH.muted,lineHeight:1.45,padding:`0 ${SP.md}px`,textAlign:"center"}}>{_s392.fatto?((!(typeof window!=="undefined"&&window.__CPM_NO_G1160P))?"🔎 Avversario studiato: in partita un suggerimento che vale di più.":"🔎 Avversario studiato: in partita avrai un suggerimento che vale di più."):((!(typeof window!=="undefined"&&window.__CPM_NO_G1160P))?"🔎 Apri l'analisi: in partita avrai un suggerimento.":"🔎 Apri l'analisi dell'avversario: in partita avrai un suggerimento in una o due azioni.")}</div>:null;/* [PO-381] il piano del mister per questa gara (letto senza toccare la firma del componente) *//* [giro 876 · PO-1007] il compito del mister per questa gara (letto senza toccare la firma del componente) */
  const isEpic=matchWeight>=8;
  /* [23/09 POC — collaudo PO «migliora standardizza ed uniforma la grafica» sul pre-partita]
     Una sola Card come testata (competizione in una pillola col suo colore, giornata, i due stemmi, stadio,
     spettatori, meteo, orario), l'analisi del mister con l'intestazione di sezione del kit, e i bottoni in
     gerarchia: Formazioni primario, poi secondari. Via la banda-bandiera a tutta larghezza e i box con
     gradiente. Rosso __CPM_NO_PREMATCH23: la schermata di prima. */
  if(trial2653&&typeof _g3000==="function"&&_g3000(3001)){const n=(arguments[0]&&arguments[0].provino3001)||0;/* [giro 3001] la vigilia di un provino, a tutto schermo */
    return <Vigilia3001 torneo={arguments[0].torneo3770||null} n={n} casa={homeTeam||{}} ospite={awayTeam||{}} stadio={stadium} cielo={weather.replace(/^[^A-Za-zÀ-ú]+/,"")} ora={time} testi={_T917} onGioca={onContinue} onSolo={onSolo243} onStudia={(scoutReport||scoutLoading)&&n>0?onShowScout:null} guardia={_ferma2985}/>;}
  if(_g4037()&&!trial2653&&arguments[0]&&arguments[0].player&&arguments[0].opponent)return <Vigilia4037 m={{...arguments[0],homeTeam,awayTeam,league,roundLabel,stadium,padre852,scoutReport,etichetta:_cs99.label,testi:_T917}} guardia={_ferma2985} simula={onSimulate?_chiediSim13:null} simNodo={_simConf13.nodo}/>;/* [giro 4037] */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_PREMATCH23)){
    /* [giro 300 PO-565, scelta PO «Bordo d'accento»] il tasto dei salienti: fondo scuro come prima, bordo e titolo nel colore del club del giocatore (reso leggibile sul fondo del tasto con legCol944), icona ⚡; la nota resta dentro il tasto (giro 287). Rosso __CPM_NO_G300. */
    const _t300=(mySide==="away"?awayTeam:homeTeam)||{};const _c300=_g300()&&!_filo2940()?legCol944((typeof _t300.c==="string"&&_t300.c[0]==="#")?_t300.c:TH.primary,TINTE.tasto):null;
    /* [giro 509 · PO-724 «rendi piu' figo il pulsante gioca solo i momenti salienti»] il tasto non e' piu' il riquadro scuro uniforme:
       fondo con sfumatura dal colore del club (mescolato al fondo dei tasti) al fondo dei tasti, bordo e titolo d'accento, fulmine con
       alone, nota in chiaro. Resta SECONDARIO: niente fondo pieno, piu' basso di «Gioca la partita». La quota della tinta scende finche'
       titolo e nota restano >= 4,5:1 sul capo piu' chiaro della sfumatura (club chiari). Rosso __CPM_NO_G509 = il riquadro del giro 300. */
    const _k509=_g509()&&!!_c300&&!_filo2940()/* [giro 2940] nel filo un tasto pieno solo per schermata: «solo i momenti salienti» torna secondario */;const _base509=(typeof _t300.c==="string"&&_t300.c[0]==="#")?_t300.c:TH.primary;
    let _q509=0.38,_f509=TINTE.tasto;if(_k509){for(;_q509>0.04;_q509-=0.04){_f509=_misto509(TINTE.tasto,_base509,_q509);if(_rap944(TINTE.testo,_f509)>=4.5&&_rap944(legCol944(_c300,_f509),_f509)>=4.5)break;}if(_q509<=0.04)_f509=TINTE.tasto;}
    const _tit509=_k509?legCol944(_c300,_f509):_c300;
    const _st509=_k509?{border:"2px solid "+_c300,borderRadius:RAD.md,padding:"10px 14px",background:`linear-gradient(115deg,${_f509} 0%,${TINTE.tasto} 72%) ${TINTE.tasto}`,boxShadow:`0 6px 18px -10px ${_c300}`}:{border:"2px solid "+_c300,borderRadius:RAD.md,padding:"12px 18px"};
    const _ic509=_k509?{display:"inline-block",filter:`drop-shadow(0 0 5px ${_c300})`}:undefined;
    const _nota509=(cpm,testo)=>{const e=sotto287(cpm,testo);return _k509?React.cloneElement(e,{style:{...e.props.style,color:TINTE.testo,opacity:.88}}):e;};
    /* [giro 510 · PO-724 seguito, PO 01/12 sera «si nota appena una sfumatura rossa leggera»] il tasto diventa d'effetto restando
       SECONDARIO (il primario e' pieno chiaro TINTE.testo, questo e' pieno nel colore del club):
       - fondo quasi pieno: sfumatura dal colore del club mescolato al fondo dei tasti (quota fino a 0,72: il capo acceso resta piu' scuro del primario, che e' pieno nel colore del club) al club scurito sul fondo
         della pagina; la quota scende finche' il testo (chiaro TINTE.testo o scuro TINTE.bg, quello che regge) sta >= 4,5:1 su ENTRAMBI
         i capi — un club chiaro prende il testo scuro invece di perdere la tinta;
       - bordo di 2 px col riflesso (club schiarito verso TINTE.testo) e filo di luce interno in alto;
       - fulmine piu' grande, in TINTE.oro con alone (lineHeight 0: non alza la riga, l'altezza resta quella del 509);
       - un lampo attraversa il tasto ogni 4,8 s (solo transform su un figlio, niente con prefers-reduced-motion o «Riduci animazioni»,
         nessun :active, nessun ::before/::after sul tasto: quelli sono del tocco213).
       Rosso __CPM_NO_G510 = lo stile del giro 509. */
    let _k510=_k509&&_g510(),_hi510=null,_lo510=null,_tx510=TINTE.testo;
    if(_k510){let ok=false;for(let q=0.72;q>0.3&&!ok;q-=0.04){const hi=_misto509(TINTE.tasto,_base509,q);
      for(const tx of [TINTE.testo,TINTE.bg]){const lo=tx===TINTE.bg?_misto509(TINTE.tasto,_base509,q*0.8):_misto509(TINTE.bg,_base509,q*0.62);/* testo scuro: il capo basso resta chiaro */
        if(_rap944(tx,hi)>=4.5&&_rap944(tx,lo)>=4.5){_hi510=hi;_lo510=lo;_tx510=tx;ok=true;break;}}}
      if(!ok)_k510=false;}
    const _st510=_k510?{position:"relative",border:"2px solid "+_misto509(_base509,TINTE.testo,0.45),borderRadius:RAD.md,padding:"10px 14px",background:`linear-gradient(115deg,${_hi510} 0%,${_lo510} 100%) ${_lo510}`,boxShadow:`0 8px 22px -10px ${_base509}, inset 0 1px 0 ${_misto509(_hi510,TINTE.testo,0.5)}`}:null;
    const _ic510=_k510?{display:"inline-block",fontSize:"1.4em",lineHeight:0,verticalAlign:"-0.08em",filter:`drop-shadow(0 0 6px ${TINTE.oro}) drop-shadow(0 1px 1px ${TINTE.bg})`}:null;
    const _lampo510=_k510?<span data-cpm="lampo-510" aria-hidden="true" className="lampo510" style={{position:"absolute",inset:0,borderRadius:"inherit",overflow:"hidden",pointerEvents:"none"}}><span className="lampo510-s" style={{position:"absolute",top:0,bottom:0,left:0,width:"38%",background:`linear-gradient(100deg,${TINTE.testo}00 0%,${TINTE.testo}5c 50%,${TINTE.testo}00 100%)`}}/></span>:null;
    const _nota510=(cpm,testo)=>{const e=_nota509(cpm,testo);return _k510?React.cloneElement(e,{style:{...e.props.style,color:_tx510,opacity:1,position:"relative"}}):e;};
    const _sec1240={minHeight:44,padding:"8px 10px",fontSize:FS.small,fontWeight:FW.semibold,lineHeight:1.3,letterSpacing:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center"};/* [giro 1240] tasti secondari pieni (12,8:1 invece del grigio spento del fantasma), stessa altezza */
    const _cz509=_g509();/* compattazione della schermata (spazi, non contenuti) */
    const Squadra=({t,lato})=>(<div style={{textAlign:"center",minWidth:0}}>
      <div style={{display:"flex",justifyContent:"center"}}><TeamBadge team={t} size={_cz509?48:56}/></div>
      <div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,marginTop:SP.xs,lineHeight:1.25}}>{t?.name||t?.n}</div>
      <div style={{fontSize:FS.caption,color:mySide===lato?TH.brandText:TH.muted,fontWeight:mySide===lato?FW.bold:FW.regular}}>{(mySide===lato?"La tua squadra · ":"")+(lato==="home"?"Casa":"Ospite")}</div>
      {exClub&&exClub.side===lato&&(!via2549(2554)||_via(13))/* [giro 2554 · PO-2781] il bollino solo quando la riga «Il ritorno da ex» non ci sta: dicevano la stessa cosa */&&<div style={{marginTop:4}}><Badge tone="warn" size="sm">Ex squadra</Badge></div>}
      {!_b1240&&(mySide?lato!==mySide:lato==="away")&&(()=>{const p=getClubPersona(t);return p?<div style={{fontSize:FS.caption,color:TH.muted,background:TH.surface2,borderRadius:RAD.pill,padding:"2px 8px",marginTop:4,display:"inline-block"}}>{p.e} {!(typeof window!=="undefined"&&window.__CPM_NO_G1160P)?"":"Gioca: "}{p.desc.toLowerCase()}</div>:null;})()}{/* [7.999.49 parte A] lo stile spiegato (desc), non il solo nome */}
    </div>);
    return(
    <div data-cpm="prepartita23" onClickCapture={_ferma2985} ref={_ppRef} data-liv1256={_b1256?_liv:undefined} style={{width:"100%",display:"flex",flexDirection:"column",gap:_sb(SP.md),...(_g114()?{flex:"1 0 auto"}:{})/* [giro 114 G184-01] schermata piena */}}>
      {onBack&&_b1240&&<div data-cpm="barra-1240" style={{display:"flex",alignItems:"center",marginBottom:_cz509?-2:0}}>{/* [giro 1240] la barra del ritorno: a sinistra, in alto, fuori dalla scheda (come «Indietro» delle formazioni, giro 294) */}<Btn data-cpm="indietro-1233" onClick={onBack} v="ghost" title="Torna alla home (Esc)" style={{display:"inline-flex",alignItems:"center",gap:SP.sm,minHeight:44,padding:`0 ${SP.md}px 0 ${SP.sm+2}px`,background:TINTE.inc,border:"1px solid "+TINTE.bordo,borderRadius:RAD.pill,color:TH.text,fontSize:FS.small,fontWeight:FW.bold,letterSpacing:.2,whiteSpace:"nowrap"}}><span aria-hidden="true" style={{display:"inline-block",width:8,height:8,borderLeft:"2px solid currentColor",borderBottom:"2px solid currentColor",transform:"translateX(2px) rotate(45deg)",flexShrink:0}}/>Torna alla home</Btn></div>}
      <Card data-cpm={_g287()?"testata287":undefined}/* [giro 287] da PC altezza dal contenuto (src/19) */ style={{padding:_cz509?`${_n1233?SP.xs:SP.sm}px ${SP.md}px`:`${SP.md}px ${SP.lg}px`,...(_g114()?{flex:"1 0 auto",display:"flex",flexDirection:"column",justifyContent:"space-evenly"}:{})}}>
        {onBack&&_n1233&&!_b1240&&<div style={{display:"flex",justifyContent:"flex-start",marginTop:-SP.sm,marginBottom:-SP.xs}}>{/* [giro 1233 · Antonio 22/12 «tasto torna alla home in alto a sinistra, evita lo scroll»] «Torna alla home» sta in cima a sinistra, come prima del giro 509, non in fondo alla pila dei tasti: la schermata e' piu' corta di una riga di tasto e il tasto si raggiunge senza scorrere. Rosso __CPM_NO_G1233 */}<Btn data-cpm="indietro-1233" onClick={onBack} v="ghost" size="sm" style={{minHeight:44}}>Torna alla home</Btn></div>}
        <div style={{display:"flex",flexDirection:_n1233?"row":"column",flexWrap:_n1233?"wrap":undefined,alignItems:"center",justifyContent:"center",textAlign:"center",gap:_n1233?`2px ${SP.sm}px`:SP.xs}}>{/* [giro 1233] pillola e giornata sulla stessa riga quando ci stanno (una riga in meno) */}{/* [7.999.12 collaudo PO «centra nome competizione e giornata»] */}
          {_no108("07")?<span style={{display:"inline-flex",alignItems:"center",gap:6,background:_cs99.bg,color:"#fff",borderRadius:RAD.pill,padding:"4px 12px",fontSize:FS.caption,fontWeight:FW.bold,letterSpacing:.6,textTransform:"uppercase",textShadow:"0 1px 2px rgba(0,0,0,0.35)"}}>{_cs99.e} {_cs99.label}</span>
          :<span data-cpm="pillola-comp108" style={{display:"inline-flex",alignItems:"center",gap:6,background:TINTE.inc,border:"1px solid "+TINTE.bordo,color:TINTE.testo,borderRadius:RAD.pill,padding:"4px 12px 4px 6px",fontSize:FS.caption,fontWeight:FW.bold,letterSpacing:.6,textTransform:"uppercase"}}><span aria-hidden="true" style={{width:18,height:12,borderRadius:RAD.xs,background:_cs99.bg,flexShrink:0,boxShadow:"inset 0 0 0 1px rgba(255,255,255,0.18)"}}/>{_cs99.e} {_cs99.label}</span>}{/* [giro 108 G180-07] la sfumatura della bandiera sotto il testo bianco scendeva a 1,40:1 (Premier Division: bianco-rosso-bianco). La pillola va su fondo pieno notte e la bandiera resta come campione di colore accanto. Rosso __CPM_NO_G108_07 */}
          {roundLabel&&<span data-cpm="giornata1233" style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text}}>{roundLabel}</span>}
        </div>
        {isBigMatch&&<div style={{marginTop:SP.sm}}><Badge tone={isEpic?"info":"loss"} size="sm">{isEpic?"Partita epica":"Big match"}</Badge>{matchContext&&!_via(9)&&<span style={{fontSize:FS.small,color:TH.muted,marginLeft:8}}>{matchContext}</span>}</div>}
        {exClub&&!_via(13)&&<div style={{marginTop:SP.sm,fontSize:FS.small,color:TH.txAmber,fontWeight:FW.semibold}}>Il ritorno da ex · {arguments[0].ritrovi4027&&arguments[0].ritrovi4027.length&&exClub.corta4027||exClub.line}</div>}{/* [giro 4027] con «Chi ritrovi» sotto, una riga sola */}
        {padre852&&!_via(8)&&<div data-cpm="padre852" style={{marginTop:SP.sm,fontSize:FS.small,color:TH.text,lineHeight:1.45}}><strong>👨 {padre852.tribuna?"In tribuna c'è tuo padre":"Tuo padre ti scrive"}</strong> · «{padre852.consiglio}»</div>}{/* [giro 852] */}
        <div data-cpm="sfida-1240">{/* [giro 1240] sfida e stile dell'avversario restano insieme quando la schermata piena allarga la testata */}
        <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"start",gap:SP.md,margin:_cz509?`${SP.sm}px 0 ${SP.sm}px`:`${SP.lg}px 0 ${SP.md}px`}}>
          <Squadra t={homeTeam} lato="home"/>
          <div style={{fontSize:FS.bodyLg,fontWeight:FW.black,color:TH.faint,marginTop:_cz509?14:18}}>VS</div>
          <Squadra t={awayTeam} lato="away"/>
        </div>
        {_b1240&&!_via(4)&&(()=>{const t=mySide==="away"?homeTeam:awayTeam;const p=getClubPersona(t);return p?<div style={{display:"flex",justifyContent:"center",marginTop:-SP.xs,marginBottom:_cz509?SP.xs:SP.md}}><div data-cpm="stile-1240" style={{maxWidth:"100%",fontSize:FS.caption,lineHeight:1.35,color:TH.muted,background:TH.surface2,borderRadius:RAD.pill,padding:"4px 12px",textAlign:"center",overflowWrap:"anywhere"}}><span aria-hidden="true">{p.e} </span>{_b1256?<>Avversario <span style={{color:TH.text,fontWeight:FW.semibold}}>{p.desc.toLowerCase()}</span></>:<><span style={{color:TH.text,fontWeight:FW.semibold}}>{t?.name||t?.n}</span> · {p.desc.toLowerCase()}</>}</div></div>:null;})()}{/* [giro 1240] lo stile dell'avversario centrato sotto la sfida, su una riga sola dove ci sta */}</div>
        {!_via(13)&&<Ritrovi4027 L={arguments[0].ritrovi4027} corta={_via(5)}/>}
        <div data-cpm={_g287()?"pp-info287":undefined} style={{display:"grid",gridTemplateColumns:!(typeof window!=="undefined"&&window.__CPM_NO_G1160P)?"1fr 1fr 1fr":"1fr 1fr",...(_g1219()&&!(typeof window!=="undefined"&&window.__CPM_NO_G1160P)?{display:"flex",flexWrap:"wrap"}:{})/* [giro 1219] le tre colonne del giro 1160P solo finche' ci stanno: col testo ingrandito dal telefono (200 % a 360-375 px) «SPETTATORI» finiva sopra «METEO» e «Pioggia» era tagliata. Ora e' una fila che va a capo: ogni voce larga almeno quanto il suo contenuto, Stadio su una riga sua. Rosso __CPM_NO_G1219 = griglia fissa a tre colonne */,gap:_cz509?`${SP.xs}px ${SP.sm}px`:SP.sm,borderTop:"1px solid "+TH.divider,paddingTop:_cz509?SP.sm:SP.md}}>
          {[{l:"Stadio",v:stadium||"–",s:(typeof stadiumKindLabel==="function")?stadiumKindLabel(stadiumKind):null},{l:"Spettatori",v:(attendance||0).toLocaleString("it-IT")},{l:"Meteo",v:weather},{l:"Orario",v:time}].filter(x=>x.l==="Stadio"||!_via(10)).map(x=>(
            <div key={x.l} style={{minWidth:0,...(x.l==="Stadio"&&!(typeof window!=="undefined"&&window.__CPM_NO_G1160P)?{gridColumn:"1 / -1"}:{}),...(_g1219()&&!(typeof window!=="undefined"&&window.__CPM_NO_G1160P)?(x.l==="Stadio"?{flex:"1 1 100%"}:{flex:"1 1 0",minWidth:"max-content"}):{})}}>
              <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:.8,...(_n1233&&x.l==="Stadio"?{display:"inline",marginRight:SP.sm}:{})}}>{x.l}</div>
              <div className="cpm-num" style={{...(_n1233&&x.l==="Stadio"?{display:"inline"}:{}),...(_b1256&&x.l==="Stadio"?{display:"inline"}:{}),fontSize:FS.small,fontWeight:FW.semibold,color:TH.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.v}</div>
              {x.s&&_b1256&&!_via(1)&&<span data-cpm="tipo-stadio" style={{fontSize:FS.caption,color:TH.muted}}> · {x.s}</span>}{/* [giro 1256] il tipo d'impianto sulla riga dello stadio, non su una sua */}
              {x.s&&!_b1256&&<div data-cpm="tipo-stadio" style={{fontSize:FS.caption,color:TH.muted,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.s}</div>}{/* [giro 64 PO-071] tipologia dell'impianto */}
            </div>))}
        </div>
      </Card>
      {((scoutReport&&scoutReport.exploits&&!_r2789m)||_p381)&&!_via(12)&&(/* [giro 2789 · PO-3016] dopo la riunione tecnica qui resta solo il promemoria del piano: punti forti e deboli sono gia' stati raccontati */
        <Card style={{padding:_cz509?`${_n1233?SP.xs:SP.sm}px ${SP.md}px`:`${SP.md}px ${SP.lg}px`}}>
          <SectionHeader style={_n1233?{marginBottom:SP.xs}:undefined}>Il mister · come vincerla</SectionHeader>
          {_p381&&<div data-cpm="piano381" style={{margin:`${SP.xs}px 0 ${SP.sm}px`,padding:_cz509?`${SP.xs}px ${SP.sm}px`:`${SP.sm}px ${SP.md}px`,borderRadius:RAD.md,background:TH.surface2,border:`1px solid ${TH.border}`}}>
            {!(typeof window!=="undefined"&&window.__CPM_NO_G1160P)?<div style={{display:"flex",flexWrap:"wrap",alignItems:"baseline",gap:"0 8px"}}><span style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.2,fontWeight:FW.bold}}>Il piano</span><span style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text}}>📋 {_p381.txt}</span></div>:<><div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.2,fontWeight:FW.bold}}>Il piano · la sfida</div>
            <div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,marginTop:2}}>📋 {_p381.txt}</div></>}
            {!_via(5)&&!_r2789m&&<div style={{fontSize:FS.small,color:TH.text,lineHeight:1.45,marginTop:2}}>«{_p381.parole}»</div>}
            {!_via(3)&&<div style={{fontSize:FS.small,color:TH.muted,lineHeight:1.45,marginTop:2}}>{_p381.sfida}: {!(typeof window!=="undefined"&&window.__CPM_NO_G1160P)?"più fiducia e voto in più.":"se lo segui, a fine partita più fiducia del mister e voto in più."}</div>}
          </div>}
          {scoutReport&&scoutReport.exploits&&!_r2789m&&<>
          {scoutReport.exploits.filter((e,i)=>!_via(i>=1?6:11)&&!(via2549(2554)&&_p381&&e.key&&e.key==={uomo:"dribble",profondita:"through",fasce:"cross"}[_p381.key])/* [giro 2554 · PO-2781] il punto debole su cui e' costruito il piano del mister e' gia' detto dal piano, subito sopra */).map((e,i)=>(
            <div key={i} style={{display:"flex",gap:SP.sm,alignItems:"flex-start",padding:_n1233?"2px 0":_cz509?"3px 0":"5px 0"}}>
              <span style={{width:6,height:6,borderRadius:"50%",background:TH.success,marginTop:_cz509?6:7,flexShrink:0}}/>
              <div style={{fontSize:FS.small,color:TH.text,lineHeight:_cz509?1.4:1.5}}><b>{e.fam}</b> — {e.tip}</div>
            </div>))}
          {scoutReport.solid&&!_via(2)&&<div style={{marginTop:SP.xs,display:"flex",gap:SP.sm,alignItems:"flex-start"}}>
            <span style={{width:6,height:6,borderRadius:"50%",background:TH.warning,marginTop:_cz509?6:7,flexShrink:0}}/>
            <div style={{fontSize:FS.small,color:TH.muted,lineHeight:_cz509?1.4:1.5}}>{scoutReport.solid.tip[0].toUpperCase()+scoutReport.solid.tip.slice(1)}</div></div>}
          </>}
          {_b1240&&_s392&&(scoutReport||scoutLoading)&&!_via(7)&&<div style={{marginTop:SP.xs,display:"flex",gap:SP.sm,alignItems:"flex-start"}}><span aria-hidden="true" style={{fontSize:FS.caption,lineHeight:1.65,width:12,textAlign:"center",flexShrink:0,marginLeft:-3}}>{_s392.fatto?"✓":"🔎"}</span><div data-cpm="studio392-nota" style={{fontSize:FS.small,color:TH.muted,lineHeight:1.4}}>{_s392.fatto?<><b style={{color:TH.text}}>Avversario studiato</b>: in partita il suggerimento vale di più.</>:<><b style={{color:TH.text}}>Suggerimento in partita</b>: apri l'analisi.</>}</div></div>}{/* [giro 1240] la nota dello studio non sta piu' dentro il tasto (che andava su tre righe col testo grande) */}
        </Card>)}
      {/* [7.999.49 parte A] etichette che dicono la differenza fra i tre bottoni */}
      <div className={_g114()?"cpm-piena-az":undefined} style={_g114()?undefined:{display:"contents"}}>{/* [giro 114 G184-01/35] azioni ancorate in fondo, tasti a 44 px */}
      {_g336()?(<>{/* [giro 336 · PO-608] DUE STRADE PARALLELE: «Gioca la partita» (intera: formazioni → ingresso → 90') e, sotto, «Gioca solo i
          momenti salienti». Stessi gestori di prima (onContinue / onSolo243): cambia come si sceglie, non cosa succede dopo. Analisi e
          «Salta formazioni e ingresso» (= il vecchio «Salta e gioca», partita intera senza i due passi) diventano voci secondarie. */}
      <Btn data-cpm="gioca-336" tinta235={(_isNatComp99&&!(typeof window!=="undefined"&&window.__CPM_NO_G1120)&&typeof _t300.c==="string"&&_t300.c[0]==="#")?_t300.c:null}/* [giro 1120 · PO-1350, Antonio 21/12 «colore pulsante gioca partita sbagliato»] in una gara di Nazionale il tasto principale prende il colore della squadra per cui si gioca (come il club), non quello del club del giocatore. Rosso __CPM_NO_G1120 */ onClick={onContinue} v="primary" size="lg" fw>Gioca la partita{<span data-cpm="gioca-336-nota" style={{display:"block",marginTop:3,fontSize:FS.caption,fontWeight:FW.regular,lineHeight:1.35,letterSpacing:0,whiteSpace:"normal",textTransform:"none",opacity:.9}}>{_T917.gioca}</span>}</Btn>
      {onSolo243&&!_g287()&&<><Btn data-cpm="solo-243" data-pesante213="" onClick={onSolo243} v="secondary" fw style={_g114()?{minHeight:44}:undefined}>Gioca solo i momenti salienti</Btn>
      <div data-cpm="solo-243-nota" style={{fontSize:FS.small,color:TH.muted,lineHeight:1.45}}>{_T917.solo}</div></>}{/* [giro 336] col rosso __CPM_NO_G287 la nota torna staccata come prima del giro 287 */}
      {onSolo243&&_g287()&&<Btn data-cpm="solo-243" data-pesante213="" data-g300={_c300?_c300:undefined} onClick={onSolo243} v="secondary" fw style={{...(_g114()?{minHeight:44}:{}),...(_c300?(_st510||_st509):{})}} data-g509={_k509?"":undefined} data-g510={_k510?"":undefined}>{_lampo510}{_c300?<span data-cpm="solo-300-titolo" style={{display:"block",color:_k510?_tx510:_tit509,fontWeight:FW.black,fontSize:FS.bodyLg,...(_k510?{position:"relative"}:{})}}><span data-cpm="solo-300-icona" data-icona300="⚡" aria-hidden="true" style={_ic510||_ic509}/>Gioca solo i momenti salienti</span>:"Gioca solo i momenti salienti"}{_nota510("solo-243-nota",_T917.solo)}</Btn>}
      <div data-cpm="secondarie-336" style={{display:"flex",gap:SP.sm,alignItems:"stretch"}}>
        {(scoutReport||scoutLoading)&&<Btn data-cpm="analisi-392" onClick={onShowScout} v={_b1240?"secondary":"ghost"} fw style={_b1240?_sec1240:(_g114()?{minHeight:44}:undefined)}>{scoutLoading?"Analisi in corso…":"Analisi dell'avversario"}{_n1233&&_s392&&(!_b1240||!((scoutReport&&scoutReport.exploits)||_p381))&&<span data-cpm="studio392-nota" style={{display:"block",fontSize:FS.caption,color:TH.muted,lineHeight:1.3,fontWeight:FW.regular}}>{_s392.fatto?"✓ Avversario studiato":"🔎 Suggerimento in partita"}</span>}</Btn>}
        {!(trial2653&&_g2653())/* [giro 2653] nei provini due strade bastano: chi ha fretta ha «solo i momenti salienti» e «Salta l'ingresso» nelle formazioni */&&<Btn data-cpm="salta-336" onClick={onSkip} v={_b1240?"secondary":"ghost"} fw style={_b1240?_sec1240:(_g114()?{minHeight:44}:undefined)}>Salta formazioni e ingresso</Btn>}
      </div>{(scoutReport||scoutLoading)&&!_n1233&&_n392}</>):(<>
      <Btn onClick={onContinue} v="primary" size="lg" fw>Vedi le formazioni</Btn>
      <div style={{display:"flex",gap:SP.sm}}>
        {(scoutReport||scoutLoading)&&<Btn data-cpm="analisi-392" onClick={onShowScout} v="secondary" fw style={_g114()?{minHeight:44}:undefined}>{scoutLoading?"Analisi in corso…":"Analisi dell'avversario"}</Btn>}
        <Btn onClick={onSkip} v="secondary" fw style={_g114()?{minHeight:44}:undefined}>Salta e gioca</Btn>
      </div>
      {(scoutReport||scoutLoading)&&_n392}
      {onSolo243&&(_g287()?<Btn data-cpm="solo-243" data-pesante213="" data-g300={_c300?_c300:undefined} onClick={onSolo243} v="secondary" fw style={{...(_g114()?{minHeight:44}:{}),...(_c300?(_st510||_st509):{})}} data-g509={_k509?"":undefined} data-g510={_k510?"":undefined}>{_lampo510}{_c300?<span data-cpm="solo-300-titolo" style={{display:"block",color:_k510?_tx510:_tit509,fontWeight:FW.black,fontSize:FS.bodyLg,...(_k510?{position:"relative"}:{})}}><span data-cpm="solo-300-icona" data-icona300="⚡" aria-hidden="true" style={_ic510||_ic509}/>Gioca solo i momenti salienti</span>:"Gioca solo i momenti salienti"}{_nota510("solo-243-nota",_T917.solo)}</Btn>/* [giro 287 PO-546] la nota e' il sottotitolo del suo tasto */
      :<><Btn data-cpm="solo-243" data-pesante213="" onClick={onSolo243} v="secondary" fw style={_g114()?{minHeight:44}:undefined}>Gioca solo i momenti salienti</Btn>
      <div data-cpm="solo-243-nota" style={{fontSize:FS.small,color:TH.muted,lineHeight:1.45}}>{_T917.solo}</div></>)}
      </>)}
      {_simConf13.nodo}{onSimulate&&<Btn onClick={_chiediSim13} v={_b1256?"secondary":"ghost"} fw style={_b1256?_sec1240:(_g114()?{minHeight:44}:undefined)}>Simula la partita</Btn>}{/* [giro 1256] pieno come gli altri secondari */}
      {onBack&&!_n1233&&<Btn onClick={onBack} v="ghost" fw style={_g114()?{minHeight:44}:undefined}>Torna alla home</Btn>}
      </div>
    </div>);
  }
  return(
    <div style={{width:"100%"}}>
      {/* Sprint 99: competition banner */}
      <div style={{marginBottom:9,padding:_cs99.flag?"8px 14px":"8px 14px",borderRadius:RAD.md,background:_cs99.flag?`linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0) 46%,rgba(0,0,0,0.12)), ${_cs99.bg}`:_cs99.bg,textAlign:"center",boxShadow:"0 2px 14px rgba(0,0,0,0.18)"}}>{/* [7.151.0] sheen moderno sopra la bandiera sfumata */}
        {_cs99.flag
          ?<span style={{display:"inline-block",background:"rgba(0,0,0,0.5)",padding:"3px 16px",borderRadius:RAD.pill,fontSize:FS.caption,fontWeight:900,color:"#fff",letterSpacing:2,textTransform:"uppercase",textShadow:"0 1px 2px rgba(0,0,0,0.55)"}}>{_cs99.e} {_cs99.label}</span>
          :<div style={{fontSize:FS.caption,fontWeight:900,color:_cs99.col,letterSpacing:2,textTransform:"uppercase"}}>{_cs99.e} {_cs99.label}</div>}
      </div>
      {isBigMatch&&(
        <div style={{marginBottom:9,padding:"7px 12px",borderRadius:RAD.md,background:isEpic?"linear-gradient(135deg,#7c3aed,#2563eb)":"linear-gradient(135deg,#dc2626,#ea580c)",border:"none",textAlign:"center",boxShadow:"0 4px 24px rgba(0,0,0,0.25)"}}>
          <div style={{fontSize:isEpic?15:13,fontWeight:900,color:"#fff",letterSpacing:1}}>{isEpic?"🔥 PARTITA EPICA":"⚡ BIG MATCH"}</div>
          {matchContext&&<div style={{fontSize:FS.caption,color:"rgba(255,255,255,0.8)",marginTop:3}}>{matchContext}</div>}
        </div>
      )}
      {_c876&&(
        <div data-cpm="compito876-prepartita" style={{marginBottom:9,padding:"8px 12px",borderRadius:RAD.md,background:TH.surface2,border:`1px solid ${TH.border}`}}>
          <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.2,fontWeight:FW.bold}}>Il compito del mister</div>
          <div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,marginTop:2}}>🎯 {_c876.breve}</div>
        </div>
      )}
      {_p381&&(
        <div data-cpm="piano381" style={{marginBottom:9,padding:"8px 12px",borderRadius:RAD.md,background:TH.surface2,border:`1px solid ${TH.border}`}}>
          <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.2,fontWeight:FW.bold}}>Il piano del mister · la sfida</div>
          <div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,marginTop:2}}>📋 {_p381.txt}</div>
          <div style={{fontSize:FS.small,color:TH.muted,lineHeight:1.45,marginTop:2}}>{_p381.sfida}: {!(typeof window!=="undefined"&&window.__CPM_NO_G1160P)?"più fiducia e voto in più.":"se lo segui, a fine partita più fiducia del mister e voto in più."}</div>
        </div>
      )}
      {/* [7.313.0 collaudo PO «dovrebbe specificare per dare maggiore pathos che e' contro la ex squadra»]
          IL RITORNO DA EX. Il gioco SAPEVA gia' di questa storia — l'arco «Il ritorno da ex» (7.14.0) la
          racconta nel diario — ma solo per le gare di CAMPIONATO e solo nella dashboard: la schermata che
          precede la partita, cioe' l'unico momento in cui quella tensione conta davvero, non ne diceva nulla.
          Qui la fascia dichiara di chi si tratta e con quanto passato alle spalle, per qualunque competizione
          (lo screenshot del proprietario era un girone di Coppa dei Campioni). */}
      {exClub&&(
        <div style={{marginBottom:9,padding:"7px 12px",borderRadius:RAD.md,background:"linear-gradient(135deg,#78350f,#b45309)",textAlign:"center",boxShadow:"0 4px 24px rgba(0,0,0,0.22)"}}>
          <div style={{fontSize:FS.body,fontWeight:900,color:"#fff",letterSpacing:1}}>🏟️ IL RITORNO DA EX</div>
          <div style={{fontSize:FS.caption,color:"rgba(255,255,255,0.92)",marginTop:3}}>{exClub.line}</div>
        </div>
      )}
      <div style={{textAlign:"center",marginBottom:20}}>
        <div style={{fontSize:FS.caption,color:TH.muted,letterSpacing:3,textTransform:"uppercase",marginBottom:8}}>{leagueName}{roundLabel?<span style={{color:TH.text,fontWeight:800}}>{" · "+roundLabel}</span>:null}</div>{/* [7.32.7 collaudo PO «specifica la giornata/turno in tutte le schermate pre-partita»] */}
        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"center",gap:20}}>{/* [7.169.0 scalino] colonne allineate in ALTO: la colonna ospite ha righe extra (persona) e col vecchio align center i due stemmi slittavano in verticale */}
          <div style={{textAlign:"center",flex:"0 0 96px"}}>
            <TeamBadge team={homeTeam} size={52}/>
            <div style={{fontSize:FS.small,fontWeight:700,color:TH.text,marginTop:4}}>{homeTeam?.name||homeTeam?.n}</div>
            <div style={{fontSize:FS.caption,color:TH.muted}}>CASA</div>
            {exClub&&exClub.side==="home"&&<div style={{fontSize:FS.caption,fontWeight:900,letterSpacing:1,color:"#92400e",background:TH.bgAmber,border:"1px solid #fcd34d",borderRadius:RAD.xs,padding:"2px 6px",marginTop:3,display:"inline-block"}}>EX SQUADRA</div>}
          </div>
          <div style={{fontSize:FS.h,color:TH.faint,fontWeight:900,marginTop:15}}>VS</div>
          <div style={{textAlign:"center",flex:"0 0 96px"}}>
            <TeamBadge team={awayTeam} size={52}/>
            <div style={{fontSize:FS.small,fontWeight:700,color:TH.text,marginTop:4}}>{awayTeam?.name||awayTeam?.n}</div>
            <div style={{fontSize:FS.caption,color:TH.muted}}>OSPITE</div>
            {exClub&&exClub.side==="away"&&<div style={{fontSize:FS.caption,fontWeight:900,letterSpacing:1,color:"#92400e",background:TH.bgAmber,border:"1px solid #fcd34d",borderRadius:RAD.xs,padding:"2px 6px",marginTop:3,display:"inline-block"}}>EX SQUADRA</div>}
            {(()=>{const p=getClubPersona(awayTeam);return p?<div style={{fontSize:FS.caption,color:TH.muted,background:TH.surface2,borderRadius:RAD.xs,padding:"2px 7px",marginTop:3,display:"inline-block"}}>{p.e} {p.name}</div>:null;})()}
          </div>
        </div>
      </div>
      <Card style={{padding:"9px 14px",marginBottom:9}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {[{l:"Stadio",v:(stadium||"–").split(" ").slice(0,2).join(" "),s:(typeof stadiumKindLabel==="function")?stadiumKindLabel(stadiumKind):null},{l:"Spettatori",v:(attendance||0).toLocaleString("it-IT")},{l:"Meteo",v:weather},{l:"Orario",v:time}].map(s=>(
            <div key={s.l} style={{background:TH.surface2,borderRadius:RAD.sm,padding:"8px 10px",border:"1px solid "+TH.cardBorder}}>
              <div style={{fontSize:FS.caption,color:TH.faint,marginBottom:2,textTransform:"uppercase",letterSpacing:1}}>{s.l}</div>
              <div style={{fontSize:FS.small,fontWeight:600,color:TH.text}}>{s.v}</div>
              {s.s&&<div data-cpm="tipo-stadio" style={{fontSize:FS.caption,color:TH.muted}}>{s.s}</div>}{/* [giro 64 PO-071] */}
            </div>
          ))}
        </div>
      </Card>
      {/* [7.88.0 collaudo PO «l'analisi del mister la salto: mostrala SEMPRE nel wizard, con indicazioni REALI»]
          i 2 punti deboli SFRUTTABILI dell'avversario, SEMPRE visibili qui (non più solo dietro un bottone). Sono
          le stesse famiglie d'azione che handleAction premia in campo → seguire il consiglio aumenta la riuscita. */}
      {scoutReport&&scoutReport.exploits&&(
        <Card style={{padding:"9px 12px",marginBottom:8,borderLeft:"3px solid "+TH.primary}}>
          <div style={{fontSize:FS.caption,fontWeight:800,color:TH.brandText,letterSpacing:1.5,marginBottom:8}}>🎙️ ANALISI DEL MISTER — COME VINCERLA</div>
          {scoutReport.exploits.map((e,i)=>(
            <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start",padding:"6px 0",borderBottom:i<scoutReport.exploits.length-1?"1px solid "+TH.divider:"none"}}>
              <span style={{fontSize:FS.body,flexShrink:0,marginTop:1}}>{e.cat==="gk"?"🧤":"🛡️"}</span>
              <div style={{fontSize:FS.caption,color:TH.text,lineHeight:1.5}}><b style={{color:TH.txGreen}}>{e.fam}:</b> {e.tip}</div>
            </div>
          ))}
          {scoutReport.solid&&<div style={{marginTop:7,fontSize:FS.caption,color:TH.muted,lineHeight:1.45}}>{scoutReport.solid.tip[0].toUpperCase()+scoutReport.solid.tip.slice(1)}</div>}
        </Card>
      )}
      {/* Scout report button — dettaglio completo (difficoltà, precedenti, memoria) */}
      {(scoutReport||scoutLoading)&&(
        <div style={{marginBottom:8}}>
          <Btn data-cpm="analisi-392" onClick={onShowScout} v="secondary" fw style={{padding:"9px",fontSize:FS.small}}>
            {scoutLoading?"🔍 Analisi in corso…":"🔍 Analisi completa"}
          </Btn>
        </div>
      )}
      <div style={{display:"flex",gap:8}}>
        <Btn onClick={onSkip} v="ghost" style={{flex:0,padding:"7px 12px",fontSize:FS.small}}>Salta →</Btn>
        <Btn onClick={onContinue} fw style={{padding:"13px",fontSize:FS.body}}>📋 Formazioni →</Btn>
      </div>
      {_simConf13.nodo}{onSimulate&&(
        <Btn onClick={_chiediSim13} v="ghost" fw style={{marginTop:8,padding:"10px",fontSize:FS.small}}>⏩ Simula partita</Btn>
      )}
      {onBack&&(
        <button onClick={onBack} style={{width:"100%",marginTop:10,padding:"9px",borderRadius:RAD.sm,border:"none",background:"transparent",cursor:"pointer",fontFamily:"inherit",fontSize:FS.small,color:TH.muted,fontWeight:600}}>{_no190("A")?"← Torna alla dashboard":"← Torna alla Home"}</button>
      )}
    </div>
  );
}

/* [7.8.0] KIT_PATTERN — disegno maglia per club RICONOSCIBILI (2D, direttiva PO «strisce/bande/doppio colore»).
   I due colori usati sono quelli SOCIALI del club (c = base indossata, c2 = accento). Solo club iconici;
   gli altri restano tinta unita. Tipi: stripes (verticali) · hoops (orizzontali) · halves (metà) · sash
   (fascia diagonale) · sleeves (maniche a contrasto). */
const KIT_PATTERN={
  // strisce verticali (kit reali)
  juve:"stripes",inter:"stripes",milan:"stripes",bar:"stripes",atm:"stripes",new:"stripes",ath:"stripes",
  por:"stripes",gir:"stripes",rsoc:"stripes",alm:"stripes",bet:"stripes",bol:"stripes",gen:"stripes",cry:"stripes",
  ata:"stripes",udi:"stripes",sas:"stripes",lec:"stripes",bha:"stripes",bre:"stripes",bou:"stripes",esp:"stripes",
  ren:"stripes",len:"stripes",cle:"stripes",hac:"stripes",vsc:"stripes",club:"stripes",gent:"stripes",cre:"stripes",
  shu:"stripes",wba:"stripes",sto:"stripes",
  // bande orizzontali (hoops)
  qpr:"hoops",spo:"hoops",
  // metà campo / diagonale netta (halves)
  bla:"halves",cag:"halves",mon:"halves",mtp:"halves",feye:"halves",gal:"halves",
  // fascia diagonale (sash)
  ray:"sash",
  // maniche a contrasto (sleeves)
  avl:"sleeves",whu:"sleeves",ars:"sleeves",bur:"sleeves",
  // [7.155.0 collaudo PO «i blucerchiati sono troppo simili al Genoa»] FASCIA orizzontale sul petto (band):
  //   maglia BLU con fascia bianco-rosso-nera = identità inconfondibile della Sampdoria, distinta dal rossoblù Genoa.
  sam:"band",
  /* [7.280.0 collaudo PO «la maglia dell'Ajax deve essere con la striscia verticale rossa larga come nella
     realtà! verifica anche le altre squadre!»] FASCIA VERTICALE centrale (vband): il fondo prende il colore
     secondario e la banda larga il colore sociale. Era l'unico kit iconico senza una forma nel gioco, e il club
     stava perfino nella lista dei tinta unita. */
  ajax:"vband",
  /* [7.280.0 audit dei kit reali, stessa segnalazione] quattro club vestivano liscio pur avendo un disegno
     inconfondibile: Verona e Arnhem giocano a METÀ CAMPO, Baleari e Pisano a STRISCE verticali. */
  ver:"halves",vita:"halves",mall:"stripes",pis:"stripes",
  /* [7.328.0 collaudo PO «il PSG deve avere la maglia a strisce verticali larghe blu e rosso»] STRISCE LARGHE
     (stripesw): il pattern "stripes" (16 colonne) è troppo fitto per il kit parigino — nuove barre verticali
     LARGHE blu/rosso alternate (2D+3D+stemma). Il club esce dalla lista tinta unita dove stava dal 7.8.0. */
  psg:"stripesw",
};
/* [7.8.0] club che nella REALTÀ vestono tinta unita → restano lisci (mai patternizzati dalla derivazione).
   Napoli azzurro, Real Madrid bianco, Liverpool rosso, Bayern rosso… è il loro kit vero. */
const _KIT_SOLID_IDS={napoli:1,roma:1,lazio:1,fio:1,tor:1,rma:1,liv:1,mcy:1,che:1,mun:1,tot:1,bay:1,bvb:1,rbl:1,b04:1,
  ben:1,psv:1,sev:1,vill:1,val:1,eve:1,ful:1,nfo:1,wol:1,lei:1,marse:1,lyon:1,lille:1,nan:1,tou:1,lor:1,/* [7.328.0] psg RIMOSSO: ora stripesw (strisce larghe blu-rosso) */
  mon2:1,fenk:1,bes:1,tra:1,sal:1,cit:1,metz:1,pal:1,mgb:1,stu:1,fre:1,wob:1,wer:1,ber:1,mai:1,hof:1,boc:1,han:1,
  osa:1,cel:1,get:1,las:1,mod:1,spe:1,ven:1,ces:1,samp:1,par:1,cat:1,fro:1,std:1,and:1,genk:1,
  mid:1,cov:1,swn:1,ips:1,lee:1,nor:1,car:1,wat:1,pre:1,milw:1,lut:1,bra:1,estoril:1,gron:1,utr:1,twe:1,az:1};
  /* [7.155.0] sam=Blucerchiati (Sampdoria) NON è più tinta unita: ha ora il kit "band" (fascia bianco-rosso-nera su blu) — vedi KIT_PATTERN, identità distinta dal Genoa */
/* [7.8.0] pattern maglia per QUALSIASI club: reale se curato, tinta unita se club storicamente liscio,
   altrimenti DERIVATO in modo deterministico dai suoi 2 colori sociali (solo se distinti) → ogni squadra ha
   un kit coerente e stabile, senza forzare disegni su chi è mono-colore. */
/* [giro 3939] DIVISE DELLE NAZIONALI (coordinatore 30/12, dalla foto di Italia-Francia: gli ospiti a righe bianche e scure coi calzettoni verdi).
   Il motivo si derivava dal nome anche per le Nazionali (Francia a bande, Italia a strisce...) e la terza maglia era una tinta a caso della
   tavolozza: contro un'altra maglia blu la Francia usciva verde scuro a bande bianche. Ora la Nazionale veste tinta unita (l'Argentina a
   strisce, solo con la prima maglia) e ha la sua seconda e terza maglia: [seconda, terza]. Una Nazionale nuova in NAT_CLUB_DATA aggiunge qui la sua riga.
   `stemma`: gli stemmi restano com'erano. `indosso`: il colore che ha addosso. Rosso __CPM_NO_G3939. Guardiano divise-nazionali. */
const NAZ_DIVISE={"it-nt":["#f2f1ec","#0b5d3b"],"es-nt":["#f2f1ec","#13204a"],"fr-nt":["#f2f1ec","#c8102e"],"de-nt":["#f2f1ec","#c8102e"],"en-nt":["#f2f1ec","#c8102e"],
  "pt-nt":["#f2f1ec","#b3122a"],"br-nt":["#ffdf00","#1d3fa8"],"ar-nt":["#14204d","#f2f1ec"],"nl-nt":["#f2f1ec","#12337a"],"be-nt":["#c8102e","#f2f1ec"],
  "uru-nt":["#f2f1ec","#15151c"],"cro-nt":["#12337a","#f2f1ec"],"mex-nt":["#f2f1ec","#15151c"],"col-nt":["#12337a","#c8102e"],"sui-nt":["#f2f1ec","#15151c"],
  "den-nt":["#f2f1ec","#15151c"],"mar-nt":["#f2f1ec","#006233"],"sen-nt":["#f2f1ec","#fdef42"],"jpn-nt":["#f2f1ec","#c8102e"],"usa-nt":["#f2f1ec","#c8102e"],
  "srb-nt":["#f2f1ec","#12337a"],"pol-nt":["#dc143c","#12337a"],"swe-nt":["#12477f","#f2f1ec"],"tur-nt":["#f2f1ec","#15151c"],"kor-nt":["#f2f1ec","#15151c"],
  "nga-nt":["#f2f1ec","#15151c"],"chi-nt":["#f2f1ec","#12337a"],"aus-nt":["#00573a","#12337a"],"cmr-nt":["#fcd116","#c8102e"],"egy-nt":["#f2f1ec","#15151c"],
  "gha-nt":["#c8102e","#fcd116"],"can-nt":["#f2f1ec","#15151c"],
  "ecu-nt":["#12337a","#f2f1ec"],"par-nt":["#f2f1ec","#12337a"],"per-nt":["#c8102e","#15151c"],"ven-nt":["#f2f1ec","#15151c"],"bol-nt":["#f2f1ec","#15151c"]};
const _naz3939=club=>!!(club&&/-nt$/.test(String(club.id||""))&&!(typeof window!=='undefined'&&window.__CPM_NO_G3939));
const kitPatternFor=(club,stemma,indosso)=>{
  if(!club)return null;
  const id=club.id||club.n||"";
  if(!stemma&&_naz3939(club))return id==="ar-nt"&&(!indosso||String(indosso).toLowerCase()===String(club.c||"").toLowerCase())?"stripes":null;
  if(KIT_PATTERN[id])return KIT_PATTERN[id];
  if(_KIT_SOLID_IDS[id])return null;
  const c=club.c,c2=club.c2;if(!c||!c2)return null;
  let dist=999;try{dist=colorDist(c,c2);}catch(e){}
  if(dist<70)return null;// colori troppo simili → tinta unita (realistico)
  const T=["stripes","stripes","stripes","stripes","sleeves","sleeves","hoops","halves","sash"];
  return T[(hashStr("kitpat_"+id)>>>0)%T.length];
};
const _SHIRT_PATH="M16 11 C20 7.6 32 7.6 36 11 L41 13.5 L49 24.5 L42.6 31 L38 26.4 L38 49 L14 49 L14 26.4 L9.4 31 L3 24.5 L11 13.5 Z";
/* Jersey icon — shirt SVG with number and player name */
function JerseyIcon({color="#3b82f6",number,name,isPlayer=false,size=46,pattern=null,color2=null,labelW=null,divisa339=false}){/* [giro 339 PO-614] divisa339: l'eroe veste la divisa intera dei compagni (disegno + secondo colore) */
  // [6.5.4] maglia SVG ridisegnata — silhouette moderna (spalle morbide, maniche raglan, colletto a giro,
  //   volume via highlight/ombra, orlo con accento, numero con ombra). Look pulito da broadcast.
  // [7.8.0] pattern-aware: se `pattern` (da KIT_PATTERN) e `color2` sono definiti e distinti, sovrappone
  //   il disegno (strisce/bande/metà/sciarpa/maniche) clippato alla sagoma. L'eroe resta ambra tinta unita.
  const col=(isPlayer&&!labelW)?"#f59e0b":color;/* [23/09 POC] nelle formazioni del kit l'eroe veste la maglia della sua squadra: lo distingue il riquadro bianco */
  const _low=(col||"").toLowerCase();
  const _c2low=(color2||"").toLowerCase();
  const light=["#ffffff","#fff","#f0f0f0","#f2f1ec","#f4f4f4","#e8e8ee","#f1f1f3"].includes(_low);
  const txtCol=light?"#14141c":"#fff";
  const detail=light?"rgba(0,0,0,0.30)":"rgba(255,255,255,0.55)";
  const lastName=((typeof _surnBG==="function")?_surnBG(name||""):(name||"").split(" ").slice(-1)[0]).toUpperCase();/* [7.173.0] cognome suffisso-aware (mai «JR» nudo sulla maglia) */
  const S=size;
  const _uid=React.useId();
  const _cid="kp"+_uid.replace(/:/g,"");
  const _np339=!isPlayer||divisa339;
  const pat=(_np339&&pattern&&color2&&_c2low&&_c2low!==_low)?pattern:null;
  // [7.8.2 collaudo PO «la Roma non ha inserti gialli»] i kit TINTA UNITA con un 2° colore sociale distinto
  //   mostrano il c2 come RIFINITURA (colletto/polsini/orlo) → Roma giallo-oro, Napoli bianco, ecc. (non l'eroe).
  const _trim=(_np339&&!pat&&color2&&_c2low&&_c2low!==_low)?color2:null;
  const patG=(()=>{
    if(!pat)return null;const R=[];
    if(pat==="stripes"){for(let x=3;x<49;x+=12)R.push(<rect key={"s"+x} x={x+6} y="7" width="6" height="42" fill={color2}/>);}
    else if(pat==="stripesw"){/* [7.328.0 collaudo PO PSG] strisce verticali LARGHE alternate col/c2 — 5 fasce
      quasi uguali (blu-rosso-blu-rosso-blu): il colore SOCIALE resta dominante, le barre c2 sono larghe ma non
      ribaltano la maglia (il 1° taglio a barre 10/15 leggeva ROSSA con strisce blu = club invertito) */
      for(const x of[12,31])R.push(<rect key={"sw"+x} x={x} y="0" width="9" height="53" fill={color2}/>);}
    else if(pat==="hoops"){for(let y=9;y<49;y+=10)R.push(<rect key={"h"+y} x="2" y={y+5} width="48" height="5" fill={color2}/>);}
    else if(pat==="halves"){R.push(<rect key="hv" x="26" y="7" width="26" height="42" fill={color2}/>);}
    else if(pat==="sash"){R.push(<polygon key="sa" points="9,7 19,7 47,49 37,49" fill={color2}/>);}
    else if(pat==="sleeves"){R.push(<polygon key="sl" points="16,11 11,13.5 3,24.5 9.4,31 15,25" fill={color2}/>);R.push(<polygon key="sr" points="36,11 41,13.5 49,24.5 42.6,31 37,25" fill={color2}/>);}
    else if(pat==="vband"){/* [7.280.0 collaudo PO «la maglia dell'Ajax deve essere con la striscia verticale rossa larga come nella realtà»]
      FASCIA VERTICALE CENTRALE: il corpo prende il colore SECONDARIO (bianco) e la fascia larga al centro il
      colore sociale primario (rosso) — è la convenzione giusta per questo kit, dove la tinta del club sta nella
      fascia e non nel fondo. Nessuna modifica ai colori sociali del club, che restano quelli veri. */
      R.push(<rect key="vb0" x="0" y="0" width="52" height="53" fill={color2}/>);
      R.push(<rect key="vb1" x="18.5" y="0" width="15" height="53" fill={col}/>);}
    else if(pat==="band"){/* [7.155.0] fascia orizzontale sul petto: bianca, centro c2 (rosso Samp), bordi neri sottili */
      R.push(<rect key="bw" x="1" y="23" width="50" height="10" fill="#f4f4f4"/>);
      R.push(<rect key="bt" x="1" y="23" width="50" height="1.4" fill="#111"/>);
      R.push(<rect key="bb" x="1" y="31.6" width="50" height="1.4" fill="#111"/>);
      R.push(<rect key="bc" x="1" y="26.2" width="50" height="3.6" fill={color2}/>);}
    return R;
  })();
  return(
    <div data-maglia339={isPlayer?"eroe":"altro"} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,cursor:"default"}}>
      <svg width={S} height={Math.round(S*1.02)} viewBox="0 0 52 53" xmlns="http://www.w3.org/2000/svg" style={{filter:"drop-shadow(0 2px 2px rgba(0,0,0,0.35))"}}>
        {/* [7.168.0 collaudo PO «maglie più moderne»] defs SEMPRE: gradiente tessuto + clip per pattern/gloss */}
        <defs>
          <linearGradient id={_cid+"g"} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.10"/>
            <stop offset="0.45" stopColor="#000000" stopOpacity="0"/>
            <stop offset="1" stopColor="#000000" stopOpacity="0.26"/>
          </linearGradient>
          <linearGradient id={_cid+"s"} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="rgba(255,255,255,0.30)"/><stop offset="0.5" stopColor="rgba(255,255,255,0.04)"/><stop offset="1" stopColor="rgba(255,255,255,0)"/>
          </linearGradient>
          <clipPath id={_cid}><path d={_SHIRT_PATH}/></clipPath>
        </defs>
        {/* corpo + maniche raglan (silhouette unica, spalle arrotondate → vita → orlo dritto) */}
        <path d={_SHIRT_PATH} fill={col}/>
        {pat&&(<g clipPath={"url(#"+_cid+")"}>{patG}</g>)}
        <g clipPath={"url(#"+_cid+")"}>
          <path d={_SHIRT_PATH} fill={"url(#"+_cid+"g)"}/>{/* ombra tessuto verso l'orlo */}
          <rect x="0" y="0" width="52" height="53" fill={"url(#"+_cid+"s)"}/>{/* gloss diagonale */}
        </g>
        {/* volume: colonna di luce a sinistra, ombra a destra */}
        <path d="M14 26.4 L14 49 L22 49 L22 26.4 Z" fill="rgba(255,255,255,0.10)"/>
        <path d="M31 26.4 L31 49 L38 49 L38 26.4 Z" fill="rgba(0,0,0,0.12)"/>
        {/* colletto a giro (rifinitura c2 sui kit tinta unita) */}
        <path d="M20.5 10.4 C23 15 29 15 31.5 10.4" fill="none" stroke={_trim||detail} strokeWidth={_trim?"2.6":"1.7"} strokeLinecap="round"/>
        {/* polsini (banda c2 sui kit tinta unita) */}
        {_trim?(<g><path d="M3 24.5 L9.4 31 L11.4 28.8 L5.2 22.4 Z" fill={_trim}/><path d="M49 24.5 L42.6 31 L40.6 28.8 L46.8 22.4 Z" fill={_trim}/></g>):(<g><path d="M3 24.5 L9.4 31 L11.4 28.8 L5.2 22.4 Z" fill="rgba(0,0,0,0.16)"/><path d="M49 24.5 L42.6 31 L40.6 28.8 L46.8 22.4 Z" fill="rgba(0,0,0,0.16)"/></g>)}
        {/* accento all'orlo */}
        <rect x="14" y="46.6" width="24" height={_trim?"2.4":"2"} fill={_trim||detail} opacity={_trim?"0.95":"0.5"}/>
        {/* numero: ombra + testo */}
        <text x="26.5" y="37.4" textAnchor="middle" dominantBaseline="central" fill="rgba(0,0,0,0.30)" fontSize="16.5" fontWeight="900" fontFamily={_g110(24)?"'Barlow','Segoe UI',system-ui,Roboto,sans-serif":"Arial,Helvetica,sans-serif"}>{number}</text>
        <text x="26" y="36.4" textAnchor="middle" dominantBaseline="central" fill={txtCol} {...(pat&&_g3758()?{stroke:light?"#ffffff":"#10141d",strokeWidth:4.4,strokeLinejoin:"round",style:{paintOrder:"stroke"}}:{})}/* [giro 3758] sulle maglie a strisce il numero bianco spariva nelle strisce chiare: ha un contorno scuro */ fontSize="16.5" fontWeight="900" fontFamily={_g110(24)?"'Barlow','Segoe UI',system-ui,Roboto,sans-serif":"Arial,Helvetica,sans-serif"} letterSpacing="-0.6">{number}</text>
      </svg>
      <div style={{fontSize:FS.caption,color:isPlayer?(labelW?"#fde68a":TH.goldText):"rgba(255,255,255,0.82)",fontWeight:isPlayer?800:600,textAlign:"center",width:labelW||(S+8),lineHeight:1.1,letterSpacing:"0.3px",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
        {lastName}
      </div>
    </div>
  );
}
if(typeof window!=='undefined'&&!window.__CPM_STORE_BUILD){window.__CPM_JerseyIcon=JerseyIcon;window.__CPM_KIT_PATTERN=KIT_PATTERN;window.__CPM_kitPatternFor=kitPatternFor;window.__CPM_TeamBadge=TeamBadge;window.__CPM_EmoText=EmoText;}// hook screenshot maglie+scudi (test-only) [7.168.0] + EmoText [7.170.0]

/* Groups roster [{name,role,num?}] into formation rows ATT→MID→DEF→GK */
function rosterRows(roster){
  /* [giro 112b PO-314] con le linee del modulo nella rosa (campo `ln`, generateTeamRoster) le righe sono quelle VERE del modulo
     (4-2-3-1 ha quattro righe, non tre). Chi non ha `ln` (l'eroe o il rivale messi nello slot 10, rose esterne) va nella riga del
     suo reparto: portiere 0, attaccante l'ultima. Senza linee (rosso __CPM_NO_G112) il raggruppamento per nome del ruolo di sempre. */
  if(Array.isArray(roster)&&roster.some(p=>p&&p.ln!=null)&&!(typeof window!=='undefined'&&window.__CPM_NO_G112)){
    const mx=Math.max(...roster.map(p=>(p&&p.ln!=null)?p.ln:0));const L={};
    roster.forEach((p,i)=>{if(!p)return;const entry={...p,num:p.num||i+1};let ln=p.ln;
      if(ln==null){const r=(p.role||"").toUpperCase();ln=(r==="GK"||r==="POR"||r.includes("PORTIERE"))?0:(r==="DEF"||r.includes("DIFENSORE")||r.includes("TERZINO"))?1:(r==="MID"||r==="CEN"||r.includes("CENTROCAMPISTA")||r.includes("MEDIANO")||r.includes("MEZZALA")||r.includes("ESTERNO"))?Math.min(2,mx):mx;}
      (L[ln]=L[ln]||[]).push(entry);});
    /* [giro ruoli-433] dentro la riga, da sinistra a destra col posto del modulo (py112): il centravanti del 4-3-3 stava a destra perche'
       la riga seguiva l'ordine degli slot (ala, ala, centravanti). Se uno della riga non ha il posto, l'ordine di sempre. */
    if(!(typeof window!=='undefined'&&window.__CPM_NO_RUOLI433))Object.keys(L).forEach(k=>{const r=L[k];if(r.length>1&&r.every(q=>typeof q.py112==="number"))r.sort((a,b)=>a.py112-b.py112);});
    return Object.keys(L).map(Number).sort((a,b)=>b-a).map(k=>L[k]);}
  const gk=[],def=[],mid=[],att=[];
  roster.forEach((p,i)=>{
    const r=(p.role||"").toUpperCase();
    const entry={...p,num:p.num||i+1};
    if(r==="GK"||r==="POR"||r.includes("PORTIERE"))gk.push(entry);
    else if(r==="DEF"||r.includes("DIFENSORE")||r.includes("TERZINO"))def.push(entry);
    else if(r==="MID"||r==="CEN"||r.includes("CENTROCAMPISTA")||r.includes("MEDIANO")||r.includes("TREQUARTISTA")||r.includes("MEZZALA"))mid.push(entry);
    else att.push(entry); // Ala, Centravanti, ATT, etc.
  });
  return[att,mid,def,gk].filter(r=>r.length>0);
}

/* [giro 3838 · Antonio 30/12 01:00 «Più spettacolare… intendo la schermata con le formazioni»] DUE BOZZE da far scegliere, accese solo con
   ?formbozza=a|b (o window.__CPM_FORM3838): A = lo stadio di notte (un solo campo in prospettiva con le due squadre, riflettori e tifo nei
   colori dei club); B = la grande sfida (stemmi enormi, l'eroe col suo volto e i numeri veri della stagione contro il piu' forte di loro,
   le formazioni coi volti, sul telefono una squadra alla volta). Spente: la schermata del giro 3837. Solo disegno, dati veri. */
/* [giro 3838 · Antonio 30/12 01:17 scheda: «B, la grande sfida»] la B e' la schermata delle formazioni con l'interfaccia nuova, in ogni partita
   (campionato, coppe, Nazionale). ?formbozza=a mostra ancora lo stadio di notte (solo prova). Rosso __CPM_NO_G3838 = schermata del giro 3837. */
function _bozza3838(){try{if(typeof window==='undefined')return null;const q=(new URLSearchParams(location.search)).get('formbozza');const v=window.__CPM_FORM3838||q;if(v==="a"||v==="b")return v;
  if(window.__CPM_NO_G3838)return null;return(typeof _F2794==='function'&&_F2794())?"b":null;}catch(_e){return null;}}
/* [giro 3838, Antonio 30/12 09:01 «Il campo sembra deformato»] UNA prospettiva vera: un campo di 105 x 68 m visto da una camera
   (altezza H, arretrata D), proiettato e poi messo in 0..100 su un riquadro che ha ESATTAMENTE il rapporto del disegno: niente
   stiramento (il prato stava su un viewBox «none» allungato fino a 1:2,2). A = larghezza in metri lungo lo schermo, B = profondita'. */
function cam3838(A,B,H,D,z0,z1){if(z0==null){z0=0;z1=B;}const T=[0,0,(z0+z1)/2],C=[0,H,-D+z0];let f=[T[0]-C[0],T[1]-C[1],T[2]-C[2]];const nf=Math.hypot(f[0],f[1],f[2]);f=f.map(a=>a/nf);
  const r=[1,0,0],u=[-(r[1]*f[2]-r[2]*f[1]),-(r[2]*f[0]-r[0]*f[2]),-(r[0]*f[1]-r[1]*f[0])];/* alto dello schermo = lontano */
  const raw=(x,z)=>{const V=[x-C[0],-C[1],z-C[2]];const d=V[0]*f[0]+V[1]*f[1]+V[2]*f[2];return[(V[0]*r[0]+V[1]*r[1]+V[2]*r[2])/d,(V[0]*u[0]+V[1]*u[1]+V[2]*u[2])/d];};
  const cs=[raw(-A/2,z0),raw(A/2,z0),raw(-A/2,z1),raw(A/2,z1)];const x0=Math.min(...cs.map(c=>c[0])),x1=Math.max(...cs.map(c=>c[0])),y0=Math.min(...cs.map(c=>c[1])),y1=Math.max(...cs.map(c=>c[1]));
  const mx=0.035*(x1-x0),my=0.035*(y1-y0);const X0=x0-mx,X1=x1+mx,Y0=y0-my*1.6,Y1=y1+my;
  const p=(x,z)=>{const q=raw(x,z);return[(q[0]-X0)/(X1-X0)*100,(Y1-q[1])/(Y1-Y0)*100];};
  const s=z=>{const a=raw(-0.5,z),b=raw(0.5,z);return Math.abs(b[0]-a[0])/(X1-X0);};/* frazione di larghezza di 1 m a quella profondita' */
  return{p,s,asp:(X1-X0)/(Y1-Y0)};}
/* [giro 3838] la tribuna vera: fotogramma dello stadio 3D del gioco (notte, pubblico 3D), in grigi e sfocato, tinto coi colori del club
   in pagina. Dentro il file (~13 KB) perche' la regia parte subito: nessun caricamento. */
const TRIBUNA3838="data:image/webp;base64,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";
const CAM3838V=cam3838(68,105,160,0),CAM3838O=cam3838(105,68,140,-10),CAM3838M=cam3838(56,105,160,4,-1.5,58.5);/* [giro 3838] quasi dall'alto, fasce laterali fuori quadro: le linee piu' distanti (era 68,105,130,10,-2.5,59.5) *//* M = meta' campo dal fondo (telefono, una squadra alla volta) */
function _cogn3838(n){try{return((typeof _surnBG==="function")?_surnBG(n||""):(n||"").split(" ").slice(-1)[0]).toUpperCase();}catch(_e){return String(n||"").toUpperCase();}}
/* numero leggibile sul fondo scuro: una maglia scura (nera, blu notte) presta il secondo colore del club, o il bianco */
function _num3838(kit,team){try{const L=c=>{const q=hexToRgb(c);return (0.2126*q.r+0.7152*q.g+0.0722*q.b)/255;};if(L(kit)>=0.45)return kit;const c2=team&&team.c2;if(c2&&L(c2)>=0.45)return c2;}catch(e){}return TINTE.testo;}
function _rgba3838(h,a){try{const c=hexToRgb(h);return "rgba("+c.r+","+c.g+","+c.b+","+a+")";}catch(e){return "rgba(255,255,255,"+a+")";}}
/* [giro 3838b · Antonio 30/12 13:34 «rendi lo scorrimento delle formazioni piu' fluido e meno scattoso»] misurato a 1600x940: 15 immagini/s.
   Costavano la luce pulsante dei fari (alone di 80 px ridisegnato a ogni passo: senza, 37/s) e lo zoom lento di 11 s su tutto il campo mentre
   i giocatori entrano (insieme: 53/s). La camera del telefono si muove solo con transform (prima animava anche top: un calcolo di pagina a
   ogni passo). Rosso __CPM_NO_G3839 = com'era. */
const _S3839=!(typeof window!=="undefined"&&window.__CPM_NO_G3839);
/* [giro 4183 · PO-4410 · Antonio 02/01/2027 «Disegna meglio il campo nella scena di ingresso delle formazioni»] il prato delle formazioni ridisegnato:
   le righe avevano 1,3 unita' del disegno (13 px su PC: «vectorEffect» stava sul gruppo e non si eredita) e, semitrasparenti, raddoppiavano il bianco
   dove si toccano; cerchi a 32 lati; lunetta che sbordava nell'area. Ora righe in pixel veri (1,5-2,6 px) in un solo strato, area e area piccola
   aperte sulla linea di fondo, curve a 48-120 lati, lunetta tagliata sul bordo dell'area, quarti di cerchio agli angoli, porte, erba a 18 strisce
   di taglio con la luce che cala verso la camera. Rosso __CPM_NO_G4183 = campo di prima. */
const _N4183=!(typeof window!=="undefined"&&window.__CPM_NO_G4183);
/* grana dell'erba: una piastrella 128x128 fatta una volta sola (seme fisso), poi solo ripetuta dal browser: niente filtri che si ricalcolano */
/* fascia dei nomi nella sigla: con un club dal colore chiaro (bianco, grigio, giallo) il testo bianco spariva sul fondo del club. Lì il fondo
   diventa scuro e il colore del club resta nel bordo */
function _chiaro4183(h){try{const q=hexToRgb(h);return (0.2126*q.r+0.7152*q.g+0.0722*q.b)/255>0.55;}catch(e){return false;}}
let _grana4183c=null;function _grana4183(){if(_grana4183c!=null)return _grana4183c;_grana4183c="";try{const N=128,cv=document.createElement("canvas");cv.width=cv.height=N;const g=cv.getContext("2d");let z=4183;const r=()=>((z=(z*1103515245+12345)&0x7fffffff)/0x7fffffff);
  for(let k=0;k<1400;k++){const x=r()*N,y=r()*N,l=r()<0.5;g.fillStyle=l?"rgba(210,255,200,"+(0.05+r()*0.08).toFixed(3)+")":"rgba(0,20,0,"+(0.06+r()*0.1).toFixed(3)+")";g.fillRect(x,y,1,1+r()*2.2);}
  _grana4183c=cv.toDataURL("image/png");}catch(e){}return _grana4183c;}
const _F3983=!(typeof window!=="undefined"&&window.__CPM_NO_G3983F);/* [giro 3983 · Antonio 31/12 00:48 «non mi piace che per alcuni giocatori mostri la figurina e per altri, toglila a tutti»] nelle formazioni (sigla e campo, telefono e PC) ogni giocatore, eroe compreso, e' un volto tondo col cognome sotto: niente piu' figurine. Il duello iniziale resta. Rosso __CPM_NO_G3983F */
const _R3983=!(typeof window!=="undefined"&&(window.__CPM_NO_G3983R||window.__CPM_NO_G3952));/* [giro 3983 · Antonio 31/12 00:27 «deve essere più lenta la "lettura" delle formazioni»] ogni reparto resta 1,2 s + 0,32 s a giocatore (prima 0,8 + 0,15): il tempo di leggere volto e nome. Rosso __CPM_NO_G3983R = 3954 */
const _L3952=!(typeof window!=="undefined"&&window.__CPM_NO_G3952);/* [giro 3952b · Antonio 30/12 15:13 «le formazioni sembrerebbero ok, solo un po' piu' lente e sfumate»] passi della regia circa 1,4 volte piu' lunghi, camera 1,1 s, volti che entrano in dissolvenza morbida senza rimbalzo. Rosso __CPM_NO_G3952 = 3952 */
const _CSS3838="@keyframes cpmMorbido3952{from{opacity:0;transform:translateY(-14px) scale(1.08)}to{opacity:1;transform:none}}@keyframes cpmCade3838{from{opacity:0;transform:translate(-50%,-140%) scale(.6)}to{opacity:1;transform:translate(-50%,-100%) scale(1)}}"
 +"@keyframes cpmFaro3838{0%,100%{opacity:.7}50%{opacity:1}}"
 +"@keyframes cpmSx3838{from{opacity:0;transform:translateX(-60px) scale(.7)}to{opacity:1;transform:none}}@keyframes cpmDx3838{from{opacity:0;transform:translateX(60px) scale(.7)}to{opacity:1;transform:none}}"
 +"@keyframes cpmVs3838{0%{opacity:0;transform:scale(2.4)}60%{opacity:1;transform:scale(.9)}100%{transform:scale(1)}}@keyframes cpmSu3838{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}@keyframes cpmCala3838{from{opacity:0;transform:translateY(-46px) scale(1.5)}to{opacity:1;transform:none}}@keyframes cpmCam3838{from{transform:scale(1.07) translateY(1.5%)}to{transform:scale(1) translateY(0)}}@keyframes cpmPan3838{from{opacity:.2;transform:translateY(-14%) scale(.94)}to{opacity:1;transform:none}}@keyframes cpmLuce3838{0%,100%{opacity:.55}50%{opacity:.9}}"
 +"@keyframes cpmRaggio3838{0%,100%{opacity:.55}50%{opacity:.8}}"
 +".cpm-m3838{animation:cpmCade3838 .42s cubic-bezier(.2,.9,.3,1.2) backwards}.cpm-m3838 svg{filter:drop-shadow(0 4px 3px rgba(0,0,0,.55))}"
 +"@media (prefers-reduced-motion:reduce){.cpm-m3838,.cpm-a3838{animation:none!important}}";
function Scena3838({tipo,homeTeam,awayTeam,player,hRows,aRows,homeKit,awayKit,lbl,round,onContinue,onSkip,onBack,tinta,panca=false}){
  const W=typeof window!=='undefined'?window.innerWidth:360,H=typeof window!=='undefined'?window.innerHeight:640;
  const pc=W>=1100&&H>=600;
  const mov=!(()=>{try{return window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(_e){return false;}})();
  const t0=React.useRef(0);if(!t0.current)t0.current=Date.now();const da=Date.now()-t0.current;const anima=mov&&da<1500;
  const _in3838=rs=>!!(player&&rs.some(r=>r.some(p=>p.name===player.name)));
  /* in panchina l'eroe non sta negli undici: la sua squadra si riconosce dal club (prima veniva presa quella avversaria) */
  const eroeCasa=_in3838(hRows)||(!_in3838(aRows)&&!(player&&player.club&&awayTeam&&player.club.id===awayTeam.id));
  const nostri={team:eroeCasa?homeTeam:awayTeam,rows:eroeCasa?hRows:aRows,kit:eroeCasa?homeKit:awayKit};nostri.nc=_num3838(nostri.kit,nostri.team);
  /* [giro 3838] in trasferta la tua squadra sta a DESTRA come nel tabellone (casa a sinistra): duello, sfida, campo PC, schede.
     Rosso __CPM_NO_G3838D = sempre a sinistra. */
  const _dx3838=!eroeCasa&&!(typeof window!=="undefined"&&window.__CPM_NO_G3838D);
  const loro={team:eroeCasa?awayTeam:homeTeam,rows:eroeCasa?aRows:hRows,kit:eroeCasa?awayKit:homeKit};loro.nc=_num3838(loro.kit,loro.team);
  /* solo banco: __CPM_MOD3838={noi:"3-5-2",loro:"5-3-2"} rimette gli stessi undici nel modulo chiesto (prova dei moduli affollati) */
  try{const M=(typeof _CPM_TEST!=="undefined"&&_CPM_TEST&&typeof window!=="undefined")?window.__CPM_MOD3838:null;if(M)[[nostri,M.noi],[loro,M.loro]].forEach(([sd,m])=>{if(!m)return;const tut=[...sd.rows].reverse().flat();const c=[1,...String(m).split("-").map(Number)];if(c.reduce((a,b)=>a+b,0)!==tut.length)return;let k=0;sd.rows=c.map(x=>{const r=tut.slice(k,k+x);k+=x;return r;}).reverse();});}catch(_e){}
  /* [giro 4158] in Nazionale sotto ogni nome c'e' il suo club; compagni ed ex compagni in oro */
  const noti4158=React.useMemo(()=>club4158(player,[homeTeam,awayTeam].filter(t=>t&&/-nt$/.test(String(t.id||""))).map(t=>t.n||t.name)),[]);// eslint-disable-line
  const stretto4158=W<400&&FS.caption>13;/* testo grande su un telefono piccolo: fra una riga e l'altra non c'e' posto, il conoscente si riconosce dal nome in oro */
  const sigla4158=pl=>{if(_no4158()||!pl||!pl.clubId||(player&&pl.name===player.name))return null;const c=CLUBS.find(x=>x&&x.id===pl.clubId);if(!c||!c.a)return null;const t=noti4158.get(pl.name);return{t:t==="compagno"?"Compagno":t==="ex"?"Ex · "+c.a:c.a,noto:!!t,dice:t==="compagno"?"Tuo compagno di club":t==="ex"?"Tuo ex compagno, oggi "+c.n:c.n};};
  const cH=(homeTeam&&homeTeam.c)||"#334155",cA=(awayTeam&&awayTeam.c)||"#334155";
  const stadio=(()=>{try{return getStadiumName(homeTeam);}catch(_e){return "";}})();
  const _dby3838=(()=>{try{return typeof isDerby==="function"?isDerby(homeTeam&&homeTeam.id,awayTeam&&awayTeam.id):null;}catch(_e){return null;}})();
  const sub=[_dby3838&&_dby3838.name,lbl,round,stadio].filter(Boolean).join(" · ");
  const tasti=(<div data-tasti3838="1" style={{display:"flex",gap:SP.sm,position:"sticky",bottom:0,zIndex:5,padding:`${SP.sm}px 0`,background:"linear-gradient(180deg,rgba(9,12,20,0),rgb(9,12,20) 22%)",boxShadow:window.__CPM_NO_G3838A?"none":"0 48px 0 rgb(9,12,20)",paddingTop:SP.md}}>{/* fondo pieno anche sotto i tasti, fino al bordo dello schermo (rosso __CPM_NO_G3838A) */}
    <Btn data-pesante213="" onClick={onSkip} v="ghost" style={{flex:"0 0 auto"}}>Salta l'ingresso</Btn>
    <Btn data-pesante213="" onClick={onContinue} v="primary" tinta235={tinta} size="lg" style={{flex:1}}>Ingresso in campo</Btn></div>);
  const indietro=onBack&&<button data-cpm="indietro294" onClick={onBack} aria-label="Indietro: torna al pre-partita" style={{position:"absolute",left:SP.sm,top:SP.sm,zIndex:6,minHeight:44,minWidth:44,padding:`0 ${SP.sm}px`,background:"rgba(5,7,15,0.55)",border:"1px solid rgba(255,255,255,0.18)",borderRadius:RAD.sm,color:TINTE.testo,fontSize:FS.small,fontWeight:FW.bold,fontFamily:"inherit",cursor:"pointer"}}>← Indietro</button>;
  /* ===================== BOZZA A — LO STADIO DI NOTTE ===================== */
  if(tipo==="a"){
    const VW=1000,VH=pc?640:1560,top=pc?40:60,bot=VH-14,FW0=pc?520:560;const k=pc?0.7:0.55;
    const yv=v=>top+(bot-top)*(v/(1+k-k*v));/* lontano schiacciato, vicino largo */const wv=v=>{const y=yv(v);return FW0+(VW-FW0)*((y-top)/(bot-top));};
    const P=(u,v)=>[VW/2+(u-0.5)*wv(v)*0.96,yv(v)];
    const poly=pts=>pts.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ");
    const rett=(u0,u1,v0,v1)=>poly([P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)]);
    const cerchio=(cu,cv,r,a0=0,a1=360)=>{const L=[];for(let a=a0;a<=a1;a+=10){const t=a*Math.PI/180;L.push(P(cu+Math.cos(t)*r*0.62,cv+Math.sin(t)*r));}return poly(L);};
    const strisce=[];for(let i=0;i<12;i++)strisce.push(<polygon key={i} points={rett(0,1,i/12,(i+1)/12)} fill={i%2?"#2b6e30":"#348238"}/>);
    const ln={fill:"none",stroke:"rgba(255,255,255,0.55)",strokeWidth:pc?2.2:3};
    const giocatori=[];
    const metti=(rows,team,kit,vicino,lato)=>{const n=rows.length;rows.forEach((row,ri)=>{/* rows: [att..gk] */
      const fr=n>1?ri/(n-1):1;/* 0 attacco, 1 portiere */const v=vicino?(0.58+fr*0.36):(0.42-fr*0.36);
      row.forEach((pl,pi)=>{const u=row.length===1?0.5:0.14+0.72*(pi/(row.length-1));const[x,y]=P(u,v);const sc=wv(v)/VW;
        const isP=!!player&&pl.name===player.name;const js=Math.round((pc?40:36)*(0.7+0.3*sc)*(pc?1:1.05));
        const d=(lato*160+(n-1-ri)*80+pi*30-da);
        giocatori.push(<div key={lato+"-"+ri+"-"+pi} data-cpm={isP?"eroe339":undefined} className={anima?"cpm-m3838":undefined} style={{position:"absolute",left:(x/VW*100)+"%",top:(y/VH*100)+"%",transform:"translate(-50%,-100%)",animationDelay:d+"ms",zIndex:Math.round(y),display:"flex",flexDirection:"column",alignItems:"center",pointerEvents:"none"}}>
          {isP&&<span aria-hidden="true" style={{position:"absolute",left:"50%",bottom:-14,width:js*2.6,height:js*0.9,transform:"translateX(-50%)",borderRadius:"50%",background:"radial-gradient(closest-side,rgba(253,214,99,.85),rgba(253,214,99,.25) 60%,transparent)",animation:mov?"cpmFaro3838 2.2s ease-in-out infinite":"none"}}/>}
          {isP&&<span aria-hidden="true" style={{position:"absolute",left:"50%",bottom:0,width:2,height:9999,maxHeight:"40vh",transform:"translate(-50%,0) translateY(-100%)",background:"linear-gradient(0deg,rgba(253,230,138,.5),transparent)",filter:"blur(2px)"}}/>}
          <JerseyIcon color={kit} number={pl.num} name={pl.name} isPlayer={isP} divisa339={true} size={js} labelW={pc?96:Math.max(58,Math.round(70*sc))} pattern={kitPatternFor(team,false,kit)} color2={team&&team.c2}/>
        </div>);});});};
    metti(loro.rows,loro.team,loro.kit,false,1);metti(nostri.rows,nostri.team,nostri.kit,true,0);
    const testata=(<div style={{position:"relative",zIndex:4,display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"center",gap:SP.sm,padding:pc?`60px ${SP.xxl}px ${SP.sm}px`:`56px ${SP.md}px ${SP.sm}px`}}>
      <div style={{display:"flex",alignItems:"center",gap:SP.sm,minWidth:0}}><TeamBadge team={homeTeam} size={pc?56:40}/><NomeSquadra182 as="span" team={homeTeam} style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?FS.h:FS.subhead,color:TINTE.testo,textTransform:"uppercase",minWidth:0,textShadow:"0 2px 8px rgba(0,0,0,.8)"}}/></div>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}><span style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?FS.display:FS.h,color:TINTE.oro,letterSpacing:2,textShadow:"0 0 18px rgba(253,214,99,.6)"}}>VS</span></div>
      <div style={{display:"flex",alignItems:"center",gap:SP.sm,minWidth:0,justifyContent:"flex-end"}}><NomeSquadra182 as="span" team={awayTeam} style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?FS.h:FS.subhead,color:TINTE.testo,textTransform:"uppercase",textAlign:"right",minWidth:0,textShadow:"0 2px 8px rgba(0,0,0,.8)"}}/><TeamBadge team={awayTeam} size={pc?56:40}/></div>
      <div style={{gridColumn:"1 / -1",textAlign:"center",fontSize:FS.small,fontWeight:FW.bold,color:"rgba(255,255,255,0.72)",textTransform:"uppercase",letterSpacing:1}}>{sub}</div></div>);
    return(<div data-cpm="formazioni23" data-bozza3838="a" style={{width:"100%",maxWidth:pc?1180:640,margin:"0 auto"}}><style>{_CSS3838}</style>
      <div style={{position:"relative",overflow:"hidden",borderRadius:RAD.md,background:"radial-gradient(140% 60% at 50% 0%,#16203a 0%,#070a14 60%)",boxShadow:"0 20px 60px rgba(0,0,0,.6)"}}>
        {indietro}
        {/* tribune: due curve di tifo nei colori dei club, luci dei telefoni */}
        <div aria-hidden="true" style={{position:"absolute",left:0,right:0,top:0,height:pc?"34%":"22%",background:`linear-gradient(90deg,${_rgba3838(cH,0.55)},transparent 45%,transparent 55%,${_rgba3838(cA,0.55)}),radial-gradient(circle at 20% 40%,rgba(255,255,255,.5) 0 1px,transparent 1.5px) 0 0/9px 7px,radial-gradient(circle at 60% 70%,rgba(255,255,255,.28) 0 1px,transparent 1.5px) 0 0/13px 9px,linear-gradient(180deg,#0d1220,#151c30)`,maskImage:"linear-gradient(180deg,#000 55%,transparent)",WebkitMaskImage:"linear-gradient(180deg,#000 55%,transparent)"}}/>
        {/* riflettori */}
        {[["-6%",cH,"rotate(24deg)"],["106%",cA,"rotate(-24deg)"]].map(([l,c,r],i)=>(<div key={i} aria-hidden="true" className="cpm-a3838" style={{position:"absolute",top:"-20%",left:l,width:"55%",height:"140%",transform:"translateX(-50%) "+r,transformOrigin:"50% 0",background:`linear-gradient(180deg,rgba(255,255,255,.30),${_rgba3838(c,0.10)} 45%,transparent 75%)`,clipPath:"polygon(46% 0,54% 0,100% 100%,0 100%)",mixBlendMode:"screen",animation:mov?`cpmRaggio3838 ${3+i}s ease-in-out infinite`:"none",pointerEvents:"none",zIndex:3}}/>))}
        {testata}
        <div style={{position:"relative",zIndex:2,width:"100%",aspectRatio:VW+" / "+VH,marginTop:pc?-24:0}}>
          <svg viewBox={`0 0 ${VW} ${VH}`} width="100%" height="100%" style={{position:"absolute",inset:0}} aria-hidden="true">
            <defs><radialGradient id="ne3838" cx="50%" cy="60%" r="70%"><stop offset="55%" stopColor="#000" stopOpacity="0"/><stop offset="100%" stopColor="#000" stopOpacity=".55"/></radialGradient></defs>
            <polygon points={rett(-0.04,1.04,-0.02,1.02)} fill="#1d4f22"/>
            {strisce}
            <polygon points={rett(0,1,0,1)} {...ln}/>
            <polyline points={poly([P(0,0.5),P(1,0.5)])} {...ln}/>
            <polyline points={cerchio(0.5,0.5,0.09)} {...ln}/>
            <polygon points={rett(0.2,0.8,0,0.16)} {...ln}/><polygon points={rett(0.36,0.64,0,0.055)} {...ln}/>
            <polygon points={rett(0.2,0.8,0.84,1)} {...ln}/><polygon points={rett(0.36,0.64,0.945,1)} {...ln}/>
            <polyline points={cerchio(0.5,0.16,0.07,20,160)} {...ln}/><polyline points={cerchio(0.5,0.84,0.07,200,340)} {...ln}/>
            <polygon points={rett(0.44,0.56,-0.012,0)} fill="rgba(255,255,255,.75)"/><polygon points={rett(0.44,0.56,1,1.012)} fill="rgba(255,255,255,.75)"/>
            <polygon points={rett(-0.04,1.04,-0.02,1.02)} fill="url(#ne3838)"/>
          </svg>
          {giocatori}
        </div>
      </div>
      {tasti}
    </div>);
  }
  /* ===================== BOZZA B — LA GRANDE SFIDA ===================== */
  const tutti=r=>r.flat();
  const rivale=(()=>{const r=loro.rows[0];return(r&&r[0])||null;})();/* la rosa non porta una valutazione: si mostra il loro attaccante, detto per quello che e' */
  const io=player?(tutti(nostri.rows).find(p=>p.name===player.name)||(panca?{name:player.name,num:player.jerseyNum||""}:null)):null;
  const [vista,setVista]=React.useState(0);
  /* [Antonio 30/12 03:32 «Le formazioni più televisive»] REGIA: sigla della squadra col modulo, poi i reparti dal portiere
     all'attacco, il tuo giocatore per ultimo e piu' grande, il mister; poi l'altra squadra. ~10 s, saltabile in ogni momento
     (tasto o tocco sul campo), alla fine resta la schermata ferma. Niente regia con «riduci animazioni»; sul banco solo con
     window.__CPM_REGIA3838 (i controlli guardano la schermata ferma). Rosso __CPM_NO_G3838R. */
  const _regiaOk=mov&&!(typeof window!=="undefined"&&window.__CPM_NO_G3838R)&&(!_CPM_TEST||(typeof window!=="undefined"&&window.__CPM_REGIA3838));
  const _seq3838=React.useMemo(()=>{const Q=[{si:0,f:"sfida",ms:_L3952?2100:1800}];[0,1].forEach(si=>{const side=si===0?nostri:loro;const n=side.rows.length;Q.push({si,f:"titolo",ms:_R3983?1300:_L3952?1100:800});
      for(let r=n-1;r>=0;r--)Q.push({si,f:"reparto",ri:r,n,ms:_R3983?1200+320*((side.rows[r]||[]).length||1):_L3952?800+150*((side.rows[r]||[]).length||1):500+110*((side.rows[r]||[]).length||1)});
      if(si===0&&player&&side.rows.some(row=>row.some(q=>q.name===player.name)))Q.push({si,f:"eroe",ms:_R3983?2200:_L3952?1700:1300});
      Q.push({si,f:"mister",ms:_R3983?1600:_L3952?1400:1000});});return Q;},[]);
  const [passo,setPasso]=React.useState(_regiaOk?0:-1);
  /* [giro 3838] i passi della sigla stanno sull'OROLOGIO (tempo dall'inizio), non in catena: su un telefono lento un ritardo non si
     somma al successivo e, se si e' indietro, si salta avanti (misura del thread del 3D: con CPU x4 la catena andava da 11 a 17 s). */
  const _t0R3838=React.useRef(0);
  React.useEffect(()=>{if(passo<0)return;if(passo>=_seq3838.length){setPasso(-1);setVista(0);return;}
    const ora=(typeof performance!=="undefined"?performance.now():Date.now());if(!_t0R3838.current)_t0R3838.current=ora;const tr=ora-_t0R3838.current;
    let fine=0,dove=_seq3838.length;for(let i=0;i<_seq3838.length;i++){fine+=_seq3838[i].ms;if(fine>tr){dove=i;break;}}
    /* [giro 3983 · Antonio 31/12 00:15 «il portiere avversario non e' stato mostrato, era in background rispetto al nome della sua squadra»]
       sul telefono lento la sigla in ritardo SALTAVA i passi (dal titolo «Gli avversari» dritto alla difesa: il portiere non compariva mai).
       Ora nessun passo si salta: chi e' in ritardo recupera accorciando i passi (mai sotto il 55%). Rosso __CPM_NO_G3983 = salto di prima */
    const _N3983=typeof window!=="undefined"&&window.__CPM_NO_G3983;
    if(_N3983&&dove>passo&&!(typeof window!=="undefined"&&window.__CPM_NO_G3838C)){setPasso(dove);return;}
    try{if(typeof window!=="undefined"){const W=window.__CPM_PASSI3983||(window.__CPM_PASSI3983=[]);if(passo===0)W.length=0;const q=_seq3838[passo];W.push({f:q.f,si:q.si,ri:q.ri,n:q.n,t:Math.round(tr)});}}catch(_e){}
    let fp=0;for(let i=0;i<=passo;i++)fp+=_seq3838[i].ms;const resta=window.__CPM_NO_G3838C?_seq3838[passo].ms:Math.max(_N3983?30:Math.round(_seq3838[passo].ms*.55),fp-tr);
    const P=_seq3838[passo];setVista(P.si);let t2=0;
    const pronti=()=>{const el=_pre3838.current;if(!el)return true;const im=el.querySelectorAll("img");if(!im.length)return false;for(const i of im)if(!(i.complete&&i.naturalWidth>0))return false;return true;};
    const avanti=(att)=>{if(document.hidden&&_g4193()){const n0=performance.now();t2=setTimeout(()=>{_t0R3838.current+=performance.now()-n0;avanti(att);},250);return;}/* [giro 4193 · PO-4420] app nascosta: la sigla aspetta */const Q=_seq3838[passo+1];if(Q&&Q.f==="reparto"&&P.f!=="reparto"&&att<1500&&!window.__CPM_NO_G3838F&&!pronti()){_t0R3838.current+=100;t2=setTimeout(()=>avanti(att+100),100);return;}setPasso(x=>x<0?x:x+1);};
    const t=setTimeout(()=>avanti(0),resta);return()=>{clearTimeout(t);clearTimeout(t2);};},[passo]);
  const regia=passo>=0&&passo<_seq3838.length?_seq3838[passo]:null;
  /* [giro 3838b · foto di Antonio da PC 1605x938] su una finestra bassa la pagina deve stare tutta nello schermo: testata e duello compatti,
     il campo prende l'altezza che resta sopra i tasti (misurata dopo il disegno). Rosso __CPM_NO_G3839 = com'era (campo coperto dai tasti). */
  const _bassa3839=pc&&_S3839&&(((typeof window!=="undefined"&&window.innerHeight)||900)<1150);
  const [_hc3839,_setHc3839]=React.useState(0);const _rc3839=React.useRef(null);
  React.useLayoutEffect(()=>{if(!_bassa3839)return;const mis=()=>{try{const el=_rc3839.current;if(!el)return;let sc=el.parentElement;while(sc&&!(/auto|scroll/.test(getComputedStyle(sc).overflowY)))sc=sc.parentElement;
      const T=document.querySelector('[data-tasti3838]');const top0=sc?sc.getBoundingClientRect().top:0,hv=sc?sc.clientHeight:innerHeight,st=sc?sc.scrollTop:0;
      const cs=sc?getComputedStyle(sc):null;const pb=cs?parseFloat(cs.paddingBottom)||0:0;
      const C=el.querySelector('[data-vero3838]');if(!C)return;const ht=T?T.getBoundingClientRect().height:60;
      /* quanto manca (o avanza) perche' fine del campo + aria + tasti arrivino esattamente in fondo allo schermo visibile */
      const top=el.getBoundingClientRect().top-top0+st,extra=el.getBoundingClientRect().height-C.getBoundingClientRect().height;
      /* l'altezza che resta fra il duello e i tasti (con l'aria): il campo la prende tutta, mai sotto i 440 px di prima (sotto i volti si coprono: su una finestra cosi' bassa si scorre) */
      const h=Math.max(440,Math.floor(hv-pb-top-extra-SP.lg-ht-2));_setHc3839(o=>Math.abs(o-h)>3?h:o);}catch(_e){}};
    mis();addEventListener('resize',mis);return()=>removeEventListener('resize',mis);},[_bassa3839,!!regia]);
  /* [giro 3838b] mentre la regia e' in onda i lavori 3D di preparazione (teste a fette, src/16) aspettano: sul telefono lento facevano fermi di 0,15-0,25 s */
  React.useEffect(()=>{if(!regia||!_S3839)return;try{window.__CPM_INONDA3839=Date.now();}catch(_e){}return()=>{try{window.__CPM_INONDA3839=0;}catch(_e){}};},[!!regia]);
  /* [giro 4193 · PO-4420] il terzo tocco di un triplo tocco sul «Salta» dell'arrivo cadeva sul «Salta» della sigla, appena comparso nello stesso punto: la sigla spariva senza essersi vista */
  const _nata4193=React.useRef(null);React.useLayoutEffect(()=>vista2985(_nata4193),[]);
  const saltaRegia=(e)=>{if(_g4193()&&tocco2985(e,_nata4193.current))return;setPasso(-1);setVista(0);};
  /* chi si vede sul campo durante la regia: la squadra gia' presentata tutta, quella in scena fino al reparto in onda */
  const visto=(si,ri,isP)=>{if(!regia)return true;if(regia.f==="sfida")return false;if(si<regia.si)return true;if(si>regia.si)return false;
    if(regia.f==="titolo")return false;if(regia.f==="reparto")return ri>=regia.ri&&!isP;if(regia.f==="eroe")return !isP;return true;};
  const _misterDi=(side)=>{try{if(side===nostri){const m=(typeof misterInPartita==="function")?misterInPartita(player,(side.team&&side.team.lg==="Nazionale")?"national":"career"):null;if(m&&m.name)return m.name;}
    const c=(typeof coachDiClub23==="function")?coachDiClub23(side.team,player&&player.season,player):null;return c&&c.name;}catch(_e){return null;}};
  const st=player?[[player.goals||0,"gol"],[player.assists||0,"assist"],[player.matches||0,"presenze"]]:[];
  const scheda=(pl,tipoF,team,kit,titolo,righe,dx)=>pl&&(<div className={anima?"cpm-a3838":undefined} style={{flex:1,minWidth:0,display:"flex",flexDirection:dx?"row-reverse":"row",alignItems:"center",gap:SP.md,padding:_bassa3839?SP.sm:SP.md,borderRadius:RAD.md,background:`linear-gradient(${dx?"270deg":"90deg"},${_rgba3838((team&&team.c)||"#334155",0.45)},rgba(5,7,15,0.4))`,border:"1px solid rgba(255,255,255,0.12)",animation:anima?`${dx?"cpmDx3838":"cpmSx3838"} .5s ease-out ${300-da}ms backwards`:"none"}}>
    {(()=>{try{return <Figurina tipo={tipoF} chiave={pl.name} data-nf={pl.name} volto4043="giocatore" larg={pc?120:72} {...(pc&&_S3839?{fascia3839:18}:{})}/* [giro 3838b] su PC la fascia KORWARD alta 18 px: a 14 la scritta toccava la foto */ /* a 96 px la fascia alta della cornice era piu bassa della scritta KORWARD, tagliata */ />;}catch(_e){return null;}})()}
    <div style={{minWidth:0,textAlign:dx?"right":"left"}}>
      <div style={{fontSize:FS.caption,fontWeight:FW.bold,color:tipoF!=="giocatore"?"rgba(255,255,255,0.7)":TINTE.oro,textTransform:"uppercase",letterSpacing:1}}>{titolo}</div>
      <div style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?FS.display:FS.h,lineHeight:1,color:TINTE.testo,textTransform:"uppercase",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}><span style={{color:_num3838(kit,team)}}>{pl.num} </span>{_cogn3838(pl.name)}</div>
      <div style={{display:"flex",gap:SP.md,marginTop:4,justifyContent:dx?"flex-end":"flex-start",flexWrap:"wrap"}}>{righe.map(([n,t],i)=>(<span key={i} style={{fontSize:FS.small,color:"rgba(255,255,255,0.75)"}}><b className="cpm-num" style={{fontFamily:FONT_TV,fontSize:FS.subhead,color:TINTE.testo}}>{n}</b> {t}</span>))}</div>
    </div></div>);
  const _r3838=String(round||"");const grande=(/(^|[·\s])(semi)?finale(\s|$)/i.test(_r3838)&&!/di finale/i.test(_r3838))||!!_dby3838||(homeTeam&&homeTeam.lg==="Nazionale")||(awayTeam&&awayTeam.lg==="Nazionale");/* finali, derby e Nazionale: cornice d'oro */
  const scontro=(<div data-cpm="scontro3838" style={{position:"relative",overflow:"hidden",borderRadius:RAD.md,boxShadow:grande?"0 0 0 2px rgba(253,214,99,.85),0 0 28px rgba(253,214,99,.35)":"none",padding:pc?(_bassa3839?`${SP.sm}px ${SP.lg}px`:`${SP.xxl}px ${SP.lg}px`):`52px ${SP.md}px ${SP.md}px`,background:`linear-gradient(105deg,${cH} 0 49.6%,#05070f 49.6% 50.4%,${cA} 50.4% 100%)`}}>
    <div aria-hidden="true" style={{position:"absolute",inset:0,background:"radial-gradient(80% 120% at 50% 50%,rgba(5,7,15,.15),rgba(5,7,15,.75))"}}/>
    {indietro}
    <div style={{position:"relative",display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"center",gap:SP.sm}}>
      <div className={anima?"cpm-a3838":undefined} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:SP.sm,minWidth:0,animation:anima?`cpmSx3838 .5s cubic-bezier(.2,.9,.3,1.2) ${-da}ms backwards`:"none"}}><TeamBadge team={homeTeam} size={pc?(_bassa3839?56:120):60}/><NomeSquadra182 as="span" team={homeTeam} style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?(_bassa3839?FS.h:FS.displayLg):FS.title,lineHeight:1,color:TINTE.testo,textTransform:"uppercase",textAlign:"center",textShadow:"0 3px 12px rgba(0,0,0,.7)",maxWidth:"100%"}}/></div>
      <span className={anima?"cpm-a3838":undefined} style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?(_bassa3839?FS.display:FS.hero):FS.displayLg,color:TINTE.testo,textShadow:"0 0 24px rgba(255,255,255,.55),0 4px 10px rgba(0,0,0,.8)",animation:anima?`cpmVs3838 .55s ease-out ${250-da}ms backwards`:"none"}}>VS</span>
      <div className={anima?"cpm-a3838":undefined} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:SP.sm,minWidth:0,animation:anima?`cpmDx3838 .5s cubic-bezier(.2,.9,.3,1.2) ${-da}ms backwards`:"none"}}><TeamBadge team={awayTeam} size={pc?(_bassa3839?56:120):60}/><NomeSquadra182 as="span" team={awayTeam} style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?(_bassa3839?FS.h:FS.displayLg):FS.title,lineHeight:1,color:TINTE.testo,textTransform:"uppercase",textAlign:"center",textShadow:"0 3px 12px rgba(0,0,0,.7)",maxWidth:"100%"}}/></div>
    </div>
    <div style={{position:"relative",textAlign:"center",marginTop:_bassa3839?SP.xs:SP.md,fontSize:FS.small,fontWeight:FW.bold,color:"rgba(255,255,255,0.85)",textTransform:"uppercase",letterSpacing:1}}>{sub}</div>
  </div>);
  const mini=(pl,tipoF,team,kit,titolo,righe,dx)=>pl&&(<div className={anima?"cpm-a3838":undefined} style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",alignItems:dx?"flex-end":"flex-start",gap:4,animation:anima?`${dx?"cpmDx3838":"cpmSx3838"} .5s ease-out ${300-da}ms backwards`:"none"}}>
    <div style={{display:"flex",flexDirection:dx?"row-reverse":"row",alignItems:"center",gap:SP.sm,minWidth:0,maxWidth:"100%"}}>
      {(()=>{try{return <Figurina tipo={tipoF} chiave={pl.name} data-nf={pl.name} volto4043="giocatore" larg={52}/>;}catch(_e){return null;}})()}
      <div style={{minWidth:0,textAlign:dx?"right":"left"}}><div style={{fontSize:FS.caption,fontWeight:FW.bold,color:tipoF!=="giocatore"?"rgba(255,255,255,0.7)":TINTE.oro,textTransform:"uppercase",letterSpacing:.5}}>{titolo}</div>
        <div className="cpm-num" style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.title,color:_num3838(kit,team),lineHeight:1}}>{pl.num}</div></div></div>
    <div style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.subhead,lineHeight:1.1,color:TINTE.testo,textTransform:"uppercase",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",maxWidth:"100%"}}>{_cogn3838(pl.name)}</div>
    {righe.length>0&&<div style={{display:"flex",gap:SP.sm,flexWrap:"wrap"}}>{righe.map(([n,t],i)=>(<span key={i} style={{fontSize:FS.caption,color:"rgba(255,255,255,0.75)"}}><b className="cpm-num" style={{fontFamily:FONT_TV,fontSize:FS.bodyLg,color:TINTE.testo}}>{n}</b> {t}</span>))}</div>}
  </div>);
  const duelloTel=(<div data-cpm="duello3838" data-dx3838={_dx3838?"1":"0"} style={{display:"flex",flexDirection:_dx3838?"row-reverse":"row",gap:SP.sm,alignItems:"flex-start",padding:SP.md,borderRadius:RAD.md,background:`linear-gradient(${_dx3838?270:90}deg,${_rgba3838((nostri.team&&nostri.team.c)||"#334155",0.40)},rgba(5,7,15,0.5) 50%,${_rgba3838((loro.team&&loro.team.c)||"#334155",0.40)})`,border:"1px solid rgba(255,255,255,0.12)"}}>
    {mini(io,"giocatore",nostri.team,nostri.kit,panca?"Tu · panchina":"Tu",st,_dx3838)}
    <span aria-hidden="true" style={{alignSelf:"center",fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.title,color:TINTE.oro}}>VS</span>
    {mini(rivale,"avversario",loro.team,loro.kit,"Il loro attaccante",[],!_dx3838)}</div>);
  const duello=!pc?duelloTel:(<div data-cpm="duello3838" data-dx3838={_dx3838?"1":"0"} style={{display:"flex",flexDirection:pc?(_dx3838?"row-reverse":"row"):"column",gap:SP.sm,alignItems:"stretch"}}>
    {scheda(io,"giocatore",nostri.team,nostri.kit,panca?"Tu · in panchina":"Tu, stagione",st,_dx3838)}
    
    {scheda(rivale,"avversario",loro.team,loro.kit,"Il loro attaccante",[],!_dx3838)}
  </div>);
  const schede=[nostri,loro];
  /* [Antonio 30/12 03:30 «Puoi fare di meglio, non sembra una formazione»] gli undici SCHIERATI sul campo col loro modulo, in
     prospettiva (la proiezione della bozza A): telefono = una squadra per volta a tutto campo, PC = le due meta' una di fronte
     all'altra. Linee del modulo, modulo scritto, l'eroe in oro, entrata reparto per reparto. */
  const modulo3838=rows=>rows.slice(0,-1).map(r=>r.length).reverse().join("-");
  const _pr3838=(v,top,bot,k)=>top+(bot-top)*(v/(1+k-k*v));/* v 0 lontano .. 1 vicino */
  const gettone=(pl,side,tipoF,X,Y,sc,ri,key,si,rr,fx,aw,tondo)=>{const isP=!!player&&pl.name===player.name;if(!visto(si,rr,isP))return null;const fz=fx||Math.round((pc?46:40)*sc);const ent=anima||!!regia;
    return(<div key={key} data-g3838="1" data-cpm={isP?"eroe339":undefined} style={{position:"absolute",left:X+"%",top:Y+"%",transform:tondo?`translate(-50%,${-Math.round(fz/2+2)}px)`:"translate(-50%,-78%)",zIndex:Math.round(Y*10)+(isP?500:0),width:aw?Math.round(aw):fx?Math.max(62,Math.round(fx*1.55)):(pc?96:Math.round(74*sc+6)),pointerEvents:"none"}}>
      <div className={ent?"cpm-a3838":undefined} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,animation:ent?(regia?`${_L3952?"cpmMorbido3952 .8s cubic-bezier(.25,.8,.25,1)":"cpmCala3838 .55s cubic-bezier(.2,1.5,.35,1)"} ${(key.length%5)*(_L3952?70:45)}ms backwards`:`cpmSu3838 .45s ease-out ${180+ri*150-da}ms backwards`):"none"}}>
        <div style={{position:"relative",borderRadius:tondo&&_F3983?"50%":RAD.sm,boxShadow:isP?"0 0 0 2px "+TINTE.oro+",0 0 18px 4px rgba(253,214,99,.55)":"0 3px 8px rgba(0,0,0,.55)"}}>
          {tondo?<div data-tondo3838="1" style={{width:fz,height:fz,borderRadius:"50%",overflow:"hidden",position:"relative",background:"#cbd5e1",boxShadow:"0 0 0 2px "+(isP?TINTE.oro:side.kit)}}>
              {/* [giro 3838] sul telefono il volto e' un tondo come nelle grafiche TV: la foto della figurina piccola (sotto i 52 px e' tutta foto), tagliata sul viso */}
              {_F3983&&fz>50?<div style={{position:"absolute",left:0,top:-Math.round(fz*0.08),width:50,transform:`scale(${(fz/50).toFixed(3)})`,transformOrigin:"0 0"}}>{(()=>{try{return <Figurina tipo={tipoF} chiave={pl.name} data-nf={pl.name} volto4043="giocatore" larg={50}/>;}catch(_e){return null;}})()}</div>
                :<div style={{position:"absolute",left:0,top:-Math.round(fz*0.08)}}>{(()=>{try{return <Figurina tipo={tipoF} chiave={pl.name} data-nf={pl.name} volto4043="giocatore" larg={fz}/>;}catch(_e){return null;}})()}</div>}</div>
            :(()=>{try{return <Figurina tipo={tipoF} chiave={pl.name} data-nf={pl.name} volto4043="giocatore" larg={fz}/>;}catch(_e){return null;}})()}
          <span className="cpm-num" style={{position:"absolute",zIndex:3,left:-7,...(fx?{top:-5}:{bottom:-5}),minWidth:20,padding:"0 4px",borderRadius:RAD.xs,background:"rgba(5,8,16,.92)",border:"1px solid "+side.kit,color:_num3838(side.kit,side.team),fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.caption,lineHeight:"16px",textAlign:"center",textShadow:"0 1px 2px rgba(0,0,0,.7)"}}>{pl.num}</span></div>
        {(()=>{const nm=String(_cogn3838(pl.name)||"").toUpperCase();const wa=aw||(fx?Math.max(62,fx*1.55):(pc?96:Math.round(74*sc+6)));
          /* [giro 3838] il cognome non diventa «SETTECE…»: se non ci sta si stringe in larghezza (mai sotto il 60%) */
          const tw=(typeof _largTesto23==="function")?_largTesto23(nm,FS.caption,FW.black)+12:0;const sx=fx&&tw>wa&&!(typeof window!=="undefined"&&window.__CPM_NO_G3838L)?Math.max(0.6,wa/tw):1;
          return(<span data-nome3838="1" data-oro4158={stretto4158&&noti4158.has(pl.name)?"1":undefined} style={{...(fx?{position:"relative",zIndex:4,marginTop:window.__CPM_NO_G3838S?(fx<34?-14:-11):3,boxShadow:"0 1px 4px rgba(0,0,0,.5)"}:{}),...(sx<1?{display:"inline-block",transform:`scaleX(${sx.toFixed(3)})`,transformOrigin:"center"}:{maxWidth:"100%",overflow:"hidden",textOverflow:"ellipsis"}),padding:"1px 5px",borderRadius:RAD.xs,background:isP?"rgba(253,214,99,.92)":"rgba(5,8,16,.78)",color:isP?"#1a1405":stretto4158&&noti4158.has(pl.name)?TINTE.oro:TINTE.testo,fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.caption,textTransform:"uppercase",whiteSpace:"nowrap",lineHeight:1.25}}>{nm}</span>);})()}
        {(()=>{const q=!stretto4158&&sigla4158(pl);return q&&<span data-club4158={q.noto?"noto":"1"} title={q.dice} aria-label={q.dice} style={{...(tondo&&side.rows[side.rows.length-1].includes(pl)?{position:"absolute",left:`calc(50% + ${Math.round(fz/2)+8}px)`,top:Math.round(fz/2-7)}/* il portiere sta sul bordo basso del campo: il club va di fianco al volto */:{position:"relative",marginTop:-2}),zIndex:4,fontFamily:FONT_TV,fontWeight:FW.bold,fontSize:FS.caption,lineHeight:1.05,color:q.noto?TINTE.oro:"rgba(255,255,255,.88)",textShadow:"0 1px 2px #000,0 0 3px #000",whiteSpace:"nowrap"}}>{q.t}</span>;})()}</div></div>);};
  const chipModulo=(side,stile)=>(<div style={{position:"absolute",zIndex:900,display:"flex",alignItems:"center",gap:6,padding:"4px 10px 4px 4px",borderRadius:RAD.pill||999,background:"rgba(5,8,16,.78)",border:"1px solid rgba(255,255,255,.18)",...stile}}><TeamBadge team={side.team} size={22}/><span style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.subhead,color:TINTE.testo,letterSpacing:.5}}>{modulo3838(side.rows)}</span></div>);
  const prato=(c1)=>({background:`repeating-linear-gradient(${pc?"90deg":"0deg"},rgba(255,255,255,.045) 0 ${pc?"6.25%":"8.33%"},transparent ${pc?"6.25%":"8.33%"} ${pc?"12.5%":"16.66%"}),radial-gradient(ellipse at 50% 0%,${_rgba3838(c1||"#1e7a3a",0.35)},transparent 60%),linear-gradient(180deg,#14532d,#166534 55%,#15803d)`});
  /* telefono: una squadra in verticale, attacco in alto (lontano), portiere in basso (vicino) */
  const campoTel=(side,tipoF,pieno)=>{const VW=100,VH=100,k=.55,top=6,bot=92;const n=side.rows.length;const L=[];
    const W=v=>62+36*v;/* larghezza del prato alla profondita' v, in % */
    const vw=(typeof window!=="undefined"&&window.innerWidth)||384;
    side.rows.forEach((row,ri)=>{const v=n>1?0.17+0.77*ri/(n-1):0.5;const Y=_pr3838(v,top,bot,k);const sc=0.82+0.22*v;
      /* a tutto schermo (regia) i volti prendono la larghezza della riga: reparto da 3 a 5 senza sovrapporsi */
      const nr=row.length,lw=pieno?Math.min(96,W(v)+8):W(v)*(nr>=4?1:0.82);const fx=pieno?Math.round(Math.max(44,Math.min(78,0.62*vw*lw/100/Math.max(nr,2.4))*(0.9+0.12*v))):0;
      row.forEach((pl,pi)=>{const u=pieno?(nr>1?(pi+0.5)/nr:0.5):(pi+1)/(nr+1);const X=50+(u-0.5)*lw;L.push(gettone(pl,side,tipoF,X,Y,sc,n-1-ri,ri+"-"+pi,side===nostri?0:1,ri,fx));});});
    const P=(v,x)=>[50+(x-0.5)*W(v),_pr3838(v,top-2,bot+4,k)];const poly=pts=>pts.map(([v,x])=>P(v,x).join(",")).join(" ");
    return(<div data-cpm="campo3838" onClick={regia?saltaRegia:undefined} style={{position:"relative",width:"100%",...(pieno?{height:"100%"}:{aspectRatio:"10/12.5",maxHeight:"70vh"}),borderRadius:RAD.md,overflow:"hidden",background:"#0a1a10"}}>
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
        <defs><linearGradient id="pr3838t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14532d"/><stop offset="1" stopColor="#16803d"/></linearGradient></defs>
        <polygon points={poly([[0,0],[0,1],[1,1],[1,0]])} fill="url(#pr3838t)"/>
        {[0,1,2,3,4,5,6,7,8,9].map(i=>i%2?null:<polygon key={i} points={poly([[i/10,0],[i/10,1],[(i+1)/10,1],[(i+1)/10,0]])} fill="rgba(255,255,255,.05)"/>)}
        <g fill="none" stroke="rgba(255,255,255,.55)" strokeWidth=".45" vectorEffect="non-scaling-stroke">
          <polygon points={poly([[0,0.02],[0,0.98],[1,0.98],[1,0.02]])}/>
          <polygon points={poly([[0.80,0.22],[0.80,0.78],[1,0.78],[1,0.22]])}/>
          <polygon points={poly([[0.93,0.37],[0.93,0.63],[1,0.63],[1,0.37]])}/>
          <polyline points={poly([[0.02,0.02],[0.02,0.98]])}/>
        </g></svg>
      <div aria-hidden="true" style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% -10%,${_rgba3838((side.team&&side.team.c)||"#ffffff",0.30)},transparent 55%),radial-gradient(ellipse at 50% 120%,rgba(0,0,0,.55),transparent 60%)`}}/>
      {chipModulo(side,{left:8,top:8})}
      {pieno&&luci}{L}{pieno&&sovra()}{pieno&&tastoSalta}</div>);};
  /* PC: le due meta' una di fronte all'altra, in orizzontale con un po' di prospettiva (il lato lontano e' piu' stretto) */
  const campoPc=(pieno)=>{const k=.3,top=9,bot=93;const L=[];
    const XS=(x,v)=>50+(x-50)*(0.80+0.20*v);
    [nostri,loro].forEach((side,si)=>{const n=side.rows.length;const tipoF=si===0?"giocatore":"avversario";
      side.rows.forEach((row,ri)=>{const prof=n>1?(n-1-ri)/(n-1):0;/* 0 portiere .. 1 attacco */const x=si===0?6+36*prof:94-36*prof;
        row.forEach((pl,pi)=>{const v=(pi+1)/(row.length+1);const Y=_pr3838(v,top,bot,k);const vh=(typeof window!=="undefined"&&window.innerHeight)||900;const fx=pieno?Math.round(Math.min(74,0.5*(bot-top)/100*vh/(row.length+1))*(0.88+0.16*v)):0;L.push(gettone(pl,side,tipoF,XS(x,v),Y,(row.length>=5?0.74:0.86)+0.18*v,n-1-ri,si+"-"+ri+"-"+pi,si,ri,fx));});});});
    const P=(x,v)=>[XS(x,v),_pr3838(v,top-6,bot+3,k)];const poly=pts=>pts.map(([x,v])=>P(x,v).join(",")).join(" ");
    return(<div data-cpm="campo3838" onClick={regia?saltaRegia:undefined} style={{position:"relative",width:"100%",height:pieno?"100%":"clamp(460px,calc(100vh - 500px),680px)",borderRadius:RAD.md,overflow:"hidden",isolation:window.__CPM_NO_G3838T?undefined:"isolate",background:"#0a1a10",border:"1px solid rgba(255,255,255,.12)"}}>
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
        <defs><linearGradient id="pr3838p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14532d"/><stop offset="1" stopColor="#16803d"/></linearGradient></defs>
        <polygon points={poly([[0,0],[100,0],[100,1],[0,1]])} fill="url(#pr3838p)"/>
        {Array.from({length:16},(_,i)=>i%2?null:<polygon key={i} points={poly([[i*6.25,0],[(i+1)*6.25,0],[(i+1)*6.25,1],[i*6.25,1]])} fill="rgba(255,255,255,.05)"/>)}
        <polygon points={poly([[0,0],[50,0],[50,1],[0,1]])} fill={_rgba3838((nostri.team&&nostri.team.c)||"#ffffff",0.10)}/>
        <polygon points={poly([[50,0],[100,0],[100,1],[50,1]])} fill={_rgba3838((loro.team&&loro.team.c)||"#ffffff",0.10)}/>
        <g fill="none" stroke="rgba(255,255,255,.55)" strokeWidth=".45" vectorEffect="non-scaling-stroke">
          <polygon points={poly([[1,0.03],[99,0.03],[99,0.97],[1,0.97]])}/>
          <polyline points={poly([[50,0.03],[50,0.97]])}/>
          <polygon points={poly([[1,0.24],[15,0.24],[15,0.76],[1,0.76]])}/><polygon points={poly([[99,0.24],[85,0.24],[85,0.76],[99,0.76]])}/>
          <polygon points={poly([[1,0.38],[5.5,0.38],[5.5,0.62],[1,0.62]])}/><polygon points={poly([[99,0.38],[94.5,0.38],[94.5,0.62],[99,0.62]])}/>
          <polygon points={Array.from({length:24},(_,i)=>{const a=i/24*Math.PI*2;return P(50+8*Math.cos(a),0.5+0.17*Math.sin(a)).join(",");}).join(" ")}/>
        </g></svg>
      <div aria-hidden="true" style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% -20%,rgba(255,255,255,.14),transparent 55%),radial-gradient(ellipse at 50% 130%,rgba(0,0,0,.5),transparent 60%)"}}/>
      {chipModulo(nostri,{left:10,top:10})}{!regia&&chipModulo(loro,{right:10,top:10,flexDirection:"row-reverse",padding:"4px 4px 4px 10px"})}
      {pieno&&luci}{L}{pieno&&sovra()}{pieno&&tastoSalta}</div>);};
  const _REP3838=(side,ri)=>{const n=side.rows.length;return ri===n-1?"Portiere":ri===0?"Attacco":ri===n-2?"Difesa":(n>=5&&ri===1)?"Trequarti":(n>=6&&ri===n-3)?"Mediana":"Centrocampo";};
  const sovra=()=>{if(!regia)return null;const side=regia.si===0?nostri:loro;const c1=(side.team&&side.team.c)||"#334155",c2=(side.team&&side.team.c2)||"#ffffff";
    const fascia=(fig,testa,corpo,grande)=>(<div key={passo} className="cpm-a3838" style={{position:"absolute",left:pc?"18%":8,right:pc?"18%":8,bottom:pc?16:10,zIndex:3000,display:"flex",alignItems:"center",gap:SP.md,padding:grande?SP.md:`${SP.sm}px ${SP.md}px`,borderRadius:RAD.md,background:(_N4183&&_chiaro4183(c1))?`linear-gradient(100deg,rgba(14,20,34,.97),rgba(8,12,22,.94) 55%,rgba(5,8,16,.94))`:`linear-gradient(100deg,${_rgba3838(c1,0.96)},${_rgba3838(c1,0.82)} 55%,rgba(5,8,16,.92))`,borderLeft:"6px solid "+((_N4183&&_chiaro4183(c1))?c1:c2),boxShadow:"0 10px 28px rgba(0,0,0,.6)",animation:"cpmSx3838 .32s ease-out backwards"}}>
      {fig}<div style={{minWidth:0,flex:1}}><div style={{fontSize:FS.caption,fontWeight:FW.bold,letterSpacing:1.5,textTransform:"uppercase",color:grande?TINTE.oro:"rgba(255,255,255,.8)"}}>{testa}</div>
      <div style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:grande?(pc?FS.display:FS.h):FS.title,lineHeight:1.05,color:TINTE.testo,textTransform:"uppercase",whiteSpace:grande?"nowrap":"normal",overflow:"hidden",textOverflow:"ellipsis"}}>{corpo}</div></div></div>);
    if(regia.f==="sfida"){const fl=pc?230:Math.min(150,Math.round(((typeof window!=="undefined"&&window.innerWidth)||384)*0.38));
      const fac=(pl,tipoF,team,tit,riga,dx)=>(<div className="cpm-a3838" style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",alignItems:"center",gap:pc?10:6,animation:`${dx?"cpmDx3838":"cpmSx3838"} .5s ease-out backwards`}}>
        <TeamBadge team={team} size={pc?96:52}/>
        <div style={{maxWidth:"100%",fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?FS.h:FS.bodyLg,color:TINTE.testo,textTransform:"uppercase",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",textShadow:"0 2px 8px rgba(0,0,0,.6)"}}>{(team&&(team.n||team.name))||""}</div>
        {pl&&(()=>{try{return <div style={{borderRadius:RAD.md,boxShadow:tipoF!=="giocatore"?"0 8px 28px rgba(0,0,0,.6)":"0 0 0 3px "+TINTE.oro+",0 0 30px 6px rgba(253,214,99,.45)"}}><Figurina tipo={tipoF} chiave={pl.name} data-nf={pl.name} volto4043="giocatore" larg={fl}/></div>;}catch(_e){return null;}})()}
        {pl&&<div style={{maxWidth:"100%",textAlign:"center"}}>
          <div style={{fontSize:FS.caption,fontWeight:FW.bold,letterSpacing:1.5,color:tipoF!=="giocatore"?"rgba(255,255,255,.8)":TINTE.oro,textTransform:"uppercase"}}>{tit}</div>
          <div style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?FS.h:FS.subhead,color:TINTE.testo,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",textTransform:"uppercase"}}>{pl.num!=null?pl.num+" ":""}{_cogn3838(pl.name)}</div>
          {riga&&<div style={{fontSize:pc?FS.body:FS.caption,color:"rgba(255,255,255,.85)"}}>{riga}</div>}</div>}</div>);
      const gS=player?(player.goals||0):0;
      return(<div key={passo} data-regia3838="sfida" style={{position:"absolute",inset:window.__CPM_NO_G3838B?0:(pc?"-30px -40px":"-12px"),zIndex:3000,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:pc?24:12,padding:pc?"24px 40px":"12px 10px",background:`linear-gradient(115deg,${_rgba3838(((_dx3838?loro:nostri).team&&(_dx3838?loro:nostri).team.c)||"#334155",0.94)} 0 49%,rgba(5,8,16,.95) 49% 51%,${_rgba3838(((_dx3838?nostri:loro).team&&(_dx3838?nostri:loro).team.c)||"#334155",0.94)} 51%)`}}>
        {sub&&<div className="cpm-a3838" style={{maxWidth:"100%",padding:"4px 12px",borderRadius:RAD.pill||999,background:"rgba(5,8,16,.7)",border:"1px solid rgba(255,255,255,.18)",fontSize:pc?FS.body:FS.caption,fontWeight:FW.bold,color:TINTE.testo,textAlign:"center",animation:_L3952?"cpmSu3838 .8s cubic-bezier(.25,.8,.25,1) backwards":"cpmSu3838 .45s ease-out backwards"}}>{sub}</div>}
        <div data-dx3838={_dx3838?"1":"0"} style={{width:"100%",maxWidth:pc?1000:undefined,display:"flex",flexDirection:_dx3838?"row-reverse":"row",alignItems:"center",justifyContent:"center",gap:pc?SP.xl||32:SP.sm}}>
          {fac(io,"giocatore",nostri.team,"Tu",gS+(gS===1?" gol":" gol")+" in stagione",_dx3838)}
          <div className="cpm-a3838" style={{flexShrink:0,fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?132:44,color:TINTE.oro,textShadow:"0 4px 20px rgba(0,0,0,.7)",animation:"cpmVs3838 .6s ease-out .15s backwards"}}>VS</div>
          {fac(rivale,"avversario",loro.team,"Il loro attaccante",null,!_dx3838)}</div></div>);}
    if(regia.f==="titolo")return(<div key={passo} data-regia3838="titolo" style={{position:"absolute",inset:window.__CPM_NO_G3838B?0:(pc?"-30px -40px":"-12px"),zIndex:3000,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:SP.sm,background:`linear-gradient(115deg,${_rgba3838(c1,0.92)} 0 48%,${_rgba3838(c2,0.85)} 48% 52%,${_rgba3838(c1,0.92)} 52%)`,animation:window.__CPM_NO_G3838B?"cpmVs3838 .5s ease-out backwards":"none"}}><div className="cpm-a3838" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:SP.sm,width:"100%",animation:window.__CPM_NO_G3838B?"none":"cpmVs3838 .5s ease-out backwards"}}>
      <TeamBadge team={side.team} size={pc?110:84}/><NomeSquadra182 as="div" team={side.team} style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?FS.display:FS.h,color:TINTE.testo,textTransform:"uppercase",textShadow:"0 3px 12px rgba(0,0,0,.6)",maxWidth:"92%",textAlign:"center"}}/>
      <div style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.title,color:TINTE.testo,padding:"2px 14px",borderRadius:999,background:"rgba(5,8,16,.7)",letterSpacing:1}}>{regia.si===0?"La formazione":"Gli avversari"} · {modulo3838(side.rows)}</div></div></div>);
    if(regia.f==="reparto"){const row=side.rows[regia.ri]||[];return <div data-regia3838="reparto">{fascia(null,_REP3838(side,regia.ri),row.filter(q=>!(player&&q.name===player.name)).map(q=>q.num+" "+_cogn3838(q.name)).join(" · ")||"—",false)}</div>;}
    if(regia.f==="eroe"){const pl=tutti(side.rows).find(q=>player&&q.name===player.name)||{};return(<div key={passo} data-regia3838="eroe" style={{position:"absolute",inset:0,zIndex:3000,display:"flex",alignItems:"center",justifyContent:"center",background:"radial-gradient(circle at 50% 45%,rgba(253,214,99,.35),rgba(5,8,16,.75) 60%)"}}>
      <div className="cpm-a3838" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:SP.sm,animation:"cpmVs3838 .55s ease-out backwards"}}>
        {_F3983?(()=>{const d=pc?180:150;return(<div data-tondo3838="1" style={{width:d,height:d,borderRadius:"50%",overflow:"hidden",position:"relative",background:"#cbd5e1",boxShadow:"0 0 0 4px "+TINTE.oro+",0 0 40px 10px rgba(253,214,99,.5)"}}>
          <div style={{position:"absolute",left:0,top:-Math.round(d*0.08),width:50,transform:`scale(${(d/50).toFixed(3)})`,transformOrigin:"0 0"}}>{(()=>{try{return <Figurina tipo="giocatore" chiave={pl.name} larg={50}/>;}catch(_e){return null;}})()}</div></div>);})()
          :<div style={{borderRadius:RAD.md,boxShadow:"0 0 0 3px "+TINTE.oro+",0 0 40px 10px rgba(253,214,99,.5)"}}>{(()=>{try{return <Figurina tipo="giocatore" chiave={pl.name} larg={pc?170:130}/>;}catch(_e){return null;}})()}</div>}
        <div style={{fontSize:FS.caption,fontWeight:FW.bold,letterSpacing:2,color:TINTE.oro,textTransform:"uppercase"}}>Numero {pl.num} · il tuo giocatore</div>
        <div style={{fontFamily:FONT_TV,fontWeight:FW.black,fontSize:pc?FS.display:FS.h,color:TINTE.testo,textTransform:"uppercase",textShadow:"0 3px 12px rgba(0,0,0,.7)"}}>{_cogn3838(pl.name||"")}</div></div></div>);}
    if(regia.f==="mister"){const m=_misterDi(side);return <div data-regia3838="mister">{fascia(null,regia.si===0?"In panchina":"Sulla loro panchina",m?("All. "+String(m).replace(/^(Mister|CT)\s+/,"")):"Il mister",false)}</div>;}
    return null;};
  /* [giro 3838] il campo con le proporzioni vere: telefono = campo intero in verticale (noi in basso, loro in alto), PC = campo intero in
     orizzontale (noi a sinistra). Linee, cerchio e aree escono dalla stessa camera dei volti. Rosso __CPM_NO_G3838V = campo di prima. */
  const campoVero=(pieno,larPx,soloSi,senzaG)=>{const V=!pc;const meta=V&&soloSi!=null;const K=meta?CAM3838M:V?CAM3838V:CAM3838O;const L=[],EE=[];
    /* da (lungo il campo m da sinistra/basso, di lato m dal centro) a coordinate della camera */
    const W2=(l,t)=>V?K.p(t,l):K.p(l-52.5,34+t);const sc=l=>V?K.s(l):K.s(34);
    const _iw=(typeof window!=="undefined"&&window.innerWidth)||384,_ih=(typeof window!=="undefined"&&window.innerHeight)||800;
    const lp=larPx||(pc?Math.min(Math.min(_iw-60,1180),(pieno?_ih-28:(_bassa3839&&_hc3839?_hc3839:Math.min(680,Math.max(440,_ih-520))))*K.asp):_iw-24);
    [nostri,loro].forEach((side,si)=>{if(meta&&si!==soloSi)return;const n=side.rows.length;const tipoF=si===0?"giocatore":"avversario";const E=[];
      side.rows.forEach((row,ri)=>{const prof=n>1?(n-1-ri)/(n-1):0;/* 0 portiere .. 1 attacco */const _dl=meta?50:42.5;let l=4+prof*_dl;if((si===1)!==(_dx3838&&!V)&&!meta)l=105-l;
        const nr=row.length;const lat=(V?60:58);
        row.forEach((pl,pi)=>{const u=nr>1?(pi+0.5)/nr:0.5;const t=(u-0.5)*lat*(nr>=3?1:0.6);const zz=V?l:34+t;const[X,Y]=W2(l,t);
          const sp=(V?K.s(l):K.s(34+t))*lp*(V?lat/nr:Math.min(lat/nr,16));
          /* anche il passo fra le linee (in verticale sul telefono) limita il volto: niente righe che si coprono */
          const gap=n>1?_dl/(n-1):20;let gv=1e9;/* il passo piu' stretto fra due linee della squadra (la coppia piu' lontana) vale per tutti: la fila vicina e' piu' grande */
          if(V&&n>1){const l0=4;for(let k=0;k<n-1;k++){let a=l0+k*gap,b2=a+gap;if(si&&!meta){a=105-a;b2=105-b2;}gv=Math.min(gv,Math.abs(W2(a,0)[1]-W2(b2,0)[1])/100*(lp/K.asp));}}
          /* su PC i compagni di colonna stanno uno sotto l'altro: il passo verticale fra due limita il volto (nome del n.13 coperto) */
          const gp=V?1e9:(nr>1?Math.abs(W2(l,t)[1]-W2(l,t+lat/nr)[1])/100*(lp/K.asp):1e9);
          const _L3838=typeof window!=="undefined"&&window.__CPM_NO_G3838L;/* rosso: volti senza il limite del passo (si coprono) */
          const fx=meta&&!_L3838?Math.round(Math.max(30,Math.min(50,sp*0.8,gv-27))):_L3838?Math.round(Math.max(26,Math.min(pieno?84:68,sp*0.9))):Math.round(Math.max(n>=5?20:26,Math.min(pieno?84:68,sp*0.78,(gv*0.9-(window.__CPM_NO_G3838S?12:28))/(FIG.h/FIG.w),(gp*0.9-(window.__CPM_NO_G3838S?12:23))/(FIG.h/FIG.w))));/* la fila vicina e' piu' grande: margine per il suo volto e per il bollino del numero */
          const aw=Math.max(48,Math.min(140,sp-4));
          if(!senzaG)E.push({a:[pl,side,tipoF,X,Y,1,n-1-ri,si+"-"+ri+"-"+pi,si,ri,fx,aw,meta||_F3983],fx});});});
      /* [giro 3838] nessun volto oltre 1,25 volte il piu' piccolo della squadra (PC 5-3-2: i cinque difensori la meta' degli altri) */
      if(!V&&_S3839){EE.push(...E);return;}/* [giro 3838b] su PC le due squadre stanno sullo stesso campo: stessa regola per tutte e due insieme */
      if(E.length){const mn=Math.min(...E.map(e=>e.fx));E.forEach(e=>{if(!window.__CPM_NO_G3838U)e.a[10]=Math.min(e.fx,Math.ceil(mn*1.25));L.push(gettone(...e.a));});}});
    if(EE.length){const mn=Math.min(...EE.map(e=>e.fx));EE.forEach(e=>{if(!window.__CPM_NO_G3838U)e.a[10]=Math.min(e.fx,Math.ceil(mn*1.25));L.push(gettone(...e.a));});}
    const pol=pts=>pts.map(([l,t])=>W2(l,t).map(a=>a.toFixed(2)).join(",")).join(" ");
    const rett=(l0,l1,t0,t1)=>pol([[l0,t0],[l1,t0],[l1,t1],[l0,t1],[l0,t0]]);
    const arco=(lc,tc,r,a0,a1,nS=32)=>pol(Array.from({length:nS+1},(_,k)=>{const a=a0+(a1-a0)*k/nS;return[lc+r*Math.cos(a),tc+r*Math.sin(a)];}));
    const _sw4183=+Math.max(1.5,Math.min(2.6,lp/520)).toFixed(2);/* [giro 4183] righe in pixel veri: sottili e uguali in ogni verso */const _id4183=(meta?"m"+soloSi:V?"v":"o")+(pieno?"p":"");const _tp4183=pieno&&regia&&_N4183?58:8;/* nella sigla il tasto «Salta» sta in alto a destra: la targhetta del modulo scende sotto */
    const aA=Math.acos(5.5/9.15);
    const _spc=_dx3838&&!V&&!meta;const c1=((meta&&soloSi===1?loro:(_spc?loro:nostri)).team||{}).c||"#ffffff",c2=((_spc?nostri:loro).team&&(_spc?nostri:loro).team.c)||"#ffffff";
    const _mSide=meta?(soloSi===1?loro:nostri):null;
    const campoEl=(<div data-cpm="campo3838" data-vero3838="1" data-asp3838={K.asp.toFixed(4)} onClick={regia?saltaRegia:undefined} style={{position:"relative",width:"100%",aspectRatio:String(K.asp.toFixed(4)),margin:"0 auto",...(pieno?{maxHeight:"100%",maxWidth:`calc((100vh - ${pc?28:16}px) * ${K.asp.toFixed(4)})`}:(pc?{maxWidth:_bassa3839&&_hc3839?`${Math.round(_hc3839*K.asp)}px`:`calc(clamp(440px,calc(100vh - 520px),680px) * ${K.asp.toFixed(4)})`}:{})),borderRadius:RAD.md,overflow:"hidden",isolation:window.__CPM_NO_G3838T?undefined:"isolate",background:"#0a1a10",border:"1px solid rgba(255,255,255,.12)"}}>
      {_N4183?(<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
        <defs><linearGradient id={"erba4183"+_id4183} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f8a45"/><stop offset=".55" stopColor="#23733a"/><stop offset="1" stopColor="#1b5f30"/></linearGradient>
          <clipPath id={"fuori4183a"+_id4183}><polygon points={pol([[16.5,-40],[60,-40],[60,40],[16.5,40]])}/></clipPath><clipPath id={"fuori4183b"+_id4183}><polygon points={pol([[45,-40],[88.5,-40],[88.5,40],[45,40]])}/></clipPath></defs>
        <polygon points={pol([[-4,-37],[109,-37],[109,37],[-4,37]])} fill="#174f2a"/>
        <polygon points={pol([[-1.2,-35.2],[106.2,-35.2],[106.2,35.2],[-1.2,35.2]])} fill={"url(#erba4183"+_id4183+")"}/>
        {Array.from({length:18},(_,k)=>{const a=k*105/18,b2=(k+1)*105/18;return <polygon key={k} points={pol([[a,-35.2],[b2,-35.2],[b2,35.2],[a,35.2]])} fill={k%2?"rgba(0,0,0,.055)":"rgba(255,255,255,.05)"}/>;})}
        <polygon points={pol([[0,-34],[52.5,-34],[52.5,34],[0,34]])} fill={_rgba3838(c1,0.07)}/><polygon points={pol([[52.5,-34],[105,-34],[105,34],[52.5,34]])} fill={_rgba3838(c2,0.07)}/>
        <g opacity=".86">{/* un solo strato bianco: dove due righe si toccano (angoli, linea di fondo) il bianco non raddoppia */}
          <g fill="none" stroke="#f4f7f2" strokeWidth={_sw4183} strokeLinejoin="miter" strokeLinecap="butt">
            {[rett(0,105,-34,34),pol([[52.5,-34],[52.5,34]]),arco(52.5,0,9.15,0,Math.PI*2,120),
              pol([[0,-20.16],[16.5,-20.16],[16.5,20.16],[0,20.16]]),pol([[105,-20.16],[88.5,-20.16],[88.5,20.16],[105,20.16]]),
              pol([[0,-9.16],[5.5,-9.16],[5.5,9.16],[0,9.16]]),pol([[105,-9.16],[99.5,-9.16],[99.5,9.16],[105,9.16]]),
              arco(0,-34,1,0,Math.PI/2,12),arco(0,34,1,-Math.PI/2,0,12),arco(105,-34,1,Math.PI/2,Math.PI,12),arco(105,34,1,Math.PI,Math.PI*1.5,12)
            ].map((pt,k)=><polyline key={k} points={pt} vectorEffect="non-scaling-stroke"/>)}
            <polyline points={arco(11,0,9.15,-aA-0.08,aA+0.08,48)} clipPath={"url(#fuori4183a"+_id4183+")"} vectorEffect="non-scaling-stroke"/><polyline points={arco(94,0,9.15,Math.PI-aA-0.08,Math.PI+aA+0.08,48)} clipPath={"url(#fuori4183b"+_id4183+")"} vectorEffect="non-scaling-stroke"/></g>
          <g fill="#f4f7f2">{[[52.5,0,.34],[11,0,.3],[94,0,.3]].map(([l,t,r],k)=><polygon key={k} points={arco(l,t,r,0,Math.PI*2,20)}/>)}</g></g>
        <g fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.75)" strokeWidth={_sw4183*0.8} strokeLinejoin="miter">{/* le porte, dietro la linea di fondo */}
          <polygon points={pol([[0,-3.66],[-1.8,-3.66],[-1.8,3.66],[0,3.66]])} vectorEffect="non-scaling-stroke"/><polygon points={pol([[105,-3.66],[106.8,-3.66],[106.8,3.66],[105,3.66]])} vectorEffect="non-scaling-stroke"/></g></svg>)
      :<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
        <polygon points={pol([[-4,-37],[109,-37],[109,37],[-4,37]])} fill="#14532d"/>
        {Array.from({length:14},(_,k)=>k%2?null:<polygon key={k} points={pol([[k*7.5,-34],[(k+1)*7.5,-34],[(k+1)*7.5,34],[k*7.5,34]])} fill="rgba(255,255,255,.05)"/>)}
        <polygon points={pol([[0,-34],[52.5,-34],[52.5,34],[0,34]])} fill={_rgba3838(c1,0.10)}/><polygon points={pol([[52.5,-34],[105,-34],[105,34],[52.5,34]])} fill={_rgba3838(c2,0.10)}/>
        <g fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="1.3" vectorEffect="non-scaling-stroke" strokeLinejoin="round">
          <polyline points={rett(0,105,-34,34)}/><polyline points={pol([[52.5,-34],[52.5,34]])}/><polyline points={arco(52.5,0,9.15,0,Math.PI*2)}/>
          <polyline points={rett(0,16.5,-20.16,20.16)}/><polyline points={rett(105,88.5,-20.16,20.16)}/>
          <polyline points={rett(0,5.5,-9.16,9.16)}/><polyline points={rett(105,99.5,-9.16,9.16)}/>
          <polyline points={arco(11,0,9.15,-aA,aA)}/><polyline points={arco(94,0,9.15,Math.PI-aA,Math.PI+aA)}/>
          <polyline points={rett(0,-1.6,-3.66,3.66)}/><polyline points={rett(105,106.6,-3.66,3.66)}/></g>
        <g fill="rgba(255,255,255,.7)">{[[52.5,0],[11,0],[94,0]].map(([l,t],k)=>{const[x,y]=W2(l,t);return <ellipse key={k} cx={x} cy={y} rx=".5" ry={(0.5*K.asp).toFixed(2)}/>;})}</g></svg>}
      {_N4183&&_grana4183()&&<div aria-hidden="true" data-grana4183="1" style={{position:"absolute",inset:0,backgroundImage:`url(${_grana4183()})`,backgroundSize:"96px 96px",opacity:.9}}/>}
      <div aria-hidden="true" style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% -20%,rgba(255,255,255,.14),transparent 55%),radial-gradient(ellipse at 50% 130%,rgba(0,0,0,.45),transparent 60%)"}}/>
      {!meta&&chipModulo(nostri,V?{left:6,bottom:6}:(_spc?{right:8,top:_tp4183}:{left:8,top:8}))}{!meta&&chipModulo(loro,V?{right:6,top:6}:(_spc?{left:8,top:8}:{right:8,top:_tp4183}))}
      {L}{pieno&&luci}</div>);
    if(!meta)return campoEl;
    /* meta' campo: la targhetta del modulo sta sopra il prato, mai sopra un giocatore */
    return(<div style={{display:"flex",flexDirection:"column",gap:6,width:"100%"}}><div style={{position:"relative",height:32}}>{chipModulo(_mSide,{left:0,top:0})}</div>{campoEl}</div>);};
  const _vero3838=!(typeof window!=="undefined"&&window.__CPM_NO_G3838V);
  const luci=(<div aria-hidden="true" style={{position:"absolute",inset:0,pointerEvents:"none",zIndex:2,background:"radial-gradient(ellipse 40% 60% at 8% -8%,rgba(255,250,225,.42),transparent 70%),radial-gradient(ellipse 40% 60% at 92% -8%,rgba(255,250,225,.42),transparent 70%),radial-gradient(ellipse 70% 40% at 50% 112%,rgba(0,0,0,.55),transparent 70%)",animation:"cpmLuce3838 2.4s ease-in-out infinite"}}/>);
  /* [giro 3838] TELEFONO, regia televisiva: la telecamera si avvicina a un reparto alla volta sul campo vero (il prato si ingrandisce
     attorno alla linea di quel reparto) e i suoi 1-5 giocatori riempiono la larghezza, volto grande e cognome SOTTO; poi passa al reparto
     dopo. Finiti i reparti allarga sulla squadra schierata. Rosso __CPM_NO_G3838P = la meta' campo ferma di prima. */
  const _ppOk=!pc&&!(typeof window!=="undefined"&&window.__CPM_NO_G3838P);
  const primoPiano=(side,si,ri,H,Wsc)=>{const row=side.rows[ri]||[];const nr=Math.max(1,row.length);/* [giro 3838] da quattro in su il volto e' un tondo grande col cognome sotto (la figurina sotto gli 80 px non scrive il cognome) */
    const tnd=_F3983||(nr>=4&&!window.__CPM_NO_G3838K);const fz=Math.round(Math.min(118,(Wsc-16)/nr-(tnd?14:12)));const hF=tnd?fz:Math.round(fz*FIG.h/FIG.w);
    const tipoF=si===0?"giocatore":"avversario";const top=Math.round(H/2-hF*0.62);
    return(<div key={"pp"+si+"-"+ri} data-primopiano3838={ri} style={{position:"absolute",left:0,right:0,top,zIndex:2500,display:"flex",justifyContent:"space-evenly",alignItems:"flex-start",pointerEvents:"none"}}>
      {row.map((pl,pi)=>{const isP=!!player&&pl.name===player.name;const nm=String(_cogn3838(pl.name)||"").toUpperCase();const wa=fz+10;
        const tw=(typeof _largTesto23==="function")?_largTesto23(nm,FS.caption,FW.black)+12:0;const sx=tw>wa?Math.max(0.6,wa/tw):1;
        return(<div key={pi} data-g3838="1" data-pp3838="1" className="cpm-a3838" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:tnd?6:4,width:wa,animation:_L3952?`cpmMorbido3952 .75s cubic-bezier(.25,.8,.25,1) ${120+pi*90}ms backwards`:`cpmCala3838 .4s cubic-bezier(.2,1.5,.35,1) ${60+pi*50}ms backwards`}}>
          <div style={{position:"relative",borderRadius:tnd?"50%":RAD.sm,boxShadow:isP?"0 0 0 3px "+TINTE.oro+",0 0 26px 6px rgba(253,214,99,.6)":(tnd?"0 0 0 3px "+side.kit+",0 6px 16px rgba(0,0,0,.6)":"0 6px 16px rgba(0,0,0,.6)")}}>
            {tnd?<div data-tondo3838="1" style={{width:fz,height:fz,borderRadius:"50%",overflow:"hidden",position:"relative",background:"#cbd5e1"}}>
                <div style={{position:"absolute",left:0,top:-Math.round(fz*0.08),width:50,transform:`scale(${(fz/50).toFixed(3)})`,transformOrigin:"0 0"}}>{(()=>{try{return <Figurina tipo={tipoF} chiave={pl.name} data-nf={pl.name} volto4043="giocatore" larg={50}/>;}catch(_e){return null;}})()}</div></div>
              :(()=>{try{return <Figurina tipo={tipoF} chiave={pl.name} data-nf={pl.name} volto4043="giocatore" larg={fz}/>;}catch(_e){return null;}})()}
            <span className="cpm-num" style={{position:"absolute",zIndex:3,left:-7,top:-7,minWidth:24,padding:"0 5px",borderRadius:RAD.xs,background:"rgba(5,8,16,.92)",border:"1px solid "+side.kit,color:_num3838(side.kit,side.team),fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.body,lineHeight:"20px",textAlign:"center"}}>{pl.num}</span></div>
          {(tnd||fz<52)&&<span data-nome3838="1" style={{display:"inline-block",...(sx<1?{transform:`scaleX(${sx.toFixed(3)})`}:{}),padding:"2px 6px",borderRadius:RAD.xs,background:isP?"rgba(253,214,99,.95)":"rgba(5,8,16,.85)",color:isP?"#1a1405":TINTE.testo,fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.body,textTransform:"uppercase",whiteSpace:"nowrap",lineHeight:1.2,boxShadow:"0 2px 6px rgba(0,0,0,.5)"}}>{nm}</span>}</div>);})}</div>);};
  const camTel=(si)=>{const side=si===0?nostri:loro;const n=side.rows.length;const iw=(typeof window!=="undefined"&&window.innerWidth)||384,ih=(typeof window!=="undefined"&&window.innerHeight)||800;
    const W=iw-16,H=ih-16,K=CAM3838M,Hc=W/K.asp,Hp=38+Hc;const foc=regia&&regia.si===si&&regia.f==="reparto"?regia.ri:null;
    let yR=38+Hc/2,k=1,top=Math.round((H-Hp)/2);
    if(foc!=null){const prof=n>1?(n-1-foc)/(n-1):0;const l=(n>=5?3:5)+prof*(n>=5?45.5:38.5);yR=38+K.p(0,l)[1]/100*Hc;k=1.9;top=Math.round(H/2-yR);}
    return(<div data-camtel3838={foc==null?"larga":"reparto"} style={{position:"absolute",inset:0,overflow:"hidden"}}>
      <div style={_S3839?{position:"absolute",left:0,top:0,width:W,transform:`translate(${(W/2*(1-k)).toFixed(1)}px,${(top+yR*(1-k)).toFixed(1)}px) scale(${k})`,transformOrigin:"0 0",transition:_L3952?"transform 1.1s cubic-bezier(.45,0,.25,1)":"transform .7s cubic-bezier(.45,0,.2,1)",willChange:"transform"}:{position:"absolute",left:0,width:W,top,transform:`scale(${k})`,transformOrigin:`50% ${yR.toFixed(1)}px`,transition:"top .55s cubic-bezier(.4,0,.2,1),transform .55s cubic-bezier(.4,0,.2,1),transform-origin .55s cubic-bezier(.4,0,.2,1)"}}>{campoVero(true,W,si,foc!=null)}</div>
      {foc!=null&&primoPiano(side,si,foc,H,iw)}</div>);};
  /* [giro 3838] i volti si scaricano PRIMA che il reparto entri (su PC al 2° secondo il centrocampo usciva con le iniziali): tutte le
     figurine delle due squadre stanno in pagina, invisibili, dall'inizio della regia; il primo reparto aspetta che siano pronte (max 1,5 s). */
  const _pre3838=React.useRef(null);
  const preVolti=regia&&!(typeof window!=="undefined"&&window.__CPM_NO_G3838F)&&(<div ref={_pre3838} aria-hidden="true" style={{position:"fixed",left:0,top:0,width:"100vw",height:"100vh",overflow:"hidden",opacity:0.01,pointerEvents:"none",zIndex:-1,display:"flex",flexWrap:"wrap",alignContent:"flex-start"}}>{/* dentro lo schermo: le immagini «loading=lazy» fuori vista non si caricano mai */}
    {[nostri,loro].map((side,si)=>tutti(side.rows).map((pl,k)=>{try{return <Figurina key={si+"-"+k} tipo={si===0?"giocatore":"avversario"} chiave={pl.name} data-nf={pl.name} volto4043="giocatore" larg={30}/>;}catch(_e){return null;}}))}</div>);
  const tastoSalta=regia&&(<button data-cpm="salta-regia3838" onClick={saltaRegia} style={{position:"absolute",top:8,right:8,zIndex:3100,minHeight:44,padding:"0 14px",borderRadius:999,border:"1px solid rgba(255,255,255,.35)",background:"rgba(5,8,16,.8)",color:TINTE.testo,fontWeight:FW.bold,fontSize:FS.body,cursor:"pointer"}}>Salta ›</button>);
  const formazioni=_vero3838?(pc?campoVero(false):(<div style={{display:"flex",flexDirection:"column",gap:SP.sm}}>
      <div role="tablist" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>{schede.map((s2,i)=>{const c=(s2.team&&s2.team.c)||"#334155";const on=vista===i;return(<button key={i} role="tab" aria-selected={on} onClick={()=>{saltaRegia();setVista(i);}} style={{order:(i===1)!==_dx3838?1:0,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center",gap:6,borderRadius:RAD.sm,border:"1px solid "+(on?c:"rgba(255,255,255,0.12)"),background:on?_rgba3838(c,0.55):"transparent",color:TINTE.testo,fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.body,textTransform:"uppercase",cursor:"pointer",padding:"0 6px",minWidth:0}}><TeamBadge team={s2.team} size={22}/><span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{i===0?"La tua squadra":"Avversari"}</span></button>);})}</div>
      <div key={vista}>{campoVero(false,undefined,vista)}</div></div>)):pc?campoPc()
    :(<div style={{display:"flex",flexDirection:"column",gap:SP.sm}}>
      <div role="tablist" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>{schede.map((s,i)=>{const c=(s.team&&s.team.c)||"#334155";const on=vista===i;return(<button key={i} role="tab" aria-selected={on} onClick={()=>{saltaRegia();setVista(i);}} style={{order:(i===1)!==_dx3838?1:0,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center",gap:6,borderRadius:RAD.sm,border:"1px solid "+(on?c:"rgba(255,255,255,0.12)"),background:on?_rgba3838(c,0.55):"transparent",color:TINTE.testo,fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.body,textTransform:"uppercase",cursor:"pointer",padding:"0 6px",minWidth:0}}><TeamBadge team={s.team} size={22}/><span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{i===0?"La tua squadra":"Avversari"}</span></button>);})}</div>
      <div key={vista}>{campoTel(schede[vista],vista===0?"giocatore":"avversario")}</div></div>);
  return(<div data-cpm="formazioni23" data-bozza3838="b" data-sfida3838="1" style={{width:"100%",maxWidth:pc?1180:640,margin:"0 auto",display:"flex",flexDirection:"column",gap:SP.sm,...(!pc&&!(typeof window!=="undefined"&&window.__CPM_NO_G3983T)?{paddingTop:SP.sm,boxSizing:"border-box"}:{})/* [giro 3983 · foto di Antonio: testata attaccata alla barra di stato] aria sopra la testata sul telefono. Rosso __CPM_NO_G3983T */}}><style>{_CSS3838}</style>
    {regia&&(<div data-cpm="regia3838" style={{position:"fixed",inset:0,zIndex:4000,background:"radial-gradient(ellipse 70% 45% at 50% 0%,rgba(255,250,225,.22),transparent 70%),radial-gradient(rgba(255,255,255,.12) 1px,transparent 1.6px) 0 0/7px 7px,repeating-linear-gradient(0deg,rgba(0,0,0,.35) 0 3px,transparent 3px 14px),linear-gradient(180deg,#101a2c,#05080f 55%,#101a2c)",/* intorno al campo lo stadio (spalti e luci), mai il prato stirato */overflow:"hidden",padding:pc?"14px 28px":"8px"}}>
      {_vero3838&&(()=>{const cc=(nostri.team&&nostri.team.c)||"#1d4ed8",co=(loro.team&&loro.team.c)||"#b91c1c";
        /* lo stadio intorno al campo: tribune col pubblico nei colori delle squadre, fari accesi, cartelloni e prima fila davanti */
        const tri=(a,b,giu)=>(<div style={{position:"absolute",left:0,right:0,...(giu?{bottom:0,height:"30%"}:{top:0,height:"46%"}),overflow:"hidden",boxShadow:giu?"inset 0 30px 40px rgba(0,0,0,.6)":"inset 0 -30px 40px rgba(0,0,0,.6)"}}>
          <div style={{position:"absolute",inset:-6,background:`url(${TRIBUNA3838}) center ${giu?"30%":"80%"}/cover`,filter:"blur(1.5px) brightness(1.15)"}}/>
          <div style={{position:"absolute",inset:0,background:`linear-gradient(90deg,${_rgba3838(a,.95)},${_rgba3838(b,.8)} 50%,${_rgba3838(a,.95)})`,mixBlendMode:"color"}}/>
          <div style={{position:"absolute",inset:0,background:giu?"linear-gradient(0deg,rgba(5,8,16,.2),rgba(5,8,16,.75))":"linear-gradient(180deg,rgba(5,8,16,.55),rgba(5,8,16,.1) 45%,rgba(5,8,16,.45))"}}/></div>);
        const faro=(lato)=>(<div aria-hidden="true" style={{position:"absolute",top:pc?6:10,[lato]:pc?18:8,width:pc?110:64,height:pc?40:26,borderRadius:4,background:"repeating-linear-gradient(90deg,#fffbe8 0 7px,#d8d2b8 7px 9px)",boxShadow:"0 0 24px 10px rgba(255,248,220,.55),0 0 80px 40px rgba(255,248,220,.22)",animation:_S3839?"none":"cpmLuce3838 2.4s ease-in-out infinite"}}/>);
        return(<div aria-hidden="true" data-tribuna3838="1" style={{position:"absolute",inset:0,pointerEvents:"none",isolation:"isolate"}}>
          {tri(cc,co,false)}
          {faro("left")}{faro("right")}
          {tri(co,cc,true)}
          <div style={{position:"absolute",left:0,right:0,bottom:"30%",height:pc?22:16,background:`repeating-linear-gradient(90deg,${_rgba3838(cc,.9)} 0 60px,#0b1220 60px 64px,${_rgba3838(co,.9)} 64px 124px,#0b1220 124px 128px)`,boxShadow:"0 0 12px rgba(255,255,255,.25)"}}/>
        </div>);})()}
      {_vero3838&&_ppOk&&<div key={"cam"+vista} style={{position:"absolute",inset:8,animation:_L3952?"cpmPan3838 1s cubic-bezier(.25,.8,.25,1) both":"cpmPan3838 .6s ease-out both"}}>{camTel(vista)}</div>}{preVolti}<div style={{position:"relative",width:"100%",height:"100%",animation:(_ppOk&&_vero3838)||(_S3839&&_vero3838)?"none":"cpmCam3838 11s ease-out both",transformOrigin:"50% 40%"}}>{_vero3838?<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>{pc?campoVero(true):_ppOk?null:<div key={vista} style={{width:"100%",animation:_L3952?"cpmPan3838 1s cubic-bezier(.25,.8,.25,1) both":"cpmPan3838 .6s ease-out both"}}>{campoVero(true,((typeof window!=="undefined"&&window.innerWidth)||384)-16,vista)}</div>}</div>:(pc?campoPc(true):campoTel(schede[vista],vista===0?"giocatore":"avversario",true))}{_vero3838&&sovra()}{_vero3838&&tastoSalta}</div></div>)}
    {scontro}{panca&&<Card data-cpm="panchina2797" role="status"><b style={{display:"block",fontSize:FS.bodyLg,color:TINTE.oro}}>Parti dalla panchina</b><span style={{fontSize:FS.body,color:TH.text,lineHeight:1.4}}>Il mister ha scelto gli undici qui sotto. Entrerai a partita iniziata.</span></Card>}{duello}{_bassa3839?<div ref={_rc3839}>{formazioni}</div>:formazioni}{!window.__CPM_NO_G3838A&&<div aria-hidden="true" style={{height:SP.lg}}/>}{tasti}</div>);
}

/* FORMATION VIEW */
function FormationView({homeTeam,awayTeam,player,homeRoster,awayRoster,onContinue,onSkip,onBack=null,oppTactic,oppTacticLoading,homeKitCol,awayKitCol,competition=null,euroRound=null,contextLabel=null,rig257=null,rigLato257=null,tinta1120=null,panca2797=false}){/* [giro 1120] tinta1120: in Nazionale il colore della squadra per cui si gioca, per «Ingresso in campo» *//* [giro 257] rig257: nome del rigorista (src/14 rigorista257) · rigLato257: "home"/"away", la squadra dell'eroe */
  useEffect(()=>{
    const h=e=>{if(_scrive386(e))return;if(e.key==="Enter"||e.key===" "){e.preventDefault();onContinue();}};
    window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h);
  },[onContinue]);
  const hRoster=homeRoster||(r0=>(typeof rosaConEroe600==="function")?rosaConEroe600(r0,homeTeam,player?.season||1,player?.jerseyNum||10,player?.name||"Tu"):r0)(generateTeamRoster(homeTeam,player?.season||1).map((r,i)=>i===10?{name:player?.name||"Tu",role:"ATT",...(r.ln!=null?{ln:r.ln}:{})}:r));
  const aRoster=awayRoster||generateTeamRoster(awayTeam,player?.season||1);
  // Home: hero (last slot) = player jersey num, teammates = 1-15 excluding hero's num
  const _heroNum=player?.jerseyNum||10;
  const HOME_NUMS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].filter(n=>n!==_heroNum).slice(0,11);/* [giro 94 D11 collaudo 177-3 «due maglie numero 11»] erano 10 numeri per 11 giocatori: l'ultimo ripiegava sull'11 gia' dato */
  const AWAY_NUMS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].filter(n=>n!==_heroNum).slice(0,10);
  const withNums=(roster,isHome=false)=>{
    // Check if player is in this roster (by name at index 10)
    const playerInRoster=roster[10]&&roster[10].name===player?.name;
    /* [giro 639 PO-823] ogni giocatore porta il SUO numero di maglia (generateTeamRoster/maglie600; la rosa dell'eroe gia' col suo numero
       riservato, rosaConEroe600). Rosa senza numeri o rosso __CPM_NO_G639: la numerazione per posizione di sempre, qui sotto. */
    if(!(typeof window!=='undefined'&&window.__CPM_NO_G639)&&roster.some(p=>p&&p.num)){
      return roster.map((p,i)=>(playerInRoster&&i===10)?{...p,num:_heroNum}:p);}
    if(!isHome){
      if(playerInRoster){
        // Player in away roster: assign _heroNum to player, skip for teammates
        let ni=0;
        return roster.map((p,i)=>{if(i===10)return{...p,num:_heroNum};return{...p,num:AWAY_NUMS[ni++]||i+1};});
      }
      // Player NOT in away roster: assign sequentially 1-11
      let n=1;return roster.map(p=>({...p,num:n++}));
    }
    // isHome=true
    if(playerInRoster){
      // Player in home roster: assign _heroNum to player, skip for teammates
      let ni=0;
      return roster.map((p,i)=>{if(i===10)return{...p,num:_heroNum};return{...p,num:HOME_NUMS[ni++]||i+1};});
    }
    // Player NOT in home roster: assign 1-11 sequentially, skip _heroNum
    let n=0;
    return roster.map((p,i)=>{if(i===10)return{...p,num:HOME_NUMS[n]||11};n++;return{...p,num:HOME_NUMS[n-1]||i+1};});
  };
  const _isEuro=!!competition;
  const _ecFull122={UCL:"⭐ Korward Champions Cup",UEL:"🟡 Korward Europa Cup",UECL:"🟣 Korward Conference Cup"}[competition]||`🌍 ${competition||""}`;
  const _ecCol122={UCL:"#93c5fd",UEL:"#fde68a",UECL:"#c4b5fd"}[competition]||"#93c5fd";
  // [6.5.3 Polish E] REDESIGN broadcast/TV (design panel "MATCHDAY LIVE — Broadcast Lower-Third"):
  //   header competizione con hairline ambra, banda VS diagonale coi colori-divisa + medaglione, due
  //   pannelli-formazione "lower-third", tattica avversaria come meter scout (verde→ambra→rosso) invece
  //   del box rosso d'allarme, CTA ambra. Logica numeri/eroe (withNums/hRoster/aRoster) INVARIATA.
  const _rgba=(h,a)=>{try{const c=hexToRgb(h);return "rgba("+c.r+","+c.g+","+c.b+","+a+")";}catch(e){return "rgba(255,255,255,"+a+")";}};
  const ACC="#f59e0b";
  const _fmtOf=(rr)=>{/* [giro 112b] il modulo scritto e' il conto delle righe vere (portiere escluso) */
    if(Array.isArray(rr)&&rr.some(p=>p&&p.ln!=null)&&!(typeof window!=='undefined'&&window.__CPM_NO_G112)){const rw=rosterRows(rr);return rw.slice(0,-1).reverse().map(x=>x.length).join("-");}
    let d=0,m=0,a=0;(rr||[]).forEach(p=>{const r=(p.role||"").toUpperCase();if(r==="GK"||r==="POR"||r.includes("PORTIERE"))return;if(r==="DEF"||r.includes("DIFENSORE")||r.includes("TERZINO"))d++;else if(r==="MID"||r==="CEN"||r.includes("CENTROCAMPISTA")||r.includes("MEDIANO")||r.includes("TREQUARTISTA")||r.includes("MEZZALA"))m++;else a++;});return d+"-"+m+"-"+a;};
  const _homeNums=withNums(hRoster,true),_awayNums=withNums(aRoster,false);
  const _pips=p=>clamp(Math.round((p||60)/20),1,5);
  const _pipRow=(p,rev)=>(<div style={{display:"flex",gap:3,marginTop:4,flexDirection:rev?"row-reverse":"row"}}>{[0,1,2,3,4].map(i=><span key={i} style={{width:6,height:6,borderRadius:"50%",background:i<_pips(p)?"rgba(255,255,255,0.85)":"rgba(255,255,255,0.2)"}}/>)}</div>);
  const _dotMatrix=fmt=>{const raw=(fmt||"").split("-").map(n=>parseInt(n,10)).filter(n=>n>0);if(!raw.length)return null;const lines=raw.slice().reverse();const W=54,H=38,rows=lines.length;return(<svg width={W} height={H} viewBox={"0 0 "+W+" "+H} style={{flexShrink:0}}>{lines.map((cnt,ri)=>{const y=7+ri*((H-14)/Math.max(rows-1,1));return Array.from({length:cnt}).map((_,ci)=>{const x=cnt===1?W/2:7+ci*((W-14)/(cnt-1));return<circle key={ri+"_"+ci} cx={x} cy={y} r={2.2} fill={ri===0?ACC:"rgba(255,255,255,0.7)"}/>;});})}</svg>);};
  const _panel=(team,rr,kit)=>(
    <div style={{flex:1,minWidth:0,borderRadius:RAD.sm,overflow:"hidden",background:"rgba(255,255,255,0.02)",border:"1px solid "+_rgba(kit,0.25),boxShadow:"inset 0 0 24px rgba(0,0,0,0.25)"}}>
      <div style={{display:"flex",alignItems:"center",gap:6,padding:"6px 8px",borderBottom:"1px solid rgba(255,255,255,0.06)",borderLeft:"4px solid "+kit,boxShadow:"inset 6px 0 8px "+_rgba(kit,0.25)}}>
        <span style={{fontSize:FS.body,fontWeight:900,letterSpacing:"0.06em",textTransform:"uppercase",color:"#f1f5f9",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{team?.a||team?.abbr||"—"}</span>
        <span style={{marginLeft:"auto",padding:"2px 7px",borderRadius:RAD.xs,background:"rgba(255,255,255,0.06)",fontSize:FS.caption,fontWeight:700,color:"rgba(255,255,255,0.75)",whiteSpace:"nowrap"}}>{_fmtOf(rr)}</span>
      </div>
      <div style={{padding:"8px 4px 10px"}}>
        {rosterRows(rr).map((row,ri)=>(
          <div key={ri} style={{display:"flex",justifyContent:"center",gap:3,flexWrap:"wrap",marginBottom:2}}>
            {row.map((pl,pi)=>{const isP=!!player&&pl.name===player.name;return isP?(
              <div key={pi} style={{boxShadow:"0 0 0 2px "+ACC+",0 0 10px rgba(245,158,11,0.55)",borderRadius:RAD.sm,padding:1}}><JerseyIcon color={kit} number={pl.num} name={pl.name} isPlayer={true} size={30}/></div>
            ):(<JerseyIcon key={pi} color={kit} number={pl.num} name={pl.name} isPlayer={false} size={30} pattern={kitPatternFor(team,false,kit)} color2={team&&team.c2}/>);})}
          </div>
        ))}
      </div>
    </div>
  );
  /* [23/09 POC — collaudo PO «standardizza ed uniforma la grafica» sulle formazioni]
     La «regia TV» scura (scanline, banda diagonale, CTA ambra) era l'unica schermata del pre-partita fuori
     dal kit. Ora: testata in Card come il pre-partita, le due formazioni in Card con le maglie su un
     mini-campo (i cognomi bianchi restano leggibili), la tattica avversaria con SectionHeader e barra a
     token, l'ingresso in campo e' il primario del kit. Rosso __CPM_NO_FORMAZ23. */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_FORMAZ23)){
    const _lbl=contextLabel||(_isEuro?_ecFull122:(homeTeam?.lg||"Campionato"));
    {const _bz=_bozza3838();if(_bz){const _sq=(rigLato257==="away"?awayTeam:homeTeam)||{};const _t=(player&&player.club&&_sq.id&&_sq.id!==player.club.id&&typeof _sq.c==="string"&&_sq.c[0]==="#")?_sq.c:null;
      return <Scena3838 tipo={_bz} homeTeam={homeTeam} awayTeam={awayTeam} player={player} hRows={rosterRows(_homeNums)} aRows={rosterRows(_awayNums)} homeKit={homeKitCol} awayKit={awayKitCol} lbl={_lbl} round={euroRound} onContinue={onContinue} onSkip={onSkip} onBack={onBack} tinta={_t} panca={!!panca2797}/>;}}
    /* [7.998.0 PO «schermata strasborda, info pressione inutile»] via il riquadro del pressing, campi piu' bassi
       (maglie 34 -> 28 px, righe e margini stretti), i due bottoni affiancati: tutto entra in uno schermo da
       telefono. Sonda formazioni24.mjs. Rosso __CPM_NO_FORMAZ24. */
    const _c24=!(typeof window!=='undefined'&&window.__CPM_NO_FORMAZ24),_js24=(_c24?28:34)+((()=>{try{return !window.__CPM_NO_G3837&&typeof _F2794==='function'&&_F2794()&&window.innerWidth>=1100&&window.innerHeight>=600;}catch(_e){return false;}})()?18:0);/* [giro 3837] su PC maglie piu' grandi */
    /* [giro 1121 · Antonio 21/12 «Pulsante ingresso in campo con colore sbagliato»] come il «Gioca la partita» del giro 1120: quando si gioca per una squadra che NON e' il club del giocatore (Nazionale), il tasto prende il colore di quella squadra. Rosso __CPM_NO_G1121 */
    const _sq1121=(rigLato257==="away"?awayTeam:homeTeam)||{};const _t1121=(!(typeof window!=='undefined'&&window.__CPM_NO_G1121)&&player&&player.club&&_sq1121.id&&_sq1121.id!==player.club.id&&typeof _sq1121.c==="string"&&_sq1121.c[0]==="#")?_sq1121.c:null;
    /* [7.999.126 PO-204 collaudo PO 03/10 22:49 «Prenditi più spazio verticale per il disegno delle formazioni»] La 7.999.24 aveva
       compattato i campetti perche' la schermata sforava; sul telefono del PO ora sotto i bottoni restava ~1/5 dello schermo vuoto.
       Si misura UNA volta lo spazio libero sotto la schermata e lo si divide fra le linee dei due campetti (tetto 36 px a linea):
       si adatta a ogni telefono e non sfora mai. Testimone data-gap204. Rosso __CPM_NO_FORMAZ204 (comportamento 7.999.125). */
    const ref204=React.useRef(null);const [gap204,setGap204]=React.useState(0);
    React.useLayoutEffect(()=>{if(typeof window==='undefined'||window.__CPM_NO_FORMAZ204)return;
      const mis=()=>{try{const el=ref204.current;if(!el)return;const r=el.getBoundingClientRect();
        const righe=Math.max(1,_pc3837?Math.max(rosterRows(_homeNums).length,rosterRows(_awayNums).length):rosterRows(_homeNums).length+rosterRows(_awayNums).length);/* [giro 3837] su PC le due formazioni stanno affiancate */
        const libero=window.innerHeight-r.bottom-12;setGap204(g=>{const n=clamp(Math.floor((libero+g*righe)/righe),0,36);return n===g?g:n;});}catch(_e){}};
      mis();window.addEventListener('resize',mis);return()=>window.removeEventListener('resize',mis);},[]);
    /* [giro 112b PO-314] UNA LINEA E' UNA RIGA. A 84 px d'etichetta su un telefono da 360 una riga da 4 maglie andava gia' a capo
       nella 181 (misurato: il 4-3-3 si leggeva 3-3-3-1, foto docs/sviluppo/foto-giro112/prima-tel-…) e con i moduli veri le righe
       da 5 (difesa a 5, centrocampo a 5) peggio ancora. L'etichetta si stringe quanto serve perche' n maglie + gli spazi entrino
       nella larghezza del campetto (il riquadro dell'eroe compreso), mai sotto 58 px: il cognome va coi puntini, la linea resta una.
       Dove c'e' spazio resta 84 px. Rosso __CPM_NO_G112 (84 fissi). */
    const _lw112=(n)=>{if(typeof window!=='undefined'&&window.__CPM_NO_G112)return 84;try{const w0=(ref204.current&&ref204.current.getBoundingClientRect().width)||(window.innerWidth-32);const w=_pc3837?(w0-96)/2:w0;return clamp(Math.floor((w-14-3*(n-1))/n),58,84);}catch(_e){return 64;}};
    /* [giro 262 PO-513 — rosso window.__CPM_NO_G262] decisione PO 17/11: «Il rigorista nelle formazioni prima dell'ingresso in campo non deve
       essere specificato, al piu' il capitano». La «R» resta nella Rosa (src/18) e il motore continua a far calciare il designato (rig257 del live). */
    const _R257=(rr,pl)=>!!(typeof window!=='undefined'&&window.__CPM_NO_G262)&&!!rig257&&!!pl&&pl.name===rig257&&rr===(rigLato257==="away"?_awayNums:_homeNums);/* [giro 257] la «R» sul rigorista, solo nella squadra dell'eroe */
    /* [giro 339 PO-614/PO-595 — rosso window.__CPM_NO_G339 = schermata del 22/11] PO: «l'eroe non deve avere una maglia diversa» ·
       «il quadrato intorno è brutto, lo toglierei» · «la scritta formazioni + lega deve essere centrale». L'eroe veste la divisa
       dei compagni (disegno e secondo colore) e lo distingue solo il nome in giallo; la testata mette il titolo al centro
       (Indietro a sinistra, giornata sotto il titolo). Guardiano npm run formazioni-339. */
    const _g339=!(typeof window!=='undefined'&&window.__CPM_NO_G339);
    /* [giro 3837 · Antonio 29/12 «rendi spettacolare questa schermata»] LE FORMAZIONI COME UNA DIRETTA: prato vero (tagli d'erba larghi,
       luce dei riflettori dall'alto nel colore del club, bordi in ombra, linee del campo: meta' campo e cerchio in alto, area e porta in
       basso dove sta il portiere), maglie con l'ombra sul prato, l'eroe sotto un faro dorato (niente riquadro: PO-614), i titolari entrano
       in sequenza dal portiere alle punte (sotto 0,9 s, i tasti sono subito attivi, niente animazione con «riduci movimento»).
       Su PC (filo, da 1100x600 come la partita del giro 3048) le due formazioni stanno una di fronte all'altra con il VS al centro.
       Solo disegno: niente cambia in rose, numeri, moduli o tasti. Rosso __CPM_NO_G3837 = schermata della 814. Guardiano formazioni-3837. */
    const _g3837=!(typeof window!=='undefined'&&window.__CPM_NO_G3837);
    const _pc3837=_g3837&&(()=>{try{return typeof _F2794==='function'&&_F2794()&&window.innerWidth>=1100&&window.innerHeight>=600;}catch(_e){return false;}})();
    const _mov3837=_g3837&&!(()=>{try{return window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(_e){return false;}})();
    /* i Pannelli si rimontano a ogni nuovo disegno della schermata (tattica avversaria in arrivo, misura gap204): il ritardo e' contato
       dal PRIMO disegno (ritardo negativo = l'animazione riprende dove era), e dopo 1,2 s nessuna maglia rientra piu' */
    const t3837=React.useRef(0);if(!t3837.current)t3837.current=Date.now();const _da3837=Date.now()-t3837.current;
    const _in3837=(el,k,ri,nr,pi,lato)=>{if(!(_mov3837&&_da3837<1200))return el;const d=(lato*110+(nr-1-ri)*70+pi*25-_da3837)+"ms";
      /* l'eroe non prende un involucro in piu': il suo riquadro eroe339 resta figlio diretto della linea (lo legge formazioni-339) */
      if(el&&el.props&&el.props["data-cpm"]==="eroe339")return React.cloneElement(el,{className:((el.props.className||"")+" cpm-in3837").trim(),style:{...(el.props.style||{}),animationDelay:d}});
      return(<div key={k} className="cpm-in3837" style={{animationDelay:d}}>{el}</div>);};
    const _linea3837="2px solid rgba(255,255,255,0.20)";
    const _campo3837=(c)=>(<div aria-hidden="true" style={{position:"absolute",inset:0,pointerEvents:"none",zIndex:0}}>
      <div style={{position:"absolute",inset:0,background:"radial-gradient(120% 70% at 50% -8%,"+_rgba(c||"#ffffff",0.30)+" 0%,rgba(255,255,255,0.06) 38%,transparent 62%)"}}/>
      <div style={{position:"absolute",left:"50%",top:-1,width:"clamp(70px,26%,150px)",aspectRatio:"2 / 1",transform:"translateX(-50%)",border:_linea3837,borderTop:"none",borderRadius:"0 0 999px 999px"}}/>
      <div style={{position:"absolute",left:"50%",top:-3,width:6,height:6,marginLeft:-3,borderRadius:"50%",background:"rgba(255,255,255,0.35)"}}/>
      <div style={{position:"absolute",left:"20%",right:"20%",bottom:-1,height:"min(30%,96px)",border:_linea3837,borderBottom:"none"}}/>
      <div style={{position:"absolute",left:"36%",right:"36%",bottom:-1,height:"min(11%,34px)",border:_linea3837,borderBottom:"none"}}/>
      <div style={{position:"absolute",left:"50%",bottom:"calc(min(30%,96px) - 1px)",width:"clamp(40px,12%,70px)",aspectRatio:"2 / 1",transform:"translate(-50%,0) scaleY(-1)",border:_linea3837,borderTop:"none",borderRadius:"0 0 999px 999px",clipPath:"inset(0 0 0 0)"}}/>
      <div style={{position:"absolute",left:"44%",right:"44%",bottom:-1,height:4,background:"rgba(255,255,255,0.45)",borderRadius:2}}/>
      <div style={{position:"absolute",inset:0,boxShadow:"inset 0 0 40px rgba(0,0,0,0.45)",background:"linear-gradient(180deg,transparent 70%,rgba(0,0,0,0.18))"}}/>
    </div>);
    const Pannello=({team,rr,kit,lato=0})=>(<Card style={{padding:0,overflow:"hidden",..._pc3837?{display:"flex",flexDirection:"column",height:"100%"}:{}}}>
      {/* [giro 2010 / PO-2237 «la grafica della partita come una vera diretta»] LA TESTATA DI OGNI FORMAZIONE COME IN TV: fascia nel colore del club
          (secondo colore sul bordo, giro 1985), stemma al posto del pallino, nome in maiuscolo; il pallino della maglia resta accanto al modulo.
          Stessa altezza di prima (stemma 20 px dentro la riga). Rosso __CPM_NO_G2010 = testata di prima. */}
      {(typeof window!=="undefined"&&window.__CPM_NO_G2010)||!(team&&(team.c||team.col))?(<div style={{display:"flex",alignItems:"center",gap:SP.sm,padding:`${SP.sm}px ${SP.md}px`}}>
        <span style={{width:10,height:10,borderRadius:"50%",background:kit,flexShrink:0,boxShadow:"0 0 0 1px "+TH.cardBorder}}/>
        <NomeSquadra182 as="span" team={team} style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text,flex:1,minWidth:0}}/>
        <span className="cpm-num" style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.muted,background:TH.surface2,borderRadius:RAD.pill,padding:"2px 8px"}}>{_fmtOf(rr)}</span>
      </div>):(()=>{const _c=team.c||team.col;const _k=inkSu945(_c);return(<div data-cpm="formaz2010" style={{display:"flex",alignItems:"center",gap:SP.sm,padding:`${SP.sm-2}px ${SP.md}px`,background:_c,color:_k,...bordoStriscia1985(_c,team.c2||team.col2)}}>
        <TeamBadge team={team} size={20}/>
        <NomeSquadra182 as="span" team={team} style={{fontSize:FS.small,fontWeight:FW.black,color:_k,flex:1,minWidth:0,textTransform:"uppercase",letterSpacing:.5,fontFamily:FONT_TV}}/>
        <span title="Maglia" style={{width:10,height:10,borderRadius:"50%",background:kit,flexShrink:0,boxShadow:"0 0 0 1.5px "+_k}}/>
        <span className="cpm-num" style={{fontSize:FS.caption,fontWeight:FW.bold,color:TINTE.testo,background:"rgba(9,12,20,0.72)",borderRadius:RAD.pill,padding:"2px 8px"}}>{_fmtOf(rr)}</span>
      </div>);})()}
      <div data-cpm={_g3837?"campo3837":undefined} style={_g3837?{position:"relative",overflow:"hidden",background:"repeating-linear-gradient(0deg,#2a6a2e 0 34px,#317a36 34px 68px)",padding:_c24?"6px 2px 7px":"8px 2px 10px",..._pc3837?{flex:1,minHeight:"clamp(380px,calc(100vh - 360px),780px)",display:"flex",flexDirection:"column",justifyContent:"space-evenly"}:{}}:{background:"repeating-linear-gradient(0deg,#2c6a2f 0 22px,#2f7334 22px 44px)",padding:_c24?"4px 2px 5px":"8px 2px 10px"}}>
        {_g3837&&_campo3837(team&&(team.c||team.col))}
        {rosterRows(rr).map((row,ri,_rows)=>(
          <div key={ri} style={{display:"flex",justifyContent:"center",gap:3,flexWrap:"wrap",marginBottom:_c24?0:2,padding:gap204?`${Math.floor(gap204/2)}px 0 ${Math.ceil(gap204/2)}px`:0,...(_g3837?{position:"relative",zIndex:1}:{})}}>
            {row.map((pl,pi)=>_in3837((()=>{const isP=!!player&&pl.name===player.name;const _r=_R257(rr,pl);return isP?(
              _g339?(<div key={pi} data-cpm="eroe339" className={_g3837?"cpm-eroe3837":undefined} style={{position:"relative"}}>{_g3837&&<span aria-hidden="true" className="cpm-faro3837"/>}<JerseyIcon color={kit} number={pl.num} name={pl.name} isPlayer={true} divisa339={true} size={_js24} labelW={_lw112(row.length)} pattern={kitPatternFor(team,false,kit)} color2={team&&team.c2}/>{_r&&<SegnoR257 abs/>}</div>):
              <div key={pi} data-cpm="eroe339" style={{boxShadow:"0 0 0 2px #ffffff",borderRadius:RAD.sm,padding:1,position:"relative"}}><JerseyIcon color={kit} number={pl.num} name={pl.name} isPlayer={true} size={_js24} labelW={_lw112(row.length)}/>{_r&&<SegnoR257 abs/>}</div>
            ):_r?(<div key={pi} style={{position:"relative"}}><JerseyIcon color={kit} number={pl.num} name={pl.name} isPlayer={false} size={_js24} labelW={_lw112(row.length)} pattern={kitPatternFor(team,false,kit)} color2={team&&team.c2}/><SegnoR257 abs/></div>)
            :(<JerseyIcon key={pi} color={kit} number={pl.num} name={pl.name} isPlayer={false} size={_js24} labelW={_lw112(row.length)} pattern={kitPatternFor(team,false,kit)} color2={team&&team.c2}/>);})(),pi,ri,_rows.length,pi,lato))}
          </div>))}
      </div>
    </Card>);
    const pr=oppTactic?clamp(oppTactic.pressure||0,0,100):0,prC=pr>66?TH.danger:pr>40?TH.warning:TH.success;
    return(
    <div data-cpm="formazioni23" ref={ref204} data-gap204={gap204} data-pc3837={_pc3837?"1":undefined} style={{width:"100%",maxWidth:_pc3837?1180:640,margin:"0 auto",display:"flex",flexDirection:"column",gap:_c24?SP.sm:SP.md}}>
      {_g3837&&<style>{"@keyframes cpmIn3837{from{opacity:0;transform:translateY(14px) scale(.82)}to{opacity:1;transform:none}}.cpm-in3837{animation:cpmIn3837 .34s cubic-bezier(.2,.9,.3,1.25) backwards}.cpm-in3837 svg,[data-cpm=campo3837] svg{filter:drop-shadow(0 3px 2px rgba(0,0,0,.45))}.cpm-faro3837{position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;transform:translate(-50%,-55%);border-radius:50%;background:radial-gradient(circle,rgba(253,214,99,.70) 0%,rgba(253,214,99,.24) 40%,transparent 68%);pointer-events:none;z-index:-1;animation:cpmFaro3837 2.4s ease-in-out infinite}.cpm-eroe3837{isolation:isolate}@keyframes cpmFaro3837{0%,100%{opacity:.75}50%{opacity:1}}@media (prefers-reduced-motion:reduce){.cpm-faro3837{animation:none}}"}</style>}
      <Card style={{padding:`${SP.md}px ${SP.lg}px`}}>
        {/* le due colonne laterali hanno la stessa larghezza minima (a destra un gemello invisibile del tasto): il titolo resta al
            centro della testata e, se non ci sta, va a capo invece di passare sotto «Indietro» (etichette lunghe delle coppe a 360 px) */}
        {_g339?(<div data-cpm="testata339" style={{display:"grid",gridTemplateColumns:"minmax(max-content,1fr) minmax(0,auto) minmax(max-content,1fr)",alignItems:"center",gap:SP.xs}}>
          <div style={{display:"flex",justifyContent:"flex-start"}}>{onBack&&<button data-cpm="indietro294" onClick={onBack} aria-label="Indietro: torna al pre-partita" title="Indietro (Esc)" style={{flex:"0 0 auto",minHeight:44,minWidth:44,padding:`0 ${SP.sm}px`,marginLeft:-SP.sm,background:"none",border:`1px solid ${TH.divider}`,borderRadius:RAD.sm,color:TH.text,fontSize:FS.small,fontWeight:FW.bold,fontFamily:"inherit",cursor:"pointer",whiteSpace:"nowrap"}}>← Indietro</button>}</div>
          <div style={{minWidth:0,maxWidth:"100%",textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
            <span data-cpm="titolo339" style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.muted,textTransform:"uppercase",letterSpacing:.8,textAlign:"center"}}>Formazioni · {_lbl}</span>
            {euroRound&&<span data-cpm="giornata339" style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text,textAlign:"center"}}>{euroRound}</span>}
          </div>
          <div aria-hidden="true" style={{display:"flex",justifyContent:"flex-end"}}>{onBack&&<span style={{visibility:"hidden",display:"inline-flex",alignItems:"center",minHeight:44,minWidth:44,padding:`0 ${SP.sm}px`,marginRight:-SP.sm,border:`1px solid ${TH.divider}`,borderRadius:RAD.sm,fontSize:FS.small,fontWeight:FW.bold,whiteSpace:"nowrap"}}>← Indietro</span>}</div>
        </div>):(
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:SP.sm,flexWrap:"wrap"}}>
          {/* [giro 294 PO-566 «non c'e' modo di tornare indietro» — rosso __CPM_NO_G294 (LiveMatch non passa onBack)] in testata, dove si guarda entrando:
              in fondo alla pagina, su telefono, tre pulsanti in riga non ci stanno. Riporta al pre-partita; la partita resta la stessa. */}
          {onBack&&<button data-cpm="indietro294" onClick={onBack} aria-label="Indietro: torna al pre-partita" title="Indietro (Esc)" style={{flex:"0 0 auto",minHeight:44,minWidth:44,padding:`0 ${SP.md}px`,marginLeft:-SP.sm,background:"none",border:`1px solid ${TH.divider}`,borderRadius:RAD.sm,color:TH.text,fontSize:FS.small,fontWeight:FW.bold,fontFamily:"inherit",cursor:"pointer"}}>← Indietro</button>}
          <span style={{flex:"1 1 auto",minWidth:0,fontSize:FS.caption,fontWeight:FW.bold,color:TH.muted,textTransform:"uppercase",letterSpacing:.8}}>Formazioni · {_lbl}</span>
          {euroRound&&<span style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text}}>{euroRound}</span>}
        </div>)}
        {/* [giro 2558 · PO-2785] stemmi e nomi delle due squadre stanno gia' nella fascia di ogni formazione, subito sotto: la riga «A VS B» in testata li ripeteva. Lo spazio va ai campetti (gap204). Rosso __CPM_NO_G2558 */}
        {!via2549(2558)&&<div data-cpm="vs2558" style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"center",gap:SP.sm,marginTop:SP.md}}>
          <div style={{display:"flex",alignItems:"center",gap:SP.sm,minWidth:0}}><TeamBadge team={homeTeam} size={36}/><NomeSquadra182 as="span" team={homeTeam} style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text}}/></div>
          <span style={{fontSize:FS.body,fontWeight:FW.black,color:TH.faint}}>VS</span>
          <div style={{display:"flex",alignItems:"center",gap:SP.sm,minWidth:0,justifyContent:"flex-end"}}><NomeSquadra182 as="span" team={awayTeam} style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text,textAlign:"right"}}/><TeamBadge team={awayTeam} size={36}/></div>
        </div>}
      </Card>
      {/* [23/09 POC — collaudo PO «i cognomi vengono tagliati? hai molto spazio, sfruttalo!»] le due formazioni una sotto
          l'altra a tutta larghezza: ogni maglia ha ~85 px di etichetta invece di 38, i cognomi entrano interi */}
      {typeof _F2794==='function'&&_F2794()&&panca2797&&<Card data-cpm="panchina2797" role="status"><b style={{display:"block",fontSize:FS.bodyLg,color:TINTE.oro}}>Parti dalla panchina</b><span style={{fontSize:FS.body,color:TH.text,lineHeight:1.4}}>Il mister ha scelto gli undici qui sotto. Entrerai a partita iniziata.</span></Card>}
      {_pc3837?(<div data-cpm="affiancate3837" style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"stretch",gap:SP.md}}>
        <Pannello team={homeTeam} rr={_homeNums} kit={homeKitCol} lato={0}/>
        <div aria-hidden="true" style={{display:"flex",alignItems:"center",justifyContent:"center",width:56}}><span style={{width:56,height:56,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:FONT_TV,fontWeight:FW.black,fontSize:FS.bodyLg,color:TINTE.testo,background:"linear-gradient(135deg,"+((homeTeam&&homeTeam.c)||"#334155")+" 0 50%,"+((awayTeam&&awayTeam.c)||"#334155")+" 50% 100%)",boxShadow:"0 0 0 3px rgba(9,12,20,0.9),0 6px 18px rgba(0,0,0,0.5)",textShadow:"0 1px 3px rgba(0,0,0,0.8)"}}>VS</span></div>
        <Pannello team={awayTeam} rr={_awayNums} kit={awayKitCol} lato={1}/>
      </div>):(<>
      <Pannello team={homeTeam} rr={_homeNums} kit={homeKitCol} lato={0}/>
      <Pannello team={awayTeam} rr={_awayNums} kit={awayKitCol} lato={1}/></>)}
      {_c24?(<div data-cpm="formaz-piede1546" ref={(p)=>{/* [giro 1546 · PO-1773] a 360x640 col testo grande le due formazioni spingevano «Ingresso in campo» sotto il bordo (668-750 px su 640): ora i due tasti restano attaccati al fondo visibile, le formazioni scorrono sopra. Come il giro 1296: il piede scende del padding dello scorritore. Rosso __CPM_NO_G1546 */try{if(!p||window.__CPM_NO_G1546)return;const sc=p.closest(".cpm-scroll");if(!sc)return;const pb=parseFloat(getComputedStyle(sc).paddingBottom)||0;p.style.bottom=(-pb)+"px";p.style.marginBottom=(-pb)+"px";}catch(_e){}}} style={(typeof window!=='undefined'&&window.__CPM_NO_G1546)?{display:"flex",gap:SP.sm}:{display:"flex",gap:SP.sm,position:"sticky",bottom:0,zIndex:5,padding:"10px 0 calc(10px + env(safe-area-inset-bottom,0px))",background:`linear-gradient(to top, ${TH.bg} 72%, transparent)`}}>
        <Btn data-pesante213=""/* [giro 213] monta la scena 3D: 1,3 s di filo principale misurati dopo il clic */ onClick={onSkip} v="ghost" style={{flex:"0 0 auto"}}>Salta l'ingresso</Btn>
        <Btn data-pesante213=""/* [giro 213] monta la scena 3D: 1,3 s di filo principale misurati dopo il clic */ onClick={onContinue} v="primary" tinta235={_t1121} size="lg" style={{flex:1}}>Ingresso in campo</Btn></div>):(<>
      <Card style={{padding:`${SP.md}px ${SP.lg}px`}}>
        {/* [23/09 POC — collaudo PO «il modulo e' ridondante sotto»] il modulo e' gia' nella testata della formazione: qui resta il pressing */}
        {(oppTacticLoading||!oppTactic)?<Skeleton h={22}/>:(
          <div>
            <div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:6}}><span style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.muted,textTransform:"uppercase",letterSpacing:.8}}>Pressing avversario</span><span className="cpm-num" style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text}}>{pr}%</span></div>
              <div style={{height:6,borderRadius:RAD.pill,background:TH.track,overflow:"hidden"}}><div style={{height:"100%",width:pr+"%",background:prC,borderRadius:RAD.pill}}/></div>
            </div>
          </div>)}
      </Card>
      <Btn data-pesante213=""/* [giro 213] monta la scena 3D: 1,3 s di filo principale misurati dopo il clic */ onClick={onContinue} v="primary" tinta235={_t1121} size="lg" fw>Ingresso in campo</Btn>
      <Btn data-pesante213=""/* [giro 213] monta la scena 3D: 1,3 s di filo principale misurati dopo il clic */ onClick={onSkip} v="ghost" fw>Salta l'ingresso</Btn></>)}
    </div>);
  }
  return(
    <div style={{position:"relative",overflow:"hidden",width:"100%",maxWidth:640,margin:"0 auto",background:"linear-gradient(180deg,#0a0e1a 0%,#0d1528 100%)",borderRadius:RAD.md,padding:"0 0 12px"}}>
      <style>{"@keyframes cpmLtSlide{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}@keyframes cpmLtMeter{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes cpmLtShine{from{transform:translateX(-140%) skewX(-18deg)}to{transform:translateX(240%) skewX(-18deg)}}"}</style>
      <div style={{position:"absolute",inset:0,pointerEvents:"none",zIndex:3,background:"repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 3px)"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(120% 80% at 50% 40%, transparent 55%, rgba(0,0,0,0.45) 100%)"}}/>
      </div>
      <div style={{position:"relative",zIndex:1}}>
        {/* competition header */}
        <div style={{position:"relative",display:"flex",alignItems:"center",justifyContent:"center",padding:"9px 12px 8px",borderBottom:"2px solid "+ACC,animation:"cpmLtSlide .4s ease-out both"}}>
          <span style={{position:"absolute",left:12,top:11,fontSize:FS.caption,fontWeight:700,letterSpacing:"0.14em",color:"rgba(255,255,255,0.35)"}}>PREPARTITA</span>
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:FS.caption,fontWeight:800,letterSpacing:"0.12em",color:"rgba(255,255,255,0.85)",textTransform:"uppercase"}}>{contextLabel||(_isEuro?_ecFull122:(homeTeam?.lg||"Campionato"))}</div>{/* [6.42.0] contextLabel (Coppa Nazionale/Nazionale/…) ha priorità sul fallback lega: prima una gara di COPPA mostrava «LEGA B» perché usava homeTeam.lg */}
            {euroRound&&<div style={{fontSize:FS.caption,fontWeight:600,letterSpacing:"0.06em",color:"rgba(255,255,255,0.45)",marginTop:1}}>{euroRound}</div>}{/* [7.32.7 collaudo PO] il turno si mostra per OGNI competizione (giornata campionato/turno coppa), non solo euro */}
          </div>
        </div>
        {/* VS hero band */}
        <div style={{position:"relative",height:"clamp(112px,32vw,140px)",overflow:"hidden",marginTop:6,animation:"cpmLtSlide .4s ease-out 80ms both"}}>
          <div style={{position:"absolute",inset:0,clipPath:"polygon(0 0,58% 0,42% 100%,0 100%)",background:"linear-gradient(90deg,"+_rgba(homeKitCol,0.14)+", transparent 78%)"}}/>
          <div style={{position:"absolute",inset:0,clipPath:"polygon(58% 0,100% 0,100% 100%,42% 100%)",background:"linear-gradient(270deg,"+_rgba(awayKitCol,0.14)+", transparent 78%)"}}/>
          <div style={{position:"absolute",left:"50%",top:"-10%",width:3,height:"120%",transform:"skewX(-18deg)",background:"linear-gradient(180deg,transparent,"+ACC+",transparent)",boxShadow:"0 0 10px rgba(245,158,11,0.6)"}}/>
          <div style={{position:"absolute",left:0,top:0,width:4,height:"100%",background:"linear-gradient(180deg,transparent,"+homeKitCol+",transparent)",boxShadow:"0 0 12px "+_rgba(homeKitCol,0.55)}}/>
          <div style={{position:"absolute",right:0,top:0,width:4,height:"100%",background:"linear-gradient(180deg,transparent,"+awayKitCol+",transparent)",boxShadow:"0 0 12px "+_rgba(awayKitCol,0.55)}}/>
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 14px"}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"flex-start",minWidth:0}}>
              <TeamBadge team={homeTeam} size={46}/>
              <div style={{fontSize:"clamp(22px,7vw,30px)",fontWeight:900,letterSpacing:"0.04em",color:"#f1f5f9",marginTop:2}}>{homeTeam?.a}</div>
              <NomeSquadra182 as="div" team={homeTeam} style={{fontSize:FS.caption,fontWeight:600,color:"rgba(255,255,255,0.5)",maxWidth:"32vw"}}/>
              {_pipRow(homeTeam?.p,false)}
            </div>
            <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",minWidth:0,textAlign:"right"}}>
              <TeamBadge team={awayTeam} size={46}/>
              <div style={{fontSize:"clamp(22px,7vw,30px)",fontWeight:900,letterSpacing:"0.04em",color:"#f1f5f9",marginTop:2}}>{awayTeam?.a}</div>
              <NomeSquadra182 as="div" team={awayTeam} style={{fontSize:FS.caption,fontWeight:600,color:"rgba(255,255,255,0.5)",maxWidth:"32vw"}}/>
              {_pipRow(awayTeam?.p,true)}
            </div>
          </div>
          <div style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)"}}>
            <svg width={52} height={52} viewBox="0 0 52 52">
              <path d="M26 3 A23 23 0 0 0 26 49 Z" fill={_rgba(homeKitCol,0.26)}/>
              <path d="M26 3 A23 23 0 0 1 26 49 Z" fill={_rgba(awayKitCol,0.26)}/>
              <circle cx={26} cy={26} r={23} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={1}/>
              <circle cx={26} cy={26} r={24.5} fill="none" stroke={ACC} strokeWidth={1.5}/>
              <text x={26} y={27} textAnchor="middle" dominantBaseline="central" fontSize={15} fontWeight={900} fill="#f1f5f9">VS</text>
            </svg>
          </div>
        </div>
        {/* formation panels */}
        <div style={{display:"flex",gap:8,padding:"10px 8px 0"}}>
          {_panel(homeTeam,_homeNums,homeKitCol)}
          {_panel(awayTeam,_awayNums,awayKitCol)}
        </div>
        {/* opponent tactic — scout lower-third */}
        <div style={{margin:"12px 8px 0",padding:"7px 11px",borderRadius:RAD.sm,background:"rgba(255,255,255,0.03)",borderLeft:"4px solid "+awayKitCol,boxShadow:"inset 6px 0 10px "+_rgba(awayKitCol,0.2),animation:"cpmLtSlide .4s ease-out 160ms both"}}>
          <div style={{fontSize:FS.caption,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.45)",marginBottom:6}}>Formazione avversaria</div>
          {(oppTacticLoading||!oppTactic)?(
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{width:64,height:22,borderRadius:RAD.xs,background:"rgba(255,255,255,0.06)",position:"relative",overflow:"hidden"}}><div style={{position:"absolute",top:0,left:0,width:"60%",height:"100%",background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.12),transparent)",animation:"cpmLtShine 1.1s linear infinite"}}/></div>
              <div style={{flex:1,minWidth:150,height:8,borderRadius:RAD.xs,background:"rgba(255,255,255,0.06)",position:"relative",overflow:"hidden"}}><div style={{position:"absolute",top:0,left:0,width:"60%",height:"100%",background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.12),transparent)",animation:"cpmLtShine 1.1s linear infinite"}}/></div>
            </div>
          ):(
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <div style={{fontSize:FS.title,fontWeight:800,color:"#f8fafc",textShadow:"0 0 8px rgba(245,158,11,0.25)"}}>{oppTactic.formation}</div>
              {_dotMatrix(oppTactic.formation)}
              <div style={{marginLeft:"auto",minWidth:150,flex:1}}>
                <div style={{fontSize:FS.caption,fontWeight:800,color:ACC,marginBottom:3}}>PRESSING {oppTactic.pressure}%</div>
                <div style={{position:"relative",height:8,borderRadius:RAD.xs,overflow:"hidden",background:"rgba(255,255,255,0.08)"}}>
                  <div style={{position:"absolute",left:0,top:0,height:"100%",width:clamp(oppTactic.pressure||0,0,100)+"%",transformOrigin:"left",animation:"cpmLtMeter .6s ease-out both",background:"linear-gradient(90deg,#22c55e,#f59e0b 55%,#ef4444)"}}/>
                  <div style={{position:"absolute",inset:0,background:"repeating-linear-gradient(90deg, transparent 0 calc(10% - 1px), rgba(10,14,26,0.9) calc(10% - 1px) 10%)"}}/>
                </div>
              </div>
            </div>
          )}
          <div style={{fontSize:FS.caption,fontWeight:500,color:"rgba(255,255,255,0.28)",marginTop:6}}>Tattica deterministica</div>
        </div>
        {/* CTA */}
        <div style={{display:"flex",gap:8,flexWrap:"wrap",padding:"12px 8px 0"}}>
          <Btn onClick={onSkip} v="ghost" style={{flex:0,padding:"7px 12px",fontSize:FS.small}}>Salta</Btn>
          <Btn onClick={onContinue} fw style={{flexBasis:"100%",flex:"1 1 100%",position:"relative",overflow:"hidden",padding:"13px",fontSize:FS.body,fontWeight:800,background:"linear-gradient(135deg,#f59e0b,#d97706)",boxShadow:"0 6px 20px rgba(245,158,11,0.25)"}}>
            <span style={{position:"relative",zIndex:1}}>⚽ Ingresso in campo →</span>
            <span style={{position:"absolute",top:0,left:0,width:"40%",height:"100%",background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)",animation:"cpmLtShine 0.9s ease-out 1",pointerEvents:"none"}}/>
          </Btn>
        </div>
      </div>
    </div>
    );
}

/* WALKOUT OVERLAY */

// Kit contrast helpers
const hexToRgb=h=>{const s=h.replace('#','');const n=parseInt(s.length===3?s.split('').map(c=>c+c).join(''):s,16);return{r:(n>>16)&255,g:(n>>8)&255,b:n&255};};
const colorDist=(a,b)=>{const A=hexToRgb(a),B=hexToRgb(b);return Math.sqrt((A.r-B.r)**2+(A.g-B.g)**2+(A.b-B.b)**2);};
// Returns a contrasting kit color for the away team (alt kits: white, black, red, yellow, cyan)
const ALT_KITS=['#f0f0f0','#111111','#e53e3e','#f6c90e','#00bcd4','#e91e63','#ff5722'];
// hue (0-360, -1 se acromatico) e saturazione (0-1) per un contrasto PERCETTIVO (due rossi diversi hanno RGB-dist alta ma stesso hue → confusi).
const _hueOf=h=>{const c=hexToRgb(h),r=c.r/255,g=c.g/255,b=c.b/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(d<1e-4)return -1;let H;if(mx===r)H=((g-b)/d)%6;else if(mx===g)H=(b-r)/d+2;else H=(r-g)/d+4;H*=60;return H<0?H+360:H;};
const _satOf=h=>{const c=hexToRgb(h),mx=Math.max(c.r,c.g,c.b),mn=Math.min(c.r,c.g,c.b);return mx<1?0:(mx-mn)/mx;};
// CONFLITTO kit: RGB troppo vicini, OPPURE stessa famiglia di tonalità (hue vicino) con entrambi saturi → indistinguibili.
const kitsClash=(a,b)=>{if(colorDist(a,b)<95)return true;const ha=_hueOf(a),hb=_hueOf(b);if(ha>=0&&hb>=0&&_satOf(a)>0.28&&_satOf(b)>0.28){let dh=Math.abs(ha-hb);if(dh>180)dh=360-dh;if(dh<34)return true;}
  // [6.67.0] due divise CHIARE (es. bianco #f5f5f5 + celeste pastello #93c5fd) restano confuse sul campo 3D anche con dist>95:
  //   sotto la luce dello stadio entrambe leggono bianche e prendono pantaloncini scuri identici. Soglia alzata a 150 quando ENTRAMBE sono luminose.
  if(hexLum(a)>0.6&&hexLum(b)>0.6&&colorDist(a,b)<150)return true;
  /* [7.192.0 collaudo PO «per 2 partite consecutive le maglie si confondevano»] caso SPECULARE: due divise SCURE.
     Granata #6c1f2e vs nero #0f0f0f dà distanza RGB 99.3 — appena sopra la soglia 95, quindi «nessun conflitto» —
     ma sul campo, sotto le luci dello stadio e col darkening 3D delle tinte sature, leggono entrambe NERE.
     Nel buio il discriminante non è la distanza RGB ma la CHIAREZZA: se due divise sono entrambe scure e
     differiscono poco in luminanza, l'unico appiglio resta la tinta → serve saturazione reale su ENTRAMBE e
     tinte lontane (rosso scuro vs verde scuro si distinguono, granata vs nero no). */
  const _la=hexLum(a),_lb=hexLum(b);
  if(_la<0.26&&_lb<0.26&&Math.abs(_la-_lb)<0.16){
    const _sa=_satOf(a),_sb=_satOf(b);let _dh=999;const _ha=_hueOf(a),_hb=_hueOf(b);
    if(_ha>=0&&_hb>=0){_dh=Math.abs(_ha-_hb);if(_dh>180)_dh=360-_dh;}
    if(!(_sa>0.35&&_sb>0.35&&_dh>50))return true;
  }
  return false;};
const resolveKitConflict=(homeCol,awayCol)=>{
  if(!homeCol||!awayCol)return awayCol||'#ef4444';
  if(!kitsClash(homeCol,awayCol))return awayCol; // contrasto sufficiente (RGB + hue)
  // conflitto → maglia alternativa massimamente distinta da homeCol (e che non sia anch'essa in conflitto)
  return ALT_KITS.reduce((best,k)=>(colorDist(homeCol,k)-(kitsClash(homeCol,k)?500:0))>(colorDist(homeCol,best)-(kitsClash(homeCol,best)?500:0))?k:best,'#f0f0f0');
};
// 3D-KIT (Step A): luminanza percettiva + costruzione kit completo (maglia/pantaloncini/calzettoni/scarpe).
const hexLum=h=>{const c=hexToRgb(h);return(0.2126*c.r+0.7152*c.g+0.0722*c.b)/255;};
// kit a tinta unita per ogni parte: pantaloncini bianchi se la maglia è scura, scuri se chiara; calzettoni in tinta maglia.
const buildKit=shirt=>{const L=hexLum(shirt);return{shirt,shorts:L<0.5?'#f1f1f3':'#181826',socks:shirt,shoes:'#141418'};};
/* [7.8.0 · 7.8.2] KIT 3D — texture procedurale del pattern per la maglia CH38. LIMITE VERIFICATO (screenshot UV):
   le UV di Ch38_Shirt sono NON-lineari sulla larghezza del busto → una striscia verticale COARSE (7) collassa in
   uno split; ma ad ALTA frequenza (16) le strisce verticali mappano PULITE (busto = ~5 strisce leggibili). Le
   BANDE ORIZZONTALI (hoops) mappano sempre bene (asse V lineare). Perciò in 3D applichiamo `stripes` (16 strisce)
   e `hoops`; metà/sciarpa/maniche restano tinta unita in campo (UV irregolari → colorerebbero una manica/mezzo
   busto; le icone-maglia 2D le mostrano tutte). Ritorna CanvasTexture (cache) o null. */
const _kitTexCache={};
const kitPatternTex=(shirt,c2,pat,num)=>{/* [7.260.0 collaudo PO «i numeri escono fuori dai bordi!»] 4° arg opzionale: il numero di maglia è DIPINTO nella texture del dorso (per costruzione non può uscire dalla sagoma e si deforma con la skinning) — via il piano flottante 0.52 solo-yaw che sbordava dal busto. Mappatura UV EMPIRICA di Ch38_Shirt (metodo 7.32.7, probe uvnum75): dorso = U [0.46..0.63] con centro-spina a x=288/512 · scapole a y=128/512 · campionamento V FLIPPATO (flipY: il glifo va disegnato specchiato in verticale per uscire dritto). */
  /* [7.168.0 collaudo PO «maglie più moderne anche nel live match»] +pat 'solid': anche i kit tinta unita passano
     per la texture (darkening 7.8.2 BAKATO nella base, identico al vecchio material-color) e TUTTI i kit ricevono
     uno shading tessuto verticale (luce sul petto → ombra all'orlo) → profondità da broadcast, zero flat. */
  if(typeof document==='undefined'||typeof THREE==='undefined'||(pat!=='hoops'&&pat!=='stripes'&&pat!=='stripesw'&&pat!=='band'&&pat!=='vband'&&pat!=='solid'))return null;
  const key=shirt+'|'+c2+'|'+pat+(num!=null?'|#'+num:'');if(_kitTexCache[key])return _kitTexCache[key];
  const S=512,cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d');
  let _base=shirt;
  if(pat==='solid'){try{const _c=new THREE.Color(shirt),_h={};_c.getHSL(_h);const _dim=1-_h.s*0.60*(0.45+0.55*(1-_h.l));_base='#'+_c.multiplyScalar(_dim).getHexString();}catch(_e){}}
  x.fillStyle=_base;x.fillRect(0,0,S,S);
  if(pat==='stripes'){x.fillStyle=c2;const n=16,w=S/n;for(let i=1;i<n;i+=2)x.fillRect(Math.round(i*w),0,Math.ceil(w),S);}
  else if(pat==='stripesw'){/* [7.328.0 collaudo PO «PSG a strisce verticali larghe blu e rosso»] stesse colonne
    della griglia 16 PROVATA sulle UV CH38 (7.8.2: a bassa frequenza le strisce collassano), ma riempite a COPPIE
    → 4 barre c2 larghe il doppio, alternate al fondo. Stessa mappatura pulita, lettura «larga». */
    x.fillStyle=c2;const n=16,w=S/n;for(let i=3;i<n;i+=4){x.fillRect(Math.round(i*w),0,Math.ceil(w*2),S);}
    /* fase i=3 (non 1): il centro-petto delle UV CH38 sta nella colonna 2 (U~0.156, misura vband 7.280.0) —
       con la fase 1 il petto cadeva DENTRO la barra c2 e la maglia leggeva del colore sbagliato */}
  else if(pat==='vband'){/* [7.280.0 collaudo PO «la maglia dell'Ajax deve essere con la striscia verticale rossa larga come nella realtà»]
    FASCIA VERTICALE CENTRALE. Il fondo prende il colore SECONDARIO e la banda il colore sociale. L'ancora non
    poteva essere indovinata: il numero sul dorso sta a U~0.5625 (7.260.0) ma il PETTO non era mai stato mappato.
    Misurato con la sonda `kit-uv-front-probe` (16 colonne numerate, ripresa frontale): il centro del petto cade
    nella colonna 2/16, cioè U~0.156 → banda x 0.105..0.21 di 512. Larga come quella vera, non un filo. */
    x.fillStyle=c2;x.fillRect(0,0,S,S);
    x.fillStyle=shirt;x.fillRect(Math.round(S*0.105),0,Math.round(S*0.105),S);
    /* la fascia vera prosegue sul DORSO: ancora nota (centro-spina U 0.5625, la stessa del numero) → il numero
       finisce dentro la banda, bianco su rosso, come sulla maglia reale. */
    x.fillRect(Math.round(S*0.5625-S*0.0525),0,Math.round(S*0.105),S);}
  else if(pat==='band'){/* [7.155.0] fascia orizzontale sul petto (Sampdoria): bianca, centro c2, bordi neri */
    const y0=Math.round(S*0.40),bh=Math.round(S*0.18);
    x.fillStyle='#f4f4f4';x.fillRect(0,y0,S,bh);
    x.fillStyle='#111';x.fillRect(0,y0,S,Math.round(S*0.012));x.fillRect(0,y0+bh-Math.round(S*0.012),S,Math.round(S*0.012));
    x.fillStyle=c2;x.fillRect(0,y0+Math.round(bh*0.36),S,Math.round(bh*0.28));}
  else if(pat==='hoops'){x.fillStyle=c2;const n=8,h=S/n;for(let i=1;i<n;i+=2)x.fillRect(0,Math.round(i*h),S,Math.ceil(h));}
  /* [7.169.0 collaudo PO «non tutte le maglie per la stessa texture, rispettare la realtà!»] BUG 7.168.0: il ramo
     finale era un ELSE nudo → anche pat='solid' disegnava le HOOPS (ogni tinta unita usciva a bande bianche).
     Ora hoops è esplicito e 'solid' resta LISCIA (solo base scurita + shading tessuto). */
  {const gr=x.createLinearGradient(0,0,0,S);gr.addColorStop(0,'rgba(255,255,255,0.085)');gr.addColorStop(0.45,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,0.15)');x.fillStyle=gr;x.fillRect(0,0,S,S);}/* [7.168.0] shading tessuto */
  if(num!=null){/* [7.260.0] numero sul dorso: centro-spina (288,128) verificato con screenshot, flip verticale (flipY), fit-to-width per i 2 cifre */
    const _ns=String(num);x.save();x.translate(288,128);x.scale(1,-1);
    let _fs=64;x.font='bold '+_fs+'px Arial, sans-serif';while(_fs>40&&x.measureText(_ns).width>82){_fs-=4;x.font='bold '+_fs+'px Arial, sans-serif';}
    x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=8;x.strokeStyle='rgba(10,12,18,0.92)';x.strokeText(_ns,0,0);x.fillStyle='#ffffff';x.fillText(_ns,0,0);x.restore();}
  const t=new THREE.CanvasTexture(cv);t.needsUpdate=true;t.anisotropy=4;_kitTexCache[key]=t;return t;
};
if(typeof window!=='undefined'&&!window.__CPM_STORE_BUILD){window.__CPM_kitPatternTex=kitPatternTex;}// [7.260.0] hook probe numeri maglia (test-only)
/* [6.2.0 KIT-1] GUARDAROBA DIVISE PER CLUB (direttiva PO: identita cromatica per club, mai azzurro di default).
   Tre divise deterministiche dai colori sociali (zero campi save): Home = colori sociali; Away = seconda maglia
   di IDENTITA (c2 se leggibile contro la Home, altrimenti neutro chiaro/scuro VELATO del colore sociale, sfumatura
   unica per club); Third = tinta di carattere dalla palette, stabile per club (hash su id), mai in conflitto con Home/Away. */
const KIT_PALETTE=['#f6c90e','#ff7a1a','#7c3aed','#84cc16','#e91e63','#16a34a','#7f1d1d','#0b2e6b','#f5efe0','#243b2f','#c2410c','#94a3b8','#4a044e'];
const _mixHex=(a,b,t)=>{const A=hexToRgb(a),B=hexToRgb(b),c=v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0');return '#'+c(A.r+(B.r-A.r)*t)+c(A.g+(B.g-A.g)*t)+c(A.b+(B.b-A.b)*t);};
const clubKits=(club)=>{
  if(_naz3939(club)&&NAZ_DIVISE[club.id]){const d=NAZ_DIVISE[club.id];return {home:{shirt:club.c,accent:club.c2||'#ffffff',name:'Home'},away:{shirt:d[0],accent:club.c,name:'Away'},third:{shirt:d[1],accent:club.c,name:'Third'}};}
  const c=(club&&club.c)||'#2563eb',c2=(club&&club.c2)||'#ffffff',key=String((club&&(club.id||club.n))||c);
  const _neu=hexLum(c)<0.5?'#f2f1ec':'#15151c';
  const _awT=0.08+(hashStr(key+':aw')%5)*0.02; /* velatura hash-variata: club con gli stessi colori sociali → sfumature diverse */
  let awayShirt=(c2&&!kitsClash(c,c2)&&colorDist(c,c2)>=120)?((_satOf(c2)<0.2&&!kitsClash(c,_mixHex(c2,c,_awT)))?_mixHex(c2,c,_awT):c2):_mixHex(_neu,c,_awT+0.06);
  if(kitsClash(c,awayShirt))awayShirt=_mixHex(_neu,c2,0.14);
  if(kitsClash(c,awayShirt))awayShirt=_neu;
  const h0=hashStr(key+':third')%KIT_PALETTE.length;let third=KIT_PALETTE[h0];
  for(let i=0;i<KIT_PALETTE.length;i++){const k=KIT_PALETTE[(h0+i)%KIT_PALETTE.length];if(!kitsClash(c,k)&&!kitsClash(awayShirt,k)){third=k;break;}}
  const _thV=_mixHex(third,c,0.10+(hashStr(key+':veil')%4)*0.025);
  if(!kitsClash(c,_thV)&&!kitsClash(awayShirt,_thV))third=_thV;
  return {home:{shirt:c,accent:c2,name:'Home'},away:{shirt:awayShirt,accent:c,name:'Away'},third:{shirt:third,accent:c2,name:'Third'}};
};
/* Selezione automatica pre-partita: la squadra di casa veste la Home; l ospite la PRIMA divisa del SUO guardaroba
   che non confligge (Home poi Away poi Third: se puo, gioca coi propri colori) — fallback: massimo contrasto. */
/* [7.302.0 collaudo PO «occhio ai colori delle maglie, non devono confondersi le due squadre»]
   COLORE PERCEPITO di una divisa. `kitsClash` confrontava solo il colore BASE, ma in campo il 3D dipinge
   il PATTERN del club (7.8.3): una maglia bianca a strisce NERE (Torino Athletic) non legge bianca — legge
   grigio-scura, e contro un verde bosco scuro (FC Leões) le due squadre si confondono, esattamente come nel
   collaudo. Qui la base viene miscelata con l'accento secondo la copertura reale del motivo, e il risultato
   e' cio' che l'occhio vede a distanza: e' QUELLO che va confrontato. */
const _PAT_COVER={stripes:0.50,hoops:0.46,halves:0.50,band:0.26,vband:0.26,sash:0.22,sleeves:0.24};
const kitPerceived=(hex,c2,pat)=>{try{
  const k=_PAT_COVER[pat||'solid'];if(!k||!c2)return hex;
  const a=hexToRgb(hex),b=hexToRgb(c2);if(!a||!b)return hex;
  const mix=(u,v)=>Math.round(u+(v-u)*k),h2=(v)=>('0'+Math.max(0,Math.min(255,v)).toString(16)).slice(-2);
  return '#'+h2(mix(a.r,b.r))+h2(mix(a.g,b.g))+h2(mix(a.b,b.b));
}catch(_e){return hex;}};
const selectMatchKits=(homeClub,awayClub)=>{
  const hk=clubKits(homeClub),ak=clubKits(awayClub),homeShirt=hk.home.shirt;
  /* [7.302.0] la lista d'emergenza non e' piu' UNA sola divisa neutra: dopo Home/Away/Third arrivano il
     bianco, il quasi-nero e l'intera KIT_PALETTE a tinta unita (quindi percepito == base). Cosi' una
     divisa che stacca DAVVERO esiste quasi sempre, invece di ripiegare sul «meno peggio». */
  const _EMG=['#f2f1ec','#15151c'].concat(KIT_PALETTE.filter(c=>c!=='#f5efe0'));
  const cands=[ak.home,ak.away,ak.third].concat(_EMG.map(c=>({shirt:c,accent:c,name:'Third'})));
  /* [7.302.0] il confronto avviene sul colore PERCEPITO: in campo entrambe le squadre indossano il MOTIVO
     del proprio club (7.8.3), quindi e' la miscela base+accento a doversi distinguere, non la sola base.
     La 4a candidata d'emergenza e' a tinta unita per costruzione. */
  const _hp=(typeof kitPatternFor==='function')?kitPatternFor(homeClub):null;
  const _ap=(typeof kitPatternFor==='function')?kitPatternFor(awayClub):null;
  const homePerc=kitPerceived(homeShirt,hk.home.accent,_hp);
  const _perc=(k,i)=>kitPerceived(k.shirt,k.accent,i<(_naz3939(awayClub)?1:3)?_ap:null);/* le divise d'emergenza sono tinta unita */
  /* [7.302.0] e senza regalare all'ospite un AZZURRO che non e' suo: prima passata escludendo le tinte
     ciano/azzurre non sociali (la vecchia trappola del resolver pre-6.2), seconda passata senza vincolo. */
  const _cyan=(h)=>{try{const H=_hueOf(h);return H>=168&&H<=215&&_satOf(h)>0.3;}catch(_e){return false;}};
  const _awayIsCyan=_cyan(awayClub&&awayClub.c)||_cyan(awayClub&&awayClub.c2);
  let pick=cands.find((k,i)=>!kitsClash(homePerc,_perc(k,i))&&(_awayIsCyan||!_cyan(k.shirt))&&!(_naz3939(awayClub)&&kitsClash(homeShirt,k.shirt)));/* Nazionali: anche il colore di base, o il 3D la cambierebbe di nuovo */
  if(!pick)pick=cands.find((k,i)=>!kitsClash(homePerc,_perc(k,i)));
  if(!pick)pick=cands.reduce((b,k,i)=>colorDist(homePerc,_perc(k,i))>colorDist(homePerc,_perc(b,cands.indexOf(b)))?k:b,cands[0]);
  return {homeShirt,homeAccent:hk.home.accent,awayShirt:pick.shirt,awayAccent:pick.accent,awayKitName:pick.name};
};
/* [bug 30/12 · Antonio «Il colore dei portieri, delle maglie dei portieri nella partita 2D è differente da quella della partita 3D»]
   UN COLORE DEI PORTIERI PER TUTTI. Il 2D sceglieva da cinque tinte sue (_gk917: giallo, ciano, rosa, lime, arancio, soglia 170), il 3D da
   sette (nero, giallo, verde, fucsia, bianco, ciano, arancio, il piu' lontano dalle due maglie), presentazione e parata da altre due liste:
   lo stesso portiere cambiava maglia passando dal campo 2D alla scena. Ora decide questa funzione, con la regola del 3D (che e' il
   riferimento), per i due portieri: casa = portiere della squadra sul lato «home» del 3D, osp = l'altro. Due vincoli in piu' per il 2D, che
   valgono anche nel 3D perche' il colore e' uno: niente verde come l'erba (il verde #16a34a sul prato spariva) e lontano anche dai pallini
   del 2D (_kit917, che schiarisce le maglie verdi e separa le maglie vicine). Rosso window.__CPM_NO_GGK3012 = le liste di prima.
   Guardiano npm run portieri-3012. */
const GK_POOL3012=['#1d1d1f','#facc15','#16a34a','#db2777','#e5e7eb','#06b6d4','#f97316'];
function erbaGk3012(h){try{const c=hexToRgb(h);if(!c)return false;const L=(0.2126*c.r+0.7152*c.g+0.0722*c.b)/255;return c.g>c.r+12&&c.g>c.b+12&&Math.abs(L-0.36)<0.20;}catch(_e){return false;}}
function portieri3012(casa,osp){try{const A=casa||'#2563eb',B=osp||'#dc2626',ev=[A,B];
    try{if(typeof _kit917==='function'){const k=_kit917(A,B),hx=r=>'#'+r.map(v=>('0'+Math.max(0,Math.min(255,Math.round(v))).toString(16)).slice(-2)).join('');ev.push(hx(k.casa),hx(k.osp));}}catch(_e){}
    const pool=GK_POOL3012.filter(c=>!erbaGk3012(c));
    let a=pool[0],ba=-1;for(const k of pool){const m=Math.min.apply(null,ev.map(e=>colorDist(e,k)));if(m>ba){ba=m;a=k;}}
    let b=pool[1],bb=-1;for(const k of pool){const m=Math.min.apply(null,ev.map(e=>colorDist(e,k)).concat([colorDist(a,k)]));if(m>bb){bb=m;b=k;}}
    return{casa:a,osp:b};}catch(_e){return{casa:'#facc15',osp:'#db2777'};}}
if(typeof window!=='undefined'&&!window.__CPM_STORE_BUILD){window.__CPM_GK3012=portieri3012;}
if(typeof window!=='undefined'&&!window.__CPM_STORE_BUILD){window.__CPM_clubKits=clubKits;window.__CPM_kitSel=selectMatchKits;window.__CPM_kitsClash=kitsClash;/* [7.192.0] predicato esposto alla probe divise */}
// 3D-VARIETY (Step B): aspetto deterministico per giocatore (CH38 consente altezza/corporatura/pelle/capelli/calvizie).
// I toni pelle/capelli MOLTIPLICANO la texture reale del modello → restano plausibili.
// toni MOLTIPLICATIVI vicini al bianco (la texture CH38 ha già un incarnato): variazione sottile, non scurire troppo (evita "tutti neri").
const SKIN_TONES=['#fff2e8','#ffe9d8','#f7dcc4','#eccdb0','#dcb896','#c9a07c','#b08862'];
const HAIR_COLS=['#1a1410','#2e2018','#4a3220','#6b4a28','#9a7034','#c9a86a','#2b2b2b','#a84b2d'];
// mixer intero con avalanche (seed adiacenti → output ben distribuiti, evita i bucket collassati di DJB2+modulo).
const _mix32=x=>{x=(x>>>0);x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);x^=x>>>16;return x>>>0;};
// da un seed intero stabile → caratteristiche fisiche immutabili (stesso seed = stesso aspetto, sempre). Ogni attributo da un mix indipendente (salt) → decorrelati.
const appearanceFromSeed=seed=>{const s=(seed>>>0),r=salt=>_mix32(s+Math.imul(salt,0x9e3779b9))/4294967296;
  return{height:1.82+r(1)*0.24,girth:0.93+r(2)*0.16,skin:SKIN_TONES[_mix32(s+Math.imul(3,0x9e3779b9))%SKIN_TONES.length],hair:HAIR_COLS[_mix32(s+Math.imul(4,0x9e3779b9))%HAIR_COLS.length],hairStyle:['short','side','curly','long','buzz','crop','fade','wavy','afro','mohawk'][_mix32(s+Math.imul(5,0x9e3779b9))%10],bodyType:['slim','regular','stocky'][_mix32(s+Math.imul(6,0x9e3779b9))%3],bald:r(5)<0.13};};

/* Sprint 33 C5 — contextual situation selection weighted by player stats */
/* [7.204.0] esposto alla probe di continuità territoriale (test-only, spento nella build store) */
function selectContextualSituations(all,numHL,player,seed,opts){
  var scoreCtx=opts&&opts.scoreCtx||"drawing";
  var clockCtx=opts&&opts.clock||0;
  var stats=player.stats||{};
  var ovr=player.ovr||60;
  var tiro=stats.tiro||60;
  var fisico=stats.fisico||60;
  var passaggio=stats.passaggio||60;
  var velocita=stats["velocità"]||60;
  var _oppId=opts&&opts.opponentId||null;
  var _wxFx=(opts&&opts.weatherFx)||null;/* [7.117.0] pitchFx del meteo → gate is_wet */
  var _oppRed=(opts&&opts.oppRed)||false;/* [7.117.0] espulsione avversaria in corso → gate is_opp_red */
  // [5.79.0 SIT-1/5] contesto VIVO: momentum/possesso pesano la selezione; ctx e finestre temporali
  //   (tactic.minClock/maxClock) sono FILTRI DURI → una sit incoerente non può più essere pescata
  //   (prima il mismatch veniva scoperto solo al trigger e l'highlight andava perso).
  var _mom=opts&&opts.momentum!=null?opts.momentum:50;
  var _poss=opts&&opts.possession!=null?opts.possession:50;
  var _sc3193=(opts&&opts.sc)||null;/* [giro 3193] il tabellone di adesso: «La rimonta è iniziata» non esce sullo 0-4 */
  var _excl=(opts&&opts.exclude)||[];
  var _ballX=(opts&&opts.ballX!=null)?opts.ballX:null;/* [7.204.0] dove si è fermato il gioco (0-100): pesa la continuità territoriale */
  var pool=all.filter(function(sit){
    if(typeof sitSospesa==="function"&&sitSospesa(sit))return false;/* [7.999.97 PO-086] scheda che promette un gesto senza clip: sospesa dalla pesca */
    if(sit.ctx==="losing"&&scoreCtx!=="losing")return false;
    if(sit.ctx==="winning"&&scoreCtx!=="winning")return false;
    if(_sc3193&&!puo3193((sit.text||"")+" "+(sit.intro||""),_sc3193))return false;
    var _tc=sit.tactic||{};
    if(_tc.minClock&&clockCtx<_tc.minClock)return false;
    if(_tc.maxClock&&clockCtx>_tc.maxClock)return false;
    if(_excl.indexOf(sit.text)>=0)return false;// niente ripetizioni nella stessa partita
    // Ex-club situation: mostra solo se l'avversario è realmente un ex club
    if(sit.ctx==="is_ex_club"){
      if(!_oppId)return false;
      return (player.history||[]).some(function(h){return h.clubId===_oppId||h.club===_oppId;});
    }
    // [7.116.0] Derby situation: solo se la gara è un DERBY REALE (isDerby club↔avversario)
    if(sit.ctx==="is_derby"){
      if(!_oppId||typeof isDerby!=="function")return false;
      return !!isDerby(player.club&&player.club.id,_oppId);
    }
    // [7.117.0] Meteo: la sit «campo pesante/pioggia» appare SOLO col campo bagnato (pitchFx rain/snow)
    if(sit.ctx==="is_wet"){
      return _wxFx==="rain"||_wxFx==="snow";
    }
    // [7.117.0] Uomo in più: la sit «superiorità numerica» appare SOLO dopo un'espulsione avversaria REALE
    if(sit.ctx==="is_opp_red"){
      return !!_oppRed;
    }
    return true;
  }).map(function(sit){
    var t=sit.type||"off";
    var w=10;
    if(t==="def")w=fisico>=70?13:fisico>=55?9:6;
    if(t==="special")w=ovr>=78?16:ovr>=68?9:4;
    if(t==="off"){
      var hasTiro=sit.actions.some(function(a){return a.stat==="tiro";});
      var hasPass=sit.actions.some(function(a){return a.stat==="passaggio";});
      var hasVel=sit.actions.some(function(a){return a.stat==="velocità";});
      if(hasTiro)w=Math.round(w*(0.5+tiro/120));
      else if(hasPass)w=Math.round(w*(0.5+passaggio/120));
      else if(hasVel)w=Math.round(w*(0.5+velocita/120));
    }
    // Sprint 78 — score context weighting
    if(scoreCtx==="losing"){
      if(t==="off")w=Math.round(w*1.35);
      if(t==="def")w=Math.round(w*0.70);
    }else if(scoreCtx==="winning"){
      if(t==="def")w=Math.round(w*1.20);
      if(t==="special")w=Math.round(w*0.80);
    }
    // Late-game boost for area/bordo situations
    if(clockCtx>=70&&t==="off"){
      var hasArea=sit.zones&&(sit.zones.indexOf("area")>=0||sit.zones.indexOf("bordo")>=0);
      if(hasArea)w=Math.round(w*1.25);
    }
    // [5.79.0 SIT-1] momentum/possesso come ATTUATORI della selezione: chi domina vive momenti offensivi
    //   e avanzati, chi soffre vive più difesa/transizione — l'highlight nasce dallo stato della partita.
    if(_mom>=65){if(t==="off")w=Math.round(w*1.25);if(t==="def")w=Math.round(w*0.65);}
    else if(_mom<=35){if(t==="def")w=Math.round(w*1.6);if(t==="off")w=Math.round(w*0.8);}
    if(_poss>=62&&t==="off")w=Math.round(w*1.1);
    else if(_poss<=38&&t==="def")w=Math.round(w*1.25);
    /* [7.204.0 direttiva PO «sembra davvero una partita di calcio»] LA SELEZIONE GUARDA ANCHE DOV'È IL PALLONE.
       Il picker conosceva punteggio, minuto, momentum e possesso — ma NON la posizione reale della palla: il
       momento successivo poteva quindi nascere sessanta metri più in là di dove l'azione precedente era appena
       finita, e la continuità (che riposiziona eroe e pallone sulla startZone della nuova situation) doveva
       coprire un salto di mezzo campo. Ora la distanza fra il punto in cui il gioco si è fermato e il punto in
       cui la situation COMINCIA pesa sulla selezione: preferenza MORBIDA (×1.55 se l'azione riprende lì vicino,
       fino a ×0.55 se è dall'altra parte del campo), mai un filtro — le transizioni lunghe esistono nel calcio
       (una ripartenza copre il campo), devono solo smettere di essere la norma. */
    if(_ballX!=null&&sit.startZone&&sit.startZone.x){
      var _szc=(sit.startZone.x[0]+sit.startZone.x[1])/2;
      var _gap=Math.abs(_szc-_ballX);
      w=Math.round(w*clamp(1.55-_gap*0.022,0.55,1.55));
    }
    return{sit:sit,w:Math.max(1,w)};
  });
  var result=[];var remaining=pool.slice();var s=seed;
  for(var i=0;i<numHL&&remaining.length>0;i++){
    var total=0;for(var j=0;j<remaining.length;j++)total+=remaining[j].w;
    s=((s*1664525+1013904223)&0x7fffffff);
    var r=((s%total)+total)%total;
    var acc=0;var picked=0;
    for(var k=0;k<remaining.length;k++){acc+=remaining[k].w;if(r<acc){picked=k;break;}}
    result.push(remaining[picked].sit);
    remaining.splice(picked,1);
  }
  return result;
}
if(typeof window!=='undefined'&&!window.__CPM_STORE_BUILD){try{window.__CPM_SELECT=selectContextualSituations;}catch(_e){}}
/* ========================================
   LIVE MATCH  (req #3,#4,#5,#6,#8)
======================================== */
// Sprint 34 — istruzioni tattiche mid-match (2 momenti: ~28' e ~63')
// Ordini del mister — ogni voce ha effetti reali: bonus azioni, delta possesso, delta momentum, preset formazione NPC
/* ⚠️ [7.788.0 — IL MISTER NON RIPETE LE STESSE PAROLE. Collaudo PO: «le indicazioni del mister sono
   collegate con le azioni? … devono essere davvero indicazioni utili e non ripetitive».
   MISURATO su tre partite intere (56 voci di panchina, 18,7 a partita): il COLLEGAMENTO c'e' ed e'
   solido — la sequenza lo mostra da sola, 43' sotto 0-1 «un gol e torniamo in gioco», 61' sotto 0-2
   «tutti avanti», 86' sotto 1-2 «cinque minuti, tutti in attacco», 86' avanti 3-2 «chiudi gli spazi,
   un gol subito adesso e' un disastro». Ma le voci DIVERSE erano solo il 54% (30 su 56), e la peggiore
   — «Recuperate palla alta» — usciva SEI volte, di cui QUATTRO nella stessa partita.
   La causa e' qui: ogni ordine aveva UNA sola frase. La decisione tattica giusta si ripresenta spesso
   (il punteggio resta quello, il momentum pure), e con una frase sola il mister sembra un disco.
   Ora ogni ordine ha un ventaglio `alt` di formulazioni: la DECISIONE non cambia di una virgola —
   stesso ordine, stesso bonus, stesso drift, stesso collegamento allo stato — cambiano le parole, e si
   scelgono col seme del minuto (deterministico: due partite con lo stesso seme restano identiche).
   Rosso __CPM_NO788C. */
const COACH_ORDERS={
  pressing:  {e:"🔴",txt:"Pressing alto",    ctx:"Recuperate palla alta, non lasciate costruire. Intensità massima.",  bonus:0.07,poss:-3,mom:9, drift:"midfield",alt:["Addosso a loro, non li fate ragionare. Palla alta, subito.","Aggredite la prima costruzione: il primo passaggio non deve partire."]},
  possesso:  {e:"🔵",txt:"Tieni palla",      ctx:"Rallenta, costruisci dal basso. Non regalare nulla.",                bonus:0.04,poss:8, mom:-3,drift:"midfield",alt:["Facciamola girare. Nessuna verticale forzata, aspettiamo il varco.","Palla a terra e pazienza: chi corre dietro si stanca prima."]},
  verticale: {e:"⚡",txt:"Gioco verticale",  ctx:"Cerca subito la profondità. L'attaccante è libero.",                bonus:0.09,poss:-4,mom:7, drift:"attack",alt:["Appena vedete lo spazio, dentro. Niente giri inutili.","Prima palla in avanti: l’attaccante parte, cercatelo."]},
  all_in:    {e:"⚔️",txt:"Attacco totale",   ctx:"Tutti avanti: serve un gol, e serve adesso.",             bonus:0.11,poss:-7,mom:14,drift:"attack_goal",alt:["Salite tutti: riaprirla dipende solo da noi.","Ultimo assalto: portiere a parte, voglio tutti dall’altra parte."]},
  consolida: {e:"🔒",txt:"Consolida",        ctx:"Chiudi gli spazi, non rischiare. Un gol subito adesso è un disastro.", bonus:0.03,poss:8,mom:-6,drift:"retreat",alt:["Da adesso zero rischi. Compatti, e la palla lontano dalla nostra area.","Difesa stretta e nessuna giocata di fantasia dietro. Reggiamo."]},
  cerca_gol: {e:"🎯",txt:"Cerca il gol",     ctx:"Un gol e torniamo in gioco. Muoviti nelle zone giuste.",            bonus:0.10,poss:-5,mom:11,drift:"attack_goal",alt:["Serve un gol per rientrarci: occupate l’area, qualcuno la tocca.","Alzate il baricentro, cercate l’uomo in area. Ci serve adesso."]},
  cavalca:   {e:"🔥",txt:"Cavalca il momento",ctx:"Stiamo dominando. Continua così, hai l'uomo libero.",              bonus:0.12,poss:3, mom:8, drift:"attack",alt:["Li abbiamo in pugno: insistete finche’ sono in difficolta’.","Non mollate ora, sono lunghi: c'è spazio fra le linee."]},
  intelligente:{e:"🧠",txt:"Gioca intelligente",ctx:"Sei stanco, lo vedo. Scegli il momento giusto — non sprecare.",  bonus:0.05,poss:4, mom:0, drift:"midfield",alt:["Le gambe sono pesanti: scegliete la giocata semplice, non forzate.","Risparmiate energie, giocate corto e alzate la testa prima di correre."]},
  rimonta:   {e:"🚨",txt:"ORA O MAI PIÙ",    ctx:"Mancano pochi minuti. Dimentica la tattica — VAI e non tornare.",  bonus:0.14,poss:-8,mom:18,drift:"attack_goal",alt:["Non c'è più tempo per la tattica: dentro l’area e crederci.","Tutto quello che avete, adesso. Non guardate indietro."]},
  gestisci_1:{e:"🛡️",txt:"Gestisci il vantaggio",ctx:"Un gol di vantaggio. Tienilo. Spazio zero agli avversari.",   bonus:0.04,poss:6, mom:-4,drift:"retreat",alt:["Un gol basta: teniamolo. Nessuna palla persa a metà campo.","Vantaggio in cassaforte: linee corte e niente regali."]},
  urgenza_75: {e:"⏱️",txt:"Ultima mezzora",     ctx:"Siamo al 75'. Da adesso ogni pallone conta doppio.",          bonus:0.08,poss:-3,mom:12,drift:"attack",alt:["Ultimo quarto d’ora: ogni contrasto vale doppio, svegliatevi.","Da qui alla fine si decide tutto. Concentrazione su ogni pallone."]},
  blocca_ora: {e:"🛑",txt:"Blocca il risultato",ctx:"Non regalare niente. Difendi compatti, poi riparti.",          bonus:0.03,poss:5, mom:-3,drift:"retreat",alt:["Compatti e ripartenza: non concediamo un centimetro.","Difendiamo bene e aspettiamo il loro errore. Nessuna fretta."]},
  assalto_85: {e:"🚨",txt:"ASSALTO FINALE",     ctx:"Cinque minuti. Tutti in attacco. Non tornare — vai!",         bonus:0.16,poss:-9,mom:22,drift:"attack_goal",alt:["Cinque minuti: dentro tutto quello che avete, non si torna.","È adesso o mai più. Tutti in area, la buttiamo dentro."]},
};
// Scelta intelligente dell'ordine: legge punteggio, tempo rimanente, momentum, stanchezza
/* [7.788.0] LA FORMULAZIONE, non la decisione. `selectCoachOrder` qui sotto sceglie COSA dire (ed e'
   quella collegata a punteggio, tempo, momentum e stanchezza: non si tocca). Questa sceglie CON QUALI
   PAROLE, fra la frase storica dell'ordine e le sue alternative, con un seme deterministico — stesso
   seme, stessa partita, stesse parole: due giri con lo stesso dado restano identici, come pretende il
   gate. Rosso __CPM_NO788C: torna alla frase unica. */
function coachSay(ord,seme,sc){
  try{
    if(!ord)return "";
    if(typeof window!=='undefined'&&window.__CPM_NO788C)return ord.ctx||"";
    let pool=[ord.ctx].concat(ord.alt||[]).filter(Boolean);
    if(sc)pool=vere3193(pool,sc);/* [giro 3193] «Un gol di vantaggio» non sul 4-0 */
    if(pool.length<2)return pool[0]||"";
    let h=2166136261>>>0;const k=String(seme);
    for(let i=0;i<k.length;i++){h^=k.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}
    return pool[h%pool.length];
  }catch(_e788){return (ord&&ord.ctx)||"";}
}
function selectCoachOrder(ck,score,momentum,fatigue){
  var diff=score.home-score.away;
  var tLeft=90-ck;
  var isFirstHalf=ck<46;
  if(diff<=-1&&tLeft<=12)return"rimonta";
  if(diff<=-2)return"all_in";
  if(diff===-1&&!isFirstHalf)return"cerca_gol";
  if(diff>=1&&tLeft<=18)return"gestisci_1";
  if(diff>=2)return"consolida";
  if(diff===0&&tLeft<=18)return"verticale";
  if(momentum>=72)return"cavalca";
  if(momentum<=30)return"pressing";
  if(fatigue>=68)return"intelligente";
  return isFirstHalf?"pressing":"verticale";
}
// MISTER #5 — grida BREVI da bordo campo, sincronizzate alla FASE reale (mai in contraddizione con l'azione).
/* [7.788.0 — I SERBATOI DELLE GRIDA ERANO TROPPO PICCOLI. Collaudo PO: «devono essere davvero
   indicazioni utili e non ripetitive». MISURATO su tre partite intere: 18,7 voci di panchina a
   partita, di cui TREDICI grida brevi e cinque ordini tattici — cioe' il 72% di quello che il mister
   dice sono due parole generiche. Con sette-otto frasi per famiglia e tredici estrazioni a partita, la
   ripetizione e' aritmetica: «Scala!» cinque volte, «Girala!» cinque, «Chiudi!» quattro.
   Qui ogni famiglia raddoppia, e le frasi nuove NOMINANO la situazione invece di limitarsi a un verbo:
   un mister che dice «occhio al taglio dietro» sta dando un'informazione, uno che dice «Chiudi!» sta
   riempiendo un silenzio. La scelta resta agganciata alla fase come prima (costruzione/sviluppo/
   pericolo, turno, momentum, possesso): non cambia CHI parla ne' QUANDO, cambia il ventaglio. */
const COACH_SHOUTS={
  def:["Scala!","Chiudi!","Stringi!","Copri il centro!","Raddoppia!","Attento dietro!","Tieni la linea!","Marca!",
       "Occhio al taglio dietro!","Non farti saltare!","Accorcia sul portatore!","Palla in mezzo, chiudi il corridoio!",
       "Reggi la linea, non scappare!","Tempo sul portatore, non buttarti!","Copri il secondo palo!"],
  off:["Vai sul fondo!","Crossa!","Attacca il primo palo!","Attacca il secondo palo!","Apri il gioco!","Muoviti!","Cerca la profondità!","Vai vai vai!",
       "Taglia dentro, c'è lo spazio!","Uno-due e dentro!","Alza la testa, sei libero!","Il terzino è alto: attaccalo!",
       "Palla dietro al difensore!","Vieni incontro e giragli intorno!","Terzo uomo, entra adesso!"],
  pos:["Calma!","Girala!","Tieni palla!","Cambia lato!","Gioca semplice!","Palla a terra!","Fai girare!",
       "Fai respirare la squadra!","Due tocchi, non uno!","Aspetta il momento, arriva!","Muovi loro, non la palla!",
       "Torna indietro e riparti pulito!","Non forzarla, non c'è!"],
  fin_hold:["Difendiamo!","Tutti dietro!","Restiamo concentrati!","Gestiamola!","Non rischiare!","Palla lontana!",
            "Fallo tattico se serve!","Porta via il tempo sulla rimessa!","Nessuno si allunghi adesso!","Palla in tribuna, senza pensarci!"],
  fin_push:["Pressa!","Tutti avanti!","Buttala dentro!","Non molliamo!","Dai che ci siamo!","Ancora!",
            "Palla in mezzo, qualcuno la tocca!","Anche il portiere sul corner!","Seconda palla, siate pronti!","Non uscire dall'area, restaci!"],
  fin_neutral:["Restiamo concentrati!","Massima attenzione!","Ci siamo, dai!","Ultimo sforzo!","Testa alta!",
               "Il prossimo pallone decide!","Nessun errore banale adesso!","Reggiamo e poi ripartiamo!"],
};
// fase derivata da: minuto+punteggio (finale) → tattica/possesso/momentum (offensiva/difensiva/possesso). style allenatore = bias leggero.
/* [7.542.0 collaudo PO «le indicazioni del mister sono senza senso e scollegate dalla dinamica della
   partita»] IL MISTER LEGGEVA LA STATISTICA, NON LA PARTITA. `poss` qui e' `possessionRef`, cioe' la
   percentuale CUMULATIVA che sta nella barra in alto: si muove di un punto ogni tanto e resta li'.
   Quindi la panchina gridava «Vai sul fondo! Crossa!» perche' NEL COMPLESSO della partita avevamo il 59%
   di possesso, mentre in quel momento il pallone era nella nostra area — e viceversa. E' esattamente il
   difetto tolto alla trama nel 7.532 («`possession>=50` e' la STATISTICA cumulativa — ora il drift
   consuma il TURNO»): la voce del mister non era mai stata aggiornata e leggeva ancora il numero
   sbagliato. Ora consuma i due fatti VERI che la cronaca usa da tre release — `turno` (chi ha la palla
   adesso) e `fase` (dove sta la palla adesso, gia' corretta per il lato) — e la statistica resta il
   ripiego per i percorsi che quei due non li hanno. Il vocabolario non cambia: erano le frasi giuste
   scelte col criterio sbagliato. Rosso `__CPM_NO562`. */
function pickCoachShout(ck,diff,momentum,poss,driftKey,style,last,turno,fase){
  const tLeft=90-ck;let pool;
  const _vivo=(typeof window==='undefined'||!window.__CPM_NO562)&&(turno===1||turno===-1)&&!!fase;
  if(tLeft<=10){pool=diff>=1?COACH_SHOUTS.fin_hold:diff<=-1?COACH_SHOUTS.fin_push:COACH_SHOUTS.fin_neutral;}
  else if(_vivo){
    /* la palla e' NOSTRA o LORO, e sta in costruzione / sviluppo / pericolo: sei combinazioni, tre voci.
       Loro in pericolo = stanno arrivando, si copre; noi in pericolo = siamo in area, si attacca;
       a meta' campo si palleggia, con chi non ha la palla che stringe. */
    const _nostra=(turno===1);
    if(fase==="pericolo")pool=_nostra?COACH_SHOUTS.off:COACH_SHOUTS.def;
    else if(fase==="sviluppo")pool=_nostra?COACH_SHOUTS.off:COACH_SHOUTS.def;
    else pool=_nostra?COACH_SHOUTS.pos:COACH_SHOUTS.def;
    if(style==="Difensivo"&&pool===COACH_SHOUTS.pos)pool=COACH_SHOUTS.def;
    if(style==="Offensivo"&&pool===COACH_SHOUTS.pos)pool=COACH_SHOUTS.off;
  }
  else{
    let att=driftKey==="attack"||driftKey==="attack_goal"||poss>=58||momentum>=64;
    let def=driftKey==="retreat"||driftKey==="defend_goal"||poss<=42||momentum<=36;
    if(style==="Difensivo"&&!att)def=true;if(style==="Offensivo"&&!def)att=true;// bias leggero per stile
    pool=def?COACH_SHOUTS.def:att?COACH_SHOUTS.off:COACH_SHOUTS.pos;
  }
  let s=pick(pool),tries=0;while(s===last&&tries<5){s=pick(pool);tries++;}return s;
}
const SUB_EVENTS=[
  {txt:"🔄 Cambio tattico: entra un compagno con energia fresca!",energy:15,mom:6},
  {txt:"💪 Il mister ti carica: alza il ritmo, è il tuo momento!",energy:8,mom:10},
  {txt:"🎯 Modulo più offensivo nel finale — liberi di attaccare.",energy:5,mom:12},
  {txt:"⏱️ Un compagno esce infortunato — il gruppo si compatta.",energy:0,mom:8},
];
// Sprint 77 — Situation Chaining: dedicated follow-up situations after successful assists
const CHAIN_SITS={
  header:S("✈️ Cross in area! Attacca il secondo palo.",["area"],{x:[78,96],y:[20,80]},{x:[80,90],y:[28,72]},[
    A("✈️ Colpo di testa","fisico",8,"goal","miss",14),
    A("🦵 Tiro di prima","tiro",-2,"goal","miss",12),
    A("🤝 Sponda per compagno","passaggio",3,"assist","nothing",7)
  ],false,-1,"","off",null,{pressure:"high",support:1,nearby_def:3,lanes:["central_run"],cn:{fpCross:true,fpHeader:true}}),
  mischia:S("🌀 Mischia in area! Approfitta del caos.",["area"],{x:[78,96],y:[26,74]},{x:[80,92],y:[33,67]},[
    A("🦵 Spingila dentro!","tiro",12,"goal","miss",10),
    A("🎯 Controllo e tiro","tecnica",5,"goal","miss",12),
    A("🦶 Zampata da due passi","fisico",8,"goal","miss",12)/* [6.44.0 RC] era "✈️ Di testa" ma la mischia ha bs:"feet" (palla a terra) → filterSitActions scartava SEMPRE l'azione aerea (scelta morta). Sostituita con una conclusione DI PIEDE coerente col caos a terra. */
  ],false,-1,"","off",null,{pressure:"low",support:1,nearby_def:3,lanes:[],bs:"feet"}),
  dopo_dribbling:S("⚡ L'uomo è saltato — campo aperto davanti a te!",["bordo","area"],{x:[74,94],y:[25,75]},{x:[76,86],y:[32,68]},[
    A("💥 Conclusione in corsa","tiro",6,"goal","miss",13),
    A("🌀 Punta il portiere e piazzala","tecnica",2,"goal","miss",15),
    A("↩️ Scarico al compagno libero","passaggio",4,"assist","intercept",8)
  ],false,-1,"","off",null,{pressure:"low",support:1,nearby_def:1,lanes:["central_run"],bs:"feet"}),// [5.90.0 BLK-2] il secondo momento del duello
  /* [7.201.0 direttiva PO «l'utente non deve pensare "questa è un'animazione" ma "sembra davvero una partita
     di calcio"»] LA SPONDA: quando la consegna aerea l'ha messa in mezzo L'EROE STESSO, non può essere lui a
     incornarla (era esattamente ciò che accadeva: cross dell'eroe → `CHAIN_SITS.header` = «Attacca il secondo
     palo» → l'eroe attaccava il proprio cross). Il secondo tempo aereo credibile è la SPONDA: un compagno
     prolunga di testa al primo palo e l'eroe attacca la deviazione sul secondo — la palla è stata toccata da
     un altro, il colpo di testa dell'eroe torna possibile. Niente parole della regex `chainOn` nel testo
     (nessuna catena di catene) + `it`/`bs` espliciti (intento e stato-palla bulletproof, pattern 7.56.0). */
  sponda:S("✈️ Sponda di testa del compagno sul secondo palo — attaccala!",["area"],{x:[80,96],y:[24,80]},{x:[82,92],y:[30,70]},[
    A("✈️ Incornata sul secondo palo","fisico",8,"goal","miss",14),
    A("🦵 Al volo di controbalzo","tiro",-3,"goal","miss",12),
    A("🤝 Rimetti in mezzo per il compagno","passaggio",3,"assist","nothing",7)
  ],false,-1,"","off",null,{pressure:"high",support:1,nearby_def:3,lanes:["central_run"],it:"header",bs:"aerial",cn:{fpHeader:true}}),
  second_ball:S("🎯 Secondo tempo sul rimbalzo — istinto puro!",["bordo","area"],{x:[72,94],y:[22,78]},{x:[74,86],y:[30,70]},[
    A("🦵 Tiro al volo","tiro",4,"goal","miss",15),
    A("🎯 Prima intenzione","tecnica",2,"goal","miss",13),
    A("🏃 Avanza in area","velocità",3,"goal","intercept",12)
  ],false,-1,"","off",null,{pressure:"low",support:1,nearby_def:2,lanes:[],bs:"aerial"}),
};
// Sprint 113 — Post-match coach evaluation text generator
function coachPostMatch(won,drew,goals,assists,rating,opponentPrestige,o){
  var base="";o=o||{};
  var pR=opponentPrestige||65;
  var _c2990=typeof _g2990==="function"&&_g2990();/* [giro 2990] il mister non contraddice il voto: 7,1 «Buona partita» e «mi aspetto di piu' da te» stavano insieme */
  if(won&&goals>=2)base="Partita dominata! "+goals+" gol — hai dimostrato la tua classe.";
  else if(won&&goals===1&&assists>=1)base="Vittoria meritata. "+(assists===1?"Un gol e un assist":"Un gol e "+assists+" assist")+": prestazione da leader.";/* [giro 3920] le parole seguono i numeri veri */
  else if(won)base=goals===0&&assists===0?_c2990&&rating>=6.5?"Buon lavoro, continua così. Adesso cerca anche il gol.":"Abbiamo vinto ma mi aspetto di più da te. Sii più decisivo.":"Bravo. Vittoria importante — continuiamo su questa strada.";
  else if(drew&&pR>=80)base="Pari contro una big? Rispetto, ma la vittoria era alla nostra portata.";
  else if(drew)base=goals>=1?"Un pari con un tuo gol. Ci è mancato quello della vittoria.":_c2990&&assists>=1?"Un pari che passa dal tuo assist. Ci è mancato il gol della vittoria.":"Un pari che sta stretto. Devi trovare soluzioni diverse quando si fatica a fare male.";
  else base=goals>=1?"Sconfitta che brucia. Il tuo gol non è bastato — dobbiamo fare meglio.":_c2990&&rating>=7?"Sconfitta che brucia, ma tu ci hai provato fino alla fine.":"Prestazione sotto le aspettative. Domani in campo — c'è molto su cui lavorare.";
  /* [7.999.64 collaudo PO «c'e' poco da allenarsi dopo un'eliminazione dalle coppe / tornei con la nazionale». Rosso __CPM_NO_ELIM64]
     «Domani in campo» e' la frase del campionato: dopo un'eliminazione il torneo e' finito, dopo la Nazionale si torna al club. */
  if(!won&&!drew&&(o.elim||o.nat)&&!(typeof window!=='undefined'&&window.__CPM_NO_ELIM64)){
    if(o.elim&&o.nat)base=goals>=1?"Il torneo finisce qui. Il tuo gol non è bastato — fa male a tutti.":"Il torneo finisce qui. Fa male: questa maglia meritava di più.";
    else if(o.elim)base=goals>=1?"Eliminati. Il tuo gol non è bastato — adesso la testa va al campionato.":"Eliminati. Serata amara: adesso tutte le energie sul campionato.";
    else base=goals>=1?"Sconfitta che brucia. Il tuo gol non è bastato. Torna al club e fatti trovare pronto.":"Prestazione sotto le aspettative. Torna al club e lavora: ti seguiamo.";}
  if(rating>=8.5)return base+" Personalmente sei stato il migliore — prestazione storica.";
  if(rating>=7.5)return base+" La tua valutazione individuale è alta. Così mi piaci.";
  if(rating<5.5)return base+" E la tua performance personale? Devi alzare il livello.";
  return base;
}
// Sprint 118 — bench experience pools
const _BENCH_OBS=[
  "Segui ogni movimento dalla panchina, occhi fissi sul campo.",
  "Il mister ti guarda di tanto in tanto dal bordo del campo.",
  "Ti stai riscaldando mentalmente: ogni pallone lo vivi come se fossi in campo.",
  "I tuoi compagni lottano — tu sei pronto a dare il tuo contributo.",
  "La curva inizia a scandire il tuo nome.",
  "Analizzi gli spazi, stai già ragionando da titolare.",
];
const _BENCH_WARMUP=[
  "Inizi a correre lungo la linea laterale. Il pubblico ti incita.",
  "Il preparatore atletico ti affianca: corsa, scatti, allunghi.",
  "Il mister ti chiama sotto: stai per ricevere le istruzioni.",
];
const _BENCH_ENTRY=[
  `"Entra con personalità. Abbiamo bisogno di te." — Mister`,
  `"Hai 30 minuti per fare la differenza. Spacca tutto." — Mister`,
  `"Porta energia. Corri su ogni pallone." — Mister`,
  `"Fai quello che sai fare. Ti sei allenato bene." — Mister`,
  `"Mostra di cosa sei capace. È il tuo momento." — Mister`,
];
class MatchErrorBoundary extends React.Component{
  constructor(p){super(p);this.state={err:null,info:null};}
  static getDerivedStateFromError(err){return{err};}
  componentDidCatch(err,info){this.setState({err,info});logErr168("partita",err,info&&info.componentStack);}/* [PO-168] anche nel registro */
  render(){
    if(this.state.err){
      return<div data-cpm="errore-partita-4138" style={{padding:20,background:TINTE.sup,color:TINTE.testo,fontFamily:"'Barlow','Segoe UI',sans-serif",fontSize:FS.body,borderRadius:RAD.md,margin:12,border:"1px solid "+TINTE.bordo,textAlign:"center"}}>
        <div style={{fontWeight:900,fontSize:FS.title,marginBottom:8,fontFamily:"'Barlow Condensed','Barlow',sans-serif",textTransform:"uppercase",letterSpacing:1}}>La partita si è fermata</div>
        <div style={{color:TINTE.sec,lineHeight:1.5,marginBottom:8}}>La tua carriera è al sicuro. Riprova: se si ferma ancora, il dettaglio è nel registro errori (Opzioni, Segnala un problema).</div>
        <button onClick={()=>this.setState({err:null,info:null})} style={{marginTop:9,padding:"11px 22px",background:TINTE.testo,color:TINTE.bg,border:"none",borderRadius:RAD.sm,cursor:"pointer",fontWeight:800,fontSize:FS.body,fontFamily:"inherit"}}>Riprova</button>
      </div>;
    }
    return this.props.children;
  }
}
